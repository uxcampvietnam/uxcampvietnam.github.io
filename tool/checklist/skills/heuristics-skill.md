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
2. **Nói thẳng hậu quả thực tế:** Chỉ rõ user sẽ gặp ức chế gì hoặc hệ thống chịu rủi ro gì (ví dụ: `user tưởng app đơ sẽ ấn liên tục làm duplicate đơn`, `user nhập sai định dạng thẻ dẫn đến rớt thanh toán`). Không kết luận chung chung kiểu `nhằm nâng cao trải nghiệm`.
3. **Cắt bỏ hoàn toàn từ ngữ hành chính sáo rỗng:**
   - CẤM các từ: `cốt lõi`, `toàn diện`, `kiện toàn`, `đa chiều`, `đóng vai trò quan trọng`, `triệt để`, `tối ưu hóa`.
   - CẤM cấu trúc đối xứng giả tạo: `Không chỉ... mà còn...`, `Thay vì... hãy...`.
4. **Nhịp điệu dứt khoát, viết như đang nói:** Chia câu ngắn, rõ ràng, thực tế như hai chuyên gia sản phẩm đang trao đổi trực tiếp tại bàn làm việc.

---

## 3. Dẫn Chứng Thực Chiến Tối Ưu Tỷ Lệ Chuyển Đổi (CRO Case Study Insights)

Khi đánh giá và đề xuất giải pháp, hãy đối chiếu với các bài học thực chứng đã được kiểm nghiệm A/B testing:

1. **Giảm lo âu cam kết trên nút CTA (Low-commitment CTA - Case Direct Energy):**
   - *Vấn đề:* Dùng nút "Đặt hàng ngay" (Order Now) hoặc "Thanh toán" khi khách chỉ đang ở bước so sánh gói dịch vụ sẽ kích hoạt nỗi sợ bị trừ tiền ngay.
   - *Khuyến nghị:* Đổi thành "Chọn gói cước" (Select Plan) kèm ghi chú "Xem lại hợp đồng ở bước sau" giúp giải tỏa tâm lý và tăng tỷ lệ click vào funnel.

2. **Cắt bỏ Interstitial cản đường (Seamless Journey - Case Thortful):**
   - *Vấn đề:* Chèn pop-up xem nhanh hoặc modal trung gian giữa trang danh mục (PLP) và trang sản phẩm (PDP) làm đứt mạch mua sắm.
   - *Khuyến nghị:* Đưa khách hàng đi thẳng từ PLP sang PDP, cắt bỏ hoàn toàn modal trung gian giúp tăng ngay 25% doanh số mobile và 30% desktop.

3. **Thay bảng size bằng công cụ hỏi vóc dáng tự nhiên (Fit Finder - Case T.M. Lewin):**
   - *Vấn đề:* Bắt khách hàng tự đo các thông số cm chi tiết (vòng nách, bắp tay) gây quá tải nhận thức và tăng tỷ lệ trả hàng.
   - *Khuyến nghị:* Dùng công cụ 3 bước hỏi chiều cao, cân nặng, form dáng mong muốn để gợi ý size chuẩn theo vóc dáng đời thường.

4. **Đồng hồ đếm ngược giao hàng thời gian thực (Cut-off Countdown - Case Buyagift & Clarks):**
   - *Vấn đề:* Mơ hồ về thời gian nhận hàng khiến khách hàng trì hoãn quyết định mua.
   - *Khuyến nghị:* Tích hợp đồng hồ đếm ngược: "Đặt trong 1h 24m để nhận hàng vào ngày mai", giúp tạo động lực hành động tức thì (tạo thêm £2.8M doanh thu cho Clarks).

5. **Linh hoạt chu kỳ đăng ký định kỳ (Subscription Flexibility - Case Dollar Shave Club):**
   - *Vấn đề:* Ép khách hàng cam kết tự động trừ tiền hàng tháng mà không có đường lui làm tỷ lệ bỏ giỏ tăng cao.
   - *Khuyến nghị:* Cho phép chọn chu kỳ nhận hàng (mỗi 1, 2 hoặc 3 tháng) và cung cấp nút "Tạm dừng đợt này" (Skip) hoặc hủy gói 1-click trong trang cá nhân.

6. **Tối giản màn hình thanh toán, tránh nhồi nhét Social Proof (Distraction-free Checkout - Case The Motley Fool):**
   - *Vấn đề:* Nhồi nhét review, quote, banner quảng cáo ngay tại màn hình nhập số thẻ tín dụng làm phân tán sự tập trung và dấy lên nghi ngờ.
   - *Khuyến nghị:* Ẩn toàn bộ header, footer và nội dung gây xao nhãng; chỉ giữ form điền thẻ tinh gọn và biểu tượng bảo mật SSL uy tín.

7. **Bộ công cụ chọn giải pháp thay vì phơi bày danh mục kỹ thuật (Guided Selector Wizard - Case weBoost & Kaplan):**
   - *Vấn đề:* Khách hàng phổ thông không hiểu các mã SKU và thông số kỹ thuật (dBm, MHz, mã môn học).
   - *Khuyến nghị:* Chia nhỏ thành bộ câu hỏi định hướng theo mục đích sử dụng (Nhà riêng, Xe hơi, hay Tòa nhà) giúp tỷ lệ chuyển đổi tăng hơn 100%.

8. **Tách bạch dịch vụ gia tăng thành bước minh bạch (Service Transparency - Case Whirlpool):**
   - *Vấn đề:* Tự động tick thêm phụ phí bảo hiểm/lắp đặt hoặc giấu kín phí dịch vụ khiến khách hàng bức xúc.
   - *Khuyến nghị:* Thiết kế bước chọn dịch vụ (lắp đặt, thu gom thiết bị cũ) với checkbox rõ ràng, minh bạch chi phí từng món.

