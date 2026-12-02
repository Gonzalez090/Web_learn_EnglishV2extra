# features/dialogue/

บทสนทนาผลัดกันพูด (chat bubble ซ้าย/ขวา) ในบทเรียนและในสถานที่

- มีแล้ว: `dialogue.schema.ts` (เทิร์นตัวละคร/ผู้เรียน + กติกาที่บทสนทนาในสถานที่ใช้ร่วม), `character.schema.ts`
  (content/characters.json + `findCharacterVoiceIssues` ตรวจ voiceId มีจริงและเพศ/วัยตรงกับเสียง,
  `findSharedVoiceIssues` ตัวละครในบทสนทนาเดียวกันห้ามใช้เสียงเดียวกัน)
- ไฟล์หลักต่อไป: `dialogue-bubble.tsx`, `dialogue-player.tsx`
- กฎ: ตัวละครเล่นเสียงก่อน → ผู้เรียนกดไมค์ตอบ → fuzzy match → feedback + คำตอบที่เป็นธรรมชาติกว่า ·
  ทุกเทิร์นมีปุ่ม ฟังซ้ำ / ฟังช้า (playbackRate 0.85 + preservesPitch) / ดูคำแปล / ดูคำอ่านไทย ·
  ทุกเทิร์นมีภาพฉาก · เสียงตัวละครตาม `content/characters.json`
