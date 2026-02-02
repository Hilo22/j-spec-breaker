import { useSpecAnalyzer } from '../hooks/useSpecAnalyzer';
import Header from './UI/Header';
import InputSection from './UI/InputSection';
import ResultSection from './UI/ResultSection';

export default function SpecAnalyzer() {
  const {
    japaneseText,
    setJapaneseText,
    result,
    loading,
    error,
    handleAnalyze,
  } = useSpecAnalyzer();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 p-6">
      <div className="max-w-6xl mx-auto">
        <Header />

        <div className="grid lg:grid-cols-2 gap-6">
          <InputSection
            japaneseText={japaneseText}
            setJapaneseText={setJapaneseText}
            handleAnalyze={handleAnalyze}
            loading={loading}
            error={error}
          />

          <ResultSection result={result} loading={loading} />
        </div>
      </div>
    </div>
  );
}
