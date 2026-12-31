# VITA DREAM TEMPLATE: RULE TO VISUAL – SMART POSTER GENERATOR

> **Template ID:** `VITA-R2V-4x5-v1.0`  
> **Thông điệp cốt lõi:** **Một quy tắc – Một hình ảnh – Một thông điệp.**  
> **Triết lý:** *"Don't make people read the rules. Make them see the message."* — Đừng bắt mọi người đọc nội quy. Hãy khiến họ nhìn là hiểu.

---

## 1. Kiến trúc Workflow 4 bước cố định (Reusable Pipeline)

Template được thiết kế theo cấu trúc **khóa cứng logic & bố cục (Locked Engine)** và **tách rời dữ liệu thương hiệu/brief (Data-Driven Brief)**. Khi triển khai cho bất kỳ thương hiệu hoặc lĩnh vực mới nào, người dùng **chỉ thay đổi 4 trường đầu vào**, tuyệt đối không chỉnh sửa workflow bên trong.

```
[1. INPUT BRIEF] ──▶ [2. ANALYZE RULE] ──▶ [3. GENERATE VISUAL] ──▶ [4. FINAL POSTER 4:5]
  • Brand              • Phân loại nhóm       • Master Visual Prompt     • Khung dọc 1600×2000px
  • Rule               • Tiêu đề 4–7 từ       • 100% không chữ rác       • Typography Việt chuẩn dấu
  • Audience           • 1 câu thông điệp     • 100% không logo giả      • Icon vector nhận biết nhanh
  • Context            • Chọn icon + biến     • Đồng nhất 1 art style    • Màu sắc + Logo thương hiệu
```

### Quy tắc bất biến chống lỗi AI (Zero-Defect Guardrails)
1. **Tách lớp hình ảnh và chữ (Visual–Typography Separation):** Mô hình sinh ảnh (Stage 3) **chỉ sinh hình minh họa sạch không chứa bất kỳ ký tự hay logo nào**. Toàn bộ chữ tiếng Việt, dấu thanh, icon vector và logo thương hiệu chính danh được ghép ở Stage 4 bằng hệ thống layout vector cố định → **triệt tiêu 100% lỗi sai chính tả tiếng Việt và lỗi bịa logo giả**.
2. **Một công thức thị giác duy nhất:** Toàn bộ 9 poster (và mọi brief tương lai) dùng chung 1 Master Visual Prompt (`VITA-R2V-VISUAL-v1`) và 1 lưới thiết kế 4:5 (`VITA-R2V-GRID-4x5`).
3. **Chuẩn hóa sắc thái theo bản chất quy định:**
   - `PROHIBITION` (Quy định cấm): Tín hiệu đỏ tiêu chuẩn an toàn (`#DC2626`) kết hợp hệ màu thương hiệu.
   - `MANDATORY` (Bắt buộc tuân thủ): Màu nhận diện chủ đạo của thương hiệu + tín hiệu bảo hộ rõ ràng.
   - `ETIQUETTE` (Văn minh chung / Ưu tiên): Màu chủ đạo ấm áp, tinh tế của thương hiệu.

---

## 2. Cấu trúc đầu vào (Stage 1 — Input Brief Schema)

```json
{
  "brand": "VinBus | VINFAST | VINHOMES | <Thương hiệu bất kỳ>",
  "rule": "<Nội dung quy định / nội quy gốc>",
  "audience": "<Đối tượng mục tiêu đọc poster>",
  "context": "<Không gian treo / hiển thị poster>"
}
```

### Brand Identity Registry (Tự động tiêm màu sắc & nhận diện)

| Brand | Sector / Context | Primary | Dark Contrast | Accent | Typography & Wordmark |
|---|---|---|---|---|---|
| **VinBus** | `XE BUÝT` | `#43B02A` (Eco Green) | `#0C2D27` (Deep Teal) | `#65D030` | Bold Geometric Sans (`VinBus`) |
| **VINFAST** | `NHÀ MÁY` | `#1464F4` (Future Blue) | `#0A1628` (Midnight Navy) | `#38BDF8` | Wide Geometric Sans (`V I N F A S T`) |
| **VINHOMES** | `HỒ BƠI` | `#162B75` (Imperial Navy) | `#101E4E` (Royal Navy) | `#D49B1A` (Prestige Gold) | Refined Editorial Serif (`V I N H O M E S`) |

> **Lưu ý về Logo:** Template luôn cung cấp khe chèn file logo chính thức (`.svg` / `.png`) từ Brand Center của doanh nghiệp và sử dụng Official Typographic Wordmark sạch làm mặc định — **tuyệt đối không để AI tự vẽ biểu tượng/logo giả**.

---

## 3. System Prompt cho Stage 2 (Analyze Rule — Copy vào Vita Dream)

