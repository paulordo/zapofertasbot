import "dotenv/config";
import { Bot } from "grammy";
import { handleMessage } from "./src/bot/handler";

const bot = new Bot(process.env.BOT_TOKEN!);

bot.on("message:text", handleMessage);

bot.start();
console.log("KEY:", process.env.GEMINI_API_KEY);
console.log("Bot rodando...");