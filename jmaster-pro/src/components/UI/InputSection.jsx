import { Send, AlertCircle, FileText, CheckCircle } from 'lucide-react';
import { hasJapaneseCharacters } from '../../utils/validators';

export default function InputSection({ 
  japaneseText, 
  setJapaneseText, 
  handleAnalyze, 
  loading, 
  error 
}) {
  const hasJapanese = japaneseText.trim() && hasJapaneseCharacters(japaneseText);
  const charCount = japaneseText.length;

  return (
    <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <FileText className="w-5 h-5 text-blue-300" />
          <h2 className="text-xl font-bold text-white">Nhập Spec tiếng Nhật</h2>
        </div>
        {hasJapanese && (
          <div className="flex items-center gap-1 text-green-300 text-sm">
            <CheckCircle className="w-4 h-4" />
            <span>Tiếng Nhật ✓</span>
          </div>
        )}
      </div>
      
      <div className="relative">
        <textarea
          value={japaneseText}
          onChange={(e) => setJapaneseText(e.target.value)}
          placeholder="例：ユーザー登録画面を作成してください。&#10;メールアドレスとパスワードを入力する..."
          className="w-full h-64 bg-slate-800/50 text-white rounded-xl p-4 border border-slate-600 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 resize-none placeholder-slate-400"
        />
        <div className="absolute bottom-2 right-2 text-xs text-slate-400">
          {charCount}/5000
        </div>
      </div>

      <button
        onClick={handleAnalyze}
        disabled={loading}
        className="w-full mt-4 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold hover:shadow-lg hover:scale-[1.02] transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
      >
        {loading ? (
          <>
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            Đang phân tích...
          </>
        ) : (
          <>
            <Send className="w-5 h-5" />
            Phân tích Spec
          </>
        )}
      </button>

      {error && (
        <div className="mt-4 p-4 bg-red-500/20 border border-red-500/50 rounded-xl flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-red-300 flex-shrink-0 mt-0.5" />
          <p className="text-red-200 text-sm">{error}</p>
        </div>
      )}
    </div>
  );
}
