/**
 * Tạo Danh-sach-khach-moi-Hieu-Que.xlsx ở thư mục gốc dự án.
 * Cần exceljs: npm install exceljs --no-save
 * Rồi chạy: node scripts/tao-danh-sach-khach.js
 */
const ExcelJS = require("exceljs");
const path = require("path");

const OUT = path.join(
  __dirname,
  "..",
  "Danh-sach-khach-moi-Hieu-Que.xlsx",
);

const ROWS = 120;
const FIRST = 5;
const LAST = FIRST + ROWS - 1;

const ink = "1C1712";
const ivory = "F6F1E8";
const paper = "FAF7F2";
const gold = "8F7044";
const goldSoft = "E8DCC8";
const cinnabar = "8E2F2B";
const white = "FFFFFF";
const muted = "74695E";

function fill(argb) {
  return { type: "pattern", pattern: "solid", fgColor: { argb } };
}

function border() {
  const edge = { style: "thin", color: { argb: "E5D9C9" } };
  return { top: edge, left: edge, bottom: edge, right: edge };
}

async function main() {
  const workbook = new ExcelJS.Workbook();
  workbook.creator = "Hiếu & Quế";
  workbook.created = new Date("2026-12-18");
  workbook.modified = new Date();

  const lists = workbook.addWorksheet("Danh mục", {
    state: "veryHidden",
  });
  const catalogs = {
    A: ["Anh", "Chị", "Em", "Bạn", "Cô", "Chú", "Bác", "Ông", "Bà", "Cậu", "Dì", "Chú/Bác", "Anh/Chị"],
    B: [
      "Họ hàng nhà trai",
      "Họ hàng nhà gái",
      "Bạn chú rể",
      "Bạn cô dâu",
      "Đồng nghiệp chú rể",
      "Đồng nghiệp cô dâu",
      "Bạn học",
      "Hàng xóm",
      "Thầy cô",
      "Đối tác",
      "Khác",
    ],
    C: ["Nhà trai", "Nhà gái", "Chung"],
    D: ["Chưa kết bạn", "Đã kết bạn", "Đã theo dõi", "Không dùng Facebook"],
    E: [
      "Chưa mời",
      "Đã nhắn Facebook",
      "Đã mời, chờ trả lời",
      "Xác nhận đến",
      "Có thể đến",
      "Không đến được",
      "Mời qua người khác",
    ],
    F: ["Chưa rõ", "Có", "Không"],
    G: ["Hiếu", "Quế", "Cả hai", "Bố mẹ nhà trai", "Bố mẹ nhà gái"],
  };
  Object.entries(catalogs).forEach(([col, values]) => {
    values.forEach((value, index) => {
      lists.getCell(`${col}${index + 1}`).value = value;
    });
  });

  const guests = workbook.addWorksheet("Khách mời", {
    views: [{ state: "frozen", ySplit: 4, activeCell: "B5", showGridLines: false }],
    pageSetup: {
      paperSize: 9,
      orientation: "landscape",
      fitToPage: true,
      fitToWidth: 1,
      fitToHeight: 0,
      horizontalCentered: true,
    },
  });

  guests.pageSetup.margins = {
    left: 0.4,
    right: 0.4,
    top: 0.5,
    bottom: 0.5,
    header: 0.2,
    footer: 0.2,
  };
  guests.headerFooter = {
    oddFooter: "&LHiếu & Quế · 26.12.2026&RTrang &P / &N",
  };

  guests.mergeCells("A1:P1");
  guests.getCell("A1").value = "DANH SÁCH KHÁCH MỜI  ·  TRẦN TRUNG HIẾU  &  TƯỚNG THỊ QUẾ";
  guests.getCell("A1").font = { name: "Calibri", size: 18, bold: true, color: { argb: white } };
  guests.getCell("A1").fill = fill(cinnabar);
  guests.getCell("A1").alignment = { vertical: "middle", horizontal: "left", indent: 1 };

  guests.mergeCells("A2:P2");
  guests.getCell("A2").value =
    "Bữa ăn thân mật 17:00 · Thứ Sáu 25/12/2026     ·     Lễ cưới 14:00 · Thứ Bảy 26/12/2026 · Nhà trai, TDP Yên Đô, Phường Duy Tân, Ninh Bình";
  guests.getCell("A2").font = { name: "Calibri", size: 11, color: { argb: ink } };
  guests.getCell("A2").fill = fill(goldSoft);
  guests.getCell("A2").alignment = { vertical: "middle", horizontal: "left", indent: 1 };

  guests.mergeCells("A3:P3");
  guests.getCell("A3").value =
    "Điền từ dòng 5. Dán link Facebook vào cột H (dạng https://facebook.com/...). Cột I tự mở trang. Lọc tiêu đề để xem ai chưa mời. Xóa dòng ví dụ số 1 trước khi dùng.";
  guests.getCell("A3").font = { name: "Calibri", size: 10, italic: true, color: { argb: muted } };
  guests.getCell("A3").fill = fill(ivory);
  guests.getCell("A3").alignment = { vertical: "middle", horizontal: "left", indent: 1, wrapText: true };

  const headers = [
    "STT",
    "Họ và tên",
    "Xưng hô",
    "Quan hệ",
    "Phía",
    "Số điện thoại",
    "Zalo",
    "Link Facebook",
    "Mở FB",
    "Kết bạn",
    "Trạng thái mời",
    "Số người",
    "Bữa 25/12",
    "Lễ 26/12",
    "Người mời",
    "Ghi chú",
  ];

  headers.forEach((header, index) => {
    const cell = guests.getCell(4, index + 1);
    cell.value = header;
    cell.font = { name: "Calibri", size: 11, bold: true, color: { argb: white } };
    cell.fill = fill(ink);
    cell.alignment = { vertical: "middle", horizontal: "center", wrapText: true };
    cell.border = border();
  });

  const widths = [6, 28, 12, 24, 14, 16, 16, 36, 14, 20, 24, 12, 14, 14, 18, 32];
  widths.forEach((width, index) => {
    guests.getColumn(index + 1).width = width;
  });

  guests.getRow(1).height = 32;
  guests.getRow(2).height = 22;
  guests.getRow(3).height = 32;
  guests.getRow(4).height = 28;

  const example = {
    B: "Nguyễn Văn A",
    C: "Anh",
    D: "Bạn chú rể",
    E: "Nhà trai",
    F: "0900000000",
    G: "0900000000",
    H: "https://facebook.com/ten.nguoi.dung",
    J: "Đã kết bạn",
    K: "Chưa mời",
    L: 2,
    M: "Có",
    N: "Có",
    O: "Hiếu",
    P: "Ví dụ — xóa dòng này",
  };

  for (let row = FIRST; row <= LAST; row++) {
    const stripe = (row - FIRST) % 2 === 0 ? paper : white;
    guests.getRow(row).height = 22;

    guests.getCell(row, 1).value = { formula: `ROW()-4` };
    guests.getCell(row, 9).value = {
      formula: `IF(H${row}="","",HYPERLINK(H${row},"Mở Facebook"))`,
    };

    if (row === FIRST) {
      Object.entries(example).forEach(([col, value]) => {
        guests.getCell(`${col}${row}`).value = value;
      });
    }

    for (let col = 1; col <= 16; col++) {
      const cell = guests.getCell(row, col);
      const isExample = row === FIRST;
      cell.font = {
        name: "Calibri",
        size: 11,
        italic: isExample,
        color: { argb: isExample ? muted : col === 9 ? "1D4E89" : ink },
        underline: col === 9,
      };
      cell.fill = fill(isExample ? "F3E6D8" : stripe);
      cell.border = border();
      cell.alignment = {
        vertical: "middle",
        horizontal: col === 1 || col === 12 ? "center" : "left",
        indent: col === 1 || col === 12 ? 0 : 1,
      };
    }
    guests.getCell(row, 12).numFmt = "0";
  }

  function list(col, letter, count) {
    guests.dataValidations.add(`${col}${FIRST}:${col}${LAST}`, {
      type: "list",
      allowBlank: true,
      formulae: [`'Danh mục'!$${letter}$1:$${letter}$${count}`],
      showErrorMessage: true,
      errorTitle: "Chọn trong danh sách",
      error: "Hãy chọn một giá trị có sẵn, hoặc để trống.",
    });
  }

  list("C", "A", catalogs.A.length);
  list("D", "B", catalogs.B.length);
  list("E", "C", catalogs.C.length);
  list("J", "D", catalogs.D.length);
  list("K", "E", catalogs.E.length);
  list("M", "F", catalogs.F.length);
  list("N", "F", catalogs.F.length);
  list("O", "G", catalogs.G.length);

  guests.autoFilter = { from: "A4", to: `P${LAST}` };
  guests.autoFilter = `A4:P${LAST}`;

  const summary = workbook.addWorksheet("Tổng hợp", {
    views: [{ showGridLines: false }],
  });
  summary.getColumn(1).width = 3;
  summary.getColumn(2).width = 36;
  summary.getColumn(3).width = 16;
  summary.getColumn(4).width = 16;
  summary.getColumn(5).width = 18;
  summary.getColumn(6).width = 22;

  summary.mergeCells("B2:F2");
  summary.getCell("B2").value = "TỔNG HỢP KHÁCH MỜI";
  summary.getCell("B2").font = { name: "Calibri", size: 20, bold: true, color: { argb: white } };
  summary.getCell("B2").fill = fill(cinnabar);
  summary.getCell("B2").alignment = { vertical: "middle", indent: 1 };
  summary.getRow(2).height = 36;

  summary.mergeCells("B3:F3");
  summary.getCell("B3").value =
    "Số liệu tự đếm từ sheet Khách mời. Dòng ví dụ vẫn được tính cho đến khi bạn xóa nội dung cột Họ và tên.";
  summary.getCell("B3").font = { name: "Calibri", size: 10, italic: true, color: { argb: muted } };
  summary.getCell("B3").alignment = { vertical: "middle", wrapText: true, indent: 1 };
  summary.getRow(3).height = 28;

  const named = (row) => `COUNTA('Khách mời'!B${FIRST}:B${LAST})`;

  const blocks = [
    ["B5", "Đã ghi tên", { formula: named() }],
    ["D5", "Tổng số người", { formula: `SUM('Khách mời'!L${FIRST}:L${LAST})` }],
    ["B8", "Chưa mời", { formula: `COUNTIF('Khách mời'!K${FIRST}:K${LAST},"Chưa mời")` }],
    ["D8", "Đã nhắn Facebook", { formula: `COUNTIF('Khách mời'!K${FIRST}:K${LAST},"Đã nhắn Facebook")` }],
    ["B11", "Đã mời, chờ trả lời", { formula: `COUNTIF('Khách mời'!K${FIRST}:K${LAST},"Đã mời, chờ trả lời")` }],
    ["D11", "Xác nhận đến", { formula: `COUNTIF('Khách mời'!K${FIRST}:K${LAST},"Xác nhận đến")` }],
    ["B14", "Có thể đến", { formula: `COUNTIF('Khách mời'!K${FIRST}:K${LAST},"Có thể đến")` }],
    ["D14", "Không đến được", { formula: `COUNTIF('Khách mời'!K${FIRST}:K${LAST},"Không đến được")` }],
    ["B17", "Nhà trai", { formula: `COUNTIF('Khách mời'!E${FIRST}:E${LAST},"Nhà trai")` }],
    ["D17", "Nhà gái", { formula: `COUNTIF('Khách mời'!E${FIRST}:E${LAST},"Nhà gái")` }],
    ["B20", "Có mặt bữa 25/12", { formula: `COUNTIF('Khách mời'!M${FIRST}:M${LAST},"Có")` }],
    ["D20", "Có mặt lễ 26/12", { formula: `COUNTIF('Khách mời'!N${FIRST}:N${LAST},"Có")` }],
  ];

  blocks.forEach(([addr, label, value]) => {
    const cell = summary.getCell(addr);
    cell.value = label;
    cell.font = { name: "Calibri", size: 11, color: { argb: muted } };
    cell.alignment = { vertical: "middle", indent: 1 };
    const valueAddr = addr.replace(/[A-Z]+/, (col) => (col === "B" ? "C" : "E"));
    const valueCell = summary.getCell(valueAddr);
    valueCell.value = value;
    valueCell.font = { name: "Calibri", size: 18, bold: true, color: { argb: cinnabar } };
    valueCell.alignment = { vertical: "middle", horizontal: "left" };
    valueCell.numFmt = "#,##0";
  });

  [5, 8, 11, 14, 17, 20].forEach((row) => {
    summary.getRow(row).height = 26;
    ["B", "C", "D", "E"].forEach((col) => {
      summary.getCell(`${col}${row}`).fill = fill(ivory);
      summary.getCell(`${col}${row}`).border = border();
    });
  });

  summary.mergeCells("B23:F23");
  summary.getCell("B23").value = "Cách dùng nhanh";
  summary.getCell("B23").font = { name: "Calibri", size: 14, bold: true, color: { argb: ink } };

  const steps = [
    "1. Mở sheet Khách mời, xóa dòng ví dụ Nguyễn Văn A.",
    "2. Mỗi khách một dòng: họ tên, xưng hô, quan hệ, phía nhà trai hay nhà gái.",
    "3. Dán link Facebook vào cột Link Facebook. Bấm Mở FB để vào trang và gửi lời mời.",
    "4. Sau khi nhắn, đổi Trạng thái mời để khỏi sót người.",
    "5. Ghi số người dự kiến, rồi chọn Có / Không cho bữa 25/12 và lễ 26/12.",
    "6. Lọc hàng tiêu đề màu đen để xem riêng nhóm Chưa mời hoặc Nhà gái.",
    "7. Lời nhắn mẫu nằm ở sheet Lời mời. Sửa tên và xưng hô trước khi gửi.",
  ];
  steps.forEach((step, index) => {
    const row = 24 + index;
    summary.mergeCells(`B${row}:F${row}`);
    summary.getCell(`B${row}`).value = step;
    summary.getCell(`B${row}`).font = { name: "Calibri", size: 12, color: { argb: ink } };
    summary.getCell(`B${row}`).alignment = { vertical: "middle", indent: 1 };
    summary.getRow(row).height = 22;
  });

  const message = workbook.addWorksheet("Lời mời", {
    views: [{ showGridLines: false }],
  });
  message.getColumn(1).width = 3;
  message.getColumn(2).width = 28;
  message.getColumn(3).width = 88;

  message.mergeCells("B2:C2");
  message.getCell("B2").value = "LỜI MỜI MẪU ĐỂ GỬI FACEBOOK";
  message.getCell("B2").font = { name: "Calibri", size: 18, bold: true, color: { argb: white } };
  message.getCell("B2").fill = fill(cinnabar);
  message.getCell("B2").alignment = { vertical: "middle", indent: 1 };
  message.getRow(2).height = 34;

  message.mergeCells("B3:C3");
  message.getCell("B3").value =
    "Sao chép ô bên phải, đổi phần trong ngoặc [ ] cho đúng người rồi dán vào Messenger hoặc bài nhắn Facebook.";
  message.getCell("B3").font = { name: "Calibri", size: 11, italic: true, color: { argb: muted } };
  message.getCell("B3").alignment = { wrapText: true, vertical: "middle", indent: 1 };
  message.getRow(3).height = 32;

  const messages = [
    [
      "Bạn bè, ngắn",
      `[Anh/Chị/Bạn] [Tên] ơi,\n\nHiếu và Quế mời [anh/chị/bạn] đến dự lễ cưới.\n\nBữa ăn thân mật: 17:00, Thứ Sáu 25/12/2026.\nLễ cưới: 14:00, Thứ Bảy 26/12/2026, tại nhà trai — TDP Yên Đô, Phường Duy Tân, tỉnh Ninh Bình.\n\n[Anh/Chị/Bạn] sắp xếp đến chung vui với hai đứa nhé. Có thiệp online, Hiếu/Quế gửi link ngay sau tin này.\n\nCảm ơn [anh/chị/bạn] nhiều.`,
    ],
    [
      "Họ hàng, trang trọng",
      `Kính gửi [Cô/Chú/Bác/Ông/Bà] [Tên],\n\nGia đình chúng con trân trọng kính mời [cô/chú/bác] đến dự lễ thành hôn của Trần Trung Hiếu và Tướng Thị Quế.\n\nBữa cơm thân mật cùng gia đình: 17 giờ 00, Thứ Sáu, ngày 25 tháng 12 năm 2026.\nLễ cưới: 14 giờ 00, Thứ Bảy, ngày 26 tháng 12 năm 2026, tại nhà trai, TDP Yên Đô, Phường Duy Tân, tỉnh Ninh Bình.\nNhà gái: Thôn Khe Đảng, Xã Yên Sơn, tỉnh Tuyên Quang.\n\nSự hiện diện của [cô/chú/bác] là niềm vui lớn của hai gia đình. Chúng con kính mong [cô/chú/bác] thu xếp đến dự.\n\nKính chúc [cô/chú/bác] mạnh khỏe.\nTrần Trung Hiếu & Tướng Thị Quế`,
    ],
    [
      "Nhắc người chưa trả lời",
      `[Anh/Chị] [Tên] ơi,\n\nHiếu/Quế nhắn lại xem [anh/chị] thu xếp đến lễ cưới ngày 26/12 được không, để hai gia đình chuẩn bị chỗ ngồi.\n\nLễ lúc 14:00 tại nhà trai, TDP Yên Đô, Phường Duy Tân, Ninh Bình. Nếu [anh/chị] đến từ chiều 25/12 thì mình còn bữa ăn lúc 17:00.\n\n[Anh/Chị] phản hồi giúp mình một tiếng nhé. Cảm ơn [anh/chị].`,
    ],
    [
      "Chỉ mời bữa 25/12",
      `[Anh/Chị] [Tên] ơi,\n\nTối Thứ Sáu 25/12, lúc 17:00, Hiếu và Quế có bữa ăn thân mật cùng gia đình. [Anh/Chị] ghé chung vui với hai đứa nhé.\n\nLễ cưới chính là 14:00 ngày 26/12 tại nhà trai, TDP Yên Đô, Phường Duy Tân, Ninh Bình. [Anh/Chị] rảnh buổi nào thì báo mình để còn đón.`,
    ],
    [
      "Địa điểm nhà trai",
      `Nhà trai — lễ cưới 14:00, Thứ Bảy 26/12/2026\nTDP Yên Đô, Phường Duy Tân, tỉnh Ninh Bình\nBản đồ: https://www.google.com/maps/search/?api=1&query=20.666764,106.020786`,
    ],
    [
      "Địa điểm nhà gái",
      `Nhà gái\nThôn Khe Đảng, Xã Yên Sơn, tỉnh Tuyên Quang\nBản đồ: https://www.google.com/maps/place/C%C3%B4ng+N%C3%B4ng+V%E1%BA%ADn+T%E1%BA%A3i+qu%E1%BA%BF+khe+%C4%90%E1%BA%A3ng/@21.8749533,105.1138581,17z`,
    ],
  ];

  messages.forEach((item, index) => {
    const row = 5 + index;
    message.getCell(`B${row}`).value = item[0];
    message.getCell(`B${row}`).font = { name: "Calibri", size: 12, bold: true, color: { argb: cinnabar } };
    message.getCell(`B${row}`).fill = fill(ivory);
    message.getCell(`B${row}`).alignment = { vertical: "top", wrapText: true, indent: 1 };
    message.getCell(`B${row}`).border = border();

    message.getCell(`C${row}`).value = item[1];
    message.getCell(`C${row}`).font = { name: "Calibri", size: 12, color: { argb: ink } };
    message.getCell(`C${row}`).alignment = { vertical: "top", wrapText: true, indent: 1 };
    message.getCell(`C${row}`).fill = fill(paper);
    message.getCell(`C${row}`).border = border();
    message.getRow(row).height = index < 4 ? 118 : 72;
  });

  message.getRow(5).height = 150;
  message.getRow(6).height = 168;
  message.getRow(7).height = 120;
  message.getRow(8).height = 110;

  guests.properties.tabColor = { argb: cinnabar };
  summary.properties.tabColor = { argb: gold };
  message.properties.tabColor = { argb: "1D4E89" };
  guests.orderNo = 1;
  summary.orderNo = 2;
  message.orderNo = 3;
  lists.orderNo = 4;
  workbook.views = [{ activeTab: 0 }];
  workbook.calcProperties.fullCalcOnLoad = true;

  await workbook.xlsx.writeFile(OUT);
  console.log(OUT);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
