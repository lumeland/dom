import { $createClone, toDataAttrName, toDataPropName, zeroDefaultTabIndex } from "./_utils.ts";

class HTMLElementClass extends dom.Element {
  #dataset: Record<string, string | undefined> | null = null;

  [$createClone](): DOM.HTMLElement {
    return new dom.HTMLElement(this.tagName);
  }

  get accessKey(): string {
    return this.getAttribute("accesskey") ?? "";
  }
  set accessKey(value: string) {
    this.setAttribute("accesskey", value);
  }
  get autocapitalize(): string {
    return this.getAttribute("autocapitalize") ?? "";
  }
  set autocapitalize(value: string) {
    this.setAttribute("autocapitalize", value);
  }
  get autocorrect(): boolean {
    throw new Error("to-do");
  }
  set autocorrect(value: boolean) {
    throw new Error("to-do");
  }
  get dir(): string {
    return this.getAttribute("dir") ?? "";
  }
  set dir(value: string) {
    this.setAttribute("dir", value);
  }
  get draggable(): boolean {
    return this.hasAttribute("draggable");
  }
  set draggable(value: boolean) {
    if (value) {
      this.setAttribute("draggable", "");
    } else {
      this.removeAttribute("draggable");
    }
  }
  get hidden(): boolean | "until-found" {
    const value = this.getAttribute("hidden");
    if (value === "until-found") {
      return value;
    }
    return value !== null;
  }
  set hidden(value: boolean | "until-found") {
    if (value) {
      this.setAttribute("hidden", value === true ? "" : value);
    } else {
      this.removeAttribute("hidden");
    }
  }
  get inert(): boolean {
    return this.hasAttribute("inert");
  }
  set inert(value: boolean) {
    if (value) {
      this.setAttribute("inert", "");
    } else {
      this.removeAttribute("inert");
    }
  }
  get innerText(): string {
    return this.textContent ?? "";
  }
  set innerText(value: string) {
    this.textContent = value;
  }
  get lang(): string {
    return this.getAttribute("lang") ?? "";
  }
  set lang(value: string) {
    this.setAttribute("lang", value);
  }
  get outerText(): string {
    throw new Error("to-do");
  }
  set outerText(value: string) {
    throw new Error("to-do");
  }
  get popover(): string | null {
    return this.getAttribute("popover");
  }
  set popover(value: string | null) {
    if (value === null) {
      this.removeAttribute("popover");
    } else {
      this.setAttribute("popover", value);
    }
  }
  get spellcheck(): boolean {
    return this.getAttribute("spellcheck") !== "false";
  }
  set spellcheck(value: boolean) {
    this.setAttribute("spellcheck", value ? "true" : "false");
  }
  get title(): string {
    return this.getAttribute("title") ?? "";
  }
  set title(value: string) {
    this.setAttribute("title", value);
  }
  get translate(): boolean {
    return this.getAttribute("translate") === "yes";
  }
  set translate(value: boolean) {
    this.setAttribute("translate", value ? "yes" : "no");
  }
  get writingSuggestions(): string {
    throw new Error("to-do");
  }
  set writingSuggestions(value: string) {
    throw new Error("to-do");
  }

  get dataset(): DOMStringMap {
    if (this.#dataset) {
      return this.#dataset;
    }

    this.#dataset = new Proxy<Record<string, string | undefined>>(
      {},
      {
        get: (_target, property) => {
          const name = toDataAttrName(String(property));
          return this.getAttribute(name) ?? undefined;
        },

        set: (_target, property, value) => {
          const name = toDataAttrName(String(property), true);
          this.setAttribute(name, String(value));
          return true;
        },

        deleteProperty: (_target, property) => {
          const name = toDataAttrName(String(property));
          this.removeAttribute(name);
          return true;
        },

        ownKeys: () =>
          this.getAttributeNames()
            .filter((name) => name.startsWith("data-"))
            .map(toDataPropName),

        getOwnPropertyDescriptor: (_target, property) => {
          if (this.hasAttribute(toDataAttrName(String(property)))) {
            return {
              writable: true,
              enumerable: true,
              configurable: true,
            };
          }
        },

        has: (_target, property) => this.hasAttribute(toDataAttrName(String(property))),
      },
    );

    return this.#dataset;
  }
  get attributeStyleMap(): StylePropertyMap {
    throw new Error("to-do");
  }
  get isContentEditable(): boolean {
    throw new Error("to-do");
  }

  get autofocus(): boolean {
    return this.hasAttribute("autofocus");
  }
  set autofocus(value: boolean) {
    if (value) {
      this.setAttribute("autofocus", "");
    } else {
      this.removeAttribute("autofocus");
    }
  }
  get nonce(): string {
    throw new Error("to-do");
  }
  set nonce(value: string) {
    throw new Error("to-do");
  }
  get tabIndex(): number {
    const attr = this.getAttribute("tabindex");
    if (attr) {
      return parseInt(attr, 10);
    }

    return zeroDefaultTabIndex.has(this.localName) ? 0 : -1;
  }
  set tabIndex(value: number) {
    this.setAttribute("tabindex", String(value));
  }
  get contentEditable(): string {
    return this.getAttribute("contenteditable") ?? "false";
  }
  set contentEditable(value: string) {
    this.setAttribute("contenteditable", value);
  }
  get enterKeyHint(): string {
    return this.getAttribute("enterkeyhint") ?? "";
  }
  set enterKeyHint(value: string) {
    this.setAttribute("enterkeyhint", value);
  }
  get inputMode(): string {
    return this.getAttribute("inputmode") ?? "";
  }
  set inputMode(value: string) {
    this.setAttribute("inputmode", value);
  }

  get style(): CSSStyleDeclaration {
    throw new Error("to-do");
  }

  set style(cssText: string) {
    throw new Error("to-do");
  }
}

globalThis.dom.HTMLElement = HTMLElementClass;

declare global {
  namespace DOM {
    type HTMLElement = HTMLElementClass;
  }
  interface DOM {
    HTMLElement: typeof HTMLElementClass;
  }
}
