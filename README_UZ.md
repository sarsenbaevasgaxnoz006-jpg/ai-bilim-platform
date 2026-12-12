# AI Bilim Platform — 5 tilli boshlang‘ich loyiha

## Nimalar bor?
- Telefon va kompyuterga mos sayt.
- 1–11-sinf tanlash.
- O‘zbek, qoraqalpoq, rus, turk va ingliz tillarida interfeys.
- AI Ustoz uchun server endpoint.
- Brauzer qo‘llasa, ovozli savol kiritish va javobni ovoz chiqarib o‘qish.

## Muhim
ZIP ichidagi sayt tayyor boshlang‘ich loyiha, lekin AI javoblari API sozlanmaguncha ishlamaydi.
Ovozli o‘qish brauzerning mavjud ovozlariga bog‘liq. Qoraqalpoq va o‘zbek ovozlari har bir qurilmada mavjud bo‘lmasligi mumkin.

## Ishga tushirish
1. Node.js o‘rnatilgan kompyuter yoki bulutli Node muhiti kerak.
2. Terminalda loyiha papkasida `npm install` bajaring.
3. `.env.example` faylidan `.env` nusxa yarating.
4. `.env` ichiga API kalitini va hisobingizda mavjud model nomini kiriting:
   - `OPENAI_API_KEY=...`
   - `OPENAI_MODEL=...`
5. `npm start` buyrug‘ini bajaring.
6. Brauzerda `http://localhost:3000` manzilini oching.

## Xavfsizlik
- API kalitini hech qachon saytning HTML/JavaScript qismiga yozmang.
- Kalitni ChatGPT suhbatiga yubormang.
- Voyaga yetmagan foydalanuvchi bo‘lsangiz, API hisobi, kalit va to‘lovlarni ota-ona yoki mas’ul katta kishi boshqarsin.
- `.env` faylini GitHub yoki boshqa ochiq joyga yuklamang.

## Telefon orqali
Telefon brauzerida saytni ko‘rish va matnlarni tahrirlash mumkin. Serverni ishga tushirish va API kalitini sozlash uchun bulutli Node muhiti yoki kompyuter qulayroq.
