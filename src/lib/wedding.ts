export type Photo = {
  src: string;
  thumb: string;
  width: number;
  height: number;
  alt: string;
};

export type Ceremony = {
  id: string;
  eyebrow: string;
  title: string;
  time: string;
  /** Giờ đã chốt, ví dụ "7:00". "Chiều" khi chỉ biết buổi, chưa có giờ. */
  hour: string;
  venue: string;
  address: string;
  note: string;
};

export type TimelineItem = {
  time: string;
  title: string;
  detail: string;
};

export type GiftSide = {
  id: string;
  title: string;
  owner: string;
  bank: string;
  account: string;
  /** Đường dẫn ảnh QR trong public, ví dụ "/qr/nha-trai.png". Để trống khi chưa có ảnh. */
  qr: string;
};

export type FamilySide = {
  title: string;
  father: string;
  mother: string;
};

export type Household = {
  id: string;
  title: string;
  /** Tên ngắn hiện trên thiệp, ví dụ "TDP Yên Đô". */
  place: string;
  address: string;
  /** Link Google Maps. Để trống khi chưa có. */
  map: string;
};

function shot(file: string, width: number, height: number, alt: string): Photo {
  return {
    src: `/photos/${file}.webp`,
    thumb: `/photos/${file}-thumb.webp`,
    width,
    height,
    alt,
  };
}

/**
 * Thông tin thiệp cưới.
 * Ngày, giờ, địa điểm, số điện thoại đang để trống — điền vào các chuỗi bên dưới khi đã chốt.
 */
export const wedding = {
  groom: {
    name: "Trần Trung Hiếu",
    shortName: "Trung Hiếu",
    role: "Chú rể",
    parents: "",
    note: "Có Quế, một đời cũng bình yên.",
    portrait: "/photos/groom.webp?v=2",
  },
  bride: {
    name: "Tướng Thị Quế",
    shortName: "Nguyệt Quế",
    role: "Cô dâu",
    parents: "",
    note: "Có Hiếu, một nụ cười cũng đủ.",
    portrait: "/photos/bride.webp?v=2",
  },
  families: [
    {
      title: "Nhà trai",
      father: "Ông Trần Văn Quyến",
      mother: "Bà Lê Thị Hậu",
    },
    {
      title: "Nhà gái",
      father: "Ông Tướng Văn Tấm",
      mother: "Bà Triệu Thị Hạt",
    },
  ] satisfies FamilySide[],
  /** Mốc đếm ngược: giờ lễ cưới tại nhà trai. */
  dateISO: "2026-12-26T14:00:00+07:00",
  dateLabel: "Thứ Bảy, 26 tháng 12, 2026",
  lunarLabel: "Âm lịch ngày 18 tháng 11 năm Bính Ngọ",
  /** Nơi tổ chức lễ, ví dụ: "Đà Nẵng". Bộ ảnh chụp tại Đà Nẵng, không suy ra địa điểm cưới. */
  weddingPlace: "",
  /** Khi đã có tên miền, ví dụ "https://hieuque.example.com". */
  siteUrl: "",
  contact: {
    groomPhone: "",
    bridePhone: "",
  },
  gift: {
    enabled: true,
    note: "Sự hiện diện của quý khách là niềm vui của gia đình chúng tôi.",
    sides: [
      {
        id: "nha-trai",
        title: "Nhà trai",
        owner: "Trần Trung Hiếu",
        bank: "Techcombank",
        account: "9026061997",
        qr: "/qr/nha-trai.png",
      },
      {
        id: "nha-gai",
        title: "Nhà gái",
        owner: "Tướng Thị Quế",
        bank: "Techcombank",
        account: "2006200422",
        qr: "/qr/nha-gai.png?v=2",
      },
    ] satisfies GiftSide[],
  },
  homes: [
    {
      id: "nha-trai",
      title: "Nhà trai",
      place: "TDP Yên Đô",
      address: "Phường Duy Tân, tỉnh Ninh Bình",
      map: "https://www.google.com/maps/search/?api=1&query=20.666764,106.020786",
    },
    {
      id: "nha-gai",
      title: "Nhà gái",
      place: "Thôn Khe Đảng",
      address: "Xã Yên Sơn, tỉnh Tuyên Quang",
      map: "https://www.google.com/maps/place/C%C3%B4ng+N%C3%B4ng+V%E1%BA%ADn+T%E1%BA%A3i+qu%E1%BA%BF+khe+%C4%90%E1%BA%A3ng/@21.8749533,105.1138581,17.68z/data=!4m6!3m5!1s0x3134ab0031115367:0xe701d111b7fd7291!8m2!3d21.874652!4d105.114103!16s%2Fg%2F11x_2y_m9f",
    },
  ] satisfies Household[],
  playlist: [
    {
      id: "hon-ca-yeu",
      title: "Hơn cả yêu",
      artist: "Đức Phúc",
      youtube: "__kGJZ-kPno",
      start: 60,
      end: 104,
    },
  ],
  events: [
    {
      id: "bua-an",
      eyebrow: "Chiều 25",
      title: "Bữa ăn thân mật",
      time: "Thứ Sáu, 25 tháng 12, 2026",
      hour: "17:00",
      venue: "",
      address: "",
      note: "Âm lịch ngày 17 tháng 11 năm Bính Ngọ",
    },
    {
      id: "le-cuoi",
      eyebrow: "Lễ chính",
      title: "Lễ cưới",
      time: "Thứ Bảy, 26 tháng 12, 2026",
      hour: "14:00",
      venue: "Nhà trai",
      address: "TDP Yên Đô, Phường Duy Tân, tỉnh Ninh Bình",
      note: "Âm lịch ngày 18 tháng 11 năm Bính Ngọ",
    },
  ] satisfies Ceremony[],
  /**
   * Lịch trong ngày. Thêm từng mốc khi đã chốt, ví dụ:
   * { time: "08:30", title: "Đón khách", detail: "Tại tư gia nhà gái" }
   */
  timeline: [] as TimelineItem[],
};

