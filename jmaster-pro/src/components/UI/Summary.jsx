export default function Summary({ text }) {
  if (!text) return null;

  return (
    <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-600">
      <h3 className="text-sm font-semibold text-blue-300 mb-2 uppercase">Tóm tắt</h3>
      <p className="text-white leading-relaxed">{text}</p>
    </div>
  );
}
