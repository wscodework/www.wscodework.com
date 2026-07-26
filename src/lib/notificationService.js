import { supabase } from './supabase';

const TABLE = 'notifications';

export async function sendNotification({ title, body }) {
  const { error } = await supabase
    .from(TABLE)
    .insert([{ title, body, read: false }]);

  if (error) {
    if (error.code === '42501' || error.message?.includes('Failed to fetch')) {
      throw new Error('Unable to connect to the server. Please check your connection and try again.');
    }
    throw error;
  }
}

export function getRecentNotifications(callback, maxResults = 5) {
  const channel = supabase
    .channel('notifications-recent')
    .on('postgres_changes', { event: '*', schema: 'public', table: TABLE }, async () => {
      const { data } = await supabase
        .from(TABLE)
        .select('*')
        .order('timestamp', { ascending: false })
        .limit(maxResults);
      callback(data || []);
    })
    .subscribe();

  // Initial fetch
  (async () => {
    const { data } = await supabase
      .from(TABLE)
      .select('*')
      .order('timestamp', { ascending: false })
      .limit(maxResults);
    callback(data || []);
  })();

  return () => supabase.removeChannel(channel);
}

export function getAllNotifications(callback) {
  const channel = supabase
    .channel('notifications-all')
    .on('postgres_changes', { event: '*', schema: 'public', table: TABLE }, async () => {
      const { data } = await supabase
        .from(TABLE)
        .select('*')
        .order('timestamp', { ascending: false });
      callback(data || []);
    })
    .subscribe();

  (async () => {
    const { data } = await supabase
      .from(TABLE)
      .select('*')
      .order('timestamp', { ascending: false });
    callback(data || []);
  })();

  return () => supabase.removeChannel(channel);
}

export async function markNotificationRead(id) {
  const { error } = await supabase
    .from(TABLE)
    .update({ read: true })
    .eq('id', id);

  if (error) {
    if (error.code === '42501' || error.message?.includes('Failed to fetch')) {
      throw new Error('Unable to connect to the server. Please check your connection and try again.');
    }
    throw error;
  }
}

export async function deleteNotification(id) {
  const { error } = await supabase
    .from(TABLE)
    .delete()
    .eq('id', id);

  if (error) {
    if (error.code === '42501' || error.message?.includes('Failed to fetch')) {
      throw new Error('Unable to connect to the server. Please check your connection and try again.');
    }
    throw error;
  }
}
