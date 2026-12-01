# features/dialogue/

บทสนทนาผลัดกันพูด (chat bubble ซ้าย/ขวา) ในบทเรียนและในสถานที่

- ไฟล์หลัก: `dialogue-bubble.tsx`, `dialogue-player.tsx`, `dialogue.schema.ts`
- กฎ: ตัวละครเล่นเสียงก่อน → ผู้เรียนกดไมค์ตอบ → fuzzy match → feedback + คำตอบที่เป็นธรรมชาติกว่า ·
  ทุกเทิร์นมีปุ่ม ฟังซ้ำ / ฟังช้า (playbackRate 0.85 + preservesPitch) / ดูคำแปล / ดูคำอ่านไทย ·
  ทุกเทิร์นมีภาพฉาก · เสียงตัวละครตาม `content/characters.json`
