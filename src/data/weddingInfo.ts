import { EventInfo } from '../types';

export const weddingData = {
  couple: {
    groom: {
      name: 'Võ Văn Thanh',
      shortName: 'Văn Thanh',
      title: 'Chú Rể',
      parents: {
        father: 'Võ Minh Tâm',
        mother: 'Lữ Thị Vân',
        address: 'Thôn Tân Bình, Xã Lâm Sơn, Tỉnh Khánh Hòa'
      },
      avatar: '/photos/chure.jpg',
      bankAccount: {
        ownerName: 'VO VAN THANH',
        bankName: 'MB Bank',
        bankCode: 'MB',
        accountNumber: '0961561928',
        note: 'Mừng cưới Chú Rể Văn Thanh'
      }
    },
    bride: {
      name: 'Phùng Thị Hoài Thương',
      shortName: 'Hoài Thương',
      title: 'Cô Dâu',
      parents: {
        father: 'Phùng Văn Phi',
        mother: 'Vũ Thị Phượng',
        address: '165 Đà Giang, Xã Tà Hine, Tỉnh Lâm Đồng'
      },
      avatar: '/photos/codau.jpg',
      bankAccount: {
        ownerName: 'PHUNG THI HOAI THUONG',
        bankName: 'Vietcombank',
        bankCode: 'VCB',
        accountNumber: '0971283858',
        note: 'Mừng cưới Cô Dâu Hoài Thương'
      }
    }
  },

  events: {
    bride: {
      side: 'bride',
      title: 'Lễ Vu Quy & Tiệc Mừng',
      hostTitle: 'TIỆC MỪNG NHÀ GÁI',
      time: '11h30',
      dayOfWeek: 'Thứ Bảy',
      date: '12',
      month: '12',
      year: '2026',
      fullDateStr: '11:30 - Thứ Bảy, 12 Tháng 12, 2026',
      timestamp: '2026-12-12T11:30:00+07:00',
      venueName: 'Tư Gia Nhà Gái',
      address: '165 Đà Giang, xã Tà Hine, tỉnh Lâm Đồng',
      googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=165+Đà+Giang+Tà+Hine+Lâm+Đồng',
      contactPerson: 'Tuấn (Em trai cô dâu)',
      contactPhone: '0971283858',
      parkingNote: 'Khuôn viên tư gia có bãi đỗ xe máy và xe ô tô rộng rãi, có người hướng dẫn và sắp xếp xe thuận tiện.',
      directionsNote: 'Vị trí mặt tiền đường Đà Giang, xã Tà Hine. Xe ô tô di chuyển thoải mái, đường lớn dễ đi.',
      image: '/photos/T_259.jpg'
    } as EventInfo,

    groom: {
      side: 'groom',
      title: 'Lễ Thành Hôn & Tiệc Cưới',
      hostTitle: 'TIỆC MỪNG NHÀ TRAI',
      time: '11h00',
      dayOfWeek: 'Chủ Nhật',
      date: '13',
      month: '12',
      year: '2026',
      fullDateStr: '11:00 - Chủ Nhật, 13 Tháng 12, 2026',
      timestamp: '2026-12-13T11:00:00+07:00',
      venueName: 'Tư Gia Nhà Trai',
      address: 'Thôn Tân Bình, Xã Lâm Sơn, Tỉnh Khánh Hòa',
      googleMapsUrl: "https://www.google.com/maps/place/11%C2%B048'36.3%22N+108%C2%B043'37.0%22E/@11.8100936,108.7269332,21z/data=!4m4!3m3!8m2!3d11.8100936!4d108.7269332",
      contactPerson: 'Chị Trâm (Đại diện Nhà Trai)',
      contactPhone: '0961561928',
      parkingNote: 'Khuôn viên tư gia có bãi đỗ xe máy và xe ô tô rộng rãi, có người hướng dẫn và sắp xếp xe chu đáo.',
      directionsNote: 'Vị trí tại Thôn Tân Bình, Xã Lâm Sơn. Quý khách có thể bấm nút Xem Bản Đồ / Chỉ Đường để dẫn đường chính xác.',
      image: '/photos/T_495.jpg'
    } as EventInfo
  },

  dressCode: {
    title: 'Pastel / Formal',
    slogan: 'Khách mời đẹp là được ✨',
    description: 'Chúng mình rất khuyến khích quý khách diện trang phục trang trọng, thanh lịch với các gam màu pastel nhẹ nhàng để cùng tạo nên những khung hình kỷ niệm thật rạng rỡ!',
    palette: [
      { name: 'Pink', hex: '#F4C2C2', text: '#5E2B2B', desc: 'Hồng phấn pastel' },
      { name: 'Beige', hex: '#E8D8C8', text: '#4A3B32', desc: 'Beige / Kem nhã nhặn' },
      { name: 'White', hex: '#FFFFFF', text: '#2B2B2B', desc: 'Trắng tinh khôi', border: true },
      { name: 'Blue', hex: '#B8D0EB', text: '#203A43', desc: 'Xanh thanh lịch' }
    ]
  },

  gallery: [
    { src: '/photos/T_35.jpg', title: 'Nắm tay anh qua năm tháng', tag: 'Áo Dài Cổ Điển' },
    { src: '/photos/T_138.jpg', title: 'Ánh mắt nụ cười em trao', tag: 'Hạnh Phúc' },
    { src: '/photos/T_259.jpg', title: 'Bên khung cửa xưa', tag: 'Indochine Vibe' },
    { src: '/photos/T_679.jpg', title: 'Trao nhau duyên nợ son sắt', tag: 'Lễ Ăn Hỏi' },
    { src: '/photos/T_495.jpg', title: 'Nụ cười ngày chung đôi', tag: 'Song Hỷ' },
    { src: '/photos/T_784.jpg', title: 'Son thắm một tình yêu', tag: 'Nét Cổ Điển' },
    { src: '/photos/T_149.jpg', title: 'Gửi trọn yêu thương', tag: 'Khoảnh Khắc' },
    { src: '/photos/T_283.jpg', title: 'Bình yên bên nhau', tag: 'Kỷ Niệm' },
    { src: '/photos/T_294.jpg', title: 'Khoảnh khắc ngọt ngào', tag: 'Duyên Phận' },
    { src: '/photos/T_325.jpg', title: 'Nụ cười tỏa nắng', tag: 'Cô Dâu Chú Rể' },
    { src: '/photos/T_354.jpg', title: 'Bước vào tổ ấm', tag: 'Ngày Hạnh Phúc' },
    { src: '/photos/T_427.jpg', title: 'Trọn đời gắn kết', tag: 'Tình Yêu' },
    { src: '/photos/T_428.jpg', title: 'Dưới vòm trời kỷ niệm', tag: 'Yêu Thương' },
    { src: '/photos/T_496.jpg', title: 'Duyên thắm tình nồng', tag: 'Ấm Áp' },
    { src: '/photos/T_572.jpg', title: 'Mãi mãi bên nhau', tag: 'Chung Đôi' },
  ]
};

