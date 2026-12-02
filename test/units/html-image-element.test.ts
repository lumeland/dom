import { describe, it, expect } from "vitest";
import { dom } from "../../mod.ts";

describe("HTMLImageElement properties", () => {
  it("reflects image attributes and defaults", () => {
    const image = new dom.HTMLImageElement();

    expect(image.decoding).toBe("auto");
    expect(image.fetchPriority).toBe("auto");
    expect(image.loading).toBe("eager");

    image.alt = "A landscape";
    image.decoding = "async";
    image.fetchPriority = "high";
    image.loading = "lazy";
    image.referrerPolicy = "no-referrer";
    image.sizes = "100vw";
    image.src = "/image.png";
    image.srcset = "/image-2x.png 2x";

    expect(image.alt).toBe("A landscape");
    expect(image.decoding).toBe("async");
    expect(image.fetchPriority).toBe("high");
    expect(image.loading).toBe("lazy");
    expect(image.referrerPolicy).toBe("no-referrer");
    expect(image.sizes).toBe("100vw");
    expect(image.src).toBe("/image.png");
    expect(image.srcset).toBe("/image-2x.png 2x");
  });
});
