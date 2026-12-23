import { $createClone } from "./_utils.ts";

class HTMLAnchorElementClass extends dom.HTMLElement {
  constructor() {
    super("A");
  }

  [$createClone](): DOM.HTMLAnchorElement {
    return new dom.HTMLAnchorElement();
  }

  get origin(): string {
    throw new Error("to-do");
  }
  get relList(): DOMTokenList {
    throw new Error("to-do");
  }
  set relList(value: string) {
    throw new Error("to-do");
  }
  toString(): string {
    return this.href;
  }
  set hash(value: string) {
    throw new Error("to-do");
  }
  get hash(): string {
    throw new Error("to-do");
  }
  set host(value: string) {
    throw new Error("to-do");
  }
  get host(): string {
    throw new Error("to-do");
  }
  set hostname(value: string) {
    throw new Error("to-do");
  }
  get hostname(): string {
    throw new Error("to-do");
  }
  set href(value: string) {
    this.setAttribute("href", value);
  }
  get href(): string {
    return this.getAttribute("href") ?? "";
  }
  set password(value: string) {
    throw new Error("to-do");
  }
  get password(): string {
    throw new Error("to-do");
  }
  set pathname(value: string) {
    throw new Error("to-do");
  }
  get pathname(): string {
    throw new Error("to-do");
  }
  set port(value: string) {
    throw new Error("to-do");
  }
  get port(): string {
    throw new Error("to-do");
  }
  set protocol(value: string) {
    throw new Error("to-do");
  }
  get protocol(): string {
    throw new Error("to-do");
  }
  set search(value: string) {
    throw new Error("to-do");
  }
  get search(): string {
    throw new Error("to-do");
  }
  set username(value: string) {
    throw new Error("to-do");
  }
  get username(): string {
    throw new Error("to-do");
  }
  set download(value: string) {
    this.setAttribute("download", value);
  }
  get download(): string {
    return this.getAttribute("download") ?? "";
  }
  set hreflang(value: string) {
    this.setAttribute("hreflang", value);
  }
  get hreflang(): string {
    return this.getAttribute("hreflang") ?? "";
  }
  set ping(value: string) {
    this.setAttribute("ping", value);
  }
  get ping(): string {
    return this.getAttribute("ping") ?? "";
  }
  set referrerPolicy(value: string) {
    this.setAttribute("referrerpolicy", value);
  }
  get referrerPolicy(): string {
    return this.getAttribute("referrerpolicy") ?? "";
  }
  set rel(value: string) {
    this.setAttribute("rel", value);
  }
  get rel(): string {
    return this.getAttribute("rel") ?? "";
  }
  set target(value: string) {
    this.setAttribute("target", value);
  }
  get target(): string {
    return this.getAttribute("target") ?? "";
  }
  set text(value: string) {
    this.textContent = value;
  }
  get text(): string {
    return this.textContent ?? "";
  }
  set type(value: string) {
    this.setAttribute("type", value);
  }
  get type(): string {
    return this.getAttribute("type") ?? "";
  }
}

globalThis.dom.HTMLAnchorElement = HTMLAnchorElementClass;

declare global {
  namespace DOM {
    type HTMLAnchorElement = HTMLAnchorElementClass;
  }
  interface DOM {
    HTMLAnchorElement: typeof HTMLAnchorElementClass;
  }
}
