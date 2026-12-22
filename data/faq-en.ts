import { contact, identity, productCategories, projects, services, startSteps, techDomains, values } from "@/app/content";
import { tr } from "@/app/i18n";
import { CHAT_BACKEND_ENABLED } from "@/lib/support-chat/api";
import type { FaqEntry } from "@/lib/support-chat/types";
import { faqEntries } from "./faq";

const t = (text: string) => tr("en", text);

const identityValue = (label: string) => t(identity.find((item) => item.label === label)?.value ?? "");

const describe = (items: typeof services) => items.map((item) => `${t(item.name)}: ${t(item.description)}`).join("\n");

const stepsSummary = startSteps.map((step, index) => `${index + 1}. ${t(step.title)}: ${t(step.body)}`).join("\n");

const productsSummary = productCategories
  .flatMap((category) => category.products)
  .map((product) => `${product.name} (${t(product.tagline)}): ${t(product.description)}`)
  .join("\n");

const techDomainsSummary = techDomains.map((domain) => `${domain.name}: ${domain.items.join(", ")}`).join("\n");

const projectsSummary = projects.map((project) => `${project.num}. ${project.title}: ${t(project.position)}`).join("\n");

const valuesSummary = values.map((value) => `${value.title}: ${t(value.body)}`).join("\n");

