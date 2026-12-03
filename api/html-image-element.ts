import { $createClone, type Decoding, type FetchPriority } from "./_utils.ts";

class HTMLImageElementClass extends dom.HTMLElement {
  constructor() {
    super("IMG");
  }

  [$createClone](): DOM.HTMLImageElement {
    return new dom.HTMLImageElement();
  }

  get complete(): boolean {
    throw new Error("to-do");
  }
  get currentSrc(): string {
    throw new Error("to-do");
  }
  get naturalHeight(): number {
    throw new Error("to-do");
  }
  get naturalWidth(): number {
    throw new Error("to-do");
  }
  get x(): number {
    throw new Error("to-do");
  }
  get y(): number {
    throw new Error("to-do");
  }
  get alt(): string {
    return this.getAttribute("alt") ?? "";
  }
  set alt(value: string) {
    this.setAttribute("alt", value);
  }
  get crossOrigin(): string | null {
    throw new Error("to-do");
  }
  set crossOrigin(value: string | null) {
    throw new Error("to-do");
  }
  get decoding(): Decoding {
    return (this.getAttribute("decoding") as Decoding) ?? "auto";
  }
  set decoding(value: Decoding) {
    this.setAttribute("decoding", value);
  }
  get fetchPriority(): FetchPriority {
    return (this.getAttribute("fetchpriority") as FetchPriority) ?? "auto";
  }
  set fetchPriority(value: FetchPriority) {
    this.setAttribute("fetchpriority", value);
  }
  get height(): number {
    throw new Error("to-do");
  }
  set height(value: number) {
    throw new Error("to-do");
  }
  get isMap(): boolean {
    throw new Error("to-do");
  }
  set isMap(value: boolean) {
    throw new Error("to-do");
  }
  get loading(): Loading {
    return (this.getAttribute("loading") as Loading) ?? "eager";
  }
  set loading(value: Loading) {
    this.setAttribute("loading", value);
  }
  get referrerPolicy(): string {
    return this.getAttribute("referrerpolicy") ?? "";
  }
  set referrerPolicy(value: string) {
    this.setAttribute("referrerpolicy", value);
  }
  get sizes(): string {
    return this.getAttribute("sizes") ?? "";
  }
  set sizes(value: string) {
    this.setAttribute("sizes", value);
  }
  get src(): string {
    return this.getAttribute("src") ?? "";
  }
  set src(value: string) {
    this.setAttribute("src", value);
  }
  get srcset(): string {
    return this.getAttribute("srcset") ?? "";
  }
  set srcset(value: string) {
    this.setAttribute("srcset", value);
  }
  get useMap(): string {
    throw new Error("to-do");
  }
  set useMap(value: string) {
    throw new Error("to-do");
  }
  get width(): number {
    throw new Error("to-do");
  }
  set width(value: number) {
    throw new Error("to-do");
  }
}

globalThis.dom.HTMLImageElement = HTMLImageElementClass;

declare global {
  namespace DOM {
    type HTMLImageElement = HTMLImageElementClass;
  }
  interface DOM {
    HTMLImageElement: typeof HTMLImageElementClass;
  }
}

type Loading = "eager" | "lazy";
