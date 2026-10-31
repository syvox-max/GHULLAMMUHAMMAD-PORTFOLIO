import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://lykhnnuoqdizhvfvdxwf.supabase.co';
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imx5a2hubnVvcWRpemh2ZnZkeHdmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTM0MjA3MDEsImV4cCI6MjEwODk5NjcwMX0.qSZAR9MlwqOytoHNWO7UHANVJg0LC2S-oE-B3sxColw';

export const supabase = createClient(supabaseUrl, supabaseKey);

/**
 * Fetch reviews from Supabase backend
 */
export async function fetchReviews() {
  try {
    const { data, error } = await supabase
      .from('reviews')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.warn('Supabase fetch error, fallback to local', error);
      return null;
    }

    return data.map((r) => ({
      id: r.id,
      name: r.name,
      role: r.role,
      rating: r.rating,
      comment: r.comment,
      likes: r.likes || 0,
      verified: r.verified !== false,
      date: new Date(r.created_at).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
      })
    }));
  } catch (err) {
    console.warn('Supabase offline or network error', err);
    return null;
  }
}

/**
 * Submit a new community review to Supabase
 */
export async function createReview({ name, role, rating, comment }) {
  try {
    const { data, error } = await supabase
      .from('reviews')
      .insert([
        {
          name: name.trim(),
          role: role?.trim() || 'Community Visitor',
          rating: parseInt(rating, 10),
          comment: comment.trim(),
          likes: 0,
          verified: true
        }
      ])
      .select()
      .single();

    if (error) throw error;

    return {
      id: data.id,
      name: data.name,
      role: data.role,
      rating: data.rating,
      comment: data.comment,
      likes: data.likes || 0,
      verified: data.verified,
      date: new Date(data.created_at).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
      })
    };
  } catch (err) {
    console.error('Failed to create review in Supabase', err);
    throw err;
  }
}

/**
 * Like / Upvote a review in Supabase
 */
export async function likeReview(reviewId, currentLikes = 0) {
  try {
    const { data, error } = await supabase
      .from('reviews')
      .update({ likes: currentLikes + 1 })
      .eq('id', reviewId)
      .select()
      .single();

    if (error) throw error;
    return data.likes;
  } catch (err) {
    console.warn('Failed to update likes in Supabase', err);
    return currentLikes + 1;
  }
}

/**
 * Submit a contact inquiry form message to Supabase
 */
export async function sendContactMessage({ name, email, phone, message }) {
  try {
    const { data, error } = await supabase
      .from('contact_messages')
      .insert([
        {
          name: name.trim(),
          email: email.trim(),
          phone: phone?.trim() || null,
          message: message.trim()
        }
      ])
      .select()
      .single();

    if (error) throw error;
    return data;
  } catch (err) {
    console.error('Failed to send contact message to Supabase', err);
    throw err;
  }
}

/**
 * Increment and sync visitor count from Supabase
 */
export async function incrementVisitorCounter() {
  try {
    const { data, error } = await supabase.rpc('increment_visitor_count');
    if (error) {
      console.warn('RPC visitor count error, fetching fallback', error);
      const { data: fallbackData } = await supabase
        .from('site_metrics')
        .select('visitor_count')
        .eq('id', 'global_counter')
        .single();
      if (fallbackData) return Number(fallbackData.visitor_count);
      return null;
    }
    return Number(data);
  } catch (err) {
    console.warn('Supabase visitor count offline', err);
    return null;
  }
}
