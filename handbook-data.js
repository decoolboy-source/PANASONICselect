/* handbook-data.js — Nội dung tab "Sổ tay" của PANASONICselect.
   Engine hiển thị: handbook.js (giống hệt bản ở MYCOMselect và các app khác).

   Nguồn (chỉ tóm tắt số liệu, không chép tài liệu):
   - Panasonic — Hướng dẫn lắp đặt / vận hành cụm máy ngưng tụ OCU (file ocur200sf.pdf)
   - Panasonic — Catalogue "Outdoor Type Fully Enclosed Condensing Units" (trang Model Description)
   Phụ lục "MT Scroll Unit" cuối file hướng dẫn có bảng mã lỗi khác (có biến tần) — không đưa vào để tránh nhầm. */

const HB_GROUPS = {
  unit:    ["Cụm máy OCU", "OCU units"],
  service: ["Lắp đặt & bảo trì", "Install & service"],
};

const SRC_MAN = "Panasonic — Hướng dẫn lắp đặt & vận hành cụm máy ngưng tụ OCU (ocur200sf)";
const SRC_CAT = "Panasonic — Outdoor Type Fully Enclosed Condensing Units (catalogue)";

const HB_CARDS = [
  {
    id: "pa-name", group: "unit", icon: "box",
    title: ["Đọc tên model cụm máy OCU", "Reading an OCU model code"],
    src: SRC_CAT,
    blocks: [
      { type: "p", text: ["Ví dụ: OCU-N R 300 D S F-D", "Example: OCU-N R 300 D S F-D"] },
      { type: "table",
        head: [["Thành phần", "Part"], ["Mã", "Code"], ["Ý nghĩa", "Meaning"]],
        rows: [
          [["Ứng dụng", "Application"], "OCU", ["Cụm máy ngưng tụ giải nhiệt gió đặt ngoài trời", "Air-cooled outdoor condensing unit"]],
          [["Môi chất", "Refrigerant"], ["N / (không)", "N / (none)"], ["N = R404A · không có chữ = R22", "N = R404A · none = R22"]],
          [["Loại máy nén", "Compressor"], "S / R", ["S = scroll Panasonic · R = rotary đứng", "S = Panasonic scroll · R = vertical rotary"]],
          [["Công suất", "Output"], "10 … Y", ["Mã lực × 10 (vd. 300 = 3 HP, 500 = 5 HP)", "HP × 10 (e.g. 300 = 3 HP, 500 = 5 HP)"]],
          [["Mã thiết kế", "Development code"], "0 … 9", ""],
          [["Kiểu điều khiển", "Control"], ["(không) / D / V", "(none) / D / V"], ["Tốc độ cố định · biến tần DC · biến tần AC", "Fixed speed · DC inverter · AC inverter"]],
          [["Nhiệt độ", "Temperature"], "QS / S / H", ["QS = nhiệt độ thấp có phun hơi (EVI) · S = nhiệt độ thấp · H = trung bình & cao", "QS = low temp with EVI · S = low temp · H = medium & high temp"]],
          [["Loại cụm", "Unit type"], "F", ["Cụm ngưng tụ giải nhiệt gió", "Air-cooled condensing unit"]],
          [["Nguồn điện", "Power supply"], "-D", ["Hậu tố -D = 1 pha", "Suffix -D = single phase"]],
        ],
        note: ["Môi trường dưới −15 °C: cần gói tùy chọn khởi động nhiệt độ thấp.", "Ambient below −15 °C: low-temperature start-up option package required."] },
    ],
  },
  {
    id: "pa-limits", group: "unit", icon: "gauge",
    title: ["Phạm vi vận hành cụm máy OCU", "OCU operating range"],
    src: SRC_MAN,
    blocks: [
      { type: "table",
        head: [["Nhóm", "Group"], ["Model", "Models"], ["Môi chất", "Ref."], ["Bay hơi (°C)", "Evap. (°C)"], ["Áp hút (MPa)", "Suction (MPa)"]],
        rows: [
          [["Rotary MT & LT", "Rotary MT & LT"], "R200SF, R300SF", "R22", "−40 … −5", "0.005 … 0.320"],
          [["Scroll MT", "Scroll MT"], "S350HF … S700HF, S400HF-D, S500HF-D", "R22", "−15 … 10", "0.25 … 0.62"],
          [["Scroll MT & LT", "Scroll MT & LT"], "S400SF … S600SF, S350QSF-D, S400QSF … S600QSF", "R22", "−40 … −5", "0.005 … 0.25"],
          [["Rotary MT & LT", "Rotary MT & LT"], "NR200SF(-D), NR300SF(-D)", "R404A", "−40 … −5", "0.008 … 0.42"],
          [["Scroll MT & LT", "Scroll MT & LT"], "NS400SF … NS600SF, NS350QSF-D, NS400QSF … NS600QSF", "R404A", "−40 … −5", "0.008 … 0.42"],
          [["Scroll MT", "Scroll MT"], "NS350HF … NS700HF, NS400HF-D, NS500HF-D", "R404A", "−15 … 10", "0.27 … 0.73"],
        ] },
      { type: "table",
        head: [["Thông số chung", "Common limits"], ["Giới hạn", "Limit"]],
        rows: [
          [["Nhiệt độ hút", "Suction temp."], ["≤ 18 °C", "≤ 18 °C"]],
          [["Quá nhiệt hút (tại cụm máy)", "Suction superheat (at unit)"], "8 … 15 K"],
          [["Nhiệt độ ngưng", "Condensing temp."], "30 … 55 °C"],
          [["Áp suất đẩy", "Discharge pressure"], ["R22: 1,09 … 2,50 MPa · R404A: 1,33 … 2,78 MPa", "R22: 1.09 … 2.50 MPa · R404A: 1.33 … 2.78 MPa"]],
          [["Nhiệt độ đẩy", "Discharge temp."], ["≤ 115 °C", "≤ 115 °C"]],
          [["Nhiệt độ dầu", "Oil temp."], ["≤ 95 °C (và ≥ nhiệt độ môi trường + 10 K)", "≤ 95 °C (and ≥ ambient + 10 K)"]],
          [["Nhiệt độ môi trường", "Ambient"], ["−7 … 48 °C (theo catalogue từng model)", "−7 … 48 °C (per model catalogue)"]],
          [["Nguồn điện", "Power"], ["3 pha 380 V ±10 % (1 pha 220 V ±10 %); mạch điều khiển 1 pha 220 V ±10 %", "3 ph 380 V ±10 % (1 ph 220 V ±10 %); control 1 ph 220 V ±10 %"]],
          [["Lệch áp giữa các pha", "Voltage unbalance"], ["≤ 2 %", "≤ 2 %"]],
          [["Độ nghiêng khi lắp", "Installation tilt"], ["≤ 3°", "≤ 3°"]],
          [["Chu kỳ chạy/dừng", "ON-OFF cycle"], ["≥ 10 phút (mỗi lần chạy hoặc dừng ≥ 3 phút)", "≥ 10 min (each run or stop ≥ 3 min)"]],
        ],
        note: ["Áp suất là áp suất dư (gauge). Điều kiện danh định trên nhãn: bay hơi −7 °C, hơi hút 18 °C, gió vào dàn ngưng 32 °C.", "Gauge pressures. Nameplate rating: evap −7 °C, suction gas 18 °C, condenser air 32 °C."] },
      { type: "alert", tone: "warn", text: ["Cụm nhiệt độ thấp có phun hơi (QS) chạy lâu ở bay hơi khoảng −5 °C dễ quá tải và cháy máy nén: motor của nó nhỏ hơn máy MT cùng mã lực. Chọn model đúng dải nhiệt độ.",
                                            "Low-temp EVI units (QS) running long near −5 °C evap overload and can burn out: their motor is smaller than an MT unit of the same HP. Choose the model for the actual temperature range."] },
    ],
  },
  {
    id: "pa-tips", group: "unit", icon: "zap",
    title: ["Chạy tiết kiệm & ảnh hưởng tới công suất", "Economical use & capacity effects"],
    src: SRC_MAN,
    blocks: [
      { type: "list", items: [
        ["Nhiệt độ bay hơi giảm 1 °C → năng suất lạnh giảm 3–6 %. Nhiệt độ ngưng tăng 5 °C → công suất giảm khoảng 9–18 % và điện năng tăng.", "Evap temp −1 °C → capacity −3–6 %. Condensing +5 °C → capacity about −9–18 % and more power."],
        ["Chọn dàn lạnh đủ lớn để nâng nhiệt độ bay hơi; không để hàng chắn cửa gió dàn lạnh; đóng mở cửa kho nhanh; vệ sinh dàn ngưng định kỳ.", "Size the evaporator generously; keep air paths clear; open doors briefly; clean the condenser regularly."],
      ] },
      { type: "table",
        head: [["Công suất giảm cho mỗi 1 °C", "Capacity loss per 1 °C"], ["Bay hơi −5 … −20 °C", "Evap −5 … −20 °C"], ["Bay hơi ≤ −20 °C", "Evap ≤ −20 °C"]],
        rows: [
          [["Tổn thất áp trên ống hút (quy ra °C)", "Suction line pressure drop (as °C)"], "3–4 %", "4–6 %"],
          [["Tổn thất áp trên ống đẩy (quy ra °C)", "Discharge line pressure drop (as °C)"], "2–3 %", "3–4 %"],
          [["Nhiệt độ gió vào dàn ngưng tăng", "Condenser air inlet temp. rise"], "2–3 %", "3–4 %"],
        ] },
      { type: "alert", tone: "info", text: ["Sau khi chạy ổn định, so nhiệt độ đáy máy nén (bình dầu) với nhiệt độ bay hơi theo biểu đồ trong hướng dẫn: nếu nằm trong vùng hồi lỏng thì chỉnh lại van tiết lưu.",
                                            "Once stable, compare compressor sump temperature with evaporating temperature on the manual's chart: if in the liquid-return area, readjust the expansion valve."] },
    ],
  },

  // ===================== LẮP ĐẶT & BẢO TRÌ =====================
  {
    id: "pa-piping", group: "service", icon: "ruler",
    title: ["Đi ống gas & nạp dầu bổ sung", "Refrigerant piping & oil top-up"],
    src: SRC_MAN,
    blocks: [
      { type: "table",
        head: [["Vị trí dàn lạnh", "Evaporator position"], ["Quy định", "Rule"]],
        rows: [
          [["Cao hơn cụm máy", "Above the unit"], ["Chênh cao ≤ 5 m (nếu không, lỏng bị flash do tổn thất áp); vòng chống hồi lỏng đặt cao hơn dàn lạnh", "Height difference ≤ 5 m (else flash gas); floodback loop above the evaporator"]],
          [["Thấp hơn cụm máy", "Below the unit"], ["Chênh cao ≤ 20 m; cứ mỗi 6 m chiều cao đặt một bẫy dầu (U-trap)", "Height difference ≤ 20 m; an oil trap every 6 m of rise"]],
        ] },
      { type: "list", items: [
        ["Bọc cách nhiệt ống từ dàn lạnh về máy nén: ≥ 25 mm (kho mát), ≥ 50 mm (kho đông).", "Insulate evaporator-to-compressor piping: ≥ 25 mm (chiller), ≥ 50 mm (freezer)."],
        ["Van điện từ đường lỏng đặt gần van tiết lưu. Ống nằm ngang dốc 1/200 – 1/250 về phía máy nén; bẫy dầu càng nhỏ gọn càng tốt.", "Liquid solenoid close to the TXV. Horizontal pipes slope 1/200–1/250 towards the compressor; keep oil traps small."],
        ["Vận tốc gas để hồi dầu: ống đứng ≥ 7,6 m/s (tài liệu cũng ghi ≥ 8 m/s), ống ngang ≥ 3,8 m/s; không quá 15 m/s.", "Gas velocity for oil return: risers ≥ 7.6 m/s (the manual also states ≥ 8 m/s), horizontal ≥ 3.8 m/s; not above 15 m/s."],
        ["Hàn ống có thổi nitơ; dùng ống đồng khử oxy sạch, khô.", "Braze under nitrogen; use clean, dry deoxidised copper."],
      ] },
      { type: "table",
        head: [["Ống hút chính dài hơn 10 m: cỡ ống (inch)", "Suction main over 10 m: pipe size (in)"], ["Lượng dầu bổ sung (tài liệu không ghi đơn vị)", "Oil to add (unit not stated in source)"]],
        rows: [["1/2", "10"], ["5/8", "20"], ["3/4", "30"], ["7/8", "40"], ["1", "50"]],
        note: ["Máy scroll: tổng dầu bổ sung không quá 35 % lượng dầu nạp sẵn; máy rotary: không quá 25 %.", "Scroll: added oil no more than 35 % of the factory charge; rotary: no more than 25 %."] },
      { type: "table",
        head: [["Model", "Model"], ["Dầu nạp sẵn", "Factory oil"], ["Loại dầu", "Oil type"]],
        rows: [
          ["R200SF, R300SF", "0.9", "3GSD-T"],
          ["S350QSF-D, S400QSF … S600QSF, S400SF … S600SF", "1.7", "3GSD"],
          ["S350HF … S700HF, S400HF-D, S500HF-D", "1.7", "SAY-56T"],
          ["NS350QSF-D, NS400QSF … NS600QSF, NS400SF … NS600SF", "1.7", "FV32S"],
          ["NR200SF(-D), NR300SF(-D)", "0.9", "FV68S"],
          ["NS350HF … NS700HF, NS400HF-D, NS500HF-D", "1.7", "FV68S"],
        ],
        note: ["Đơn vị lượng dầu không ghi trong bảng (thường là lít). Hệ R404A dùng dầu tổng hợp riêng, rất hút ẩm: không trộn với dầu khoáng hay dầu tổng hợp khác, chỉ nối máy khi hệ thống đã khô hoàn toàn. Phin sấy, van tiết lưu, rơ-le áp, kính xem phải là loại cho R404A; phin không dùng silica gel; dụng cụ nạp và hút chân không dùng riêng, không lẫn với R22.",
               "Oil amount unit not stated (likely litres). R404A uses a dedicated, very hygroscopic synthetic oil: never mix with mineral or other synthetic oils; connect only to a fully dry system. Use R404A-rated drier, TXV, pressure switch and sight glass; no silica-gel drier; dedicated charging and vacuum tools, not shared with R22."] },
    ],
  },
  {
    id: "pa-alarm", group: "service", icon: "triangle-alert",
    title: ["Mã lỗi trên bo mạch cụm OCU", "OCU PCB fault codes"],
    src: SRC_MAN,
    blocks: [
      { type: "p", text: ["Bo mạch hiển thị luân phiên mỗi 2 s: trạng thái chạy, nhiệt độ đẩy, nhiệt độ ngưng. Khi có sự cố sẽ hiện mã lỗi.",
                          "The PCB alternates every 2 s between run state, discharge temperature and condensing temperature; a fault shows its code."] },
      { type: "table",
        head: [["Mã", "Code"], ["Nguyên nhân", "Cause"], ["Cách xử lý", "Remedy"]],
        rows: [
          ["E00", ["Bảo vệ đảo pha", "Anti-phase protection"], ["Đổi lại thứ tự pha", "Correct phase sequence"]],
          ["E01", ["Nhiệt độ đẩy bất thường: dàn ngưng bẩn; thiếu gas / xì gas; môi trường nóng, thiếu gió; quá nhiệt hút cao; lọt khí, kính xem có bọt; hỏng hệ phun làm mát; máy nén lỗi; áp hút quá thấp ngoài dải",
                   "Discharge temp. abnormal: dirty condenser; low charge / leak; hot ambient, poor airflow; high suction superheat; air in system, bubbles in sight glass; failed injection cooling; compressor fault; suction pressure too low"],
                  ["Vệ sinh dàn ngưng; kiểm tra các van theo sơ đồ; cải thiện thông gió; kiểm tra gas và chỉnh van tiết lưu; hút chân không nạp lại; kiểm tra van điện từ, van và ống mao phun lỏng; bổ sung gas; chỉnh rơ-le áp",
                   "Clean condenser; check valves per diagram; improve ventilation; check charge and adjust TXV; evacuate and recharge; check injection solenoid, valve and capillary; add refrigerant; adjust pressure control"]],
          ["E02", ["Quá dòng: máy nén chạy ngoài dải; thiếu dầu, tăng ma sát; máy nén mòn nặng", "Over-current: compressor outside range; poor lubrication; severe wear"],
                  ["Kiểm tra lại thông số chọn máy hoặc đổi model; bổ sung dầu; thay máy nén và kiểm tra hồi dầu", "Recheck selection or change model; add oil; replace compressor and check oil return"]],
          ["E03", ["Rơ-le áp cao tác động: dàn ngưng bẩn; quên mở van; môi trường nóng, thiếu gió; quá nhiệt hút cao; lọt khí", "HP switch tripped: dirty condenser; valve left closed; hot ambient, poor airflow; high superheat; air in system"],
                  ["Vệ sinh dàn ngưng; mở van; cải thiện thông gió; xả bớt và thu hồi gas từ van chặn đường lỏng; hút chân không nạp lại", "Clean condenser; open valves; improve ventilation; recover some refrigerant via liquid stop valve; evacuate and recharge"]],
          ["E04", ["Lỗi cảm biến nhiệt độ đẩy", "Discharge sensor fault"], ["Kiểm tra dây hoặc thay cảm biến", "Check wiring or replace sensor"]],
          ["E05", ["Lỗi cảm biến nhiệt độ ngưng", "Condensing sensor fault"], ["Kiểm tra dây hoặc thay cảm biến", "Check wiring or replace sensor"]],
          ["E07", ["Lỗi motor máy nén", "Compressor motor fault"], ""],
        ] },
      { type: "table",
        head: [["Nhiệt độ (°C)", "Temp. (°C)"], ["Cảm biến đẩy (kΩ)", "Discharge sensor (kΩ)"], ["Cảm biến ngưng (kΩ)", "Condensing sensor (kΩ)"]],
        rows: [
          ["5", "126.2", "11.15"], ["10", "104", "9.404"], ["15", "78.42", "7.339"], ["17", "71.53", "6.771"],
          ["20", "62.42", "6.01"], ["25", "50", "4.95"], ["30", "40.29", "4.084"],
        ],
        note: ["Trích một số điểm từ bảng điện trở cảm biến 5–30 °C trong hướng dẫn.", "Selected points from the manual's 5–30 °C sensor resistance table."] },
      { type: "list", items: [
        ["Các bảo vệ: áp đẩy cao, quá dòng, nhiệt độ đẩy, đảo pha, đứt cảm biến nhiệt, bảo vệ motor máy nén.", "Protections: high discharge pressure, over-current, discharge temperature, anti-phase, sensor break, compressor motor."],
        ["Áp thấp dưới mức OFF của rơ-le: máy nén dừng; lên trên mức ON: chạy lại sau thời gian trễ cài sẵn (1 phút hoặc 3 phút tùy model).", "Low pressure below the switch OFF value stops the compressor; above ON it restarts after the factory delay (1 or 3 min by model)."],
        ["Quạt dàn ngưng: nhiệt độ ngưng cao hơn giá trị cài thì chạy tốc độ cao, thấp hơn thì tốc độ trung bình.", "Condenser fan: high speed above the condensing set point, medium speed below it."],
      ] },
    ],
  },
  {
    id: "pa-startup", group: "service", icon: "list-checks",
    title: ["Kiểm tra khi chạy & theo dõi định kỳ", "Running checks & routine inspection"],
    src: SRC_MAN,
    blocks: [
      { type: "checklist", id: "pa-run", groups: [
        { title: ["Khi cụm máy đang chạy", "While running"], items: [
          ["Cụm máy và đường ống không rung", "No vibration of unit or pipes"],
          ["Lượng gas đủ (xem kính xem và áp suất cao)", "Charge correct (sight glass and high pressure)"],
          ["Kính báo ẩm màu xanh (khô)", "Moisture indicator green (dry)"],
          ["Mức dầu máy nén/bình dầu ổn (có thể mất vài giờ đến vài ngày mới ổn định)", "Compressor oil level OK (may take hours or days to settle)"],
          ["Quạt dàn ngưng quay đúng chiều mũi tên", "Condenser fan turns in arrow direction"],
          ["Quá nhiệt hút 8–15 K", "Suction superheat 8–15 K"],
          ["Không chạy/dừng liên tục (chu kỳ ≥ 10 phút)", "No short cycling (cycle ≥ 10 min)"],
        ] },
      ] },
      { type: "table",
        head: [["Hạng mục", "Item"], ["Chu kỳ", "Cycle"]],
        rows: [
          [["Nhiệt độ và áp suất hút, đẩy; lượng gas (dò xì) và độ ẩm qua kính xem; tiếng chạy máy nén", "Suction/discharge temp. and pressure; charge (leak check) and moisture in sight glass; compressor sound"], ["Hằng tháng", "Monthly"]],
          [["Siết chặt dây điện; chân đế máy nén; nối đất", "Wiring tightness; compressor mounting; earthing"], ["Mỗi mùa (3 tháng)", "Each season"]],
          [["Màu và lượng dầu máy nén", "Compressor oil colour and level"], ["Theo màu dầu", "By oil colour"]],
          [["Thiết bị bảo vệ (nút chảy)", "Protective parts (fusible plug)"], ["Hằng năm", "Yearly"]],
          [["Vệ sinh dàn ngưng", "Condenser cleaning"], ["Ít nhất 3 tháng/lần, tùy môi trường", "At least every 3 months, by environment"]],
        ] },
      { type: "alert", tone: "info", text: ["Chạy/dừng liên tục làm dầu bị cuốn đi khi khởi động, thiếu bôi trơn. Nguyên nhân thường gặp: cài áp thấp sai, lọc hút tắc, công suất lệch tải, đặt cảm biến nhiệt sai chỗ (gió lạnh thổi thẳng vào).",
                                            "Short cycling carries oil out at start-up and starves lubrication. Usual causes: wrong LP setting, clogged suction filter, capacity/load mismatch, misplaced temperature sensor (in the cold air stream)."] },
    ],
  },
  {
    id: "pa-maint", group: "service", icon: "clipboard-check",
    title: ["Bảo trì & thay thế linh kiện", "Maintenance & part replacement"],
    src: SRC_MAN,
    blocks: [
      { type: "p", text: ["Không có mốc thay thế cố định — tùy tần suất chạy, điều kiện và môi trường. Kiểm tra toàn diện khi chạy thử, khi bảo trì định kỳ và khi sửa hệ thống.",
                          "No fixed replacement times — depends on duty, conditions and environment. Inspect fully at commissioning, routine service and system repair."] },
      { type: "table",
        head: [["Bộ phận", "Part"], ["Kiểm tra / tiêu chí thay", "Check / replace when"]],
        rows: [
          [["Toàn hệ thống", "Whole system"], ["Áp suất khớp nhiệt độ bay hơi; rơ-le áp hoạt động; nhiệt độ các điểm bình thường; lắp đặt không bất thường", "Pressure matches evap temp.; pressure switch works; temperatures normal; installation sound"]],
          [["Dầu máy nén", "Compressor oil"], ["Dầu sẫm màu (nâu đậm): thay khi tới cấp 4–5 trên thang màu", "Oil darkens (dark brown): replace at grade 4–5 of the colour chart"]],
          [["Máy nén", "Compressor"], ["Không có tiếng lạ, rung lạ", "No abnormal sound or vibration"]],
          [["Dàn ngưng", "Condenser"], ["Cánh tản nhiệt bẩn: vệ sinh định kỳ; quạt quay bất thường: kiểm tra motor quạt", "Clogged fins: clean regularly; abnormal fan: check fan motor"]],
          [["Phin sấy", "Filter drier"], ["Kính báo ẩm vàng (WET) → thay; tắc hoặc chênh nhiệt độ/áp suất vào–ra lớn → thay", "Moisture indicator yellow (WET) → replace; clogged or large in/out difference → replace"]],
          [["Lọc hút máy nén", "Compressor suction strainer"], ["Tắc hoặc biến dạng, chênh nhiệt độ vào–ra lớn → thay", "Clogged or deformed, large in/out difference → replace"]],
          [["Đường ống khác", "Other piping"], ["Không xì gas, rỉ dầu, biến dạng, rung, hỏng cách nhiệt", "No refrigerant/oil leaks, deformation, vibration, damaged insulation"]],
          [["Khởi động từ (contactor)", "Magnet switch"], ["Tiếp điểm mòn, dính, rung lạch cạch → thay", "Worn, welded or chattering contacts → replace"]],
          [["Motor quạt", "Fan motor"], ["Tiếng lạ, bạc đạn nặng, chảy dầu → thay", "Abnormal sound, heavy bearing, oil leak → replace"]],
          [["Thiết bị bảo vệ / điều khiển", "Protective / control devices"], ["Tác động sai, điều khiển kém do rung tiếp điểm → thay", "Poor operation or control due to chattering → replace"]],
          [["Đầu cos, dây điện", "Terminals, wiring"], ["Không đổi màu, không lão hóa cách điện", "No discolouration or insulation ageing"]],
          [["Điện trở sưởi cacte", "Crankcase heater"], ["Ôm sát vào máy nén", "Fitted tightly to the compressor"]],
          [["Bo mạch (PCB)", "PCB"], ["Không khởi động, báo lỗi sai, logic điều khiển lỗi → thay", "Won't start, false alarms or logic errors → replace"]],
        ] },
      { type: "table",
        head: [["Tiếng ồn / rung lớn", "High noise / vibration"], ["Cách xử lý", "Remedy"]],
        rows: [
          [["Cụm máy không cân bằng, chân đế lỏng, nền yếu, thiếu đệm chống rung", "Unit not level, loose base, weak foundation, no anti-vibration mounts"], ["Kê cân bằng, siết lại, gia cố nền, thêm đệm giảm chấn", "Level, retighten, strengthen base, add dampers"]],
          [["Cộng hưởng ở giá đỡ, ống, chi tiết cố định", "Resonance in supports, pipes, fixings"], ["Ấn thử để tìm chỗ cộng hưởng rồi gia cố", "Press to locate, then reinforce"]],
          [["Máy nén hồi lỏng", "Liquid return to compressor"], ["Chỉnh van tiết lưu", "Adjust the expansion valve"]],
          [["Máy nén chạy quá tải", "Compressor overloaded"], ["Tải vượt dải vận hành — kiểm tra và chỉnh áp thấp", "Load beyond range — check and adjust low pressure"]],
          [["Máy nén quay ngược", "Compressor reversed"], ["Kiểm tra nguồn và bảo vệ thứ tự pha, đấu lại", "Check supply and phase protection, rewire"]],
          [["Quạt: vật lạ, mất cân bằng động, thiếu bôi trơn", "Fan: debris, imbalance, poor lubrication"], ["Lấy vật lạ; thay cánh quạt hoặc motor quạt", "Remove debris; replace fan or fan motor"]],
          [["Thừa gas", "Overcharge"], ["Thừa gas làm áp đẩy cao — xả bớt gas", "Excess charge raises discharge pressure — remove some"]],
        ] },
    ],
  },
];

// Hướng dẫn Panasonic không nêu chu kỳ thay thế theo giờ → không có máy tính mốc bảo trì.
const HB_MAINT = {};
