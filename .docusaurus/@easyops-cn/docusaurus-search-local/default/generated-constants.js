import lunr from "/home/nerus-dev/dev/docs/consultorio_manual/node_modules/lunr/lunr.js";
require("/home/nerus-dev/dev/docs/consultorio_manual/node_modules/lunr-languages/lunr.stemmer.support.js")(lunr);
require("/home/nerus-dev/dev/docs/consultorio_manual/node_modules/lunr-languages/lunr.es.js")(lunr);
export const removeDefaultStopWordFilter = [];
export const language = ["es"];
export const searchIndexUrl = "search-index{dir}.json?_=148562fa";
export const searchResultLimits = 8;
export const fuzzyMatchingDistance = 1;