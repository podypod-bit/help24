// Generated from the Help24 web app content. Phone numbers are the same in both languages.
import type { Category, NearbyKind } from "./types";

export const CATEGORIES: Category[] = [
  {
    "id": "intruder",
    "nearbyKind": "police",
    "tint": "#FDE2E4",
    "color": "#B3141F",
    "icon": "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10zM12 8v4M12 16h.01",
    "th": "มีคนร้าย / ถูกบุกรุก",
    "en": "Intruder / Criminal",
    "keywords": "คนร้าย ขโมยเข้าบ้าน งัด บุกรุก ปล้น intruder robber burglar break in",
    "camera": true,
    "mapsQuery": "สถานีตำรวจ",
    "lines": [
      {
        "number": "191",
        "th": "ตำรวจ (เหตุด่วนเหตุร้าย)",
        "en": "Police emergency"
      }
    ],
    "doNow": [
      {
        "th": "ถ้าหนีได้ ให้ออกไปที่ปลอดภัยก่อน",
        "en": "If you can get out safely, leave first"
      },
      {
        "th": "ถ้าหนีไม่ได้ ซ่อนในห้องที่ล็อกได้ ปิดเสียงมือถือ",
        "en": "If not, hide in a lockable room and silence your phone"
      },
      {
        "th": "โทร 191 พูดเบา ๆ หรือส่งข้อความพร้อมพิกัดให้ญาติ",
        "en": "Call 191 quietly, or send a message with your location"
      },
      {
        "th": "จำรูปพรรณคนร้าย เสื้อผ้า ทะเบียนรถ ทิศทางหนี",
        "en": "Note appearance, clothes, plate number, direction of escape"
      }
    ],
    "dont": [
      {
        "th": "ไม่ต่อสู้แย่งทรัพย์สิน ชีวิตสำคัญกว่า",
        "en": "Don't fight over belongings — your life matters more"
      },
      {
        "th": "ถ้ากลับบ้านแล้วเห็นร่องรอยงัดแงะ อย่าเข้าไป ให้รอตำรวจ",
        "en": "If you find signs of a break-in, don't go inside; wait for police"
      }
    ],
    "tell": [
      {
        "th": "ที่อยู่และจุดสังเกต",
        "en": "Address and landmarks"
      },
      {
        "th": "คนร้ายกี่คน มีอาวุธไหม",
        "en": "Number of suspects, any weapons"
      },
      {
        "th": "คนร้ายยังอยู่ในบ้านไหม คนในบ้านอยู่ตรงไหน",
        "en": "Are they still inside? Where are you?"
      }
    ]
  },
  {
    "id": "medical",
    "nearbyKind": "hospital",
    "tint": "#FDE2E4",
    "color": "#B3141F",
    "icon": "M9 3h6v6h6v6h-6v6H9v-6H3V9h6z",
    "th": "เจ็บป่วยฉุกเฉิน / โรงพยาบาล",
    "en": "Medical emergency / Hospital",
    "keywords": "ป่วย หมดสติ หัวใจ เลือด หายใจไม่ออก โรงพยาบาล ambulance hospital sick unconscious bleeding",
    "camera": false,
    "mapsQuery": "โรงพยาบาล",
    "lines": [
      {
        "number": "1669",
        "th": "เจ็บป่วยฉุกเฉิน (สพฉ.) ฟรี 24 ชม.",
        "en": "Emergency medical service, free 24h"
      },
      {
        "number": "1554",
        "th": "หน่วยแพทย์กู้ชีวิต วชิรพยาบาล (กทม.)",
        "en": "Vajira rescue unit (Bangkok)"
      }
    ],
    "doNow": [
      {
        "th": "ดูความปลอดภัยรอบตัวก่อนเข้าไปช่วย",
        "en": "Check the scene is safe before helping"
      },
      {
        "th": "โทร 1669 และเปิดลำโพงไว้ทำตามคำแนะนำ",
        "en": "Call 1669 and keep the speaker on"
      },
      {
        "th": "ถ้าไม่รู้สึกตัวและไม่หายใจ ให้กดหน้าอก (CPR) ตามที่เจ้าหน้าที่บอก และหาเครื่อง AED",
        "en": "If unresponsive and not breathing, start CPR as guided and find an AED"
      },
      {
        "th": "เลือดออก: ใช้ผ้าสะอาดกดแผลแน่น ๆ ต่อเนื่อง",
        "en": "Bleeding: press firmly on the wound with a clean cloth"
      }
    ],
    "dont": [
      {
        "th": "ไม่เคลื่อนย้ายผู้ที่อาจบาดเจ็บคอหรือหลัง เว้นแต่มีอันตราย",
        "en": "Don't move someone with a possible neck/back injury unless in danger"
      },
      {
        "th": "ไม่ให้กินหรือดื่มอะไร",
        "en": "Don't give food or drink"
      }
    ],
    "tell": [
      {
        "th": "อาการ อายุ เพศ",
        "en": "Symptoms, age, sex"
      },
      {
        "th": "รู้สึกตัวไหม หายใจไหม",
        "en": "Conscious? Breathing?"
      },
      {
        "th": "โรคประจำตัว ยาที่แพ้",
        "en": "Medical conditions, drug allergies"
      },
      {
        "th": "สถานที่และจุดสังเกต",
        "en": "Location and landmarks"
      }
    ]
  },
  {
    "id": "car",
    "nearbyKind": "car_repair",
    "tint": "#E3ECFF",
    "color": "#1E4FB8",
    "icon": "M5 17h14v-5l-2-5H7l-2 5zM5 12h14M7 17v2M17 17v2",
    "th": "อุบัติเหตุ / รถเสีย",
    "en": "Road accident / Breakdown",
    "keywords": "รถชน รถเสีย ยางแตก แบตหมด สตาร์ทไม่ติด ทางด่วน car crash breakdown flat tyre tire battery",
    "camera": true,
    "mapsQuery": "อู่ซ่อมรถ",
    "lines": [
      {
        "number": "1669",
        "th": "มีผู้บาดเจ็บ",
        "en": "If anyone is injured"
      },
      {
        "number": "1193",
        "th": "ตำรวจทางหลวง",
        "en": "Highway police"
      },
      {
        "number": "1586",
        "th": "กรมทางหลวง",
        "en": "Department of Highways"
      },
      {
        "number": "1543",
        "th": "การทางพิเศษ (ทางด่วน)",
        "en": "Expressway authority"
      }
    ],
    "doNow": [
      {
        "th": "เปิดไฟฉุกเฉิน จอดชิดซ้ายหรือไหล่ทาง",
        "en": "Turn on hazard lights, pull to the shoulder"
      },
      {
        "th": "วางกรวยหรือป้ายสามเหลี่ยมห่างจากรถ 50–100 ม.",
        "en": "Place a warning triangle 50–100 m behind"
      },
      {
        "th": "ทุกคนออกจากรถ ไปยืนหลังแนวกั้น ไม่ยืนบนถนน",
        "en": "Everyone out, stand behind the barrier, off the road"
      },
      {
        "th": "โทรประกันรถ (เบอร์อยู่ในกรมธรรม์) หรือ 1193",
        "en": "Call your car insurer (number on the policy) or 1193"
      },
      {
        "th": "ถ่ายรูปที่เกิดเหตุ ทะเบียนรถคู่กรณี",
        "en": "Photograph the scene and the other plate"
      }
    ],
    "dont": [
      {
        "th": "ไม่ยืนซ่อมรถในช่องทางวิ่ง",
        "en": "Don't repair the car in a live lane"
      },
      {
        "th": "ไม่ตกลงยอมความก่อนประกันหรือตำรวจมาถึง",
        "en": "Don't settle before insurer/police arrive"
      },
      {
        "th": "ไม่หนีออกจากที่เกิดเหตุ",
        "en": "Don't leave the scene"
      }
    ],
    "tell": [
      {
        "th": "ถนน หลัก กม. ทิศทาง",
        "en": "Road, km marker, direction"
      },
      {
        "th": "ยี่ห้อ สี ทะเบียนรถ",
        "en": "Make, colour, plate"
      },
      {
        "th": "อาการรถ / มีผู้บาดเจ็บไหม",
        "en": "What's wrong / anyone hurt"
      }
    ]
  },
  {
    "id": "fire",
    "nearbyKind": "fire_station",
    "tint": "#FFE8D6",
    "color": "#B54707",
    "icon": "M12 22c4 0 7-3 7-7 0-4-3-6-4-10-2 2-3 4-3 6-1-1-2-2-2-4-3 3-5 5-5 8 0 4 3 7 7 7z",
    "th": "ไฟไหม้",
    "en": "Fire",
    "keywords": "ไฟไหม้ ควัน แก๊สรั่ว fire smoke gas leak burning",
    "camera": false,
    "mapsQuery": "สถานีดับเพลิง",
    "lines": [
      {
        "number": "199",
        "th": "ดับเพลิงและกู้ภัย",
        "en": "Fire and rescue"
      }
    ],
    "doNow": [
      {
        "th": "ตะโกนเตือนคนอื่น กดสัญญาณแจ้งเหตุเพลิงไหม้",
        "en": "Shout a warning, pull the fire alarm"
      },
      {
        "th": "ไฟเล็ก: ใช้ถังดับเพลิง ดึงสลัก ปลดสาย บีบ ส่ายที่ฐานไฟ",
        "en": "Small fire: pull pin, aim at base, squeeze, sweep"
      },
      {
        "th": "มีควัน: ก้มต่ำ ใช้ผ้าชุบน้ำปิดจมูก ออกทางบันไดหนีไฟ",
        "en": "Smoke: stay low, cover nose with a wet cloth, use fire stairs"
      },
      {
        "th": "แตะลูกบิดประตูก่อน ถ้าร้อนอย่าเปิด",
        "en": "Touch the door handle first — if hot, don't open"
      }
    ],
    "dont": [
      {
        "th": "ไม่ใช้ลิฟต์",
        "en": "Don't use the lift"
      },
      {
        "th": "ไม่ใช้น้ำดับไฟจากน้ำมันหรือไฟฟ้า",
        "en": "Don't use water on oil or electrical fires"
      },
      {
        "th": "ไม่ย้อนกลับไปเอาของ",
        "en": "Don't go back for belongings"
      }
    ],
    "tell": [
      {
        "th": "ที่อยู่ ชั้น อาคาร",
        "en": "Address, floor, building"
      },
      {
        "th": "อะไรไหม้",
        "en": "What is burning"
      },
      {
        "th": "มีคนติดอยู่ไหม",
        "en": "Anyone trapped"
      }
    ]
  },
  {
    "id": "theft",
    "nearbyKind": "police",
    "tint": "#EDE7FF",
    "color": "#5B3CC4",
    "icon": "M3 8h18v12H3zM3 12h18M16 16h2M7 8V5h10v3",
    "th": "ลักทรัพย์ / ของหาย",
    "en": "Theft / Lost items",
    "keywords": "ขโมย ของหาย กระเป๋า มือถือหาย รถหาย วิ่งราว theft stolen lost phone wallet",
    "camera": true,
    "mapsQuery": "สถานีตำรวจ",
    "lines": [
      {
        "number": "191",
        "th": "ตำรวจ",
        "en": "Police"
      },
      {
        "number": "1192",
        "th": "ศูนย์ปราบปรามการโจรกรรมรถ",
        "en": "Vehicle theft centre"
      }
    ],
    "doNow": [
      {
        "th": "แจ้งความที่สถานีตำรวจในพื้นที่",
        "en": "Report at the local police station"
      },
      {
        "th": "อายัดบัตร ATM/บัตรเครดิตทันทีผ่านแอปหรือคอลเซ็นเตอร์ธนาคาร",
        "en": "Freeze cards right away via your bank app or call centre"
      },
      {
        "th": "มือถือหาย: ระงับซิม และล็อกเครื่องด้วย Find My / Find My Device",
        "en": "Lost phone: suspend SIM, lock it with Find My / Find My Device"
      },
      {
        "th": "รวบรวมหลักฐาน ภาพกล้องวงจรปิด ใบเสร็จ",
        "en": "Collect CCTV footage and receipts"
      }
    ],
    "dont": [
      {
        "th": "ไม่ตามเอาของคืนเองแม้รู้ตำแหน่ง ให้แจ้งตำรวจ",
        "en": "Don't recover it yourself even if you know where — tell police"
      },
      {
        "th": "ไม่เก็บกวาดที่เกิดเหตุก่อนตำรวจตรวจ",
        "en": "Don't clean up before police inspect"
      }
    ],
    "tell": [
      {
        "th": "รายการทรัพย์สิน มูลค่า เลขเครื่อง/ทะเบียน",
        "en": "Items, value, serial or plate no."
      },
      {
        "th": "เวลาและสถานที่",
        "en": "Time and place"
      },
      {
        "th": "ภาพกล้องวงจรปิด (ถ้ามี)",
        "en": "CCTV footage, if any"
      }
    ]
  },
  {
    "id": "snake",
    "nearbyKind": "fire_station",
    "tint": "#E2F5E9",
    "color": "#0D7A50",
    "icon": "M3 17c2 3 6 3 7 0s3-4 5-3 5-1 5-4-3-4-5-2",
    "th": "งู / สัตว์ร้ายเข้าบ้าน",
    "en": "Snake / Dangerous animal",
    "keywords": "งู ตะขาบ ตัวเงินตัวทอง ลิง สุนัขกัด ผึ้ง ต่อ snake animal bite bee wasp",
    "camera": true,
    "mapsQuery": "สถานีดับเพลิง",
    "lines": [
      {
        "number": "199",
        "th": "ดับเพลิงและกู้ภัย (จับงู)",
        "en": "Fire & rescue (snake catching)"
      },
      {
        "number": "1669",
        "th": "ถูกงูหรือสัตว์กัด",
        "en": "Snake or animal bite"
      },
      {
        "number": "1362",
        "th": "กรมอุทยานฯ (สัตว์ป่า)",
        "en": "Dept. of National Parks (wildlife)"
      }
    ],
    "doNow": [
      {
        "th": "พาคนและสัตว์เลี้ยงออกห่างอย่างน้อย 2–3 เมตร",
        "en": "Move people and pets at least 2–3 m away"
      },
      {
        "th": "ปิดประตูกั้น และดูไว้ว่าสัตว์ซ่อนตรงไหน",
        "en": "Close doors and keep watch where it hides"
      },
      {
        "th": "ถ่ายรูปไว้จากระยะปลอดภัย",
        "en": "Take a photo from a safe distance"
      },
      {
        "th": "ถูกกัด: ให้อยู่นิ่ง ถอดแหวนกำไล ดามอวัยวะให้นิ่ง แล้วโทร 1669",
        "en": "If bitten: keep still, remove rings, splint the limb, call 1669"
      }
    ],
    "dont": [
      {
        "th": "ไม่จับหรือตีงูเอง",
        "en": "Don't try to catch or kill it"
      },
      {
        "th": "ถูกกัด: ไม่กรีดแผล ไม่ดูดพิษ ไม่ขันชะเนาะแน่น ไม่ประคบน้ำแข็ง",
        "en": "If bitten: no cutting, sucking, tight tourniquet or ice"
      }
    ],
    "tell": [
      {
        "th": "ชนิด สี ขนาดของสัตว์",
        "en": "Type, colour, size"
      },
      {
        "th": "อยู่ตรงไหนของบ้าน",
        "en": "Where in the house"
      },
      {
        "th": "มีคนถูกกัดไหม",
        "en": "Anyone bitten"
      }
    ]
  },
  {
    "id": "disaster",
    "nearbyKind": "shelter",
    "tint": "#DDF1FB",
    "color": "#0B6A8F",
    "icon": "M2 8c2 0 2-2 5-2s3 2 5 2 2-2 5-2 3 2 5 2M2 13c2 0 2-2 5-2s3 2 5 2 2-2 5-2 3 2 5 2M2 18c2 0 2-2 5-2s3 2 5 2 2-2 5-2 3 2 5 2",
    "th": "ภัยพิบัติ",
    "en": "Natural disaster",
    "keywords": "น้ำท่วม พายุ ดินถล่ม แผ่นดินไหว สึนามิ flood storm landslide earthquake tsunami",
    "camera": false,
    "mapsQuery": "ศูนย์พักพิง",
    "lines": [
      {
        "number": "1784",
        "th": "กรมป้องกันและบรรเทาสาธารณภัย",
        "en": "Disaster Prevention & Mitigation"
      },
      {
        "number": "1182",
        "th": "กรมอุตุนิยมวิทยา",
        "en": "Thai Meteorological Dept."
      },
      {
        "number": "199",
        "th": "กู้ภัย",
        "en": "Rescue"
      }
    ],
    "doNow": [
      {
        "th": "ติดตามประกาศเตือนภัยจากหน่วยงานรัฐ",
        "en": "Follow official warnings"
      },
      {
        "th": "เตรียมกระเป๋าฉุกเฉิน: น้ำ ยา ไฟฉาย เอกสาร พาวเวอร์แบงก์",
        "en": "Grab-bag: water, medicine, torch, documents, power bank"
      },
      {
        "th": "น้ำท่วม: ตัดไฟ ยกของขึ้นที่สูง",
        "en": "Flood: switch off power, move things up high"
      },
      {
        "th": "อพยพตามที่เจ้าหน้าที่สั่ง แจ้งญาติว่าไปที่ไหน",
        "en": "Evacuate when told; tell family where you go"
      }
    ],
    "dont": [
      {
        "th": "ไม่เดินหรือขับรถลุยน้ำไหลแรง",
        "en": "Don't walk or drive through fast-flowing water"
      },
      {
        "th": "ไม่อยู่ใกล้สายไฟ เสาไฟ ต้นไม้ใหญ่ช่วงพายุ",
        "en": "Stay away from power lines, poles and big trees in storms"
      }
    ],
    "tell": [
      {
        "th": "จำนวนคน มีเด็ก ผู้สูงอายุ ผู้ป่วยติดเตียงไหม",
        "en": "Number of people, kids, elderly, bedridden"
      },
      {
        "th": "ระดับน้ำ / สภาพพื้นที่",
        "en": "Water level / conditions"
      },
      {
        "th": "ต้องการความช่วยเหลืออะไร",
        "en": "What help you need"
      }
    ]
  },
  {
    "id": "cyber",
    "nearbyKind": "police",
    "tint": "#E3ECFF",
    "color": "#1E4FB8",
    "icon": "M4 5h16v10H4zM2 19h20",
    "th": "อาชญากรรมไซเบอร์ / โดนหลอกโอนเงิน",
    "en": "Cybercrime / Online scam",
    "keywords": "หลอกโอน แก๊งคอลเซ็นเตอร์ บัญชีม้า แฮก โดนดูดเงิน scam fraud hacked phishing call center",
    "camera": false,
    "mapsQuery": "สถานีตำรวจ",
    "lines": [
      {
        "number": "1441",
        "th": "AOC อายัดบัญชีคนร้าย 24 ชม.",
        "en": "AOC – freeze scam accounts, 24h"
      },
      {
        "number": "1212",
        "th": "ศูนย์รับเรื่องร้องเรียนออนไลน์",
        "en": "Online complaints centre"
      },
      {
        "number": "191",
        "th": "ตำรวจ",
        "en": "Police"
      }
    ],
    "doNow": [
      {
        "th": "โทร 1441 หรือธนาคารของคุณทันทีเพื่ออายัดบัญชีปลายทาง ยิ่งเร็วยิ่งดี",
        "en": "Call 1441 or your bank now to freeze the receiving account"
      },
      {
        "th": "แจ้งความออนไลน์ที่ thaipoliceonline.go.th",
        "en": "Report online at thaipoliceonline.go.th"
      },
      {
        "th": "เก็บหลักฐาน: สลิป แชต เบอร์ ลิงก์",
        "en": "Keep evidence: slips, chats, numbers, links"
      },
      {
        "th": "ถ้าโดนรีโมตเครื่อง: ปิดเน็ต ลบแอปแปลกปลอม เปลี่ยนรหัสผ่าน",
        "en": "If remote-controlled: go offline, remove unknown apps, change passwords"
      }
    ],
    "dont": [
      {
        "th": "ไม่โอนเพิ่มเพื่อ \"ปลดล็อก\" หรือจ่าย \"ค่าธรรมเนียม\"",
        "en": "Don't pay more to \"unlock\" or for \"fees\""
      },
      {
        "th": "ไม่ลบแชตหรือบล็อกก่อนเก็บหลักฐาน",
        "en": "Don't delete chats before saving evidence"
      },
      {
        "th": "ไม่เชื่อคนที่อ้างว่าช่วยตามเงินคืนแล้วขอเงิน",
        "en": "Don't trust \"recovery\" offers asking for money"
      }
    ],
    "tell": [
      {
        "th": "เลขบัญชีและธนาคารปลายทาง ยอดเงิน เวลาโอน",
        "en": "Receiving account, bank, amount, time"
      },
      {
        "th": "ช่องทางที่ถูกหลอก (โทร LINE เว็บ)",
        "en": "How you were contacted"
      },
      {
        "th": "บัตรประชาชนผู้เสียหาย",
        "en": "Victim's ID card"
      }
    ]
  },
  {
    "id": "police",
    "nearbyKind": "police",
    "tint": "#E3ECFF",
    "color": "#1E4FB8",
    "icon": "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10zM9 12l2 2 4-4",
    "th": "แจ้งตำรวจ",
    "en": "Report to police",
    "keywords": "ตำรวจ แจ้งความ ทะเลาะวิวาท police report fight",
    "camera": false,
    "mapsQuery": "สถานีตำรวจ",
    "lines": [
      {
        "number": "191",
        "th": "ตำรวจ",
        "en": "Police"
      },
      {
        "number": "1155",
        "th": "ตำรวจท่องเที่ยว",
        "en": "Tourist police"
      },
      {
        "number": "1193",
        "th": "ตำรวจทางหลวง",
        "en": "Highway police"
      }
    ],
    "doNow": [
      {
        "th": "ตั้งสติ ย้ายไปที่ปลอดภัย",
        "en": "Stay calm, move somewhere safe"
      },
      {
        "th": "โทร 191 บอกเหตุ ที่อยู่ จุดสังเกต",
        "en": "Call 191: what happened, address, landmarks"
      },
      {
        "th": "จำรูปพรรณคนร้าย ทะเบียนรถ ทิศทางหนี",
        "en": "Remember suspect details and plate"
      },
      {
        "th": "ไม่แตะต้องที่เกิดเหตุ เก็บหลักฐานไว้",
        "en": "Preserve the scene and evidence"
      }
    ],
    "dont": [
      {
        "th": "ไม่เผชิญหน้าหรือไล่ตามคนร้ายเอง",
        "en": "Don't confront or chase suspects"
      },
      {
        "th": "ไม่โพสต์ข้อมูลผู้เสียหายก่อนตำรวจมาถึง",
        "en": "Don't post victim details online"
      }
    ],
    "tell": [
      {
        "th": "เกิดอะไร เมื่อไร",
        "en": "What and when"
      },
      {
        "th": "สถานที่และจุดสังเกต",
        "en": "Location and landmarks"
      },
      {
        "th": "จำนวนคนร้าย อาวุธ ยานพาหนะ",
        "en": "Suspects, weapons, vehicles"
      },
      {
        "th": "มีผู้บาดเจ็บไหม",
        "en": "Anyone hurt"
      }
    ]
  },
  {
    "id": "domestic",
    "nearbyKind": "hospital",
    "tint": "#FDE2E4",
    "color": "#B3141F",
    "icon": "M3 11l9-8 9 8M5 10v10h14V10M10 20v-6h4v6",
    "th": "ความรุนแรงในครอบครัว",
    "en": "Domestic violence",
    "keywords": "ทำร้ายร่างกาย ตบตี คู่ครอง เด็กถูกทำร้าย domestic violence abuse",
    "camera": false,
    "mapsQuery": "โรงพยาบาล",
    "lines": [
      {
        "number": "191",
        "th": "ตำรวจ (อันตรายทันที)",
        "en": "Police (immediate danger)"
      },
      {
        "number": "1300",
        "th": "ศูนย์ช่วยเหลือสังคม 24 ชม.",
        "en": "Social assistance centre, 24h"
      }
    ],
    "doNow": [
      {
        "th": "ถ้าอยู่ในอันตราย ออกจากพื้นที่และโทร 191",
        "en": "If in danger, get out and call 191"
      },
      {
        "th": "อยู่ในห้องที่มีทางออก หลีกเลี่ยงครัว",
        "en": "Stay in a room with an exit; avoid the kitchen"
      },
      {
        "th": "บอกคนที่ไว้ใจ ตั้งคำรหัสขอความช่วยเหลือ",
        "en": "Tell someone you trust; agree a code word"
      },
      {
        "th": "ไปโรงพยาบาลรัฐ ศูนย์ OSCC ช่วยตรวจและออกเอกสาร",
        "en": "Go to a public hospital's OSCC for care and records"
      }
    ],
    "dont": [
      {
        "th": "ไม่ต้องเผชิญเรื่องนี้คนเดียว และไม่ใช่ความผิดของคุณ",
        "en": "You don't have to face this alone — it's not your fault"
      }
    ],
    "tell": [
      {
        "th": "สถานที่",
        "en": "Location"
      },
      {
        "th": "มีเด็กหรือผู้สูงอายุไหม",
        "en": "Children or elderly present"
      },
      {
        "th": "มีอาวุธไหม",
        "en": "Any weapons"
      }
    ]
  },
  {
    "id": "mental",
    "nearbyKind": "hospital",
    "tint": "#E2F5E9",
    "color": "#0D7A50",
    "icon": "M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z",
    "th": "สุขภาพจิต",
    "en": "Mental health crisis",
    "keywords": "เครียด ซึมเศร้า วิตก คิดสั้น mental health stress depression anxiety",
    "camera": false,
    "mapsQuery": "โรงพยาบาล",
    "lines": [
      {
        "number": "1323",
        "th": "สายด่วนสุขภาพจิต 24 ชม.",
        "en": "Mental health hotline, 24h"
      },
      {
        "number": "1669",
        "th": "มีอันตรายต่อชีวิต",
        "en": "Life-threatening"
      }
    ],
    "doNow": [
      {
        "th": "อยู่ด้วย ฟังโดยไม่ตัดสิน",
        "en": "Stay with them; listen without judging"
      },
      {
        "th": "ถามตรง ๆ ได้ว่าคิดจะทำร้ายตัวเองไหม",
        "en": "It's OK to ask directly about self-harm"
      },
      {
        "th": "เก็บของอันตรายให้ห่าง",
        "en": "Remove dangerous items"
      },
      {
        "th": "โทร 1323 หรือ 1669 ถ้าเสี่ยงต่อชีวิต",
        "en": "Call 1323, or 1669 if life is at risk"
      }
    ],
    "dont": [
      {
        "th": "ไม่ทิ้งให้อยู่คนเดียวถ้ามีความเสี่ยง",
        "en": "Don't leave them alone if at risk"
      },
      {
        "th": "ไม่ตำหนิหรือบอกว่า \"คิดมากไป\"",
        "en": "Don't blame or dismiss them"
      }
    ],
    "tell": [
      {
        "th": "อาการตอนนี้",
        "en": "Current state"
      },
      {
        "th": "มีความเสี่ยงทำร้ายตัวเอง/ผู้อื่นไหม",
        "en": "Risk to self or others"
      },
      {
        "th": "ประวัติการรักษาและยา",
        "en": "Treatment history and medication"
      }
    ]
  },
  {
    "id": "utility",
    "nearbyKind": null,
    "tint": "#FFF4D6",
    "color": "#8A5A00",
    "icon": "M13 2 4 14h7l-1 8 9-12h-7z",
    "th": "ไฟดับ / น้ำไม่ไหล",
    "en": "Power / Water outage",
    "keywords": "ไฟดับ ไฟตก สายไฟขาด หม้อแปลง น้ำไม่ไหล ท่อแตก power outage blackout water pipe",
    "camera": false,
    "mapsQuery": "การไฟฟ้า",
    "lines": [
      {
        "number": "1130",
        "th": "การไฟฟ้านครหลวง (กทม. นนทบุรี สมุทรปราการ)",
        "en": "MEA (Bangkok area)"
      },
      {
        "number": "1129",
        "th": "การไฟฟ้าส่วนภูมิภาค (ต่างจังหวัด)",
        "en": "PEA (provinces)"
      },
      {
        "number": "1125",
        "th": "การประปานครหลวง",
        "en": "MWA (Bangkok water)"
      },
      {
        "number": "1662",
        "th": "การประปาส่วนภูมิภาค",
        "en": "PWA (provincial water)"
      }
    ],
    "doNow": [
      {
        "th": "เช็กเบรกเกอร์ในบ้านก่อน",
        "en": "Check your home breaker first"
      },
      {
        "th": "แจ้งพร้อมเลขผู้ใช้ไฟ/น้ำ (อยู่บนบิล)",
        "en": "Report with your account no. (on the bill)"
      },
      {
        "th": "สายไฟขาด: กันคนออกห่าง แล้วแจ้งทันที",
        "en": "Fallen wire: keep people away and report"
      },
      {
        "th": "ถอดปลั๊กเครื่องใช้ไฟฟ้ากันไฟกระชาก",
        "en": "Unplug appliances to avoid surges"
      }
    ],
    "dont": [
      {
        "th": "ไม่แตะสายไฟขาดหรือเสาไฟล้ม",
        "en": "Don't touch fallen wires or poles"
      },
      {
        "th": "ไม่ใช้เครื่องปั่นไฟในห้องปิด (ก๊าซพิษ)",
        "en": "No generators indoors (toxic gas)"
      }
    ],
    "tell": [
      {
        "th": "เลขผู้ใช้ไฟ/น้ำ",
        "en": "Account number"
      },
      {
        "th": "ที่อยู่",
        "en": "Address"
      },
      {
        "th": "ดับทั้งซอยหรือบ้านเดียว",
        "en": "Whole street or just you"
      }
    ]
  },
  {
    "id": "tourist",
    "nearbyKind": "police",
    "tint": "#DDF1FB",
    "color": "#0B6A8F",
    "icon": "M4 7h16v13H4zM9 7V4h6v3M4 12h16",
    "th": "นักท่องเที่ยว",
    "en": "Tourist help",
    "keywords": "นักท่องเที่ยว ต่างชาติ พาสปอร์ตหาย tourist foreigner passport english",
    "camera": false,
    "mapsQuery": "สถานีตำรวจท่องเที่ยว",
    "lines": [
      {
        "number": "1155",
        "th": "ตำรวจท่องเที่ยว (พูดอังกฤษได้)",
        "en": "Tourist police (English)"
      },
      {
        "number": "1672",
        "th": "ททท. ข้อมูลท่องเที่ยว",
        "en": "TAT tourist info"
      }
    ],
    "doNow": [
      {
        "th": "โทร 1155 มีเจ้าหน้าที่พูดภาษาอังกฤษ",
        "en": "Call 1155 — English-speaking officers"
      },
      {
        "th": "พาสปอร์ตหาย: แจ้งความ แล้วติดต่อสถานทูต",
        "en": "Lost passport: police report, then your embassy"
      },
      {
        "th": "เก็บสำเนาพาสปอร์ตไว้ในมือถือ",
        "en": "Keep a passport copy on your phone"
      },
      {
        "th": "ใช้แท็กซี่มิเตอร์หรือแอปเรียกรถ",
        "en": "Use metered taxis or ride apps"
      }
    ],
    "dont": [
      {
        "th": "ไม่ฝากพาสปอร์ตเป็นประกันเช่ารถ",
        "en": "Don't leave your passport as rental deposit"
      },
      {
        "th": "ไม่ไปกับคนแปลกหน้าที่ชวนไปร้าน \"พิเศษ\"",
        "en": "Don't follow strangers to \"special\" shops"
      }
    ],
    "tell": [
      {
        "th": "สัญชาติ",
        "en": "Nationality"
      },
      {
        "th": "เลขพาสปอร์ต",
        "en": "Passport number"
      },
      {
        "th": "ที่พัก",
        "en": "Where you're staying"
      }
    ]
  },
  {
    "id": "poison",
    "nearbyKind": "hospital",
    "tint": "#EDE7FF",
    "color": "#5B3CC4",
    "icon": "M9 3h6M10 3v6L4 19a1 1 0 0 0 1 2h14a1 1 0 0 0 1-2L14 9V3M7 15h10",
    "th": "สารพิษ / ยาเกินขนาด",
    "en": "Poisoning / Overdose",
    "keywords": "สารพิษ กินยาผิด สารเคมี ยาฆ่าแมลง เห็ดพิษ poison overdose chemical",
    "camera": false,
    "mapsQuery": "โรงพยาบาล",
    "lines": [
      {
        "number": "1367",
        "th": "ศูนย์พิษวิทยา รามาธิบดี 24 ชม.",
        "en": "Ramathibodi Poison Center, 24h"
      },
      {
        "number": "1669",
        "th": "เจ็บป่วยฉุกเฉิน",
        "en": "Emergency medical"
      }
    ],
    "doNow": [
      {
        "th": "พาออกจากที่มีสารหรือก๊าซ ไปที่อากาศถ่ายเท",
        "en": "Move to fresh air, away from the substance"
      },
      {
        "th": "โทร 1367 หรือ 1669",
        "en": "Call 1367 or 1669"
      },
      {
        "th": "เก็บภาชนะหรือฉลากไว้ให้แพทย์",
        "en": "Keep the container/label for doctors"
      },
      {
        "th": "โดนผิวหรือตา: ล้างน้ำสะอาด 15–20 นาที",
        "en": "Skin/eyes: rinse with clean water 15–20 min"
      }
    ],
    "dont": [
      {
        "th": "ไม่ทำให้อาเจียน เว้นแต่แพทย์สั่ง",
        "en": "Don't induce vomiting unless told to"
      },
      {
        "th": "ไม่ให้กินนมหรือของอื่นเพื่อ \"ล้างพิษ\" เอง",
        "en": "Don't give milk etc. to \"neutralise\""
      }
    ],
    "tell": [
      {
        "th": "ชื่อสาร ปริมาณ เวลา",
        "en": "Substance, amount, time"
      },
      {
        "th": "อายุ น้ำหนัก",
        "en": "Age, weight"
      },
      {
        "th": "อาการตอนนี้",
        "en": "Current symptoms"
      }
    ]
  },
  {
    "id": "water",
    "nearbyKind": "hospital",
    "tint": "#DDF1FB",
    "color": "#0B6A8F",
    "icon": "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM5 5l4 4M15 15l4 4M19 5l-4 4M9 15l-4 4",
    "th": "เหตุทางน้ำ / จมน้ำ",
    "en": "Water incident / Drowning",
    "keywords": "จมน้ำ เรือล่ม ทะเล แม่น้ำ drowning boat sea river",
    "camera": false,
    "mapsQuery": "โรงพยาบาล",
    "lines": [
      {
        "number": "1669",
        "th": "เจ็บป่วยฉุกเฉิน",
        "en": "Emergency medical"
      },
      {
        "number": "1199",
        "th": "ตำรวจน้ำ",
        "en": "Marine police"
      },
      {
        "number": "1465",
        "th": "ศูนย์ความปลอดภัยทางทะเล",
        "en": "Maritime safety centre"
      }
    ],
    "doNow": [
      {
        "th": "ตะโกนขอความช่วยเหลือ และโทร 1669",
        "en": "Shout for help and call 1669"
      },
      {
        "th": "โยนของลอยน้ำ ถังแกลลอน ห่วงยาง หรือยื่นไม้/เชือก",
        "en": "Throw something that floats, or reach with a pole/rope"
      },
      {
        "th": "ขึ้นฝั่งแล้วไม่หายใจ: ทำ CPR",
        "en": "Not breathing on shore: start CPR"
      },
      {
        "th": "ห่มผ้าให้อบอุ่น",
        "en": "Keep them warm"
      }
    ],
    "dont": [
      {
        "th": "ไม่กระโดดลงไปช่วยถ้าว่ายน้ำไม่เป็นหรือไม่มีอุปกรณ์",
        "en": "Don't jump in without skills or flotation"
      },
      {
        "th": "ไม่อุ้มพาดบ่าเพื่อเอาน้ำออก",
        "en": "Don't hang them over a shoulder to drain water"
      }
    ],
    "tell": [
      {
        "th": "สถานที่",
        "en": "Location"
      },
      {
        "th": "จำนวนคน",
        "en": "Number of people"
      },
      {
        "th": "ยังมองเห็นตัวอยู่ไหม",
        "en": "Still visible?"
      }
    ]
  },
  {
    "id": "missing",
    "nearbyKind": "police",
    "tint": "#FFF4D6",
    "color": "#8A5A00",
    "icon": "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-4-4",
    "th": "คนหาย",
    "en": "Missing person",
    "keywords": "คนหาย เด็กหาย ผู้สูงอายุหลง missing child elderly lost",
    "camera": false,
    "mapsQuery": "สถานีตำรวจ",
    "lines": [
      {
        "number": "191",
        "th": "ตำรวจ",
        "en": "Police"
      },
      {
        "number": "1300",
        "th": "ศูนย์ช่วยเหลือสังคม",
        "en": "Social assistance centre"
      }
    ],
    "doNow": [
      {
        "th": "แจ้งตำรวจทันที ไม่ต้องรอ 24 ชั่วโมง",
        "en": "Report now — no need to wait 24 hours"
      },
      {
        "th": "เตรียมรูปล่าสุด เสื้อผ้าที่ใส่ จุดที่เห็นล่าสุด",
        "en": "Recent photo, clothing, last seen place"
      },
      {
        "th": "เช็กกับเพื่อน ที่ทำงาน โรงพยาบาลใกล้เคียง",
        "en": "Check friends, workplace, nearby hospitals"
      },
      {
        "th": "ขอดูกล้องวงจรปิดบริเวณนั้น",
        "en": "Ask for CCTV in the area"
      }
    ],
    "dont": [
      {
        "th": "ไม่โพสต์ที่อยู่บ้านหรือข้อมูลส่วนตัวมากเกินไป",
        "en": "Don't post your home address publicly"
      },
      {
        "th": "ไม่โอนเงินให้คนที่อ้างว่ารู้ที่อยู่โดยไม่ยืนยัน",
        "en": "Don't pay anyone claiming to know where they are"
      }
    ],
    "tell": [
      {
        "th": "ชื่อ อายุ รูปพรรณ",
        "en": "Name, age, description"
      },
      {
        "th": "โรคประจำตัว",
        "en": "Medical conditions"
      },
      {
        "th": "เวลาและจุดที่เห็นล่าสุด",
        "en": "Last seen time and place"
      }
    ]
  }
];

