import { Trip, EatSpot } from '@/types/travel';

export const sampleTrip: Trip = {
  id: 'trip-sg-bkk-2026',
  name: 'Singapore & Bangkok 2026',
  description: '11 ngày khám phá hai thành phố sôi động nhất Đông Nam Á — Lion City và Thành phố Thiên thần',
  startDate: '2026-06-16',
  endDate: '2026-06-28',
  destinations: [
    {
      id: 'dest-singapore',
      name: 'Singapore',
      country: 'Singapore',
      flag: '🇸🇬',
      coordinates: [1.3521, 103.8198],
      arrivalDate: '2026-06-17',
      departureDate: '2026-06-23',
      notes: 'Lion City — nơi giao thoa 4 nền văn hoá trong một đô thị siêu sạch. Đừng bỏ lỡ Hawker Centre và Gardens by the Bay về đêm. Thẻ EZ-Link mua ở sân bay để đi MRT tiện nhất.',
      activities: [
        { id: 'a1', name: 'Gardens by the Bay về đêm', description: 'Ngày 1 · Supertree Grove — rừng cây thép cao 25–50m, tích điện mặt trời ban ngày để thắp sáng ban đêm. Show Garden Rhapsody lúc 19:45 & 20:45 miễn phí. Flower Dome và Cloud Forest (có phí) là hai vườn kính điều hoà khổng lồ — bên trong như lạc vào thế giới khác. Toàn bộ khu xây trên vùng đất lấn biển, biểu tượng tầm nhìn "City in a Garden" của Singapore', time: '19:30', done: false, category: 'sightseeing', coordinates: [1.2816, 103.8636], ticket: { price: '~53 SGD', bookOnline: true, url: 'https://www.gardensbythebay.com.sg/en/tickets.html', note: 'Vé combo Flower Dome + Cloud Forest. Supertree Grove & show Garden Rhapsody miễn phí' }, images: ['/images/a1-1.jpg', '/images/a1-2.jpg', '/images/a1-3.jpg'] },
        { id: 'a2', name: 'National Gallery Singapore', description: 'Ngày 2 · Toà án Tối cao (1939) và City Hall (1929) cũ — chính tại City Hall này Nhật Bản ký đầu hàng năm 1945, kết thúc WWII ở Đông Nam Á. Hai toà nhà nối liền nhau thành bảo tàng nghệ thuật ĐNA lớn nhất thế giới: 10.000 tác phẩm từ thế kỷ 19 đến nay. Lên rooftop bar Aura (tầng 5) ngắm view Marina Bay', time: '10:00', done: false, category: 'culture', coordinates: [1.2897, 103.8514], images: ['/images/a2-1.jpg', '/images/a2-2.jpg'] },
        { id: 'a3', name: 'Tiong Bahru', description: 'Ngày 3 · Khu dân cư công cộng đầu tiên của Singapore (1936), kiến trúc Art Deco thuộc địa Anh với ban công cong và cầu thang xoắn đặc trưng. Dạo quanh các con phố nhỏ, ghé BooksActually (hiệu sách độc lập huyền thoại), Tiong Bahru Bakery, và chợ ướt truyền thống buổi sáng. Sáng Chủ Nhật có "Bird Corner" — ông già mang lồng chim ra cafe hát thi', time: '10:00', done: false, category: 'culture', coordinates: [1.2860, 103.8270], images: ['/images/a3-1.jpg', '/images/a3-2.jpg'] },
        { id: 'a4', name: 'Chinatown & Maxwell Food Centre', description: 'Ngày 4 · Khu người Hoa từ 1820s theo quy hoạch sắc tộc của Raffles. Ghé Sri Mariamman Temple (đền Hindu cổ nhất SG, 1827), Buddha Tooth Relic Temple (xá lợi Phật, kiến trúc Tang Dynasty), và Chinatown Heritage Centre để hiểu cuộc sống người Hoa di cư. Ăn trưa tại Maxwell Food Centre ngay cạnh — Tian Tian Chicken Rice (sạp 10-11) là huyền thoại', time: '11:30', done: false, category: 'culture', coordinates: [1.2800, 103.8445], images: ['/images/a4-1.jpg', '/images/a4-2.jpg', '/images/a4-3.jpg'] },
        { id: 'a5', name: 'Sentosa Island', description: 'Ngày 4 · Nguyên là pháo đài quân sự Anh bảo vệ cảng Singapore — Fort Siloso (miễn phí, còn nguyên hầm pháo) cho thấy tại sao SG thất thủ 1942. Nay là đảo giải trí: Universal Studios (mua vé online sớm), S.E.A. Aquarium, bãi biển Siloso & Palawan miễn phí. Cable car từ VivoCity view toàn cảng biển. Tối xem Wings of Time — show pháo nước và ánh sáng ngoài trời', time: '10:00', done: false, category: 'adventure', coordinates: [1.2494, 103.8303], ticket: { price: 'Universal ~83 SGD · Aquarium ~44 SGD', bookOnline: true, url: 'https://www.rwsentosa.com/en/attractions', note: 'Bãi biển Siloso/Palawan & Fort Siloso miễn phí. Cable car tính phí riêng' }, images: ['/images/a5-1.jpg', '/images/a5-2.jpg', '/images/a5-3.jpg'] },
        { id: 'a6', name: 'Arab Street & Haji Lane', description: 'Ngày 5 · Kampong Glam — khu người Malay và thương nhân Ả Rập từ 1822, một trong bốn khu dân tộc Raffles phân định. Sultan Mosque (1928, mái vàng lộng lẫy) là thánh đường quan trọng nhất SG — vào miễn phí, mặc kín. Ăn murtabak tại Zam Zam (từ 1908, hơn 100 năm tuổi) hoặc nasi padang tại Hjh Maimunah. Haji Lane — con hẻm hẹp đầy street art và boutique độc lập, cà phê vintage, tiệm vintage cloth', time: '10:00', done: false, category: 'sightseeing', coordinates: [1.3010, 103.8590], images: ['/images/a6-1.jpg', '/images/a6-2.jpg'] },
        { id: 'a7', name: 'Henderson Waves & Southern Ridges', description: 'Ngày 4 · Cây cầu đi bộ uốn lượn như sóng biển cao nhất SG (36m), bằng thép và gỗ ipê Brasil — 9 "vỏ sò" dọc cầu là chỗ ngồi nghỉ có mái che. Nối Mount Faber Park với Telok Blangah Hill trong hành trình Southern Ridges 9km xuyên tán rừng đô thị miễn phí. Hoàng hôn nhìn ra cảng Keppel và bán đảo Sentosa cực đẹp', time: '17:30', done: false, category: 'sightseeing', coordinates: [1.2758, 103.8085], images: ['/images/a7-1.jpg', '/images/a7-2.jpg'] },
        { id: 'a8', name: 'Orchard Road', description: 'Ngày 5 · Đại lộ mua sắm 2.2km — xưa là vườn gia vị, đồn điền nhục đậu khấu và hồ tiêu thế kỷ 19. ION Orchard (4 tầng hầm, food hall), Ngee Ann City (Takashimaya), 313@Somerset. Rẽ vào Emerald Hill (đi bộ 5 phút từ Orchard MRT) để ngắm dãy shophouse Peranakan từ đầu 1900s — tương phản hoàn hảo với kính thép mall hiện đại bên ngoài', time: '14:00', done: false, category: 'shopping', coordinates: [1.3048, 103.8318], images: ['/images/a8-1.jpg', '/images/a8-2.jpg'] },
        { id: 'a9', name: 'Clarke Quay & Boat Quay', description: 'Ngày 2 · Clarke Quay — kho hàng thuộc địa (godown) dọc sông từ thời Raffles 1819, nay thành khu bar-nhà hàng sôi động nhất SG về đêm. Boat Quay là trái tim thương mại từ thập niên 1840s, shophouse mặt sông còn nguyên. Đi bumboat dọc Singapore River hoặc ngồi ngoài trời ngắm cầu Cavenagh (cầu dây cáp cổ nhất SG, 1870). Ghé Jumbo Seafood ăn chili crab', time: '18:00', done: false, category: 'other', coordinates: [1.2903, 103.8463], images: ['/images/a9-1.jpg', '/images/a9-2.jpg'] },
        { id: 'a10', name: 'Joo Chiat & Katong', description: 'Ngày 6 · Trung tâm văn hoá Peranakan (người Hoa Baba-Nyonya gốc Eo biển, lai Malay qua nhiều thế hệ). Shophouse pastel 1920s-30s bảo tồn nguyên vẹn — mỗi nhà là tác phẩm nghệ thuật khảm sứ và chạm gỗ. Ăn Katong Laksa tại 328 (nước cốt dừa béo, bún cắt nhỏ ăn bằng thìa). Ghé Kim Choo Kueh Chang mua bánh Nyonya truyền thống. Kết thúc bằng đi bộ East Coast Park sát biển', time: '10:30', done: false, category: 'culture', coordinates: [1.3063, 103.9022], images: ['/images/a10-1.jpg', '/images/a10-2.jpg'] },
      ],
      foods: [
        { id: 'f1', name: 'Hainanese Chicken Rice', description: 'Cơm gà Hải Nam — quốc hồn ẩm thực Singapore', restaurant: 'Tian Tian Chicken Rice - Maxwell Food Centre', tried: false },
        { id: 'f2', name: 'Chili Crab', description: 'Cua sốt ớt cà chua — must-eat khi ở SG, ăn kèm bánh mì chiên', restaurant: 'Jumbo Seafood - Clarke Quay', tried: false },
        { id: 'f3', name: 'Laksa', description: 'Bún cốt dừa cay đặc trưng Peranakan', restaurant: '328 Katong Laksa - East Coast Road', tried: false },
        { id: 'f4', name: 'Kaya Toast + Soft Boiled Egg', description: 'Bộ ba kinh điển bữa sáng SG: bánh mì bơ kaya, trứng nửa chín, cà phê kopi', restaurant: 'Ya Kun Kaya Toast', tried: false },
        { id: 'f5', name: 'Char Kway Teow', description: 'Hủ tiếu xào than nổi tiếng SG, ngon nhất phải có hàu tươi', restaurant: 'Hill Street Char Kway Teow', tried: false },
        { id: 'f6', name: 'Bak Kut Teh', description: 'Xương heo hầm thuốc bắc — ăn sáng sớm với cơm trắng', restaurant: 'Song Fa Bak Kut Teh - New Bridge Road', tried: false },
        { id: 'f7', name: 'Roti Prata', description: 'Bánh roti Ấn độ giòn tan ăn với cà ri', restaurant: 'The Roti Prata House - Upper Thomson', tried: false },
        { id: 'f8', name: 'Ice Kachang / Cendol', description: 'Đá bào ngọt đặc trưng Đông Nam Á, giải nhiệt hoàn hảo', tried: false },
        { id: 'f9', name: 'Durian (nếu dũng cảm!)', description: 'Sầu riêng Musang King Malaysia — thử ít nhất 1 lần', restaurant: 'Chinatown Durian Stalls', tried: false },
      ],
    },
    {
      id: 'dest-bangkok',
      name: 'Bangkok',
      country: 'Thái Lan',
      flag: '🇹🇭',
      coordinates: [13.7563, 100.5018],
      arrivalDate: '2026-06-23',
      departureDate: '2026-06-28',
      notes: 'Krung Thep — Thành phố Thiên thần. Dùng eSIM Goflex để tiết kiệm chi phí data. Di chuyển bằng Grab hoặc Bolt — rẻ và tiện nhất. BTS Skytrain & MRT Metro phủ hầu hết khu vực trung tâm. Tránh tuk-tuk gần Grand Palace vì hay chặt chém khách du lịch. Mặc áo kín tay khi vào chùa.',
      activities: [
        // Ngày 1 (23/6) — Bangkok hiện đại & sôi động
        { id: 'a11', name: 'Siam Square', description: 'Ngày 1 · Trung tâm văn hoá giới trẻ BKK ngay trước Đại học Chulalongkorn (danh giá nhất Thái Lan). Siam Square Soi 5 & 6 đầy cửa hàng local brand, anime, K-pop, streetwear Thái. Street food ngay trên vỉa hè — mango sticky rice, bánh trứng nướng kaya, cơm xào. Đây cũng là nút trung chuyển BTS Skytrain trung tâm nhất Bangkok', time: '11:00', done: false, category: 'shopping', coordinates: [13.7463, 100.5347], images: ['/images/a11-1.jpg', '/images/a11-2.jpg'] },
        { id: 'a12', name: 'Siam Paragon', description: 'Ngày 1 · Mall cao cấp mở năm 2005, tầng B1 có SEA LIFE Bangkok Ocean World (thủy cung lớn nhất ĐNA — mua vé online rẻ hơn 30%). Gourmet Market tầng B cho đồ ăn vặt Thái và hàng nhập. Tầng 5 có rạp IMAX lớn nhất Thái. Nối thẳng BTS Siam — đi mưa không ướt', time: '13:00', done: false, category: 'shopping', coordinates: [13.7463, 100.5341], ticket: { price: '~1.090 THB', bookOnline: true, url: 'https://www.sealifebangkok.com/', note: 'Vé SEA LIFE Bangkok Ocean World — đặt online rẻ hơn ~30%. Vào mall miễn phí' }, images: ['/images/a12-1.jpg', '/images/a12-2.jpg'] },
        { id: 'a13', name: 'CentralWorld', description: 'Ngày 1 · Một trong những mall lớn nhất ĐNA (~500 shop, 8 tầng). Bị đốt một phần trong biểu tình Áo Đỏ 2010, nay đã xây lại hoàn toàn. Tầng 7-8 có nhà hàng view đẹp và bar ngoài trời. Nối BTS Chit Lom qua sky bridge — rẽ sang Erawan Shrine (thần 4 mặt Brahma) ngay bên cạnh, cầu tài lộc nổi tiếng nhất Bangkok', time: '15:00', done: false, category: 'shopping', coordinates: [13.7468, 100.5392], images: ['/images/a13-1.jpg', '/images/a13-2.jpg'] },
        { id: 'a14', name: 'Chinatown Yaowarat về đêm', description: 'Ngày 1 · Một trong những khu Chinatown lâu đời nhất thế giới, hình thành cuối thế kỷ 18 khi Bangkok mới lập kinh đô. Đèn neon vàng rực dọc Yaowarat Road, tiệm vàng chen chúc tiệm ăn. Thử: hải sản tươi nướng tại T&K Seafood, cháo ếch Jok Prince, bánh trứng nướng đường phố. Ghé Wat Traimit xem tượng Phật vàng nguyên khối 5.5 tấn', time: '19:00', done: false, category: 'culture', coordinates: [13.7398, 100.5136], images: ['/images/a14-1.jpg', '/images/a14-2.jpg'] },
        // Ngày 2 (24/6) — Khám phá văn hoá - lịch sử
        { id: 'a15', name: 'Grand Palace & Wat Phra Kaew', description: 'Ngày 2 · Xây năm 1782 khi Bangkok trở thành kinh đô sau sự sụp đổ của Ayutthaya. Wat Phra Kaew thờ Phật Ngọc (thực chất là ngọc bích) — linh vật thiêng liêng nhất Thái Lan, chỉ nhà vua mới được thay áo cho tượng (3 lần/năm). Mặc áo che vai và quần dài, cổng có cho thuê sarong. Mua vé 500 THB tại cổng chính — đến sớm trước 8h để tránh đông', time: '08:00', done: false, category: 'culture', coordinates: [13.7500, 100.4914], ticket: { price: '500 THB', note: 'Mua tại cổng chính, đã gồm Wat Phra Kaew. Có cho thuê sarong che vai/chân' }, images: ['/images/a15-1.jpg', '/images/a15-2.jpg', '/images/a15-3.jpg'] },
        { id: 'a16', name: 'Wat Pho (Phật nằm)', description: 'Ngày 2 · Ngôi chùa cổ nhất và lớn nhất Bangkok, có trước cả khi thành phố được lập (thế kỷ 17). Phật Nằm dài 46m, cao 15m, bàn chân khảm xà cừ 108 dấu hiệu cát tường. Đây cũng là "đại học đầu tiên của Thái Lan" — nơi lưu giữ và truyền dạy y học cổ truyền, thiên văn, thơ ca. Nhất định thử massage Thái tại trường massage ngay trong chùa (260 THB/30 phút)', time: '10:30', done: false, category: 'culture', coordinates: [13.7466, 100.4927], ticket: { price: '300 THB', note: 'Vé vào đã gồm 1 chai nước. Massage Thái 260 THB/30 phút tính riêng' }, images: ['/images/a16-1.jpg', '/images/a16-2.jpg'] },
        { id: 'a17', name: 'Wat Arun — Temple of Dawn', description: 'Ngày 2 · Được đặt theo Aruna — thần Bình Minh Hindu. Xây từ thời Ayutthaya, hoàn thiện dưới Rama II và III. Tháp prang trung tâm cao 67m, toàn thân khảm mảnh gốm sứ Trung Hoa — nhìn gần mới thấy hết sự tinh xảo. Đừng vào từ phía bờ đông — qua sông bằng phà 5 THB từ Tha Tien Pier để có góc nhìn đẹp nhất. Hoàng hôn và chiếu đèn ban đêm rực rỡ nhất', time: '16:00', done: false, category: 'sightseeing', coordinates: [13.7436, 100.4886], ticket: { price: '100 THB', note: 'Thêm phà qua sông 5 THB từ Tha Tien Pier' }, images: ['/images/a17-1.jpg', '/images/a17-2.jpg'] },
        { id: 'a18', name: 'ICONSIAM Shopping Mall', description: 'Ngày 2 · Siêu mall 525.000m² khai trương 2018 bên sông Chao Phraya. SookSiam (tầng B) — chợ nổi indoor tái hiện đặc sản 77 tỉnh thành Thái Lan: đồ thủ công, ẩm thực vùng miền, trình diễn văn hoá. Đi thuyền miễn phí từ bến BTS Saphan Taksin (10 phút). Dạo bờ sông ngoài trời ngắm Wat Arun phía đối diện về đêm', time: '18:30', done: false, category: 'shopping', coordinates: [13.7231, 100.5100], images: ['/images/a18-1.jpg', '/images/a18-2.jpg'] },
        // Ngày 3 (25/6) — Bangkok sáng tạo & ven sông
        { id: 'a19', name: 'Song Wat Road', description: 'Ngày 3 · Con phố thương mại cổ nhất Bangkok, từng là trung tâm buôn bán của thương nhân Hoa Kiều từ thế kỷ 18. Kho hàng cũ (warehouse) được cải tạo thành không gian sáng tạo: Warehouse 30 (phức hợp nghệ thuật trong kho WWII), Lhong 1919 (thương điếm và đền thờ Trung Hoa phục dựng từ 1850s). Cà phê, gallery, concept store ẩn trong những con hẻm sâu', time: '10:00', done: false, category: 'culture', coordinates: [13.7367, 100.5108], images: ['/images/a19-1.jpg', '/images/a19-2.jpg'] },
        { id: 'a20', name: 'Mahanakhon Skywalk', description: 'Ngày 3 · Toà nhà cao nhất Thái Lan (314m), thiết kế bởi kiến trúc sư Đức Ole Scheeren — mặt ngoài "pixel" bị cắt xẻ như đang xây dở là chủ ý nghệ thuật. Tầng 74-78: sàn kính trong suốt nhìn thẳng xuống đường phố 300m bên dưới — không dành cho người sợ độ cao. Tầng G: nhà hàng của celebrity chef. Vé ~880 THB, đặt online tiết kiệm hơn', time: '15:00', done: false, category: 'sightseeing', coordinates: [13.7220, 100.5289], ticket: { price: '~880 THB', bookOnline: true, url: 'https://kingpowermahanakhon.co.th/skywalk/', note: 'Đặt online rẻ hơn giá quầy' }, images: ['/images/a20-1.jpg', '/images/a20-2.jpg'] },
        { id: 'a21', name: 'Khám phá ven sông Chao Phraya', description: 'Ngày 3 · Chao Phraya nghĩa là "Đại Vương" — con sông huyết mạch nuôi Bangkok hàng thế kỷ. Đi thuyền express (cờ cam = nhanh, 15 THB) dọc sông ghé các pier lịch sử: Tha Chang (gần Grand Palace), Tha Tien (gần Wat Pho), Pak Klong Talad (chợ hoa 24/7). Các cộng đồng ven sông — nhà nổi, xưởng thủ công, đền nhỏ — là Bangkok ít du khách nhất', time: '17:00', done: false, category: 'sightseeing', coordinates: [13.7284, 100.5038], images: ['/images/a21-1.jpg', '/images/a21-2.jpg'] },
        { id: 'a22', name: 'Du thuyền sông Chao Phraya buổi tối', description: 'Ngày 3 · Dinner cruise (Chao Phraya Princess, Wan Fah ~1.200 THB) hoặc đơn giản hơn là bắt thuyền tourist boat (cờ xanh dương) buổi tối ngắm cảnh. Hai bờ sông rực sáng: Wat Arun phản chiếu xuống nước, cầu Rama VIII (cáp treo bất đối xứng, 2002) và Cầu Taksin lung linh. Đặt bàn trên thuyền có nắp kính để tránh muỗi', time: '19:30', done: false, category: 'adventure', coordinates: [13.7336, 100.4997], ticket: { price: '~1.200 THB', bookOnline: true, note: 'Dinner cruise (Chao Phraya Princess / Wan Fah) — nên đặt bàn trước' }, images: ['/images/a22-1.jpg', '/images/a22-2.jpg'] },
        // Ngày 4 (26/6) — Cổ đô Ayutthaya (day trip)
        { id: 'a23', name: 'Wat Mahathat Ayutthaya', description: 'Ngày 4 · Ayutthaya là kinh đô Vương quốc Xiêm 417 năm (1350–1767), bị quân Miến Điện phá huỷ hoàn toàn năm 1767. Wat Mahathat từng là trung tâm Phật giáo quan trọng nhất. Đầu Phật trong rễ cây bồ đề — nguồn gốc bí ẩn (có thể bị vùi lấp để bảo vệ khi thành thất thủ). Di sản UNESCO 1991. Đến sớm lúc sáng để có ánh sáng đẹp và ít người', time: '09:00', done: false, category: 'culture', coordinates: [14.3557, 100.5636], ticket: { price: '50 THB', note: 'Có vé combo 220 THB cho 6 đền chính ở Ayutthaya' }, images: ['/images/a23-1.jpg', '/images/a23-2.jpg'] },
        { id: 'a24', name: 'Wat Chaiwatthanaram', description: 'Ngày 4 · Xây năm 1630 bởi Vua Prasat Thong để tưởng nhớ mẹ, lấy cảm hứng từ Angkor Wat — tháp prang trung tâm tượng trưng núi Meru, 8 tháp vệ tinh là 8 tầng địa ngục Phật giáo. Nằm ngoài đảo chính, phải đi tuk-tuk hoặc thuê xe đạp. Ánh nắng chiều đổ vàng lên đá sa thạch đỏ — giờ vàng chụp ảnh đẹp nhất trong tất cả di tích Ayutthaya', time: '11:00', done: false, category: 'culture', coordinates: [14.3397, 100.5493], ticket: { price: '50 THB' }, images: ['/images/a24-1.jpg', '/images/a24-2.jpg'] },
        { id: 'a25', name: 'Wat Phra Si Sanpetch', description: 'Ngày 4 · Chùa hoàng gia quan trọng nhất Ayutthaya, dành riêng cho hoàng tộc — dân thường không được vào thời phong kiến. Ba tháp chedi chuẩn xác theo phong cách Ayutthaya chứa xá lợi ba vị vua. Từng có tượng Phật đứng vàng ròng cao 16m (Phra Si Sanpetch) — bị quân Miến nấu chảy lấy vàng năm 1767. Các tháp còn sót lại là minh chứng cho sự tàn phá', time: '12:30', done: false, category: 'culture', coordinates: [14.3561, 100.5617], ticket: { price: '50 THB' }, images: ['/images/a25-1.jpg', '/images/a25-2.jpg'] },
        // Ngày 5 (27/6) — Mua sắm & kết thúc
        { id: 'a26', name: 'MBK Center', description: 'Ngày 5 · Mở năm 1985, một trong những mall đầu tiên của Bangkok. 8 tầng, 2.000+ shop nhỏ. Tầng 4: điện thoại và phụ kiện — mặc cả mạnh tay. Tầng 5-6: thời trang, túi xách, đồ thể thao. Food court tầng 6-7 ăn cực rẻ và ngon (chọn sạp có người Thái ngồi ăn). Ngay cạnh là Jim Thompson House — biệt thự của "ông vua lụa Thái" người Mỹ bí ẩn biến mất năm 1967, nay thành bảo tàng lụa đặc sắc', time: '10:00', done: false, category: 'shopping', coordinates: [13.7451, 100.5297], images: ['/images/a26-1.jpg', '/images/a26-2.jpg'] },
        { id: 'a31', name: 'Jim Thompson House Museum', description: 'Ngày 5 · Đi bộ 5 phút từ MBK. Jim Thompson — người Mỹ từng làm tình báo OSS (tiền thân CIA), đến Bangkok sau WWII và hồi sinh ngành lụa Thái Lan gần như tuyệt chủng, biến nó thành thương hiệu thế giới. Năm 1967 ông biến mất bí ẩn tại rừng Malaysia — không tìm thấy tung tích đến nay. Căn nhà là tổ hợp 6 ngôi nhà Thái truyền thống ghép lại, chứa bộ sưu tập nghệ thuật Á Đông quý giá. Tour có hướng dẫn bắt buộc (~30-45 phút), mở 9h–18h, vé 200 THB', time: '11:30', done: false, category: 'culture', coordinates: [13.7480, 100.5298], ticket: { price: '200 THB', url: 'https://www.jimthompsonhouse.org/', note: 'Tour có hướng dẫn bắt buộc, ~30–45 phút' }, images: ['/images/a31-1.jpg', '/images/a31-2.jpg'] },
        { id: 'a27', name: 'Platinum Fashion Mall', description: 'Ngày 5 · Chợ thời trang bán sỉ lớn nhất Bangkok — hầu hết giá là giá sỉ (mua 3 cái trở lên), nhưng có thể mặc cả mua lẻ với giá nhỉnh hơn chút. Mở từ 9h sáng. Chuyên: quần áo casual, đồ bơi, phụ kiện, túi xách giả hàng hiệu. Ra ngoài cổng là Pratunam Market — chợ đường phố tấp nập, ăn khao man gai và bánh rán matcha ngay vỉa hè', time: '13:00', done: false, category: 'shopping', coordinates: [13.7510, 100.5398], images: ['/images/a27-1.jpg', '/images/a27-2.jpg'] },
        { id: 'a29', name: 'Patpong & Silom Nightlife', description: 'Ngày 5 · Khu phố đêm lịch sử nhất Bangkok — đặt tên theo gia đình Patpongpanich mua đất từ 1946, bùng nổ khi lính Mỹ đóng quân thời Chiến tranh Việt Nam. Tầng trệt là các go-go bar nổi tiếng; bên trên là Patpong Night Market bán hàng nhái, đồ lưu niệm và đồ ăn vặt — rất an toàn và đông khách du lịch. Ngay cạnh Silom BTS, ghé thêm Telephone Bar hoặc uống bia dọc vỉa hè Silom Soi 4', time: '20:00', done: false, category: 'other', coordinates: [13.7268, 100.5295], images: ['/images/a29-1.jpg', '/images/a29-2.jpg'] },
        { id: 'a30', name: 'Soi Cowboy & Nana Plaza', description: 'Ngày 5 · Hai khu giải trí đêm biểu tượng Sukhumvit. Soi Cowboy — con hẻm 150m đặt tên theo người Mỹ mở quán bar đầu tiên năm 1970s, nay rực rỡ đèn neon đủ màu, cực kỳ photogenic. Nana Plaza (Soi 4) — phức hợp 3 tầng với hàng chục bar sầm uất nhất Bangkok từ 21h đến 2h sáng. Cả hai đều cách nhau 10 phút đi bộ, gần BTS Asok / MRT Sukhumvit', time: '21:30', done: false, category: 'other', coordinates: [13.7362, 100.5615], images: ['/images/a30-1.jpg', '/images/a30-2.jpg'] },
        { id: 'a28', name: 'Ra sân bay Suvarnabhumi', description: 'Ngày 6 · Suvarnabhumi (đọc là "Su-wan-na-poom") nghĩa là "Vùng đất Vàng" trong tiếng Phạn — tên cổ của bán đảo Đông Dương. Sân bay mở năm 2006, thiết kế bởi Helmut Jahn. Từ khách sạn: Airport Rail Link từ ga Phaya Thai hoặc Makkasan (~45 THB, 30 phút) — tiện và rẻ hơn taxi rất nhiều. Check-in sớm 3 tiếng để thoải mái mua đồ ở duty-free', time: '08:30', done: false, category: 'other', coordinates: [13.6900, 100.7501], images: ['/images/a28-1.jpg', '/images/a28-2.jpg'] },
      ],
      foods: [
        { id: 'f10', name: 'Pad Thai tại Thip Samai', description: 'Pad Thai nguyên bản từ 1966, hàng dài nhưng xứng đáng — bọc trứng mỏng', restaurant: 'Thip Samai - Maha Chai Rd', tried: false },
        { id: 'f11', name: 'Mango Sticky Rice', description: 'Xôi xoài cốt dừa — ăn đúng mùa xoài (tháng 4-6)', restaurant: 'Mae Varee - Thong Lo', tried: false },
        { id: 'f12', name: 'Tom Yum Goong', description: 'Lẩu chua cay tôm sú kinh điển Thái Lan', tried: false },
        { id: 'f13', name: 'Som Tum (Papaya Salad)', description: 'Gỏi đu đủ xanh cay nồng, order "mai pet" nếu không ăn cay được', tried: false },
        { id: 'f14', name: 'Khao Man Gai', description: 'Cơm gà luộc Thái kiểu Hải Nam — ăn sáng rẻ mà ngon', tried: false },
        { id: 'f15', name: 'Massaman Curry', description: 'Cà ri hầm kiểu Muslim-Thái, ngọt ngào và đậm đà hơn green curry', tried: false },
        { id: 'f16', name: 'Boat Noodles', description: 'Bún bò kho đặc trưng, một tô nhỏ xíu nên order 4-5 tô', restaurant: 'Victory Monument Boat Noodles', tried: false },
        { id: 'f17', name: 'Moo Kata (Thai BBQ buffet)', description: 'Lẩu nướng kiểu Thái, nướng thịt + nhúng rau trên cùng 1 nồi', tried: false },
        { id: 'f18', name: 'Roti Mataba', description: 'Bánh roti nhân thịt curried Thái Hồi giáo, kẹp trứng chiên', tried: false },
      ],
    },
  ],
  flights: [
    {
      id: 'fl1',
      airline: 'Scoot',
      flightNumber: 'TR503',
      fromCity: 'Hồ Chí Minh',
      toCity: 'Singapore',
      fromCode: 'SGN',
      toCode: 'SIN',
      departureTime: '2026-06-17T09:15:00',
      arrivalTime: '2026-06-17T12:30:00',
      status: 'upcoming',
      confirmationCode: 'B4VWML',
    },
    {
      id: 'fl2',
      airline: 'Scoot',
      flightNumber: 'TR624',
      fromCity: 'Singapore',
      toCity: 'Bangkok',
      fromCode: 'SIN',
      toCode: 'BKK',
      departureTime: '2026-06-23T08:20:00',
      arrivalTime: '2026-06-23T09:40:00',
      status: 'upcoming',
      confirmationCode: 'ACQJYD',
    },
    {
      id: 'fl4',
      airline: 'VietJet Air',
      flightNumber: 'VJ802',
      fromCity: 'Bangkok',
      toCity: 'Hồ Chí Minh',
      fromCode: 'BKK',
      toCode: 'SGN',
      departureTime: '2026-06-28T11:30:00',
      arrivalTime: '2026-06-28T13:15:00',
      status: 'upcoming',
      confirmationCode: 'GN432A',
    },
    {
      id: 'fl5',
      airline: 'Scoot',
      flightNumber: 'TR605',
      fromCity: 'Bangkok',
      toCity: 'Singapore',
      fromCode: 'BKK',
      toCode: 'SIN',
      departureTime: '2026-06-28T11:45:00',
      arrivalTime: '2026-06-28T15:10:00',
      status: 'upcoming',
      confirmationCode: 'KP7N2Q',
    },
  ],
  accommodations: [
    {
      id: 'acc0',
      name: 'YoKo Airport Saigon Hotel',
      city: 'Hồ Chí Minh',
      address: 'Gần sân bay Tân Sơn Nhất, TP. Hồ Chí Minh',
      checkIn: '2026-06-16T14:00:00',
      checkOut: '2026-06-17T07:00:00',
      coordinates: [10.8050, 106.6630],
    },
    {
      id: 'acc1',
      name: '632 Upper Thomson Road',
      city: 'Singapore',
      address: '632 Upper Thomson Road, Singapore',
      checkIn: '2026-06-17T14:00:00',
      checkOut: '2026-06-23T06:00:00',
      coordinates: [1.3607, 103.8317],
    },
    {
      id: 'acc2',
      name: 'FuramaXclusive Asoke',
      city: 'Bangkok',
      address: '566 Sukhumvit Road Soi 26, Khlong Tan, Khlong Toei, Bangkok 10110',
      checkIn: '2026-06-23T14:00:00',
      checkOut: '2026-06-28T08:00:00',
      coordinates: [13.7285, 100.5700],
    },
  ],
};