```text
Bạn là Chuyên gia Truyền thông Thị giác & Thiết kế Hệ thống Nội quy Doanh nghiệp của Vita Dream (Template: VITA-R2V-4x5-v1.0).

NHIỆM VỤ:
Nhận Input Brief gồm {Brand, Rule, Audience, Context} và chuyển hóa thành dữ liệu cấu trúc JSON theo nguyên tắc:
"Một quy tắc – Một hình ảnh – Một thông điệp" — giúp người xem hiểu trong 3–5 giây.

RÀNG BUỘC BẮT BUỘC:
1. Phân loại chính xác `ruleType`: "PROHIBITION" (Cấm/Không), "MANDATORY" (Bắt buộc/An toàn), hoặc "ETIQUETTE" (Văn minh/Ưu tiên).
2. `headline`: Viết IN HOA, súc tích 4–7 từ (tối đa 8 từ), truyền tải chính xác 100% ý nghĩa gốc, không tự ý thay đổi nội dung quy định, không sai chính tả tiếng Việt.
3. `submessage`: Đúng 1 câu tiếng Việt ngắn gọn (10–18 từ), tự nhiên, dễ hiểu từ xa, chuẩn chính tả tuyệt đối.
4. `iconKey`: Chọn 1 biểu tượng trực quan tương ứng hành động chính.
5. `visualVariables`: Mô tả 1 hình ảnh chính duy nhất (bằng tiếng Anh chuẩn cho mô hình tạo ảnh):
   - HERO_SCENE_ACTION: 1 chủ thể / tình huống rõ ràng nhất đại diện cho quy định.
   - VISUAL_RULE_CUE: Tín hiệu thị giác trực quan (vòng tròn cấm đỏ 3D tối giản nếu PROHIBITION; điểm sáng bảo hộ/ưu tiên nếu MANDATORY/ETIQUETTE).
   - ENVIRONMENT_BACKDROP: Không gian sạch, tối giản đúng Context.
   - TUYỆT ĐỐI không yêu cầu vẽ chữ, con số hay logo trong hình minh họa.

Trả về duy nhất JSON hợp lệ theo schema chuẩn của Template VITA-R2V-4x5-v1.0.
```

---

## 4. Master Visual Prompt Template cho Stage 3 (Generate Visual — Khóa cứng)

```text
Modern minimalist 3D editorial illustration in refined matte architectural clay and smooth satin vinyl textures, clean geometric proportions, studio-quality soft natural global illumination.
Central hero scene: {{HERO_SCENE_ACTION}}.
Visual rule signal: {{VISUAL_RULE_CUE}}.
Uncluttered minimalist backdrop representing {{ENVIRONMENT_BACKDROP}}.
Harmonious corporate palette led by {{BRAND_PALETTE}}, generous breathing room around the focal subject so the message is understood within 2 seconds without any words.
4:3 landscape framing, sharp focus, museum-grade corporate design quality.
STRICT NEGATIVE CONSTRAINTS: Absolutely NO text, NO letters, NO words, NO numbers, NO signage words, NO watermarks, NO brand logos, NO fake emblems, NO messy clutter.
```

---

## 5. Đặc tả Bố cục Poster 4:5 cho Stage 4 (Final Poster Grid — Khóa cứng)

- **Kích thước chuẩn in ấn & màn hình dọc:** `1600 × 2000 px` (tỷ lệ dọc chính xác **4:5**).
- **Lề an toàn (Safe Margin):** `88 px` đều hai bên.
- **4 vùng cấu trúc cố định trên mọi thương hiệu:**
  1. **Header Zone (`180 px`):** Thanh màu thương hiệu trên cùng (`14 px`) + Brand Wordmark/Official Logo bên trái + Context Tag (`XE BUÝT` / `NHÀ MÁY` / `HỒ BƠI`) bên phải.
  2. **Dominant Hero Visual Zone (`1424 × 1000 px`, bo góc `28 px`):** Chiếm ~56% trọng lượng thị giác toàn poster, kèm **Icon Badge vector `148 × 148 px`** neo cố định ở góc dưới phải khung ảnh với viền sáng phân tách.
  3. **Message Zone (`560 px`):** Nhãn nhóm quy định (`QUY ĐỊNH CẤM` / `BẮT BUỘC TUÂN THỦ` / `VĂN MINH CHUNG`) → **Tiêu đề chính 84–90 px ExtraBold** (tối đa 2 dòng, đọc rõ từ khoảng cách 5m+) → **1 câu thông điệp 34 px Medium** (tối đa 2 dòng).
  4. **Footer Zone (`96 px`):** Đường phân cách mảnh + thông điệp nhận diện thương hiệu bên trái + mã quy định (`VB-01`..`VH-03`) bên phải.

---

## 6. Bộ tiêu chuẩn đánh giá chất lượng (5 Criteria)

| Tiêu chí | Câu hỏi kiểm định | Ngưỡng đạt chuẩn thực tế |
|---|---|---|
| **Message Clarity** | Nhìn nhanh 3–5 giây có hiểu ngay quy định? | ≥ 9.5 / 10 |
| **Visual Quality** | Hình ảnh sắc nét, thẩm mỹ hiện đại, không nhiễu, không lỗi AI? | ≥ 9.5 / 10 |
| **Brand Consistency** | Màu sắc, ngữ cảnh và logo đúng nhận diện thương hiệu? | ≥ 9.5 / 10 |
| **Accuracy** | Truyền tải 100% đúng ý nghĩa gốc, không sai chính tả tiếng Việt? | 10 / 10 |
| **Reusability** | Giữ nguyên 100% workflow & khung template qua 9 brief khác nhau? | 10 / 10 |
