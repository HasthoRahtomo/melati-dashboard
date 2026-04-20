// src/services/device-service.js

// 1. Data mentah (Database bohongan)
const DUMMY_TOKENS = [
 {
        "mac_address": "AA:BB:CC:DD:EE:FF",
        "ip_address": "192.168.1.101",
        "hostname": "android-device",
        "username": "AB1C2",
        "uptime": "00:30:45"
    },
    {
        "mac_address": "11:22:33:44:55:66",
        "ip_address": "192.168.1.102",
        "hostname": "iphone-13",
        "username": "XYZ99",
        "uptime": "02:15:20"
    },
    {
        "mac_address": "A1:B2:C3:D4:E5:F6",
        "ip_address": "192.168.1.103",
        "hostname": "windows-pc",
        "username": "QWE45",
        "uptime": "12:05:10"
    },
    {
        "mac_address": "99:88:77:66:55:44",
        "ip_address": "192.168.1.104",
        "hostname": "macbook-pro",
        "username": "JKL78",
        "uptime": "05:40:05"
    },
    {
        "mac_address": "00:1A:2B:3C:4D:5E",
        "ip_address": "192.168.1.105",
        "hostname": "galaxy-tab",
        "username": "MNB32",
        "uptime": "00:12:30"
    },
    {
        "mac_address": "F1:E2:D3:C4:B5:A6",
        "ip_address": "192.168.1.106",
        "hostname": "desktop-office",
        "username": "RTY67",
        "uptime": "24:00:15"
    },
    {
        "mac_address": "77:66:55:44:33:22",
        "ip_address": "192.168.1.107",
        "hostname": "ipad-air",
        "username": "VBN89",
        "uptime": "01:50:55"
    },
    {
        "mac_address": "1A:2B:3C:4D:5E:6F",
        "ip_address": "192.168.1.108",
        "hostname": "smart-tv",
        "username": "UIO12",
        "uptime": "48:10:00"
    },
    {
        "mac_address": "2C:3D:4E:5F:6A:7B",
        "ip_address": "192.168.1.109",
        "hostname": "linux-server",
        "username": "HJK34",
        "uptime": "120:05:30"
    },
    {
        "mac_address": "8A:9B:0C:1D:2E:3F",
        "ip_address": "192.168.1.110",
        "hostname": "android-phone",
        "username": "ASD56",
        "uptime": "00:05:12"
    }
];

// 2. Fungsi Utama yang akan dipanggil oleh Komponen Table
export const fetchTokensFromAPI = async ({ page = 1, limit = 10 }) => {
  // Simulasi waktu tunggu jaringan / internet (500ms)
  await new Promise((resolve) => setTimeout(resolve, 500));

  // A. Proses Pagination Data
  const totalItems = DUMMY_TOKENS.length;
  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + limit;
  const paginatedData = DUMMY_TOKENS.slice(startIndex, endIndex);

  // B. Kembalikan format JSON persis seperti respon API aslimu
  return {
    success: true,
    data: {
      current_page: page,
      data: paginatedData,
      per_page: limit,
      total: totalItems,
    },
  };
};