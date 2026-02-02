import { useState } from 'react';
import { analyzeSpec } from '../services/api';
import { validateJapaneseInput } from '../utils/validators';

export const useSpecAnalyzer = () => {
  const [japaneseText, setJapaneseText] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleAnalyze = async () => {
    // Validate trước khi gửi API
    const validation = validateJapaneseInput(japaneseText);
    if (!validation.valid) {
      setError(validation.error);
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const data = await analyzeSpec(japaneseText);
      
      if (data.error) {
        setError(data.error);
      } else {
        setResult(data);
      }
    } catch (err) {
      setError('Không thể kết nối đến backend. Vui lòng kiểm tra server.');
    } finally {
      setLoading(false);
    }
  };

  const clearResult = () => {
    setResult(null);
    setError(null);
  };

  return {
    japaneseText,
    setJapaneseText,
    result,
    loading,
    error,
    handleAnalyze,
    clearResult,
  };
};
