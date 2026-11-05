import React from 'react';
import { EventInfo } from '../types';
import { Calendar, Clock, MapPin, Phone, Car, Compass, CalendarPlus, ExternalLink } from 'lucide-react';
import { getGoogleCalendarUrl } from '../utils/calendar';

interface EventCardProps {
  event: EventInfo;
  isPrimary?: boolean;
}

export const EventCard: React.FC<EventCardProps> = ({ event, isPrimary = true }) => {
  const isBride = event.side === 'bride';
  const calendarUrl = getGoogleCalendarUrl(event);

  return (
    <div className={`relative bg-white rounded-3xl overflow-hidden shadow-card-soft border transition-all duration-300 ${
      isPrimary 
        ? 'border-vintage-gold/50 ring-2 ring-vintage-gold/20' 
        : 'border-vintage-gold/20'
    }`}>
      {/* Top Header Banner */}
      <div className={`py-4 px-6 text-white text-center flex items-center justify-between ${
        isBride 
          ? 'bg-gradient-to-r from-vintage-green via-vintage-deepGreen to-vintage-green' 
          : 'bg-gradient-to-r from-vintage-ruby via-vintage-deepRuby to-vintage-ruby'
      }`}>
        <span className="text-xs tracking-widest uppercase font-semibold text-vintage-goldLight">
          {event.hostTitle}
        </span>
        <span className="text-xs px-2.5 py-0.5 rounded-full bg-white/20 font-medium">
          {event.title}
        </span>
      </div>

      <div className="p-6 sm:p-8 space-y-6">
        
        {/* Date & Time Big Display */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-5 rounded-2xl bg-vintage-warmBg border border-vintage-gold/20">
          <div className="flex items-center gap-3">
            <div className={`p-3 rounded-xl ${isBride ? 'bg-vintage-green/10 text-vintage-green' : 'bg-vintage-ruby/10 text-vintage-ruby'}`}>
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs text-vintage-textMuted uppercase font-medium">Giờ Khai Tiệc</p>
              <h3 className="font-serif text-2xl font-bold text-vintage-deepGreen">
                {event.time}
              </h3>
            </div>
          </div>

          <div className="h-[1px] sm:h-12 w-full sm:w-[1px] bg-vintage-gold/30" />

          <div className="flex items-center gap-3">
            <div className={`p-3 rounded-xl ${isBride ? 'bg-vintage-green/10 text-vintage-green' : 'bg-vintage-ruby/10 text-vintage-ruby'}`}>
              <Calendar className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs text-vintage-textMuted uppercase font-medium">{event.dayOfWeek}</p>
              <h3 className="font-serif text-2xl font-bold text-vintage-deepGreen">
                Ngày {event.date} . {event.month} . {event.year}
              </h3>
            </div>
          </div>
        </div>

        {/* Location Details */}
        <div className="space-y-3">
          <div className="flex items-start gap-3">
            <MapPin className="w-5 h-5 text-vintage-ruby flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-xs text-vintage-textMuted uppercase font-medium">Địa điểm tổ chức</p>
              <h4 className="font-serif text-xl font-bold text-vintage-deepGreen">
                {event.venueName}
              </h4>
              <p className="text-sm text-vintage-textMain mt-0.5 leading-relaxed">
                {event.address}
              </p>
            </div>
          </div>
        </div>

        {/* Parking & Transportation Notes */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
          
          {/* Parking Note */}
          <div className="p-3.5 rounded-xl bg-[#F7F4EE] border border-vintage-gold/20 flex items-start gap-2.5">
            <Car className="w-4 h-4 text-vintage-green flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-bold text-vintage-deepGreen uppercase tracking-wider">
                Chỗ Đỗ Xe Ô Tô & Xe Máy
              </p>
              <p className="text-xs text-vintage-textMuted mt-1 leading-relaxed">
                {event.parkingNote}
              </p>
            </div>
          </div>

          {/* Directions Note */}
          <div className="p-3.5 rounded-xl bg-[#F7F4EE] border border-vintage-gold/20 flex items-start gap-2.5">
            <Compass className="w-4 h-4 text-vintage-gold flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-bold text-vintage-deepGreen uppercase tracking-wider">
                Hướng Dẫn Đường Đi
              </p>
              <p className="text-xs text-vintage-textMuted mt-1 leading-relaxed">
                {event.directionsNote}
              </p>
            </div>
          </div>

        </div>

        {/* Contact Hotline */}
        <div className="p-4 rounded-xl bg-white border border-vintage-gold/40 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-full bg-vintage-green/10 text-vintage-green">
              <Phone className="w-4 h-4" />
            </div>
            <div className="text-center sm:text-left">
              <p className="text-[11px] text-vintage-textMuted uppercase font-medium">Người Liên Hệ Hỗ Trợ Đón Tiếp</p>
              <p className="text-sm font-bold text-vintage-deepGreen">
                {event.contactPerson}: <span className="text-vintage-ruby">{event.contactPhone}</span>
              </p>
            </div>
          </div>

          <a
            href={`tel:${event.contactPhone}`}
            className="w-full sm:w-auto px-4 py-2 rounded-full bg-vintage-green hover:bg-vintage-deepGreen text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors shadow-sm"
          >
            <Phone className="w-3.5 h-3.5" />
            Gọi Ngay
          </a>
        </div>

        {/* Action Buttons: Maps & Calendar */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
          <a
            href={event.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3 px-4 rounded-xl bg-vintage-deepGreen text-white text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 hover:bg-vintage-green transition-all shadow-md group"
          >
            <MapPin className="w-4 h-4 text-vintage-gold group-hover:scale-110 transition-transform" />
            <span>Mở Bản Đồ Google Maps</span>
            <ExternalLink className="w-3.5 h-3.5 opacity-70" />
          </a>

          <a
            href={calendarUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3 px-4 rounded-xl bg-white text-vintage-deepGreen border border-vintage-gold/60 text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 hover:bg-vintage-warmBg transition-all shadow-sm group"
          >
            <CalendarPlus className="w-4 h-4 text-vintage-ruby group-hover:scale-110 transition-transform" />
            <span>Thêm Vào Lịch Điện Thoại</span>
          </a>
        </div>

      </div>
    </div>
  );
};

