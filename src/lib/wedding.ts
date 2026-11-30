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
 * Ngày, giờ, địa điểm, tên bố mẹ, số điện thoại và tài khoản mừng cưới
 * đang để trống — điền vào các chuỗi bên dưới khi đã chốt.
 */
export const wedding = {
  groom: {
    name: "Trần Trung Hiếu",
    shortName: "Hiếu",
    role: "Chú rể",
    parents: "",
    note: "Chọn một đời bình yên, và chọn người để đi cùng.",
  },
  bride: {
    name: "Tướng Thị Quế",
    shortName: "Quế",
    role: "Cô dâu",
    parents: "",
    note: "Một nụ cười, một bó hoa, và lời hẹn ở lại.",
  },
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
      title: "Bữa cơm",
      time: "Thứ Sáu, 25 tháng 12, 2026",
      hour: "17:00",
      venue: "",
      address: "",
      note: "Âm lịch ngày 17 tháng 11 năm Bính Ngọ",
    },
    {
      id: "an-hoi",
      eyebrow: "Sáng 26",
      title: "Lễ ăn hỏi",
      time: "Thứ Bảy, 26 tháng 12, 2026",
      hour: "7:00",
      venue: "Nhà gái",
      address: "Thôn Khe Đảng, Xã Yên Sơn, tỉnh Tuyên Quang",
      note: "Âm lịch ngày 18 tháng 11 năm Bính Ngọ",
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
  "Q24_4914",
  1200,
  1800,
  "Trần Trung Hiếu và Tướng Thị Quế đứng cạnh nhau trên nền trắng",
);

export const couplePhoto = heroPhoto;

export const quotePhoto = shot(
  "Q24_5369",
  1200,
  1800,
  "Hiếu và Quế nhìn nhau trước rèm đỏ",
);

export const moments = [
  {
    index: "01",
    title: "Nền trắng",
    text: "Hai người đứng cạnh nhau, một bó hoa và chiếc hộp nhẫn. Đơn giản, và đủ để nhớ.",
    photo: shot(
      "Q24_4914",
      1200,
      1800,
      "Hiếu và Quế đứng trên nền trắng, Quế giơ hoa, Hiếu cầm hộp nhẫn",
    ),
  },
  {
    index: "02",
    title: "Hoa đỏ",
    text: "Váy bồng, một bó hoa đỏ, và nụ cười nhìn thẳng về phía trước.",
    photo: shot(
      "Q24_5165",
      1200,
      1800,
      "Quế giơ bó hoa đỏ, Hiếu nắm tay cô dâu",
    ),
  },
  {
    index: "03",
    title: "Lời hứa",
    text: "Trước rèm đỏ, hai người cầm tờ lời hứa. Phần còn lại của câu chuyện là những ngày sẽ tới.",
    photo: shot(
      "Q24_5448",
      1200,
      1800,
      "Hiếu và Quế cầm tờ lời hứa trước rèm đỏ",
    ),
  },
];

export const gallery: Photo[] = [
  shot("Q24_4914", 1200, 1800, "Đứng cạnh nhau trên nền trắng"),
  shot("Q24_5165", 1200, 1800, "Bó hoa đỏ"),
  shot("Q24_5146", 1200, 1800, "Váy bồng và hoa đỏ"),
  shot("Q24_4902", 1200, 1800, "Hoa giơ cao"),
  shot("Q24_4963", 1200, 1800, "Dấu hòa bình"),
  shot("Q24_4976", 1200, 1800, "Cùng chỉ về phía trước"),
  shot("Q24_5187", 1200, 1800, "Chiếc nơ"),
  shot("Q24_5209", 1200, 1800, "Tà váy"),
  shot("Q24_5306", 1200, 1800, "Ly rượu trước rèm đỏ"),
  shot("Q24_5327", 1200, 1800, "Giữa những mảnh kim tuyến"),
  shot("Q24_5365", 1200, 1800, "Hoa trước rèm đỏ"),
  shot("Q24_5369", 1200, 1800, "Nhìn nhau"),
  shot("Q24_5448", 1200, 1800, "Tờ lời hứa"),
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
    description: `Thiệp mời lễ cưới của ${wedding.groom.name} và ${wedding.bride.name}. 17:00 chiều ngày 25 tháng 12 năm 2026, mời quý khách dự bữa cơm thân mật cùng gia đình. Lễ ăn hỏi lúc 7:00 sáng ngày 26 tháng 12 năm 2026 tại nhà gái. Lễ cưới lúc 14:00 cùng ngày tại nhà trai.`,
    startDate: wedding.dateISO,
    endDate: "2026-12-26T23:59:59+07:00",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    eventStatus: "https://schema.org/EventScheduled",
    inLanguage: "vi",
    ...(siteUrl
      ? {
          url: siteUrl,
          image: `${siteUrl}/photos/Q24_4914.webp`,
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