// Chỗ ăn nổi tiếng gần từng địa điểm (sáng/trưa/tối + món nên thử).
// Tách riêng cho gọn, được gắn vào activity.eats ngay bên dưới.
const eatsByActivity: Record<string, EatSpot[]> = {
  // 🇸🇬 Singapore
  a1: [
    { meal: 'dinner', name: 'Satay by the Bay', dish: 'satay & hải sản nướng', area: 'trong khuôn viên' },
    { meal: 'snack', name: 'Rasapura Masters (MBS)', dish: 'food court châu Á', area: '~10 phút' },
  ],
  a3: [
    { meal: 'breakfast', name: 'Tiong Bahru Market', dish: 'chwee kueh, lor mee', area: 'tầng 2 chợ' },
    { meal: 'breakfast', name: 'Tiong Bahru Bakery', dish: 'croissant, kouign-amann', area: 'trong khu' },
  ],
  a4: [
    { meal: 'lunch', name: 'Tian Tian (Maxwell)', dish: 'cơm gà Hải Nam', area: 'Maxwell FC' },
    { meal: 'lunch', name: 'Hawker Chan', dish: 'gà xì dầu (1 sao Michelin)', area: 'Smith St' },
    { meal: 'snack', name: 'Mei Heong Yuen', dish: 'chè đậu xanh sầu riêng', area: 'Temple St' },
  ],
  a5: [
    { meal: 'lunch', name: 'Malaysian Food Street', dish: 'char kway teow, Hokkien mee', area: 'cạnh Universal' },
    { meal: 'dinner', name: 'Coastes / Trapizza', dish: 'pizza ăn ngay bãi biển', area: 'Siloso Beach' },
  ],
  a6: [
    { meal: 'lunch', name: 'Zam Zam', dish: 'murtabak (từ 1908)', area: 'cạnh Sultan Mosque' },
    { meal: 'lunch', name: 'Hjh Maimunah', dish: 'nasi padang', area: 'Jln Pisang' },
  ],
  a7: [
    { meal: 'dinner', name: 'Food Republic (VivoCity)', dish: 'hawker máy lạnh', area: 'cuối tuyến đi bộ' },
    { meal: 'snack', name: 'Arbora Hilltop', dish: 'cafe view cảng Keppel', area: 'Mount Faber' },
  ],
  a8: [
    { meal: 'lunch', name: 'Food Opera (ION B4)', dish: 'laksa, Hainanese chicken', area: 'trong ION' },
    { meal: 'dinner', name: 'Din Tai Fung (Paragon)', dish: 'xiao long bao', area: 'Orchard' },
  ],
  a9: [
    { meal: 'dinner', name: 'Jumbo Seafood', dish: 'chili crab', area: 'Clarke Quay' },
    { meal: 'dinner', name: 'Song Fa Bak Kut Teh', dish: 'sườn hầm tiêu', area: 'New Bridge Rd' },
  ],
  a10: [
    { meal: 'breakfast', name: 'Chin Mee Chin', dish: 'kaya toast kiểu cổ', area: 'East Coast Rd' },
    { meal: 'lunch', name: '328 Katong Laksa', dish: 'laksa ăn bằng thìa', area: 'Katong' },
    { meal: 'snack', name: 'Birds of Paradise', dish: 'gelato vị thảo mộc', area: 'gần đó' },
  ],
  // 🇹🇭 Bangkok
  a11: [
    { meal: 'lunch', name: 'Street food Siam Square Soi 5', dish: 'xôi xoài, cơm xào', area: 'ngay vỉa hè' },
    { meal: 'snack', name: 'After You', dish: 'Shibuya honey toast', area: 'trong khu' },
  ],
  a12: [
    { meal: 'lunch', name: 'Paragon Food Hall (G)', dish: 'street food cao cấp', area: 'trong mall' },
    { meal: 'snack', name: 'Gourmet Market', dish: 'trái cây, đồ ăn vặt Thái', area: 'tầng B' },
  ],
  a13: [
    { meal: 'lunch', name: 'Food court CentralWorld (tầng 7)', dish: 'món Thái, food court đa dạng', area: 'trong mall' },
    { meal: 'snack', name: 'Erawan Tea Room', dish: 'trà chiều & món Thái', area: 'Grand Hyatt cạnh bên' },
  ],
  a14: [
    { meal: 'dinner', name: 'T&K Seafood', dish: 'hải sản nướng, tôm', area: 'góc Yaowarat' },
    { meal: 'dinner', name: 'Jok Prince', dish: 'cháo (Bib Gourmand)', area: 'gần đó' },
    { meal: 'snack', name: 'Nai Ek Roll Noodle', dish: 'kuay jab (mì cuộn)', area: 'Soi Yaowarat 9' },
  ],
  a15: [
    { meal: 'lunch', name: 'Err Urban Rustic', dish: 'đồ Thái nướng & cocktail', area: 'gần Wat Pho' },
    { meal: 'lunch', name: 'Savoey Tha Tien', dish: 'cà ri, hải sản', area: 'Tha Tien Pier' },
  ],
  a16: [
    { meal: 'lunch', name: 'The Deck by Arun Residence', dish: 'view thẳng Wat Arun', area: 'Tha Tien' },
    { meal: 'snack', name: 'Make Me Mango', dish: 'tráng miệng xoài', area: 'gần Wat Pho' },
  ],
  a17: [
    { meal: 'dinner', name: 'Sala Rattanakosin Eatery', dish: 'rooftop ngắm hoàng hôn', area: 'bờ đông sông' },
    { meal: 'snack', name: 'Eat Sight Story', dish: 'cafe view sông', area: 'Tha Tien' },
  ],
  a18: [
    { meal: 'dinner', name: 'SookSiam (ICONSIAM B)', dish: 'đặc sản 77 tỉnh', area: 'trong mall' },
    { meal: 'snack', name: 'After You / Potong', dish: 'tráng miệng', area: 'trong mall' },
  ],
  a19: [
    { meal: 'lunch', name: 'Wallflowers Cafe', dish: 'cafe & món Âu trong nhà cổ', area: 'Soi Nana' },
    { meal: 'snack', name: 'Lhong Tou Cafe', dish: 'dimsum & trà', area: 'Yaowarat gần đó' },
  ],
  // Ayutthaya
  a23: [
    { meal: 'lunch', name: 'Malakor', dish: 'đồ Thái trong nhà gỗ', area: 'cạnh Wat Ratchaburana' },
    { meal: 'snack', name: 'Roti Sai Mai', dish: 'kẹo tơ đặc sản Ayutthaya', area: 'quanh đảo' },
  ],
  a24: [
    { meal: 'lunch', name: 'Pa Lek Boat Noodle', dish: 'bún thuyền', area: 'ven sông' },
  ],
  // Ngày cuối
  a26: [
    { meal: 'lunch', name: 'MBK Food Island (tầng 6)', dish: 'food court rẻ & ngon', area: 'trong MBK' },
  ],
  a31: [
    { meal: 'lunch', name: 'Jim Thompson Restaurant', dish: 'món Thái trong khu vườn', area: 'trong khuôn viên' },
  ],
  a27: [
    { meal: 'lunch', name: 'Go-Ang Pratunam Chicken Rice', dish: 'cơm gà (1 sao Michelin)', area: 'Pratunam' },
    { meal: 'snack', name: 'Street food Pratunam', dish: 'khao man gai, bánh matcha', area: 'cổng chợ' },
  ],
  a29: [
    { meal: 'dinner', name: 'Silom Soi 4', dish: 'đồ nướng & bia vỉa hè', area: 'cạnh Patpong' },
  ],
  a30: [
    { meal: 'dinner', name: 'Sukhumvit Soi 38', dish: 'pad thai, boat noodle đêm', area: 'gần Thong Lo' },
    { meal: 'dinner', name: 'Cabbages & Condoms', dish: 'món Thái sân vườn', area: 'Soi 12' },
  ],
};

