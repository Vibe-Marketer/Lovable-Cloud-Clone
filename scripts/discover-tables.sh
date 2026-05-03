#!/bin/bash

##############################################################################
# TABLE DISCOVERY HELPER SCRIPT
# Extracts all table names from Supabase migration files
#
# Usage: ./scripts/discover-tables.sh
##############################################################################

echo ""
echo "🔍 Discovering tables from migration files..."
echo ""

# Check if migrations directory exists
if [ ! -d "supabase/migrations" ]; then
  echo "❌ Error: supabase/migrations directory not found"
  echo ""
  echo "Make sure you're running this from your project root directory"
  echo "and that you have migration files in supabase/migrations/"
  echo ""
  exit 1
fi

# Count migration files
MIGRATION_COUNT=$(ls -1 supabase/migrations/*.sql 2>/dev/null | wc -l)

if [ "$MIGRATION_COUNT" -eq 0 ]; then
  echo "❌ Error: No migration files found in supabase/migrations/"
  echo ""
  exit 1
fi

echo "📁 Found $MIGRATION_COUNT migration files"
echo ""

# Extract table names (migrations use public.name or bare name, not quoted identifiers)
# Strip CREATE TABLE [IF NOT EXISTS], drop everything from "(" onward, then drop public. prefix
TABLES=$(grep -h "CREATE TABLE" supabase/migrations/*.sql 2>/dev/null | \
  sed -E '
    s/^[[:space:]]*CREATE[[:space:]]+TABLE[[:space:]]+(IF[[:space:]]+NOT[[:space:]]+EXISTS[[:space:]]+)?//I
    s/[[:space:]]*\(.*//
    s/^public\.//
    s/^"public"\."([^"]+)"/\1/
    s/^"([^"]+)"/\1/
  ' | \
  sed '/^$/d' | \
  sort -u)

if [ -z "$TABLES" ]; then
  echo "⚠️  Warning: No CREATE TABLE statements found in migrations"
  echo ""
  echo "Try checking your migration files manually:"
  echo "  ls -la supabase/migrations/"
  echo ""
  exit 1
fi

# Count tables
TABLE_COUNT=$(echo "$TABLES" | wc -l | tr -d ' ')

echo "✅ Found $TABLE_COUNT tables:"
echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "$TABLES"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""

# Generate JavaScript array
echo "📝 Copy this array into scripts/export-via-api.js:"
echo ""
echo "const tablesToExport = ["

echo "$TABLES" | while IFS= read -r table; do
  echo "  '$table',"
done

echo "];"
echo ""

# Save to file
OUTPUT_FILE="table-list.txt"
echo "$TABLES" > "$OUTPUT_FILE"

echo "💾 Table list also saved to: $OUTPUT_FILE"
echo ""
echo "✅ Done!"
echo ""
