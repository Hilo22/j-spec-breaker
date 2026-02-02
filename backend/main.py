from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware
from services.ai_services import analyze_spec_jp_to_vi
import json
app=FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
    allow_credentials=True
)
class SpecRequest(BaseModel):
    japanese_text: str

@app.get("/")
def read_root():
    return {"message": "backend j-spec-breaker is running"}

@app.post("/analyze-spec")
def analyze_spec(request: SpecRequest):
    if not request.japanese_text:
        raise HTTPException(status_code=400, detail="Japanese text is required")
    
    raw_result = analyze_spec_jp_to_vi(request.japanese_text)
    
    # Nếu có lỗi từ AI service (trả về dict)
    if isinstance(raw_result, dict):
        return raw_result
    
    # Nếu là string JSON từ AI
    try:
        cleaned_json = raw_result.replace('\n', '').replace('```json', '').replace('```', '')
        return json.loads(cleaned_json)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"JSON parse error: {str(e)}")