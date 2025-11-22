# Lovable Export Toolkit - Manifest

**Version:** 1.0.0
**Created:** 2025-11-21
**Purpose:** Extract credentials and export database from Lovable-managed Supabase

---

## 📦 Package Contents

### Documentation (6 files)

| File | Purpose | Size |
|------|---------|------|
| `START-HERE.md` | Quick start guide and navigation | 3 KB |
| `README.md` | Complete instructions and overview | 14 KB |
| `INSTALLATION-GUIDE.md` | Step-by-step setup process | 11 KB |
| `MANIFEST.md` | This file - package inventory | 4 KB |
| `docs/COMPLETE-SOP.md` | Full SOP documentation | 40 KB |
| `docs/CHEATSHEET.md` | Copy/paste command reference | 15 KB |
| `docs/TROUBLESHOOTING.md` | Common issues and solutions | 12 KB |

### Template Files (4 files)

| File | Purpose | Destination in Your Project |
|------|---------|----------------------------|
| `supabase/functions/test-env-vars/index.ts` | Edge Function to expose credentials | `supabase/functions/test-env-vars/index.ts` |
| `scripts/export-via-api.js` | Database export script via REST API | `scripts/export-via-api.js` |
| `scripts/discover-tables.sh` | Helper to find table names from migrations | `scripts/discover-tables.sh` |
| `scripts/browser-console-extract-credentials.js` | Browser console credential extraction | `scripts/browser-console-extract-credentials.js` |

---

## 🗂️ Directory Structure

```
LOVABLE-EXPORT-TOOLKIT/
├── START-HERE.md                                  ← Quick start
├── README.md                                      ← Full guide
├── INSTALLATION-GUIDE.md                          ← Setup steps
├── MANIFEST.md                                    ← This file
│
├── supabase/
│   └── functions/
│       └── test-env-vars/
│           └── index.ts                           ← Edge Function template
│
├── scripts/
│   ├── export-via-api.js                          ← Export script template
│   ├── discover-tables.sh                         ← Table discovery helper
│   └── browser-console-extract-credentials.js     ← Browser console script
│
└── docs/
    ├── COMPLETE-SOP.md                            ← Full documentation
    ├── CHEATSHEET.md                              ← Quick commands
    └── TROUBLESHOOTING.md                         ← Problem solving
```

---

## ✅ Data Privacy

**This toolkit contains NO personal data.**

All files are templates with placeholders:
- `YOUR-PROJECT-ID` - Replace with your actual project ID
- `YOUR-FULL-TOKEN-HERE` - Replace with your actual service role key
- `YOUR-DB-PASSWORD` - Replace with your actual database password

**Example values used in documentation are clearly marked as examples.**

---

## 🎯 What This Toolkit Solves

### The Problem

Lovable hides Supabase credentials:
- No access to `SUPABASE_SERVICE_ROLE_KEY` in UI
- No direct database access
- Can't export or migrate database

### The Solution

1. **Modify existing Edge Function** to expose credentials
2. **Extract credentials** via browser or curl
3. **Export database** using REST API locally
4. **Get complete 1-to-1 copy** for migration

---

## 🚀 How It Works

### Phase 1: Deploy Edge Function
- Copy `test-env-vars/index.ts` to your project
- Push to git
- Lovable deploys the modification (5-45 min)

**IF LOVABLE DOESN'T DEPLOY OR THIS ISN'T WORKING WITHIN 2-3 MINS THEN YOU CAN TYPICALLY JUST TELL LOVABLE TO "DEPLOY" THE EDGE FUNCTION FOR YOU. IT WILL PUSH AND UPDATE, THEN YOU CAN RUN THE BROWSER HACK.** 

### Phase 2: Extract Credentials
- Call Edge Function via browser or curl
- Get `SUPABASE_SERVICE_ROLE_KEY`
- Save credentials for export

### Phase 3: Export Database
- Run `export-via-api.js` with credentials
- All tables exported via REST API
- JSON file ready for migration

### Phase 4: Clean Up
- Delete Edge Function (security)
- Keep export file for migration

---

## 📋 Prerequisites

