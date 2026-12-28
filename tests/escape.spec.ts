import { describe, it, expect } from "vitest";
import dedent from "dedent";

import { process } from "./util/index.js";

describe("escaping with a double backslash", () => {
  // "dedent" keeps the backslashes, so the inputs are as they are written in an editor

  // ******************************************
  it("needs exactly two backslashes, since markdown removes a single one", async () => {
    const input = dedent`
      a\==b and c==d

      a\\==b and c==d
    `;

    expect(await process(input)).toMatchInlineSnapshot(`
      "
      <p>a<mark class="flexible-marker flexible-marker-default">b and c</mark>d</p>
      <p>a==b and c==d</p>
      "
    `);
  });

  // ******************************************
  it("works for the markers with a color, and for the empty ones", async () => {
    const input = dedent`
      \\=r=text==

      =r=text\\== text==

      \\==== and \\=r===
    `;

    expect(await process(input)).toMatchInlineSnapshot(`
      "
      <p>=r=text==</p>
      <p><mark class="flexible-marker flexible-marker-red">text== text</mark></p>
      <p>==== and =r===</p>
      "
    `);
  });

  // ******************************************
  it("works if there is another phrasing content between", async () => {
    const input = dedent`
      a\\==b **bold** c==d

      a==b **bold** c\\==d

      ==a\\==b **bold** c==
    `;

    expect(await process(input)).toMatchInlineSnapshot(`
      "
      <p>a==b <strong>bold</strong> c==d</p>
      <p>a==b <strong>bold</strong> c==d</p>
      <p><mark class="flexible-marker flexible-marker-default">a==b <strong>bold</strong> c</mark></p>
      "
    `);
  });
});
