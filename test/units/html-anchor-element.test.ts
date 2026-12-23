import { describe, it, expect } from "vitest";
import { DOMParser } from "../../mod.ts";

describe("HTMLAnchorElement.text", () => {
  it("gets and sets the anchor text", () => {
    const document = new DOMParser().parseFromString('<a href="/example"></a>', "text/html");
    const link = document.querySelector<DOM.HTMLAnchorElement>("a")!;

    expect(link.text).toBe("");

    link.text = "Example link";

    expect(link.text).toBe("Example link");
    expect(link.textContent).toBe("Example link");
  });

  it("replaces existing child content", () => {
    const document = new DOMParser().parseFromString("<a><strong>Old</strong></a>", "text/html");
    const link = document.querySelector<DOM.HTMLAnchorElement>("a")!;

    link.text = "New text";

    expect(link.text).toBe("New text");
    expect(link.innerHTML).toBe("New text");
  });

  it("reflects HTMLAnchorElement string and text properties", () => {
    const link = new dom.HTMLAnchorElement();

    link.download = "report.pdf";
    link.hreflang = "en";
    link.ping = "/ping";
    link.referrerPolicy = "no-referrer";
    link.rel = "noopener";
    link.target = "_blank";
    link.text = "Example";
    link.type = "application/pdf";

    expect(link.download).toBe("report.pdf");
    expect(link.getAttribute("download")).toBe("report.pdf");
    expect(link.hreflang).toBe("en");
    expect(link.getAttribute("hreflang")).toBe("en");
    expect(link.ping).toBe("/ping");
    expect(link.getAttribute("ping")).toBe("/ping");
    expect(link.referrerPolicy).toBe("no-referrer");
    expect(link.getAttribute("referrerpolicy")).toBe("no-referrer");
    expect(link.rel).toBe("noopener");
    expect(link.getAttribute("rel")).toBe("noopener");
    expect(link.target).toBe("_blank");
    expect(link.getAttribute("target")).toBe("_blank");
    expect(link.text).toBe("Example");
    expect(link.textContent).toBe("Example");
    expect(link.type).toBe("application/pdf");
    expect(link.getAttribute("type")).toBe("application/pdf");
  });
});
