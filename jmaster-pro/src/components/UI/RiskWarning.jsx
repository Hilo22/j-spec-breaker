import { AlertCircle } from 'lucide-react';

export default function RiskWarning({ warning }) {
  if (!warning) return null;

  return (
    <div className="bg-orange-500/20 border border-orange-500/50 rounded-xl p-4">
      <div className="flex items-start gap-2">
        <AlertCircle className="w-5 h-5 text-orange-300 flex-shrink-0 mt-0.5" />
        <div>
          <h3 className="text-sm font-semibold text-orange-300 mb-1">Cảnh báo</h3>
          <p className="text-orange-100 text-sm">{warning}</p>
        </div>
      </div>
    </div>
  );
}
