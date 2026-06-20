import { Link } from 'react-router-dom';

type Level = 'cao' | 'trung bình' | 'thấp';

interface RiskCategory {
  icon: string;
  title: string;
  level: Level;
  risk: string;
  tips: string[];
}

interface LocationGuide {
  name: string;
  zone: string;
  tags: string[];
  tips: string[];
}

interface Emergency {
  label: string;
  number: string;
  note?: string;
}

const EMERGENCY: Emergency[] = [
  { label: 'Cảnh sát Du lịch', number: '1155', note: 'có tiếng Anh, 24/7 — gọi đầu tiên' },
  { label: 'Cảnh sát', number: '191' },
  { label: 'Cấp cứu y tế', number: '1669' },
  { label: 'Bảo hộ công dân VN', number: '+84 981 84 84 84', note: 'Cục Lãnh sự, 24/7' },
];

// Rủi ro chung — áp dụng mọi nơi ở Thái Lan
const RISKS: RiskCategory[] = [
  {
    icon: '🍹',
    title: 'Thuốc mê & đồ uống bị bỏ thuốc',
    level: 'cao',
    risk: 'Kẻ xấu bỏ thuốc an thần (benzo, "Mickey Finn") vào đồ uống để cướp tài sản — phổ biến nhất ở khu bar đêm. Đôi khi là người "thân thiện" mời nước, kẹo cao su, đồ ăn trên xe khách.',
    tips: [
      'Không nhận đồ uống/đồ ăn từ người mới quen, kể cả người có vẻ tử tế',
      'Nhìn bartender pha và tự mở chai trước mặt mình',
      'Không rời mắt khỏi ly; đi vệ sinh thì uống hết hoặc bỏ ly',
      'Cảnh giác người quá nhiệt tình mời rượu, chủ động tiếp cận',
      'Đi theo nhóm, cho người thân biết mình đang ở đâu',
    ],
  },
  {
    icon: '🎭',
    title: 'Lừa đảo (scam)',
    level: 'cao',
    risk: 'Thái Lan có nhiều chiêu kinh điển: "đền/cung điện đóng cửa hôm nay", lừa mua đá quý (gem scam), tuk-tuk/taxi không bật đồng hồ, thuê jet-ski/xe máy bị vu hỏng đòi tiền, sư giả & thầy bói xin tiền, trò rắc thóc cho chim rồi đòi tiền.',
    tips: [
      'Tự kiểm tra giờ mở cửa chính thức — đừng tin người lạ nói "đóng cửa"',
      'Không bao giờ mua đá quý/vàng theo lời "khuyến mãi, mua về bán lời"',
      'Yêu cầu taxi bật meter, hoặc dùng Grab/Bolt cho minh bạch',
      'Chụp ảnh xe/jet-ski trước khi nhận để tránh bị vu hỏng',
      'Sư thật không xin tiền mặt; thấy "quá tốt để là thật" thì bỏ đi',
    ],
  },
  {
    icon: '💰',
    title: 'Móc túi & trộm cắp',
    level: 'trung bình',
    risk: 'Chợ đông, BTS/MRT giờ cao điểm, sân đền đông khách là điểm nóng. Trộm rạch túi, móc điện thoại để hớ hênh trên bàn quán.',
    tips: [
      'Túi đeo trước ngực, luôn khoá kéo; ví ở túi trước, không để túi quần sau',
      'Không đặt điện thoại/ví lên bàn ở quán đông',
      'Dùng túi chống cắt, chia tiền ra nhiều chỗ',
      'Cất hộ chiếu & tiền dự phòng trong két khách sạn',
    ],
  },
  {
    icon: '🛵',
    title: 'Cướp giật',
    level: 'trung bình',
    risk: 'Kẻ đi xe máy giật túi, điện thoại, dây chuyền trên vỉa hè — nhất là ban đêm hoặc phố vắng. Có thể kéo ngã gây thương tích.',
    tips: [
      'Đeo túi phía trong vỉa hè, xa lòng đường',
      'Không vừa đi vừa bấm điện thoại sát mép đường',
      'Không đeo trang sức phô trương',
      'Giữ chặt túi khi ngồi tuk-tuk dừng đèn đỏ',
    ],
  },
  {
    icon: '🚗',
    title: 'Tai nạn giao thông',
    level: 'cao',
    risk: 'Thái Lan đi xe bên trái, mật độ xe cao, sang đường nguy hiểm. Thuê xe máy không bằng/không bảo hiểm là rủi ro lớn nhất với du khách. Tuk-tuk và longtail boat hay phóng nhanh.',
    tips: [
      'Nhìn cả hai chiều — xe tới từ bên PHẢI trước (đi bên trái)',
      'Sang đường ở vạch/đèn, bám theo người địa phương',
      'Đi xe máy phải đội mũ bảo hiểm; kiểm tra bảo hiểm du lịch có cover xe máy',
      'Giữ chặt trên tuk-tuk & thuyền; tránh tài xế có dấu hiệu say',
    ],
  },
  {
    icon: '🍢',
    title: 'An toàn ăn uống',
    level: 'trung bình',
    risk: 'Nước máy không uống được; đá đập ở quán nhỏ, hải sản để lâu, ăn quá cay/lạ dễ gây "Bangkok belly". Bar rẻ đôi khi dùng rượu pha/lậu.',
    tips: [
      'Chỉ uống nước đóng chai còn niêm phong',
      'Chọn quán đông khách, đồ nấu nóng tại chỗ; hải sản phải chín kỹ',
      'Đá viên có lỗ (đá công nghiệp) an toàn hơn đá đập',
      'Mang theo men tiêu hoá, loperamide & oresol; ăn cay tăng dần',
      'Tránh rượu không nhãn mác ở quán quá rẻ',
    ],
  },
  {
    icon: '📷',
    title: 'Máy ảnh, laptop & đồ điện tử',
    level: 'cao',
    risk: 'Thiết bị đắt tiền là mục tiêu số 1 của cướp giật (đeo máy ảnh trên cổ ngoài phố, ngồi tuk-tuk) và trộm trong phòng/quán. Thêm vào đó tháng 6 là mùa mưa Bangkok — ẩm, mưa rào bất chợt và hơi nước đọng khi ra/vào phòng lạnh dễ làm hỏng máy.',
    tips: [
      'Đeo máy ảnh dây chéo qua người, không lủng lẳng trên cổ sát lòng đường; cất vào túi khi không chụp',
      'Không để máy ảnh/laptop trên bàn quán khi đi vệ sinh; balo đeo trước ngực ở BTS/chợ đông',
      'Laptop bỏ vào két; nếu lớn quá thì khoá trong vali bằng khoá cáp, để khuất tầm nhìn',
      'Mùa mưa: mang túi chống nước/dry bag + vài túi zip & gói hút ẩm; để máy "làm quen" nhiệt độ trong túi 10–15 phút khi ra khỏi phòng lạnh để tránh đọng hơi nước',
      'Cẩn thận nước bắn trên thuyền Chao Phraya & phà Wat Arun — bọc kỹ',
      'Sao lưu ảnh lên cloud/ổ cứng mỗi tối; chụp lại số serial & mua bảo hiểm du lịch có cover đồ điện tử',
      'Khi qua sân bay: luôn để máy ảnh/laptop trong hành lý xách tay, không ký gửi',
    ],
  },
  {
    icon: '🏧',
    title: 'ATM & thẻ ngân hàng',
    level: 'trung bình',
    risk: 'ATM ở Thái thu phí ~220 THB/lần rút với thẻ nước ngoài. Rủi ro gắn thiết bị đọc trộm (skimmer) ở máy ngoài đường, và bị "khoá thẻ" nếu ngân hàng nhà nghi ngờ giao dịch lạ.',
    tips: [
      'Ưu tiên ATM trong ngân hàng, mall hoặc sảnh khách sạn — tránh máy đặt ngoài đường vắng',
      'Che bàn phím khi nhập PIN; kiểm tra khe thẻ có bị gắn thêm gì lạ không',
      'Báo ngân hàng trước khi đi để thẻ không bị khoá; mang 2 thẻ phòng hờ',
      'Rút số tiền lớn mỗi lần để bớt phí; kiểm tra sao kê sau chuyến đi',
      'Mang ít tiền mặt trong người, để dự phòng trong két khách sạn',
    ],
  },
  {
    icon: '📞',
    title: 'Lừa giả danh & qua mạng',
    level: 'trung bình',
    risk: 'Cuộc gọi giả danh "lễ tân" lúc nửa đêm hỏi lại số thẻ; tin nhắn/email giả khách sạn đòi "xác nhận thanh toán"; wifi công cộng giả để đánh cắp thông tin.',
    tips: [
      'Khách sạn không bao giờ hỏi số thẻ qua điện thoại — có gì xuống quầy hỏi trực tiếp',
      'Không bấm link "xác nhận đặt phòng/thanh toán" gửi qua SMS/email lạ',
      'Tránh đăng nhập ngân hàng qua wifi công cộng; dùng 4G/eSIM khi giao dịch',
      'Bật xác thực 2 lớp cho email & ngân hàng trước khi đi',
    ],
  },
  {
    icon: '🚐',
    title: 'Bắt cóc & ma tuý',
    level: 'thấp',
    risk: 'Bắt cóc du khách rất hiếm; rủi ro thực tế hơn là bị dụ lên xe lạ, hoặc dính bẫy qua hẹn hò online. Hình phạt ma tuý ở Thái cực nặng — cần sa tuy hợp pháp có điều kiện nhưng vẫn bị quản chặt.',
    tips: [
      'Chỉ đi Grab/taxi chính hãng; chia sẻ vị trí real-time cho người thân',
      'Cảnh giác khi gặp người quen qua mạng lần đầu — chọn nơi công cộng',
      'Giữ bản photo hộ chiếu, không đưa hộ chiếu gốc làm "thế chấp"',
      'Tuyệt đối không cầm/giữ hộ đồ cho người lạ, không dính ma tuý',
    ],
  },
];

