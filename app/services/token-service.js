// src/services/token-service.js

// 1. Data mentah (Database bohongan)
const DUMMY_TOKENS = [
  { id: 323, code: "WCEVG", is_used: false, is_custom: false, note: null, valid_until: "2026-03-15T13:00:29Z", used_at: null, created_at: "2026-03-15T07:00:29Z" },
  { id: 324, code: "XAMPQ", is_used: true, is_custom: false, note: null, valid_until: "2026-03-16T13:00:00Z", used_at: "2026-03-14T09:15:22Z", created_at: "2026-03-10T07:00:00Z" },
  { id: 325, code: "VIP99", is_used: false, is_custom: true, note: "VIP", valid_until: "2026-04-01T23:59:59Z", used_at: null, created_at: "2026-03-15T08:30:00Z" },
  { id: 326, code: "BKT77", is_used: true, is_custom: true, note: "Promo", valid_until: "2026-03-20T12:00:00Z", used_at: "2026-03-15T14:20:10Z", created_at: "2026-03-12T10:00:00Z" },
  { id: 327, code: "PLMZN", is_used: false, is_custom: false, note: null, valid_until: "2026-03-18T15:00:00Z", used_at: null, created_at: "2026-03-15T09:45:00Z" },
  { id: 328, code: "QWERT", is_used: false, is_custom: false, note: null, valid_until: "2026-03-19T10:00:00Z", used_at: null, created_at: "2026-03-15T11:20:00Z" },
  { id: 329, code: "ASDFG", is_used: true, is_custom: false, note: null, valid_until: "2026-03-14T12:00:00Z", used_at: "2026-03-13T16:45:30Z", created_at: "2026-03-11T08:00:00Z" },
  { id: 330, code: "STAFF", is_used: false, is_custom: true, note: "Staff", valid_until: "2026-12-31T23:59:59Z", used_at: null, created_at: "2026-03-15T13:00:00Z" },
  { id: 331, code: "ZXCVB", is_used: false, is_custom: false, note: null, valid_until: "2026-03-21T09:00:00Z", used_at: null, created_at: "2026-03-15T15:30:00Z" },
  { id: 332, code: "UYTRE", is_used: true, is_custom: false, note: null, valid_until: "2026-03-15T18:00:00Z", used_at: "2026-03-15T17:10:05Z", created_at: "2026-03-14T09:00:00Z" },
  { id: 333, code: "MNBVC", is_used: false, is_custom: false, note: null, valid_until: "2026-03-22T14:00:00Z", used_at: null, created_at: "2026-03-15T16:45:00Z" },
  { id: 334, code: "LKJHG", is_used: false, is_custom: false, note: null, valid_until: "2026-03-25T08:00:00Z", used_at: null, created_at: "2026-03-15T17:20:00Z" }
];

// 2. Fungsi Utama yang akan dipanggil oleh Komponen Table
export const fetchTokensFromAPI = async ({ page = 1, limit = 10, filter = "ALL" }) => {
  // Simulasi waktu tunggu jaringan / internet (500ms)
  await new Promise((resolve) => setTimeout(resolve, 500));

  // A. Proses Filter Data
  let filteredData = DUMMY_TOKENS;
  if (filter === "CUSTOM") filteredData = DUMMY_TOKENS.filter((t) => t.is_custom === true);
  if (filter === "USED") filteredData = DUMMY_TOKENS.filter((t) => t.is_used === true);
  if (filter === "UNUSED") filteredData = DUMMY_TOKENS.filter((t) => t.is_used === false);

  // B. Proses Pagination Data
  const totalItems = filteredData.length;
  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + limit;
  const paginatedData = filteredData.slice(startIndex, endIndex);

  // C. Kembalikan format JSON persis seperti respon API aslimu
  return {
    success: true,
    data: {
      current_page: page,
      data: paginatedData,
      per_page: limit,
      total: totalItems,
      is_generate: false,
    },
  };
};