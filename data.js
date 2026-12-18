/* ==========================================================================
   Silver Palace — Dữ Liệu Bản Đồ Silvernia (High Peers & Cống Ngầm)
   Bản đồ tương tác dành cho cộng đồng người chơi Việt Nam
   ========================================================================== */

window.SILVER_MAP_DATA = (() => {
  const MAP_SIZE = { width: 2400, height: 1600 };

  const CATEGORIES = [
    {
      id: 'cognito_pin',
      nameVi: 'Điểm Dịch Chuyển',
      nameEn: 'Cognito Pin',
      color: '#6ee7f5',
      bg: 'rgba(110, 231, 245, 0.16)',
      svg: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><polygon points="12 2 15.5 9.5 22 12 15.5 14.5 12 22 8.5 14.5 2 12 8.5 9.5 12 2"/><circle cx="12" cy="12" r="2.2" fill="currentColor"/></svg>`
    },
    {
      id: 'landmark',
      nameVi: 'Địa Danh & Trụ Sở',
      nameEn: 'Key Landmark',
      color: '#e6c07b',
      bg: 'rgba(230, 192, 123, 0.16)',
      svg: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 21h18M5 21V9l7-5 7 5v12M9 21v-6h6v6"/></svg>`
    },
    {
      id: 'chest_basic',
      nameVi: 'Rương Thường & Tinh Xảo',
      nameEn: 'Basic / Fine Chest',
      color: '#d99b52',
      bg: 'rgba(217, 155, 82, 0.16)',
      svg: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M3 12h18M10 12v3h4v-3M7 7V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2"/></svg>`
    },
    {
      id: 'chest_luxury',
      nameVi: 'Rương Cao Cấp & Lễ Hội',
      nameEn: 'Luxury / Festive Chest',
      color: '#f26b6b',
      bg: 'rgba(242, 107, 107, 0.18)',
      svg: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l4-4h10l4 4v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9z"/><path d="M3 11h18M12 11v4"/><circle cx="12" cy="11" r="1.5" fill="currentColor"/></svg>`
    },
    {
      id: 'lockbox',
      nameVi: 'Két Sắt Thử Thách',
      nameEn: "Challenger's Lockbox",
      color: '#c084fc',
      bg: 'rgba(192, 132, 252, 0.17)',
      svg: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/><circle cx="12" cy="15.5" r="1.6" fill="currentColor"/></svg>`
    },
    {
      id: 'enigma',
      nameVi: 'Câu Đố Mini',
      nameEn: 'Mini Enigma',
      color: '#5eead4',
      bg: 'rgba(94, 234, 212, 0.16)',
      svg: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 0 1 4.5 1.5c0 1.8-2 2-2 3.5"/><circle cx="12" cy="17.5" r="1" fill="currentColor"/></svg>`
    },
    {
      id: 'lost_package',
      nameVi: 'Bưu Kiện Thất Lạc',
      nameEn: 'Lost Package (UMI)',
      color: '#facc15',
      bg: 'rgba(250, 204, 21, 0.16)',
      svg: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2L3 7v10l9 5 9-5V7l-9-5z"/><path d="M3 7l9 5 9-5M12 12v10"/></svg>`
    },
    {
      id: 'silverium',
      nameVi: 'Mỏ Silverium',
      nameEn: 'Silverium Node',
      color: '#93c5fd',
      bg: 'rgba(147, 197, 253, 0.16)',
      svg: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 19 8 16 21 8 21 5 8 12 2"/><path d="M12 2v19M5 8h14"/></svg>`
    },
    {
      id: 'sewer_entry',
      nameVi: 'Lối Vào Cống Ngầm',
      nameEn: 'Sewer Access',
      color: '#86efac',
      bg: 'rgba(134, 239, 172, 0.16)',
      svg: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M7 9h10M6 12h12M7 15h10M12 3v18"/></svg>`
    },
    {
      id: 'case_event',
      nameVi: 'Vụ Án & Ô Nhiễm',
      nameEn: 'Investigation / Incident',
      color: '#fb7185',
      bg: 'rgba(251, 113, 133, 0.17)',
      svg: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.35-4.35M11 8v4M11 14.5h.01"/></svg>`
    }
  ];

  const STREETS = [
    { id: 'morgue', layer: 'surface', nameVi: 'Phố Morgue', nameEn: 'Morgue Street', countLabel: '4 Quận · Phía Bắc' },
    { id: 'four_crowns', layer: 'surface', nameVi: 'Phố Tứ Vương Miện', nameEn: 'Four Crowns Street', countLabel: '6 Quận · Trung Tâm' },
    { id: 'dayfair', layer: 'surface', nameVi: 'Đại Lộ Dayfair', nameEn: 'Dayfair Way', countLabel: '2 Quận · Phía Đông' },
    { id: 'sewer_net', layer: 'sewer', nameVi: 'Hệ Thống Cống Ngầm Silvernia', nameEn: 'Underground Sewer Networks', countLabel: '4 Khu Vực Ngầm' }
  ];

  // 12 Surface Quarters + 4 Underground Sewer Zones
  const DISTRICTS = [
    // --- MORGUE STREET (4) ---
    {
      id: 'bridgehead',
      layer: 'surface',
      streetId: 'morgue',
      nameVi: 'Đầu Cầu',
      nameEn: 'Bridgehead',
      descVi: 'Khu ổ chuột ven bến cảng phía Tây, nơi tập trung băng đảng, bến tàu UMI và nhiều con hẻm giấu rương.',
      center: [435, 515],
      labelPos: [470, 645],
      fill: 'rgba(42, 54, 74, 0.52)',
      stroke: 'rgba(212, 175, 106, 0.45)',
      polygon: '210,335 520,285 660,340 675,670 300,690 190,560'
    },
    {
      id: 'riverside',
      layer: 'surface',
      streetId: 'morgue',
      nameVi: 'Ven Sông',
      nameEn: 'Riverside',
      descVi: 'Khúc uốn phía Bắc dòng sông, trung tâm trung lập đặt Văn phòng Thám tử S.T.A.T.S., Memoir Bar và Voicepipe Café.',
      center: [915, 405],
      labelPos: [925, 285],
      fill: 'rgba(35, 56, 80, 0.56)',
      stroke: 'rgba(142, 232, 255, 0.48)',
      polygon: '660,340 850,245 1175,240 1190,555 675,575'
    },
    {
      id: 'felix',
      layer: 'surface',
      streetId: 'morgue',
      nameVi: 'Khu Felix',
      nameEn: 'Felix',
      descVi: 'Khu dân cư cổ kính nối liền Ven Sông và Thảo Nguyên, nổi tiếng với kiến trúc mái vòm và các câu đố ánh sáng.',
      center: [1395, 405],
      labelPos: [1395, 285],
      fill: 'rgba(46, 54, 78, 0.5)',
      stroke: 'rgba(212, 175, 106, 0.42)',
      polygon: '1175,240 1605,255 1620,560 1190,555'
    },
    {
      id: 'meadow',
      layer: 'surface',
      streetId: 'morgue',
      nameVi: 'Thảo Nguyên Meadow',
      nameEn: 'Meadow',
      descVi: 'Khu công viên và ngoại ô Đông Bắc dọc bờ sông, có lối xuống hệ thống Cống Ngầm Meadow nổi tiếng.',
      center: [1865, 455],
      labelPos: [1865, 340],
      fill: 'rgba(38, 62, 66, 0.5)',
      stroke: 'rgba(134, 239, 172, 0.42)',
      polygon: '1605,255 2030,300 2140,460 2090,640 1620,560'
    },

    // --- FOUR CROWNS STREET (6) ---
    {
      id: 'boutique',
      layer: 'surface',
      streetId: 'four_crowns',
      nameVi: 'Khu Boutique',
      nameEn: 'Boutique',
      descVi: 'Phố mua sắm quý tộc phía Tây với các hiệu may thời Victoria, mặt tiền kính và nhiều câu đố Streetscape.',
      center: [485, 875],
      labelPos: [485, 730],
      fill: 'rgba(62, 46, 74, 0.48)',
      stroke: 'rgba(212, 175, 106, 0.44)',
      polygon: '300,690 675,670 690,1045 350,1070 250,890'
    },
    {
      id: 'sentinel',
      layer: 'surface',
      streetId: 'four_crowns',
      nameVi: 'Khu Canh Gác Sentinel',
      nameEn: 'Sentinel',
      descVi: 'Khu doanh trại và tuần tra an ninh thành phố, canh giữ tuyến đường huyết mạch dẫn vào Vòng Xuyến Trung Tâm.',
      center: [865, 780],
      labelPos: [865, 618],
      fill: 'rgba(49, 58, 84, 0.54)',
      stroke: 'rgba(212, 175, 106, 0.44)',
      polygon: '675,575 1045,560 1030,985 690,1000'
    },
    {
      id: 'central_toroid',
      layer: 'surface',
      streetId: 'four_crowns',
      nameVi: 'Vòng Xuyến Trung Tâm',
      nameEn: 'Central Toroid',
      descVi: 'Trái tim giao thông và năng lượng Silverium của High Peers với quảng trường hình xuyến khổng lồ.',
      center: [1255, 785],
      labelPos: [1255, 608],
      fill: 'rgba(56, 62, 92, 0.6)',
      stroke: 'rgba(240, 211, 153, 0.62)',
      polygon: '1045,560 1465,560 1475,1010 1030,985'
    },
    {
      id: 'finance',
      layer: 'surface',
      streetId: 'four_crowns',
      nameVi: 'Khu Tài Chính',
      nameEn: 'Finance Quarter',
      descVi: 'Sàn giao dịch, ngân hàng hoàng gia và các hầm két sắt được bảo vệ nghiêm ngặt nhất Silvernia.',
      center: [1645, 775],
      labelPos: [1645, 618],
      fill: 'rgba(64, 56, 74, 0.52)',
      stroke: 'rgba(212, 175, 106, 0.48)',
      polygon: '1465,560 1815,595 1825,990 1475,1010'
    },
    {
      id: 'first_crown',
      layer: 'surface',
      streetId: 'four_crowns',
      nameVi: 'Đệ Nhất Vương Miện',
      nameEn: 'First Crown',
      descVi: 'Khu dinh thự thượng lưu phía Tây Nam, lưu giữ dấu tích lịch sử của các triều đại Nữ Hoàng Silvernia.',
      center: [770, 1185],
      labelPos: [770, 1055],
      fill: 'rgba(58, 49, 76, 0.5)',
      stroke: 'rgba(212, 175, 106, 0.46)',
      polygon: '490,1055 1030,985 1045,1370 590,1360'
    },
    {
      id: 'umi_branch',
      layer: 'surface',
      streetId: 'four_crowns',
      nameVi: 'Chi Nhánh UMI',
      nameEn: 'UMI Branch Quarter',
      descVi: 'Tổ hợp công nghiệp và kho vận của United Mining Industry — nguồn cơn của nhiều Bưu Kiện Thất Lạc.',
      center: [1310, 1195],
      labelPos: [1310, 1055],
      fill: 'rgba(42, 58, 76, 0.54)',
      stroke: 'rgba(147, 197, 253, 0.48)',
      polygon: '1030,985 1575,1010 1560,1385 1045,1370'
    },

    // --- DAYFAIR WAY (2) ---
    {
      id: 'north_church',
      layer: 'surface',
      streetId: 'dayfair',
      nameVi: 'Khu Giáo Đường Bắc',
      nameEn: 'North Church Quarter',
      descVi: 'Khu thánh đường cổ kính trên Đại lộ Dayfair, nổi tiếng với sự cố Cống Ngầm và các két sắt mật mã.',
      center: [2015, 835],
      labelPos: [2005, 680],
      fill: 'rgba(52, 50, 82, 0.52)',
      stroke: 'rgba(192, 132, 252, 0.45)',
      polygon: '1815,595 2090,640 2225,790 2180,1025 1825,990'
    },
    {
      id: 'south_church',
      layer: 'surface',
      streetId: 'dayfair',
      nameVi: 'Khu Giáo Đường Nam',
      nameEn: 'South Church Quarter',
      descVi: 'Quảng trường tu viện và nghĩa trang cổ phía Đông Nam, ẩn giấu nhiều rương cao cấp và manh mối vụ án.',
      center: [1875, 1210],
      labelPos: [1875, 1075],
      fill: 'rgba(48, 48, 76, 0.52)',
      stroke: 'rgba(212, 175, 106, 0.45)',
      polygon: '1575,1010 2180,1025 2120,1350 1560,1385'
    },

    // --- UNDERGROUND SEWERS (4) ---
    {
      id: 'sewer_bridgehead',
      layer: 'sewer',
      streetId: 'sewer_net',
      nameVi: 'Cống Ngầm Đầu Cầu',
      nameEn: 'Bridgehead Sewer',
      descVi: 'Tuyến cống công nghiệp xả thẳng ra cảng Tây, có cửa sập rỉ sét và kho hàng lậu của băng đảng.',
      center: [560, 560],
      labelPos: [560, 365],
      fill: 'rgba(16, 48, 52, 0.58)',
      stroke: 'rgba(94, 234, 212, 0.52)',
      polygon: '240,320 880,320 880,790 240,790'
    },
    {
      id: 'sewer_meadow',
      layer: 'sewer',
      streetId: 'sewer_net',
      nameVi: 'Cống Ngầm Meadow',
      nameEn: 'Meadow Sewer',
      descVi: 'Mạng lưới hầm ngầm rộng lớn phía Đông Bắc với nhiều phòng khóa cơ học và mỏ tinh thể Silverium.',
      center: [1790, 510],
      labelPos: [1790, 330],
      fill: 'rgba(15, 52, 48, 0.58)',
      stroke: 'rgba(134, 239, 172, 0.52)',
      polygon: '1420,280 2140,280 2140,730 1420,730'
    },
    {
      id: 'sewer_toroid',
      layer: 'sewer',
      streetId: 'sewer_net',
      nameVi: 'Bể Xoáy Trung Tâm',
      nameEn: 'Central Toroid Drain',
      descVi: 'Hầm điều áp tròn nằm ngay bên dưới Vòng Xuyến Trung Tâm, kết nối 4 trục cống chính của Silvernia.',
      center: [1150, 960],
      labelPos: [1150, 745],
      fill: 'rgba(18, 44, 62, 0.62)',
      stroke: 'rgba(110, 231, 245, 0.58)',
      polygon: '820,690 1480,690 1480,1240 820,1240'
    },
    {
      id: 'sewer_north_church',
      layer: 'sewer',
      streetId: 'sewer_net',
      nameVi: 'Hầm Cống Giáo Đường Bắc',
      nameEn: 'North Church Sewer',
      descVi: 'Khu vực xảy ra sự cố ô nhiễm hầm ngầm, chứa thử thách chiến đấu và rương Cao Cấp ẩn sau song sắt.',
      center: [1840, 1080],
      labelPos: [1840, 875],
      fill: 'rgba(32, 36, 62, 0.6)',
      stroke: 'rgba(192, 132, 252, 0.52)',
      polygon: '1520,820 2160,820 2160,1340 1520,1340'
    }
  ];

  // Rich bilingual markers across all 12 surface districts + 4 underground sewers
  const MARKERS = [
    // ================= RIVERSIDE (MORGUE STREET) =================
    {
      id: 'lm-stats',
      layer: 'surface',
      districtId: 'riverside',
      category: 'landmark',
      x: 880, y: 385,
      titleVi: 'Văn Phòng Thám Tử S.T.A.T.S.',
      titleEn: 'S.T.A.T.S. (3 Morgue Street)',
      descVi: 'Trụ sở chính và nơi ở của Thám tử tại số 3 Phố Morgue. Điểm nhận ủy thác, kiểm tra bảng manh mối và nghỉ ngơi.',
      tipVi: 'Quay lại bảng điều tra trong văn phòng sau mỗi chương cốt truyện để mở khóa nhiệm vụ phụ mới.'
    },
    {
      id: 'lm-memoir',
      layer: 'surface',
      districtId: 'riverside',
      category: 'landmark',
      x: 1015, y: 345,
      titleVi: 'Quán Bar Memoir',
      titleEn: 'Memoir Bar (Argos)',
      descVi: 'Quán bar về đêm của Argos trên Phố Morgue — nơi các lời đồn phố thị được chắt lọc thành manh mối giá trị.',
      tipVi: 'Ghé thăm vào khung giờ đêm để nói chuyện với các NPC cung cấp tin đồn khu vực.'
    },
    {
      id: 'lm-voicepipe',
      layer: 'surface',
      districtId: 'riverside',
      category: 'landmark',
      x: 775, y: 455,
      titleVi: 'Quán Cà Phê Voicepipe',
      titleEn: 'Voicepipe Café',
      descVi: 'Điểm tụ họp quen thuộc của thương nhân, thư ký và giới trí thức Silvernia.',
      tipVi: 'Nghe lén các bàn gần cửa sổ để mở khóa manh mối ẩn cho nhiệm vụ thám tử.'
    },
    {
      id: 'cp-riverside',
      layer: 'surface',
      districtId: 'riverside',
      category: 'cognito_pin',
      x: 945, y: 450,
      titleVi: 'Cognito Pin · Vòng Ven Sông',
      titleEn: 'Cognito Pin — Riverside Circuitway',
      descVi: 'Điểm dịch chuyển trung tâm Phố Morgue, kích hoạt giúp hồi đầy 100% HP cho toàn đội hình.',
      tipVi: 'Đây là điểm dịch chuyển tiện nhất để đi về S.T.A.T.S. và Memoir Bar.'
    },
    {
      id: 'lb-riverside-1',
      layer: 'surface',
      districtId: 'riverside',
      category: 'lockbox',
      x: 1095, y: 315,
      titleVi: 'Két Sắt Ven Sông #1',
      titleEn: "Challenger's Lockbox — Riverside Alley",
      descVi: 'Két sắt khóa mã 4 chữ số giấu trong con hẻm sát lan can bờ sông phía Đông Memoir Bar.',
      tipVi: 'Dùng chế độ quét thám tử để đọc các con số vẽ phấn trên tường gạch và biển báo gần đó.'
    },
    {
      id: 'en-riverside-1',
      layer: 'surface',
      districtId: 'riverside',
      category: 'enigma',
      x: 745, y: 365,
      titleVi: 'Chỉnh Đèn Đường Ven Sông',
      titleEn: 'Mini Enigma — Lighting Recalibration',
      descVi: 'Câu đố hiệu chỉnh cụm đèn khí Silverium dọc lối đi ven sông.',
      tipVi: 'Xoay các trụ đèn để toàn bộ mạch sáng chuyển sang màu xanh lam đồng bộ.'
    },
    {
      id: 'ch-riverside-1',
      layer: 'surface',
      districtId: 'riverside',
      category: 'chest_basic',
      x: 840, y: 300,
      titleVi: 'Rương Bậc Thang Bờ Sông',
      titleEn: 'Fine Chest — River Embankment',
      descVi: 'Rương Tinh Xảo nằm dưới gầm cầu thang đá dẫn xuống mép nước phía sau S.T.A.T.S.'
    },
    {
      id: 'lp-riverside-1',
      layer: 'surface',
      districtId: 'riverside',
      category: 'lost_package',
      x: 1120, y: 485,
      titleVi: 'Bưu Kiện UMI · Mái Hiên Phố Morgue',
      titleEn: 'Lost Package — Morgue Eaves',
      descVi: 'Bưu kiện tự vận chuyển của UMI bị kẹt trên mái hiên cửa tiệm đồng hồ.',
      tipVi: 'Mang theo vật phẩm Package Locator để định vị âm thanh vo ve của bưu kiện.'
    },

    // ================= BRIDGEHEAD (MORGUE STREET) =================
    {
      id: 'lm-bh-commercial',
      layer: 'surface',
      districtId: 'bridgehead',
      category: 'landmark',
      x: 470, y: 465,
      titleVi: 'Khu Thương Mại Đầu Cầu',
      titleEn: 'Bridgehead Commercial District',
      descVi: 'Con phố chợ cũ kỹ với nhiều quán rượu bình dân và điểm giao dịch ngầm của khu cảng.'
    },
    {
      id: 'lm-bh-school',
      layer: 'surface',
      districtId: 'bridgehead',
      category: 'landmark',
      x: 565, y: 575,
      titleVi: 'Trường Tiểu Học Đầu Cầu',
      titleEn: 'Bridgehead Primary School',
      descVi: 'Ngôi trường nhỏ hiếm hoi nằm giữa khu ổ chuột công nghiệp, gắn liền với nhiều câu chuyện cư dân.'
    },
    {
      id: 'lm-bh-clocktower',
      layer: 'surface',
      districtId: 'bridgehead',
      category: 'landmark',
      x: 430, y: 375,
      titleVi: 'Tháp Đồng Hồ Đầu Cầu',
      titleEn: 'Bridgehead Clock Tower',
      descVi: 'Ngọn tháp cũ bỏ hoang đóng vai trò điểm quan sát toàn cảnh khu cảng và bến tàu.',
      tipVi: 'Leo lên ban công tầng trên cùng của tháp để tìm rương Cao Cấp ẩn.'
    },
    {
      id: 'lm-bh-docks',
      layer: 'surface',
      districtId: 'bridgehead',
      category: 'landmark',
      x: 280, y: 505,
      titleVi: 'Bến Cảng Công Ty (UMI Docks)',
      titleEn: 'Company Docks',
      descVi: 'Hệ thống cần cẩu và kho bãi ven sông liên quan trực tiếp đến vụ tranh chấp công nghệ của UMI đầu game.'
    },
    {
      id: 'cp-bridgehead',
      layer: 'surface',
      districtId: 'bridgehead',
      category: 'cognito_pin',
      x: 495, y: 530,
      titleVi: 'Cognito Pin · Quảng Trường Đầu Cầu',
      titleEn: 'Cognito Pin — Bridgehead Square',
      descVi: 'Điểm dịch chuyển chính của quận Bridgehead, thuận tiện farm tài nguyên khu bến cảng.'
    },
    {
      id: 'cl-bh-1',
      layer: 'surface',
      districtId: 'bridgehead',
      category: 'chest_luxury',
      x: 410, y: 345,
      titleVi: 'Rương Cao Cấp · Đỉnh Tháp Đồng Hồ',
      titleEn: 'Luxury Chest — Clock Tower Belfry',
      descVi: 'Rương Cao Cấp đặt cạnh bánh răng lớn trên đỉnh Tháp Đồng Hồ.',
      tipVi: 'Sử dụng móc bám / nhảy tường từ giàn giáo phía Tây tháp để leo lên.'
    },
    {
      id: 'en-bh-1',
      layer: 'surface',
      districtId: 'bridgehead',
      category: 'enigma',
      x: 335, y: 595,
      titleVi: 'Mê Cung Tường Bến Cảng',
      titleEn: 'Mini Enigma — Wallborne Maze',
      descVi: 'Bảng mạch mê cung gắn trên vách nhà kho số 4 gần Bến Cảng Công Ty.'
    },
    {
      id: 'se-bridgehead',
      layer: 'surface',
      districtId: 'bridgehead',
      category: 'sewer_entry',
      x: 370, y: 635,
      titleVi: 'Cửa Cống Ngầm Đầu Cầu',
      titleEn: 'Bridgehead Sewer Entrance',
      descVi: 'Nắp cống lớn phía Nam nhà kho UMI dẫn thẳng xuống hệ thống Cống Ngầm Đầu Cầu.',
      tipVi: 'Nhấn nút bên dưới để chuyển ngay sang bản đồ tầng Cống Ngầm!',
      targetLayer: 'sewer',
      targetX: 560,
      targetY: 560
    },
    {
      id: 'sv-bh-1',
      layer: 'surface',
      districtId: 'bridgehead',
      category: 'silverium',
      x: 260, y: 425,
      titleVi: 'Mạch Silverium · Bờ Đê Tây',
      titleEn: 'Silverium Node — West Pier',
      descVi: 'Cụm quặng Silverium kết tinh gần chân cầu cẩu hàng.'
    },

    // ================= FELIX (MORGUE STREET) =================
    {
      id: 'cp-felix',
      layer: 'surface',
      districtId: 'felix',
      category: 'cognito_pin',
      x: 1385, y: 390,
      titleVi: 'Cognito Pin · Đại Lộ Felix',
      titleEn: 'Cognito Pin — Felix Arcade',
      descVi: 'Trạm dịch chuyển trung tâm quận Felix.'
    },
    {
      id: 'en-felix-1',
      layer: 'surface',
      districtId: 'felix',
      category: 'enigma',
      x: 1290, y: 330,
      titleVi: 'Tái Hiện Phố Cổ Felix',
      titleEn: 'Mini Enigma — Streetscape Recreation',
      descVi: 'Câu đố sắp xếp góc nhìn để tái hiện bức tranh phố cổ Victoria trên quảng trường.',
      tipVi: 'Đứng đúng vạch đồng dưới mặt đường rồi xoay camera cho các mảnh hình khớp nhau.'
    },
    {
      id: 'ch-felix-1',
      layer: 'surface',
      districtId: 'felix',
      category: 'chest_basic',
      x: 1490, y: 325,
      titleVi: 'Rương Vườn Thượng Uyển Felix',
      titleEn: 'Fine Chest — Felix Courtyard',
      descVi: 'Rương ẩn sau hàng rào sắt trong sân trong khu nhà cổ.'
    },
    {
      id: 'lp-felix-1',
      layer: 'surface',
      districtId: 'felix',
      category: 'lost_package',
      x: 1525, y: 480,
      titleVi: 'Bưu Kiện UMI · Trạm Đèn Felix',
      titleEn: 'Lost Package — Felix Lamp Post',
      descVi: 'Bưu kiện UMI bay lạc đậu trên nóc bốt điện báo góc Đông Nam quận Felix.'
    },
    {
      id: 'ce-felix-1',
      layer: 'surface',
      districtId: 'felix',
      category: 'case_event',
      x: 1265, y: 485,
      titleVi: 'Hiện Trường Ngõ Kính Vỡ',
      titleEn: 'Investigation — Shattered Glass Alley',
      descVi: 'Sự kiện điều tra ngắn về vụ mất tích tại tiệm chế tác gương.',
      tipVi: 'Quét dấu chân phát sáng quanh bồn hoa để kích hoạt nghi phạm giả dạng.'
    },

    // ================= MEADOW (MORGUE STREET) =================
    {
      id: 'cp-meadow',
      layer: 'surface',
      districtId: 'meadow',
      category: 'cognito_pin',
      x: 1840, y: 425,
      titleVi: 'Cognito Pin · Công Viên Meadow',
      titleEn: 'Cognito Pin — Meadow Pavilion',
      descVi: 'Điểm dịch chuyển đặt cạnh đài phun nước trung tâm Meadow.'
    },
    {
      id: 'se-meadow',
      layer: 'surface',
      districtId: 'meadow',
      category: 'sewer_entry',
      x: 1945, y: 520,
      titleVi: 'Lối Xuống Cống Ngầm Meadow',
      titleEn: 'Meadow Sewer Access',
      descVi: 'Cửa hầm thoát nước lớn nằm dưới chân đồi cỏ phía Đông Meadow.',
      tipVi: 'Chứa nhiều rương ẩn và mạch Silverium mật độ cao bên dưới.',
      targetLayer: 'sewer',
      targetX: 1790,
      targetY: 510
    },
    {
      id: 'lb-meadow-1',
      layer: 'surface',
      districtId: 'meadow',
      category: 'lockbox',
      x: 1735, y: 355,
      titleVi: 'Két Sắt Nhà Kính Meadow',
      titleEn: "Challenger's Lockbox — Meadow Conservatory",
      descVi: 'Két sắt 4 chữ số nằm bên trong nhà kính bỏ hoang phía Bắc Meadow.',
      tipVi: 'Đếm số lượng chậu hoa đặc biệt theo thứ tự màu trên ghi chú ở bàn làm vườn.'
    },
    {
      id: 'cl-meadow-1',
      layer: 'surface',
      districtId: 'meadow',
      category: 'chest_luxury',
      x: 2025, y: 410,
      titleVi: 'Rương Lễ Hội · Mũi Sông Đông',
      titleEn: 'Festive Chest — East River Overlook',
      descVi: 'Rương Lễ Hội được bảo vệ bởi một nhóm quái tinh anh gần chòi vọng cảnh.'
    },
    {
      id: 'sv-meadow-1',
      layer: 'surface',
      districtId: 'meadow',
      category: 'silverium',
      x: 1720, y: 505,
      titleVi: 'Mỏ Silverium · Đồi Cỏ Tây',
      titleEn: 'Silverium Node — Meadow Ridge',
      descVi: 'Cụm tinh thể Silverium lộ thiên dọc sườn đá.'
    },

    // ================= BOUTIQUE (FOUR CROWNS) =================
    {
      id: 'cp-boutique',
      layer: 'surface',
      districtId: 'boutique',
      category: 'cognito_pin',
      x: 495, y: 855,
      titleVi: 'Cognito Pin · Phố Boutique',
      titleEn: 'Cognito Pin — Boutique Promenade',
      descVi: 'Điểm dịch chuyển giữa đại lộ mua sắm thời trang quý tộc.'
    },
    {
      id: 'lm-boutique-1',
      layer: 'surface',
      districtId: 'boutique',
      category: 'landmark',
      x: 410, y: 785,
      titleVi: 'Nhà Hát & Tiệm May Hoàng Gia',
      titleEn: 'Royal Atelier & Salon',
      descVi: 'Trung tâm thời trang cao cấp của giới thượng lưu High Peers.'
    },
    {
      id: 'en-boutique-1',
      layer: 'surface',
      districtId: 'boutique',
      category: 'enigma',
      x: 590, y: 950,
      titleVi: 'Tái Hiện Cửa Kính Boutique',
      titleEn: 'Mini Enigma — Streetscape Recreation',
      descVi: 'Câu đố phối cảnh trước chuỗi cửa hàng trưng bày ma-nơ-canh.'
    },
    {
      id: 'ch-boutique-1',
      layer: 'surface',
      districtId: 'boutique',
      category: 'chest_basic',
      x: 345, y: 955,
      titleVi: 'Rương Ban Công Tiệm Mũ',
      titleEn: 'Basic Chest — Milliner Balcony',
      descVi: 'Rương nằm trên ban công tầng 2, có thể nhảy sang từ mái vòm đối diện.'
    },

    // ================= SENTINEL (FOUR CROWNS) =================
    {
      id: 'cp-sentinel',
      layer: 'surface',
      districtId: 'sentinel',
      category: 'cognito_pin',
      x: 855, y: 760,
      titleVi: 'Cognito Pin · Trạm Gác Sentinel',
      titleEn: 'Cognito Pin — Sentinel Watchpost',
      descVi: 'Điểm dịch chuyển trước cổng doanh trại đội tuần tra.'
    },
    {
      id: 'lm-sentinel-hq',
      layer: 'surface',
      districtId: 'sentinel',
      category: 'landmark',
      x: 805, y: 665,
      titleVi: 'Doanh Trại Đội Tuần Tra Sentinel',
      titleEn: 'Sentinel Garrison',
      descVi: 'Cơ sở huấn luyện và điều phối lực lượng giữ gìn trật tự của thành phố.'
    },
    {
      id: 'en-sentinel-1',
      layer: 'surface',
      districtId: 'sentinel',
      category: 'enigma',
      x: 945, y: 875,
      titleVi: 'Ngắt Lưới Điện Sentinel',
      titleEn: 'Mini Enigma — Grid Shutdown',
      descVi: 'Câu đố ngắt mạch rơ-le bảo mật quanh trạm biến áp Silverium.',
      tipVi: 'Ngắt các nút giao có số dây nối chẵn trước để tránh kích hoạt lại mạch phụ.'
    },
    {
      id: 'ch-sentinel-1',
      layer: 'surface',
      districtId: 'sentinel',
      category: 'chest_basic',
      x: 750, y: 880,
      titleVi: 'Rương Kho Vũ Khí Cũ',
      titleEn: 'Fine Chest — Old Armory Yard',
      descVi: 'Rương Tinh Xảo đặt sau các thùng gỗ ở sân tập phía Tây Nam.'
    },

    // ================= CENTRAL TOROID (FOUR CROWNS) =================
    {
      id: 'lm-toroid-plaza',
      layer: 'surface',
      districtId: 'central_toroid',
      category: 'landmark',
      x: 1250, y: 780,
      titleVi: 'Quảng Trường Vòng Xuyến Trung Tâm',
      titleEn: 'Central Toroid Monument',
      descVi: 'Công trình biểu tượng hình xuyến dẫn truyền năng lượng Silverium tỏa đi khắp 12 quận của Silvernia.',
      tipVi: 'Điểm giao cắt thuận tiện nhất để di chuyển sang mọi hướng trong thành phố.'
    },
    {
      id: 'cp-toroid',
      layer: 'surface',
      districtId: 'central_toroid',
      category: 'cognito_pin',
      x: 1185, y: 720,
      titleVi: 'Cognito Pin · Lõi Vòng Xuyến',
      titleEn: 'Cognito Pin — Central Toroid Core',
      descVi: 'Trạm dịch chuyển trung tâm High Peers.'
    },
    {
      id: 'se-toroid',
      layer: 'surface',
      districtId: 'central_toroid',
      category: 'sewer_entry',
      x: 1335, y: 855,
      titleVi: 'Hầm Kỹ Thuật Bể Xoáy Trung Tâm',
      titleEn: 'Central Toroid Drain Hatch',
      descVi: 'Cửa hầm bảo trì bằng đồng dẫn xuống Bể Xoáy Trung Tâm của hệ thống Cống Ngầm.',
      targetLayer: 'sewer',
      targetX: 1150,
      targetY: 960
    },
    {
      id: 'cl-toroid-1',
      layer: 'surface',
      districtId: 'central_toroid',
      category: 'chest_luxury',
      x: 1295, y: 650,
      titleVi: 'Rương Cao Cấp · Vòm Cầu Vòng Xuyến',
      titleEn: 'Luxury Chest — Toroid Upper Arch',
      descVi: 'Rương Cao Cấp nằm trên nhịp cầu đi bộ tầng cao nhìn xuống quảng trường.'
    },
    {
      id: 'lp-toroid-1',
      layer: 'surface',
      districtId: 'central_toroid',
      category: 'lost_package',
      x: 1125, y: 895,
      titleVi: 'Bưu Kiện UMI · Ga Xe Điện Vòng Xuyến',
      titleEn: 'Lost Package — Toroid Tram Stop',
      descVi: 'Bưu kiện thất lạc nằm trên mái trạm chờ xe điện phía Nam.'
    },

    // ================= FINANCE QUARTER (FOUR CROWNS) =================
    {
      id: 'lm-finance-exchange',
      layer: 'surface',
      districtId: 'finance',
      category: 'landmark',
      x: 1640, y: 740,
      titleVi: 'Sàn Giao Dịch & Ngân Hàng Hoàng Gia',
      titleEn: 'Royal Exchange & Mint',
      descVi: 'Trung tâm tài chính và lưu ký vàng bạc của toàn đô thị Silvernia.'
    },
    {
      id: 'cp-finance',
      layer: 'surface',
      districtId: 'finance',
      category: 'cognito_pin',
      x: 1565, y: 825,
      titleVi: 'Cognito Pin · Phố Ngân Hàng',
      titleEn: 'Cognito Pin — Finance Plaza',
      descVi: 'Điểm dịch chuyển ngay trước bậc thềm Sàn Giao Dịch.'
    },
    {
      id: 'lb-finance-1',
      layer: 'surface',
      districtId: 'finance',
      category: 'lockbox',
      x: 1735, y: 675,
      titleVi: 'Két Sắt Thử Thách · Hầm Giao Dịch',
      titleEn: "Challenger's Lockbox — Exchange Vault Alley",
      descVi: 'Két sắt khóa 4 chữ số đặt tại lối giao hàng sau ngân hàng.',
      tipVi: 'Kiểm tra bảng tỷ giá bạc trên biển đồng cạnh cổng phụ để suy ra 4 chữ số.'
    },
    {
      id: 'en-finance-1',
      layer: 'surface',
      districtId: 'finance',
      category: 'enigma',
      x: 1695, y: 905,
      titleVi: 'Ngắt Lưới Điện Khu Tài Chính',
      titleEn: 'Mini Enigma — Grid Shutdown',
      descVi: 'Hộp cầu dao an ninh gắn sau trụ cột đá hoa cương.'
    },
    {
      id: 'ch-finance-1',
      layer: 'surface',
      districtId: 'finance',
      category: 'chest_basic',
      x: 1550, y: 645,
      titleVi: 'Rương Sân Sau Tiệm Kim Hoàn',
      titleEn: 'Fine Chest — Jeweler Courtyard',
      descVi: 'Rương Tinh Xảo nằm cạnh đài đá nhỏ phía Bắc Khu Tài Chính.'
    },

    // ================= FIRST CROWN (FOUR CROWNS) =================
    {
      id: 'lm-first-crown',
      layer: 'surface',
      districtId: 'first_crown',
      category: 'landmark',
      x: 785, y: 1170,
      titleVi: 'Quảng Trường Đệ Nhất Vương Miện',
      titleEn: 'First Crown Grand Terrace',
      descVi: 'Quảng trường tưởng niệm các đời Nữ Hoàng với tượng đài cẩm thạch trắng.'
    },
    {
      id: 'cp-first-crown',
      layer: 'surface',
      districtId: 'first_crown',
      category: 'cognito_pin',
      x: 880, y: 1110,
      titleVi: 'Cognito Pin · Đệ Nhất Vương Miện',
      titleEn: 'Cognito Pin — First Crown Terrace',
      descVi: 'Điểm dịch chuyển phía Đông Quảng trường Đệ Nhất Vương Miện.'
    },
    {
      id: 'cl-first-crown-1',
      layer: 'surface',
      districtId: 'first_crown',
      category: 'chest_luxury',
      x: 650, y: 1245,
      titleVi: 'Rương Cao Cấp · Vườn Hồng Hoàng Gia',
      titleEn: 'Luxury Chest — Royal Rose Garden',
      descVi: 'Rương Cao Cấp ẩn giữa mê cung hàng rào trong khu vườn biệt thự cổ.',
      tipVi: 'Đi theo lối rẽ phải hai lần từ cổng vòm chính để tới đài đá trung tâm.'
    },
    {
      id: 'en-first-crown-1',
      layer: 'surface',
      districtId: 'first_crown',
      category: 'enigma',
      x: 950, y: 1275,
      titleVi: 'Chỉnh Đèn Vườn Đêm',
      titleEn: 'Mini Enigma — Lighting Recalibration',
      descVi: 'Cụm đèn cổ điển cần đồng bộ lại mạch chiếu sáng.'
    },

    // ================= UMI BRANCH QUARTER (FOUR CROWNS) =================
    {
      id: 'lm-umi-hq',
      layer: 'surface',
      districtId: 'umi_branch',
      category: 'landmark',
      x: 1315, y: 1170,
      titleVi: 'Trụ Sở Chi Nhánh UMI',
      titleEn: 'United Mining Industry Branch HQ',
      descVi: 'Tòa nhà công nghiệp khổng lồ với các ống dẫn Silverium cao áp của tập đoàn UMI.'
    },
    {
      id: 'cp-umi',
      layer: 'surface',
      districtId: 'umi_branch',
      category: 'cognito_pin',
      x: 1215, y: 1115,
      titleVi: 'Cognito Pin · Cổng Chi Nhánh UMI',
      titleEn: 'Cognito Pin — UMI Gate',
      descVi: 'Điểm dịch chuyển đặt ngay trước quảng trường công nghiệp UMI.'
    },
    {
      id: 'lp-umi-1',
      layer: 'surface',
      districtId: 'umi_branch',
      category: 'lost_package',
      x: 1455, y: 1110,
      titleVi: 'Bưu Kiện UMI · Bãi Xếp Hàng',
      titleEn: 'Lost Package — UMI Dispatch Yard',
      descVi: 'Bưu kiện tự bay bị vướng vào khung thép trên nóc kho phân loại.',
      tipVi: 'Dùng Package Locator để xác nhận độ cao chính xác trước khi trèo giàn giáo.'
    },
    {
      id: 'sv-umi-1',
      layer: 'surface',
      districtId: 'umi_branch',
      category: 'silverium',
      x: 1165, y: 1285,
      titleVi: 'Mỏ Silverium Tinh Chế · UMI',
      titleEn: 'Silverium Node — UMI Storage',
      descVi: 'Mạch khoáng Silverium rò rỉ dọc tuyến ống dẫn phía Nam nhà máy.'
    },
    {
      id: 'en-umi-1',
      layer: 'surface',
      districtId: 'umi_branch',
      category: 'enigma',
      x: 1425, y: 1285,
      titleVi: 'Mê Cung Tường Xưởng Cơ Khí',
      titleEn: 'Mini Enigma — Wallborne Maze',
      descVi: 'Bảng mạch mê cung công nghiệp gắn bên hông lò hơi số 2.'
    },

    // ================= NORTH CHURCH QUARTER (DAYFAIR WAY) =================
    {
      id: 'lm-north-church',
      layer: 'surface',
      districtId: 'north_church',
      category: 'landmark',
      x: 2025, y: 805,
      titleVi: 'Thánh Đường Bắc',
      titleEn: 'North Church Cathedral',
      descVi: 'Đại thánh đường mang kiến trúc Gothic-Victoria trên Đại lộ Dayfair.'
    },
    {
      id: 'cp-north-church',
      layer: 'surface',
      districtId: 'north_church',
      category: 'cognito_pin',
      x: 1925, y: 845,
      titleVi: 'Cognito Pin · Quảng Trường Giáo Đường Bắc',
      titleEn: 'Cognito Pin — North Church Square',
      descVi: 'Điểm dịch chuyển chính trên trục Đại lộ Dayfair phía Bắc.'
    },
    {
      id: 'lb-north-church-1',
      layer: 'surface',
      districtId: 'north_church',
      category: 'lockbox',
      x: 2110, y: 745,
      titleVi: 'Két Sắt Tháp Chuông Bắc',
      titleEn: "Challenger's Lockbox — North Belfry",
      descVi: 'Két sắt 4 chữ số đặt trong hốc tường phía sau Thánh Đường Bắc.',
      tipVi: 'Quan sát các ô kính màu và dãy nến trên bàn đá gần hành lang cánh Đông để giải mã.'
    },
    {
      id: 'se-north-church',
      layer: 'surface',
      districtId: 'north_church',
      category: 'sewer_entry',
      x: 1980, y: 940,
      titleVi: 'Cửa Hầm Sự Cố Giáo Đường Bắc',
      titleEn: 'North Church Sewer Entrance',
      descVi: 'Lối xuống khu hầm cống xảy ra sự cố ô nhiễm dưới chân Đại lộ Dayfair.',
      targetLayer: 'sewer',
      targetX: 1840,
      targetY: 1080
    },
    {
      id: 'ce-north-church-1',
      layer: 'surface',
      districtId: 'north_church',
      category: 'case_event',
      x: 1890, y: 715,
      titleVi: 'Vụ Án Tiếng Chuông Nửa Đêm',
      titleEn: 'Investigation — Midnight Chime',
      descVi: 'Manh mối điều tra về âm thanh kỳ lạ phát ra từ tháp chuông lúc nửa đêm.'
    },

    // ================= SOUTH CHURCH QUARTER (DAYFAIR WAY) =================
    {
      id: 'lm-south-church',
      layer: 'surface',
      districtId: 'south_church',
      category: 'landmark',
      x: 1890, y: 1205,
      titleVi: 'Tu Viện & Quảng Trường Nam',
      titleEn: 'South Church Abbey',
      descVi: 'Khu tu viện trầm mặc cuối Đại lộ Dayfair, xung quanh có nhiều bia đá cổ.'
    },
    {
      id: 'cp-south-church',
      layer: 'surface',
      districtId: 'south_church',
      category: 'cognito_pin',
      x: 1755, y: 1145,
      titleVi: 'Cognito Pin · Đại Lộ Dayfair Nam',
      titleEn: 'Cognito Pin — South Dayfair',
      descVi: 'Điểm dịch chuyển phía Nam Đại lộ Dayfair.'
    },
    {
      id: 'lb-south-church-1',
      layer: 'surface',
      districtId: 'south_church',
      category: 'lockbox',
      x: 2030, y: 1165,
      titleVi: 'Két Sắt Hành Lang Tu Viện Nam',
      titleEn: "Challenger's Lockbox — South Cloister",
      descVi: 'Két sắt khóa 4 số giấu sau hàng cột đá ở hành lang phía Đông tu viện.',
      tipVi: 'Đọc bốn tấm bia khắc chữ La Mã theo chiều kim đồng hồ trong sân tu viện.'
    },
    {
      id: 'cl-south-church-1',
      layer: 'surface',
      districtId: 'south_church',
      category: 'chest_luxury',
      x: 1720, y: 1300,
      titleVi: 'Rương Cao Cấp · Hầm Mộ Cổ',
      titleEn: 'Luxury Chest — Old Crypt Terrace',
      descVi: 'Rương Cao Cấp mở khóa sau khi hoàn thành câu đố ánh sáng gần sân nghĩa trang.'
    },
    {
      id: 'lp-south-church-1',
      layer: 'surface',
      districtId: 'south_church',
      category: 'lost_package',
      x: 1995, y: 1295,
      titleVi: 'Bưu Kiện UMI · Mái Vòm Tu Viện',
      titleEn: 'Lost Package — Abbey Spire',
      descVi: 'Bưu kiện UMI kẹt trên gờ đá tầng mái hành lang Nam.'
    },

    // ================= UNDERGROUND SEWER LAYER =================
    {
      id: 'sw-cp-bh',
      layer: 'sewer',
      districtId: 'sewer_bridgehead',
      category: 'cognito_pin',
      x: 495, y: 520,
      titleVi: 'Cognito Pin · Trạm Bơm Đầu Cầu',
      titleEn: 'Cognito Pin — Bridgehead Pump Station',
      descVi: 'Điểm dịch chuyển dưới lòng đất khu Cống Ngầm Đầu Cầu.'
    },
    {
      id: 'sw-exit-bh',
      layer: 'sewer',
      districtId: 'sewer_bridgehead',
      category: 'sewer_entry',
      x: 375, y: 445,
      titleVi: 'Thang Lên Mặt Đất · Đầu Cầu',
      titleEn: 'Exit to Bridgehead Surface',
      descVi: 'Thang sắt dẫn ngược lên khu Bến Cảng quận Bridgehead.',
      targetLayer: 'surface',
      targetX: 370,
      targetY: 635
    },
    {
      id: 'sw-cl-bh',
      layer: 'sewer',
      districtId: 'sewer_bridgehead',
      category: 'chest_luxury',
      x: 695, y: 650,
      titleVi: 'Rương Hàng Lậu Cống Tây',
      titleEn: 'Luxury Chest — Smuggler Stash',
      descVi: 'Kho rương ẩn sau van xả nước số 3, cần xoay bánh răng để hạ mực nước.'
    },
    {
      id: 'sw-ce-bh',
      layer: 'sewer',
      districtId: 'sewer_bridgehead',
      category: 'case_event',
      x: 645, y: 425,
      titleVi: 'Điểm Ô Nhiễm Cống Đầu Cầu',
      titleEn: 'Contamination Clearance — West Drain',
      descVi: 'Khu vực tích tụ độc tố Silverium, dọn sạch quái biến dị để mở khóa đường tắt.'
    },

    {
      id: 'sw-cp-meadow',
      layer: 'sewer',
      districtId: 'sewer_meadow',
      category: 'cognito_pin',
      x: 1750, y: 485,
      titleVi: 'Cognito Pin · Giao Lộ Cống Meadow',
      titleEn: 'Cognito Pin — Meadow Sewer Junction',
      descVi: 'Điểm dịch chuyển chính trong Cống Ngầm Meadow.'
    },
    {
      id: 'sw-exit-meadow',
      layer: 'sewer',
      districtId: 'sewer_meadow',
      category: 'sewer_entry',
      x: 1895, y: 395,
      titleVi: 'Thang Lên Mặt Đất · Meadow',
      titleEn: 'Exit to Meadow Surface',
      descVi: 'Lối thoát dẫn thẳng về đồi cỏ phía Đông quận Meadow.',
      targetLayer: 'surface',
      targetX: 1945,
      targetY: 520
    },
    {
      id: 'sw-sv-meadow',
      layer: 'sewer',
      districtId: 'sewer_meadow',
      category: 'silverium',
      x: 1580, y: 390,
      titleVi: 'Mạch Silverium Ngầm · Meadow',
      titleEn: 'Silverium Cluster — Meadow Cistern',
      descVi: 'Cụm khoáng chất giàu năng lượng phát sáng xanh lam trong bể chứa ngầm.'
    },
    {
      id: 'sw-en-meadow',
      layer: 'sewer',
      districtId: 'sewer_meadow',
      category: 'enigma',
      x: 1975, y: 590,
      titleVi: 'Ngắt Lưới Điện Bể Chứa Meadow',
      titleEn: 'Mini Enigma — Cistern Grid Shutdown',
      descVi: 'Giải mạch điện ngầm để mở cánh cửa sắt dẫn tới rương ẩn.'
    },

    {
      id: 'sw-cp-toroid',
      layer: 'sewer',
      districtId: 'sewer_toroid',
      category: 'cognito_pin',
      x: 1150, y: 945,
      titleVi: 'Cognito Pin · Lõi Bể Xoáy',
      titleEn: 'Cognito Pin — Central Toroid Drain',
      descVi: 'Trạm dịch chuyển trung tâm mạng lưới ngầm, kết nối bốn tuyến cống.'
    },
    {
      id: 'sw-exit-toroid',
      layer: 'sewer',
      districtId: 'sewer_toroid',
      category: 'sewer_entry',
      x: 1030, y: 840,
      titleVi: 'Thang Lên Mặt Đất · Vòng Xuyến',
      titleEn: 'Exit to Central Toroid Surface',
      descVi: 'Hầm bảo trì đưa bạn trở lại Quảng trường Vòng Xuyến Trung Tâm.',
      targetLayer: 'surface',
      targetX: 1335,
      targetY: 855
    },
    {
      id: 'sw-lb-toroid',
      layer: 'sewer',
      districtId: 'sewer_toroid',
      category: 'lockbox',
      x: 1295, y: 1090,
      titleVi: 'Két Sắt Kỹ Sư Ngầm',
      titleEn: "Challenger's Lockbox — Engineer's Vault",
      descVi: 'Két sắt đặt trong phòng điều khiển áp suất dưới đáy Bể Xoáy.',
      tipVi: 'Ghi nhớ thứ tự 4 đồng hồ đo áp suất dọc hành lang vòng tròn.'
    },
    {
      id: 'sw-sv-toroid',
      layer: 'sewer',
      districtId: 'sewer_toroid',
      category: 'silverium',
      x: 960, y: 1085,
      titleVi: 'Mỏ Silverium Áp Suất Cao',
      titleEn: 'Silverium Node — Toroid Conduit',
      descVi: 'Tinh thể Silverium kết tinh dọc đường ống dẫn chính.'
    },

    {
      id: 'sw-cp-nc',
      layer: 'sewer',
      districtId: 'sewer_north_church',
      category: 'cognito_pin',
      x: 1795, y: 1035,
      titleVi: 'Cognito Pin · Hầm Giáo Đường Bắc',
      titleEn: 'Cognito Pin — North Church Catacombs',
      descVi: 'Điểm dịch chuyển phía dưới Khu Giáo Đường Bắc.'
    },
    {
      id: 'sw-exit-nc',
      layer: 'sewer',
      districtId: 'sewer_north_church',
      category: 'sewer_entry',
      x: 1690, y: 940,
      titleVi: 'Thang Lên Mặt Đất · Giáo Đường Bắc',
      titleEn: 'Exit to North Church Surface',
      descVi: 'Lối lên Đại lộ Dayfair trước Thánh Đường Bắc.',
      targetLayer: 'surface',
      targetX: 1980,
      targetY: 940
    },
    {
      id: 'sw-ce-nc',
      layer: 'sewer',
      districtId: 'sewer_north_church',
      category: 'case_event',
      x: 1965, y: 1140,
      titleVi: 'Sự Cố Ô Nhiễm Giáo Đường Bắc',
      titleEn: 'North Church Sewer Incident',
      descVi: 'Ổ ô nhiễm ngầm quy mô lớn dưới lòng thánh đường, phần thưởng gồm nguyên liệu nâng cấp hiếm.',
      tipVi: 'Chuẩn bị đội hình quick-swap có kỹ năng phá khiên trước khi kích hoạt sự cố.'
    },
    {
      id: 'sw-cl-nc',
      layer: 'sewer',
      districtId: 'sewer_north_church',
      category: 'chest_luxury',
      x: 2020, y: 960,
      titleVi: 'Rương Cao Cấp · Hầm Kín Giáo Đường',
      titleEn: 'Luxury Chest — Sealed Catacomb Chamber',
      descVi: 'Rương Cao Cấp mở khóa ngay sau khi thanh tẩy ổ ô nhiễm Giáo Đường Bắc.'
    }
  ];

  return { MAP_SIZE, CATEGORIES, STREETS, DISTRICTS, MARKERS };
})();
