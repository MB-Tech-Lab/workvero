import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || 'http://127.0.0.1:54321';
const SUPABASE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const API_URL = 'http://localhost:3000';

async function run() {
  console.log('--- Starting WhatsApp E2E Verification ---');
  
  if (!SUPABASE_URL || !SUPABASE_KEY) {
    console.error('Missing Supabase credentials');
    process.exit(1);
  }

  const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

  // 1. Validate Schema Fix
  console.log('\\n[1] Checking DB schema for waba_id...');
  const { data: selData, error: selErr } = await supabase
    .from('whatsapp_config')
    .select('waba_id')
    .limit(1);

  if (selErr) {
    console.error('FAIL: waba_id schema check failed:', selErr.message);
  } else {
    console.log('PASS: whatsapp_config table has waba_id column');
  }

  console.log('\\n[2] Testing Webhook Verification (Inbound)...');
  try {
    const res = await fetch(`${API_URL}/api/webhooks/meta?hub.mode=subscribe&hub.challenge=123456&hub.verify_token=workvero_meta_webhook_secret`);
    const text = await res.text();
    if (res.ok && text === '123456') {
      console.log('PASS: Webhook verification succeeded');
    } else {
      console.error('FAIL: Webhook verification failed', res.status, text);
    }
  } catch (e) {
    console.error('FAIL: Webhook verification threw an error', e.message);
  }

  console.log('\\n[3] Testing Inbound Message Processing (Simulated Webhook)...');
  try {
    const payload = {
      object: 'whatsapp_business_account',
      entry: [{
        id: '123456789',
        changes: [{
          value: {
            messaging_product: 'whatsapp',
            metadata: { display_phone_number: '15551234567', phone_number_id: '123456789' },
            contacts: [{ profile: { name: 'Test User' }, wa_id: '15550001111' }],
            messages: [{
              from: '15550001111',
              id: 'wamid.HBgLMTU1NTAwMDExMTEVAgASGCJ...',
              timestamp: Math.floor(Date.now() / 1000).toString(),
              type: 'text',
              text: { body: 'Hello Workvero' }
            }]
          },
          field: 'messages'
        }]
      }]
    };
    
    const res = await fetch(`${API_URL}/api/webhooks/meta`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const text = await res.text();
    console.log(`Webhook POST response: ${res.status} ${text}`);
    if (res.ok) {
      console.log('PASS: Webhook payload accepted');
    } else {
      console.error('FAIL: Webhook payload rejected');
    }
  } catch (e) {
    console.error('FAIL: Webhook POST threw an error', e.message);
  }
}

run().catch(console.error);
