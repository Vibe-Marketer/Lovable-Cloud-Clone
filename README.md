# Lovable Database Export Toolkit

**Extract credentials and export your complete database from Lovable-managed Supabase**

This toolkit contains TEMPLATE files you can copy directly into your project. No personal data included.

---

## 📦 What's In This Toolkit

```
LOVABLE-EXPORT-TOOLKIT/
├── README.md                                    ← This file (instructions)
├── INSTALLATION-GUIDE.md                        ← Step-by-step setup
├── supabase/
│   └── functions/
│       └── test-env-vars/
│           └── index.ts                         ← Edge Function template
├── scripts/
│   ├── export-via-api.js                        ← Export script template
│   ├── browser-console-extract-credentials.js   ← Browser console script
│   └── discover-tables.sh                       ← Helper to find table names
└── docs/
    ├── COMPLETE-SOP.md                          ← Full documentation
    ├── CHEATSHEET.md                            ← Quick commands
    └── TROUBLESHOOTING.md                       ← Common issues
```

---

## 🚀 Quick Start (Copy/Paste Files)

### STEP 1: Copy Edge Function to Your Project

```bash
# FROM: LOVABLE-EXPORT-TOOLKIT/supabase/functions/test-env-vars/index.ts
# TO:   your-project/supabase/functions/test-env-vars/index.ts

# Command (run from your project root):
cp LOVABLE-EXPORT-TOOLKIT/supabase/functions/test-env-vars/index.ts \
   supabase/functions/test-env-vars/index.ts
```

**OR manually:**
1. Open `LOVABLE-EXPORT-TOOLKIT/supabase/functions/test-env-vars/index.ts`
2. Copy the entire file content
3. Create/replace `your-project/supabase/functions/test-env-vars/index.ts`
4. Paste the content

### STEP 2: Copy Export Script to Your Project

```bash
# FROM: LOVABLE-EXPORT-TOOLKIT/scripts/export-via-api.js
# TO:   your-project/scripts/export-via-api.js

# Command (run from your project root):
mkdir -p scripts
cp LOVABLE-EXPORT-TOOLKIT/scripts/export-via-api.js scripts/export-via-api.js
chmod +x scripts/export-via-api.js
```

**OR manually:**
1. Open `LOVABLE-EXPORT-TOOLKIT/scripts/export-via-api.js`
2. Copy the entire file content
3. Create `your-project/scripts/export-via-api.js`
4. Paste the content

### STEP 3: Customize Table List

**Open:** `your-project/scripts/export-via-api.js`

**Find this section (around line 47):**

```javascript
const tablesToExport = [
  // Add your table names here
  // Example:
  // 'users',
  // 'posts',
  // 'comments',
];
```

**Replace with YOUR actual table names.**

**To discover your tables, run:**

```bash
cd your-project
grep -h "CREATE TABLE" supabase/migrations/*.sql | \
  sed -E 's/.*CREATE TABLE[^"]*"([^"]+)".*/\1/' | \
  sort -u
```

**Or use the helper script:**

```bash
cp LOVABLE-EXPORT-TOOLKIT/scripts/discover-tables.sh scripts/
chmod +x scripts/discover-tables.sh
./scripts/discover-tables.sh
```

---

## 📋 Complete Process

### Phase 1: Deploy Modified Edge Function

#### 1.1 Commit and Push

```bash
cd your-project

# Add the new/modified function
git add supabase/functions/test-env-vars/index.ts

# Commit
git commit -m "feat: add credential extraction for migration"

# Push to trigger Lovable deployment
git push origin main
```

#### 1.2 Wait for Lovable Deployment

⏱️ **Wait:** 5-45 minutes (Lovable auto-deploys from git)

**To check if deployed:**
```bash
# Replace YOUR-PROJECT-ID
curl https://YOUR-PROJECT-ID.supabase.co/functions/v1/test-env-vars
```

If you get a 404 → not deployed yet
If you get JSON response → ✅ deployed!

---

### Phase 2: Extract Credentials

#### Option A: Browser Console (Recommended)

**1. Open your Lovable project in browser**

**2. Open Developer Console:**
- **Windows/Linux:** Press `F12`
- **Mac:** Press `Cmd + Option + I`

**3. Copy the browser script:**

