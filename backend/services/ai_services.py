import os
import google.generativeai as genai
from dotenv import load_dotenv
load_dotenv()
genai.configure(api_key=os.getenv("GEMINI_API_KEY"))
SYSTEM_promt="""
Bạn là một Senior BrSE (Kỹ sư cầu nối) người Việt, có 10 năm kinh nghiệm.
Nhiệm vụ: Giải thích Spec tiếng Nhật cho Junior Dev.
Input: Text tiếng Nhật.
Output: Trả về JSON (không có markdown ```json) theo định dạng:
{
  "summary_vi": "Tóm tắt ngắn gọn",
  "key_terms": [{"term_jp": "...", "term_vi": "...", "explanation": "..."}],
  "risk_warning": "Cảnh báo nếu có"
}
"""
def analyze_spec_jp_to_vi(japanese_text: str):
    try:
        model = genai.GenerativeModel("gemini-2.5-flash")
        full_prompt = f"{SYSTEM_promt}\n\nInput text:\n{japanese_text}"
        response = model.generate_content(full_prompt)
        return response.text
    except Exception as e:
        return {"error": f"AI model error: {str(e)}"}
