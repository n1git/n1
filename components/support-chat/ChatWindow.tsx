"use client";

import { useEffect, useRef, useState } from "react";
import { faqEntries, FALLBACK_MESSAGE, WELCOME_ENTRY_ID } from "@/data/faq";
import { faqEntriesEn } from "@/data/faq-en";
import { matchFaq, findFaqById } from "@/lib/support-chat/matcher";
import {
  generateTicketId,
  loadSession,
  saveSession,
  clearSession,
  touchSession,
} from "@/lib/support-chat/session";
import {
  CHAT_BACKEND_ENABLED,
  createTicket,
  addMessage,
  sendHeartbeat,
  closeTicket,
} from "@/lib/support-chat/api";
import type { ChatMessage, ChatSession, FaqQuickReply, Visitor } from "@/lib/support-chat/types";
import { tr, type Lang } from "@/app/i18n";
import PreChatForm from "./PreChatForm";
import ChatPanel from "./ChatPanel";

const HEARTBEAT_INTERVAL_MS = 2 * 60 * 1000;
const EXPIRY_CHECK_INTERVAL_MS = 60 * 1000;
const EXPIRY_MS = 60 * 60 * 1000;
const REVEAL_WORD_DELAY_MS = 35;
const REVEAL_WORD_JITTER_MS = 45;

const THINKING_DELAY_SHORT_MS = 500;
const THINKING_DELAY_MEDIUM_MIN_MS = 1000;
const THINKING_DELAY_MEDIUM_MAX_MS = 1500;
const THINKING_DELAY_LONG_MIN_MS = 3000;
const THINKING_DELAY_LONG_MAX_MS = 5000;
const SHORT_WORD_LIMIT = 8;
const MEDIUM_WORD_LIMIT = 40;
const LONG_WORD_LIMIT = 120;

function computeThinkingDelay(text: string): number {
  const wordCount = text.trim().split(/\s+/).filter(Boolean).length;
  if (wordCount <= SHORT_WORD_LIMIT) return THINKING_DELAY_SHORT_MS;
  if (wordCount <= MEDIUM_WORD_LIMIT) {
    const ratio = (wordCount - SHORT_WORD_LIMIT) / (MEDIUM_WORD_LIMIT - SHORT_WORD_LIMIT);
    return THINKING_DELAY_MEDIUM_MIN_MS + ratio * (THINKING_DELAY_MEDIUM_MAX_MS - THINKING_DELAY_MEDIUM_MIN_MS);
  }
  const ratio = Math.min(1, (wordCount - MEDIUM_WORD_LIMIT) / (LONG_WORD_LIMIT - MEDIUM_WORD_LIMIT));
  return THINKING_DELAY_LONG_MIN_MS + ratio * (THINKING_DELAY_LONG_MAX_MS - THINKING_DELAY_LONG_MIN_MS);
}

function newId(): string {
  return typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

function createMessage(
  sender: ChatMessage["sender"],
  text: string,
  quickReplies?: FaqQuickReply[],
): ChatMessage {
  return { id: newId(), sender, text, timestamp: Date.now(), quickReplies };
}

function entriesFor(lang: Lang) {
  return lang === "en" ? faqEntriesEn : faqEntries;
}

function createLocalSession(lang: Lang): ChatSession {
  const welcome = findFaqById(entriesFor(lang), WELCOME_ENTRY_ID);
  const session = touchSession({
    ticketId: generateTicketId(),
    visitor: { name: "", email: "", phone: "" },
    messages: [
      createMessage("bot", welcome?.answer ?? "", welcome?.quickReplies),
    ],
    lastActivityAt: Date.now(),
  });
  saveSession(session);
  return session;
}

function nextSession(lang: Lang): ChatSession | null {
  return CHAT_BACKEND_ENABLED ? null : createLocalSession(lang);
}

function initialSession(lang: Lang): ChatSession | null {
  const saved = loadSession();
  const untouched = !CHAT_BACKEND_ENABLED && (saved?.messages.length ?? 0) < 2;
  return saved && !untouched ? saved : nextSession(lang);
}

function tokenizeForReveal(text: string): string[] {
  return text.match(/\S+|\s+/g) ?? [];
}

function prefersReducedMotion(): boolean {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function CloseIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
    </svg>
  );
}

function EndIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M4 12h16M4 12l5-5M4 12l5 5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

type ChatWindowProps = {
  lang: Lang;
  onClose: () => void;
};