// An toàn theo từng địa điểm trong lịch trình
const LOCATIONS: LocationGuide[] = [
  {
    name: 'FuramaXclusive Asoke (khách sạn)',
    zone: 'Sukhumvit Soi 26 · Phrom Phong',
    tags: ['Két sắt', 'Giả danh lễ tân', 'Khoá cửa'],
    tips: [
      'Vị trí rất an toàn: giữa BTS Phrom Phong & Asok, sát Terminal 21, khu nhiều expat, sáng đèn cả đêm — đi bộ về tối ổn.',
      'Cất hộ chiếu gốc, tiền dự phòng & đồ giá trị vào két trong phòng; chỉ mang bản photo hộ chiếu khi ra ngoài.',
      'Lúc check-in để khách sạn scan hộ chiếu rồi nhận lại ngay — không để họ giữ bản gốc qua đêm.',
      'Chốt cửa phụ (xích/latch) khi ở trong phòng; ngó cửa trước khi mở cho người lạ. Nhân viên thật sẽ gọi điện báo trước.',
      'Cảnh giác cuộc gọi giả danh "lễ tân" nửa đêm hỏi lại số thẻ — chiêu lừa kinh điển, xuống quầy hỏi trực tiếp.',
      'Treo biển Do Not Disturb & cất đồ vào két khi ra ngoài; cân nhắc khoá vali.',
      'Để ý lối thoát hiểm gần phòng; nhờ lễ tân gọi Grab/taxi thay vì bắt xe dù trước cửa.',
    ],
  },
  {
    name: 'Grand Palace · Wat Pho · Wat Arun',
    zone: 'Khu Hoàng cung Rattanakosin · Ngày 2',
    tags: ['Gem scam', 'Móc túi', 'Dress code'],
    tips: [
      'Chiêu phổ biến nhất: người ăn mặc lịch sự/đeo thẻ giả nói "Grand Palace đóng cửa hôm nay, có lễ cầu nguyện" rồi mời tuk-tuk 20 THB đi "đền khác + tiệm đá quý". Grand Palace mở 8:30–15:30 mỗi ngày, KHÔNG bao giờ đóng bất thường — đi thẳng vào cổng chính.',
      'Tuyệt đối không mua đá quý/trang sức theo lời dẫn dụ "miễn thuế, mua về bán lời" — 100% là lừa, đá vô giá trị.',
      'Dress code nghiêm: che vai & đầu gối. Mặc sẵn để tránh "cò" bán/cho thuê đồ giá cắt cổ ở cổng.',
      'Sân đền rất đông — giữ túi trước ngực, coi chừng móc túi.',
      'Qua phà sang Wat Arun (5 THB): giữ thăng bằng, giữ chặt đồ khi lên/xuống.',
    ],
  },
  {
    name: 'Chinatown Yaowarat',
    zone: 'Ăn đêm · Ngày 1',
    tags: ['Móc túi', 'Cướp giật', 'Ăn uống'],
    tips: [
      'Cực đông về đêm → điểm nóng móc túi. Giữ điện thoại & ví thật chắc.',
      'Vỉa hè chật, xe máy len lỏi — cẩn thận va quệt và giật đồ.',
      'Đồ ăn đường phố: chọn sạp đông khách, nấu nóng tại chỗ; hải sản phải tươi và chín kỹ; cẩn thận với đá.',
      'Hỏi giá hải sản TRƯỚC khi gọi — vài quán tính "giá thời điểm" rất cao.',
    ],
  },
  {
    name: 'Siam · Pratunam · MBK · Platinum',
    zone: 'Khu mua sắm · Ngày 1 & 5',
    tags: ['Móc túi', 'Hàng nhái', 'Tuk-tuk scam'],
    tips: [
      'Đông đúc, BTS Siam giờ cao điểm chen chúc — coi chừng móc túi.',
      'Hàng điện tử/đá quý: mặc cả, kiểm tra kỹ, không mua đồ đắt tiền không bảo hành.',
      'Từ chối "tuk-tuk tour 10 THB" — chúng dẫn vào tiệm may/đá quý để ăn hoa hồng.',
      'Ở Erawan Shrine: cảnh giác người ép mua chim phóng sinh/vòng hoa "cầu may".',
    ],
  },
  {
    name: 'Sông Chao Phraya · ICONSIAM',
    zone: 'Thuyền & du thuyền tối · Ngày 2 & 3',
    tags: ['Té ngã', 'Móc túi', 'An toàn thuyền'],
    tips: [
      'Bến tàu đông, sàn trơn — bước cẩn thận khi lên/xuống thuyền, để ý trẻ nhỏ.',
      'Express boat chen chúc: giữ đồ; nhớ màu cờ tuyến để không lên nhầm thuyền.',
      'Dinner cruise: chọn hãng uy tín, đặt trước; đừng uống quá chén trên thuyền.',
      'Khu ven sông buổi tối khá vắng — đi cùng nhóm.',
    ],
  },
  {
    name: 'Patpong · Silom & Soi Cowboy · Nana',
    zone: 'Phố đêm Sukhumvit · Ngày 5',
    tags: ['Thuốc mê', 'Ping-pong scam', 'Trộm đồ'],
    tips: [
      'Rủi ro bị bỏ thuốc vào đồ uống CAO NHẤT ở đây — không rời ly, không nhận đồ uống lạ, cảnh giác người chủ động mời.',
      '"Ping-pong show" scam: bị mời xem show "miễn phí/100 THB", sau đó bị ép trả hoá đơn vài nghìn THB có bảo kê — TRÁNH hoàn toàn.',
      'Kiểm tra hoá đơn từng món (bill padding rất phổ biến); giữ đầu óc tỉnh táo.',
      'Không mang nhiều tiền mặt/đồ giá trị; "freelancer" có thể móc túi hoặc trộm đồ trong phòng.',
      'Patpong Night Market thì an toàn & đông — chỉ cảnh giác hàng nhái và móc túi.',
      'Tránh xa ma tuý và mọi xung đột — án ma tuý ở Thái rất nặng.',
    ],
  },
  {
    name: 'Cổ đô Ayutthaya',
    zone: 'Day trip · Ngày 4',
    tags: ['Say nắng', 'Giao thông', 'Chó hoang'],
    tips: [
      'Nắng nóng gay gắt, di tích lộ thiên → dễ say nắng/mất nước: mang mũ, nước, kem chống nắng, đi sớm buổi sáng.',
      'Thuê xe đạp/xe máy giữa các đền: đường nhanh, ít vạch kẻ — cẩn thận, đội mũ bảo hiểm.',
      'Thuê tuk-tuk theo giờ: chốt giá & lộ trình trước (mặc cả thẳng thắn).',
      'Có chó hoang quanh khu đền — không trêu chọc, đề phòng bệnh dại.',
      'Sắp xếp về Bangkok trước khi quá tối; giữ đồ cẩn thận ở di tích vắng.',
    ],
  },
  {
    name: 'Sân bay Suvarnabhumi & di chuyển',
    zone: 'Đến & đi · Ngày 1 & 6',
    tags: ['Taxi scam', 'Tuk-tuk', 'Hộ chiếu'],
    tips: [
      'Taxi sân bay: chỉ ra quầy "Public Taxi" tầng 1, yêu cầu bật meter (+50 THB phí sân bay + phí cao tốc). Từ chối "cò" mời chào ở sảnh đến đòi giá cố định cao.',
      'Ưu tiên Grab/Bolt — giá rõ ràng, lộ trình được lưu lại.',
      'Airport Rail Link rẻ & nhanh về trung tâm (~45 THB).',
      'Tuk-tuk: chốt giá trước, biết hướng đi để không bị chở vòng.',
      'Không đưa hộ chiếu gốc làm thế chấp khi thuê xe — dùng bản photo.',
      'Lưu sẵn địa chỉ khách sạn bằng tiếng Thái để chỉ cho tài xế.',
    ],
  },
];

