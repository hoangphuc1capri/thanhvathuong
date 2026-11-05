import { Guest, Wish } from '../types';
import { defaultGuests, defaultWishes } from '../data/defaultGuests';

const GUESTS_KEY = 'thanh_thuong_wedding_guests_v1';
const WISHES_KEY = 'thanh_thuong_wedding_wishes_v1';

export function getStoredGuests(): Guest[] {
  try {
    const raw = localStorage.getItem(GUESTS_KEY);
    if (!raw) {
      localStorage.setItem(GUESTS_KEY, JSON.stringify(defaultGuests));
      return defaultGuests;
    }
    return JSON.parse(raw);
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

export function getStoredWishes(): Wish[] {
  try {
    const raw = localStorage.getItem(WISHES_KEY);
    if (!raw) {
      localStorage.setItem(WISHES_KEY, JSON.stringify(defaultWishes));
      return defaultWishes;
    }
    return JSON.parse(raw);
  } catch {
    return defaultWishes;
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
  const origin = window.location.origin + window.location.pathname;
  return `${origin}?to=${guest.slug}&side=${guest.side}`;
}

export function generateZaloMessage(guest: Guest): string {
  const inviteUrl = generateInviteUrl(guest);
  const isBride = guest.side === 'bride';
  const isGroom = guest.side === 'groom';

  if (isBride) {
    return `💌 ${guest.salutation} ${guest.name}!\n\nGia đình Bác Phi - Bác Phượng cùng hai em Văn Thanh & Hoài Thương trân trọng kính mời ${guest.name} đến chung vui trong ngày Lễ Vu Quy của chúng em.\n\n⏰ Thời gian: 11h30 - Thứ Bảy, Ngày 12/12/2026\n📍 Địa điểm: Tư gia Nhà Gái - 165 Đà Giang, xã Tà Hine, tỉnh Lâm Đồng\n\nKính gửi ${guest.name} thiệp mời điện tử trang trọng tại đây:\n👉 ${inviteUrl}\n\nSự hiện diện của ${guest.name} là niềm vinh hạnh to lớn cho gia đình chúng em! Rất mong được đón tiếp! ❤️`;
  }

  if (isGroom) {
    return `💌 ${guest.salutation} ${guest.name}!\n\nGia đình Bác Tâm - Bác Vân cùng hai em Văn Thanh & Hoài Thương trân trọng kính mời ${guest.name} đến chung vui trong ngày Lễ Thành Hôn của chúng em.\n\n⏰ Thời gian: 11h30 - Chủ Nhật, Ngày 13/12/2026\n📍 Địa điểm: Nhà Hàng tiệc cưới Hoa Viên Ngọc Bích - Thôn Lâm Phú, Xã Lâm Sơn, Tỉnh Khánh Hòa\n\nKính gửi ${guest.name} thiệp mời điện tử trang trọng tại đây:\n👉 ${inviteUrl}\n\nSự hiện diện của ${guest.name} là niềm hạnh phúc lớn lao cho gia đình chúng em! Rất mong được đón tiếp! ❤️`;
  }

  // Khách cả 2 bên
  return `💌 ${guest.salutation} ${guest.name}!\n\nVăn Thanh & Hoài Thương cùng hai bên gia đình trân trọng kính mời ${guest.name} đến tham dự lễ cưới của chúng em:\n\n👰 Tiệc Nhà Gái: 11h30 Thứ Bảy, 12/12 tại 165 Đà Giang, Tà Hine, Lâm Đồng\n🤵 Tiệc Nhà Trai: 11h30 Chủ Nhật, 13/12 tại Nhà Hàng Hoa Viên Ngọc Bích, Lâm Sơn, Khánh Hòa\n\nKính gửi thiệp cưới online trang trọng tại đây:\n👉 ${inviteUrl}\n\nRất mong được đón tiếp ${guest.name}! ❤️`;
}

