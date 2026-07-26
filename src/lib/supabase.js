import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

async function resilientFetch(url, options = {}) {
  const maxRetries = 3;
  const retryDelay = [500, 1000, 2000];

  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 15000);

      const response = await fetch(url, {
        ...options,
        signal: controller.signal,
      });

      clearTimeout(timeout);
      return response;
    } catch (err) {
      if (attempt === maxRetries) throw err;
      if (err.name === 'AbortError') {
        console.warn(`[Supabase] Request timed out, retrying (${attempt + 1}/${maxRetries})...`);
      } else {
        console.warn(`[Supabase] Connection failed (${err.message}), retrying (${attempt + 1}/${maxRetries})...`);
      }
      await new Promise((r) => setTimeout(r, retryDelay[attempt]));
    }
  }
}

export const supabase = createClient(supabaseUrl, supabaseKey, {
  db: { schema: 'public' },
  global: {
    fetch: resilientFetch,
  },
});
export default supabase;
