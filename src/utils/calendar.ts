import { EventInfo } from '../types';

export function getGoogleCalendarUrl(event: EventInfo): string {
  // ISO date without dashes or colons for Google Calendar
  // 12 Dec 2026 11:30 -> 15:00
  const isBride = event.side === 'bride';
  const startStr = isBride ? '20261212T043000Z' : '20261213T040000Z'; // 11:30 GMT+7 = 04:30 UTC, 11:00 GMT+7 = 04:00 UTC
  const endStr = isBride ? '20261212T080000Z' : '20261213T073000Z';

  const title = encodeURIComponent(`Lễ Cưới: Võ Văn Thanh & Phùng Thị Hoài Thương (${event.hostTitle})`);
  const details = encodeURIComponent(
    `Trân trọng kính mời quý khách tham dự lễ cưới của Thanh & Thương!\nThời gian: ${event.time} - ${event.dayOfWeek}, ${event.date}/${event.month}/${event.year}\nĐịa điểm: ${event.venueName} - ${event.address}\nLiên hệ: ${event.contactPerson} (${event.contactPhone})`
  );
  const location = encodeURIComponent(`${event.venueName}, ${event.address}`);

  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${startStr}/${endStr}&details=${details}&location=${location}`;
}

