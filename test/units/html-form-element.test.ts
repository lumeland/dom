import { describe, it, expect } from "vitest";
import { dom } from "../../mod.ts";

describe("HTMLFormElement properties", () => {
  it("reflects form attributes", () => {
    const form = new dom.HTMLFormElement();

    form.acceptCharset = "utf-8";
    form.action = "/submit";
    form.autocomplete = "off";
    form.method = "POST";
    form.name = "example";
    form.noValidate = true;
    form.rel = "help";
    form.target = "_blank";

    expect(form.acceptCharset).toBe("utf-8");
    expect(form.action).toBe("/submit");
    expect(form.autocomplete).toBe("off");
    expect(form.method).toBe("post");
    expect(form.name).toBe("example");
    expect(form.noValidate).toBe(true);
    expect(form.rel).toBe("help");
    expect(form.target).toBe("_blank");

    form.noValidate = false;
    expect(form.noValidate).toBe(false);
  });

  it("keeps encoding and enctype in sync", () => {
    const form = new dom.HTMLFormElement();

    form.encoding = "multipart/form-data";
    expect(form.enctype).toBe("multipart/form-data");

    form.enctype = "text/plain";
    expect(form.encoding).toBe("text/plain");
  });
});