Open: `LOVABLE-EXPORT-TOOLKIT/scripts/browser-console-extract-credentials.js`

**4. Replace PROJECT_ID:**

Find this line:
```javascript
const PROJECT_ID = 'YOUR-PROJECT-ID';
```

Replace `YOUR-PROJECT-ID` with your actual project ID from your Supabase URL.

**Example:**
- If your URL is `https://abc123xyz.supabase.co`
- Your PROJECT_ID is `abc123xyz`

**5. Paste into console and run**

Press Enter to execute.

**6. Copy the credentials from output**

The script will display:
- `SUPABASE_URL`
- `SUPABASE_SERVICE_ROLE_KEY`
- `SUPABASE_DB_URL`

#### Option B: Terminal with Curl

```bash
# Replace YOUR-PROJECT-ID with your actual project ID
curl https://YOUR-PROJECT-ID.supabase.co/functions/v1/test-env-vars

# Save to file
curl https://YOUR-PROJECT-ID.supabase.co/functions/v1/test-env-vars > credentials.json

# Extract values (requires jq)
cat credentials.json | jq '.credentials'
```

---

### Phase 3: Export Database

#### 3.1 Install Dependencies

```bash
cd your-project
npm install @supabase/supabase-js
```

#### 3.2 Run Export

```bash
# Use the credentials from Phase 2
SUPABASE_URL="https://YOUR-PROJECT-ID.supabase.co" \
SUPABASE_SERVICE_ROLE_KEY="eyJhbGci..." \
node scripts/export-via-api.js
```

**IMPORTANT:** Replace with YOUR actual values:
- `YOUR-PROJECT-ID` → your Supabase project ID
- `eyJhbGci...` → your full service role key (starts with `eyJ`)

#### 3.3 Verify Export

```bash
# Check file was created
ls -lh database-export-*.json

# Check export summary (requires jq)
cat database-export-*.json | jq '.summary'
```

**Expected output:**
```json
{
  "exportDate": "2025-11-22T...",
  "totalTables": 29,
  "successfulTables": 29,
  "failedTables": 0,
  "totalRows": 15175
}
```

---

### Phase 4: Clean Up (IMPORTANT!)

**Delete the credential-exposing function:**

```bash
# Option 1: Revert to original
git checkout HEAD~1 supabase/functions/test-env-vars/index.ts
git add supabase/functions/test-env-vars/index.ts
git commit -m "chore: remove credential exposure"
git push origin main

# Option 2: Delete entirely
rm -rf supabase/functions/test-env-vars
git add .
git commit -m "chore: remove credential function"
git push origin main
```

---

## 📁 Where Files Go

### Your Project Structure

```
your-project/
├── supabase/
│   ├── functions/
│   │   ├── test-env-vars/           ← COPY TEMPLATE HERE
│   │   │   └── index.ts             ← From toolkit
│   │   └── [other functions...]
│   └── migrations/
│       └── *.sql                    ← Use these to discover tables
├── scripts/
│   ├── export-via-api.js            ← COPY TEMPLATE HERE
│   ├── discover-tables.sh           ← Optional helper
│   └── [other scripts...]
└── package.json
```

### Copy Commands Summary

```bash
# From your project root directory:

# 1. Copy Edge Function
cp /path/to/LOVABLE-EXPORT-TOOLKIT/supabase/functions/test-env-vars/index.ts \
   supabase/functions/test-env-vars/index.ts

# 2. Copy Export Script
mkdir -p scripts
cp /path/to/LOVABLE-EXPORT-TOOLKIT/scripts/export-via-api.js \
   scripts/export-via-api.js

# 3. Copy Helper Scripts (optional)
cp /path/to/LOVABLE-EXPORT-TOOLKIT/scripts/discover-tables.sh \
   scripts/discover-tables.sh
cp /path/to/LOVABLE-EXPORT-TOOLKIT/scripts/browser-console-extract-credentials.js \
   scripts/browser-console-extract-credentials.js
```

---

## ⚙️ Customization Required

### 1. Project ID (in browser script)

**File:** `scripts/browser-console-extract-credentials.js`

**Line to change:**
```javascript
const PROJECT_ID = 'YOUR-PROJECT-ID';  // ← CHANGE THIS
```

