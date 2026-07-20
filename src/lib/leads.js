import { leadStorage } from '../config/site.js';

const LOCAL_STORAGE_KEY = 'bloop_leads';

export async function saveLead(lead) {
  const payload = {
    ...lead,
    created_at: new Date().toISOString(),
    source: 'bloop-landing',
  };

  if (leadStorage.supabaseUrl && leadStorage.supabaseAnonKey && leadStorage.tableName) {
    const response = await fetch(
      `${leadStorage.supabaseUrl.replace(/\/$/, '')}/rest/v1/${leadStorage.tableName}`,
      {
        method: 'POST',
        headers: {
          apikey: leadStorage.supabaseAnonKey,
          Authorization: `Bearer ${leadStorage.supabaseAnonKey}`,
          'Content-Type': 'application/json',
          Prefer: 'return=minimal',
        },
        body: JSON.stringify(payload),
      },
    );

    if (!response.ok) {
      throw new Error('No se pudo guardar el lead en Supabase.');
    }

    return { storage: 'supabase' };
  }

  const currentLeads = JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY) || '[]');
  localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify([...currentLeads, payload]));
  return { storage: 'localStorage' };
}