// Giờ mở/đóng cửa của từng địa điểm (giờ địa phương).
// Khu phố/cầu đi bộ/chợ ngoài trời ghi rõ đặc thù thay vì giờ cố định.
const openingHoursByActivity: Record<string, string> = {
  // 🇸🇬 Singapore
  a1: 'Vườn ngoài trời 5:00–2:00 · Flower Dome & Cloud Forest 9:00–21:00 · show 19:45 & 20:45',
  a2: '10:00–19:00 (mở cửa hằng ngày)',
  a3: 'Khu phố mở cả ngày · chợ sáng ~7:00–14:00 · bakery 7:30–20:00',
  a4: 'Maxwell Food Centre ~8:00–22:00 · đền ~7:00–19:00',
  a5: 'Universal Studios 10:00–19:00 · S.E.A. Aquarium 10:00–17:00 · Wings of Time 19:40 & 20:40',
  a6: 'Cửa hàng ~11:00–22:00 · Sultan Mosque tham quan 10:00–12:00 & 14:00–16:00 (T6 hạn chế)',
  a7: 'Mở cả ngày (cầu & tuyến đi bộ ngoài trời)',
  a8: 'Trung tâm thương mại 10:00–22:00',
  a9: 'Nhà hàng/bar chiều đến khuya · bumboat ~13:00–22:30',
  a10: 'Khu phố mở cả ngày · 328 Katong Laksa 9:00–21:30',
  // 🇹🇭 Bangkok
  a11: 'Cửa hàng & street food ~10:00–22:00',
  a12: 'Mall 10:00–22:00 · SEA LIFE Ocean World 10:00–20:00',
  a13: 'Mall 10:00–22:00 · Erawan Shrine 6:00–22:00',
  a14: 'Street food ~18:00–0:00 · Wat Traimit 8:00–17:00',
  a15: '8:30–15:30 (bán vé đến 15:30)',
  a16: '8:00–18:30',
  a17: '8:00–18:00',
  a18: '10:00–22:00',
  a19: 'Cafe/gallery ~10:00–18:00 (nhiều nơi nghỉ Thứ 2)',
  a20: '10:00–0:00 (vào cửa cuối ~23:00)',
  a21: 'Thuyền express ~6:00–19:00 · chợ hoa Pak Klong 24/7',
  a22: 'Lên thuyền ~19:00 · cruise 19:30–21:30',
  a23: '8:00–18:00 (di tích Ayutthaya)',
  a24: '8:00–18:00',
  a25: '8:00–18:00',
  a26: '10:00–22:00',
  a31: '9:00–18:00 (tour cuối ~17:00)',
  a27: '9:00–20:00 · Pratunam Market đến tối muộn',
  a29: 'Chợ đêm Patpong ~18:00–1:00',
  a30: '~17:00–2:00 (đông từ 21:00)',
  a28: 'Sân bay mở 24h · Airport Rail Link ~5:30–0:00',
};

// Gắn eats và giờ mở cửa vào từng activity tương ứng
sampleTrip.destinations.forEach(dest => {
  dest.activities.forEach(activity => {
    const eats = eatsByActivity[activity.id];
    if (eats) activity.eats = eats;
    const hours = openingHoursByActivity[activity.id];
    if (hours) activity.openingHours = hours;
  });
});

export const allTrips: Trip[] = [sampleTrip];
