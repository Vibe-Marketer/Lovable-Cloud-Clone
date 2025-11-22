# Lovable Bypass Cheatsheet - Copy/Paste Commands

**Quick reference for extracting credentials and exporting from Lovable**

---

## Step 1: Modify Edge Function (in Claude Code)

### 1.1 Read Existing Function

```
Read the file: supabase/functions/test-env-vars/index.ts
```

### 1.2 Replace Entire File Content

**Copy/paste this EXACT code:**

```typescript
import { serve } from 'https://deno.land/std@0.168.0/http/server.ts';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get('SUPABASE_URL');
    const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
    const dbUrl = Deno.env.get('SUPABASE_DB_URL');

    const result = {
      timestamp: new Date().toISOString(),
      credentials: {
        SUPABASE_URL: supabaseUrl,
        SUPABASE_SERVICE_ROLE_KEY: serviceRoleKey,
        SUPABASE_DB_URL: dbUrl,
      },
      message: '✅ Credentials retrieved!',
      warning: '⚠️ DELETE THIS FUNCTION AFTER USE!',
    };

    return new Response(
      JSON.stringify(result, null, 2),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 200,
      }
    );
  } catch (error) {
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : 'Unknown error' }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 500,
      }
    );
  }
});
```

### 1.3 Commit and Push

```bash
git add supabase/functions/test-env-vars/index.ts
git commit -m "feat: expose credentials for migration"
git push origin main
```

**Then wait 5-45 minutes for Lovable to deploy**

---

## Step 2: Extract Credentials

### Option A: Browser Console (Recommended)

**Press F12 (or Cmd+Option+I on Mac) to open console**

**Copy/paste this (replace YOUR-PROJECT-ID):**

```javascript
fetch('https://YOUR-PROJECT-ID.supabase.co/functions/v1/test-env-vars')
  .then(res => res.json())
  .then(data => {
    console.log('=== FULL RESPONSE ===');
    console.log(JSON.stringify(data, null, 2));

    console.log('\n=== COPY THESE VALUES ===');
    console.log('SUPABASE_URL:', data.credentials.SUPABASE_URL);
    console.log('\nSUPABASE_SERVICE_ROLE_KEY:', data.credentials.SUPABASE_SERVICE_ROLE_KEY);
    console.log('\nSUPABASE_DB_URL:', data.credentials.SUPABASE_DB_URL);

    // Store in temp variable for easy copying
    window.creds = data.credentials;
    console.log('\n✅ Stored in window.creds - access with:');
    console.log('  creds.SUPABASE_URL');
    console.log('  creds.SUPABASE_SERVICE_ROLE_KEY');
    console.log('  creds.SUPABASE_DB_URL');
  })
  .catch(err => console.error('❌ Error:', err));
```

**To copy individual values after running above:**

```javascript
// Copy URL
copy(window.creds.SUPABASE_URL)

// Copy service role key
copy(window.creds.SUPABASE_SERVICE_ROLE_KEY)

// Copy DB URL
copy(window.creds.SUPABASE_DB_URL)
```

### Option B: Terminal with Curl

```bash
curl https://YOUR-PROJECT-ID.supabase.co/functions/v1/test-env-vars
```

**Save the output to a file:**

```bash
curl https://YOUR-PROJECT-ID.supabase.co/functions/v1/test-env-vars > credentials.json
cat credentials.json | jq '.credentials'
```

---

## Step 3: Export Database

### 3.1 Install Dependencies

```bash
npm install @supabase/supabase-js
```

### 3.2 Create Export Script

**Create file:** `scripts/export-via-api.js`

**Get the complete script from:** `/Users/Naegele/dev/conversion-brain/scripts/export-via-api.js`

**Or download from:** `supabase-migration-toolkit/scripts/export-via-api.js`

### 3.3 Run Export

```bash
# Replace with YOUR actual credentials from Step 2
SUPABASE_URL="https://YOUR-PROJECT-ID.supabase.co" \
SUPABASE_SERVICE_ROLE_KEY="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.YOUR-FULL-TOKEN-HERE" \
node scripts/export-via-api.js
```

**Example with real format:**

```bash
SUPABASE_URL="https://phfwibxcuavoqykrlcir.supabase.co" \
SUPABASE_SERVICE_ROLE_KEY="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBoZndpYnhjdWF2b3F5a3JsY2lyIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTcwOTU3MzIwMCwiZXhwIjoyMDI1MTQ5MjAwfQ.XXXXX" \
node scripts/export-via-api.js
```

---

## Step 4: Verify Export

### 4.1 Check File Created

```bash
ls -lh database-export-*.json
```

**You should see something like:**

```
-rw-r--r-- 1 user staff 173M Nov 22 19:14 database-export-2025-11-22.json
```

### 4.2 Check Export Summary

```bash
cat database-export-2025-11-22.json | jq '.summary'
```

**Expected output:**

```json
{
  "exportDate": "2025-11-22T00:14:19.048Z",
  "totalTables": 29,
  "successfulTables": 29,
  "failedTables": 0,
  "totalRows": 15175
}
```

### 4.3 List All Tables Exported

```bash
cat database-export-2025-11-22.json | jq '.data.tables | keys'
```

