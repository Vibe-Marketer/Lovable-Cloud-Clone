# Installation Guide

**Step-by-step instructions to set up the Lovable Export Toolkit in your project**

---

## Prerequisites

Before you begin, ensure you have:

- ✅ Node.js 18+ installed ([Download](https://nodejs.org/))
- ✅ Git access to your Lovable project
- ✅ Terminal/Command Line access
- ✅ 15-60 minutes of time

---

## Step 1: Copy Files to Your Project

### Option A: Automated Copy (Recommended)

```bash
# From your project root directory
cd /path/to/your-project

# Copy Edge Function
mkdir -p supabase/functions/test-env-vars
cp /path/to/LOVABLE-EXPORT-TOOLKIT/supabase/functions/test-env-vars/index.ts \
   supabase/functions/test-env-vars/index.ts

# Copy Scripts
mkdir -p scripts
cp /path/to/LOVABLE-EXPORT-TOOLKIT/scripts/export-via-api.js \
   scripts/export-via-api.js
cp /path/to/LOVABLE-EXPORT-TOOLKIT/scripts/discover-tables.sh \
   scripts/discover-tables.sh
cp /path/to/LOVABLE-EXPORT-TOOLKIT/scripts/browser-console-extract-credentials.js \
   scripts/browser-console-extract-credentials.js

# Make scripts executable
chmod +x scripts/*.sh scripts/*.js
```

### Option B: Manual Copy

1. **Copy Edge Function:**
   - Source: `LOVABLE-EXPORT-TOOLKIT/supabase/functions/test-env-vars/index.ts`
   - Destination: `your-project/supabase/functions/test-env-vars/index.ts`

2. **Copy Export Script:**
   - Source: `LOVABLE-EXPORT-TOOLKIT/scripts/export-via-api.js`
   - Destination: `your-project/scripts/export-via-api.js`

3. **Copy Helper Scripts (optional):**
   - `discover-tables.sh` → `your-project/scripts/`
   - `browser-console-extract-credentials.js` → `your-project/scripts/`

---

## Step 2: Discover Your Tables

```bash
cd your-project

# Run the discovery script
./scripts/discover-tables.sh
```

**Or manually:**

```bash
grep -h "CREATE TABLE" supabase/migrations/*.sql | \
  sed -E 's/.*CREATE TABLE[^"]*"([^"]+)".*/\1/' | \
  sort -u
```

**Copy the output** - you'll need it in the next step.

---

## Step 3: Customize Export Script

### 3.1 Open Export Script

```bash
# Use your preferred editor
nano scripts/export-via-api.js
# or
code scripts/export-via-api.js
# or
vi scripts/export-via-api.js
```

### 3.2 Update Table List

**Find this section (around line 47):**

```javascript
const tablesToExport = [
  // Add your table names here
];
```

**Replace with the tables from Step 2:**

```javascript
const tablesToExport = [
  'agent_delivery_logs',
  'agent_knowledge_base',
  'ai_agents',
  // ... all your tables ...
  'user_profiles',
  'user_roles',
  'user_settings',
];
```

**Save the file.**

---

## Step 4: Customize Browser Script (Optional)

If you plan to use the browser console method:

### 4.1 Open Browser Script

```bash
nano scripts/browser-console-extract-credentials.js
```

### 4.2 Set Your Project ID

**Find this line (line 13):**

```javascript
const PROJECT_ID = 'YOUR-PROJECT-ID';
```

**Replace with your actual project ID:**

```javascript
const PROJECT_ID = 'abc123xyz';  // Your actual ID
```

**Where to find it:**
- Your Supabase URL: `https://[PROJECT-ID].supabase.co`
- Example: If URL is `https://phfwibxcuavoqykrlcir.supabase.co`
- Then PROJECT_ID is `phfwibxcuavoqykrlcir`

**Save the file.**

---

## Step 5: Install Dependencies

```bash
cd your-project

# Install Supabase client library
npm install @supabase/supabase-js

# Verify installation
npm list @supabase/supabase-js
```

**Expected output:**
```
your-project@1.0.0
└── @supabase/supabase-js@2.x.x
```

---

## Step 6: Commit and Push Edge Function

```bash
cd your-project

# Check what will be committed
git status

# Add the Edge Function
git add supabase/functions/test-env-vars/index.ts

# Commit
git commit -m "feat: add credential extraction for database export"

# Push to trigger Lovable deployment
git push origin main
```

---

## Step 7: Wait for Deployment

⏱️ **Wait 5-45 minutes** for Lovable to deploy the Edge Function.

**To check if deployed:**

```bash
# Replace YOUR-PROJECT-ID with your actual ID
curl https://YOUR-PROJECT-ID.supabase.co/functions/v1/test-env-vars
```

**Success:** Returns JSON with credentials
**Not yet:** Returns 404 or error

---

## Step 8: Verify Installation

### 8.1 Check Files Exist

```bash
# From your project root
ls -la supabase/functions/test-env-vars/index.ts
ls -la scripts/export-via-api.js
ls -la scripts/discover-tables.sh
```

**All files should exist** with no "No such file" errors.

### 8.2 Check Scripts are Executable

```bash
ls -la scripts/
```

**Look for `x` permission:**
```
-rwxr-xr-x  export-via-api.js       ← Has 'x' (executable)
-rwxr-xr-x  discover-tables.sh      ← Has 'x' (executable)
```

**If missing, add:**
```bash
chmod +x scripts/export-via-api.js scripts/discover-tables.sh
```

### 8.3 Verify Node Modules

```bash
npm list @supabase/supabase-js
```

**Should show version installed, not errors.**

---

## Step 9: Test Edge Function

```bash
# Replace YOUR-PROJECT-ID
curl https://YOUR-PROJECT-ID.supabase.co/functions/v1/test-env-vars
```

**Expected response:**

```json
{
  "timestamp": "2025-11-22T...",
  "credentials": {
    "SUPABASE_URL": "https://xxx.supabase.co",
    "SUPABASE_SERVICE_ROLE_KEY": "eyJhbGci...",
    "SUPABASE_DB_URL": "postgres://..."
  },
  "message": "✅ Credentials retrieved!",
  "warning": "⚠️ DELETE THIS FUNCTION AFTER USE!"
}
```

**If you see this → ✅ Installation successful!**

---

## Step 10: Ready to Export

You're now ready to extract credentials and export your database!

**Next steps:**

1. **Extract credentials:**
   - See [README.md](README.md#phase-2-extract-credentials)
   - Or use `scripts/browser-console-extract-credentials.js`

2. **Run export:**
   ```bash
   SUPABASE_URL="..." \
   SUPABASE_SERVICE_ROLE_KEY="..." \
   node scripts/export-via-api.js
   ```

3. **Clean up:**
   - Delete the Edge Function after export

---

## Installation Checklist

Before proceeding to export:

- [ ] Edge Function file copied to `supabase/functions/test-env-vars/index.ts`
- [ ] Export script copied to `scripts/export-via-api.js`
- [ ] Helper scripts copied (optional)
- [ ] Table list discovered and added to export script
- [ ] Project ID set in browser script (if using)
- [ ] Dependencies installed (`@supabase/supabase-js`)
- [ ] Edge Function committed and pushed to git
- [ ] Edge Function deployed (wait 5-45 min)
- [ ] Edge Function tested and returns credentials

---

## Troubleshooting Installation

### Issue: "supabase/migrations directory not found"

**Solution:** Ensure you're in your project root directory:

```bash
pwd  # Should show /path/to/your-project
ls -la supabase/migrations/  # Should list migration files
```

### Issue: "Cannot find module '@supabase/supabase-js'"

**Solution:** Install dependencies:

```bash
npm install @supabase/supabase-js
```

### Issue: "Permission denied" running scripts

**Solution:** Make executable:

```bash
chmod +x scripts/export-via-api.js
chmod +x scripts/discover-tables.sh
```

### Issue: Edge Function returns 404

**Solution:** Wait longer for Lovable deployment (up to 45 min)

---

## Directory Structure After Installation

```
your-project/
├── supabase/
│   ├── functions/
│   │   ├── test-env-vars/           ← NEW
│   │   │   └── index.ts             ← NEW (Credential extraction)
│   │   └── [other functions...]
│   └── migrations/
│       └── *.sql
├── scripts/
│   ├── export-via-api.js            ← NEW (Database export)
│   ├── discover-tables.sh           ← NEW (Helper)
│   └── browser-console-extract-credentials.js  ← NEW (Helper)
├── node_modules/
│   └── @supabase/
│       └── supabase-js/             ← NEW (Dependency)
├── package.json                     ← UPDATED (new dependency)
└── package-lock.json                ← UPDATED
```

---

## What's Next?

After installation:

1. **Extract credentials** - Use browser console or curl
2. **Export database** - Run export script with credentials
3. **Clean up** - Delete Edge Function
4. **Migrate** - Use export file to migrate to new Supabase

**See [README.md](README.md) for complete usage instructions.**

---

**Installation complete! Ready to export! 🚀**
