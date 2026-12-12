import express from "express";
import OpenAI from "openai";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();
const app = express();
const port = process.env.PORT || 3000;
const __dirname = path.dirname(fileURLToPath(import.meta.url));

app.use(express.json({ limit: "20kb" }));
app.use(express.static(path.join(__dirname, "public")));

app.get("/", (_req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

const client = process.env.OPENAI_API_KEY
  ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
  : null;

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, aiConfigured: Boolean(client) });
});

const languageNames = {
  uz: "o‘zbek tilida",
  kaa: "qoraqalpoq tilida",
  ru: "rus tilida",
  tr: "turk tilida",
  en: "ingliz tilida"
};

app.post("/api/tutor", async (req, res) => {
  try {
    if (!client) {
      return res.status(503).json({
        error: "AI API kaliti serverda sozlanmagan. Katta yoshli administrator .env faylini sozlashi kerak."
      });
    }
    const { question, grade, subject, language } = req.body ?? {};
    if (typeof question !== "string" || !question.trim() || question.length > 1200) {
      return res.status(400).json({ error: "Savol bo‘sh bo‘lmasin va 1200 belgidan oshmasin." });
    }
    const g = Number(grade);
    if (!Number.isInteger(g) || g < 1 || g > 11) {
      return res.status(400).json({ error: "Sinf 1 dan 11 gacha bo‘lishi kerak." });
    }
    const lang = languageNames[language] ? language : "uz";
    const safeSubject = typeof subject === "string" ? subject.slice(0, 80) : "Umumiy fan";
    const instructions = `
Siz AI Bilim Platform ichidagi maktab o‘quvchilari uchun AI Ustozsiz.
O‘quvchi ${g}-sinfda o‘qiydi. Fan: ${safeSubject}.
Javobni ${languageNames[lang]} bering.
Yoshga mos, muloyim, aniq va sodda tushuntiring. Murakkab mavzuni kichik bosqichlarga ajrating.
Faqat tayyor javobni bermang: fikrlash va o‘rganish yo‘lini ham ko‘rsating.
Agar masala bo‘lsa, yechim bosqichlarini tushuntiring.
Agar savol noaniq bo‘lsa, bitta qisqa aniqlashtiruvchi savol bering.
Zararli, xavfli yoki yoshga mos bo‘lmagan so‘rovlarga xavfsiz tarzda rad javobini bering va foydali ta’limiy yo‘nalishga qaytaring.
O‘zingizni shifokor, advokat yoki boshqa mutaxassis sifatida ko‘rsatmang.
Shaxsiy ma’lumotlarni so‘ramang.
Javob oxirida kerak bo‘lsa, o‘quvchiga mavzu bo‘yicha bitta kichik mashq taklif qiling.
`;
    const response = await client.responses.create({
      model: process.env.OPENAI_MODEL || "gpt-5.5",
      instructions,
      input: question.trim(),
      max_output_tokens: 700
    });
    res.json({ answer: response.output_text || "Kechirasiz, hozir javob tayyorlay olmadim." });
  } catch (err) {
    console.error("Tutor API error:", err?.status || "", err?.message || "Unknown error");
    res.status(500).json({ error: "AI javobini olishda xatolik yuz berdi. Server sozlamalarini tekshiring." });
  }
});

app.listen(port, () => {
  console.log(`AI Bilim Platform ishga tushdi: http://localhost:${port}`);
});
