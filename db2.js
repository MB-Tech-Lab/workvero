const fs = require('fs');
const envFile = fs.readFileSync('.env.local', 'utf8');
const urlMatch = envFile.match(/NEXT_PUBLIC_SUPABASE_URL=(.+)/);
const keyMatch = envFile.match(/SUPABASE_SERVICE_ROLE_KEY=(.+)/);
const { createClient } = require('@supabase/supabase-js');
const url = urlMatch[1].trim();
const key = keyMatch[1].trim().replace(/\"/g, '');
const supabase = createClient(url, key);
supabase.from('whatsapp_config').select('waba_id').then(res => {
  console.log('waba_id query Error:', res.error);
  return supabase.from('whatsapp_config').select('is_active');
}).then(res => {
  console.log('is_active query Error:', res.error);
}).catch(console.error);