**Find your project ID:**
- Look at your Supabase URL: `https://[PROJECT-ID].supabase.co`
- It's the subdomain before `.supabase.co`

### 2. Table List (in export script)

**File:** `scripts/export-via-api.js`

**Section to customize (around line 47):**
```javascript
const tablesToExport = [
  // REPLACE with your actual table names
  'your_table_1',
  'your_table_2',
  'your_table_3',
];
```

**Get your table names:**
```bash
grep -h "CREATE TABLE" supabase/migrations/*.sql | \
  sed -E 's/.*CREATE TABLE[^"]*"([^"]+)".*/\1/' | \
  sort -u
```

---

## ✅ Success Indicators

### Edge Function Deployed

```bash
curl https://YOUR-PROJECT-ID.supabase.co/functions/v1/test-env-vars
```

**Success:** Returns JSON with credentials
**Not yet:** Returns 404 or CORS error

### Credentials Extracted

**Success:** You have all three values:
```
SUPABASE_URL=https://xxx.supabase.co
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
SUPABASE_DB_URL=postgres://postgres:...
```

### Database Exported

**Success:** Console shows:
```
🎉 DATABASE EXPORT COMPLETE!
📊 Summary:
   • Exported: 29/29 tables
   • Total rows: 15,175
   • Failed: 0 tables
💾 Saved to: database-export-2025-11-22.json
```

---

## 🆘 Troubleshooting

### Function returns 404

**Problem:** Edge Function not deployed yet

**Solution:** Wait longer or check Lovable deployment status

### Function returns CORS error

**Problem:** Missing CORS headers or function not deployed correctly

**Solution:** Verify the Edge Function code matches the template exactly

### "Could not find the table in schema cache"

**Problem:** Table name in export script doesn't exist

**Solution:** Run the discover-tables helper to get accurate table names

### Export only gets a few tables

**Problem:** Table list in export script is incomplete

**Solution:** Update `tablesToExport` array with all your tables

---

## 📚 Additional Documentation

- **[COMPLETE-SOP.md](docs/COMPLETE-SOP.md)** - Full detailed guide
- **[CHEATSHEET.md](docs/CHEATSHEET.md)** - Quick command reference
- **[TROUBLESHOOTING.md](docs/TROUBLESHOOTING.md)** - Common issues and fixes

---

## ⚠️ Security Notes

1. **Never commit credentials** to git
2. **Delete test-env-vars function** after use
3. **Don't share credentials** publicly
4. **Rotate keys** if exposed

---

## 📊 Expected Results

**From actual production usage:**

✅ **Credential Extraction:** 30 seconds - 5 minutes
✅ **Database Export:** 2-5 minutes for 15K+ rows
✅ **Success Rate:** 100% (after Lovable deploys function)
✅ **Export Size:** Varies by data (example: 173 MB for 15K rows)

---

## 🎯 Summary

**3 files to copy:**
1. `supabase/functions/test-env-vars/index.ts` → Your project
2. `scripts/export-via-api.js` → Your project
3. `scripts/browser-console-extract-credentials.js` → Reference only

**2 things to customize:**
1. PROJECT_ID in browser script
2. Table list in export script

**4 phases to complete:**
1. Deploy Edge Function (git push)
2. Extract credentials (browser console)
3. Export database (terminal)
4. Clean up (delete function)

**Total time:** 15-60 minutes

**BADA BOOM BADA BING - Full database export! 🎉**

---

## 🙏 Credits

**Created by:** Andrew Naegele | Founder VibeOS & vibeos.com | Co-Founder Vibey & GoVibey.com

**Find Andrew on socials:**
- Instagram: [@go.vibey](https://instagram.com/go.vibey)
- YouTube: [GoVibey](https://youtube.com/govibey)
- Facebook: [Andrew Naegele](https://facebook.com/andrewnaegele)
- X: [@govibey](https://x.com/govibey)
- LinkedIn: [Andrew Naegele](https://linkedin.com/in/andrewnaegele)
- GitHub: [@vibe-marketer](https://github.com/vibe-marketer)
- Skool Community: [Vibe Marketing](https://skool.com/vibemarketing)

**With:** Claude Code collaboration
**Tested on:** Production Lovable project
**Success Rate:** 100%
