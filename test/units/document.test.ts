import { describe, it, expect } from "vitest";
import { DOMParser } from "../../mod.ts";

describe("Document", () => {
  it("Document.title sets title element value", () => {
    const doc = new DOMParser().parseFromString(
      `<!DOCTYPE html><html><head><title>foo</title></head><body></body></html>`,
      "text/html",
    );
    expect(doc.title).toBe("foo");
    doc.title = "bar";
    expect(doc.title).toBe("bar");
    expect(doc.querySelector("title")?.textContent).toBe("bar");
  });

  it("Document.title adds missing title element", () => {
    const doc = new DOMParser().parseFromString(
      `<!DOCTYPE html><html><head></head><body></body></html>`,
      "text/html",
    );
    expect(doc.title).toBe("");
    doc.title = "foo";
    expect(doc.title).toBe("foo");
    expect(doc.querySelector("title")?.textContent).toBe("foo");
  });

  it("Document.title does not add title missing head element", () => {
    const doc = new DOMParser().parseFromString(
      `<!DOCTYPE html><html><head></head><body></body></html>`,
      "text/html",
    );
    doc.head?.remove();
    expect(doc.title).toBe("");
    doc.title = "foo";
    expect(doc.title).toBe("");
    expect(doc.querySelector("title")).toBeNull();
  });

  it("returns descendants through all", () => {
    const document = new dom.Document();
    const list = document.createElement("ul");
    list.appendChild(document.createElement("li"));
    document.appendChild(list);

    expect(document.all).toHaveLength(2);
  });

  it("returns the implemented defaults", () => {
    const document = new dom.Document();

    expect(document.characterSet).toBe("UTF-8");
    expect(document.inputEncoding).toBe(document.characterSet);
    expect(document.currentScript).toBeNull();
    expect(document.hidden).toBe(false);
    expect(document.pictureInPictureEnabled).toBe(false);
    expect(document.applets).toHaveLength(0);
  });

  it("returns matching element collections", () => {
    const document = new dom.Document();
    for (const tag of ["embed", "form", "img", "a", "script"]) {
      document.appendChild(document.createElement(tag));
    }

    expect(document.embeds).toHaveLength(1);
    expect(document.forms).toHaveLength(1);
    expect(document.images).toHaveLength(1);
    expect(document.links).toHaveLength(1);
    expect(document.scripts).toHaveLength(1);
    expect(document.plugins).toHaveLength(1);
  });

  it("formats lastModified as a date and time", () => {
    const document = new dom.Document();

    expect(document.lastModified).toMatch(/^\d{2}-\d{2}-\d{4} \d{2}:\d{2}:\d{2}$/);
  });

  it("sets ownerDocument on a created attribute", () => {
    const document = new dom.Document();
    const attribute = document.createAttribute("title");

    expect(attribute.name).toBe("title");
    expect(attribute.ownerDocument).toBe(document);
  });
});
