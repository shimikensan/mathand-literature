/* ==========================================================================
   DỮ LIỆU MÔN TIẾNG VIỆT LỚP 1: BÀI HỌC & KHO 500 BỘ ĐỀ TƯƠNG TÁC TRỰC QUAN
   ========================================================================== */

window.VietnameseData = (function () {
  // 29 Chữ cái Tiếng Việt chuẩn Lớp 1
  const ALPHABET = [
    { upper: 'A', lower: 'a', sound: 'a', word: 'quả na', emoji: '🍈', sentence: 'Bà cho bé quả na chín ngọt.' },
    { upper: 'Ă', lower: 'ă', sound: 'á', word: 'mặt trăng', emoji: '🌙', sentence: 'Đêm rằm mặt trăng tròn vành vạnh.' },
    { upper: 'Â', lower: 'â', sound: 'ớ', word: 'đám mây', emoji: '☁️', sentence: 'Đám mây trắng bồng bềnh trên trời.' },
    { upper: 'B', lower: 'b', sound: 'bờ', word: 'quả bóng', emoji: '⚽', sentence: 'Bé đá quả bóng trên sân cỏ.' },
    { upper: 'C', lower: 'c', sound: 'cờ', word: 'con cá', emoji: '🐟', sentence: 'Con cá vàng bơi tung tăng.' },
    { upper: 'D', lower: 'd', sound: 'dờ', word: 'quả dưa', emoji: '🍉', sentence: 'Miếng dưa hấu đỏ tươi mát lành.' },
    { upper: 'Đ', lower: 'đ', sound: 'đờ', word: 'đèn ông sao', emoji: '🏮', sentence: 'Bé rước đèn ông sao đêm Trung thu.' },
    { upper: 'E', lower: 'e', sound: 'e', word: 'em bé', emoji: '👶', sentence: 'Em bé cười tươi trong vòng tay mẹ.' },
    { upper: 'Ê', lower: 'ê', sound: 'ê', word: 'con ếch', emoji: '🐸', sentence: 'Con ếch ngồi trên lá sen xanh.' },
    { upper: 'G', lower: 'g', sound: 'gờ', word: 'con gà', emoji: '🐓', sentence: 'Con gà trống gáy vang buổi sáng.' },
    { upper: 'H', lower: 'h', sound: 'hờ', word: 'bông hoa', emoji: '🌸', sentence: 'Bông hoa nở rộ tỏa hương thơm.' },
    { upper: 'I', lower: 'i', sound: 'i', word: 'viên bi', emoji: '🔮', sentence: 'Bé có hòn bi ve lấp lánh.' },
    { upper: 'K', lower: 'k', sound: 'ca', word: 'cái kéo', emoji: '✂️', sentence: 'Bé dùng cái kéo cắt giấy thủ công.' },
    { upper: 'L', lower: 'l', sound: 'lờ', word: 'quả lê', emoji: '🍐', sentence: 'Quả lê chín giòn và ngọt mát.' },
    { upper: 'M', lower: 'm', sound: 'mờ', word: 'con mèo', emoji: '🐱', sentence: 'Con mèo mướp nằm sưởi nắng sớm.' },
    { upper: 'N', lower: 'n', sound: 'nờ', word: 'cái nơ', emoji: '🎀', sentence: 'Chị cài cái nơ hồng xinh xắn.' },
    { upper: 'O', lower: 'o', sound: 'o', word: 'con ong', emoji: '🐝', sentence: 'Con ong chăm chỉ đi tìm mật hoa.' },
    { upper: 'Ô', lower: 'ô', sound: 'ô', word: 'cái ô', emoji: '☂️', sentence: 'Mẹ che cái ô khi trời đổ mưa.' },
    { upper: 'Ơ', lower: 'ơ', sound: 'ơ', word: 'lá cờ', emoji: '🇻🇳', sentence: 'Lá cờ đỏ sao vàng tung bay.' },
    { upper: 'P', lower: 'p', sound: 'pờ', word: 'đèn pin', emoji: '🔦', sentence: 'Bố bật đèn pin soi sáng lối đi.' },
    { upper: 'Q', lower: 'q', sound: 'cu', word: 'hộp quà', emoji: '🎁', sentence: 'Bé mở hộp quà sinh nhật vui vẻ.' },
    { upper: 'R', lower: 'r', sound: 'rờ', word: 'con rùa', emoji: '🐢', sentence: 'Con rùa chậm rãi bò bên bờ hồ.' },
    { upper: 'S', lower: 's', sound: 'sờ', word: 'ngôi sao', emoji: '⭐', sentence: 'Ngôi sao sáng lấp lánh trên cao.' },
    { upper: 'T', lower: 't', sound: 'tờ', word: 'quả táo', emoji: '🍎', sentence: 'Quả táo đỏ thơm ngon trên đĩa.' },
    { upper: 'U', lower: 'u', sound: 'u', word: 'đu đủ', emoji: '🥭', sentence: 'Cây đu đủ sai trĩu quả vàng.' },
    { upper: 'Ư', lower: 'ư', sound: 'ư', word: 'sư tử', emoji: '🦁', sentence: 'Chú sư tử có bờm vàng oai vệ.' },
    { upper: 'V', lower: 'v', sound: 'vờ', word: 'con voi', emoji: '🐘', sentence: 'Con voi có chiếc vòi thật dài.' },
    { upper: 'X', lower: 'x', sound: 'xờ', word: 'xe đạp', emoji: '🚲', sentence: 'Bố tập cho bé đi xe đạp mới.' },
    { upper: 'Y', lower: 'y', sound: 'y', word: 'chim yến', emoji: '🐦', sentence: 'Đàn chim yến chao liệng giữa trời xuân.' }
  ];

  // 6 Thanh điệu Tiếng Việt
  const TONES = [
    { key: 'ngang', name: 'Thanh ngang (không dấu)', mark: 'không dấu', example: 'ba', desc: 'Giọng đọc bằng phẳng, tự nhiên.' },
    { key: 'huyen', name: 'Thanh huyền ( ` )', mark: 'dấu huyền', example: 'bà', desc: 'Giọng đọc trầm xuống nhẹ nhàng.' },
    { key: 'sac', name: 'Thanh sắc ( ´ )', mark: 'dấu sắc', example: 'cá', desc: 'Giọng đọc cao vút lên.' },
    { key: 'hoi', name: 'Thanh hỏi ( ̉ )', mark: 'dấu hỏi', example: 'cỏ', desc: 'Giọng đọc trầm xuống rồi hơi uốn lên.' },
    { key: 'nga', name: 'Thanh ngã ( ~ )', mark: 'dấu ngã', example: 'mũ', desc: 'Giọng đọc gãy nhẹ rồi cao lên.' },
    { key: 'nang', name: 'Thanh nặng ( . )', mark: 'dấu nặng', example: 'mẹ', desc: 'Giọng đọc thấp, dứt khoát.' }
  ];

  // Bảng ghép âm cho Xưởng Ghép Vần Tương Tác
  const VOWEL_TONE_TABLE = {
    'a':  ['a', 'à', 'á', 'ả', 'ã', 'ạ'],
    'o':  ['o', 'ò', 'ó', 'ỏ', 'õ', 'ọ'],
    'ô':  ['ô', 'ồ', 'ố', 'ổ', 'ỗ', 'ộ'],
    'ơ':  ['ơ', 'ờ', 'ớ', 'ở', 'ỡ', 'ợ'],
    'e':  ['e', 'è', 'é', 'ẻ', 'ẽ', 'ẹ'],
    'ê':  ['ê', 'ề', 'ế', 'ể', 'ễ', 'ệ'],
    'i':  ['i', 'ì', 'í', 'ỉ', 'ĩ', 'ị'],
    'u':  ['u', 'ù', 'ú', 'ủ', 'ũ', 'ụ'],
    'ư':  ['ư', 'ừ', 'ứ', 'ử', 'ữ', 'ự'],
    'an': ['an', 'àn', 'án', 'ản', 'ãn', 'ạn'],
    'on': ['on', 'òn', 'ón', 'ỏn', 'õn', 'ọn'],
    'ai': ['ai', 'ài', 'ái', 'ải', 'ãi', 'ại'],
    'ao': ['ao', 'ào', 'áo', 'ảo', 'ão', 'ạo'],
    'ôi': ['ôi', 'ồi', 'ối', 'ổi', 'ỗi', 'ội']
  };

  const BUILDER_CONSONANTS = ['b', 'c', 'd', 'đ', 'g', 'h', 'l', 'm', 'n', 's', 't', 'v'];

  // Kho từ vựng trực quan có hình minh họa, vần, thanh điệu
  const VOCAB_BANK = [
    { word: 'con cá', emoji: '🐟', rhyme: 'a', initial: 'c', tone: 'Thanh sắc', topic: 'Loài vật' },
    { word: 'con mèo', emoji: '🐱', rhyme: 'eo', initial: 'm', tone: 'Thanh huyền', topic: 'Loài vật' },
    { word: 'con gà', emoji: '🐓', rhyme: 'a', initial: 'g', tone: 'Thanh huyền', topic: 'Loài vật' },
    { word: 'con chó', emoji: '🐶', rhyme: 'o', initial: 'ch', tone: 'Thanh sắc', topic: 'Loài vật' },
    { word: 'con thỏ', emoji: '🐰', rhyme: 'o', initial: 'th', tone: 'Thanh hỏi', topic: 'Loài vật' },
    { word: 'con voi', emoji: '🐘', rhyme: 'oi', initial: 'v', tone: 'Thanh ngang', topic: 'Loài vật' },
    { word: 'con ong', emoji: '🐝', rhyme: 'ong', initial: 'o', tone: 'Thanh ngang', topic: 'Loài vật' },
    { word: 'con rùa', emoji: '🐢', rhyme: 'ua', initial: 'r', tone: 'Thanh huyền', topic: 'Loài vật' },
    { word: 'con vịt', emoji: '🦆', rhyme: 'it', initial: 'v', tone: 'Thanh nặng', topic: 'Loài vật' },
    { word: 'con hươu', emoji: '🦌', rhyme: 'ươu', initial: 'h', tone: 'Thanh ngang', topic: 'Loài vật' },
    { word: 'chim sẻ', emoji: '🐦', rhyme: 'e', initial: 's', tone: 'Thanh hỏi', topic: 'Loài vật' },
    { word: 'con cua', emoji: '🦀', rhyme: 'ua', initial: 'c', tone: 'Thanh ngang', topic: 'Loài vật' },
    { word: 'con bướm', emoji: '🦋', rhyme: 'ươm', initial: 'b', tone: 'Thanh sắc', topic: 'Loài vật' },
    { word: 'con ngựa', emoji: '🐴', rhyme: 'ưa', initial: 'ng', tone: 'Thanh nặng', topic: 'Loài vật' },
    { word: 'con khỉ', emoji: '🐵', rhyme: 'i', initial: 'kh', tone: 'Thanh hỏi', topic: 'Loài vật' },
    { word: 'quả táo', emoji: '🍎', rhyme: 'ao', initial: 't', tone: 'Thanh sắc', topic: 'Cây quả' },
    { word: 'quả cam', emoji: '🍊', rhyme: 'am', initial: 'c', tone: 'Thanh ngang', topic: 'Cây quả' },
    { word: 'quả chuối', emoji: '🍌', rhyme: 'uôi', initial: 'ch', tone: 'Thanh sắc', topic: 'Cây quả' },
    { word: 'quả dâu', emoji: '🍓', rhyme: 'âu', initial: 'd', tone: 'Thanh ngang', topic: 'Cây quả' },
    { word: 'quả đào', emoji: '🍑', rhyme: 'ao', initial: 'đ', tone: 'Thanh huyền', topic: 'Cây quả' },
    { word: 'quả nho', emoji: '🍇', rhyme: 'o', initial: 'nh', tone: 'Thanh ngang', topic: 'Cây quả' },
    { word: 'bắp ngô', emoji: '🌽', rhyme: 'ô', initial: 'ng', tone: 'Thanh ngang', topic: 'Cây quả' },
    { word: 'hoa sen', emoji: '🪷', rhyme: 'en', initial: 's', tone: 'Thanh ngang', topic: 'Cây quả' },
    { word: 'hoa cúc', emoji: '🌼', rhyme: 'uc', initial: 'c', tone: 'Thanh sắc', topic: 'Cây quả' },
    { word: 'cây tre', emoji: '🎋', rhyme: 'e', initial: 'tr', tone: 'Thanh ngang', topic: 'Cây quả' },
    { word: 'bút chì', emoji: '✏️', rhyme: 'i', initial: 'ch', tone: 'Thanh huyền', topic: 'Trường học' },
    { word: 'quyển vở', emoji: '📓', rhyme: 'ơ', initial: 'v', tone: 'Thanh hỏi', topic: 'Trường học' },
    { word: 'cặp sách', emoji: '🎒', rhyme: 'ach', initial: 's', tone: 'Thanh sắc', topic: 'Trường học' },
    { word: 'thước kẻ', emoji: '📏', rhyme: 'e', initial: 'k', tone: 'Thanh hỏi', topic: 'Trường học' },
    { word: 'cái trống', emoji: '🥁', rhyme: 'ông', initial: 'tr', tone: 'Thanh sắc', topic: 'Trường học' },
    { word: 'ngôi nhà', emoji: '🏠', rhyme: 'a', initial: 'nh', tone: 'Thanh huyền', topic: 'Gia đình' },
    { word: 'cái ghế', emoji: '🪑', rhyme: 'ê', initial: 'gh', tone: 'Thanh sắc', topic: 'Gia đình' },
    { word: 'đôi đũa', emoji: '🥢', rhyme: 'ua', initial: 'đ', tone: 'Thanh ngã', topic: 'Gia đình' },
    { word: 'cái mũ', emoji: '🧢', rhyme: 'u', initial: 'm', tone: 'Thanh ngã', topic: 'Gia đình' },
    { word: 'chiếc áo', emoji: '👕', rhyme: 'ao', initial: 'a', tone: 'Thanh sắc', topic: 'Gia đình' },
    { word: 'ông mặt trời', emoji: '☀️', rhyme: 'ơi', initial: 'tr', tone: 'Thanh huyền', topic: 'Thiên nhiên' },
    { word: 'cầu vồng', emoji: '🌈', rhyme: 'ông', initial: 'v', tone: 'Thanh huyền', topic: 'Thiên nhiên' },
    { word: 'cơn mưa', emoji: '🌧️', rhyme: 'ưa', initial: 'm', tone: 'Thanh ngang', topic: 'Thiên nhiên' },
    { word: 'ngôi sao', emoji: '⭐', rhyme: 'ao', initial: 's', tone: 'Thanh ngang', topic: 'Thiên nhiên' },
    { word: 'vầng trăng', emoji: '🌕', rhyme: 'ăng', initial: 'tr', tone: 'Thanh ngang', topic: 'Thiên nhiên' }
  ];

  // Kho bài tập Chính Tả Lớp 1 chuẩn xác
  const SPELLING_BANK = [
    // Quy tắc c / k
    { blank: 'con ___iến', answer: 'k', wrong: ['c', 'q', 'ch'], full: 'con kiến', emoji: '🐜', rule: 'Trước chữ i, e, ê ta viết âm k.' },
    { blank: 'cái ___éo', answer: 'k', wrong: ['c', 'q', 't'], full: 'cái kéo', emoji: '✂️', rule: 'Trước chữ e ta viết âm k.' },
    { blank: '___ể chuyện', answer: 'k', wrong: ['c', 'q', 'kh'], full: 'kể chuyện', emoji: '📖', rule: 'Trước chữ ê ta viết âm k.' },
    { blank: 'viên ___ẹo', answer: 'k', wrong: ['c', 'q', 't'], full: 'viên kẹo', emoji: '🍬', rule: 'Trước chữ e ta viết âm k.' },
    { blank: 'con ___á', answer: 'c', wrong: ['k', 'q', 't'], full: 'con cá', emoji: '🐟', rule: 'Trước chữ a, o, ô, ơ, u, ư ta viết âm c.' },
    { blank: 'lá ___ờ', answer: 'c', wrong: ['k', 'q', 'g'], full: 'lá cờ', emoji: '🇻🇳', rule: 'Trước chữ ơ ta viết âm c.' },
    { blank: 'quả ___am', answer: 'c', wrong: ['k', 'q', 'ch'], full: 'quả cam', emoji: '🍊', rule: 'Trước chữ a ta viết âm c.' },
    { blank: 'cây ___ầu', answer: 'c', wrong: ['k', 'q', 'g'], full: 'cây cầu', emoji: '🌉', rule: 'Trước chữ â ta viết âm c.' },

    // Quy tắc g / gh
    { blank: 'cái ___ế', answer: 'gh', wrong: ['g', 'ng', 'ngh'], full: 'cái ghế', emoji: '🪑', rule: 'Trước chữ e, ê, i ta viết âm gh.' },
    { blank: '___i nhớ', answer: 'gh', wrong: ['g', 'ng', 'd'], full: 'ghi nhớ', emoji: '📝', rule: 'Trước chữ i ta viết âm gh.' },
    { blank: 'con ___ẹ', answer: 'gh', wrong: ['g', 'ng', 'kh'], full: 'con ghẹ', emoji: '🦀', rule: 'Trước chữ e ta viết âm gh.' },
    { blank: 'gồ ___ề', answer: 'gh', wrong: ['g', 'ng', 'r'], full: 'gồ ghề', emoji: '🪨', rule: 'Trước chữ ê ta viết âm gh.' },
    { blank: 'con ___à', answer: 'g', wrong: ['gh', 'ng', 'ngh'], full: 'con gà', emoji: '🐓', rule: 'Trước chữ a, o, ô, ơ, u, ư ta viết âm g.' },
    { blank: 'bàn ___ỗ', answer: 'g', wrong: ['gh', 'ng', 'c'], full: 'bàn gỗ', emoji: '🪵', rule: 'Trước chữ ô ta viết âm g.' },
    { blank: 'hạt ___ạo', answer: 'g', wrong: ['gh', 'r', 'd'], full: 'hạt gạo', emoji: '🌾', rule: 'Trước chữ a ta viết âm g.' },
    { blank: '___ặp gỡ', answer: 'g', wrong: ['gh', 'ng', 'd'], full: 'gặp gỡ', emoji: '🤝', rule: 'Trước chữ ă ta viết âm g.' },

    // Quy tắc ng / ngh
    { blank: 'con ___é', answer: 'ngh', wrong: ['ng', 'g', 'gh'], full: 'con nghé', emoji: '🐃', rule: 'Trước chữ e, ê, i ta viết âm ngh.' },
    { blank: 'lắng ___e', answer: 'ngh', wrong: ['ng', 'nh', 'gh'], full: 'lắng nghe', emoji: '👂', rule: 'Trước chữ e ta viết âm ngh.' },
    { blank: 'suy ___ĩ', answer: 'ngh', wrong: ['ng', 'nh', 'gh'], full: 'suy nghĩ', emoji: '💭', rule: 'Trước chữ i ta viết âm ngh.' },
    { blank: 'củ ___ệ', answer: 'ngh', wrong: ['ng', 'gh', 'nh'], full: 'củ nghệ', emoji: '🫚', rule: 'Trước chữ ê ta viết âm ngh.' },
    { blank: 'nghỉ ___ơi', answer: 'ng', wrong: ['ngh', 'gh', 'nh'], full: 'nghỉ ngơi', emoji: '🛋️', rule: 'Trước chữ ơ ta viết âm ng.' },
    { blank: 'bắp ___ô', answer: 'ng', wrong: ['ngh', 'g', 'nh'], full: 'bắp ngô', emoji: '🌽', rule: 'Trước chữ ô ta viết âm ng.' },
    { blank: 'con ___ựa', answer: 'ng', wrong: ['ngh', 'nh', 'g'], full: 'con ngựa', emoji: '🐴', rule: 'Trước chữ ư ta viết âm ng.' },
    { blank: '___ôi sao', answer: 'ng', wrong: ['ngh', 'nh', 'g'], full: 'ngôi sao', emoji: '⭐', rule: 'Trước chữ ô ta viết âm ng.' },

    // Phân biệt s / x, ch / tr, l / n, d / gi / r
    { blank: 'dòng ___ông', answer: 's', wrong: ['x', 'ch', 'tr'], full: 'dòng sông', emoji: '🏞️', rule: 'Viết đúng chính tả là "dòng sông" (âm s).' },
    { blank: '___inh đẹp', answer: 'x', wrong: ['s', 'ch', 'd'], full: 'xinh đẹp', emoji: '🌷', rule: 'Viết đúng chính tả là "xinh đẹp" (âm x).' },
    { blank: 'chim ___ẻ', answer: 's', wrong: ['x', 'ch', 'r'], full: 'chim sẻ', emoji: '🐦', rule: 'Viết đúng chính tả là "chim sẻ" (âm s).' },
    { blank: 'mùa ___uân', answer: 'x', wrong: ['s', 'd', 'ch'], full: 'mùa xuân', emoji: '🌺', rule: 'Viết đúng chính tả là "mùa xuân" (âm x).' },
    { blank: 'bầu ___ời', answer: 'tr', wrong: ['ch', 't', 'th'], full: 'bầu trời', emoji: '🌤️', rule: 'Viết đúng chính tả là "bầu trời" (âm tr).' },
    { blank: 'con ___im', answer: 'ch', wrong: ['tr', 'x', 's'], full: 'con chim', emoji: '🕊️', rule: 'Viết đúng chính tả là "con chim" (âm ch).' },
    { blank: 'cây ___e', answer: 'tr', wrong: ['ch', 'kh', 't'], full: 'cây tre', emoji: '🎋', rule: 'Viết đúng chính tả là "cây tre" (âm tr).' },
    { blank: 'quả ___anh', answer: 'ch', wrong: ['tr', 'x', 's'], full: 'quả chanh', emoji: '🍋', rule: 'Viết đúng chính tả là "quả chanh" (âm ch).' },
    { blank: 'bông ___úa', answer: 'l', wrong: ['n', 'nh', 'r'], full: 'bông lúa', emoji: '🌾', rule: 'Viết đúng chính tả là "bông lúa" (âm l).' },
    { blank: '___ắng ấm', answer: 'n', wrong: ['l', 'nh', 'm'], full: 'nắng ấm', emoji: '☀️', rule: 'Viết đúng chính tả là "nắng ấm" (âm n).' },
    { blank: 'cô ___áo', answer: 'gi', wrong: ['d', 'r', 'x'], full: 'cô giáo', emoji: '👩‍🏫', rule: 'Viết đúng chính tả là "cô giáo" (âm gi).' },
    { blank: 'cơn ___ió', answer: 'gi', wrong: ['d', 'r', 'v'], full: 'cơn gió', emoji: '🍃', rule: 'Viết đúng chính tả là "cơn gió" (âm gi).' },
    { blank: 'con ___iều', answer: 'd', wrong: ['gi', 'r', 'v'], full: 'con diều', emoji: '🪁', rule: 'Viết đúng chính tả là "con diều" (âm d).' },
    { blank: 'khu ___ừng', answer: 'r', wrong: ['d', 'gi', 'g'], full: 'khu rừng', emoji: '🌲', rule: 'Viết đúng chính tả là "khu rừng" (âm r).' }
  ];

  // Từ viết đúng chính tả hoàn chỉnh (phân biệt hỏi/ngã, s/x, tr/ch)
  const CORRECT_WORD_SETS = [
    { correct: 'chăm chỉ', wrong: ['trăm chỉ', 'chăm trỉ', 'trăm trỉ'], hint: 'Đức tính siêng năng học tập' },
    { correct: 'vui vẻ', wrong: ['vui vẽ', 'dui vẻ', 'vui dẻ'], hint: 'Tâm trạng tươi cười hạnh phúc' },
    { correct: 'sạch sẽ', wrong: ['xạch sẽ', 'sạch sẻ', 'xạch sẻ'], hint: 'Gọn gàng, không có bụi bẩn' },
    { correct: 'ngăn nắp', wrong: ['nghăn nắp', 'ngăn lắp', 'nhăn nắp'], hint: 'Xếp đồ dùng gọn gàng đúng chỗ' },
    { correct: 'lễ phép', wrong: ['lể phép', 'nễ phép', 'nể phép'], hint: 'Biết chào hỏi người lớn' },
    { correct: 'dũng cảm', wrong: ['dủng cảm', 'giũng cảm', 'rũng cảm'], hint: 'Không sợ khó khăn' },
    { correct: 'trường học', wrong: ['chường học', 'trườn học', 'chườn học'], hint: 'Nơi bé đến lớp mỗi ngày' },
    { correct: 'quyển vở', wrong: ['quyển vỡ', 'cuyển vở', 'kiển vở'], hint: 'Đồ dùng để bé tập viết' },
    { correct: 'buổi sáng', wrong: ['buỗi sáng', 'buổi xáng', 'buỗi xáng'], hint: 'Thời gian mặt trời mới mọc' },
    { correct: 'chia sẻ', wrong: ['chia sẽ', 'tria sẻ', 'tria sẽ'], hint: 'Biết nhường nhịn và san sẻ với bạn' },
    { correct: 'giữ gìn', wrong: ['dữ gìn', 'giử gìn', 'rữ rìn'], hint: 'Bảo vệ sách vở luôn mới' },
    { correct: 'nghỉ hè', wrong: ['ngỉ hè', 'nghĩ hè', 'ngĩ hè'], hint: 'Kỳ nghỉ sau khi kết thúc năm học' }
  ];

  // Kho câu Lớp 1 để Sắp xếp từ thành câu hoàn chỉnh (4 - 6 thẻ từ)
  const SENTENCE_BANK = [
    ['Bé', 'đi học', 'đúng giờ'],
    ['Mẹ', 'kể chuyện', 'cho bé', 'nghe'],
    ['Cô giáo', 'dạy em', 'tập viết', 'chữ đẹp'],
    ['Đàn chim', 'hót vang', 'trên', 'cành cây'],
    ['Em', 'rất yêu', 'ông bà', 'cha mẹ'],
    ['Bầu trời', 'mùa thu', 'trong xanh', 'cao vời'],
    ['Con mèo', 'nằm ngủ', 'ngoài', 'hiên nhà'],
    ['Bố', 'dẫn em', 'đi chơi', 'công viên'],
    ['Chúng em', 'xếp hàng', 'vào lớp', 'ngay ngắn'],
    ['Hoa phượng', 'nở đỏ', 'rực rỡ', 'sân trường'],
    ['Con ong', 'chăm chỉ', 'đi tìm', 'mật ngọt'],
    ['Bà ngoại', 'trồng nhiều', 'rau xanh', 'trong vườn'],
    ['Ánh trăng', 'tỏa sáng', 'khắp', 'xóm làng'],
    ['Em', 'giữ gìn', 'sách vở', 'sạch đẹp'],
    ['Chú gà trống', 'gáy vang', 'gọi mặt trời', 'dậy'],
    ['Mùa xuân', 'trăm hoa', 'đua nhau', 'khoe sắc'],
    ['Bạn Lan', 'giúp mẹ', 'quét nhà', 'sạch sẽ'],
    ['Cơn mưa', 'làm mát', 'cả khu vườn', 'nhỏ'],
    ['Đàn cá', 'bơi lội', 'tung tăng', 'dưới hồ'],
    ['Em', 'chào ông bà', 'trước khi', 'đến trường']
  ];

  // Điền từ thích hợp vào câu
  const FILL_SENTENCE_BANK = [
    { sentence: 'Buổi sáng, ông mặt trời mọc ở đằng ___.', answer: 'đông', options: ['đông', 'đêm', 'mưa', 'lạnh'] },
    { sentence: 'Cô giáo dạy chúng em ___ bài và viết chữ.', answer: 'đọc', options: ['đọc', 'bơi', 'bay', 'ngủ'] },
    { sentence: 'Trước khi ăn cơm, bé nhớ rửa ___ sạch sẽ.', answer: 'tay', options: ['tay', 'áo', 'sách', 'cặp'] },
    { sentence: 'Chú chim sâu bắt sâu bảo vệ ___ lá xanh tươi.', answer: 'cây', options: ['cây', 'bàn', 'ghế', 'đèn'] },
    { sentence: 'Gặp người lớn tuổi, bé khoanh tay ___ lễ phép.', answer: 'chào', options: ['chào', 'chạy', 'nhảy', 'trốn'] },
    { sentence: 'Mùa hè nắng ấm, tiếng ve kêu râm ran trên vòm ___.', answer: 'lá', options: ['lá', 'sông', 'đá', 'vở'] },
    { sentence: 'Khi qua đường, chúng em tuân thủ đèn ___ giao thông.', answer: 'tín hiệu', options: ['tín hiệu', 'ông sao', 'học bài', 'lồng'] },
    { sentence: 'Đôi bàn tay mẹ dịu dàng ___ giấc ngủ cho em.', answer: 'ru', options: ['ru', 'đá', 'vẽ', 'cắt'] },
    { sentence: 'Cây bàng sân trường tỏa bóng ___ cho chúng em vui chơi.', answer: 'mát', options: ['mát', 'nóng', 'cay', 'mặn'] },
    { sentence: 'Bạn Minh rất chăm học nên luôn viết chữ ___ và rõ ràng.', answer: 'đẹp', options: ['đẹp', 'ồn', 'cao', 'xa'] },
    { sentence: 'Đêm rằm Trung thu, chúng em cùng nhau phá cỗ trông ___.', answer: 'trăng', options: ['trăng', 'mây', 'mưa', 'nắng'] },
    { sentence: 'Con trâu chăm chỉ giúp bác nông dân cày ___ ngoài đồng.', answer: 'ruộng', options: ['ruộng', 'nhà', 'sân', 'lớp'] }
  ];

  // Kho bài Đọc Hiểu ngắn chuẩn Lớp 1
  const READING_PASSAGES = [
    {
      title: 'Buổi sáng ở quê',
      text: 'Sáng sớm, gà trống gáy ò ó o gọi mọi người thức dậy. Ông mặt trời nhô lên sau lũy tre làng. Trên cành cây, chim chích bông nhảy nhót bắt sâu cho vườn rau của bà.',
      questions: [
        {
          q: 'Con vật nào gáy ò ó o gọi mọi người thức dậy?',
          answer: 'Gà trống',
          options: ['Gà trống', 'Chim sẻ', 'Mèo con', 'Cún con']
        },
        {
          q: 'Chim chích bông làm việc gì trên cành cây?',
          answer: 'Bắt sâu cho vườn rau',
          options: ['Bắt sâu cho vườn rau', 'Nằm ngủ dưới nắng', 'Tập bơi dưới hồ', 'Tha rơm làm tổ']
        }
      ]
    },
    {
      title: 'Giờ ra chơi',
      text: 'Tiếng trống tùng tùng vang lên báo hiệu giờ ra chơi. Sân trường rộn ràng tiếng cười nói. Nhóm bạn nam đá cầu dưới gốc bàng. Nhóm bạn nữ nhảy dây vui vẻ.',
      questions: [
        {
          q: 'Âm thanh nào báo hiệu giờ ra chơi đến?',
          answer: 'Tiếng trống trường',
          options: ['Tiếng trống trường', 'Tiếng mưa rơi', 'Tiếng còi xe', 'Tiếng chuông đồng hồ']
        },
        {
          q: 'Nhóm bạn nam chơi trò gì dưới gốc bàng?',
          answer: 'Đá cầu',
          options: ['Đá cầu', 'Nhảy dây', 'Trốn tìm', 'Thả diều']
        }
      ]
    },
    {
      title: 'Món quà của Hà',
      text: 'Hôm nay là sinh nhật bà ngoại. Hà tự tay vẽ bức tranh ngôi nhà có khóm hoa cúc vàng tặng bà. Bà ôm Hà vào lòng và khen Hà ngoan, khéo tay.',
      questions: [
        {
          q: 'Bạn Hà đã tặng bà ngoại món quà gì?',
          answer: 'Bức tranh Hà tự vẽ',
          options: ['Bức tranh Hà tự vẽ', 'Một chiếc khăn len', 'Một hộp bánh ngọt', 'Một quyển truyện tranh']
        },
        {
          q: 'Trong bức tranh của Hà có loài hoa gì?',
          answer: 'Hoa cúc vàng',
          options: ['Hoa cúc vàng', 'Hoa sen hồng', 'Hoa phượng đỏ', 'Hoa hướng dương']
        }
      ]
    },
    {
      title: 'Cây xoài của ông',
      text: 'Trước sân nhà ông nội có cây xoài cát rất to. Mùa hè đến, từng chùm xoài chín vàng ươm, tỏa hương thơm ngát. Ông hái những quả xoài ngọt nhất phần cho hai anh em.',
      questions: [
        {
          q: 'Cây xoài của ông nội được trồng ở đâu?',
          answer: 'Trước sân nhà ông',
          options: ['Trước sân nhà ông', 'Bên bờ suối nhỏ', 'Trên đồi cao', 'Ở sân trường']
        },
        {
          q: 'Khi chín vào mùa hè, quả xoài có màu gì?',
          answer: 'Vàng ươm',
          options: ['Vàng ươm', 'Tím biếc', 'Xanh dương', 'Trắng tinh']
        }
      ]
    },
    {
      title: 'Đôi bạn tốt',
      text: 'Trời bất chợt đổ cơn mưa rào khi tan học. Nam có áo mưa nhưng An lại quên mang ô. Nam liền mở rộng chiếc áo mưa che chung để hai bạn cùng về nhà khô ráo.',
      questions: [
        {
          q: 'Chuyện gì xảy ra khi hai bạn vừa tan học?',
          answer: 'Trời đổ cơn mưa rào',
          options: ['Trời đổ cơn mưa rào', 'Trời nắng chói chang', 'Có cầu vồng xuất hiện', 'Gió mùa đông thổi']
        },
        {
          q: 'Bạn Nam đã làm gì để giúp bạn An?',
          answer: 'Che chung áo mưa với An',
          options: ['Che chung áo mưa với An', 'Chạy về nhà một mình', 'Ở lại lớp đọc truyện', 'Gọi điện cho cô giáo']
        }
      ]
    },
    {
      title: 'Chú mèo Mun',
      text: 'Nhà bé Mai nuôi một chú mèo tên là Mun. Bộ lông của Mun đen mượt như nhung, đôi mắt tròn xoe sáng long lanh. Mỗi khi Mai học bài xong, Mun lại quấn quýt bên chân bé.',
      questions: [
        {
          q: 'Bộ lông của chú mèo Mun có màu gì?',
          answer: 'Đen mượt như nhung',
          options: ['Đen mượt như nhung', 'Trắng muốt như bông', 'Vàng rực như nắng', 'Xám tro']
        },
        {
          q: 'Khi nào mèo Mun quấn quýt bên chân bé Mai?',
          answer: 'Khi Mai học bài xong',
          options: ['Khi Mai học bài xong', 'Khi trời đang mưa', 'Khi Mai đi ngủ', 'Khi Mai đến trường']
        }
      ]
    },
    {
      title: 'Hồ sen mùa hạ',
      text: 'Mùa hạ về, đầm sen đầu làng nở hoa hồng thắm. Lá sen xanh mát xòe rộng như những chiếc ô nhỏ trên mặt nước. Gió thổi qua mang theo hương sen thơm dịu khắp xóm.',
      questions: [
        {
          q: 'Hoa sen trong đầm nở vào mùa nào?',
          answer: 'Mùa hạ',
          options: ['Mùa hạ', 'Mùa đông', 'Mùa thu', 'Đêm giao thừa']
        },
        {
          q: 'Lá sen được so sánh giống với đồ vật gì?',
          answer: 'Những chiếc ô nhỏ',
          options: ['Những chiếc ô nhỏ', 'Những chiếc thuyền buồm', 'Những quả bóng tròn', 'Những dải lụa đào']
        }
      ]
    },
    {
      title: 'Bé tập làm việc nhà',
      text: 'Chủ nhật được nghỉ học, bé Khôi phụ mẹ nhặt rau và lau bàn ăn. Tuy bàn tay còn nhỏ nhưng Khôi làm rất cẩn thận. Bố mẹ mỉm cười tự hào vì Khôi đã biết giúp đỡ gia đình.',
      questions: [
        {
          q: 'Vào ngày Chủ nhật, bé Khôi đã phụ mẹ việc gì?',
          answer: 'Nhặt rau và lau bàn ăn',
          options: ['Nhặt rau và lau bàn ăn', 'Sửa xe đạp', 'Tưới cây ngoài đồng', 'May quần áo mới']
        },
        {
          q: 'Vì sao bố mẹ tự hào về bé Khôi?',
          answer: 'Vì Khôi biết giúp đỡ gia đình',
          options: ['Vì Khôi biết giúp đỡ gia đình', 'Vì Khôi chạy rất nhanh', 'Vì Khôi có đồ chơi mới', 'Vì Khôi ngủ dậy muộn']
        }
      ]
    }
  ];

  const EXAM_LEVELS = [
    { id: 1, range: [1, 100], title: 'Cấp độ 1 (Đề 1 - 100)', subtitle: 'Nhận biết 29 chữ cái, âm đầu & 6 thanh điệu' },
    { id: 2, range: [101, 200], title: 'Cấp độ 2 (Đề 101 - 200)', subtitle: 'Ghép vần, nhận diện từ vựng qua tranh & nối từ' },
    { id: 3, range: [201, 300], title: 'Cấp độ 3 (Đề 201 - 300)', subtitle: 'Chính tả Lớp 1: c/k, g/gh, ng/ngh, s/x, ch/tr, hỏi/ngã' },
    { id: 4, range: [301, 400], title: 'Cấp độ 4 (Đề 301 - 400)', subtitle: 'Điền từ theo chủ điểm & Sắp xếp từ thành câu' },
    { id: 5, range: [401, 500], title: 'Cấp độ 5 (Đề 401 - 500)', subtitle: 'Đọc hiểu đoạn văn & Đề tổng hợp Tiếng Việt Lớp 1' }
  ];

  // Các hàm sinh câu hỏi Tiếng Việt
  function genLetterCaseQuestion(rng) {
    const item = KidVisuals.pick(rng, ALPHABET);
    const askLower = rng() > 0.5;
    const pool = KidVisuals.shuffle(rng, ALPHABET.filter(a => a.upper !== item.upper)).slice(0, 3);
    if (askLower) {
      const options = KidVisuals.shuffle(rng, [item.lower, ...pool.map(p => p.lower)]);
      return {
        type: 'choice',
        prompt: `Chữ in thường tương ứng của chữ "${item.upper}" là chữ nào?`,
        speakText: `Chữ in thường tương ứng của chữ ${item.sound} là chữ nào?`,
        visualHtml: `<div style="font-size:4rem;font-weight:900;color:#ea580c">${item.upper} ➔ ?</div>`,
        options,
        answer: item.lower,
        explanation: `Chữ in hoa "${item.upper}" viết in thường là "${item.lower}" (ví dụ: ${item.word} ${item.emoji}).`
      };
    } else {
      const options = KidVisuals.shuffle(rng, [item.upper, ...pool.map(p => p.upper)]);
      return {
        type: 'choice',
        prompt: `Chữ in hoa của chữ "${item.lower}" là chữ nào?`,
        speakText: `Chữ in hoa của chữ ${item.sound} là chữ nào?`,
        visualHtml: `<div style="font-size:4rem;font-weight:900;color:#ea580c">${item.lower} ➔ ?</div>`,
        options,
        answer: item.upper,
        explanation: `Chữ "${item.lower}" khi viết in hoa là "${item.upper}".`
      };
    }
  }

  function genPictureWordQuestion(rng) {
    const target = KidVisuals.pick(rng, VOCAB_BANK);
    const others = KidVisuals.shuffle(rng, VOCAB_BANK.filter(v => v.word !== target.word)).slice(0, 3);
    const options = KidVisuals.shuffle(rng, [target.word, ...others.map(o => o.word)]);
    return {
      type: 'choice',
      prompt: `Hình ảnh dưới đây chỉ sự vật nào?`,
      speakText: `Hình ảnh dưới đây chỉ sự vật nào?`,
      visualHtml: `<div style="font-size:5rem;line-height:1.1">${target.emoji}</div>`,
      options,
      answer: target.word,
      explanation: `Hình minh họa là "${target.word}" ${target.emoji}.`
    };
  }

  function genToneIdentifyQuestion(rng) {
    const target = KidVisuals.pick(rng, VOCAB_BANK);
    const lastSyllable = target.word.split(' ').pop();
    const allToneNames = ['Thanh ngang', 'Thanh huyền', 'Thanh sắc', 'Thanh hỏi', 'Thanh ngã', 'Thanh nặng'];
    const others = KidVisuals.shuffle(rng, allToneNames.filter(t => t !== target.tone)).slice(0, 3);
    const options = KidVisuals.shuffle(rng, [target.tone, ...others]);
    return {
      type: 'choice',
      prompt: `Tiếng "${lastSyllable}" trong từ "${target.word}" mang thanh điệu gì?`,
      speakText: `Tiếng ${lastSyllable} trong từ ${target.word} mang thanh điệu gì?`,
      visualHtml: `<div style="font-size:2.4rem;font-weight:900;color:#c2410c">${target.emoji} ${target.word}</div>`,
      options,
      answer: target.tone,
      explanation: `Tiếng "${lastSyllable}" trong từ "${target.word}" mang ${target.tone}.`
    };
  }

  function genRhymeQuestion(rng) {
    const target = KidVisuals.pick(rng, VOCAB_BANK.filter(v => v.rhyme.length >= 2));
    const lastSyllable = target.word.split(' ').pop();
    const allRhymes = Array.from(new Set(VOCAB_BANK.map(v => v.rhyme).filter(r => r !== target.rhyme)));
    const others = KidVisuals.shuffle(rng, allRhymes).slice(0, 3);
    const options = KidVisuals.shuffle(rng, [target.rhyme, ...others]);
    return {
      type: 'choice',
      prompt: `Tiếng "${lastSyllable}" trong từ "${target.word}" có chứa vần nào dưới đây?`,
      speakText: `Tiếng ${lastSyllable} trong từ ${target.word} có chứa vần nào dưới đây?`,
      visualHtml: `<div style="font-size:2.5rem;font-weight:900;color:#ea580c">${target.emoji} ${target.word}</div>`,
      options,
      answer: target.rhyme,
      explanation: `Tiếng "${lastSyllable}" gồm âm đầu ghép với vần "${target.rhyme}".`
    };
  }

  function genTopicWordQuestion(rng) {
    const topics = ['Loài vật', 'Cây quả', 'Trường học', 'Gia đình'];
    const targetTopic = KidVisuals.pick(rng, topics);
    const correctItem = KidVisuals.pick(rng, VOCAB_BANK.filter(v => v.topic === targetTopic));
    const distractors = KidVisuals.shuffle(rng, VOCAB_BANK.filter(v => v.topic !== targetTopic)).slice(0, 3);
    const options = KidVisuals.shuffle(rng, [
      `${correctItem.emoji} ${correctItem.word}`,
      ...distractors.map(d => `${d.emoji} ${d.word}`)
    ]);
    return {
      type: 'choice',
      prompt: `Từ ngữ nào dưới đây thuộc chủ điểm "${targetTopic}"?`,
      speakText: `Từ ngữ nào dưới đây thuộc chủ điểm ${targetTopic}?`,
      visualHtml: `<div style="font-size:1.35rem;font-weight:900;color:#9a3412;background:#ffedd5;padding:10px 22px;border-radius:14px">📚 Chủ điểm: ${targetTopic}</div>`,
      options,
      answer: `${correctItem.emoji} ${correctItem.word}`,
      explanation: `"${correctItem.word}" thuộc nhóm từ ngữ chủ điểm "${targetTopic}".`
    };
  }

  function genSpellingRuleQuestion(rng) {
    const item = KidVisuals.pick(rng, SPELLING_BANK);
    const options = KidVisuals.shuffle(rng, [item.answer, ...item.wrong]);
    return {
      type: 'choice',
      prompt: `Chọn âm đúng điền vào chỗ trống: "${item.blank}"`,
      speakText: `Chọn âm đúng điền vào chỗ trống để tạo thành từ ${item.full}.`,
      visualHtml: `<div style="font-size:2.6rem;font-weight:900;color:#c2410c">${item.emoji} ${item.blank}</div>`,
      options,
      answer: item.answer,
      explanation: `Từ đúng là "${item.full}". ${item.rule}`
    };
  }

  function genCorrectWordSpelling(rng) {
    const item = KidVisuals.pick(rng, CORRECT_WORD_SETS);
    const options = KidVisuals.shuffle(rng, [item.correct, ...item.wrong]);
    return {
      type: 'choice',
      prompt: `Từ nào dưới đây viết ĐÚNG chính tả? (${item.hint})`,
      speakText: `Từ nào dưới đây viết đúng chính tả, có nghĩa là ${item.hint}?`,
      visualHtml: `<div style="font-size:1.25rem;font-weight:800;color:#475569">💡 Gợi ý: ${item.hint}</div>`,
      options,
      answer: item.correct,
      explanation: `Cách viết đúng chính tả Tiếng Việt là "${item.correct}".`
    };
  }

  function genSentenceOrderQuestion(rng) {
    const words = KidVisuals.pick(rng, SENTENCE_BANK);
    let shuffled = KidVisuals.shuffle(rng, words);
    if (shuffled.join(' ') === words.join(' ')) {
      const tmp = shuffled[0];
      shuffled[0] = shuffled[1];
      shuffled[1] = tmp;
    }
    return {
      type: 'order',
      prompt: 'Bấm chọn từng thẻ từ để sắp xếp thành câu hoàn chỉnh và đúng nghĩa:',
      speakText: 'Bấm chọn từng thẻ từ để sắp xếp thành câu Tiếng Việt hoàn chỉnh.',
      visualHtml: '',
      tokens: shuffled,
      answerTokens: words,
      joinWith: ' ',
      explanation: `Câu hoàn chỉnh đúng là: "${words.join(' ')}."`
    };
  }

  function genFillSentenceQuestion(rng) {
    const item = KidVisuals.pick(rng, FILL_SENTENCE_BANK);
    const options = KidVisuals.shuffle(rng, item.options);
    return {
      type: 'choice',
      prompt: `Chọn từ thích hợp điền vào câu sau:`,
      speakText: item.sentence.replace('___', 'ô trống'),
      visualHtml: `<div class="oly-paper" style="font-size:1.45rem;font-weight:900;color:#1e293b">${item.sentence.replace('___', '<span style="color:#ea580c">[ ... ]</span>')}</div>`,
      options,
      answer: item.answer,
      explanation: `Câu hoàn chỉnh: "${item.sentence.replace('___', item.answer)}"`
    };
  }

  function genMatchingPictureWord(rng) {
    const chosen = KidVisuals.shuffle(rng, VOCAB_BANK).slice(0, 4);
    const pairs = chosen.map(c => ({ left: c.emoji, right: c.word }));
    return {
      type: 'match',
      prompt: 'Bấm nối mỗi hình ảnh ở cột bên trái với từ Tiếng Việt đúng ở cột bên phải:',
      speakText: 'Bấm nối mỗi hình ảnh ở cột bên trái với từ Tiếng Việt đúng ở cột bên phải.',
      pairs,
      rightShuffled: KidVisuals.shuffle(rng, pairs.map(p => p.right)),
      explanation: pairs.map(p => `${p.left} = ${p.right}`).join(' ; ')
    };
  }

  function genReadingComprehensionPair(rng) {
    const passage = KidVisuals.pick(rng, READING_PASSAGES);
    return passage.questions.map(qItem => ({
      type: 'choice',
      prompt: `Đọc bài "${passage.title}" và trả lời: ${qItem.q}`,
      speakText: `${passage.title}. ${passage.text} Câu hỏi: ${qItem.q}`,
      visualHtml: `
        <div class="reading-passage-box">
          <div style="color:#c2410c;font-size:1.1rem;margin-bottom:6px">📖 Bài đọc: ${passage.title}</div>
          <div>${passage.text}</div>
        </div>
      `,
      options: KidVisuals.shuffle(rng, qItem.options),
      answer: qItem.answer,
      explanation: `Theo nội dung bài đọc "${passage.title}", đáp án đúng là: "${qItem.answer}".`
    }));
  }

  // Sinh trọn bộ Đề Tiếng Việt số examId (1..500), mỗi đề 10 câu tương tác trực quan
  function getExam(examId) {
    const id = Math.max(1, Math.min(500, Number(examId) || 1));
    const rng = KidVisuals.createPRNG(500000 + id * 6971);
    const levelIndex = Math.min(5, Math.ceil(id / 100));
    const levelMeta = EXAM_LEVELS[levelIndex - 1];
    const questions = [];

    if (levelIndex === 1) {
      // Cấp độ 1 (Đề 1-100): Chữ cái, Thanh điệu & Từ vựng cơ bản
      questions.push(genLetterCaseQuestion(rng));
      questions.push(genPictureWordQuestion(rng));
      questions.push(genToneIdentifyQuestion(rng));
      questions.push(genLetterCaseQuestion(rng));
      questions.push(genPictureWordQuestion(rng));
      questions.push(genToneIdentifyQuestion(rng));
      questions.push(genMatchingPictureWord(rng));
      questions.push(genTopicWordQuestion(rng));
      questions.push(genSpellingRuleQuestion(rng));
      questions.push(genPictureWordQuestion(rng));
    } else if (levelIndex === 2) {
      // Cấp độ 2 (Đề 101-200): Ghép vần, nhận diện vần & từ vựng
      questions.push(genRhymeQuestion(rng));
      questions.push(genPictureWordQuestion(rng));
      questions.push(genRhymeQuestion(rng));
      questions.push(genToneIdentifyQuestion(rng));
      questions.push(genMatchingPictureWord(rng));
      questions.push(genTopicWordQuestion(rng));
      questions.push(genRhymeQuestion(rng));
      questions.push(genSpellingRuleQuestion(rng));
      questions.push(genFillSentenceQuestion(rng));
      questions.push(genSentenceOrderQuestion(rng));
    } else if (levelIndex === 3) {
      // Cấp độ 3 (Đề 201-300): Chính tả Lớp 1 trọng tâm
      questions.push(genSpellingRuleQuestion(rng));
      questions.push(genCorrectWordSpelling(rng));
      questions.push(genSpellingRuleQuestion(rng));
      questions.push(genRhymeQuestion(rng));
      questions.push(genCorrectWordSpelling(rng));
      questions.push(genSpellingRuleQuestion(rng));
      questions.push(genMatchingPictureWord(rng));
      questions.push(genFillSentenceQuestion(rng));
      questions.push(genSentenceOrderQuestion(rng));
      questions.push(genToneIdentifyQuestion(rng));
    } else if (levelIndex === 4) {
      // Cấp độ 4 (Đề 301-400): Từ ngữ chủ điểm & Sắp xếp câu
      questions.push(genTopicWordQuestion(rng));
      questions.push(genFillSentenceQuestion(rng));
      questions.push(genSentenceOrderQuestion(rng));
      questions.push(genSpellingRuleQuestion(rng));
      questions.push(genFillSentenceQuestion(rng));
      questions.push(genSentenceOrderQuestion(rng));
      questions.push(genCorrectWordSpelling(rng));
      questions.push(genMatchingPictureWord(rng));
      const [readQ1] = genReadingComprehensionPair(rng);
      questions.push(readQ1);
      questions.push(genRhymeQuestion(rng));
    } else {
      // Cấp độ 5 (Đề 401-500): Đọc hiểu & Tổng hợp Tiếng Việt Lớp 1
      const [readQ1, readQ2] = genReadingComprehensionPair(rng);
      questions.push(readQ1);
      questions.push(readQ2);
      questions.push(genSpellingRuleQuestion(rng));
      questions.push(genCorrectWordSpelling(rng));
      questions.push(genRhymeQuestion(rng));
      questions.push(genTopicWordQuestion(rng));
      questions.push(genFillSentenceQuestion(rng));
      questions.push(genSentenceOrderQuestion(rng));
      questions.push(genMatchingPictureWord(rng));
      questions.push(genSentenceOrderQuestion(rng));
    }

    return {
      id,
      subject: 'viet',
      title: `Đề Tiếng Việt số ${String(id).padStart(3, '0')}`,
      levelTitle: levelMeta.title,
      levelSubtitle: levelMeta.subtitle,
      questions
    };
  }

  return {
    ALPHABET,
    TONES,
    VOWEL_TONE_TABLE,
    BUILDER_CONSONANTS,
    VOCAB_BANK,
    SPELLING_BANK,
    READING_PASSAGES,
    EXAM_LEVELS,
    getExam
  };
})();
