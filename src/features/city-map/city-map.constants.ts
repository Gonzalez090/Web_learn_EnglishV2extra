/** slug ของสถานที่ในแผนที่เมือง (content/places.json ต้องมีครบทุกตัว) */
export const PLACE_SLUGS = [
  "home",
  "park",
  "store",
  "cafe",
  "school",
  "restaurant",
  "station",
  "hospital",
  "airport-hotel",
  "bank-post",
  "office",
] as const;

/** ระดับความสนิทกับคนประจำที่ เรียงจากน้อยไปมาก — ตรงกับ enum RelationshipLevel ใน prisma/schema.prisma */
export const RELATIONSHIP_LEVELS = ["STRANGER", "ACQUAINTANCE", "FRIEND", "CLOSE_FRIEND"] as const;