export default function ChatWindow({ lang, onClose }: ChatWindowProps) {
  const t = (text: string) => tr(lang, text);
  const entries = entriesFor(lang);
  const [session, setSession] = useState<ChatSession | null>(() =>
    typeof window === "undefined" ? null : initialSession(lang),
  );
  const [isTyping, setIsTyping] = useState(false);
  const [revealingMessageId, setRevealingMessageId] = useState<string | null>(null);
  const [revealedText, setRevealedText] = useState("");
  const sessionRef = useRef<ChatSession | null>(null);
  const replyTimeoutRef = useRef<number | null>(null);
  const revealTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    sessionRef.current = session;
  }, [session]);

  useEffect(() => {
    return () => {
      if (replyTimeoutRef.current) window.clearTimeout(replyTimeoutRef.current);
      if (revealTimeoutRef.current) window.clearTimeout(revealTimeoutRef.current);
    };
  }, []);

  useEffect(() => {
    const interval = window.setInterval(() => {
      const current = sessionRef.current;
      if (!current) return;
      if (Date.now() - current.lastActivityAt > EXPIRY_MS) {
        clearPendingReply();
        closeTicket(current.ticketId, "expired");
        clearSession();
        setSession(nextSession(lang));
      }
    }, EXPIRY_CHECK_INTERVAL_MS);
    return () => window.clearInterval(interval);
  }, [lang]);

  const ticketId = session?.ticketId;
  useEffect(() => {
    if (!ticketId) return;
    const interval = window.setInterval(() => sendHeartbeat(ticketId), HEARTBEAT_INTERVAL_MS);
    return () => window.clearInterval(interval);
  }, [ticketId]);

  function appendMessages(...newMessages: ChatMessage[]) {
    setSession((prev) => {
      if (!prev) return prev;
      const updated = touchSession({ ...prev, messages: [...prev.messages, ...newMessages] });
      saveSession(updated);
      return updated;
    });
  }

  function clearPendingReply() {
    if (replyTimeoutRef.current) {
      window.clearTimeout(replyTimeoutRef.current);
      replyTimeoutRef.current = null;
    }
    if (revealTimeoutRef.current) {
      window.clearTimeout(revealTimeoutRef.current);
      revealTimeoutRef.current = null;
    }
    setIsTyping(false);
    setRevealingMessageId(null);
    setRevealedText("");
  }

  function revealMessage(message: ChatMessage) {
    if (prefersReducedMotion()) {
      setIsTyping(false);
      setRevealingMessageId(null);
      setRevealedText("");
      return;
    }

    const tokens = tokenizeForReveal(message.text);
    if (tokens.length === 0) {
      setIsTyping(false);
      setRevealingMessageId(null);
      setRevealedText("");
      return;
    }

    setRevealingMessageId(message.id);
    let buffer = "";
    let index = 0;

    function tick() {
      buffer += tokens[index];
      index += 1;
      while (index < tokens.length && /^\s+$/.test(tokens[index])) {
        buffer += tokens[index];
        index += 1;
      }
      setRevealedText(buffer);

      if (index >= tokens.length) {
        revealTimeoutRef.current = null;
        setIsTyping(false);
        setRevealingMessageId(null);
        setRevealedText("");
        return;
      }
      revealTimeoutRef.current = window.setTimeout(
        tick,
        REVEAL_WORD_DELAY_MS + Math.random() * REVEAL_WORD_JITTER_MS,
      );
    }

    tick();
  }

  function scheduleBotReply(ticketId: string, botMessage: ChatMessage) {
    clearPendingReply();
    setIsTyping(true);
    replyTimeoutRef.current = window.setTimeout(() => {
      replyTimeoutRef.current = null;
      addMessage(ticketId, "bot", botMessage.text);
      appendMessages(botMessage);
      revealMessage(botMessage);
    }, computeThinkingDelay(botMessage.text));
  }

  function handleStart(visitor: Visitor, honeypot: string) {
    const newTicketId = generateTicketId();
    const newSession = touchSession({
      ticketId: newTicketId,
      visitor,
      messages: [],
      lastActivityAt: Date.now(),
    });
    saveSession(newSession);
    setSession(newSession);
    createTicket(newTicketId, visitor.name, visitor.email, visitor.phone, honeypot);

    const welcomeEntry = findFaqById(entries, WELCOME_ENTRY_ID);
    const welcomeMessage = createMessage(
      "bot",
      welcomeEntry?.answer ?? "",
      welcomeEntry?.quickReplies,
    );
    scheduleBotReply(newTicketId, welcomeMessage);
  }

  function handleSend(text: string) {
    const current = sessionRef.current;
    if (!current) return;
    const visitorMessage = createMessage("visitor", text);
    addMessage(current.ticketId, "visitor", text);
    appendMessages(visitorMessage);

    const match = matchFaq(text, entries);
    const botMessage = match
      ? createMessage("bot", match.entry.answer, match.entry.quickReplies)
      : createMessage("bot", t(FALLBACK_MESSAGE), findFaqById(entries, WELCOME_ENTRY_ID)?.quickReplies);
    scheduleBotReply(current.ticketId, botMessage);
  }

  function handleQuickReply(reply: FaqQuickReply) {
    const current = sessionRef.current;
    if (!current) return;
    const visitorMessage = createMessage("visitor", reply.label);
    addMessage(current.ticketId, "visitor", reply.label);
    appendMessages(visitorMessage);

    const entry = findFaqById(entries, reply.targetId);
    const botMessage = entry
      ? createMessage("bot", entry.answer, entry.quickReplies)
      : createMessage("bot", t(FALLBACK_MESSAGE));
    scheduleBotReply(current.ticketId, botMessage);
  }

  function handleEndConversation() {
    const current = sessionRef.current;
    if (!current) return;
    clearPendingReply();
    closeTicket(current.ticketId, "visitor_closed");
    clearSession();
    setSession(nextSession(lang));
  }

  return (
    <div className="support-chat-window" id="support-chat-window" role="dialog" aria-label={t("Chat bantuan")}>
      <div className="support-chat-header">
        <span>{t("Bantuan N⁻¹ Labs")}</span>
        <div className="support-chat-header-actions">
          {session && (
            <button
              type="button"
              className="icon-btn support-chat-icon-btn"
              onClick={handleEndConversation}
              aria-label={t("Akhiri percakapan")}
            >
              <EndIcon />
            </button>
          )}
          <button
            type="button"
            className="icon-btn support-chat-icon-btn"
            onClick={onClose}
            aria-label={t("Tutup chat")}
          >
            <CloseIcon />
          </button>
        </div>
      </div>
      {session ? (
        <ChatPanel
          lang={lang}
          ticketId={session.ticketId}
          messages={session.messages}
          isTyping={isTyping}
          revealingMessageId={revealingMessageId}
          revealedText={revealedText}
          onSend={handleSend}
          onQuickReply={handleQuickReply}
        />
      ) : (
        <PreChatForm lang={lang} onSubmit={handleStart} />
      )}
    </div>
  );
}
