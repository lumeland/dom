import { describe, it, expect } from "vitest";
import { DOMParser } from "../../mod.ts";

describe("Implemented HTMLCollection", () => {
  it("finds elements in HTMLCollection by id or name", () => {
    const document = new DOMParser().parseFromString(
      `
        <main>
          <div id="first" name="primary"></div>
          <span name="secondary"></span>
        </main>
      `,
      "text/html",
    );

    const collection = document.querySelector("main")!.children;

    expect(collection.namedItem("first")).toBe(collection.item(0));
    expect(collection.namedItem("primary")).toBe(collection.item(0));
    expect(collection.namedItem("secondary")).toBe(collection.item(1));
    expect(collection.namedItem("missing")).toBeNull();
  });
});
