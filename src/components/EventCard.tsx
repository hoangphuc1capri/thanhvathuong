import React from 'react';
import { EventInfo } from '../types';
import { MapPin, Phone, Car, Compass, CalendarPlus, ExternalLink } from 'lucide-react';
import { getGoogleCalendarUrl } from '../utils/calendar';

interface EventCardProps {
  event: EventInfo;
  isPrimary?: boolean;
}

export const EventCard: React.FC<EventCardProps> = ({ event }) => {
  const isBride = event.side === 'bride';
  const calendarUrl = getGoogleCalendarUrl(event);

  return (
    <div className="relative bg-[#FFFDF8] rounded-2xl shadow-lg border border-[#A7AD91]/50 p-6 sm:p-10 max-w-3xl mx-auto">
      
      {/* Corner Ornaments */}
      <div className="absolute top-3 left-3 text-[#A7AD91] text-xs font-serif select-none">❖ ──</div>
      <div className="absolute top-3 right-3 text-[#A7AD91] text-xs font-serif select-none">── ❖</div>
      <div className="absolute bottom-3 left-3 text-[#A7AD91] text-xs font-serif select-none">❖ ──</div>
      <div className="absolute bottom-3 right-3 text-[#A7AD91] text-xs font-serif select-none">── ❖</div>

      {/* Top Title: Mốc sự kiện Burgundy (#873442) */}
      <div className="text-center mb-8">
        <span className="inline-block px-4 py-1 rounded-full text-[11px] font-serif uppercase tracking-[0.25em] font-semibold bg-[#E9DCD2]/70 text-[#873442] border border-[#A7AD91]/50">
          {event.title}
        </span>
        <h3 className="font-serif text-2xl sm:text-3xl text-[#873442] font-normal mt-3">
          {event.hostTitle}
        </h3>
      </div>

      {/* Date & Time: Nền Be champagne (#E9DCD2), mốc sự kiện Burgundy (#873442) */}
      <div className="py-6 px-4 my-6 rounded-xl bg-[#E9DCD2]/50 border border-[#A7AD91]/40 text-center space-y-2">
        <p className="text-xs uppercase tracking-[0.25em] text-[#596B4F] font-serif font-semibold">
          Thời Gian Khai Tiệc
        </p>
        <p className="font-serif text-3xl sm:text-4xl text-[#873442] font-medium">
          {event.time}
        </p>
        <p className="font-serif text-base sm:text-lg text-[#332D2A]">
          {event.dayOfWeek}, Ngày {event.date} Tháng {event.month} Năm {event.year}
        </p>
      </div>

      {/* Venue: Chữ Nâu than (#332D2A), Điểm nhấn Burgundy (#873442) */}
      <div className="text-center my-6 space-y-1">
        <p className="text-[11px] uppercase tracking-[0.25em] text-[#596B4F] font-serif font-semibold">
          Địa Điểm Tổ Chức
        </p>
        <h4 className="font-serif text-2xl sm:text-3xl font-medium text-[#873442]">
          {event.venueName}
        </h4>
        <p className="text-sm font-serif text-[#332D2A]/80 max-w-lg mx-auto pt-1 leading-relaxed">
          {event.address}
        </p>
      </div>

      {/* Practical Details: Đường nối xanh rêu (#596B4F), nền Be champagne (#E9DCD2) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-6 pt-4 border-t border-[#A7AD91]/30">
        
        {/* Parking */}
        <div className="p-4 rounded-xl bg-[#E9DCD2]/40 border border-[#A7AD91]/30 flex items-start gap-3">
          <Car className="w-4 h-4 text-[#596B4F] flex-shrink-0 mt-0.5" />
          <div className="text-left">
            <p className="text-xs font-serif font-bold text-[#873442] uppercase tracking-wider">
              Chỗ Đỗ Xe
            </p>
            <p className="text-xs text-[#332D2A]/80 font-serif mt-1 leading-relaxed">
              {event.parkingNote}
            </p>
          </div>
        </div>

        {/* Directions */}
        <div className="p-4 rounded-xl bg-[#E9DCD2]/40 border border-[#A7AD91]/30 flex items-start gap-3">
          <Compass className="w-4 h-4 text-[#596B4F] flex-shrink-0 mt-0.5" />
          <div className="text-left">
            <p className="text-xs font-serif font-bold text-[#873442] uppercase tracking-wider">
              Chỉ Dẫn Đường Đi
            </p>
            <p className="text-xs text-[#332D2A]/80 font-serif mt-1 leading-relaxed">
              {event.directionsNote}
            </p>
          </div>
        </div>

      </div>

      {/* Contact Hotline */}
      <div className="p-4 rounded-xl bg-[#FFFDF8] border border-[#A7AD91]/40 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-sm my-6">
        <div className="text-center sm:text-left">
          <p className="text-[11px] text-[#596B4F] font-serif uppercase tracking-wider font-semibold">Người Liên Hệ Đón Tiếp</p>
          <p className="text-sm font-serif font-medium text-[#332D2A]">
            {event.contactPerson}: <span className="font-bold text-[#873442]">{event.contactPhone}</span>
          </p>
        </div>

        <a
          href={`tel:${event.contactPhone}`}
          className="px-4 py-2 rounded-full bg-[#596B4F] hover:bg-[#3F4F37] text-white text-xs font-serif tracking-wider flex items-center gap-1.5 transition-colors shadow-sm"
        >
          <Phone className="w-3.5 h-3.5 text-[#E9DCD2]" />
          <span>Gọi Trực Tiếp</span>
        </a>
      </div>

      {/* Action Buttons: Nút xanh rêu (#596B4F) hoặc Burgundy (#873442), chữ trắng */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
        <a
          href={event.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full py-3 px-4 rounded-xl bg-[#596B4F] text-[#FFFDF8] text-xs sm:text-sm font-serif tracking-wider uppercase flex items-center justify-center gap-2 hover:bg-[#3F4F37] transition-all shadow-md group"
        >
          <MapPin className="w-4 h-4 text-[#E9DCD2]" />
          <span>Mở Google Maps</span>
          <ExternalLink className="w-3.5 h-3.5 opacity-70" />
        </a>

        <a
          href={calendarUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full py-3 px-4 rounded-xl bg-[#873442] text-[#FFFDF8] text-xs sm:text-sm font-serif tracking-wider uppercase flex items-center justify-center gap-2 hover:bg-[#682430] transition-all shadow-md"
        >
          <CalendarPlus className="w-4 h-4 text-[#E9DCD2]" />
          <span>Lưu Lịch Điện Thoại</span>
        </a>
      </div>

    </div>
  );
};
