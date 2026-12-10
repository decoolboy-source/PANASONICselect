# PANASONICselect — Chọn máy nén Panasonic (PWA)

Ứng dụng web (PWA) chọn máy nén lạnh Panasonic (OCU) theo nhiệt độ ngưng tụ / bay hơi, tra theo model hoặc theo công suất lạnh. Chạy **offline** sau lần mở đầu tiên, có giỏ chọn
thiết bị và xuất phiếu yêu cầu báo giá (CSV / In-PDF / Word).

- Địa chỉ: https://decoolboy-source.github.io/PANASONICselect/
- Hãng: **Panasonic (OCU)** — mỗi hãng là một app riêng (xem danh sách app trên
  https://decoolboy-source.github.io/cong-cu/).
- Tách ngày 2026-11-26 từ MCselect (app nhiều hãng, đã ngừng): giữ nguyên giao diện và
  cách tra, chỉ giữ dữ liệu của hãng này, trang chủ đi thẳng vào các dòng sản phẩm.

## Dữ liệu

`data.json`: 16 series, 287 điểm vận hành; môi chất: R404A, R22.
Tra đúng các mức nhiệt độ có trong dữ liệu nguồn (không nội suy).

Số liệu trích từ catalogue của hãng, chỉ để **tham khảo sơ bộ** — đối chiếu tài liệu gốc
hoặc nhà cung cấp trước khi chọn thiết bị cho dự án thực tế.

## Sổ tay

Tab **Sổ tay** (nút trên thanh đầu / thanh dưới, link thẳng `index.html#so-tay`): 7 thẻ song ngữ, tìm không dấu, lọc Cụm máy OCU / Lắp đặt & bảo trì — đọc tên model, phạm vi
vận hành, chạy tiết kiệm, đi ống và nạp dầu, mã lỗi bo mạch E00–E07 và điện trở cảm biến, checklist
khi chạy (tick lưu trong máy), bảo trì và xử lý tiếng ồn.

Nguồn: hướng dẫn lắp đặt & vận hành OCU (ocur200sf) và catalogue Outdoor Type Fully Enclosed
Condensing Units. Bảng mã lỗi phụ lục "MT Scroll Unit" (có biến tần) không đưa vào để tránh nhầm.
Khoá localStorage: `PANASONICselect:hbChecks` (checklist).

## Cấu trúc thư mục

```
index.html      Giao diện
app.js          Logic tra cứu, giỏ báo giá, xuất phiếu
data.json       Dữ liệu thiết bị của hãng — sửa/thêm model ở đây
data-io.js      Xuất/Nhập dữ liệu JSON (chuẩn chung các app)
nasa-ui.css     Giao diện CHUNG nasa-ui v2 (giống hệt nhau giữa các app)
nasa-ui.js      JS CHUNG: giao diện sáng/tối, menu ⋯, thanh tab PC (giống hệt nhau giữa các app)
fonts/          Font Be Vietnam Pro (BVP, giấy phép OFL) — CHUNG
icons.js        Bộ icon CHUNG (trích từ Lucide, chạy offline)
style.css       Phần riêng của app
handbook.js     Engine tab Sổ tay (giống hệt bản ở MYCOMselect)
handbook-data.js Nội dung Sổ tay Panasonic (song ngữ) — sửa/thêm thẻ ở đây
manifest.json   Khai báo PWA
sw.js           Service worker — cache offline
icon-*.png      Icon app
```

## Chạy thử trên máy

App là file tĩnh, không cần cài gói:

```
python -m http.server 8080
```

rồi mở http://localhost:8080/ (không mở bằng `file://` vì service worker không chạy).

## Triển khai

Repo GitHub `decoolboy-source/PANASONICselect`, GitHub Pages từ nhánh `main`, thư mục gốc.
App chạy tại `/PANASONICselect/` chung origin với site chính và các app khác, nên:

- Service worker đăng ký tương đối `./sw.js`, scope `./`.
- Cache tên `PANASONICselect-v<số>`; khi kích hoạt chỉ xoá cache có tiền tố này.
- Khoá localStorage có tiền tố `PANASONICselect:`.
- File xuất dữ liệu `PANASONICselect_YYYYMMDD.json` (`app: "PANASONICselect"`, `schemaVersion: 1`).

Cập nhật: sửa code/dữ liệu, tăng `CACHE_NAME` trong `sw.js` và `BUILD_VERSION` trong
`app.js`, push lên `main`. Dòng "Ver ..." cuối trang cho biết bản đang chạy.

## Lịch sử phiên bản

### 1.0.0 — phát hành chính thức lần đầu (10/12/2026)

Đánh số lại phiên bản. Các bản trước ghi theo ngày (`YYYY-MM-DD.n`); từ bản này dùng `1.x.y`:
sửa lỗi tăng số cuối (1.0.1), thêm tính năng tăng số giữa (1.1.0). Số `CACHE_NAME` trong `sw.js`
vẫn tăng riêng mỗi lần cập nhật.

### 2026-12-09.1 — giao diện chung nasa-ui v2

Màu chủ đạo xanh chung cho mọi công cụ (màu nhóm máy nén chỉ còn ở ô icon), font Be Vietnam Pro tự host, chữ không nhỏ hơn 13px, thanh tab trên PC, menu ⋯ (Giao diện theo máy/sáng/tối, Cài đặt app, Các công cụ khác). Lựa chọn sáng/tối lưu ở khóa chung `nasa-ui:theme`.

### 2026-11-27.2 — `PANASONICselect-v3`

Thêm tab **Sổ tay** (handbook.js + handbook-data.js), thanh dưới thành 3 mục.

### 2026-11-26.1 — bản đầu `PANASONICselect-v1`

Tách từ MCselect: chỉ dữ liệu Panasonic (OCU), ẩn bước chọn hãng, đánh số lại các bước 1–5; khoá lưu trữ, cache,
file xuất dữ liệu dùng tiền tố `PANASONICselect`.
