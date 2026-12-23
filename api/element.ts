import {
  checkAncestor,
  $createClone,
  flatNodes,
  getElementsByClassName,
  getElementsByTagName,
  getElementsByTagNameWildcard,
  getOuterOrInnerHtml,
  arrayToNode,
  $ownerElement,
  parseFrag,
  $parentNode,
  $onChange,
  $className,
  reactive,
  matches,
  $normalizeAttr,
  $ownerDocument,
} from "./_utils.ts";

class ElementClass extends dom.ParentNode {
  #classList: DOM.DOMTokenList | null = null;
  #attributes: DOM.NamedNodeMap | null = null;
  [$className]?: (value: unknown) => void;

  constructor(tagName: string) {
    super(tagName.toUpperCase(), dom.NodeType.ELEMENT_NODE);

    this[$className] = reactive((from) => {
      // Changed from classList
      if (from instanceof dom.DOMTokenList) {
        this.setAttribute("class", from.value);
        return;
      }

      // Changed from attributes
      if (from instanceof dom.NamedNodeMap) {
        if (this.#classList) {
          this.#classList.value = from.getNamedItem("class")?.value ?? "";
        }
        return;
      }

      // Changed from the "class" Attr
      if (from instanceof dom.Attr) {
        if (this.#classList) {
          this.#classList.value = from.value;
        }
      }
    });
  }

  [$createClone](): DOM.Element {
    return new dom.Element(this.tagName);
  }

  [$normalizeAttr](name: string): string {
    return name.toLowerCase();
  }

  cloneNode(subtree?: boolean): DOM.Element {
    const clone = super.cloneNode(subtree) as DOM.Element;

    if (this.#attributes) {
      const clonedAttributes = new dom.NamedNodeMap();
      for (const attr of this.#attributes) {
        const clonedAttribute = attr.cloneNode() as DOM.Attr;
        clonedAttribute[$parentNode] = clone;
        clonedAttributes.push(clonedAttribute);
      }
      clone.#attributes = clonedAttributes;
    }
    return clone;
  }

  get attributes(): DOM.NamedNodeMap {
    if (this.#attributes) {
      return this.#attributes;
    }
    this.#attributes = new dom.NamedNodeMap();
    this.#attributes[$ownerElement] = this;
    this.#attributes[$onChange] = () => this[$className]?.(this.#attributes);
    return this.#attributes;
  }

