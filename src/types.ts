export type WeddingSide = 'bride' | 'groom' | 'both';

export interface Guest {
  id: string;
  name: string;             // e.g. "Bác Ba & Gia đình", "Bạn Hoàng Tuấn"
  salutation: string;       // e.g. "Kính mời", "Thân mời", "Trân trọng kính mời"
  side: WeddingSide;        // 'bride' = Nhà gái, 'groom' = Nhà trai, 'both' = Cả 2
  group: string;            // 'Họ hàng', 'Bạn bè', 'Đồng nghiệp', 'Hàng xóm'...
  phone?: string;
  note?: string;
  slug: string;             // URL-friendly identifier
  createdAt: number;
}

export interface Wish {
  id: string;
  guestName: string;
  content: string;
  createdAt: number;
  likes: number;
  side?: WeddingSide;
}

export interface BankAccount {
  ownerName: string;
  bankName: string;
  bankCode: string; // for VietQR e.g. "MB", "VCB", "TCB"
  accountNumber: string;
  qrImage?: string;
  note: string;
}

export interface EventInfo {
  side: 'bride' | 'groom';
  title: string;           // "Lễ Vu Quy" hoặc "Lễ Thành Hôn & Tiệc Cưới"
  hostTitle: string;       // "TIỆC MỪNG NHÀ GÁI" hoặc "TIỆC MỪNG NHÀ TRAI"
  time: string;            // "11h30"
  dayOfWeek: string;       // "Thứ Bảy" hoặc "Chủ Nhật"
  date: string;            // "12"
  month: string;           // "12"
  year: string;            // "2026"
  fullDateStr: string;     // "11:30 - Thứ Bảy, 12 Tháng 12, 2026"
  timestamp: string;       // ISO date for countdown
  venueName: string;       // "Tư gia" hoặc "Nhà Hàng tiệc cưới Hoa Viên Ngọc Bích"
  address: string;         // Địa chỉ chi tiết
  googleMapsUrl: string;   // Link Google Maps
  contactPerson: string;   // "Tuấn (em trai cô dâu)" hoặc "Chị Trâm"
  contactPhone: string;    // "0971283858" hoặc "0961561928"
  parkingNote: string;     // Hướng dẫn đỗ xe ô tô / xe máy
  directionsNote: string;  // Lưu ý đường đi
  image?: string;
}

