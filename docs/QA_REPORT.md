# QA_REPORT — ตรวจเนื้อหาอัตโนมัติ

> สร้างโดย `npm run content:audit` · ตรวจเฉพาะเนื้อหาที่เผยแพร่ (verified + approved) · 854 ข้อ · 21 บทเรียน
> ไม่แทนการตรวจโดยคน — ใช้หาจุดที่ควรดูซ้ำ

## สรุปต่อวิชา

| วิชา | ข้อ | หน่วยให้คะแนน | ชนิด | ระดับ | ที่มา | มีคำใบ้ |
|---|---:|---:|---|---|---|---:|
| ภาษาจีน | 97 | 97 | mcq 79, fill_blank 11, matching 5, ordering 2 | medium 55, easy 38, challenging 4 | adapted 97 | 100% |
| ภาษาอังกฤษ | 177 | 194 | fill_blank 136, mcq 35, reading 4, matching 2 | easy 89, medium 82, challenging 6 | adapted 152, generated 25 | 100% |
| สุขศึกษา | 67 | 67 | mcq 39, fill_blank 10, classification 4, short_answer 4, ordering 3, multi_select 3, matching 3, true_false 1 | easy 38, medium 28, challenging 1 | adapted 67 | 100% |
| ประวัติศาสตร์ | 71 | 71 | mcq 54, short_answer 10, multi_select 3, fill_blank 2, ordering 1, matching 1 | easy 32, medium 32, challenging 7 | adapted 71 | 100% |
| คณิตศาสตร์ | 152 | 152 | fill_blank 88, mcq 46, true_false 12, matching 3, classification 3 | medium 76, challenging 39, easy 37 | adapted 146, generated 6 | 100% |
| วิทยาศาสตร์ | 84 | 84 | mcq 53, short_answer 11, fill_blank 7, matching 4, multi_select 3, ordering 2, classification 2, true_false 2 | medium 39, easy 36, challenging 9 | adapted 83, generated 1 | 100% |
| สังคมศึกษา | 61 | 61 | mcq 40, fill_blank 6, multi_select 4, short_answer 4, matching 3, classification 2, ordering 1, true_false 1 | easy 35, medium 20, challenging 6 | adapted 61 | 100% |
| ภาษาไทย | 145 | 145 | mcq 120, classification 10, short_answer 6, matching 5, multi_select 4 | medium 87, easy 53, challenging 5 | adapted 137, generated 8 | 100% |

## ปัญหาที่ต้องแก้ (0)

ไม่พบ ✅

## ข้อสังเกต (4)

- `sc-ws03-011` — คำตอบที่ถูกยาวกว่าตัวเลือกอื่นมาก (อาจเดาได้จากความยาว)
- `sc-ws03-025` — คำตอบที่ถูกยาวกว่าตัวเลือกอื่นมาก (อาจเดาได้จากความยาว)
- `sc-ws04-019` — คำตอบที่ถูกยาวกว่าตัวเลือกอื่นมาก (อาจเดาได้จากความยาว)
- `so-ws03-006` — คำตอบที่ถูกยาวกว่าตัวเลือกอื่นมาก (อาจเดาได้จากความยาว)

## หัวข้อที่มีคำถามน้อยกว่า 3 ข้อ (1)

| วิชา | หัวข้อ | ข้อ |
|---|---|---:|
| ภาษาไทย | บทที่ 10 นอกเมือง ในกรุง (`thai.reading.ch10`) | 2 |

## โจทย์ที่ใช้ข้อความเดียวกันมากกว่า 5 ข้อ (ตัวเลือก/เฉลยต่างกัน — ตรวจว่าไม่สับสน)

ไม่มี ✅
