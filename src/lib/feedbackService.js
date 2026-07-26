import { supabase } from './supabase';

const TABLE = 'feedbacks';

export async function submitFeedback({ email, rating, comment }) {
  const { data, error } = await supabase
    .from(TABLE)
    .insert([{ email, rating, comment, status: 'pending' }])
    .select()
    .single();

  if (error) {
    if (error.code === 'PGRST301' || error.message?.includes('Failed to fetch')) {
      throw new Error('Unable to connect to the server. Please check your connection and try again.');
    }
    throw error;
  }
  return data.id;
}

export function getAllFeedbacks(callback) {
  const channel = supabase
    .channel('feedbacks-all')
    .on('postgres_changes', { event: '*', schema: 'public', table: TABLE }, async () => {
      const { data } = await supabase
        .from(TABLE)
        .select('*')
        .order('timestamp', { ascending: false });
      callback(data || []);
    })
    .subscribe();

  // Initial fetch
  (async () => {
    const { data } = await supabase
      .from(TABLE)
      .select('*')
      .order('timestamp', { ascending: false });
    callback(data || []);
  })();

  return () => supabase.removeChannel(channel);
}

export function getApprovedFeedbacks(callback) {
  const channel = supabase
    .channel('feedbacks-approved')
    .on('postgres_changes', { event: '*', schema: 'public', table: TABLE }, async () => {
      const { data } = await supabase
        .from(TABLE)
        .select('*')
        .eq('status', 'approved')
        .order('timestamp', { ascending: false });
      callback(data || []);
    })
    .subscribe();

  // Initial fetch
  (async () => {
    const { data } = await supabase
      .from(TABLE)
      .select('*')
      .eq('status', 'approved')
      .order('timestamp', { ascending: false });
    callback(data || []);
  })();

  return () => supabase.removeChannel(channel);
}

export function getPendingFeedbacks(callback) {
  const channel = supabase
    .channel('feedbacks-pending')
    .on('postgres_changes', { event: '*', schema: 'public', table: TABLE }, async () => {
      const { data } = await supabase
        .from(TABLE)
        .select('*')
        .eq('status', 'pending')
        .order('timestamp', { ascending: false });
      callback(data || []);
    })
    .subscribe();

  (async () => {
    const { data } = await supabase
      .from(TABLE)
      .select('*')
      .eq('status', 'pending')
      .order('timestamp', { ascending: false });
    callback(data || []);
  })();

  return () => supabase.removeChannel(channel);
}

export async function updateFeedbackStatus(id, status) {
  const { error } = await supabase
    .from(TABLE)
    .update({ status })
    .eq('id', id);

  if (error) {
    if (error.code === '42501' || error.message?.includes('Failed to fetch')) {
      throw new Error('Unable to connect to the server. Please check your connection and try again.');
    }
    throw error;
  }
}

export async function deleteFeedback(id) {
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
