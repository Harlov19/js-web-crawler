const normalizeUrl = require("./crawler.js");
const { test, expect } = require("@jest/globals");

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
