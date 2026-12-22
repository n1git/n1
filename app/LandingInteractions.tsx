"use client";

import { useEffect } from "react";
import { parseOrder } from "@/lib/order-demo";

function startStory(signal: AbortSignal) {
  const story = document.querySelector<HTMLElement>("[data-story]");
  const inbox = story?.querySelector<HTMLElement>("[data-inbox]");
  if (!story || !inbox) return;
  const steps = [...story.querySelectorAll<HTMLElement>(".day__list > li")];
  const rows = [...inbox.querySelectorAll<HTMLElement>(".inbox__row")];
  const positions = rows.map((row) => (row.dataset.pos ?? "").split(",").map(Number));
  let state = -1;
  let frame = 0;

  function update() {
    frame = 0;
    const line = window.innerHeight * (window.innerWidth < 900 ? 0.72 : 0.6);
    let next = 0;
    steps.forEach((step, index) => {
      if (step.getBoundingClientRect().top < line) next = index;
    });
    if (next === state) return;
    state = next;
    inbox!.dataset.state = String(state);
    rows.forEach((row, index) => {
      const y = positions[index][state];
      row.toggleAttribute("data-off", y < 0);
      row.style.setProperty("--y", String(Math.max(y, 0)));
    });
    steps.forEach((step, index) => step.classList.toggle("is-on", index === state));
  }

  story.classList.add("is-live");
  signal.addEventListener("abort", () => cancelAnimationFrame(frame));
  const schedule = () => {
    frame ||= requestAnimationFrame(update);
  };
  window.addEventListener("scroll", schedule, { passive: true, signal });
  window.addEventListener("resize", schedule, { signal });
  update();
}

function startDemo(signal: AbortSignal) {
  const demo = document.querySelector<HTMLElement>("[data-try]");
  const form = demo?.querySelector("form");
  const input = demo?.querySelector("textarea");
  const list = demo?.querySelector("[data-try-rows]");
  const text = demo?.querySelector<HTMLElement>("[data-try-text]")?.dataset;
  if (!demo || !form || !input || !list || !text) return;
  let number = 1041;

  demo.querySelectorAll<HTMLButtonElement>(".chip").forEach((chip) =>
    chip.addEventListener(
      "click",
      () => {
        input.value = chip.dataset.text ?? "";
        form.requestSubmit();
      },
      { signal },
    ),
  );

  form.addEventListener(
    "submit",
    (event) => {
      event.preventDefault();
      if (!input.value.trim()) {
        input.focus();
        return;
      }
      const { items, destination, unclear } = parseOrder(input.value);
      const noQuantity = items.some((item) => item.qty === null);
      const missing = [noQuantity ? text.noqty : unclear && text.unclear, !destination && text.nodest].filter(Boolean);
      const row = document.createElement("li");
      row.className = "is-new";
      const id = document.createElement("span");
      id.className = "try__no";
      id.textContent = `#${++number}`;
      const body = document.createElement("div");
      items.forEach((item) => {
        const line = document.createElement("b");
        line.textContent = [item.qty, item.unit, item.name].filter(Boolean).join(" ");
        body.append(line);
      });
      const detail = document.createElement("span");
      detail.textContent = [destination ? `${text.to} ${destination}` : "", ...missing].filter(Boolean).join(" · ");
      body.append(detail);
      const status = document.createElement("span");
      status.className = `try__st${missing.length ? " is-check" : ""}`;
      status.textContent = (missing.length ? text.check : text.new) ?? "";
      row.append(id, body, status);
      list.prepend(row);
      row.scrollIntoView({ block: "nearest" });
      while (list.children.length > 5) list.lastElementChild?.remove();
    },
    { signal },
  );
}

function startTell(signal: AbortSignal) {
  const form = document.querySelector<HTMLFormElement>("[data-tell]");
  const input = form?.querySelector("textarea");
  const error = form?.querySelector<HTMLElement>(".tell__err");
  const submit = form?.querySelector<HTMLButtonElement>("[type=submit]");
  if (!form || !input || !error || !submit) return;
  const chips = [...form.querySelectorAll<HTMLButtonElement>(".chip")];

  function clearError() {
    error!.hidden = true;
    input!.removeAttribute("aria-invalid");
  }

  chips.forEach((chip) =>
    chip.addEventListener(
      "click",
      () => {
        const text = chip.dataset.text ?? "";
        const own = chips.reduce((rest, other) => rest.replace(other.dataset.text ?? "", ""), input.value).trim();
        chips.forEach((other) => other.setAttribute("aria-pressed", String(other === chip)));
        input.value = own ? `${text}\n\n${own}` : text;
        clearError();
        input.focus();
      },
      { signal },
    ),
  );
  input.addEventListener("input", clearError, { signal });
  form.addEventListener(
    "submit",
    (event) => {
      event.preventDefault();
      const story = input.value.trim();
      if (!story) {
        error.textContent = error.dataset.text ?? "";
        error.hidden = false;
        input.setAttribute("aria-invalid", "true");
        input.focus();
        return;
      }
      const message = `${submit.dataset.text}\n\n${story}`;
      window.open(`${form.action}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
    },
    { signal },
  );
}

function startFloats(signal: AbortSignal) {
  const busy = new Set<Element>();
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => (entry.isIntersecting ? busy.add(entry.target) : busy.delete(entry.target)));
      document.documentElement.toggleAttribute("data-quiet", busy.size > 0);
    },
    { rootMargin: "-20% 0px -20% 0px" },
  );
  document.querySelectorAll("[data-story], [data-try], [data-tell]").forEach((element) => observer.observe(element));
  signal.addEventListener("abort", () => {
    observer.disconnect();
    document.documentElement.removeAttribute("data-quiet");
  });
}

export default function LandingInteractions() {
  useEffect(() => {
    const controller = new AbortController();
    startStory(controller.signal);
    startDemo(controller.signal);
    startTell(controller.signal);
    startFloats(controller.signal);
    return () => controller.abort();
  }, []);
  return null;
}
