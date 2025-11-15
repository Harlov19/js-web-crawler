function normalizeUrl(urlString) {
  const urlObj = new URL(urlString);
  const hosPath = `${urlObj.hostname}${urlObj.pathname}`.toLowerCase();
  if (hosPath.length > 0 && hosPath.slice(-1) === "/") {
    return hosPath.slice(0, -1);
  }
  return hosPath;
}
module.exports = normalizeUrl;
