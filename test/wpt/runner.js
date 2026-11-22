import { styleText } from "node:util";
import { glob } from "node:fs/promises";
import { runTest } from "./wpt.js";

const patterns = [
  "wpt/html/dom/documents/dom-tree-accessors/document.title-01.html",
  "wpt/html/dom/documents/dom-tree-accessors/document.title-02.xhtml",
  "wpt/html/dom/documents/dom-tree-accessors/document.title-05.html",
  "wpt/html/dom/documents/dom-tree-accessors/document.head-01.html",
];

for (const pattern of patterns) {
  for await (const file of glob(pattern)) {
    const { tests } = await runTest(file);
    console.log();
    console.log(file);

    for (const test of tests) {
      if (test.status === 0) {
        console.log(styleText(["green"], `- PASS`));
        continue;
      }

      console.log(styleText(["red"], `- FAIL: ${test.name}`));
      console.log(styleText(["red"], `        ${test.message}`));
    }
  }
}
