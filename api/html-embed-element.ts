import { $createClone } from "./_utils.ts";

class HTMLEmbedElementClass extends dom.HTMLElement {
  constructor() {
    super("EMBED");
  }

  [$createClone](): DOM.HTMLEmbedElement {
    return new dom.HTMLEmbedElement();
  }

  get height(): string {
    throw new Error("to-do");
  }
  set height(value: string) {
    throw new Error("to-do");
  }
  get src(): string {
    return this.getAttribute("src") ?? "";
  }
  set src(value: string) {
    this.setAttribute("src", value);
  }
  get type(): string {
    return this.getAttribute("type") ?? "";
  }
  set type(value: string) {
    this.setAttribute("type", value);
  }
  get width(): string {
    throw new Error("to-do");
  }
  set width(value: string) {
    throw new Error("to-do");
  }
  getSVGDocument(): Document | null {
    throw new Error("to-do");
  }
}

globalThis.dom.HTMLEmbedElement = HTMLEmbedElementClass;

declare global {
  namespace DOM {
    type HTMLEmbedElement = HTMLEmbedElementClass;
  }
  interface DOM {
    HTMLEmbedElement: typeof HTMLEmbedElementClass;
  }
}
