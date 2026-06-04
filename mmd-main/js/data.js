// ============================================================
// MAMA MBOGA DIGITAL — js/data.js
// Supabase backend — replace YOUR_URL and YOUR_ANON_KEY below
// ============================================================

import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm";

const SUPABASE_URL = "https://vtusajudjkszdwficovq.supabase.co";
const SUPABASE_ANON = "sb_publishable_jzlKDiLU_Ja2ijyqc7wdoA_TXIn8vSm";

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON);

// ============================================================
// AUTH
// ============================================================
export const Auth = {
  async signUp({ name, email, password, role }) {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { name, role } }, // stored in user_metadata
    });
    if (error) return { ok: false, error: error.message };

    return { ok: true, user: data.user };
  },

  async logIn(email, password) {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    if (error) return { ok: false, error: error.message };
    return { ok: true, user: data.user };
  },

  async logOut() {
    await supabase.auth.signOut();
    window.location.href = "../index.html";
  },

  async getUser() {
    const { data } = await supabase.auth.getUser();
    return data?.user ?? null;
  },

  async isLoggedIn() {
    const user = await this.getUser();
    return !!user;
  },

  // Call this once on page load to react to auth state changes
  onAuthChange(callback) {
    supabase.auth.onAuthStateChange((_event, session) => {
      callback(session?.user ?? null);
    });
  },
};

// ============================================================
// VENDOR SERVICE
// ============================================================

// Shared select string — pulls stock as nested array via join
const VENDOR_SELECT = `
  *,
  stock:vendor_stock(item),
  reviews:vendor_reviews(id, reviewer, stars, body, created_at)
`;

export const VendorService = {
  async getAll() {
    const { data, error } = await supabase
      .from("vendors")
      .select(VENDOR_SELECT)
      .order("rating", { ascending: false });
    if (error) {
      console.error(error);
      return [];
    }
    return data.map(normalise);
  },

  async getById(id) {
    const { data, error } = await supabase
      .from("vendors")
      .select(VENDOR_SELECT)
      .eq("id", id)
      .single();
    if (error) {
      console.error(error);
      return null;
    }
    return normalise(data);
  },

  async getByType(type) {
    if (type === "all") return this.getAll();
    const { data, error } = await supabase
      .from("vendors")
      .select(VENDOR_SELECT)
      .eq("type", type)
      .order("rating", { ascending: false });
    if (error) {
      console.error(error);
      return [];
    }
    return data.map(normalise);
  },

  async getOpen() {
    const { data, error } = await supabase
      .from("vendors")
      .select(VENDOR_SELECT)
      .eq("is_open", true)
      .order("rating", { ascending: false });
    if (error) {
      console.error(error);
      return [];
    }
    return data.map(normalise);
  },

  async search(query) {
    // Supabase full-text search on name, category, estate
    // For stock items we do a separate query and merge
    const q = query.toLowerCase();
    const { data, error } = await supabase
      .from("vendors")
      .select(VENDOR_SELECT)
      .or(`name.ilike.%${q}%,category.ilike.%${q}%,estate.ilike.%${q}%`);
    if (error) {
      console.error(error);
      return [];
    }
    return data.map(normalise);
  },

  async addReview(vendorId, { reviewer, stars, body }) {
    const user = await Auth.getUser();
    const { error } = await supabase.from("vendor_reviews").insert({
      vendor_id: vendorId,
      user_id: user?.id ?? null,
      reviewer,
      stars,
      body,
    });
    if (error) {
      console.error(error);
      return { ok: false, error: error.message };
    }

    // Recalculate rating on the fly (Supabase trigger would be cleaner in prod)
    const { data: reviews } = await supabase
      .from("vendor_reviews")
      .select("stars")
      .eq("vendor_id", vendorId);

    if (reviews?.length) {
      const avg = reviews.reduce((s, r) => s + r.stars, 0) / reviews.length;
      await supabase
        .from("vendors")
        .update({ rating: +avg.toFixed(1), review_count: reviews.length })
        .eq("id", vendorId);
    }

    return { ok: true };
  },

  // Toggle open/closed — only the vendor owner can do this (enforced by RLS)
  async setOpen(vendorId, isOpen) {
    const { error } = await supabase
      .from("vendors")
      .update({ is_open: isOpen })
      .eq("id", vendorId);
    return error ? { ok: false, error: error.message } : { ok: true };
  },
};

// ============================================================
// NORMALISE — map snake_case DB rows → camelCase shape the
// rest of the app already expects
// ============================================================
function normalise(v) {
  return {
    id: v.id,
    name: v.name,
    type: v.type,
    emoji: v.emoji,
    category: v.category,
    estate: v.estate,
    address: v.address,
    phone: v.phone,
    whatsapp: v.whatsapp,
    isOpen: v.is_open,
    openHours: v.open_hours,
    rating: v.rating,
    reviewCount: v.review_count,
    description: v.description,
    location: { lat: v.lat, lng: v.lng },
    stock: (v.stock ?? []).map((s) => s.item),
    reviews: (v.reviews ?? []).map((r) => ({
      name: r.reviewer,
      stars: r.stars,
      text: r.body,
      date: timeAgo(r.created_at),
    })),
  };
}

function timeAgo(iso) {
  const diff = Date.now() - new Date(iso).getTime();
  const d = Math.floor(diff / 86400000);
  if (d === 0) return "Today";
  if (d === 1) return "1 day ago";
  if (d < 7) return `${d} days ago`;
  if (d < 30)
    return `${Math.floor(d / 7)} week${Math.floor(d / 7) > 1 ? "s" : ""} ago`;
  return `${Math.floor(d / 30)} month${Math.floor(d / 30) > 1 ? "s" : ""} ago`;
}
