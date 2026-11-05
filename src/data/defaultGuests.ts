import { Guest, Wish } from '../types';

export const defaultGuests: Guest[] = [
  // Nhà Gái
  {
    id: 'g-1',
    name: 'Gia đình Bác Ba & Các Con',
    salutation: 'Kính mời',
    side: 'bride',
    group: 'Họ hàng Nhà Gái',
    phone: '0912345678',
    note: 'Bác ruột cô dâu',
    slug: 'gia-dinh-bac-ba',
    createdAt: Date.now() - 86400000 * 3
  },
  {
    id: 'g-2',
    name: 'Bạn Hoàng Tuấn & Người thương',
    salutation: 'Thân mời',
    side: 'bride',
    group: 'Bạn Đại học Cô Dâu',
    phone: '0987654321',
    note: 'Nhóm bạn thân thiết',
    slug: 'hoang-tuan',
    createdAt: Date.now() - 86400000 * 2
  },
  {
    id: 'g-3',
    name: 'Cô Lan & Chú Hùng',
    salutation: 'Kính mời',
    side: 'bride',
    group: 'Hàng xóm Tà Hine',
    phone: '0903332211',
    note: 'Láng giềng gần gũi',
    slug: 'co-lan-chu-hung',
    createdAt: Date.now() - 86400000 * 2
  },

  // Nhà Trai
  {
    id: 'g-4',
    name: 'Bác Hai Minh & Gia đình',
    salutation: 'Kính mời',
    side: 'groom',
    group: 'Họ hàng Nhà Trai',
    phone: '0918112233',
    note: 'Bác trưởng họ',
    slug: 'bac-hai-minh',
    createdAt: Date.now() - 86400000 * 3
  },
  {
    id: 'g-5',
    name: 'Anh Trần Quốc Bảo & Bạn gái',
    salutation: 'Thân mời',
    side: 'groom',
    group: 'Bạn cấp 3 Chú Rể',
    phone: '0938445566',
    note: 'Bạn thân chú rể',
    slug: 'anh-quoc-bao',
    createdAt: Date.now() - 86400000 * 1
  },
  {
    id: 'g-6',
    name: 'Đoàn đồng nghiệp Công ty Tech',
    salutation: 'Trân trọng kính mời',
    side: 'groom',
    group: 'Đồng nghiệp Chú Rể',
    phone: '0977889900',
    note: 'Team phát triển dự án',
    slug: 'dong-nghiep-tech',
    createdAt: Date.now() - 86400000 * 1
  },

  // Khách chung cả 2 bên
  {
    id: 'g-7',
    name: 'Vợ chồng Chú Nam & Thím Mai',
    salutation: 'Kính mời',
    side: 'both',
    group: 'Bạn thân Gia đình 2 bên',
    phone: '0945678901',
    note: 'Khách quý 2 họ',
    slug: 'chu-nam-thim-mai',
    createdAt: Date.now() - 86400000 * 4
  }
];

export const defaultWishes: Wish[] = [
  {
    id: 'w-1',
    guestName: 'Bác Ba Hùng',
    content: 'Chúc hai cháu Thành và Thương trăm năm hạnh phúc, răng long đầu bạc, sớm sinh quý tử nhé!',
    createdAt: Date.now() - 7200000,
    likes: 12,
    side: 'bride'
  },
  {
    id: 'w-2',
    guestName: 'Quốc Bảo (Bạn Chú Rể)',
    content: 'Mừng ngày vui thằng bạn thân nhất! Chúc hai vợ chồng luôn ngọt ngào như những ngày đầu, cùng nhau xây dựng tổ ấm ngập tràn tiếng cười!',
    createdAt: Date.now() - 14400000,
    likes: 9,
    side: 'groom'
  },
  {
    id: 'w-3',
    guestName: 'Thanh Thảo & Minh Trí',
    content: 'Bộ ảnh cưới của anh chị đẹp xuất sắc luôn ạ! Chúc anh Thanh và chị Thương một đời an yên, hạnh phúc vẹn tròn!',
    createdAt: Date.now() - 28800000,
    likes: 15,
    side: 'bride'
  }
];

