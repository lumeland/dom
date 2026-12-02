import { $createClone } from "./_utils.ts";

class HTMLFormElementClass extends dom.HTMLElement {
  constructor() {
    super("FORM");
  }

  [$createClone](): DOM.HTMLFormElement {
    return new dom.HTMLFormElement();
  }

  get elements(): DOM.HTMLCollection {
    throw new Error("to-do");
  }
  get length(): number {
    throw new Error("to-do");
  }
  get relList(): DOMTokenList {
    throw new Error("to-do");
  }
  set relList(value: string) {
    throw new Error("to-do");
  }
  get acceptCharset(): string {
    return this.getAttribute("accept-charset") ?? "";
  }
  set acceptCharset(value: string) {
    this.setAttribute("accept-charset", value);
  }
  get action(): string {
    return this.getAttribute("action") ?? "";
  }
  set action(value: string) {
    this.setAttribute("action", value);
  }
  get autocomplete(): AutoFillBase {
    return (this.getAttribute("autocomplete") as AutoFillBase) ?? "on";
  }
  set autocomplete(value: AutoFillBase) {
    this.setAttribute("autocomplete", value);
  }
  get encoding(): string {
    return this.enctype;
  }
  set encoding(value: string) {
    this.enctype = value;
  }
  get enctype(): string {
    return this.getAttribute("enctype") ?? "";
  }
  set enctype(value: string) {
    this.setAttribute("enctype", value);
  }
  get method(): string {
    return this.getAttribute("method")?.toLowerCase() ?? "get";
  }
  set method(value: string) {
    this.setAttribute("method", value.toLowerCase());
  }
  get name(): string {
    return this.getAttribute("name") ?? "";
  }
  set name(value: string) {
    this.setAttribute("name", value);
  }
  get noValidate(): boolean {
    return this.hasAttribute("novalidate");
  }
  set noValidate(value: boolean) {
    if (value) {
      this.setAttribute("novalidate", "");
    } else {
      this.removeAttribute("novalidate");
    }
  }
  get rel(): string {
    return this.getAttribute("rel") ?? "";
  }
  set rel(value: string) {
    this.setAttribute("rel", value);
  }
  get target(): string {
    return this.getAttribute("target") ?? "";
  }
  set target(value: string) {
    this.setAttribute("target", value);
  }
}

globalThis.dom.HTMLFormElement = HTMLFormElementClass;

declare global {
  namespace DOM {
    type HTMLFormElement = HTMLFormElementClass;
  }
  interface DOM {
    HTMLFormElement: typeof HTMLFormElementClass;
  }
}
