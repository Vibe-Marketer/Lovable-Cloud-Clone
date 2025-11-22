# Troubleshooting Guide

Common issues and their solutions when using the Lovable Export Toolkit.

---

## Edge Function Issues

### ❌ Function returns 404

**Error:**
```bash
curl: (22) The requested URL returned error: 404
```

**Cause:** Edge Function not deployed yet

**Solution:**
1. Wait 5-45 minutes after pushing to git
2. Check Lovable deployment logs
3. Try calling again:
   ```bash
   curl https://YOUR-PROJECT-ID.supabase.co/functions/v1/test-env-vars
   ```

---

### ❌ CORS Error in Browser Console

**Error:**
```
Access to fetch has been blocked by CORS policy
```

**Cause:** Missing CORS headers or OPTIONS handler

**Solution:**
Verify your Edge Function has these lines:

```typescript
const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

if (req.method === 'OPTIONS') {
  return new Response('ok', { headers: corsHeaders });
}
```

---

### ❌ Function returns 500 Internal Server Error

**Cause:** Error in function code

**Solution:**
1. Check Lovable logs for error details
2. Verify Edge Function code matches template exactly
3. Ensure no syntax errors in TypeScript

---

## Credential Extraction Issues

### ❌ Credentials are masked/hidden

**Example:**
```json
{
  "SUPABASE_SERVICE_ROLE_KEY": "eyJ***"
}
```

**Cause:** Browser console auto-masks sensitive values in logs

**Solution:**
Use the browser script's `copy()` function:

```javascript
// After running the extraction script
copy(window.lovableCredentials.SUPABASE_SERVICE_ROLE_KEY)
```

This copies the FULL unmasked value to clipboard.

---

### ❌ "Cannot read property 'SUPABASE_URL' of undefined"

**Cause:** Function call failed or returned unexpected format

**Solution:**
1. Check the raw response:
   ```javascript
   fetch('https://YOUR-PROJECT-ID.supabase.co/functions/v1/test-env-vars')
     .then(res => res.text())
     .then(text => console.log(text));
   ```
2. Verify PROJECT_ID is correct
3. Ensure function is deployed

---

## Export Script Issues

### ❌ "Could not find the table in the schema cache"

**Error:**
```
❌ users... Failed: Could not find the table 'public.users' in the schema cache
```

**Cause:** Table name doesn't exist or typo in table list

**Solution:**
1. Run the discover tables script:
   ```bash
   ./scripts/discover-tables.sh
   ```
2. Update `tablesToExport` array with correct names
3. Ensure table names match exactly (case-sensitive)

---

### ❌ Export only gets a few tables

**Cause:** Incomplete table list in export script

**Solution:**
1. Discover all tables:
   ```bash
   grep -h "CREATE TABLE" supabase/migrations/*.sql | \
     sed -E 's/.*CREATE TABLE[^"]*"([^"]+)".*/\1/' | \
     sort -u
   ```
2. Add ALL table names to `tablesToExport` array
3. Run export again

---

### ❌ "Missing required environment variables"

**Error:**
```
❌ Error: Missing required environment variables
```

**Cause:** Didn't set SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY

**Solution:**
Run export with credentials:

```bash
SUPABASE_URL="https://xxx.supabase.co" \
SUPABASE_SERVICE_ROLE_KEY="eyJhbGci..." \
node scripts/export-via-api.js
```

Ensure no spaces around `=` signs!

---

### ❌ "Cannot find module '@supabase/supabase-js'"

**Error:**
```
Error: Cannot find module '@supabase/supabase-js'
```

**Cause:** Dependencies not installed

**Solution:**
```bash
npm install @supabase/supabase-js
```

---

### ❌ Export hangs or takes forever

**Cause:** Large dataset, slow network, or API rate limits

**Solution:**
1. Be patient - large exports take time
2. Check network connection
3. Monitor console for progress updates
4. If stuck >10 minutes, cancel (Ctrl+C) and try again

---

### ❌ Some tables fail with "permission denied"

**Error:**
```
❌ pg_tables... Failed: permission denied for table pg_tables
```

**Cause:** System tables or tables without proper RLS policies

**Solution:**
1. This is normal for system tables like `pg_tables`
2. Skip system tables in your export list
3. Only export application tables (from your migrations)

---

## Project ID Issues

### ❌ "How do I find my Project ID?"

**Your Supabase URL format:**
```
https://[PROJECT-ID].supabase.co
```