  get classList(): DOM.DOMTokenList {
    if (this.#classList) {
      return this.#classList;
    }
    const classList = new dom.DOMTokenList();
    classList.value = this.getAttribute("class") ?? "";
    classList[$onChange] = () => this[$className]?.(classList);

    return (this.#classList = classList);
  }
  set classList(value: string) {
    this.classList.value = value;
  }
  get className(): string {
    return this.getAttribute("class") ?? "";
  }
  set className(value: string) {
    this.setAttribute("class", value);
  }
  get localName(): string {
    return this.tagName.toLowerCase();
  }
  set nodeValue(_value: string | null) {
    // Ignored
  }
  get nodeValue() {
    return null;
  }
  get namespaceURI(): string | null {
    return "http://www.w3.org/1999/xhtml";
  }
  // to-do: implement prefixes
  get prefix(): string | null {
    return null;
  }
  get tagName(): string {
    return this.nodeName;
  }
  get id(): string {
    return this.getAttribute("id") ?? "";
  }
  set id(value: string) {
    this.setAttribute("id", value);
  }
  get innerHTML(): string {
    return getOuterOrInnerHtml(this, false);
  }
  set innerHTML(value: string) {
    const childNodes = this.childNodes;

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
  get outerHTML(): string {
    return getOuterOrInnerHtml(this, true);
  }
  set outerHTML(value: string | null) {
    const parentNode = this.parentNode;

    if (!parentNode) {
      return;
    }

    if (parentNode.nodeType === dom.NodeType.DOCUMENT_NODE) {
      throw new DOMException("Modifications are not allowed for this document");
    }

    const { parentElement } = this;
    const contextLocalName =
      parentNode.nodeType === dom.NodeType.DOCUMENT_FRAGMENT_NODE
        ? "body"
        : parentElement?.localName;

    const parsed = JSON.parse(parseFrag(value ?? "", contextLocalName));
    const nodes = Array.from(arrayToNode(parsed, this.ownerDocument!).childNodes[0].childNodes);

    for (const child of nodes) {
      child[$parentNode] = parentNode;
    }

    parentNode.childNodes.splice(parentNode.childNodes.indexOf(this), 1, ...nodes);
    this[$parentNode] = null;
  }
  get slot(): string {
    return this.getAttribute("slot") ?? "";
  }
  set slot(value: string) {
    this.setAttribute("slot", value);
  }
  get part(): DOMTokenList {
    throw new Error("to-do");
  }
  set part(value: string) {
    throw new Error("to-do");
  }
  closest<E extends DOM.Element = DOM.Element>(selectors: string): E | null {
    // oxlint-disable-next-line typescript/no-this-alias
    let el: DOM.Element | null = this;

    do {
      if (el.matches(selectors)) return el as E;
      el = el.parentElement;
    } while (el !== null);
    return null;
  }
  getAttribute(qualifiedName: string): string | null {
    qualifiedName = this[$normalizeAttr](qualifiedName);
    return this.#attributes?.getNamedItem(qualifiedName)?.value ?? null;
  }
  getAttributeNS(_namespace: string | null, _localName: string): string | null {
    throw new Error("to-do");
  }
  getAttributeNames(): string[] {
    const names = this.#attributes?.map((attr) => attr.name);
    return names ? Array.from(names) : [];
  }
  getAttributeNode(qualifiedName: string): DOM.Attr | null {
    return this.#attributes?.getNamedItem(qualifiedName) ?? null;
  }
  getAttributeNodeNS(_namespace: string | null, _localName: string): Attr | null {
    throw new Error("to-do");
  }
  getElementsByClassName(classNames: string): DOM.HTMLCollection<DOM.Element> {
    return getElementsByClassName(
      this.childNodes,
      classNames.trim().split(/\s+/),
      new dom.HTMLCollection(),
    );
  }
  getElementsByTagName(qualifiedName: string): DOM.HTMLCollection<DOM.Element> {
    if (qualifiedName === "*") {
      return getElementsByTagNameWildcard(this.childNodes, new dom.HTMLCollection());
    }

    return getElementsByTagName(
      this.childNodes,
      qualifiedName.toUpperCase(),
      new dom.HTMLCollection(),
    );
  }
  getElementsByTagNameNS(
    _namespace: string | null,
    _localName: string,
  ): DOM.HTMLCollection<DOM.Element> {
    throw new Error("to-do");
  }
  getHTML(_options?: GetHTMLOptions): string {
    return this.innerHTML;
  }
  hasAttribute(qualifiedName: string): boolean {
    qualifiedName = this[$normalizeAttr](qualifiedName);
    return !!this.#attributes?.getNamedItem(qualifiedName);
  }
  hasAttributeNS(_namespace: string | null, _localName: string): boolean {
    throw new Error("to-do");
  }
  hasAttributes(): boolean {
    return !!this.#attributes?.length;
  }
  insertAdjacentElement(position: InsertPosition, element: DOM.Element): DOM.Element | null {
    switch (position) {
      case "beforebegin":
        this.before(element);
        return element;
      case "afterbegin":
        this.prepend(element);
        return element;
      case "beforeend":
        this.append(element);
        return element;
      case "afterend":
        this.after(element);
        return element;
      default:
        return null;
    }
  }
  insertAdjacentHTML(position: InsertPosition, string: string): void {
    const parsed = JSON.parse(parseFrag(string, this.localName));
    const nodes = arrayToNode(parsed, this.ownerDocument!).childNodes[0].childNodes;

    switch (position) {
      case "beforebegin":
        return this.before(...nodes);
      case "afterbegin":
        return this.prepend(...nodes);
      case "beforeend":
        return this.append(...nodes);
      case "afterend":
        return this.after(...nodes);
    }
  }
  insertAdjacentText(position: InsertPosition, data: string): void {
    const element = new dom.Text(data);
    element[$ownerDocument] = this.ownerDocument;

    switch (position) {
      case "beforebegin":
        return this.before(element);
      case "afterbegin":
        return this.prepend(element);
      case "beforeend":
        return this.append(element);
      case "afterend":
        return this.after(element);
    }
  }
  matches(selectors: string): boolean {
    return matches(selectors, this);
  }
  removeAttribute(qualifiedName: string): void {
    qualifiedName = this[$normalizeAttr](qualifiedName);
    if (this.hasAttribute(qualifiedName)) {
      this.attributes.removeNamedItem(qualifiedName);
    }
  }
  removeAttributeNS(_namespace: string | null, _localName: string): void {
    throw new Error("to-do");
  }
  removeAttributeNode(attr: DOM.Attr): DOM.Attr {
    const key = this.attributes.indexOf(attr);
    if (key === -1) {
      throw new DOMException("The attribute to remove is not found");
    }
    this.attributes.splice(key, 1);
    attr[$ownerElement] = null;
    return attr;
  }
  setAttribute(qualifiedName: string, value: string): void {
    qualifiedName = this[$normalizeAttr](qualifiedName);
    const existing = this.attributes.getNamedItem(qualifiedName);

    if (existing) {
      existing.value = String(value);
      return;
    }
    const attr = new dom.Attr(qualifiedName);
    attr[$ownerElement] = this;
    attr.value = String(value);
    this.attributes.push(attr);
  }
  setAttributeNS(_namespace: string | null, _qualifiedName: string, _value: string): void {
    throw new Error("to-do");
  }
  setAttributeNode(attr: DOM.Attr): DOM.Attr | null {
    return this.attributes.setNamedItem(attr);
  }
  setAttributeNodeNS(_attr: Attr): Attr | null {
    throw new Error("to-do");
  }
  setHTMLUnsafe(html: string): void {
    this.innerHTML = html;
  }
  toggleAttribute(qualifiedName: string, force?: boolean): boolean {
    qualifiedName = this[$normalizeAttr](qualifiedName);
    const existing = this.attributes.getNamedItem(qualifiedName);

    if (force === true) {
      if (!existing) {
        this.setAttribute(qualifiedName, "");
      }
      return true;
    }

    if (force === false) {
      if (existing) {
        this.removeAttribute(qualifiedName);
      }
      return false;
    }

    if (existing) {
      this.removeAttribute(qualifiedName);
      return false;
    }

    this.setAttribute(qualifiedName, "");
    return true;
  }
  after(...nodes: (DOM.Node | string)[]): void {
    const parentNode = this.parentNode;
    const thisSiblings = parentNode?.childNodes;
    if (!thisSiblings) {
      return;
    }

    checkAncestor(this, nodes);
    const allNodes = flatNodes(nodes);

    for (const node of allNodes) {
      if (node === this) {
        continue;
      }

      const oldSiblings = node.parentNode?.childNodes;
      if (oldSiblings) {
        oldSiblings.splice(oldSiblings.indexOf(node), 1);
      }
      node[$parentNode] = parentNode;
    }

    if (allNodes.includes(this)) {
      thisSiblings.splice(thisSiblings.indexOf(this), 1, ...allNodes);
    } else {
      thisSiblings.splice(thisSiblings.indexOf(this) + 1, 0, ...allNodes);
    }
  }
  before(...nodes: (DOM.Node | string)[]): void {
    const parentNode = this.parentNode;
    const thisSiblings = parentNode?.childNodes;
    if (!thisSiblings) {
      return;
    }

    checkAncestor(this, nodes);
    const allNodes = flatNodes(nodes);

    for (const node of allNodes) {
      if (node === this) {
        continue;
      }

      const oldSiblings = node.parentNode?.childNodes;
      if (oldSiblings) {
        oldSiblings.splice(oldSiblings.indexOf(node), 1);
      }
      node[$parentNode] = parentNode;
    }

    if (allNodes.includes(this)) {
      thisSiblings.splice(thisSiblings.indexOf(this), 1, ...allNodes);
    } else {
      thisSiblings.splice(thisSiblings.indexOf(this), 0, ...allNodes);
    }
  }
  remove(): void {
    const siblings = this.parentNode?.childNodes;
    if (!siblings) {
      return;
    }

    siblings.splice(siblings.indexOf(this), 1);
    this[$parentNode] = null;
  }
  replaceWith(...nodes: (DOM.Node | string)[]): void {
    const parentNode = this.parentNode;
    const thisSiblings = parentNode?.childNodes;
    if (!thisSiblings) {
      return;
    }

    checkAncestor(this, nodes);
    const allNodes = flatNodes(nodes);
    this[$parentNode] = null;

    for (const node of allNodes) {
      if (node !== this) {
        const oldSiblings = node.parentNode?.childNodes;
        if (oldSiblings) {
          oldSiblings.splice(oldSiblings.indexOf(node), 1);
        }
      }
      node[$parentNode] = parentNode;
    }

    thisSiblings.splice(thisSiblings.indexOf(this), 1, ...allNodes);
  }
  get nextElementSibling(): DOM.Element | null {
    const siblings = this.parentElement?.children;

    if (!siblings) {
      return null;
    }

    const index = siblings.indexOf(this);
    return siblings[index + 1] ?? null;
  }
  get previousElementSibling(): DOM.Element | null {
    const siblings = this.parentElement?.children;

    if (!siblings) {
      return null;
    }

    const index = siblings.indexOf(this);
    return index > 0 ? siblings[index - 1] : null;
  }

  get ariaAtomic(): string | null {
    return this.getAttribute("aria-atomic");
  }
  set ariaAtomic(value: string | null) {
    if (value === null) {
      this.removeAttribute("aria-atomic");
    } else {
      this.setAttribute("aria-atomic", value);
    }
  }
  get ariaAutoComplete(): string | null {
    return this.getAttribute("aria-autocomplete");
  }
  set ariaAutoComplete(value: string | null) {
    if (value === null) {
      this.removeAttribute("aria-autocomplete");
    } else {
      this.setAttribute("aria-autocomplete", value);
    }
  }
  get ariaBrailleLabel(): string | null {
    return this.getAttribute("aria-braillelabel");
  }
  set ariaBrailleLabel(value: string | null) {
    if (value === null) {
      this.removeAttribute("aria-braillelabel");
    } else {
      this.setAttribute("aria-braillelabel", value);
    }
  }
  get ariaBrailleRoleDescription(): string | null {
    return this.getAttribute("aria-brailleroledescription");
  }
  set ariaBrailleRoleDescription(value: string | null) {
    if (value === null) {
      this.removeAttribute("aria-brailleroledescription");
    } else {
      this.setAttribute("aria-brailleroledescription", value);
    }
  }
  get ariaBusy(): string | null {
    return this.getAttribute("aria-busy");
  }
  set ariaBusy(value: string | null) {
    if (value === null) {
      this.removeAttribute("aria-busy");
    } else {
      this.setAttribute("aria-busy", value);
    }
  }
  get ariaChecked(): string | null {
    return this.getAttribute("aria-checked");
  }
  set ariaChecked(value: string | null) {
    if (value === null) {
      this.removeAttribute("aria-checked");
    } else {
      this.setAttribute("aria-checked", value);
    }
  }
  get ariaColCount(): string | null {
    return this.getAttribute("aria-colcount");
  }
  set ariaColCount(value: string | null) {
    if (value === null) {
      this.removeAttribute("aria-colcount");
    } else {
      this.setAttribute("aria-colcount", value);
    }
  }
  get ariaColIndex(): string | null {
    return this.getAttribute("aria-colindex");
  }
  set ariaColIndex(value: string | null) {
    if (value === null) {
      this.removeAttribute("aria-colindex");
    } else {
      this.setAttribute("aria-colindex", value);
    }
  }
  get ariaColIndexText(): string | null {
    return this.getAttribute("aria-colindextext");
  }
  set ariaColIndexText(value: string | null) {
    if (value === null) {
      this.removeAttribute("aria-colindextext");
    } else {
      this.setAttribute("aria-colindextext", value);
    }
  }
  get ariaColSpan(): string | null {
    return this.getAttribute("aria-colspan");
  }
  set ariaColSpan(value: string | null) {
    if (value === null) {
      this.removeAttribute("aria-colspan");
    } else {
      this.setAttribute("aria-colspan", value);
    }
  }
  get ariaCurrent(): string | null {
    return this.getAttribute("aria-current");
  }
  set ariaCurrent(value: string | null) {
    if (value === null) {
      this.removeAttribute("aria-current");
    } else {
      this.setAttribute("aria-current", value);
    }
  }
  get ariaDescription(): string | null {
    return this.getAttribute("aria-description");
  }
  set ariaDescription(value: string | null) {
    if (value === null) {
      this.removeAttribute("aria-description");
    } else {
      this.setAttribute("aria-description", value);
    }
  }
  get ariaDisabled(): string | null {
    return this.getAttribute("aria-disabled");
  }
  set ariaDisabled(value: string | null) {
    if (value === null) {
      this.removeAttribute("aria-disabled");
    } else {
      this.setAttribute("aria-disabled", value);
    }
  }
  get ariaExpanded(): string | null {
    return this.getAttribute("aria-expanded");
  }
  set ariaExpanded(value: string | null) {
    if (value === null) {
      this.removeAttribute("aria-expanded");
    } else {
      this.setAttribute("aria-expanded", value);
    }
  }
  get ariaHasPopup(): string | null {
    return this.getAttribute("aria-haspopup");
  }
  set ariaHasPopup(value: string | null) {
    if (value === null) {
      this.removeAttribute("aria-haspopup");
    } else {
      this.setAttribute("aria-haspopup", value);
    }
  }
  get ariaHidden(): string | null {
    return this.getAttribute("aria-hidden");
  }
  set ariaHidden(value: string | null) {
    if (value === null) {
      this.removeAttribute("aria-hidden");
    } else {
      this.setAttribute("aria-hidden", value);
    }
  }
  get ariaInvalid(): string | null {
    return this.getAttribute("aria-invalid");
  }
  set ariaInvalid(value: string | null) {
    if (value === null) {
      this.removeAttribute("aria-invalid");
    } else {
      this.setAttribute("aria-invalid", value);
    }
  }
  get ariaKeyShortcuts(): string | null {
    return this.getAttribute("aria-keyshortcuts");
  }
  set ariaKeyShortcuts(value: string | null) {
    if (value === null) {
      this.removeAttribute("aria-keyshortcuts");
    } else {
      this.setAttribute("aria-keyshortcuts", value);
    }
  }
  get ariaLabel(): string | null {
    return this.getAttribute("aria-label");
  }
  set ariaLabel(value: string | null) {
    if (value === null) {
      this.removeAttribute("aria-label");
    } else {
      this.setAttribute("aria-label", value);
    }
  }
  get ariaLevel(): string | null {
    return this.getAttribute("aria-level");
  }
  set ariaLevel(value: string | null) {
    if (value === null) {
      this.removeAttribute("aria-level");
    } else {
      this.setAttribute("aria-level", value);
    }
  }
  get ariaLive(): string | null {
    return this.getAttribute("aria-live");
  }
  set ariaLive(value: string | null) {
    if (value === null) {
      this.removeAttribute("aria-live");
    } else {
      this.setAttribute("aria-live", value);
    }
  }
  get ariaModal(): string | null {
    return this.getAttribute("aria-modal");
  }
  set ariaModal(value: string | null) {
    if (value === null) {
      this.removeAttribute("aria-modal");
    } else {
      this.setAttribute("aria-modal", value);
    }
  }
  get ariaMultiLine(): string | null {
    return this.getAttribute("aria-multiline");
  }
  set ariaMultiLine(value: string | null) {
    if (value === null) {
      this.removeAttribute("aria-multiline");
    } else {
      this.setAttribute("aria-multiline", value);
    }
  }
  get ariaMultiSelectable(): string | null {
    return this.getAttribute("aria-multiselectable");
  }
  set ariaMultiSelectable(value: string | null) {
    if (value === null) {
      this.removeAttribute("aria-multiselectable");
    } else {
      this.setAttribute("aria-multiselectable", value);
    }
  }
  get ariaOrientation(): string | null {
    return this.getAttribute("aria-orientation");
  }
  set ariaOrientation(value: string | null) {
    if (value === null) {
      this.removeAttribute("aria-orientation");
    } else {
      this.setAttribute("aria-orientation", value);
    }
  }
  get ariaPlaceholder(): string | null {
    return this.getAttribute("aria-placeholder");
  }
  set ariaPlaceholder(value: string | null) {
    if (value === null) {
      this.removeAttribute("aria-placeholder");
    } else {
      this.setAttribute("aria-placeholder", value);
    }
  }
  get ariaPosInSet(): string | null {
    return this.getAttribute("aria-posinset");
  }
  set ariaPosInSet(value: string | null) {
    if (value === null) {
      this.removeAttribute("aria-posinset");
    } else {
      this.setAttribute("aria-posinset", value);
    }
  }
  get ariaPressed(): string | null {
    return this.getAttribute("aria-pressed");
  }
  set ariaPressed(value: string | null) {
    if (value === null) {
      this.removeAttribute("aria-pressed");
    } else {
      this.setAttribute("aria-pressed", value);
    }
  }
  get ariaReadOnly(): string | null {
    return this.getAttribute("aria-readonly");
  }
  set ariaReadOnly(value: string | null) {
    if (value === null) {
      this.removeAttribute("aria-readonly");
    } else {
      this.setAttribute("aria-readonly", value);
    }
  }
  get ariaRelevant(): string | null {
    return this.getAttribute("aria-relevant");
  }
  set ariaRelevant(value: string | null) {
    if (value === null) {
      this.removeAttribute("aria-relevant");
    } else {
      this.setAttribute("aria-relevant", value);
    }
  }
  get ariaRequired(): string | null {
    return this.getAttribute("aria-required");
  }
  set ariaRequired(value: string | null) {
    if (value === null) {
      this.removeAttribute("aria-required");
    } else {
      this.setAttribute("aria-required", value);
    }
  }
  get ariaRoleDescription(): string | null {
    return this.getAttribute("aria-roledescription");
  }
  set ariaRoleDescription(value: string | null) {
    if (value === null) {
      this.removeAttribute("aria-roledescription");
    } else {
      this.setAttribute("aria-roledescription", value);
    }
  }
  get ariaRowCount(): string | null {
    return this.getAttribute("aria-rowcount");
  }
  set ariaRowCount(value: string | null) {
    if (value === null) {
      this.removeAttribute("aria-rowcount");
    } else {
      this.setAttribute("aria-rowcount", value);
    }
  }
  get ariaRowIndex(): string | null {
    return this.getAttribute("aria-rowindex");
  }
  set ariaRowIndex(value: string | null) {
    if (value === null) {
      this.removeAttribute("aria-rowindex");
    } else {
      this.setAttribute("aria-rowindex", value);
    }
  }
  get ariaRowIndexText(): string | null {
    return this.getAttribute("aria-rowindextext");
  }
  set ariaRowIndexText(value: string | null) {
    if (value === null) {
      this.removeAttribute("aria-rowindextext");
    } else {
      this.setAttribute("aria-rowindextext", value);
    }
  }
  get ariaRowSpan(): string | null {
    return this.getAttribute("aria-rowspan");
  }
  set ariaRowSpan(value: string | null) {
    if (value === null) {
      this.removeAttribute("aria-rowspan");
    } else {
      this.setAttribute("aria-rowspan", value);
    }
  }
  get ariaSelected(): string | null {
    return this.getAttribute("aria-selected");
  }
  set ariaSelected(value: string | null) {
    if (value === null) {
      this.removeAttribute("aria-selected");
    } else {
      this.setAttribute("aria-selected", value);
    }
  }
  get ariaSetSize(): string | null {
    return this.getAttribute("aria-setsize");
  }
  set ariaSetSize(value: string | null) {
    if (value === null) {
      this.removeAttribute("aria-setsize");
    } else {
      this.setAttribute("aria-setsize", value);
    }
  }
  get ariaSort(): string | null {
    return this.getAttribute("aria-sort");
  }
  set ariaSort(value: string | null) {
    if (value === null) {
      this.removeAttribute("aria-sort");
    } else {
      this.setAttribute("aria-sort", value);
    }
  }
  get ariaValueMax(): string | null {
    return this.getAttribute("aria-valuemax");
  }
  set ariaValueMax(value: string | null) {
    if (value === null) {
      this.removeAttribute("aria-valuemax");
    } else {
      this.setAttribute("aria-valuemax", value);
    }
  }
  get ariaValueMin(): string | null {
    return this.getAttribute("aria-valuemin");
  }
  set ariaValueMin(value: string | null) {
    if (value === null) {
      this.removeAttribute("aria-valuemin");
    } else {
      this.setAttribute("aria-valuemin", value);
    }
  }
  get ariaValueNow(): string | null {
    return this.getAttribute("aria-valuenow");
  }
  set ariaValueNow(value: string | null) {
    if (value === null) {
      this.removeAttribute("aria-valuenow");
    } else {
      this.setAttribute("aria-valuenow", value);
    }
  }
  get ariaValueText(): string | null {
    return this.getAttribute("aria-valuetext");
  }
  set ariaValueText(value: string | null) {
    if (value === null) {
      this.removeAttribute("aria-valuetext");
    } else {
      this.setAttribute("aria-valuetext", value);
    }
  }
  get role(): string | null {
    return this.getAttribute("role");
  }
  set role(value: string | null) {
    if (value === null) {
      this.removeAttribute("role");
    } else {
      this.setAttribute("role", value);
    }
  }
}

globalThis.dom.Element = ElementClass;

declare global {
  namespace DOM {
    type Element = ElementClass;
  }
  interface DOM {
    Element: typeof ElementClass;
  }
}