9. **Thanh đo hạn mức sử dụng tài nguyên minh bạch (Usage Quota Visibility - Case Wistia):**
   - *Vấn đề:* Người dùng bản miễn phí hoặc freemium không biết mình còn bao nhiêu dung lượng, sợ bị phạt phí phát sinh.
   - *Khuyến nghị:* Hiển thị thanh tiến trình dung lượng (ví dụ: "Đã dùng 2/3 video") ngay dưới tiêu đề Dashboard, báo trước khi chạm mốc 80% để nâng cấp tự nhiên.

10. **Kiểm tra tồn kho cửa hàng trực tiếp theo khu vực (Click & Collect Live Stock - Case Clarks):**
    - *Vấn đề:* Khách hàng muốn ghé shop thử giày nhưng sợ đến nơi hết size.
    - *Khuyến nghị:* Tích hợp ô nhập mã bưu chính hoặc định vị GPS để hiện ngay: "🟢 Còn sẵn size 41 tại cửa hàng gần bạn nhất", kèm nút giữ hàng 24h miễn phí.

11. **Bổ sung dấu hiệu nhận biết cảm ứng trên Kiosk (Touch Affordance - Case Tommy Hilfiger):**
    - *Vấn đề:* Màn hình tra cứu tại cửa hàng nhìn phẳng lì như biển quảng cáo giấy, khách không biết có thể chạm vào.
    - *Khuyến nghị:* Bổ sung icon bàn tay chạm, hiệu ứng gợn sóng nhịp thở và câu kêu gọi trực diện: "👉 Chạm vào đây để tra cứu size và màu sắc còn hàng".

12. **Tâm thư chân thành thay vì paywall cứng chặn độc giả (Transparent Appeal - Case The Guardian):**
    - *Vấn đề:* Popup khóa nội dung kiểu mệnh lệnh hành chính khiến độc giả bức xúc bỏ đi.
    - *Khuyến nghị:* Dùng thông điệp chân thành từ ban biên tập cuối bài báo giải thích lý do tài chính, kèm 3 nút mức đóng góp tự nguyện (£5, £10, £20).

13. **Ngăn kéo giỏ hàng trượt mua nhanh 1-click (Slide-out Cart Upsell - Case Dollar Shave Club):**
    - *Vấn đề:* Muốn mua thêm một tuýp kem cạo râu nhỏ mà phải quay lại trang sản phẩm rồi tải lại trang làm đứt mạch mua sắm.
    - *Khuyến nghị:* Thiết kế giỏ hàng trượt (Slide-out Drawer) cho phép bấm "+ Thêm nhanh" sản phẩm phụ trợ trực tiếp vào giỏ mà không cần reload trang.

14. **Tối giản điều hướng theo đòn bẩy Usability (Usability Lever - Case EQ Bank):**
    - *Vấn đề:* Nhồi nhét hàng loạt thuật ngữ tài chính hàn lâm lên thanh điều hướng làm khách hàng bối rối.
    - *Khuyến nghị:* Rút gọn thanh Quicklinks từ 8 mục rườm rà xuống còn 4 tác vụ then chốt (Chuyển tiền, Mở sổ tiết kiệm, Nạp tiền, Thanh toán) bằng các động từ hành động trực tiếp.

15. **Neo giá sẵn 3 mức đóng góp từ thiện (Price Anchoring - Case Heifer International):**
    - *Vấn đề:* Để ô nhập số tiền trống trơn khiến người dùng ngập ngừng không biết nên ủng hộ bao nhiêu.
    - *Khuyến nghị:* Neo sẵn 3 mức tiền ($20, $50, $100) gắn liền với kết quả thực tế ($20 = 1 đàn gà giống) và chọn sẵn mức ở giữa.

16. **Gợi ý mua kèm sau khi đơn hàng chính đã được lưu an toàn (In-order Upsell - Case Gousto):**
    - *Vấn đề:* Quảng cáo sản phẩm phụ trợ giữa luồng chọn món chính làm người dùng mất tập trung và dễ bỏ dở giỏ hàng.
    - *Khuyến nghị:* Đặt màn hình chọn đồ uống/tráng miệng ngay sau khi đơn hàng chính đã lưu thành công, tăng 20% doanh số sản phẩm bổ trợ mà không ảnh hưởng luồng chính.

17. **Chia nhỏ biểu mẫu mở tài khoản 18 trường thành cụm logic (Chunking Forms - Case Scout24 & EQ Bank):**
    - *Vấn đề:* Bắt người dùng điền liền tù tì 18 ô trên một màn hình duy nhất gây nản lòng và bỏ dở giữa chừng.
    - *Khuyến nghị:* Chia thành 3 bước ngắn gọn (Tài khoản -> Thông tin cá nhân -> Xác thực), ẩn các câu hỏi khảo sát phụ sang màn hình sau khi đã kích hoạt.

18. **Bài test trắc nghiệm năng lực giải tỏa nghi ngại học viên (Qualification Quiz - Case Precision Nutrition):**
    - *Vấn đề:* Khách hàng tự ti không biết mình có đủ trình độ theo học khóa chuyên môn hay không.
    - *Khuyến nghị:* Cung cấp bài trắc nghiệm 2 phút giúp học viên tự kiểm tra năng lực trước khi xem bảng giá, xóa bỏ rào cản tâm lý e ngại.

---

## 4. Quy Trình Đánh Giá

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

## 5. Mẫu Báo Cáo Thực Chiến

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
