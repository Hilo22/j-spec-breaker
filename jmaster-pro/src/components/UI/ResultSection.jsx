import { CheckCircle2, FileText } from 'lucide-react';
import Summary from './Summary';
import KeyTerms from './KeyTerms';
import RiskWarning from './RiskWarning';

export default function ResultSection({ result, loading }) {
  return (
    <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
      <div className="flex items-center gap-2 mb-4">
        <CheckCircle2 className="w-5 h-5 text-green-300" />
        <h2 className="text-xl font-bold text-white">Kết quả phân tích</h2>
      </div>

      {!result && !loading && (
        <div className="h-64 flex items-center justify-center text-slate-400">
          <div className="text-center">
            <FileText className="w-16 h-16 mx-auto mb-3 opacity-30" />
            <p>Kết quả sẽ hiển thị ở đây</p>
          </div>
        </div>
      )}

      {loading && (
        <div className="h-64 flex items-center justify-center">
          <div className="text-center">
            <div className="w-12 h-12 border-4 border-blue-500/30 border-t-blue-500 rounded-full animate-spin mx-auto mb-4" />
            <p className="text-blue-200">Đang phân tích spec...</p>
          </div>
        </div>
      )}

      {result && (
        <div className="space-y-4 max-h-[500px] overflow-y-auto">
          <Summary text={result.summary_vi} />
          <KeyTerms terms={result.key_terms} />
          <RiskWarning warning={result.risk_warning} />
        </div>
      )}
    </div>
  );
}
