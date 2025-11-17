import { JSDOM } from "jsdom";

export function getURLsFromHTML(HTMLBody, baseURL) {
  const urls = [];
  const dom = new JSDOM(HTMLBody);
  const linkElms = dom.window.document.body.querySelectorAll("a");
  linkElms.forEach((e) => {
    if (e.href.slice(0, 1) === "/") {
      try {
        const urlObj = new URL(`${baseURL}${e.href}`);
        urls.push(urlObj.href);
      } catch (err) {
        console.log("Error from relative url:", err.message);
      }
    } else {
      try {
        const urlObj = new URL(e.href);
        urls.push(urlObj.href);
      } catch (err) {
        console.log("Error from absolute url:", err.message);
      }
    }
  });
  console.log(urls);

  return urls;
}

export function normalizeUrl(urlString) {
  const urlObj = new URL(urlString);
  const hosPath = `${urlObj.hostname}${urlObj.pathname}`.toLowerCase();
  if (hosPath.length > 0 && hosPath.slice(-1) === "/") {
    return hosPath.slice(0, -1);
  }
  return hosPath;
}
// module.exports = { normalizeUrl, getURLsFromHTML };