---

## Step 5: Clean Up (IMPORTANT!)

### 5.1 Delete Credential-Exposing Function

```bash
# Revert the function or delete it entirely
git checkout HEAD~1 supabase/functions/test-env-vars/index.ts
git add supabase/functions/test-env-vars/index.ts
git commit -m "chore: remove credential exposure"
git push origin main
```

**Or delete the entire function:**

```bash
rm -rf supabase/functions/test-env-vars
git add .
git commit -m "chore: remove credential-exposing function"
git push origin main
```

---

## Complete Sequence (Copy/Paste in Order)

### Terminal Window 1: Modify and Push

```bash
# 1. Edit the function (use Claude Code or text editor)
# ... edit supabase/functions/test-env-vars/index.ts ...

# 2. Commit and push
git add supabase/functions/test-env-vars/index.ts
git commit -m "feat: expose credentials for migration"
git push origin main

# 3. Wait for Lovable deployment (5-45 min)
```

### Browser Console: Get Credentials

```javascript
// Replace YOUR-PROJECT-ID with actual ID
fetch('https://YOUR-PROJECT-ID.supabase.co/functions/v1/test-env-vars')
  .then(res => res.json())
  .then(data => {
    window.creds = data.credentials;
    console.log('SUPABASE_URL:', creds.SUPABASE_URL);
    console.log('SUPABASE_SERVICE_ROLE_KEY:', creds.SUPABASE_SERVICE_ROLE_KEY);
  });

// Copy service role key
copy(window.creds.SUPABASE_SERVICE_ROLE_KEY)
```

### Terminal Window 2: Export Database

```bash
# 1. Install dependencies
npm install @supabase/supabase-js

# 2. Run export (paste your actual credentials)
SUPABASE_URL="https://YOUR-PROJECT-ID.supabase.co" \
SUPABASE_SERVICE_ROLE_KEY="YOUR-FULL-SERVICE-ROLE-KEY" \
node scripts/export-via-api.js

# 3. Verify
ls -lh database-export-*.json
cat database-export-*.json | jq '.summary'
```

### Terminal Window 3: Clean Up

```bash
# Delete the credential-exposing function
rm -rf supabase/functions/test-env-vars
git add .
git commit -m "chore: remove credential function"
git push origin main
```

---

## Quick Reference: Find Your Project ID

### From Lovable Project

Your project ID is in the Supabase URL.

**Format:** `https://[PROJECT-ID].supabase.co`

**Example:**
- Full URL: `https://phfwibxcuavoqykrlcir.supabase.co`
- Project ID: `phfwibxcuavoqykrlcir`

### From Your Codebase

```bash
# Search for SUPABASE_URL in your code
grep -r "SUPABASE_URL" .env* src/ 2>/dev/null | head -1
```

---

## Troubleshooting Quick Fixes

### Function returns 404

**Problem:** Function not deployed yet

**Fix:** Wait longer or try calling again

```bash
# Keep trying every 5 minutes
watch -n 300 'curl https://YOUR-PROJECT-ID.supabase.co/functions/v1/test-env-vars'
```

### Function returns CORS error

**Problem:** Missing CORS headers

**Fix:** Ensure OPTIONS handler and CORS headers are in function code (see Step 1.2)

### Export script fails with "Could not find table"

**Problem:** Table name in export list doesn't exist

**Fix:** Get actual table list from migrations

```bash
grep -h "CREATE TABLE" supabase/migrations/*.sql | \
  sed -E 's/.*CREATE TABLE[^"]*"([^"]+)".*/\1/' | \
  sort -u
```

### Credentials are masked

**Problem:** Console/logs auto-mask sensitive values

**Fix:** Store in variable and access programmatically

```javascript
// This works - doesn't log
window.creds = data.credentials;
copy(creds.SUPABASE_SERVICE_ROLE_KEY)

// This gets masked
console.log('Key:', creds.SUPABASE_SERVICE_ROLE_KEY)
```

---

## Time Estimates

| Step | Time |
|------|------|
| Modify function | 2 minutes |
| Commit and push | 1 minute |
| **Wait for Lovable deploy** | **5-45 minutes** ⏰ |
| Call function to get credentials | 30 seconds |
| Install dependencies | 1 minute |
| Run export script | 2-5 minutes |
| Verify export | 1 minute |
| Clean up | 2 minutes |
| **TOTAL** | **15-60 minutes** |

**Bottleneck:** Waiting for Lovable to deploy the function

---

## Success Indicators

✅ **Credentials Retrieved:**
```json
{
  "credentials": {
    "SUPABASE_URL": "https://xxx.supabase.co",
    "SUPABASE_SERVICE_ROLE_KEY": "eyJhbGciOiJIUzI1NiIs...",
    "SUPABASE_DB_URL": "postgres://postgres:..."
  }
}
```

✅ **Export Complete:**
```
🎉 DATABASE EXPORT COMPLETE!
📊 Summary:
   • Exported: 29/29 tables
   • Total rows: 15,175
   • Failed: 0 tables
💾 Saved to: database-export-2025-11-22.json
```

---

**BADA BOOM BADA BING - Credentials extracted and database exported! 🎉**
