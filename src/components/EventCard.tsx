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
    <div className="relative bg-white rounded-2xl shadow-lg border border-[#C49E58]/40 p-6 sm:p-10 max-w-3xl mx-auto">
      
      {/* Corner Ornaments */}
      <div className="absolute top-3 left-3 text-[#C49E58]/40 text-xs font-serif">❖ ──</div>
      <div className="absolute top-3 right-3 text-[#C49E58]/40 text-xs font-serif">── ❖</div>
      <div className="absolute bottom-3 left-3 text-[#C49E58]/40 text-xs font-serif">❖ ──</div>
      <div className="absolute bottom-3 right-3 text-[#C49E58]/40 text-xs font-serif">── ❖</div>

      {/* Top Title */}
      <div className="text-center mb-8">
        <span className={`inline-block px-4 py-1 rounded-full text-[11px] font-serif uppercase tracking-[0.25em] font-medium border ${
          isBride ? 'bg-[#2A4436]/10 text-[#2A4436] border-[#2A4436]/20' : 'bg-[#8B263E]/10 text-[#8B263E] border-[#8B263E]/20'
        }`}>
          {event.title}
        </span>
        <h3 className="font-serif text-2xl sm:text-3xl text-[#1E3327] font-normal mt-3">
          {event.hostTitle}
        </h3>
      </div>

      {/* Date & Time in Classic Typography */}
      <div className="py-6 px-4 my-6 rounded-xl bg-[#FAF8F5] border border-[#C49E58]/30 text-center space-y-2">
        <p className="text-xs uppercase tracking-[0.25em] text-[#A88438] font-serif font-semibold">
          Thời Gian Khai Tiệc
        </p>
        <p className="font-serif text-3xl sm:text-4xl text-[#1E3327] font-medium">
          {event.time}
        </p>
        <p className="font-serif text-base sm:text-lg text-[#524B45]">
          {event.dayOfWeek}, Ngày {event.date} Tháng {event.month} Năm {event.year}
        </p>
      </div>

      {/* Venue */}
      <div className="text-center my-6 space-y-1">
        <p className="text-[11px] uppercase tracking-[0.25em] text-[#8C827A] font-serif">
          Địa Điểm Tổ Chức
        </p>
        <h4 className="font-serif text-2xl sm:text-3xl font-medium text-[#1E3327]">
          {event.venueName}
        </h4>
        <p className="text-sm font-serif text-[#524B45] max-w-lg mx-auto pt-1 leading-relaxed">
          {event.address}
        </p>
      </div>

      {/* Practical Details */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-6 pt-4 border-t border-[#C49E58]/20">
        
        {/* Parking */}
        <div className="p-4 rounded-xl bg-[#FAF8F5] border border-[#E8DFD3] flex items-start gap-3">
          <Car className="w-4 h-4 text-[#C49E58] flex-shrink-0 mt-0.5" />
          <div className="text-left">
            <p className="text-xs font-serif font-bold text-[#1E3327] uppercase tracking-wider">
              Chỗ Đỗ Xe
            </p>
            <p className="text-xs text-[#6B635B] font-serif mt-1 leading-relaxed">
              {event.parkingNote}
            </p>
          </div>
        </div>

        {/* Directions */}
        <div className="p-4 rounded-xl bg-[#FAF8F5] border border-[#E8DFD3] flex items-start gap-3">
          <Compass className="w-4 h-4 text-[#C49E58] flex-shrink-0 mt-0.5" />
          <div className="text-left">
            <p className="text-xs font-serif font-bold text-[#1E3327] uppercase tracking-wider">
              Chỉ Dẫn Đường Đi
            </p>
            <p className="text-xs text-[#6B635B] font-serif mt-1 leading-relaxed">
              {event.directionsNote}
            </p>
          </div>
        </div>

      </div>

      {/* Contact Hotline */}
      <div className="p-4 rounded-xl bg-white border border-[#C49E58]/40 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-sm my-6">
        <div className="text-center sm:text-left">
          <p className="text-[11px] text-[#8C827A] font-serif uppercase tracking-wider">Người Liên Hệ Đón Tiếp</p>
          <p className="text-sm font-serif font-medium text-[#1E3327]">
            {event.contactPerson}: <span className="font-bold text-[#8B263E]">{event.contactPhone}</span>
          </p>
        </div>

        <a
          href={`tel:${event.contactPhone}`}
          className="px-4 py-2 rounded-full bg-[#2A4436] hover:bg-[#1E3327] text-white text-xs font-serif tracking-wider flex items-center gap-1.5 transition-colors shadow-sm"
        >
          <Phone className="w-3.5 h-3.5 text-[#C49E58]" />
          <span>Gọi Trực Tiếp</span>
        </a>
      </div>

      {/* Action Buttons */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
        <a
          href={event.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full py-3 px-4 rounded-xl bg-[#2A4436] text-[#FAF8F5] text-xs sm:text-sm font-serif tracking-wider uppercase flex items-center justify-center gap-2 hover:bg-[#1E3327] transition-all shadow-md group"
        >
          <MapPin className="w-4 h-4 text-[#C49E58]" />
          <span>Mở Google Maps</span>
          <ExternalLink className="w-3.5 h-3.5 opacity-60" />
        </a>

        <a
          href={calendarUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full py-3 px-4 rounded-xl bg-white text-[#1E3327] border border-[#C49E58]/60 text-xs sm:text-sm font-serif tracking-wider uppercase flex items-center justify-center gap-2 hover:bg-[#FAF8F5] transition-all shadow-sm"
        >
          <CalendarPlus className="w-4 h-4 text-[#8B263E]" />
          <span>Lưu Lịch Điện Thoại</span>
        </a>
      </div>

    </div>
  );
};
