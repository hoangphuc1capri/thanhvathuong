import { Guest, Wish } from '../types';
import { defaultGuests, defaultWishes } from '../data/defaultGuests';

const GUESTS_KEY = 'thanh_thuong_wedding_guests_v2';
const WISHES_KEY = 'thanh_thuong_wedding_wishes_v2';

export function getStoredGuests(): Guest[] {
  try {
    const raw = localStorage.getItem(GUESTS_KEY);
    if (!raw) {
      localStorage.setItem(GUESTS_KEY, JSON.stringify(defaultGuests));
      return defaultGuests;
    }
    const parsed: Guest[] = JSON.parse(raw);
    // Sanitize any legacy 'both'
    return parsed.map(g => ({
      ...g,
      side: g.side === 'groom' ? 'groom' : 'bride'
    }));
  } catch {
    return defaultGuests;
  }
}

export function saveStoredGuests(guests: Guest[]): void {
  try {
    localStorage.setItem(GUESTS_KEY, JSON.stringify(guests));
  } catch (e) {
    console.error('Failed to save guests', e);
  }
}

const FAKE_WISH_NAMES = ['Bác Ba Hùng', 'Quốc Bảo (Bạn Chú Rể)', 'Thanh Thảo & Minh Trí'];
const FAKE_WISH_IDS = ['w-1', 'w-2', 'w-3'];

export function getStoredWishes(): Wish[] {
  try {
    const raw = localStorage.getItem(WISHES_KEY);
    if (!raw) {
      return [];
    }
    const list: Wish[] = JSON.parse(raw);
    return list.filter(w => !FAKE_WISH_IDS.includes(w.id) && !FAKE_WISH_NAMES.includes(w.guestName?.trim()));
  } catch {
    return [];
  }
}

export function saveStoredWishes(wishes: Wish[]): void {
  try {
    localStorage.setItem(WISHES_KEY, JSON.stringify(wishes));
  } catch (e) {
    console.error('Failed to save wishes', e);
  }
}

export function generateSlug(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .slice(0, 50);
}

export function generateInviteUrl(guest: Guest): string {
  const origin = window.location.origin;
  const path = guest.side === 'bride' ? '/nha-gai' : '/nha-trai';
  return `${origin}${path}?to=${guest.slug}`;
}

export function generateZaloMessage(guest: Guest): string {
  const inviteUrl = generateInviteUrl(guest);
  const isBride = guest.side === 'bride';

  if (isBride) {
    return `💌 ${guest.salutation} ${guest.name}!\n\nGia đình Bác Phi - Bác Phượng cùng chú rể Văn Thanh & cô dâu Hoài Thương trân trọng kính mời ${guest.name} đến chung vui trong ngày Lễ Vu Quy của chúng em.\n\n⏰ Thời gian: 11h30 - Thứ Bảy, Ngày 12/12/2026\n📍 Địa điểm: Tư gia Nhà Gái - 165 Đà Giang, xã Tà Hine, tỉnh Lâm Đồng\n\nKính gửi ${guest.name} thiệp mời điện tử trang trọng tại đây:\n👉 ${inviteUrl}\n\nSự hiện diện của ${guest.name} là niềm vinh hạnh to lớn cho gia đình chúng em! Rất mong được đón tiếp! ❤️`;
  }

  return `💌 ${guest.salutation} ${guest.name}!\n\nGia đình Bác Tâm - Bác Vân cùng chú rể Văn Thanh & cô dâu Hoài Thương trân trọng kính mời ${guest.name} đến chung vui trong ngày Lễ Thành Hôn của chúng em.\n\n⏰ Thời gian: 11h30 - Chủ Nhật, Ngày 13/12/2026\n📍 Địa điểm: Nhà Hàng tiệc cưới Hoa Viên Ngọc Bích - Thôn Lâm Phú, Xã Lâm Sơn, Tỉnh Khánh Hòa\n\nKính gửi ${guest.name} thiệp mời điện tử trang trọng tại đây:\n👉 ${inviteUrl}\n\nSự hiện diện của ${guest.name} là niềm hạnh phúc lớn lao cho gia đình chúng em! Rất mong được đón tiếp! ❤️`;
}
