// Data journey: which stage of a product's life each data point usually comes from.
// The stage of each data point is OUR ASSUMPTION (a factory may do it differently). Field numbers (n) match fields.ts and are permanent IDs.
export type Stage = { key: string; en: string; bn: string; ns: number[] };
export const STAGES: Stage[] = [
  { key: "setup", en: "1. Tech pack and buyer set-up", bn: "১. টেক প্যাক ও ক্রেতার সেট-আপ", ns: [1, 2, 3, 4, 5, 6, 7, 45, 46, 47, 48, 54, 55, 56, 59] },
  { key: "sourcing", en: "2. Sourcing and materials", bn: "২. সোর্সিং ও উপাদান", ns: [12, 13, 19, 20, 21, 25, 26, 27, 28, 29, 30, 53, 57] },
  { key: "making", en: "3. Production and factory records", bn: "৩. উৎপাদন ও কারখানার রেকর্ড", ns: [8, 9, 10, 11, 38, 49, 50, 51, 52] },
  { key: "qc", en: "4. Testing and quality control", bn: "৪. পরীক্ষা ও মান নিয়ন্ত্রণ", ns: [14, 15, 16, 17, 18] },
  { key: "label", en: "5. Labels, care and end of life", bn: "৫. লেবেল, যত্ন ও জীবনের শেষ", ns: [22, 23, 24, 34, 35, 36, 37, 39, 40, 41, 42, 43, 44, 58] },
  { key: "ship", en: "6. Footprint and shipment", bn: "৬. ফুটপ্রিন্ট ও চালান", ns: [31, 32, 33] },
];
