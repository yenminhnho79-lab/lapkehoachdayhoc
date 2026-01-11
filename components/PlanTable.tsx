
import React from 'react';
import { LessonPlan } from '../types';

interface PlanTableProps {
  plans: LessonPlan[];
}

const PlanTable: React.FC<PlanTableProps> = ({ plans }) => {
  return (
    <div className="overflow-x-auto rounded-lg border border-slate-200">
      <table className="min-w-full border-collapse text-[12px] leading-tight">
        <thead className="bg-slate-50 text-center font-bold text-slate-700 uppercase">
          <tr>
            <th rowSpan={2} className="border border-slate-300 px-3 py-4 w-16">Tuần, tháng</th>
            <th colSpan={2} className="border border-slate-300 px-3 py-2">Chương trình và sách giáo khoa</th>
            <th rowSpan={2} className="border border-slate-300 px-3 py-4 w-12">Số tiết</th>
            <th rowSpan={2} className="border border-slate-300 px-3 py-4 w-32 text-indigo-700">Địa chỉ tích hợp NLS (Mã chỉ báo)</th>
            <th rowSpan={2} className="border border-slate-300 px-3 py-4 w-56 text-indigo-700">
              Gợi ý nội dung lồng ghép/điều chỉnh
            </th>
            <th rowSpan={2} className="border border-slate-300 px-3 py-4 w-16">Ghi chú</th>
          </tr>
          <tr>
            <th className="border border-slate-300 px-3 py-2 w-40">Chủ đề/Mạch nội dung</th>
            <th className="border border-slate-300 px-3 py-2">Tên bài học</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200">
          {plans.length > 0 ? (
            plans.map((plan, idx) => (
              <tr key={idx} className="hover:bg-slate-50/80 transition-colors">
                <td className="border border-slate-300 px-3 py-3 text-center font-semibold text-slate-900">{plan.timeframe}</td>
                <td className="border border-slate-300 px-3 py-3 font-semibold text-slate-800">{plan.topic}</td>
                <td className="border border-slate-300 px-3 py-3 text-slate-700">{plan.lessonName}</td>
                <td className="border border-slate-300 px-3 py-3 text-center">{plan.duration}</td>
                <td className="border border-slate-300 px-3 py-3 text-center">
                  <div className="flex flex-wrap justify-center gap-1">
                    {plan.digitalCompetencies.map(code => (
                      <span key={code} className="px-2 py-0.5 bg-indigo-600 text-white rounded text-[9px] font-black shadow-sm">
                        {code}
                      </span>
                    ))}
                  </div>
                </td>
                <td className="border border-slate-300 px-3 py-3 text-slate-600 italic leading-relaxed">
                  {plan.adjustments}
                </td>
                <td className="border border-slate-300 px-3 py-3 text-center text-slate-400">---</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={7} className="border border-slate-300 px-4 py-32 text-center">
                <div className="flex flex-col items-center gap-4">
                  <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center text-slate-300">
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">Dữ liệu kế hoạch trống</p>
                    <p className="text-xs text-slate-300 mt-1">Sử dụng AI để tự động thiết kế mạch bài học tích hợp Năng lực số</p>
                  </div>
                </div>
              </td>
            </tr>
          )}
          {plans.length > 0 && (
            <tr className="bg-slate-50 font-black text-slate-900">
              <td colSpan={3} className="border border-slate-300 px-3 py-3 text-center uppercase tracking-widest">Tổng cộng tiết dạy thực tế</td>
              <td className="border border-slate-300 px-3 py-3 text-center text-indigo-600">
                {plans.reduce((acc, p) => acc + p.duration, 0)}
              </td>
              <td colSpan={3} className="border border-slate-300"></td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default PlanTable;
