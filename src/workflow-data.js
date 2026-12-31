/* Auto-synced from template/workflow-config.json for file:// compatibility */
window.VITA_WORKFLOW_CONFIG = {
  "templateId": "VITA-R2V-4x5-v1.0",
  "templateName": "Vita Dream: Rule to Visual — Smart Poster Generator",
  "corePhilosophy": "Một quy tắc – Một hình ảnh – Một thông điệp.",
  "closingMotto": {
    "en": "Don't make people read the rules. Make them see the message.",
    "vi": "Đừng bắt mọi người đọc nội quy. Hãy khiến họ nhìn là hiểu."
  },
  "canvasSpec": {
    "aspectRatio": "4:5",
    "widthPx": 1600,
    "heightPx": 2000,
    "heroFramePx": { "width": 1424, "height": 1000, "aspectRatio": "4:3" },
    "safeMarginPx": 88,
    "maxHeadlineWords": 8,
    "maxSubmessageSentences": 1
  },
  "workflowStages": [
    {
      "id": "stage-1",
      "code": "01",
      "name": "Input Brief",
      "labelVi": "Nhập Brief đầu vào",
      "description": "Tiếp nhận duy nhất 4 tham số (Brand, Rule, Audience, Context) và tự động ánh xạ Brand Identity Kit (màu sắc, wordmark/logo chính thức, ngữ cảnh thương hiệu).",
      "inputs": ["Brand", "Rule", "Audience", "Context"]
    },
    {
      "id": "stage-2",
      "code": "02",
      "name": "Analyze Rule",
      "labelVi": "Phân tích quy định",
      "description": "AI phân loại nhóm quy định (Cấm / Bắt buộc / Văn minh), chắt lọc 1 hành động cốt lõi, viết tiêu đề nổi bật 4–7 từ, 1 câu thông điệp chuẩn nghĩa và chọn icon hỗ trợ.",
      "outputs": ["ruleType", "headline", "submessage", "iconKey", "visualVariables"]
    },
    {
      "id": "stage-3",
      "code": "03",
      "name": "Generate Visual",
      "labelVi": "Tạo hình minh họa đồng nhất",
      "description": "Điền biến số vào 1 Master Visual Prompt khóa cứng duy nhất (phong cách 3D editorial matte tối giản, cấm tuyệt đối chữ và logo giả) để sinh 1 hình ảnh chính dễ hiểu trong 3 giây.",
      "masterPromptId": "VITA-R2V-VISUAL-v1"
    },
    {
      "id": "stage-4",
      "code": "04",
      "name": "Final Poster",
      "labelVi": "Dàn trang Poster chuẩn 4:5",
      "description": "Tự động ghép hình minh họa, icon vector chuẩn hóa, typography tiếng Việt không lỗi chính tả và nhận diện thương hiệu vào 1 khung bố cục dọc 4:5 (1600×2000px) cố định.",
      "layoutGridId": "VITA-R2V-GRID-4x5"
    }
  ],
  "masterVisualPromptTemplate": "Modern minimalist 3D editorial illustration in refined matte architectural clay and smooth satin vinyl textures, clean geometric proportions, studio-quality soft natural global illumination. Central hero scene: {{HERO_SCENE_ACTION}}. Visual rule signal: {{VISUAL_RULE_CUE}}. Uncluttered minimalist backdrop representing {{ENVIRONMENT_BACKDROP}}. Harmonious corporate palette led by {{BRAND_PALETTE}}, generous breathing room around the focal subject so the message is understood within 2 seconds without any words. 4:3 landscape framing, sharp focus, museum-grade corporate design quality. STRICT NEGATIVE CONSTRAINTS: Absolutely NO text, NO letters, NO words, NO numbers, NO signage words, NO watermarks, NO brand logos, NO fake emblems, NO messy clutter.",
  "ruleCategories": {
    "PROHIBITION": {
      "labelVi": "QUY ĐỊNH CẤM",
      "badgeBg": "#DC2626",
      "badgeFg": "#FFFFFF",
      "chipBg": "#FEF2F2",
      "chipFg": "#B91C1C",
      "chipBorder": "#FECACA"
    },
    "MANDATORY": {
      "labelVi": "BẮT BUỘC TUÂN THỦ",
      "badgeBg": "BRAND_PRIMARY",
      "badgeFg": "#FFFFFF",
      "chipBg": "BRAND_SOFT",
      "chipFg": "BRAND_DARK",
      "chipBorder": "BRAND_BORDER"
    },
    "ETIQUETTE": {
      "labelVi": "VĂN MINH CHUNG",
      "badgeBg": "BRAND_PRIMARY",
      "badgeFg": "#FFFFFF",
      "chipBg": "BRAND_SOFT",
      "chipFg": "BRAND_DARK",
      "chipBorder": "BRAND_BORDER"
    }
  },
  "brands": {
    "vinbus": {
      "id": "vinbus",
      "name": "VinBus",
      "displayName": "VinBus",
      "sector": "XE BUÝT",
      "contextFull": "Khoang hành khách xe buýt điện thông minh VinBus",
      "defaultAudience": "Hành khách đi xe buýt điện",
      "tagline": "Phụng sự từ trái tim • Giao thông xanh",
      "wordmarkStyle": "vinbus",
      "colors": {
        "primary": "#43B02A",
        "primaryDeep": "#2E8B1E",
        "dark": "#0C2D27",
        "accent": "#65D030",
        "surface": "#FFFFFF",
        "canvasTint": "#F4FBF5",
        "soft": "#E9F8EB",
        "border": "#BDE8C2",
        "mutedText": "#3E544E"
      },
      "visualPalettePrompt": "eco-vibrant VinBus emerald green (#43B02A), crisp clean white, soft mint highlights, and sleek charcoal slate accents"
    },
    "vinfast": {
      "id": "vinfast",
      "name": "VINFAST",
      "displayName": "VINFAST",
      "sector": "NHÀ MÁY",
      "contextFull": "Khu vực sản xuất & lắp ráp nhà máy VinFast",
      "defaultAudience": "Công nhân, kỹ sư và nhân sự vận hành nhà máy",
      "tagline": "An toàn sản xuất • Tiêu chuẩn công nghiệp toàn cầu",
      "wordmarkStyle": "vinfast",
      "colors": {
        "primary": "#1464F4",
        "primaryDeep": "#0D47B8",
        "dark": "#0A1628",
        "accent": "#38BDF8",
        "surface": "#FFFFFF",
        "canvasTint": "#F3F7FE",
        "soft": "#E6F0FF",
        "border": "#BFD6FE",
        "mutedText": "#3B4A63"
      },
      "visualPalettePrompt": "VinFast Future cobalt blue (#1464F4), deep architectural navy (#0A1628), brushed metallic silver, and crisp industrial white"
    },
    "vinhomes": {
      "id": "vinhomes",
      "name": "VINHOMES",
      "displayName": "VINHOMES",
      "sector": "HỒ BƠI",
      "contextFull": "Khu vực hồ bơi nội khu khu đô thị Vinhomes",
      "defaultAudience": "Cư dân, gia đình và khách sử dụng hồ bơi",
      "tagline": "Nơi hạnh phúc ngập tràn • Tiện ích chuẩn resort",
      "wordmarkStyle": "vinhomes",
      "colors": {
        "primary": "#162B75",
        "primaryDeep": "#0F1E54",
        "dark": "#101E4E",
        "accent": "#D49B1A",
        "surface": "#FFFFFF",
        "canvasTint": "#FBF9F3",
        "soft": "#F4EFE1",
        "border": "#E5D5AA",
        "mutedText": "#424B68"
      },
      "visualPalettePrompt": "Vinhomes imperial navy (#162B75), warm champagne gold (#D49B1A), sunlit limestone cream, and serene resort turquoise water"
    }
  },
  "briefs": [
    {
      "id": "vb-01",
      "code": "VB-01",
      "order": 1,
      "brandId": "vinbus",
      "input": {
        "brand": "VinBus",
        "rule": "Giữ trật tự khi đi xe buýt.",
        "audience": "Hành khách trên xe buýt điện VinBus",
        "context": "Khoang hành khách xe buýt"
      },
      "analysis": {
        "ruleType": "ETIQUETTE",
        "coreInsight": "Tạo không gian di chuyển yên tĩnh, văn minh cho mọi hành khách trên xe.",
        "headline": "GIỮ TRẬT TỰ TRÊN XE",
        "headlineWordCount": 5,
        "submessage": "Nói chuyện nhỏ nhẹ và sử dụng tai nghe để giữ không gian yên tĩnh khi đi xe buýt.",
        "iconKey": "quiet-bus",
        "visualVariables": {
          "HERO_SCENE_ACTION": "Two polite Vietnamese passengers seated comfortably inside a sleek modern electric bus cabin; one young passenger wearing clean minimalist wireless headphones peacefully reading a book while another relaxes serenely looking out a sunlit window, calm respectful posture",
          "VISUAL_RULE_CUE": "Soft translucent emerald-green concentric acoustic calm ripples gently fading near the headphones, signaling peaceful silence and civilized etiquette",
          "ENVIRONMENT_BACKDROP": "Sunlit minimalist modern electric bus interior with clean green-trimmed ergonomic seats, wide panoramic glass windows, spotless light floor"
        }
      },
      "visualAsset": "assets/visuals/01-vinbus-quiet.png",
      "posterOutput": "posters/vinbus/01-giu-trat-tu-tren-xe.png",
      "qualityScores": {
        "messageClarity": 9.6,
        "visualQuality": 9.5,
        "brandConsistency": 9.8,
        "accuracy": 10.0,
        "reusability": 10.0
      }
    },
    {
      "id": "vb-02",
      "code": "VB-02",
      "order": 2,
      "brandId": "vinbus",
      "input": {
        "brand": "VinBus",
        "rule": "Ưu tiên ghế cho người già, người khuyết tật, trẻ em và phụ nữ có thai.",
        "audience": "Toàn bộ hành khách trên xe buýt điện VinBus",
        "context": "Khu vực ghế ưu tiên trên xe buýt"
      },
      "analysis": {
        "ruleType": "ETIQUETTE",
        "coreInsight": "Chủ động nhường ghế ưu tiên cho 4 nhóm đối tượng cần được hỗ trợ.",
        "headline": "NHƯỜNG GHẾ ƯU TIÊN",
        "headlineWordCount": 4,
        "submessage": "Dành ghế ưu tiên cho người cao tuổi, người khuyết tật, trẻ em và phụ nữ có thai.",
        "iconKey": "priority-seat",
        "visualVariables": {
          "HERO_SCENE_ACTION": "Inside a bright modern electric bus cabin, a courteous young Vietnamese commuter warmly standing up and gesturing gracefully to offer a highlighted eco-green priority seat to a smiling pregnant woman and a gentle elderly grandmother holding a young child's hand",
          "VISUAL_RULE_CUE": "A subtle glowing warm emerald-green heart halo hovering softly above the highlighted ergonomic priority seat, conveying kindness and priority care immediately",
          "ENVIRONMENT_BACKDROP": "Bright minimalist modern electric bus interior with sleek vertical handrails, clean light-toned walls, and distinct emerald-green priority seat upholstery"
        }
      },
      "visualAsset": "assets/visuals/02-vinbus-priority-seat.png",
      "posterOutput": "posters/vinbus/02-nhuong-ghe-uu-tien.png",
      "qualityScores": {
        "messageClarity": 9.8,
        "visualQuality": 9.6,
        "brandConsistency": 9.8,
        "accuracy": 10.0,
        "reusability": 10.0
      }
    },
    {
      "id": "vb-03",
      "code": "VB-03",
      "order": 3,
      "brandId": "vinbus",
      "input": {
        "brand": "VinBus",
        "rule": "Không mang thực phẩm tươi sống có mùi lên xe buýt.",
        "audience": "Hành khách chuẩn bị lên xe và đang ngồi trên xe buýt",
        "context": "Cửa lên xuống & khoang hành khách xe buýt"
      },
      "analysis": {
        "ruleType": "PROHIBITION",
        "coreInsight": "Ngăn mùi thực phẩm tươi sống ảnh hưởng không khí sạch trong khoang kín.",
        "headline": "KHÔNG MANG THỰC PHẨM CÓ MÙI",
        "headlineWordCount": 6,
        "submessage": "Vui lòng không mang thực phẩm tươi sống, nặng mùi lên khoang xe buýt.",
        "iconKey": "no-smelly-food",
        "visualVariables": {
          "HERO_SCENE_ACTION": "Centered sculptural composition of a translucent shopping bag containing a fresh raw fish and a spiky durian fruit with stylized wavy aroma steam lines rising from it, placed in front of a clean modern electric bus doorway",
          "VISUAL_RULE_CUE": "A bold, sleek matte-crimson 3D geometric prohibition circle with diagonal slash framing cleanly over the smelly food bag so 'no strong-smelling raw food' is unmistakable in one second",
          "ENVIRONMENT_BACKDROP": "Clean sunlit modern electric bus entry aisle with eco-green grab poles and bright air-conditioned cabin depth softly blurred behind"
        }
      },
      "visualAsset": "assets/visuals/03-vinbus-no-smelly-food.png",
      "posterOutput": "posters/vinbus/03-khong-mang-thuc-pham-co-mui.png",
      "qualityScores": {
        "messageClarity": 9.9,
        "visualQuality": 9.5,
        "brandConsistency": 9.7,
        "accuracy": 10.0,
        "reusability": 10.0
      }
    },
    {
      "id": "vf-01",
      "code": "VF-01",
      "order": 4,
      "brandId": "vinfast",
      "input": {
        "brand": "VINFAST",
        "rule": "Bắt buộc đội mũ bảo hộ.",
        "audience": "Kỹ sư, công nhân và khách tham quan nhà máy VinFast",
        "context": "Lối vào xưởng và khu vực sản xuất nhà máy"
      },
      "analysis": {
        "ruleType": "MANDATORY",
        "coreInsight": "Bảo vệ an toàn vùng đầu tuyệt đối bằng mũ bảo hộ đạt chuẩn trong toàn xưởng.",
        "headline": "BẮT BUỘC ĐỘI MŨ BẢO HỘ",
        "headlineWordCount": 5,
        "submessage": "Luôn đội mũ bảo hộ đúng quy cách trong suốt thời gian làm việc tại nhà máy.",
        "iconKey": "hard-hat",
        "visualVariables": {
          "HERO_SCENE_ACTION": "Confident Vietnamese automotive manufacturing engineer shown in clean three-quarter upper-body framing, wearing a sleek high-visibility cobalt-blue and white industrial safety hard hat with securely fastened chin strap and clean protective eyewear, adjusting the brim with poised precision",
          "VISUAL_RULE_CUE": "Crisp luminous cobalt-blue protective aura ring framing the safety helmet cleanly to draw instant focus to mandatory head protection",
          "ENVIRONMENT_BACKDROP": "Ultra-clean modern high-tech electric vehicle factory assembly floor with minimalist white-and-silver robotic arms and cool cobalt architectural accent lighting softly out of focus"
        }
      },
      "visualAsset": "assets/visuals/04-vinfast-hard-hat.png",
      "posterOutput": "posters/vinfast/04-bat-buoc-doi-mu-bao-ho.png",
      "qualityScores": {
        "messageClarity": 9.9,
        "visualQuality": 9.7,
        "brandConsistency": 9.9,
        "accuracy": 10.0,
        "reusability": 10.0
      }
    },
    {
      "id": "vf-02",
      "code": "VF-02",
      "order": 5,
      "brandId": "vinfast",
      "input": {
        "brand": "VINFAST",
        "rule": "Không sử dụng điện thoại khi vận hành máy.",
        "audience": "Nhân viên vận hành dây chuyền và kỹ thuật viên nhà máy",
        "context": "Trạm điều khiển máy móc & dây chuyền sản xuất"
      },
      "analysis": {
        "ruleType": "PROHIBITION",
        "coreInsight": "Loại bỏ hoàn toàn sao nhãng từ điện thoại để tránh tai nạn khi vận hành thiết bị.",
        "headline": "KHÔNG DÙNG ĐIỆN THOẠI KHI VẬN HÀNH",
        "headlineWordCount": 7,
        "submessage": "Tập trung tuyệt đối và không sử dụng điện thoại trong lúc vận hành máy móc.",
        "iconKey": "no-phone",
        "visualVariables": {
          "HERO_SCENE_ACTION": "High-impact close-up composition inside a modern automated factory: a sleek smartphone floating prominently in front of an industrial CNC machine control console and precision robotic assembly arm",
          "VISUAL_RULE_CUE": "A sharp, bold matte-crimson 3D geometric prohibition circle with diagonal slash cutting decisively across the smartphone, immediately communicating zero phone usage during machine operation",
          "ENVIRONMENT_BACKDROP": "Spotless futuristic automotive manufacturing station with brushed aluminum machinery, deep navy panels, and cool cobalt-blue precision lighting"
        }
      },
      "visualAsset": "assets/visuals/05-vinfast-no-phone.png",
      "posterOutput": "posters/vinfast/05-khong-dung-dien-thoai-khi-van-hanh.png",
      "qualityScores": {
        "messageClarity": 9.8,
        "visualQuality": 9.7,
        "brandConsistency": 9.9,
        "accuracy": 10.0,
        "reusability": 10.0
      }
    },
    {
      "id": "vf-03",
      "code": "VF-03",
      "order": 6,
      "brandId": "vinfast",
      "input": {
        "brand": "VINFAST",
        "rule": "Không đi vào khu vực hạn chế.",
        "audience": "Nhân sự không có nhiệm vụ và khách tham quan nhà máy",
        "context": "Ranh giới khu vực kỹ thuật cao & dây chuyền robot"
      },
      "analysis": {
        "ruleType": "PROHIBITION",
        "coreInsight": "Ngăn người không có thẩm quyền bước vào vùng vận hành robot/kỹ thuật nguy hiểm.",
        "headline": "KHÔNG VÀO KHU VỰC HẠN CHẾ",
        "headlineWordCount": 6,
        "submessage": "Chỉ nhân sự được cấp phép mới được phép ra vào khu vực kỹ thuật hạn chế.",
        "iconKey": "restricted-area",
        "visualVariables": {
          "HERO_SCENE_ACTION": "Architectural perspective of a restricted high-tech robotic assembly bay sealed off by a clean industrial safety barrier arm, sleek access bollards, and crisp safety floor boundary line with an unauthorized stepping shoe silhouette halted cleanly before the boundary",
          "VISUAL_RULE_CUE": "A prominent sleek matte-crimson 3D no-entry disc and luminous red laser safety boundary bar blocking passage across the restricted bay threshold",
          "ENVIRONMENT_BACKDROP": "High-precision automated electric vehicle manufacturing bay with sleek silver robotic arms, deep navy structural columns, and cool cobalt-blue industrial illumination"
        }
      },
      "visualAsset": "assets/visuals/06-vinfast-restricted-area.png",
      "posterOutput": "posters/vinfast/06-khong-vao-khu-vuc-han-che.png",
      "qualityScores": {
        "messageClarity": 9.8,
        "visualQuality": 9.6,
        "brandConsistency": 9.8,
        "accuracy": 10.0,
        "reusability": 10.0
      }
    },
    {
      "id": "vh-01",
      "code": "VH-01",
      "order": 7,
      "brandId": "vinhomes",
      "input": {
        "brand": "VINHOMES",
        "rule": "Không chạy nhảy quanh hồ bơi.",
        "audience": "Cư dân, trẻ nhỏ và khách sử dụng hồ bơi Vinhomes",
        "context": "Lối đi và thành bể quanh khu vực hồ bơi"
      },
      "analysis": {
        "ruleType": "PROHIBITION",
        "coreInsight": "Phòng ngừa té ngã chấn thương trên bề mặt đá ướt quanh thành hồ bơi.",
        "headline": "KHÔNG CHẠY NHẢY QUANH HỒ BƠI",
        "headlineWordCount": 6,
        "submessage": "Đi bộ chậm và cẩn thận quanh hồ bơi để tránh trơn trượt trên sàn ướt.",
        "iconKey": "no-running",
        "visualVariables": {
          "HERO_SCENE_ACTION": "Minimalist sculptural figure in mid-sprint slipping slightly with water droplets splashing on glossy wet cream-limestone tiles right alongside a sparkling turquoise luxury swimming pool edge",
          "VISUAL_RULE_CUE": "A bold, refined matte-crimson 3D geometric prohibition circle with diagonal slash cleanly encircling the running figure to signal 'no running around the pool' instantaneously",
          "ENVIRONMENT_BACKDROP": "Sunlit upscale residential resort swimming pool deck with sparkling turquoise water, warm limestone stone pavers, navy-and-gold architectural loungers, and lush tropical foliage"
        }
      },
      "visualAsset": "assets/visuals/07-vinhomes-no-running.png",
      "posterOutput": "posters/vinhomes/07-khong-chay-nhay-quanh-ho-boi.png",
      "qualityScores": {
        "messageClarity": 9.9,
        "visualQuality": 9.7,
        "brandConsistency": 9.8,
        "accuracy": 10.0,
        "reusability": 10.0
      }
    },
    {
      "id": "vh-02",
      "code": "VH-02",
      "order": 8,
      "brandId": "vinhomes",
      "input": {
        "brand": "VINHOMES",
        "rule": "Trẻ em cần có người lớn giám sát.",
        "audience": "Phụ huynh và gia đình đưa trẻ em đến hồ bơi Vinhomes",
        "context": "Khu vực hồ bơi trẻ em & bể bơi nội khu"
      },
      "analysis": {
        "ruleType": "MANDATORY",
        "coreInsight": "Đảm bảo an toàn tuyệt đối cho trẻ dưới nước bằng sự đồng hành và quan sát trực tiếp của người lớn.",
        "headline": "TRẺ EM CẦN NGƯỜI LỚN GIÁM SÁT",
        "headlineWordCount": 7,
        "submessage": "Trẻ em khi vui chơi tại hồ bơi phải luôn có người lớn đi cùng và quan sát trực tiếp.",
        "iconKey": "adult-supervision",
        "visualVariables": {
          "HERO_SCENE_ACTION": "A warm, attentive Vietnamese parent in crisp resort attire kneeling close by the pool edge with watchful caring posture, holding the hand of a smiling young child wearing bright golden-yellow swimming arm floaties in shallow crystal-clear turquoise water",
          "VISUAL_RULE_CUE": "Soft golden-champagne sunlight halo and serene imperial-navy poolside accents reinforcing safe, attentive family supervision",
          "ENVIRONMENT_BACKDROP": "Elegant sunlit luxury residential swimming pool with tranquil shimmering turquoise water, warm travertine deck, tasteful navy umbrellas, and resort palm shadows"
        }
      },
      "visualAsset": "assets/visuals/08-vinhomes-supervision.png",
      "posterOutput": "posters/vinhomes/08-tre-em-can-nguoi-lon-giam-sat.png",
      "qualityScores": {
        "messageClarity": 9.8,
        "visualQuality": 9.8,
        "brandConsistency": 9.9,
        "accuracy": 10.0,
        "reusability": 10.0
      }
    },
    {
      "id": "vh-03",
      "code": "VH-03",
      "order": 9,
      "brandId": "vinhomes",
      "input": {
        "brand": "VINHOMES",
        "rule": "Không mang đồ thủy tinh xuống hồ.",
        "audience": "Cư dân và khách thư giãn tại khu vực hồ bơi Vinhomes",
        "context": "Thành hồ bơi & khu vực ghế nghỉ ven hồ"
      },
      "analysis": {
        "ruleType": "PROHIBITION",
        "coreInsight": "Ngăn nguy cơ vỡ thủy tinh trong nước và trên sàn đi chân trần gây thương tích.",
        "headline": "KHÔNG MANG ĐỒ THỦY TINH XUỐNG HỒ",
        "headlineWordCount": 7,
        "submessage": "Tuyệt đối không mang ly, chai lọ thủy tinh vào khu vực hồ bơi để đảm bảo an toàn.",
        "iconKey": "no-glass",
        "visualVariables": {
          "HERO_SCENE_ACTION": "Centered sculptural composition of a crystal-clear glass bottle and stemmed drinking glass resting precariously on wet limestone poolside coping right beside shimmering turquoise swimming pool water",
          "VISUAL_RULE_CUE": "A crisp, bold matte-crimson 3D geometric prohibition circle with diagonal slash cleanly framing over the glass bottle and glass cup so 'no glassware at the pool' reads instantly in one second",
          "ENVIRONMENT_BACKDROP": "Sunlit luxury residential pool deck with clear sparkling turquoise pool water, warm beige stone edging, subtle imperial-navy and champagne-gold poolside cabanas softly blurred"
        }
      },
      "visualAsset": "assets/visuals/09-vinhomes-no-glass.png",
      "posterOutput": "posters/vinhomes/09-khong-mang-do-thuy-tinh-xuong-ho.png",
      "qualityScores": {
        "messageClarity": 9.9,
        "visualQuality": 9.7,
        "brandConsistency": 9.8,
        "accuracy": 10.0,
        "reusability": 10.0
      }
    }
  ]
};
