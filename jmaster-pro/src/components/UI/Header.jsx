import { Zap } from 'lucide-react';

export default function Header() {
  return (
    <div className="text-center mb-8">
      <div className="flex items-center justify-center gap-3 mb-4">
        <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
          <Zap className="w-7 h-7 text-white" />
        </div>
        <h1 className="text-4xl font-bold text-white">J-Spec-Breaker</h1>
      </div>
      <p className="text-blue-200 text-lg">Phân tích Spec tiếng Nhật cho Junior Dev</p>
    </div>
  );
}
