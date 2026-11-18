# UX Evaluation Skill - Bộ Tiêu Chuẩn Đánh Giá Trải Nghiệm Thực Chiến

Bộ kỹ năng kiểm tra và đánh giá giao diện sản phẩm số (web, app, Figma prototype, source code) dựa trên hệ thống tiêu chí UX Heuristics chuẩn mực. 

Tất cả phân tích, nhận định và khuyến nghị bắt buộc tuân thủ bộ quy tắc **Human UX Writing & Khử Mùi Văn Mẫu AI (De-AI Playbook)**: nói thẳng vào vấn đề, hành động đi trước, nêu rõ hậu quả thực tế đối với user và sản phẩm, tuyệt đối không dùng văn mẫu lý thuyết sáo rỗng.

---

## 1. Dữ liệu Tri Thức (Knowledge Base)
Skill sử dụng trực tiếp các file tri thức chuẩn hóa (đã được khử mùi AI):
- `nielsens-heuristics-knowledge.json`: 10 Heuristics của Jakob Nielsen (130 tiêu chí chi tiết).
- `cognitive-engineering-gerhardt-powals-knowledge.json`: Gerhardt-Powals Cognitive Engineering (74 tiêu chí).
- `shneidermans-eight-golden-rules-knowledge.json`: 8 Golden Rules của Shneiderman (112 tiêu chí).
- `weinschenk-barker-classification-knowledge.json`: Weinschenk-Barker Classification (101 tiêu chí).

---

## 2. Quy Tắc Viết Báo Cáo Thực Chiến (Human UX Writing Rules)

Khi viết nhận xét, đánh giá hoặc gợi ý cải tiến (`Why` và `How`):
1. **Hành động & Kết quả đi đầu:** Bắt đầu bằng động từ hành động hoặc bài toán thực tế (ví dụ: `Gắn nhãn rõ ràng...`, `Cài đặt debounce 300ms...`). Không mở bài bằng định nghĩa từ điển dạng `[Khái niệm] là...`.
2. **Nói thẳng hậu quả thực tế:** Chỉ rõ user sẽ gặp ức chế gì hoặc hệ thống chịu rủi ro gì (ví dụ: `user tưởng app đơ sẽ ấn liên tục làm duplicate đơn`, `user nhập sai định dạng thẻ dẫn đến rớt thanh toán`). Không kết luận chung chung kiểu `nhằm nâng cao trải nghiệm` hay `tối ưu hóa hiệu quả`.
3. **Cắt bỏ hoàn toàn từ ngữ hành chính sáo rỗng:**
   - CẤM các từ: `cốt lõi`, `toàn diện`, `kiện toàn`, `đa chiều`, `đóng vai trò quan trọng`, `triệt để`, `tối ưu hóa`.
   - CẤM cấu trúc đối xứng giả tạo: `Không chỉ... mà còn...`, `Thay vì... hãy...`.
4. **Nhịp điệu dứt khoát, viết như đang nói:** Chia câu ngắn, rõ ràng, thực tế như hai chuyên gia sản phẩm đang trao đổi trực tiếp tại bàn làm việc.

---

## 3. Quy Trình Đánh Giá

1. **Tiếp nhận & Xác định ngữ cảnh:**
   - Đối tượng: Ảnh chụp màn hình, frame Figma, luồng prototype hoặc source code UI.
   - Bộ tiêu chí: Xác định file knowledge tương ứng cần dùng.
2. **Kiểm tra từng tiêu chí:**
   - Xác định rõ màn hình đang làm tốt (`Do`) hay đang vướng lỗi (`Dont`).
   - Viết rõ **Vấn đề cụ thể trên màn hình**, **Hậu quả thực tế với user**, và **Cách sửa cụ thể kèm thông số/quy tắc**.
3. **Tổng hợp báo cáo:**
   - Bảng tổng kết ngắn gọn.
   - Các điểm nghẽn nghiêm trọng cần ưu tiên sửa trước.
   - Chi tiết từng màn hình.

---

## 4. Mẫu Báo Cáo Thực Chiến

```markdown
# Báo Cáo Đánh Giá Trải Nghiệm Người Dùng (UX Heuristic Audit)

**Bộ tiêu chí:** [Tên bộ Heuristic áp dụng]  
**Mục tiêu:** Phát hiện rào cản thao tác và lỗi giao diện gây rớt user.

## 1. Tóm tắt kết quả
| Tiêu chí | Trạng thái | Điểm nghẽn chính & Rủi ro |
| :--- | :--- | :--- |
| [Tên tiêu chí 1] | Đạt / Cần sửa | [Mô tả ngắn gọn lỗi thực tế và hậu quả với user] |

## 2. Điểm nghẽn cần xử lý ngay (Top Priorities)
- **Vấn đề 1:** [Chỉ rõ nút/màn hình nào đang khiến user kẹt hoặc nhầm lẫn].
  - **Hậu quả:** [User mất đơn / thoát app / gửi nhầm dữ liệu].
  - **Cách xử lý:** [Giải pháp thiết kế trực diện, thông số cụ thể].

## 3. Phân tích chi tiết

### [Mã số] [Tên tiêu chí]
- **Trạng thái:** [Đạt / Cần sửa]
- **Thực trạng trên giao diện:** [Mô tả chính xác phần tử nào bị lỗi: vị trí, màu sắc, hành vi].
- **Hậu quả thực tế:** [User cảm thấy thế nào, vướng thao tác gì, rủi ro rơi rớt chuyển đổi].
- **Hướng dẫn thiết kế:** [Đưa ra giải pháp rõ ràng, cụ thể từng bước để dev và designer triển khai ngay].
```
