// Kiểm tra text có chứa ký tự tiếng Nhật không
export const hasJapaneseCharacters = (text) => {
  const japaneseRegex = /[\u3040-\u309F\u30A0-\u30FF\u4E00-\u9FAF\u3400-\u4DBF]/;
  return japaneseRegex.test(text);
};

// Tính % ký tự tiếng Nhật trong text
export const getJapanesePercentage = (text) => {
  const japaneseRegex = /[\u3040-\u309F\u30A0-\u30FF\u4E00-\u9FAF\u3400-\u4DBF]/g;
  const matches = text.match(japaneseRegex);
  const japaneseCount = matches ? matches.length : 0;
  const totalChars = text.replace(/\s/g, '').length;
  
  return totalChars > 0 ? (japaneseCount / totalChars) * 100 : 0;
};

// Validate input trước khi gửi API
export const validateJapaneseInput = (text) => {
  // Check empty
  if (!text || !text.trim()) {
    return { valid: false, error: 'Vui lòng nhập nội dung' };
  }

  // Check min length
  if (text.trim().length < 5) {
    return { valid: false, error: 'Nội dung quá ngắn (tối thiểu 5 ký tự)' };
  }

  // Check có chứa tiếng Nhật không
  if (!hasJapaneseCharacters(text)) {
    return { valid: false, error: 'Không phát hiện ký tự tiếng Nhật. Vui lòng nhập Spec bằng tiếng Nhật.' };
  }

  // Check % tiếng Nhật (tối thiểu 30%)
  const japanesePercent = getJapanesePercentage(text);
  if (japanesePercent < 30) {
    return { 
      valid: false, 
      error: `Nội dung chứa quá ít ký tự tiếng Nhật (${japanesePercent.toFixed(1)}%). Vui lòng nhập Spec tiếng Nhật.` 
    };
  }

  // Check max length (tránh quá dài tốn token)
  if (text.length > 5000) {
    return { valid: false, error: 'Nội dung quá dài (tối đa 5000 ký tự)' };
  }

  return { valid: true };
};
