window.PORTFOLIO_PROJECTS = [
  {
    "id": "bangiao",
    "num": "01",
    "tags": "it-ops web",
    "stack": [
      "Web form",
      "Power Automate",
      "SharePoint",
      "Docker"
    ],
    "langs": [
      "JavaScript (Node.js)",
      "HTML / CSS"
    ],
    "image": "img/projects/bangiao.png?v=2",
    "svg": "<svg viewBox=\"0 0 320 170\" aria-hidden=\"true\"><rect x=\"70\" y=\"18\" width=\"180\" height=\"134\" rx=\"6\" fill=\"#F4F0FF\" opacity=\".95\"/><rect x=\"86\" y=\"34\" width=\"70\" height=\"7\" rx=\"3\" fill=\"#7C3AED\"/><rect x=\"86\" y=\"52\" width=\"148\" height=\"6\" rx=\"3\" fill=\"#C4B5FD\"/><rect x=\"86\" y=\"66\" width=\"148\" height=\"6\" rx=\"3\" fill=\"#C4B5FD\"/><rect x=\"86\" y=\"80\" width=\"100\" height=\"6\" rx=\"3\" fill=\"#C4B5FD\"/><path d=\"M92 128c10-18 16-18 20-4s12 8 18-8 12-2 20-2\" fill=\"none\" stroke=\"#5B21B6\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><rect x=\"176\" y=\"122\" width=\"58\" height=\"18\" rx=\"4\" fill=\"#7C3AED\"/></svg>",
    "vi": {
      "title": "Biên bản bàn giao",
      "cat": "Web · Đang chạy",
      "h4": "Web biên bản bàn giao",
      "short": "Số hóa quy trình biên bản: Xây dựng luồng Power Automate thay thế biên bản Word truyền thống; tự động điền dữ liệu, cho phép ký trực tiếp và xuất lưu bản PDF trên SharePoint.",
      "long": "Nền tảng web nội bộ (Bienbanbangiao) thay thế hoàn toàn quy trình lập biên bản bàn giao và thu hồi thiết bị IT bằng Word/giấy truyền thống. Tích hợp ký số trực tiếp trên trình duyệt, xuất bản PDF chuẩn hóa, đồng bộ dữ liệu sang SharePoint qua Power Automate và đóng gói chạy trên Docker + Cloudflare Tunnel.",
      "runtime": "Docker · Express · Cloudflare Tunnel",
      "pts": [
        "Tự động điền thông tin nhân sự và cấu hình thiết bị khi tạo biên bản.",
        "Hỗ trợ ký tên trực tiếp trên web, xuất PDF in ấn và lưu trữ đồng bộ.",
        "Tích hợp trang quản trị tra cứu lịch sử bàn giao, backup dữ liệu và webhook Power Automate."
      ],
      "modules": [
        "Form lập biên bản bàn giao / thu hồi thiết bị trực tuyến có chữ ký điện tử Canvas.",
        "Trang Admin quản lý biên bản, tìm kiếm theo nhân sự/thiết bị và sao lưu dữ liệu.",
        "Trình xuất PDF chuẩn mẫu EMASI + luồng Power Automate lưu tự động lên SharePoint/OneDrive."
      ]
    },
    "en": {
      "title": "Handover form",
      "cat": "Web · Running",
      "h4": "Handover form website",
      "short": "Workflow Digitization: Replaced manual Word forms with a Power Automate workflow to auto-fill data, enable direct digital signing, and save PDFs to SharePoint.",
      "long": "Internal web platform (Bienbanbangiao) replacing manual Word/paper IT equipment handover and return forms. Supports direct browser signatures, standardized PDF export, SharePoint sync via Power Automate, and containerized hosting via Docker + Cloudflare Tunnel.",
      "runtime": "Docker · Express · Cloudflare Tunnel",
      "pts": [
        "Auto-populates staff and hardware asset details when generating handover forms.",
        "Direct browser signature capture, printable PDF export, and automated archiving.",
        "Admin console for handover history lookup, backup persistence, and Power Automate hooks."
      ],
      "modules": [
        "Online asset handover/return form with interactive HTML5 Canvas e-signature.",
        "Admin dashboard for searching handover records, tracking staff assets, and backups.",
        "Standardized PDF generator paired with Power Automate hooks to SharePoint/OneDrive."
      ]
    },
    "github": "https://github.com/phong061199/phong-portfolio-projects/blob/main/projects/01-handover-portal/README.md"
  },
  {
    "id": "ITEquipment",
    "num": "02",
    "tags": "it-ops web",
    "stack": [
      "React 18",
      "Node.js",
      "Playwright",
      "Docker"
    ],
    "langs": [
      "JavaScript (React / Node.js)",
      "HTML / CSS"
    ],
    "image": "img/projects/it-equipment.png?v=20261208",
    "svg": "<svg viewBox=\"0 0 320 170\" aria-hidden=\"true\"><rect x=\"56\" y=\"16\" width=\"208\" height=\"138\" rx=\"8\" fill=\"#F4F0FF\" opacity=\".96\"/><rect x=\"56\" y=\"16\" width=\"208\" height=\"20\" rx=\"8\" fill=\"#7C3AED\"/><rect x=\"56\" y=\"28\" width=\"208\" height=\"8\" fill=\"#7C3AED\"/><circle cx=\"68\" cy=\"26\" r=\"2.5\" fill=\"#F4F0FF\"/><circle cx=\"77\" cy=\"26\" r=\"2.5\" fill=\"#C4B5FD\"/><circle cx=\"86\" cy=\"26\" r=\"2.5\" fill=\"#C4B5FD\"/><rect x=\"70\" y=\"44\" width=\"140\" height=\"14\" rx=\"7\" fill=\"#fff\" stroke=\"#C4B5FD\"/><circle cx=\"80\" cy=\"51\" r=\"3.6\" fill=\"none\" stroke=\"#7C3AED\" stroke-width=\"1.6\"/><path d=\"M83 54l3.4 3.4\" stroke=\"#7C3AED\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><rect x=\"92\" y=\"49\" width=\"60\" height=\"4\" rx=\"2\" fill=\"#DDD6FE\"/><rect x=\"216\" y=\"44\" width=\"34\" height=\"14\" rx=\"7\" fill=\"#7C3AED\"/><g><rect x=\"70\" y=\"68\" width=\"22\" height=\"16\" rx=\"2\" fill=\"none\" stroke=\"#5B21B6\" stroke-width=\"1.8\"/><path d=\"M66 88h30\" stroke=\"#5B21B6\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><rect x=\"102\" y=\"72\" width=\"64\" height=\"5\" rx=\"2.5\" fill=\"#A78BFA\"/><rect x=\"102\" y=\"80\" width=\"40\" height=\"4\" rx=\"2\" fill=\"#DDD6FE\"/><rect x=\"206\" y=\"71\" width=\"44\" height=\"12\" rx=\"6\" fill=\"#C4B5FD\"/><circle cx=\"214\" cy=\"77\" r=\"3\" fill=\"#7C3AED\"/></g><g><rect x=\"70\" y=\"97\" width=\"22\" height=\"14\" rx=\"2\" fill=\"none\" stroke=\"#5B21B6\" stroke-width=\"1.8\"/><path d=\"M66 115h30\" stroke=\"#5B21B6\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><rect x=\"102\" y=\"99\" width=\"64\" height=\"5\" rx=\"2.5\" fill=\"#A78BFA\"/><rect x=\"102\" y=\"107\" width=\"48\" height=\"4\" rx=\"2\" fill=\"#DDD6FE\"/><rect x=\"206\" y=\"98\" width=\"44\" height=\"12\" rx=\"6\" fill=\"#FBCFE8\"/><circle cx=\"214\" cy=\"104\" r=\"3\" fill=\"#E879B9\"/></g><g><rect x=\"73\" y=\"125\" width=\"16\" height=\"20\" rx=\"2\" fill=\"none\" stroke=\"#5B21B6\" stroke-width=\"1.8\"/><circle cx=\"81\" cy=\"140\" r=\"1.6\" fill=\"#5B21B6\"/><rect x=\"102\" y=\"127\" width=\"64\" height=\"5\" rx=\"2.5\" fill=\"#A78BFA\"/><rect x=\"102\" y=\"135\" width=\"34\" height=\"4\" rx=\"2\" fill=\"#DDD6FE\"/><rect x=\"206\" y=\"126\" width=\"44\" height=\"12\" rx=\"6\" fill=\"#C4B5FD\"/><circle cx=\"214\" cy=\"132\" r=\"3\" fill=\"#7C3AED\"/></g></svg>",
    "vi": {
      "title": "Quản lý thiết bị IT",
      "cat": "Web · Đang chạy",
      "h4": "Web quản lý thiết bị IT",
      "short": "Số hóa quản lý dữ liệu: Ứng dụng full-stack thay thế 12 sheet Excel thủ công, quản lý ~1.187 thiết bị IT và 32+ phiếu sửa chữa với tốc độ tra cứu tức thời.",
      "long": "Cổng quản lý tài sản & lịch sử sửa chữa thiết bị IT (ASSET MANAGER) xây dựng bằng React 18, Vite, Tailwind CSS và Node.js/Express. Hệ thống chuẩn hóa và quản lý hơn 486 thiết bị (laptop, iPad, Wi-Fi AP, máy chiếu, TV) cùng hơn 18 hồ sơ bảo hành/sửa chữa nhập từ Excel.",
      "runtime": "Docker · Vite · Express",
      "pts": [
        "Quản lý vòng đời 486+ tài sản IT theo cơ sở, người sử dụng và trạng thái.",
        "Theo dõi phiếu sửa chữa, bảo hành và phối hợp nhà cung cấp tập trung.",
        "Triển khai Docker gọn nhẹ, thay thế hoàn toàn việc tra cứu nhiều file Excel rời rạc."
      ],
      "modules": [
        "Dashboard thống kê 486+ thiết bị IT (Laptop, iPad, Wi-Fi AP, Máy chiếu, TV) theo cơ sở.",
        "Quản lý vòng đời thiết bị, gán người dùng và tra cứu nhanh theo serial/tên máy.",
        "Module theo dõi 18+ phiếu sửa chữa, bảo hành và làm việc với nhà cung cấp."
      ]
    },
    "en": {
      "title": "IT Equipment Management",
      "cat": "Web · Running",
      "h4": "IT Equipment Management Website",
      "short": "Data Management Digitization: Full-stack internal app replacing 12 manual Excel sheets to track ~1,187 IT assets and 32+ repair tickets with instant lookup.",
      "long": "Full-stack IT Asset & Repair Tracking portal (ASSET MANAGER) built with React 18, Vite, Tailwind CSS, and Node.js/Express. Seeded with 486+ school IT assets (laptops, iPads, APs, projectors, TVs) and 18+ repair records imported from Excel.",
      "runtime": "Docker · Vite · Express",
      "pts": [
        "Tracks lifecycle of 486+ IT assets across campuses, assignees, and status.",
        "Centralized repair ticket tracking and vendor warranty coordination.",
        "Dockerized deployment replacing fragmented manual Excel spreadsheets."
      ],
      "modules": [
        "Inventory dashboard tracking 486+ IT assets (laptops, iPads, APs, projectors, TVs).",
        "Asset lifecycle assignment, serial search, and campus-level filtering.",
        "Repair & warranty ticketing module tracking vendor escalations."
      ]
    },
    "github": "https://github.com/phong061199/phong-portfolio-projects/blob/main/projects/02-it-asset-manager/README.md"
  },
  {
    "id": "cropphoto",
    "num": "03",
    "tags": "ai app it-ops",
    "stack": [
      "C# WinForms",
      "Emgu.CV",
      "ONNX"
    ],
    "langs": [
      "C# (.NET 8)"
    ],
    "image": "img/projects/cropphoto.png?v=2",
    "svg": "<svg viewBox=\"0 0 320 170\" aria-hidden=\"true\"><rect x=\"196\" y=\"30\" width=\"62\" height=\"86\" rx=\"4\" fill=\"#4C1D95\" opacity=\".55\" transform=\"rotate(8 227 73)\"/><rect x=\"190\" y=\"26\" width=\"62\" height=\"86\" rx=\"4\" fill=\"#6D28D9\" opacity=\".8\" transform=\"rotate(3 221 69)\"/><rect x=\"108\" y=\"16\" width=\"86\" height=\"116\" rx=\"5\" fill=\"#C4B5FD\"/><circle cx=\"151\" cy=\"58\" r=\"19\" fill=\"#F4F0FF\"/><path d=\"M112 132c0-26 18-40 39-40s39 14 39 40z\" fill=\"#F4F0FF\"/><path d=\"M137 92l14 12 14-12\" fill=\"none\" stroke=\"#C4B5FD\" stroke-width=\"3\" stroke-linejoin=\"round\"/><g fill=\"none\" stroke=\"#E879B9\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M126 46v-10h10\"/><path d=\"M166 36h10v10\"/><path d=\"M126 70v10h10\"/><path d=\"M176 70v10h-10\"/></g><rect x=\"108\" y=\"16\" width=\"86\" height=\"116\" rx=\"5\" fill=\"none\" stroke=\"#F4F0FF\" stroke-width=\"2\" stroke-dasharray=\"6 4\"/><g fill=\"#F4F0FF\"><rect x=\"104\" y=\"12\" width=\"8\" height=\"8\" rx=\"1.5\"/><rect x=\"190\" y=\"12\" width=\"8\" height=\"8\" rx=\"1.5\"/><rect x=\"104\" y=\"128\" width=\"8\" height=\"8\" rx=\"1.5\"/><rect x=\"190\" y=\"128\" width=\"8\" height=\"8\" rx=\"1.5\"/></g><text x=\"151\" y=\"152\" text-anchor=\"middle\" font-family=\"JetBrains Mono,monospace\" font-size=\"11\" fill=\"#C4B5FD\">3 x 4</text><g><circle cx=\"62\" cy=\"52\" r=\"10\" fill=\"#7C3AED\"/><circle cx=\"62\" cy=\"82\" r=\"10\" fill=\"#E879B9\"/><circle cx=\"62\" cy=\"112\" r=\"10\" fill=\"#F4F0FF\"/></g></svg>",
    "vi": {
      "title": "Cắt ảnh thẻ 3x4",
      "cat": "App · Đang chạy",
      "h4": "Phần mềm cắt ảnh thẻ",
      "short": "Hệ thống xử lý & cắt ảnh thẻ tự động hàng loạt: nhận diện khuôn mặt, cắt chuẩn khung 3x4, xoay ảnh EXIF, xóa/đổi nền AI bằng ONNX, cân bằng sáng và làm mịn da.",
      "long": "Phần mềm desktop viết bằng C# (.NET 8 WinForms) kết hợp Emgu.CV (OpenCV) và mô hình ONNX (rmbg-1.4) giúp xử lý ảnh thẻ nhân sự/học sinh hàng loạt chỉ trong vài giây trước khi in thẻ PVC.",
      "runtime": "Windows Desktop (.NET WinForms)",
      "pts": [
        "Nhận diện khuôn mặt bằng Haar Cascade / ResNet SSD và căn chỉnh đúng tỷ lệ 3x4.",
        "Tích hợp AI ONNX (rmbg-1.4) tách nền mượt, đổi nền xanh/trắng chuẩn ảnh thẻ.",
        "Tự động xoay theo metadata EXIF, cân bằng sáng và làm mịn da hàng loạt."
      ],
      "modules": [
        "Nhận diện khuôn mặt tự động bằng Haar Cascade / ResNet SSD và căn khung chuẩn 3x4.",
        "Tách nền AI cục bộ bằng mô hình ONNX (rmbg-1.4), đổi nền xanh/trắng nhanh chóng.",
        "Xử lý hàng loạt thư mục ảnh: tự xoay EXIF, cân bằng sáng và làm mịn da."
      ]
    },
    "en": {
      "title": "Crop ID photo to 3x4",
      "cat": "App · Running",
      "h4": "ID photo cropping software",
      "short": "Automated Batch Photo Processing: C# WinForms utility using facial detection and ONNX AI background removal to auto-crop 3x4 ID photos, fix EXIF rotation, and retouch lighting.",
      "long": "Desktop batch processor built with C# (.NET 8 WinForms), Emgu.CV (OpenCV), and ONNX (rmbg-1.4) to automate employee and student ID photo preparation for PVC card printing.",
      "runtime": "Windows Desktop (.NET WinForms)",
      "pts": [
        "Haar Cascade / ResNet SSD face detection with automatic 3x4 framing.",
        "ONNX (rmbg-1.4) AI background removal and solid blue/white backdrop replacement.",
        "Automatic EXIF orientation fix, exposure balancing, and batch export."
      ],
      "modules": [
        "Automatic face detection (Haar Cascade / ResNet SSD) with precise 3x4 ID framing.",
        "Local AI background removal via ONNX (rmbg-1.4) and backdrop color swapping.",
        "Batch folder pipeline with EXIF orientation fix, exposure correction, and skin smoothing."
      ]
    },
    "github": "https://github.com/phong061199/phong-portfolio-projects/blob/main/projects/03-facecrop-3x4/README.md"
  },
  {
    "id": "monitor-zabbix",
    "num": "04",
    "tags": "ai it-ops monitor",
    "stack": [
      "Zabbix",
      "MySQL 8",
      "Docker",
      "Zalo Bot"
    ],
    "langs": [
      "SQL",
      "Bash / Python",
      "YAML"
    ],
    "image": "img/projects/monitor-zabbix.png?v=2",
    "svg": "<svg viewBox=\"0 0 320 170\" aria-hidden=\"true\"><rect x=\"28\" y=\"16\" width=\"264\" height=\"138\" rx=\"8\" fill=\"#1A1030\" stroke=\"#C4B5FD\" stroke-opacity=\".6\" stroke-width=\"1.5\"/><rect x=\"28\" y=\"16\" width=\"264\" height=\"18\" rx=\"8\" fill=\"#2A1A55\"/><rect x=\"28\" y=\"26\" width=\"264\" height=\"8\" fill=\"#2A1A55\"/><circle cx=\"40\" cy=\"25\" r=\"2.5\" fill=\"#E879B9\"/><circle cx=\"49\" cy=\"25\" r=\"2.5\" fill=\"#A78BFA\"/><circle cx=\"58\" cy=\"25\" r=\"2.5\" fill=\"#A78BFA\"/><rect x=\"40\" y=\"44\" width=\"150\" height=\"98\" rx=\"5\" fill=\"#120A24\"/><g stroke=\"#3B2A6B\" stroke-width=\"1\"><path d=\"M48 62h134M48 84h134M48 106h134M48 128h134\"/></g><path d=\"M48 72h134\" stroke=\"#E879B9\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/><text x=\"184\" y=\"70\" text-anchor=\"end\" font-family=\"JetBrains Mono,monospace\" font-size=\"8\" fill=\"#E879B9\">80%</text><path d=\"M48 122L66 114 84 118 102 100 120 106 138 80 156 66 174 74\" fill=\"none\" stroke=\"#A78BFA\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M48 122L66 114 84 118 102 100 120 106 138 80 156 66 174 74V134H48z\" fill=\"#8B5CF6\" opacity=\".22\"/><circle cx=\"156\" cy=\"66\" r=\"4\" fill=\"#E879B9\"/><text x=\"48\" y=\"56\" font-family=\"JetBrains Mono,monospace\" font-size=\"8\" fill=\"#C4B5FD\">CPU</text><g font-family=\"JetBrains Mono,monospace\" font-size=\"8\" fill=\"#C4B5FD\"><text x=\"204\" y=\"56\">RAM</text><rect x=\"204\" y=\"60\" width=\"76\" height=\"7\" rx=\"3.5\" fill=\"#2A1A55\"/><rect x=\"204\" y=\"60\" width=\"48\" height=\"7\" rx=\"3.5\" fill=\"#A78BFA\"/><text x=\"204\" y=\"84\">DISK</text><rect x=\"204\" y=\"88\" width=\"76\" height=\"7\" rx=\"3.5\" fill=\"#2A1A55\"/><rect x=\"204\" y=\"88\" width=\"28\" height=\"7\" rx=\"3.5\" fill=\"#8B5CF6\"/><text x=\"204\" y=\"112\">NET</text><rect x=\"204\" y=\"116\" width=\"76\" height=\"7\" rx=\"3.5\" fill=\"#2A1A55\"/><rect x=\"204\" y=\"116\" width=\"62\" height=\"7\" rx=\"3.5\" fill=\"#C4B5FD\"/></g><g transform=\"translate(262 128)\"><circle r=\"14\" fill=\"#E879B9\"/><path d=\"M-6 4h12l-1.6-2.4V-2a4.4 4.4 0 0 0-8.8 0v3.6z\" fill=\"#170C2C\"/><path d=\"M-2 6.5a2 2 0 0 0 4 0z\" fill=\"#170C2C\"/></g></svg>",
    "vi": {
      "title": "Giám sát hạ tầng",
      "cat": "Giám sát · Đang chạy",
      "h4": "Giám sát hạ tầng bằng Zabbix",
      "short": "Giám sát & cảnh báo hệ thống: Triển khai Zabbix trên Docker giám sát toàn diện máy tính/server (CPU, RAM, Disk, Network); tích hợp alertscript phát cảnh báo tức thời qua Zalo.",
      "long": "Hệ thống giám sát hạ tầng IT tự host trên Docker Compose gồm Zabbix Server, Web UI và MySQL 8.0 được tinh chỉnh giới hạn RAM/InnoDB, kết hợp các custom alertscripts và externalscripts gửi cảnh báo sự cố trực tiếp về Zalo.",
      "runtime": "Docker Compose · Zabbix Server · MySQL 8.0",
      "pts": [
        "Tối ưu bộ nhớ MySQL InnoDB & Zabbix cache tránh tràn RAM trên máy chủ nội bộ.",
        "Theo dõi CPU, RAM, ổ đĩa, lưu lượng mạng và tình trạng uptime thiết bị Windows.",
        "Gửi cảnh báo tự động qua Zalo Bot API ngay khi tài nguyên vượt ngưỡng 80%."
      ],
      "modules": [
        "Zabbix Server + Web UI + MySQL 8.0 tinh chỉnh giới hạn RAM và InnoDB buffer pool.",
        "Custom alertscripts tích hợp Zalo Bot API bắn cảnh báo tức thời khi CPU/RAM > 80%.",
        "Custom externalscripts kiểm tra tình trạng dịch vụ và thiết bị Windows/mạng nội bộ."
      ]
    },
    "en": {
      "title": "Infrastructure monitoring",
      "cat": "Monitor · Running",
      "h4": "Zabbix infrastructure monitoring",
      "short": "System Monitoring & Alerting: Containerized Zabbix + MySQL 8.0 stack monitoring Windows hosts (CPU, RAM, Disk, Network) with automated Zalo Bot alerts on threshold breaches.",
      "long": "Self-hosted Docker Compose monitoring stack featuring Zabbix Server, Web frontend, and memory-tuned MySQL 8.0, wired with custom alertscripts and externalscripts for real-time Zalo incident notifications.",
      "runtime": "Docker Compose · Zabbix Server · MySQL 8.0",
      "pts": [
        "Tuned MySQL InnoDB buffer pool and Zabbix container memory limits.",
        "Real-time tracking of CPU, RAM, storage, network, and host availability.",
        "Automated Zalo Bot webhook alertscripts triggered on critical resource spikes."
      ],
      "modules": [
        "Zabbix Server, Web UI, and memory-tuned MySQL 8.0 orchestrated via Docker Compose.",
        "Custom alertscripts pushing instant Zalo Bot notifications on CPU/RAM spikes.",
        "External monitoring scripts checking Windows hosts and network service uptime."
      ]
    },
    "github": "https://github.com/phong061199/phong-portfolio-projects/blob/main/projects/04-zabbix-zalo-monitoring/README.md",
    "source": "https://github.com/phong061199/zabbix-docker-stack"
  },
  {
    "id": "bulkemail",
    "num": "05",
    "tags": "app it-ops",
    "stack": [
      "Python",
      "Outlook COM",
      "Excel",
      "CustomTkinter"
    ],
    "langs": [
      "Python",
      "HTML / CSS"
    ],
    "image": "img/projects/bulkemail.png?v=2",
    "svg": "<svg viewBox=\"0 0 320 170\" aria-hidden=\"true\"><rect x=\"28\" y=\"16\" width=\"264\" height=\"138\" rx=\"8\" fill=\"#1A1030\" stroke=\"#C4B5FD\" stroke-opacity=\".6\" stroke-width=\"1.5\"/><rect x=\"28\" y=\"16\" width=\"264\" height=\"18\" rx=\"8\" fill=\"#2A1A55\"/><rect x=\"28\" y=\"26\" width=\"264\" height=\"8\" fill=\"#2A1A55\"/><circle cx=\"40\" cy=\"25\" r=\"2.5\" fill=\"#E879B9\"/><circle cx=\"49\" cy=\"25\" r=\"2.5\" fill=\"#A78BFA\"/><circle cx=\"58\" cy=\"25\" r=\"2.5\" fill=\"#A78BFA\"/><rect x=\"40\" y=\"44\" width=\"150\" height=\"98\" rx=\"5\" fill=\"#120A24\"/><text x=\"48\" y=\"56\" font-family=\"JetBrains Mono,monospace\" font-size=\"8\" fill=\"#C4B5FD\">MAIL LIST</text><g><rect x=\"48\" y=\"60\" width=\"134\" height=\"17\" rx=\"3\" fill=\"#1E1240\"/><rect x=\"53\" y=\"65\" width=\"7\" height=\"7\" rx=\"2\" fill=\"#A78BFA\"/><path d=\"M54.5 68.5l1.8 1.8 3-3.4\" fill=\"none\" stroke=\"#170C2C\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"66\" y=\"64\" width=\"52\" height=\"4\" rx=\"2\" fill=\"#C4B5FD\"/><rect x=\"66\" y=\"70\" width=\"36\" height=\"3\" rx=\"1.5\" fill=\"#3B2A6B\"/><rect x=\"142\" y=\"64\" width=\"34\" height=\"9\" rx=\"4.5\" fill=\"#8B5CF6\" opacity=\".35\"/><text x=\"159\" y=\"70.6\" text-anchor=\"middle\" font-family=\"JetBrains Mono,monospace\" font-size=\"6\" fill=\"#C4B5FD\">SENT</text></g><g><rect x=\"48\" y=\"80\" width=\"134\" height=\"17\" rx=\"3\" fill=\"#1E1240\"/><rect x=\"53\" y=\"85\" width=\"7\" height=\"7\" rx=\"2\" fill=\"#A78BFA\"/><path d=\"M54.5 88.5l1.8 1.8 3-3.4\" fill=\"none\" stroke=\"#170C2C\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"66\" y=\"84\" width=\"44\" height=\"4\" rx=\"2\" fill=\"#C4B5FD\"/><rect x=\"66\" y=\"90\" width=\"40\" height=\"3\" rx=\"1.5\" fill=\"#3B2A6B\"/><rect x=\"142\" y=\"84\" width=\"34\" height=\"9\" rx=\"4.5\" fill=\"#8B5CF6\" opacity=\".35\"/><text x=\"159\" y=\"90.6\" text-anchor=\"middle\" font-family=\"JetBrains Mono,monospace\" font-size=\"6\" fill=\"#C4B5FD\">SENT</text></g><g><rect x=\"48\" y=\"100\" width=\"134\" height=\"17\" rx=\"3\" fill=\"#1E1240\"/><rect x=\"53\" y=\"105\" width=\"7\" height=\"7\" rx=\"2\" fill=\"#A78BFA\"/><path d=\"M54.5 108.5l1.8 1.8 3-3.4\" fill=\"none\" stroke=\"#170C2C\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"66\" y=\"104\" width=\"56\" height=\"4\" rx=\"2\" fill=\"#C4B5FD\"/><rect x=\"66\" y=\"110\" width=\"32\" height=\"3\" rx=\"1.5\" fill=\"#3B2A6B\"/><rect x=\"142\" y=\"104\" width=\"34\" height=\"9\" rx=\"4.5\" fill=\"#A78BFA\" opacity=\".25\"/><text x=\"159\" y=\"110.6\" text-anchor=\"middle\" font-family=\"JetBrains Mono,monospace\" font-size=\"6\" fill=\"#C4B5FD\">DRAFT</text></g><g><rect x=\"48\" y=\"120\" width=\"134\" height=\"17\" rx=\"3\" fill=\"#1E1240\"/><rect x=\"53\" y=\"125\" width=\"7\" height=\"7\" rx=\"2\" fill=\"#A78BFA\"/><path d=\"M54.5 128.5l1.8 1.8 3-3.4\" fill=\"none\" stroke=\"#170C2C\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"66\" y=\"124\" width=\"48\" height=\"4\" rx=\"2\" fill=\"#C4B5FD\"/><rect x=\"66\" y=\"130\" width=\"38\" height=\"3\" rx=\"1.5\" fill=\"#3B2A6B\"/><rect x=\"142\" y=\"124\" width=\"34\" height=\"9\" rx=\"4.5\" fill=\"#E879B9\" opacity=\".3\"/><text x=\"159\" y=\"130.6\" text-anchor=\"middle\" font-family=\"JetBrains Mono,monospace\" font-size=\"6\" fill=\"#E879B9\">QUEUE</text></g><g font-family=\"JetBrains Mono,monospace\" font-size=\"8\" fill=\"#C4B5FD\"><text x=\"204\" y=\"56\">SENT</text><rect x=\"204\" y=\"60\" width=\"76\" height=\"7\" rx=\"3.5\" fill=\"#2A1A55\"/><rect x=\"204\" y=\"60\" width=\"56\" height=\"7\" rx=\"3.5\" fill=\"#A78BFA\"/><text x=\"204\" y=\"84\">DRAFT</text><rect x=\"204\" y=\"88\" width=\"76\" height=\"7\" rx=\"3.5\" fill=\"#2A1A55\"/><rect x=\"204\" y=\"88\" width=\"30\" height=\"7\" rx=\"3.5\" fill=\"#8B5CF6\"/><text x=\"204\" y=\"112\">QUEUE</text><rect x=\"204\" y=\"116\" width=\"76\" height=\"7\" rx=\"3.5\" fill=\"#2A1A55\"/><rect x=\"204\" y=\"116\" width=\"46\" height=\"7\" rx=\"3.5\" fill=\"#C4B5FD\"/></g><g transform=\"translate(262 128)\"><circle r=\"14\" fill=\"#E879B9\"/><circle r=\"8\" fill=\"none\" stroke=\"#170C2C\" stroke-width=\"1.8\"/><path d=\"M0-4.2V0.4L3.2 2.4\" fill=\"none\" stroke=\"#170C2C\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g></svg>",
    "vi": {
      "title": "Gửi mail hàng loạt",
      "cat": "App · Đang chạy",
      "h4": "Phần mềm gửi mail hàng loạt",
      "short": "Phần mềm desktop gửi email cá nhân hóa hàng loạt qua Outlook từ Excel, rút ngắn thời gian gửi thông báo/onboarding hàng chục nhân sự từ ~2 giờ xuống vài phút.",
      "long": "Bộ công cụ AutoMail & MailMerge đóng gói thành file .exe cho phép phòng IT gửi hàng trăm email onboarding/thông báo (tài khoản M365, mật khẩu, Wi-Fi, mã máy in, iSAMS) cá nhân hóa qua Microsoft Outlook.",
      "runtime": "Windows Desktop (.exe · PyInstaller)",
      "pts": [
        "Đọc dữ liệu từ Excel bằng pandas, tự động điền biến vào nhiều mẫu email HTML.",
        "Xem trước giao diện email thực tế, cảnh báo ô thiếu dữ liệu trước khi gửi.",
        "Hỗ trợ đính kèm file, lưu lịch sử gửi CSV và hẹn giờ gửi tự động."
      ],
      "modules": [
        "Đọc file danh sách Excel (pandas) và kiểm tra tự động các trường dữ liệu bị thiếu.",
        "Hệ thống mẫu HTML đa dạng (onboarding M365, cấp Wi-Fi, mã in PaperCut, iSAMS) + xem trước.",
        "Gửi qua Outlook COM (pywin32), đính kèm file, ghi log CSV và hẹn giờ gửi tự động."
      ]
    },
    "en": {
      "title": "Bulk Email Software",
      "cat": "App · Running",
      "h4": "Bulk Email Software",
      "short": "Automation Email: Desktop app sending personalized bulk HTML emails via Outlook COM from Excel, cutting onboarding email prep from ~2 hours down to minutes.",
      "long": "Packaged .exe desktop tool (AutoMail / MailMerge) enabling IT teams to send personalized HTML bulk emails via Microsoft Outlook COM for onboarding, Office 365 resets, Wi-Fi/printer setup, and iSAMS credentials.",
      "runtime": "Windows Desktop (.exe · PyInstaller)",
      "pts": [
        "Reads Excel datasets via pandas and populates multiple HTML email templates.",
        "Built-in live HTML preview and missing-field validation prior to dispatch.",
        "Supports attachments, sent history logging, and scheduled automated delivery."
      ],
      "modules": [
        "Excel dataset parser (pandas) with automated missing-attribute validation.",
        "Multi-template HTML engine (M365 onboarding, Wi-Fi, PaperCut, iSAMS) with live preview.",
        "Outlook COM dispatch (pywin32), attachment support, CSV history log, and scheduler."
      ]
    },
    "github": "https://github.com/phong061199/phong-portfolio-projects/blob/main/projects/05-automail-outlook/README.md"
  },
  {
    "id": "it-tools",
    "num": "06",
    "tags": "it-ops monitor web",
    "stack": [
      "Python Flask",
      "Paramiko SSH",
      "SSE",
      "Tailwind"
    ],
    "langs": [
      "Python (Flask)",
      "JavaScript",
      "HTML / Tailwind"
    ],
    "image": "img/projects/it-tools.png?v=2",
    "svg": "<svg viewBox=\"0 0 320 170\" aria-hidden=\"true\"><rect x=\"28\" y=\"16\" width=\"264\" height=\"138\" rx=\"8\" fill=\"#1A1030\" stroke=\"#C4B5FD\" stroke-opacity=\".55\" stroke-width=\"1.5\"/><rect x=\"28\" y=\"16\" width=\"58\" height=\"138\" rx=\"8\" fill=\"#241547\"/><rect x=\"74\" y=\"16\" width=\"12\" height=\"138\" fill=\"#241547\"/><rect x=\"38\" y=\"30\" width=\"38\" height=\"6\" rx=\"3\" fill=\"#E879B9\"/><rect x=\"38\" y=\"46\" width=\"34\" height=\"5\" rx=\"2.5\" fill=\"#A78BFA\"/><rect x=\"38\" y=\"58\" width=\"30\" height=\"5\" rx=\"2.5\" fill=\"#6D28D9\"/><rect x=\"38\" y=\"70\" width=\"36\" height=\"5\" rx=\"2.5\" fill=\"#6D28D9\"/><rect x=\"38\" y=\"82\" width=\"28\" height=\"5\" rx=\"2.5\" fill=\"#6D28D9\"/><g transform=\"translate(98 30)\"><rect width=\"84\" height=\"50\" rx=\"6\" fill=\"#120A24\" stroke=\"#7C3AED\" stroke-width=\"1.2\"/><text x=\"10\" y=\"18\" font-family=\"JetBrains Mono,monospace\" font-size=\"8\" fill=\"#E879B9\">PORT TRACER</text><circle cx=\"16\" cy=\"34\" r=\"5\" fill=\"#34D399\"/><path d=\"M25 34h16\" stroke=\"#A78BFA\" stroke-width=\"1.8\" stroke-dasharray=\"3 2\"/><rect x=\"44\" y=\"28\" width=\"28\" height=\"12\" rx=\"2\" fill=\"#2A1A55\" stroke=\"#A78BFA\"/><text x=\"58\" y=\"37\" text-anchor=\"middle\" font-family=\"JetBrains Mono,monospace\" font-size=\"6.5\" fill=\"#F4F0FF\">Gi0/1</text></g><g transform=\"translate(192 30)\"><rect width=\"86\" height=\"50\" rx=\"6\" fill=\"#120A24\" stroke=\"#3B2A6B\"/><text x=\"10\" y=\"18\" font-family=\"JetBrains Mono,monospace\" font-size=\"8\" fill=\"#C4B5FD\">DNS / SSL</text><rect x=\"10\" y=\"26\" width=\"64\" height=\"5\" rx=\"2.5\" fill=\"#8B5CF6\"/><rect x=\"10\" y=\"35\" width=\"46\" height=\"5\" rx=\"2.5\" fill=\"#4C1D95\"/></g><g transform=\"translate(98 90)\"><rect width=\"84\" height=\"50\" rx=\"6\" fill=\"#120A24\" stroke=\"#3B2A6B\"/><text x=\"10\" y=\"18\" font-family=\"JetBrains Mono,monospace\" font-size=\"8\" fill=\"#C4B5FD\">SUBNET /24</text><rect x=\"10\" y=\"26\" width=\"58\" height=\"5\" rx=\"2.5\" fill=\"#A78BFA\"/><rect x=\"10\" y=\"35\" width=\"42\" height=\"5\" rx=\"2.5\" fill=\"#E879B9\" opacity=\".7\"/></g><g transform=\"translate(192 90)\"><rect width=\"86\" height=\"50\" rx=\"6\" fill=\"#120A24\" stroke=\"#3B2A6B\"/><text x=\"10\" y=\"18\" font-family=\"JetBrains Mono,monospace\" font-size=\"8\" fill=\"#C4B5FD\">SWITCH CFG</text><rect x=\"10\" y=\"26\" width=\"66\" height=\"5\" rx=\"2.5\" fill=\"#6D28D9\"/><rect x=\"10\" y=\"35\" width=\"52\" height=\"5\" rx=\"2.5\" fill=\"#A78BFA\"/></g></svg>",
    "vi": {
      "title": "IT Tools Suite",
      "cat": "Web · Đang chạy",
      "h4": "Bộ 12 công cụ quản trị mạng & IT",
      "short": "Ứng dụng web Flask + Tailwind tự host gồm 12 tiện ích IT: dò cổng Switch theo địa chỉ MAC thời gian thực (SSE/SSH), sinh config Switch, kiểm tra DNS/SSL/MAC và tính Subnet.",
      "long": "Phát triển bộ 12 công cụ hỗ trợ vận hành mạng và hệ thống trên nền Flask + Tailwind CSS, phục vụ tác nghiệp nhanh cho kỹ sư IT từ dò port thiết bị trên Switch đến kiểm tra bản ghi DNS, chứng chỉ SSL và xử lý PDF.",
      "runtime": "Python Flask · Web App",
      "pts": [
        "Port Tracer thời gian thực qua SSE + ICMP + SSH (Cisco IOS, H3C Comware, NX-OS, Arista, Juniper).",
        "Quản lý danh sách Switch (CRUD, import YAML) và sinh/dịch ngược cấu hình Switch.",
        "Tích hợp DNS Lookup (dnspython), MAC Vendor, SSL/TLS Inspector, Subnet Calc & nén/mã hóa PDF."
      ],
      "modules": [
        "Port Tracer thời gian thực (SSE + Paramiko SSH) dò MAC trên Cisco IOS, H3C, NX-OS, Arista, Juniper.",
        "Bộ công cụ mạng: Switch Config generator/translator, DNS Lookup, MAC Vendor, SSL Check, Subnet Calc.",
        "Tiện ích văn phòng & DevOps: RAID Calc, Chmod Calc, Cron Helper, Password/QR Gen & nén/khóa PDF."
      ]
    },
    "en": {
      "title": "IT Tools Suite",
      "cat": "Web · Running",
      "h4": "12-in-1 Network & IT Admin Web Suite",
      "short": "Full-stack Flask + Tailwind IT toolkit featuring a real-time SSE MAC port tracer via SSH (Cisco IOS, H3C, NX-OS, Arista, Juniper), switch config generator, DNS/SSL check, and PDF tools.",
      "long": "Full-stack Flask + Tailwind CSS IT toolkit consolidating 12 daily engineering utilities, from live SSH MAC port tracing across multi-vendor switches to DNS/SSL diagnostics, subnet math, and PDF utilities.",
      "runtime": "Python Flask · Web App",
      "pts": [
        "Real-time SSE MAC address tracer over ICMP + SSH (Cisco IOS, H3C, NX-OS, Arista, Juniper).",
        "Switch inventory CRUD/YAML import plus config generator and reverse translator.",
        "Includes DNS lookup, IEEE MAC vendor lookup, live X.509 SSL check, subnet calculator, and PDF tools."
      ],
      "modules": [
        "Live SSE MAC Port Tracer over SSH for Cisco IOS, H3C, NX-OS, Arista, and Juniper switches.",
        "Network utilities: Switch Config generator/translator, DNS Lookup, MAC Vendor, SSL/TLS, Subnet Calc.",
        "DevOps & PDF tools: RAID/Chmod/Cron helpers, Password/QR generator, and PDF encrypt/compress."
      ]
    },
    "github": "https://github.com/phong061199/phong-portfolio-projects/blob/main/projects/06-it-tools-suite/README.md"
  },
  {
    "id": "packetplain",
    "num": "07",
    "tags": "it-ops monitor web",
    "stack": [
      "Python SSE",
      "tshark",
      "PCAP",
      "Web UI"
    ],
    "langs": [
      "Python",
      "JavaScript",
      "HTML / CSS"
    ],
    "image": "",
    "svg": "<svg viewBox=\"0 0 320 170\" aria-hidden=\"true\"><rect x=\"28\" y=\"16\" width=\"264\" height=\"138\" rx=\"8\" fill=\"#120A24\" stroke=\"#A78BFA\" stroke-opacity=\".55\" stroke-width=\"1.5\"/><rect x=\"28\" y=\"16\" width=\"264\" height=\"20\" rx=\"8\" fill=\"#2A1A55\"/><rect x=\"28\" y=\"28\" width=\"264\" height=\"8\" fill=\"#2A1A55\"/><text x=\"42\" y=\"29\" font-family=\"JetBrains Mono,monospace\" font-size=\"8\" fill=\"#F4F0FF\">PCAP · 4-LAYER TIMELINE</text><g font-family=\"JetBrains Mono,monospace\" font-size=\"7.5\"><rect x=\"40\" y=\"46\" width=\"52\" height=\"18\" rx=\"4\" fill=\"#7C3AED\"/><text x=\"66\" y=\"58\" text-anchor=\"middle\" fill=\"#fff\">DNS</text><rect x=\"102\" y=\"46\" width=\"58\" height=\"18\" rx=\"4\" fill=\"#5B21B6\"/><text x=\"131\" y=\"58\" text-anchor=\"middle\" fill=\"#F4F0FF\">TCP SYN</text><rect x=\"170\" y=\"46\" width=\"52\" height=\"18\" rx=\"4\" fill=\"#E879B9\"/><text x=\"196\" y=\"58\" text-anchor=\"middle\" fill=\"#170C2C\">TLS 1.3</text><rect x=\"232\" y=\"46\" width=\"48\" height=\"18\" rx=\"4\" fill=\"#34D399\"/><text x=\"256\" y=\"58\" text-anchor=\"middle\" fill=\"#120A24\">HTTP</text></g><path d=\"M66 64v12M131 64v12M196 64v12M256 64v12\" stroke=\"#6D28D9\" stroke-width=\"1.5\"/><rect x=\"40\" y=\"76\" width=\"240\" height=\"66\" rx=\"5\" fill=\"#1A1030\" stroke=\"#3B2A6B\"/><rect x=\"50\" y=\"86\" width=\"120\" height=\"5\" rx=\"2.5\" fill=\"#A78BFA\"/><rect x=\"50\" y=\"98\" width=\"210\" height=\"4\" rx=\"2\" fill=\"#6D28D9\"/><rect x=\"50\" y=\"109\" width=\"186\" height=\"4\" rx=\"2\" fill=\"#4C1D95\"/><rect x=\"50\" y=\"120\" width=\"150\" height=\"4\" rx=\"2\" fill=\"#E879B9\" opacity=\".8\"/><circle cx=\"264\" cy=\"122\" r=\"10\" fill=\"#7C3AED\"/><path d=\"M260 122h8M264 118l4 4-4 4\" stroke=\"#fff\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\"/></svg>",
    "vi": {
      "title": "PacketPlain Analyzer",
      "cat": "Monitor · Đang chạy",
      "h4": "Trình phân tích gói tin mạng trên web",
      "short": "Công cụ phân tích mạng lấy cảm hứng từ Wireshark hỗ trợ bắt gói live và đọc file .pcap/.pcapng, dịch luồng DNS/TCP/TLS thành giải thích 4 tầng dễ hiểu bằng tiếng Việt.",
      "long": "PacketPlain Analyzer là công cụ phân tích gói tin mạng chạy trên trình duyệt bằng Python http.server + Server-Sent Events, tích hợp tshark và bộ parser Pure-Python PCAP để hỗ trợ chẩn đoán sự cố mạng nhanh chóng.",
      "runtime": "Python http.server · SSE · tshark",
      "pts": [
        "Hỗ trợ bắt gói trực tiếp từ card mạng (live capture) và phân tích file .pcap / .pcapng.",
        "Phân tách và trực quan hóa luồng bắt tay DNS, TCP, TLS theo 4 tầng mạng.",
        "Diễn giải kỹ thuật bằng tiếng Việt trực quan giúp phát hiện nhanh điểm nghẽn hoặc lỗi kết nối."
      ],
      "modules": [
        "Module bắt gói tin trực tiếp (live capture) và đọc file .pcap / .pcapng không cần cài đặt nặng.",
        "Trình phân tích 4 tầng (DNS, TCP Handshake, TLS, HTTP) hiển thị timeline trực quan qua SSE.",
        "Bộ diễn giải lỗi kết nối bằng tiếng Việt dễ hiểu cho quá trình troubleshoot mạng."
      ]
    },
    "en": {
      "title": "PacketPlain Analyzer",
      "cat": "Monitor · Running",
      "h4": "Web-based Network Packet Analyzer",
      "short": "Wireshark-inspired web analyzer supporting live packet capture and .pcap/.pcapng files, translating DNS/TCP/TLS flows into clear 4-layer timelines and plain-Vietnamese explanations.",
      "long": "GóiTinRõ (PacketPlain) is a browser-based packet analyzer built with Python http.server, SSE, tshark, and a pure-Python PCAP parser to make network debugging accessible and visual.",
      "runtime": "Python http.server · SSE · tshark",
      "pts": [
        "Supports both live network interface capture and .pcap / .pcapng file inspection.",
        "Visualizes DNS, TCP, and TLS handshakes across a 4-layer protocol timeline.",
        "Translates raw packet headers into plain-language diagnostics for rapid troubleshooting."
      ],
      "modules": [
        "Live interface packet capture and .pcap / .pcapng file parsing via tshark & pure-Python reader.",
        "4-layer protocol timeline (DNS, TCP, TLS, HTTP) streamed in real time over SSE.",
        "Plain-language diagnostic explanations highlighting DNS failures, resets, and TLS issues."
      ]
    },
    "github": "https://github.com/phong061199/phong-portfolio-projects/blob/main/projects/07-packetplain-analyzer/README.md",
    "source": "https://github.com/phong061199/packetplain-analyzer"
  },
  {
    "id": "livesub-pccc",
    "num": "08",
    "tags": "ai app it-ops",
    "stack": [
      "Python PyQt5",
      "Gemini Live",
      "Cloud STT",
      "WebSocket"
    ],
    "langs": [
      "Python (PyQt5)"
    ],
    "image": "img/projects/livesub-pccc.png?v=2",
    "svg": "<svg viewBox=\"0 0 320 170\" aria-hidden=\"true\"><rect x=\"34\" y=\"20\" width=\"252\" height=\"96\" rx=\"8\" fill=\"#1E1240\" stroke=\"#A78BFA\" stroke-opacity=\".55\" stroke-width=\"1.5\"/><rect x=\"48\" y=\"34\" width=\"110\" height=\"10\" rx=\"3\" fill=\"#7C3AED\"/><rect x=\"48\" y=\"52\" width=\"160\" height=\"6\" rx=\"3\" fill=\"#4C1D95\"/><rect x=\"48\" y=\"64\" width=\"136\" height=\"6\" rx=\"3\" fill=\"#4C1D95\"/><g transform=\"translate(238 58)\" stroke=\"#E879B9\" stroke-width=\"2.5\" stroke-linecap=\"round\" fill=\"none\"><path d=\"M-14 8v-16M-7 14v-28M0 10v-20M7 16v-32M14 6v-12\"/></g><rect x=\"22\" y=\"102\" width=\"276\" height=\"50\" rx=\"8\" fill=\"#120A24\" stroke=\"#E879B9\" stroke-width=\"1.6\"/><text x=\"36\" y=\"120\" font-family=\"JetBrains Mono,monospace\" font-size=\"8\" fill=\"#E879B9\">VI ↔ EN ↔ 中文 · PCCC LIVE SUB</text><rect x=\"36\" y=\"128\" width=\"210\" height=\"6\" rx=\"3\" fill=\"#F4F0FF\"/><rect x=\"36\" y=\"139\" width=\"150\" height=\"5\" rx=\"2.5\" fill=\"#A78BFA\"/></svg>",
    "vi": {
      "title": "LiveSub Studio PCCC",
      "cat": "App · Đang chạy",
      "h4": "Phụ đề & dịch giọng nói PCCC trực tiếp",
      "short": "Ứng dụng desktop nổi đè lên PowerPoint/màn hình để tạo phụ đề & dịch trực tiếp đa ngôn ngữ (Việt ↔ Anh ↔ Trung) với từ điển chuyên ngành PCCC 80+ thuật ngữ.",
      "long": "LiveSub Studio (DichPCCC) xây dựng bằng Python + PyQt5 + SoundDevice, kết hợp 3 engine AI (Google Cloud Translation + STT, Gemini Live API, WebSocket Relay) và bộ từ điển chuyên ngành PCCC 3 ngôn ngữ.",
      "runtime": "Windows Desktop (.exe · PyQt5)",
      "pts": [
        "Cửa sổ phụ đề nổi trong suốt đè lên PowerPoint hoặc màn hình thuyết trình.",
        "Bảo toàn thuật ngữ PCCC chuyên ngành (Việt ↔ Anh ↔ Trung) qua thẻ notranslate và system instruction.",
        "Hỗ trợ thêm/sửa từ điển tùy chỉnh và đẩy phụ đề qua phím tắt toàn cục."
      ],
      "modules": [
        "Overlay phụ đề nổi trong suốt chạy đè lên PowerPoint / trình chiếu, điều khiển bằng phím tắt.",
        "3 chế độ AI: Google Cloud Translation + STT, Gemini Live API giọng nói, và WebSocket Relay.",
        "Từ điển chuyên ngành PCCC 3 ngôn ngữ (VI ↔ EN ↔ CN) với 80+ thuật ngữ và trình chỉnh sửa riêng."
      ]
    },
    "en": {
      "title": "LiveSub Studio PCCC",
      "cat": "App · Running",
      "h4": "Real-time Fire Safety Subtitle & Translation App",
      "short": "Floating PyQt5 desktop overlay for live speech-to-text and translation over PowerPoint, powered by Gemini Live API, Google Cloud Translation/STT, and a trilingual Fire Safety glossary.",
      "long": "LiveSub Studio (DichPCCC) built with Python, PyQt5, and SoundDevice, combining Google Cloud Translation/STT, Gemini Live API, and a WebSocket Relay with an 80+ term trilingual Fire Safety glossary.",
      "runtime": "Windows Desktop (.exe · PyQt5)",
      "pts": [
        "Transparent always-on-top subtitle overlay designed for live PowerPoint presentations.",
        "Preserves 80+ trilingual Fire Safety terms (VI/EN/CN) via custom glossary injection.",
        "Includes live glossary editor, Gemini Live voice translation, and global hotkeys."
      ],
      "modules": [
        "Always-on-top transparent subtitle overlay over PowerPoint with global hotkeys.",
        "3 translation backends: Google Cloud STT + Translate, Gemini Live API, and WebSocket Relay.",
        "Custom 80+ term trilingual Fire Safety glossary (VI ↔ EN ↔ CN) with live editor dialog."
      ]
    },
    "github": "https://github.com/phong061199/phong-portfolio-projects/blob/main/projects/08-livesub-studio-pccc/README.md"
  },
  {
    "id": "zalo-agent-bridge",
    "num": "09",
    "tags": "ai side",
    "stack": [
      "Node.js",
      "zca-js",
      "Gemini 2.5 Flash",
      "CLI Tools"
    ],
    "langs": [
      "JavaScript (Node.js)"
    ],
    "image": "",
    "svg": "<svg viewBox=\"0 0 320 170\" aria-hidden=\"true\"><rect x=\"28\" y=\"20\" width=\"114\" height=\"130\" rx=\"10\" fill=\"#1A1030\" stroke=\"#A78BFA\" stroke-width=\"1.5\"/><text x=\"85\" y=\"38\" text-anchor=\"middle\" font-family=\"JetBrains Mono,monospace\" font-size=\"8\" fill=\"#C4B5FD\">ZALO QR</text><rect x=\"44\" y=\"46\" width=\"82\" height=\"44\" rx=\"6\" fill=\"#2A1A55\"/><rect x=\"52\" y=\"54\" width=\"28\" height=\"8\" rx=\"4\" fill=\"#E879B9\"/><rect x=\"64\" y=\"68\" width=\"54\" height=\"14\" rx=\"6\" fill=\"#7C3AED\"/><rect x=\"44\" y=\"100\" width=\"82\" height=\"36\" rx=\"6\" fill=\"#120A24\"/><rect x=\"52\" y=\"110\" width=\"60\" height=\"5\" rx=\"2.5\" fill=\"#A78BFA\"/><rect x=\"52\" y=\"120\" width=\"44\" height=\"4\" rx=\"2\" fill=\"#4C1D95\"/><path d=\"M144 85h34\" stroke=\"#E879B9\" stroke-width=\"2.4\" stroke-dasharray=\"4 3\"/><circle cx=\"161\" cy=\"85\" r=\"9\" fill=\"#7C3AED\"/><path d=\"M158 82l5 3-5 3z\" fill=\"#fff\"/><rect x=\"178\" y=\"20\" width=\"114\" height=\"130\" rx=\"10\" fill=\"#120A24\" stroke=\"#E879B9\" stroke-width=\"1.5\"/><text x=\"192\" y=\"38\" font-family=\"JetBrains Mono,monospace\" font-size=\"8\" fill=\"#E879B9\">PC AGENT</text><rect x=\"190\" y=\"48\" width=\"90\" height=\"88\" rx=\"5\" fill=\"#1A1030\"/><text x=\"198\" y=\"64\" font-family=\"JetBrains Mono,monospace\" font-size=\"7.5\" fill=\"#34D399\">$ run_command</text><rect x=\"198\" y=\"72\" width=\"70\" height=\"4\" rx=\"2\" fill=\"#A78BFA\"/><rect x=\"198\" y=\"82\" width=\"58\" height=\"4\" rx=\"2\" fill=\"#C4B5FD\"/><rect x=\"198\" y=\"92\" width=\"66\" height=\"4\" rx=\"2\" fill=\"#6D28D9\"/><rect x=\"198\" y=\"108\" width=\"44\" height=\"14\" rx=\"4\" fill=\"#7C3AED\"/><text x=\"220\" y=\"118\" text-anchor=\"middle\" font-family=\"JetBrains Mono,monospace\" font-size=\"6.5\" fill=\"#fff\">DONE</text></svg>",
    "vi": {
      "title": "Zalo Agent Bridge",
      "cat": "AI Agent · Đang chạy",
      "h4": "AI Coding Agent điều khiển PC qua Zalo",
      "short": "Cầu nối biến tài khoản Zalo cá nhân thành AI agent tự hành đăng nhập QR, nhận lệnh từ chat để chạy CLI, đọc/ghi mã nguồn và build ứng dụng web từ xa.",
      "long": "Antigravity Zalo Agent Bridge kết nối trực tiếp tài khoản Zalo cá nhân (zca-js + QR login) với Google Gemini 2.5 Flash để thực thi các công cụ hệ thống (run_command, read/write/edit_file) ngay trên máy tính cá nhân từ xa.",
      "runtime": "Node.js CLI · zca-js · Gemini API",
      "pts": [
        "Đăng nhập Zalo bằng QR code an toàn và lọc chat_id được phép điều khiển.",
        "Trang bị function-calling đọc/ghi file, chạy lệnh terminal và kiểm tra kết quả.",
        "Cho phép ra lệnh dựng website hoặc kiểm tra dịch vụ máy chủ ngay trên điện thoại."
      ],
      "modules": [
        "Kết nối phiên Zalo cá nhân qua QR code (zca-js) và xác thực allowed chat_id.",
        "Tích hợp Gemini 2.5 Flash với bộ công cụ run_command, read_file, write_file, edit_file.",
        "Cho phép điều khiển máy tính từ xa để tạo code, kiểm tra service và trả kết quả qua Zalo."
      ]
    },
    "en": {
      "title": "Zalo Agent Bridge",
      "cat": "AI Agent · Running",
      "h4": "Autonomous Zalo-to-PC AI Coding Agent",
      "short": "Node.js bridge turning a personal Zalo account into a remote AI coding agent via QR login, executing local CLI and file tools via Gemini 2.5 Flash directly from chat.",
      "long": "Antigravity Zalo Agent Bridge connects a personal Zalo session (zca-js + QR login on port 3300) with Google Gemini 2.5 Flash to run local shell and file manipulation tools remotely.",
      "runtime": "Node.js CLI · zca-js · Gemini API",
      "pts": [
        "QR-code Zalo authentication with strict allowed chat_id access control.",
        "Tool-calling loop supporting local shell execution and file read/write/edit operations.",
        "Enables remote web app scaffolding and server checks directly from Zalo mobile."
      ],
      "modules": [
        "Personal Zalo session bridge via QR login (zca-js) with strict allowed chat_id guard.",
        "Gemini 2.5 Flash function-calling agent equipped with shell and file manipulation tools.",
        "Remote PC automation & coding directly from Zalo chat."
      ]
    },
    "github": "https://github.com/phong061199/phong-portfolio-projects/blob/main/projects/09-zalo-agent-bridge/README.md"
  },
  {
    "id": "doanhoi-chatbot",
    "num": "10",
    "tags": "ai side web",
    "stack": [
      "Python",
      "FastAPI",
      "BERT / GBDT",
      "scikit-learn"
    ],
    "langs": [
      "Python (FastAPI)"
    ],
    "image": "",
    "svg": "<svg viewBox=\"0 0 320 170\" aria-hidden=\"true\"><rect x=\"30\" y=\"18\" width=\"260\" height=\"134\" rx=\"8\" fill=\"#1A1030\" stroke=\"#C4B5FD\" stroke-opacity=\".55\" stroke-width=\"1.5\"/><g transform=\"translate(46 36)\"><rect width=\"64\" height=\"28\" rx=\"6\" fill=\"#2A1A55\" stroke=\"#A78BFA\"/><text x=\"32\" y=\"17\" text-anchor=\"middle\" font-family=\"JetBrains Mono,monospace\" font-size=\"8\" fill=\"#F4F0FF\">TF-IDF</text></g><path d=\"M110 50h18\" stroke=\"#E879B9\" stroke-width=\"2\"/><g transform=\"translate(128 36)\"><rect width=\"64\" height=\"28\" rx=\"6\" fill=\"#7C3AED\"/><text x=\"32\" y=\"17\" text-anchor=\"middle\" font-family=\"JetBrains Mono,monospace\" font-size=\"8\" fill=\"#fff\">BERT QA</text></g><path d=\"M192 50h18\" stroke=\"#E879B9\" stroke-width=\"2\"/><g transform=\"translate(210 36)\"><rect width=\"64\" height=\"28\" rx=\"6\" fill=\"#E879B9\"/><text x=\"32\" y=\"17\" text-anchor=\"middle\" font-family=\"JetBrains Mono,monospace\" font-size=\"8\" fill=\"#170C2C\">GBDT</text></g><rect x=\"46\" y=\"80\" width=\"228\" height=\"54\" rx=\"6\" fill=\"#120A24\" stroke=\"#3B2A6B\"/><text x=\"58\" y=\"98\" font-family=\"JetBrains Mono,monospace\" font-size=\"8\" fill=\"#A78BFA\">FASTAPI · NLP Q&amp;A</text><rect x=\"58\" y=\"106\" width=\"180\" height=\"5\" rx=\"2.5\" fill=\"#C4B5FD\"/><rect x=\"58\" y=\"117\" width=\"132\" height=\"5\" rx=\"2.5\" fill=\"#6D28D9\"/></svg>",
    "vi": {
      "title": "Chatbot AI Đoàn Hội",
      "cat": "AI · Đang chạy",
      "h4": "Hệ thống hỏi đáp NLP miền đóng (BERT + GBDT)",
      "short": "Engine hỏi đáp tự động dùng FastAPI kết hợp tìm kiếm TF-IDF/n-gram, trích xuất câu trả lời bằng BERT (SQuAD), xếp hạng GBDT và ghi nhận câu hỏi chưa có đáp án.",
      "long": "Hệ thống chatbot hỏi đáp quy chế và thông tin Đoàn Hội xây dựng trên Python + FastAPI + Uvicorn, ứng dụng pipeline NLP nhiều tầng để đảm bảo độ chính xác cao trên dữ liệu miền đóng.",
      "runtime": "FastAPI · Uvicorn · ML Pipeline",
      "pts": [
        "Tầng truy xuất ngữ cảnh nhanh bằng TF-IDF và n-gram với scikit-learn.",
        "Tầng đọc hiểu trích xuất đáp án bằng mô hình BERT chuẩn SQuAD và xếp hạng lại với GBDT.",
        "Tự động ghi nhận các câu hỏi độ tin cậy thấp để quản trị viên bổ sung tri thức."
      ],
      "modules": [
        "Pipeline 3 tầng: TF-IDF/n-gram retrieval -> BERT extractive QA (SQuAD) -> GBDT re-ranker.",
        "API FastAPI tốc độ cao phục vụ web widget hỏi đáp quy chế, hoạt động Đoàn Hội.",
        "Hệ thống log câu hỏi chưa có đáp án để quản trị viên bổ sung dữ liệu huấn luyện."
      ]
    },
    "en": {
      "title": "Student Union NLP Chatbot",
      "cat": "AI · Running",
      "h4": "Closed-Domain NLP Q&A Engine (BERT + GBDT)",
      "short": "FastAPI Q&A backend combining TF-IDF/n-gram retrieval, extractive BERT reader (SQuAD format), GBDT re-ranker, and automated logging of unanswered queries.",
      "long": "Closed-domain Q&A chatbot built with Python, FastAPI, and Uvicorn, implementing a multi-stage NLP pipeline for accurate answers over student union regulations and FAQs.",
      "runtime": "FastAPI · Uvicorn · ML Pipeline",
      "pts": [
        "Fast candidate retrieval stage using TF-IDF and character/word n-grams.",
        "Extractive BERT reader (SQuAD format) paired with a GBDT answer re-ranker.",
        "Logs low-confidence or unanswered questions for continuous knowledge base updates."
      ],
      "modules": [
        "3-stage NLP pipeline: TF-IDF/n-gram retrieval, BERT extractive QA (SQuAD), and GBDT re-ranker.",
        "FastAPI + Uvicorn REST backend for student union FAQ retrieval.",
        "Unanswered query logging for continuous dataset curation."
      ]
    },
    "github": "https://github.com/phong061199/phong-portfolio-projects/blob/main/projects/10-student-union-nlp-chatbot/README.md"
  },
  {
    "id": "parcel-tracking-bot",
    "num": "11",
    "tags": "ai monitor side",
    "stack": [
      "Python",
      "curl_cffi",
      "SQLite",
      "Docker"
    ],
    "langs": [
      "Python",
      "SQL"
    ],
    "image": "",
    "svg": "<svg viewBox=\"0 0 320 170\" aria-hidden=\"true\"><rect x=\"28\" y=\"16\" width=\"264\" height=\"138\" rx=\"8\" fill=\"#1A1030\" stroke=\"#A78BFA\" stroke-opacity=\".55\" stroke-width=\"1.5\"/><rect x=\"42\" y=\"30\" width=\"236\" height=\"28\" rx=\"5\" fill=\"#120A24\"/><rect x=\"54\" y=\"40\" width=\"42\" height=\"8\" rx=\"4\" fill=\"#E879B9\"/><rect x=\"106\" y=\"40\" width=\"90\" height=\"8\" rx=\"4\" fill=\"#7C3AED\"/><rect x=\"206\" y=\"40\" width=\"58\" height=\"8\" rx=\"4\" fill=\"#34D399\"/><path d=\"M62 86h196\" stroke=\"#3B2A6B\" stroke-width=\"3\" stroke-linecap=\"round\"/><path d=\"M62 86h134\" stroke=\"#A78BFA\" stroke-width=\"3\" stroke-linecap=\"round\"/><circle cx=\"62\" cy=\"86\" r=\"6\" fill=\"#A78BFA\"/><circle cx=\"128\" cy=\"86\" r=\"6\" fill=\"#A78BFA\"/><circle cx=\"196\" cy=\"86\" r=\"7\" fill=\"#E879B9\"/><circle cx=\"258\" cy=\"86\" r=\"6\" fill=\"#3B2A6B\"/><g font-family=\"JetBrains Mono,monospace\" font-size=\"7.5\" fill=\"#C4B5FD\"><text x=\"48\" y=\"106\">SPX</text><text x=\"116\" y=\"106\">GHN</text><text x=\"184\" y=\"106\">J&amp;T</text><text x=\"242\" y=\"106\">VTP</text></g><rect x=\"42\" y=\"120\" width=\"236\" height=\"20\" rx=\"4\" fill=\"#2A1A55\"/><text x=\"160\" y=\"133\" text-anchor=\"middle\" font-family=\"JetBrains Mono,monospace\" font-size=\"8\" fill=\"#34D399\">curl_cffi · -800MB RAM</text></svg>",
    "vi": {
      "title": "Bot Tracking Vận Đơn",
      "cat": "Bot · Đang chạy",
      "h4": "Bot Zalo tra cứu vận đơn đa hãng giao nhận",
      "short": "Bot Zalo theo dõi hành trình SPX, GHN, J&T, BEST & Viettel Post; tối ưu từ Playwright/Chromium sang API TLS-impersonation (curl_cffi) giúp tiết kiệm ~800MB RAM.",
      "long": "Phát triển qua 2 phiên bản (Zalo bot Tracking 2 -> bot tracking bản nhẹ): theo dõi tự động trạng thái giao hàng của 5 đơn vị vận chuyển phổ biến tại Việt Nam và đẩy thông báo thay đổi hành trình về Zalo.",
      "runtime": "Docker · Python · SQLite",
      "pts": [
        "Hỗ trợ đa hãng: Shopee Express (SPX), GHN, J&T Express, BEST và Viettel Post.",
        "Loại bỏ trình duyệt headless Chromium nặng nề, chuyển sang curl_cffi giảm ~800MB RAM.",
        "Lưu trữ danh sách mã vận đơn bằng SQLite và chạy ổn định 24/7 trong Docker."
      ],
      "modules": [
        "Tra cứu tự động 5 hãng vận chuyển: SPX, GHN, J&T Express, BEST và Viettel Post.",
        "Tối ưu kiến trúc từ Playwright/Chromium sang API giả lập TLS (curl_cffi), giảm ~800MB RAM.",
        "Lưu mã vận đơn trong SQLite và gửi thông báo Zalo ngay khi đơn đổi trạng thái."
      ]
    },
    "en": {
      "title": "Multi-Carrier Parcel Bot",
      "cat": "Bot · Running",
      "h4": "Lightweight Multi-Carrier Zalo Tracking Bot",
      "short": "Zalo bot tracking SPX, GHN, J&T, BEST & Viettel Post shipments—refactored from Chromium/Playwright to TLS-impersonating APIs via curl_cffi, saving ~800MB RAM.",
      "long": "Evolved across two iterations (Zalo bot Tracking 2 to lightweight edition): monitors shipments from 5 major Vietnamese couriers and pushes real-time status updates to Zalo.",
      "runtime": "Docker · Python · SQLite",
      "pts": [
        "Supports 5 carriers: SPX, GHN, J&T Express, BEST Express, and Viettel Post.",
        "Eliminated heavy headless Chromium in favor of curl_cffi TLS impersonation (~800MB RAM saved).",
        "Persists tracked waybills in SQLite and runs 24/7 inside Docker."
      ],
      "modules": [
        "Multi-carrier tracker supporting SPX, GHN, J&T Express, BEST, and Viettel Post.",
        "Refactored from headless Chromium to curl_cffi TLS-impersonating APIs (~800MB RAM saved).",
        "SQLite state tracking with instant Zalo alerts on shipment status transitions."
      ]
    },
    "github": "https://github.com/phong061199/phong-portfolio-projects/blob/main/projects/11-multi-carrier-parcel-bot/README.md"
  },
  {
    "id": "gold-dashboard",
    "num": "12",
    "tags": "ai monitor side web",
    "stack": [
      "Node.js",
      "Cheerio",
      "Python",
      "Docker"
    ],
    "langs": [
      "JavaScript (Node.js)",
      "Python",
      "HTML / CSS"
    ],
    "image": "img/projects/gold-dashboard.png?v=2",
    "svg": "<svg viewBox=\"0 0 320 170\" aria-hidden=\"true\"><rect x=\"28\" y=\"16\" width=\"264\" height=\"138\" rx=\"8\" fill=\"#120A24\" stroke=\"#FBBF24\" stroke-opacity=\".55\" stroke-width=\"1.5\"/><rect x=\"42\" y=\"28\" width=\"72\" height=\"22\" rx=\"4\" fill=\"#2A1A55\"/><text x=\"78\" y=\"42\" text-anchor=\"middle\" font-family=\"JetBrains Mono,monospace\" font-size=\"8\" fill=\"#FBBF24\">SJC · PNJ</text><rect x=\"122\" y=\"28\" width=\"76\" height=\"22\" rx=\"4\" fill=\"#2A1A55\"/><text x=\"160\" y=\"42\" text-anchor=\"middle\" font-family=\"JetBrains Mono,monospace\" font-size=\"8\" fill=\"#F4F0FF\">XAU / USD</text><rect x=\"206\" y=\"28\" width=\"72\" height=\"22\" rx=\"4\" fill=\"#E879B9\" opacity=\".25\"/><text x=\"242\" y=\"42\" text-anchor=\"middle\" font-family=\"JetBrains Mono,monospace\" font-size=\"8\" fill=\"#E879B9\">ZALO BOT</text><path d=\"M44 128L76 112 108 118 140 90 172 96 204 70 236 78 274 56\" fill=\"none\" stroke=\"#FBBF24\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M44 128L76 112 108 118 140 90 172 96 204 70 236 78 274 56V140H44z\" fill=\"#FBBF24\" opacity=\".16\"/><circle cx=\"274\" cy=\"56\" r=\"4.5\" fill=\"#E879B9\"/></svg>",
    "vi": {
      "title": "Web Giá Vàng & Bot Zalo",
      "cat": "Web & Bot · Đang chạy",
      "h4": "Dashboard giá vàng live & bot cảnh báo",
      "short": "Hệ thống theo dõi giá vàng SJC, PNJ, Mi Hồng, DOJI, BTMC & XAU/USD với biểu đồ biến động 24h–3M, kết hợp bot Zalo bản nhẹ tự động cảnh báo theo lịch.",
      "long": "Kết hợp dashboard web gold-dashboard_3 (Node.js, Express, Cheerio, node-cron) và bot cảnh báo Python chạy Docker để thu thập, chuẩn hóa và cảnh báo biến động giá vàng trong nước lẫn thế giới.",
      "runtime": "Docker · Express · Python Bot",
      "pts": [
        "Cập nhật liên tục giá mua/bán SJC, PNJ, Mi Hồng API, DOJI, Bảo Tín Minh Châu & XAU/USD.",
        "Vẽ biểu đồ lịch sử biến động 24 giờ đến 3 tháng trực quan trên trình duyệt.",
        "Tích hợp bot Zalo tự động gửi bản tin giá vàng định kỳ hoặc khi vượt ngưỡng."
      ],
      "modules": [
        "Dashboard realtime tổng hợp giá vàng SJC, PNJ, Mi Hồng, DOJI, BTMC và XAU/USD thế giới.",
        "Biểu đồ kỹ thuật 24h–3M kèm phân tích xu hướng RSI/MACD/SMA và tổng hợp tin tức.",
        "Bot Zalo đồng hành (zalo_gold_bot) gửi cảnh báo biến động giá theo lịch hoặc ngưỡng."
      ]
    },
    "en": {
      "title": "Gold Dashboard & Alert Bot",
      "cat": "Web & Bot · Running",
      "h4": "Live Gold Price Dashboard & Zalo Alert Bot",
      "short": "Real-time tracker for SJC, PNJ, Mi Hồng, DOJI, BTMC & XAU/USD with 24h–3M trend charts, paired with a lightweight scheduled Zalo price alert bot.",
      "long": "Combines the gold-dashboard_3 web platform (Node.js, Express, Cheerio, node-cron) with a lightweight Python Zalo bot to track domestic and international gold prices.",
      "runtime": "Docker · Express · Python Bot",
      "pts": [
        "Live scraping & API feeds for SJC, PNJ, Mi Hồng, DOJI, BTMC, and XAU/USD.",
        "Interactive historical trend charts spanning 24 hours to 3 months.",
        "Scheduled Zalo bot dispatching periodic summaries and price threshold alerts."
      ],
      "modules": [
        "Live price board aggregating SJC, PNJ, Mi Hồng, DOJI, BTMC, and global XAU/USD.",
        "24h–3M historical charts paired with an AI trend forecast & press sentiment panel.",
        "Companion Python Zalo bot sending scheduled digests and price threshold alerts."
      ]
    },
    "github": "https://github.com/phong061199/phong-portfolio-projects/blob/main/projects/12-gold-dashboard-zalo-bot/README.md"
  },
  {
    "id": "weather-tide-bot",
    "num": "13",
    "tags": "ai monitor side",
    "stack": [
      "Python",
      "Google News RSS",
      "Zalo Bot",
      "Docker"
    ],
    "langs": [
      "Python"
    ],
    "image": "",
    "svg": "<svg viewBox=\"0 0 320 170\" aria-hidden=\"true\"><rect x=\"28\" y=\"16\" width=\"264\" height=\"138\" rx=\"8\" fill=\"#1A1030\" stroke=\"#A78BFA\" stroke-opacity=\".55\" stroke-width=\"1.5\"/><circle cx=\"90\" cy=\"58\" r=\"20\" fill=\"#7C3AED\" opacity=\".8\"/><circle cx=\"112\" cy=\"60\" r=\"16\" fill=\"#A78BFA\" opacity=\".85\"/><circle cx=\"72\" cy=\"64\" r=\"14\" fill=\"#C4B5FD\" opacity=\".85\"/><path d=\"M74 86l-4 12M92 86l-4 12M110 86l-4 12\" stroke=\"#E879B9\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><text x=\"150\" y=\"52\" font-family=\"JetBrains Mono,monospace\" font-size=\"8.5\" fill=\"#F4F0FF\">Q7 RAIN &amp; TIDE</text><text x=\"150\" y=\"68\" font-family=\"JetBrains Mono,monospace\" font-size=\"7.5\" fill=\"#C4B5FD\">TRỊ AN · DẦU TIẾNG</text><path d=\"M40 124c22-12 44 12 66 0s44 12 66 0 44 12 66 0 34 8 42 4v14H40z\" fill=\"#7C3AED\" opacity=\".45\"/><path d=\"M40 134c22-10 44 10 66 0s44 10 66 0 44 10 66 0 34 6 42 3v12H40z\" fill=\"#A78BFA\" opacity=\".45\"/></svg>",
    "vi": {
      "title": "Bot Thời Tiết & Triều Cường",
      "cat": "Monitor · Đang chạy",
      "h4": "Cảnh báo mưa, triều cường Q7 & xả lũ",
      "short": "Bot Zalo chạy tự động mỗi giờ giám sát lượng mưa khu vực Quận 7, mực nước triều cường sông Sài Gòn và nguồn tin RSS xả lũ hồ Trị An / Dầu Tiếng.",
      "long": "Dubaothoitiet là bot giám sát môi trường cá nhân hóa cho khu vực Quận 7 (TP.HCM), tổng hợp dữ liệu thời tiết, thủy triều và cảnh báo xả lũ thượng nguồn để gửi thông báo kịp thời qua Zalo.",
      "runtime": "Docker · Python Cron Bot",
      "pts": [
        "Theo dõi dự báo mưa theo giờ tại Quận 7 để chủ động di chuyển và vận hành sự kiện.",
        "Cảnh báo đỉnh triều cường sông Sài Gòn kết hợp tin tức xả lũ hồ Trị An / Dầu Tiếng.",
        "Đóng gói Docker siêu nhẹ, chạy tự động theo chu kỳ hàng giờ."
      ],
      "modules": [
        "Bot giám sát thời tiết và dự báo mưa theo giờ cho khu vực Quận 7 (TP.HCM).",
        "Theo dõi mực nước đỉnh triều sông Sài Gòn và nguồn tin Google News RSS xả lũ Trị An / Dầu Tiếng.",
        "Tự động tổng hợp và gửi cảnh báo qua Zalo Bot."
      ]
    },
    "en": {
      "title": "Weather & Tide Alert Bot",
      "cat": "Monitor · Running",
      "h4": "District 7 Weather, Tide & Dam Alert Bot",
      "short": "Hourly Dockerized Python bot monitoring District 7 rainfall, Saigon River tidal peaks, and upstream Trị An / Dầu Tiếng dam-release feeds via Zalo.",
      "long": "Dubaothoitiet is a localized monitoring bot for District 7 (Ho Chi Minh City) aggregating weather forecasts, tidal curves, and upstream reservoir release feeds into Zalo alerts.",
      "runtime": "Docker · Python Cron Bot",
      "pts": [
        "Hourly rainfall tracking tailored for District 7, Ho Chi Minh City.",
        "Saigon River tidal peak alerts combined with Trị An & Dầu Tiếng dam-release RSS parsing.",
        "Lightweight Docker container running automated hourly checks."
      ],
      "modules": [
        "Hourly rainfall monitoring localized for District 7, Ho Chi Minh City.",
        "Saigon River tidal level tracking combined with Trị An / Dầu Tiếng dam-release RSS feeds.",
        "Automated hourly notifications dispatched to Zalo."
      ]
    },
    "github": "https://github.com/phong061199/phong-portfolio-projects/blob/main/projects/13-weather-tide-alert-bot/README.md"
  },
  {
    "id": "gcse-firstgreen",
    "num": "14",
    "tags": "side web",
    "stack": [
      "PHP",
      "MySQL",
      "HTML/CSS/JS",
      "SMTP"
    ],
    "langs": [
      "PHP",
      "SQL (MySQL)",
      "JavaScript",
      "HTML / CSS"
    ],
    "image": "img/projects/gcse-firstgreen.png?v=2",
    "svg": "<svg viewBox=\"0 0 320 170\" aria-hidden=\"true\"><rect x=\"30\" y=\"16\" width=\"260\" height=\"138\" rx=\"8\" fill=\"#120A24\" stroke=\"#34D399\" stroke-opacity=\".55\" stroke-width=\"1.5\"/><rect x=\"30\" y=\"16\" width=\"260\" height=\"22\" rx=\"8\" fill=\"#1E1240\"/><rect x=\"30\" y=\"30\" width=\"260\" height=\"8\" fill=\"#1E1240\"/><text x=\"44\" y=\"30\" font-family=\"JetBrains Mono,monospace\" font-size=\"8\" fill=\"#34D399\">GCSE · PHP / MYSQL CMS</text><rect x=\"218\" y=\"21\" width=\"60\" height=\"12\" rx=\"6\" fill=\"#2A1A55\"/><text x=\"248\" y=\"30\" text-anchor=\"middle\" font-family=\"JetBrains Mono,monospace\" font-size=\"7\" fill=\"#F4F0FF\">VI|EN|CN</text><rect x=\"44\" y=\"50\" width=\"110\" height=\"54\" rx=\"6\" fill=\"#1A1030\" stroke=\"#34D399\" stroke-opacity=\".5\"/><path d=\"M62 90c6-20 26-30 48-26-4 18-18 32-48 26z\" fill=\"#34D399\" opacity=\".8\"/><rect x=\"166\" y=\"50\" width=\"110\" height=\"24\" rx=\"5\" fill=\"#2A1A55\"/><rect x=\"176\" y=\"59\" width=\"64\" height=\"5\" rx=\"2.5\" fill=\"#C4B5FD\"/><rect x=\"166\" y=\"80\" width=\"110\" height=\"24\" rx=\"5\" fill=\"#2A1A55\"/><rect x=\"176\" y=\"89\" width=\"80\" height=\"5\" rx=\"2.5\" fill=\"#A78BFA\"/><rect x=\"44\" y=\"114\" width=\"232\" height=\"26\" rx=\"5\" fill=\"#1A1030\" stroke=\"#3B2A6B\"/><text x=\"56\" y=\"130\" font-family=\"JetBrains Mono,monospace\" font-size=\"7.5\" fill=\"#C4B5FD\">RBAC ADMIN · SMTP · SEO</text></svg>",
    "vi": {
      "title": "GCSE Engineering CMS",
      "cat": "Web · Đang chạy",
      "h4": "Website doanh nghiệp & Admin CMS đa ngôn ngữ",
      "short": "Hệ thống website và Admin CMS viết bằng PHP + MySQL cho GCSE Engineering (firstgreen.vn), hỗ trợ đa ngôn ngữ Việt/Anh/Trung, phân quyền quản trị, SMTP mail và SEO.",
      "long": "Xây dựng và hoàn thiện hệ thống Website & GCSE Admin CMS (firstgreen / PHP-MH) gồm 104+ trang tĩnh/động đồng bộ cơ sở dữ liệu MySQL, phục vụ doanh nghiệp kỹ thuật với 3 ngôn ngữ Việt - Anh - Trung.",
      "runtime": "Docker · Apache / PHP · MySQL",
      "pts": [
        "Hệ quản trị CMS đầy đủ: quản lý bài viết, dịch vụ, dự án, liên hệ, ứng tuyển và chế độ bảo trì.",
        "Hỗ trợ đa ngôn ngữ (VI/EN/CN), phân quyền Admin/Editor và cấu hình SMTP gửi mail tự động.",
        "Tối ưu cấu trúc URL, thẻ meta SEO và triển khai song song bản Docker + Apache/MySQL local."
      ],
      "modules": [
        "Website doanh nghiệp đa ngôn ngữ (Việt / Anh / Trung) với 104+ trang dữ liệu đồng bộ MySQL.",
        "Hệ quản trị Admin CMS: phân quyền RBAC, quản lý tin tức/dự án/tuyển dụng, chế độ bảo trì.",
        "Tích hợp trình cấu hình SEO (Title/Description/Keywords), upload ảnh và gửi mail SMTP."
      ]
    },
    "en": {
      "title": "GCSE Engineering CMS",
      "cat": "Web · Running",
      "h4": "Corporate Website & Multilingual Admin CMS",
      "short": "Production PHP & MySQL corporate website and Admin CMS for GCSE Engineering (firstgreen.vn) featuring VI/EN/CN localization, role-based access control, SMTP mail, and SEO tools.",
      "long": "Built and deployed the GCSE Engineering corporate website and Admin CMS (firstgreen / PHP-MH) with PHP & MySQL, supporting Vietnamese, English, and Chinese content management.",
      "runtime": "Docker · Apache / PHP · MySQL",
      "pts": [
        "Full Admin CMS covering pages, services, projects, contact/career leads, and maintenance mode.",
        "Trilingual content management (VI/EN/CN), RBAC roles, and automated SMTP notifications.",
        "SEO-ready routing and metadata with containerized PHP + MySQL deployment."
      ],
      "modules": [
        "Trilingual corporate site (VI / EN / CN) backed by a MySQL database.",
        "Full Admin CMS with RBAC permissions, news/projects/careers CRUD, and maintenance toggle.",
        "Built-in per-language SEO fields, media uploader, and SMTP mail integration."
      ]
    },
    "github": "https://github.com/phong061199/phong-portfolio-projects/blob/main/projects/14-gcse-engineering-cms/README.md"
  },
  {
    "id": "1tech-workplace",
    "num": "15",
    "tags": "app side web",
    "stack": [
      "React 19",
      "TypeScript",
      "Capacitor 8",
      "Node.js"
    ],
    "langs": [
      "TypeScript",
      "JavaScript (Node.js)",
      "HTML / Tailwind"
    ],
    "image": "img/projects/1tech-workplace.png?v=2",
    "svg": "<svg viewBox=\"0 0 320 170\" aria-hidden=\"true\"><rect x=\"28\" y=\"20\" width=\"194\" height=\"128\" rx=\"8\" fill=\"#1A1030\" stroke=\"#A78BFA\" stroke-width=\"1.5\"/><rect x=\"28\" y=\"20\" width=\"194\" height=\"18\" rx=\"8\" fill=\"#2A1A55\"/><rect x=\"28\" y=\"30\" width=\"194\" height=\"8\" fill=\"#2A1A55\"/><text x=\"40\" y=\"32\" font-family=\"JetBrains Mono,monospace\" font-size=\"7.5\" fill=\"#F4F0FF\">1TECH WORKPLACE &amp; STORE</text><rect x=\"40\" y=\"48\" width=\"76\" height=\"40\" rx=\"5\" fill=\"#120A24\" stroke=\"#7C3AED\"/><rect x=\"48\" y=\"58\" width=\"48\" height=\"5\" rx=\"2.5\" fill=\"#A78BFA\"/><rect x=\"48\" y=\"68\" width=\"36\" height=\"5\" rx=\"2.5\" fill=\"#E879B9\"/><rect x=\"126\" y=\"48\" width=\"84\" height=\"40\" rx=\"5\" fill=\"#120A24\" stroke=\"#3B2A6B\"/><rect x=\"134\" y=\"58\" width=\"54\" height=\"5\" rx=\"2.5\" fill=\"#C4B5FD\"/><rect x=\"134\" y=\"68\" width=\"40\" height=\"5\" rx=\"2.5\" fill=\"#34D399\"/><rect x=\"40\" y=\"96\" width=\"170\" height=\"40\" rx=\"5\" fill=\"#120A24\" stroke=\"#3B2A6B\"/><text x=\"50\" y=\"114\" font-family=\"JetBrains Mono,monospace\" font-size=\"7.5\" fill=\"#C4B5FD\">CAPACITOR · SEPAY</text><rect x=\"234\" y=\"32\" width=\"58\" height=\"114\" rx=\"10\" fill=\"#120A24\" stroke=\"#E879B9\" stroke-width=\"1.6\"/><rect x=\"244\" y=\"48\" width=\"38\" height=\"72\" rx=\"4\" fill=\"#2A1A55\"/><circle cx=\"263\" cy=\"134\" r=\"4\" fill=\"#E879B9\"/><text x=\"263\" y=\"88\" text-anchor=\"middle\" font-family=\"JetBrains Mono,monospace\" font-size=\"7\" fill=\"#F4F0FF\">APK/iOS</text></svg>",
    "vi": {
      "title": "1Tech Workplace & Store",
      "cat": "Web & Mobile · Đang chạy",
      "h4": "Văn phòng số đa nền tảng & E-commerce",
      "short": "Hệ sinh thái gồm ứng dụng doanh nghiệp 1Tech Workplace (Web, Android APK, iOS qua Capacitor 8) và sàn thương mại điện tử 1TechStore tích hợp thanh toán SePay.",
      "long": "Hệ sinh thái ứng dụng gồm 1Office / 1Tech Workplace (React 19, TypeScript, Vite 6, Tailwind 4, Capacitor 8 đóng gói Android/iOS) và TechZone Store (Node.js, Express, SQLite, JWT, SePay webhook) chạy Docker.",
      "runtime": "Web · Android APK · iOS (Capacitor 8) · Docker",
      "pts": [
        "Build đa nền tảng Web, Android APK và iOS từ một codebase React 19 + Capacitor 8.",
        "Hệ thống backend Node.js riêng xử lý chat, thông báo, chấm công và quản lý công việc.",
        "Tích hợp cổng cửa hàng 1TechStore có admin quản trị sản phẩm, đơn hàng và webhook SePay."
      ],
      "modules": [
        "1Tech Workplace (React 19 + Vite 6 + Capacitor 8): mạng nội bộ, 1Chat, 1Work, 1HRM, 1CRM, chấm công.",
        "Build song song Web app và ứng dụng di động Android APK / iOS từ cùng một mã nguồn.",
        "1TechStore (Express + SQLite + JWT): sàn thương mại điện tử công nghệ có Admin và webhook SePay."
      ]
    },
    "en": {
      "title": "1Tech Workplace & Store",
      "cat": "Web & Mobile · Running",
      "h4": "Cross-Platform Workplace & E-Commerce Suite",
      "short": "Enterprise workplace web & mobile app (Android APK / iOS via Capacitor 8) paired with the TechZone / 1TechStore e-commerce platform and SePay payment webhook integration.",
      "long": "Dual enterprise suite combining 1Tech Workplace (React 19, TypeScript, Vite 6, Tailwind 4, Capacitor 8 for Android/iOS) and TechZone Store (Node.js, Express, SQLite, JWT, SePay webhooks).",
      "runtime": "Web · Android APK · iOS (Capacitor 8) · Docker",
      "pts": [
        "Single React 19 + Capacitor 8 codebase compiling to Web, Android APK, and iOS.",
        "Custom Node.js server powering workplace messaging, tasks, and operations.",
        "Companion 1TechStore e-commerce backend with JWT auth, admin panel, and SePay webhooks."
      ],
      "modules": [
        "1Tech Workplace (React 19 + Vite 6 + Capacitor 8): internal feed, 1Chat, 1Work, 1HRM, 1CRM.",
        "Compiles cleanly to Web, Android APK, and iOS targets from one codebase.",
        "Companion 1TechStore e-commerce site (Express + SQLite + JWT) with Admin & SePay webhooks."
      ]
    },
    "github": "https://github.com/phong061199/phong-portfolio-projects/blob/main/projects/15-1tech-workplace-store/README.md"
  },
  {
    "id": "simple-chat",
    "num": "16",
    "tags": "app side web",
    "stack": [
      "Node.js",
      "WebRTC",
      "WebSocket",
      "SQLite"
    ],
    "langs": [
      "TypeScript",
      "JavaScript (Node.js)",
      "SQL (SQLite)"
    ],
    "image": "img/projects/simple-chat.png?v=2",
    "svg": "<svg viewBox=\"0 0 320 170\" aria-hidden=\"true\"><rect x=\"28\" y=\"18\" width=\"144\" height=\"134\" rx=\"8\" fill=\"#1A1030\" stroke=\"#A78BFA\" stroke-width=\"1.5\"/><circle cx=\"100\" cy=\"68\" r=\"22\" fill=\"#2A1A55\" stroke=\"#E879B9\" stroke-width=\"1.5\"/><circle cx=\"100\" cy=\"62\" r=\"8\" fill=\"#C4B5FD\"/><path d=\"M84 84c4-8 28-8 32 0\" fill=\"#C4B5FD\"/><rect x=\"52\" y=\"106\" width=\"28\" height=\"28\" rx=\"14\" fill=\"#7C3AED\"/><rect x=\"88\" y=\"106\" width=\"28\" height=\"28\" rx=\"14\" fill=\"#34D399\"/><rect x=\"124\" y=\"106\" width=\"28\" height=\"28\" rx=\"14\" fill=\"#E879B9\"/><rect x=\"184\" y=\"18\" width=\"108\" height=\"134\" rx=\"8\" fill=\"#120A24\" stroke=\"#3B2A6B\" stroke-width=\"1.5\"/><text x=\"196\" y=\"36\" font-family=\"JetBrains Mono,monospace\" font-size=\"7.5\" fill=\"#E879B9\">WEBRTC P2P</text><rect x=\"196\" y=\"48\" width=\"84\" height=\"20\" rx=\"8\" fill=\"#2A1A55\"/><rect x=\"206\" y=\"76\" width=\"74\" height=\"20\" rx=\"8\" fill=\"#7C3AED\"/><rect x=\"196\" y=\"104\" width=\"84\" height=\"20\" rx=\"8\" fill=\"#2A1A55\"/><text x=\"238\" y=\"140\" text-anchor=\"middle\" font-family=\"JetBrains Mono,monospace\" font-size=\"7\" fill=\"#34D399\">&lt;60ms HD CALL</text></svg>",
    "vi": {
      "title": "Simple Chat & Video Call",
      "cat": "Web App · Đang chạy",
      "h4": "Nhắn tin & gọi video HD WebRTC thời gian thực",
      "short": "Ứng dụng nhắn tin và gọi thoại/video HD 1-1 & nhóm trích xuất từ 1Office, dùng WebRTC P2P độ trễ <60ms và tự động fallback qua WebSocket Media Relay khi qua 4G/NAT.",
      "long": "Simple Chat (Call) là ứng dụng chuyên biệt cho nhắn tin nội bộ và gọi điện thoại/video HD, sử dụng WebRTC P2P kết hợp STUN của Google/Cloudflare và cơ chế chuyển tiếp WebSocket khi mạng chặn UDP.",
      "runtime": "Node.js · WebRTC · WebSocket",
      "pts": [
        "Gọi thoại và Video HD 1-1 hoặc nhóm với độ trễ P2P dưới 60ms.",
        "Tự động fallback truyền khung hình & âm thanh PCM 16kHz qua WebSocket khi mạng 4G chặn UDP.",
        "Hỗ trợ gửi file, quản lý hội thoại và lưu lịch sử nhẹ nhàng bằng SQLite WAL."
      ],
      "modules": [
        "Nhắn tin 1-1 và nhóm chat theo thời gian thực, hỗ trợ đính kèm tệp và lưu SQLite WAL.",
        "Gọi thoại & Video HD qua WebRTC Peer-to-Peer (<60ms) với Google/Cloudflare STUN.",
        "Cơ chế WebSocket Media Relay (canvas video + PCM 16kHz) tự động dự phòng khi mạng 4G/NAT chặn UDP."
      ]
    },
    "en": {
      "title": "Simple Chat & Video Call",
      "cat": "Web App · Running",
      "h4": "Realtime Messaging & HD WebRTC Video Call",
      "short": "Extracted from 1Office for dedicated 1-on-1 & group messaging and HD video calling via low-latency WebRTC P2P with automatic WebSocket Media Relay fallback.",
      "long": "Simple Chat (Call) is a dedicated messaging and HD voice/video app using WebRTC P2P (Google/Cloudflare STUN) with automatic WebSocket Media Relay fallback behind strict NATs.",
      "runtime": "Node.js · WebRTC · WebSocket",
      "pts": [
        "1-on-1 and group HD voice/video calls achieving sub-60ms P2P latency.",
        "Automatic WebSocket PCM 16kHz audio & canvas video relay fallback on restrictive 4G/NAT.",
        "Instant chat messaging, file sharing, and SQLite WAL persistence."
      ],
      "modules": [
        "Real-time 1-on-1 & group messaging with file attachments backed by SQLite WAL.",
        "Sub-60ms HD Voice & Video calls over WebRTC P2P with Google/Cloudflare STUN.",
        "Automatic WebSocket Media Relay fallback (PCM 16kHz + video) behind restrictive NATs."
      ]
    },
    "github": "https://github.com/phong061199/phong-portfolio-projects/blob/main/projects/16-simple-chat-webrtc/README.md"
  },
  {
    "id": "miwedi-wedding",
    "num": "17",
    "tags": "side web",
    "stack": [
      "Next.js 15",
      "React 19",
      "TypeScript",
      "Docker"
    ],
    "langs": [
      "TypeScript (Next.js 15)",
      "HTML / Tailwind"
    ],
    "image": "img/projects/miwedi-wedding.png?v=2",
    "svg": "<svg viewBox=\"0 0 320 170\" aria-hidden=\"true\"><rect x=\"34\" y=\"16\" width=\"252\" height=\"138\" rx=\"8\" fill=\"#1E1240\" stroke=\"#E879B9\" stroke-opacity=\".6\" stroke-width=\"1.5\"/><rect x=\"52\" y=\"28\" width=\"128\" height=\"114\" rx=\"6\" fill=\"#F4F0FF\"/><rect x=\"68\" y=\"42\" width=\"96\" height=\"8\" rx=\"4\" fill=\"#E879B9\"/><rect x=\"76\" y=\"58\" width=\"80\" height=\"5\" rx=\"2.5\" fill=\"#C4B5FD\"/><path d=\"M116 96c-12-8-18-16-18-24a10 10 0 0 1 18-6 10 10 0 0 1 18 6c0 8-6 16-18 24z\" fill=\"#E879B9\"/><rect x=\"76\" y=\"112\" width=\"80\" height=\"16\" rx=\"8\" fill=\"#7C3AED\"/><text x=\"116\" y=\"123\" text-anchor=\"middle\" font-family=\"JetBrains Mono,monospace\" font-size=\"7\" fill=\"#fff\">RSVP</text><rect x=\"196\" y=\"36\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#120A24\" stroke=\"#A78BFA\"/><rect x=\"206\" y=\"46\" width=\"20\" height=\"20\" fill=\"#C4B5FD\"/><rect x=\"238\" y=\"46\" width=\"20\" height=\"20\" fill=\"#E879B9\"/><rect x=\"206\" y=\"78\" width=\"20\" height=\"20\" fill=\"#A78BFA\"/><rect x=\"238\" y=\"78\" width=\"20\" height=\"20\" fill=\"#7C3AED\"/><text x=\"232\" y=\"130\" text-anchor=\"middle\" font-family=\"JetBrains Mono,monospace\" font-size=\"8\" fill=\"#C4B5FD\">MIWEDI CMS</text></svg>",
    "vi": {
      "title": "WeddingPlan — Thiệp Cưới Online",
      "cat": "Web · Đang chạy",
      "h4": "Nền tảng tạo thiệp cưới & Admin CMS",
      "short": "Ứng dụng Next.js 15 tạo thiệp cưới online trong 2 phút: nhiều mẫu giao diện pastel, nhạc nền, xác nhận tham dự RSVP, QR mừng cưới và trang quản trị Admin CMS.",
      "long": "WeddingPlan là nền tảng web tạo thiệp cưới trực tuyến xây dựng bằng Next.js 15, React 19, TypeScript và Tailwind CSS 4, chạy production trong Docker container phía sau Cloudflare Tunnel.",
      "runtime": "Docker · Next.js · Cloudflare Tunnel",
      "pts": [
        "Tùy chỉnh thiệp cưới trực quan với bộ sưu tập mẫu xanh/hồng pastel tinh tế và nhạc nền.",
        "Tích hợp form xác nhận tham dự (RSVP), lời chúc khách mời và mã QR mừng cưới.",
        "Trang Admin CMS quản lý giao diện, thông báo, người dùng và nội dung thiệp."
      ],
      "modules": [
        "Kho 87+ mẫu thiệp cưới pastel tinh tế, hỗ trợ tạo và xem trước thiệp trong 2 phút.",
        "Tích hợp nhạc nền, form xác nhận tham dự (RSVP), lời chúc và mã QR mừng cưới.",
        "Trang Admin CMS quản trị giao diện, danh sách thiệp, thông báo và cấu hình hệ thống."
      ]
    },
    "en": {
      "title": "WeddingPlan — Online Wedding Card",
      "cat": "Web · Running",
      "h4": "Online Wedding Invitation & Admin CMS",
      "short": "Next.js 15 platform to build online wedding invitations in 2 minutes: pastel templates, background music, RSVP confirmation, wedding gift QR codes, and Admin CMS.",
      "long": "WeddingPlan is a production Next.js 15 + React 19 + Tailwind CSS 4 platform enabling couples to publish personalized wedding websites in minutes, hosted on Docker + Cloudflare Tunnel.",
      "runtime": "Docker · Next.js · Cloudflare Tunnel",
      "pts": [
        "Visual wedding card builder with pastel templates and background music playback.",
        "Built-in guest RSVP tracking, wishes wall, and QR gift code generation.",
        "Full Admin CMS for theme configuration, announcements, and card management."
      ],
      "modules": [
        "Template gallery with 87+ pastel wedding invitation designs and rapid 2-minute builder.",
        "Includes background music, guest RSVP form, wishes wall, and QR gift codes.",
        "Admin CMS managing themes, announcements, templates, and user cards."
      ]
    },
    "github": "https://github.com/phong061199/phong-portfolio-projects/blob/main/projects/17-weddingplan-cms/README.md"
  },
  {
    "id": "tattoo-studio",
    "num": "18",
    "tags": "side web",
    "stack": [
      "Node.js",
      "Express 5",
      "Multer",
      "JSON DB"
    ],
    "langs": [
      "JavaScript (Node.js)",
      "HTML / CSS"
    ],
    "image": "img/projects/tattoo-studio.png?v=2",
    "svg": "<svg viewBox=\"0 0 320 170\" aria-hidden=\"true\"><rect x=\"30\" y=\"16\" width=\"260\" height=\"138\" rx=\"8\" fill=\"#120A24\" stroke=\"#A78BFA\" stroke-opacity=\".55\" stroke-width=\"1.5\"/><text x=\"46\" y=\"36\" font-family=\"JetBrains Mono,monospace\" font-size=\"8\" fill=\"#E879B9\">TATTOO STUDIO · ADMIN CMS</text><rect x=\"46\" y=\"48\" width=\"68\" height=\"86\" rx=\"6\" fill=\"#1E1240\" stroke=\"#7C3AED\"/><path d=\"M80 68l10 20-10 20-10-20z\" fill=\"#E879B9\"/><rect x=\"126\" y=\"48\" width=\"68\" height=\"86\" rx=\"6\" fill=\"#1E1240\" stroke=\"#7C3AED\"/><circle cx=\"160\" cy=\"88\" r=\"16\" fill=\"none\" stroke=\"#A78BFA\" stroke-width=\"2.5\"/><circle cx=\"160\" cy=\"88\" r=\"5\" fill=\"#E879B9\"/><rect x=\"206\" y=\"48\" width=\"68\" height=\"86\" rx=\"6\" fill=\"#1E1240\" stroke=\"#3B2A6B\"/><rect x=\"216\" y=\"64\" width=\"48\" height=\"6\" rx=\"3\" fill=\"#C4B5FD\"/><rect x=\"216\" y=\"78\" width=\"40\" height=\"5\" rx=\"2.5\" fill=\"#6D28D9\"/><rect x=\"216\" y=\"106\" width=\"48\" height=\"16\" rx=\"4\" fill=\"#7C3AED\"/><text x=\"240\" y=\"117\" text-anchor=\"middle\" font-family=\"JetBrains Mono,monospace\" font-size=\"6.5\" fill=\"#fff\">BOOKING</text></svg>",
    "vi": {
      "title": "Tattoo Studio & CMS",
      "cat": "Web · Đang chạy",
      "h4": "Website studio xăm nghệ thuật & Admin CMS",
      "short": "Website giới thiệu studio xăm nghệ thuật phong cách hiện đại kèm hệ thống Admin CMS quản lý tác phẩm, nghệ sĩ, lịch hẹn khách hàng và upload ảnh trực tiếp.",
      "long": "Website Tattoo Studio (Tatoo) xây dựng với Node.js, Express 5 và Multer, kết hợp giao diện trưng bày tác phẩm ấn tượng với trang quản trị admin.html cập nhật nội dung trực tiếp.",
      "runtime": "Node.js · Express 5 · Multer",
      "pts": [
        "Giao diện responsive trưng bày bộ sưu tập hình xăm, phong cách và đội ngũ nghệ sĩ.",
        "Trang Admin CMS cho phép thêm/sửa/xóa tác phẩm và quản lý yêu cầu đặt lịch.",
        "Xử lý upload ảnh trực tiếp lên máy chủ qua Multer và lưu cấu hình JSON gọn nhẹ."
      ],
      "modules": [
        "Trang chủ trưng bày tác phẩm xăm nghệ thuật, giới thiệu artist, đánh giá khách hàng và tin tức.",
        "Form đặt lịch hẹn trực tuyến và điều hướng trực quan theo dịch vụ.",
        "Trang quản trị admin.html cho phép upload ảnh trực tiếp (Multer) và chỉnh sửa nội dung lưu JSON."
      ]
    },
    "en": {
      "title": "Tattoo Studio & CMS",
      "cat": "Web · Running",
      "h4": "Tattoo Studio Showcase & Admin CMS",
      "short": "Modern tattoo studio landing site paired with a custom Express 5 Admin CMS for managing galleries, artists, client bookings, and Multer image uploads.",
      "long": "Tattoo Studio web platform built with Node.js, Express 5, and Multer, combining a responsive portfolio storefront with an admin.html console for live content updates.",
      "runtime": "Node.js · Express 5 · Multer",
      "pts": [
        "Responsive showcase for tattoo galleries, styles, and studio artists.",
        "Dedicated Admin CMS for CRUD content updates and appointment tracking.",
        "Direct server image uploads via Multer backed by lightweight JSON storage."
      ],
      "modules": [
        "Responsive showcase featuring tattoo portfolios, studio artists, reviews, and blog.",
        "Interactive appointment booking workflow.",
        "Dedicated admin.html CMS supporting live Multer image uploads and JSON persistence."
      ]
    },
    "github": "https://github.com/phong061199/phong-portfolio-projects/blob/main/projects/18-tattoo-studio-cms/README.md"
  },
  {
    "id": "phong-portfolio-3d",
    "num": "19",
    "tags": "side web",
    "stack": [
      "Three.js",
      "GLB",
      "Nginx",
      "Cloudflare Tunnel"
    ],
    "langs": [
      "JavaScript (Three.js / GLSL)",
      "HTML / CSS"
    ],
    "image": "img/projects/phong-portfolio-3d.png?v=2",
    "svg": "<svg viewBox=\"0 0 320 170\" aria-hidden=\"true\"><rect x=\"28\" y=\"16\" width=\"264\" height=\"138\" rx=\"8\" fill=\"#120A24\" stroke=\"#A78BFA\" stroke-opacity=\".6\" stroke-width=\"1.5\"/><circle cx=\"160\" cy=\"82\" r=\"46\" fill=\"#7C3AED\" opacity=\".2\"/><polygon points=\"160,34 202,58 202,106 160,130 118,106 118,58\" fill=\"none\" stroke=\"#A78BFA\" stroke-width=\"2\"/><polygon points=\"160,48 188,64 188,98 160,114 132,98 132,64\" fill=\"#2A1A55\" stroke=\"#E879B9\" stroke-width=\"1.5\"/><text x=\"160\" y=\"85\" text-anchor=\"middle\" font-family=\"JetBrains Mono,monospace\" font-size=\"11\" fill=\"#F4F0FF\">3D GLB</text><text x=\"44\" y=\"34\" font-family=\"JetBrains Mono,monospace\" font-size=\"7.5\" fill=\"#C4B5FD\">THREE.JS</text><text x=\"218\" y=\"140\" font-family=\"JetBrains Mono,monospace\" font-size=\"7.5\" fill=\"#E879B9\">NGINX · CF</text></svg>",
    "vi": {
      "title": "Portfolio 3D & Avatar GLB",
      "cat": "Web · Đang chạy",
      "h4": "Portfolio tương tác Three.js tự host Docker",
      "short": "Trang portfolio cá nhân dựng bằng Three.js và model 3D GLB tùy biến (đầu quay theo chuột, tay gõ phím, chuyển góc máy khi cuộn trang), chạy Nginx + Cloudflare Tunnel.",
      "long": "Chính website bạn đang xem (phong-portfolio & File GLB): kết hợp nhân vật 3D tạo từ file .glb được decimate và điều khiển trực tiếp trong vertex shader (gõ phím, thở, nhìn theo con trỏ chuột) cùng hệ thống song ngữ VI/EN và Dark/Light mode.",
      "runtime": "Docker · Nginx · Cloudflare Tunnel",
      "pts": [
        "Animation nhân vật 3D không cần skeleton nhờ tính trọng số đỉnh trực tiếp trong GLSL vertex shader.",
        "Chuyển cảnh camera 3D mượt mà theo từng section khi cuộn trang.",
        "Đóng gói Nginx siêu nhẹ trên Docker và public an toàn qua Cloudflare Tunnel."
      ],
      "modules": [
        "Nhân vật 3D tạo từ file .glb tùy biến, chuyển động gõ phím/thở/quay đầu trực tiếp trong GLSL shader.",
        "Camera 3D tự động chuyển góc quay theo từng phần nội dung khi người dùng cuộn trang.",
        "Hỗ trợ song ngữ VI/EN, Dark/Light mode, danh sách 24 dự án và trang chi tiết riêng (/mywork)."
      ]
    },
    "en": {
      "title": "3D Portfolio & GLB Avatar",
      "cat": "Web · Running",
      "h4": "Interactive Three.js Portfolio & Custom GLB",
      "short": "Self-hosted interactive portfolio combining Three.js vertex-shader animations on custom .glb 3D avatars with Nginx, Docker, and Cloudflare Tunnel.",
      "long": "This very portfolio site (phong-portfolio & File GLB): features custom decimated .glb 3D avatars animated directly in GLSL vertex shaders (typing, breathing, pointer-tracking gaze) with VI/EN localization and Dark/Light themes.",
      "runtime": "Docker · Nginx · Cloudflare Tunnel",
      "pts": [
        "Skeleton-free 3D character animation driven by per-vertex weights in GLSL shaders.",
        "Scroll-linked 3D camera choreography transitioning across hero, about, and work sections.",
        "Served via lightweight Nginx Docker container and exposed securely via Cloudflare Tunnel."
      ],
      "modules": [
        "Custom .glb 3D avatars animated via GLSL vertex shaders (typing, breathing, gaze tracking).",
        "Scroll-linked 3D camera choreography across portfolio sections.",
        "Full VI/EN localization, Dark/Light themes, interactive grid, and dedicated /mywork detail view."
      ]
    },
    "github": "https://github.com/phong061199/phong-portfolio-projects/blob/main/projects/19-3d-portfolio-glb/README.md",
    "source": "https://github.com/phong061199/phong-portfolio"
  },
  {
    "id": "mrbs-booking",
    "num": "20",
    "tags": "it-ops web",
    "stack": [
      "MRBS",
      "PHP",
      "MySQL",
      "Web UI"
    ],
    "langs": [
      "PHP",
      "SQL (MySQL)",
      "HTML / CSS"
    ],
    "image": "img/projects/eduschedule.png?v=20261208b",
    "svg": "<svg viewBox=\"0 0 320 170\" aria-hidden=\"true\"><rect x=\"28\" y=\"16\" width=\"264\" height=\"138\" rx=\"8\" fill=\"#1A1030\" stroke=\"#A78BFA\" stroke-opacity=\".55\" stroke-width=\"1.5\"/><rect x=\"28\" y=\"16\" width=\"264\" height=\"22\" rx=\"8\" fill=\"#2A1A55\"/><rect x=\"28\" y=\"30\" width=\"264\" height=\"8\" fill=\"#2A1A55\"/><text x=\"42\" y=\"30\" font-family=\"JetBrains Mono,monospace\" font-size=\"8\" fill=\"#F4F0FF\">MRBS · ROOM BOOKING</text><g font-family=\"JetBrains Mono,monospace\" font-size=\"7\" fill=\"#C4B5FD\"><text x=\"42\" y=\"54\">ROOM A</text><text x=\"42\" y=\"82\">ROOM B</text><text x=\"42\" y=\"110\">HALL C</text><text x=\"42\" y=\"138\">LAB 01</text></g><g><rect x=\"86\" y=\"42\" width=\"74\" height=\"18\" rx=\"4\" fill=\"#7C3AED\"/><text x=\"123\" y=\"54\" text-anchor=\"middle\" font-family=\"JetBrains Mono,monospace\" font-size=\"6.5\" fill=\"#fff\">09:00 - 11:00</text><rect x=\"168\" y=\"42\" width=\"54\" height=\"18\" rx=\"4\" fill=\"#34D399\" opacity=\".85\"/><rect x=\"86\" y=\"70\" width=\"44\" height=\"18\" rx=\"4\" fill=\"#2A1A55\" stroke=\"#6D28D9\"/><rect x=\"138\" y=\"70\" width=\"96\" height=\"18\" rx=\"4\" fill=\"#E879B9\"/><text x=\"186\" y=\"82\" text-anchor=\"middle\" font-family=\"JetBrains Mono,monospace\" font-size=\"6.5\" fill=\"#170C2C\">MEETING</text><rect x=\"86\" y=\"98\" width=\"112\" height=\"18\" rx=\"4\" fill=\"#5B21B6\"/><rect x=\"206\" y=\"98\" width=\"72\" height=\"18\" rx=\"4\" fill=\"#2A1A55\" stroke=\"#A78BFA\"/><rect x=\"114\" y=\"126\" width=\"84\" height=\"18\" rx=\"4\" fill=\"#7C3AED\"/></g></svg>",
    "vi": {
      "title": "EduSchedule — Đặt Phòng & Thiết Bị",
      "cat": "Web · Đang chạy",
      "h4": "Hệ thống đặt phòng & tài nguyên trường học",
      "short": "Triển khai và tùy biến hệ thống đặt phòng họp/lớp học EduSchedule (nâng cấp từ MRBS) giúp giáo viên và nhân sự đặt lịch phòng trực tuyến, tránh trùng lịch.",
      "long": "Hệ thống web đặt phòng họp & phòng chức năng (EduSchedule) phục vụ giáo viên và nhân sự đặt lịch sử dụng phòng theo khung giờ, tự động kiểm tra trùng lịch và phân quyền quản trị.",
      "runtime": "Apache / PHP · MySQL",
      "pts": [
        "Xem lịch đặt phòng trực quan theo ngày, tuần, tháng và từng khu vực/cơ sở.",
        "Đặt lịch nhanh theo khung giờ, hỗ trợ đặt lặp lại và tự động chặn trùng lịch.",
        "Phân quyền người dùng, quản lý danh sách phòng và thiết bị đi kèm."
      ],
      "modules": [
        "Xem lịch đặt phòng trực quan theo ngày, tuần, tháng và từng khu vực/cơ sở.",
        "Đặt lịch nhanh theo khung giờ, hỗ trợ đặt lặp lại và tự động chặn trùng lịch.",
        "Phân quyền người dùng, quản lý danh sách phòng và thiết bị đi kèm."
      ]
    },
    "en": {
      "title": "EduSchedule — Room & Resource Booking",
      "cat": "Web · Running",
      "h4": "School Meeting Room & Resource Booking",
      "short": "Deployed and customized EduSchedule (modernized from MRBS) enabling teachers and staff to book rooms and shared resources online with conflict prevention.",
      "long": "Web-based EduSchedule enabling teachers and staff to reserve rooms and shared facilities by time slot with automated conflict checking and role-based administration.",
      "runtime": "Apache / PHP · MySQL",
      "pts": [
        "Visual day/week/month room availability calendar organized by area and campus.",
        "Quick time-slot reservations with recurring bookings and automatic conflict prevention.",
        "Role-based user access control and room/resource inventory management."
      ],
      "modules": [
        "Visual day/week/month room availability calendar organized by area and campus.",
        "Quick time-slot reservations with recurring bookings and automatic conflict prevention.",
        "Role-based user access control and room/resource inventory management."
      ]
    },
    "github": "https://github.com/phong061199/phong-portfolio-projects/blob/main/projects/20-eduschedule-booking/README.md"
  }
];
