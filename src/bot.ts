import TelegramBot from "node-telegram-bot-api";
import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

const bot = new TelegramBot(process.env.TELEGRAM_TOKEN!, { polling: true });

console.log("🤖 Bot do Telegram conectado ao OpenRouter!");

bot.on("message", async (msg) => {
  const chatId = msg.chat.id;
  const text = msg.text;

  if (!text) return;

  console.log("📩 Mensagem recebida:", text);

  try {
    // Faz a requisição para o modelo via OpenRouter
    const response = await axios.post(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        model: "meta-llama/llama-3.1-8b-instruct", // ou "gpt-4o-mini", "anthropic/claude-3.5-sonnet"
        messages: [
          { role: "system", content: "Você é um assistente amigável e prestativo." },
          { role: "user", content: text },
        ],
      },
      {
        headers: {
          "Authorization": `Bearer ${process.env.OPENROUTER_API_KEY}`,
          "HTTP-Referer": "https://seusite.com", // opcional
          "X-Title": "PokeZapBot", // nome do app
        },
      }
    );

    const resposta = response.data.choices[0].message.content;
    await bot.sendMessage(chatId, resposta);
  } catch (error: any) {
    console.error("❌ Erro ao responder:", error.response?.data || error.message);
    await bot.sendMessage(chatId, "⚠️ Ocorreu um erro ao processar sua mensagem.");
  }
});
