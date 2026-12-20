(() => {
  "use strict";

  const I18N = {
    vi: {
      pageTitle: "Kim Tiến Đức Machinery — Dây chuyền băng tải & thiết bị công nghiệp từ 2005",
      "a11y.skip": "Chuyển tới nội dung chính",
      "a11y.toDark": "Chuyển sang giao diện tối",
      "a11y.toLight": "Chuyển sang giao diện sáng",
      "nav.featured": "Thiết bị",
      "nav.capabilities": "Năng lực",
      "nav.catalogue": "Catalogue",
      "nav.partners": "Đối tác",
      "nav.cta": "Yêu cầu báo giá",
      "menu.featured": "Thiết bị tiêu biểu",
      "menu.capabilities": "Năng lực chế tạo",
      "menu.catalogue": "Catalogue 2026",
      "menu.partners": "Đối tác nhà máy",
      "hero.titleLines": [
        "Chế tạo dây chuyền",
        "&amp; máy nhà máy."
      ],
      "hero.sub": "Tư vấn, thiết kế, gia công CNC và lắp đặt đồng bộ cho nhà máy thực phẩm, đồ uống, mỹ phẩm và dược phẩm từ năm 2005.",
      "hero.p1k": "Thành lập",
      "hero.p2k": "Đối tác",
      "hero.p3k": "Chuẩn inox",
      "hero.explore": "Khám phá 8 thiết bị tiêu biểu",
      "hero.exploreShort": "8 Thiết bị",
      "feat.video": "Video vận hành ↗",
      "feat.inspect": "Thông số & báo giá ↗",
      "ledger.k1": "Thép không gỉ",
      "ledger.k2": "Thép hợp kim & nhựa kỹ thuật",
      "ledger.k3": "Truyền động & tủ điện",
      "ledger.k4": "Cam kết tại chuyền",
      "statement.pill4": "Bảo hành 12 tháng",
      "statement": "Thiết bị của chúng tôi vận hành liên tục trong các nhà máy thực phẩm, đồ uống và dược phẩm hàng đầu Việt Nam — từ xưởng chế tạo Thủ Đức đến từng dây chuyền sản xuất.",
      "cap.label": "Năng lực & Hệ thiết bị",
      "split.title": "Chế tạo trực tiếp tại Thủ Đức.",
      "split.desc": "Từ khảo sát mặt bằng, lập bản vẽ CAD, phay CNC vật liệu SUS 316L / SKD / UHMW-PE đến lắp đặt đúng lịch dừng chuyền — toàn bộ thực hiện trực tiếp tại xưởng Thủ Đức.",
      "split.s1": "01 Tư vấn",
      "split.s2": "02 Thiết kế",
      "split.s3": "03 Chế tạo",
      "split.s4": "04 Lắp đặt",
      "split.l1": "Tư vấn",
      "split.l2": "Thiết kế",
      "split.l3": "Chế tạo",
      "split.l4": "Lắp đặt",
      "cat.profileBtn": "Company Profile (Heyzine) ↗",
      "cat.fullBook": "Trọn bộ Flipbook 30 trang ↗",
      "gal.title": "Dây chuyền vận hành thực tế & đội ngũ kỹ sư.",
      "gal.c1": "Dây chuyền tải chai & két đa làn",
      "gal.c2": "Cụm băng tải cong chuyển tầng két",
      "gal.c3": "Tích hợp kiểm tra X-Ray Mettler Toledo",
      "gal.c4": "Đội ngũ xưởng chế tạo & lắp ráp Thủ Đức",
      "gal.c5": "Đội ngũ thiết kế CAD & điều phối dự án",
      "partners.title": "Đối tác & nhà máy đã đồng hành.",
      "closing.title": "Trao đổi phương án dây chuyền cho nhà máy của bạn.",
      "closing.desc": "Gửi quy cách sản phẩm hoặc bản vẽ mặt bằng — đội ngũ kỹ sư Kim Tiến Đức tại Thủ Đức sẽ phản hồi phương án kỹ thuật trực tiếp.",
      "mono.rfq": "Gửi yêu cầu báo giá",
      "mono.profile": "Hồ sơ năng lực",
      "drawer.addQuote": "Thêm vào danh sách hỏi báo giá",
      "drawer.removeQuote": "Bỏ khỏi danh sách hỏi báo giá",
      "drawer.goRfq": "Mở khung soạn yêu cầu báo giá →",
      "drawer.videoBtn": "Xem video máy chạy thực tế (YouTube) ↗",
      "form.title": "Soạn yêu cầu kỹ thuật / hỏi báo giá",
      "form.note": "Đây là bản đề xuất tĩnh (chưa kết nối máy chủ). Nội dung nhập sẽ tự định dạng để mở ứng dụng email hoặc sao chép gửi Zalo trực tiếp tới xưởng Thủ Đức.",
      "form.selectedLbl": "Mã thiết bị đã chọn",
      "form.name": "Họ tên & tên nhà máy *",
      "form.contact": "Số điện thoại hoặc email *",
      "form.category": "Nhóm thiết bị quan tâm",
      "form.spec": "Yêu cầu kỹ thuật / quy cách sản phẩm",
      "form.namePh": "VD: Nguyễn Văn A — Nhà máy thực phẩm...",
      "form.contactPh": "VD: 09xx xxx xxx / email@company.com",
      "form.specPh": "Mô tả quy cách chai/bao bì, chiều dài băng tải dự kiến, môi trường SUS 304/316L hoặc tiến độ...",
      "form.emailBtn": "Soạn email tới info@kimtienduc.com.vn",
      "form.copyBtn": "Sao chép nội dung cho Zalo (+84 913 159 412)",
      "form.missing": "Vui lòng nhập họ tên / tên nhà máy và số điện thoại hoặc email liên hệ.",
      "form.emailDone": "Đã mở trình soạn email tới info@kimtienduc.com.vn (bản đề xuất tĩnh chưa tự gửi về máy chủ).",
      "form.copied": "Đã sao chép nội dung yêu cầu kỹ thuật — sẵn sàng dán vào Zalo (+84 913 159 412).",
      "form.copyFail": "Không thể truy cập bộ nhớ tạm tự động; vui lòng sao chép thủ công hoặc dùng nút Soạn email.",
      "contact.addrVal": "22A Đường Cây Keo, Tổ 7, KP1, P. Tam Phú, TP. Thủ Đức, TP.HCM",
      "footer.legal": "© Công ty TNHH Máy và Thiết bị Kim Tiến Đức",
      "footer.meta": "MST 0303975830 · Est. 2005 · Bản đề xuất độc lập",
      "footer.c1": "THIẾT BỊ TIÊU BIỂU",
      "footer.c2": "ĐỐI TÁC TIÊU BIỂU",
      "footer.c3": "VẬT LIỆU & TIÊU CHUẨN",
      "footer.c4": "XƯỞNG THỦ ĐỨC",
      "footer.p1": "Băng tải xích nhựa chạy cong",
      "footer.p2": "Băng tải in code belt PU",
      "footer.p3": "Hệ thống dẫn hướng tự động",
      "footer.p4": "Dây chuyền bia & nước ngọt",
      "footer.p5": "Thùng trộn bát giác tự động",
      "footer.p6": "Bồn khuấy gia nhiệt thực phẩm",
      "footer.p7": "Bộ sao nhựa máy chiết",
      "footer.p8": "Chi tiết gia công CNC",
      "footer.ce": "Tủ điện công nghiệp CE",
      "footer.warr": "Bảo hành 12 tháng tại chuyền",
      "footer.colophon": "Bản đề xuất thiết kế độc lập (Independent Redesign Concept) tham chiếu dữ liệu công khai từ kimtienduc.com.vn và Catalogue KTD kiểm tra ngày 17/12/2026 (quyền hiển thị logo đối tác và thông số cần doanh nghiệp xác nhận trước khi phát hành chính thức). Không phải website chính thức và không tiếp nhận đơn hàng trực tuyến."
    },
    en: {
      pageTitle: "Kim Tien Duc Machinery — Industrial Conveyors & Factory Equipment Since 2005",
      "a11y.skip": "Skip to main content",
      "a11y.toDark": "Switch to dark theme",
      "a11y.toLight": "Switch to light theme",
      "nav.featured": "Equipment",
      "nav.capabilities": "Capabilities",
      "nav.catalogue": "Catalogue",
      "nav.partners": "Partners",
      "nav.cta": "Request Quote",
      "menu.featured": "Featured Equipment",
      "menu.capabilities": "Manufacturing Capabilities",
      "menu.catalogue": "2026 Catalogue",
      "menu.partners": "Plant Partners",
      "hero.titleLines": [
        "Industrial conveyors",
        "&amp; plant machinery."
      ],
      "hero.sub": "End-to-end consultation, CAD design, CNC fabrication, and turnkey commissioning for food, beverage, cosmetics, and pharmaceutical plants since 2005.",
      "hero.p1k": "Established",
      "hero.p2k": "Plant Partners",
      "hero.p3k": "Steel Grade",
      "hero.explore": "Explore 8 Featured Systems",
      "hero.exploreShort": "8 Systems",
      "feat.video": "Operation Video ↗",
      "feat.inspect": "Specifications & Quote ↗",
      "ledger.k1": "Stainless steel",
      "ledger.k2": "Alloy steels & technical plastics",
      "ledger.k3": "Drives & control cabinets",
      "ledger.k4": "On-site warranty",
      "statement.pill4": "12-month warranty",
      "statement": "Our stainless machinery powers continuous production across Vietnam's leading food, beverage, and pharmaceutical plants — from our Thu Duc CNC floor to every bottling line.",
      "cap.label": "Manufacturing Capabilities",
      "split.title": "Fabricated directly in Thu Duc.",
      "split.desc": "From floor layout surveys and CAD engineering to multi-axis CNC machining in SUS 316L / SKD / UHMW-PE and scheduled plant commissioning — executed directly in Thu Duc.",
      "split.s1": "01 Consult",
      "split.s2": "02 Design",
      "split.s3": "03 Manufacture",
      "split.s4": "04 Assemble",
      "split.l1": "Consult",
      "split.l2": "Design",
      "split.l3": "Manufacture",
      "split.l4": "Commission",
      "cat.profileBtn": "Company Profile (Heyzine) ↗",
      "cat.fullBook": "Full 30-Page Flipbook ↗",
      "gal.title": "Live production lines & our engineering team.",
      "gal.c1": "Multi-lane bottle & crate conveyor line",
      "gal.c2": "Curved multi-level crate elevation system",
      "gal.c3": "Mettler Toledo X-Ray inspection conveyor",
      "gal.c4": "Thu Duc fabrication & assembly workshop team",
      "gal.c5": "CAD engineering & project coordination team",
      "partners.title": "Trusted across leading manufacturing plants.",
      "closing.title": "Discuss the right line layout for your factory.",
      "closing.desc": "Share your container specs or floor drawing — our Thu Duc engineering team responds directly with build specifications.",
      "mono.rfq": "Request a Quote",
      "mono.profile": "Company Profile",
      "drawer.addQuote": "Add to Quote Inquiry",
      "drawer.removeQuote": "Remove from Quote Inquiry",
      "drawer.goRfq": "Open Technical Inquiry Drawer →",
      "drawer.videoBtn": "Watch Operation Video (YouTube) ↗",
      "form.title": "Draft Technical Inquiry / RFQ",
      "form.note": "This independent concept has no connected backend server. Your details format cleanly to open your email client or copy directly into Zalo.",
      "form.selectedLbl": "Selected equipment codes",
      "form.name": "Your name & plant *",
      "form.contact": "Phone number or email *",
      "form.category": "Equipment group",
      "form.spec": "Technical notes / product specifications",
      "form.namePh": "e.g. Alex Tran — Beverage Bottling Plant",
      "form.contactPh": "e.g. +84 9xx xxx xxx / name@company.com",
      "form.specPh": "Describe container specs, target conveyor length, SUS 304/316L requirement, or shutdown window...",
      "form.emailBtn": "Draft email to info@kimtienduc.com.vn",
      "form.copyBtn": "Copy inquiry text for Zalo (+84 913 159 412)",
      "form.missing": "Please enter your name/plant and a phone number or email address.",
      "form.emailDone": "Opened email client addressed to info@kimtienduc.com.vn (static demo — no server submission).",
      "form.copied": "Inquiry copied to clipboard — ready to paste into Zalo (+84 913 159 412).",
      "form.copyFail": "Clipboard access blocked; please copy manually or use the Draft Email button.",
      "contact.addrVal": "22A Cay Keo St., Quarter 1, Tam Phu Ward, Thu Duc City, HCMC",
      "footer.legal": "© Kim Tien Duc Machinery and Equipment Co., Ltd.",
      "footer.meta": "MST 0303975830 · Est. 2005 · Independent Concept",
      "footer.c1": "EQUIPMENT",
      "footer.c2": "PLANT PARTNERS",
      "footer.c3": "MATERIALS & STANDARDS",
      "footer.c4": "THU DUC PLANT",
      "footer.p1": "Curved Plastic Chain Conveyor",
      "footer.p2": "PU Belt Coding Conveyor",
      "footer.p3": "Automatic Conveyor Guide Rails",
      "footer.p4": "Beer & Beverage Conveyor Line",
      "footer.p5": "Octagonal Powder Mixer",
      "footer.p6": "Heated Stainless Process Tank",
      "footer.p7": "Filling Machine Star Wheels",
      "footer.p8": "Precision CNC Components",
      "footer.ce": "CE Industrial Control Panels",
      "footer.warr": "12-Month On-Site Warranty",
      "footer.colophon": "Independent redesign concept referencing public records from kimtienduc.com.vn and the KTD Catalogue audited on 2026-12-17 (partner logo display rights and specs subject to owner confirmation prior to launch). Not an official company site and does not accept online orders."
    }
  };

  const PRODUCTS = [
    {
      code: "KTD-01",
      category: "conveyor",
      stage: "cutout",
      img: "assets/products/opt/p01-curved-chain.webp",
      video: null,
      group: { vi: "Băng tải", en: "Conveyors" },
      name: { vi: "Băng tải xích nhựa chạy cong", en: "Curved Plastic Chain Conveyor" },
      summarySpec: { vi: "SUS 304 · Xích System Plast · Bonfiglioli 0.37 kW", en: "SUS 304 · System Plast Chain · Bonfiglioli 0.37 kW" },
      desc: {
        vi: "Chuyển hướng chai và hộp thực phẩm ổn định trong mặt bằng hẹp với khung inox SUS 304 dễ vệ sinh, vận hành êm ở tốc độ cao.",
        en: "Smooth directional transfer of bottles and cartons in compact layouts using hygienic SUS 304 frames built for continuous shifts."
      },
      specs: [
        { k: { vi: "Xích tải", en: "Chain" }, v: "System Plast LFG2551TAB-M0340" },
        { k: { vi: "Động cơ", en: "Motor" }, v: "Bonfiglioli 380 V, 0.37 kW, I = 1/5" },
        { k: { vi: "Khung máy", en: "Frame" }, v: "SUS 304 / 304L" }
      ]
    },
    {
      code: "KTD-02",
      category: "conveyor",
      stage: "cutout",
      img: "assets/products/opt/p02-pu-coding.webp",
      video: null,
      group: { vi: "Băng tải", en: "Conveyors" },
      name: { vi: "Băng tải in code belt PU", en: "PU Belt Coding Conveyor" },
      summarySpec: { vi: "L1200 / L1500 mm · Belt PU W160 · Động cơ DKM", en: "L1200 / L1500 mm · PU Belt W160 · DKM Drive" },
      desc: {
        vi: "Vận hành tốc độ ổn định, chống rung cho trạm in date inkjet, cân kiểm tra và đóng gói thực phẩm, dược phẩm.",
        en: "Speed-stabilized transfer unit engineered for inkjet date coding, checkweighing, and sanitary packaging lines."
      },
      specs: [
        { k: { vi: "Kích thước", en: "Length" }, v: "L1200 mm / L1500 mm" },
        { k: { vi: "Belt PU", en: "Belt" }, v: "W160 × 3100 × 1.5 mm" },
        { k: { vi: "Động cơ", en: "Drive" }, v: "DKM gearmotor" }
      ]
    },
    {
      code: "KTD-03",
      category: "conveyor",
      stage: "cover",
      img: "assets/products/opt/p09-guide-clean.webp",
      video: null,
      group: { vi: "Băng tải", en: "Conveyors" },
      name: { vi: "Hệ thống dẫn hướng băng tải tự động", en: "Automatic Conveyor Guide Rails" },
      summarySpec: { vi: "UHMW-PE / POM / SUS 304 · Chỉnh khổ đồng bộ", en: "UHMW-PE / POM / SUS 304 · Synchronized Width Change" },
      desc: {
        vi: "Đồng bộ chỉnh khổ hai bên lan can giúp rút ngắn đáng kể thời gian chuyển đổi quy cách chai và lon trên chuyền đa SKU.",
        en: "Synchronized dual-side width adjustment that cuts SKU changeover downtime across multi-format bottling lines."
      },
      specs: [
        { k: { vi: "Vật liệu khối", en: "Blocks" }, v: "UHMW-PE, POM, SUS 304" },
        { k: { vi: "Cơ cấu", en: "Adjustment" }, v: { vi: "Chỉnh khổ đồng bộ tự động", en: "Synchronized width adjustment" } },
        { k: { vi: "Tích hợp", en: "Fit" }, v: { vi: "Lắp mới hoặc nâng cấp chuyền cũ", en: "New installations or retrofits" } }
      ]
    },
    {
      code: "KTD-04",
      category: "line",
      stage: "cover",
      img: "assets/products/opt/p10-beverage-chain.webp",
      video: "https://www.youtube.com/watch?v=C-x2jjx2d6A",
      group: { vi: "Dây chuyền", en: "Lines" },
      name: { vi: "Dây chuyền băng tải bia và nước ngọt", en: "Beer & Beverage Conveyor Line" },
      summarySpec: { vi: "SUS 304/316L · Đường tải chai đa làn · Bảo hành 12 tháng", en: "SUS 304/316L · Multi-Lane Bottling · 12-Mo Warranty" },
      desc: {
        vi: "Tư vấn bố trí mặt bằng, chế tạo đường tải chai đa làn, bàn tích chai và băng tải két đồng bộ cho nhà máy bia, sữa, nước giải khát.",
        en: "Turnkey multi-lane bottle conveyors, accumulation tables, and crate handling built for breweries, dairy, and beverage plants."
      },
      specs: [
        { k: { vi: "Vật liệu", en: "Material" }, v: "SUS 304 / 316L" },
        { k: { vi: "Ứng dụng", en: "Industry" }, v: { vi: "Nhà máy bia, sữa, nước giải khát", en: "Breweries, dairy, soft drinks" } },
        { k: { vi: "Bảo hành", en: "Warranty" }, v: { vi: "12 tháng lắp đặt tại nhà máy", en: "12 months on-site" } }
      ]
    },
    {
      code: "KTD-05",
      category: "vessel",
      stage: "cutout",
      img: "assets/products/opt/p06-mixer-auto.webp",
      video: "https://www.youtube.com/watch?v=ncVXJVQucGE",
      group: { vi: "Bồn trộn", en: "Mixers" },
      name: { vi: "Thùng trộn bát giác tự động", en: "Octagonal Industrial Powder Mixer" },
      summarySpec: { vi: "Inox SUS 304 · SEW-EURODRIVE Germany · Tủ điện CE", en: "SUS 304 · SEW-EURODRIVE Germany · CE Cabinet" },
      desc: {
        vi: "Trộn đồng nhất bột thực phẩm, gia vị và nguyên liệu khô với thiết kế xả liệu gọn và tiếp cận vệ sinh nhanh sau mỗi mẻ.",
        en: "Uniform blending for food powders and dry seasonings engineered for fast batch discharge and rapid washdown access."
      },
      specs: [
        { k: { vi: "Vật liệu", en: "Body" }, v: "SUS 304" },
        { k: { vi: "Động cơ", en: "Drive" }, v: "SEW-EURODRIVE Germany" },
        { k: { vi: "Tủ điện", en: "Controls" }, v: { vi: "Tiêu chuẩn CE công nghiệp", en: "CE industrial control cabinet" } }
      ]
    },
    {
      code: "KTD-06",
      category: "vessel",
      stage: "steel",
      img: "assets/products/opt/p11-choco-tank.webp",
      video: null,
      group: { vi: "Bồn trộn", en: "Mixers" },
      name: { vi: "Bồn khuấy gia nhiệt thực phẩm", en: "Heated Stainless Process Tank" },
      summarySpec: { vi: "SUS 304/316L · Bơm tuần hoàn & tủ nhiệt trên khung di động", en: "SUS 304/316L · Skid-Mounted Pump & Thermal Panel" },
      desc: {
        vi: "Cụm bồn inox vi sinh gắn cánh khuấy, bơm tuần hoàn và tủ kiểm soát nhiệt độ đồng bộ cho socola, siro và nguyên liệu lỏng đặc.",
        en: "Skid-mounted sanitary vessel integrating agitator, circulation pump, and onboard thermal panel for chocolate and syrups."
      },
      specs: [
        { k: { vi: "Tiếp xúc liệu", en: "Wetted parts" }, v: "SUS 304 / 316L" },
        { k: { vi: "Cấu hình", en: "Assembly" }, v: { vi: "Bồn, bơm và tủ điện trên khung di động", en: "Tank, pump skid & onboard panel" } },
        { k: { vi: "Gia công", en: "Welding" }, v: { vi: "Hàn TIG vi sinh kiểm tra kín", en: "Sanitary TIG welding" } }
      ]
    },
    {
      code: "KTD-07",
      category: "cnc",
      stage: "cutout",
      img: "assets/products/opt/p07-star-wheels.webp",
      video: null,
      group: { vi: "Linh kiện CNC", en: "CNC Parts" },
      name: { vi: "Bộ sao nhựa máy chiết và dẫn hướng", en: "Filling Machine Star Wheels" },
      summarySpec: { vi: "UHMW-PE / POM / PA · Phay CNC đa trục theo mẫu hoặc CAD", en: "UHMW-PE / POM / PA · Multi-Axis CNC from Sample/CAD" },
      desc: {
        vi: "Gia công CNC cụm sao nhựa, cung dẫn hướng, kẹp cổ chai và móc lon chính xác cao cho máy chiết rót, đóng nắp và dán nhãn.",
        en: "CNC-machined star wheels, neck guides, and bottle grippers fabricated from CAD files or measured physical sample parts."
      },
      specs: [
        { k: { vi: "Vật liệu", en: "Material" }, v: "UHMW-PE, POM, PA" },
        { k: { vi: "Công nghệ", en: "Process" }, v: { vi: "Phay CNC đa trục chính xác cao", en: "Multi-axis precision CNC milling" } },
        { k: { vi: "Ứng dụng", en: "Machine" }, v: { vi: "Máy chiết, máy đóng nắp, máy dán nhãn", en: "Fillers, cappers, labelers" } }
      ]
    },
    {
      code: "KTD-08",
      category: "cnc",
      stage: "steel",
      img: "assets/products/opt/p12-cnc-parts.webp",
      video: null,
      group: { vi: "Linh kiện CNC", en: "CNC Parts" },
      name: { vi: "Chi tiết và linh kiện gia công CNC", en: "Precision CNC Machined Components" },
      summarySpec: { vi: "SUS 316L · SKD · 2083 · SCM440 · Mẫu Ø100×2 / Ø25.4×1.5 mm", en: "SUS 316L · SKD · 2083 · SCM440 · Custom OEM Parts" },
      desc: {
        vi: "Chế tạo chi tiết máy bảo trì và phụ tùng OEM bằng inox 316L, thép hợp kim chịu mài mòn SKD, 2083, SCM440 và cụm chõm cầu hàn vi sinh.",
        en: "Custom maintenance and OEM parts in SUS 316L, high-wear SKD/2083/SCM440 alloy steels, and sanitary stainless manifolds."
      },
      specs: [
        { k: { vi: "Vật liệu", en: "Materials" }, v: "SUS 316L, SKD, 2083, SCM440" },
        { k: { vi: "Mẫu điển hình", en: "Sample spec" }, v: "Ø100 × 2 mm · Ø25.4 × 1.5 mm" },
        { k: { vi: "Đầu vào", en: "Input" }, v: { vi: "Bản vẽ 2D/3D hoặc đo mẫu thực tế", en: "2D/3D CAD or sample part" } }
      ]
    }
  ];

  const CAPABILITIES = [
    {
      key: "conveyor",
      num: "/01",
      preview: "assets/products/opt/p01-curved-chain.webp",
      title: { vi: "Băng tải", en: "Conveyors" },
      sub: {
        vi: "Băng tải xích nhựa chạy cong, belt PU in date và lan can chỉnh khổ tự động trên khung inox SUS 304/304L.",
        en: "Modular curved chain conveyors, PU inkjet coding belts, and synchronized auto guide rails in SUS 304/304L."
      }
    },
    {
      key: "line",
      num: "/02",
      preview: "assets/products/opt/p10-beverage-chain.webp",
      title: { vi: "Dây chuyền", en: "Bottling Lines" },
      sub: {
        vi: "Khảo sát mặt bằng, chế tạo đường tải chai đa làn, bàn tích chai và tích hợp kiểm tra X-Ray cho nhà máy đồ uống.",
        en: "Turnkey multi-lane bottle & crate conveyor lines, accumulation tables, and inline X-Ray integration."
      }
    },
    {
      key: "vessel",
      num: "/03",
      preview: "assets/products/opt/p06-mixer-auto.webp",
      title: { vi: "Bồn trộn", en: "Mixers" },
      sub: {
        vi: "Thùng trộn bát giác SEW Germany và bồn khuấy gia nhiệt vi sinh hàn TIG kèm tủ điều khiển chuẩn CE.",
        en: "SEW-EURODRIVE octagonal powder blenders and sanitary TIG-welded heated process tanks with CE panels."
      }
    },
    {
      key: "cnc",
      num: "/04",
      preview: "assets/products/opt/p07-star-wheels.webp",
      title: { vi: "Gia công CNC", en: "Precision CNC" },
      sub: {
        vi: "Phay/tiện CNC đa trục bộ sao nhựa máy chiết UHMW-PE/POM và chi tiết thay thế SUS 316L, SKD, 2083, SCM440.",
        en: "Multi-axis CNC star wheels in UHMW-PE/POM and custom OEM alloy parts in SUS 316L, SKD, 2083, and SCM440."
      }
    }
  ];

  const SPREADS = [
    { img: "assets/catalogue/spread-01-cover.jpg", num: "01", title: { vi: "Bìa chính và nhận diện thương hiệu", en: "Cover & Brand Identity" } },
    { img: "assets/catalogue/spread-02-capabilities.jpg", num: "02", title: { vi: "Phạm trù công việc, quy trình 4 bước & vật liệu", en: "Scope, 4-Step Process & Materials" } },
    { img: "assets/catalogue/spread-03-conveyors.jpg", num: "03", title: { vi: "Hệ thống băng tải công nghiệp", en: "Industrial Conveyor Systems" } },
    { img: "assets/catalogue/spread-04-machinery.jpg", num: "04", title: { vi: "Máy tự động hóa & bộ sao máy chiết", en: "Automatic Machinery & Star Wheels" } },
    { img: "assets/catalogue/spread-05-partners.jpg", num: "05", title: { vi: "30 đối tác & nhà máy tiêu biểu", en: "30 Manufacturing Partners" } },
    { img: "assets/catalogue/spread-06-team.jpg", num: "06", title: { vi: "Đội ngũ xưởng lắp ráp & văn phòng", en: "Workshop & Engineering Team" } }
  ];

  const PARTNERS = [
    { name: "VINAMILK", logo: "assets/partners/vinamilk.jpg", scope: { vi: "Sữa & Đồ uống dinh dưỡng", en: "Dairy & Nutritional Beverage" } },
    { name: "SABECO", logo: "assets/partners/sabeco.jpg", scope: { vi: "Bia · Băng tải chai & két", en: "Brewing · Bottle & Crate Conveyors" } },
    { name: "KRONES", logo: "assets/partners/krones.png", scope: { vi: "Hệ thống dây chuyền chiết rót & đóng gói", en: "Bottling & Packaging Line Systems" } },
    { name: "SANOFI", logo: "assets/partners/sanofi.jpg", scope: { vi: "Dược phẩm · Chuẩn inox vi sinh SUS 316L", en: "Pharmaceutical · Sanitary SUS 316L" } },
    { name: "METTLER TOLEDO", logo: "assets/partners/mettler-toledo.png", scope: { vi: "Băng tải trạm X-Ray & cân kiểm tra", en: "Inline X-Ray & Checkweigher Conveyors" } },
    { name: "YAKULT", logo: "assets/partners/yakult.png", scope: { vi: "Dây chuyền sữa uống lên men", en: "Fermented Dairy Bottling" } },
    { name: "THP GROUP", logo: "assets/partners/thp.jpg", scope: { vi: "Sản xuất nước giải khát công suất lớn", en: "High-Speed Beverage Production" } },
    { name: "LA VIE", logo: "assets/partners/lavie.jpg", scope: { vi: "Đóng chai nước khoáng thiên nhiên", en: "Mineral Water Bottling" } },
    { name: "KIRIN", logo: "assets/partners/kirin.jpg", scope: { vi: "Đồ uống & Đóng gói vô trùng", en: "Beverage & Aseptic Packaging" } },
    { name: "KIDO FOODS", logo: "assets/partners/kido.jpg", scope: { vi: "Thực phẩm chế biến & Đông lạnh", en: "Packaged & Frozen Food Processing" } },
    { name: "NUTIFOOD", logo: "assets/partners/nutifood.png", scope: { vi: "Thực phẩm dinh dưỡng & Sữa", en: "Nutritional & Dairy Manufacturing" } },
    { name: "BAT", logo: "assets/partners/bat.jpg", scope: { vi: "Sản xuất công nghiệp tiêu dùng", en: "Industrial FMCG Manufacturing" } }
  ];

  const CATEGORY_OPTIONS = {
    vi: [
      "Hệ thống băng tải",
      "Dây chuyền đồ uống",
      "Bồn trộn & Chế biến",
      "Gia công CNC & Bộ sao",
      "Khảo sát nâng cấp dây chuyền"
    ],
    en: [
      "Conveyor Systems",
      "Beverage Bottling Lines",
      "Mixers & Process Vessels",
      "Precision CNC & Star Wheels",
      "Plant Line Survey / Retrofit"
    ]
  };

  const state = {
    lang: "en",
    featuredIdx: 0,
    prevStageKind: "cutout",
    expandedCap: CAPABILITIES[0].key,
    spread: 0,
    rfqCodes: [],
    drawerCode: null,
    lastFocused: null,
    reducedMotion: window.matchMedia("(prefers-reduced-motion: reduce)").matches
  };

  const isDarkTheme = () => document.documentElement.dataset.theme === "dark";
  const canHover = () => window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const hasGsap = () => typeof window.gsap !== "undefined" && !state.reducedMotion;
  const t = (key) => (I18N[state.lang] && I18N[state.lang][key]) || I18N.vi[key] || key;
  const val = (obj) => (typeof obj === "string" ? obj : obj[state.lang] || obj.vi);
  const on = (id, event, handler) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener(event, handler);
  };
  const stageClass = (kind) => (kind === "steel" ? "is-steel" : kind === "cover" ? "is-cover" : "is-cutout");

  let scrubTimeline = null;
  let lenis = null;
  let featHoverTimer = null;
  let capHoverTimer = null;

  /* ==========================================================================
     HERO HEADLINE (Clean 2-Line Single-Color SemiBold Swiss Typography)
     ========================================================================== */
  function renderHeroHeadline(animate = false) {
    const h1 = document.getElementById("heroTitle");
    if (!h1) return;
    const lines = I18N[state.lang]["hero.titleLines"] || [];
    h1.innerHTML = lines
      .map((line) => `<span class="line-mask"><span class="line-inner">${line}</span></span>`)
      .join("");

    if (animate && hasGsap()) {
      gsap.fromTo(
        h1.querySelectorAll(".line-inner"),
        { yPercent: 108 },
        { yPercent: 0, duration: 0.85, stagger: 0.08, ease: "expo.out", overwrite: "auto" }
      );
    }
  }

  /* ==========================================================================
     BAND 2: HOVER-DRIVEN 8 REPRESENTATIVE EQUIPMENT SHOWCASE
     Slow weighted cross-dissolve (110ms intent + 1.05s dual-layer dissolve)
     ========================================================================== */
  function renderFeaturedTabs() {
    const list = document.getElementById("featuredList");
    if (!list) return;

    list.innerHTML = PRODUCTS.map((p, i) => `
      <div class="feat-row ${i === state.featuredIdx ? "is-active" : ""}" role="listitem" tabindex="0" data-fidx="${i}" data-code="${p.code}">
        <div class="feat-row-lead">
          <span class="feat-row-idx mono">0${i + 1}</span>
          <div class="feat-row-copy">
            <h3 class="feat-row-name">${val(p.name)}</h3>
            <p class="feat-row-spec">${val(p.summarySpec)}</p>
          </div>
        </div>
        <span class="feat-row-arrow" aria-hidden="true">→</span>
      </div>
    `).join("");

    list.querySelectorAll("[data-fidx]").forEach((row) => {
      const scheduleActivate = () => {
        if (!canHover()) return;
        const next = Number(row.dataset.fidx);
        clearTimeout(featHoverTimer);
        if (next === state.featuredIdx) return;
        featHoverTimer = setTimeout(() => {
          state.featuredIdx = next;
          renderFeaturedStage(true);
        }, 110);
      };

      const activateOrInspect = () => {
        clearTimeout(featHoverTimer);
        const next = Number(row.dataset.fidx);
        if (next !== state.featuredIdx) {
          state.featuredIdx = next;
          renderFeaturedStage(true);
          if (window.innerWidth <= 900) {
            row.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
          }
        } else {
          openSpecDrawer(row.dataset.code, row);
        }
      };

      row.addEventListener("pointerenter", scheduleActivate);
      row.addEventListener("focus", () => {
        if (canHover()) scheduleActivate();
      });
      row.addEventListener("click", activateOrInspect);
      row.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          activateOrInspect();
        }
      });
    });
  }

  function renderFeaturedStage(animate = false) {
    const p = PRODUCTS[state.featuredIdx];
    if (!p) return;

    document.querySelectorAll(".feat-row").forEach((row) => {
      row.classList.toggle("is-active", Number(row.dataset.fidx) === state.featuredIdx);
    });

    const wrap = document.getElementById("stageVisualWrap");
    const img = document.getElementById("stageImg");
    const prevImg = document.getElementById("stageImgPrev");
    const dock = document.getElementById("stageInfoDock");

    const prevSrc = img ? img.getAttribute("src") : "";
    const prevKind = state.prevStageKind;
    const nextKind = p.stage;

    const applyStageText = () => {
      const titleEl = document.getElementById("stageTitle");
      if (titleEl) titleEl.textContent = val(p.name);
      const descEl = document.getElementById("stageDesc");
      if (descEl) descEl.textContent = val(p.desc);
      const specGrid = document.getElementById("stageSpecGrid");
      if (specGrid) {
        specGrid.innerHTML = p.specs.slice(0, 3).map((s) => `
          <div class="stage-spec-chip">
            <dt>${val(s.k)}</dt>
            <dd>${val(s.v)}</dd>
          </div>
        `).join("");
      }

      const vLink = document.getElementById("stageVideoLink");
      if (vLink) {
        if (p.video) {
          vLink.hidden = false;
          vLink.href = p.video;
        } else {
          vLink.hidden = true;
          vLink.href = "#";
        }
      }
    };

    if (wrap) {
      wrap.classList.remove("stage-cutout", "stage-steel", "stage-cover");
      wrap.classList.add(nextKind === "steel" ? "stage-steel" : nextKind === "cover" ? "stage-cover" : "stage-cutout");
    }

    if (animate && hasGsap() && img && prevImg && prevSrc !== p.img) {
      prevImg.classList.remove("is-cutout", "is-steel", "is-cover");
      prevImg.classList.add(stageClass(prevKind));
      prevImg.src = prevSrc;

      img.classList.remove("is-cutout", "is-steel", "is-cover");
      img.classList.add(stageClass(nextKind));
      img.src = p.img;
      img.alt = val(p.name);

      applyStageText();

      gsap.killTweensOf([img, prevImg], "opacity,scale");
      if (dock) gsap.killTweensOf(dock);
      gsap.fromTo(prevImg, { opacity: 1, scale: 1 }, { opacity: 0, scale: 0.975, duration: 0.92, ease: "power2.out" });
      gsap.fromTo(img, { opacity: 0, scale: 1.04 }, { opacity: 1, scale: 1, duration: 1.05, ease: "power2.out" });
      if (dock) {
        gsap.fromTo(dock, { y: 6, opacity: 0.5 }, { y: 0, opacity: 1, duration: 0.72, ease: "power2.out" });
      }
    } else {
      if (img) {
        img.classList.remove("is-cutout", "is-steel", "is-cover");
        img.classList.add(stageClass(nextKind));
        img.src = p.img;
        img.alt = val(p.name);
      }
      if (prevImg) {
        prevImg.classList.remove("is-cutout", "is-steel", "is-cover");
        prevImg.classList.add(stageClass(nextKind));
        prevImg.src = p.img;
        prevImg.style.opacity = "0";
      }
      applyStageText();
    }

    state.prevStageKind = nextKind;
  }

  /* ==========================================================================
     BAND 3: SCROLL-SCRUBBED STATEMENT ON PRIMARY BRAND COBALT BAND
     ========================================================================== */
  function renderGiantStatement() {
    const el = document.getElementById("giantStatement");
    if (!el) return;

    const baseColor = "#ffffff";
    const accentColor = "#92c5fb";

    const words = t("statement").split(" ");
    const accentTargets = state.lang === "en"
      ? ["food,", "beverage,", "and", "pharmaceutical", "Vietnam's", "Thu", "Duc", "CNC"]
      : ["thực", "phẩm,", "đồ", "uống", "và", "dược", "phẩm", "Việt", "Nam", "Thủ", "Đức"];

    el.innerHTML = words.map((w) => {
      const col = accentTargets.includes(w) ? accentColor : baseColor;
      return `<span class="scrub-word" data-target-color="${col}">${w}</span>`;
    }).join(" ");

    if (scrubTimeline) {
      scrubTimeline.scrollTrigger?.kill();
      scrubTimeline.kill();
      scrubTimeline = null;
    }

    const spans = Array.from(el.querySelectorAll(".scrub-word"));
    if (!hasGsap() || typeof window.ScrollTrigger === "undefined") {
      spans.forEach((w) => {
        w.style.color = w.dataset.targetColor || baseColor;
      });
      return;
    }

    scrubTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: el,
        start: "top 84%",
        end: "bottom 42%",
        scrub: 0.35
      }
    });

    scrubTimeline.to(spans, {
      color: (i, target) => target.dataset.targetColor || baseColor,
      stagger: 0.08,
      ease: "none"
    });
  }

  /* ==========================================================================
     BAND 4: FIXED-HEIGHT 4-COLUMN HORIZONTAL HOVER ACCORDION (ZERO Height Jump!)
     ========================================================================== */
  function renderCapabilities() {
    const host = document.getElementById("capList");
    if (!host) return;
    if (!state.expandedCap) state.expandedCap = CAPABILITIES[0].key;

    host.innerHTML = CAPABILITIES.map((c) => {
      const open = state.expandedCap === c.key;
      const groupProducts = PRODUCTS.filter((p) => p.category === c.key);
      const isCover = c.key === "line";

      return `
        <article class="cap-pillar ${open ? "is-open" : ""}" data-cap-key="${c.key}" tabindex="0">
          <div class="cap-bg-preview ${isCover ? "is-cover" : ""}" aria-hidden="true">
            <img src="${c.preview}" alt="" loading="lazy">
          </div>
          <div class="cap-head">
            <span class="cap-index mono">${c.num}</span>
            <h3 class="cap-title">${val(c.title)}</h3>
          </div>
          <span class="cap-collapsed-cue mono" aria-hidden="true">+</span>

          <div class="cap-body">
            <p class="cap-sub">${val(c.sub)}</p>
            <div class="cap-detail">
              <div class="cap-visual ${isCover ? "is-cover" : ""}">
                <img src="${c.preview}" alt="${val(c.title)}" loading="lazy">
              </div>
              <div class="cap-models">
                ${groupProducts.map((p) => `
                  <div class="cap-model-item" data-open-drawer="${p.code}" role="button" tabindex="0">
                    <span>${val(p.name)}</span>
                    <span aria-hidden="true">↗</span>
                  </div>
                `).join("")}
              </div>
            </div>
          </div>
        </article>
      `;
    }).join("");

    host.querySelectorAll(".cap-pillar").forEach((item) => {
      const openThis = () => {
        const key = item.dataset.capKey;
        if (state.expandedCap === key) return;
        state.expandedCap = key;
        host.querySelectorAll(".cap-pillar").forEach((el) => {
          el.classList.toggle("is-open", el.dataset.capKey === key);
        });
      };

      item.addEventListener("pointerenter", () => {
        if (!canHover() || window.innerWidth <= 1080) return;
        clearTimeout(capHoverTimer);
        capHoverTimer = setTimeout(openThis, 70);
      });
      item.addEventListener("focus", () => {
        if (canHover() && window.innerWidth > 1080) openThis();
      });
      item.addEventListener("click", (e) => {
        if (e.target.closest("[data-open-drawer]")) return;
        clearTimeout(capHoverTimer);
        openThis();
        if (window.ScrollTrigger && window.innerWidth <= 1080) {
          requestAnimationFrame(() => ScrollTrigger.refresh());
        }
      });
    });

    host.querySelectorAll("[data-open-drawer]").forEach((btn) => {
      const triggerOpen = (e) => {
        e.stopPropagation();
        openSpecDrawer(btn.dataset.openDrawer, btn);
      };
      btn.addEventListener("click", triggerOpen);
      btn.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          triggerOpen(e);
        }
      });
    });
  }

  /* ==========================================================================
     BAND 6: CATALOGUE HOVER-TO-FLIP VIEWER & BAND 7: 4x3 PARTNER MATRIX
     ========================================================================== */
  function renderCatalogue(dir = 0) {
    const sp = SPREADS[state.spread];
    if (!sp) return;

    const img = document.getElementById("spreadImg");
    if (img) {
      img.src = sp.img;
      img.alt = val(sp.title);
      if (dir !== 0 && hasGsap()) {
        gsap.fromTo(
          img,
          { x: dir * 20, autoAlpha: 0.25 },
          { x: 0, autoAlpha: 1, duration: 0.42, ease: "power3.out", overwrite: "auto" }
        );
      }
    }

    const titleEl = document.getElementById("spreadTitle");
    if (titleEl) titleEl.textContent = val(sp.title);

    const thumbs = document.getElementById("spreadThumbs");
    if (thumbs && !thumbs.children.length) {
      thumbs.innerHTML = SPREADS.map((item, i) => `
        <div class="cat-thumb ${i === state.spread ? "is-active" : ""}" role="listitem" tabindex="0" data-spread="${i}">
          <img src="${item.img}" alt="${val(item.title)}" loading="lazy">
          <span>${item.num}</span>
        </div>
      `).join("");

      thumbs.querySelectorAll("[data-spread]").forEach((thumb) => {
        const flipTo = () => {
          const next = Number(thumb.dataset.spread);
          if (next === state.spread) return;
          const direction = next >= state.spread ? 1 : -1;
          state.spread = next;
          renderCatalogue(direction);
        };
        thumb.addEventListener("pointerenter", () => {
          if (canHover()) flipTo();
        });
        thumb.addEventListener("focus", () => {
          if (canHover()) flipTo();
        });
        thumb.addEventListener("click", flipTo);
        thumb.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            flipTo();
          }
        });
      });
    } else if (thumbs) {
      thumbs.querySelectorAll("[data-spread]").forEach((thumb) => {
        thumb.classList.toggle("is-active", Number(thumb.dataset.spread) === state.spread);
      });
    }
  }

  function renderPartners() {
    const track = document.getElementById("partnerTrack");
    if (!track) return;
    track.innerHTML = PARTNERS.map((p) => `
      <article class="partner-card">
        <div class="partner-logo">
          <img src="${p.logo}" alt="${p.name}" loading="lazy">
        </div>
        <div class="partner-meta">
          <h3 class="partner-name">${p.name}</h3>
          <p class="partner-scope">${val(p.scope)}</p>
        </div>
      </article>
    `).join("");
  }

  /* ==========================================================================
     SPEC DRAWER, RFQ DRAWER, MOBILE MENU OVERLAY, LIGHTBOX
     Symmetric enter + exit animations, interrupt-safe, zero click-trap
     ========================================================================== */
  function lockScroll() {
    document.body.style.overflow = "hidden";
    if (lenis) lenis.stop();
  }

  function unlockScroll() {
    document.body.style.overflow = "";
    if (lenis) lenis.start();
  }

  function isAnyOverlayActive() {
    return ["menuOverlay", "specDrawerBackdrop", "rfqDrawerBackdrop", "lightbox"].some((id) => {
      const el = document.getElementById(id);
      return Boolean(el && !el.hidden && el.dataset.closing !== "1");
    });
  }

  function syncScrollLock() {
    if (isAnyOverlayActive()) lockScroll();
    else unlockScroll();
  }

  function restoreFocus() {
    if (state.lastFocused && typeof state.lastFocused.focus === "function") {
      state.lastFocused.focus();
      state.lastFocused = null;
    }
  }

  function renderDrawerContent(code) {
    const p = PRODUCTS.find((item) => item.code === code);
    if (!p) return;

    const stage = document.getElementById("drawerStage");
    if (stage) {
      stage.classList.remove("stage-steel", "stage-cover");
      if (p.stage === "steel") stage.classList.add("stage-steel");
      if (p.stage === "cover") stage.classList.add("stage-cover");
    }

    const codeEl = document.getElementById("drawerCode");
    if (codeEl) codeEl.textContent = p.code;
    const img = document.getElementById("drawerImg");
    if (img) {
      img.src = p.img;
      img.alt = val(p.name);
    }
    const titleEl = document.getElementById("drawerTitle");
    if (titleEl) titleEl.textContent = val(p.name);
    const descEl = document.getElementById("drawerDesc");
    if (descEl) descEl.textContent = val(p.desc);
    const specsEl = document.getElementById("drawerSpecs");
    if (specsEl) {
      specsEl.innerHTML = p.specs
        .map((row) => `<div class="spec-row"><dt>${val(row.k)}</dt><dd>${val(row.v)}</dd></div>`)
        .join("");
    }

    const qBtn = document.getElementById("drawerQuoteBtn");
    if (qBtn) {
      const added = state.rfqCodes.includes(p.code);
      qBtn.textContent = added ? t("drawer.removeQuote") : t("drawer.addQuote");
    }

    const vBtn = document.getElementById("drawerVideoBtn");
    if (vBtn) {
      if (p.video) {
        vBtn.hidden = false;
        vBtn.href = p.video;
      } else {
        vBtn.hidden = true;
        vBtn.href = "#";
      }
    }
  }

  function openSpecDrawer(code, triggerEl) {
    state.drawerCode = code;
    state.lastFocused = triggerEl || document.activeElement;
    renderDrawerContent(code);
    const bd = document.getElementById("specDrawerBackdrop");
    if (!bd) return;
    const panel = bd.querySelector(".drawer-panel");
    delete bd.dataset.closing;
    bd.style.pointerEvents = "";
    bd.hidden = false;
    syncScrollLock();
    if (hasGsap() && panel) {
      gsap.killTweensOf([bd, panel]);
      gsap.fromTo(bd, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.24, ease: "power2.out" });
      gsap.fromTo(panel, { xPercent: 100 }, { xPercent: 0, duration: 0.44, ease: "expo.out" });
    }
    const closeBtn = document.getElementById("drawerClose");
    if (closeBtn) closeBtn.focus();
  }

  function closeSpecDrawer(shouldRestoreFocus = true) {
    const bd = document.getElementById("specDrawerBackdrop");
    if (!bd || bd.hidden || bd.dataset.closing === "1") return;
    const panel = bd.querySelector(".drawer-panel");
    bd.dataset.closing = "1";
    bd.style.pointerEvents = "none";
    syncScrollLock();
    const done = () => {
      if (bd.dataset.closing !== "1") return;
      bd.hidden = true;
      delete bd.dataset.closing;
      bd.style.pointerEvents = "";
      state.drawerCode = null;
      syncScrollLock();
      if (shouldRestoreFocus) restoreFocus();
    };
    if (hasGsap() && panel) {
      gsap.killTweensOf([bd, panel]);
      gsap.to(panel, { xPercent: 100, duration: 0.32, ease: "expo.inOut" });
      gsap.to(bd, { autoAlpha: 0, duration: 0.28, delay: 0.04, ease: "power2.in", onComplete: done });
      setTimeout(done, 460);
    } else {
      done();
    }
  }

  function openRfqDrawer(triggerEl) {
    const opener = triggerEl && triggerEl.nodeType === 1 ? triggerEl : document.activeElement;
    closeSpecDrawer(false);
    closeMenuOverlay(false);
    state.lastFocused = opener;
    const bd = document.getElementById("rfqDrawerBackdrop");
    if (!bd) return;
    const panel = bd.querySelector(".drawer-panel");
    delete bd.dataset.closing;
    bd.style.pointerEvents = "";
    bd.hidden = false;
    syncScrollLock();
    if (hasGsap() && panel) {
      gsap.killTweensOf([bd, panel]);
      gsap.fromTo(bd, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.24, ease: "power2.out" });
      gsap.fromTo(panel, { xPercent: 100 }, { xPercent: 0, duration: 0.44, ease: "expo.out" });
    }
    const closeBtn = document.getElementById("rfqDrawerClose");
    if (closeBtn) closeBtn.focus();
  }

  function closeRfqDrawer() {
    const bd = document.getElementById("rfqDrawerBackdrop");
    if (!bd || bd.hidden || bd.dataset.closing === "1") return;
    const panel = bd.querySelector(".drawer-panel");
    bd.dataset.closing = "1";
    bd.style.pointerEvents = "none";
    syncScrollLock();
    const done = () => {
      if (bd.dataset.closing !== "1") return;
      bd.hidden = true;
      delete bd.dataset.closing;
      bd.style.pointerEvents = "";
      syncScrollLock();
      restoreFocus();
    };
    if (hasGsap() && panel) {
      gsap.killTweensOf([bd, panel]);
      gsap.to(panel, { xPercent: 100, duration: 0.32, ease: "expo.inOut" });
      gsap.to(bd, { autoAlpha: 0, duration: 0.28, delay: 0.04, ease: "power2.in", onComplete: done });
      setTimeout(done, 460);
    } else {
      done();
    }
  }

  function openMenuOverlay() {
    state.lastFocused = document.activeElement;
    const ov = document.getElementById("menuOverlay");
    if (!ov) return;
    const head = ov.querySelector(".menu-head");
    const links = Array.from(ov.querySelectorAll(".menu-link"));
    const wasClosing = ov.dataset.closing === "1";
    delete ov.dataset.closing;
    ov.style.pointerEvents = "";
    ov.hidden = false;
    const toggleBtn = document.getElementById("menuToggleBtn");
    if (toggleBtn) toggleBtn.setAttribute("aria-expanded", "true");
    syncScrollLock();
    if (hasGsap()) {
      gsap.killTweensOf([ov, head, ...links].filter(Boolean));
      if (wasClosing) {
        gsap.to(ov, { clipPath: "inset(0% 0% 0% 0%)", autoAlpha: 1, duration: 0.4, ease: "expo.out" });
      } else {
        gsap.set(ov, { autoAlpha: 1 });
        gsap.fromTo(ov, { clipPath: "inset(0% 0% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.48, ease: "expo.inOut" });
      }
      if (head) {
        gsap.fromTo(head, { y: -8, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.34, delay: 0.08, ease: "expo.out" });
      }
      gsap.fromTo(
        links,
        { y: 18, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.4, stagger: 0.038, delay: 0.12, ease: "expo.out" }
      );
    }
    const closeBtn = document.getElementById("menuCloseBtn");
    if (closeBtn) closeBtn.focus();
  }

  function closeMenuOverlay(shouldRestoreFocus = true) {
    const ov = document.getElementById("menuOverlay");
    if (!ov || ov.hidden || ov.dataset.closing === "1") return;
    const head = ov.querySelector(".menu-head");
    const links = Array.from(ov.querySelectorAll(".menu-link"));
    ov.dataset.closing = "1";
    ov.style.pointerEvents = "none";
    const toggleBtn = document.getElementById("menuToggleBtn");
    if (toggleBtn) toggleBtn.setAttribute("aria-expanded", "false");
    syncScrollLock();

    const done = () => {
      if (ov.dataset.closing !== "1") return;
      ov.hidden = true;
      delete ov.dataset.closing;
      ov.style.pointerEvents = "";
      ov.style.clipPath = "";
      if (typeof window.gsap !== "undefined") {
        gsap.set([ov, head, ...links].filter(Boolean), { clearProps: "transform,opacity,visibility,clipPath" });
      }
      syncScrollLock();
      if (shouldRestoreFocus) restoreFocus();
    };

    if (hasGsap()) {
      gsap.killTweensOf([ov, head, ...links].filter(Boolean));
      if (links.length) {
        gsap.to(links, { y: -12, autoAlpha: 0, duration: 0.2, stagger: 0.018, ease: "power2.in" });
      }
      if (head) {
        gsap.to(head, { y: -8, autoAlpha: 0, duration: 0.18, ease: "power2.in" });
      }
      gsap.to(ov, {
        clipPath: "inset(0% 0% 100% 0%)",
        duration: 0.38,
        delay: 0.04,
        ease: "expo.inOut",
        onComplete: done
      });
      setTimeout(done, 520);
    } else {
      done();
    }
  }

  function openLightbox() {
    const sp = SPREADS[state.spread];
    if (!sp) return;
    state.lastFocused = document.activeElement;
    const lb = document.getElementById("lightbox");
    const img = document.getElementById("lightboxImg");
    if (!lb || !img) return;
    delete lb.dataset.closing;
    lb.style.pointerEvents = "";
    img.src = sp.img;
    img.alt = val(sp.title);
    const cap = document.getElementById("lightboxCap");
    if (cap) cap.textContent = `${sp.num} / 0${SPREADS.length} — ${val(sp.title)}`;
    lb.hidden = false;
    syncScrollLock();
    if (hasGsap()) {
      gsap.killTweensOf([lb, img]);
      gsap.fromTo(lb, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.22, ease: "power2.out" });
      gsap.fromTo(img, { scale: 0.95, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.32, ease: "power3.out" });
    }
    const closeBtn = document.getElementById("lightboxClose");
    if (closeBtn) closeBtn.focus();
  }

  function closeLightbox() {
    const lb = document.getElementById("lightbox");
    const img = document.getElementById("lightboxImg");
    if (!lb || lb.hidden || lb.dataset.closing === "1") return;
    lb.dataset.closing = "1";
    lb.style.pointerEvents = "none";
    syncScrollLock();
    const done = () => {
      if (lb.dataset.closing !== "1") return;
      lb.hidden = true;
      delete lb.dataset.closing;
      lb.style.pointerEvents = "";
      syncScrollLock();
      restoreFocus();
    };
    if (hasGsap() && img) {
      gsap.killTweensOf([lb, img]);
      gsap.to(img, { scale: 0.96, autoAlpha: 0, duration: 0.22, ease: "power2.in" });
      gsap.to(lb, { autoAlpha: 0, duration: 0.24, ease: "power2.in", onComplete: done });
      setTimeout(done, 380);
    } else {
      done();
    }
  }

  /* ==========================================================================
     RFQ LIST & INQUIRY BUILDER
     ========================================================================== */
  function toggleRfqCode(code) {
    const idx = state.rfqCodes.indexOf(code);
    const added = idx < 0;
    if (idx >= 0) state.rfqCodes.splice(idx, 1);
    else state.rfqCodes.push(code);

    renderRfqChips(added);
    if (state.drawerCode === code) renderDrawerContent(code);
  }

  function renderRfqChips(pulse = false) {
    const badge = document.getElementById("headerRfqCount");
    if (badge) {
      badge.hidden = state.rfqCodes.length === 0;
      badge.textContent = String(state.rfqCodes.length);
      if (pulse && !badge.hidden && hasGsap()) {
        gsap.fromTo(badge, { scale: 1.35 }, { scale: 1, duration: 0.34, ease: "back.out(2.2)" });
      }
    }

    const wrap = document.getElementById("rfqSelectedWrap");
    const host = document.getElementById("rfqChips");
    if (!wrap || !host) return;

    wrap.hidden = state.rfqCodes.length === 0;
    host.innerHTML = state.rfqCodes.map((code) => {
      const p = PRODUCTS.find((item) => item.code === code);
      const lbl = p ? `${code} · ${val(p.name)}` : code;
      return `<span class="rfq-chip"><span class="mono">${lbl}</span><button type="button" data-remove-chip="${code}" aria-label="Remove ${code}">✕</button></span>`;
    }).join("");

    host.querySelectorAll("[data-remove-chip]").forEach((b) => {
      b.addEventListener("click", () => toggleRfqCode(b.dataset.removeChip));
    });
  }

  function buildInquiryText() {
    const name = document.getElementById("rfqName").value.trim();
    const contact = document.getElementById("rfqContact").value.trim();
    const category = document.getElementById("rfqCategory").value;
    const spec = document.getElementById("rfqSpec").value.trim();
    const models = state.rfqCodes.map((c) => {
      const p = PRODUCTS.find((item) => item.code === c);
      return p ? `${c} (${val(p.name)})` : c;
    });

    if (state.lang === "en") {
      return [
        "TECHNICAL INQUIRY — KIM TIEN DUC MACHINERY",
        `Contact / Plant: ${name}`,
        `Phone / Email: ${contact}`,
        `Equipment Group: ${category}`,
        models.length ? `Selected Models: ${models.join(", ")}` : null,
        spec ? `Specifications / Notes:\n${spec}` : null
      ].filter(Boolean).join("\n");
    }

    return [
      "YÊU CẦU KỸ THUẬT / HỎI BÁO GIÁ — KIM TIẾN ĐỨC MACHINERY",
      `Người liên hệ / Nhà máy: ${name}`,
      `Điện thoại / Email: ${contact}`,
      `Nhóm thiết bị: ${category}`,
      models.length ? `Mã thiết bị quan tâm: ${models.join(", ")}` : null,
      spec ? `Yêu cầu kỹ thuật:\n${spec}` : null
    ].filter(Boolean).join("\n");
  }

  function validateInquiry() {
    const name = document.getElementById("rfqName").value.trim();
    const contact = document.getElementById("rfqContact").value.trim();
    const status = document.getElementById("formStatus");
    if (!name || !contact) {
      status.textContent = t("form.missing");
      status.classList.add("is-error");
      return false;
    }
    status.classList.remove("is-error");
    return true;
  }

  /* ==========================================================================
     THEME SWITCHER (SWISS LIGHT <-> PRECISION DARK) + LANGUAGE SYNC (EN / VI)
     ========================================================================== */
  function syncThemeUI() {
    const dark = isDarkTheme();
    const csMeta = document.querySelector('meta[name="color-scheme"]');
    if (csMeta) csMeta.setAttribute("content", dark ? "dark" : "light");
    document.title = (dark ? "[Dark] " : "") + t("pageTitle");

    const label = t(dark ? "a11y.toLight" : "a11y.toDark");
    document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
      btn.setAttribute("aria-label", label);
      btn.setAttribute("title", label);
    });
  }

  function toggleTheme() {
    document.documentElement.dataset.theme = isDarkTheme() ? "light" : "dark";
    syncThemeUI();
  }

  function renderLanguage(isInitial = false) {
    document.documentElement.lang = state.lang;
    syncThemeUI();

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      if (el.id === "heroTitle") return;
      el.textContent = t(el.dataset.i18n);
    });

    renderHeroHeadline(!isInitial);

    document.querySelectorAll("[data-lang]").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.lang === state.lang));
    });

    const nameInput = document.getElementById("rfqName");
    const contactInput = document.getElementById("rfqContact");
    const specInput = document.getElementById("rfqSpec");
    if (nameInput) nameInput.placeholder = t("form.namePh");
    if (contactInput) contactInput.placeholder = t("form.contactPh");
    if (specInput) specInput.placeholder = t("form.specPh");

    const catSel = document.getElementById("rfqCategory");
    if (catSel) {
      const idx = Math.max(0, catSel.selectedIndex);
      catSel.innerHTML = CATEGORY_OPTIONS[state.lang]
        .map((label) => `<option value="${label}">${label}</option>`)
        .join("");
      catSel.selectedIndex = Math.min(idx, CATEGORY_OPTIONS[state.lang].length - 1);
    }

    renderFeaturedTabs();
    renderFeaturedStage(false);
    renderGiantStatement();
    renderCapabilities();
    renderCatalogue(0);
    renderPartners();
    renderRfqChips(false);
    if (state.drawerCode) renderDrawerContent(state.drawerCode);

    if (window.ScrollTrigger) {
      requestAnimationFrame(() => ScrollTrigger.refresh());
    }
  }

  /* ==========================================================================
     LERPED INNER PHOTO PARALLAX + LENIS + GSAP SCROLL CHOREOGRAPHY
     ========================================================================== */
  function initInnerParallax() {
    if (state.reducedMotion || !window.matchMedia("(min-width: 900px)").matches) return;
    if (typeof window.gsap === "undefined") return;

    const ZOOM = 1.14;
    const SMOOTH = 0.11;
    const els = Array.from(document.querySelectorAll("[data-inner-parallax]"));
    if (!els.length) return;

    const items = els.map((el) => ({
      el,
      box: el.parentElement || el,
      speed: Number(el.dataset.innerParallax) || 0.12,
      cur: 0,
      on: false
    }));

    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const item = items.find((i) => i.box === entry.target);
        if (item) item.on = entry.isIntersecting;
      });
    }, { rootMargin: "120px 0px" });

    items.forEach((item) => {
      item.el.style.scale = String(ZOOM);
      io.observe(item.box);
    });

    gsap.ticker.add(() => {
      const vh = window.innerHeight;
      const mid = vh * 0.5;
      for (let i = 0; i < items.length; i++) {
        const it = items[i];
        if (!it.on) continue;
        const rect = it.box.getBoundingClientRect();
        const lim = ((ZOOM - 1) * rect.height) / 2;
        const dist = rect.top + rect.height * 0.5 - mid;
        const target = Math.max(-lim, Math.min(lim, dist * it.speed));
        it.cur += (target - it.cur) * SMOOTH;
        it.el.style.translate = `0px ${it.cur.toFixed(2)}px`;
      }
    });
  }

  function initTactileParallax() {
    if (state.reducedMotion || typeof window.gsap === "undefined") return;
    if (!window.matchMedia("(min-width: 901px) and (hover: hover) and (pointer: fine)").matches) return;

    const heroBand = document.getElementById("top");
    const heroImg = document.getElementById("heroImg");
    if (heroBand && heroImg) {
      const qx = gsap.quickTo(heroImg, "x", { duration: 0.85, ease: "power3.out" });
      const qy = gsap.quickTo(heroImg, "y", { duration: 0.85, ease: "power3.out" });
      heroBand.addEventListener("pointermove", (e) => {
        const rect = heroBand.getBoundingClientRect();
        if (rect.bottom < 0) return;
        const nx = (e.clientX / window.innerWidth - 0.5) * 2;
        const ny = (e.clientY / window.innerHeight - 0.5) * 2;
        qx(nx * -9);
        qy(ny * -6);
      }, { passive: true });
      heroBand.addEventListener("pointerleave", () => {
        qx(0);
        qy(0);
      });
    }

    const stageWrap = document.getElementById("stageVisualWrap");
    const stageImg = document.getElementById("stageImg");
    if (stageWrap && stageImg) {
      const sx = gsap.quickTo(stageImg, "x", { duration: 0.65, ease: "power3.out" });
      const sy = gsap.quickTo(stageImg, "y", { duration: 0.65, ease: "power3.out" });
      stageWrap.addEventListener("pointermove", (e) => {
        const rect = stageWrap.getBoundingClientRect();
        const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
        sx(nx * 7);
        sy(ny * 5);
      }, { passive: true });
      stageWrap.addEventListener("pointerleave", () => {
        sx(0);
        sy(0);
      });
    }
  }

  function preloadProductImages() {
    const run = () => {
      PRODUCTS.forEach((p) => {
        const pre = new Image();
        pre.decoding = "async";
        pre.src = p.img;
      });
    };
    if ("requestIdleCallback" in window) {
      window.requestIdleCallback(run, { timeout: 2000 });
    } else {
      setTimeout(run, 700);
    }
  }

  function initMotion() {
    const header = document.getElementById("siteHeader");
    const gauge = document.getElementById("scrollGauge");
    const heroEl = document.getElementById("top");
    const navLinks = Array.from(document.querySelectorAll(".header-nav .nav-link"));
    const navTargets = navLinks
      .map((link) => ({ link, sec: document.querySelector(link.getAttribute("href")) }))
      .filter((item) => item.sec);

    let lastScrollY = window.scrollY || 0;
    const syncHeader = (currentY) => {
      const y = typeof currentY === "number" ? currentY : window.scrollY;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      if (gauge) {
        const p = Math.max(0, Math.min(1, y / maxScroll));
        gauge.style.transform = `scaleX(${p.toFixed(4)})`;
      }

      if (heroEl) {
        heroEl.classList.toggle("is-bloomed", y > 84);
      }

      if (!header) return;
      header.classList.toggle("is-scrolled", y > 16);

      const isDesktop = window.innerWidth > 900;
      const heroBottom = heroEl ? heroEl.getBoundingClientRect().bottom : 0;
      header.classList.toggle("on-cinema", isDesktop && y > 110 && heroBottom > 80);

      // Highlight active navigation section cleanly
      if (navTargets.length) {
        const probe = window.innerHeight * 0.36;
        let currentHref = "";
        for (let i = 0; i < navTargets.length; i++) {
          const r = navTargets[i].sec.getBoundingClientRect();
          if (r.top <= probe && r.bottom > 120) {
            currentHref = navTargets[i].link.getAttribute("href");
          }
        }
        navLinks.forEach((l) => {
          l.classList.toggle("is-current", l.getAttribute("href") === currentHref);
        });
      }

      const overlayOpen = document.body.style.overflow === "hidden";
      if (y <= 48 || overlayOpen) {
        header.classList.remove("is-hidden");
        lastScrollY = y;
        return;
      }

      const delta = y - lastScrollY;
      if (delta > 6 && y > 96) {
        header.classList.add("is-hidden");
        lastScrollY = y;
      } else if (delta < -6) {
        header.classList.remove("is-hidden");
        lastScrollY = y;
      }
    };
    window.addEventListener("scroll", () => syncHeader(), { passive: true });
    window.addEventListener("resize", () => syncHeader());
    syncHeader();
    initTactileParallax();
    preloadProductImages();

    if (typeof window.gsap === "undefined" || typeof window.ScrollTrigger === "undefined") {
      return;
    }
    gsap.registerPlugin(ScrollTrigger);

    // 1. Lenis inertial smooth scroll synced to GSAP ticker
    if (!state.reducedMotion && typeof window.Lenis !== "undefined") {
      lenis = new window.Lenis({
        lerp: 0.085,
        wheelMultiplier: 1,
        smoothWheel: true
      });
      lenis.on("scroll", (e) => {
        ScrollTrigger.update();
        syncHeader(typeof e?.scroll === "number" ? e.scroll : window.scrollY);
      });
      gsap.ticker.add((time) => lenis.raf(time * 1000));
      gsap.ticker.lagSmoothing(0);

      document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener("click", (e) => {
          const id = anchor.getAttribute("href");
          if (!id || id === "#") return;
          const target = document.querySelector(id);
          if (!target) return;
          e.preventDefault();
          const headerH = header ? header.offsetHeight : 72;
          lenis.scrollTo(target, { offset: id === "#top" ? 0 : -headerH, duration: 1.25 });
        });
      });
    }

    // Compute pixel-exact initial aperture inset locked to Col 1–12 bounds
    const computeHeroInset = () => {
      const sticky = document.getElementById("heroSticky");
      const head = document.getElementById("heroHeadLayer");
      const wrap = head ? head.querySelector(".wrap") : null;
      if (!sticky || !head || !wrap) return "inset(250px 32px 28px 32px)";
      const cs = getComputedStyle(wrap);
      const side = Math.max(0, Math.round(wrap.getBoundingClientRect().left + parseFloat(cs.paddingLeft)));
      const top = Math.round(head.offsetHeight + 22);
      const bot = 28;
      sticky.style.setProperty("--ap-top", `${top}px`);
      sticky.style.setProperty("--ap-side", `${side}px`);
      sticky.style.setProperty("--ap-bot", `${bot}px`);
      return `inset(${top}px ${side}px ${bot}px ${side}px)`;
    };
    computeHeroInset();
    window.addEventListener("resize", computeHeroInset);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        computeHeroInset();
        ScrollTrigger.refresh();
      });
    }

    // 2. Instant Swiss Architectural Hero Entrance (Single-owner properties — ZERO ScrollTrigger conflict!)
    if (!state.reducedMotion) {
      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
      tl.fromTo("#heroTitle .line-inner", { yPercent: 108 }, { yPercent: 0, duration: 0.96, stagger: 0.09 }, 0.02)
        .fromTo("#heroMonolith .hero-mono-body", { y: 16, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.88 }, 0.16);
    }

    initInnerParallax();

    // 3. GSAP ScrollTrigger Architectural Choreography
    const mm = gsap.matchMedia();
    mm.add(
      {
        motionOk: "(prefers-reduced-motion: no-preference)",
        desktop: "(min-width: 901px)"
      },
      (ctx) => {
        const { motionOk, desktop } = ctx.conditions;
        if (!motionOk) return;

        // Hybrid 01 + 03 Scroll-Expanding Cinema Aperture (inset Col 1–12 -> full 100vw x 100svh)
        if (desktop) {
          const heroTl = gsap.timeline({
            scrollTrigger: {
              trigger: "#top",
              start: "top top",
              end: "bottom bottom",
              scrub: 0.4,
              invalidateOnRefresh: true
            }
          });
          heroTl
            .fromTo(
              "#heroMedia",
              { clipPath: () => computeHeroInset() },
              { clipPath: "inset(0px 0px 0px 0px)", ease: "none", duration: 0.88 },
              0
            )
            .fromTo(
              "#heroImg",
              { scale: 1.09 },
              { scale: 1.028, ease: "none", duration: 1 },
              0
            )
            .fromTo(
              "#heroHeadLayer",
              { y: 0, autoAlpha: 1 },
              { y: -56, autoAlpha: 0, ease: "none", duration: 0.52 },
              0
            )
            .fromTo(
              "#heroMonolith",
              { y: 0 },
              { y: -26, ease: "none", duration: 0.85 },
              0.15
            );
        }

        // Featured Stage shutter reveal
        gsap.fromTo(
          "#featuredStage",
          { clipPath: "inset(10% 0% 0% 0%)", y: 24 },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            y: 0,
            duration: 0.9,
            ease: "expo.out",
            scrollTrigger: { trigger: "#featured", start: "top 86%", once: true }
          }
        );

        // Clip-path reveals for section headlines
        document.querySelectorAll("[data-text-reveal]").forEach((el) => {
          gsap.fromTo(
            el,
            { clipPath: "inset(0% 0% 100% 0%)", yPercent: 24 },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              yPercent: 0,
              duration: 0.88,
              ease: "expo.out",
              scrollTrigger: { trigger: el, start: "top 90%", once: true }
            }
          );
        });

        // Architectural shutter reveals for photo frames
        document.querySelectorAll("[data-clip-reveal]").forEach((frame, i) => {
          const trig = frame.closest(".spread-grid") || frame;
          gsap.fromTo(
            frame,
            { clipPath: "inset(16% 0% 0% 0%)", y: 22 },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              y: 0,
              duration: 0.92,
              delay: (i % 3) * 0.06,
              ease: "expo.out",
              scrollTrigger: { trigger: trig, start: "top 92%", once: true }
            }
          );
        });

        // Statement 4-cell spec grid rise
        gsap.fromTo(
          ".stmt-cell",
          { y: 20, clipPath: "inset(0% 0% 100% 0%)" },
          {
            y: 0,
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 0.72,
            stagger: 0.07,
            ease: "expo.out",
            scrollTrigger: { trigger: ".statement-specs", start: "top 92%", once: true }
          }
        );

        // Capabilities 4-column accordion rise
        gsap.fromTo(
          ".cap-accordion",
          { y: 26, autoAlpha: 0.65 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.82,
            ease: "expo.out",
            scrollTrigger: { trigger: ".cap-accordion", start: "top 90%", once: true }
          }
        );

        // Catalogue viewer rise
        gsap.fromTo(
          ".catalogue-box",
          { y: 28, clipPath: "inset(8% 0% 0% 0%)" },
          {
            y: 0,
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 0.88,
            ease: "expo.out",
            scrollTrigger: { trigger: ".catalogue-box", start: "top 90%", once: true }
          }
        );

        // 4x3 Partner matrix crisp stagger (locked strictly to 12-column grid — zero horizontal drift!)
        gsap.fromTo(
          ".partner-card",
          { y: 18, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.64,
            stagger: 0.035,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: { trigger: ".partners-grid", start: "top 90%", once: true }
          }
        );

        // Closing panel rise
        gsap.fromTo(
          ".closing-panel",
          { y: 24 },
          {
            y: 0,
            duration: 0.85,
            ease: "expo.out",
            scrollTrigger: { trigger: ".closing-band", start: "top 90%", once: true }
          }
        );
      }
    );

    window.addEventListener("load", () => ScrollTrigger.refresh());
  }

  /* ==========================================================================
     EVENT BINDING
     ========================================================================== */
  function bindEvents() {
    document.querySelectorAll("[data-lang]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (state.lang === btn.dataset.lang) return;
        state.lang = btn.dataset.lang;
        renderLanguage(false);
      });
    });

    document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
      btn.addEventListener("click", toggleTheme);
    });

    // Click Featured stage image or Specifications link to inspect full specs in drawer
    const stageVisual = document.getElementById("stageVisualWrap");
    if (stageVisual) {
      stageVisual.addEventListener("click", (e) => {
        const p = PRODUCTS[state.featuredIdx];
        if (p) openSpecDrawer(p.code, e.currentTarget);
      });
    }
    on("stageInspectBtn", "click", (e) => {
      const p = PRODUCTS[state.featuredIdx];
      if (p) openSpecDrawer(p.code, e.currentTarget);
    });

    on("openRfqBtn", "click", (e) => openRfqDrawer(e.currentTarget));
    on("heroMobileRfqBtn", "click", (e) => openRfqDrawer(e.currentTarget));
    on("monolithRfqBtn", "click", (e) => openRfqDrawer(e.currentTarget));
    on("menuRfqTrigger", "click", (e) => openRfqDrawer(e.currentTarget));

    on("menuToggleBtn", "click", openMenuOverlay);
    on("menuCloseBtn", "click", () => closeMenuOverlay(true));
    document.querySelectorAll("[data-menu-link]").forEach((a) => {
      a.addEventListener("click", () => closeMenuOverlay(false));
    });

    on("drawerClose", "click", () => closeSpecDrawer(true));
    on("specDrawerBackdrop", "click", (e) => {
      if (e.target === e.currentTarget) closeSpecDrawer(true);
    });
    on("drawerQuoteBtn", "click", () => {
      if (state.drawerCode) toggleRfqCode(state.drawerCode);
    });
    on("drawerOpenRfqBtn", "click", (e) => openRfqDrawer(e.currentTarget));

    on("rfqDrawerClose", "click", closeRfqDrawer);
    on("rfqDrawerBackdrop", "click", (e) => {
      if (e.target === e.currentTarget) closeRfqDrawer();
    });

    // Footer direct equipment openers
    document.querySelectorAll(".foot-btn[data-open-drawer]").forEach((btn) => {
      btn.addEventListener("click", () => openSpecDrawer(btn.dataset.openDrawer, btn));
    });

    // Catalogue lightbox zoom on click
    on("spreadZoomBtn", "click", openLightbox);
    on("lightboxClose", "click", closeLightbox);
    on("lightbox", "click", (e) => {
      if (e.target === e.currentTarget) closeLightbox();
    });

    // Static RFQ Form (Honest mailto + Zalo copy — no backend)
    on("rfqForm", "submit", (e) => {
      e.preventDefault();
      if (!validateInquiry()) return;
      const body = buildInquiryText();
      const subject = state.lang === "en"
        ? "Technical Inquiry — Kim Tien Duc Machinery"
        : "Yêu cầu kỹ thuật / Hỏi báo giá — Kim Tiến Đức Machinery";
      document.getElementById("formStatus").textContent = t("form.emailDone");
      window.location.href = `mailto:info@kimtienduc.com.vn?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    });

    on("copyZaloBtn", "click", async () => {
      if (!validateInquiry()) return;
      const body = buildInquiryText();
      const status = document.getElementById("formStatus");
      try {
        await navigator.clipboard.writeText(body);
        status.textContent = t("form.copied");
      } catch {
        status.textContent = t("form.copyFail");
        status.classList.add("is-error");
      }
    });

    // Global Escape handler
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeLightbox();
        closeSpecDrawer(true);
        closeRfqDrawer();
        closeMenuOverlay(true);
      }
    });
  }

  bindEvents();
  renderLanguage(true);
  initMotion();
})();
