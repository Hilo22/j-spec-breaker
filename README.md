# J-Spec-Breaker ⚡

> **AI-powered Japanese Spec Analyzer** - Phân tích tài liệu Spec tiếng Nhật cho Junior Developer

[![React](https://img.shields.io/badge/React-19.2.0-blue.svg)](https://reactjs.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-latest-green.svg)](https://fastapi.tiangolo.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-blue.svg)](https://tailwindcss.com/)

## 🎯 Giới thiệu

**J-Spec-Breaker** là công cụ giúp Junior Dev (BrSE) hiểu nhanh các tài liệu Spec tiếng Nhật thông qua AI. Hệ thống phân tích và trả về:
- ✅ Tóm tắt ngắn gọn bằng tiếng Việt
- 📚 Các thuật ngữ kỹ thuật quan trọng (JP → VI)
- ⚠️ Cảnh báo rủi ro (nếu có)

## 🚀 Tech Stack

### Frontend
- **React 19** + **Vite** - Fast development
- **Tailwind CSS** - Styling hiện đại
- **Lucide React** - Icons

### Backend
- **FastAPI** - High-performance Python API
- **Google Gemini AI** - AI model phân tích
- **CORS** enabled - Kết nối cross-origin

## 📁 Cấu trúc dự án

```
j-spec-breaker/
├── backend/                    # FastAPI Backend
│   ├── main.py                 # API endpoints
│   ├── services/
│   │   └── ai_services.py      # Gemini AI integration
│   ├── requirements.txt
│   └── .env                    # GEMINI_API_KEY
│
├── jmaster-pro/                # React Frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── SpecAnalyzer.jsx      # Main component
│   │   │   └── UI/                   # UI components
│   │   │       ├── Header.jsx
│   │   │       ├── InputSection.jsx
│   │   │       ├── ResultSection.jsx
│   │   │       ├── Summary.jsx
│   │   │       ├── KeyTerms.jsx
│   │   │       └── RiskWarning.jsx
│   │   ├── hooks/
│   │   │   └── useSpecAnalyzer.js    # Business logic
│   │   ├── services/
│   │   │   └── api.js                # API calls
│   │   ├── utils/
│   │   │   └── validators.js         # Input validation
│   │   └── App.jsx
│   ├── public/
│   │   ├── logo.svg
│   │   ├── logo-horizontal.svg
│   │   ├── logo-simple.svg
│   │   └── favicon.svg
│   └── package.json
└── README.md
```

## ⚙️ Cài đặt

### Prerequisites
- **Node.js** >= 18.x
- **Python** >= 3.10
- **Google Gemini API Key** (free tại [ai.google.dev](https://ai.google.dev))

### 1. Clone repo
```bash
git clone <your-repo-url>
cd j-spec-breaker
```

### 2. Setup Backend
```bash
cd backend

# Tạo virtual environment
python -m venv venv
venv\Scripts\activate  # Windows
# source venv/bin/activate  # Mac/Linux

# Install dependencies
pip install -r requirements.txt

# Tạo file .env và thêm API key
echo "GEMINI_API_KEY=your_api_key_here" > .env

# Chạy server
uvicorn main:app --reload
```
Backend chạy tại: `http://localhost:8000`

### 3. Setup Frontend
```bash
cd jmaster-pro

# Install dependencies
npm install

# Chạy dev server
npm run dev
```
Frontend chạy tại: `http://localhost:5173`

## 🎮 Sử dụng

1. Mở `http://localhost:5173` trên browser
2. Nhập Spec tiếng Nhật vào textarea bên trái
3. Click **"Phân tích Spec"**
4. Xem kết quả ở bên phải:
   - Tóm tắt tiếng Việt
   - Từ khóa quan trọng
   - Cảnh báo (nếu có)

## 🛡️ Validation Features

- ✅ Kiểm tra ký tự tiếng Nhật (Hiragana, Katakana, Kanji)
- ✅ Yêu cầu tối thiểu 30% ký tự tiếng Nhật
- ✅ Giới hạn 5-5000 ký tự
- ✅ Real-time feedback
- ✅ Tiết kiệm token AI (không gửi input sai)

## 📡 API Endpoints

### `GET /`
Health check

**Response:**
```json
{
  "message": "backend j-spec-breaker is running"
}
```

### `POST /analyze-spec`
Phân tích Spec tiếng Nhật

**Request:**
```json
{
  "japanese_text": "ユーザー登録画面を作成してください..."
}
```

**Response:**
```json
{
  "summary_vi": "Tạo màn hình đăng ký người dùng...",
  "key_terms": [
    {
      "term_jp": "ユーザー登録",
      "term_vi": "Đăng ký người dùng",
      "explanation": "Chức năng cho phép user tạo tài khoản mới"
    }
  ],
  "risk_warning": "Cần validate email format và độ mạnh password"
}
```

## 🎨 UI Features

- **Glassmorphism Design** - Hiện đại, trong suốt
- **Gradient Colors** - Blue → Purple theme
- **Responsive Layout** - Mobile-friendly
- **Loading States** - Smooth UX
- **Error Handling** - Clear messages
- **Character Counter** - Track input length
- **Japanese Detector** - Real-time check

## 🔧 Development

### Frontend Commands
```bash
npm run dev      # Development server
npm run build    # Production build
npm run preview  # Preview production build
npm run lint     # Check code quality
```

### Backend Commands
```bash
uvicorn main:app --reload       # Dev server with auto-reload
uvicorn main:app --host 0.0.0.0 # Public access
python -m pytest                # Run tests (if any)
```

## 📝 Environment Variables

### Backend `.env`
```env
GEMINI_API_KEY=your_gemini_api_key_here
```

### Frontend (optional)
Nếu muốn đổi API URL, sửa trong `src/services/api.js`:
```javascript
const API_BASE_URL = 'http://localhost:8000';
```

## 🚧 Roadmap

- [ ] Lưu lịch sử phân tích
- [ ] Export PDF/Word
- [ ] Multi-language support
- [ ] User authentication
- [ ] Batch processing
- [ ] Dark mode toggle

## 🤝 Contributing

Contributions are welcome! Please:
1. Fork repo
2. Tạo branch mới (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Tạo Pull Request

## 📄 License

This project is licensed under the MIT License.

## 👨‍💻 Author

**Your Name**
- GitHub: [@yourusername](https://github.com/yourusername)
- LinkedIn: [Your LinkedIn](https://linkedin.com/in/yourprofile)

## 🙏 Acknowledgments

- [Google Gemini AI](https://ai.google.dev) - AI Model
- [FastAPI](https://fastapi.tiangolo.com/) - Backend Framework
- [React](https://reactjs.org/) - Frontend Library
- [Tailwind CSS](https://tailwindcss.com/) - Styling

---

Made with ❤️ for Junior Devs struggling with Japanese Specs
