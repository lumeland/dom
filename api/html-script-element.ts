import { $createClone, type FetchPriority } from "./_utils.ts";

class HTMLScriptElementClass extends dom.HTMLElement {
  constructor() {
    super("SCRIPT");
  }

  [$createClone](): DOM.HTMLScriptElement {
    return new dom.HTMLScriptElement();
  }

  get async(): boolean {
    return this.hasAttribute("async");
  }
  set async(value: boolean) {
    this.setAttribute("async", "");
  }

  get blocking(): DOMTokenList {
    throw new Error("to-do");
  }
  set blocking(value: string) {
    throw new Error("to-do");
  }

  get crossOrigin(): string | null {
    throw new Error("to-do");
  }
  set crossOrigin(value: string | null) {
    throw new Error("to-do");
  }
  get defer(): boolean {
    return this.hasAttribute("defer");
  }
  set defer(value: boolean) {
    if (value) {
      this.setAttribute("defer", "");
    } else {
      this.removeAttribute("defer");
    }
  }
  get fetchPriority(): FetchPriority {
    return (this.getAttribute("fetchpriority") as FetchPriority) ?? "auto";
  }
  set fetchPriority(value: FetchPriority) {
    this.setAttribute("fetchpriority", value);
  }
  get integrity(): string {
    return this.getAttribute("integrity") ?? "";
  }
  set integrity(value: string) {
    this.setAttribute("integrity", value);
  }
  get noModule(): boolean {
    return this.hasAttribute("nomodule");
  }
  set noModule(value: boolean) {
    if (value) {
      this.setAttribute("nomodule", "");
    } else {
      this.removeAttribute("nomodule");
    }
  }
  get referrerPolicy(): string {
    return this.getAttribute("referrerpolicy") ?? "no-referrer-when-downgrade";
  }
  set referrerPolicy(value: string) {
    this.setAttribute("referrerpolicy", value);
  }
  get src(): string {
    return this.getAttribute("src") ?? "";
  }
  set src(value: string) {
    this.setAttribute("src", value);
  }
  get text(): string {
    return this.textContent ?? "";
  }
  set text(value: string) {
    this.textContent = value;
  }
  get type(): string {
    return this.getAttribute("type") ?? "";
  }
  set type(value: string) {
    this.setAttribute("type", value);
  }
}

globalThis.dom.HTMLScriptElement = HTMLScriptElementClass;

declare global {
  namespace DOM {
    type HTMLScriptElement = HTMLScriptElementClass;
  }
  interface DOM {
    HTMLScriptElement: typeof HTMLScriptElementClass;
  }
}
