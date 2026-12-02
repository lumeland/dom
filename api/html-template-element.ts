import {
  $createClone,
  $ownerDocument,
  $parentNode,
  getOuterOrInnerHtml,
  arrayToNode,
  parseFrag,
} from "./_utils.ts";

class HTMLTemplateElementClass extends dom.HTMLElement {
  #content: DOM.DocumentFragment;

  constructor(content: DOM.DocumentFragment) {
    super("template");
    this.#content = content;
  }

  [$createClone](): DOM.HTMLTemplateElement {
    return new dom.HTMLTemplateElement(new dom.DocumentFragment());
  }

  set [$ownerDocument](ownerDocument: DOM.Document | null) {
    super[$ownerDocument] = ownerDocument;
    this.#content[$ownerDocument] = ownerDocument;
  }

  cloneNode(deep = false): DOM.HTMLTemplateElement {
    const newNode = super.cloneNode(deep) as DOM.HTMLTemplateElement;

    if (deep) {
      const content = newNode.content;
      for (const child of this.content.childNodes) {
        content.appendChild(child.cloneNode(deep));
      }
    }

    return newNode;
  }

  get content(): DOM.DocumentFragment {
    return this.#content;
  }

  get innerHTML(): string {
    return getOuterOrInnerHtml(this, false);
  }
  set innerHTML(value: string) {
    const childNodes = this.#content.childNodes;

    for (const child of childNodes) {
      child[$parentNode] = null;
    }
    childNodes.splice(0, childNodes.length);

    if (!value.length) {
      return;
    }

    const parsed = JSON.parse(parseFrag(value, this.localName));
    const nodes = arrayToNode(parsed, this.ownerDocument!).childNodes[0].childNodes;

    for (const child of nodes) {
      child[$parentNode] = this;
    }
    childNodes.push(...nodes);
  }

  get shadowRootClonable(): boolean {
    return this.hasAttribute("shadowrootclonable");
  }
  set shadowRootClonable(value: boolean) {
    if (value) {
      this.setAttribute("shadowrootclonable", "");
    } else {
      this.removeAttribute("shadowrootclonable");
    }
  }
  get shadowRootCustomElementRegistry(): string {
    return this.getAttribute("shadowrootcustomelementregistry") ?? "";
  }
  set shadowRootCustomElementRegistry(value: string) {
    this.setAttribute("shadowrootcustomelementregistry", value);
  }
  get shadowRootDelegatesFocus(): boolean {
    return this.hasAttribute("shadowrootdelegatesfocus");
  }
  set shadowRootDelegatesFocus(value: boolean) {
    if (value) {
      this.setAttribute("shadowrootdelegatesfocus", "");
    } else {
      this.removeAttribute("shadowrootdelegatesfocus");
    }
  }
  get shadowRootMode(): string {
    return this.getAttribute("shadowrootmode") ?? "";
  }
  set shadowRootMode(value: string) {
    this.setAttribute("shadowrootmode", value);
  }
  get shadowRootSerializable(): boolean {
    return this.hasAttribute("shadowrootserializable");
  }
  set shadowRootSerializable(value: boolean) {
    if (value) {
      this.setAttribute("shadowrootserializable", "");
    } else {
      this.removeAttribute("shadowrootserializable");
    }
  }
}

globalThis.dom.HTMLTemplateElement = HTMLTemplateElementClass;

declare global {
  namespace DOM {
    type HTMLTemplateElement = HTMLTemplateElementClass;
  }
  interface DOM {
    HTMLTemplateElement: typeof HTMLTemplateElementClass;
  }
}
