import { normalizeUrl, getURLsFromHTML } from "./crawler.js";
import { test, expect } from "@jest/globals";

test("stripe protocols", () => {
  const input = "https://blog.boot.div/path";
  const actual = normalizeUrl(input);
  const expected = "blog.boot.div/path";
  expect(actual).toEqual(expected);
});
test("stripe trailign slashes", () => {
  const input = "https://blog.boot.div/path/";
  const actual = normalizeUrl(input);
  const expected = "blog.boot.div/path";
  expect(actual).toEqual(expected);
});
test("normalizeURLs capitals", () => {
  const input = "https://Blog.boot.div/path/";
  const actual = normalizeUrl(input);
  const expected = "blog.boot.div/path";
  expect(actual).toEqual(expected);
});

test("getURLsFromHTML both absolute and relative", () => {
  const inputHTMLBody = `
    <html>
        <body>
          <a href="https://blog.boot.dev/path1/">Boot.dev blog path1</a>
          <a href="/path2/">Boot.dev blog path2</a>
        </body>   
    </html>`;
  const inputBaseURL = "https://blog.boot.dev";
  const expected = [
    "https://blog.boot.dev/path1/",
    "https://blog.boot.dev/path2/",
  ];
  const actual = getURLsFromHTML(inputHTMLBody, inputBaseURL);
  expect(actual).toEqual(expected);
});

test("getURLsFromHTML invalidURL", () => {
  const inputHTMLBody = `
    <html>
        <body>
          <a href="invalid">InvalidURL</a>
        </body>   
    </html>`;
  const inputBaseURL = "https://blog.boot.dev";
  const expected = [];
  const actual = getURLsFromHTML(inputHTMLBody, inputBaseURL);
  expect(actual).toEqual(expected);
});
