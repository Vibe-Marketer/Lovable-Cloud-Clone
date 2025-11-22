// ============================================================================
// BROWSER CONSOLE - CREDENTIAL EXTRACTION SCRIPT
// ============================================================================
// INSTRUCTIONS:
// 1. Open your Lovable project in browser
// 2. Press F12 (or Cmd+Option+I on Mac) to open Developer Console
// 3. Copy/paste this ENTIRE script into the console
// 4. Replace YOUR-PROJECT-ID with your actual Supabase project ID
// 5. Press Enter to run
// ============================================================================

// REPLACE THIS with your actual project ID
const PROJECT_ID = 'YOUR-PROJECT-ID';  // Example: 'phfwibxcuavoqykrlcir'

// Call the Edge Function to get credentials
fetch(`https://${PROJECT_ID}.supabase.co/functions/v1/test-env-vars`)
  .then(res => res.json())
  .then(data => {
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('✅ CREDENTIALS RETRIEVED SUCCESSFULLY!');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('');
    console.log('📋 FULL RESPONSE:');
    console.log(JSON.stringify(data, null, 2));
    console.log('');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('📝 COPY THESE VALUES FOR TERMINAL:');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('');
    console.log('SUPABASE_URL:');
    console.log(data.credentials.SUPABASE_URL);
    console.log('');
    console.log('SUPABASE_SERVICE_ROLE_KEY:');
    console.log(data.credentials.SUPABASE_SERVICE_ROLE_KEY);
    console.log('');
    console.log('SUPABASE_DB_URL:');
    console.log(data.credentials.SUPABASE_DB_URL);
    console.log('');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('');

    // Store in global variable for easy access
    window.lovableCredentials = data.credentials;

    console.log('💡 TIP: Credentials stored in window.lovableCredentials');
    console.log('');
    console.log('To copy individual values, run:');
    console.log('  copy(window.lovableCredentials.SUPABASE_URL)');
    console.log('  copy(window.lovableCredentials.SUPABASE_SERVICE_ROLE_KEY)');
    console.log('  copy(window.lovableCredentials.SUPABASE_DB_URL)');
    console.log('');
    console.log('⚠️  WARNING: Delete the test-env-vars function after use!');
    console.log('');
  })
  .catch(err => {
    console.error('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.error('❌ ERROR RETRIEVING CREDENTIALS');
    console.error('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.error('');
    console.error('Error details:', err);
    console.error('');
    console.error('Possible issues:');
    console.error('  1. Edge Function not deployed yet (wait 5-45 min after pushing)');
    console.error('  2. Wrong PROJECT_ID (check the ID in your Supabase URL)');
    console.error('  3. CORS error (ensure function has CORS headers)');
    console.error('');
    console.error('Try calling the function directly:');
    console.error(`  https://${PROJECT_ID}.supabase.co/functions/v1/test-env-vars`);
    console.error('');
  });
