
export interface LessonPlan {
  id: string;
  timeframe: string; // Tuần/Tháng
  topic: string; // Chủ đề/Mạch nội dung
  lessonName: string;
  duration: number; // Tiết học/thời lượng
  digitalCompetencies: string[]; // Mã chỉ báo năng lực số
  adjustments: string; // Nội dung điều chỉnh, bổ sung
  note: string; // Ghi chú
  subject: string;
}

export interface DigitalCompetency {
  code: string;
  name: string;
  description: string;
}

export interface Subject {
  id: string;
  name: string;
  totalPeriods: number;
}
