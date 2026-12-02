import { describe, it, expect } from "vitest";
import { DOMParser } from "../../mod.ts";

describe("Select", () => {
  it("New parsing rules", () => {
    const dom = new DOMParser().parseFromString(
      `<script>console.log("foo");</script>`,
      "text/html",
    );
    const script = dom.querySelector<DOM.HTMLScriptElement>("script")!;

    expect(script.tagName).toBe("SCRIPT");
    expect(script.noModule).toBeFalsy();
    script.setAttribute("nomodule", "");
    expect(script.noModule).toBeTruthy();
    expect(script.referrerPolicy).toBe("no-referrer-when-downgrade");
    expect(script.src).toBe("");
    expect(script.text).toBe(`console.log("foo");`);
    expect(script.type).toBe("");
    script.setAttribute("type", "module");
    expect(script.type).toBe("module");
  });
});
