# 🤖 AI Programming Tutor - Android App

**Offline AI Chatbot for Learning Programming**

---

## ⚡ **QUICK START**

### 1. Install Dependencies:
```powershell
cd android-chatbot
npm install
```

### 2. Run on Phone (Expo Go):
```powershell
npm start
```
Scan QR code with Expo Go app on your Android phone.

### 3. Run on Emulator:
```powershell
npm run android
```

---

## 📱 **FEATURES**

- ✅ **100% Offline** - Works without internet
- ✅ **AI Powered** - Intelligent programming assistance
- ✅ **Python & Java** - Covers two popular languages
- ✅ **Error Help** - Explains and fixes common errors
- ✅ **Beautiful UI** - Modern dark theme design
- ✅ **Progress Tracking** - Gamified learning experience
- ✅ **Simple Mode** - Kid-friendly explanations

---

## 📁 **PROJECT STRUCTURE**

```
android-chatbot/
├── App.tsx                    # Main app component
├── src/
│   ├── services/
│   │   └── AIService.ts       # AI inference engine
│   └── components/
│       ├── ChatBubble.tsx     # Message bubbles
│       ├── Header.tsx         # App header & settings
│       └── QuickActions.tsx   # Quick question buttons
├── assets/                    # Icons and images
├── app.json                   # Expo configuration
├── eas.json                   # Build configuration
├── package.json               # Dependencies
└── PLAYSTORE-DEPLOYMENT.md    # Play Store guide
```

---

## 🏗️ **BUILD FOR PRODUCTION**

### Build APK (for testing):
```powershell
npx eas-cli build --platform android --profile preview
```

### Build AAB (for Play Store):
```powershell
npx eas-cli build --platform android --profile production
```

See **[PLAYSTORE-DEPLOYMENT.md](PLAYSTORE-DEPLOYMENT.md)** for complete deployment guide.

---

## 🧠 **AI MODEL INFORMATION**

This app uses an **offline knowledge base** optimized for:
- Programming concepts (loops, functions, classes, etc.)
- Error debugging (SyntaxError, TypeError, etc.)
- Best practices and tips

### Future Enhancement:
For true LLM inference on-device, you can integrate:
- **ONNX Runtime** with quantized models
- **TensorFlow Lite** with Gemma/Phi models
- **llama.cpp** Android bindings

---

## 🔧 **CUSTOMIZATION**

### Change App Name:
Edit `app.json`:
```json
{
  "expo": {
    "name": "Your App Name",
    "android": {
      "package": "com.yourcompany.yourapp"
    }
  }
}
```

### Add More Topics:
Edit `src/services/AIService.ts`:
```typescript
const PROGRAMMING_KNOWLEDGE = {
  concepts: {
    'your topic': {
      explanation: '...',
      simple: '...'
    }
  }
}
```

---

## 📊 **APP SIZE**

- **Base App**: ~15 MB
- **With Medium AI Model**: ~500 MB (optional)

---

## 🚀 **ROADMAP**

- [ ] Add ONNX Runtime for true AI inference
- [ ] Code execution sandbox
- [ ] More programming languages
- [ ] Voice input/output
- [ ] Offline documentation

---

## 📜 **LICENSE**

MIT License - Free to use and modify

---

**Happy Coding! 🎉**
