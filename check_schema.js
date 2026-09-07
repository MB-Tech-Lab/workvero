const { createClient } = require('@supabase/supabase-js');

const supabase = createClient(
  'https://shipziormwswfzapozes.supabase.co',
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNoaXB6aW9ybXdzd2Z6YXBvemVzIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc4ODI0MTM5OCwiZXhwIjoyMTAzODE3Mzk4fQ.70XiiPhfiejuhaNLqAnYaIfvd3HLwvdzje-8RFMUeZo'
);

async function main() {
  const { data, error } = await supabase
    .from('whatsapp_config')
    .select('waba_id, is_active, access_token')
    .limit(1);
    
  console.log('Error:', error);
  console.log('Data:', data);
}
main();
