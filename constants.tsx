
import { DigitalCompetency, Subject } from './types';

export const DIGITAL_COMPETENCIES: DigitalCompetency[] = [
  { code: '1.1', name: 'Duyệt, tìm kiếm dữ liệu & thông tin', description: 'Xác định nhu cầu, tìm kiếm và truy cập thông tin số.' },
  { code: '1.2', name: 'Đánh giá dữ liệu & nội dung số', description: 'Phân tích, so sánh và đánh giá độ tin cậy của nguồn dữ liệu.' },
  { code: '2.1', name: 'Tương tác qua công nghệ số', description: 'Giao tiếp qua các phương tiện kỹ thuật số phù hợp.' },
  { code: '2.2', name: 'Chia sẻ thông tin và nội dung', description: 'Chia sẻ dữ liệu, đóng vai trò người trung gian hiểu biết.' },
  { code: '3.1', name: 'Phát triển nội dung số', description: 'Tạo và chỉnh sửa nội dung số ở các định dạng khác nhau.' },
  { code: '4.1', name: 'Bảo vệ thiết bị', description: 'Biện pháp an toàn và bảo mật cho thiết bị và nội dung.' },
  { code: '5.2', name: 'Xác định nhu cầu & giải pháp', description: 'Đánh giá nhu cầu và lựa chọn công cụ số phù hợp.' }
];

export const PRIMARY_SUBJECTS: Subject[] = [
  { id: 'it', name: 'Tin học', totalPeriods: 35 },
  { id: 'tech', name: 'Công nghệ', totalPeriods: 35 },
  { id: 'vietnamese', name: 'Tiếng Việt', totalPeriods: 350 },
  { id: 'math', name: 'Toán', totalPeriods: 175 },
  { id: 'english', name: 'Tiếng Anh', totalPeriods: 140 },
  { id: 'science', name: 'Khoa học', totalPeriods: 70 },
  { id: 'history_geo', name: 'Lịch sử và Địa lí', totalPeriods: 70 },
  { id: 'ethics', name: 'Đạo đức', totalPeriods: 35 },
  { id: 'music', name: 'Âm nhạc', totalPeriods: 35 },
  { id: 'arts', name: 'Mỹ thuật', totalPeriods: 35 },
  { id: 'experience', name: 'Hoạt động trải nghiệm', totalPeriods: 105 }
];

export const EDUCATIONAL_GUIDELINES = {
  v3456_2025: 'CV 3456/BGDĐT (Mới nhất)',
  v2345_2021: 'Mẫu CV 2345/BGDĐT',
  v32_2018: 'CT GDPT 2018',
  v02_2025: 'Thông tư 02 (Khung NLS)'
};
