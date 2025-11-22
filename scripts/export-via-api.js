#!/usr/bin/env node

/**
 * API-BASED DATABASE EXPORT SCRIPT
 * Exports all tables using Supabase REST API (PostgREST)
 * Works from anywhere - no direct database connection needed!
 *
 * Usage:
 *   SUPABASE_URL="https://xxx.supabase.co" \
 *   SUPABASE_SERVICE_ROLE_KEY="eyJhbG..." \
 *   node scripts/export-via-api.js
 */

import { createClient } from '@supabase/supabase-js';
import * as fs from 'fs';
import * as path from 'path';

// Get credentials from environment
const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) {
  console.error('❌ Error: Missing required environment variables');
  console.error('');
  console.error('Usage:');
  console.error('  SUPABASE_URL="https://xxx.supabase.co" \\');
  console.error('  SUPABASE_SERVICE_ROLE_KEY="eyJhbG..." \\');
  console.error('  node scripts/export-via-api.js');
  console.error('');
  process.exit(1);
}

console.log('🚀 Starting API-based database export...');
console.log(`📡 Connecting to: ${SUPABASE_URL}`);
console.log('');

// Create Supabase client with service role (bypasses RLS)
const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, {
  auth: {
    autoRefreshToken: false,
    persistSession: false
  }
});

// ============================================================================
// CUSTOMIZE THIS LIST FOR YOUR PROJECT
// ============================================================================
// To discover your tables, run this in your project directory:
//   grep -h "CREATE TABLE" supabase/migrations/*.sql | \
//   sed -E 's/.*CREATE TABLE[^"]*"([^"]+)".*/\1/' | \
//   sort -u
//
// Then replace the array below with your actual table names
// ============================================================================

const tablesToExport = [
  // Add your table names here
  // Example:
  // 'users',
  // 'posts',
  // 'comments',
  // 'profiles',

  // Or copy from the example below if you have a standard Supabase setup:
  'user_profiles',
  'user_roles',
  'user_settings',

  // Add all other tables from your migrations...
];

const exportData = {
  metadata: {
    exportDate: new Date().toISOString(),
    version: '1.0.0',
    supabaseUrl: SUPABASE_URL,
    exportMethod: 'api-postgrest',
  },
  tables: {},
};

let totalRows = 0;
let successCount = 0;
let errorCount = 0;

try {
  console.log('📊 Exporting tables via Supabase API...');
  console.log('');

  for (const tableName of tablesToExport) {
    try {
      process.stdout.write(`  ⏳ ${tableName}...`);

      const { data, error } = await supabase
        .from(tableName)
        .select('*');

      if (error) {
        console.log(` ❌ Failed: ${error.message}`);
        exportData.tables[tableName] = {
          success: false,
          error: error.message,
          rows: [],
          count: 0,
        };
        errorCount++;
      } else {
        const rowCount = data?.length || 0;
        console.log(` ✅ ${rowCount} rows`);
        exportData.tables[tableName] = {
          success: true,
          rows: data || [],
          count: rowCount,
        };
        totalRows += rowCount;
        successCount++;
      }
    } catch (err) {
      console.error(` ❌ Exception: ${err.message}`);
      exportData.tables[tableName] = {
        success: false,
        error: err instanceof Error ? err.message : String(err),
        rows: [],
        count: 0,
      };
      errorCount++;
    }
  }

  console.log('');
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log('');

  const summary = {
    exportDate: exportData.metadata.exportDate,
    totalTables: tablesToExport.length,
    successfulTables: successCount,
    failedTables: errorCount,
    totalRows,
  };

  console.log('🎉 DATABASE EXPORT COMPLETE!');
  console.log('');
  console.log(`📊 Summary:`);
  console.log(`   • Exported: ${successCount}/${tablesToExport.length} tables`);
  console.log(`   • Total rows: ${totalRows.toLocaleString()}`);
  console.log(`   • Failed: ${errorCount} tables`);
  console.log('');

  // Save to file
  const filename = `database-export-${new Date().toISOString().split('T')[0]}.json`;
  const filepath = path.join(process.cwd(), filename);

  const fullExport = {
    success: true,
    summary,
    data: exportData,
  };

  fs.writeFileSync(filepath, JSON.stringify(fullExport, null, 2));

  console.log(`💾 Saved to: ${filepath}`);
  console.log(`📦 File size: ${(fs.statSync(filepath).size / 1024 / 1024).toFixed(2)} MB`);
  console.log('');
  console.log('✅ Ready for migration!');
  console.log('');

} catch (error) {
  console.error('');
  console.error('❌ FATAL ERROR:', error.message);
  console.error('');
  process.exit(1);
}