export const NEARBY_KINDS: NearbyKind[] = [
  {
    "id": "police",
    "th": "สถานีตำรวจ",
    "en": "Police station",
    "icon": "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10zM9 12l2 2 4-4",
    "osm": [
      "nwr[\"amenity\"=\"police\"]"
    ]
  },
  {
    "id": "hospital",
    "th": "โรงพยาบาล",
    "en": "Hospital",
    "icon": "M9 3h6v6h6v6h-6v6H9v-6H3V9h6z",
    "osm": [
      "nwr[\"amenity\"=\"hospital\"]"
    ]
  },
  {
    "id": "fire_station",
    "th": "สถานีดับเพลิง",
    "en": "Fire station",
    "icon": "M12 22c4 0 7-3 7-7 0-4-3-6-4-10-2 2-3 4-3 6-1-1-2-2-2-4-3 3-5 5-5 8 0 4 3 7 7 7z",
    "osm": [
      "nwr[\"amenity\"=\"fire_station\"]"
    ]
  },
  {
    "id": "car_repair",
    "th": "อู่ซ่อมรถ",
    "en": "Car repair",
    "icon": "M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.5-2.5z",
    "osm": [
      "nwr[\"shop\"=\"car_repair\"]"
    ]
  },
  {
    "id": "tyres",
    "th": "ร้านปะยาง",
    "en": "Tyre repair",
    "icon": "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z",
    "osm": [
      "nwr[\"shop\"=\"tyres\"]"
    ]
  },
  {
    "id": "fuel",
    "th": "ปั๊มน้ำมัน",
    "en": "Petrol station",
    "icon": "M4 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16M3 21h12M4 10h10M14 8l4 3v7a2 2 0 0 0 4 0V9l-3-3",
    "osm": [
      "nwr[\"amenity\"=\"fuel\"]"
    ]
  },
  {
    "id": "ev_charging",
    "th": "สถานีชาร์จรถยนต์ไฟฟ้า",
    "en": "EV charging",
    "icon": "M9 2v5M15 2v5M6 7h12v4a6 6 0 0 1-12 0zM12 17v5",
    "osm": [
      "nwr[\"amenity\"=\"charging_station\"]"
    ]
  },
  {
    "id": "pharmacy",
    "th": "ร้านขายยา",
    "en": "Pharmacy",
    "icon": "M10.5 3.5a5 5 0 0 1 7 7l-7 7a5 5 0 0 1-7-7zM7 7l7 7",
    "osm": [
      "nwr[\"amenity\"=\"pharmacy\"]"
    ]
  },
  {
    "id": "rescue",
    "th": "มูลนิธิกู้ภัย",
    "en": "Rescue foundation",
    "icon": "M3 7h11v10H3zM14 10h4l3 3v4h-7M8 9v4M6 11h4",
    "osm": [
      "nwr[\"emergency\"=\"ambulance_station\"]",
      "nwr[\"name\"~\"กู้ภัย\"]"
    ]
  },
  {
    "id": "shelter",
    "th": "ศูนย์พักพิง",
    "en": "Evacuation shelter",
    "icon": "M3 11l9-8 9 8M5 10v10h14V10M10 20v-6h4v6",
    "osm": [
      "nwr[\"amenity\"=\"shelter\"]",
      "nwr[\"emergency\"=\"assembly_point\"]"
    ]
  },
  {
    "id": "bank",
    "th": "ธนาคาร",
    "en": "Bank",
    "icon": "M3 10l9-6 9 6M5 10v8M9 10v8M15 10v8M19 10v8M3 20h18",
    "osm": [
      "nwr[\"amenity\"=\"bank\"]"
    ]
  },
  {
    "id": "embassy",
    "th": "สถานทูต",
    "en": "Embassy",
    "icon": "M5 21V4M5 4h11l-2 4 2 4H5",
    "osm": [
      "nwr[\"office\"=\"diplomatic\"]",
      "nwr[\"amenity\"=\"embassy\"]"
    ]
  }
];
