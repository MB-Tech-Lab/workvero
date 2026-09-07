const fs = require('fs');
const envFile = fs.readFileSync('.env.local', 'utf8');
const urlMatch = envFile.match(/NEXT_PUBLIC_SUPABASE_URL=(.+)/);
const keyMatch = envFile.match(/SUPABASE_SERVICE_ROLE_KEY=(.+)/);
const { createClient } = require('@supabase/supabase-js');
const url = urlMatch[1].trim();
const key = keyMatch[1].trim().replace(/\"/g, '');
const supabase = createClient(url, key);
supabase.from('whatsapp_config').select('*').then(res => {
  console.log('Error:', res.error);
  console.log('Rows:', res.data ? res.data.length : 0);
}).catch(console.error);
