
import React, { useState } from 'react';
import { LessonPlan } from './types';
import { PRIMARY_SUBJECTS, EDUCATIONAL_GUIDELINES } from './constants';
import { generateSyllabusSuggestions } from './services/geminiService';
import PlanTable from './components/PlanTable';

const App: React.FC = () => {
  const [plans, setPlans] = useState<LessonPlan[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedSubject, setSelectedSubject] = useState<string>(PRIMARY_SUBJECTS[0].name);
  const [grade, setGrade] = useState('3');

  const getCompetencyLevel = (g: string) => {
    const gradeNum = parseInt(g);
    if (gradeNum <= 3) return "Cơ bản 1 (Với sự hướng dẫn)";
    return "Cơ bản 2 (Tự chủ & có hướng dẫn khi cần)";
  };

  const handleGenerateAI = async () => {
    setLoading(true);
    const results = await generateSyllabusSuggestions(selectedSubject, grade);
    if (results && results.length > 0) {
      const newPlans: LessonPlan[] = results.map((r: any) => ({
        id: Math.random().toString(36).substr(2, 9),
        timeframe: r.timeframe,
        topic: r.topic,
        lessonName: r.lessonName,
        duration: r.duration,
        digitalCompetencies: r.digitalCompetencies,
        adjustments: r.adjustments,
        note: '',
        subject: selectedSubject
      }));
      setPlans(newPlans);
    }
    setLoading(false);
  };

  const handleDownloadCSV = () => {
    if (plans.length === 0) return;

    // Chuẩn bị header đầy đủ các cột như mẫu bảng
    const headers = [
      "Tuan/Thang", 
      "Chu de/Mach noi dung", 
      "Ten bai hoc", 
      "So tiet", 
      "Dia chi tich hop NLS (Ma chi bao)", 
      "Noi dung dieu chinh/bo sung",
      "Ghi chu"
    ];
    
    // Chuyển dữ liệu thành các dòng CSV
    const rows = plans.map(p => [
      `"${p.timeframe}"`,
      `"${p.topic}"`,
      `"${p.lessonName}"`,
      p.duration,
      `"${p.digitalCompetencies.join("; ")}"`,
      `"${p.adjustments.replace(/"/g, '""')}"`, // Escape dấu ngoặc kép trong nội dung
      `""` // Cột ghi chú để trống
    ]);

    // Thêm dòng tổng cộng
    const totalPeriods = plans.reduce((acc, p) => acc + p.duration, 0);
    const footer = ["TONG CONG", "", "", totalPeriods, "", "", ""];

    // Tạo nội dung CSV với BOM UTF-8 để Excel hiển thị đúng tiếng Việt
    const csvContent = "\uFEFF" + [headers, ...rows, footer].map(e => e.join(",")).join("\n");
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    
    link.setAttribute("href", url);
    link.setAttribute("download", `Ke_hoach_day_hoc_mon_${selectedSubject.replace(/\s+/g, '_')}_Lop_${grade}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto mb-8 bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
        <div className="flex flex-col md:flex-row justify-between items-start gap-6 border-b border-slate-100 pb-6 mb-6">
          <div className="space-y-1">
            <h1 className="text-2xl font-black text-slate-900 flex flex-wrap items-center gap-2">
              <span className="text-indigo-600 uppercase">KẾ HOẠCH DẠY HỌC MÔN {selectedSubject.toUpperCase()}</span>
            </h1>
            <p className="text-slate-500 text-sm font-medium flex items-center gap-2">
              <svg className="w-4 h-4 text-emerald-500" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              Khung năng lực số tích hợp - CV 3456/BGDĐT-GDPT
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {Object.values(EDUCATIONAL_GUIDELINES).map(v => (
              <span key={v} className="bg-slate-100 text-slate-600 text-[10px] font-bold px-2 py-1 rounded border border-slate-200 uppercase tracking-tight">{v}</span>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-end bg-slate-50 p-6 rounded-xl border border-slate-200">
          <div className="md:col-span-1">
            <label className="text-[10px] font-black text-slate-400 uppercase mb-2 block tracking-widest">Môn học</label>
            <select 
              className="w-full bg-white border border-slate-300 rounded-lg px-4 py-2.5 text-sm font-bold shadow-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
              value={selectedSubject}
              onChange={(e) => {
                setSelectedSubject(e.target.value);
                setPlans([]);
              }}
            >
              {PRIMARY_SUBJECTS.map(s => <option key={s.id} value={s.name}>{s.name}</option>)}
            </select>
          </div>

          <div className="md:col-span-1">
            <label className="text-[10px] font-black text-slate-400 uppercase mb-2 block tracking-widest">Khối lớp (Tối ưu AI)</label>
            <select 
              className="w-full bg-white border border-slate-300 rounded-lg px-4 py-2.5 text-sm font-bold shadow-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
              value={grade}
              onChange={(e) => setGrade(e.target.value)}
            >
              {['1', '2', '3', '4', '5'].map(g => <option key={g} value={g}>Lớp {g}</option>)}
            </select>
          </div>

          <div className="md:col-span-1">
             <label className="text-[10px] font-black text-slate-400 uppercase mb-2 block tracking-widest">Mức độ đạt được</label>
             <div className="text-xs font-bold text-indigo-700 bg-indigo-50 p-2.5 rounded-lg border border-indigo-100">
                {getCompetencyLevel(grade)}
             </div>
          </div>

          <button 
            onClick={handleGenerateAI}
            disabled={loading}
            className="bg-indigo-600 text-white px-8 py-3 rounded-lg font-bold hover:bg-indigo-700 active:scale-95 transition-all flex items-center justify-center gap-2 shadow-lg shadow-indigo-100 disabled:opacity-50 h-[44px]"
          >
            {loading ? (
               <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24">
                 <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                 <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
               </svg>
            ) : 'Thiết lập bằng AI'}
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
            <h2 className="text-sm font-black uppercase text-slate-700 tracking-widest flex items-center gap-2">
              <span className="w-1 h-5 bg-indigo-600 rounded-full"></span>
              Kế hoạch dạy học môn {selectedSubject}
            </h2>
            <div className="flex gap-2">
              <button 
                onClick={handleDownloadCSV}
                disabled={plans.length === 0}
                className="bg-emerald-600 text-white px-4 py-2 rounded-lg text-xs font-bold hover:bg-emerald-700 transition-all flex items-center gap-2 disabled:opacity-50"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Tải file Excel
              </button>
              <button 
                onClick={() => window.print()}
                className="bg-slate-800 text-white px-4 py-2 rounded-lg text-xs font-bold hover:bg-black transition-all flex items-center gap-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                </svg>
                In PDF
              </button>
            </div>
          </div>
          <PlanTable plans={plans} />
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 bg-indigo-50 border border-indigo-100 rounded-2xl shadow-sm">
             <h3 className="text-indigo-900 font-bold text-sm mb-4 flex items-center gap-2 uppercase tracking-wide">
               <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
               </svg>
               Chỉ dẫn Công văn 3456/2025
             </h3>
             <ul className="text-xs text-indigo-800 space-y-3 leading-relaxed">
               <li className="flex gap-2">
                 <span className="font-bold text-indigo-600">●</span>
                 <strong>Không gây quá tải:</strong> Lồng ghép nội dung NLS phù hợp với yêu cầu cần đạt của môn học.
               </li>
               <li className="flex gap-2">
                 <span className="font-bold text-indigo-600">●</span>
                 <strong>Tính phù hợp:</strong> Nội dung số phù hợp tâm lý lứa tuổi và thực tế địa phương.
               </li>
             </ul>
          </div>

          <div className="p-6 bg-emerald-50 border border-emerald-100 rounded-2xl shadow-sm">
             <h3 className="text-emerald-900 font-bold text-sm mb-4 flex items-center gap-2 uppercase tracking-wide">
               <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
               </svg>
               An toàn số & Bảo mật
             </h3>
             <ul className="text-xs text-emerald-800 space-y-3 leading-relaxed">
               <li className="flex gap-2">
                 <span className="font-bold text-emerald-600">●</span>
                 <strong>Bảo mật:</strong> Bảo vệ thông tin cá nhân khi tham gia hoạt động trực tuyến.
               </li>
               <li className="flex gap-2">
                 <span className="font-bold text-emerald-600">●</span>
                 <strong>Văn minh:</strong> Tích hợp giáo dục quy tắc ứng xử trên môi trường số.
               </li>
             </ul>
          </div>
        </div>
      </div>

      <style>{`
        @media print {
          body { background: white; padding: 0; }
          .no-print, button, select, label, .bg-slate-100, .bg-indigo-50, .bg-emerald-50 { display: none !important; }
          .max-w-7xl { max-width: 100%; margin: 0; }
          table { width: 100%; font-size: 10pt; border-collapse: collapse; }
          th, td { border: 1px solid black !important; padding: 4px !important; }
          .shadow-sm { box-shadow: none !important; }
        }
      `}</style>
    </div>
  );
};

export default App;
