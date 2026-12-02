import { describe, it, expect } from "vitest";
import { dom } from "../../mod.ts";

describe("Element APIs", () => {
  it("getHTML returns the element's innerHTML", () => {
    const document = new dom.Document();
    const element = document.createElement("div");
    element.innerHTML = "<p>hello</p>";

    expect(element.getHTML()).toBe(element.innerHTML);
    expect(element.getHTML()).toBe("<p>hello</p>");
  });

  it("setHTMLUnsafe replaces the element's content", () => {
    const document = new dom.Document();
    const element = document.createElement("div");
    element.innerHTML = "<p>old</p>";

    element.setHTMLUnsafe("<span>new</span>");

    expect(element.innerHTML).toBe("<span>new</span>");
  });

  it("reports whether it has attributes", () => {
    const document = new dom.Document();
    const element = document.createElement("div");

    expect(element.hasAttributes()).toBe(false);

    element.setAttribute("title", "hello");
    expect(element.hasAttributes()).toBe(true);

    element.removeAttribute("title");
    expect(element.hasAttributes()).toBe(false);
  });

  it.each([
    ["beforebegin", ["B", "SPAN"], ["I"]],
    ["afterbegin", ["SPAN"], ["B", "I"]],
    ["beforeend", ["SPAN"], ["I", "B"]],
    ["afterend", ["SPAN", "B"], ["I"]],
  ] as const)("inserts an element at %s", (position, parentTags, targetTags) => {
    const document = new dom.Document();
    const parent = document.createElement("div");
    const target = document.createElement("span");
    target.appendChild(document.createElement("i"));
    parent.appendChild(target);

    const inserted = document.createElement("b");

    expect(target.insertAdjacentElement(position, inserted)).toBe(inserted);
    expect(Array.from(parent.children).map((child) => child.tagName)).toEqual(parentTags);
    expect(Array.from(target.children).map((child) => child.tagName)).toEqual(targetTags);
  });

  it.each([
    ["beforebegin", ["#text", "SPAN"], ["I"]],
    ["afterbegin", ["SPAN"], ["#text", "I"]],
    ["beforeend", ["SPAN"], ["I", "#text"]],
    ["afterend", ["SPAN", "#text"], ["I"]],
  ] as const)(
    "inserts text at %s and assigns its ownerDocument",
    (position, parentNodes, targetNodes) => {
      const document = new dom.Document();
      const parent = document.createElement("div");
      const target = document.createElement("span");
      target.appendChild(document.createElement("i"));
      parent.appendChild(target);

      target.insertAdjacentText(position, "hello");

      expect(Array.from(parent.childNodes).map((node) => node.nodeName)).toEqual(parentNodes);
      expect(Array.from(target.childNodes).map((node) => node.nodeName)).toEqual(targetNodes);

      const insertedText = [...parent.childNodes, ...target.childNodes].find(
        (node) => node.nodeType === dom.NodeType.TEXT_NODE,
      );
      expect(insertedText?.nodeValue).toBe("hello");
      expect(insertedText?.ownerDocument).toBe(document);
    },
  );

  it.each([
    ["afterbegin", "<b>new</b><i>old</i>"],
    ["beforeend", "<i>old</i><b>new</b>"],
  ] as const)("inserts HTML at %s", (position, expected) => {
    const document = new dom.Document();
    const element = document.createElement("div");
    element.innerHTML = "<i>old</i>";

    element.insertAdjacentHTML(position, "<b>new</b>");

    expect(element.innerHTML).toBe(expected);
  });

  it.each([
    ["beforebegin", "<b>new</b><span>target</span>"],
    ["afterend", "<span>target</span><b>new</b>"],
  ] as const)("inserts HTML at %s relative to the element", (position, expected) => {
    const document = new dom.Document();
    const parent = document.createElement("div");
    const element = document.createElement("span");
    element.textContent = "target";
    parent.appendChild(element);

    element.insertAdjacentHTML(position, "<b>new</b>");

    expect(parent.innerHTML).toBe(expected);
  });
});

describe("HTMLElement properties", () => {
  it("reflects hidden independently of draggable", () => {
    const element = new dom.HTMLElement("div");

    element.hidden = true;
    expect(element.hidden).toBe(true);
    expect(element.hasAttribute("hidden")).toBe(true);
    expect(element.draggable).toBe(false);

    element.hidden = false;
    expect(element.hidden).toBe(false);
    expect(element.hasAttribute("hidden")).toBe(false);
  });

  it("reflects common string properties", () => {
    const element = new dom.HTMLElement("div");

    element.autocapitalize = "words";
    element.lang = "en";
    element.title = "Example";
    element.contentEditable = "true";
    element.enterKeyHint = "done";
    element.inputMode = "numeric";

    expect(element.autocapitalize).toBe("words");
    expect(element.lang).toBe("en");
    expect(element.title).toBe("Example");
    expect(element.contentEditable).toBe("true");
    expect(element.enterKeyHint).toBe("done");
    expect(element.inputMode).toBe("numeric");
  });

  it("reflects boolean properties", () => {
    const element = new dom.HTMLElement("div");

    element.inert = true;
    element.autofocus = true;
    expect(element.inert).toBe(true);
    expect(element.autofocus).toBe(true);

    element.inert = false;
    element.autofocus = false;
    expect(element.inert).toBe(false);
    expect(element.autofocus).toBe(false);
  });

  it("uses the expected default tab index and reflects explicit values", () => {
    const link = new dom.HTMLElement("a");
    const div = new dom.HTMLElement("div");

    expect(link.tabIndex).toBe(0);
    expect(div.tabIndex).toBe(-1);

    div.tabIndex = 3;
    expect(div.tabIndex).toBe(3);
  });
});