To use this toolkit you need:

- ✅ Node.js 18+ installed
- ✅ Git access to Lovable project
- ✅ Terminal/Command Line access
- ✅ 15-60 minutes of time

---

## 🔧 Customization Required

### Before Using:

1. **Update table list** in `scripts/export-via-api.js`
   - Run `discover-tables.sh` to find your tables
   - Replace `tablesToExport` array with your table names

2. **Set PROJECT_ID** in `scripts/browser-console-extract-credentials.js` (optional)
   - Replace `YOUR-PROJECT-ID` with your actual Supabase project ID
   - Only needed if using browser console method

---

## ✅ Success Metrics (From Production Use)

**Credential Extraction:**
- Time: 30 seconds - 5 minutes
- Success rate: 100% (after Lovable deploys)

**Database Export:**
- Time: 2-5 minutes for 15K+ rows
- Tables: All tables exported (29/29 in test case)
- Rows: Complete data (15,175 rows in test case)
- Size: Varies by data (173 MB in test case)
- Failures: 0

---

## 🆘 Support Resources

### Start Here
1. **[START-HERE.md](START-HERE.md)** - Quick start and navigation
2. **[INSTALLATION-GUIDE.md](INSTALLATION-GUIDE.md)** - Setup instructions

### Reference
3. **[README.md](README.md)** - Complete usage guide
4. **[docs/CHEATSHEET.md](docs/CHEATSHEET.md)** - Copy/paste commands

### Help
5. **[docs/TROUBLESHOOTING.md](docs/TROUBLESHOOTING.md)** - Problem solving
6. **[docs/COMPLETE-SOP.md](docs/COMPLETE-SOP.md)** - Full SOP

---

## 🔐 Security Notes

1. **Template files only** - No real credentials included
2. **Delete Edge Function** after use (it exposes credentials)
3. **Never commit credentials** to git
4. **Rotate keys** if exposed publicly

---

## 📊 File Sizes

| File | Size |
|------|------|
| Edge Function template | 1.5 KB |
| Export script template | 4.7 KB |
| Discover tables helper | 2.1 KB |
| Browser console script | 2.8 KB |
| Documentation | ~100 KB total |
| **Total toolkit** | **~115 KB** |

---

## 🎯 Success Indicators

### Installation Complete
- ✅ Files copied to your project
- ✅ Dependencies installed (`@supabase/supabase-js`)
- ✅ Edge Function committed and pushed

### Deployment Complete
- ✅ Edge Function returns credentials (not 404)
- ✅ All three credentials extracted

### Export Complete
- ✅ Console shows: "Exported: X/X tables"
- ✅ JSON file created with data
- ✅ File size matches expected data

---

## 🔄 Updates

**Current Version:** 1.0.0

**Changelog:**
- 2025-11-21: Initial release
  - Edge Function template
  - Export script template
  - Helper scripts
  - Complete documentation

---

## 📝 License

This toolkit is provided as-is for extracting YOUR data from Lovable-managed Supabase instances.

**Use at your own risk.** No warranty provided.

---

## 🙏 Credits

**Created by:** Andrew Naegele | Founder VibeOS & vibeos.com | Co-Founder Vibey & GoVibey.com + Claude Code collaboration -- Find Me On Socials:

### Instagram: [instagram.com/go.vibey]
### YouTube: [youtube.com/govibey]
### Facebook: [facebook.com/andrewnaegele]
### X: [x.com/govibey]
### LinkedIn: [linkedin.com/in/andrewnaegele]
### GitHub: [github.com/vibe-marketer]

**Tested on:** Production Lovable project
**Result:** 100% success rate

---

## 📞 Support

**Issues?** Check [docs/TROUBLESHOOTING.md](docs/TROUBLESHOOTING.md)

**Questions?** Read [docs/COMPLETE-SOP.md](docs/COMPLETE-SOP.md)

**Quick help?** See [docs/CHEATSHEET.md](docs/CHEATSHEET.md)

**Skool Community** [skool.com/vibemarketing]

---

**Version:** 1.0.0
**Last Updated:** 2025-11-21
**Status:** ✅ Production Ready

----
