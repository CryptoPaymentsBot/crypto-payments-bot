import { config } from "./src/config.js";

const appType = config("APP");

const API_TYPE_TO_MODULE = {
  API: "./src/api/index.js",
  BOT: "./src/bot/index.js",
  BACKGROUND: "./src/background/index.js",
};

await import(API_TYPE_TO_MODULE[appType]);
