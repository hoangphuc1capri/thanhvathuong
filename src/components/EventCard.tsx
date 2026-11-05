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
    <div className="relative bg-white rounded-2xl shadow-lg border border-[#F0D5D8] p-6 sm:p-10 max-w-3xl mx-auto">
      
      {/* Corner Ornaments */}
      <div className="absolute top-3 left-3 text-[#C83E4D]/40 text-xs font-serif">❖ ──</div>
      <div className="absolute top-3 right-3 text-[#C83E4D]/40 text-xs font-serif">── ❖</div>
      <div className="absolute bottom-3 left-3 text-[#C83E4D]/40 text-xs font-serif">❖ ──</div>
      <div className="absolute bottom-3 right-3 text-[#C83E4D]/40 text-xs font-serif">── ❖</div>

      {/* Top Title */}
      <div className="text-center mb-8">
        <span className="inline-block px-4 py-1 rounded-full text-[11px] font-serif uppercase tracking-[0.25em] font-semibold bg-[#FFF5F3] text-[#8B1E2D] border border-[#C83E4D]/30">
          {event.title}
        </span>
        <h3 className="font-serif text-2xl sm:text-3xl text-[#8B1E2D] font-normal mt-3">
          {event.hostTitle}
        </h3>
      </div>

      {/* Date & Time in Classic Typography - Nền Trắng Hồng (#FFF5F3) */}
      <div className="py-6 px-4 my-6 rounded-xl bg-[#FFF5F3] border border-[#F0D5D8] text-center space-y-2">
        <p className="text-xs uppercase tracking-[0.25em] text-[#C83E4D] font-serif font-semibold">
          Thời Gian Khai Tiệc
        </p>
        <p className="font-serif text-3xl sm:text-4xl text-[#8B1E2D] font-medium">
          {event.time}
        </p>
        <p className="font-serif text-base sm:text-lg text-[#2B1A1D]">
          {event.dayOfWeek}, Ngày {event.date} Tháng {event.month} Năm {event.year}
        </p>
      </div>

      {/* Venue */}
      <div className="text-center my-6 space-y-1">
        <p className="text-[11px] uppercase tracking-[0.25em] text-[#C83E4D] font-serif font-semibold">
          Địa Điểm Tổ Chức
        </p>
        <h4 className="font-serif text-2xl sm:text-3xl font-medium text-[#8B1E2D]">
          {event.venueName}
        </h4>
        <p className="text-sm font-serif text-[#6B5458] max-w-lg mx-auto pt-1 leading-relaxed">
          {event.address}
        </p>
      </div>

      {/* Practical Details */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-6 pt-4 border-t border-[#F0D5D8]">
        
        {/* Parking */}
        <div className="p-4 rounded-xl bg-[#FFF5F3] border border-[#F0D5D8] flex items-start gap-3">
          <Car className="w-4 h-4 text-[#C83E4D] flex-shrink-0 mt-0.5" />
          <div className="text-left">
            <p className="text-xs font-serif font-bold text-[#8B1E2D] uppercase tracking-wider">
              Chỗ Đỗ Xe
            </p>
            <p className="text-xs text-[#6B5458] font-serif mt-1 leading-relaxed">
              {event.parkingNote}
            </p>
          </div>
        </div>

        {/* Directions */}
        <div className="p-4 rounded-xl bg-[#FFF5F3] border border-[#F0D5D8] flex items-start gap-3">
          <Compass className="w-4 h-4 text-[#C83E4D] flex-shrink-0 mt-0.5" />
          <div className="text-left">
            <p className="text-xs font-serif font-bold text-[#8B1E2D] uppercase tracking-wider">
              Chỉ Dẫn Đường Đi
            </p>
            <p className="text-xs text-[#6B5458] font-serif mt-1 leading-relaxed">
              {event.directionsNote}
            </p>
          </div>
        </div>

      </div>

      {/* Contact Hotline */}
      <div className="p-4 rounded-xl bg-white border border-[#F0D5D8] flex flex-col sm:flex-row items-center justify-between gap-3 shadow-sm my-6">
        <div className="text-center sm:text-left">
          <p className="text-[11px] text-[#6B5458] font-serif uppercase tracking-wider">Người Liên Hệ Đón Tiếp</p>
          <p className="text-sm font-serif font-medium text-[#2B1A1D]">
            {event.contactPerson}: <span className="font-bold text-[#8B1E2D]">{event.contactPhone}</span>
          </p>
        </div>

        <a
          href={`tel:${event.contactPhone}`}
          className="px-4 py-2 rounded-full bg-[#8B1E2D] hover:bg-[#68131F] text-white text-xs font-serif tracking-wider flex items-center gap-1.5 transition-colors shadow-sm"
        >
          <Phone className="w-3.5 h-3.5 text-[#FFF5F3]" />
          <span>Gọi Trực Tiếp</span>
        </a>
      </div>

      {/* Action Buttons: Đỏ Burgundy & Viền Đỏ Rose */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
        <a
          href={event.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full py-3 px-4 rounded-xl bg-[#8B1E2D] text-white text-xs sm:text-sm font-serif tracking-wider uppercase flex items-center justify-center gap-2 hover:bg-[#68131F] transition-all shadow-md group"
        >
          <MapPin className="w-4 h-4 text-[#FFF5F3]" />
          <span>Mở Google Maps</span>
          <ExternalLink className="w-3.5 h-3.5 opacity-70" />
        </a>

        <a
          href={calendarUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full py-3 px-4 rounded-xl bg-white text-[#8B1E2D] border border-[#C83E4D]/50 text-xs sm:text-sm font-serif tracking-wider uppercase flex items-center justify-center gap-2 hover:bg-[#FFF5F3] transition-all shadow-sm"
        >
          <CalendarPlus className="w-4 h-4 text-[#C83E4D]" />
          <span>Lưu Lịch Điện Thoại</span>
        </a>
      </div>

    </div>
  );
};
