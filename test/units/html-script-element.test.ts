import { describe, it, expect } from "vitest";
import { dom } from "../../mod.ts";

describe("HTMLScriptElement properties", () => {
  it("reflects defer and fetchPriority", () => {
    const script = new dom.HTMLScriptElement();

    expect(script.defer).toBe(false);
    script.defer = true;
    expect(script.defer).toBe(true);
    script.defer = false;
    expect(script.defer).toBe(false);

    script.fetchPriority = "high";
    expect(script.fetchPriority).toBe("high");
  });

  it("reflects the integrity value", () => {
    const script = new dom.HTMLScriptElement();

    script.integrity = "sha256-example";

    expect(script.integrity).toBe("sha256-example");
    expect(script.getAttribute("integrity")).toBe("sha256-example");
  });
});
