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
});
