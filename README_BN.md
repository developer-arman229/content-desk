# ContentDesk - multi platform creator studio (APK প্রজেক্ট)

এই ZIP প্যাকেজটিতে **ContentDesk - multi platform creator studio** অ্যাপের সম্পূর্ণ Android APK বিল্ড প্রজেক্ট (Capacitor), PWA ফাইল, GitHub Actions অটো-APK বিল্ডার এবং ব্যাকএন্ড API স্টার্টার কোড দেওয়া আছে।

## ফোল্ডার পরিচিতি
- `www/index.html` — মূল মাল্টি-প্ল্যাটফর্ম ক্রিয়েটর স্টুডিও অ্যাপ (Facebook, YouTube, Instagram, TikTok)
- `capacitor.config.json` — Android অ্যাপের নাম ও প্যাকেজ কনফিগারেশন (`com.contentdesk.creatorstudio`)
- `.github/workflows/build-apk.yml` — Android Studio ছাড়াই অনলাইনে অটোমেটিক `.apk` তৈরি করার ওয়ার্কফ্লো
- `backend/` — Node.js + Express ব্যাকএন্ড স্টার্টার (Gemini API ও Meta Graph API সংযোগের জন্য)

## যেভাবে সহজেই APK তৈরি করবেন (২টি উপায়)

### উপায় ১: Android Studio ছাড়াই (GitHub Actions — সবচেয়ে সহজ)
1. GitHub-এ একটি নতুন রিপোজিটরি তৈরি করে এই ZIP-এর সব ফাইল আপলোড করুন।
2. রিপোজিটরির **Actions** ট্যাবে যান → **Build ContentDesk Android APK** সিলেক্ট করুন।
3. বিল্ড শেষ হলে নিচের **Artifacts** থেকে `ContentDesk-CreatorStudio-APK` ডাউনলোড করুন—ভেতরেই ইনস্টলযোগ্য `app-debug.apk` পাবেন।

### উপায় ২: নিজের কম্পিউটারে (Android Studio দিয়ে)
```bash
npm install
npx cap add android
npx cap sync android
npx cap open android
```
Android Studio ওপেন হলে **Build → Build Bundle(s) / APK(s) → Build APK(s)** ক্লিক করুন।

## আসল API যুক্ত করতে
1. `backend/.env.example` ফাইলটিকে `backend/.env` হিসেবে কপি করুন।
2. আপনার `GEMINI_API_KEY`, `META_PAGE_ID` ও `META_PAGE_ACCESS_TOKEN` বসান।
3. `cd backend && npm install && npm start` চালিয়ে সার্ভার ডিপ্লয় করুন (যেমন Render / Railway / VPS)।
