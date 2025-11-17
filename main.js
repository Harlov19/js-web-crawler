import { crawlPage } from "./crawler.js";

function main() {
  if (process.argv.length < 3) {
    console.log("No website provided.");
    process.exit(1);
  } else if (process.argv.length > 3) {
    console.log("Too many arguments.");
    process.exit(1);
  } else {
    const baseURL = process.argv[2];
    console.log(`Started crawling ${baseURL}`);
    crawlPage(baseURL);
  }
}

main();