const levelStyle: Record<Level, React.CSSProperties> = {
  'cao': { color: '#be123c', background: '#fef2f2', border: '1px solid #fecdd3' },
  'trung bình': { color: '#b45309', background: '#fffbeb', border: '1px solid #fde68a' },
  'thấp': { color: '#047857', background: '#ecfdf5', border: '1px solid #a7f3d0' },
};

export default function ThailandSafetyGuide() {
  return (
    <main style={S.root}>
      <div style={S.wrap}>

        {/* Back link */}
        <Link to="/" style={S.back}>← Lịch trình</Link>

        {/* Header */}
        <header style={{ marginBottom: 40 }}>
          <p style={S.meta}>AN TOÀN · 🇹🇭 THÁI LAN</p>
          <h1 style={S.title}>Cẩm nang an toàn</h1>
          <p style={S.subtitle}>
            Rủi ro thường gặp và cách phòng tránh ở Bangkok &amp; Ayutthaya —
            đọc trước khi đi, giữ bình tĩnh và cảnh giác là đủ để chuyến đi trọn vẹn.
          </p>
        </header>

        {/* Emergency numbers */}
        <section style={S.emCard}>
          <p style={S.emTitle}>Số khẩn cấp</p>
          <div style={S.emGrid}>
            {EMERGENCY.map(e => (
              <div key={e.label} style={S.emRow}>
                <a href={`tel:${e.number.replace(/\s/g, '')}`} style={S.emNumber}>{e.number}</a>
                <div>
                  <div style={S.emLabel}>{e.label}</div>
                  {e.note && <div style={S.emNote}>{e.note}</div>}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Rủi ro chung */}
        <section style={{ marginBottom: 48 }}>
          <p style={S.sectionLabel}>Rủi ro chung &amp; cách phòng tránh</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 26 }}>
            {RISKS.map(r => (
              <div key={r.title}>
                <div style={S.riskHead}>
                  <span style={{ fontSize: 18 }}>{r.icon}</span>
                  <span style={S.riskTitle}>{r.title}</span>
                  <span style={{ ...S.levelBadge, ...levelStyle[r.level] }}>{r.level}</span>
                </div>
                <p style={S.riskText}>{r.risk}</p>
                <ul style={S.tipList}>
                  {r.tips.map((t, i) => (
                    <li key={i} style={S.tipItem}>
                      <span style={S.tipDot}>✓</span>
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* An toàn theo địa điểm */}
        <section style={{ marginBottom: 40 }}>
          <p style={S.sectionLabel}>An toàn theo địa điểm</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
            {LOCATIONS.map(loc => (
              <div key={loc.name} style={S.locCard}>
                <div style={S.locZone}>{loc.zone}</div>
                <div style={S.locName}>{loc.name}</div>
                <div style={S.tagRow}>
                  {loc.tags.map(t => (
                    <span key={t} style={S.tag}>{t}</span>
                  ))}
                </div>
                <ul style={S.tipList}>
                  {loc.tips.map((t, i) => (
                    <li key={i} style={S.tipItem}>
                      <span style={S.tipDot}>›</span>
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Footer */}
        <footer style={{ borderTop: '1px solid #f0f0f0', paddingTop: 32, marginTop: 8 }}>
          <p style={S.footerText}>
            Giữ bình tĩnh · Tin trực giác · Cảnh giác chứ không sợ hãi
          </p>
        </footer>

      </div>
    </main>
  );
}

const S: Record<string, React.CSSProperties> = {
  root: {
    background: '#ffffff',
    color: '#0a0a0a',
    minHeight: '100vh',
  },
  wrap: {
    maxWidth: 600,
    margin: '0 auto',
    padding: '40px 28px 96px',
    fontFamily: 'var(--font-body)',
  },
  back: {
    display: 'inline-block',
    fontSize: 12,
    color: '#999',
    textDecoration: 'none',
    letterSpacing: '0.04em',
    marginBottom: 32,
    fontFamily: 'var(--font-mono)',
  },
  meta: {
    fontSize: 11,
    letterSpacing: '0.12em',
    color: '#bbb',
    marginBottom: 14,
    marginTop: 0,
    fontFamily: 'var(--font-mono)',
  },
  title: {
    fontSize: 34,
    fontWeight: 800,
    margin: '0 0 14px',
    letterSpacing: '-0.025em',
    lineHeight: 1.1,
  },
  subtitle: {
    fontSize: 15,
    color: '#888',
    margin: 0,
    lineHeight: 1.6,
    letterSpacing: '0.01em',
  },
  emCard: {
    border: '1px solid #fecdd3',
    background: '#fff7f7',
    borderRadius: 12,
    padding: '18px 20px',
    marginBottom: 48,
  },
  emTitle: {
    fontSize: 10,
    fontWeight: 700,
    letterSpacing: '0.16em',
    textTransform: 'uppercase' as const,
    color: '#be123c',
    margin: '0 0 14px',
  },
  emGrid: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: 12,
  },
  emRow: {
    display: 'grid',
    gridTemplateColumns: '130px 1fr',
    alignItems: 'baseline',
    columnGap: 14,
  },
  emNumber: {
    fontFamily: 'var(--font-mono)',
    fontSize: 16,
    fontWeight: 700,
    color: '#be123c',
    textDecoration: 'none',
    letterSpacing: '0.01em',
  },
  emLabel: {
    fontSize: 13,
    fontWeight: 600,
    color: '#0a0a0a',
  },
  emNote: {
    fontSize: 11,
    color: '#999',
    marginTop: 1,
  },
  sectionLabel: {
    fontSize: 11,
    fontWeight: 700,
    letterSpacing: '0.1em',
    textTransform: 'uppercase' as const,
    color: '#444',
    paddingBottom: 10,
    marginTop: 0,
    marginBottom: 24,
    borderBottom: '2px solid #0a0a0a',
  },
  riskHead: {
    display: 'flex',
    alignItems: 'center',
    gap: 9,
    marginBottom: 8,
    flexWrap: 'wrap' as const,
  },
  riskTitle: {
    fontSize: 16,
    fontWeight: 700,
    letterSpacing: '-0.01em',
    color: '#0a0a0a',
  },
  levelBadge: {
    fontSize: 9,
    fontWeight: 700,
    letterSpacing: '0.1em',
    textTransform: 'uppercase' as const,
    borderRadius: 5,
    padding: '2px 7px',
    lineHeight: 1.6,
  },
  riskText: {
    fontSize: 13,
    color: '#666',
    lineHeight: 1.6,
    margin: '0 0 10px',
  },
  tipList: {
    listStyle: 'none',
    padding: 0,
    margin: 0,
    display: 'flex',
    flexDirection: 'column' as const,
    gap: 7,
  },
  tipItem: {
    display: 'grid',
    gridTemplateColumns: '16px 1fr',
    columnGap: 8,
    fontSize: 13,
    lineHeight: 1.55,
    color: '#333',
  },
  tipDot: {
    color: '#b45309',
    fontWeight: 700,
    fontSize: 12,
    paddingTop: 1,
  },
  locCard: {
    borderLeft: '2px solid #e0e0e0',
    paddingLeft: 18,
  },
  locZone: {
    fontSize: 10,
    fontWeight: 700,
    letterSpacing: '0.1em',
    textTransform: 'uppercase' as const,
    color: '#bbb',
    fontFamily: 'var(--font-mono)',
    marginBottom: 4,
  },
  locName: {
    fontSize: 17,
    fontWeight: 700,
    letterSpacing: '-0.015em',
    color: '#0a0a0a',
    marginBottom: 10,
  },
  tagRow: {
    display: 'flex',
    flexWrap: 'wrap' as const,
    gap: 6,
    marginBottom: 12,
  },
  tag: {
    fontSize: 10,
    fontWeight: 600,
    letterSpacing: '0.02em',
    color: '#b45309',
    background: '#fffbeb',
    border: '1px solid #fde68a',
    borderRadius: 5,
    padding: '2px 8px',
  },
  footerText: {
    fontSize: 12,
    color: '#bbb',
    margin: 0,
    fontFamily: 'var(--font-mono)',
    letterSpacing: '0.04em',
    textAlign: 'center' as const,
  },
};
