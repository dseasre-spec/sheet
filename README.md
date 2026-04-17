# Ruknia App — v1.7

A React Native / Expo news application with a **dynamic news system powered by Google Sheets**.

---

## 📋 Architecture Overview

| Layer        | Technology                          |
|--------------|-------------------------------------|
| Framework    | React Native + Expo ~51             |
| Navigation   | React Navigation v6 (Native Stack)  |
| Data Source  | Google Sheets (gviz JSON endpoint)  |
| Fallback     | Google Sheets CSV export            |
| Styling      | StyleSheet (no external UI libs)    |

---

## 🚀 Getting Started

### 1. Install dependencies
```bash
npm install
```

### 2. Start the development server
```bash
npx expo start
```

Scan the QR code with **Expo Go** (iOS/Android) or press:
- `a` — Android emulator
- `i` — iOS simulator
- `w` — Web browser

---

## 📊 Google Sheets Setup

The app reads from:
```
Sheet ID: 1ZEUqEG_jaNz_gc7dLRyfy6_rNkO0l5esU3MkRXzRorg
```

### Required columns (row 1 = headers):

| Column   | Description                        |
|----------|------------------------------------|
| `id`     | Unique identifier for each row     |
| `title`  | News headline                      |
| `content`| Full article body                  |
| `image`  | Direct URL to image (https://...)  |

### ✅ Make your sheet public:
1. Open Google Sheets
2. **File → Share → Publish to the web**
3. Select **Entire Document** → **Web page** → Publish

> The app will fetch news automatically and display items in the **same order as the sheet rows**.

---

## 📁 Project Structure

```
ruknia/
├── App.js                          ← Entry point + Splash
├── app.json                        ← Expo config
├── package.json
├── src/
│   ├── constants/
│   │   └── config.js               ← Sheet ID, colors, spacing
│   ├── services/
│   │   └── sheetsService.js        ← API layer (gviz + CSV fallback)
│   ├── navigation/
│   │   └── AppNavigator.js         ← Stack navigator
│   ├── screens/
│   │   ├── SplashScreen.js         ← Animated splash
│   │   ├── HomeScreen.js           ← News list + pull-to-refresh
│   │   └── NewsDetailScreen.js     ← Full article view + share
│   └── components/
│       ├── NewsCard.js             ← Card with image, title, preview
│       ├── SkeletonLoader.js       ← Animated loading skeleton
│       ├── Header.js               ← Reusable top bar
│       └── ErrorView.js            ← Error state with retry
└── assets/                         ← App icons and splash image
```

---

## 🔄 Data Flow (v1.7)

```
App starts
    ↓
HomeScreen mounts → fetchNews()
    ↓
[1] GET gviz JSON endpoint
    ↓ (success)
Parse JSONP → render FlatList
    ↓ (fail)
[2] GET CSV export fallback
    ↓ (success)
Parse CSV → render FlatList
    ↓ (fail)
Show ErrorView with "Try Again"
```

---

## ⚙️ Configuration

Edit `src/constants/config.js` to:
- Change the **Sheet ID**
- Adjust **color theme** (`COLORS`)
- Modify **spacing / border radius**

---

## 🔮 Planned (v2.0)

- [ ] Migration to Firebase / Supabase
- [ ] Caching with AsyncStorage
- [ ] Pagination / lazy loading
- [ ] Push notifications for new articles
- [ ] Category filtering

---

## 📄 License

MIT — Built for Ruknia App v1.7