const ENGLISH: Record<string, { keywords: string[]; question: string; answer: string }> = {
  greeting: {
    keywords: ["hello", "hi", "hey", "good morning", "good afternoon", "good evening", "test", "halo"],
    question: "Hello",
    answer: "Hello! I am the N⁻¹ Labs FAQ assistant. Pick a topic below, or type your question.",
  },
  about: {
    keywords: ["who are you", "about", "about you", "company", "founded", "what is n 1 labs", "n1 labs", "n 1 labs", "studio", "software house"],
    question: "What is N⁻¹ Labs?",
    answer: `N⁻¹ Labs is an ${identityValue("Industri")} company based in ${identityValue("Lokasi")}, founded on ${identityValue("Didirikan")}.\n\nFor businesses, we build custom systems: order, finance, warehouse, point of sale, e-commerce, and websites.\n\nOur long-term direction: ${identityValue("Arah Jangka Panjang")}.`,
  },
  services: {
    keywords: ["service", "services", "what do you do", "what can you build", "what do you build", "offer", "custom system", "custom app", "build an app", "build a system", "solution"],
    question: "What services does N⁻¹ Labs offer?",
    answer: `We build custom business systems. Start with the order system, then add others one at a time:\n\n${describe(services)}`,
  },
  "order-system": {
    keywords: ["order system", "order", "orders", "whatsapp order", "whatsapp orders", "agents", "reseller", "dropship", "pre order", "preorder", "order status", "manage orders"],
    question: "What is the order system?",
    answer:
      "The Order System gathers orders from WhatsApp, customers, or agents into one flow, from incoming to done. You see the list of orders, then open one to see its conversation, stock, and status.\n\nThis is the system we suggest as a first step, because other systems can be added later.",
  },
  "other-systems": {
    keywords: ["finance", "accounting", "bookkeeping", "cash flow", "warehouse", "stock", "inventory", "cashier", "pos", "point of sale", "e commerce", "ecommerce", "online store", "online shop", "catalog", "website", "web", "company profile", "other systems"],
    question: "What other systems can you build?",
    answer: `Besides the order system, we also build:\n\n${describe(services.filter((service) => service.name !== "Sistem Order"))}\n\nThese are added one at a time after the order system is running.`,
  },
  process: {
    keywords: ["process", "how to start", "how do i start", "get started", "getting started", "start", "how does it work", "how do you work", "workflow", "steps", "stages", "procedure"],
    question: "How do I start a project?",
    answer: `Five steps from consultation to completion:\n\n${stepsSummary}\n\nRequest one on the Consultation page of this site.`,
  },
  "booking-how": {
    keywords: ["booking", "book", "how to book", "request a consultation", "form", "fill in the form", "sign up", "register", "hire you", "work with you", "work together", "consultation code"],
    question: "How do I request a consultation?",
    answer:
      "Open the Consultation page on this site and fill in your name, contact details, service, project scale, target start, and needs. You get a consultation code and can continue on WhatsApp.\n\nThere is no payment at this point.",
  },
  consultation: {
    keywords: ["consultation", "free consultation", "consult", "discuss", "not sure", "do not know", "don t know", "which system", "recommend", "recommendation", "advice", "quote", "quotation", "proposal"],
    question: "How does the initial consultation work?",
    answer:
      "The initial consultation is free. You describe your business needs, we help you choose the right system, then send a written quote with a fixed price per stage.\n\nNot sure which system you need? Choose \"Not sure, need advice\" under project scale in the form.",
  },
  pricing: {
    keywords: ["price", "prices", "pricing", "cost", "costs", "how much", "rate", "rates", "fee", "fees", "expensive", "cheap", "budget", "down payment", "deposit", "pay", "payment", "installment", "installments", "bank transfer", "free"],
    question: "How much does it cost, and how does the down payment work?",
    answer:
      "The request and the initial consultation are free. After that you receive a written quote with a fixed price per stage, so the amount depends on the system and your needs.\n\nThe down payment is only paid after you approve the quote, and it becomes part of the first stage. Each following stage is paid after you have checked and agreed to the one before it.",
  },
  safety: {
    keywords: ["safe", "is it safe", "secure payment", "guarantee", "warranty", "risk", "scam", "fraud", "trust", "contract", "agreement", "refund", "money back", "cancel", "not satisfied"],
    question: "Is it safe to pay the down payment?",
    answer:
      "You pay nothing when you request a consultation. The down payment is paid after you approve the written quote and becomes part of the first stage.\n\nThe system is built in stages. The next stage only starts, and is only paid, after you have checked and agreed to the one before it.",
  },
  timeline: {
    keywords: ["how long", "how long does it take", "duration", "timeline", "when will it be done", "estimate", "deadline", "fast", "urgent", "as soon as possible", "weeks", "months", "project scale"],
    question: "How long does it take?",
    answer:
      "It depends on the system and the project scale, so the initial consultation gives the most accurate answer. In the form you choose a project scale and a target start.\n\nThe system is built in stages, so you can check the first stage before going further.",
  },
  "why-us": {
    keywords: ["why you", "why choose", "why should i", "difference", "different", "compared", "compare", "versus", "off the shelf", "ready made", "freelancer", "freelance", "other vendor", "advantage", "better", "competitor"],
    question: "How is this different from an off-the-shelf app or a freelancer?",
    answer:
      "We build the system around how your business works, so you do not have to adapt to a generic app. You start with one system at a fixed price per stage, and pay the down payment only after approving a written quote.\n\nWe are a new company (founded in 2026). What you can check today: two running products, Getruzz and Systemma, and a client testimonial on the home page.",
  },
  products: {
    keywords: ["product", "products", "getruzz", "systemma", "proof", "client", "clients", "reference", "references", "example", "examples", "demo", "live", "track record", "experience", "testimonial"],
    question: "Which products are already running?",
    answer: `N⁻¹ Labs was founded in 2026. Two products are already running:\n\n${productsSummary}\n\nA testimonial from our client Aurora Hijab is on the home page.`,
  },
  "tech-domains": {
    keywords: ["technology", "technologies", "ai", "ai agent", "chatbot", "artificial intelligence", "llm", "nlp", "machine learning", "automation", "expertise", "stack", "tech stack", "programming language", "backend", "database", "api", "erp"],
    question: "Which technology domains does N⁻¹ Labs cover?",
    answer: `The technology domains we work in:\n\n${techDomainsSummary}`,
  },
  portfolio: {
    keywords: ["portfolio", "project", "projects", "case study", "case studies", "past work", "previous work"],
    question: "Which projects has N⁻¹ Labs worked on?",
    answer: `Some projects we have worked on:\n\n${projectsSummary}`,
  },
  vision: {
    keywords: ["vision", "mission", "roadmap", "future", "goal", "goals", "long term", "indonesian llm", "sovereignty"],
    question: "What is the N⁻¹ Labs vision?",
    answer: `Our long-term direction: ${identityValue("Arah Jangka Panjang")}.\n\nThe full vision, mission, and roadmap are on the Vision page of this site.`,
  },
  "n1-meaning": {
    keywords: ["meaning", "what does n 1 mean", "n 1 mean", "name mean", "your name", "philosophy", "one step", "why the name"],
    question: "What does N⁻¹ mean?",
    answer:
      "N⁻¹ means always one step before done. There is what has been achieved, and one thing we deliberately leave unfinished, because that is where the next work begins.",
  },
  values: {
    keywords: ["values", "company values", "principles", "culture", "ethics", "commitment"],
    question: "What are the N⁻¹ Labs values?",
    answer: `The values we hold:\n\n${valuesSummary}`,
  },
  location: {
    keywords: ["location", "located", "address", "where are you", "where", "office", "city", "semarang", "central java", "maps", "visit", "meet in person", "remote"],
    question: "Where is N⁻¹ Labs located?",
    answer: `We are based in ${identityValue("Lokasi")}. Consultation and development can be done remotely over WhatsApp, so businesses in other cities can work with us too.`,
  },
  "response-time": {
    keywords: ["reply", "respond", "response", "response time", "when will you contact", "working hours", "business hours", "opening hours", "business day", "holiday"],
    question: "When will the team reply?",
    answer:
      "Once your request reaches us, we contact you on WhatsApp within one business day for the free initial consultation. For anything urgent, message us directly on WhatsApp.",
  },
  privacy: {
    keywords: ["privacy", "privacy policy", "my data", "do you collect", "personal data", "data security", "data safe", "delete my data", "store my data", "spam"],
    question: "How is my data used?",
    answer:
      "The data you enter in the chat or the consultation form is only used to follow up on your request. What we collect, why, and your rights are described in the Privacy policy (linked in the site footer, in Indonesian).",
  },
  contact: {
    keywords: ["contact", "contact you", "whatsapp", "whatsapp number", "email", "phone", "phone number", "call", "customer service", "send a message", "instagram", "social media"],
    question: "How do I contact the team?",
    answer: `You can reach us on WhatsApp at ${contact.whatsappDisplay} or by email at ${contact.email}.`,
  },
  "how-chat-works": {
    keywords: ["are you a bot", "are you ai", "are you human", "is this ai", "ai chat", "is this a bot", "bot or human", "this chat", "robot", "chatgpt", "assistant"],
    question: "Is this an AI chat?",
    answer:
      "This chat is an automated FAQ assistant and does not use AI. Its answers always come from a fixed FAQ list. For anything outside the FAQ, you can reach our team directly.",
  },
  "talk-human": {
    keywords: ["talk to a human", "talk to human", "talk to a person", "talk to someone", "speak to someone", "speak to a human", "real person", "human", "operator", "staff", "live chat", "call me", "contact me", "complaint", "problem"],
    question: "Talk to a human",
    answer: CHAT_BACKEND_ENABLED
      ? "Your message is recorded in this ticket and our team will get back to you. You can also reach us directly on WhatsApp or by email while you wait."
      : `To talk to our team directly, use WhatsApp ${contact.whatsappDisplay} or email ${contact.email}.`,
  },
  thanks: {
    keywords: ["thanks", "thank you", "thx", "cheers", "appreciate it"],
    question: "Thank you",
    answer: "You're welcome! If you have another question, just type it here.",
  },
};

export const faqEntriesEn: FaqEntry[] = faqEntries.map((entry) => ({
  ...entry,
  ...ENGLISH[entry.id],
  quickReplies: entry.quickReplies?.map((reply) => ({ ...reply, label: t(reply.label) })),
}));