export const heroPhoto = shot(
  "a01",
  1200,
  1800,
  "Trần Trung Hiếu và Tướng Thị Quế đứng cạnh nhau trên nền trắng",
);

export const couplePhoto = heroPhoto;

export const quotePhoto = {
  ...shot("quote", 1200, 780, "Hiếu và Quế nhìn nhau trước rèm đỏ"),
  src: "/photos/quote.webp?v=3",
};

export const moments = [
  {
    index: "01",
    title: "Hoa trắng",
    text: "Hoa trắng, cho ngày mới bắt đầu.",
    photo: shot(
      "a01",
      1200,
      1800,
      "Hiếu và Quế đứng trên nền trắng, Quế giơ hoa trắng",
    ),
  },
  {
    index: "02",
    title: "Hoa đỏ",
    text: "Hoa đỏ, cho ngày khoác tay nhau.",
    photo: shot("a05", 1200, 1800, "Quế cầm bó hoa đỏ, Hiếu đứng cạnh"),
  },
  {
    index: "03",
    title: "Lời hứa",
    text: "Lời hứa, cho những ngày ở lại.",
    photo: shot(
      "a13",
      1200,
      1800,
      "Quế cầm tờ lời hứa, Hiếu cầm bó hoa trước rèm đỏ",
    ),
  },
];

export const gallery: Photo[] = [
  shot("a01", 1200, 1800, "Đứng cạnh nhau trên nền trắng"),
  shot("a03", 1200, 1800, "Nhẫn trên ngón tay"),
  shot("a05", 1200, 1800, "Bó hoa đỏ"),
  shot("a07", 1200, 1800, "Nhìn nhau"),
  shot("a08", 1200, 1800, "Quay lại nhìn"),
  shot("a10", 1200, 1800, "Nụ cười trước rèm đỏ"),
  shot("a11", 1200, 1800, "Ly rượu trước rèm đỏ"),
  shot("a13", 1200, 1800, "Tờ lời hứa"),
];

export function displayDate() {
  if (wedding.dateLabel.trim()) return wedding.dateLabel.trim();
  if (!wedding.dateISO.trim()) return "";
  const date = new Date(wedding.dateISO);
  if (Number.isNaN(date.getTime())) return "";
  const formatted = new Intl.DateTimeFormat("vi-VN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Ho_Chi_Minh",
  }).format(date);
  return formatted.charAt(0).toUpperCase() + formatted.slice(1);
}

/** Link mở Google Maps ở tab mới. Ưu tiên link đã ghim, không có thì tìm theo địa chỉ. */
export function mapsHref(address: string, map = "") {
  const direct = map.trim();
  if (direct) return direct;
  const query = address.trim();
  if (!query) return "";
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

/** Bản đồ nhúng ngay trên thiệp, không mở sang trang Google Maps. */
export function mapsEmbed(address: string, map = "") {
  const direct = map.trim();
  const pin = direct.match(/!3d(-?\d+(?:\.\d+)?)!4d(-?\d+(?:\.\d+)?)/);
  const queryParam = direct.match(
    /[?&]query=(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/,
  );
  const at = direct.match(/@(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/);
  const pair = pin || queryParam || at;
  const query = pair ? `${pair[1]},${pair[2]}` : address.trim();
  if (!query) return "";
  return `https://maps.google.com/maps?q=${encodeURIComponent(query)}&z=16&hl=vi&output=embed`;
}

export function zaloHref(phone: string) {
  const digits = phone.replace(/\D/g, "");
  if (!digits) return "";
  const normalized = digits.startsWith("84")
    ? digits
    : digits.startsWith("0")
      ? `84${digits.slice(1)}`
      : digits;
  return `https://zalo.me/${normalized}`;
}

export function weddingJsonLd() {
  if (!wedding.dateISO.trim()) return null;
  const place = wedding.weddingPlace.trim();
  const weddingDay = wedding.events.find((event) => event.id === "le-cuoi");
  const siteUrl = wedding.siteUrl.trim().replace(/\/$/, "");
  return {
    "@context": "https://schema.org",
    "@type": "Event",
    name: `Lễ cưới của ${wedding.groom.name} và ${wedding.bride.name}`,
    description: `Thiệp mời lễ cưới của ${wedding.groom.name} và ${wedding.bride.name}. 17:00 chiều ngày 25 tháng 12 năm 2026, mời quý khách dự bữa ăn thân mật cùng gia đình. Lễ cưới lúc 14:00 ngày 26 tháng 12 năm 2026 tại nhà trai.`,
    startDate: wedding.dateISO,
    endDate: "2026-12-26T23:59:59+07:00",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    eventStatus: "https://schema.org/EventScheduled",
    inLanguage: "vi",
    ...(siteUrl
      ? {
          url: siteUrl,
          image: `${siteUrl}/photos/a01.webp`,
        }
      : {}),
    organizer: [
      { "@type": "Person", name: wedding.groom.name },
      { "@type": "Person", name: wedding.bride.name },
    ],
    ...(place
      ? {
          location: {
            "@type": "Place",
            name: place,
            address: place,
          },
        }
      : {
          location: {
            "@type": "Place",
            name: weddingDay?.venue || "Nhà trai",
            address: weddingDay?.address || "",
          },
        }),
  };
}
