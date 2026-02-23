# Project Run करण्याच्या सूचना (How to Run This Project)

## आवश्यकता (Requirements)
- **Node.js** (v18 किंवा नवीन) - [Download](https://nodejs.org/)
- **npm** (Node.js सोबत येतो)

---

## Step 1: Dependencies Install करणे

प्रोजेक्ट फोल्डर मध्ये जा आणि npm install चालवा:

```
cd "Restaurants Food Delivery Website UI"
npm install
```

किंवा Windows PowerShell मध्ये:
```powershell
cd "c:\Users\HP\velomynt\Restaurants_websites\Restaurants Food Delivery Website UI"
npm install
```

---

## Step 2: Development Server चालू करणे

```
npm run dev
```

ही कमांड चालल्यानंतर आपल्याला असे दिसेल:

```
VITE v6.3.5  ready in 1552 ms
➜  Local:   http://localhost:5173/
```

---

## Step 3: Browser मध्ये उघडणे

Browser मध्ये खालील URL उघडा:

**http://localhost:5173/**

---

## Build करणे (Production साठी)

Production build तयार करण्यासाठी:

```
npm run build
```

Build फाइल्स `dist` फोल्डर मध्ये तयार होतील.

---

## Project Structure (JS Format)

सर्व फाइल्स आता **JavaScript (JS/JSX)** मध्ये आहेत:

| फाइल | फॉर्मॅट |
|------|---------|
| src/main.jsx | Entry point |
| src/app/App.jsx | Main App |
| src/app/context/CartContext.jsx | Cart state |
| src/app/data/mockData.js | Data |
| src/app/components/*.jsx | Components |
| src/app/pages/*.jsx | Pages |

---

## Pages / Routes

- `/` - Home (Landing Page)
- `/restaurants` - Restaurant Listing
- `/restaurant/:id` - Restaurant Detail & Menu
- `/cart` - Checkout / Cart
- `/dashboard` - User Dashboard (My Orders)
- `/admin` - Admin Dashboard

---

## समस्या असल्यास (Troubleshooting)

1. **Port 5173 already in use** - दुसरा पोर्ट वापरा:
   ```
   npm run dev -- --port 3000
   ```

2. **npm install फेल होते** - node_modules हटवून पुन्हा प्रयत्न करा:
   ```
   Remove-Item -Recurse -Force node_modules
   npm install
   ```

3. **Cache clear करणे**:
   ```
   Remove-Item -Recurse -Force node_modules
   Remove-Item package-lock.json
   npm install
   ```
