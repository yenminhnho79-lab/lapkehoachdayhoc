
import { Type } from "@google/genai";

export const generateSyllabusSuggestions = async (subject: string, grade: string) => {
  try {
    const prompt = `Bạn là chuyên gia giáo dục Tiểu học. Hãy lập kế hoạch dạy học môn ${subject} lớp ${grade} bám sát Công văn 3456/BGDĐT-GDPT ngày 27/06/2025.
      
      Yêu cầu Sư phạm:
      1. Tích hợp Năng lực số (NLS) nhưng không gây quá tải cho chương trình 2018.
      2. NLS phải được "lồng ghép" tự nhiên vào nội dung bài học.
      3. Xác định "Địa chỉ" tích hợp cụ thể.
      
      Đầu ra JSON (mảng 5-7 bài học):
      - timeframe: Tuần/Tháng.
      - topic: Chủ đề (theo mạch nội dung CT 2018).
      - lessonName: Tên bài học.
      - duration: Số tiết.
      - digitalCompetencies: Mảng các mã chỉ báo chi tiết từ CV 3456 (ví dụ: ["1.1", "3.1"]).
      - adjustments: Gợi ý lồng ghép NLS cụ thể (ví dụ: "Học sinh dùng máy tính bảng tìm ảnh minh họa", "Giao bài qua LMS").`;

    const schema = {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          timeframe: { type: Type.STRING },
          topic: { type: Type.STRING },
          lessonName: { type: Type.STRING },
          duration: { type: Type.NUMBER },
          digitalCompetencies: { type: Type.ARRAY, items: { type: Type.STRING } },
          adjustments: { type: Type.STRING }
        },
        required: ["timeframe", "topic", "lessonName", "duration", "digitalCompetencies", "adjustments"]
      }
    };

    const response = await fetch('/api/gemini', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ prompt, schema }),
    });

    if (!response.ok) {
      throw new Error('Network response was not ok');
    }

    const data = await response.json();
    return JSON.parse(data.text || '[]');
  } catch (error) {
    console.error("Gemini Service Error:", error);
    return [];
  }
};
