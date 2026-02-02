export default function KeyTerms({ terms }) {
  if (!terms || terms.length === 0) return null;

  return (
    <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-600">
      <h3 className="text-sm font-semibold text-purple-300 mb-3 uppercase">Từ khóa quan trọng</h3>
      <div className="space-y-3">
        {terms.map((term, index) => (
          <div key={index} className="bg-slate-900/50 rounded-lg p-3">
            <div className="flex items-start gap-2 mb-1">
              <span className="text-yellow-300 font-medium">{term.term_jp}</span>
              <span className="text-slate-400">→</span>
              <span className="text-green-300 font-medium">{term.term_vi}</span>
            </div>
            <p className="text-sm text-slate-300 pl-2">{term.explanation}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