**Example:**
- URL: `https://abc123xyz.supabase.co`
- PROJECT_ID: `abc123xyz`

**Where to find it:**
1. Lovable project settings
2. Supabase dashboard URL
3. Your application `.env` file:
   ```
   VITE_SUPABASE_URL=https://abc123xyz.supabase.co
   ```

---

## File Permission Issues

### ❌ "Permission denied" when running scripts

**Error:**
```bash
bash: ./scripts/export-via-api.js: Permission denied
```

**Solution:**
Make script executable:

```bash
chmod +x scripts/export-via-api.js
chmod +x scripts/discover-tables.sh
```

---

### ❌ "EACCES: permission denied, open 'database-export-xxx.json'"

**Cause:** No write permission in current directory

**Solution:**
1. Run from a directory where you have write permissions
2. Or specify output directory in script
3. Check disk space is available

---

## Git/Deployment Issues

### ❌ Lovable never deploys the function

**Cause:** Lovable is slow or selective about deployments

**Solution:**
1. Wait longer (up to 45 minutes)
2. Try pushing again
3. Make a small change and push again
4. Check Lovable deployment logs

**Why it works:**
- Lovable DOES deploy modifications to existing functions
- Lovable is SLOW or NEVER deploys brand new functions
- That's why we modify `test-env-vars` (already exists)

---

## Data Issues

### ❌ Export file is huge (>500 MB)

**Cause:** Large database with lots of data

**Solution:**
1. This is normal for large databases
2. Ensure you have enough disk space
3. Consider exporting tables individually if needed
4. The file compresses well (use zip)

---

### ❌ Export shows 0 rows for tables that have data

**Cause:** RLS (Row Level Security) policies blocking access

**Solution:**
1. Ensure you're using `SUPABASE_SERVICE_ROLE_KEY` (not anon key)
2. Service role key bypasses RLS automatically
3. Verify credentials are correct

---

## Environment Issues

### ❌ "node: command not found"

**Cause:** Node.js not installed

**Solution:**
Install Node.js 18+ from [nodejs.org](https://nodejs.org/)

```bash
# Verify installation
node --version  # Should show v18.x.x or higher
npm --version   # Should show version number
```

---

### ❌ Script fails on Windows

**Cause:** Windows line endings or path issues

**Solution:**
1. Use Git Bash or WSL (Windows Subsystem for Linux)
2. Or convert line endings:
   ```bash
   dos2unix scripts/export-via-api.js
   ```
3. Use forward slashes `/` in paths, not backslashes `\`

---

## Quick Diagnostics

### Check Edge Function Status

```bash
# Replace YOUR-PROJECT-ID
curl -v https://YOUR-PROJECT-ID.supabase.co/functions/v1/test-env-vars
```

**Success:** Returns JSON with credentials (status 200)
**Not deployed:** Returns 404
**Error:** Returns 500 (check function code)

---

### Verify Credentials Work

```bash
# Test credentials are valid
curl -H "Authorization: Bearer SUPABASE_SERVICE_ROLE_KEY" \
  https://YOUR-PROJECT-ID.supabase.co/rest/v1/
```

**Success:** Returns API info
**Fail:** Returns 401 (credentials invalid)

---

### Check Table Exists

```bash
# Replace with your credentials and table name
SUPABASE_URL="https://xxx.supabase.co" \
SUPABASE_SERVICE_ROLE_KEY="eyJ..." \
node -e "
  import('@supabase/supabase-js').then(({ createClient }) => {
    const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY);
    supabase.from('your_table_name').select('*').limit(1).then(console.log);
  });
"
```

---

## Still Having Issues?

1. **Check the logs:**
   - Lovable deployment logs
   - Browser developer console
   - Terminal output

2. **Verify each step:**
   - Edge Function deployed?
   - Credentials extracted?
   - Dependencies installed?
   - Table names correct?

3. **Try the manual approach:**
   - Call Edge Function with `curl` first
   - Test one table at a time
   - Check each credential individually

4. **Review the documentation:**
   - [COMPLETE-SOP.md](COMPLETE-SOP.md)
   - [CHEATSHEET.md](CHEATSHEET.md)
   - [README.md](../README.md)

---

**Most common issues are:**
1. ⏰ Not waiting long enough for Lovable deployment
2. 🔑 Wrong PROJECT_ID in calls
3. 📋 Incomplete table list in export script
4. 🔐 Using anon key instead of service role key

**Fix these first, and 90% of issues resolve!**
