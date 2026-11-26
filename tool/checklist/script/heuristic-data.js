// --- DỮ LIỆU 4 BỘ CHECKLIST HEURISTIC (ĐÃ DỊCH & LÀM GIÀU TỪ CRO CASE STUDIES) ---
const HEURISTIC_DATA = {
  "nielsen": {
    "title": "Nielsen's Heuristics",
    "categories": [
      {
        "id": 1,
        "name": "Visibility of system status",
        "criteria": [
          {
            "id": 1,
            "title": "Nếu hệ thống load lâu (trên 3s), cần hiển thị loader để user biết",
            "desc": "",
            "why": "Nếu bấm nút mà màn hình đứng im quá 1-2 giây, user sẽ nghĩ app bị đơ hoặc nút chưa ăn rồi bấm liên tục, dễ gây duplicate request hoặc gián đoạn luồng.",
            "how": [
              "Chuyển nút sang trạng thái loading (spinner xoay hoặc đổi text thành 'Đang xử lý...') ngay khi user vừa bấm.",
              "Vô hiệu hóa tạm thời (disable) nút chính trong lúc chờ phản hồi từ server để chống spam click.",
              "Dùng skeleton loading thay vì màn hình trắng xóa đối với các khối danh sách dữ liệu."
            ],
            "do": "Nút 'Thanh toán' đổi sang xoay spinner nhẹ kèm chữ 'Đang kết nối cổng thanh toán...' và mờ đi không cho bấm tiếp.",
            "dont": "User bấm nút xong giao diện đứng đơ không có bất kỳ phản hồi trực quan nào trong suốt 3-4 giây."
          },
          {
            "id": 2,
            "title": "Nếu loading dài (trên 15s) thì hệ thống phải báo tiến độ load, thời gian còn lại cho user.",
            "desc": "",
            "why": "Chờ đợi trên 10-15 giây mà chỉ nhìn con xoay vô tận sẽ khiến user mất kiên nhẫn và tắt tab hoặc thoát app, làm hỏng toàn bộ phiên làm việc.",
            "how": [
              "Dùng thanh tiến trình có chỉ số % cụ thể hoặc ghi rõ thời gian ước tính còn lại.",
              "Liệt kê từng bước đang chạy (ví dụ: 'Đang nén file... 40%' -> 'Đang tải lên cloud... 80%').",
              "Cung cấp tùy chọn xử lý nền hoặc nhận thông báo qua email/notif nếu tác vụ kéo dài quá vài phút."
            ],
            "do": "Thanh tiến trình: 'Đang render video... 65% (còn khoảng 25 giây). Bạn có thể thu nhỏ cửa sổ này để làm việc khác'.",
            "dont": "Hiện spinner xoay vòng vô tận kèm dòng chữ mơ hồ 'Vui lòng chờ trong giây lát...' suốt cả phút."
          },
          {
            "id": 3,
            "title": "User cần biết mình đang ở đâu trên toàn hệ thống (ở đâu trên màn hình, màn nào, sitemap...).",
            "desc": "",
            "why": "Lạc trong các tầng menu sâu làm user hoang mang, không biết quay lại chỗ cũ bằng cách nào và dễ bỏ dở tác vụ.",
            "how": [
              "Highlight rõ ràng tab/menu hiện tại trên thanh điều hướng chính.",
              "Đặt tiêu đề trang (H1) chuẩn xác, ngắn gọn và đồng nhất với tên mục vừa click.",
              "Hiển thị chỉ báo bước (step indicator 2/4) với các luồng nhiều màn hình như thanh toán hay onboarding."
            ],
            "do": "Menu bên trái đổi màu nền mục 'Quản lý đơn hàng' thành màu active, tiêu đề trên cùng ghi rõ 'Đơn hàng chờ duyệt'.",
            "dont": "Vào sâu 3 tầng menu con nhưng thanh sidebar bên trái vẫn không highlight mục nào, tiêu đề trang vẫn để chữ chung chung 'Dashboard'."
          },
          {
            "id": 4,
            "title": "Khi di chuyển qua lại giữa nhiều màn hình, dùng label ngữ cảnh, menu map hoặc marker/breadcrumbs để user định hướng.",
            "desc": "",
            "why": "User thường nhảy vào các trang sâu thông qua search hoặc link chia sẻ. Thiếu breadcrumbs sẽ khiến họ không hiểu cấu trúc phân cấp và khó quay lại trang cha.",
            "how": [
              "Đặt đường dẫn breadcrumbs ngay dưới header chính với định dạng có thể click được vào các cấp cha.",
              "Giữ nút Back luôn trỏ đúng về cấp cha theo logic phân cấp thay vì phụ thuộc cứng vào lịch sử duyệt web ngẫu nhiên.",
              "Dùng dấu phân cách rõ ràng (/, ») và cho cấp cuối cùng (trang hiện tại) ở trạng thái text tĩnh."
            ],
            "do": "Breadcrumbs: Cài đặt » Phân quyền nhân viên » Chỉnh sửa vai trò (có thể bấm thẳng vào 'Phân quyền nhân viên' để quay lại).",
            "dont": "Chỉ có mỗi nút mũi tên quay lại mà không nói rõ bấm vào sẽ đưa user về màn hình cụ thể nào."
          },
          {
            "id": 5,
            "title": "Thông báo rõ cho user khi chuyển hướng màn hình hoặc thay đổi luồng đi (journey) để giữ mạch liền mạch.",
            "desc": "",
            "why": "Bị nhảy màn hình đột ngột hoặc tự động mở tab mới mà không báo trước làm đứt gãy mạch thao tác và khiến user tưởng app bị lỗi hoặc bị dính mã độc.",
            "how": [
              "Thêm icon mở tab mới (external-link icon) hoặc label phụ 'Mở trang ngoài' trên các nút chuyển luồng.",
              "Hiển thị popup hoặc banner báo trước nếu hệ thống chuẩn bị đưa user sang cổng dịch vụ bên thứ ba.",
              "Giữ lại dữ liệu nháp của màn hình cũ để khi user quay lại không bị mất công nhập lại."
            ],
            "do": "Nút 'Thanh toán qua ví MoMo (chuyển sang app MoMo)' kèm icon mở liên kết ngoài.",
            "dont": "Bấm vào link đối tác thì trang web tự động chuyển hướng ngay lập tức mà không có bất kỳ dấu hiệu báo trước nào."
          },
          {
            "id": 6,
            "title": "Hiển thị thông báo rõ ràng khi hoàn thành task thành công.",
            "desc": "",
            "why": "Khi hoàn thành một hành động (đặt hàng, quyên góp), nếu không có xác nhận rõ ràng về kết quả đạt được, user sẽ cảm thấy hụt hẫng và không gắn bó tiếp với sản phẩm.",
            "how": [
              "Hiển thị màn hình cảm ơn (Thank You page) kèm tóm tắt chi tiết những gì vừa hoàn tất.",
              "Bài học Unicef: Tích hợp thanh tiến trình mục tiêu theo tuần ('Đã đạt 78% mục tiêu cứu trợ tuần này') ngay sau khi đóng góp, kích thích cảm giác cùng tạo ra tác động xã hội.",
              "Cung cấp ngay mã theo dõi đơn hàng và thời gian dự kiến giao đến tận tay."
            ],
            "do": "Trang xác nhận: 'Cảm ơn bạn! Đơn hàng #1042 đã được tiếp nhận. Đơn này giúp hoàn thành 85% chỉ tiêu giao nhanh trong ngày của khu vực HCM'.",
            "dont": "Chỉ hiện một dòng thông báo nhỏ xíu 'Thành công' rồi tự động đá user về trang chủ mà không lưu lại biên nhận."
          },
          {
            "id": 7,
            "title": "Sau khi user xong một task, báo rõ họ có thể làm gì tiếp theo.",
            "desc": "",
            "why": "Màn hình thành công là điểm chết (dead-end) nếu không có nút chỉ dẫn tiếp theo, làm cụt mạch trải nghiệm và giảm tương tác sâu với sản phẩm.",
            "how": [
              "Đặt 1-2 nút hành động tiếp theo hợp logic ngay dưới thông báo thành công.",
              "Cung cấp đường dẫn quay về danh sách quản lý hoặc tiếp tục tạo bản ghi mới.",
              "Ưu tiên hành động chính nổi bật (Primary Button) và hành động phụ ở dạng viền (Outline)."
            ],
            "do": "Sau khi tạo chiến dịch marketing xong: Nút chính 'Xem báo cáo chiến dịch', nút phụ 'Tạo thêm chiến dịch khác'.",
            "dont": "Hiện chữ 'Đã gửi thành công' trên trang trắng trơn, không có nút bấm hay liên kết nào khác để user đi tiếp."
          },
          {
            "id": 8,
            "title": "Mọi màn hình cần có tiêu đề rõ ràng, mô tả đúng nội dung trang.",
            "desc": "",
            "why": "Khi sử dụng gói dùng thử hoặc freemium, nếu không thấy rõ hạn mức tài nguyên đang còn lại, user sẽ bất an sợ bị trừ tiền đột ngột hoặc dừng sử dụng vì không rõ quyền lợi.",
            "how": [
              "Bài học Wistia: Đặt thanh tiến trình hạn mức tài nguyên (Usage Quota Bar: 'Đã dùng 2/3 video miễn phí') ngay dưới tiêu đề chính của Dashboard.",
              "Báo trước khi user chạm ngưỡng 80% dung lượng kèm nút 'Nâng cấp gói' hiển thị rõ quyền lợi gia tăng.",
              "Tiêu đề trang phải phản ánh đúng ngữ cảnh hiện tại của tài khoản (ví dụ: 'Không gian làm việc - Gói Miễn Phí')."
            ],
            "do": "Dưới tiêu đề trang 'Quản lý Video': Thanh đo '2/3 video miễn phí (còn 1 video)' kèm nút bấm 'Mở rộng không giới hạn'.",
            "dont": "Đột ngột khóa quyền upload video và hiện popup chặn ngang màn hình: 'Lỗi: Vượt quá dung lượng cho phép. Hãy liên hệ bộ phận bán hàng'."
          },
          {
            "id": 9,
            "title": "Các UI element (button, input, search...) cần có style phân biệt rõ các trạng thái (hover, active, focus, disabled...).",
            "desc": "",
            "why": "Trên màn hình điện thoại, khi cuộn trang xem chi tiết sản phẩm dài ngoằng, nếu nút 'Thêm vào giỏ' biến mất khỏi tầm mắt, user sẽ lười cuộn ngược lên đầu và dễ thoát trang.",
            "how": [
              "Bài học Sport Chek & Tommy Hilfiger: Thiết kế nút CTA 'Thêm vào giỏ' dạng dính đáy màn hình (Sticky Bottom CTA) trên mobile khi user cuộn qua nút gốc.",
              "Thể hiện rõ trạng thái đã thêm vào giỏ (đổi màu nút, hiện icon tích xanh và số lượng giỏ hàng nhảy số tức thì).",
              "Nếu hết size hoặc hết hàng, chuyển nút sang trạng thái Disabled kèm nhãn 'Hết hàng - Bấm để nhận thông báo'."
            ],
            "do": "Khi cuộn xuống đọc đánh giá trên mobile, thanh bar dưới cùng ghim cố định nút 'Thêm vào giỏ - 450.000đ' kèm chọn size nhanh.",
            "dont": "Bắt user phải cuộn mỏi tay qua 5 màn hình mô tả để tìm lại nút mua hàng ở tận đầu trang."
          },
          {
            "id": 10,
            "title": "Animation cần mượt mà, có mục đích rõ ràng, không làm chậm app hay gây phân tâm.",
            "desc": "",
            "why": "Hiệu ứng chuyển động rườm rà, quá chậm (trên 400ms) sẽ cản trở tốc độ làm việc của user và gây chóng mặt cho người có chứng rối loạn tiền đình.",
            "how": [
              "Giữ thời lượng animation trong khoảng 150ms - 300ms với đường cong easing tự nhiên (ease-out hoặc ease-in-out).",
              "Chỉ dùng animation để làm rõ nguyên nhân - kết quả (ví dụ: mở modal trồi từ dưới lên, xóa item thì co lại).",
              "Tôn trọng cài đặt hệ thống prefers-reduced-motion bằng cách tắt chuyển động thừa khi user yêu cầu."
            ],
            "do": "Drawer menu trượt êm từ mép phải ra trong 200ms giúp user hiểu menu này nằm ở đâu.",
            "dont": "Nút bấm nhấp nháy liên tục 3D hoặc modal lượn vòng vèo mất hơn 1 giây mới hiện xong nội dung."
          },
          {
            "id": 11,
            "title": "Menu cần highlight rõ item đang được chọn.",
            "desc": "",
            "why": "Nếu mục đang chọn không khác gì các mục xung quanh, user sẽ bị mất phương hướng khi muốn kiểm tra lại bối cảnh làm việc hiện tại.",
            "how": [
              "Dùng kết hợp cả màu nền nổi bật, độ đậm chữ (font-weight: 600) và đường viền chỉ báo (active border).",
              "Đảm bảo độ tương phản màu sắc giữa mục active và nền menu đạt tối thiểu 4.5:1.",
              "Tự động mở rộng (expand) nhóm menu cha nếu mục đang chọn nằm ở menu con cấp 2 hoặc cấp 3."
            ],
            "do": "Tab 'Báo cáo doanh thu' có màu chữ đậm, nền xám nhẹ và vạch chân màu xanh nổi bật.",
            "dont": "Tất cả các tab menu đều chung một màu chữ xám mờ mờ, nhìn lướt qua không thể biết đang đứng ở tab nào."
          },
          {
            "id": 12,
            "title": "Thuật ngữ trên menu cần dễ hiểu và gần gũi với nghiệp vụ của user.",
            "desc": "",
            "why": "Dùng từ kỹ thuật nội bộ của dev hoặc từ chuyên môn quá hàn lâm làm user mất thời gian tra cứu hoặc bấm nhầm tính năng.",
            "how": [
              "Dùng đúng ngôn từ hàng ngày mà đối tượng người dùng mục tiêu hay sử dụng ngoài đời.",
              "Tránh dùng tên bảng database hoặc mã code làm nhãn menu (như tbl_users, sync_cron).",
              "Thử nghiệm card sorting hoặc test nhanh với 3-5 user thực tế để chốt bộ nhãn menu."
            ],
            "do": "Đặt tên nhãn menu là 'Khách hàng thân thiết' thay vì 'Quản lý đối tượng VIP'.",
            "dont": "Đặt tên mục trên thanh menu là 'Database Master' hoặc 'Config Cronjob Sync'."
          },
          {
            "id": 13,
            "title": "Dùng chung một bộ icon nhất quán về style trên toàn hệ thống.",
            "desc": "",
            "why": "Icon mỗi chỗ một kiểu (chỗ nét mảnh, chỗ nét dày, chỗ tô đặc 3D) tạo cảm giác app chắp vá thiếu chuyên nghiệp và gây nhiễu thị giác.",
            "how": [
              "Duyệt cố định một thư viện icon chuẩn (như Phosphor, Lucide hoặc Material Symbols).",
              "Thống nhất quy tắc stroke-weight (ví dụ: toàn bộ icon nét 1.5px hoặc 2px).",
              "Quy định rõ ngữ cảnh dùng Outline (mặc định) và Filled (khi active/chọn)."
            ],
            "do": "Toàn bộ icon trong app đều dùng dạng Outline nét 1.5px, kích thước chuẩn 20x20px.",
            "dont": "Trang chủ dùng icon 3D nhiều màu, vào trang quản lý lại dùng icon nét vẽ chì cổ điển lẫn lộn với icon flat."
          },
          {
            "id": 14,
            "title": "Hiển thị rõ trạng thái của icon (ví dụ: đã chọn, chưa chọn, bị khóa...).",
            "desc": "",
            "why": "Khách hàng muốn mua giày dép/quần áo thường muốn thử trực tiếp tại cửa hàng. Thiếu thông tin tồn kho thực tế sẽ khiến họ không dám đến cửa hàng hoặc rời bỏ website.",
            "how": [
              "Bài học Clarks: Tích hợp công cụ kiểm tra tồn kho tại cửa hàng (Click & Collect Live Stock Indicator) theo mã bưu chính hoặc định vị GPS ngay trên trang chi tiết sản phẩm.",
              "Dùng icon chấm màu trực quan: Xanh lá (Còn size tại 3 cửa hàng gần bạn), Vàng (Chỉ còn 1 đôi), Đỏ (Hết hàng tại khu vực này).",
              "Cho phép khách bấm 'Giữ hàng tại cửa hàng 24h' để đến thử trực tiếp mà không bắt buộc thanh toán online trước."
            ],
            "do": "Cạnh nút chọn size: Icon định vị kèm chữ: '🟢 Có sẵn size 41 tại Cửa hàng Clarks Vincom Đồng Khởi (Cách bạn 2km) - Giữ hàng miễn phí'.",
            "dont": "Chỉ có nút 'Mua online giao tận nhà', khách muốn biết cửa hàng gần nhất còn hàng không thì phải tự gọi điện hỏi từng shop."
          },
          {
            "id": 15,
            "title": "Menu, thông báo, error message cần đặt ở vị trí cố định và có style nhất quán.",
            "desc": "",
            "why": "Vị trí thông báo nhảy lung tung lúc ở góc trên, lúc ở giữa màn hình làm user mất phản xạ định vị và dễ bỏ sót các cảnh báo quan trọng.",
            "how": [
              "Cố định vị trí xuất hiện của Toast (ví dụ: luôn ở góc trên bên phải hoặc chính giữa dưới đáy).",
              "Gom toàn bộ lỗi nhập liệu form về hiển thị ngay bên dưới ô input tương ứng.",
              "Giữ sidebar và topbar cố định khi cuộn trang đối với các ứng dụng quản trị phức tạp."
            ],
            "do": "Toàn bộ thông báo hệ thống luôn trượt ra từ góc trên bên phải, lỗi biểu mẫu luôn nằm dưới chân ô input.",
            "dont": "Trang này thì báo lỗi bằng popup giữa màn hình, trang kia lại âm thầm đổi viền đỏ không có chữ giải thích."
          },
          {
            "id": 16,
            "title": "Popup báo lỗi phải hiển thị vị trí lỗi để user dễ tìm.",
            "desc": "",
            "why": "Báo lỗi chung chung 'Biểu mẫu có lỗi' trong khi form dài 20 trường khiến user bực mình vì phải dò từng ô để tìm chỗ sai.",
            "how": [
              "Tự động cuộn trang (auto-scroll) và trỏ tiêu điểm (focus) vào ô input đầu tiên bị lỗi.",
              "Đổi viền ô input thành màu đỏ kèm dòng mô tả lỗi cụ thể ngay dưới đáy ô đó.",
              "Nếu form dài nhiều tab, hiển thị badge đỏ trên tab có chứa trường bị lỗi."
            ],
            "do": "Tự động nhảy cuộn màn hình đến ô 'Số căn cước công dân' và hiện chữ đỏ: 'Số CCCD phải gồm 12 chữ số hợp lệ'.",
            "dont": "Hiện popup ghi mỗi dòng chữ 'Có lỗi xảy ra, vui lòng kiểm tra lại dữ liệu' rồi đóng lại, để user tự tìm chỗ sai."
          },
          {
            "id": 17,
            "title": "Khi được chọn nhiều tùy chọn, menu hoặc modal cần hiển thị rõ item nào có thể click chọn.",
            "desc": "",
            "why": "Không có dấu hiệu nhận biết phần tử chọn được (affordance) làm user tưởng danh sách chỉ là văn bản tĩnh để đọc.",
            "how": [
              "Thêm ô Checkbox rõ nét ở đầu mỗi dòng trong danh sách chọn nhiều.",
              "Đổi màu nền cả dòng (row hover) khi rê chuột qua để biểu thị toàn bộ dòng đều bấm được.",
              "Ghi rõ chú thích ở đầu bảng: 'Có thể chọn cùng lúc nhiều mục'."
            ],
            "do": "Mỗi hàng trong bảng nhân viên đều có ô checkbox vuông vắn ở cột đầu tiên, rê chuột vào cả hàng sáng màu nhẹ.",
            "dont": "Danh sách cho phép chọn nhiều nhưng không có checkbox hay hiệu ứng hover nào, bấm vào mới biết là chọn được."
          },
          {
            "id": 18,
            "title": "Hiển thị rõ những tùy chọn đã được chọn trong menu hoặc modal.",
            "desc": "",
            "why": "Chọn xong 5-10 mục mà không có thống kê tóm tắt khiến user không nhớ mình đã chọn những gì trước khi bấm xác nhận.",
            "how": [
              "Hiển thị bộ đếm số lượng: 'Đã chọn 5/20 nhân viên'.",
              "Gom các mục đã chọn thành các thẻ tag/chip nhỏ có nút x để xóa nhanh.",
              "Đổi màu nền các hàng đã chọn để phân biệt với các hàng chưa chọn."
            ],
            "do": "Dưới thanh công cụ hiện rõ: 'Đã chọn 8 sản phẩm' kèm danh sách các chip tên sản phẩm có thể bấm x để bỏ chọn.",
            "dont": "User chọn xong 10 mục rải rác qua 3 trang phân trang nhưng không có chỗ nào tổng hợp lại danh sách đã chọn."
          },
          {
            "id": 19,
            "title": "Icon đang chọn cần hiển thị nổi bật so với các icon chưa chọn xung quanh.",
            "desc": "",
            "why": "Nếu icon active chỉ khác biệt nhẹ về sắc độ màu, user sẽ khó nhận biết chế độ hoặc công cụ nào đang được kích hoạt.",
            "how": [
              "Dùng nền màu tương phản cao (background-pill) bọc quanh icon đang chọn.",
              "Chuyển nét vẽ từ dạng Outline mỏng sang Filled tô đặc.",
              "Thêm viền hoặc vạch màu active để tạo độ nhận diện kép (không chỉ dựa vào mỗi màu sắc)."
            ],
            "do": "Thanh công cụ vẽ: Icon bút đang chọn có hộp nền xanh dương bo tròn, các icon khác nền trong suốt.",
            "dont": "Icon đang chọn chỉ đổi từ màu xám đậm sang màu xám nhạt hơn một chút, nhìn lướt qua như nhau."
          },
          {
            "id": 20,
            "title": "Hiển thị rõ cách để user bỏ chọn (deselect).",
            "desc": "",
            "why": "Chọn nhầm mà không tìm thấy nút bỏ chọn buộc user phải reload lại cả trang, gây mất toàn bộ dữ liệu đang làm dở.",
            "how": [
              "Cung cấp nút 'Bỏ chọn tất cả' (Clear all / Deselect all) ở đầu bảng hoặc thanh filter.",
              "Cho phép bấm lại lần hai vào chính mục đang chọn để hủy chọn (Toggle off).",
              "Gắn icon dấu x trên từng tag/chip lựa chọn để hủy từng mục lẻ."
            ],
            "do": "Thanh bộ lọc: Có nút text rõ ràng 'Xóa tất cả bộ lọc (3)' để quay về trạng thái mặc định chỉ với 1 click.",
            "dont": "User tick chọn 15 mục, muốn bỏ chọn thì phải lội ngược tìm từng mục trong bảng để click bỏ từng cái một."
          }
        ]
      },
      {
        "id": 2,
        "name": "Match between system and real world",
        "criteria": [
          {
            "id": 1,
            "title": "Thiết kế hệ thống phù hợp với thói quen và trải nghiệm thực tế ngoài đời của user.",
            "desc": "",
            "why": "Bắt khách hàng tự đo đạc các thông số kỹ thuật phức tạp bằng thước dây sẽ khiến họ lúng túng, sợ mua nhầm size và từ bỏ giỏ hàng.",
            "how": [
              "Bài học T.M. Lewin: Thay bảng số đo centimet (vòng cổ, vòng ngực, dài tay) bằng công cụ 'Fit Finder' hỏi vóc dáng tự nhiên (Chiều cao, cân nặng, dáng người: Ôm sát hay Thoải mái).",
              "Đưa ra gợi ý chuẩn xác theo form dáng thực tế ngoài đời thay vì bảng số liệu khô khan.",
              "Ghi rõ chính sách đổi size miễn phí tận nhà ngay cạnh ô chọn size để xóa tan nỗi sợ mặc không vừa."
            ],
            "do": "Widget gợi ý: 'Bạn cao 1m72, nặng 68kg? 85% người có vóc dáng như bạn chọn Size L (Slim Fit) vừa vặn hoàn hảo'.",
            "dont": "Bắt khách hàng phải mở một bảng tra cứu PDF chi tiết từng milimet vòng nách và vòng bắp tay."
          },
          {
            "id": 2,
            "title": "Đặt thanh điều hướng (navigation) ở vị trí quen thuộc với user.",
            "desc": "",
            "why": "Cấu trúc menu lộn xộn hoặc đặt ở vị trí lạ đời làm user bị lạc, không biết mình đang ở đâu và phải thoát ra ngoài bằng cách nào.",
            "how": [
              "Thao tác thiết kế cụ thể: Đặt thanh điều hướng (navigation) ở vị trí quen thuộc với user..",
              "Đặt thanh điều hướng chính ở vị trí quen thuộc (thanh ngang trên đỉnh hoặc thanh dock dưới đáy app).",
              "Gắn thanh breadcrumbs cho các trang sâu từ 2 cấp trở lên để user click nhảy ngược về trang cha tức thì."
            ],
            "do": "Vào mục 'Cài đặt » Tài khoản » Đổi mật khẩu', thanh breadcrumbs cho phép bấm thẳng vào 'Tài khoản' để quay lại.",
            "dont": "Vào sâu 3 tầng menu con nhưng thanh sidebar không sáng mục nào, không có nút back, user phải bấm reload trang chủ."
          },
          {
            "id": 3,
            "title": "Các thành phần UI và chỉ dẫn tương tác phải dễ hiểu, đúng ý nghĩa (ví dụ: kính lúp cho tìm kiếm).",
            "desc": "",
            "why": "Các màn hình tương tác công cộng (kiosk, iPad tại showroom) nếu thiết kế phẳng lì như poster in ấn sẽ khiến khách hàng đi ngang qua mà không biết là có thể chạm vào để thao tác.",
            "how": [
              "Bài học Tommy Hilfiger: Bổ sung các dấu hiệu nhận biết cảm ứng (Affordance Signifiers) rõ ràng: icon bàn tay chạm, vòng tròn gợn sóng (ripple effect) và lời kêu gọi trực diện.",
              "Viết lời dẫn hành động cụ thể: 'Chạm vào màn hình để tra cứu toàn bộ size, màu sắc và phối đồ gợi ý'.",
              "Sau 60 giây không có người dùng, tự động chạy video mô phỏng ngón tay đang lướt chọn áo để khách hàng đi qua nhận biết ngay tính năng tương tác."
            ],
            "do": "Trên màn hình kiosk tại cửa hàng: Nút tròn lớn có hiệu ứng nhịp thở nhẹ nhàng kèm dòng chữ: '👉 Chạm vào đây để tìm size áo của bạn'.",
            "dont": "Màn hình kỹ thuật số chỉ chiếu ảnh lookbook tĩnh không có nút bấm, khách hàng tưởng là màn hình TV quảng cáo nên không ai chạm vào."
          },
          {
            "id": 4,
            "title": "Dùng ngôn ngữ tự nhiên, từ ngữ quen thuộc với user thay vì thuật ngữ kỹ thuật khó hiểu.",
            "desc": "",
            "why": "Dùng ngôn ngữ tự ca ngợi bản thân doanh nghiệp trên thanh điều hướng sẽ khiến khách hàng thờ ơ vì họ chỉ quan tâm hệ thống giải quyết được gì cho bài toán của họ.",
            "how": [
              "Bài học Envoy: Đổi nhãn menu từ 'Tại sao chọn Envoy' (Why Envoy) thành 'Giải pháp' (Solutions) phân theo quy mô doanh nghiệp và nghiệp vụ thực tế.",
              "Bỏ các thuật ngữ kỹ thuật nội bộ; gọi tên tính năng bằng chính từ ngữ mà khách hàng dùng khi tìm kiếm trên Google.",
              "Kiểm tra ngôn từ thực tế qua phỏng vấn khách hàng hoặc dữ liệu tìm kiếm nội bộ để chuẩn hóa nhãn."
            ],
            "do": "Menu điều hướng: 'Giải pháp đón khách' | 'Quản lý phòng họp' | 'Kiểm soát ra vào'.",
            "dont": "Menu điều hướng để các mục chung chung và tự khen: 'Văn hóa của chúng tôi' | 'Tại sao chúng tôi vượt trội'."
          },
          {
            "id": 5,
            "title": "phân biệt rõ: xóa vĩnh viễn và ẩn/loại bỏ",
            "desc": "",
            "why": "Thao tác xóa nếu không có đường lui sẽ làm mất vĩnh viễn công sức nhập liệu của user, gây hoảng loạn và tạo ra các khiếu nại gay gắt.",
            "how": [
              "Thao tác thiết kế cụ thể: phân biệt rõ: xóa vĩnh viễn và ẩn/loại bỏ.",
              "Hiện toast 'Hoàn tác' (Undo) trong 5-7 giây ngay góc màn hình sau khi bấm xóa.",
              "Chuyển tài liệu vào thùng rác tạm lưu giữ 30 ngày trước khi dọn sạch hoàn toàn."
            ],
            "do": "Sau khi xóa chiến dịch: Hiện toast 'Đã chuyển vào thùng rác' kèm nút 'Hoàn tác (5s)'.",
            "dont": "Bấm nút xóa là database xóa thẳng tay, mất toàn bộ lịch sử không thể nào cứu lại."
          },
          {
            "id": 6,
            "title": "Tự động thực hiện các thao tác hiển nhiên mà không bắt user phải confirm.",
            "desc": "",
            "why": "Gõ xong cả form dài mà lỡ tay đóng tab bị mất trắng dữ liệu sẽ khiến user ức chế tột độ và có thể bỏ rơi app ngay lập tức.",
            "how": [
              "Thao tác thiết kế cụ thể: Tự động thực hiện các thao tác hiển nhiên mà không bắt user phải confirm..",
              "Tự động lưu nháp (Auto-save) sau mỗi 2 giây ngừng gõ và lưu vào local storage trình duyệt.",
              "Phục hồi nguyên vẹn các trường đã nhập khi user lỡ tay reload trang hoặc bị rớt mạng."
            ],
            "do": "Mỗi khi user dừng gõ bài viết, góc màn hình hiện chữ mờ: 'Đã lưu nháp tự động lúc 14:02'.",
            "dont": "User điền form thanh toán 20 ô, lỡ tay bấm quẹt ngón tay back trang là mất sạch, phải gõ lại từ đầu."
          },
          {
            "id": 7,
            "title": "Tự động làm các phần việc cơ bản (tự điền ký hiệu tiền tệ, mã quốc gia, định dạng phân tách phần nghìn 9,999,999).",
            "desc": "",
            "why": "Nhập số tiền dài mà không có dấu phân cách hàng nghìn khiến mắt bị hoa, rất dễ gõ thừa hoặc thiếu số 0 dẫn đến chuyển nhầm tiền.",
            "how": [
              "Thao tác thiết kế cụ thể: Tự động làm các phần việc cơ bản (tự điền ký hiệu tiền tệ, mã quốc gia, định dạng phân tách phần nghìn 9,999,999)..",
              "Tự động thêm dấu chấm/phẩy phân tách hàng nghìn theo thời gian thực khi user vừa gõ (1000000 -> 1.000.000).",
              "Gắn cố định nhãn đơn vị tiền tệ (đ, VNĐ) cạnh ô input, không bắt user tự gõ bằng tay."
            ],
            "do": "Gõ '5000000' thì ô input tự format thành '5.000.000 đ' kèm dòng chữ 'Năm triệu đồng' bên dưới.",
            "dont": "Để ô nhập trơ trọi chuỗi số '50000000' không dấu phân tách, user phải tự đếm từng số 0 bằng mắt."
          },
          {
            "id": 8,
            "title": "Tự động thêm ký hiệu tiền tệ và số thập phân khi nhập số tiền.",
            "desc": "",
            "why": "Nhập số tiền dài mà không có dấu phân cách hàng nghìn khiến mắt bị hoa, rất dễ gõ thừa hoặc thiếu số 0 dẫn đến chuyển nhầm tiền.",
            "how": [
              "Thao tác thiết kế cụ thể: Tự động thêm ký hiệu tiền tệ và số thập phân khi nhập số tiền..",
              "Tự động thêm dấu chấm/phẩy phân tách hàng nghìn theo thời gian thực khi user vừa gõ (1000000 -> 1.000.000).",
              "Gắn cố định nhãn đơn vị tiền tệ (đ, VNĐ) cạnh ô input, không bắt user tự gõ bằng tay."
            ],
            "do": "Gõ '5000000' thì ô input tự format thành '5.000.000 đ' kèm dòng chữ 'Năm triệu đồng' bên dưới.",
            "dont": "Để ô nhập trơ trọi chuỗi số '50000000' không dấu phân tách, user phải tự đếm từng số 0 bằng mắt."
          },
          {
            "id": 9,
            "title": "Ẩn các chi tiết vận hành kỹ thuật bên trong hệ thống để tránh làm user hoang mang.",
            "desc": "",
            "why": "Nhồi nhét quá nhiều nút bấm và chữ trên một màn hình làm user bị quá tải thông tin, không biết đâu là điểm nhấn quan trọng nhất.",
            "how": [
              "Thao tác thiết kế cụ thể: Ẩn các chi tiết vận hành kỹ thuật bên trong hệ thống để tránh làm user hoang mang..",
              "Áp dụng Progressive Disclosure: Hiện 20% thông tin quan trọng nhất, các phần nâng cao giấu trong accordion.",
              "Dùng khoảng trắng (padding/margin) hào phóng để các khối thông tin tách biệt nhau có nhịp thở rõ ràng."
            ],
            "do": "Màn hình cài đặt: Mỗi khối tính năng là một card riêng biệt bo góc, có khoảng cách 24px thoáng đãng.",
            "dont": "Màn hình chi chít 50 dòng chữ nhỏ li ti dính sát nhau không có khoảng trống, nhìn như tờ sớ tra cứu."
          },
          {
            "id": 10,
            "title": "Các tính năng và hành động cần hiển thị phù hợp theo ngữ cảnh (ví dụ: nút Save bị disable nếu không có thay đổi).",
            "desc": "",
            "why": "Ép khách hàng thực hiện một cam kết nặng nề khi họ mới chỉ đang ở giai đoạn tìm hiểu ban đầu sẽ tạo ra phản ứng phòng vệ và làm họ rời bỏ trang web.",
            "how": [
              "Bài học Toyota (Inchcape): Không ép nút 'Đặt lịch lái thử ngay' khi khách vừa vào xem xe; thay bằng CTA mềm (Soft CTA) như 'Dự toán chi phí lăn bánh' hoặc 'Định giá xe cũ đổi xe mới'.",
              "Thu thập thông tin khách hàng qua các công cụ tính toán hữu ích trước, sau đó mới gợi ý bước trải nghiệm thực tế.",
              "Giữ nguyên phễu chuyển đổi bậc thang: Khám phá -> Ước tính chi phí -> Tư vấn chuyên sâu -> Đặt lịch lái thử."
            ],
            "do": "Nút chính cạnh bảng giá xe: 'Dự toán bảng tính trả góp hàng tháng' (chỉ cần chọn số năm và số tiền trả trước để xem kết quả).",
            "dont": "Chặn màn hình bắt điền họ tên, số điện thoại, CCCD để 'Đăng ký lái thử tại showroom' ngay khi vừa bấm vào xem hình ảnh xe."
          },
          {
            "id": 11,
            "title": "Nội dung (copywriting) dễ hiểu, lịch sự, tránh dùng từ viết tắt, từ lóng kỹ thuật nếu không giải thích.",
            "desc": "",
            "why": "Dựng paywall chặn cứng bằng giọng điệu mệnh lệnh hành chính ('Bạn đã hết lượt đọc miễn phí, hãy trả tiền') gây bức xúc và khiến độc giả quay lưng tìm nguồn đọc khác.",
            "how": [
              "Bài học The Guardian: Thay paywall chặn cứng bằng thông điệp tâm thư chân thành từ ban biên tập ở cuối bài viết, giải thích lý do tài chính để duy trì báo chí độc lập.",
              "Cung cấp các mức đóng góp tự nguyện rõ ràng theo tháng hoặc một lần (£5, £10, £20) thay vì bắt buộc ký hợp đồng dài hạn.",
              "Minh bạch cụ thể số tiền đóng góp được dùng vào việc gì (trả nhuận bút phóng viên chiến trường, điều tra độc lập)."
            ],
            "do": "Hộp kêu gọi cuối bài báo: 'Chúng tôi không dùng paywall để mọi người đều đọc được tin tức. Nếu bài viết này hữu ích, bạn có thể ủng hộ 50.000đ để chúng tôi tiếp tục điều tra độc lập'.",
            "dont": "Đang đọc bài thì màn hình tối sầm lại, hiện popup khóa nội dung: 'NỘI DUNG ĐÃ BỊ KHÓA. ĐĂNG KÝ GÓI NĂM 1.200.000Đ ĐỂ ĐỌC TIẾP'."
          },
          {
            "id": 12,
            "title": "Sắp xếp thứ tự các mục trong menu logic nhất đối với user.",
            "desc": "",
            "why": "Cấu trúc menu lộn xộn hoặc đặt ở vị trí lạ đời làm user bị lạc, không biết mình đang ở đâu và phải thoát ra ngoài bằng cách nào.",
            "how": [
              "Thao tác thiết kế cụ thể: Sắp xếp thứ tự các mục trong menu logic nhất đối với user..",
              "Đặt thanh điều hướng chính ở vị trí quen thuộc (thanh ngang trên đỉnh hoặc thanh dock dưới đáy app).",
              "Gắn thanh breadcrumbs cho các trang sâu từ 2 cấp trở lên để user click nhảy ngược về trang cha tức thì."
            ],
            "do": "Vào mục 'Cài đặt » Tài khoản » Đổi mật khẩu', thanh breadcrumbs cho phép bấm thẳng vào 'Tài khoản' để quay lại.",
            "dont": "Vào sâu 3 tầng menu con nhưng thanh sidebar không sáng mục nào, không có nút back, user phải bấm reload trang chủ."
          },
          {
            "id": 13,
            "title": "Các trường nhập liệu liên quan hoặc phụ thuộc nhau cần được hiển thị trên cùng một màn hình.",
            "desc": "",
            "why": "Không đánh dấu trường bắt buộc khiến user điền thiếu rồi bị chặn submit, gây mất thời gian và ức chế tâm lý.",
            "how": [
              "Thao tác thiết kế cụ thể: Các trường nhập liệu liên quan hoặc phụ thuộc nhau cần được hiển thị trên cùng một màn hình..",
              "Gắn dấu sao đỏ (*) rõ ràng ở nhãn các ô bắt buộc, hoặc ghi nhãn '(Không bắt buộc)' ở ô phụ.",
              "Dùng placeholder làm ví dụ minh họa cách điền chứ không thay thế cho nhãn trường (label)."
            ],
            "do": "Nhãn: 'Email công ty *', placeholder: 'Ví dụ: hotro@congty.vn' - gõ sai định dạng báo đỏ ngay dưới chân ô.",
            "dont": "Ẩn hết label, chỉ để placeholder, khi gõ chữ vào thì biến mất không nhớ ô đó đang hỏi ngày sinh hay ngày cấp."
          },
          {
            "id": 14,
            "title": "Sử dụng màu sắc đúng theo quy ước chung của user (ví dụ: xanh lá là OK, đỏ là nguy hiểm).",
            "desc": "",
            "why": "Đảo lộn quy ước màu sắc tâm lý (như nút Xóa tô màu xanh lá) làm phản xạ bấm của user bị sai, gây ra thao tác nhầm tai hại.",
            "how": [
              "Thao tác thiết kế cụ thể: Sử dụng màu sắc đúng theo quy ước chung của user (ví dụ: xanh lá là OK, đỏ là nguy hiểm)..",
              "Tuân thủ tuyệt đối quy ước: Đỏ là nguy hiểm/xóa, Xanh lá là thành công/tiếp tục, Vàng là cảnh báo.",
              "Không bao giờ chỉ dùng mỗi màu sắc để biểu thị trạng thái; bắt buộc phải có icon hoặc chữ đi kèm."
            ],
            "do": "Nút 'Hủy vé máy bay' dùng viền đỏ chữ đỏ, nút 'Giữ vé' dùng nền xanh nổi bật.",
            "dont": "Tô màu xanh lá bắt mắt cho nút 'Xóa sạch tài khoản' khiến user tưởng là nút bấm hoàn tất đăng ký."
          },
          {
            "id": 15,
            "title": "Từ ngữ trong thông báo hành động phải khớp chính xác với hành động thực tế cần làm.",
            "desc": "",
            "why": "Từ ngữ trên nút bấm mang tính ràng buộc tài chính quá mạnh sẽ làm dấy lên nỗi sợ bị trừ tiền ngay lập tức khi khách hàng chỉ muốn xem chi tiết điều khoản.",
            "how": [
              "Bài học Direct Energy: Đổi chữ trên nút từ 'Đặt mua ngay' (Order Now) thành 'Chọn gói này' (Select Plan) hoặc 'Xem chi tiết gói'.",
              "Giải tỏa nỗi sợ bị trừ tiền bằng dòng ghi chú nhỏ ngay dưới nút: 'Bạn chưa bị trừ tiền ở bước này'.",
              "Đảm bảo nhãn nút phản ánh đúng 100% bước tiếp theo: nếu bấm vào chỉ dẫn sang trang điền địa chỉ thì không được ghi chữ 'Thanh toán'."
            ],
            "do": "Nút bấm: 'Chọn gói cước' kèm microcopy nhỏ phía dưới: 'Xem lại hợp đồng và điều khoản ở bước tiếp theo'.",
            "dont": "Nút bấm: 'Thanh toán ngay' trong khi sau đó vẫn còn 3 bước chọn hình thức vận chuyển và nhập mã giảm giá."
          },
          {
            "id": 16,
            "title": "Trong form nhập liệu, dùng các từ ngữ nghiệp vụ quen thuộc với user.",
            "desc": "",
            "why": "Dùng biệt ngữ lập trình hoặc mã code nội bộ khiến user hoang mang, cảm giác app xa cách và không biết cần thao tác gì tiếp theo.",
            "how": [
              "Thao tác thiết kế cụ thể: Trong form nhập liệu, dùng các từ ngữ nghiệp vụ quen thuộc với user..",
              "Dùng ngôn từ đời thường mà khách hàng thực tế hay nói chuyện với nhau khi giao dịch.",
              "Cấm tiệt các từ code như NullPointer, QueryException, 404, Payload trong giao diện người dùng."
            ],
            "do": "Thông báo: 'Không tìm thấy đơn hàng này. Bạn kiểm tra lại mã vận đơn xem có gõ nhầm không nhé!'.",
            "dont": "Hiện popup: 'Exception at Module_Billing.dll with status code 0x80004005'."
          },
          {
            "id": 17,
            "title": "Các câu hỏi trong luồng tương tác hỏi-đáp phải ngắn gọn, dễ hiểu.",
            "desc": "",
            "why": "Không đáp ứng chuẩn yêu cầu 'Các câu hỏi trong luồng tương tác hỏi-đáp phải ngắn gọn, dễ hiểu.' sẽ làm gián đoạn luồng tư duy tự nhiên của user, gây bối rối và làm tăng tỷ lệ bỏ dở tính năng.",
            "how": [
              "Thiết kế hiển thị trực quan và dễ tiếp cận cho: các câu hỏi trong luồng tương tác hỏi-đáp phải ngắn gọn, dễ hiểu..",
              "Cung cấp tín hiệu phản hồi ngay tức thì để user nhận biết rõ kết quả thao tác.",
              "Đơn giản hóa số bước thực hiện và loại bỏ mọi rào cản thao tác thừa thãi."
            ],
            "do": "Giao diện xử lý rõ ràng yêu cầu: 'Các câu hỏi trong luồng tương tác hỏi-đáp phải ngắn gọn, dễ hiểu.', phản hồi tức thì và hiển thị chỉ dẫn dễ hiểu.",
            "dont": "Thực hiện qua loa tiêu chí 'Các câu hỏi trong luồng tương tác hỏi-đáp phải ngắn gọn, dễ hiểu.', để giao diện hoạt động khó hiểu hoặc thiếu phản hồi cần thiết."
          },
          {
            "id": 18,
            "title": "Nhóm các mục menu vào các category logic, dễ đoán.",
            "desc": "",
            "why": "Cấu trúc menu lộn xộn hoặc đặt ở vị trí lạ đời làm user bị lạc, không biết mình đang ở đâu và phải thoát ra ngoài bằng cách nào.",
            "how": [
              "Thao tác thiết kế cụ thể: Nhóm các mục menu vào các category logic, dễ đoán..",
              "Đặt thanh điều hướng chính ở vị trí quen thuộc (thanh ngang trên đỉnh hoặc thanh dock dưới đáy app).",
              "Gắn thanh breadcrumbs cho các trang sâu từ 2 cấp trở lên để user click nhảy ngược về trang cha tức thì."
            ],
            "do": "Vào mục 'Cài đặt » Tài khoản » Đổi mật khẩu', thanh breadcrumbs cho phép bấm thẳng vào 'Tài khoản' để quay lại.",
            "dont": "Vào sâu 3 tầng menu con nhưng thanh sidebar không sáng mục nào, không có nút back, user phải bấm reload trang chủ."
          },
          {
            "id": 19,
            "title": "Ngôn ngữ lệnh (command) cần dùng từ ngữ của user, tránh biệt ngữ lập trình.",
            "desc": "",
            "why": "Dùng biệt ngữ lập trình hoặc mã code nội bộ khiến user hoang mang, cảm giác app xa cách và không biết cần thao tác gì tiếp theo.",
            "how": [
              "Thao tác thiết kế cụ thể: Ngôn ngữ lệnh (command) cần dùng từ ngữ của user, tránh biệt ngữ lập trình..",
              "Dùng ngôn từ đời thường mà khách hàng thực tế hay nói chuyện với nhau khi giao dịch.",
              "Cấm tiệt các từ code như NullPointer, QueryException, 404, Payload trong giao diện người dùng."
            ],
            "do": "Thông báo: 'Không tìm thấy đơn hàng này. Bạn kiểm tra lại mã vận đơn xem có gõ nhầm không nhé!'.",
            "dont": "Hiện popup: 'Exception at Module_Billing.dll with status code 0x80004005'."
          },
          {
            "id": 20,
            "title": "Tên lệnh phải cụ thể, trực quan, không chung chung.",
            "desc": "",
            "why": "Không đáp ứng chuẩn yêu cầu 'Tên lệnh phải cụ thể, trực quan, không chung chung.' sẽ làm gián đoạn luồng tư duy tự nhiên của user, gây bối rối và làm tăng tỷ lệ bỏ dở tính năng.",
            "how": [
              "Thiết kế hiển thị trực quan và dễ tiếp cận cho: tên lệnh phải cụ thể, trực quan, không chung chung..",
              "Cung cấp tín hiệu phản hồi ngay tức thì để user nhận biết rõ kết quả thao tác.",
              "Đơn giản hóa số bước thực hiện và loại bỏ mọi rào cản thao tác thừa thãi."
            ],
            "do": "Giao diện xử lý rõ ràng yêu cầu: 'Tên lệnh phải cụ thể, trực quan, không chung chung.', phản hồi tức thì và hiển thị chỉ dẫn dễ hiểu.",
            "dont": "Thực hiện qua loa tiêu chí 'Tên lệnh phải cụ thể, trực quan, không chung chung.', để giao diện hoạt động khó hiểu hoặc thiếu phản hồi cần thiết."
          },
          {
            "id": 21,
            "title": "Tự động căn chỉnh khoảng trắng đầu/cuối khi nhập số thập phân.",
            "desc": "",
            "why": "Nhập số tiền dài mà không có dấu phân cách hàng nghìn khiến mắt bị hoa, rất dễ gõ thừa hoặc thiếu số 0 dẫn đến chuyển nhầm tiền.",
            "how": [
              "Thao tác thiết kế cụ thể: Tự động căn chỉnh khoảng trắng đầu/cuối khi nhập số thập phân..",
              "Tự động thêm dấu chấm/phẩy phân tách hàng nghìn theo thời gian thực khi user vừa gõ (1000000 -> 1.000.000).",
              "Gắn cố định nhãn đơn vị tiền tệ (đ, VNĐ) cạnh ô input, không bắt user tự gõ bằng tay."
            ],
            "do": "Gõ '5000000' thì ô input tự format thành '5.000.000 đ' kèm dòng chữ 'Năm triệu đồng' bên dưới.",
            "dont": "Để ô nhập trơ trọi chuỗi số '50000000' không dấu phân tách, user phải tự đếm từng số 0 bằng mắt."
          },
          {
            "id": 22,
            "title": "Menu GUI cần chỉ rõ cho user biết cách kích hoạt hoặc chạy lệnh.",
            "desc": "",
            "why": "Cấu trúc menu lộn xộn hoặc đặt ở vị trí lạ đời làm user bị lạc, không biết mình đang ở đâu và phải thoát ra ngoài bằng cách nào.",
            "how": [
              "Thao tác thiết kế cụ thể: Menu GUI cần chỉ rõ cho user biết cách kích hoạt hoặc chạy lệnh..",
              "Đặt thanh điều hướng chính ở vị trí quen thuộc (thanh ngang trên đỉnh hoặc thanh dock dưới đáy app).",
              "Gắn thanh breadcrumbs cho các trang sâu từ 2 cấp trở lên để user click nhảy ngược về trang cha tức thì."
            ],
            "do": "Vào mục 'Cài đặt » Tài khoản » Đổi mật khẩu', thanh breadcrumbs cho phép bấm thẳng vào 'Tài khoản' để quay lại.",
            "dont": "Vào sâu 3 tầng menu con nhưng thanh sidebar không sáng mục nào, không có nút back, user phải bấm reload trang chủ."
          }
        ]
      },
      {
        "id": 3,
        "name": "User control and freedom",
        "criteria": [
          {
            "id": 1,
            "title": "Cho phép user dễ dàng truy cập và xem thông tin cá nhân của họ.",
            "desc": "",
            "why": "Mỗi lần muốn thêm một món phụ trợ nhỏ (kem cạo râu, tất, pin) mà bắt khách hàng quay lại trang sản phẩm rồi chờ tải lại trang sẽ làm đứt mạch mua và giảm giá trị đơn hàng.",
            "how": [
              "Bài học Dollar Shave Club: Thiết kế ngăn kéo giỏ hàng trượt thông minh (Slide-out Cart Drawer) cho phép thêm sản phẩm phụ trợ với giá ưu đãi chỉ bằng 1-click.",
              "Không chuyển hướng trang (no page reload) khi khách thêm hoặc bớt sản phẩm trong giỏ hàng.",
              "Hiển thị nút Undo tức thì ngay trong giỏ hàng nếu khách lỡ tay bấm xóa nhầm một món đồ."
            ],
            "do": "Trong giỏ hàng trượt: Thẻ nhỏ 'Gợi ý thêm: Bọt cạo râu du lịch (+45.000đ)' kèm nút '+ Thêm nhanh'. Bấm vào là giỏ hàng tự động cập nhật ngay lập tức.",
            "dont": "Muốn mua thêm tuýp kem đánh răng, bắt khách hàng phải bấm quay về trang chủ, tìm kiếm sản phẩm, vào trang chi tiết rồi mới bấm thêm vào giỏ được."
          },
          {
            "id": 2,
            "title": "Màu sắc nút bấm thể hiện đúng hậu quả hành động (ví dụ: nút OK màu xanh, nút hủy/xóa màu đỏ).",
            "desc": "",
            "why": "Đảo lộn quy ước màu sắc tâm lý (như nút Xóa tô màu xanh lá) làm phản xạ bấm của user bị sai, gây ra thao tác nhầm tai hại.",
            "how": [
              "Thao tác thiết kế cụ thể: Màu sắc nút bấm thể hiện đúng hậu quả hành động (ví dụ: nút OK màu xanh, nút hủy/xóa màu đỏ)..",
              "Tuân thủ tuyệt đối quy ước: Đỏ là nguy hiểm/xóa, Xanh lá là thành công/tiếp tục, Vàng là cảnh báo.",
              "Không bao giờ chỉ dùng mỗi màu sắc để biểu thị trạng thái; bắt buộc phải có icon hoặc chữ đi kèm."
            ],
            "do": "Nút 'Hủy vé máy bay' dùng viền đỏ chữ đỏ, nút 'Giữ vé' dùng nền xanh nổi bật.",
            "dont": "Tô màu xanh lá bắt mắt cho nút 'Xóa sạch tài khoản' khiến user tưởng là nút bấm hoàn tất đăng ký."
          },
          {
            "id": 3,
            "title": "Cung cấp phản hồi kịp thời (thanh tiến trình, thông báo trạng thái) khi user thực hiện thanh toán.",
            "desc": "",
            "why": "Trong lúc cân nhắc mua hàng, sự mơ hồ về thời gian nhận hàng là một trong những nguyên nhân hàng đầu khiến khách hàng trì hoãn và không bấm chốt đơn.",
            "how": [
              "Bài học Clarks & Buyagift: Tích hợp đồng hồ đếm ngược chốt đơn thời gian thực: 'Đặt trong 1 giờ 23 phút để nhận hàng vào ngày mai'.",
              "Minh bạch hóa thời gian giao hàng dự kiến theo khu vực địa lý của khách hàng thay vì ghi chung chung '2-5 ngày làm việc'.",
              "Hiển thị thanh tiến trình 'Mua thêm 85.000đ để được Freeship' trực tiếp ngay trong giỏ hàng."
            ],
            "do": "Bên dưới nút thanh toán: 'Giao hỏa tốc trước 10h sáng mai nếu hoàn tất đặt hàng trong 42 phút tới'.",
            "dont": "Ghi thông tin vận chuyển mơ hồ: 'Thời gian giao hàng tùy thuộc vào đơn vị vận chuyển đối tác'."
          },
          {
            "id": 4,
            "title": "Cung cấp nút Undo, Cancel hoặc yêu cầu confirm trước khi thực hiện hành động không thể hoàn tác.",
            "desc": "",
            "why": "Thao tác xóa nếu không có đường lui sẽ làm mất vĩnh viễn công sức nhập liệu của user, gây hoảng loạn và tạo ra các khiếu nại gay gắt.",
            "how": [
              "Thao tác thiết kế cụ thể: Cung cấp nút Undo, Cancel hoặc yêu cầu confirm trước khi thực hiện hành động không thể hoàn tác..",
              "Hiện toast 'Hoàn tác' (Undo) trong 5-7 giây ngay góc màn hình sau khi bấm xóa.",
              "Chuyển tài liệu vào thùng rác tạm lưu giữ 30 ngày trước khi dọn sạch hoàn toàn."
            ],
            "do": "Sau khi xóa chiến dịch: Hiện toast 'Đã chuyển vào thùng rác' kèm nút 'Hoàn tác (5s)'.",
            "dont": "Bấm nút xóa là database xóa thẳng tay, mất toàn bộ lịch sử không thể nào cứu lại."
          },
          {
            "id": 5,
            "title": "Cho phép undo nhiều bước nếu hệ thống hỗ trợ quay lại lịch sử.",
            "desc": "",
            "why": "Thao tác xóa nếu không có đường lui sẽ làm mất vĩnh viễn công sức nhập liệu của user, gây hoảng loạn và tạo ra các khiếu nại gay gắt.",
            "how": [
              "Thao tác thiết kế cụ thể: Cho phép undo nhiều bước nếu hệ thống hỗ trợ quay lại lịch sử..",
              "Hiện toast 'Hoàn tác' (Undo) trong 5-7 giây ngay góc màn hình sau khi bấm xóa.",
              "Chuyển tài liệu vào thùng rác tạm lưu giữ 30 ngày trước khi dọn sạch hoàn toàn."
            ],
            "do": "Sau khi xóa chiến dịch: Hiện toast 'Đã chuyển vào thùng rác' kèm nút 'Hoàn tác (5s)'.",
            "dont": "Bấm nút xóa là database xóa thẳng tay, mất toàn bộ lịch sử không thể nào cứu lại."
          },
          {
            "id": 6,
            "title": "Cho phép user dừng/hủy các tác vụ đang chạy giữa chừng.",
            "desc": "",
            "why": "Bắt khách hàng cam kết gia hạn định kỳ tự động và giấu nút hủy gói sẽ tạo ra cảm giác bị lừa, dẫn đến khiếu nại bồi hoàn ngân hàng (chargeback) và mất uy tín.",
            "how": [
              "Bài học Dollar Shave Club: Cung cấp tùy chọn chỉnh chu kỳ nhận hàng linh hoạt (mỗi 1, 2 hoặc 3 tháng) và cho phép bấm 'Bỏ qua đợt này' (Skip this box) dễ dàng.",
              "Cho phép hủy đăng ký định kỳ trực tiếp bằng 1-click trong trang cá nhân, không bắt buộc gọi điện thoại cho tổng đài.",
              "Gửi email thông báo nhắc trước 3 ngày khi hệ thống chuẩn bị tự động trừ tiền kỳ tiếp theo."
            ],
            "do": "Trong quản lý gói hội viên: Nút 'Tạm dừng 1 tháng' và nút 'Hủy gói định kỳ' hiển thị rõ ràng, xác nhận tức thì không rườm rà.",
            "dont": "Muốn hủy gói gia hạn tự động, bắt khách hàng phải gọi điện lên tổng đài trong giờ hành chính để nghe nhân viên chèo kéo."
          },
          {
            "id": 7,
            "title": "Popup confirm cần rõ nghĩa, nút bấm thể hiện đúng hành động (ví dụ: nút 'Xóa tài khoản' thay vì chỉ 'OK').",
            "desc": "",
            "why": "Thao tác xóa nếu không có đường lui sẽ làm mất vĩnh viễn công sức nhập liệu của user, gây hoảng loạn và tạo ra các khiếu nại gay gắt.",
            "how": [
              "Thao tác thiết kế cụ thể: Popup confirm cần rõ nghĩa, nút bấm thể hiện đúng hành động (ví dụ: nút 'Xóa tài khoản' thay vì chỉ 'OK')..",
              "Hiện toast 'Hoàn tác' (Undo) trong 5-7 giây ngay góc màn hình sau khi bấm xóa.",
              "Chuyển tài liệu vào thùng rác tạm lưu giữ 30 ngày trước khi dọn sạch hoàn toàn."
            ],
            "do": "Sau khi xóa chiến dịch: Hiện toast 'Đã chuyển vào thùng rác' kèm nút 'Hoàn tác (5s)'.",
            "dont": "Bấm nút xóa là database xóa thẳng tay, mất toàn bộ lịch sử không thể nào cứu lại."
          },
          {
            "id": 8,
            "title": "Khi task hoàn thành, hệ thống cần đợi user confirm trước khi chuyển tiếp hoặc xử lý tiếp.",
            "desc": "",
            "why": "Gõ xong cả form dài mà lỡ tay đóng tab bị mất trắng dữ liệu sẽ khiến user ức chế tột độ và có thể bỏ rơi app ngay lập tức.",
            "how": [
              "Thao tác thiết kế cụ thể: Khi task hoàn thành, hệ thống cần đợi user confirm trước khi chuyển tiếp hoặc xử lý tiếp..",
              "Tự động lưu nháp (Auto-save) sau mỗi 2 giây ngừng gõ và lưu vào local storage trình duyệt.",
              "Phục hồi nguyên vẹn các trường đã nhập khi user lỡ tay reload trang hoặc bị rớt mạng."
            ],
            "do": "Mỗi khi user dừng gõ bài viết, góc màn hình hiện chữ mờ: 'Đã lưu nháp tự động lúc 14:02'.",
            "dont": "User điền form thanh toán 20 ô, lỡ tay bấm quẹt ngón tay back trang là mất sạch, phải gõ lại từ đầu."
          },
          {
            "id": 9,
            "title": "Cho phép user gõ nhanh phím tắt để di chuyển qua các menu lồng nhau.",
            "desc": "",
            "why": "Cấu trúc menu lộn xộn hoặc đặt ở vị trí lạ đời làm user bị lạc, không biết mình đang ở đâu và phải thoát ra ngoài bằng cách nào.",
            "how": [
              "Thao tác thiết kế cụ thể: Cho phép user gõ nhanh phím tắt để di chuyển qua các menu lồng nhau..",
              "Đặt thanh điều hướng chính ở vị trí quen thuộc (thanh ngang trên đỉnh hoặc thanh dock dưới đáy app).",
              "Gắn thanh breadcrumbs cho các trang sâu từ 2 cấp trở lên để user click nhảy ngược về trang cha tức thì."
            ],
            "do": "Vào mục 'Cài đặt » Tài khoản » Đổi mật khẩu', thanh breadcrumbs cho phép bấm thẳng vào 'Tài khoản' để quay lại.",
            "dont": "Vào sâu 3 tầng menu con nhưng thanh sidebar không sáng mục nào, không có nút back, user phải bấm reload trang chủ."
          },
          {
            "id": 10,
            "title": "Hỗ trợ Undo ở nhiều cấp độ: từng ký tự, từng trường nhập, và toàn bộ form.",
            "desc": "",
            "why": "Thao tác xóa nếu không có đường lui sẽ làm mất vĩnh viễn công sức nhập liệu của user, gây hoảng loạn và tạo ra các khiếu nại gay gắt.",
            "how": [
              "Thao tác thiết kế cụ thể: Hỗ trợ Undo ở nhiều cấp độ: từng ký tự, từng trường nhập, và toàn bộ form..",
              "Hiện toast 'Hoàn tác' (Undo) trong 5-7 giây ngay góc màn hình sau khi bấm xóa.",
              "Chuyển tài liệu vào thùng rác tạm lưu giữ 30 ngày trước khi dọn sạch hoàn toàn."
            ],
            "do": "Sau khi xóa chiến dịch: Hiện toast 'Đã chuyển vào thùng rác' kèm nút 'Hoàn tác (5s)'.",
            "dont": "Bấm nút xóa là database xóa thẳng tay, mất toàn bộ lịch sử không thể nào cứu lại."
          },
          {
            "id": 11,
            "title": "Cho phép user nhân bản (copy) và chỉnh sửa dữ liệu cũ để tiết kiệm thời gian nhập liệu.",
            "desc": "",
            "why": "Không đánh dấu trường bắt buộc khiến user điền thiếu rồi bị chặn submit, gây mất thời gian và ức chế tâm lý.",
            "how": [
              "Thao tác thiết kế cụ thể: Cho phép user nhân bản (copy) và chỉnh sửa dữ liệu cũ để tiết kiệm thời gian nhập liệu..",
              "Gắn dấu sao đỏ (*) rõ ràng ở nhãn các ô bắt buộc, hoặc ghi nhãn '(Không bắt buộc)' ở ô phụ.",
              "Dùng placeholder làm ví dụ minh họa cách điền chứ không thay thế cho nhãn trường (label)."
            ],
            "do": "Nhãn: 'Email công ty *', placeholder: 'Ví dụ: hotro@congty.vn' - gõ sai định dạng báo đỏ ngay dưới chân ô.",
            "dont": "Ẩn hết label, chỉ để placeholder, khi gõ chữ vào thì biến mất không nhớ ô đó đang hỏi ngày sinh hay ngày cấp."
          },
          {
            "id": 12,
            "title": "Cung cấp phím tắt (shortcut) song song với việc click chuột trên menu.",
            "desc": "",
            "why": "Cấu trúc menu lộn xộn hoặc đặt ở vị trí lạ đời làm user bị lạc, không biết mình đang ở đâu và phải thoát ra ngoài bằng cách nào.",
            "how": [
              "Thao tác thiết kế cụ thể: Cung cấp phím tắt (shortcut) song song với việc click chuột trên menu..",
              "Đặt thanh điều hướng chính ở vị trí quen thuộc (thanh ngang trên đỉnh hoặc thanh dock dưới đáy app).",
              "Gắn thanh breadcrumbs cho các trang sâu từ 2 cấp trở lên để user click nhảy ngược về trang cha tức thì."
            ],
            "do": "Vào mục 'Cài đặt » Tài khoản » Đổi mật khẩu', thanh breadcrumbs cho phép bấm thẳng vào 'Tài khoản' để quay lại.",
            "dont": "Vào sâu 3 tầng menu con nhưng thanh sidebar không sáng mục nào, không có nút back, user phải bấm reload trang chủ."
          },
          {
            "id": 13,
            "title": "Thiết kế menu nông và rộng (nhiều mục) tốt hơn là menu sâu nhiều cấp.",
            "desc": "",
            "why": "Cấu trúc menu lộn xộn hoặc đặt ở vị trí lạ đời làm user bị lạc, không biết mình đang ở đâu và phải thoát ra ngoài bằng cách nào.",
            "how": [
              "Thao tác thiết kế cụ thể: Thiết kế menu nông và rộng (nhiều mục) tốt hơn là menu sâu nhiều cấp..",
              "Đặt thanh điều hướng chính ở vị trí quen thuộc (thanh ngang trên đỉnh hoặc thanh dock dưới đáy app).",
              "Gắn thanh breadcrumbs cho các trang sâu từ 2 cấp trở lên để user click nhảy ngược về trang cha tức thì."
            ],
            "do": "Vào mục 'Cài đặt » Tài khoản » Đổi mật khẩu', thanh breadcrumbs cho phép bấm thẳng vào 'Tài khoản' để quay lại.",
            "dont": "Vào sâu 3 tầng menu con nhưng thanh sidebar không sáng mục nào, không có nút back, user phải bấm reload trang chủ."
          },
          {
            "id": 14,
            "title": "Cho phép dùng phím tab/mũi tên để di chuyển qua lại giữa các trường trong popup hoặc modal.",
            "desc": "",
            "why": "Không đáp ứng chuẩn yêu cầu 'Cho phép dùng phím tab/mũi tên để di chuyển qua lại giữa các trường trong popup hoặc modal.' sẽ làm gián đoạn luồng tư duy tự nhiên của user, gây bối rối và làm tăng tỷ lệ bỏ dở tính năng.",
            "how": [
              "Thiết kế hiển thị trực quan và dễ tiếp cận cho: cho phép dùng phím tab/mũi tên để di chuyển qua lại giữa các trường trong popup hoặc modal..",
              "Cung cấp tín hiệu phản hồi ngay tức thì để user nhận biết rõ kết quả thao tác.",
              "Đơn giản hóa số bước thực hiện và loại bỏ mọi rào cản thao tác thừa thãi."
            ],
            "do": "Giao diện xử lý rõ ràng yêu cầu: 'Cho phép dùng phím tab/mũi tên để di chuyển qua lại giữa các trường trong popup hoặc modal.', phản hồi tức thì và hiển thị chỉ dẫn dễ hiểu.",
            "dont": "Thực hiện qua loa tiêu chí 'Cho phép dùng phím tab/mũi tên để di chuyển qua lại giữa các trường trong popup hoặc modal.', để giao diện hoạt động khó hiểu hoặc thiếu phản hồi cần thiết."
          },
          {
            "id": 15,
            "title": "Trong form nhiều trang, cho phép user tự do quay lại trang trước để sửa thông tin.",
            "desc": "",
            "why": "Không đáp ứng chuẩn yêu cầu 'Trong form nhiều trang, cho phép user tự do quay lại trang trước để sửa thông tin.' sẽ làm gián đoạn luồng tư duy tự nhiên của user, gây bối rối và làm tăng tỷ lệ bỏ dở tính năng.",
            "how": [
              "Thiết kế hiển thị trực quan và dễ tiếp cận cho: trong form nhiều trang, cho phép user tự do quay lại trang trước để sửa thông tin..",
              "Cung cấp tín hiệu phản hồi ngay tức thì để user nhận biết rõ kết quả thao tác.",
              "Đơn giản hóa số bước thực hiện và loại bỏ mọi rào cản thao tác thừa thãi."
            ],
            "do": "Giao diện xử lý rõ ràng yêu cầu: 'Trong form nhiều trang, cho phép user tự do quay lại trang trước để sửa thông tin.', phản hồi tức thì và hiển thị chỉ dẫn dễ hiểu.",
            "dont": "Thực hiện qua loa tiêu chí 'Trong form nhiều trang, cho phép user tự do quay lại trang trước để sửa thông tin.', để giao diện hoạt động khó hiểu hoặc thiếu phản hồi cần thiết."
          },
          {
            "id": 16,
            "title": "Trong luồng hỏi-đáp, cho phép user quay lại câu hỏi trước hoặc nhảy sang câu tiếp theo.",
            "desc": "",
            "why": "Xong một task mà màn hình dừng lại trơ trọi không hướng dẫn đi tiếp làm cụt mạch trải nghiệm và giảm tương tác sâu với app.",
            "how": [
              "Thao tác thiết kế cụ thể: Trong luồng hỏi-đáp, cho phép user quay lại câu hỏi trước hoặc nhảy sang câu tiếp theo..",
              "Hiện màn hình xác nhận thành công kèm mã giao dịch và thông tin tóm tắt kết quả.",
              "Cung cấp 1 nút chính dẫn tới bước tiếp theo (ví dụ: 'Xem đơn hàng') và 1 nút phụ quay về trang chủ."
            ],
            "do": "Sau khi chuyển khoản thành công: Hiện màn hình tick xanh kèm 2 nút: 'Xem biên lai giao dịch' và 'Thực hiện chuyển khoản khác'.",
            "dont": "Bấm chuyển tiền xong màn hình đứng im, không có thông báo thành công, user không biết tiền đã đi chưa."
          },
          {
            "id": 17,
            "title": "Đảm bảo không mất dữ liệu của user kể cả khi gặp lỗi hệ thống hoặc do user thao tác sai.",
            "desc": "",
            "why": "Thông báo lỗi chung chung kiểu 'Có lỗi xảy ra' làm user bế tắc vì không biết mình sai ở đâu và phải sửa thế nào.",
            "how": [
              "Thao tác thiết kế cụ thể: Đảm bảo không mất dữ liệu của user kể cả khi gặp lỗi hệ thống hoặc do user thao tác sai..",
              "Chỉ rõ đích danh ô bị sai và cách sửa cụ thể bằng ngôn từ lịch sự, mang tính xây dựng.",
              "Tự động cuộn trang (auto-scroll) và trỏ tiêu điểm (focus) vào ô đầu tiên bị lỗi."
            ],
            "do": "Báo đỏ dưới ô mật khẩu: 'Mật khẩu cần thêm ít nhất 1 chữ số (ví dụ: 1, 2, 3)'.",
            "dont": "Hiện popup đỏ giữa màn hình: 'Lỗi 400 Bad Request' rồi xóa sạch toàn bộ mật khẩu vừa gõ bắt điền lại."
          }
        ]
      },
      {
        "id": 4,
        "name": "Consistency and standards",
        "criteria": [
          {
            "id": 1,
            "title": "Hiển thị rõ đường dẫn (breadcrumbs) hoặc highlight menu để user biết mình đang ở đâu và làm sao quay lại.",
            "desc": "",
            "why": "Cấu trúc menu lộn xộn hoặc đặt ở vị trí lạ đời làm user bị lạc, không biết mình đang ở đâu và phải thoát ra ngoài bằng cách nào.",
            "how": [
              "Thao tác thiết kế cụ thể: Hiển thị rõ đường dẫn (breadcrumbs) hoặc highlight menu để user biết mình đang ở đâu và làm sao quay lại..",
              "Đặt thanh điều hướng chính ở vị trí quen thuộc (thanh ngang trên đỉnh hoặc thanh dock dưới đáy app).",
              "Gắn thanh breadcrumbs cho các trang sâu từ 2 cấp trở lên để user click nhảy ngược về trang cha tức thì."
            ],
            "do": "Vào mục 'Cài đặt » Tài khoản » Đổi mật khẩu', thanh breadcrumbs cho phép bấm thẳng vào 'Tài khoản' để quay lại.",
            "dont": "Vào sâu 3 tầng menu con nhưng thanh sidebar không sáng mục nào, không có nút back, user phải bấm reload trang chủ."
          },
          {
            "id": 2,
            "title": "Hệ thống điều hướng (navigation) phải nhất quán, trực quan, ưu tiên cấu trúc menu rộng và nông.",
            "desc": "",
            "why": "Nhồi nhét quá nhiều liên kết và từ ngữ nghiệp vụ tài chính lên thanh điều hướng chính sẽ khiến khách hàng mới bị choáng ngợp và không tìm thấy luồng đăng ký.",
            "how": [
              "Bài học EQ Bank: Tối giản thanh Quicklinks trên trang chủ từ 8 mục rườm rà xuống còn 4 tác vụ phổ biến nhất: Chuyển tiền, Mở sổ tiết kiệm, Nạp tiền, Thanh toán hóa đơn.",
              "Dùng nhãn menu dạng động từ hành động trực tiếp thay vì danh từ khái niệm mơ hồ.",
              "Đảm bảo thanh điều hướng giữ nguyên vị trí và cấu trúc phân cấp xuyên suốt các phân hệ của ứng dụng ngân hàng."
            ],
            "do": "Thanh tác vụ nhanh trang chủ: 4 icon rõ ràng: 'Chuyển tiền 24/7' | 'Gửi tiết kiệm lãi cao' | 'Thanh toán hóa đơn' | 'Xem số dư'.",
            "dont": "Thanh menu bày hàng loạt thuật ngữ hàn lâm: 'Sản phẩm cấu trúc' | 'Tài khoản thanh khoản tích hợp' | 'Biểu phí ủy nhiệm chi'."
          },
          {
            "id": 3,
            "title": "Sắp xếp luồng đi hợp lý, đưa các action quan trọng lên vị trí dễ tương tác nhất.",
            "desc": "",
            "why": "Chèn thêm các pop-up, modal khảo sát hoặc bước trung gian không cần thiết giữa danh mục và trang chi tiết sẽ cắt đứt mạch mua sắm của khách hàng.",
            "how": [
              "Bài học Thortful: Cắt bỏ hoàn toàn pop-up trung gian (interstitial modal) khi user click từ trang danh mục (PLP) sang trang sản phẩm (PDP), giúp tăng ngay 25-30% doanh số.",
              "Giữ luồng chuyển trang mượt mà, đưa khách hàng đi thẳng đến nơi họ có thể xem đầy đủ thông tin và ra quyết định.",
              "Chỉ dùng modal khi cần cảnh báo rủi ro nghiêm trọng hoặc xác nhận tác vụ không thể đảo ngược."
            ],
            "do": "Bấm vào thẻ sản phẩm trên danh sách -> Chuyển thẳng vào trang chi tiết sản phẩm không chèn bất kỳ pop-up nào.",
            "dont": "Bấm vào sản phẩm thì nhảy ra một modal hỏi 'Bạn có muốn xem nhanh không?', tắt modal lại hỏi tiếp 'Bạn có muốn đăng ký nhận tin không?'."
          },
          {
            "id": 4,
            "title": "Chia nhỏ quy trình phức tạp thành các bước rõ ràng; báo trước cho user số bước và thời gian ước tính.",
            "desc": "",
            "why": "Nội dung dàn trải thành một khối đặc quánh không phân cấp làm mắt user không có điểm tựa để quét nhanh thông tin.",
            "how": [
              "Thao tác thiết kế cụ thể: Chia nhỏ quy trình phức tạp thành các bước rõ ràng; báo trước cho user số bước và thời gian ước tính..",
              "Gom các trường thông tin có cùng nghiệp vụ vào từng thẻ Card riêng biệt có tiêu đề rõ ràng.",
              "Sử dụng phân cấp tiêu đề chuẩn (H1 cho tên trang, H2 cho từng nhóm lớn, H3 cho mục con)."
            ],
            "do": "Trang thanh toán chia làm 3 card riêng: 1. Thông tin giao hàng, 2. Phương thức thanh toán, 3. Tóm tắt đơn hàng.",
            "dont": "Mọi dòng chữ đều dùng chung một cỡ font 14px đen sì từ trên xuống dưới, không có tiêu đề phân biệt."
          },
          {
            "id": 5,
            "title": "Cấu trúc menu phải tương thích hoàn toàn với quy trình thực hiện task của user.",
            "desc": "",
            "why": "Cấu trúc menu lộn xộn hoặc đặt ở vị trí lạ đời làm user bị lạc, không biết mình đang ở đâu và phải thoát ra ngoài bằng cách nào.",
            "how": [
              "Thao tác thiết kế cụ thể: Cấu trúc menu phải tương thích hoàn toàn với quy trình thực hiện task của user..",
              "Đặt thanh điều hướng chính ở vị trí quen thuộc (thanh ngang trên đỉnh hoặc thanh dock dưới đáy app).",
              "Gắn thanh breadcrumbs cho các trang sâu từ 2 cấp trở lên để user click nhảy ngược về trang cha tức thì."
            ],
            "do": "Vào mục 'Cài đặt » Tài khoản » Đổi mật khẩu', thanh breadcrumbs cho phép bấm thẳng vào 'Tài khoản' để quay lại.",
            "dont": "Vào sâu 3 tầng menu con nhưng thanh sidebar không sáng mục nào, không có nút back, user phải bấm reload trang chủ."
          },
          {
            "id": 6,
            "title": "Bố cục và các component UI (tiêu đề, chân trang, nút bấm) phải đồng nhất trên mọi màn hình.",
            "desc": "",
            "why": "Nút bấm quá bé hoặc đặt sát sạt nhau trên mobile khiến ngón tay bấm trượt liên tục, gây bực mình và dễ kích hoạt nhầm tính năng.",
            "how": [
              "Thao tác thiết kế cụ thể: Bố cục và các component UI (tiêu đề, chân trang, nút bấm) phải đồng nhất trên mọi màn hình..",
              "Thiết kế vùng chạm (touch target) tối thiểu 44x44px cho mọi nút bấm, icon và link trên điện thoại.",
              "Đặt khoảng cách giữa 2 nút bấm cạnh nhau tối thiểu 10-12px để không bị bấm nhầm nút bên cạnh."
            ],
            "do": "Nút 'Đặt hàng' nằm cố định ở đáy màn hình điện thoại với chiều cao 48px, bấm bằng ngón cái cực nhạy.",
            "dont": "Hai nút 'Chấp nhận' và 'Từ chối' bé tí xíu 18px nằm dính sát vào nhau, bấm ngón tay hay bị trúng nhầm."
          },
          {
            "id": 7,
            "title": "Căn lề tiêu đề menu nhất quán (luôn căn trái hoặc căn giữa).",
            "desc": "",
            "why": "Cấu trúc menu lộn xộn hoặc đặt ở vị trí lạ đời làm user bị lạc, không biết mình đang ở đâu và phải thoát ra ngoài bằng cách nào.",
            "how": [
              "Thao tác thiết kế cụ thể: Căn lề tiêu đề menu nhất quán (luôn căn trái hoặc căn giữa)..",
              "Đặt thanh điều hướng chính ở vị trí quen thuộc (thanh ngang trên đỉnh hoặc thanh dock dưới đáy app).",
              "Gắn thanh breadcrumbs cho các trang sâu từ 2 cấp trở lên để user click nhảy ngược về trang cha tức thì."
            ],
            "do": "Vào mục 'Cài đặt » Tài khoản » Đổi mật khẩu', thanh breadcrumbs cho phép bấm thẳng vào 'Tài khoản' để quay lại.",
            "dont": "Vào sâu 3 tầng menu con nhưng thanh sidebar không sáng mục nào, không có nút back, user phải bấm reload trang chủ."
          },
          {
            "id": 8,
            "title": "Cung cấp nút Home hoặc lối tắt quay lại trang bắt đầu luôn cố định trên UI.",
            "desc": "",
            "why": "Không đáp ứng chuẩn yêu cầu 'Cung cấp nút Home hoặc lối tắt quay lại trang bắt đầu luôn cố định trên UI.' sẽ làm gián đoạn luồng tư duy tự nhiên của user, gây bối rối và làm tăng tỷ lệ bỏ dở tính năng.",
            "how": [
              "Thiết kế hiển thị trực quan và dễ tiếp cận cho: cung cấp nút home hoặc lối tắt quay lại trang bắt đầu luôn cố định trên ui..",
              "Cung cấp tín hiệu phản hồi ngay tức thì để user nhận biết rõ kết quả thao tác.",
              "Đơn giản hóa số bước thực hiện và loại bỏ mọi rào cản thao tác thừa thãi."
            ],
            "do": "Giao diện xử lý rõ ràng yêu cầu: 'Cung cấp nút Home hoặc lối tắt quay lại trang bắt đầu luôn cố định trên UI.', phản hồi tức thì và hiển thị chỉ dẫn dễ hiểu.",
            "dont": "Thực hiện qua loa tiêu chí 'Cung cấp nút Home hoặc lối tắt quay lại trang bắt đầu luôn cố định trên UI.', để giao diện hoạt động khó hiểu hoặc thiếu phản hồi cần thiết."
          },
          {
            "id": 9,
            "title": "Dùng các component tiêu chuẩn phổ biến (giỏ hàng, nút logout, lịch sử giao dịch) đúng vị trí quen thuộc.",
            "desc": "",
            "why": "Cấu trúc menu lộn xộn hoặc đặt ở vị trí lạ đời làm user bị lạc, không biết mình đang ở đâu và phải thoát ra ngoài bằng cách nào.",
            "how": [
              "Thao tác thiết kế cụ thể: Dùng các component tiêu chuẩn phổ biến (giỏ hàng, nút logout, lịch sử giao dịch) đúng vị trí quen thuộc..",
              "Đặt thanh điều hướng chính ở vị trí quen thuộc (thanh ngang trên đỉnh hoặc thanh dock dưới đáy app).",
              "Gắn thanh breadcrumbs cho các trang sâu từ 2 cấp trở lên để user click nhảy ngược về trang cha tức thì."
            ],
            "do": "Vào mục 'Cài đặt » Tài khoản » Đổi mật khẩu', thanh breadcrumbs cho phép bấm thẳng vào 'Tài khoản' để quay lại.",
            "dont": "Vào sâu 3 tầng menu con nhưng thanh sidebar không sáng mục nào, không có nút back, user phải bấm reload trang chủ."
          },
          {
            "id": 10,
            "title": "Tránh dùng các từ khác nhau cho cùng một chức năng (ví dụ: lúc dùng 'Gửi', lúc dùng 'Submit').",
            "desc": "",
            "why": "Không đáp ứng chuẩn yêu cầu 'Tránh dùng các từ khác nhau cho cùng một chức năng (ví dụ: lúc dùng 'Gửi', lúc dùng 'Submit').' sẽ làm gián đoạn luồng tư duy tự nhiên của user, gây bối rối và làm tăng tỷ lệ bỏ dở tính năng.",
            "how": [
              "Thiết kế hiển thị trực quan và dễ tiếp cận cho: tránh dùng các từ khác nhau cho cùng một chức năng (ví dụ: lúc dùng 'gửi', lúc dùng 'submit')..",
              "Cung cấp tín hiệu phản hồi ngay tức thì để user nhận biết rõ kết quả thao tác.",
              "Đơn giản hóa số bước thực hiện và loại bỏ mọi rào cản thao tác thừa thãi."
            ],
            "do": "Giao diện xử lý rõ ràng yêu cầu: 'Tránh dùng các từ khác nhau cho cùng một chức năng (ví dụ: lúc dùng 'Gửi', lúc dùng 'Submit').', phản hồi tức thì và hiển thị chỉ dẫn dễ hiểu.",
            "dont": "Thực hiện qua loa tiêu chí 'Tránh dùng các từ khác nhau cho cùng một chức năng (ví dụ: lúc dùng 'Gửi', lúc dùng 'Submit').', để giao diện hoạt động khó hiểu hoặc thiếu phản hồi cần thiết."
          },
          {
            "id": 11,
            "title": "Nhất quán về thiết kế và hiệu ứng hover/active của tất cả các nút CTA trên toàn hệ thống.",
            "desc": "",
            "why": "Nút bấm không đổi màu khi rê chuột hoặc không có hiệu ứng nhấn chìm làm user phân vân không biết nút có ăn lệnh hay không.",
            "how": [
              "Thao tác thiết kế cụ thể: Nhất quán về thiết kế và hiệu ứng hover/active của tất cả các nút CTA trên toàn hệ thống..",
              "Khai báo rõ 5 trạng thái cho mọi nút: Default, Hover (sáng lên), Active (nhấn chìm), Focus (viền sáng), Disabled (mờ).",
              "Nút CTA chính (Primary) phải có màu sắc tương phản nổi bật nhất màn hình để dẫn dắt hành động."
            ],
            "do": "Nút 'Đăng ký ngay' đổi màu đậm hơn khi rê chuột và lún nhẹ xuống 1px khi nhấn phím, tạo cảm giác bấm cơ học rất thật.",
            "dont": "Nút bấm trơ như một bức ảnh vẽ, rê chuột hay bấm vào không hề có bất kỳ phản hồi đổi màu nào."
          },
          {
            "id": 12,
            "title": "Cho phép user truy cập nhanh thông tin quan trọng qua nhiều đường dẫn khác nhau thay vì bắt đi qua nhiều bước.",
            "desc": "",
            "why": "Không đáp ứng chuẩn yêu cầu 'Cho phép user truy cập nhanh thông tin quan trọng qua nhiều đường dẫn khác nhau thay vì bắt đi qua nhiều bước.' sẽ làm gián đoạn luồng tư duy tự nhiên của user, gây bối rối và làm tăng tỷ lệ bỏ dở tính năng.",
            "how": [
              "Thiết kế hiển thị trực quan và dễ tiếp cận cho: cho phép user truy cập nhanh thông tin quan trọng qua nhiều đường dẫn khác nhau thay vì bắt đi qua nhiều bước..",
              "Cung cấp tín hiệu phản hồi ngay tức thì để user nhận biết rõ kết quả thao tác.",
              "Đơn giản hóa số bước thực hiện và loại bỏ mọi rào cản thao tác thừa thãi."
            ],
            "do": "Giao diện xử lý rõ ràng yêu cầu: 'Cho phép user truy cập nhanh thông tin quan trọng qua nhiều đường dẫn khác nhau thay vì bắt đi qua nhiều bước.', phản hồi tức thì và hiển thị chỉ dẫn dễ hiểu.",
            "dont": "Thực hiện qua loa tiêu chí 'Cho phép user truy cập nhanh thông tin quan trọng qua nhiều đường dẫn khác nhau thay vì bắt đi qua nhiều bước.', để giao diện hoạt động khó hiểu hoặc thiếu phản hồi cần thiết."
          },
          {
            "id": 13,
            "title": "Tránh viết hoa toàn bộ chữ (ALL CAPS) trong các văn bản dài trên màn hình.",
            "desc": "",
            "why": "Không đáp ứng chuẩn yêu cầu 'Tránh viết hoa toàn bộ chữ (ALL CAPS) trong các văn bản dài trên màn hình.' sẽ làm gián đoạn luồng tư duy tự nhiên của user, gây bối rối và làm tăng tỷ lệ bỏ dở tính năng.",
            "how": [
              "Thiết kế hiển thị trực quan và dễ tiếp cận cho: tránh viết hoa toàn bộ chữ (all caps) trong các văn bản dài trên màn hình..",
              "Cung cấp tín hiệu phản hồi ngay tức thì để user nhận biết rõ kết quả thao tác.",
              "Đơn giản hóa số bước thực hiện và loại bỏ mọi rào cản thao tác thừa thãi."
            ],
            "do": "Giao diện xử lý rõ ràng yêu cầu: 'Tránh viết hoa toàn bộ chữ (ALL CAPS) trong các văn bản dài trên màn hình.', phản hồi tức thì và hiển thị chỉ dẫn dễ hiểu.",
            "dont": "Thực hiện qua loa tiêu chí 'Tránh viết hoa toàn bộ chữ (ALL CAPS) trong các văn bản dài trên màn hình.', để giao diện hoạt động khó hiểu hoặc thiếu phản hồi cần thiết."
          },
          {
            "id": 14,
            "title": "Đặt hướng dẫn sử dụng (help text) ở một vị trí cố định, nhất quán trên các trang.",
            "desc": "",
            "why": "Gặp sự cố thanh toán hay kẹt quy trình mà không có chỗ hỏi đáp sẽ biến người dùng thành khách hàng giận dữ đòi xóa app.",
            "how": [
              "Thao tác thiết kế cụ thể: Đặt hướng dẫn sử dụng (help text) ở một vị trí cố định, nhất quán trên các trang..",
              "Đặt icon dấu hỏi (?) hoặc nút Trợ giúp ngay tại chỗ user đang gặp khúc mắc.",
              "Mở tài liệu hướng dẫn dạng slide panel bên phải để user vừa đọc vừa thao tác tiếp."
            ],
            "do": "Cạnh ô 'Mã số thuế doanh nghiệp' có icon '?' nhỏ, bấm vào hiện ví dụ hóa đơn thực tế chỉ rõ chỗ lấy mã.",
            "dont": "Bấm nút Trợ giúp là trang web nhảy sang một website tài liệu hoàn toàn khác, làm mất sạch form đang nhập dở."
          },
          {
            "id": 15,
            "title": "Dùng label trường nhập liệu thống nhất giữa các form (ví dụ: luôn dùng 'Họ và tên').",
            "desc": "",
            "why": "Không đánh dấu trường bắt buộc khiến user điền thiếu rồi bị chặn submit, gây mất thời gian và ức chế tâm lý.",
            "how": [
              "Thao tác thiết kế cụ thể: Dùng label trường nhập liệu thống nhất giữa các form (ví dụ: luôn dùng 'Họ và tên')..",
              "Gắn dấu sao đỏ (*) rõ ràng ở nhãn các ô bắt buộc, hoặc ghi nhãn '(Không bắt buộc)' ở ô phụ.",
              "Dùng placeholder làm ví dụ minh họa cách điền chứ không thay thế cho nhãn trường (label)."
            ],
            "do": "Nhãn: 'Email công ty *', placeholder: 'Ví dụ: hotro@congty.vn' - gõ sai định dạng báo đỏ ngay dưới chân ô.",
            "dont": "Ẩn hết label, chỉ để placeholder, khi gõ chữ vào thì biến mất không nhớ ô đó đang hỏi ngày sinh hay ngày cấp."
          },
          {
            "id": 16,
            "title": "Căn trái cho danh sách chữ, căn phải cho danh sách số để dễ đọc.",
            "desc": "",
            "why": "Màu chữ xám mờ trên nền trắng hoặc chữ quá bé làm người dùng nhức mắt, không đọc nổi dưới ánh nắng ngoài đường.",
            "how": [
              "Thao tác thiết kế cụ thể: Căn trái cho danh sách chữ, căn phải cho danh sách số để dễ đọc..",
              "Đảm bảo độ tương phản màu chữ đạt chuẩn WCAG: tối thiểu 4.5:1 cho văn bản thường và 3:1 cho tiêu đề lớn.",
              "Dùng cỡ chữ tối thiểu 16px cho văn bản nội dung trên mobile."
            ],
            "do": "Văn bản dùng màu xám đậm #1C2535 trên nền kem #FAF8F5, tương phản đạt 11:1 cực kỳ sắc nét.",
            "dont": "Dùng chữ màu xám nhạt #B0B0B0 trên nền trắng, người cận thị hay người lớn tuổi hoàn toàn bó tay không đọc được."
          },
          {
            "id": 17,
            "title": "Đặt label ở bên trái của trường nhập đơn, hoặc phía trên đối với danh sách lựa chọn.",
            "desc": "",
            "why": "Không đáp ứng chuẩn yêu cầu 'Đặt label ở bên trái của trường nhập đơn, hoặc phía trên đối với danh sách lựa chọn.' sẽ làm gián đoạn luồng tư duy tự nhiên của user, gây bối rối và làm tăng tỷ lệ bỏ dở tính năng.",
            "how": [
              "Thiết kế hiển thị trực quan và dễ tiếp cận cho: đặt label ở bên trái của trường nhập đơn, hoặc phía trên đối với danh sách lựa chọn..",
              "Cung cấp tín hiệu phản hồi ngay tức thì để user nhận biết rõ kết quả thao tác.",
              "Đơn giản hóa số bước thực hiện và loại bỏ mọi rào cản thao tác thừa thãi."
            ],
            "do": "Giao diện xử lý rõ ràng yêu cầu: 'Đặt label ở bên trái của trường nhập đơn, hoặc phía trên đối với danh sách lựa chọn.', phản hồi tức thì và hiển thị chỉ dẫn dễ hiểu.",
            "dont": "Thực hiện qua loa tiêu chí 'Đặt label ở bên trái của trường nhập đơn, hoặc phía trên đối với danh sách lựa chọn.', để giao diện hoạt động khó hiểu hoặc thiếu phản hồi cần thiết."
          },
          {
            "id": 18,
            "title": "Chỉ dùng các hiệu ứng gây chú ý mạnh (âm thanh, hiệu ứng nhấp nháy) cho cảnh báo cực kỳ quan trọng.",
            "desc": "",
            "why": "Không đáp ứng chuẩn yêu cầu 'Chỉ dùng các hiệu ứng gây chú ý mạnh (âm thanh, hiệu ứng nhấp nháy) cho cảnh báo cực kỳ quan trọng.' sẽ làm gián đoạn luồng tư duy tự nhiên của user, gây bối rối và làm tăng tỷ lệ bỏ dở tính năng.",
            "how": [
              "Thiết kế hiển thị trực quan và dễ tiếp cận cho: chỉ dùng các hiệu ứng gây chú ý mạnh (âm thanh, hiệu ứng nhấp nháy) cho cảnh báo cực kỳ quan trọng..",
              "Cung cấp tín hiệu phản hồi ngay tức thì để user nhận biết rõ kết quả thao tác.",
              "Đơn giản hóa số bước thực hiện và loại bỏ mọi rào cản thao tác thừa thãi."
            ],
            "do": "Giao diện xử lý rõ ràng yêu cầu: 'Chỉ dùng các hiệu ứng gây chú ý mạnh (âm thanh, hiệu ứng nhấp nháy) cho cảnh báo cực kỳ quan trọng.', phản hồi tức thì và hiển thị chỉ dẫn dễ hiểu.",
            "dont": "Thực hiện qua loa tiêu chí 'Chỉ dùng các hiệu ứng gây chú ý mạnh (âm thanh, hiệu ứng nhấp nháy) cho cảnh báo cực kỳ quan trọng.', để giao diện hoạt động khó hiểu hoặc thiếu phản hồi cần thiết."
          },
          {
            "id": 19,
            "title": "Quy ước âm thanh: âm nhẹ cho phản hồi thành công, âm sắc rõ/lớn cho cảnh báo lỗi nghiêm trọng.",
            "desc": "",
            "why": "Thông báo lỗi chung chung kiểu 'Có lỗi xảy ra' làm user bế tắc vì không biết mình sai ở đâu và phải sửa thế nào.",
            "how": [
              "Thao tác thiết kế cụ thể: Quy ước âm thanh: âm nhẹ cho phản hồi thành công, âm sắc rõ/lớn cho cảnh báo lỗi nghiêm trọng..",
              "Chỉ rõ đích danh ô bị sai và cách sửa cụ thể bằng ngôn từ lịch sự, mang tính xây dựng.",
              "Tự động cuộn trang (auto-scroll) và trỏ tiêu điểm (focus) vào ô đầu tiên bị lỗi."
            ],
            "do": "Báo đỏ dưới ô mật khẩu: 'Mật khẩu cần thêm ít nhất 1 chữ số (ví dụ: 1, 2, 3)'.",
            "dont": "Hiện popup đỏ giữa màn hình: 'Lỗi 400 Bad Request' rồi xóa sạch toàn bộ mật khẩu vừa gõ bắt điền lại."
          },
          {
            "id": 20,
            "title": "Giới hạn tối đa 4 màu chủ đạo trong thiết kế giao diện (chỉ dùng màu phụ khi thực sự cần thiết).",
            "desc": "",
            "why": "Đảo lộn quy ước màu sắc tâm lý (như nút Xóa tô màu xanh lá) làm phản xạ bấm của user bị sai, gây ra thao tác nhầm tai hại.",
            "how": [
              "Thao tác thiết kế cụ thể: Giới hạn tối đa 4 màu chủ đạo trong thiết kế giao diện (chỉ dùng màu phụ khi thực sự cần thiết)..",
              "Tuân thủ tuyệt đối quy ước: Đỏ là nguy hiểm/xóa, Xanh lá là thành công/tiếp tục, Vàng là cảnh báo.",
              "Không bao giờ chỉ dùng mỗi màu sắc để biểu thị trạng thái; bắt buộc phải có icon hoặc chữ đi kèm."
            ],
            "do": "Nút 'Hủy vé máy bay' dùng viền đỏ chữ đỏ, nút 'Giữ vé' dùng nền xanh nổi bật.",
            "dont": "Tô màu xanh lá bắt mắt cho nút 'Xóa sạch tài khoản' khiến user tưởng là nút bấm hoàn tất đăng ký."
          },
          {
            "id": 21,
            "title": "Cung cấp bảng chú thích (legend) nếu biểu đồ dùng nhiều màu sắc khác nhau.",
            "desc": "",
            "why": "Đảo lộn quy ước màu sắc tâm lý (như nút Xóa tô màu xanh lá) làm phản xạ bấm của user bị sai, gây ra thao tác nhầm tai hại.",
            "how": [
              "Thao tác thiết kế cụ thể: Cung cấp bảng chú thích (legend) nếu biểu đồ dùng nhiều màu sắc khác nhau..",
              "Tuân thủ tuyệt đối quy ước: Đỏ là nguy hiểm/xóa, Xanh lá là thành công/tiếp tục, Vàng là cảnh báo.",
              "Không bao giờ chỉ dùng mỗi màu sắc để biểu thị trạng thái; bắt buộc phải có icon hoặc chữ đi kèm."
            ],
            "do": "Nút 'Hủy vé máy bay' dùng viền đỏ chữ đỏ, nút 'Giữ vé' dùng nền xanh nổi bật.",
            "dont": "Tô màu xanh lá bắt mắt cho nút 'Xóa sạch tài khoản' khiến user tưởng là nút bấm hoàn tất đăng ký."
          },
          {
            "id": 22,
            "title": "Quy định định dạng dữ liệu (date, số điện thoại) thống nhất trên toàn app.",
            "desc": "",
            "why": "Không đáp ứng chuẩn yêu cầu 'Quy định định dạng dữ liệu (date, số điện thoại) thống nhất trên toàn app.' sẽ làm gián đoạn luồng tư duy tự nhiên của user, gây bối rối và làm tăng tỷ lệ bỏ dở tính năng.",
            "how": [
              "Thiết kế hiển thị trực quan và dễ tiếp cận cho: quy định định dạng dữ liệu (date, số điện thoại) thống nhất trên toàn app..",
              "Cung cấp tín hiệu phản hồi ngay tức thì để user nhận biết rõ kết quả thao tác.",
              "Đơn giản hóa số bước thực hiện và loại bỏ mọi rào cản thao tác thừa thãi."
            ],
            "do": "Giao diện xử lý rõ ràng yêu cầu: 'Quy định định dạng dữ liệu (date, số điện thoại) thống nhất trên toàn app.', phản hồi tức thì và hiển thị chỉ dẫn dễ hiểu.",
            "dont": "Thực hiện qua loa tiêu chí 'Quy định định dạng dữ liệu (date, số điện thoại) thống nhất trên toàn app.', để giao diện hoạt động khó hiểu hoặc thiếu phản hồi cần thiết."
          },
          {
            "id": 23,
            "title": "Trong form nhiều trang, giữ nguyên tiêu đề và đánh số trang tuần tự (ví dụ: Trang 1/3).",
            "desc": "",
            "why": "Không đáp ứng chuẩn yêu cầu 'Trong form nhiều trang, giữ nguyên tiêu đề và đánh số trang tuần tự (ví dụ: Trang 1/3).' sẽ làm gián đoạn luồng tư duy tự nhiên của user, gây bối rối và làm tăng tỷ lệ bỏ dở tính năng.",
            "how": [
              "Thiết kế hiển thị trực quan và dễ tiếp cận cho: trong form nhiều trang, giữ nguyên tiêu đề và đánh số trang tuần tự (ví dụ: trang 1/3)..",
              "Cung cấp tín hiệu phản hồi ngay tức thì để user nhận biết rõ kết quả thao tác.",
              "Đơn giản hóa số bước thực hiện và loại bỏ mọi rào cản thao tác thừa thãi."
            ],
            "do": "Giao diện xử lý rõ ràng yêu cầu: 'Trong form nhiều trang, giữ nguyên tiêu đề và đánh số trang tuần tự (ví dụ: Trang 1/3).', phản hồi tức thì và hiển thị chỉ dẫn dễ hiểu.",
            "dont": "Thực hiện qua loa tiêu chí 'Trong form nhiều trang, giữ nguyên tiêu đề và đánh số trang tuần tự (ví dụ: Trang 1/3).', để giao diện hoạt động khó hiểu hoặc thiếu phản hồi cần thiết."
          },
          {
            "id": 24,
            "title": "Tooltip hoặc hướng dẫn nhập liệu phải chi tiết, bổ ích hơn là chỉ lặp lại label của trường.",
            "desc": "",
            "why": "Không đánh dấu trường bắt buộc khiến user điền thiếu rồi bị chặn submit, gây mất thời gian và ức chế tâm lý.",
            "how": [
              "Thao tác thiết kế cụ thể: Tooltip hoặc hướng dẫn nhập liệu phải chi tiết, bổ ích hơn là chỉ lặp lại label của trường..",
              "Gắn dấu sao đỏ (*) rõ ràng ở nhãn các ô bắt buộc, hoặc ghi nhãn '(Không bắt buộc)' ở ô phụ.",
              "Dùng placeholder làm ví dụ minh họa cách điền chứ không thay thế cho nhãn trường (label)."
            ],
            "do": "Nhãn: 'Email công ty *', placeholder: 'Ví dụ: hotro@congty.vn' - gõ sai định dạng báo đỏ ngay dưới chân ô.",
            "dont": "Ẩn hết label, chỉ để placeholder, khi gõ chữ vào thì biến mất không nhớ ô đó đang hỏi ngày sinh hay ngày cấp."
          },
          {
            "id": 25,
            "title": "Đưa thông tin quan trọng nhất lên đầu câu thông báo hoặc hướng dẫn.",
            "desc": "",
            "why": "Gặp sự cố thanh toán hay kẹt quy trình mà không có chỗ hỏi đáp sẽ biến người dùng thành khách hàng giận dữ đòi xóa app.",
            "how": [
              "Thao tác thiết kế cụ thể: Đưa thông tin quan trọng nhất lên đầu câu thông báo hoặc hướng dẫn..",
              "Đặt icon dấu hỏi (?) hoặc nút Trợ giúp ngay tại chỗ user đang gặp khúc mắc.",
              "Mở tài liệu hướng dẫn dạng slide panel bên phải để user vừa đọc vừa thao tác tiếp."
            ],
            "do": "Cạnh ô 'Mã số thuế doanh nghiệp' có icon '?' nhỏ, bấm vào hiện ví dụ hóa đơn thực tế chỉ rõ chỗ lấy mã.",
            "dont": "Bấm nút Trợ giúp là trang web nhảy sang một website tài liệu hoàn toàn khác, làm mất sạch form đang nhập dở."
          },
          {
            "id": 26,
            "title": "Đặt tên hành động (action) nhất quán trên tất cả các nút gợi ý của hệ thống.",
            "desc": "",
            "why": "Không đáp ứng chuẩn yêu cầu 'Đặt tên hành động (action) nhất quán trên tất cả các nút gợi ý của hệ thống.' sẽ làm gián đoạn luồng tư duy tự nhiên của user, gây bối rối và làm tăng tỷ lệ bỏ dở tính năng.",
            "how": [
              "Thiết kế hiển thị trực quan và dễ tiếp cận cho: đặt tên hành động (action) nhất quán trên tất cả các nút gợi ý của hệ thống..",
              "Cung cấp tín hiệu phản hồi ngay tức thì để user nhận biết rõ kết quả thao tác.",
              "Đơn giản hóa số bước thực hiện và loại bỏ mọi rào cản thao tác thừa thãi."
            ],
            "do": "Giao diện xử lý rõ ràng yêu cầu: 'Đặt tên hành động (action) nhất quán trên tất cả các nút gợi ý của hệ thống.', phản hồi tức thì và hiển thị chỉ dẫn dễ hiểu.",
            "dont": "Thực hiện qua loa tiêu chí 'Đặt tên hành động (action) nhất quán trên tất cả các nút gợi ý của hệ thống.', để giao diện hoạt động khó hiểu hoặc thiếu phản hồi cần thiết."
          },
          {
            "id": 27,
            "title": "Tên của lựa chọn trong menu phải trùng khớp với tiêu đề của trang đích khi click vào.",
            "desc": "",
            "why": "Cấu trúc menu lộn xộn hoặc đặt ở vị trí lạ đời làm user bị lạc, không biết mình đang ở đâu và phải thoát ra ngoài bằng cách nào.",
            "how": [
              "Thao tác thiết kế cụ thể: Tên của lựa chọn trong menu phải trùng khớp với tiêu đề của trang đích khi click vào..",
              "Đặt thanh điều hướng chính ở vị trí quen thuộc (thanh ngang trên đỉnh hoặc thanh dock dưới đáy app).",
              "Gắn thanh breadcrumbs cho các trang sâu từ 2 cấp trở lên để user click nhảy ngược về trang cha tức thì."
            ],
            "do": "Vào mục 'Cài đặt » Tài khoản » Đổi mật khẩu', thanh breadcrumbs cho phép bấm thẳng vào 'Tài khoản' để quay lại.",
            "dont": "Vào sâu 3 tầng menu con nhưng thanh sidebar không sáng mục nào, không có nút back, user phải bấm reload trang chủ."
          }
        ]
      },
      {
        "id": 5,
        "name": "Error prevention",
        "criteria": [
          {
            "id": 1,
            "title": "Thiết lập các ràng buộc (constraints) để chủ động ngăn user nhập sai dữ liệu ngay từ đầu.",
            "desc": "",
            "why": "Để khách hàng điền hết một form dài ngoằng rồi mới bấm Submit và hiện cả tá lỗi đỏ sẽ khiến họ nản lòng và tắt tab ngay lập tức.",
            "how": [
              "Bài học Scout24 & EQ Bank: Áp dụng Inline Validation xác thực từng trường ngay khi user vừa rời chuột (onBlur).",
              "Hiện dấu tích xanh ngay bên cạnh khi thông tin hợp lệ (tạo cảm giác hoàn thành và khích lệ tâm lý).",
              "Nếu sai định dạng (ví dụ: thiếu @ trong email), chỉ rõ lỗi bằng ngôn từ nhã nhặn ngay dưới ô nhập liệu."
            ],
            "do": "Nhập xong mật khẩu có đủ 8 ký tự và chữ số -> Hiện dấu tích xanh nhẹ nhàng; ô số điện thoại tự động format (090) 123-4567.",
            "dont": "Bấm nút 'Đăng ký tài khoản' thì trang web reload trắng xóa và hiện một dòng chữ đỏ ở tít trên đầu: 'Dữ liệu không hợp lệ'."
          },
          {
            "id": 2,
            "title": "Điền sẵn các giá trị mặc định thông minh, hiển thị ví dụ mẫu trong placeholder và giới hạn độ dài ký tự.",
            "desc": "",
            "why": "Để một ô nhập số tiền trống trơn và bắt người dùng tự nghĩ con số sẽ tạo ra sự ngập ngừng (không biết ủng hộ bao nhiêu là vừa) và làm giảm tỷ lệ chuyển đổi.",
            "how": [
              "Bài học Heifer International: Neo giá sẵn 3 mức đóng góp trực quan theo mùa ($20, $50, $100) và chọn sẵn mức ở giữa ($50).",
              "Gắn mỗi mức tiền với một kết quả đời thực cụ thể: '$20 = 1 đàn gà giống | $50 = 1 con dê sinh sản | $100 = Nguồn nước sạch cho 1 hộ gia đình'.",
              "Vẫn để ô 'Số tiền khác' ở cuối cho những ai muốn tự nhập con số tùy ý."
            ],
            "do": "3 nút chọn nhanh số tiền: '[200.000đ - 10 bữa ăn] | [500.000đ (Chọn nhiều nhất) - 1 tủ sách] | [1.000.000đ - Học bổng 1 kỳ]'.",
            "dont": "Form quyên góp chỉ có một ô input trắng tinh bắt người dùng tự gõ số tiền mà không có bất kỳ con số gợi ý hay ngữ cảnh nào."
          },
          {
            "id": 3,
            "title": "Nếu phát hiện trường lỗi, tự động focus hoặc highlight trường đó để user biết sửa.",
            "desc": "",
            "why": "Gõ xong cả form dài mà lỡ tay đóng tab bị mất trắng dữ liệu sẽ khiến user ức chế tột độ và có thể bỏ rơi app ngay lập tức.",
            "how": [
              "Thao tác thiết kế cụ thể: Nếu phát hiện trường lỗi, tự động focus hoặc highlight trường đó để user biết sửa..",
              "Tự động lưu nháp (Auto-save) sau mỗi 2 giây ngừng gõ và lưu vào local storage trình duyệt.",
              "Phục hồi nguyên vẹn các trường đã nhập khi user lỡ tay reload trang hoặc bị rớt mạng."
            ],
            "do": "Mỗi khi user dừng gõ bài viết, góc màn hình hiện chữ mờ: 'Đã lưu nháp tự động lúc 14:02'.",
            "dont": "User điền form thanh toán 20 ô, lỡ tay bấm quẹt ngón tay back trang là mất sạch, phải gõ lại từ đầu."
          },
          {
            "id": 4,
            "title": "Giải thích rõ định dạng yêu cầu của từng trường và validate dữ liệu thời gian thực (real-time).",
            "desc": "",
            "why": "Không đáp ứng chuẩn yêu cầu 'Giải thích rõ định dạng yêu cầu của từng trường và validate dữ liệu thời gian thực (real-time).' sẽ làm gián đoạn luồng tư duy tự nhiên của user, gây bối rối và làm tăng tỷ lệ bỏ dở tính năng.",
            "how": [
              "Thiết kế hiển thị trực quan và dễ tiếp cận cho: giải thích rõ định dạng yêu cầu của từng trường và validate dữ liệu thời gian thực (real-time)..",
              "Cung cấp tín hiệu phản hồi ngay tức thì để user nhận biết rõ kết quả thao tác.",
              "Đơn giản hóa số bước thực hiện và loại bỏ mọi rào cản thao tác thừa thãi."
            ],
            "do": "Giao diện xử lý rõ ràng yêu cầu: 'Giải thích rõ định dạng yêu cầu của từng trường và validate dữ liệu thời gian thực (real-time).', phản hồi tức thì và hiển thị chỉ dẫn dễ hiểu.",
            "dont": "Thực hiện qua loa tiêu chí 'Giải thích rõ định dạng yêu cầu của từng trường và validate dữ liệu thời gian thực (real-time).', để giao diện hoạt động khó hiểu hoặc thiếu phản hồi cần thiết."
          },
          {
            "id": 5,
            "title": "Nếu tìm kiếm không có kết quả, gợi ý từ khóa liên quan hoặc cách sửa truy vấn.",
            "desc": "",
            "why": "Tìm kiếm không ra kết quả mà quăng ra màn hình trắng trơn làm user tưởng app không có hàng và bỏ sang sàn khác mua.",
            "how": [
              "Thao tác thiết kế cụ thể: Nếu tìm kiếm không có kết quả, gợi ý từ khóa liên quan hoặc cách sửa truy vấn..",
              "Khi không có kết quả, gợi ý các từ khóa gần đúng hoặc hiển thị danh mục sản phẩm phổ biến.",
              "Hỗ trợ tìm kiếm chịu lỗi chính tả (ví dụ: gõ 'sámung' vẫn tìm được 'Samsung')."
            ],
            "do": "Hiện thông báo: 'Không tìm thấy áo sơ mi caro đỏ. Bạn thử xem các mẫu áo sơ mi khác bên dưới nhé!' kèm 4 gợi ý.",
            "dont": "Màn hình trắng xóa kèm chữ đỏ cộc lốc '0 items found' và không có bất kỳ nút nào để quay lại."
          },
          {
            "id": 6,
            "title": "Yêu cầu confirm bằng popup/modal trước khi user thực hiện hành động phá hủy dữ liệu (xóa, hủy...).",
            "desc": "",
            "why": "Gõ xong cả form dài mà lỡ tay đóng tab bị mất trắng dữ liệu sẽ khiến user ức chế tột độ và có thể bỏ rơi app ngay lập tức.",
            "how": [
              "Thao tác thiết kế cụ thể: Yêu cầu confirm bằng popup/modal trước khi user thực hiện hành động phá hủy dữ liệu (xóa, hủy...)..",
              "Tự động lưu nháp (Auto-save) sau mỗi 2 giây ngừng gõ và lưu vào local storage trình duyệt.",
              "Phục hồi nguyên vẹn các trường đã nhập khi user lỡ tay reload trang hoặc bị rớt mạng."
            ],
            "do": "Mỗi khi user dừng gõ bài viết, góc màn hình hiện chữ mờ: 'Đã lưu nháp tự động lúc 14:02'.",
            "dont": "User điền form thanh toán 20 ô, lỡ tay bấm quẹt ngón tay back trang là mất sạch, phải gõ lại từ đầu."
          },
          {
            "id": 7,
            "title": "Sử dụng định dạng ngày tháng, tiền tệ... phù hợp với văn hóa của user mục tiêu.",
            "desc": "",
            "why": "Nhập số tiền dài mà không có dấu phân cách hàng nghìn khiến mắt bị hoa, rất dễ gõ thừa hoặc thiếu số 0 dẫn đến chuyển nhầm tiền.",
            "how": [
              "Thao tác thiết kế cụ thể: Sử dụng định dạng ngày tháng, tiền tệ... phù hợp với văn hóa của user mục tiêu..",
              "Tự động thêm dấu chấm/phẩy phân tách hàng nghìn theo thời gian thực khi user vừa gõ (1000000 -> 1.000.000).",
              "Gắn cố định nhãn đơn vị tiền tệ (đ, VNĐ) cạnh ô input, không bắt user tự gõ bằng tay."
            ],
            "do": "Gõ '5000000' thì ô input tự format thành '5.000.000 đ' kèm dòng chữ 'Năm triệu đồng' bên dưới.",
            "dont": "Để ô nhập trơ trọi chuỗi số '50000000' không dấu phân tách, user phải tự đếm từng số 0 bằng mắt."
          },
          {
            "id": 8,
            "title": "Phân biệt rõ ràng giữa trường bắt buộc (required) và trường tùy chọn (optional).",
            "desc": "",
            "why": "Không đánh dấu trường bắt buộc khiến user điền thiếu rồi bị chặn submit, gây mất thời gian và ức chế tâm lý.",
            "how": [
              "Thao tác thiết kế cụ thể: Phân biệt rõ ràng giữa trường bắt buộc (required) và trường tùy chọn (optional)..",
              "Gắn dấu sao đỏ (*) rõ ràng ở nhãn các ô bắt buộc, hoặc ghi nhãn '(Không bắt buộc)' ở ô phụ.",
              "Dùng placeholder làm ví dụ minh họa cách điền chứ không thay thế cho nhãn trường (label)."
            ],
            "do": "Nhãn: 'Email công ty *', placeholder: 'Ví dụ: hotro@congty.vn' - gõ sai định dạng báo đỏ ngay dưới chân ô.",
            "dont": "Ẩn hết label, chỉ để placeholder, khi gõ chữ vào thì biến mất không nhớ ô đó đang hỏi ngày sinh hay ngày cấp."
          },
          {
            "id": 9,
            "title": "Dùng ký tự gợi ý trực quan (ví dụ: dấu gạch ngang) để biểu thị độ dài/cấu trúc chuỗi yêu cầu.",
            "desc": "",
            "why": "Không đáp ứng chuẩn yêu cầu 'Dùng ký tự gợi ý trực quan (ví dụ: dấu gạch ngang) để biểu thị độ dài/cấu trúc chuỗi yêu cầu.' sẽ làm gián đoạn luồng tư duy tự nhiên của user, gây bối rối và làm tăng tỷ lệ bỏ dở tính năng.",
            "how": [
              "Thiết kế hiển thị trực quan và dễ tiếp cận cho: dùng ký tự gợi ý trực quan (ví dụ: dấu gạch ngang) để biểu thị độ dài/cấu trúc chuỗi yêu cầu..",
              "Cung cấp tín hiệu phản hồi ngay tức thì để user nhận biết rõ kết quả thao tác.",
              "Đơn giản hóa số bước thực hiện và loại bỏ mọi rào cản thao tác thừa thãi."
            ],
            "do": "Giao diện xử lý rõ ràng yêu cầu: 'Dùng ký tự gợi ý trực quan (ví dụ: dấu gạch ngang) để biểu thị độ dài/cấu trúc chuỗi yêu cầu.', phản hồi tức thì và hiển thị chỉ dẫn dễ hiểu.",
            "dont": "Thực hiện qua loa tiêu chí 'Dùng ký tự gợi ý trực quan (ví dụ: dấu gạch ngang) để biểu thị độ dài/cấu trúc chuỗi yêu cầu.', để giao diện hoạt động khó hiểu hoặc thiếu phản hồi cần thiết."
          },
          {
            "id": 10,
            "title": "Thiết lập hệ thống không phân biệt chữ hoa chữ thường (case-insensitive) khi nhập liệu nếu có thể.",
            "desc": "",
            "why": "Không đánh dấu trường bắt buộc khiến user điền thiếu rồi bị chặn submit, gây mất thời gian và ức chế tâm lý.",
            "how": [
              "Thao tác thiết kế cụ thể: Thiết lập hệ thống không phân biệt chữ hoa chữ thường (case-insensitive) khi nhập liệu nếu có thể..",
              "Gắn dấu sao đỏ (*) rõ ràng ở nhãn các ô bắt buộc, hoặc ghi nhãn '(Không bắt buộc)' ở ô phụ.",
              "Dùng placeholder làm ví dụ minh họa cách điền chứ không thay thế cho nhãn trường (label)."
            ],
            "do": "Nhãn: 'Email công ty *', placeholder: 'Ví dụ: hotro@congty.vn' - gõ sai định dạng báo đỏ ngay dưới chân ô.",
            "dont": "Ẩn hết label, chỉ để placeholder, khi gõ chữ vào thì biến mất không nhớ ô đó đang hỏi ngày sinh hay ngày cấp."
          },
          {
            "id": 11,
            "title": "Sử dụng đúng loại nút bấm đại diện cho đúng hành động tương ứng.",
            "desc": "",
            "why": "Nút bấm quá bé hoặc đặt sát sạt nhau trên mobile khiến ngón tay bấm trượt liên tục, gây bực mình và dễ kích hoạt nhầm tính năng.",
            "how": [
              "Thao tác thiết kế cụ thể: Sử dụng đúng loại nút bấm đại diện cho đúng hành động tương ứng..",
              "Thiết kế vùng chạm (touch target) tối thiểu 44x44px cho mọi nút bấm, icon và link trên điện thoại.",
              "Đặt khoảng cách giữa 2 nút bấm cạnh nhau tối thiểu 10-12px để không bị bấm nhầm nút bên cạnh."
            ],
            "do": "Nút 'Đặt hàng' nằm cố định ở đáy màn hình điện thoại với chiều cao 48px, bấm bằng ngón cái cực nhạy.",
            "dont": "Hai nút 'Chấp nhận' và 'Từ chối' bé tí xíu 18px nằm dính sát vào nhau, bấm ngón tay hay bị trúng nhầm."
          },
          {
            "id": 12,
            "title": "Cung cấp các lựa chọn rõ ràng, không mâu thuẫn trong các hộp thoại confirm.",
            "desc": "",
            "why": "Gõ xong cả form dài mà lỡ tay đóng tab bị mất trắng dữ liệu sẽ khiến user ức chế tột độ và có thể bỏ rơi app ngay lập tức.",
            "how": [
              "Thao tác thiết kế cụ thể: Cung cấp các lựa chọn rõ ràng, không mâu thuẫn trong các hộp thoại confirm..",
              "Tự động lưu nháp (Auto-save) sau mỗi 2 giây ngừng gõ và lưu vào local storage trình duyệt.",
              "Phục hồi nguyên vẹn các trường đã nhập khi user lỡ tay reload trang hoặc bị rớt mạng."
            ],
            "do": "Mỗi khi user dừng gõ bài viết, góc màn hình hiện chữ mờ: 'Đã lưu nháp tự động lúc 14:02'.",
            "dont": "User điền form thanh toán 20 ô, lỡ tay bấm quẹt ngón tay back trang là mất sạch, phải gõ lại từ đầu."
          },
          {
            "id": 13,
            "title": "Sử dụng giá trị mặc định hợp lý trong form hoặc modal để giảm thao tác nhập liệu.",
            "desc": "",
            "why": "Không đánh dấu trường bắt buộc khiến user điền thiếu rồi bị chặn submit, gây mất thời gian và ức chế tâm lý.",
            "how": [
              "Thao tác thiết kế cụ thể: Sử dụng giá trị mặc định hợp lý trong form hoặc modal để giảm thao tác nhập liệu..",
              "Gắn dấu sao đỏ (*) rõ ràng ở nhãn các ô bắt buộc, hoặc ghi nhãn '(Không bắt buộc)' ở ô phụ.",
              "Dùng placeholder làm ví dụ minh họa cách điền chứ không thay thế cho nhãn trường (label)."
            ],
            "do": "Nhãn: 'Email công ty *', placeholder: 'Ví dụ: hotro@congty.vn' - gõ sai định dạng báo đỏ ngay dưới chân ô.",
            "dont": "Ẩn hết label, chỉ để placeholder, khi gõ chữ vào thì biến mất không nhớ ô đó đang hỏi ngày sinh hay ngày cấp."
          },
          {
            "id": 14,
            "title": "Sử dụng âm thanh cảnh báo lỗi tinh tế, không chói tai.",
            "desc": "",
            "why": "Thông báo lỗi chung chung kiểu 'Có lỗi xảy ra' làm user bế tắc vì không biết mình sai ở đâu và phải sửa thế nào.",
            "how": [
              "Thao tác thiết kế cụ thể: Sử dụng âm thanh cảnh báo lỗi tinh tế, không chói tai..",
              "Chỉ rõ đích danh ô bị sai và cách sửa cụ thể bằng ngôn từ lịch sự, mang tính xây dựng.",
              "Tự động cuộn trang (auto-scroll) và trỏ tiêu điểm (focus) vào ô đầu tiên bị lỗi."
            ],
            "do": "Báo đỏ dưới ô mật khẩu: 'Mật khẩu cần thêm ít nhất 1 chữ số (ví dụ: 1, 2, 3)'.",
            "dont": "Hiện popup đỏ giữa màn hình: 'Lỗi 400 Bad Request' rồi xóa sạch toàn bộ mật khẩu vừa gõ bắt điền lại."
          },
          {
            "id": 15,
            "title": "Viết thông báo lỗi lịch sự, mang tính xây dựng, chỉ cách khắc phục thay vì đổ lỗi cho user.",
            "desc": "",
            "why": "Thông báo lỗi chung chung kiểu 'Có lỗi xảy ra' làm user bế tắc vì không biết mình sai ở đâu và phải sửa thế nào.",
            "how": [
              "Thao tác thiết kế cụ thể: Viết thông báo lỗi lịch sự, mang tính xây dựng, chỉ cách khắc phục thay vì đổ lỗi cho user..",
              "Chỉ rõ đích danh ô bị sai và cách sửa cụ thể bằng ngôn từ lịch sự, mang tính xây dựng.",
              "Tự động cuộn trang (auto-scroll) và trỏ tiêu điểm (focus) vào ô đầu tiên bị lỗi."
            ],
            "do": "Báo đỏ dưới ô mật khẩu: 'Mật khẩu cần thêm ít nhất 1 chữ số (ví dụ: 1, 2, 3)'.",
            "dont": "Hiện popup đỏ giữa màn hình: 'Lỗi 400 Bad Request' rồi xóa sạch toàn bộ mật khẩu vừa gõ bắt điền lại."
          },
          {
            "id": 16,
            "title": "Tránh dùng dấu chấm than (!) trong thông báo lỗi để không tạo cảm giác đe dọa user.",
            "desc": "",
            "why": "Thông báo lỗi chung chung kiểu 'Có lỗi xảy ra' làm user bế tắc vì không biết mình sai ở đâu và phải sửa thế nào.",
            "how": [
              "Thao tác thiết kế cụ thể: Tránh dùng dấu chấm than (!) trong thông báo lỗi để không tạo cảm giác đe dọa user..",
              "Chỉ rõ đích danh ô bị sai và cách sửa cụ thể bằng ngôn từ lịch sự, mang tính xây dựng.",
              "Tự động cuộn trang (auto-scroll) và trỏ tiêu điểm (focus) vào ô đầu tiên bị lỗi."
            ],
            "do": "Báo đỏ dưới ô mật khẩu: 'Mật khẩu cần thêm ít nhất 1 chữ số (ví dụ: 1, 2, 3)'.",
            "dont": "Hiện popup đỏ giữa màn hình: 'Lỗi 400 Bad Request' rồi xóa sạch toàn bộ mật khẩu vừa gõ bắt điền lại."
          },
          {
            "id": 17,
            "title": "Viết lời nhắc (prompt) ngắn gọn, rõ nghĩa, đi thẳng vào vấn đề.",
            "desc": "",
            "why": "Không đáp ứng chuẩn yêu cầu 'Viết lời nhắc (prompt) ngắn gọn, rõ nghĩa, đi thẳng vào vấn đề.' sẽ làm gián đoạn luồng tư duy tự nhiên của user, gây bối rối và làm tăng tỷ lệ bỏ dở tính năng.",
            "how": [
              "Thiết kế hiển thị trực quan và dễ tiếp cận cho: viết lời nhắc (prompt) ngắn gọn, rõ nghĩa, đi thẳng vào vấn đề..",
              "Cung cấp tín hiệu phản hồi ngay tức thì để user nhận biết rõ kết quả thao tác.",
              "Đơn giản hóa số bước thực hiện và loại bỏ mọi rào cản thao tác thừa thãi."
            ],
            "do": "Giao diện xử lý rõ ràng yêu cầu: 'Viết lời nhắc (prompt) ngắn gọn, rõ nghĩa, đi thẳng vào vấn đề.', phản hồi tức thì và hiển thị chỉ dẫn dễ hiểu.",
            "dont": "Thực hiện qua loa tiêu chí 'Viết lời nhắc (prompt) ngắn gọn, rõ nghĩa, đi thẳng vào vấn đề.', để giao diện hoạt động khó hiểu hoặc thiếu phản hồi cần thiết."
          },
          {
            "id": 18,
            "title": "Thông báo lỗi cần chỉ rõ mức độ nghiêm trọng của lỗi.",
            "desc": "",
            "why": "Thông báo lỗi chung chung kiểu 'Có lỗi xảy ra' làm user bế tắc vì không biết mình sai ở đâu và phải sửa thế nào.",
            "how": [
              "Thao tác thiết kế cụ thể: Thông báo lỗi cần chỉ rõ mức độ nghiêm trọng của lỗi..",
              "Chỉ rõ đích danh ô bị sai và cách sửa cụ thể bằng ngôn từ lịch sự, mang tính xây dựng.",
              "Tự động cuộn trang (auto-scroll) và trỏ tiêu điểm (focus) vào ô đầu tiên bị lỗi."
            ],
            "do": "Báo đỏ dưới ô mật khẩu: 'Mật khẩu cần thêm ít nhất 1 chữ số (ví dụ: 1, 2, 3)'.",
            "dont": "Hiện popup đỏ giữa màn hình: 'Lỗi 400 Bad Request' rồi xóa sạch toàn bộ mật khẩu vừa gõ bắt điền lại."
          },
          {
            "id": 19,
            "title": "Chỉ ra nguyên nhân gây lỗi trong nội dung thông báo lỗi.",
            "desc": "",
            "why": "Thông báo lỗi chung chung kiểu 'Có lỗi xảy ra' làm user bế tắc vì không biết mình sai ở đâu và phải sửa thế nào.",
            "how": [
              "Thao tác thiết kế cụ thể: Chỉ ra nguyên nhân gây lỗi trong nội dung thông báo lỗi..",
              "Chỉ rõ đích danh ô bị sai và cách sửa cụ thể bằng ngôn từ lịch sự, mang tính xây dựng.",
              "Tự động cuộn trang (auto-scroll) và trỏ tiêu điểm (focus) vào ô đầu tiên bị lỗi."
            ],
            "do": "Báo đỏ dưới ô mật khẩu: 'Mật khẩu cần thêm ít nhất 1 chữ số (ví dụ: 1, 2, 3)'.",
            "dont": "Hiện popup đỏ giữa màn hình: 'Lỗi 400 Bad Request' rồi xóa sạch toàn bộ mật khẩu vừa gõ bắt điền lại."
          },
          {
            "id": 20,
            "title": "Hướng dẫn cụ thể các bước user cần làm để sửa lỗi.",
            "desc": "",
            "why": "Gặp sự cố thanh toán hay kẹt quy trình mà không có chỗ hỏi đáp sẽ biến người dùng thành khách hàng giận dữ đòi xóa app.",
            "how": [
              "Thao tác thiết kế cụ thể: Hướng dẫn cụ thể các bước user cần làm để sửa lỗi..",
              "Đặt icon dấu hỏi (?) hoặc nút Trợ giúp ngay tại chỗ user đang gặp khúc mắc.",
              "Mở tài liệu hướng dẫn dạng slide panel bên phải để user vừa đọc vừa thao tác tiếp."
            ],
            "do": "Cạnh ô 'Mã số thuế doanh nghiệp' có icon '?' nhỏ, bấm vào hiện ví dụ hóa đơn thực tế chỉ rõ chỗ lấy mã.",
            "dont": "Bấm nút Trợ giúp là trang web nhảy sang một website tài liệu hoàn toàn khác, làm mất sạch form đang nhập dở."
          },
          {
            "id": 21,
            "title": "Cung cấp các mức độ chi tiết thông báo lỗi khác nhau cho user mới và user chuyên nghiệp.",
            "desc": "",
            "why": "User thao tác nghiệp vụ hàng ngày (kế toán, thu ngân) sẽ rất mỏi tay và chậm tiến độ nếu bắt buộc phải cầm chuột bấm từng ô.",
            "how": [
              "Thao tác thiết kế cụ thể: Cung cấp các mức độ chi tiết thông báo lỗi khác nhau cho user mới và user chuyên nghiệp..",
              "Hỗ trợ các tổ hợp phím tắt chuẩn: Cmd/Ctrl + S (Lưu), Esc (Đóng modal), Enter (Submit), Phím Tab (Nhảy ô).",
              "Hiển thị gợi ý phím tắt ngay trong tooltip khi rê chuột qua nút bấm."
            ],
            "do": "Trong ô tìm kiếm: Bấm phím '/' là con trỏ tự động nhảy vào ô search, bấm 'Esc' để thoát ra.",
            "dont": "Không hỗ trợ phím Tab, user gõ xong ô Họ tên phải nhấc tay cầm chuột click sang ô Số điện thoại."
          },
          {
            "id": 22,
            "title": "Đặt các nút nguy hiểm (như Xóa hết) cách xa các nút dùng thường xuyên để tránh click nhầm.",
            "desc": "",
            "why": "Thao tác xóa nếu không có đường lui sẽ làm mất vĩnh viễn công sức nhập liệu của user, gây hoảng loạn và tạo ra các khiếu nại gay gắt.",
            "how": [
              "Thao tác thiết kế cụ thể: Đặt các nút nguy hiểm (như Xóa hết) cách xa các nút dùng thường xuyên để tránh click nhầm..",
              "Hiện toast 'Hoàn tác' (Undo) trong 5-7 giây ngay góc màn hình sau khi bấm xóa.",
              "Chuyển tài liệu vào thùng rác tạm lưu giữ 30 ngày trước khi dọn sạch hoàn toàn."
            ],
            "do": "Sau khi xóa chiến dịch: Hiện toast 'Đã chuyển vào thùng rác' kèm nút 'Hoàn tác (5s)'.",
            "dont": "Bấm nút xóa là database xóa thẳng tay, mất toàn bộ lịch sử không thể nào cứu lại."
          },
          {
            "id": 23,
            "title": "Hiển thị số ký tự tối đa được phép nhập trực tiếp trên form.",
            "desc": "",
            "why": "Không đáp ứng chuẩn yêu cầu 'Hiển thị số ký tự tối đa được phép nhập trực tiếp trên form.' sẽ làm gián đoạn luồng tư duy tự nhiên của user, gây bối rối và làm tăng tỷ lệ bỏ dở tính năng.",
            "how": [
              "Thiết kế hiển thị trực quan và dễ tiếp cận cho: hiển thị số ký tự tối đa được phép nhập trực tiếp trên form..",
              "Cung cấp tín hiệu phản hồi ngay tức thì để user nhận biết rõ kết quả thao tác.",
              "Đơn giản hóa số bước thực hiện và loại bỏ mọi rào cản thao tác thừa thãi."
            ],
            "do": "Giao diện xử lý rõ ràng yêu cầu: 'Hiển thị số ký tự tối đa được phép nhập trực tiếp trên form.', phản hồi tức thì và hiển thị chỉ dẫn dễ hiểu.",
            "dont": "Thực hiện qua loa tiêu chí 'Hiển thị số ký tự tối đa được phép nhập trực tiếp trên form.', để giao diện hoạt động khó hiểu hoặc thiếu phản hồi cần thiết."
          }
        ]
      },
      {
        "id": 6,
        "name": "Recognition rather than recall",
        "criteria": [
          {
            "id": 1,
            "title": "Hiển thị các đề xuất cá nhân hóa dựa trên lịch sử hoạt động trước đó của user.",
            "desc": "",
            "why": "Bắt khách hàng đọc hiểu và so sánh 15 bảng biểu phí dịch vụ với hàng chục điều khoản kỹ thuật sẽ gây tê liệt quyết định và khiến họ thoát trang mà không đăng ký.",
            "how": [
              "Bài học Direct Energy: Xây dựng công cụ chọn gói thông minh 2 bước (Plan Recommendation Wizard): hỏi số người trong nhà và thiết bị sử dụng chính.",
              "Tự động tính toán mức tiêu thụ ước tính và đề xuất đúng 1 gói cước phù hợp nhất kèm nhãn 'Tối ưu chi phí nhất cho gia đình bạn'.",
              "Vẫn cung cấp nút 'Xem tất cả 15 gói' cho nhóm khách hàng chuyên gia muốn tự tay đối chiếu chi tiết."
            ],
            "do": "Hộp chọn nhanh: 'Bạn ở nhà riêng hay chung cư? -> Nhà bạn có mấy người? -> Gợi ý: Gói Cố Định 12 Tháng (Tiết kiệm khoảng 450.000đ/tháng)'.",
            "dont": "Bày một bảng dữ liệu Excel 15 cột với các chỉ số kWh, phí hòa mạng, hệ số công suất rồi bắt người dùng tự lấy máy tính ra tính."
          },
          {
            "id": 2,
            "title": "Dùng khoảng trắng và ký hiệu để phân biệt rõ câu hỏi, hướng dẫn và ô nhập liệu của user.",
            "desc": "",
            "why": "Nhồi nhét quá nhiều nút bấm và chữ trên một màn hình làm user bị quá tải thông tin, không biết đâu là điểm nhấn quan trọng nhất.",
            "how": [
              "Thao tác thiết kế cụ thể: Dùng khoảng trắng và ký hiệu để phân biệt rõ câu hỏi, hướng dẫn và ô nhập liệu của user..",
              "Áp dụng Progressive Disclosure: Hiện 20% thông tin quan trọng nhất, các phần nâng cao giấu trong accordion.",
              "Dùng khoảng trắng (padding/margin) hào phóng để các khối thông tin tách biệt nhau có nhịp thở rõ ràng."
            ],
            "do": "Màn hình cài đặt: Mỗi khối tính năng là một card riêng biệt bo góc, có khoảng cách 24px thoáng đãng.",
            "dont": "Màn hình chi chít 50 dòng chữ nhỏ li ti dính sát nhau không có khoảng trống, nhìn như tờ sớ tra cứu."
          },
          {
            "id": 3,
            "title": "Sắp xếp menu điều hướng logic theo mô hình tinh thần của user để giảm tải ghi nhớ.",
            "desc": "",
            "why": "Bắt khách hàng đăng ký dùng thử nhưng không cho họ thấy giao diện phần mềm bên trong trông như thế nào sẽ tạo ra rào cản nghi ngại về độ khó sử dụng.",
            "how": [
              "Bài học FreshBooks: Đặt ảnh chụp màn hình thực tế (authentic UI screenshot) của dashboard quản lý hóa đơn ngay trên trang đăng ký dùng thử.",
              "Dùng hình ảnh người thật đang làm việc thực tế thay vì hình vẽ minh họa vector trừu tượng.",
              "Cho phép trải nghiệm bản demo tương tác ngắn (Interactive Product Tour) mà không bắt buộc tạo tài khoản trước."
            ],
            "do": "Cạnh form đăng ký: Ảnh chụp màn hình thật với chú thích: 'Giao diện tạo hóa đơn gửi khách trong 30 giây, không cần học kế toán'.",
            "dont": "Trang đăng ký chỉ có một form trống trơn kèm vài hình vẽ vector vô thưởng vô phạt không liên quan đến chức năng sản phẩm."
          },
          {
            "id": 4,
            "title": "Cho phép sửa đổi thông tin trực tiếp tại nơi hiển thị hoặc cung cấp link dẫn thẳng tới trang chỉnh sửa.",
            "desc": "",
            "why": "Không đáp ứng chuẩn yêu cầu 'Cho phép sửa đổi thông tin trực tiếp tại nơi hiển thị hoặc cung cấp link dẫn thẳng tới trang chỉnh sửa.' sẽ làm gián đoạn luồng tư duy tự nhiên của user, gây bối rối và làm tăng tỷ lệ bỏ dở tính năng.",
            "how": [
              "Thiết kế hiển thị trực quan và dễ tiếp cận cho: cho phép sửa đổi thông tin trực tiếp tại nơi hiển thị hoặc cung cấp link dẫn thẳng tới trang chỉnh sửa..",
              "Cung cấp tín hiệu phản hồi ngay tức thì để user nhận biết rõ kết quả thao tác.",
              "Đơn giản hóa số bước thực hiện và loại bỏ mọi rào cản thao tác thừa thãi."
            ],
            "do": "Giao diện xử lý rõ ràng yêu cầu: 'Cho phép sửa đổi thông tin trực tiếp tại nơi hiển thị hoặc cung cấp link dẫn thẳng tới trang chỉnh sửa.', phản hồi tức thì và hiển thị chỉ dẫn dễ hiểu.",
            "dont": "Thực hiện qua loa tiêu chí 'Cho phép sửa đổi thông tin trực tiếp tại nơi hiển thị hoặc cung cấp link dẫn thẳng tới trang chỉnh sửa.', để giao diện hoạt động khó hiểu hoặc thiếu phản hồi cần thiết."
          },
          {
            "id": 5,
            "title": "Đảm bảo định dạng hiển thị dữ liệu khớp hoàn toàn với định dạng lúc nhập liệu.",
            "desc": "",
            "why": "Không đánh dấu trường bắt buộc khiến user điền thiếu rồi bị chặn submit, gây mất thời gian và ức chế tâm lý.",
            "how": [
              "Thao tác thiết kế cụ thể: Đảm bảo định dạng hiển thị dữ liệu khớp hoàn toàn với định dạng lúc nhập liệu..",
              "Gắn dấu sao đỏ (*) rõ ràng ở nhãn các ô bắt buộc, hoặc ghi nhãn '(Không bắt buộc)' ở ô phụ.",
              "Dùng placeholder làm ví dụ minh họa cách điền chứ không thay thế cho nhãn trường (label)."
            ],
            "do": "Nhãn: 'Email công ty *', placeholder: 'Ví dụ: hotro@congty.vn' - gõ sai định dạng báo đỏ ngay dưới chân ô.",
            "dont": "Ẩn hết label, chỉ để placeholder, khi gõ chữ vào thì biến mất không nhớ ô đó đang hỏi ngày sinh hay ngày cấp."
          },
          {
            "id": 6,
            "title": "Hiển thị cách tính toán giá trị/kết quả rõ ràng nếu nó phụ thuộc vào nhiều biến số.",
            "desc": "",
            "why": "Tìm kiếm không ra kết quả mà quăng ra màn hình trắng trơn làm user tưởng app không có hàng và bỏ sang sàn khác mua.",
            "how": [
              "Thao tác thiết kế cụ thể: Hiển thị cách tính toán giá trị/kết quả rõ ràng nếu nó phụ thuộc vào nhiều biến số..",
              "Khi không có kết quả, gợi ý các từ khóa gần đúng hoặc hiển thị danh mục sản phẩm phổ biến.",
              "Hỗ trợ tìm kiếm chịu lỗi chính tả (ví dụ: gõ 'sámung' vẫn tìm được 'Samsung')."
            ],
            "do": "Hiện thông báo: 'Không tìm thấy áo sơ mi caro đỏ. Bạn thử xem các mẫu áo sơ mi khác bên dưới nhé!' kèm 4 gợi ý.",
            "dont": "Màn hình trắng xóa kèm chữ đỏ cộc lốc '0 items found' và không có bất kỳ nút nào để quay lại."
          },
          {
            "id": 7,
            "title": "Hỗ trợ lịch sử thao tác gần đây (lịch sử tìm kiếm, file đã mở) và lưu tạm thời (yêu thích, bookmark).",
            "desc": "",
            "why": "Tìm kiếm không ra kết quả mà quăng ra màn hình trắng trơn làm user tưởng app không có hàng và bỏ sang sàn khác mua.",
            "how": [
              "Thao tác thiết kế cụ thể: Hỗ trợ lịch sử thao tác gần đây (lịch sử tìm kiếm, file đã mở) và lưu tạm thời (yêu thích, bookmark)..",
              "Khi không có kết quả, gợi ý các từ khóa gần đúng hoặc hiển thị danh mục sản phẩm phổ biến.",
              "Hỗ trợ tìm kiếm chịu lỗi chính tả (ví dụ: gõ 'sámung' vẫn tìm được 'Samsung')."
            ],
            "do": "Hiện thông báo: 'Không tìm thấy áo sơ mi caro đỏ. Bạn thử xem các mẫu áo sơ mi khác bên dưới nhé!' kèm 4 gợi ý.",
            "dont": "Màn hình trắng xóa kèm chữ đỏ cộc lốc '0 items found' và không có bất kỳ nút nào để quay lại."
          },
          {
            "id": 8,
            "title": "Dùng tooltip, hướng dẫn nhanh từng bước (walkthrough) để giải thích các tính năng mới.",
            "desc": "",
            "why": "Gặp sự cố thanh toán hay kẹt quy trình mà không có chỗ hỏi đáp sẽ biến người dùng thành khách hàng giận dữ đòi xóa app.",
            "how": [
              "Thao tác thiết kế cụ thể: Dùng tooltip, hướng dẫn nhanh từng bước (walkthrough) để giải thích các tính năng mới..",
              "Đặt icon dấu hỏi (?) hoặc nút Trợ giúp ngay tại chỗ user đang gặp khúc mắc.",
              "Mở tài liệu hướng dẫn dạng slide panel bên phải để user vừa đọc vừa thao tác tiếp."
            ],
            "do": "Cạnh ô 'Mã số thuế doanh nghiệp' có icon '?' nhỏ, bấm vào hiện ví dụ hóa đơn thực tế chỉ rõ chỗ lấy mã.",
            "dont": "Bấm nút Trợ giúp là trang web nhảy sang một website tài liệu hoàn toàn khác, làm mất sạch form đang nhập dở."
          },
          {
            "id": 9,
            "title": "Định dạng các thông tin gợi ý rõ ràng, có cấu trúc tốt để dễ quét bằng mắt.",
            "desc": "",
            "why": "Không đáp ứng chuẩn yêu cầu 'Định dạng các thông tin gợi ý rõ ràng, có cấu trúc tốt để dễ quét bằng mắt.' sẽ làm gián đoạn luồng tư duy tự nhiên của user, gây bối rối và làm tăng tỷ lệ bỏ dở tính năng.",
            "how": [
              "Thiết kế hiển thị trực quan và dễ tiếp cận cho: định dạng các thông tin gợi ý rõ ràng, có cấu trúc tốt để dễ quét bằng mắt..",
              "Cung cấp tín hiệu phản hồi ngay tức thì để user nhận biết rõ kết quả thao tác.",
              "Đơn giản hóa số bước thực hiện và loại bỏ mọi rào cản thao tác thừa thãi."
            ],
            "do": "Giao diện xử lý rõ ràng yêu cầu: 'Định dạng các thông tin gợi ý rõ ràng, có cấu trúc tốt để dễ quét bằng mắt.', phản hồi tức thì và hiển thị chỉ dẫn dễ hiểu.",
            "dont": "Thực hiện qua loa tiêu chí 'Định dạng các thông tin gợi ý rõ ràng, có cấu trúc tốt để dễ quét bằng mắt.', để giao diện hoạt động khó hiểu hoặc thiếu phản hồi cần thiết."
          },
          {
            "id": 10,
            "title": "Làm mờ (gray out) hoặc ẩn hoàn toàn các tính năng, phím chức năng không khả dụng ở trạng thái hiện tại.",
            "desc": "",
            "why": "Không đáp ứng chuẩn yêu cầu 'Làm mờ (gray out) hoặc ẩn hoàn toàn các tính năng, phím chức năng không khả dụng ở trạng thái hiện tại.' sẽ làm gián đoạn luồng tư duy tự nhiên của user, gây bối rối và làm tăng tỷ lệ bỏ dở tính năng.",
            "how": [
              "Thiết kế hiển thị trực quan và dễ tiếp cận cho: làm mờ (gray out) hoặc ẩn hoàn toàn các tính năng, phím chức năng không khả dụng ở trạng thái hiện tại..",
              "Cung cấp tín hiệu phản hồi ngay tức thì để user nhận biết rõ kết quả thao tác.",
              "Đơn giản hóa số bước thực hiện và loại bỏ mọi rào cản thao tác thừa thãi."
            ],
            "do": "Giao diện xử lý rõ ràng yêu cầu: 'Làm mờ (gray out) hoặc ẩn hoàn toàn các tính năng, phím chức năng không khả dụng ở trạng thái hiện tại.', phản hồi tức thì và hiển thị chỉ dẫn dễ hiểu.",
            "dont": "Thực hiện qua loa tiêu chí 'Làm mờ (gray out) hoặc ẩn hoàn toàn các tính năng, phím chức năng không khả dụng ở trạng thái hiện tại.', để giao diện hoạt động khó hiểu hoặc thiếu phản hồi cần thiết."
          },
          {
            "id": 11,
            "title": "Nhóm các mục liên quan vào từng khu vực riêng biệt có tiêu đề phân biệt rõ ràng.",
            "desc": "",
            "why": "Không đáp ứng chuẩn yêu cầu 'Nhóm các mục liên quan vào từng khu vực riêng biệt có tiêu đề phân biệt rõ ràng.' sẽ làm gián đoạn luồng tư duy tự nhiên của user, gây bối rối và làm tăng tỷ lệ bỏ dở tính năng.",
            "how": [
              "Thiết kế hiển thị trực quan và dễ tiếp cận cho: nhóm các mục liên quan vào từng khu vực riêng biệt có tiêu đề phân biệt rõ ràng..",
              "Cung cấp tín hiệu phản hồi ngay tức thì để user nhận biết rõ kết quả thao tác.",
              "Đơn giản hóa số bước thực hiện và loại bỏ mọi rào cản thao tác thừa thãi."
            ],
            "do": "Giao diện xử lý rõ ràng yêu cầu: 'Nhóm các mục liên quan vào từng khu vực riêng biệt có tiêu đề phân biệt rõ ràng.', phản hồi tức thì và hiển thị chỉ dẫn dễ hiểu.",
            "dont": "Thực hiện qua loa tiêu chí 'Nhóm các mục liên quan vào từng khu vực riêng biệt có tiêu đề phân biệt rõ ràng.', để giao diện hoạt động khó hiểu hoặc thiếu phản hồi cần thiết."
          },
          {
            "id": 12,
            "title": "Menu GUI phải thể hiện trực quan những mục nào có thể click chọn.",
            "desc": "",
            "why": "Cấu trúc menu lộn xộn hoặc đặt ở vị trí lạ đời làm user bị lạc, không biết mình đang ở đâu và phải thoát ra ngoài bằng cách nào.",
            "how": [
              "Thao tác thiết kế cụ thể: Menu GUI phải thể hiện trực quan những mục nào có thể click chọn..",
              "Đặt thanh điều hướng chính ở vị trí quen thuộc (thanh ngang trên đỉnh hoặc thanh dock dưới đáy app).",
              "Gắn thanh breadcrumbs cho các trang sâu từ 2 cấp trở lên để user click nhảy ngược về trang cha tức thì."
            ],
            "do": "Vào mục 'Cài đặt » Tài khoản » Đổi mật khẩu', thanh breadcrumbs cho phép bấm thẳng vào 'Tài khoản' để quay lại.",
            "dont": "Vào sâu 3 tầng menu con nhưng thanh sidebar không sáng mục nào, không có nút back, user phải bấm reload trang chủ."
          }
        ]
      },
      {
        "id": 7,
        "name": "Flexibility and efficiency of use",
        "criteria": [
          {
            "id": 1,
            "title": "Dự đoán hành động tiếp theo của user dựa trên lịch sử thao tác gần nhất.",
            "desc": "",
            "why": "Bắt khách hàng chọn thêm các món đồ phụ trợ (rượu vang, món tráng miệng) ngay giữa luồng chọn món chính sẽ làm xao nhãng và tăng nguy cơ bỏ dở việc đặt món.",
            "how": [
              "Bài học Gousto: Đặt bước gợi ý mua thêm sản phẩm phụ trợ (Gousto Market) ngay trên màn hình xác nhận đơn hàng sau khi món chính đã được lưu an toàn.",
              "Thu nhỏ thông báo xác nhận thành 'Bước 1: Thực đơn chính đã chốt', dành không gian trang hiển thị 'Bước 2: Chọn thêm đồ uống & tráng miệng giao cùng hộp thực phẩm'.",
              "Cho phép bấm thêm vào đơn hàng chỉ bằng 1-click mà không cần nhập lại thông tin thẻ thanh toán hay địa chỉ nhận hàng."
            ],
            "do": "Màn hình hoàn tất đơn: 'Thực đơn tuần của bạn đã được lưu! Bạn có muốn thêm 1 chai vang đỏ nhập khẩu (+180.000đ) giao kèm vào thứ 6 không? [Thêm vào đơn hàng]'.",
            "dont": "Chèn một pop-up quảng cáo rượu vang chắn giữa màn hình khi người dùng đang bấm chọn công thức nấu ăn, khiến họ bấm nhầm hoặc bực mình tắt app."
          },
          {
            "id": 2,
            "title": "Cung cấp các phím tắt (shortcut), macro hoặc tính năng thiết lập nhanh cho user chuyên nghiệp.",
            "desc": "",
            "why": "Với các sản phẩm bán theo kích thước tùy chỉnh, nếu bắt khách hàng điền form yêu cầu báo giá rồi chờ phản hồi thủ công thì họ sẽ sang đối thủ mua ngay.",
            "how": [
              "Bài học Metals4U: Tích hợp công cụ tính giá tự động theo kích thước thời gian thực (Real-time dynamic price calculator) trực tiếp trên trang sản phẩm.",
              "Khi khách nhập chiều dài, chiều rộng (mm), hệ thống tính toán ngay lập tức đơn giá, khối lượng và cập nhật nút 'Thêm vào giỏ'.",
              "Lưu lại các kích thước vừa cắt gần nhất để khách hàng dễ dàng đặt thêm số lượng cho các công trình tiếp theo."
            ],
            "do": "Nhập kích thước: 'Dài 1.500mm x Rộng 200mm' -> Giá nhảy tức thì: '320.000đ (Đã gồm công cắt chuẩn xác)' -> Bấm mua ngay.",
            "dont": "Bắt khách hàng phải bấm 'Yêu cầu báo giá qua email' rồi chờ nhân viên kinh doanh liên hệ lại sau 24 giờ."
          },
          {
            "id": 3,
            "title": "Tự động ghi nhớ trạng thái cuối cùng của user (cài đặt, vị trí cuộn, file mở gần nhất).",
            "desc": "",
            "why": "Gõ xong cả form dài mà lỡ tay đóng tab bị mất trắng dữ liệu sẽ khiến user ức chế tột độ và có thể bỏ rơi app ngay lập tức.",
            "how": [
              "Thao tác thiết kế cụ thể: Tự động ghi nhớ trạng thái cuối cùng của user (cài đặt, vị trí cuộn, file mở gần nhất)..",
              "Tự động lưu nháp (Auto-save) sau mỗi 2 giây ngừng gõ và lưu vào local storage trình duyệt.",
              "Phục hồi nguyên vẹn các trường đã nhập khi user lỡ tay reload trang hoặc bị rớt mạng."
            ],
            "do": "Mỗi khi user dừng gõ bài viết, góc màn hình hiện chữ mờ: 'Đã lưu nháp tự động lúc 14:02'.",
            "dont": "User điền form thanh toán 20 ô, lỡ tay bấm quẹt ngón tay back trang là mất sạch, phải gõ lại từ đầu."
          },
          {
            "id": 4,
            "title": "Cho phép lưu bản nháp form để nhập tiếp sau nếu form quá dài.",
            "desc": "",
            "why": "Gõ xong cả form dài mà lỡ tay đóng tab bị mất trắng dữ liệu sẽ khiến user ức chế tột độ và có thể bỏ rơi app ngay lập tức.",
            "how": [
              "Thao tác thiết kế cụ thể: Cho phép lưu bản nháp form để nhập tiếp sau nếu form quá dài..",
              "Tự động lưu nháp (Auto-save) sau mỗi 2 giây ngừng gõ và lưu vào local storage trình duyệt.",
              "Phục hồi nguyên vẹn các trường đã nhập khi user lỡ tay reload trang hoặc bị rớt mạng."
            ],
            "do": "Mỗi khi user dừng gõ bài viết, góc màn hình hiện chữ mờ: 'Đã lưu nháp tự động lúc 14:02'.",
            "dont": "User điền form thanh toán 20 ô, lỡ tay bấm quẹt ngón tay back trang là mất sạch, phải gõ lại từ đầu."
          },
          {
            "id": 5,
            "title": "Thiết kế luồng tạo và xác minh tài khoản nhanh gọn, không đòi hỏi quá nhiều thông tin bảo mật không cần thiết.",
            "desc": "",
            "why": "Không đáp ứng chuẩn yêu cầu 'Thiết kế luồng tạo và xác minh tài khoản nhanh gọn, không đòi hỏi quá nhiều thông tin bảo mật không cần thiết.' sẽ làm gián đoạn luồng tư duy tự nhiên của user, gây bối rối và làm tăng tỷ lệ bỏ dở tính năng.",
            "how": [
              "Thiết kế hiển thị trực quan và dễ tiếp cận cho: thiết kế luồng tạo và xác minh tài khoản nhanh gọn, không đòi hỏi quá nhiều thông tin bảo mật không cần thiết..",
              "Cung cấp tín hiệu phản hồi ngay tức thì để user nhận biết rõ kết quả thao tác.",
              "Đơn giản hóa số bước thực hiện và loại bỏ mọi rào cản thao tác thừa thãi."
            ],
            "do": "Giao diện xử lý rõ ràng yêu cầu: 'Thiết kế luồng tạo và xác minh tài khoản nhanh gọn, không đòi hỏi quá nhiều thông tin bảo mật không cần thiết.', phản hồi tức thì và hiển thị chỉ dẫn dễ hiểu.",
            "dont": "Thực hiện qua loa tiêu chí 'Thiết kế luồng tạo và xác minh tài khoản nhanh gọn, không đòi hỏi quá nhiều thông tin bảo mật không cần thiết.', để giao diện hoạt động khó hiểu hoặc thiếu phản hồi cần thiết."
          },
          {
            "id": 6,
            "title": "Thông báo rõ khi user hoàn thành mục tiêu, hỗ trợ quay lại các bước trước đó dễ dàng.",
            "desc": "",
            "why": "Gặp sự cố thanh toán hay kẹt quy trình mà không có chỗ hỏi đáp sẽ biến người dùng thành khách hàng giận dữ đòi xóa app.",
            "how": [
              "Thao tác thiết kế cụ thể: Thông báo rõ khi user hoàn thành mục tiêu, hỗ trợ quay lại các bước trước đó dễ dàng..",
              "Đặt icon dấu hỏi (?) hoặc nút Trợ giúp ngay tại chỗ user đang gặp khúc mắc.",
              "Mở tài liệu hướng dẫn dạng slide panel bên phải để user vừa đọc vừa thao tác tiếp."
            ],
            "do": "Cạnh ô 'Mã số thuế doanh nghiệp' có icon '?' nhỏ, bấm vào hiện ví dụ hóa đơn thực tế chỉ rõ chỗ lấy mã.",
            "dont": "Bấm nút Trợ giúp là trang web nhảy sang một website tài liệu hoàn toàn khác, làm mất sạch form đang nhập dở."
          },
          {
            "id": 7,
            "title": "Cho phép tắt các tooltip hoặc hướng dẫn làm quen (tutorial) sau khi user đã hiểu tính năng.",
            "desc": "",
            "why": "Gặp sự cố thanh toán hay kẹt quy trình mà không có chỗ hỏi đáp sẽ biến người dùng thành khách hàng giận dữ đòi xóa app.",
            "how": [
              "Thao tác thiết kế cụ thể: Cho phép tắt các tooltip hoặc hướng dẫn làm quen (tutorial) sau khi user đã hiểu tính năng..",
              "Đặt icon dấu hỏi (?) hoặc nút Trợ giúp ngay tại chỗ user đang gặp khúc mắc.",
              "Mở tài liệu hướng dẫn dạng slide panel bên phải để user vừa đọc vừa thao tác tiếp."
            ],
            "do": "Cạnh ô 'Mã số thuế doanh nghiệp' có icon '?' nhỏ, bấm vào hiện ví dụ hóa đơn thực tế chỉ rõ chỗ lấy mã.",
            "dont": "Bấm nút Trợ giúp là trang web nhảy sang một website tài liệu hoàn toàn khác, làm mất sạch form đang nhập dở."
          },
          {
            "id": 8,
            "title": "Thiết kế các tác vụ phổ biến cực kỳ đơn giản; chỉ yêu cầu thao tác phức tạp cho kết quả chuyên sâu.",
            "desc": "",
            "why": "Tìm kiếm không ra kết quả mà quăng ra màn hình trắng trơn làm user tưởng app không có hàng và bỏ sang sàn khác mua.",
            "how": [
              "Thao tác thiết kế cụ thể: Thiết kế các tác vụ phổ biến cực kỳ đơn giản; chỉ yêu cầu thao tác phức tạp cho kết quả chuyên sâu..",
              "Khi không có kết quả, gợi ý các từ khóa gần đúng hoặc hiển thị danh mục sản phẩm phổ biến.",
              "Hỗ trợ tìm kiếm chịu lỗi chính tả (ví dụ: gõ 'sámung' vẫn tìm được 'Samsung')."
            ],
            "do": "Hiện thông báo: 'Không tìm thấy áo sơ mi caro đỏ. Bạn thử xem các mẫu áo sơ mi khác bên dưới nhé!' kèm 4 gợi ý.",
            "dont": "Màn hình trắng xóa kèm chữ đỏ cộc lốc '0 items found' và không có bất kỳ nút nào để quay lại."
          },
          {
            "id": 9,
            "title": "Sắp xếp các tùy chọn theo tần suất sử dụng (đưa các mục dùng nhiều lên đầu).",
            "desc": "",
            "why": "Không đánh dấu trường bắt buộc khiến user điền thiếu rồi bị chặn submit, gây mất thời gian và ức chế tâm lý.",
            "how": [
              "Thao tác thiết kế cụ thể: Sắp xếp các tùy chọn theo tần suất sử dụng (đưa các mục dùng nhiều lên đầu)..",
              "Gắn dấu sao đỏ (*) rõ ràng ở nhãn các ô bắt buộc, hoặc ghi nhãn '(Không bắt buộc)' ở ô phụ.",
              "Dùng placeholder làm ví dụ minh họa cách điền chứ không thay thế cho nhãn trường (label)."
            ],
            "do": "Nhãn: 'Email công ty *', placeholder: 'Ví dụ: hotro@congty.vn' - gõ sai định dạng báo đỏ ngay dưới chân ô.",
            "dont": "Ẩn hết label, chỉ để placeholder, khi gõ chữ vào thì biến mất không nhớ ô đó đang hỏi ngày sinh hay ngày cấp."
          },
          {
            "id": 10,
            "title": "Tự động điền số 0 ở đầu nếu định dạng yêu cầu nhập số có số 0.",
            "desc": "",
            "why": "Gõ xong cả form dài mà lỡ tay đóng tab bị mất trắng dữ liệu sẽ khiến user ức chế tột độ và có thể bỏ rơi app ngay lập tức.",
            "how": [
              "Thao tác thiết kế cụ thể: Tự động điền số 0 ở đầu nếu định dạng yêu cầu nhập số có số 0..",
              "Tự động lưu nháp (Auto-save) sau mỗi 2 giây ngừng gõ và lưu vào local storage trình duyệt.",
              "Phục hồi nguyên vẹn các trường đã nhập khi user lỡ tay reload trang hoặc bị rớt mạng."
            ],
            "do": "Mỗi khi user dừng gõ bài viết, góc màn hình hiện chữ mờ: 'Đã lưu nháp tự động lúc 14:02'.",
            "dont": "User điền form thanh toán 20 ô, lỡ tay bấm quẹt ngón tay back trang là mất sạch, phải gõ lại từ đầu."
          }
        ]
      },
      {
        "id": 8,
        "name": "Aesthetic and minimalist design",
        "criteria": [
          {
            "id": 1,
            "title": "Nhóm thông tin và chức năng liên quan lại với nhau để tránh làm rối mắt.",
            "desc": "",
            "why": "Bắt người dùng điền một biểu mẫu mở tài khoản dài 18 trường trên một màn hình duy nhất sẽ tạo cảm giác mệt mỏi, quá tải và làm tỷ lệ rớt phễu tăng vọt.",
            "how": [
              "Bài học Scout24 & EQ Bank: Chia nhỏ quy trình mở tài khoản thành 3 bước logic: Tạo đăng nhập (Email/Pass) -> Thông tin cá nhân cơ bản -> Xác minh giấy tờ.",
              "Cắt giảm sạch sẽ các trường câu hỏi khảo sát không bắt buộc (thu nhập dự kiến, sở thích) ra khỏi luồng đăng ký ban đầu.",
              "Sử dụng đúng kiểu bàn phím số (number keypad) trên điện thoại cho các trường nhập CCCD, mã OTP và số điện thoại."
            ],
            "do": "Bước 1 mở tài khoản chỉ có 2 trường: Số điện thoại và Mật khẩu. Các thông tin khai báo thuế được chuyển sang bước sau khi đã kích hoạt tài khoản thành công.",
            "dont": "Màn hình đăng ký bắt điền liền tù tì 18 ô từ Họ tên, Ngày sinh, Quê quán, Nghề nghiệp, Thu nhập, Tình trạng hôn nhân đến Mã bưu chính trên 1 trang web dài ngoằng."
          },
          {
            "id": 2,
            "title": "Đảm bảo độ tương phản màu tốt và dùng kiểu chữ (typography) phân cấp rõ ràng (H1-H6) để dễ đọc.",
            "desc": "",
            "why": "Màu chữ xám mờ trên nền trắng hoặc chữ quá bé làm người dùng nhức mắt, không đọc nổi dưới ánh nắng ngoài đường.",
            "how": [
              "Thao tác thiết kế cụ thể: Đảm bảo độ tương phản màu tốt và dùng kiểu chữ (typography) phân cấp rõ ràng (H1-H6) để dễ đọc..",
              "Đảm bảo độ tương phản màu chữ đạt chuẩn WCAG: tối thiểu 4.5:1 cho văn bản thường và 3:1 cho tiêu đề lớn.",
              "Dùng cỡ chữ tối thiểu 16px cho văn bản nội dung trên mobile."
            ],
            "do": "Văn bản dùng màu xám đậm #1C2535 trên nền kem #FAF8F5, tương phản đạt 11:1 cực kỳ sắc nét.",
            "dont": "Dùng chữ màu xám nhạt #B0B0B0 trên nền trắng, người cận thị hay người lớn tuổi hoàn toàn bó tay không đọc được."
          },
          {
            "id": 3,
            "title": "Thiết kế layout tập trung vào luồng công việc chính, thông tin trình bày ngắn gọn, dễ quét (dùng gạch đầu dòng, highlight link).",
            "desc": "",
            "why": "Nhồi nhét quá nhiều banner quảng cáo, huy hiệu bảo đảm hay review khách hàng ngay tại bước điền số thẻ thanh toán sẽ làm phân tâm và khiến khách hàng dấy lên nghi ngờ.",
            "how": [
              "Bài học The Motley Fool: Giữ màn hình thanh toán (checkout page) ở mức độ tối giản tuyệt đối (Distraction-free checkout).",
              "Loại bỏ menu điều hướng header, footer và các khối review dài dòng ở bước thanh toán để user tập trung 100% vào việc điền thông tin thanh toán.",
              "Chỉ giữ lại các yếu tố bảo mật cơ bản: Logo cổng thanh toán uy tín và biểu tượng khóa SSL an toàn."
            ],
            "do": "Trang thanh toán tối giản: Ẩn toàn bộ menu điều hướng chính, chỉ hiển thị form điền thẻ ngắn gọn kèm tóm tắt đơn hàng bên phải.",
            "dont": "Nhồi 5 video review của khách hàng và 10 badge chứng nhận lòe loẹt chạy nhấp nháy ngay cạnh ô nhập số thẻ tín dụng."
          },
          {
            "id": 4,
            "title": "Chỉ hiển thị thông tin thực sự cần thiết, loại bỏ các chi tiết thừa thãi.",
            "desc": "",
            "why": "Không đáp ứng chuẩn yêu cầu 'Chỉ hiển thị thông tin thực sự cần thiết, loại bỏ các chi tiết thừa thãi.' sẽ làm gián đoạn luồng tư duy tự nhiên của user, gây bối rối và làm tăng tỷ lệ bỏ dở tính năng.",
            "how": [
              "Thiết kế hiển thị trực quan và dễ tiếp cận cho: chỉ hiển thị thông tin thực sự cần thiết, loại bỏ các chi tiết thừa thãi..",
              "Cung cấp tín hiệu phản hồi ngay tức thì để user nhận biết rõ kết quả thao tác.",
              "Đơn giản hóa số bước thực hiện và loại bỏ mọi rào cản thao tác thừa thãi."
            ],
            "do": "Giao diện xử lý rõ ràng yêu cầu: 'Chỉ hiển thị thông tin thực sự cần thiết, loại bỏ các chi tiết thừa thãi.', phản hồi tức thì và hiển thị chỉ dẫn dễ hiểu.",
            "dont": "Thực hiện qua loa tiêu chí 'Chỉ hiển thị thông tin thực sự cần thiết, loại bỏ các chi tiết thừa thãi.', để giao diện hoạt động khó hiểu hoặc thiếu phản hồi cần thiết."
          },
          {
            "id": 5,
            "title": "Thiết kế form tinh gọn, bố cục hợp lý để user hoàn thành nhanh chóng.",
            "desc": "",
            "why": "Nội dung dàn trải thành một khối đặc quánh không phân cấp làm mắt user không có điểm tựa để quét nhanh thông tin.",
            "how": [
              "Thao tác thiết kế cụ thể: Thiết kế form tinh gọn, bố cục hợp lý để user hoàn thành nhanh chóng..",
              "Gom các trường thông tin có cùng nghiệp vụ vào từng thẻ Card riêng biệt có tiêu đề rõ ràng.",
              "Sử dụng phân cấp tiêu đề chuẩn (H1 cho tên trang, H2 cho từng nhóm lớn, H3 cho mục con)."
            ],
            "do": "Trang thanh toán chia làm 3 card riêng: 1. Thông tin giao hàng, 2. Phương thức thanh toán, 3. Tóm tắt đơn hàng.",
            "dont": "Mọi dòng chữ đều dùng chung một cỡ font 14px đen sì từ trên xuống dưới, không có tiêu đề phân biệt."
          },
          {
            "id": 6,
            "title": "Dùng icon quen thuộc, dễ hiểu và có mục đích rõ ràng.",
            "desc": "",
            "why": "Dùng icon tự chế kỳ dị hoặc thiếu nhãn giải thích khiến user đoán mò tính năng, bấm nhầm nút hoặc bỏ qua công cụ quan trọng.",
            "how": [
              "Thao tác thiết kế cụ thể: Dùng icon quen thuộc, dễ hiểu và có mục đích rõ ràng..",
              "Chỉ dùng icon chuẩn quốc tế (kính lúp cho Tìm kiếm, bánh răng cho Cài đặt, giỏ hàng cho Mua sắm).",
              "Kèm theo nhãn chữ (label) bên dưới hoặc cạnh icon trừ khi icon đó đã quá phổ biến toàn cầu."
            ],
            "do": "Icon giỏ hàng có số đếm badge đỏ '3' bên góc trên và đổi sang màu đậm khi đang mở giỏ.",
            "dont": "Dùng icon hình tia chớp cho tính năng tìm kiếm nhanh làm user tưởng là nút nạp năng lượng hay tăng tốc."
          },
          {
            "id": 7,
            "title": "Hạn chế viết tắt; thiết kế bảng biểu vừa vặn với chiều ngang màn hình.",
            "desc": "",
            "why": "Căn lề số liệu lộn xộn trong bảng biểu khiến user không thể so sánh độ lớn giữa các con số, dễ đọc nhầm hàng chục thành hàng trăm.",
            "how": [
              "Thao tác thiết kế cụ thể: Hạn chế viết tắt; thiết kế bảng biểu vừa vặn với chiều ngang màn hình..",
              "Luôn căn phải (align-right) cho các cột số tiền và số lượng để các hàng đơn vị thẳng hàng nhau.",
              "Luôn căn trái (align-left) cho cột họ tên, văn bản để mắt quét từ đầu dòng tự nhiên."
            ],
            "do": "Bảng doanh thu: Cột 'Tên sản phẩm' căn lề trái, cột 'Số lượng' và 'Thành tiền' căn lề phải thẳng tắp.",
            "dont": "Cột số tiền căn giữa (center) làm số 10.000 và 10.000.000 thụt thò lồi lõm, không thể so sánh nhanh."
          },
          {
            "id": 8,
            "title": "Nội dung ngắn gọn, súc tích, tránh các văn bản chào mừng dài dòng hoặc quảng cáo rườm rà.",
            "desc": "",
            "why": "Không đáp ứng chuẩn yêu cầu 'Nội dung ngắn gọn, súc tích, tránh các văn bản chào mừng dài dòng hoặc quảng cáo rườm rà.' sẽ làm gián đoạn luồng tư duy tự nhiên của user, gây bối rối và làm tăng tỷ lệ bỏ dở tính năng.",
            "how": [
              "Thiết kế hiển thị trực quan và dễ tiếp cận cho: nội dung ngắn gọn, súc tích, tránh các văn bản chào mừng dài dòng hoặc quảng cáo rườm rà..",
              "Cung cấp tín hiệu phản hồi ngay tức thì để user nhận biết rõ kết quả thao tác.",
              "Đơn giản hóa số bước thực hiện và loại bỏ mọi rào cản thao tác thừa thãi."
            ],
            "do": "Giao diện xử lý rõ ràng yêu cầu: 'Nội dung ngắn gọn, súc tích, tránh các văn bản chào mừng dài dòng hoặc quảng cáo rườm rà.', phản hồi tức thì và hiển thị chỉ dẫn dễ hiểu.",
            "dont": "Thực hiện qua loa tiêu chí 'Nội dung ngắn gọn, súc tích, tránh các văn bản chào mừng dài dòng hoặc quảng cáo rườm rà.', để giao diện hoạt động khó hiểu hoặc thiếu phản hồi cần thiết."
          },
          {
            "id": 9,
            "title": "Popup, modal xuất hiện ở vị trí nổi bật, không bị che khuất hoặc cắt nội dung trên mọi thiết bị.",
            "desc": "",
            "why": "Không đáp ứng chuẩn yêu cầu 'Popup, modal xuất hiện ở vị trí nổi bật, không bị che khuất hoặc cắt nội dung trên mọi thiết bị.' sẽ làm gián đoạn luồng tư duy tự nhiên của user, gây bối rối và làm tăng tỷ lệ bỏ dở tính năng.",
            "how": [
              "Thiết kế hiển thị trực quan và dễ tiếp cận cho: popup, modal xuất hiện ở vị trí nổi bật, không bị che khuất hoặc cắt nội dung trên mọi thiết bị..",
              "Cung cấp tín hiệu phản hồi ngay tức thì để user nhận biết rõ kết quả thao tác.",
              "Đơn giản hóa số bước thực hiện và loại bỏ mọi rào cản thao tác thừa thãi."
            ],
            "do": "Giao diện xử lý rõ ràng yêu cầu: 'Popup, modal xuất hiện ở vị trí nổi bật, không bị che khuất hoặc cắt nội dung trên mọi thiết bị.', phản hồi tức thì và hiển thị chỉ dẫn dễ hiểu.",
            "dont": "Thực hiện qua loa tiêu chí 'Popup, modal xuất hiện ở vị trí nổi bật, không bị che khuất hoặc cắt nội dung trên mọi thiết bị.', để giao diện hoạt động khó hiểu hoặc thiếu phản hồi cần thiết."
          },
          {
            "id": 10,
            "title": "Hình ảnh và đồ họa phải phục vụ trực tiếp cho mục tiêu nội dung, tránh dùng ảnh trang trí vô nghĩa.",
            "desc": "",
            "why": "Không đáp ứng chuẩn yêu cầu 'Hình ảnh và đồ họa phải phục vụ trực tiếp cho mục tiêu nội dung, tránh dùng ảnh trang trí vô nghĩa.' sẽ làm gián đoạn luồng tư duy tự nhiên của user, gây bối rối và làm tăng tỷ lệ bỏ dở tính năng.",
            "how": [
              "Thiết kế hiển thị trực quan và dễ tiếp cận cho: hình ảnh và đồ họa phải phục vụ trực tiếp cho mục tiêu nội dung, tránh dùng ảnh trang trí vô nghĩa..",
              "Cung cấp tín hiệu phản hồi ngay tức thì để user nhận biết rõ kết quả thao tác.",
              "Đơn giản hóa số bước thực hiện và loại bỏ mọi rào cản thao tác thừa thãi."
            ],
            "do": "Giao diện xử lý rõ ràng yêu cầu: 'Hình ảnh và đồ họa phải phục vụ trực tiếp cho mục tiêu nội dung, tránh dùng ảnh trang trí vô nghĩa.', phản hồi tức thì và hiển thị chỉ dẫn dễ hiểu.",
            "dont": "Thực hiện qua loa tiêu chí 'Hình ảnh và đồ họa phải phục vụ trực tiếp cho mục tiêu nội dung, tránh dùng ảnh trang trí vô nghĩa.', để giao diện hoạt động khó hiểu hoặc thiếu phản hồi cần thiết."
          },
          {
            "id": 11,
            "title": "Chỉ hiển thị những thông tin trực tiếp quyết định hành động tiếp theo của user trên màn hình.",
            "desc": "",
            "why": "Xong một task mà màn hình dừng lại trơ trọi không hướng dẫn đi tiếp làm cụt mạch trải nghiệm và giảm tương tác sâu với app.",
            "how": [
              "Thao tác thiết kế cụ thể: Chỉ hiển thị những thông tin trực tiếp quyết định hành động tiếp theo của user trên màn hình..",
              "Hiện màn hình xác nhận thành công kèm mã giao dịch và thông tin tóm tắt kết quả.",
              "Cung cấp 1 nút chính dẫn tới bước tiếp theo (ví dụ: 'Xem đơn hàng') và 1 nút phụ quay về trang chủ."
            ],
            "do": "Sau khi chuyển khoản thành công: Hiện màn hình tick xanh kèm 2 nút: 'Xem biên lai giao dịch' và 'Thực hiện chuyển khoản khác'.",
            "dont": "Bấm chuyển tiền xong màn hình đứng im, không có thông báo thành công, user không biết tiền đã đi chưa."
          },
          {
            "id": 12,
            "title": "Các icon trong cùng một nhóm phải khác biệt rõ ràng về mặt hình ảnh và khái niệm.",
            "desc": "",
            "why": "Dùng icon tự chế kỳ dị hoặc thiếu nhãn giải thích khiến user đoán mò tính năng, bấm nhầm nút hoặc bỏ qua công cụ quan trọng.",
            "how": [
              "Thao tác thiết kế cụ thể: Các icon trong cùng một nhóm phải khác biệt rõ ràng về mặt hình ảnh và khái niệm..",
              "Chỉ dùng icon chuẩn quốc tế (kính lúp cho Tìm kiếm, bánh răng cho Cài đặt, giỏ hàng cho Mua sắm).",
              "Kèm theo nhãn chữ (label) bên dưới hoặc cạnh icon trừ khi icon đó đã quá phổ biến toàn cầu."
            ],
            "do": "Icon giỏ hàng có số đếm badge đỏ '3' bên góc trên và đổi sang màu đậm khi đang mở giỏ.",
            "dont": "Dùng icon hình tia chớp cho tính năng tìm kiếm nhanh làm user tưởng là nút nạp năng lượng hay tăng tốc."
          },
          {
            "id": 13,
            "title": "Sử dụng nét vẽ rõ ràng, hình khối đơn giản để thiết kế icon dễ nhận diện.",
            "desc": "",
            "why": "Dùng icon tự chế kỳ dị hoặc thiếu nhãn giải thích khiến user đoán mò tính năng, bấm nhầm nút hoặc bỏ qua công cụ quan trọng.",
            "how": [
              "Thao tác thiết kế cụ thể: Sử dụng nét vẽ rõ ràng, hình khối đơn giản để thiết kế icon dễ nhận diện..",
              "Chỉ dùng icon chuẩn quốc tế (kính lúp cho Tìm kiếm, bánh răng cho Cài đặt, giỏ hàng cho Mua sắm).",
              "Kèm theo nhãn chữ (label) bên dưới hoặc cạnh icon trừ khi icon đó đã quá phổ biến toàn cầu."
            ],
            "do": "Icon giỏ hàng có số đếm badge đỏ '3' bên góc trên và đổi sang màu đậm khi đang mở giỏ.",
            "dont": "Dùng icon hình tia chớp cho tính năng tìm kiếm nhanh làm user tưởng là nút nạp năng lượng hay tăng tốc."
          },
          {
            "id": 14,
            "title": "Thiết kế icon có độ tương phản tốt so với màu nền xung quanh.",
            "desc": "",
            "why": "Dùng icon tự chế kỳ dị hoặc thiếu nhãn giải thích khiến user đoán mò tính năng, bấm nhầm nút hoặc bỏ qua công cụ quan trọng.",
            "how": [
              "Thao tác thiết kế cụ thể: Thiết kế icon có độ tương phản tốt so với màu nền xung quanh..",
              "Chỉ dùng icon chuẩn quốc tế (kính lúp cho Tìm kiếm, bánh răng cho Cài đặt, giỏ hàng cho Mua sắm).",
              "Kèm theo nhãn chữ (label) bên dưới hoặc cạnh icon trừ khi icon đó đã quá phổ biến toàn cầu."
            ],
            "do": "Icon giỏ hàng có số đếm badge đỏ '3' bên góc trên và đổi sang màu đậm khi đang mở giỏ.",
            "dont": "Dùng icon hình tia chớp cho tính năng tìm kiếm nhanh làm user tưởng là nút nạp năng lượng hay tăng tốc."
          },
          {
            "id": 15,
            "title": "Tiêu đề của màn hình nhập liệu ngắn gọn, dễ hiểu, phân biệt rõ với các phần khác.",
            "desc": "",
            "why": "Không đánh dấu trường bắt buộc khiến user điền thiếu rồi bị chặn submit, gây mất thời gian và ức chế tâm lý.",
            "how": [
              "Thao tác thiết kế cụ thể: Tiêu đề của màn hình nhập liệu ngắn gọn, dễ hiểu, phân biệt rõ với các phần khác..",
              "Gắn dấu sao đỏ (*) rõ ràng ở nhãn các ô bắt buộc, hoặc ghi nhãn '(Không bắt buộc)' ở ô phụ.",
              "Dùng placeholder làm ví dụ minh họa cách điền chứ không thay thế cho nhãn trường (label)."
            ],
            "do": "Nhãn: 'Email công ty *', placeholder: 'Ví dụ: hotro@congty.vn' - gõ sai định dạng báo đỏ ngay dưới chân ô.",
            "dont": "Ẩn hết label, chỉ để placeholder, khi gõ chữ vào thì biến mất không nhớ ô đó đang hỏi ngày sinh hay ngày cấp."
          },
          {
            "id": 16,
            "title": "Lời nhắc nhở nên viết dưới dạng khẳng định chủ động để khuyến khích hành động.",
            "desc": "",
            "why": "Không đáp ứng chuẩn yêu cầu 'Lời nhắc nhở nên viết dưới dạng khẳng định chủ động để khuyến khích hành động.' sẽ làm gián đoạn luồng tư duy tự nhiên của user, gây bối rối và làm tăng tỷ lệ bỏ dở tính năng.",
            "how": [
              "Thiết kế hiển thị trực quan và dễ tiếp cận cho: lời nhắc nhở nên viết dưới dạng khẳng định chủ động để khuyến khích hành động..",
              "Cung cấp tín hiệu phản hồi ngay tức thì để user nhận biết rõ kết quả thao tác.",
              "Đơn giản hóa số bước thực hiện và loại bỏ mọi rào cản thao tác thừa thãi."
            ],
            "do": "Giao diện xử lý rõ ràng yêu cầu: 'Lời nhắc nhở nên viết dưới dạng khẳng định chủ động để khuyến khích hành động.', phản hồi tức thì và hiển thị chỉ dẫn dễ hiểu.",
            "dont": "Thực hiện qua loa tiêu chí 'Lời nhắc nhở nên viết dưới dạng khẳng định chủ động để khuyến khích hành động.', để giao diện hoạt động khó hiểu hoặc thiếu phản hồi cần thiết."
          },
          {
            "id": 17,
            "title": "Dùng dropdown menu cho các trường nhập có danh sách tùy chọn giới hạn rõ ràng.",
            "desc": "",
            "why": "Cấu trúc menu lộn xộn hoặc đặt ở vị trí lạ đời làm user bị lạc, không biết mình đang ở đâu và phải thoát ra ngoài bằng cách nào.",
            "how": [
              "Thao tác thiết kế cụ thể: Dùng dropdown menu cho các trường nhập có danh sách tùy chọn giới hạn rõ ràng..",
              "Đặt thanh điều hướng chính ở vị trí quen thuộc (thanh ngang trên đỉnh hoặc thanh dock dưới đáy app).",
              "Gắn thanh breadcrumbs cho các trang sâu từ 2 cấp trở lên để user click nhảy ngược về trang cha tức thì."
            ],
            "do": "Vào mục 'Cài đặt » Tài khoản » Đổi mật khẩu', thanh breadcrumbs cho phép bấm thẳng vào 'Tài khoản' để quay lại.",
            "dont": "Vào sâu 3 tầng menu con nhưng thanh sidebar không sáng mục nào, không có nút back, user phải bấm reload trang chủ."
          }
        ]
      },
      {
        "id": 9,
        "name": "Help users recognize, diagnose, and recover from errors",
        "criteria": [
          {
            "id": 1,
            "title": "Khi có lỗi, tự động focus vào trường lỗi và gợi ý cách khắc phục cụ thể.",
            "desc": "",
            "why": "Gõ xong cả form dài mà lỡ tay đóng tab bị mất trắng dữ liệu sẽ khiến user ức chế tột độ và có thể bỏ rơi app ngay lập tức.",
            "how": [
              "Thao tác thiết kế cụ thể: Khi có lỗi, tự động focus vào trường lỗi và gợi ý cách khắc phục cụ thể..",
              "Tự động lưu nháp (Auto-save) sau mỗi 2 giây ngừng gõ và lưu vào local storage trình duyệt.",
              "Phục hồi nguyên vẹn các trường đã nhập khi user lỡ tay reload trang hoặc bị rớt mạng."
            ],
            "do": "Mỗi khi user dừng gõ bài viết, góc màn hình hiện chữ mờ: 'Đã lưu nháp tự động lúc 14:02'.",
            "dont": "User điền form thanh toán 20 ô, lỡ tay bấm quẹt ngón tay back trang là mất sạch, phải gõ lại từ đầu."
          },
          {
            "id": 2,
            "title": "Thông báo lỗi viết bằng ngôn ngữ đơn giản, lịch sự, không đổ lỗi cho user.",
            "desc": "",
            "why": "Thông báo lỗi chung chung kiểu 'Có lỗi xảy ra' làm user bế tắc vì không biết mình sai ở đâu và phải sửa thế nào.",
            "how": [
              "Thao tác thiết kế cụ thể: Thông báo lỗi viết bằng ngôn ngữ đơn giản, lịch sự, không đổ lỗi cho user..",
              "Chỉ rõ đích danh ô bị sai và cách sửa cụ thể bằng ngôn từ lịch sự, mang tính xây dựng.",
              "Tự động cuộn trang (auto-scroll) và trỏ tiêu điểm (focus) vào ô đầu tiên bị lỗi."
            ],
            "do": "Báo đỏ dưới ô mật khẩu: 'Mật khẩu cần thêm ít nhất 1 chữ số (ví dụ: 1, 2, 3)'.",
            "dont": "Hiện popup đỏ giữa màn hình: 'Lỗi 400 Bad Request' rồi xóa sạch toàn bộ mật khẩu vừa gõ bắt điền lại."
          },
          {
            "id": 3,
            "title": "Đặt thông báo lỗi ngay cạnh trường bị lỗi và giữ nguyên các giá trị đúng đã nhập trước đó.",
            "desc": "",
            "why": "Thông báo lỗi chung chung kiểu 'Có lỗi xảy ra' làm user bế tắc vì không biết mình sai ở đâu và phải sửa thế nào.",
            "how": [
              "Thao tác thiết kế cụ thể: Đặt thông báo lỗi ngay cạnh trường bị lỗi và giữ nguyên các giá trị đúng đã nhập trước đó..",
              "Chỉ rõ đích danh ô bị sai và cách sửa cụ thể bằng ngôn từ lịch sự, mang tính xây dựng.",
              "Tự động cuộn trang (auto-scroll) và trỏ tiêu điểm (focus) vào ô đầu tiên bị lỗi."
            ],
            "do": "Báo đỏ dưới ô mật khẩu: 'Mật khẩu cần thêm ít nhất 1 chữ số (ví dụ: 1, 2, 3)'.",
            "dont": "Hiện popup đỏ giữa màn hình: 'Lỗi 400 Bad Request' rồi xóa sạch toàn bộ mật khẩu vừa gõ bắt điền lại."
          },
          {
            "id": 4,
            "title": "Tránh timeout đột ngột làm mất dữ liệu của user; cảnh báo trước khi hết phiên làm việc.",
            "desc": "",
            "why": "Không đáp ứng chuẩn yêu cầu 'Tránh timeout đột ngột làm mất dữ liệu của user; cảnh báo trước khi hết phiên làm việc.' sẽ làm gián đoạn luồng tư duy tự nhiên của user, gây bối rối và làm tăng tỷ lệ bỏ dở tính năng.",
            "how": [
              "Thiết kế hiển thị trực quan và dễ tiếp cận cho: tránh timeout đột ngột làm mất dữ liệu của user; cảnh báo trước khi hết phiên làm việc..",
              "Cung cấp tín hiệu phản hồi ngay tức thì để user nhận biết rõ kết quả thao tác.",
              "Đơn giản hóa số bước thực hiện và loại bỏ mọi rào cản thao tác thừa thãi."
            ],
            "do": "Giao diện xử lý rõ ràng yêu cầu: 'Tránh timeout đột ngột làm mất dữ liệu của user; cảnh báo trước khi hết phiên làm việc.', phản hồi tức thì và hiển thị chỉ dẫn dễ hiểu.",
            "dont": "Thực hiện qua loa tiêu chí 'Tránh timeout đột ngột làm mất dữ liệu của user; cảnh báo trước khi hết phiên làm việc.', để giao diện hoạt động khó hiểu hoặc thiếu phản hồi cần thiết."
          },
          {
            "id": 5,
            "title": "Cung cấp nút xem chi tiết lỗi kỹ thuật khi cần, nhưng thông điệp chính vẫn phải dễ hiểu.",
            "desc": "",
            "why": "Không đáp ứng chuẩn yêu cầu 'Cung cấp nút xem chi tiết lỗi kỹ thuật khi cần, nhưng thông điệp chính vẫn phải dễ hiểu.' sẽ làm gián đoạn luồng tư duy tự nhiên của user, gây bối rối và làm tăng tỷ lệ bỏ dở tính năng.",
            "how": [
              "Thiết kế hiển thị trực quan và dễ tiếp cận cho: cung cấp nút xem chi tiết lỗi kỹ thuật khi cần, nhưng thông điệp chính vẫn phải dễ hiểu..",
              "Cung cấp tín hiệu phản hồi ngay tức thì để user nhận biết rõ kết quả thao tác.",
              "Đơn giản hóa số bước thực hiện và loại bỏ mọi rào cản thao tác thừa thãi."
            ],
            "do": "Giao diện xử lý rõ ràng yêu cầu: 'Cung cấp nút xem chi tiết lỗi kỹ thuật khi cần, nhưng thông điệp chính vẫn phải dễ hiểu.', phản hồi tức thì và hiển thị chỉ dẫn dễ hiểu.",
            "dont": "Thực hiện qua loa tiêu chí 'Cung cấp nút xem chi tiết lỗi kỹ thuật khi cần, nhưng thông điệp chính vẫn phải dễ hiểu.', để giao diện hoạt động khó hiểu hoặc thiếu phản hồi cần thiết."
          },
          {
            "id": 6,
            "title": "Hỗ trợ Undo/hoàn tác cho các thao tác lỡ tay xóa hoặc sửa dữ liệu quan trọng.",
            "desc": "",
            "why": "Thao tác xóa nếu không có đường lui sẽ làm mất vĩnh viễn công sức nhập liệu của user, gây hoảng loạn và tạo ra các khiếu nại gay gắt.",
            "how": [
              "Thao tác thiết kế cụ thể: Hỗ trợ Undo/hoàn tác cho các thao tác lỡ tay xóa hoặc sửa dữ liệu quan trọng..",
              "Hiện toast 'Hoàn tác' (Undo) trong 5-7 giây ngay góc màn hình sau khi bấm xóa.",
              "Chuyển tài liệu vào thùng rác tạm lưu giữ 30 ngày trước khi dọn sạch hoàn toàn."
            ],
            "do": "Sau khi xóa chiến dịch: Hiện toast 'Đã chuyển vào thùng rác' kèm nút 'Hoàn tác (5s)'.",
            "dont": "Bấm nút xóa là database xóa thẳng tay, mất toàn bộ lịch sử không thể nào cứu lại."
          }
        ]
      },
      {
        "id": 10,
        "name": "Help and documentation",
        "criteria": [
          {
            "id": 1,
            "title": "Cung cấp trợ giúp theo ngữ cảnh (contextual help) ngay tại vị trí tính năng để user không phải rời luồng làm việc.",
            "desc": "",
            "why": "Khi đứng trước nút bấm quyết định mua hàng, khách hàng thường nảy sinh những băn khoăn chót (lo ngại về bảo hành, phí ẩn, điều khoản đổi trả).",
            "how": [
              "Bài học Sport Chek & TaylorMade: Đặt microcopy củng cố niềm tin (Reassurance Value Proposition) ngay sát dưới nút 'Thêm vào giỏ' hoặc 'Đặt hàng'.",
              "Nêu bật 3 cam kết thiết thực nhất: Đổi trả miễn phí 30 ngày | Bảo hành chính hãng 12 tháng | Miễn phí giao hàng toàn quốc.",
              "Thêm icon dấu hỏi nhỏ bên cạnh các khoản phí dịch vụ để giải thích ngắn gọn bằng tooltip mà không cần mở trang mới."
            ],
            "do": "Ngay dưới nút 'Thanh toán': Dòng chữ nhỏ kèm icon: '✓ Đổi trả miễn phí trong 30 ngày nếu không ưng ý | ✓ Cam kết bảo mật thông tin'.",
            "dont": "Để nút thanh toán chơ vơ, khách hàng muốn biết có được đổi hàng không thì phải tự lội xuống tận chân trang tìm link 'Chính sách'."
          },
          {
            "id": 2,
            "title": "Tài liệu hướng dẫn dễ tìm, phân loại theo tác vụ của user và hỗ trợ tìm kiếm từ khóa nhanh chóng.",
            "desc": "",
            "why": "Khách hàng mua các khóa học chuyên môn hoặc sản phẩm giá trị cao thường có nỗi sợ vô hình: 'Liệu mình có đủ trình độ để theo học không?', dẫn đến việc bỏ dở ở trang học phí.",
            "how": [
              "Bài học Precision Nutrition: Cung cấp bài trắc nghiệm nhanh 5 câu (Qualification Quiz) giúp học viên tự đánh giá mức độ phù hợp trước khi xem học phí.",
              "Sau khi làm xong bài test, hệ thống chỉ rõ: 'Khóa học này thiết kế cho người bắt đầu từ con số 0; bạn hoàn toàn đủ điều kiện tham gia'.",
              "Đặt video review của các học viên có xuất phát điểm tương tự ngay cạnh bài test để củng cố sự tự tin."
            ],
            "do": "Nút phụ cạnh học phí: 'Bạn chưa chắc khóa học này có vừa sức với mình? Làm bài test 2 phút để biết lộ trình phù hợp'.",
            "dont": "Chỉ phơi bày mức học phí 20.000.000đ kèm danh sách giáo trình lý thuyết nặng nề, khiến người mới sợ hãi rút lui."
          },
          {
            "id": 3,
            "title": "Hiển thị trợ giúp dạng slide-out panel hoặc overlay để user vừa đọc vừa thao tác tiếp được.",
            "desc": "",
            "why": "Gặp sự cố thanh toán hay kẹt quy trình mà không có chỗ hỏi đáp sẽ biến người dùng thành khách hàng giận dữ đòi xóa app.",
            "how": [
              "Thao tác thiết kế cụ thể: Hiển thị trợ giúp dạng slide-out panel hoặc overlay để user vừa đọc vừa thao tác tiếp được..",
              "Đặt icon dấu hỏi (?) hoặc nút Trợ giúp ngay tại chỗ user đang gặp khúc mắc.",
              "Mở tài liệu hướng dẫn dạng slide panel bên phải để user vừa đọc vừa thao tác tiếp."
            ],
            "do": "Cạnh ô 'Mã số thuế doanh nghiệp' có icon '?' nhỏ, bấm vào hiện ví dụ hóa đơn thực tế chỉ rõ chỗ lấy mã.",
            "dont": "Bấm nút Trợ giúp là trang web nhảy sang một website tài liệu hoàn toàn khác, làm mất sạch form đang nhập dở."
          },
          {
            "id": 4,
            "title": "Cung cấp thông tin liên hệ hỗ trợ trực tiếp (hotline, email, chat) rõ ràng.",
            "desc": "",
            "why": "Gặp sự cố thanh toán hay kẹt quy trình mà không có chỗ hỏi đáp sẽ biến người dùng thành khách hàng giận dữ đòi xóa app.",
            "how": [
              "Thao tác thiết kế cụ thể: Cung cấp thông tin liên hệ hỗ trợ trực tiếp (hotline, email, chat) rõ ràng..",
              "Đặt icon dấu hỏi (?) hoặc nút Trợ giúp ngay tại chỗ user đang gặp khúc mắc.",
              "Mở tài liệu hướng dẫn dạng slide panel bên phải để user vừa đọc vừa thao tác tiếp."
            ],
            "do": "Cạnh ô 'Mã số thuế doanh nghiệp' có icon '?' nhỏ, bấm vào hiện ví dụ hóa đơn thực tế chỉ rõ chỗ lấy mã.",
            "dont": "Bấm nút Trợ giúp là trang web nhảy sang một website tài liệu hoàn toàn khác, làm mất sạch form đang nhập dở."
          },
          {
            "id": 5,
            "title": "Cung cấp hướng dẫn từng bước (FAQ) cho các tác vụ quan trọng và phổ biến nhất.",
            "desc": "",
            "why": "Gặp sự cố thanh toán hay kẹt quy trình mà không có chỗ hỏi đáp sẽ biến người dùng thành khách hàng giận dữ đòi xóa app.",
            "how": [
              "Thao tác thiết kế cụ thể: Cung cấp hướng dẫn từng bước (FAQ) cho các tác vụ quan trọng và phổ biến nhất..",
              "Đặt icon dấu hỏi (?) hoặc nút Trợ giúp ngay tại chỗ user đang gặp khúc mắc.",
              "Mở tài liệu hướng dẫn dạng slide panel bên phải để user vừa đọc vừa thao tác tiếp."
            ],
            "do": "Cạnh ô 'Mã số thuế doanh nghiệp' có icon '?' nhỏ, bấm vào hiện ví dụ hóa đơn thực tế chỉ rõ chỗ lấy mã.",
            "dont": "Bấm nút Trợ giúp là trang web nhảy sang một website tài liệu hoàn toàn khác, làm mất sạch form đang nhập dở."
          },
          {
            "id": 6,
            "title": "Giải thích thêm về chức năng của menu item nếu tên gọi chưa thực sự rõ nghĩa.",
            "desc": "",
            "why": "Cấu trúc menu lộn xộn hoặc đặt ở vị trí lạ đời làm user bị lạc, không biết mình đang ở đâu và phải thoát ra ngoài bằng cách nào.",
            "how": [
              "Thao tác thiết kế cụ thể: Giải thích thêm về chức năng của menu item nếu tên gọi chưa thực sự rõ nghĩa..",
              "Đặt thanh điều hướng chính ở vị trí quen thuộc (thanh ngang trên đỉnh hoặc thanh dock dưới đáy app).",
              "Gắn thanh breadcrumbs cho các trang sâu từ 2 cấp trở lên để user click nhảy ngược về trang cha tức thì."
            ],
            "do": "Vào mục 'Cài đặt » Tài khoản » Đổi mật khẩu', thanh breadcrumbs cho phép bấm thẳng vào 'Tài khoản' để quay lại.",
            "dont": "Vào sâu 3 tầng menu con nhưng thanh sidebar không sáng mục nào, không có nút back, user phải bấm reload trang chủ."
          },
          {
            "id": 7,
            "title": "Đặt nút Trợ giúp ở vị trí dễ thấy trên giao diện.",
            "desc": "",
            "why": "Gặp sự cố thanh toán hay kẹt quy trình mà không có chỗ hỏi đáp sẽ biến người dùng thành khách hàng giận dữ đòi xóa app.",
            "how": [
              "Thao tác thiết kế cụ thể: Đặt nút Trợ giúp ở vị trí dễ thấy trên giao diện..",
              "Đặt icon dấu hỏi (?) hoặc nút Trợ giúp ngay tại chỗ user đang gặp khúc mắc.",
              "Mở tài liệu hướng dẫn dạng slide panel bên phải để user vừa đọc vừa thao tác tiếp."
            ],
            "do": "Cạnh ô 'Mã số thuế doanh nghiệp' có icon '?' nhỏ, bấm vào hiện ví dụ hóa đơn thực tế chỉ rõ chỗ lấy mã.",
            "dont": "Bấm nút Trợ giúp là trang web nhảy sang một website tài liệu hoàn toàn khác, làm mất sạch form đang nhập dở."
          },
          {
            "id": 8,
            "title": "Thiết kế giao diện trang Trợ giúp nhất quán về UI/UX với ứng dụng chính.",
            "desc": "",
            "why": "Gặp sự cố thanh toán hay kẹt quy trình mà không có chỗ hỏi đáp sẽ biến người dùng thành khách hàng giận dữ đòi xóa app.",
            "how": [
              "Thao tác thiết kế cụ thể: Thiết kế giao diện trang Trợ giúp nhất quán về UI/UX với ứng dụng chính..",
              "Đặt icon dấu hỏi (?) hoặc nút Trợ giúp ngay tại chỗ user đang gặp khúc mắc.",
              "Mở tài liệu hướng dẫn dạng slide panel bên phải để user vừa đọc vừa thao tác tiếp."
            ],
            "do": "Cạnh ô 'Mã số thuế doanh nghiệp' có icon '?' nhỏ, bấm vào hiện ví dụ hóa đơn thực tế chỉ rõ chỗ lấy mã.",
            "dont": "Bấm nút Trợ giúp là trang web nhảy sang một website tài liệu hoàn toàn khác, làm mất sạch form đang nhập dở."
          },
          {
            "id": 9,
            "title": "Cho phép chuyển đổi dễ dàng giữa nội dung trợ giúp và màn hình làm việc.",
            "desc": "",
            "why": "Gặp sự cố thanh toán hay kẹt quy trình mà không có chỗ hỏi đáp sẽ biến người dùng thành khách hàng giận dữ đòi xóa app.",
            "how": [
              "Thao tác thiết kế cụ thể: Cho phép chuyển đổi dễ dàng giữa nội dung trợ giúp và màn hình làm việc..",
              "Đặt icon dấu hỏi (?) hoặc nút Trợ giúp ngay tại chỗ user đang gặp khúc mắc.",
              "Mở tài liệu hướng dẫn dạng slide panel bên phải để user vừa đọc vừa thao tác tiếp."
            ],
            "do": "Cạnh ô 'Mã số thuế doanh nghiệp' có icon '?' nhỏ, bấm vào hiện ví dụ hóa đơn thực tế chỉ rõ chỗ lấy mã.",
            "dont": "Bấm nút Trợ giúp là trang web nhảy sang một website tài liệu hoàn toàn khác, làm mất sạch form đang nhập dở."
          },
          {
            "id": 10,
            "title": "Có lối ra rõ ràng để quay lại màn hình làm việc từ trang Trợ giúp.",
            "desc": "",
            "why": "Gặp sự cố thanh toán hay kẹt quy trình mà không có chỗ hỏi đáp sẽ biến người dùng thành khách hàng giận dữ đòi xóa app.",
            "how": [
              "Thao tác thiết kế cụ thể: Có lối ra rõ ràng để quay lại màn hình làm việc từ trang Trợ giúp..",
              "Đặt icon dấu hỏi (?) hoặc nút Trợ giúp ngay tại chỗ user đang gặp khúc mắc.",
              "Mở tài liệu hướng dẫn dạng slide panel bên phải để user vừa đọc vừa thao tác tiếp."
            ],
            "do": "Cạnh ô 'Mã số thuế doanh nghiệp' có icon '?' nhỏ, bấm vào hiện ví dụ hóa đơn thực tế chỉ rõ chỗ lấy mã.",
            "dont": "Bấm nút Trợ giúp là trang web nhảy sang một website tài liệu hoàn toàn khác, làm mất sạch form đang nhập dở."
          },
          {
            "id": 11,
            "title": "Giữ nguyên trạng thái làm việc dang dở của user sau khi họ mở xem tài liệu trợ giúp.",
            "desc": "",
            "why": "Gặp sự cố thanh toán hay kẹt quy trình mà không có chỗ hỏi đáp sẽ biến người dùng thành khách hàng giận dữ đòi xóa app.",
            "how": [
              "Thao tác thiết kế cụ thể: Giữ nguyên trạng thái làm việc dang dở của user sau khi họ mở xem tài liệu trợ giúp..",
              "Đặt icon dấu hỏi (?) hoặc nút Trợ giúp ngay tại chỗ user đang gặp khúc mắc.",
              "Mở tài liệu hướng dẫn dạng slide panel bên phải để user vừa đọc vừa thao tác tiếp."
            ],
            "do": "Cạnh ô 'Mã số thuế doanh nghiệp' có icon '?' nhỏ, bấm vào hiện ví dụ hóa đơn thực tế chỉ rõ chỗ lấy mã.",
            "dont": "Bấm nút Trợ giúp là trang web nhảy sang một website tài liệu hoàn toàn khác, làm mất sạch form đang nhập dở."
          }
        ]
      },
      {
        "id": 11,
        "name": "Accessibility",
        "criteria": [
          {
            "id": 1,
            "title": "Giới hạn lượng thông tin hiển thị vừa phải tại một thời điểm để tránh quá tải.",
            "desc": "",
            "why": "Không đáp ứng chuẩn yêu cầu 'Giới hạn lượng thông tin hiển thị vừa phải tại một thời điểm để tránh quá tải.' sẽ làm gián đoạn luồng tư duy tự nhiên của user, gây bối rối và làm tăng tỷ lệ bỏ dở tính năng.",
            "how": [
              "Thiết kế hiển thị trực quan và dễ tiếp cận cho: giới hạn lượng thông tin hiển thị vừa phải tại một thời điểm để tránh quá tải..",
              "Cung cấp tín hiệu phản hồi ngay tức thì để user nhận biết rõ kết quả thao tác.",
              "Đơn giản hóa số bước thực hiện và loại bỏ mọi rào cản thao tác thừa thãi."
            ],
            "do": "Giao diện xử lý rõ ràng yêu cầu: 'Giới hạn lượng thông tin hiển thị vừa phải tại một thời điểm để tránh quá tải.', phản hồi tức thì và hiển thị chỉ dẫn dễ hiểu.",
            "dont": "Thực hiện qua loa tiêu chí 'Giới hạn lượng thông tin hiển thị vừa phải tại một thời điểm để tránh quá tải.', để giao diện hoạt động khó hiểu hoặc thiếu phản hồi cần thiết."
          },
          {
            "id": 2,
            "title": "Kích thước các nút bấm/điều khiển cảm ứng đủ lớn (tối thiểu 26-37px) và có khoảng cách đệm (padding) tối thiểu 10px.",
            "desc": "",
            "why": "Các nút chọn Size quần áo, giày dép trên điện thoại nếu thiết kế quá bé hoặc đặt sát sạt nhau sẽ khiến khách hàng liên tục bấm nhầm sang size bên cạnh, gây ức chế mua nhầm hàng.",
            "how": [
              "Bài học Sport Chek: Thiết kế vùng chạm (Tap Target Size) cho các ô chọn size tối thiểu 44x44px trên mobile với khoảng cách đệm (gap) tối thiểu 10-12px giữa các ô.",
              "Khi một size đã hết hàng, gạch chéo mờ ô đó kèm nhãn nhỏ 'Hết hàng' để khách không bấm nhầm vào.",
              "Phóng to nhẹ (active state feedback) khi ngón tay chạm vào ô size để xác nhận rõ ràng size vừa được chọn."
            ],
            "do": "Các ô chọn size [S] [M] [L] [XL] là các khối vuông to 48x48px, bấm nhẹ là ăn ngay, viền đổi sang màu đen đậm viền nổi.",
            "dont": "Các ô chọn size thiết kế li ti như link text (20x20px) xếp dính chùm vào nhau, ngón tay cái bấm một phát dính cả 2 size."
          },
          {
            "id": 3,
            "title": "Đặt label phía trên trường nhập liệu tương ứng để dễ quét thông tin.",
            "desc": "",
            "why": "Không đánh dấu trường bắt buộc khiến user điền thiếu rồi bị chặn submit, gây mất thời gian và ức chế tâm lý.",
            "how": [
              "Thao tác thiết kế cụ thể: Đặt label phía trên trường nhập liệu tương ứng để dễ quét thông tin..",
              "Gắn dấu sao đỏ (*) rõ ràng ở nhãn các ô bắt buộc, hoặc ghi nhãn '(Không bắt buộc)' ở ô phụ.",
              "Dùng placeholder làm ví dụ minh họa cách điền chứ không thay thế cho nhãn trường (label)."
            ],
            "do": "Nhãn: 'Email công ty *', placeholder: 'Ví dụ: hotro@congty.vn' - gõ sai định dạng báo đỏ ngay dưới chân ô.",
            "dont": "Ẩn hết label, chỉ để placeholder, khi gõ chữ vào thì biến mất không nhớ ô đó đang hỏi ngày sinh hay ngày cấp."
          },
          {
            "id": 4,
            "title": "Cử chỉ cảm ứng (swipe, pinch...) đơn giản, dễ thực hiện bằng một tay.",
            "desc": "",
            "why": "Nút bấm quá bé hoặc đặt sát sạt nhau trên mobile khiến ngón tay bấm trượt liên tục, gây bực mình và dễ kích hoạt nhầm tính năng.",
            "how": [
              "Thao tác thiết kế cụ thể: Cử chỉ cảm ứng (swipe, pinch...) đơn giản, dễ thực hiện bằng một tay..",
              "Thiết kế vùng chạm (touch target) tối thiểu 44x44px cho mọi nút bấm, icon và link trên điện thoại.",
              "Đặt khoảng cách giữa 2 nút bấm cạnh nhau tối thiểu 10-12px để không bị bấm nhầm nút bên cạnh."
            ],
            "do": "Nút 'Đặt hàng' nằm cố định ở đáy màn hình điện thoại với chiều cao 48px, bấm bằng ngón cái cực nhạy.",
            "dont": "Hai nút 'Chấp nhận' và 'Từ chối' bé tí xíu 18px nằm dính sát vào nhau, bấm ngón tay hay bị trúng nhầm."
          },
          {
            "id": 5,
            "title": "Cung cấp cách thao tác thay thế cho các cử chỉ phức tạp.",
            "desc": "",
            "why": "Cử chỉ vuốt chạm quá phức tạp đòi hỏi cả 2 tay sẽ khiến người đang di chuyển ngoài đường rất dễ làm rơi điện thoại.",
            "how": [
              "Thao tác thiết kế cụ thể: Cung cấp cách thao tác thay thế cho các cử chỉ phức tạp..",
              "Thiết kế các cử chỉ vuốt đơn giản (quẹt sang để xóa, kéo xuống để refresh trang).",
              "Luôn cung cấp nút bấm tương đương thay thế cho các thao tác vuốt chạm phức tạp."
            ],
            "do": "Trong danh sách email: Quẹt sang trái để hiện nút Xóa, hoặc bấm nút 'Chỉnh sửa' ở góc trên để tick chọn.",
            "dont": "Bắt user phải chụm 3 ngón tay xoay tròn mới mở được menu cài đặt trên điện thoại."
          },
          {
            "id": 6,
            "title": "Kích hoạt hành động khi user nhả ngón tay ra (sự kiện touchup) chứ không phải lúc vừa chạm xuống.",
            "desc": "",
            "why": "Nút bấm quá bé hoặc đặt sát sạt nhau trên mobile khiến ngón tay bấm trượt liên tục, gây bực mình và dễ kích hoạt nhầm tính năng.",
            "how": [
              "Thao tác thiết kế cụ thể: Kích hoạt hành động khi user nhả ngón tay ra (sự kiện touchup) chứ không phải lúc vừa chạm xuống..",
              "Thiết kế vùng chạm (touch target) tối thiểu 44x44px cho mọi nút bấm, icon và link trên điện thoại.",
              "Đặt khoảng cách giữa 2 nút bấm cạnh nhau tối thiểu 10-12px để không bị bấm nhầm nút bên cạnh."
            ],
            "do": "Nút 'Đặt hàng' nằm cố định ở đáy màn hình điện thoại với chiều cao 48px, bấm bằng ngón cái cực nhạy.",
            "dont": "Hai nút 'Chấp nhận' và 'Từ chối' bé tí xíu 18px nằm dính sát vào nhau, bấm ngón tay hay bị trúng nhầm."
          },
          {
            "id": 7,
            "title": "Cho phép tắt các tính năng kích hoạt bằng cách lắc hoặc nghiêng thiết bị để tránh vô tình thao tác.",
            "desc": "",
            "why": "Không đáp ứng chuẩn yêu cầu 'Cho phép tắt các tính năng kích hoạt bằng cách lắc hoặc nghiêng thiết bị để tránh vô tình thao tác.' sẽ làm gián đoạn luồng tư duy tự nhiên của user, gây bối rối và làm tăng tỷ lệ bỏ dở tính năng.",
            "how": [
              "Thiết kế hiển thị trực quan và dễ tiếp cận cho: cho phép tắt các tính năng kích hoạt bằng cách lắc hoặc nghiêng thiết bị để tránh vô tình thao tác..",
              "Cung cấp tín hiệu phản hồi ngay tức thì để user nhận biết rõ kết quả thao tác.",
              "Đơn giản hóa số bước thực hiện và loại bỏ mọi rào cản thao tác thừa thãi."
            ],
            "do": "Giao diện xử lý rõ ràng yêu cầu: 'Cho phép tắt các tính năng kích hoạt bằng cách lắc hoặc nghiêng thiết bị để tránh vô tình thao tác.', phản hồi tức thì và hiển thị chỉ dẫn dễ hiểu.",
            "dont": "Thực hiện qua loa tiêu chí 'Cho phép tắt các tính năng kích hoạt bằng cách lắc hoặc nghiêng thiết bị để tránh vô tình thao tác.', để giao diện hoạt động khó hiểu hoặc thiếu phản hồi cần thiết."
          },
          {
            "id": 8,
            "title": "Hiển thị hướng dẫn trực quan hoặc văn bản mô tả cách thực hiện các cử chỉ cảm ứng.",
            "desc": "",
            "why": "Nút bấm quá bé hoặc đặt sát sạt nhau trên mobile khiến ngón tay bấm trượt liên tục, gây bực mình và dễ kích hoạt nhầm tính năng.",
            "how": [
              "Thao tác thiết kế cụ thể: Hiển thị hướng dẫn trực quan hoặc văn bản mô tả cách thực hiện các cử chỉ cảm ứng..",
              "Thiết kế vùng chạm (touch target) tối thiểu 44x44px cho mọi nút bấm, icon và link trên điện thoại.",
              "Đặt khoảng cách giữa 2 nút bấm cạnh nhau tối thiểu 10-12px để không bị bấm nhầm nút bên cạnh."
            ],
            "do": "Nút 'Đặt hàng' nằm cố định ở đáy màn hình điện thoại với chiều cao 48px, bấm bằng ngón cái cực nhạy.",
            "dont": "Hai nút 'Chấp nhận' và 'Từ chối' bé tí xíu 18px nằm dính sát vào nhau, bấm ngón tay hay bị trúng nhầm."
          },
          {
            "id": 9,
            "title": "Đánh dấu trực quan rõ ràng các phần tử có thể tương tác được.",
            "desc": "",
            "why": "Không đáp ứng chuẩn yêu cầu 'Đánh dấu trực quan rõ ràng các phần tử có thể tương tác được.' sẽ làm gián đoạn luồng tư duy tự nhiên của user, gây bối rối và làm tăng tỷ lệ bỏ dở tính năng.",
            "how": [
              "Thiết kế hiển thị trực quan và dễ tiếp cận cho: đánh dấu trực quan rõ ràng các phần tử có thể tương tác được..",
              "Cung cấp tín hiệu phản hồi ngay tức thì để user nhận biết rõ kết quả thao tác.",
              "Đơn giản hóa số bước thực hiện và loại bỏ mọi rào cản thao tác thừa thãi."
            ],
            "do": "Giao diện xử lý rõ ràng yêu cầu: 'Đánh dấu trực quan rõ ràng các phần tử có thể tương tác được.', phản hồi tức thì và hiển thị chỉ dẫn dễ hiểu.",
            "dont": "Thực hiện qua loa tiêu chí 'Đánh dấu trực quan rõ ràng các phần tử có thể tương tác được.', để giao diện hoạt động khó hiểu hoặc thiếu phản hồi cần thiết."
          },
          {
            "id": 10,
            "title": "Nhóm các phần tử tương tác liên quan lại với nhau về mặt trực quan.",
            "desc": "",
            "why": "Không đáp ứng chuẩn yêu cầu 'Nhóm các phần tử tương tác liên quan lại với nhau về mặt trực quan.' sẽ làm gián đoạn luồng tư duy tự nhiên của user, gây bối rối và làm tăng tỷ lệ bỏ dở tính năng.",
            "how": [
              "Thiết kế hiển thị trực quan và dễ tiếp cận cho: nhóm các phần tử tương tác liên quan lại với nhau về mặt trực quan..",
              "Cung cấp tín hiệu phản hồi ngay tức thì để user nhận biết rõ kết quả thao tác.",
              "Đơn giản hóa số bước thực hiện và loại bỏ mọi rào cản thao tác thừa thãi."
            ],
            "do": "Giao diện xử lý rõ ràng yêu cầu: 'Nhóm các phần tử tương tác liên quan lại với nhau về mặt trực quan.', phản hồi tức thì và hiển thị chỉ dẫn dễ hiểu.",
            "dont": "Thực hiện qua loa tiêu chí 'Nhóm các phần tử tương tác liên quan lại với nhau về mặt trực quan.', để giao diện hoạt động khó hiểu hoặc thiếu phản hồi cần thiết."
          },
          {
            "id": 11,
            "title": "Cung cấp hướng dẫn bằng chữ rõ ràng cho các thao tác phức tạp.",
            "desc": "",
            "why": "Gặp sự cố thanh toán hay kẹt quy trình mà không có chỗ hỏi đáp sẽ biến người dùng thành khách hàng giận dữ đòi xóa app.",
            "how": [
              "Thao tác thiết kế cụ thể: Cung cấp hướng dẫn bằng chữ rõ ràng cho các thao tác phức tạp..",
              "Đặt icon dấu hỏi (?) hoặc nút Trợ giúp ngay tại chỗ user đang gặp khúc mắc.",
              "Mở tài liệu hướng dẫn dạng slide panel bên phải để user vừa đọc vừa thao tác tiếp."
            ],
            "do": "Cạnh ô 'Mã số thuế doanh nghiệp' có icon '?' nhỏ, bấm vào hiện ví dụ hóa đơn thực tế chỉ rõ chỗ lấy mã.",
            "dont": "Bấm nút Trợ giúp là trang web nhảy sang một website tài liệu hoàn toàn khác, làm mất sạch form đang nhập dở."
          },
          {
            "id": 12,
            "title": "Tự động hiển thị đúng loại bàn phím ảo tương ứng (bàn phím số cho trường nhập số).",
            "desc": "",
            "why": "Gõ xong cả form dài mà lỡ tay đóng tab bị mất trắng dữ liệu sẽ khiến user ức chế tột độ và có thể bỏ rơi app ngay lập tức.",
            "how": [
              "Thao tác thiết kế cụ thể: Tự động hiển thị đúng loại bàn phím ảo tương ứng (bàn phím số cho trường nhập số)..",
              "Tự động lưu nháp (Auto-save) sau mỗi 2 giây ngừng gõ và lưu vào local storage trình duyệt.",
              "Phục hồi nguyên vẹn các trường đã nhập khi user lỡ tay reload trang hoặc bị rớt mạng."
            ],
            "do": "Mỗi khi user dừng gõ bài viết, góc màn hình hiện chữ mờ: 'Đã lưu nháp tự động lúc 14:02'.",
            "dont": "User điền form thanh toán 20 ô, lỡ tay bấm quẹt ngón tay back trang là mất sạch, phải gõ lại từ đầu."
          },
          {
            "id": 13,
            "title": "Phương thức nhập liệu đơn giản, dễ dự đoán.",
            "desc": "",
            "why": "Không đánh dấu trường bắt buộc khiến user điền thiếu rồi bị chặn submit, gây mất thời gian và ức chế tâm lý.",
            "how": [
              "Thao tác thiết kế cụ thể: Phương thức nhập liệu đơn giản, dễ dự đoán..",
              "Gắn dấu sao đỏ (*) rõ ràng ở nhãn các ô bắt buộc, hoặc ghi nhãn '(Không bắt buộc)' ở ô phụ.",
              "Dùng placeholder làm ví dụ minh họa cách điền chứ không thay thế cho nhãn trường (label)."
            ],
            "do": "Nhãn: 'Email công ty *', placeholder: 'Ví dụ: hotro@congty.vn' - gõ sai định dạng báo đỏ ngay dưới chân ô.",
            "dont": "Ẩn hết label, chỉ để placeholder, khi gõ chữ vào thì biến mất không nhớ ô đó đang hỏi ngày sinh hay ngày cấp."
          },
          {
            "id": 14,
            "title": "Đảm bảo mọi tính năng trên màn hình cảm ứng có thể thao tác bằng bàn phím hoặc thiết bị hỗ trợ khác.",
            "desc": "",
            "why": "User thao tác nghiệp vụ hàng ngày (kế toán, thu ngân) sẽ rất mỏi tay và chậm tiến độ nếu bắt buộc phải cầm chuột bấm từng ô.",
            "how": [
              "Thao tác thiết kế cụ thể: Đảm bảo mọi tính năng trên màn hình cảm ứng có thể thao tác bằng bàn phím hoặc thiết bị hỗ trợ khác..",
              "Hỗ trợ các tổ hợp phím tắt chuẩn: Cmd/Ctrl + S (Lưu), Esc (Đóng modal), Enter (Submit), Phím Tab (Nhảy ô).",
              "Hiển thị gợi ý phím tắt ngay trong tooltip khi rê chuột qua nút bấm."
            ],
            "do": "Trong ô tìm kiếm: Bấm phím '/' là con trỏ tự động nhảy vào ô search, bấm 'Esc' để thoát ra.",
            "dont": "Không hỗ trợ phím Tab, user gõ xong ô Họ tên phải nhấc tay cầm chuột click sang ô Số điện thoại."
          },
          {
            "id": 15,
            "title": "Cho phép phóng to cỡ chữ lên ít nhất 200% mà giao diện không bị vỡ bố cục.",
            "desc": "",
            "why": "Màu chữ xám mờ trên nền trắng hoặc chữ quá bé làm người dùng nhức mắt, không đọc nổi dưới ánh nắng ngoài đường.",
            "how": [
              "Thao tác thiết kế cụ thể: Cho phép phóng to cỡ chữ lên ít nhất 200% mà giao diện không bị vỡ bố cục..",
              "Đảm bảo độ tương phản màu chữ đạt chuẩn WCAG: tối thiểu 4.5:1 cho văn bản thường và 3:1 cho tiêu đề lớn.",
              "Dùng cỡ chữ tối thiểu 16px cho văn bản nội dung trên mobile."
            ],
            "do": "Văn bản dùng màu xám đậm #1C2535 trên nền kem #FAF8F5, tương phản đạt 11:1 cực kỳ sắc nét.",
            "dont": "Dùng chữ màu xám nhạt #B0B0B0 trên nền trắng, người cận thị hay người lớn tuổi hoàn toàn bó tay không đọc được."
          },
          {
            "id": 16,
            "title": "Hỗ trợ xoay ngang/dọc màn hình mượt mà không làm mất trạng thái dữ liệu.",
            "desc": "",
            "why": "Gặp sự cố thanh toán hay kẹt quy trình mà không có chỗ hỏi đáp sẽ biến người dùng thành khách hàng giận dữ đòi xóa app.",
            "how": [
              "Thao tác thiết kế cụ thể: Hỗ trợ xoay ngang/dọc màn hình mượt mà không làm mất trạng thái dữ liệu..",
              "Đặt icon dấu hỏi (?) hoặc nút Trợ giúp ngay tại chỗ user đang gặp khúc mắc.",
              "Mở tài liệu hướng dẫn dạng slide panel bên phải để user vừa đọc vừa thao tác tiếp."
            ],
            "do": "Cạnh ô 'Mã số thuế doanh nghiệp' có icon '?' nhỏ, bấm vào hiện ví dụ hóa đơn thực tế chỉ rõ chỗ lấy mã.",
            "dont": "Bấm nút Trợ giúp là trang web nhảy sang một website tài liệu hoàn toàn khác, làm mất sạch form đang nhập dở."
          },
          {
            "id": 17,
            "title": "Layout trang nhất quán và dễ dự đoán trên toàn hệ thống.",
            "desc": "",
            "why": "Nội dung dàn trải thành một khối đặc quánh không phân cấp làm mắt user không có điểm tựa để quét nhanh thông tin.",
            "how": [
              "Thao tác thiết kế cụ thể: Layout trang nhất quán và dễ dự đoán trên toàn hệ thống..",
              "Gom các trường thông tin có cùng nghiệp vụ vào từng thẻ Card riêng biệt có tiêu đề rõ ràng.",
              "Sử dụng phân cấp tiêu đề chuẩn (H1 cho tên trang, H2 cho từng nhóm lớn, H3 cho mục con)."
            ],
            "do": "Trang thanh toán chia làm 3 card riêng: 1. Thông tin giao hàng, 2. Phương thức thanh toán, 3. Tóm tắt đơn hàng.",
            "dont": "Mọi dòng chữ đều dùng chung một cỡ font 14px đen sì từ trên xuống dưới, không có tiêu đề phân biệt."
          },
          {
            "id": 18,
            "title": "Cấu trúc tiêu đề (H1-H6) phân cấp rõ ràng theo logic nội dung.",
            "desc": "",
            "why": "Nội dung dàn trải thành một khối đặc quánh không phân cấp làm mắt user không có điểm tựa để quét nhanh thông tin.",
            "how": [
              "Thao tác thiết kế cụ thể: Cấu trúc tiêu đề (H1-H6) phân cấp rõ ràng theo logic nội dung..",
              "Gom các trường thông tin có cùng nghiệp vụ vào từng thẻ Card riêng biệt có tiêu đề rõ ràng.",
              "Sử dụng phân cấp tiêu đề chuẩn (H1 cho tên trang, H2 cho từng nhóm lớn, H3 cho mục con)."
            ],
            "do": "Trang thanh toán chia làm 3 card riêng: 1. Thông tin giao hàng, 2. Phương thức thanh toán, 3. Tóm tắt đơn hàng.",
            "dont": "Mọi dòng chữ đều dùng chung một cỡ font 14px đen sì từ trên xuống dưới, không có tiêu đề phân biệt."
          },
          {
            "id": 19,
            "title": "Mọi menu, điều khiển, link phải tương thích với cả chuột, cảm ứng và phím tab.",
            "desc": "",
            "why": "Cấu trúc menu lộn xộn hoặc đặt ở vị trí lạ đời làm user bị lạc, không biết mình đang ở đâu và phải thoát ra ngoài bằng cách nào.",
            "how": [
              "Thao tác thiết kế cụ thể: Mọi menu, điều khiển, link phải tương thích với cả chuột, cảm ứng và phím tab..",
              "Đặt thanh điều hướng chính ở vị trí quen thuộc (thanh ngang trên đỉnh hoặc thanh dock dưới đáy app).",
              "Gắn thanh breadcrumbs cho các trang sâu từ 2 cấp trở lên để user click nhảy ngược về trang cha tức thì."
            ],
            "do": "Vào mục 'Cài đặt » Tài khoản » Đổi mật khẩu', thanh breadcrumbs cho phép bấm thẳng vào 'Tài khoản' để quay lại.",
            "dont": "Vào sâu 3 tầng menu con nhưng thanh sidebar không sáng mục nào, không có nút back, user phải bấm reload trang chủ."
          },
          {
            "id": 20,
            "title": "Cung cấp alt text đầy đủ cho tất cả hình ảnh/đồ họa mang tính thông tin.",
            "desc": "",
            "why": "Thiếu Alt text và cấu trúc thẻ ngữ nghĩa khiến người khiếm thị dùng Screen Reader bị cô lập hoàn toàn khỏi nội dung số.",
            "how": [
              "Thao tác thiết kế cụ thể: Cung cấp alt text đầy đủ cho tất cả hình ảnh/đồ họa mang tính thông tin..",
              "Gắn thuộc tính alt súc tích mô tả đúng ngữ cảnh cho các hình ảnh truyền tải thông tin.",
              "Gắn alt=\"\" cho các hình ảnh chỉ mang tính hoa văn trang trí để máy đọc màn hình tự lướt qua."
            ],
            "do": "alt='Biểu đồ tròn thể hiện cơ cấu chi phí: Sản xuất 60%, Marketing 40%'.",
            "dont": "Ảnh banner chương trình khuyến mãi nhưng để alt rỗng hoặc alt='banner_final_v2.png'."
          },
          {
            "id": 21,
            "title": "Văn bản thường phải đạt tỷ lệ tương phản tối thiểu 4.5:1 so với nền.",
            "desc": "",
            "why": "Màu chữ xám mờ trên nền trắng hoặc chữ quá bé làm người dùng nhức mắt, không đọc nổi dưới ánh nắng ngoài đường.",
            "how": [
              "Thao tác thiết kế cụ thể: Văn bản thường phải đạt tỷ lệ tương phản tối thiểu 4.5:1 so với nền..",
              "Đảm bảo độ tương phản màu chữ đạt chuẩn WCAG: tối thiểu 4.5:1 cho văn bản thường và 3:1 cho tiêu đề lớn.",
              "Dùng cỡ chữ tối thiểu 16px cho văn bản nội dung trên mobile."
            ],
            "do": "Văn bản dùng màu xám đậm #1C2535 trên nền kem #FAF8F5, tương phản đạt 11:1 cực kỳ sắc nét.",
            "dont": "Dùng chữ màu xám nhạt #B0B0B0 trên nền trắng, người cận thị hay người lớn tuổi hoàn toàn bó tay không đọc được."
          },
          {
            "id": 22,
            "title": "Văn bản lớn (từ 18px trở lên) phải đạt tỷ lệ tương phản tối thiểu 3:1 so với nền.",
            "desc": "",
            "why": "Màu chữ xám mờ trên nền trắng hoặc chữ quá bé làm người dùng nhức mắt, không đọc nổi dưới ánh nắng ngoài đường.",
            "how": [
              "Thao tác thiết kế cụ thể: Văn bản lớn (từ 18px trở lên) phải đạt tỷ lệ tương phản tối thiểu 3:1 so với nền..",
              "Đảm bảo độ tương phản màu chữ đạt chuẩn WCAG: tối thiểu 4.5:1 cho văn bản thường và 3:1 cho tiêu đề lớn.",
              "Dùng cỡ chữ tối thiểu 16px cho văn bản nội dung trên mobile."
            ],
            "do": "Văn bản dùng màu xám đậm #1C2535 trên nền kem #FAF8F5, tương phản đạt 11:1 cực kỳ sắc nét.",
            "dont": "Dùng chữ màu xám nhạt #B0B0B0 trên nền trắng, người cận thị hay người lớn tuổi hoàn toàn bó tay không đọc được."
          },
          {
            "id": 23,
            "title": "Không truyền tải thông tin chỉ bằng màu sắc (ví dụ: cần thêm icon hoặc text lỗi kèm theo màu đỏ).",
            "desc": "",
            "why": "Dùng icon tự chế kỳ dị hoặc thiếu nhãn giải thích khiến user đoán mò tính năng, bấm nhầm nút hoặc bỏ qua công cụ quan trọng.",
            "how": [
              "Thao tác thiết kế cụ thể: Không truyền tải thông tin chỉ bằng màu sắc (ví dụ: cần thêm icon hoặc text lỗi kèm theo màu đỏ)..",
              "Chỉ dùng icon chuẩn quốc tế (kính lúp cho Tìm kiếm, bánh răng cho Cài đặt, giỏ hàng cho Mua sắm).",
              "Kèm theo nhãn chữ (label) bên dưới hoặc cạnh icon trừ khi icon đó đã quá phổ biến toàn cầu."
            ],
            "do": "Icon giỏ hàng có số đếm badge đỏ '3' bên góc trên và đổi sang màu đậm khi đang mở giỏ.",
            "dont": "Dùng icon hình tia chớp cho tính năng tìm kiếm nhanh làm user tưởng là nút nạp năng lượng hay tăng tốc."
          },
          {
            "id": 24,
            "title": "Tránh dùng hình ảnh chứa chữ (image of text) trừ khi thực sự cần thiết.",
            "desc": "",
            "why": "Không đáp ứng chuẩn yêu cầu 'Tránh dùng hình ảnh chứa chữ (image of text) trừ khi thực sự cần thiết.' sẽ làm gián đoạn luồng tư duy tự nhiên của user, gây bối rối và làm tăng tỷ lệ bỏ dở tính năng.",
            "how": [
              "Thiết kế hiển thị trực quan và dễ tiếp cận cho: tránh dùng hình ảnh chứa chữ (image of text) trừ khi thực sự cần thiết..",
              "Cung cấp tín hiệu phản hồi ngay tức thì để user nhận biết rõ kết quả thao tác.",
              "Đơn giản hóa số bước thực hiện và loại bỏ mọi rào cản thao tác thừa thãi."
            ],
            "do": "Giao diện xử lý rõ ràng yêu cầu: 'Tránh dùng hình ảnh chứa chữ (image of text) trừ khi thực sự cần thiết.', phản hồi tức thì và hiển thị chỉ dẫn dễ hiểu.",
            "dont": "Thực hiện qua loa tiêu chí 'Tránh dùng hình ảnh chứa chữ (image of text) trừ khi thực sự cần thiết.', để giao diện hoạt động khó hiểu hoặc thiếu phản hồi cần thiết."
          },
          {
            "id": 25,
            "title": "Không dùng hình nền để truyền tải thông tin quan trọng vì screen reader không đọc được.",
            "desc": "",
            "why": "Thiếu Alt text và cấu trúc thẻ ngữ nghĩa khiến người khiếm thị dùng Screen Reader bị cô lập hoàn toàn khỏi nội dung số.",
            "how": [
              "Thao tác thiết kế cụ thể: Không dùng hình nền để truyền tải thông tin quan trọng vì screen reader không đọc được..",
              "Gắn thuộc tính alt súc tích mô tả đúng ngữ cảnh cho các hình ảnh truyền tải thông tin.",
              "Gắn alt=\"\" cho các hình ảnh chỉ mang tính hoa văn trang trí để máy đọc màn hình tự lướt qua."
            ],
            "do": "alt='Biểu đồ tròn thể hiện cơ cấu chi phí: Sản xuất 60%, Marketing 40%'.",
            "dont": "Ảnh banner chương trình khuyến mãi nhưng để alt rỗng hoặc alt='banner_final_v2.png'."
          }
        ]
      }
    ]
  },
  "gerhardt": {
    "title": "Cognitive Engineering (Gerhardt-Powals)",
    "categories": [
      {
        "id": 1,
        "name": "Automate unwanted workload",
        "criteria": [
          {
            "id": 1,
            "title": "Tự động hóa các tác vụ lặp đi lặp lại để tiết kiệm thời gian cho user.",
            "desc": "",
            "why": "Gõ xong cả form dài mà lỡ tay đóng tab bị mất trắng dữ liệu sẽ khiến user ức chế tột độ và có thể bỏ rơi app ngay lập tức.",
            "how": [
              "Thao tác thiết kế cụ thể: Tự động hóa các tác vụ lặp đi lặp lại để tiết kiệm thời gian cho user..",
              "Tự động lưu nháp (Auto-save) sau mỗi 2 giây ngừng gõ và lưu vào local storage trình duyệt.",
              "Phục hồi nguyên vẹn các trường đã nhập khi user lỡ tay reload trang hoặc bị rớt mạng."
            ],
            "do": "Mỗi khi user dừng gõ bài viết, góc màn hình hiện chữ mờ: 'Đã lưu nháp tự động lúc 14:02'.",
            "dont": "User điền form thanh toán 20 ô, lỡ tay bấm quẹt ngón tay back trang là mất sạch, phải gõ lại từ đầu."
          },
          {
            "id": 2,
            "title": "Đưa các chức năng dùng nhiều ra ngoài để truy cập nhanh với ít lượt click nhất.",
            "desc": "",
            "why": "Không đáp ứng chuẩn yêu cầu 'Đưa các chức năng dùng nhiều ra ngoài để truy cập nhanh với ít lượt click nhất.' sẽ làm gián đoạn luồng tư duy tự nhiên của user, gây bối rối và làm tăng tỷ lệ bỏ dở tính năng.",
            "how": [
              "Thiết kế hiển thị trực quan và dễ tiếp cận cho: đưa các chức năng dùng nhiều ra ngoài để truy cập nhanh với ít lượt click nhất..",
              "Cung cấp tín hiệu phản hồi ngay tức thì để user nhận biết rõ kết quả thao tác.",
              "Đơn giản hóa số bước thực hiện và loại bỏ mọi rào cản thao tác thừa thãi."
            ],
            "do": "Giao diện xử lý rõ ràng yêu cầu: 'Đưa các chức năng dùng nhiều ra ngoài để truy cập nhanh với ít lượt click nhất.', phản hồi tức thì và hiển thị chỉ dẫn dễ hiểu.",
            "dont": "Thực hiện qua loa tiêu chí 'Đưa các chức năng dùng nhiều ra ngoài để truy cập nhanh với ít lượt click nhất.', để giao diện hoạt động khó hiểu hoặc thiếu phản hồi cần thiết."
          },
          {
            "id": 3,
            "title": "Dùng autocomplete/autofill hiệu quả cho các trường thông tin cơ bản (email, địa chỉ, lịch sử tìm kiếm).",
            "desc": "",
            "why": "Tìm kiếm không ra kết quả mà quăng ra màn hình trắng trơn làm user tưởng app không có hàng và bỏ sang sàn khác mua.",
            "how": [
              "Thao tác thiết kế cụ thể: Dùng autocomplete/autofill hiệu quả cho các trường thông tin cơ bản (email, địa chỉ, lịch sử tìm kiếm)..",
              "Khi không có kết quả, gợi ý các từ khóa gần đúng hoặc hiển thị danh mục sản phẩm phổ biến.",
              "Hỗ trợ tìm kiếm chịu lỗi chính tả (ví dụ: gõ 'sámung' vẫn tìm được 'Samsung')."
            ],
            "do": "Hiện thông báo: 'Không tìm thấy áo sơ mi caro đỏ. Bạn thử xem các mẫu áo sơ mi khác bên dưới nhé!' kèm 4 gợi ý.",
            "dont": "Màn hình trắng xóa kèm chữ đỏ cộc lốc '0 items found' và không có bất kỳ nút nào để quay lại."
          },
          {
            "id": 4,
            "title": "Thiết lập mặc định thông minh cho các tùy chọn phổ biến nhất.",
            "desc": "",
            "why": "Không đánh dấu trường bắt buộc khiến user điền thiếu rồi bị chặn submit, gây mất thời gian và ức chế tâm lý.",
            "how": [
              "Thao tác thiết kế cụ thể: Thiết lập mặc định thông minh cho các tùy chọn phổ biến nhất..",
              "Gắn dấu sao đỏ (*) rõ ràng ở nhãn các ô bắt buộc, hoặc ghi nhãn '(Không bắt buộc)' ở ô phụ.",
              "Dùng placeholder làm ví dụ minh họa cách điền chứ không thay thế cho nhãn trường (label)."
            ],
            "do": "Nhãn: 'Email công ty *', placeholder: 'Ví dụ: hotro@congty.vn' - gõ sai định dạng báo đỏ ngay dưới chân ô.",
            "dont": "Ẩn hết label, chỉ để placeholder, khi gõ chữ vào thì biến mất không nhớ ô đó đang hỏi ngày sinh hay ngày cấp."
          },
          {
            "id": 5,
            "title": "Cá nhân hóa giao diện dựa trên hành vi và tùy chọn của user.",
            "desc": "",
            "why": "Không đánh dấu trường bắt buộc khiến user điền thiếu rồi bị chặn submit, gây mất thời gian và ức chế tâm lý.",
            "how": [
              "Thao tác thiết kế cụ thể: Cá nhân hóa giao diện dựa trên hành vi và tùy chọn của user..",
              "Gắn dấu sao đỏ (*) rõ ràng ở nhãn các ô bắt buộc, hoặc ghi nhãn '(Không bắt buộc)' ở ô phụ.",
              "Dùng placeholder làm ví dụ minh họa cách điền chứ không thay thế cho nhãn trường (label)."
            ],
            "do": "Nhãn: 'Email công ty *', placeholder: 'Ví dụ: hotro@congty.vn' - gõ sai định dạng báo đỏ ngay dưới chân ô.",
            "dont": "Ẩn hết label, chỉ để placeholder, khi gõ chữ vào thì biến mất không nhớ ô đó đang hỏi ngày sinh hay ngày cấp."
          },
          {
            "id": 6,
            "title": "Tự động tính toán các con số phức tạp (thuế, phí giao hàng, mã giảm giá).",
            "desc": "",
            "why": "Gõ xong cả form dài mà lỡ tay đóng tab bị mất trắng dữ liệu sẽ khiến user ức chế tột độ và có thể bỏ rơi app ngay lập tức.",
            "how": [
              "Thao tác thiết kế cụ thể: Tự động tính toán các con số phức tạp (thuế, phí giao hàng, mã giảm giá)..",
              "Tự động lưu nháp (Auto-save) sau mỗi 2 giây ngừng gõ và lưu vào local storage trình duyệt.",
              "Phục hồi nguyên vẹn các trường đã nhập khi user lỡ tay reload trang hoặc bị rớt mạng."
            ],
            "do": "Mỗi khi user dừng gõ bài viết, góc màn hình hiện chữ mờ: 'Đã lưu nháp tự động lúc 14:02'.",
            "dont": "User điền form thanh toán 20 ô, lỡ tay bấm quẹt ngón tay back trang là mất sạch, phải gõ lại từ đầu."
          },
          {
            "id": 7,
            "title": "Tự động ẩn/hiển thị các trường form linh hoạt dựa trên dữ liệu user vừa nhập.",
            "desc": "",
            "why": "Gõ xong cả form dài mà lỡ tay đóng tab bị mất trắng dữ liệu sẽ khiến user ức chế tột độ và có thể bỏ rơi app ngay lập tức.",
            "how": [
              "Thao tác thiết kế cụ thể: Tự động ẩn/hiển thị các trường form linh hoạt dựa trên dữ liệu user vừa nhập..",
              "Tự động lưu nháp (Auto-save) sau mỗi 2 giây ngừng gõ và lưu vào local storage trình duyệt.",
              "Phục hồi nguyên vẹn các trường đã nhập khi user lỡ tay reload trang hoặc bị rớt mạng."
            ],
            "do": "Mỗi khi user dừng gõ bài viết, góc màn hình hiện chữ mờ: 'Đã lưu nháp tự động lúc 14:02'.",
            "dont": "User điền form thanh toán 20 ô, lỡ tay bấm quẹt ngón tay back trang là mất sạch, phải gõ lại từ đầu."
          },
          {
            "id": 8,
            "title": "Ghi nhớ các tùy chọn cá nhân của user cho lần sử dụng sau.",
            "desc": "",
            "why": "Không đánh dấu trường bắt buộc khiến user điền thiếu rồi bị chặn submit, gây mất thời gian và ức chế tâm lý.",
            "how": [
              "Thao tác thiết kế cụ thể: Ghi nhớ các tùy chọn cá nhân của user cho lần sử dụng sau..",
              "Gắn dấu sao đỏ (*) rõ ràng ở nhãn các ô bắt buộc, hoặc ghi nhãn '(Không bắt buộc)' ở ô phụ.",
              "Dùng placeholder làm ví dụ minh họa cách điền chứ không thay thế cho nhãn trường (label)."
            ],
            "do": "Nhãn: 'Email công ty *', placeholder: 'Ví dụ: hotro@congty.vn' - gõ sai định dạng báo đỏ ngay dưới chân ô.",
            "dont": "Ẩn hết label, chỉ để placeholder, khi gõ chữ vào thì biến mất không nhớ ô đó đang hỏi ngày sinh hay ngày cấp."
          },
          {
            "id": 9,
            "title": "Tự động gửi email/thông báo đẩy ngay khi có cập nhật quan trọng hoặc hoàn tất giao dịch.",
            "desc": "",
            "why": "Gõ xong cả form dài mà lỡ tay đóng tab bị mất trắng dữ liệu sẽ khiến user ức chế tột độ và có thể bỏ rơi app ngay lập tức.",
            "how": [
              "Thao tác thiết kế cụ thể: Tự động gửi email/thông báo đẩy ngay khi có cập nhật quan trọng hoặc hoàn tất giao dịch..",
              "Tự động lưu nháp (Auto-save) sau mỗi 2 giây ngừng gõ và lưu vào local storage trình duyệt.",
              "Phục hồi nguyên vẹn các trường đã nhập khi user lỡ tay reload trang hoặc bị rớt mạng."
            ],
            "do": "Mỗi khi user dừng gõ bài viết, góc màn hình hiện chữ mờ: 'Đã lưu nháp tự động lúc 14:02'.",
            "dont": "User điền form thanh toán 20 ô, lỡ tay bấm quẹt ngón tay back trang là mất sạch, phải gõ lại từ đầu."
          },
          {
            "id": 10,
            "title": "Gợi ý thông minh (sản phẩm liên quan, tự động sửa từ khóa tìm kiếm sai).",
            "desc": "",
            "why": "Gõ xong cả form dài mà lỡ tay đóng tab bị mất trắng dữ liệu sẽ khiến user ức chế tột độ và có thể bỏ rơi app ngay lập tức.",
            "how": [
              "Thao tác thiết kế cụ thể: Gợi ý thông minh (sản phẩm liên quan, tự động sửa từ khóa tìm kiếm sai)..",
              "Tự động lưu nháp (Auto-save) sau mỗi 2 giây ngừng gõ và lưu vào local storage trình duyệt.",
              "Phục hồi nguyên vẹn các trường đã nhập khi user lỡ tay reload trang hoặc bị rớt mạng."
            ],
            "do": "Mỗi khi user dừng gõ bài viết, góc màn hình hiện chữ mờ: 'Đã lưu nháp tự động lúc 14:02'.",
            "dont": "User điền form thanh toán 20 ô, lỡ tay bấm quẹt ngón tay back trang là mất sạch, phải gõ lại từ đầu."
          }
        ]
      },
      {
        "id": 2,
        "name": "Reduce primary memory load",
        "criteria": [
          {
            "id": 1,
            "title": "Thiết kế các nút bấm và thông tin then chốt nổi bật, dễ phân biệt bằng mắt.",
            "desc": "",
            "why": "Nút bấm quá bé hoặc đặt sát sạt nhau trên mobile khiến ngón tay bấm trượt liên tục, gây bực mình và dễ kích hoạt nhầm tính năng.",
            "how": [
              "Thao tác thiết kế cụ thể: Thiết kế các nút bấm và thông tin then chốt nổi bật, dễ phân biệt bằng mắt..",
              "Thiết kế vùng chạm (touch target) tối thiểu 44x44px cho mọi nút bấm, icon và link trên điện thoại.",
              "Đặt khoảng cách giữa 2 nút bấm cạnh nhau tối thiểu 10-12px để không bị bấm nhầm nút bên cạnh."
            ],
            "do": "Nút 'Đặt hàng' nằm cố định ở đáy màn hình điện thoại với chiều cao 48px, bấm bằng ngón cái cực nhạy.",
            "dont": "Hai nút 'Chấp nhận' và 'Từ chối' bé tí xíu 18px nằm dính sát vào nhau, bấm ngón tay hay bị trúng nhầm."
          },
          {
            "id": 2,
            "title": "Cấu trúc nội dung phân cấp rõ ràng (dùng tiêu đề, danh sách dạng bullet).",
            "desc": "",
            "why": "Nội dung dàn trải thành một khối đặc quánh không phân cấp làm mắt user không có điểm tựa để quét nhanh thông tin.",
            "how": [
              "Thao tác thiết kế cụ thể: Cấu trúc nội dung phân cấp rõ ràng (dùng tiêu đề, danh sách dạng bullet)..",
              "Gom các trường thông tin có cùng nghiệp vụ vào từng thẻ Card riêng biệt có tiêu đề rõ ràng.",
              "Sử dụng phân cấp tiêu đề chuẩn (H1 cho tên trang, H2 cho từng nhóm lớn, H3 cho mục con)."
            ],
            "do": "Trang thanh toán chia làm 3 card riêng: 1. Thông tin giao hàng, 2. Phương thức thanh toán, 3. Tóm tắt đơn hàng.",
            "dont": "Mọi dòng chữ đều dùng chung một cỡ font 14px đen sì từ trên xuống dưới, không có tiêu đề phân biệt."
          },
          {
            "id": 3,
            "title": "Dùng chữ đậm, màu sắc tương phản và biểu tượng giúp quét nhanh nội dung.",
            "desc": "",
            "why": "Dùng icon tự chế kỳ dị hoặc thiếu nhãn giải thích khiến user đoán mò tính năng, bấm nhầm nút hoặc bỏ qua công cụ quan trọng.",
            "how": [
              "Thao tác thiết kế cụ thể: Dùng chữ đậm, màu sắc tương phản và biểu tượng giúp quét nhanh nội dung..",
              "Chỉ dùng icon chuẩn quốc tế (kính lúp cho Tìm kiếm, bánh răng cho Cài đặt, giỏ hàng cho Mua sắm).",
              "Kèm theo nhãn chữ (label) bên dưới hoặc cạnh icon trừ khi icon đó đã quá phổ biến toàn cầu."
            ],
            "do": "Icon giỏ hàng có số đếm badge đỏ '3' bên góc trên và đổi sang màu đậm khi đang mở giỏ.",
            "dont": "Dùng icon hình tia chớp cho tính năng tìm kiếm nhanh làm user tưởng là nút nạp năng lượng hay tăng tốc."
          },
          {
            "id": 4,
            "title": "Tránh viết các đoạn văn dài; chia nhỏ thông tin thành các khối nội dung ngắn.",
            "desc": "",
            "why": "Nội dung dàn trải thành một khối đặc quánh không phân cấp làm mắt user không có điểm tựa để quét nhanh thông tin.",
            "how": [
              "Thao tác thiết kế cụ thể: Tránh viết các đoạn văn dài; chia nhỏ thông tin thành các khối nội dung ngắn..",
              "Gom các trường thông tin có cùng nghiệp vụ vào từng thẻ Card riêng biệt có tiêu đề rõ ràng.",
              "Sử dụng phân cấp tiêu đề chuẩn (H1 cho tên trang, H2 cho từng nhóm lớn, H3 cho mục con)."
            ],
            "do": "Trang thanh toán chia làm 3 card riêng: 1. Thông tin giao hàng, 2. Phương thức thanh toán, 3. Tóm tắt đơn hàng.",
            "dont": "Mọi dòng chữ đều dùng chung một cỡ font 14px đen sì từ trên xuống dưới, không có tiêu đề phân biệt."
          },
          {
            "id": 5,
            "title": "Nhóm các mục liên quan trực quan để user dễ nhận biết.",
            "desc": "",
            "why": "Không đáp ứng chuẩn yêu cầu 'Nhóm các mục liên quan trực quan để user dễ nhận biết.' sẽ làm gián đoạn luồng tư duy tự nhiên của user, gây bối rối và làm tăng tỷ lệ bỏ dở tính năng.",
            "how": [
              "Thiết kế hiển thị trực quan và dễ tiếp cận cho: nhóm các mục liên quan trực quan để user dễ nhận biết..",
              "Cung cấp tín hiệu phản hồi ngay tức thì để user nhận biết rõ kết quả thao tác.",
              "Đơn giản hóa số bước thực hiện và loại bỏ mọi rào cản thao tác thừa thãi."
            ],
            "do": "Giao diện xử lý rõ ràng yêu cầu: 'Nhóm các mục liên quan trực quan để user dễ nhận biết.', phản hồi tức thì và hiển thị chỉ dẫn dễ hiểu.",
            "dont": "Thực hiện qua loa tiêu chí 'Nhóm các mục liên quan trực quan để user dễ nhận biết.', để giao diện hoạt động khó hiểu hoặc thiếu phản hồi cần thiết."
          },
          {
            "id": 6,
            "title": "Thiết kế nút CTA (Kêu gọi hành động) nổi bật nhất trên trang.",
            "desc": "",
            "why": "Nút bấm không đổi màu khi rê chuột hoặc không có hiệu ứng nhấn chìm làm user phân vân không biết nút có ăn lệnh hay không.",
            "how": [
              "Thao tác thiết kế cụ thể: Thiết kế nút CTA (Kêu gọi hành động) nổi bật nhất trên trang..",
              "Khai báo rõ 5 trạng thái cho mọi nút: Default, Hover (sáng lên), Active (nhấn chìm), Focus (viền sáng), Disabled (mờ).",
              "Nút CTA chính (Primary) phải có màu sắc tương phản nổi bật nhất màn hình để dẫn dắt hành động."
            ],
            "do": "Nút 'Đăng ký ngay' đổi màu đậm hơn khi rê chuột và lún nhẹ xuống 1px khi nhấn phím, tạo cảm giác bấm cơ học rất thật.",
            "dont": "Nút bấm trơ như một bức ảnh vẽ, rê chuột hay bấm vào không hề có bất kỳ phản hồi đổi màu nào."
          },
          {
            "id": 7,
            "title": "Bố trí layout theo quy luật đọc hình chữ F hoặc chữ Z của mắt.",
            "desc": "",
            "why": "Nội dung dàn trải thành một khối đặc quánh không phân cấp làm mắt user không có điểm tựa để quét nhanh thông tin.",
            "how": [
              "Thao tác thiết kế cụ thể: Bố trí layout theo quy luật đọc hình chữ F hoặc chữ Z của mắt..",
              "Gom các trường thông tin có cùng nghiệp vụ vào từng thẻ Card riêng biệt có tiêu đề rõ ràng.",
              "Sử dụng phân cấp tiêu đề chuẩn (H1 cho tên trang, H2 cho từng nhóm lớn, H3 cho mục con)."
            ],
            "do": "Trang thanh toán chia làm 3 card riêng: 1. Thông tin giao hàng, 2. Phương thức thanh toán, 3. Tóm tắt đơn hàng.",
            "dont": "Mọi dòng chữ đều dùng chung một cỡ font 14px đen sì từ trên xuống dưới, không có tiêu đề phân biệt."
          },
          {
            "id": 8,
            "title": "Đặt menu và icon điều hướng ở các vị trí tiêu chuẩn quen thuộc.",
            "desc": "",
            "why": "Cấu trúc menu lộn xộn hoặc đặt ở vị trí lạ đời làm user bị lạc, không biết mình đang ở đâu và phải thoát ra ngoài bằng cách nào.",
            "how": [
              "Thao tác thiết kế cụ thể: Đặt menu và icon điều hướng ở các vị trí tiêu chuẩn quen thuộc..",
              "Đặt thanh điều hướng chính ở vị trí quen thuộc (thanh ngang trên đỉnh hoặc thanh dock dưới đáy app).",
              "Gắn thanh breadcrumbs cho các trang sâu từ 2 cấp trở lên để user click nhảy ngược về trang cha tức thì."
            ],
            "do": "Vào mục 'Cài đặt » Tài khoản » Đổi mật khẩu', thanh breadcrumbs cho phép bấm thẳng vào 'Tài khoản' để quay lại.",
            "dont": "Vào sâu 3 tầng menu con nhưng thanh sidebar không sáng mục nào, không có nút back, user phải bấm reload trang chủ."
          },
          {
            "id": 9,
            "title": "Đặt thanh tìm kiếm ở vị trí dễ thấy và dễ truy cập nhất.",
            "desc": "",
            "why": "Tìm kiếm không ra kết quả mà quăng ra màn hình trắng trơn làm user tưởng app không có hàng và bỏ sang sàn khác mua.",
            "how": [
              "Thao tác thiết kế cụ thể: Đặt thanh tìm kiếm ở vị trí dễ thấy và dễ truy cập nhất..",
              "Khi không có kết quả, gợi ý các từ khóa gần đúng hoặc hiển thị danh mục sản phẩm phổ biến.",
              "Hỗ trợ tìm kiếm chịu lỗi chính tả (ví dụ: gõ 'sámung' vẫn tìm được 'Samsung')."
            ],
            "do": "Hiện thông báo: 'Không tìm thấy áo sơ mi caro đỏ. Bạn thử xem các mẫu áo sơ mi khác bên dưới nhé!' kèm 4 gợi ý.",
            "dont": "Màn hình trắng xóa kèm chữ đỏ cộc lốc '0 items found' và không có bất kỳ nút nào để quay lại."
          },
          {
            "id": 10,
            "title": "Sử dụng hiệu ứng hover, shadow hoặc chuyển màu tinh tế để biểu thị phần tử có thể click.",
            "desc": "",
            "why": "Nút bấm không đổi màu khi rê chuột hoặc không có hiệu ứng nhấn chìm làm user phân vân không biết nút có ăn lệnh hay không.",
            "how": [
              "Thao tác thiết kế cụ thể: Sử dụng hiệu ứng hover, shadow hoặc chuyển màu tinh tế để biểu thị phần tử có thể click..",
              "Khai báo rõ 5 trạng thái cho mọi nút: Default, Hover (sáng lên), Active (nhấn chìm), Focus (viền sáng), Disabled (mờ).",
              "Nút CTA chính (Primary) phải có màu sắc tương phản nổi bật nhất màn hình để dẫn dắt hành động."
            ],
            "do": "Nút 'Đăng ký ngay' đổi màu đậm hơn khi rê chuột và lún nhẹ xuống 1px khi nhấn phím, tạo cảm giác bấm cơ học rất thật.",
            "dont": "Nút bấm trơ như một bức ảnh vẽ, rê chuột hay bấm vào không hề có bất kỳ phản hồi đổi màu nào."
          }
        ]
      },
      {
        "id": 3,
        "name": "Minimize cognitive load",
        "criteria": [
          {
            "id": 1,
            "title": "Phản hồi trực quan tức thì ngay khi user click nút hoặc submit form.",
            "desc": "",
            "why": "Nút bấm không đổi màu khi rê chuột hoặc không có hiệu ứng nhấn chìm làm user phân vân không biết nút có ăn lệnh hay không.",
            "how": [
              "Thao tác thiết kế cụ thể: Phản hồi trực quan tức thì ngay khi user click nút hoặc submit form..",
              "Khai báo rõ 5 trạng thái cho mọi nút: Default, Hover (sáng lên), Active (nhấn chìm), Focus (viền sáng), Disabled (mờ).",
              "Nút CTA chính (Primary) phải có màu sắc tương phản nổi bật nhất màn hình để dẫn dắt hành động."
            ],
            "do": "Nút 'Đăng ký ngay' đổi màu đậm hơn khi rê chuột và lún nhẹ xuống 1px khi nhấn phím, tạo cảm giác bấm cơ học rất thật.",
            "dont": "Nút bấm trơ như một bức ảnh vẽ, rê chuột hay bấm vào không hề có bất kỳ phản hồi đổi màu nào."
          },
          {
            "id": 2,
            "title": "Viết thông báo lỗi cụ thể, dễ hiểu và hướng dẫn cách sửa lỗi chi tiết.",
            "desc": "",
            "why": "Gặp sự cố thanh toán hay kẹt quy trình mà không có chỗ hỏi đáp sẽ biến người dùng thành khách hàng giận dữ đòi xóa app.",
            "how": [
              "Thao tác thiết kế cụ thể: Viết thông báo lỗi cụ thể, dễ hiểu và hướng dẫn cách sửa lỗi chi tiết..",
              "Đặt icon dấu hỏi (?) hoặc nút Trợ giúp ngay tại chỗ user đang gặp khúc mắc.",
              "Mở tài liệu hướng dẫn dạng slide panel bên phải để user vừa đọc vừa thao tác tiếp."
            ],
            "do": "Cạnh ô 'Mã số thuế doanh nghiệp' có icon '?' nhỏ, bấm vào hiện ví dụ hóa đơn thực tế chỉ rõ chỗ lấy mã.",
            "dont": "Bấm nút Trợ giúp là trang web nhảy sang một website tài liệu hoàn toàn khác, làm mất sạch form đang nhập dở."
          },
          {
            "id": 3,
            "title": "Hiển thị thông báo thành công rõ ràng sau khi user hoàn thành task quan trọng.",
            "desc": "",
            "why": "Xong một task mà màn hình dừng lại trơ trọi không hướng dẫn đi tiếp làm cụt mạch trải nghiệm và giảm tương tác sâu với app.",
            "how": [
              "Thao tác thiết kế cụ thể: Hiển thị thông báo thành công rõ ràng sau khi user hoàn thành task quan trọng..",
              "Hiện màn hình xác nhận thành công kèm mã giao dịch và thông tin tóm tắt kết quả.",
              "Cung cấp 1 nút chính dẫn tới bước tiếp theo (ví dụ: 'Xem đơn hàng') và 1 nút phụ quay về trang chủ."
            ],
            "do": "Sau khi chuyển khoản thành công: Hiện màn hình tick xanh kèm 2 nút: 'Xem biên lai giao dịch' và 'Thực hiện chuyển khoản khác'.",
            "dont": "Bấm chuyển tiền xong màn hình đứng im, không có thông báo thành công, user không biết tiền đã đi chưa."
          },
          {
            "id": 4,
            "title": "Cung cấp tooltip hoặc help text nội tuyến cho các trường nhập liệu phức tạp.",
            "desc": "",
            "why": "Không đánh dấu trường bắt buộc khiến user điền thiếu rồi bị chặn submit, gây mất thời gian và ức chế tâm lý.",
            "how": [
              "Thao tác thiết kế cụ thể: Cung cấp tooltip hoặc help text nội tuyến cho các trường nhập liệu phức tạp..",
              "Gắn dấu sao đỏ (*) rõ ràng ở nhãn các ô bắt buộc, hoặc ghi nhãn '(Không bắt buộc)' ở ô phụ.",
              "Dùng placeholder làm ví dụ minh họa cách điền chứ không thay thế cho nhãn trường (label)."
            ],
            "do": "Nhãn: 'Email công ty *', placeholder: 'Ví dụ: hotro@congty.vn' - gõ sai định dạng báo đỏ ngay dưới chân ô.",
            "dont": "Ẩn hết label, chỉ để placeholder, khi gõ chữ vào thì biến mất không nhớ ô đó đang hỏi ngày sinh hay ngày cấp."
          },
          {
            "id": 5,
            "title": "Validate thông tin và báo lỗi ngay khi user đang gõ thay vì đợi submit form.",
            "desc": "",
            "why": "Thông báo lỗi chung chung kiểu 'Có lỗi xảy ra' làm user bế tắc vì không biết mình sai ở đâu và phải sửa thế nào.",
            "how": [
              "Thao tác thiết kế cụ thể: Validate thông tin và báo lỗi ngay khi user đang gõ thay vì đợi submit form..",
              "Chỉ rõ đích danh ô bị sai và cách sửa cụ thể bằng ngôn từ lịch sự, mang tính xây dựng.",
              "Tự động cuộn trang (auto-scroll) và trỏ tiêu điểm (focus) vào ô đầu tiên bị lỗi."
            ],
            "do": "Báo đỏ dưới ô mật khẩu: 'Mật khẩu cần thêm ít nhất 1 chữ số (ví dụ: 1, 2, 3)'.",
            "dont": "Hiện popup đỏ giữa màn hình: 'Lỗi 400 Bad Request' rồi xóa sạch toàn bộ mật khẩu vừa gõ bắt điền lại."
          },
          {
            "id": 6,
            "title": "Hiển thị popup confirm trước khi thực hiện hành động nguy hiểm không thể hoàn tác.",
            "desc": "",
            "why": "Thao tác xóa nếu không có đường lui sẽ làm mất vĩnh viễn công sức nhập liệu của user, gây hoảng loạn và tạo ra các khiếu nại gay gắt.",
            "how": [
              "Thao tác thiết kế cụ thể: Hiển thị popup confirm trước khi thực hiện hành động nguy hiểm không thể hoàn tác..",
              "Hiện toast 'Hoàn tác' (Undo) trong 5-7 giây ngay góc màn hình sau khi bấm xóa.",
              "Chuyển tài liệu vào thùng rác tạm lưu giữ 30 ngày trước khi dọn sạch hoàn toàn."
            ],
            "do": "Sau khi xóa chiến dịch: Hiện toast 'Đã chuyển vào thùng rác' kèm nút 'Hoàn tác (5s)'.",
            "dont": "Bấm nút xóa là database xóa thẳng tay, mất toàn bộ lịch sử không thể nào cứu lại."
          },
          {
            "id": 7,
            "title": "Nhất quán hệ thống màu sắc cho thông báo trạng thái (xanh lá = thành công, đỏ = lỗi).",
            "desc": "",
            "why": "Đảo lộn quy ước màu sắc tâm lý (như nút Xóa tô màu xanh lá) làm phản xạ bấm của user bị sai, gây ra thao tác nhầm tai hại.",
            "how": [
              "Thao tác thiết kế cụ thể: Nhất quán hệ thống màu sắc cho thông báo trạng thái (xanh lá = thành công, đỏ = lỗi)..",
              "Tuân thủ tuyệt đối quy ước: Đỏ là nguy hiểm/xóa, Xanh lá là thành công/tiếp tục, Vàng là cảnh báo.",
              "Không bao giờ chỉ dùng mỗi màu sắc để biểu thị trạng thái; bắt buộc phải có icon hoặc chữ đi kèm."
            ],
            "do": "Nút 'Hủy vé máy bay' dùng viền đỏ chữ đỏ, nút 'Giữ vé' dùng nền xanh nổi bật.",
            "dont": "Tô màu xanh lá bắt mắt cho nút 'Xóa sạch tài khoản' khiến user tưởng là nút bấm hoàn tất đăng ký."
          },
          {
            "id": 8,
            "title": "Chỉ dùng placeholder làm ví dụ minh họa, không dùng thay thế cho label của trường.",
            "desc": "",
            "why": "Không đánh dấu trường bắt buộc khiến user điền thiếu rồi bị chặn submit, gây mất thời gian và ức chế tâm lý.",
            "how": [
              "Thao tác thiết kế cụ thể: Chỉ dùng placeholder làm ví dụ minh họa, không dùng thay thế cho label của trường..",
              "Gắn dấu sao đỏ (*) rõ ràng ở nhãn các ô bắt buộc, hoặc ghi nhãn '(Không bắt buộc)' ở ô phụ.",
              "Dùng placeholder làm ví dụ minh họa cách điền chứ không thay thế cho nhãn trường (label)."
            ],
            "do": "Nhãn: 'Email công ty *', placeholder: 'Ví dụ: hotro@congty.vn' - gõ sai định dạng báo đỏ ngay dưới chân ô.",
            "dont": "Ẩn hết label, chỉ để placeholder, khi gõ chữ vào thì biến mất không nhớ ô đó đang hỏi ngày sinh hay ngày cấp."
          },
          {
            "id": 9,
            "title": "Đảm bảo mọi phần tử click được (button, link, card) hiển thị rõ tính năng click.",
            "desc": "",
            "why": "Nội dung dàn trải thành một khối đặc quánh không phân cấp làm mắt user không có điểm tựa để quét nhanh thông tin.",
            "how": [
              "Thao tác thiết kế cụ thể: Đảm bảo mọi phần tử click được (button, link, card) hiển thị rõ tính năng click..",
              "Gom các trường thông tin có cùng nghiệp vụ vào từng thẻ Card riêng biệt có tiêu đề rõ ràng.",
              "Sử dụng phân cấp tiêu đề chuẩn (H1 cho tên trang, H2 cho từng nhóm lớn, H3 cho mục con)."
            ],
            "do": "Trang thanh toán chia làm 3 card riêng: 1. Thông tin giao hàng, 2. Phương thức thanh toán, 3. Tóm tắt đơn hàng.",
            "dont": "Mọi dòng chữ đều dùng chung một cỡ font 14px đen sì từ trên xuống dưới, không có tiêu đề phân biệt."
          },
          {
            "id": 10,
            "title": "Hiển thị skeleton loader hoặc thanh tiến trình nếu trang tải nội dung chậm.",
            "desc": "",
            "why": "Tác vụ tải dữ liệu kéo dài mà màn hình đứng đơ khiến user tưởng app bị treo, bấm F5 liên tục làm nghẽn server.",
            "how": [
              "Thao tác thiết kế cụ thể: Hiển thị skeleton loader hoặc thanh tiến trình nếu trang tải nội dung chậm..",
              "Hiện thanh tiến trình có số % cụ thể hoặc thời gian ước tính nếu tác vụ kéo dài trên 5 giây.",
              "Chuyển nút bấm sang trạng thái loading xoay tròn và disable nút để tránh bị bấm đúp đơn hàng."
            ],
            "do": "Nút 'Tải file' chuyển sang xoay nhẹ kèm dòng chữ: 'Đang tải lên 75% (còn khoảng 10 giây)'.",
            "dont": "Màn hình đứng im phăng phắc suốt 20 giây không có tín hiệu gì, user bấm nút liên tục tạo thành 5 đơn trùng."
          }
        ]
      },
      {
        "id": 4,
        "name": "Integrate information",
        "criteria": [
          {
            "id": 1,
            "title": "Đặt các thông tin liên quan cạnh nhau để user dễ dàng so sánh.",
            "desc": "",
            "why": "Không đáp ứng chuẩn yêu cầu 'Đặt các thông tin liên quan cạnh nhau để user dễ dàng so sánh.' sẽ làm gián đoạn luồng tư duy tự nhiên của user, gây bối rối và làm tăng tỷ lệ bỏ dở tính năng.",
            "how": [
              "Thiết kế hiển thị trực quan và dễ tiếp cận cho: đặt các thông tin liên quan cạnh nhau để user dễ dàng so sánh..",
              "Cung cấp tín hiệu phản hồi ngay tức thì để user nhận biết rõ kết quả thao tác.",
              "Đơn giản hóa số bước thực hiện và loại bỏ mọi rào cản thao tác thừa thãi."
            ],
            "do": "Giao diện xử lý rõ ràng yêu cầu: 'Đặt các thông tin liên quan cạnh nhau để user dễ dàng so sánh.', phản hồi tức thì và hiển thị chỉ dẫn dễ hiểu.",
            "dont": "Thực hiện qua loa tiêu chí 'Đặt các thông tin liên quan cạnh nhau để user dễ dàng so sánh.', để giao diện hoạt động khó hiểu hoặc thiếu phản hồi cần thiết."
          },
          {
            "id": 2,
            "title": "Dùng biểu đồ hoặc đồ thị trực quan để tóm tắt các tập dữ liệu lớn.",
            "desc": "",
            "why": "Không đáp ứng chuẩn yêu cầu 'Dùng biểu đồ hoặc đồ thị trực quan để tóm tắt các tập dữ liệu lớn.' sẽ làm gián đoạn luồng tư duy tự nhiên của user, gây bối rối và làm tăng tỷ lệ bỏ dở tính năng.",
            "how": [
              "Thiết kế hiển thị trực quan và dễ tiếp cận cho: dùng biểu đồ hoặc đồ thị trực quan để tóm tắt các tập dữ liệu lớn..",
              "Cung cấp tín hiệu phản hồi ngay tức thì để user nhận biết rõ kết quả thao tác.",
              "Đơn giản hóa số bước thực hiện và loại bỏ mọi rào cản thao tác thừa thãi."
            ],
            "do": "Giao diện xử lý rõ ràng yêu cầu: 'Dùng biểu đồ hoặc đồ thị trực quan để tóm tắt các tập dữ liệu lớn.', phản hồi tức thì và hiển thị chỉ dẫn dễ hiểu.",
            "dont": "Thực hiện qua loa tiêu chí 'Dùng biểu đồ hoặc đồ thị trực quan để tóm tắt các tập dữ liệu lớn.', để giao diện hoạt động khó hiểu hoặc thiếu phản hồi cần thiết."
          },
          {
            "id": 3,
            "title": "Highlight hoặc dùng mã màu cho các chỉ số quan trọng cần lưu ý.",
            "desc": "",
            "why": "Đảo lộn quy ước màu sắc tâm lý (như nút Xóa tô màu xanh lá) làm phản xạ bấm của user bị sai, gây ra thao tác nhầm tai hại.",
            "how": [
              "Thao tác thiết kế cụ thể: Highlight hoặc dùng mã màu cho các chỉ số quan trọng cần lưu ý..",
              "Tuân thủ tuyệt đối quy ước: Đỏ là nguy hiểm/xóa, Xanh lá là thành công/tiếp tục, Vàng là cảnh báo.",
              "Không bao giờ chỉ dùng mỗi màu sắc để biểu thị trạng thái; bắt buộc phải có icon hoặc chữ đi kèm."
            ],
            "do": "Nút 'Hủy vé máy bay' dùng viền đỏ chữ đỏ, nút 'Giữ vé' dùng nền xanh nổi bật.",
            "dont": "Tô màu xanh lá bắt mắt cho nút 'Xóa sạch tài khoản' khiến user tưởng là nút bấm hoàn tất đăng ký."
          },
          {
            "id": 4,
            "title": "Thiết kế Dashboard hiển thị toàn bộ chỉ số then chốt ngay khi truy cập.",
            "desc": "",
            "why": "Không đáp ứng chuẩn yêu cầu 'Thiết kế Dashboard hiển thị toàn bộ chỉ số then chốt ngay khi truy cập.' sẽ làm gián đoạn luồng tư duy tự nhiên của user, gây bối rối và làm tăng tỷ lệ bỏ dở tính năng.",
            "how": [
              "Thiết kế hiển thị trực quan và dễ tiếp cận cho: thiết kế dashboard hiển thị toàn bộ chỉ số then chốt ngay khi truy cập..",
              "Cung cấp tín hiệu phản hồi ngay tức thì để user nhận biết rõ kết quả thao tác.",
              "Đơn giản hóa số bước thực hiện và loại bỏ mọi rào cản thao tác thừa thãi."
            ],
            "do": "Giao diện xử lý rõ ràng yêu cầu: 'Thiết kế Dashboard hiển thị toàn bộ chỉ số then chốt ngay khi truy cập.', phản hồi tức thì và hiển thị chỉ dẫn dễ hiểu.",
            "dont": "Thực hiện qua loa tiêu chí 'Thiết kế Dashboard hiển thị toàn bộ chỉ số then chốt ngay khi truy cập.', để giao diện hoạt động khó hiểu hoặc thiếu phản hồi cần thiết."
          },
          {
            "id": 5,
            "title": "Nhóm dữ liệu logic trên cùng một màn hình thay vì chia nhỏ sang nhiều trang.",
            "desc": "",
            "why": "Nội dung dàn trải thành một khối đặc quánh không phân cấp làm mắt user không có điểm tựa để quét nhanh thông tin.",
            "how": [
              "Thao tác thiết kế cụ thể: Nhóm dữ liệu logic trên cùng một màn hình thay vì chia nhỏ sang nhiều trang..",
              "Gom các trường thông tin có cùng nghiệp vụ vào từng thẻ Card riêng biệt có tiêu đề rõ ràng.",
              "Sử dụng phân cấp tiêu đề chuẩn (H1 cho tên trang, H2 cho từng nhóm lớn, H3 cho mục con)."
            ],
            "do": "Trang thanh toán chia làm 3 card riêng: 1. Thông tin giao hàng, 2. Phương thức thanh toán, 3. Tóm tắt đơn hàng.",
            "dont": "Mọi dòng chữ đều dùng chung một cỡ font 14px đen sì từ trên xuống dưới, không có tiêu đề phân biệt."
          },
          {
            "id": 6,
            "title": "Cho phép click vào số liệu tóm tắt để xem chi tiết bên trong.",
            "desc": "",
            "why": "Không đáp ứng chuẩn yêu cầu 'Cho phép click vào số liệu tóm tắt để xem chi tiết bên trong.' sẽ làm gián đoạn luồng tư duy tự nhiên của user, gây bối rối và làm tăng tỷ lệ bỏ dở tính năng.",
            "how": [
              "Thiết kế hiển thị trực quan và dễ tiếp cận cho: cho phép click vào số liệu tóm tắt để xem chi tiết bên trong..",
              "Cung cấp tín hiệu phản hồi ngay tức thì để user nhận biết rõ kết quả thao tác.",
              "Đơn giản hóa số bước thực hiện và loại bỏ mọi rào cản thao tác thừa thãi."
            ],
            "do": "Giao diện xử lý rõ ràng yêu cầu: 'Cho phép click vào số liệu tóm tắt để xem chi tiết bên trong.', phản hồi tức thì và hiển thị chỉ dẫn dễ hiểu.",
            "dont": "Thực hiện qua loa tiêu chí 'Cho phép click vào số liệu tóm tắt để xem chi tiết bên trong.', để giao diện hoạt động khó hiểu hoặc thiếu phản hồi cần thiết."
          },
          {
            "id": 7,
            "title": "Cung cấp ngữ cảnh so sánh cho các con số (ví dụ: '+10% so với tuần trước').",
            "desc": "",
            "why": "Không đáp ứng chuẩn yêu cầu 'Cung cấp ngữ cảnh so sánh cho các con số (ví dụ: '+10% so với tuần trước').' sẽ làm gián đoạn luồng tư duy tự nhiên của user, gây bối rối và làm tăng tỷ lệ bỏ dở tính năng.",
            "how": [
              "Thiết kế hiển thị trực quan và dễ tiếp cận cho: cung cấp ngữ cảnh so sánh cho các con số (ví dụ: '+10% so với tuần trước')..",
              "Cung cấp tín hiệu phản hồi ngay tức thì để user nhận biết rõ kết quả thao tác.",
              "Đơn giản hóa số bước thực hiện và loại bỏ mọi rào cản thao tác thừa thãi."
            ],
            "do": "Giao diện xử lý rõ ràng yêu cầu: 'Cung cấp ngữ cảnh so sánh cho các con số (ví dụ: '+10% so với tuần trước').', phản hồi tức thì và hiển thị chỉ dẫn dễ hiểu.",
            "dont": "Thực hiện qua loa tiêu chí 'Cung cấp ngữ cảnh so sánh cho các con số (ví dụ: '+10% so với tuần trước').', để giao diện hoạt động khó hiểu hoặc thiếu phản hồi cần thiết."
          },
          {
            "id": 8,
            "title": "Hỗ trợ phân trang (pagination) hoặc thu gọn bảng dài để dễ điều hướng.",
            "desc": "",
            "why": "Gặp sự cố thanh toán hay kẹt quy trình mà không có chỗ hỏi đáp sẽ biến người dùng thành khách hàng giận dữ đòi xóa app.",
            "how": [
              "Thao tác thiết kế cụ thể: Hỗ trợ phân trang (pagination) hoặc thu gọn bảng dài để dễ điều hướng..",
              "Đặt icon dấu hỏi (?) hoặc nút Trợ giúp ngay tại chỗ user đang gặp khúc mắc.",
              "Mở tài liệu hướng dẫn dạng slide panel bên phải để user vừa đọc vừa thao tác tiếp."
            ],
            "do": "Cạnh ô 'Mã số thuế doanh nghiệp' có icon '?' nhỏ, bấm vào hiện ví dụ hóa đơn thực tế chỉ rõ chỗ lấy mã.",
            "dont": "Bấm nút Trợ giúp là trang web nhảy sang một website tài liệu hoàn toàn khác, làm mất sạch form đang nhập dở."
          },
          {
            "id": 9,
            "title": "Tối ưu hiển thị bảng biểu và dữ liệu lớn trên màn hình di động.",
            "desc": "",
            "why": "Căn lề số liệu lộn xộn trong bảng biểu khiến user không thể so sánh độ lớn giữa các con số, dễ đọc nhầm hàng chục thành hàng trăm.",
            "how": [
              "Thao tác thiết kế cụ thể: Tối ưu hiển thị bảng biểu và dữ liệu lớn trên màn hình di động..",
              "Luôn căn phải (align-right) cho các cột số tiền và số lượng để các hàng đơn vị thẳng hàng nhau.",
              "Luôn căn trái (align-left) cho cột họ tên, văn bản để mắt quét từ đầu dòng tự nhiên."
            ],
            "do": "Bảng doanh thu: Cột 'Tên sản phẩm' căn lề trái, cột 'Số lượng' và 'Thành tiền' căn lề phải thẳng tắp.",
            "dont": "Cột số tiền căn giữa (center) làm số 10.000 và 10.000.000 thụt thò lồi lõm, không thể so sánh nhanh."
          },
          {
            "id": 10,
            "title": "Đặt thông tin đối chiếu (như giá trước và sau giảm) song song thay vì ở hai trang khác nhau.",
            "desc": "",
            "why": "Không đáp ứng chuẩn yêu cầu 'Đặt thông tin đối chiếu (như giá trước và sau giảm) song song thay vì ở hai trang khác nhau.' sẽ làm gián đoạn luồng tư duy tự nhiên của user, gây bối rối và làm tăng tỷ lệ bỏ dở tính năng.",
            "how": [
              "Thiết kế hiển thị trực quan và dễ tiếp cận cho: đặt thông tin đối chiếu (như giá trước và sau giảm) song song thay vì ở hai trang khác nhau..",
              "Cung cấp tín hiệu phản hồi ngay tức thì để user nhận biết rõ kết quả thao tác.",
              "Đơn giản hóa số bước thực hiện và loại bỏ mọi rào cản thao tác thừa thãi."
            ],
            "do": "Giao diện xử lý rõ ràng yêu cầu: 'Đặt thông tin đối chiếu (như giá trước và sau giảm) song song thay vì ở hai trang khác nhau.', phản hồi tức thì và hiển thị chỉ dẫn dễ hiểu.",
            "dont": "Thực hiện qua loa tiêu chí 'Đặt thông tin đối chiếu (như giá trước và sau giảm) song song thay vì ở hai trang khác nhau.', để giao diện hoạt động khó hiểu hoặc thiếu phản hồi cần thiết."
          }
        ]
      },
      {
        "id": 5,
        "name": "Context-sensitive display",
        "criteria": [
          {
            "id": 1,
            "title": "Chủ động ẩn các thông tin chưa cần thiết để giữ giao diện sạch sẽ.",
            "desc": "",
            "why": "Nhồi nhét quá nhiều nút bấm và chữ trên một màn hình làm user bị quá tải thông tin, không biết đâu là điểm nhấn quan trọng nhất.",
            "how": [
              "Thao tác thiết kế cụ thể: Chủ động ẩn các thông tin chưa cần thiết để giữ giao diện sạch sẽ..",
              "Áp dụng Progressive Disclosure: Hiện 20% thông tin quan trọng nhất, các phần nâng cao giấu trong accordion.",
              "Dùng khoảng trắng (padding/margin) hào phóng để các khối thông tin tách biệt nhau có nhịp thở rõ ràng."
            ],
            "do": "Màn hình cài đặt: Mỗi khối tính năng là một card riêng biệt bo góc, có khoảng cách 24px thoáng đãng.",
            "dont": "Màn hình chi chít 50 dòng chữ nhỏ li ti dính sát nhau không có khoảng trống, nhìn như tờ sớ tra cứu."
          },
          {
            "id": 2,
            "title": "Cá nhân hóa nội dung hiển thị theo vị trí, sở thích hoặc trạng thái của user.",
            "desc": "",
            "why": "Mỗi lần mở app đều bắt user tìm kiếm lại từ đầu các mục quen thuộc làm tốn thời gian và giảm độ gắn kết với sản phẩm.",
            "how": [
              "Thao tác thiết kế cụ thể: Cá nhân hóa nội dung hiển thị theo vị trí, sở thích hoặc trạng thái của user..",
              "Hiển thị danh sách 3-5 tác vụ hoặc tài liệu mở gần đây nhất ngay trên Dashboard trang chủ.",
              "Cho phép gắn sao (Favorite/Bookmark) các báo cáo hay dùng để truy cập nhanh bằng 1 click."
            ],
            "do": "Trang chủ hiển thị mục 'Mở gần đây': hiện sẵn 3 dự án user vừa chỉnh sửa chiều hôm qua.",
            "dont": "Mỗi sáng vào làm việc đều phải bấm qua 5 tầng menu con để tìm lại đúng file bảng tính hôm qua đang làm dở."
          },
          {
            "id": 3,
            "title": "Ẩn hoặc disable các tính năng không khả dụng ở ngữ cảnh hiện tại.",
            "desc": "",
            "why": "Không đáp ứng chuẩn yêu cầu 'Ẩn hoặc disable các tính năng không khả dụng ở ngữ cảnh hiện tại.' sẽ làm gián đoạn luồng tư duy tự nhiên của user, gây bối rối và làm tăng tỷ lệ bỏ dở tính năng.",
            "how": [
              "Thiết kế hiển thị trực quan và dễ tiếp cận cho: ẩn hoặc disable các tính năng không khả dụng ở ngữ cảnh hiện tại..",
              "Cung cấp tín hiệu phản hồi ngay tức thì để user nhận biết rõ kết quả thao tác.",
              "Đơn giản hóa số bước thực hiện và loại bỏ mọi rào cản thao tác thừa thãi."
            ],
            "do": "Giao diện xử lý rõ ràng yêu cầu: 'Ẩn hoặc disable các tính năng không khả dụng ở ngữ cảnh hiện tại.', phản hồi tức thì và hiển thị chỉ dẫn dễ hiểu.",
            "dont": "Thực hiện qua loa tiêu chí 'Ẩn hoặc disable các tính năng không khả dụng ở ngữ cảnh hiện tại.', để giao diện hoạt động khó hiểu hoặc thiếu phản hồi cần thiết."
          },
          {
            "id": 4,
            "title": "Chỉ hiển thị tooltip khi thực sự cần giải thích, tránh lạm dụng gây rối mắt.",
            "desc": "",
            "why": "Nhồi nhét quá nhiều nút bấm và chữ trên một màn hình làm user bị quá tải thông tin, không biết đâu là điểm nhấn quan trọng nhất.",
            "how": [
              "Thao tác thiết kế cụ thể: Chỉ hiển thị tooltip khi thực sự cần giải thích, tránh lạm dụng gây rối mắt..",
              "Áp dụng Progressive Disclosure: Hiện 20% thông tin quan trọng nhất, các phần nâng cao giấu trong accordion.",
              "Dùng khoảng trắng (padding/margin) hào phóng để các khối thông tin tách biệt nhau có nhịp thở rõ ràng."
            ],
            "do": "Màn hình cài đặt: Mỗi khối tính năng là một card riêng biệt bo góc, có khoảng cách 24px thoáng đãng.",
            "dont": "Màn hình chi chít 50 dòng chữ nhỏ li ti dính sát nhau không có khoảng trống, nhìn như tờ sớ tra cứu."
          },
          {
            "id": 5,
            "title": "Cung cấp hướng dẫn nhanh (tour hướng dẫn) cho user mới truy cập lần đầu.",
            "desc": "",
            "why": "Gặp sự cố thanh toán hay kẹt quy trình mà không có chỗ hỏi đáp sẽ biến người dùng thành khách hàng giận dữ đòi xóa app.",
            "how": [
              "Thao tác thiết kế cụ thể: Cung cấp hướng dẫn nhanh (tour hướng dẫn) cho user mới truy cập lần đầu..",
              "Đặt icon dấu hỏi (?) hoặc nút Trợ giúp ngay tại chỗ user đang gặp khúc mắc.",
              "Mở tài liệu hướng dẫn dạng slide panel bên phải để user vừa đọc vừa thao tác tiếp."
            ],
            "do": "Cạnh ô 'Mã số thuế doanh nghiệp' có icon '?' nhỏ, bấm vào hiện ví dụ hóa đơn thực tế chỉ rõ chỗ lấy mã.",
            "dont": "Bấm nút Trợ giúp là trang web nhảy sang một website tài liệu hoàn toàn khác, làm mất sạch form đang nhập dở."
          },
          {
            "id": 6,
            "title": "Thay đổi giao diện hoặc gợi ý dựa trên các hành động trước đó của user.",
            "desc": "",
            "why": "Không đáp ứng chuẩn yêu cầu 'Thay đổi giao diện hoặc gợi ý dựa trên các hành động trước đó của user.' sẽ làm gián đoạn luồng tư duy tự nhiên của user, gây bối rối và làm tăng tỷ lệ bỏ dở tính năng.",
            "how": [
              "Thiết kế hiển thị trực quan và dễ tiếp cận cho: thay đổi giao diện hoặc gợi ý dựa trên các hành động trước đó của user..",
              "Cung cấp tín hiệu phản hồi ngay tức thì để user nhận biết rõ kết quả thao tác.",
              "Đơn giản hóa số bước thực hiện và loại bỏ mọi rào cản thao tác thừa thãi."
            ],
            "do": "Giao diện xử lý rõ ràng yêu cầu: 'Thay đổi giao diện hoặc gợi ý dựa trên các hành động trước đó của user.', phản hồi tức thì và hiển thị chỉ dẫn dễ hiểu.",
            "dont": "Thực hiện qua loa tiêu chí 'Thay đổi giao diện hoặc gợi ý dựa trên các hành động trước đó của user.', để giao diện hoạt động khó hiểu hoặc thiếu phản hồi cần thiết."
          },
          {
            "id": 7,
            "title": "Sử dụng progressive disclosure (chỉ hiển thị chi tiết khi user click xem thêm).",
            "desc": "",
            "why": "Xong một task mà màn hình dừng lại trơ trọi không hướng dẫn đi tiếp làm cụt mạch trải nghiệm và giảm tương tác sâu với app.",
            "how": [
              "Thao tác thiết kế cụ thể: Sử dụng progressive disclosure (chỉ hiển thị chi tiết khi user click xem thêm)..",
              "Hiện màn hình xác nhận thành công kèm mã giao dịch và thông tin tóm tắt kết quả.",
              "Cung cấp 1 nút chính dẫn tới bước tiếp theo (ví dụ: 'Xem đơn hàng') và 1 nút phụ quay về trang chủ."
            ],
            "do": "Sau khi chuyển khoản thành công: Hiện màn hình tick xanh kèm 2 nút: 'Xem biên lai giao dịch' và 'Thực hiện chuyển khoản khác'.",
            "dont": "Bấm chuyển tiền xong màn hình đứng im, không có thông báo thành công, user không biết tiền đã đi chưa."
          },
          {
            "id": 8,
            "title": "Loại bỏ hoàn toàn quảng cáo hoặc menu gây xao nhãng trong các luồng quan trọng (như thanh toán).",
            "desc": "",
            "why": "Cấu trúc menu lộn xộn hoặc đặt ở vị trí lạ đời làm user bị lạc, không biết mình đang ở đâu và phải thoát ra ngoài bằng cách nào.",
            "how": [
              "Thao tác thiết kế cụ thể: Loại bỏ hoàn toàn quảng cáo hoặc menu gây xao nhãng trong các luồng quan trọng (như thanh toán)..",
              "Đặt thanh điều hướng chính ở vị trí quen thuộc (thanh ngang trên đỉnh hoặc thanh dock dưới đáy app).",
              "Gắn thanh breadcrumbs cho các trang sâu từ 2 cấp trở lên để user click nhảy ngược về trang cha tức thì."
            ],
            "do": "Vào mục 'Cài đặt » Tài khoản » Đổi mật khẩu', thanh breadcrumbs cho phép bấm thẳng vào 'Tài khoản' để quay lại.",
            "dont": "Vào sâu 3 tầng menu con nhưng thanh sidebar không sáng mục nào, không có nút back, user phải bấm reload trang chủ."
          },
          {
            "id": 9,
            "title": "Ưu tiên xếp hạng kết quả tìm kiếm theo mức độ liên quan tốt nhất.",
            "desc": "",
            "why": "Tìm kiếm không ra kết quả mà quăng ra màn hình trắng trơn làm user tưởng app không có hàng và bỏ sang sàn khác mua.",
            "how": [
              "Thao tác thiết kế cụ thể: Ưu tiên xếp hạng kết quả tìm kiếm theo mức độ liên quan tốt nhất..",
              "Khi không có kết quả, gợi ý các từ khóa gần đúng hoặc hiển thị danh mục sản phẩm phổ biến.",
              "Hỗ trợ tìm kiếm chịu lỗi chính tả (ví dụ: gõ 'sámung' vẫn tìm được 'Samsung')."
            ],
            "do": "Hiện thông báo: 'Không tìm thấy áo sơ mi caro đỏ. Bạn thử xem các mẫu áo sơ mi khác bên dưới nhé!' kèm 4 gợi ý.",
            "dont": "Màn hình trắng xóa kèm chữ đỏ cộc lốc '0 items found' và không có bất kỳ nút nào để quay lại."
          },
          {
            "id": 10,
            "title": "Ẩn các lựa chọn không liên quan (ví dụ: không hiển thị chọn đơn vị vận chuyển đối với sản phẩm số).",
            "desc": "",
            "why": "Không đáp ứng chuẩn yêu cầu 'Ẩn các lựa chọn không liên quan (ví dụ: không hiển thị chọn đơn vị vận chuyển đối với sản phẩm số).' sẽ làm gián đoạn luồng tư duy tự nhiên của user, gây bối rối và làm tăng tỷ lệ bỏ dở tính năng.",
            "how": [
              "Thiết kế hiển thị trực quan và dễ tiếp cận cho: ẩn các lựa chọn không liên quan (ví dụ: không hiển thị chọn đơn vị vận chuyển đối với sản phẩm số)..",
              "Cung cấp tín hiệu phản hồi ngay tức thì để user nhận biết rõ kết quả thao tác.",
              "Đơn giản hóa số bước thực hiện và loại bỏ mọi rào cản thao tác thừa thãi."
            ],
            "do": "Giao diện xử lý rõ ràng yêu cầu: 'Ẩn các lựa chọn không liên quan (ví dụ: không hiển thị chọn đơn vị vận chuyển đối với sản phẩm số).', phản hồi tức thì và hiển thị chỉ dẫn dễ hiểu.",
            "dont": "Thực hiện qua loa tiêu chí 'Ẩn các lựa chọn không liên quan (ví dụ: không hiển thị chọn đơn vị vận chuyển đối với sản phẩm số).', để giao diện hoạt động khó hiểu hoặc thiếu phản hồi cần thiết."
          }
        ]
      },
      {
        "id": 6,
        "name": "Visual clarity and flow",
        "criteria": [
          {
            "id": 1,
            "title": "Hướng dẫn user rõ ràng qua từng bước của quy trình làm việc nhiều bước.",
            "desc": "",
            "why": "Gặp sự cố thanh toán hay kẹt quy trình mà không có chỗ hỏi đáp sẽ biến người dùng thành khách hàng giận dữ đòi xóa app.",
            "how": [
              "Thao tác thiết kế cụ thể: Hướng dẫn user rõ ràng qua từng bước của quy trình làm việc nhiều bước..",
              "Đặt icon dấu hỏi (?) hoặc nút Trợ giúp ngay tại chỗ user đang gặp khúc mắc.",
              "Mở tài liệu hướng dẫn dạng slide panel bên phải để user vừa đọc vừa thao tác tiếp."
            ],
            "do": "Cạnh ô 'Mã số thuế doanh nghiệp' có icon '?' nhỏ, bấm vào hiện ví dụ hóa đơn thực tế chỉ rõ chỗ lấy mã.",
            "dont": "Bấm nút Trợ giúp là trang web nhảy sang một website tài liệu hoàn toàn khác, làm mất sạch form đang nhập dở."
          },
          {
            "id": 2,
            "title": "Đánh số thứ tự các bước trong quy trình dài để user biết mình đang ở đâu.",
            "desc": "",
            "why": "Không đáp ứng chuẩn yêu cầu 'Đánh số thứ tự các bước trong quy trình dài để user biết mình đang ở đâu.' sẽ làm gián đoạn luồng tư duy tự nhiên của user, gây bối rối và làm tăng tỷ lệ bỏ dở tính năng.",
            "how": [
              "Thiết kế hiển thị trực quan và dễ tiếp cận cho: đánh số thứ tự các bước trong quy trình dài để user biết mình đang ở đâu..",
              "Cung cấp tín hiệu phản hồi ngay tức thì để user nhận biết rõ kết quả thao tác.",
              "Đơn giản hóa số bước thực hiện và loại bỏ mọi rào cản thao tác thừa thãi."
            ],
            "do": "Giao diện xử lý rõ ràng yêu cầu: 'Đánh số thứ tự các bước trong quy trình dài để user biết mình đang ở đâu.', phản hồi tức thì và hiển thị chỉ dẫn dễ hiểu.",
            "dont": "Thực hiện qua loa tiêu chí 'Đánh số thứ tự các bước trong quy trình dài để user biết mình đang ở đâu.', để giao diện hoạt động khó hiểu hoặc thiếu phản hồi cần thiết."
          },
          {
            "id": 3,
            "title": "Dùng tín hiệu trực quan (mũi tên, highlight) để định hướng sự chú ý của mắt.",
            "desc": "",
            "why": "Cấu trúc menu lộn xộn hoặc đặt ở vị trí lạ đời làm user bị lạc, không biết mình đang ở đâu và phải thoát ra ngoài bằng cách nào.",
            "how": [
              "Thao tác thiết kế cụ thể: Dùng tín hiệu trực quan (mũi tên, highlight) để định hướng sự chú ý của mắt..",
              "Đặt thanh điều hướng chính ở vị trí quen thuộc (thanh ngang trên đỉnh hoặc thanh dock dưới đáy app).",
              "Gắn thanh breadcrumbs cho các trang sâu từ 2 cấp trở lên để user click nhảy ngược về trang cha tức thì."
            ],
            "do": "Vào mục 'Cài đặt » Tài khoản » Đổi mật khẩu', thanh breadcrumbs cho phép bấm thẳng vào 'Tài khoản' để quay lại.",
            "dont": "Vào sâu 3 tầng menu con nhưng thanh sidebar không sáng mục nào, không có nút back, user phải bấm reload trang chủ."
          },
          {
            "id": 4,
            "title": "Hiển thị chỉ báo tiến trình (progress bar) khi thực hiện các tác vụ mất thời gian (upload file).",
            "desc": "",
            "why": "Không đáp ứng chuẩn yêu cầu 'Hiển thị chỉ báo tiến trình (progress bar) khi thực hiện các tác vụ mất thời gian (upload file).' sẽ làm gián đoạn luồng tư duy tự nhiên của user, gây bối rối và làm tăng tỷ lệ bỏ dở tính năng.",
            "how": [
              "Thiết kế hiển thị trực quan và dễ tiếp cận cho: hiển thị chỉ báo tiến trình (progress bar) khi thực hiện các tác vụ mất thời gian (upload file)..",
              "Cung cấp tín hiệu phản hồi ngay tức thì để user nhận biết rõ kết quả thao tác.",
              "Đơn giản hóa số bước thực hiện và loại bỏ mọi rào cản thao tác thừa thãi."
            ],
            "do": "Giao diện xử lý rõ ràng yêu cầu: 'Hiển thị chỉ báo tiến trình (progress bar) khi thực hiện các tác vụ mất thời gian (upload file).', phản hồi tức thì và hiển thị chỉ dẫn dễ hiểu.",
            "dont": "Thực hiện qua loa tiêu chí 'Hiển thị chỉ báo tiến trình (progress bar) khi thực hiện các tác vụ mất thời gian (upload file).', để giao diện hoạt động khó hiểu hoặc thiếu phản hồi cần thiết."
          },
          {
            "id": 5,
            "title": "Gợi ý rõ ràng bước tiếp theo cần làm sau khi user hoàn thành task hiện tại.",
            "desc": "",
            "why": "Xong một task mà màn hình dừng lại trơ trọi không hướng dẫn đi tiếp làm cụt mạch trải nghiệm và giảm tương tác sâu với app.",
            "how": [
              "Thao tác thiết kế cụ thể: Gợi ý rõ ràng bước tiếp theo cần làm sau khi user hoàn thành task hiện tại..",
              "Hiện màn hình xác nhận thành công kèm mã giao dịch và thông tin tóm tắt kết quả.",
              "Cung cấp 1 nút chính dẫn tới bước tiếp theo (ví dụ: 'Xem đơn hàng') và 1 nút phụ quay về trang chủ."
            ],
            "do": "Sau khi chuyển khoản thành công: Hiện màn hình tick xanh kèm 2 nút: 'Xem biên lai giao dịch' và 'Thực hiện chuyển khoản khác'.",
            "dont": "Bấm chuyển tiền xong màn hình đứng im, không có thông báo thành công, user không biết tiền đã đi chưa."
          },
          {
            "id": 6,
            "title": "Thiết kế hiệu ứng chuyển trang mượt mà, tránh chuyển đổi đột ngột gây mất định hướng.",
            "desc": "",
            "why": "Cấu trúc menu lộn xộn hoặc đặt ở vị trí lạ đời làm user bị lạc, không biết mình đang ở đâu và phải thoát ra ngoài bằng cách nào.",
            "how": [
              "Thao tác thiết kế cụ thể: Thiết kế hiệu ứng chuyển trang mượt mà, tránh chuyển đổi đột ngột gây mất định hướng..",
              "Đặt thanh điều hướng chính ở vị trí quen thuộc (thanh ngang trên đỉnh hoặc thanh dock dưới đáy app).",
              "Gắn thanh breadcrumbs cho các trang sâu từ 2 cấp trở lên để user click nhảy ngược về trang cha tức thì."
            ],
            "do": "Vào mục 'Cài đặt » Tài khoản » Đổi mật khẩu', thanh breadcrumbs cho phép bấm thẳng vào 'Tài khoản' để quay lại.",
            "dont": "Vào sâu 3 tầng menu con nhưng thanh sidebar không sáng mục nào, không có nút back, user phải bấm reload trang chủ."
          },
          {
            "id": 7,
            "title": "Sử dụng walkthrough hướng dẫn nhanh giao diện cho user mới.",
            "desc": "",
            "why": "Gặp sự cố thanh toán hay kẹt quy trình mà không có chỗ hỏi đáp sẽ biến người dùng thành khách hàng giận dữ đòi xóa app.",
            "how": [
              "Thao tác thiết kế cụ thể: Sử dụng walkthrough hướng dẫn nhanh giao diện cho user mới..",
              "Đặt icon dấu hỏi (?) hoặc nút Trợ giúp ngay tại chỗ user đang gặp khúc mắc.",
              "Mở tài liệu hướng dẫn dạng slide panel bên phải để user vừa đọc vừa thao tác tiếp."
            ],
            "do": "Cạnh ô 'Mã số thuế doanh nghiệp' có icon '?' nhỏ, bấm vào hiện ví dụ hóa đơn thực tế chỉ rõ chỗ lấy mã.",
            "dont": "Bấm nút Trợ giúp là trang web nhảy sang một website tài liệu hoàn toàn khác, làm mất sạch form đang nhập dở."
          },
          {
            "id": 8,
            "title": "Highlight rõ thanh điều hướng hiện tại để user luôn biết vị trí của mình.",
            "desc": "",
            "why": "Cấu trúc menu lộn xộn hoặc đặt ở vị trí lạ đời làm user bị lạc, không biết mình đang ở đâu và phải thoát ra ngoài bằng cách nào.",
            "how": [
              "Thao tác thiết kế cụ thể: Highlight rõ thanh điều hướng hiện tại để user luôn biết vị trí của mình..",
              "Đặt thanh điều hướng chính ở vị trí quen thuộc (thanh ngang trên đỉnh hoặc thanh dock dưới đáy app).",
              "Gắn thanh breadcrumbs cho các trang sâu từ 2 cấp trở lên để user click nhảy ngược về trang cha tức thì."
            ],
            "do": "Vào mục 'Cài đặt » Tài khoản » Đổi mật khẩu', thanh breadcrumbs cho phép bấm thẳng vào 'Tài khoản' để quay lại.",
            "dont": "Vào sâu 3 tầng menu con nhưng thanh sidebar không sáng mục nào, không có nút back, user phải bấm reload trang chủ."
          },
          {
            "id": 9,
            "title": "Đặt tên nút hành động rõ ràng về chức năng tiếp theo (ví dụ: 'Đi đến thanh toán').",
            "desc": "",
            "why": "Xong một task mà màn hình dừng lại trơ trọi không hướng dẫn đi tiếp làm cụt mạch trải nghiệm và giảm tương tác sâu với app.",
            "how": [
              "Thao tác thiết kế cụ thể: Đặt tên nút hành động rõ ràng về chức năng tiếp theo (ví dụ: 'Đi đến thanh toán')..",
              "Hiện màn hình xác nhận thành công kèm mã giao dịch và thông tin tóm tắt kết quả.",
              "Cung cấp 1 nút chính dẫn tới bước tiếp theo (ví dụ: 'Xem đơn hàng') và 1 nút phụ quay về trang chủ."
            ],
            "do": "Sau khi chuyển khoản thành công: Hiện màn hình tick xanh kèm 2 nút: 'Xem biên lai giao dịch' và 'Thực hiện chuyển khoản khác'.",
            "dont": "Bấm chuyển tiền xong màn hình đứng im, không có thông báo thành công, user không biết tiền đã đi chưa."
          },
          {
            "id": 10,
            "title": "Sử dụng breadcrumbs trong các quy trình duyệt web nhiều cấp.",
            "desc": "",
            "why": "Cấu trúc menu lộn xộn hoặc đặt ở vị trí lạ đời làm user bị lạc, không biết mình đang ở đâu và phải thoát ra ngoài bằng cách nào.",
            "how": [
              "Thao tác thiết kế cụ thể: Sử dụng breadcrumbs trong các quy trình duyệt web nhiều cấp..",
              "Đặt thanh điều hướng chính ở vị trí quen thuộc (thanh ngang trên đỉnh hoặc thanh dock dưới đáy app).",
              "Gắn thanh breadcrumbs cho các trang sâu từ 2 cấp trở lên để user click nhảy ngược về trang cha tức thì."
            ],
            "do": "Vào mục 'Cài đặt » Tài khoản » Đổi mật khẩu', thanh breadcrumbs cho phép bấm thẳng vào 'Tài khoản' để quay lại.",
            "dont": "Vào sâu 3 tầng menu con nhưng thanh sidebar không sáng mục nào, không có nút back, user phải bấm reload trang chủ."
          }
        ]
      },
      {
        "id": 7,
        "name": "Reduce workload",
        "criteria": [
          {
            "id": 1,
            "title": "Thiết kế các icon và UI element quen thuộc, dễ hiểu ngay lập tức.",
            "desc": "",
            "why": "Dùng icon tự chế kỳ dị hoặc thiếu nhãn giải thích khiến user đoán mò tính năng, bấm nhầm nút hoặc bỏ qua công cụ quan trọng.",
            "how": [
              "Thao tác thiết kế cụ thể: Thiết kế các icon và UI element quen thuộc, dễ hiểu ngay lập tức..",
              "Chỉ dùng icon chuẩn quốc tế (kính lúp cho Tìm kiếm, bánh răng cho Cài đặt, giỏ hàng cho Mua sắm).",
              "Kèm theo nhãn chữ (label) bên dưới hoặc cạnh icon trừ khi icon đó đã quá phổ biến toàn cầu."
            ],
            "do": "Icon giỏ hàng có số đếm badge đỏ '3' bên góc trên và đổi sang màu đậm khi đang mở giỏ.",
            "dont": "Dùng icon hình tia chớp cho tính năng tìm kiếm nhanh làm user tưởng là nút nạp năng lượng hay tăng tốc."
          },
          {
            "id": 2,
            "title": "Loại bỏ hoàn toàn các tính năng dư thừa làm loãng giao diện.",
            "desc": "",
            "why": "Nhồi nhét quá nhiều nút bấm và chữ trên một màn hình làm user bị quá tải thông tin, không biết đâu là điểm nhấn quan trọng nhất.",
            "how": [
              "Thao tác thiết kế cụ thể: Loại bỏ hoàn toàn các tính năng dư thừa làm loãng giao diện..",
              "Áp dụng Progressive Disclosure: Hiện 20% thông tin quan trọng nhất, các phần nâng cao giấu trong accordion.",
              "Dùng khoảng trắng (padding/margin) hào phóng để các khối thông tin tách biệt nhau có nhịp thở rõ ràng."
            ],
            "do": "Màn hình cài đặt: Mỗi khối tính năng là một card riêng biệt bo góc, có khoảng cách 24px thoáng đãng.",
            "dont": "Màn hình chi chít 50 dòng chữ nhỏ li ti dính sát nhau không có khoảng trống, nhìn như tờ sớ tra cứu."
          },
          {
            "id": 3,
            "title": "Hiển thị trực quan thông tin cần dùng thay vì bắt user nhớ lại thông tin từ trang trước.",
            "desc": "",
            "why": "Không đáp ứng chuẩn yêu cầu 'Hiển thị trực quan thông tin cần dùng thay vì bắt user nhớ lại thông tin từ trang trước.' sẽ làm gián đoạn luồng tư duy tự nhiên của user, gây bối rối và làm tăng tỷ lệ bỏ dở tính năng.",
            "how": [
              "Thiết kế hiển thị trực quan và dễ tiếp cận cho: hiển thị trực quan thông tin cần dùng thay vì bắt user nhớ lại thông tin từ trang trước..",
              "Cung cấp tín hiệu phản hồi ngay tức thì để user nhận biết rõ kết quả thao tác.",
              "Đơn giản hóa số bước thực hiện và loại bỏ mọi rào cản thao tác thừa thãi."
            ],
            "do": "Giao diện xử lý rõ ràng yêu cầu: 'Hiển thị trực quan thông tin cần dùng thay vì bắt user nhớ lại thông tin từ trang trước.', phản hồi tức thì và hiển thị chỉ dẫn dễ hiểu.",
            "dont": "Thực hiện qua loa tiêu chí 'Hiển thị trực quan thông tin cần dùng thay vì bắt user nhớ lại thông tin từ trang trước.', để giao diện hoạt động khó hiểu hoặc thiếu phản hồi cần thiết."
          },
          {
            "id": 4,
            "title": "Giới hạn số lượng lựa chọn hiển thị cùng lúc để user dễ đưa ra quyết định nhanh.",
            "desc": "",
            "why": "Không đáp ứng chuẩn yêu cầu 'Giới hạn số lượng lựa chọn hiển thị cùng lúc để user dễ đưa ra quyết định nhanh.' sẽ làm gián đoạn luồng tư duy tự nhiên của user, gây bối rối và làm tăng tỷ lệ bỏ dở tính năng.",
            "how": [
              "Thiết kế hiển thị trực quan và dễ tiếp cận cho: giới hạn số lượng lựa chọn hiển thị cùng lúc để user dễ đưa ra quyết định nhanh..",
              "Cung cấp tín hiệu phản hồi ngay tức thì để user nhận biết rõ kết quả thao tác.",
              "Đơn giản hóa số bước thực hiện và loại bỏ mọi rào cản thao tác thừa thãi."
            ],
            "do": "Giao diện xử lý rõ ràng yêu cầu: 'Giới hạn số lượng lựa chọn hiển thị cùng lúc để user dễ đưa ra quyết định nhanh.', phản hồi tức thì và hiển thị chỉ dẫn dễ hiểu.",
            "dont": "Thực hiện qua loa tiêu chí 'Giới hạn số lượng lựa chọn hiển thị cùng lúc để user dễ đưa ra quyết định nhanh.', để giao diện hoạt động khó hiểu hoặc thiếu phản hồi cần thiết."
          },
          {
            "id": 5,
            "title": "Giải thích ngắn gọn cho các tính năng lạ hoặc thuật ngữ chuyên sâu.",
            "desc": "",
            "why": "Dùng biệt ngữ lập trình hoặc mã code nội bộ khiến user hoang mang, cảm giác app xa cách và không biết cần thao tác gì tiếp theo.",
            "how": [
              "Thao tác thiết kế cụ thể: Giải thích ngắn gọn cho các tính năng lạ hoặc thuật ngữ chuyên sâu..",
              "Dùng ngôn từ đời thường mà khách hàng thực tế hay nói chuyện với nhau khi giao dịch.",
              "Cấm tiệt các từ code như NullPointer, QueryException, 404, Payload trong giao diện người dùng."
            ],
            "do": "Thông báo: 'Không tìm thấy đơn hàng này. Bạn kiểm tra lại mã vận đơn xem có gõ nhầm không nhé!'.",
            "dont": "Hiện popup: 'Exception at Module_Billing.dll with status code 0x80004005'."
          },
          {
            "id": 6,
            "title": "Chia các luồng công việc phức tạp thành các nhiệm vụ nhỏ dễ xử lý.",
            "desc": "",
            "why": "Không đáp ứng chuẩn yêu cầu 'Chia các luồng công việc phức tạp thành các nhiệm vụ nhỏ dễ xử lý.' sẽ làm gián đoạn luồng tư duy tự nhiên của user, gây bối rối và làm tăng tỷ lệ bỏ dở tính năng.",
            "how": [
              "Thiết kế hiển thị trực quan và dễ tiếp cận cho: chia các luồng công việc phức tạp thành các nhiệm vụ nhỏ dễ xử lý..",
              "Cung cấp tín hiệu phản hồi ngay tức thì để user nhận biết rõ kết quả thao tác.",
              "Đơn giản hóa số bước thực hiện và loại bỏ mọi rào cản thao tác thừa thãi."
            ],
            "do": "Giao diện xử lý rõ ràng yêu cầu: 'Chia các luồng công việc phức tạp thành các nhiệm vụ nhỏ dễ xử lý.', phản hồi tức thì và hiển thị chỉ dẫn dễ hiểu.",
            "dont": "Thực hiện qua loa tiêu chí 'Chia các luồng công việc phức tạp thành các nhiệm vụ nhỏ dễ xử lý.', để giao diện hoạt động khó hiểu hoặc thiếu phản hồi cần thiết."
          },
          {
            "id": 7,
            "title": "Thiết kế giao diện sao cho user không cần ghi nhớ thông tin giữa các màn hình.",
            "desc": "",
            "why": "Không đáp ứng chuẩn yêu cầu 'Thiết kế giao diện sao cho user không cần ghi nhớ thông tin giữa các màn hình.' sẽ làm gián đoạn luồng tư duy tự nhiên của user, gây bối rối và làm tăng tỷ lệ bỏ dở tính năng.",
            "how": [
              "Thiết kế hiển thị trực quan và dễ tiếp cận cho: thiết kế giao diện sao cho user không cần ghi nhớ thông tin giữa các màn hình..",
              "Cung cấp tín hiệu phản hồi ngay tức thì để user nhận biết rõ kết quả thao tác.",
              "Đơn giản hóa số bước thực hiện và loại bỏ mọi rào cản thao tác thừa thãi."
            ],
            "do": "Giao diện xử lý rõ ràng yêu cầu: 'Thiết kế giao diện sao cho user không cần ghi nhớ thông tin giữa các màn hình.', phản hồi tức thì và hiển thị chỉ dẫn dễ hiểu.",
            "dont": "Thực hiện qua loa tiêu chí 'Thiết kế giao diện sao cho user không cần ghi nhớ thông tin giữa các màn hình.', để giao diện hoạt động khó hiểu hoặc thiếu phản hồi cần thiết."
          },
          {
            "id": 8,
            "title": "Ứng dụng AI hoặc tự động điền để giảm tối đa công sức nhập tay của user.",
            "desc": "",
            "why": "Gõ xong cả form dài mà lỡ tay đóng tab bị mất trắng dữ liệu sẽ khiến user ức chế tột độ và có thể bỏ rơi app ngay lập tức.",
            "how": [
              "Thao tác thiết kế cụ thể: Ứng dụng AI hoặc tự động điền để giảm tối đa công sức nhập tay của user..",
              "Tự động lưu nháp (Auto-save) sau mỗi 2 giây ngừng gõ và lưu vào local storage trình duyệt.",
              "Phục hồi nguyên vẹn các trường đã nhập khi user lỡ tay reload trang hoặc bị rớt mạng."
            ],
            "do": "Mỗi khi user dừng gõ bài viết, góc màn hình hiện chữ mờ: 'Đã lưu nháp tự động lúc 14:02'.",
            "dont": "User điền form thanh toán 20 ô, lỡ tay bấm quẹt ngón tay back trang là mất sạch, phải gõ lại từ đầu."
          },
          {
            "id": 9,
            "title": "Cung cấp cổng trợ giúp nhanh ngay cạnh các tác vụ phức tạp.",
            "desc": "",
            "why": "Gặp sự cố thanh toán hay kẹt quy trình mà không có chỗ hỏi đáp sẽ biến người dùng thành khách hàng giận dữ đòi xóa app.",
            "how": [
              "Thao tác thiết kế cụ thể: Cung cấp cổng trợ giúp nhanh ngay cạnh các tác vụ phức tạp..",
              "Đặt icon dấu hỏi (?) hoặc nút Trợ giúp ngay tại chỗ user đang gặp khúc mắc.",
              "Mở tài liệu hướng dẫn dạng slide panel bên phải để user vừa đọc vừa thao tác tiếp."
            ],
            "do": "Cạnh ô 'Mã số thuế doanh nghiệp' có icon '?' nhỏ, bấm vào hiện ví dụ hóa đơn thực tế chỉ rõ chỗ lấy mã.",
            "dont": "Bấm nút Trợ giúp là trang web nhảy sang một website tài liệu hoàn toàn khác, làm mất sạch form đang nhập dở."
          },
          {
            "id": 10,
            "title": "Tự động điền trước các thông tin đã biết (tên, email, địa chỉ đăng ký) vào form.",
            "desc": "",
            "why": "Gõ xong cả form dài mà lỡ tay đóng tab bị mất trắng dữ liệu sẽ khiến user ức chế tột độ và có thể bỏ rơi app ngay lập tức.",
            "how": [
              "Thao tác thiết kế cụ thể: Tự động điền trước các thông tin đã biết (tên, email, địa chỉ đăng ký) vào form..",
              "Tự động lưu nháp (Auto-save) sau mỗi 2 giây ngừng gõ và lưu vào local storage trình duyệt.",
              "Phục hồi nguyên vẹn các trường đã nhập khi user lỡ tay reload trang hoặc bị rớt mạng."
            ],
            "do": "Mỗi khi user dừng gõ bài viết, góc màn hình hiện chữ mờ: 'Đã lưu nháp tự động lúc 14:02'.",
            "dont": "User điền form thanh toán 20 ô, lỡ tay bấm quẹt ngón tay back trang là mất sạch, phải gõ lại từ đầu."
          }
        ]
      },
      {
        "id": 8,
        "name": "Readability and clarity",
        "criteria": [
          {
            "id": 1,
            "title": "Đảm bảo cỡ chữ đủ lớn để đọc rõ ràng (tối thiểu 16px trên mobile).",
            "desc": "",
            "why": "Màu chữ xám mờ trên nền trắng hoặc chữ quá bé làm người dùng nhức mắt, không đọc nổi dưới ánh nắng ngoài đường.",
            "how": [
              "Thao tác thiết kế cụ thể: Đảm bảo cỡ chữ đủ lớn để đọc rõ ràng (tối thiểu 16px trên mobile)..",
              "Đảm bảo độ tương phản màu chữ đạt chuẩn WCAG: tối thiểu 4.5:1 cho văn bản thường và 3:1 cho tiêu đề lớn.",
              "Dùng cỡ chữ tối thiểu 16px cho văn bản nội dung trên mobile."
            ],
            "do": "Văn bản dùng màu xám đậm #1C2535 trên nền kem #FAF8F5, tương phản đạt 11:1 cực kỳ sắc nét.",
            "dont": "Dùng chữ màu xám nhạt #B0B0B0 trên nền trắng, người cận thị hay người lớn tuổi hoàn toàn bó tay không đọc được."
          },
          {
            "id": 2,
            "title": "Thiết lập khoảng cách dòng (line-height) hợp lý (tối thiểu 1.5 lần cỡ chữ).",
            "desc": "",
            "why": "Màu chữ xám mờ trên nền trắng hoặc chữ quá bé làm người dùng nhức mắt, không đọc nổi dưới ánh nắng ngoài đường.",
            "how": [
              "Thao tác thiết kế cụ thể: Thiết lập khoảng cách dòng (line-height) hợp lý (tối thiểu 1.5 lần cỡ chữ)..",
              "Đảm bảo độ tương phản màu chữ đạt chuẩn WCAG: tối thiểu 4.5:1 cho văn bản thường và 3:1 cho tiêu đề lớn.",
              "Dùng cỡ chữ tối thiểu 16px cho văn bản nội dung trên mobile."
            ],
            "do": "Văn bản dùng màu xám đậm #1C2535 trên nền kem #FAF8F5, tương phản đạt 11:1 cực kỳ sắc nét.",
            "dont": "Dùng chữ màu xám nhạt #B0B0B0 trên nền trắng, người cận thị hay người lớn tuổi hoàn toàn bó tay không đọc được."
          },
          {
            "id": 3,
            "title": "Sử dụng màu chữ có độ tương phản cao với nền (tránh chữ xám nhạt trên nền trắng).",
            "desc": "",
            "why": "Màu chữ xám mờ trên nền trắng hoặc chữ quá bé làm người dùng nhức mắt, không đọc nổi dưới ánh nắng ngoài đường.",
            "how": [
              "Thao tác thiết kế cụ thể: Sử dụng màu chữ có độ tương phản cao với nền (tránh chữ xám nhạt trên nền trắng)..",
              "Đảm bảo độ tương phản màu chữ đạt chuẩn WCAG: tối thiểu 4.5:1 cho văn bản thường và 3:1 cho tiêu đề lớn.",
              "Dùng cỡ chữ tối thiểu 16px cho văn bản nội dung trên mobile."
            ],
            "do": "Văn bản dùng màu xám đậm #1C2535 trên nền kem #FAF8F5, tương phản đạt 11:1 cực kỳ sắc nét.",
            "dont": "Dùng chữ màu xám nhạt #B0B0B0 trên nền trắng, người cận thị hay người lớn tuổi hoàn toàn bó tay không đọc được."
          },
          {
            "id": 4,
            "title": "Sử dụng thống nhất một bộ phông chữ (font family) trên toàn bộ các trang.",
            "desc": "",
            "why": "Không đáp ứng chuẩn yêu cầu 'Sử dụng thống nhất một bộ phông chữ (font family) trên toàn bộ các trang.' sẽ làm gián đoạn luồng tư duy tự nhiên của user, gây bối rối và làm tăng tỷ lệ bỏ dở tính năng.",
            "how": [
              "Thiết kế hiển thị trực quan và dễ tiếp cận cho: sử dụng thống nhất một bộ phông chữ (font family) trên toàn bộ các trang..",
              "Cung cấp tín hiệu phản hồi ngay tức thì để user nhận biết rõ kết quả thao tác.",
              "Đơn giản hóa số bước thực hiện và loại bỏ mọi rào cản thao tác thừa thãi."
            ],
            "do": "Giao diện xử lý rõ ràng yêu cầu: 'Sử dụng thống nhất một bộ phông chữ (font family) trên toàn bộ các trang.', phản hồi tức thì và hiển thị chỉ dẫn dễ hiểu.",
            "dont": "Thực hiện qua loa tiêu chí 'Sử dụng thống nhất một bộ phông chữ (font family) trên toàn bộ các trang.', để giao diện hoạt động khó hiểu hoặc thiếu phản hồi cần thiết."
          },
          {
            "id": 5,
            "title": "Không giấu thông tin quan trọng bên trong các khối văn bản dài.",
            "desc": "",
            "why": "Không đáp ứng chuẩn yêu cầu 'Không giấu thông tin quan trọng bên trong các khối văn bản dài.' sẽ làm gián đoạn luồng tư duy tự nhiên của user, gây bối rối và làm tăng tỷ lệ bỏ dở tính năng.",
            "how": [
              "Thiết kế hiển thị trực quan và dễ tiếp cận cho: không giấu thông tin quan trọng bên trong các khối văn bản dài..",
              "Cung cấp tín hiệu phản hồi ngay tức thì để user nhận biết rõ kết quả thao tác.",
              "Đơn giản hóa số bước thực hiện và loại bỏ mọi rào cản thao tác thừa thãi."
            ],
            "do": "Giao diện xử lý rõ ràng yêu cầu: 'Không giấu thông tin quan trọng bên trong các khối văn bản dài.', phản hồi tức thì và hiển thị chỉ dẫn dễ hiểu.",
            "dont": "Thực hiện qua loa tiêu chí 'Không giấu thông tin quan trọng bên trong các khối văn bản dài.', để giao diện hoạt động khó hiểu hoặc thiếu phản hồi cần thiết."
          },
          {
            "id": 6,
            "title": "Chia các đoạn văn dài thành các câu ngắn hoặc gạch đầu dòng dễ đọc.",
            "desc": "",
            "why": "Màu chữ xám mờ trên nền trắng hoặc chữ quá bé làm người dùng nhức mắt, không đọc nổi dưới ánh nắng ngoài đường.",
            "how": [
              "Thao tác thiết kế cụ thể: Chia các đoạn văn dài thành các câu ngắn hoặc gạch đầu dòng dễ đọc..",
              "Đảm bảo độ tương phản màu chữ đạt chuẩn WCAG: tối thiểu 4.5:1 cho văn bản thường và 3:1 cho tiêu đề lớn.",
              "Dùng cỡ chữ tối thiểu 16px cho văn bản nội dung trên mobile."
            ],
            "do": "Văn bản dùng màu xám đậm #1C2535 trên nền kem #FAF8F5, tương phản đạt 11:1 cực kỳ sắc nét.",
            "dont": "Dùng chữ màu xám nhạt #B0B0B0 trên nền trắng, người cận thị hay người lớn tuổi hoàn toàn bó tay không đọc được."
          },
          {
            "id": 7,
            "title": "Phân biệt rõ ràng tiêu đề (heading), tiêu đề phụ (subheading) và nội dung.",
            "desc": "",
            "why": "Nội dung dàn trải thành một khối đặc quánh không phân cấp làm mắt user không có điểm tựa để quét nhanh thông tin.",
            "how": [
              "Thao tác thiết kế cụ thể: Phân biệt rõ ràng tiêu đề (heading), tiêu đề phụ (subheading) và nội dung..",
              "Gom các trường thông tin có cùng nghiệp vụ vào từng thẻ Card riêng biệt có tiêu đề rõ ràng.",
              "Sử dụng phân cấp tiêu đề chuẩn (H1 cho tên trang, H2 cho từng nhóm lớn, H3 cho mục con)."
            ],
            "do": "Trang thanh toán chia làm 3 card riêng: 1. Thông tin giao hàng, 2. Phương thức thanh toán, 3. Tóm tắt đơn hàng.",
            "dont": "Mọi dòng chữ đều dùng chung một cỡ font 14px đen sì từ trên xuống dưới, không có tiêu đề phân biệt."
          },
          {
            "id": 8,
            "title": "Thiết kế style của link khác biệt hoàn toàn so với văn bản thông thường (ví dụ: đổi màu, gạch chân).",
            "desc": "",
            "why": "Không đáp ứng chuẩn yêu cầu 'Thiết kế style của link khác biệt hoàn toàn so với văn bản thông thường (ví dụ: đổi màu, gạch chân).' sẽ làm gián đoạn luồng tư duy tự nhiên của user, gây bối rối và làm tăng tỷ lệ bỏ dở tính năng.",
            "how": [
              "Thiết kế hiển thị trực quan và dễ tiếp cận cho: thiết kế style của link khác biệt hoàn toàn so với văn bản thông thường (ví dụ: đổi màu, gạch chân)..",
              "Cung cấp tín hiệu phản hồi ngay tức thì để user nhận biết rõ kết quả thao tác.",
              "Đơn giản hóa số bước thực hiện và loại bỏ mọi rào cản thao tác thừa thãi."
            ],
            "do": "Giao diện xử lý rõ ràng yêu cầu: 'Thiết kế style của link khác biệt hoàn toàn so với văn bản thông thường (ví dụ: đổi màu, gạch chân).', phản hồi tức thì và hiển thị chỉ dẫn dễ hiểu.",
            "dont": "Thực hiện qua loa tiêu chí 'Thiết kế style của link khác biệt hoàn toàn so với văn bản thông thường (ví dụ: đổi màu, gạch chân).', để giao diện hoạt động khó hiểu hoặc thiếu phản hồi cần thiết."
          },
          {
            "id": 9,
            "title": "Đảm bảo text hiển thị tốt và tự co giãn chuẩn trên mọi kích thước màn hình.",
            "desc": "",
            "why": "Nút bấm quá bé hoặc đặt sát sạt nhau trên mobile khiến ngón tay bấm trượt liên tục, gây bực mình và dễ kích hoạt nhầm tính năng.",
            "how": [
              "Thao tác thiết kế cụ thể: Đảm bảo text hiển thị tốt và tự co giãn chuẩn trên mọi kích thước màn hình..",
              "Thiết kế vùng chạm (touch target) tối thiểu 44x44px cho mọi nút bấm, icon và link trên điện thoại.",
              "Đặt khoảng cách giữa 2 nút bấm cạnh nhau tối thiểu 10-12px để không bị bấm nhầm nút bên cạnh."
            ],
            "do": "Nút 'Đặt hàng' nằm cố định ở đáy màn hình điện thoại với chiều cao 48px, bấm bằng ngón cái cực nhạy.",
            "dont": "Hai nút 'Chấp nhận' và 'Từ chối' bé tí xíu 18px nằm dính sát vào nhau, bấm ngón tay hay bị trúng nhầm."
          },
          {
            "id": 10,
            "title": "Viết nội dung đơn giản, ngắn gọn, dễ hiểu đối với đại đa số user.",
            "desc": "",
            "why": "Không đáp ứng chuẩn yêu cầu 'Viết nội dung đơn giản, ngắn gọn, dễ hiểu đối với đại đa số user.' sẽ làm gián đoạn luồng tư duy tự nhiên của user, gây bối rối và làm tăng tỷ lệ bỏ dở tính năng.",
            "how": [
              "Thiết kế hiển thị trực quan và dễ tiếp cận cho: viết nội dung đơn giản, ngắn gọn, dễ hiểu đối với đại đa số user..",
              "Cung cấp tín hiệu phản hồi ngay tức thì để user nhận biết rõ kết quả thao tác.",
              "Đơn giản hóa số bước thực hiện và loại bỏ mọi rào cản thao tác thừa thãi."
            ],
            "do": "Giao diện xử lý rõ ràng yêu cầu: 'Viết nội dung đơn giản, ngắn gọn, dễ hiểu đối với đại đa số user.', phản hồi tức thì và hiển thị chỉ dẫn dễ hiểu.",
            "dont": "Thực hiện qua loa tiêu chí 'Viết nội dung đơn giản, ngắn gọn, dễ hiểu đối với đại đa số user.', để giao diện hoạt động khó hiểu hoặc thiếu phản hồi cần thiết."
          }
        ]
      },
      {
        "id": 9,
        "name": "Consistency",
        "criteria": [
          {
            "id": 1,
            "title": "Đặt thanh điều hướng ở cùng một vị trí cố định trên tất cả các trang.",
            "desc": "",
            "why": "Cấu trúc menu lộn xộn hoặc đặt ở vị trí lạ đời làm user bị lạc, không biết mình đang ở đâu và phải thoát ra ngoài bằng cách nào.",
            "how": [
              "Thao tác thiết kế cụ thể: Đặt thanh điều hướng ở cùng một vị trí cố định trên tất cả các trang..",
              "Đặt thanh điều hướng chính ở vị trí quen thuộc (thanh ngang trên đỉnh hoặc thanh dock dưới đáy app).",
              "Gắn thanh breadcrumbs cho các trang sâu từ 2 cấp trở lên để user click nhảy ngược về trang cha tức thì."
            ],
            "do": "Vào mục 'Cài đặt » Tài khoản » Đổi mật khẩu', thanh breadcrumbs cho phép bấm thẳng vào 'Tài khoản' để quay lại.",
            "dont": "Vào sâu 3 tầng menu con nhưng thanh sidebar không sáng mục nào, không có nút back, user phải bấm reload trang chủ."
          },
          {
            "id": 2,
            "title": "Nhất quán về kiểu dáng của nút bấm, icon và phông chữ trên toàn app.",
            "desc": "",
            "why": "Dùng icon tự chế kỳ dị hoặc thiếu nhãn giải thích khiến user đoán mò tính năng, bấm nhầm nút hoặc bỏ qua công cụ quan trọng.",
            "how": [
              "Thao tác thiết kế cụ thể: Nhất quán về kiểu dáng của nút bấm, icon và phông chữ trên toàn app..",
              "Chỉ dùng icon chuẩn quốc tế (kính lúp cho Tìm kiếm, bánh răng cho Cài đặt, giỏ hàng cho Mua sắm).",
              "Kèm theo nhãn chữ (label) bên dưới hoặc cạnh icon trừ khi icon đó đã quá phổ biến toàn cầu."
            ],
            "do": "Icon giỏ hàng có số đếm badge đỏ '3' bên góc trên và đổi sang màu đậm khi đang mở giỏ.",
            "dont": "Dùng icon hình tia chớp cho tính năng tìm kiếm nhanh làm user tưởng là nút nạp năng lượng hay tăng tốc."
          },
          {
            "id": 3,
            "title": "Đồng nhất thiết kế cho các thông báo trạng thái (thành công, lỗi, cảnh báo).",
            "desc": "",
            "why": "Không đáp ứng chuẩn yêu cầu 'Đồng nhất thiết kế cho các thông báo trạng thái (thành công, lỗi, cảnh báo).' sẽ làm gián đoạn luồng tư duy tự nhiên của user, gây bối rối và làm tăng tỷ lệ bỏ dở tính năng.",
            "how": [
              "Thiết kế hiển thị trực quan và dễ tiếp cận cho: đồng nhất thiết kế cho các thông báo trạng thái (thành công, lỗi, cảnh báo)..",
              "Cung cấp tín hiệu phản hồi ngay tức thì để user nhận biết rõ kết quả thao tác.",
              "Đơn giản hóa số bước thực hiện và loại bỏ mọi rào cản thao tác thừa thãi."
            ],
            "do": "Giao diện xử lý rõ ràng yêu cầu: 'Đồng nhất thiết kế cho các thông báo trạng thái (thành công, lỗi, cảnh báo).', phản hồi tức thì và hiển thị chỉ dẫn dễ hiểu.",
            "dont": "Thực hiện qua loa tiêu chí 'Đồng nhất thiết kế cho các thông báo trạng thái (thành công, lỗi, cảnh báo).', để giao diện hoạt động khó hiểu hoặc thiếu phản hồi cần thiết."
          },
          {
            "id": 4,
            "title": "Đặt các nút hành động ở vị trí cố định quen thuộc (ví dụ: nút chính bên phải, nút phụ bên trái).",
            "desc": "",
            "why": "Không đáp ứng chuẩn yêu cầu 'Đặt các nút hành động ở vị trí cố định quen thuộc (ví dụ: nút chính bên phải, nút phụ bên trái).' sẽ làm gián đoạn luồng tư duy tự nhiên của user, gây bối rối và làm tăng tỷ lệ bỏ dở tính năng.",
            "how": [
              "Thiết kế hiển thị trực quan và dễ tiếp cận cho: đặt các nút hành động ở vị trí cố định quen thuộc (ví dụ: nút chính bên phải, nút phụ bên trái)..",
              "Cung cấp tín hiệu phản hồi ngay tức thì để user nhận biết rõ kết quả thao tác.",
              "Đơn giản hóa số bước thực hiện và loại bỏ mọi rào cản thao tác thừa thãi."
            ],
            "do": "Giao diện xử lý rõ ràng yêu cầu: 'Đặt các nút hành động ở vị trí cố định quen thuộc (ví dụ: nút chính bên phải, nút phụ bên trái).', phản hồi tức thì và hiển thị chỉ dẫn dễ hiểu.",
            "dont": "Thực hiện qua loa tiêu chí 'Đặt các nút hành động ở vị trí cố định quen thuộc (ví dụ: nút chính bên phải, nút phụ bên trái).', để giao diện hoạt động khó hiểu hoặc thiếu phản hồi cần thiết."
          }
        ]
      },
      {
        "id": 10,
        "name": "User control",
        "criteria": [
          {
            "id": 1,
            "title": "Hỗ trợ Undo nhanh cho các thao tác lỡ tay xóa hoặc sửa dữ liệu.",
            "desc": "",
            "why": "Thao tác xóa nếu không có đường lui sẽ làm mất vĩnh viễn công sức nhập liệu của user, gây hoảng loạn và tạo ra các khiếu nại gay gắt.",
            "how": [
              "Thao tác thiết kế cụ thể: Hỗ trợ Undo nhanh cho các thao tác lỡ tay xóa hoặc sửa dữ liệu..",
              "Hiện toast 'Hoàn tác' (Undo) trong 5-7 giây ngay góc màn hình sau khi bấm xóa.",
              "Chuyển tài liệu vào thùng rác tạm lưu giữ 30 ngày trước khi dọn sạch hoàn toàn."
            ],
            "do": "Sau khi xóa chiến dịch: Hiện toast 'Đã chuyển vào thùng rác' kèm nút 'Hoàn tác (5s)'.",
            "dont": "Bấm nút xóa là database xóa thẳng tay, mất toàn bộ lịch sử không thể nào cứu lại."
          },
          {
            "id": 2,
            "title": "Cho phép user tự do tùy chỉnh cài đặt tài khoản và giao diện dễ dàng.",
            "desc": "",
            "why": "Không đáp ứng chuẩn yêu cầu 'Cho phép user tự do tùy chỉnh cài đặt tài khoản và giao diện dễ dàng.' sẽ làm gián đoạn luồng tư duy tự nhiên của user, gây bối rối và làm tăng tỷ lệ bỏ dở tính năng.",
            "how": [
              "Thiết kế hiển thị trực quan và dễ tiếp cận cho: cho phép user tự do tùy chỉnh cài đặt tài khoản và giao diện dễ dàng..",
              "Cung cấp tín hiệu phản hồi ngay tức thì để user nhận biết rõ kết quả thao tác.",
              "Đơn giản hóa số bước thực hiện và loại bỏ mọi rào cản thao tác thừa thãi."
            ],
            "do": "Giao diện xử lý rõ ràng yêu cầu: 'Cho phép user tự do tùy chỉnh cài đặt tài khoản và giao diện dễ dàng.', phản hồi tức thì và hiển thị chỉ dẫn dễ hiểu.",
            "dont": "Thực hiện qua loa tiêu chí 'Cho phép user tự do tùy chỉnh cài đặt tài khoản và giao diện dễ dàng.', để giao diện hoạt động khó hiểu hoặc thiếu phản hồi cần thiết."
          },
          {
            "id": 3,
            "title": "Cho phép user tắt tính năng tự động và chuyển sang thao tác thủ công khi muốn.",
            "desc": "",
            "why": "Gõ xong cả form dài mà lỡ tay đóng tab bị mất trắng dữ liệu sẽ khiến user ức chế tột độ và có thể bỏ rơi app ngay lập tức.",
            "how": [
              "Thao tác thiết kế cụ thể: Cho phép user tắt tính năng tự động và chuyển sang thao tác thủ công khi muốn..",
              "Tự động lưu nháp (Auto-save) sau mỗi 2 giây ngừng gõ và lưu vào local storage trình duyệt.",
              "Phục hồi nguyên vẹn các trường đã nhập khi user lỡ tay reload trang hoặc bị rớt mạng."
            ],
            "do": "Mỗi khi user dừng gõ bài viết, góc màn hình hiện chữ mờ: 'Đã lưu nháp tự động lúc 14:02'.",
            "dont": "User điền form thanh toán 20 ô, lỡ tay bấm quẹt ngón tay back trang là mất sạch, phải gõ lại từ đầu."
          },
          {
            "id": 4,
            "title": "Tự động lưu (autosave) dữ liệu biểu mẫu quan trọng để tránh mất bài khi mất kết nối.",
            "desc": "",
            "why": "Gõ xong cả form dài mà lỡ tay đóng tab bị mất trắng dữ liệu sẽ khiến user ức chế tột độ và có thể bỏ rơi app ngay lập tức.",
            "how": [
              "Thao tác thiết kế cụ thể: Tự động lưu (autosave) dữ liệu biểu mẫu quan trọng để tránh mất bài khi mất kết nối..",
              "Tự động lưu nháp (Auto-save) sau mỗi 2 giây ngừng gõ và lưu vào local storage trình duyệt.",
              "Phục hồi nguyên vẹn các trường đã nhập khi user lỡ tay reload trang hoặc bị rớt mạng."
            ],
            "do": "Mỗi khi user dừng gõ bài viết, góc màn hình hiện chữ mờ: 'Đã lưu nháp tự động lúc 14:02'.",
            "dont": "User điền form thanh toán 20 ô, lỡ tay bấm quẹt ngón tay back trang là mất sạch, phải gõ lại từ đầu."
          },
          {
            "id": 5,
            "title": "Cho phép user khôi phục dữ liệu đã xóa hoặc reset cài đặt về mặc định.",
            "desc": "",
            "why": "Không đáp ứng chuẩn yêu cầu 'Cho phép user khôi phục dữ liệu đã xóa hoặc reset cài đặt về mặc định.' sẽ làm gián đoạn luồng tư duy tự nhiên của user, gây bối rối và làm tăng tỷ lệ bỏ dở tính năng.",
            "how": [
              "Thiết kế hiển thị trực quan và dễ tiếp cận cho: cho phép user khôi phục dữ liệu đã xóa hoặc reset cài đặt về mặc định..",
              "Cung cấp tín hiệu phản hồi ngay tức thì để user nhận biết rõ kết quả thao tác.",
              "Đơn giản hóa số bước thực hiện và loại bỏ mọi rào cản thao tác thừa thãi."
            ],
            "do": "Giao diện xử lý rõ ràng yêu cầu: 'Cho phép user khôi phục dữ liệu đã xóa hoặc reset cài đặt về mặc định.', phản hồi tức thì và hiển thị chỉ dẫn dễ hiểu.",
            "dont": "Thực hiện qua loa tiêu chí 'Cho phép user khôi phục dữ liệu đã xóa hoặc reset cài đặt về mặc định.', để giao diện hoạt động khó hiểu hoặc thiếu phản hồi cần thiết."
          },
          {
            "id": 6,
            "title": "Cung cấp cho user quyền quản lý bảo mật và chia sẻ dữ liệu cá nhân rõ ràng.",
            "desc": "",
            "why": "Không đáp ứng chuẩn yêu cầu 'Cung cấp cho user quyền quản lý bảo mật và chia sẻ dữ liệu cá nhân rõ ràng.' sẽ làm gián đoạn luồng tư duy tự nhiên của user, gây bối rối và làm tăng tỷ lệ bỏ dở tính năng.",
            "how": [
              "Thiết kế hiển thị trực quan và dễ tiếp cận cho: cung cấp cho user quyền quản lý bảo mật và chia sẻ dữ liệu cá nhân rõ ràng..",
              "Cung cấp tín hiệu phản hồi ngay tức thì để user nhận biết rõ kết quả thao tác.",
              "Đơn giản hóa số bước thực hiện và loại bỏ mọi rào cản thao tác thừa thãi."
            ],
            "do": "Giao diện xử lý rõ ràng yêu cầu: 'Cung cấp cho user quyền quản lý bảo mật và chia sẻ dữ liệu cá nhân rõ ràng.', phản hồi tức thì và hiển thị chỉ dẫn dễ hiểu.",
            "dont": "Thực hiện qua loa tiêu chí 'Cung cấp cho user quyền quản lý bảo mật và chia sẻ dữ liệu cá nhân rõ ràng.', để giao diện hoạt động khó hiểu hoặc thiếu phản hồi cần thiết."
          },
          {
            "id": 7,
            "title": "Luôn có nút Hủy (Cancel) hoặc Thoát (Exit) rõ ràng để thoát luồng làm việc bất cứ lúc nào.",
            "desc": "",
            "why": "Không đáp ứng chuẩn yêu cầu 'Luôn có nút Hủy (Cancel) hoặc Thoát (Exit) rõ ràng để thoát luồng làm việc bất cứ lúc nào.' sẽ làm gián đoạn luồng tư duy tự nhiên của user, gây bối rối và làm tăng tỷ lệ bỏ dở tính năng.",
            "how": [
              "Thiết kế hiển thị trực quan và dễ tiếp cận cho: luôn có nút hủy (cancel) hoặc thoát (exit) rõ ràng để thoát luồng làm việc bất cứ lúc nào..",
              "Cung cấp tín hiệu phản hồi ngay tức thì để user nhận biết rõ kết quả thao tác.",
              "Đơn giản hóa số bước thực hiện và loại bỏ mọi rào cản thao tác thừa thãi."
            ],
            "do": "Giao diện xử lý rõ ràng yêu cầu: 'Luôn có nút Hủy (Cancel) hoặc Thoát (Exit) rõ ràng để thoát luồng làm việc bất cứ lúc nào.', phản hồi tức thì và hiển thị chỉ dẫn dễ hiểu.",
            "dont": "Thực hiện qua loa tiêu chí 'Luôn có nút Hủy (Cancel) hoặc Thoát (Exit) rõ ràng để thoát luồng làm việc bất cứ lúc nào.', để giao diện hoạt động khó hiểu hoặc thiếu phản hồi cần thiết."
          },
          {
            "id": 8,
            "title": "Cho phép user xem trước (preview) kết quả trước khi nhấn nút xác nhận cuối cùng.",
            "desc": "",
            "why": "Tìm kiếm không ra kết quả mà quăng ra màn hình trắng trơn làm user tưởng app không có hàng và bỏ sang sàn khác mua.",
            "how": [
              "Thao tác thiết kế cụ thể: Cho phép user xem trước (preview) kết quả trước khi nhấn nút xác nhận cuối cùng..",
              "Khi không có kết quả, gợi ý các từ khóa gần đúng hoặc hiển thị danh mục sản phẩm phổ biến.",
              "Hỗ trợ tìm kiếm chịu lỗi chính tả (ví dụ: gõ 'sámung' vẫn tìm được 'Samsung')."
            ],
            "do": "Hiện thông báo: 'Không tìm thấy áo sơ mi caro đỏ. Bạn thử xem các mẫu áo sơ mi khác bên dưới nhé!' kèm 4 gợi ý.",
            "dont": "Màn hình trắng xóa kèm chữ đỏ cộc lốc '0 items found' và không có bất kỳ nút nào để quay lại."
          }
        ]
      }
    ]
  },
  "shneiderman": {
    "title": "Shneiderman's Eight Golden Rules",
    "categories": [
      {
        "id": 1,
        "name": "Visibility",
        "criteria": [
          {
            "id": 1,
            "title": "Hiển thị sẵn các component chính (button, form, menu) mà không bắt user click thêm.",
            "desc": "",
            "why": "Cấu trúc menu lộn xộn hoặc đặt ở vị trí lạ đời làm user bị lạc, không biết mình đang ở đâu và phải thoát ra ngoài bằng cách nào.",
            "how": [
              "Thao tác thiết kế cụ thể: Hiển thị sẵn các component chính (button, form, menu) mà không bắt user click thêm..",
              "Đặt thanh điều hướng chính ở vị trí quen thuộc (thanh ngang trên đỉnh hoặc thanh dock dưới đáy app).",
              "Gắn thanh breadcrumbs cho các trang sâu từ 2 cấp trở lên để user click nhảy ngược về trang cha tức thì."
            ],
            "do": "Vào mục 'Cài đặt » Tài khoản » Đổi mật khẩu', thanh breadcrumbs cho phép bấm thẳng vào 'Tài khoản' để quay lại.",
            "dont": "Vào sâu 3 tầng menu con nhưng thanh sidebar không sáng mục nào, không có nút back, user phải bấm reload trang chủ."
          },
          {
            "id": 2,
            "title": "Đặt thông tin quan trọng ở vị trí trung tâm, dễ đập vào mắt user.",
            "desc": "",
            "why": "Không đáp ứng chuẩn yêu cầu 'Đặt thông tin quan trọng ở vị trí trung tâm, dễ đập vào mắt user.' sẽ làm gián đoạn luồng tư duy tự nhiên của user, gây bối rối và làm tăng tỷ lệ bỏ dở tính năng.",
            "how": [
              "Thiết kế hiển thị trực quan và dễ tiếp cận cho: đặt thông tin quan trọng ở vị trí trung tâm, dễ đập vào mắt user..",
              "Cung cấp tín hiệu phản hồi ngay tức thì để user nhận biết rõ kết quả thao tác.",
              "Đơn giản hóa số bước thực hiện và loại bỏ mọi rào cản thao tác thừa thãi."
            ],
            "do": "Giao diện xử lý rõ ràng yêu cầu: 'Đặt thông tin quan trọng ở vị trí trung tâm, dễ đập vào mắt user.', phản hồi tức thì và hiển thị chỉ dẫn dễ hiểu.",
            "dont": "Thực hiện qua loa tiêu chí 'Đặt thông tin quan trọng ở vị trí trung tâm, dễ đập vào mắt user.', để giao diện hoạt động khó hiểu hoặc thiếu phản hồi cần thiết."
          },
          {
            "id": 3,
            "title": "Phân biệt rõ nút bấm, link liên kết với văn bản thường bằng màu sắc và viền.",
            "desc": "",
            "why": "Đảo lộn quy ước màu sắc tâm lý (như nút Xóa tô màu xanh lá) làm phản xạ bấm của user bị sai, gây ra thao tác nhầm tai hại.",
            "how": [
              "Thao tác thiết kế cụ thể: Phân biệt rõ nút bấm, link liên kết với văn bản thường bằng màu sắc và viền..",
              "Tuân thủ tuyệt đối quy ước: Đỏ là nguy hiểm/xóa, Xanh lá là thành công/tiếp tục, Vàng là cảnh báo.",
              "Không bao giờ chỉ dùng mỗi màu sắc để biểu thị trạng thái; bắt buộc phải có icon hoặc chữ đi kèm."
            ],
            "do": "Nút 'Hủy vé máy bay' dùng viền đỏ chữ đỏ, nút 'Giữ vé' dùng nền xanh nổi bật.",
            "dont": "Tô màu xanh lá bắt mắt cho nút 'Xóa sạch tài khoản' khiến user tưởng là nút bấm hoàn tất đăng ký."
          },
          {
            "id": 4,
            "title": "Dùng kích thước và màu sắc để phân cấp rõ nút hành động chính và nút phụ.",
            "desc": "",
            "why": "Đảo lộn quy ước màu sắc tâm lý (như nút Xóa tô màu xanh lá) làm phản xạ bấm của user bị sai, gây ra thao tác nhầm tai hại.",
            "how": [
              "Thao tác thiết kế cụ thể: Dùng kích thước và màu sắc để phân cấp rõ nút hành động chính và nút phụ..",
              "Tuân thủ tuyệt đối quy ước: Đỏ là nguy hiểm/xóa, Xanh lá là thành công/tiếp tục, Vàng là cảnh báo.",
              "Không bao giờ chỉ dùng mỗi màu sắc để biểu thị trạng thái; bắt buộc phải có icon hoặc chữ đi kèm."
            ],
            "do": "Nút 'Hủy vé máy bay' dùng viền đỏ chữ đỏ, nút 'Giữ vé' dùng nền xanh nổi bật.",
            "dont": "Tô màu xanh lá bắt mắt cho nút 'Xóa sạch tài khoản' khiến user tưởng là nút bấm hoàn tất đăng ký."
          },
          {
            "id": 5,
            "title": "Sử dụng hiệu ứng hover hoặc animation nhẹ để báo hiệu phần tử có thể tương tác.",
            "desc": "",
            "why": "Nút bấm không đổi màu khi rê chuột hoặc không có hiệu ứng nhấn chìm làm user phân vân không biết nút có ăn lệnh hay không.",
            "how": [
              "Thao tác thiết kế cụ thể: Sử dụng hiệu ứng hover hoặc animation nhẹ để báo hiệu phần tử có thể tương tác..",
              "Khai báo rõ 5 trạng thái cho mọi nút: Default, Hover (sáng lên), Active (nhấn chìm), Focus (viền sáng), Disabled (mờ).",
              "Nút CTA chính (Primary) phải có màu sắc tương phản nổi bật nhất màn hình để dẫn dắt hành động."
            ],
            "do": "Nút 'Đăng ký ngay' đổi màu đậm hơn khi rê chuột và lún nhẹ xuống 1px khi nhấn phím, tạo cảm giác bấm cơ học rất thật.",
            "dont": "Nút bấm trơ như một bức ảnh vẽ, rê chuột hay bấm vào không hề có bất kỳ phản hồi đổi màu nào."
          }
        ]
      },
      {
        "id": 2,
        "name": "Informative feedback",
        "criteria": [
          {
            "id": 1,
            "title": "Mọi tương tác của user phải nhận được phản hồi trực quan tức thì từ hệ thống.",
            "desc": "",
            "why": "Khách hàng thường chần chừ bấm mua vì không rõ đơn hàng bao giờ mới được giao đến hoặc liệu họ có kịp nhận hàng trước một sự kiện quan trọng hay không.",
            "how": [
              "Bài học Buyagift & Clarks: Hiển thị đồng hồ đếm ngược chốt đơn giao hàng trong ngày: 'Đặt trong 1h 24m để nhận hàng vào ngày mai'.",
              "Cung cấp phản hồi tức thì về tính khả dụng của hàng hóa tại kho gần nhất theo định vị của khách.",
              "Tự động cập nhật thanh tiến trình giao hàng miễn phí ('Chỉ cần thêm 45.000đ để được Freeship') ngay khi một món đồ được thêm vào giỏ."
            ],
            "do": "Ngay dưới giá sản phẩm: 'Giao hàng hỏa tốc trong ngày mai nếu đặt trước 14:00 (còn 1 giờ 15 phút)'.",
            "dont": "Chỉ ghi một dòng chữ nhỏ mơ hồ ở chân trang: 'Thời gian giao hàng tiêu chuẩn từ 3-7 ngày'."
          },
          {
            "id": 2,
            "title": "Các nút bấm và icon phải thay đổi trạng thái trực quan (như chìm xuống) khi click.",
            "desc": "",
            "why": "Dùng icon tự chế kỳ dị hoặc thiếu nhãn giải thích khiến user đoán mò tính năng, bấm nhầm nút hoặc bỏ qua công cụ quan trọng.",
            "how": [
              "Thao tác thiết kế cụ thể: Các nút bấm và icon phải thay đổi trạng thái trực quan (như chìm xuống) khi click..",
              "Chỉ dùng icon chuẩn quốc tế (kính lúp cho Tìm kiếm, bánh răng cho Cài đặt, giỏ hàng cho Mua sắm).",
              "Kèm theo nhãn chữ (label) bên dưới hoặc cạnh icon trừ khi icon đó đã quá phổ biến toàn cầu."
            ],
            "do": "Icon giỏ hàng có số đếm badge đỏ '3' bên góc trên và đổi sang màu đậm khi đang mở giỏ.",
            "dont": "Dùng icon hình tia chớp cho tính năng tìm kiếm nhanh làm user tưởng là nút nạp năng lượng hay tăng tốc."
          },
          {
            "id": 3,
            "title": "Hiển thị thông báo trạng thái (lỗi, thành công) ngay tại vị trí vừa xảy ra tương tác.",
            "desc": "",
            "why": "Không đáp ứng chuẩn yêu cầu 'Hiển thị thông báo trạng thái (lỗi, thành công) ngay tại vị trí vừa xảy ra tương tác.' sẽ làm gián đoạn luồng tư duy tự nhiên của user, gây bối rối và làm tăng tỷ lệ bỏ dở tính năng.",
            "how": [
              "Thiết kế hiển thị trực quan và dễ tiếp cận cho: hiển thị thông báo trạng thái (lỗi, thành công) ngay tại vị trí vừa xảy ra tương tác..",
              "Cung cấp tín hiệu phản hồi ngay tức thì để user nhận biết rõ kết quả thao tác.",
              "Đơn giản hóa số bước thực hiện và loại bỏ mọi rào cản thao tác thừa thãi."
            ],
            "do": "Giao diện xử lý rõ ràng yêu cầu: 'Hiển thị thông báo trạng thái (lỗi, thành công) ngay tại vị trí vừa xảy ra tương tác.', phản hồi tức thì và hiển thị chỉ dẫn dễ hiểu.",
            "dont": "Thực hiện qua loa tiêu chí 'Hiển thị thông báo trạng thái (lỗi, thành công) ngay tại vị trí vừa xảy ra tương tác.', để giao diện hoạt động khó hiểu hoặc thiếu phản hồi cần thiết."
          },
          {
            "id": 4,
            "title": "Hiển thị rõ các trạng thái xử lý hệ thống (đang tải, đang lưu, đang gửi).",
            "desc": "",
            "why": "Không đáp ứng chuẩn yêu cầu 'Hiển thị rõ các trạng thái xử lý hệ thống (đang tải, đang lưu, đang gửi).' sẽ làm gián đoạn luồng tư duy tự nhiên của user, gây bối rối và làm tăng tỷ lệ bỏ dở tính năng.",
            "how": [
              "Thiết kế hiển thị trực quan và dễ tiếp cận cho: hiển thị rõ các trạng thái xử lý hệ thống (đang tải, đang lưu, đang gửi)..",
              "Cung cấp tín hiệu phản hồi ngay tức thì để user nhận biết rõ kết quả thao tác.",
              "Đơn giản hóa số bước thực hiện và loại bỏ mọi rào cản thao tác thừa thãi."
            ],
            "do": "Giao diện xử lý rõ ràng yêu cầu: 'Hiển thị rõ các trạng thái xử lý hệ thống (đang tải, đang lưu, đang gửi).', phản hồi tức thì và hiển thị chỉ dẫn dễ hiểu.",
            "dont": "Thực hiện qua loa tiêu chí 'Hiển thị rõ các trạng thái xử lý hệ thống (đang tải, đang lưu, đang gửi).', để giao diện hoạt động khó hiểu hoặc thiếu phản hồi cần thiết."
          },
          {
            "id": 5,
            "title": "Validate dữ liệu form trực tiếp trong thời gian thực thay vì đợi nhấn nút gửi.",
            "desc": "",
            "why": "Không đáp ứng chuẩn yêu cầu 'Validate dữ liệu form trực tiếp trong thời gian thực thay vì đợi nhấn nút gửi.' sẽ làm gián đoạn luồng tư duy tự nhiên của user, gây bối rối và làm tăng tỷ lệ bỏ dở tính năng.",
            "how": [
              "Thiết kế hiển thị trực quan và dễ tiếp cận cho: validate dữ liệu form trực tiếp trong thời gian thực thay vì đợi nhấn nút gửi..",
              "Cung cấp tín hiệu phản hồi ngay tức thì để user nhận biết rõ kết quả thao tác.",
              "Đơn giản hóa số bước thực hiện và loại bỏ mọi rào cản thao tác thừa thãi."
            ],
            "do": "Giao diện xử lý rõ ràng yêu cầu: 'Validate dữ liệu form trực tiếp trong thời gian thực thay vì đợi nhấn nút gửi.', phản hồi tức thì và hiển thị chỉ dẫn dễ hiểu.",
            "dont": "Thực hiện qua loa tiêu chí 'Validate dữ liệu form trực tiếp trong thời gian thực thay vì đợi nhấn nút gửi.', để giao diện hoạt động khó hiểu hoặc thiếu phản hồi cần thiết."
          }
        ]
      },
      {
        "id": 3,
        "name": "Logical hierarchy",
        "criteria": [
          {
            "id": 1,
            "title": "Sắp xếp bố cục trang thống nhất, gọn gàng và có tổ chức logic.",
            "desc": "",
            "why": "Nội dung dàn trải thành một khối đặc quánh không phân cấp làm mắt user không có điểm tựa để quét nhanh thông tin.",
            "how": [
              "Thao tác thiết kế cụ thể: Sắp xếp bố cục trang thống nhất, gọn gàng và có tổ chức logic..",
              "Gom các trường thông tin có cùng nghiệp vụ vào từng thẻ Card riêng biệt có tiêu đề rõ ràng.",
              "Sử dụng phân cấp tiêu đề chuẩn (H1 cho tên trang, H2 cho từng nhóm lớn, H3 cho mục con)."
            ],
            "do": "Trang thanh toán chia làm 3 card riêng: 1. Thông tin giao hàng, 2. Phương thức thanh toán, 3. Tóm tắt đơn hàng.",
            "dont": "Mọi dòng chữ đều dùng chung một cỡ font 14px đen sì từ trên xuống dưới, không có tiêu đề phân biệt."
          },
          {
            "id": 2,
            "title": "Đặt label sát cạnh trường nhập tương ứng để tránh nhầm lẫn.",
            "desc": "",
            "why": "Không đáp ứng chuẩn yêu cầu 'Đặt label sát cạnh trường nhập tương ứng để tránh nhầm lẫn.' sẽ làm gián đoạn luồng tư duy tự nhiên của user, gây bối rối và làm tăng tỷ lệ bỏ dở tính năng.",
            "how": [
              "Thiết kế hiển thị trực quan và dễ tiếp cận cho: đặt label sát cạnh trường nhập tương ứng để tránh nhầm lẫn..",
              "Cung cấp tín hiệu phản hồi ngay tức thì để user nhận biết rõ kết quả thao tác.",
              "Đơn giản hóa số bước thực hiện và loại bỏ mọi rào cản thao tác thừa thãi."
            ],
            "do": "Giao diện xử lý rõ ràng yêu cầu: 'Đặt label sát cạnh trường nhập tương ứng để tránh nhầm lẫn.', phản hồi tức thì và hiển thị chỉ dẫn dễ hiểu.",
            "dont": "Thực hiện qua loa tiêu chí 'Đặt label sát cạnh trường nhập tương ứng để tránh nhầm lẫn.', để giao diện hoạt động khó hiểu hoặc thiếu phản hồi cần thiết."
          },
          {
            "id": 3,
            "title": "Cấu trúc thông tin phân cấp rõ ràng bằng heading, thẻ div và khoảng trắng.",
            "desc": "",
            "why": "Nhồi nhét quá nhiều nút bấm và chữ trên một màn hình làm user bị quá tải thông tin, không biết đâu là điểm nhấn quan trọng nhất.",
            "how": [
              "Thao tác thiết kế cụ thể: Cấu trúc thông tin phân cấp rõ ràng bằng heading, thẻ div và khoảng trắng..",
              "Áp dụng Progressive Disclosure: Hiện 20% thông tin quan trọng nhất, các phần nâng cao giấu trong accordion.",
              "Dùng khoảng trắng (padding/margin) hào phóng để các khối thông tin tách biệt nhau có nhịp thở rõ ràng."
            ],
            "do": "Màn hình cài đặt: Mỗi khối tính năng là một card riêng biệt bo góc, có khoảng cách 24px thoáng đãng.",
            "dont": "Màn hình chi chít 50 dòng chữ nhỏ li ti dính sát nhau không có khoảng trống, nhìn như tờ sớ tra cứu."
          },
          {
            "id": 4,
            "title": "Phân chia rõ ranh giới các phần nội dung khác nhau trên trang bằng đường kẻ hoặc màu nền.",
            "desc": "",
            "why": "Không đáp ứng chuẩn yêu cầu 'Phân chia rõ ranh giới các phần nội dung khác nhau trên trang bằng đường kẻ hoặc màu nền.' sẽ làm gián đoạn luồng tư duy tự nhiên của user, gây bối rối và làm tăng tỷ lệ bỏ dở tính năng.",
            "how": [
              "Thiết kế hiển thị trực quan và dễ tiếp cận cho: phân chia rõ ranh giới các phần nội dung khác nhau trên trang bằng đường kẻ hoặc màu nền..",
              "Cung cấp tín hiệu phản hồi ngay tức thì để user nhận biết rõ kết quả thao tác.",
              "Đơn giản hóa số bước thực hiện và loại bỏ mọi rào cản thao tác thừa thãi."
            ],
            "do": "Giao diện xử lý rõ ràng yêu cầu: 'Phân chia rõ ranh giới các phần nội dung khác nhau trên trang bằng đường kẻ hoặc màu nền.', phản hồi tức thì và hiển thị chỉ dẫn dễ hiểu.",
            "dont": "Thực hiện qua loa tiêu chí 'Phân chia rõ ranh giới các phần nội dung khác nhau trên trang bằng đường kẻ hoặc màu nền.', để giao diện hoạt động khó hiểu hoặc thiếu phản hồi cần thiết."
          }
        ]
      },
      {
        "id": 4,
        "name": "Consistency",
        "criteria": [
          {
            "id": 1,
            "title": "Nhất quán về thiết kế (nút, phông chữ, màu sắc, icon) trên tất cả các trang.",
            "desc": "",
            "why": "Dùng icon tự chế kỳ dị hoặc thiếu nhãn giải thích khiến user đoán mò tính năng, bấm nhầm nút hoặc bỏ qua công cụ quan trọng.",
            "how": [
              "Thao tác thiết kế cụ thể: Nhất quán về thiết kế (nút, phông chữ, màu sắc, icon) trên tất cả các trang..",
              "Chỉ dùng icon chuẩn quốc tế (kính lúp cho Tìm kiếm, bánh răng cho Cài đặt, giỏ hàng cho Mua sắm).",
              "Kèm theo nhãn chữ (label) bên dưới hoặc cạnh icon trừ khi icon đó đã quá phổ biến toàn cầu."
            ],
            "do": "Icon giỏ hàng có số đếm badge đỏ '3' bên góc trên và đổi sang màu đậm khi đang mở giỏ.",
            "dont": "Dùng icon hình tia chớp cho tính năng tìm kiếm nhanh làm user tưởng là nút nạp năng lượng hay tăng tốc."
          },
          {
            "id": 2,
            "title": "Đặt tên chức năng, hành động trên nút đồng nhất trong toàn bộ hệ thống.",
            "desc": "",
            "why": "Không đáp ứng chuẩn yêu cầu 'Đặt tên chức năng, hành động trên nút đồng nhất trong toàn bộ hệ thống.' sẽ làm gián đoạn luồng tư duy tự nhiên của user, gây bối rối và làm tăng tỷ lệ bỏ dở tính năng.",
            "how": [
              "Thiết kế hiển thị trực quan và dễ tiếp cận cho: đặt tên chức năng, hành động trên nút đồng nhất trong toàn bộ hệ thống..",
              "Cung cấp tín hiệu phản hồi ngay tức thì để user nhận biết rõ kết quả thao tác.",
              "Đơn giản hóa số bước thực hiện và loại bỏ mọi rào cản thao tác thừa thãi."
            ],
            "do": "Giao diện xử lý rõ ràng yêu cầu: 'Đặt tên chức năng, hành động trên nút đồng nhất trong toàn bộ hệ thống.', phản hồi tức thì và hiển thị chỉ dẫn dễ hiểu.",
            "dont": "Thực hiện qua loa tiêu chí 'Đặt tên chức năng, hành động trên nút đồng nhất trong toàn bộ hệ thống.', để giao diện hoạt động khó hiểu hoặc thiếu phản hồi cần thiết."
          },
          {
            "id": 3,
            "title": "Sử dụng một định dạng và vị trí nhất quán để hiển thị các thông báo lỗi.",
            "desc": "",
            "why": "Thông báo lỗi chung chung kiểu 'Có lỗi xảy ra' làm user bế tắc vì không biết mình sai ở đâu và phải sửa thế nào.",
            "how": [
              "Thao tác thiết kế cụ thể: Sử dụng một định dạng và vị trí nhất quán để hiển thị các thông báo lỗi..",
              "Chỉ rõ đích danh ô bị sai và cách sửa cụ thể bằng ngôn từ lịch sự, mang tính xây dựng.",
              "Tự động cuộn trang (auto-scroll) và trỏ tiêu điểm (focus) vào ô đầu tiên bị lỗi."
            ],
            "do": "Báo đỏ dưới ô mật khẩu: 'Mật khẩu cần thêm ít nhất 1 chữ số (ví dụ: 1, 2, 3)'.",
            "dont": "Hiện popup đỏ giữa màn hình: 'Lỗi 400 Bad Request' rồi xóa sạch toàn bộ mật khẩu vừa gõ bắt điền lại."
          }
        ]
      },
      {
        "id": 5,
        "name": "Error tolerance",
        "criteria": [
          {
            "id": 1,
            "title": "Tự động sửa các lỗi chính tả nhỏ của user khi có thể (ví dụ: tự thêm http hoặc www vào URL).",
            "desc": "",
            "why": "Gõ xong cả form dài mà lỡ tay đóng tab bị mất trắng dữ liệu sẽ khiến user ức chế tột độ và có thể bỏ rơi app ngay lập tức.",
            "how": [
              "Thao tác thiết kế cụ thể: Tự động sửa các lỗi chính tả nhỏ của user khi có thể (ví dụ: tự thêm http hoặc www vào URL)..",
              "Tự động lưu nháp (Auto-save) sau mỗi 2 giây ngừng gõ và lưu vào local storage trình duyệt.",
              "Phục hồi nguyên vẹn các trường đã nhập khi user lỡ tay reload trang hoặc bị rớt mạng."
            ],
            "do": "Mỗi khi user dừng gõ bài viết, góc màn hình hiện chữ mờ: 'Đã lưu nháp tự động lúc 14:02'.",
            "dont": "User điền form thanh toán 20 ô, lỡ tay bấm quẹt ngón tay back trang là mất sạch, phải gõ lại từ đầu."
          },
          {
            "id": 2,
            "title": "Luôn có tính năng Undo cho các thao tác quan trọng.",
            "desc": "",
            "why": "Thao tác xóa nếu không có đường lui sẽ làm mất vĩnh viễn công sức nhập liệu của user, gây hoảng loạn và tạo ra các khiếu nại gay gắt.",
            "how": [
              "Thao tác thiết kế cụ thể: Luôn có tính năng Undo cho các thao tác quan trọng..",
              "Hiện toast 'Hoàn tác' (Undo) trong 5-7 giây ngay góc màn hình sau khi bấm xóa.",
              "Chuyển tài liệu vào thùng rác tạm lưu giữ 30 ngày trước khi dọn sạch hoàn toàn."
            ],
            "do": "Sau khi xóa chiến dịch: Hiện toast 'Đã chuyển vào thùng rác' kèm nút 'Hoàn tác (5s)'.",
            "dont": "Bấm nút xóa là database xóa thẳng tay, mất toàn bộ lịch sử không thể nào cứu lại."
          },
          {
            "id": 3,
            "title": "Yêu cầu xác nhận lần hai trước khi user thực hiện hành động không thể hoàn tác.",
            "desc": "",
            "why": "Thao tác xóa nếu không có đường lui sẽ làm mất vĩnh viễn công sức nhập liệu của user, gây hoảng loạn và tạo ra các khiếu nại gay gắt.",
            "how": [
              "Thao tác thiết kế cụ thể: Yêu cầu xác nhận lần hai trước khi user thực hiện hành động không thể hoàn tác..",
              "Hiện toast 'Hoàn tác' (Undo) trong 5-7 giây ngay góc màn hình sau khi bấm xóa.",
              "Chuyển tài liệu vào thùng rác tạm lưu giữ 30 ngày trước khi dọn sạch hoàn toàn."
            ],
            "do": "Sau khi xóa chiến dịch: Hiện toast 'Đã chuyển vào thùng rác' kèm nút 'Hoàn tác (5s)'.",
            "dont": "Bấm nút xóa là database xóa thẳng tay, mất toàn bộ lịch sử không thể nào cứu lại."
          }
        ]
      },
      {
        "id": 6,
        "name": "Reusability",
        "criteria": [
          {
            "id": 1,
            "title": "Sử dụng lại các layout, UI pattern quen thuộc để giảm thời gian làm quen cho user.",
            "desc": "",
            "why": "Nội dung dàn trải thành một khối đặc quánh không phân cấp làm mắt user không có điểm tựa để quét nhanh thông tin.",
            "how": [
              "Thao tác thiết kế cụ thể: Sử dụng lại các layout, UI pattern quen thuộc để giảm thời gian làm quen cho user..",
              "Gom các trường thông tin có cùng nghiệp vụ vào từng thẻ Card riêng biệt có tiêu đề rõ ràng.",
              "Sử dụng phân cấp tiêu đề chuẩn (H1 cho tên trang, H2 cho từng nhóm lớn, H3 cho mục con)."
            ],
            "do": "Trang thanh toán chia làm 3 card riêng: 1. Thông tin giao hàng, 2. Phương thức thanh toán, 3. Tóm tắt đơn hàng.",
            "dont": "Mọi dòng chữ đều dùng chung một cỡ font 14px đen sì từ trên xuống dưới, không có tiêu đề phân biệt."
          },
          {
            "id": 2,
            "title": "Tuân thủ các quy chuẩn thiết kế phổ biến (menu hamburger ở góc, giỏ hàng ở góc phải).",
            "desc": "",
            "why": "Cấu trúc menu lộn xộn hoặc đặt ở vị trí lạ đời làm user bị lạc, không biết mình đang ở đâu và phải thoát ra ngoài bằng cách nào.",
            "how": [
              "Thao tác thiết kế cụ thể: Tuân thủ các quy chuẩn thiết kế phổ biến (menu hamburger ở góc, giỏ hàng ở góc phải)..",
              "Đặt thanh điều hướng chính ở vị trí quen thuộc (thanh ngang trên đỉnh hoặc thanh dock dưới đáy app).",
              "Gắn thanh breadcrumbs cho các trang sâu từ 2 cấp trở lên để user click nhảy ngược về trang cha tức thì."
            ],
            "do": "Vào mục 'Cài đặt » Tài khoản » Đổi mật khẩu', thanh breadcrumbs cho phép bấm thẳng vào 'Tài khoản' để quay lại.",
            "dont": "Vào sâu 3 tầng menu con nhưng thanh sidebar không sáng mục nào, không có nút back, user phải bấm reload trang chủ."
          },
          {
            "id": 3,
            "title": "Lưu trữ lịch sử nhập liệu gần đây để hỗ trợ autocomplete cho user.",
            "desc": "",
            "why": "Không đánh dấu trường bắt buộc khiến user điền thiếu rồi bị chặn submit, gây mất thời gian và ức chế tâm lý.",
            "how": [
              "Thao tác thiết kế cụ thể: Lưu trữ lịch sử nhập liệu gần đây để hỗ trợ autocomplete cho user..",
              "Gắn dấu sao đỏ (*) rõ ràng ở nhãn các ô bắt buộc, hoặc ghi nhãn '(Không bắt buộc)' ở ô phụ.",
              "Dùng placeholder làm ví dụ minh họa cách điền chứ không thay thế cho nhãn trường (label)."
            ],
            "do": "Nhãn: 'Email công ty *', placeholder: 'Ví dụ: hotro@congty.vn' - gõ sai định dạng báo đỏ ngay dưới chân ô.",
            "dont": "Ẩn hết label, chỉ để placeholder, khi gõ chữ vào thì biến mất không nhớ ô đó đang hỏi ngày sinh hay ngày cấp."
          }
        ]
      },
      {
        "id": 7,
        "name": "Minimize cognitive load",
        "criteria": [
          {
            "id": 1,
            "title": "Chia nhỏ quy trình làm việc phức tạp thành các bước nhỏ, dễ quản lý.",
            "desc": "",
            "why": "Nội dung dàn trải thành một khối đặc quánh không phân cấp làm mắt user không có điểm tựa để quét nhanh thông tin.",
            "how": [
              "Thao tác thiết kế cụ thể: Chia nhỏ quy trình làm việc phức tạp thành các bước nhỏ, dễ quản lý..",
              "Gom các trường thông tin có cùng nghiệp vụ vào từng thẻ Card riêng biệt có tiêu đề rõ ràng.",
              "Sử dụng phân cấp tiêu đề chuẩn (H1 cho tên trang, H2 cho từng nhóm lớn, H3 cho mục con)."
            ],
            "do": "Trang thanh toán chia làm 3 card riêng: 1. Thông tin giao hàng, 2. Phương thức thanh toán, 3. Tóm tắt đơn hàng.",
            "dont": "Mọi dòng chữ đều dùng chung một cỡ font 14px đen sì từ trên xuống dưới, không có tiêu đề phân biệt."
          },
          {
            "id": 2,
            "title": "Loại bỏ các thông tin, hình ảnh không cần thiết để giữ giao diện sạch sẽ.",
            "desc": "",
            "why": "Nhồi nhét quá nhiều nút bấm và chữ trên một màn hình làm user bị quá tải thông tin, không biết đâu là điểm nhấn quan trọng nhất.",
            "how": [
              "Thao tác thiết kế cụ thể: Loại bỏ các thông tin, hình ảnh không cần thiết để giữ giao diện sạch sẽ..",
              "Áp dụng Progressive Disclosure: Hiện 20% thông tin quan trọng nhất, các phần nâng cao giấu trong accordion.",
              "Dùng khoảng trắng (padding/margin) hào phóng để các khối thông tin tách biệt nhau có nhịp thở rõ ràng."
            ],
            "do": "Màn hình cài đặt: Mỗi khối tính năng là một card riêng biệt bo góc, có khoảng cách 24px thoáng đãng.",
            "dont": "Màn hình chi chít 50 dòng chữ nhỏ li ti dính sát nhau không có khoảng trống, nhìn như tờ sớ tra cứu."
          },
          {
            "id": 3,
            "title": "Đánh dấu nổi bật thông tin then chốt để user không phải mất công tìm kiếm.",
            "desc": "",
            "why": "Tìm kiếm không ra kết quả mà quăng ra màn hình trắng trơn làm user tưởng app không có hàng và bỏ sang sàn khác mua.",
            "how": [
              "Thao tác thiết kế cụ thể: Đánh dấu nổi bật thông tin then chốt để user không phải mất công tìm kiếm..",
              "Khi không có kết quả, gợi ý các từ khóa gần đúng hoặc hiển thị danh mục sản phẩm phổ biến.",
              "Hỗ trợ tìm kiếm chịu lỗi chính tả (ví dụ: gõ 'sámung' vẫn tìm được 'Samsung')."
            ],
            "do": "Hiện thông báo: 'Không tìm thấy áo sơ mi caro đỏ. Bạn thử xem các mẫu áo sơ mi khác bên dưới nhé!' kèm 4 gợi ý.",
            "dont": "Màn hình trắng xóa kèm chữ đỏ cộc lốc '0 items found' và không có bất kỳ nút nào để quay lại."
          },
          {
            "id": 4,
            "title": "Cung cấp phím tắt (shortcut) cho các thao tác lặp đi lặp lại.",
            "desc": "",
            "why": "User thao tác nghiệp vụ hàng ngày (kế toán, thu ngân) sẽ rất mỏi tay và chậm tiến độ nếu bắt buộc phải cầm chuột bấm từng ô.",
            "how": [
              "Thao tác thiết kế cụ thể: Cung cấp phím tắt (shortcut) cho các thao tác lặp đi lặp lại..",
              "Hỗ trợ các tổ hợp phím tắt chuẩn: Cmd/Ctrl + S (Lưu), Esc (Đóng modal), Enter (Submit), Phím Tab (Nhảy ô).",
              "Hiển thị gợi ý phím tắt ngay trong tooltip khi rê chuột qua nút bấm."
            ],
            "do": "Trong ô tìm kiếm: Bấm phím '/' là con trỏ tự động nhảy vào ô search, bấm 'Esc' để thoát ra.",
            "dont": "Không hỗ trợ phím Tab, user gõ xong ô Họ tên phải nhấc tay cầm chuột click sang ô Số điện thoại."
          }
        ]
      },
      {
        "id": 8,
        "name": "Readability",
        "criteria": [
          {
            "id": 1,
            "title": "tinh chỉnh mượt mà kích thước chữ, khoảng cách dòng và độ tương phản màu để tối đa hóa độ dễ đọc.",
            "desc": "",
            "why": "Nút bấm quá bé hoặc đặt sát sạt nhau trên mobile khiến ngón tay bấm trượt liên tục, gây bực mình và dễ kích hoạt nhầm tính năng.",
            "how": [
              "Thao tác thiết kế cụ thể: tinh chỉnh mượt mà kích thước chữ, khoảng cách dòng và độ tương phản màu để tối đa hóa độ dễ đọc..",
              "Thiết kế vùng chạm (touch target) tối thiểu 44x44px cho mọi nút bấm, icon và link trên điện thoại.",
              "Đặt khoảng cách giữa 2 nút bấm cạnh nhau tối thiểu 10-12px để không bị bấm nhầm nút bên cạnh."
            ],
            "do": "Nút 'Đặt hàng' nằm cố định ở đáy màn hình điện thoại với chiều cao 48px, bấm bằng ngón cái cực nhạy.",
            "dont": "Hai nút 'Chấp nhận' và 'Từ chối' bé tí xíu 18px nằm dính sát vào nhau, bấm ngón tay hay bị trúng nhầm."
          },
          {
            "id": 2,
            "title": "Dùng ngôn ngữ đơn giản, tránh các thuật ngữ chuyên môn sâu nếu không cần thiết.",
            "desc": "",
            "why": "Dùng biệt ngữ lập trình hoặc mã code nội bộ khiến user hoang mang, cảm giác app xa cách và không biết cần thao tác gì tiếp theo.",
            "how": [
              "Thao tác thiết kế cụ thể: Dùng ngôn ngữ đơn giản, tránh các thuật ngữ chuyên môn sâu nếu không cần thiết..",
              "Dùng ngôn từ đời thường mà khách hàng thực tế hay nói chuyện với nhau khi giao dịch.",
              "Cấm tiệt các từ code như NullPointer, QueryException, 404, Payload trong giao diện người dùng."
            ],
            "do": "Thông báo: 'Không tìm thấy đơn hàng này. Bạn kiểm tra lại mã vận đơn xem có gõ nhầm không nhé!'.",
            "dont": "Hiện popup: 'Exception at Module_Billing.dll with status code 0x80004005'."
          },
          {
            "id": 3,
            "title": "Tách các khối văn bản dài thành các đoạn văn ngắn.",
            "desc": "",
            "why": "Không đáp ứng chuẩn yêu cầu 'Tách các khối văn bản dài thành các đoạn văn ngắn.' sẽ làm gián đoạn luồng tư duy tự nhiên của user, gây bối rối và làm tăng tỷ lệ bỏ dở tính năng.",
            "how": [
              "Thiết kế hiển thị trực quan và dễ tiếp cận cho: tách các khối văn bản dài thành các đoạn văn ngắn..",
              "Cung cấp tín hiệu phản hồi ngay tức thì để user nhận biết rõ kết quả thao tác.",
              "Đơn giản hóa số bước thực hiện và loại bỏ mọi rào cản thao tác thừa thãi."
            ],
            "do": "Giao diện xử lý rõ ràng yêu cầu: 'Tách các khối văn bản dài thành các đoạn văn ngắn.', phản hồi tức thì và hiển thị chỉ dẫn dễ hiểu.",
            "dont": "Thực hiện qua loa tiêu chí 'Tách các khối văn bản dài thành các đoạn văn ngắn.', để giao diện hoạt động khó hiểu hoặc thiếu phản hồi cần thiết."
          },
          {
            "id": 4,
            "title": "Dùng độ đậm nhạt của chữ (font-weight) để phân cấp thông tin chính phụ.",
            "desc": "",
            "why": "Nội dung dàn trải thành một khối đặc quánh không phân cấp làm mắt user không có điểm tựa để quét nhanh thông tin.",
            "how": [
              "Thao tác thiết kế cụ thể: Dùng độ đậm nhạt của chữ (font-weight) để phân cấp thông tin chính phụ..",
              "Gom các trường thông tin có cùng nghiệp vụ vào từng thẻ Card riêng biệt có tiêu đề rõ ràng.",
              "Sử dụng phân cấp tiêu đề chuẩn (H1 cho tên trang, H2 cho từng nhóm lớn, H3 cho mục con)."
            ],
            "do": "Trang thanh toán chia làm 3 card riêng: 1. Thông tin giao hàng, 2. Phương thức thanh toán, 3. Tóm tắt đơn hàng.",
            "dont": "Mọi dòng chữ đều dùng chung một cỡ font 14px đen sì từ trên xuống dưới, không có tiêu đề phân biệt."
          }
        ]
      },
      {
        "id": 9,
        "name": "Learnability",
        "criteria": [
          {
            "id": 1,
            "title": "Thiết kế giao diện trực quan, dễ hiểu ngay cả đối với user truy cập lần đầu.",
            "desc": "",
            "why": "Không đáp ứng chuẩn yêu cầu 'Thiết kế giao diện trực quan, dễ hiểu ngay cả đối với user truy cập lần đầu.' sẽ làm gián đoạn luồng tư duy tự nhiên của user, gây bối rối và làm tăng tỷ lệ bỏ dở tính năng.",
            "how": [
              "Thiết kế hiển thị trực quan và dễ tiếp cận cho: thiết kế giao diện trực quan, dễ hiểu ngay cả đối với user truy cập lần đầu..",
              "Cung cấp tín hiệu phản hồi ngay tức thì để user nhận biết rõ kết quả thao tác.",
              "Đơn giản hóa số bước thực hiện và loại bỏ mọi rào cản thao tác thừa thãi."
            ],
            "do": "Giao diện xử lý rõ ràng yêu cầu: 'Thiết kế giao diện trực quan, dễ hiểu ngay cả đối với user truy cập lần đầu.', phản hồi tức thì và hiển thị chỉ dẫn dễ hiểu.",
            "dont": "Thực hiện qua loa tiêu chí 'Thiết kế giao diện trực quan, dễ hiểu ngay cả đối với user truy cập lần đầu.', để giao diện hoạt động khó hiểu hoặc thiếu phản hồi cần thiết."
          },
          {
            "id": 2,
            "title": "Cung cấp tooltip, hướng dẫn nhanh ( onboarding) cho các tính năng mới.",
            "desc": "",
            "why": "Gặp sự cố thanh toán hay kẹt quy trình mà không có chỗ hỏi đáp sẽ biến người dùng thành khách hàng giận dữ đòi xóa app.",
            "how": [
              "Thao tác thiết kế cụ thể: Cung cấp tooltip, hướng dẫn nhanh ( onboarding) cho các tính năng mới..",
              "Đặt icon dấu hỏi (?) hoặc nút Trợ giúp ngay tại chỗ user đang gặp khúc mắc.",
              "Mở tài liệu hướng dẫn dạng slide panel bên phải để user vừa đọc vừa thao tác tiếp."
            ],
            "do": "Cạnh ô 'Mã số thuế doanh nghiệp' có icon '?' nhỏ, bấm vào hiện ví dụ hóa đơn thực tế chỉ rõ chỗ lấy mã.",
            "dont": "Bấm nút Trợ giúp là trang web nhảy sang một website tài liệu hoàn toàn khác, làm mất sạch form đang nhập dở."
          },
          {
            "id": 3,
            "title": "Đặt các action hay dùng ở các vị trí dễ đoán nhất trên màn hình.",
            "desc": "",
            "why": "Không đáp ứng chuẩn yêu cầu 'Đặt các action hay dùng ở các vị trí dễ đoán nhất trên màn hình.' sẽ làm gián đoạn luồng tư duy tự nhiên của user, gây bối rối và làm tăng tỷ lệ bỏ dở tính năng.",
            "how": [
              "Thiết kế hiển thị trực quan và dễ tiếp cận cho: đặt các action hay dùng ở các vị trí dễ đoán nhất trên màn hình..",
              "Cung cấp tín hiệu phản hồi ngay tức thì để user nhận biết rõ kết quả thao tác.",
              "Đơn giản hóa số bước thực hiện và loại bỏ mọi rào cản thao tác thừa thãi."
            ],
            "do": "Giao diện xử lý rõ ràng yêu cầu: 'Đặt các action hay dùng ở các vị trí dễ đoán nhất trên màn hình.', phản hồi tức thì và hiển thị chỉ dẫn dễ hiểu.",
            "dont": "Thực hiện qua loa tiêu chí 'Đặt các action hay dùng ở các vị trí dễ đoán nhất trên màn hình.', để giao diện hoạt động khó hiểu hoặc thiếu phản hồi cần thiết."
          },
          {
            "id": 4,
            "title": "Thiết kế cử chỉ vuốt chạm và phím tắt đơn giản, dễ học và dễ nhớ.",
            "desc": "",
            "why": "User thao tác nghiệp vụ hàng ngày (kế toán, thu ngân) sẽ rất mỏi tay và chậm tiến độ nếu bắt buộc phải cầm chuột bấm từng ô.",
            "how": [
              "Thao tác thiết kế cụ thể: Thiết kế cử chỉ vuốt chạm và phím tắt đơn giản, dễ học và dễ nhớ..",
              "Hỗ trợ các tổ hợp phím tắt chuẩn: Cmd/Ctrl + S (Lưu), Esc (Đóng modal), Enter (Submit), Phím Tab (Nhảy ô).",
              "Hiển thị gợi ý phím tắt ngay trong tooltip khi rê chuột qua nút bấm."
            ],
            "do": "Trong ô tìm kiếm: Bấm phím '/' là con trỏ tự động nhảy vào ô search, bấm 'Esc' để thoát ra.",
            "dont": "Không hỗ trợ phím Tab, user gõ xong ô Họ tên phải nhấc tay cầm chuột click sang ô Số điện thoại."
          }
        ]
      },
      {
        "id": 10,
        "name": "Accessibility",
        "criteria": [
          {
            "id": 1,
            "title": "Thiết kế các nút bấm đủ to để dễ dàng click/chạm chính xác.",
            "desc": "",
            "why": "Nút bấm quá bé hoặc đặt sát sạt nhau trên mobile khiến ngón tay bấm trượt liên tục, gây bực mình và dễ kích hoạt nhầm tính năng.",
            "how": [
              "Thao tác thiết kế cụ thể: Thiết kế các nút bấm đủ to để dễ dàng click/chạm chính xác..",
              "Thiết kế vùng chạm (touch target) tối thiểu 44x44px cho mọi nút bấm, icon và link trên điện thoại.",
              "Đặt khoảng cách giữa 2 nút bấm cạnh nhau tối thiểu 10-12px để không bị bấm nhầm nút bên cạnh."
            ],
            "do": "Nút 'Đặt hàng' nằm cố định ở đáy màn hình điện thoại với chiều cao 48px, bấm bằng ngón cái cực nhạy.",
            "dont": "Hai nút 'Chấp nhận' và 'Từ chối' bé tí xíu 18px nằm dính sát vào nhau, bấm ngón tay hay bị trúng nhầm."
          },
          {
            "id": 2,
            "title": "Đảm bảo mọi văn bản đều có thể được đọc bởi screen reader.",
            "desc": "",
            "why": "Thiếu Alt text và cấu trúc thẻ ngữ nghĩa khiến người khiếm thị dùng Screen Reader bị cô lập hoàn toàn khỏi nội dung số.",
            "how": [
              "Thao tác thiết kế cụ thể: Đảm bảo mọi văn bản đều có thể được đọc bởi screen reader..",
              "Gắn thuộc tính alt súc tích mô tả đúng ngữ cảnh cho các hình ảnh truyền tải thông tin.",
              "Gắn alt=\"\" cho các hình ảnh chỉ mang tính hoa văn trang trí để máy đọc màn hình tự lướt qua."
            ],
            "do": "alt='Biểu đồ tròn thể hiện cơ cấu chi phí: Sản xuất 60%, Marketing 40%'.",
            "dont": "Ảnh banner chương trình khuyến mãi nhưng để alt rỗng hoặc alt='banner_final_v2.png'."
          },
          {
            "id": 3,
            "title": "Độ tương phản màu chữ đạt chuẩn để hỗ trợ user bị mù màu.",
            "desc": "",
            "why": "Màu chữ xám mờ trên nền trắng hoặc chữ quá bé làm người dùng nhức mắt, không đọc nổi dưới ánh nắng ngoài đường.",
            "how": [
              "Thao tác thiết kế cụ thể: Độ tương phản màu chữ đạt chuẩn để hỗ trợ user bị mù màu..",
              "Đảm bảo độ tương phản màu chữ đạt chuẩn WCAG: tối thiểu 4.5:1 cho văn bản thường và 3:1 cho tiêu đề lớn.",
              "Dùng cỡ chữ tối thiểu 16px cho văn bản nội dung trên mobile."
            ],
            "do": "Văn bản dùng màu xám đậm #1C2535 trên nền kem #FAF8F5, tương phản đạt 11:1 cực kỳ sắc nét.",
            "dont": "Dùng chữ màu xám nhạt #B0B0B0 trên nền trắng, người cận thị hay người lớn tuổi hoàn toàn bó tay không đọc được."
          },
          {
            "id": 4,
            "title": "Hỗ trợ điều hướng hoàn toàn bằng bàn phím (phím tab) thay vì bắt buộc dùng chuột.",
            "desc": "",
            "why": "User thao tác nghiệp vụ hàng ngày (kế toán, thu ngân) sẽ rất mỏi tay và chậm tiến độ nếu bắt buộc phải cầm chuột bấm từng ô.",
            "how": [
              "Thao tác thiết kế cụ thể: Hỗ trợ điều hướng hoàn toàn bằng bàn phím (phím tab) thay vì bắt buộc dùng chuột..",
              "Hỗ trợ các tổ hợp phím tắt chuẩn: Cmd/Ctrl + S (Lưu), Esc (Đóng modal), Enter (Submit), Phím Tab (Nhảy ô).",
              "Hiển thị gợi ý phím tắt ngay trong tooltip khi rê chuột qua nút bấm."
            ],
            "do": "Trong ô tìm kiếm: Bấm phím '/' là con trỏ tự động nhảy vào ô search, bấm 'Esc' để thoát ra.",
            "dont": "Không hỗ trợ phím Tab, user gõ xong ô Họ tên phải nhấc tay cầm chuột click sang ô Số điện thoại."
          },
          {
            "id": 5,
            "title": "Cung cấp các điều khiển chạm lớn thân thiện với người dùng mobile.",
            "desc": "",
            "why": "Cử chỉ vuốt chạm quá phức tạp đòi hỏi cả 2 tay sẽ khiến người đang di chuyển ngoài đường rất dễ làm rơi điện thoại.",
            "how": [
              "Thao tác thiết kế cụ thể: Cung cấp các điều khiển chạm lớn thân thiện với người dùng mobile..",
              "Thiết kế các cử chỉ vuốt đơn giản (quẹt sang để xóa, kéo xuống để refresh trang).",
              "Luôn cung cấp nút bấm tương đương thay thế cho các thao tác vuốt chạm phức tạp."
            ],
            "do": "Trong danh sách email: Quẹt sang trái để hiện nút Xóa, hoặc bấm nút 'Chỉnh sửa' ở góc trên để tick chọn.",
            "dont": "Bắt user phải chụm 3 ngón tay xoay tròn mới mở được menu cài đặt trên điện thoại."
          }
        ]
      },
      {
        "id": 11,
        "name": "Affordance",
        "criteria": [
          {
            "id": 1,
            "title": "Các nút bấm cần có hiệu ứng nổi (shadow, hover) để thể hiện rõ có thể click được.",
            "desc": "",
            "why": "Nút bấm quá bé hoặc đặt sát sạt nhau trên mobile khiến ngón tay bấm trượt liên tục, gây bực mình và dễ kích hoạt nhầm tính năng.",
            "how": [
              "Thao tác thiết kế cụ thể: Các nút bấm cần có hiệu ứng nổi (shadow, hover) để thể hiện rõ có thể click được..",
              "Thiết kế vùng chạm (touch target) tối thiểu 44x44px cho mọi nút bấm, icon và link trên điện thoại.",
              "Đặt khoảng cách giữa 2 nút bấm cạnh nhau tối thiểu 10-12px để không bị bấm nhầm nút bên cạnh."
            ],
            "do": "Nút 'Đặt hàng' nằm cố định ở đáy màn hình điện thoại với chiều cao 48px, bấm bằng ngón cái cực nhạy.",
            "dont": "Hai nút 'Chấp nhận' và 'Từ chối' bé tí xíu 18px nằm dính sát vào nhau, bấm ngón tay hay bị trúng nhầm."
          },
          {
            "id": 2,
            "title": "Đánh dấu trực quan các phần tử có thể kéo thả (drag and drop) so với nội dung tĩnh.",
            "desc": "",
            "why": "Không đáp ứng chuẩn yêu cầu 'Đánh dấu trực quan các phần tử có thể kéo thả (drag and drop) so với nội dung tĩnh.' sẽ làm gián đoạn luồng tư duy tự nhiên của user, gây bối rối và làm tăng tỷ lệ bỏ dở tính năng.",
            "how": [
              "Thiết kế hiển thị trực quan và dễ tiếp cận cho: đánh dấu trực quan các phần tử có thể kéo thả (drag and drop) so với nội dung tĩnh..",
              "Cung cấp tín hiệu phản hồi ngay tức thì để user nhận biết rõ kết quả thao tác.",
              "Đơn giản hóa số bước thực hiện và loại bỏ mọi rào cản thao tác thừa thãi."
            ],
            "do": "Giao diện xử lý rõ ràng yêu cầu: 'Đánh dấu trực quan các phần tử có thể kéo thả (drag and drop) so với nội dung tĩnh.', phản hồi tức thì và hiển thị chỉ dẫn dễ hiểu.",
            "dont": "Thực hiện qua loa tiêu chí 'Đánh dấu trực quan các phần tử có thể kéo thả (drag and drop) so với nội dung tĩnh.', để giao diện hoạt động khó hiểu hoặc thiếu phản hồi cần thiết."
          },
          {
            "id": 3,
            "title": "Thiết kế các ô nhập liệu (input) có đường viền rõ ràng và ví dụ gợi ý bên trong.",
            "desc": "",
            "why": "Không đánh dấu trường bắt buộc khiến user điền thiếu rồi bị chặn submit, gây mất thời gian và ức chế tâm lý.",
            "how": [
              "Thao tác thiết kế cụ thể: Thiết kế các ô nhập liệu (input) có đường viền rõ ràng và ví dụ gợi ý bên trong..",
              "Gắn dấu sao đỏ (*) rõ ràng ở nhãn các ô bắt buộc, hoặc ghi nhãn '(Không bắt buộc)' ở ô phụ.",
              "Dùng placeholder làm ví dụ minh họa cách điền chứ không thay thế cho nhãn trường (label)."
            ],
            "do": "Nhãn: 'Email công ty *', placeholder: 'Ví dụ: hotro@congty.vn' - gõ sai định dạng báo đỏ ngay dưới chân ô.",
            "dont": "Ẩn hết label, chỉ để placeholder, khi gõ chữ vào thì biến mất không nhớ ô đó đang hỏi ngày sinh hay ngày cấp."
          }
        ]
      },
      {
        "id": 12,
        "name": "Logical mapping",
        "criteria": [
          {
            "id": 1,
            "title": "Các nút điều khiển phải vận hành đúng theo logic suy nghĩ tự nhiên của user.",
            "desc": "",
            "why": "Không đáp ứng chuẩn yêu cầu 'Các nút điều khiển phải vận hành đúng theo logic suy nghĩ tự nhiên của user.' sẽ làm gián đoạn luồng tư duy tự nhiên của user, gây bối rối và làm tăng tỷ lệ bỏ dở tính năng.",
            "how": [
              "Thiết kế hiển thị trực quan và dễ tiếp cận cho: các nút điều khiển phải vận hành đúng theo logic suy nghĩ tự nhiên của user..",
              "Cung cấp tín hiệu phản hồi ngay tức thì để user nhận biết rõ kết quả thao tác.",
              "Đơn giản hóa số bước thực hiện và loại bỏ mọi rào cản thao tác thừa thãi."
            ],
            "do": "Giao diện xử lý rõ ràng yêu cầu: 'Các nút điều khiển phải vận hành đúng theo logic suy nghĩ tự nhiên của user.', phản hồi tức thì và hiển thị chỉ dẫn dễ hiểu.",
            "dont": "Thực hiện qua loa tiêu chí 'Các nút điều khiển phải vận hành đúng theo logic suy nghĩ tự nhiên của user.', để giao diện hoạt động khó hiểu hoặc thiếu phản hồi cần thiết."
          },
          {
            "id": 2,
            "title": "Hiệu ứng chuyển động (animation) phải mượt mà và tuân theo quy luật vật lý thực tế.",
            "desc": "",
            "why": "Không đáp ứng chuẩn yêu cầu 'Hiệu ứng chuyển động (animation) phải mượt mà và tuân theo quy luật vật lý thực tế.' sẽ làm gián đoạn luồng tư duy tự nhiên của user, gây bối rối và làm tăng tỷ lệ bỏ dở tính năng.",
            "how": [
              "Thiết kế hiển thị trực quan và dễ tiếp cận cho: hiệu ứng chuyển động (animation) phải mượt mà và tuân theo quy luật vật lý thực tế..",
              "Cung cấp tín hiệu phản hồi ngay tức thì để user nhận biết rõ kết quả thao tác.",
              "Đơn giản hóa số bước thực hiện và loại bỏ mọi rào cản thao tác thừa thãi."
            ],
            "do": "Giao diện xử lý rõ ràng yêu cầu: 'Hiệu ứng chuyển động (animation) phải mượt mà và tuân theo quy luật vật lý thực tế.', phản hồi tức thì và hiển thị chỉ dẫn dễ hiểu.",
            "dont": "Thực hiện qua loa tiêu chí 'Hiệu ứng chuyển động (animation) phải mượt mà và tuân theo quy luật vật lý thực tế.', để giao diện hoạt động khó hiểu hoặc thiếu phản hồi cần thiết."
          },
          {
            "id": 3,
            "title": "Tính năng cuộn trang (scroll) hoạt động tự nhiên, không bị giật lag trên mọi thiết bị.",
            "desc": "",
            "why": "Không đáp ứng chuẩn yêu cầu 'Tính năng cuộn trang (scroll) hoạt động tự nhiên, không bị giật lag trên mọi thiết bị.' sẽ làm gián đoạn luồng tư duy tự nhiên của user, gây bối rối và làm tăng tỷ lệ bỏ dở tính năng.",
            "how": [
              "Thiết kế hiển thị trực quan và dễ tiếp cận cho: tính năng cuộn trang (scroll) hoạt động tự nhiên, không bị giật lag trên mọi thiết bị..",
              "Cung cấp tín hiệu phản hồi ngay tức thì để user nhận biết rõ kết quả thao tác.",
              "Đơn giản hóa số bước thực hiện và loại bỏ mọi rào cản thao tác thừa thãi."
            ],
            "do": "Giao diện xử lý rõ ràng yêu cầu: 'Tính năng cuộn trang (scroll) hoạt động tự nhiên, không bị giật lag trên mọi thiết bị.', phản hồi tức thì và hiển thị chỉ dẫn dễ hiểu.",
            "dont": "Thực hiện qua loa tiêu chí 'Tính năng cuộn trang (scroll) hoạt động tự nhiên, không bị giật lag trên mọi thiết bị.', để giao diện hoạt động khó hiểu hoặc thiếu phản hồi cần thiết."
          }
        ]
      },
      {
        "id": 13,
        "name": "Constraints",
        "criteria": [
          {
            "id": 1,
            "title": "Disable hoặc ẩn đi các tính năng chưa khả dụng để tránh user click nhầm.",
            "desc": "",
            "why": "Không đáp ứng chuẩn yêu cầu 'Disable hoặc ẩn đi các tính năng chưa khả dụng để tránh user click nhầm.' sẽ làm gián đoạn luồng tư duy tự nhiên của user, gây bối rối và làm tăng tỷ lệ bỏ dở tính năng.",
            "how": [
              "Thiết kế hiển thị trực quan và dễ tiếp cận cho: disable hoặc ẩn đi các tính năng chưa khả dụng để tránh user click nhầm..",
              "Cung cấp tín hiệu phản hồi ngay tức thì để user nhận biết rõ kết quả thao tác.",
              "Đơn giản hóa số bước thực hiện và loại bỏ mọi rào cản thao tác thừa thãi."
            ],
            "do": "Giao diện xử lý rõ ràng yêu cầu: 'Disable hoặc ẩn đi các tính năng chưa khả dụng để tránh user click nhầm.', phản hồi tức thì và hiển thị chỉ dẫn dễ hiểu.",
            "dont": "Thực hiện qua loa tiêu chí 'Disable hoặc ẩn đi các tính năng chưa khả dụng để tránh user click nhầm.', để giao diện hoạt động khó hiểu hoặc thiếu phản hồi cần thiết."
          },
          {
            "id": 2,
            "title": "Dẫn dắt user đi qua các bước logic thay vì hiển thị tất cả tùy chọn cùng lúc gây ngợp.",
            "desc": "",
            "why": "Không đánh dấu trường bắt buộc khiến user điền thiếu rồi bị chặn submit, gây mất thời gian và ức chế tâm lý.",
            "how": [
              "Thao tác thiết kế cụ thể: Dẫn dắt user đi qua các bước logic thay vì hiển thị tất cả tùy chọn cùng lúc gây ngợp..",
              "Gắn dấu sao đỏ (*) rõ ràng ở nhãn các ô bắt buộc, hoặc ghi nhãn '(Không bắt buộc)' ở ô phụ.",
              "Dùng placeholder làm ví dụ minh họa cách điền chứ không thay thế cho nhãn trường (label)."
            ],
            "do": "Nhãn: 'Email công ty *', placeholder: 'Ví dụ: hotro@congty.vn' - gõ sai định dạng báo đỏ ngay dưới chân ô.",
            "dont": "Ẩn hết label, chỉ để placeholder, khi gõ chữ vào thì biến mất không nhớ ô đó đang hỏi ngày sinh hay ngày cấp."
          },
          {
            "id": 3,
            "title": "Chỉ kích hoạt nút Gửi khi user đã hoàn thành việc điền các trường bắt buộc.",
            "desc": "",
            "why": "Không đánh dấu trường bắt buộc khiến user điền thiếu rồi bị chặn submit, gây mất thời gian và ức chế tâm lý.",
            "how": [
              "Thao tác thiết kế cụ thể: Chỉ kích hoạt nút Gửi khi user đã hoàn thành việc điền các trường bắt buộc..",
              "Gắn dấu sao đỏ (*) rõ ràng ở nhãn các ô bắt buộc, hoặc ghi nhãn '(Không bắt buộc)' ở ô phụ.",
              "Dùng placeholder làm ví dụ minh họa cách điền chứ không thay thế cho nhãn trường (label)."
            ],
            "do": "Nhãn: 'Email công ty *', placeholder: 'Ví dụ: hotro@congty.vn' - gõ sai định dạng báo đỏ ngay dưới chân ô.",
            "dont": "Ẩn hết label, chỉ để placeholder, khi gõ chữ vào thì biến mất không nhớ ô đó đang hỏi ngày sinh hay ngày cấp."
          }
        ]
      },
      {
        "id": 14,
        "name": "Flexibility",
        "criteria": [
          {
            "id": 1,
            "title": "Cho phép user tùy chỉnh giao diện (chế độ tối/sáng, thay đổi cỡ chữ).",
            "desc": "",
            "why": "Màu chữ xám mờ trên nền trắng hoặc chữ quá bé làm người dùng nhức mắt, không đọc nổi dưới ánh nắng ngoài đường.",
            "how": [
              "Thao tác thiết kế cụ thể: Cho phép user tùy chỉnh giao diện (chế độ tối/sáng, thay đổi cỡ chữ)..",
              "Đảm bảo độ tương phản màu chữ đạt chuẩn WCAG: tối thiểu 4.5:1 cho văn bản thường và 3:1 cho tiêu đề lớn.",
              "Dùng cỡ chữ tối thiểu 16px cho văn bản nội dung trên mobile."
            ],
            "do": "Văn bản dùng màu xám đậm #1C2535 trên nền kem #FAF8F5, tương phản đạt 11:1 cực kỳ sắc nét.",
            "dont": "Dùng chữ màu xám nhạt #B0B0B0 trên nền trắng, người cận thị hay người lớn tuổi hoàn toàn bó tay không đọc được."
          },
          {
            "id": 2,
            "title": "Hỗ trợ nhiều phương thức tương tác song song (bàn phím, chuột, cảm ứng).",
            "desc": "",
            "why": "User thao tác nghiệp vụ hàng ngày (kế toán, thu ngân) sẽ rất mỏi tay và chậm tiến độ nếu bắt buộc phải cầm chuột bấm từng ô.",
            "how": [
              "Thao tác thiết kế cụ thể: Hỗ trợ nhiều phương thức tương tác song song (bàn phím, chuột, cảm ứng)..",
              "Hỗ trợ các tổ hợp phím tắt chuẩn: Cmd/Ctrl + S (Lưu), Esc (Đóng modal), Enter (Submit), Phím Tab (Nhảy ô).",
              "Hiển thị gợi ý phím tắt ngay trong tooltip khi rê chuột qua nút bấm."
            ],
            "do": "Trong ô tìm kiếm: Bấm phím '/' là con trỏ tự động nhảy vào ô search, bấm 'Esc' để thoát ra.",
            "dont": "Không hỗ trợ phím Tab, user gõ xong ô Họ tên phải nhấc tay cầm chuột click sang ô Số điện thoại."
          },
          {
            "id": 3,
            "title": "Thiết kế giao diện hỗ trợ tốt cho cả người dùng mới và chuyên gia sử dụng lâu năm.",
            "desc": "",
            "why": "Gặp sự cố thanh toán hay kẹt quy trình mà không có chỗ hỏi đáp sẽ biến người dùng thành khách hàng giận dữ đòi xóa app.",
            "how": [
              "Thao tác thiết kế cụ thể: Thiết kế giao diện hỗ trợ tốt cho cả người dùng mới và chuyên gia sử dụng lâu năm..",
              "Đặt icon dấu hỏi (?) hoặc nút Trợ giúp ngay tại chỗ user đang gặp khúc mắc.",
              "Mở tài liệu hướng dẫn dạng slide panel bên phải để user vừa đọc vừa thao tác tiếp."
            ],
            "do": "Cạnh ô 'Mã số thuế doanh nghiệp' có icon '?' nhỏ, bấm vào hiện ví dụ hóa đơn thực tế chỉ rõ chỗ lấy mã.",
            "dont": "Bấm nút Trợ giúp là trang web nhảy sang một website tài liệu hoàn toàn khác, làm mất sạch form đang nhập dở."
          }
        ]
      },
      {
        "id": 15,
        "name": "Reversibility",
        "criteria": [
          {
            "id": 1,
            "title": "Cung cấp nút Undo để dễ dàng sửa chữa các sai sót thao tác.",
            "desc": "",
            "why": "Nỗi sợ bị trói buộc vào một hợp đồng thanh toán định kỳ dài hạn không thể hủy là rào cản tâm lý lớn nhất khiến khách hàng không dám đăng ký dùng thử.",
            "how": [
              "Bài học Dollar Shave Club: Cung cấp tính năng quản trị gói thành viên linh hoạt: Cho phép đổi tần suất nhận hàng (mỗi 1, 2 hoặc 3 tháng) và nút 'Tạm dừng chu kỳ này' (Skip) 1-click.",
              "Cam kết rõ ràng không rủi ro: 'Hủy đăng ký bất cứ lúc nào chỉ với 1 click trong trang cài đặt, không cần giải trình lý do'.",
              "Hoàn tiền tức thì nếu khách hàng vô tình bị trừ tiền mà chưa kịp sử dụng dịch vụ."
            ],
            "do": "Màn hình gói dịch vụ: 'Hủy bất cứ lúc nào chỉ với 1 click. Không cam kết thời hạn. Không phụ phí ẩn'.",
            "dont": "Giấu nút hủy gói dịch vụ, bắt khách hàng phải gửi email cho bộ phận chăm sóc khách hàng và chờ phản hồi sau 3-5 ngày làm việc."
          },
          {
            "id": 2,
            "title": "Khi có lỗi xảy ra, chỉ rõ cách tự sửa lỗi thay vì chỉ thông báo lỗi chung chung.",
            "desc": "",
            "why": "Thông báo lỗi chung chung kiểu 'Có lỗi xảy ra' làm user bế tắc vì không biết mình sai ở đâu và phải sửa thế nào.",
            "how": [
              "Thao tác thiết kế cụ thể: Khi có lỗi xảy ra, chỉ rõ cách tự sửa lỗi thay vì chỉ thông báo lỗi chung chung..",
              "Chỉ rõ đích danh ô bị sai và cách sửa cụ thể bằng ngôn từ lịch sự, mang tính xây dựng.",
              "Tự động cuộn trang (auto-scroll) và trỏ tiêu điểm (focus) vào ô đầu tiên bị lỗi."
            ],
            "do": "Báo đỏ dưới ô mật khẩu: 'Mật khẩu cần thêm ít nhất 1 chữ số (ví dụ: 1, 2, 3)'.",
            "dont": "Hiện popup đỏ giữa màn hình: 'Lỗi 400 Bad Request' rồi xóa sạch toàn bộ mật khẩu vừa gõ bắt điền lại."
          },
          {
            "id": 3,
            "title": "Tích hợp tính năng tự động lưu (autosave) để ngăn ngừa mất mát dữ liệu.",
            "desc": "",
            "why": "Gõ xong cả form dài mà lỡ tay đóng tab bị mất trắng dữ liệu sẽ khiến user ức chế tột độ và có thể bỏ rơi app ngay lập tức.",
            "how": [
              "Thao tác thiết kế cụ thể: Tích hợp tính năng tự động lưu (autosave) để ngăn ngừa mất mát dữ liệu..",
              "Tự động lưu nháp (Auto-save) sau mỗi 2 giây ngừng gõ và lưu vào local storage trình duyệt.",
              "Phục hồi nguyên vẹn các trường đã nhập khi user lỡ tay reload trang hoặc bị rớt mạng."
            ],
            "do": "Mỗi khi user dừng gõ bài viết, góc màn hình hiện chữ mờ: 'Đã lưu nháp tự động lúc 14:02'.",
            "dont": "User điền form thanh toán 20 ô, lỡ tay bấm quẹt ngón tay back trang là mất sạch, phải gõ lại từ đầu."
          }
        ]
      },
      {
        "id": 16,
        "name": "Memorability",
        "criteria": [
          {
            "id": 1,
            "title": "Quy trình làm việc trực quan, dễ nhớ kể cả khi user không sử dụng app trong thời gian dài.",
            "desc": "",
            "why": "Không đáp ứng chuẩn yêu cầu 'Quy trình làm việc trực quan, dễ nhớ kể cả khi user không sử dụng app trong thời gian dài.' sẽ làm gián đoạn luồng tư duy tự nhiên của user, gây bối rối và làm tăng tỷ lệ bỏ dở tính năng.",
            "how": [
              "Thiết kế hiển thị trực quan và dễ tiếp cận cho: quy trình làm việc trực quan, dễ nhớ kể cả khi user không sử dụng app trong thời gian dài..",
              "Cung cấp tín hiệu phản hồi ngay tức thì để user nhận biết rõ kết quả thao tác.",
              "Đơn giản hóa số bước thực hiện và loại bỏ mọi rào cản thao tác thừa thãi."
            ],
            "do": "Giao diện xử lý rõ ràng yêu cầu: 'Quy trình làm việc trực quan, dễ nhớ kể cả khi user không sử dụng app trong thời gian dài.', phản hồi tức thì và hiển thị chỉ dẫn dễ hiểu.",
            "dont": "Thực hiện qua loa tiêu chí 'Quy trình làm việc trực quan, dễ nhớ kể cả khi user không sử dụng app trong thời gian dài.', để giao diện hoạt động khó hiểu hoặc thiếu phản hồi cần thiết."
          },
          {
            "id": 2,
            "title": "Dùng các biểu tượng tiêu chuẩn để tăng độ quen thuộc và khả năng ghi nhớ giao diện.",
            "desc": "",
            "why": "Dùng icon tự chế kỳ dị hoặc thiếu nhãn giải thích khiến user đoán mò tính năng, bấm nhầm nút hoặc bỏ qua công cụ quan trọng.",
            "how": [
              "Thao tác thiết kế cụ thể: Dùng các biểu tượng tiêu chuẩn để tăng độ quen thuộc và khả năng ghi nhớ giao diện..",
              "Chỉ dùng icon chuẩn quốc tế (kính lúp cho Tìm kiếm, bánh răng cho Cài đặt, giỏ hàng cho Mua sắm).",
              "Kèm theo nhãn chữ (label) bên dưới hoặc cạnh icon trừ khi icon đó đã quá phổ biến toàn cầu."
            ],
            "do": "Icon giỏ hàng có số đếm badge đỏ '3' bên góc trên và đổi sang màu đậm khi đang mở giỏ.",
            "dont": "Dùng icon hình tia chớp cho tính năng tìm kiếm nhanh làm user tưởng là nút nạp năng lượng hay tăng tốc."
          },
          {
            "id": 3,
            "title": "Cung cấp danh sách các mục đã xem gần đây để truy cập nhanh lại.",
            "desc": "",
            "why": "Mỗi lần mở app đều bắt user tìm kiếm lại từ đầu các mục quen thuộc làm tốn thời gian và giảm độ gắn kết với sản phẩm.",
            "how": [
              "Thao tác thiết kế cụ thể: Cung cấp danh sách các mục đã xem gần đây để truy cập nhanh lại..",
              "Hiển thị danh sách 3-5 tác vụ hoặc tài liệu mở gần đây nhất ngay trên Dashboard trang chủ.",
              "Cho phép gắn sao (Favorite/Bookmark) các báo cáo hay dùng để truy cập nhanh bằng 1 click."
            ],
            "do": "Trang chủ hiển thị mục 'Mở gần đây': hiện sẵn 3 dự án user vừa chỉnh sửa chiều hôm qua.",
            "dont": "Mỗi sáng vào làm việc đều phải bấm qua 5 tầng menu con để tìm lại đúng file bảng tính hôm qua đang làm dở."
          }
        ]
      },
      {
        "id": 17,
        "name": "Efficiency",
        "criteria": [
          {
            "id": 1,
            "title": "Đảm bảo cả user mới và user lâu năm đều có thể tìm đường và thao tác thoải mái.",
            "desc": "",
            "why": "Không đáp ứng chuẩn yêu cầu 'Đảm bảo cả user mới và user lâu năm đều có thể tìm đường và thao tác thoải mái.' sẽ làm gián đoạn luồng tư duy tự nhiên của user, gây bối rối và làm tăng tỷ lệ bỏ dở tính năng.",
            "how": [
              "Thiết kế hiển thị trực quan và dễ tiếp cận cho: đảm bảo cả user mới và user lâu năm đều có thể tìm đường và thao tác thoải mái..",
              "Cung cấp tín hiệu phản hồi ngay tức thì để user nhận biết rõ kết quả thao tác.",
              "Đơn giản hóa số bước thực hiện và loại bỏ mọi rào cản thao tác thừa thãi."
            ],
            "do": "Giao diện xử lý rõ ràng yêu cầu: 'Đảm bảo cả user mới và user lâu năm đều có thể tìm đường và thao tác thoải mái.', phản hồi tức thì và hiển thị chỉ dẫn dễ hiểu.",
            "dont": "Thực hiện qua loa tiêu chí 'Đảm bảo cả user mới và user lâu năm đều có thể tìm đường và thao tác thoải mái.', để giao diện hoạt động khó hiểu hoặc thiếu phản hồi cần thiết."
          },
          {
            "id": 2,
            "title": "Cung cấp phím tắt và tự động hóa thao tác cho user thường xuyên sử dụng hệ thống.",
            "desc": "",
            "why": "Gõ xong cả form dài mà lỡ tay đóng tab bị mất trắng dữ liệu sẽ khiến user ức chế tột độ và có thể bỏ rơi app ngay lập tức.",
            "how": [
              "Thao tác thiết kế cụ thể: Cung cấp phím tắt và tự động hóa thao tác cho user thường xuyên sử dụng hệ thống..",
              "Tự động lưu nháp (Auto-save) sau mỗi 2 giây ngừng gõ và lưu vào local storage trình duyệt.",
              "Phục hồi nguyên vẹn các trường đã nhập khi user lỡ tay reload trang hoặc bị rớt mạng."
            ],
            "do": "Mỗi khi user dừng gõ bài viết, góc màn hình hiện chữ mờ: 'Đã lưu nháp tự động lúc 14:02'.",
            "dont": "User điền form thanh toán 20 ô, lỡ tay bấm quẹt ngón tay back trang là mất sạch, phải gõ lại từ đầu."
          }
        ]
      },
      {
        "id": 18,
        "name": "User control",
        "criteria": [
          {
            "id": 1,
            "title": "Thiết kế luồng điều hướng thông suốt, đảm bảo user di chuyển tự do và không bị kẹt.",
            "desc": "",
            "why": "Không đáp ứng chuẩn yêu cầu 'Thiết kế luồng điều hướng thông suốt, đảm bảo user di chuyển tự do và không bị kẹt.' sẽ làm gián đoạn luồng tư duy tự nhiên của user, gây bối rối và làm tăng tỷ lệ bỏ dở tính năng.",
            "how": [
              "Thiết kế hiển thị trực quan và dễ tiếp cận cho: thiết kế luồng điều hướng thông suốt, đảm bảo user di chuyển tự do và không bị kẹt..",
              "Cung cấp tín hiệu phản hồi ngay tức thì để user nhận biết rõ kết quả thao tác.",
              "Đơn giản hóa số bước thực hiện và loại bỏ mọi rào cản thao tác thừa thãi."
            ],
            "do": "Giao diện xử lý rõ ràng yêu cầu: 'Thiết kế luồng điều hướng thông suốt, đảm bảo user di chuyển tự do và không bị kẹt.', phản hồi tức thì và hiển thị chỉ dẫn dễ hiểu.",
            "dont": "Thực hiện qua loa tiêu chí 'Thiết kế luồng điều hướng thông suốt, đảm bảo user di chuyển tự do và không bị kẹt.', để giao diện hoạt động khó hiểu hoặc thiếu phản hồi cần thiết."
          },
          {
            "id": 2,
            "title": "Cho phép user bỏ qua (skip) các bước không thực sự cần thiết trong quy trình.",
            "desc": "",
            "why": "Không đáp ứng chuẩn yêu cầu 'Cho phép user bỏ qua (skip) các bước không thực sự cần thiết trong quy trình.' sẽ làm gián đoạn luồng tư duy tự nhiên của user, gây bối rối và làm tăng tỷ lệ bỏ dở tính năng.",
            "how": [
              "Thiết kế hiển thị trực quan và dễ tiếp cận cho: cho phép user bỏ qua (skip) các bước không thực sự cần thiết trong quy trình..",
              "Cung cấp tín hiệu phản hồi ngay tức thì để user nhận biết rõ kết quả thao tác.",
              "Đơn giản hóa số bước thực hiện và loại bỏ mọi rào cản thao tác thừa thãi."
            ],
            "do": "Giao diện xử lý rõ ràng yêu cầu: 'Cho phép user bỏ qua (skip) các bước không thực sự cần thiết trong quy trình.', phản hồi tức thì và hiển thị chỉ dẫn dễ hiểu.",
            "dont": "Thực hiện qua loa tiêu chí 'Cho phép user bỏ qua (skip) các bước không thực sự cần thiết trong quy trình.', để giao diện hoạt động khó hiểu hoặc thiếu phản hồi cần thiết."
          },
          {
            "id": 3,
            "title": "Luôn có nút Thoát (Exit) rõ ràng để dừng quy trình bất cứ lúc nào.",
            "desc": "",
            "why": "Không đáp ứng chuẩn yêu cầu 'Luôn có nút Thoát (Exit) rõ ràng để dừng quy trình bất cứ lúc nào.' sẽ làm gián đoạn luồng tư duy tự nhiên của user, gây bối rối và làm tăng tỷ lệ bỏ dở tính năng.",
            "how": [
              "Thiết kế hiển thị trực quan và dễ tiếp cận cho: luôn có nút thoát (exit) rõ ràng để dừng quy trình bất cứ lúc nào..",
              "Cung cấp tín hiệu phản hồi ngay tức thì để user nhận biết rõ kết quả thao tác.",
              "Đơn giản hóa số bước thực hiện và loại bỏ mọi rào cản thao tác thừa thãi."
            ],
            "do": "Giao diện xử lý rõ ràng yêu cầu: 'Luôn có nút Thoát (Exit) rõ ràng để dừng quy trình bất cứ lúc nào.', phản hồi tức thì và hiển thị chỉ dẫn dễ hiểu.",
            "dont": "Thực hiện qua loa tiêu chí 'Luôn có nút Thoát (Exit) rõ ràng để dừng quy trình bất cứ lúc nào.', để giao diện hoạt động khó hiểu hoặc thiếu phản hồi cần thiết."
          }
        ]
      },
      {
        "id": 19,
        "name": "Minimalism",
        "criteria": [
          {
            "id": 1,
            "title": "Ưu tiên hiển thị các phần tử then chốt trước, các tùy chọn nâng cao nên được ẩn đi.",
            "desc": "",
            "why": "Nhồi nhét quá nhiều banner quảng cáo, đánh giá hoặc menu điều hướng rườm rà tại bước thanh toán sẽ làm người dùng phân tâm và dễ bỏ dở thao tác nhập thông tin thẻ.",
            "how": [
              "Bài học The Motley Fool: Thiết kế quy trình thanh toán không xao nhãng (Distraction-free checkout).",
              "Ẩn toàn bộ menu điều hướng chính, thanh tìm kiếm và các khối nội dung không liên quan tại trang thanh toán.",
              "Tránh nhồi nhét quá nhiều đánh giá hay huy hiệu lòe loẹt tại bước nhập thông tin thẻ; chỉ giữ lại chứng nhận bảo mật SSL và cổng thanh toán uy tín."
            ],
            "do": "Giao diện thanh toán tinh gọn: Chỉ bao gồm cột nhập thông tin nhận hàng/thanh toán bên trái và bảng tóm tắt đơn hàng ngắn gọn bên phải.",
            "dont": "Đặt các banner khuyến mãi của sản phẩm khác hoặc pop-up chat tự động bật lên che mất ô nhập số thẻ tín dụng."
          },
          {
            "id": 2,
            "title": "Nội dung văn bản ngắn gọn, súc tích, đi thẳng vào vấn đề.",
            "desc": "",
            "why": "Không đáp ứng chuẩn yêu cầu 'Nội dung văn bản ngắn gọn, súc tích, đi thẳng vào vấn đề.' sẽ làm gián đoạn luồng tư duy tự nhiên của user, gây bối rối và làm tăng tỷ lệ bỏ dở tính năng.",
            "how": [
              "Thiết kế hiển thị trực quan và dễ tiếp cận cho: nội dung văn bản ngắn gọn, súc tích, đi thẳng vào vấn đề..",
              "Cung cấp tín hiệu phản hồi ngay tức thì để user nhận biết rõ kết quả thao tác.",
              "Đơn giản hóa số bước thực hiện và loại bỏ mọi rào cản thao tác thừa thãi."
            ],
            "do": "Giao diện xử lý rõ ràng yêu cầu: 'Nội dung văn bản ngắn gọn, súc tích, đi thẳng vào vấn đề.', phản hồi tức thì và hiển thị chỉ dẫn dễ hiểu.",
            "dont": "Thực hiện qua loa tiêu chí 'Nội dung văn bản ngắn gọn, súc tích, đi thẳng vào vấn đề.', để giao diện hoạt động khó hiểu hoặc thiếu phản hồi cần thiết."
          },
          {
            "id": 3,
            "title": "Loại bỏ hoàn toàn các yếu tố gây xao nhãng để giữ giao diện gọn gàng.",
            "desc": "",
            "why": "Không đáp ứng chuẩn yêu cầu 'Loại bỏ hoàn toàn các yếu tố gây xao nhãng để giữ giao diện gọn gàng.' sẽ làm gián đoạn luồng tư duy tự nhiên của user, gây bối rối và làm tăng tỷ lệ bỏ dở tính năng.",
            "how": [
              "Thiết kế hiển thị trực quan và dễ tiếp cận cho: loại bỏ hoàn toàn các yếu tố gây xao nhãng để giữ giao diện gọn gàng..",
              "Cung cấp tín hiệu phản hồi ngay tức thì để user nhận biết rõ kết quả thao tác.",
              "Đơn giản hóa số bước thực hiện và loại bỏ mọi rào cản thao tác thừa thãi."
            ],
            "do": "Giao diện xử lý rõ ràng yêu cầu: 'Loại bỏ hoàn toàn các yếu tố gây xao nhãng để giữ giao diện gọn gàng.', phản hồi tức thì và hiển thị chỉ dẫn dễ hiểu.",
            "dont": "Thực hiện qua loa tiêu chí 'Loại bỏ hoàn toàn các yếu tố gây xao nhãng để giữ giao diện gọn gàng.', để giao diện hoạt động khó hiểu hoặc thiếu phản hồi cần thiết."
          }
        ]
      },
      {
        "id": 20,
        "name": "Confirmation",
        "criteria": [
          {
            "id": 1,
            "title": "Yêu cầu confirm rõ ràng trước khi thực hiện các hành động không thể hoàn tác (như xóa tài khoản).",
            "desc": "",
            "why": "Thao tác xóa nếu không có đường lui sẽ làm mất vĩnh viễn công sức nhập liệu của user, gây hoảng loạn và tạo ra các khiếu nại gay gắt.",
            "how": [
              "Thao tác thiết kế cụ thể: Yêu cầu confirm rõ ràng trước khi thực hiện các hành động không thể hoàn tác (như xóa tài khoản)..",
              "Hiện toast 'Hoàn tác' (Undo) trong 5-7 giây ngay góc màn hình sau khi bấm xóa.",
              "Chuyển tài liệu vào thùng rác tạm lưu giữ 30 ngày trước khi dọn sạch hoàn toàn."
            ],
            "do": "Sau khi xóa chiến dịch: Hiện toast 'Đã chuyển vào thùng rác' kèm nút 'Hoàn tác (5s)'.",
            "dont": "Bấm nút xóa là database xóa thẳng tay, mất toàn bộ lịch sử không thể nào cứu lại."
          },
          {
            "id": 2,
            "title": "Hiển thị thông báo thành công rõ ràng sau khi hoàn tất các giao dịch quan trọng.",
            "desc": "",
            "why": "Không đáp ứng chuẩn yêu cầu 'Hiển thị thông báo thành công rõ ràng sau khi hoàn tất các giao dịch quan trọng.' sẽ làm gián đoạn luồng tư duy tự nhiên của user, gây bối rối và làm tăng tỷ lệ bỏ dở tính năng.",
            "how": [
              "Thiết kế hiển thị trực quan và dễ tiếp cận cho: hiển thị thông báo thành công rõ ràng sau khi hoàn tất các giao dịch quan trọng..",
              "Cung cấp tín hiệu phản hồi ngay tức thì để user nhận biết rõ kết quả thao tác.",
              "Đơn giản hóa số bước thực hiện và loại bỏ mọi rào cản thao tác thừa thãi."
            ],
            "do": "Giao diện xử lý rõ ràng yêu cầu: 'Hiển thị thông báo thành công rõ ràng sau khi hoàn tất các giao dịch quan trọng.', phản hồi tức thì và hiển thị chỉ dẫn dễ hiểu.",
            "dont": "Thực hiện qua loa tiêu chí 'Hiển thị thông báo thành công rõ ràng sau khi hoàn tất các giao dịch quan trọng.', để giao diện hoạt động khó hiểu hoặc thiếu phản hồi cần thiết."
          },
          {
            "id": 3,
            "title": "Cho phép user review (xem lại) toàn bộ thông tin đăng ký/đặt hàng trước khi gửi.",
            "desc": "",
            "why": "Không đáp ứng chuẩn yêu cầu 'Cho phép user review (xem lại) toàn bộ thông tin đăng ký/đặt hàng trước khi gửi.' sẽ làm gián đoạn luồng tư duy tự nhiên của user, gây bối rối và làm tăng tỷ lệ bỏ dở tính năng.",
            "how": [
              "Thiết kế hiển thị trực quan và dễ tiếp cận cho: cho phép user review (xem lại) toàn bộ thông tin đăng ký/đặt hàng trước khi gửi..",
              "Cung cấp tín hiệu phản hồi ngay tức thì để user nhận biết rõ kết quả thao tác.",
              "Đơn giản hóa số bước thực hiện và loại bỏ mọi rào cản thao tác thừa thãi."
            ],
            "do": "Giao diện xử lý rõ ràng yêu cầu: 'Cho phép user review (xem lại) toàn bộ thông tin đăng ký/đặt hàng trước khi gửi.', phản hồi tức thì và hiển thị chỉ dẫn dễ hiểu.",
            "dont": "Thực hiện qua loa tiêu chí 'Cho phép user review (xem lại) toàn bộ thông tin đăng ký/đặt hàng trước khi gửi.', để giao diện hoạt động khó hiểu hoặc thiếu phản hồi cần thiết."
          }
        ]
      }
    ]
  },
  "weinschenk": {
    "title": "Weinschenk & Barker Classification",
    "categories": [
      {
        "id": 1,
        "name": "Consistency",
        "criteria": [
          {
            "id": 1,
            "title": "Đảm bảo các nút bấm, biểu tượng và bố cục nhất quán trên toàn bộ các trang.",
            "desc": "",
            "why": "Dùng icon tự chế kỳ dị hoặc thiếu nhãn giải thích khiến user đoán mò tính năng, bấm nhầm nút hoặc bỏ qua công cụ quan trọng.",
            "how": [
              "Thao tác thiết kế cụ thể: Đảm bảo các nút bấm, biểu tượng và bố cục nhất quán trên toàn bộ các trang..",
              "Chỉ dùng icon chuẩn quốc tế (kính lúp cho Tìm kiếm, bánh răng cho Cài đặt, giỏ hàng cho Mua sắm).",
              "Kèm theo nhãn chữ (label) bên dưới hoặc cạnh icon trừ khi icon đó đã quá phổ biến toàn cầu."
            ],
            "do": "Icon giỏ hàng có số đếm badge đỏ '3' bên góc trên và đổi sang màu đậm khi đang mở giỏ.",
            "dont": "Dùng icon hình tia chớp cho tính năng tìm kiếm nhanh làm user tưởng là nút nạp năng lượng hay tăng tốc."
          },
          {
            "id": 2,
            "title": "Nhất quán cấu trúc thanh điều hướng ở tất cả các mục.",
            "desc": "",
            "why": "Cấu trúc menu lộn xộn hoặc đặt ở vị trí lạ đời làm user bị lạc, không biết mình đang ở đâu và phải thoát ra ngoài bằng cách nào.",
            "how": [
              "Thao tác thiết kế cụ thể: Nhất quán cấu trúc thanh điều hướng ở tất cả các mục..",
              "Đặt thanh điều hướng chính ở vị trí quen thuộc (thanh ngang trên đỉnh hoặc thanh dock dưới đáy app).",
              "Gắn thanh breadcrumbs cho các trang sâu từ 2 cấp trở lên để user click nhảy ngược về trang cha tức thì."
            ],
            "do": "Vào mục 'Cài đặt » Tài khoản » Đổi mật khẩu', thanh breadcrumbs cho phép bấm thẳng vào 'Tài khoản' để quay lại.",
            "dont": "Vào sâu 3 tầng menu con nhưng thanh sidebar không sáng mục nào, không có nút back, user phải bấm reload trang chủ."
          },
          {
            "id": 3,
            "title": "Sử dụng đồng nhất màu sắc và kiểu chữ trên toàn bộ website/app.",
            "desc": "",
            "why": "Đảo lộn quy ước màu sắc tâm lý (như nút Xóa tô màu xanh lá) làm phản xạ bấm của user bị sai, gây ra thao tác nhầm tai hại.",
            "how": [
              "Thao tác thiết kế cụ thể: Sử dụng đồng nhất màu sắc và kiểu chữ trên toàn bộ website/app..",
              "Tuân thủ tuyệt đối quy ước: Đỏ là nguy hiểm/xóa, Xanh lá là thành công/tiếp tục, Vàng là cảnh báo.",
              "Không bao giờ chỉ dùng mỗi màu sắc để biểu thị trạng thái; bắt buộc phải có icon hoặc chữ đi kèm."
            ],
            "do": "Nút 'Hủy vé máy bay' dùng viền đỏ chữ đỏ, nút 'Giữ vé' dùng nền xanh nổi bật.",
            "dont": "Tô màu xanh lá bắt mắt cho nút 'Xóa sạch tài khoản' khiến user tưởng là nút bấm hoàn tất đăng ký."
          },
          {
            "id": 4,
            "title": "Sử dụng thuật ngữ thống nhất trên toàn app (ví dụ: dùng 'Giỏ hàng' thay vì đổi thành 'Giỏ mua sắm' ở trang khác).",
            "desc": "",
            "why": "Dùng biệt ngữ lập trình hoặc mã code nội bộ khiến user hoang mang, cảm giác app xa cách và không biết cần thao tác gì tiếp theo.",
            "how": [
              "Thao tác thiết kế cụ thể: Sử dụng thuật ngữ thống nhất trên toàn app (ví dụ: dùng 'Giỏ hàng' thay vì đổi thành 'Giỏ mua sắm' ở trang khác)..",
              "Dùng ngôn từ đời thường mà khách hàng thực tế hay nói chuyện với nhau khi giao dịch.",
              "Cấm tiệt các từ code như NullPointer, QueryException, 404, Payload trong giao diện người dùng."
            ],
            "do": "Thông báo: 'Không tìm thấy đơn hàng này. Bạn kiểm tra lại mã vận đơn xem có gõ nhầm không nhé!'.",
            "dont": "Hiện popup: 'Exception at Module_Billing.dll with status code 0x80004005'."
          },
          {
            "id": 5,
            "title": "Thiết kế phong cách nút bấm và link liên kết đồng bộ.",
            "desc": "",
            "why": "Nút bấm quá bé hoặc đặt sát sạt nhau trên mobile khiến ngón tay bấm trượt liên tục, gây bực mình và dễ kích hoạt nhầm tính năng.",
            "how": [
              "Thao tác thiết kế cụ thể: Thiết kế phong cách nút bấm và link liên kết đồng bộ..",
              "Thiết kế vùng chạm (touch target) tối thiểu 44x44px cho mọi nút bấm, icon và link trên điện thoại.",
              "Đặt khoảng cách giữa 2 nút bấm cạnh nhau tối thiểu 10-12px để không bị bấm nhầm nút bên cạnh."
            ],
            "do": "Nút 'Đặt hàng' nằm cố định ở đáy màn hình điện thoại với chiều cao 48px, bấm bằng ngón cái cực nhạy.",
            "dont": "Hai nút 'Chấp nhận' và 'Từ chối' bé tí xíu 18px nằm dính sát vào nhau, bấm ngón tay hay bị trúng nhầm."
          },
          {
            "id": 6,
            "title": "Hiển thị thông báo lỗi ở định dạng và vị trí nhất quán trên toàn bộ giao diện.",
            "desc": "",
            "why": "Thông báo lỗi chung chung kiểu 'Có lỗi xảy ra' làm user bế tắc vì không biết mình sai ở đâu và phải sửa thế nào.",
            "how": [
              "Thao tác thiết kế cụ thể: Hiển thị thông báo lỗi ở định dạng và vị trí nhất quán trên toàn bộ giao diện..",
              "Chỉ rõ đích danh ô bị sai và cách sửa cụ thể bằng ngôn từ lịch sự, mang tính xây dựng.",
              "Tự động cuộn trang (auto-scroll) và trỏ tiêu điểm (focus) vào ô đầu tiên bị lỗi."
            ],
            "do": "Báo đỏ dưới ô mật khẩu: 'Mật khẩu cần thêm ít nhất 1 chữ số (ví dụ: 1, 2, 3)'.",
            "dont": "Hiện popup đỏ giữa màn hình: 'Lỗi 400 Bad Request' rồi xóa sạch toàn bộ mật khẩu vừa gõ bắt điền lại."
          },
          {
            "id": 7,
            "title": "Nhất quán khoảng cách căn lề giữa các thành phần UI.",
            "desc": "",
            "why": "Căn lề số liệu lộn xộn trong bảng biểu khiến user không thể so sánh độ lớn giữa các con số, dễ đọc nhầm hàng chục thành hàng trăm.",
            "how": [
              "Thao tác thiết kế cụ thể: Nhất quán khoảng cách căn lề giữa các thành phần UI..",
              "Luôn căn phải (align-right) cho các cột số tiền và số lượng để các hàng đơn vị thẳng hàng nhau.",
              "Luôn căn trái (align-left) cho cột họ tên, văn bản để mắt quét từ đầu dòng tự nhiên."
            ],
            "do": "Bảng doanh thu: Cột 'Tên sản phẩm' căn lề trái, cột 'Số lượng' và 'Thành tiền' căn lề phải thẳng tắp.",
            "dont": "Cột số tiền căn giữa (center) làm số 10.000 và 10.000.000 thụt thò lồi lõm, không thể so sánh nhanh."
          },
          {
            "id": 8,
            "title": "Popup confirm và thông báo hệ thống phải sử dụng chung một layout mẫu.",
            "desc": "",
            "why": "Gõ xong cả form dài mà lỡ tay đóng tab bị mất trắng dữ liệu sẽ khiến user ức chế tột độ và có thể bỏ rơi app ngay lập tức.",
            "how": [
              "Thao tác thiết kế cụ thể: Popup confirm và thông báo hệ thống phải sử dụng chung một layout mẫu..",
              "Tự động lưu nháp (Auto-save) sau mỗi 2 giây ngừng gõ và lưu vào local storage trình duyệt.",
              "Phục hồi nguyên vẹn các trường đã nhập khi user lỡ tay reload trang hoặc bị rớt mạng."
            ],
            "do": "Mỗi khi user dừng gõ bài viết, góc màn hình hiện chữ mờ: 'Đã lưu nháp tự động lúc 14:02'.",
            "dont": "User điền form thanh toán 20 ô, lỡ tay bấm quẹt ngón tay back trang là mất sạch, phải gõ lại từ đầu."
          },
          {
            "id": 9,
            "title": "Kích thước vùng bấm chạm (touch target) của nút nhất quán trên cả bản mobile và desktop.",
            "desc": "",
            "why": "Nút bấm quá bé hoặc đặt sát sạt nhau trên mobile khiến ngón tay bấm trượt liên tục, gây bực mình và dễ kích hoạt nhầm tính năng.",
            "how": [
              "Thao tác thiết kế cụ thể: Kích thước vùng bấm chạm (touch target) của nút nhất quán trên cả bản mobile và desktop..",
              "Thiết kế vùng chạm (touch target) tối thiểu 44x44px cho mọi nút bấm, icon và link trên điện thoại.",
              "Đặt khoảng cách giữa 2 nút bấm cạnh nhau tối thiểu 10-12px để không bị bấm nhầm nút bên cạnh."
            ],
            "do": "Nút 'Đặt hàng' nằm cố định ở đáy màn hình điện thoại với chiều cao 48px, bấm bằng ngón cái cực nhạy.",
            "dont": "Hai nút 'Chấp nhận' và 'Từ chối' bé tí xíu 18px nằm dính sát vào nhau, bấm ngón tay hay bị trúng nhầm."
          }
        ]
      },
      {
        "id": 2,
        "name": "Shortcuts",
        "criteria": [
          {
            "id": 1,
            "title": "Cung cấp các tổ hợp phím tắt (shortcut) cho user thành thạo (ví dụ: Ctrl + S để lưu nhanh).",
            "desc": "",
            "why": "User thao tác nghiệp vụ hàng ngày (kế toán, thu ngân) sẽ rất mỏi tay và chậm tiến độ nếu bắt buộc phải cầm chuột bấm từng ô.",
            "how": [
              "Thao tác thiết kế cụ thể: Cung cấp các tổ hợp phím tắt (shortcut) cho user thành thạo (ví dụ: Ctrl + S để lưu nhanh)..",
              "Hỗ trợ các tổ hợp phím tắt chuẩn: Cmd/Ctrl + S (Lưu), Esc (Đóng modal), Enter (Submit), Phím Tab (Nhảy ô).",
              "Hiển thị gợi ý phím tắt ngay trong tooltip khi rê chuột qua nút bấm."
            ],
            "do": "Trong ô tìm kiếm: Bấm phím '/' là con trỏ tự động nhảy vào ô search, bấm 'Esc' để thoát ra.",
            "dont": "Không hỗ trợ phím Tab, user gõ xong ô Họ tên phải nhấc tay cầm chuột click sang ô Số điện thoại."
          },
          {
            "id": 2,
            "title": "Hỗ trợ các cử chỉ vuốt chạm (swipe) tiện lợi trên thiết bị di động.",
            "desc": "",
            "why": "Gặp sự cố thanh toán hay kẹt quy trình mà không có chỗ hỏi đáp sẽ biến người dùng thành khách hàng giận dữ đòi xóa app.",
            "how": [
              "Thao tác thiết kế cụ thể: Hỗ trợ các cử chỉ vuốt chạm (swipe) tiện lợi trên thiết bị di động..",
              "Đặt icon dấu hỏi (?) hoặc nút Trợ giúp ngay tại chỗ user đang gặp khúc mắc.",
              "Mở tài liệu hướng dẫn dạng slide panel bên phải để user vừa đọc vừa thao tác tiếp."
            ],
            "do": "Cạnh ô 'Mã số thuế doanh nghiệp' có icon '?' nhỏ, bấm vào hiện ví dụ hóa đơn thực tế chỉ rõ chỗ lấy mã.",
            "dont": "Bấm nút Trợ giúp là trang web nhảy sang một website tài liệu hoàn toàn khác, làm mất sạch form đang nhập dở."
          },
          {
            "id": 3,
            "title": "Cung cấp danh mục các tính năng hay dùng hoặc file mở gần đây để truy cập nhanh.",
            "desc": "",
            "why": "Mỗi lần mở app đều bắt user tìm kiếm lại từ đầu các mục quen thuộc làm tốn thời gian và giảm độ gắn kết với sản phẩm.",
            "how": [
              "Thao tác thiết kế cụ thể: Cung cấp danh mục các tính năng hay dùng hoặc file mở gần đây để truy cập nhanh..",
              "Hiển thị danh sách 3-5 tác vụ hoặc tài liệu mở gần đây nhất ngay trên Dashboard trang chủ.",
              "Cho phép gắn sao (Favorite/Bookmark) các báo cáo hay dùng để truy cập nhanh bằng 1 click."
            ],
            "do": "Trang chủ hiển thị mục 'Mở gần đây': hiện sẵn 3 dự án user vừa chỉnh sửa chiều hôm qua.",
            "dont": "Mỗi sáng vào làm việc đều phải bấm qua 5 tầng menu con để tìm lại đúng file bảng tính hôm qua đang làm dở."
          },
          {
            "id": 4,
            "title": "Tích hợp tính năng tự động hoàn thành (autocomplete) trong thanh tìm kiếm và form nhập liệu.",
            "desc": "",
            "why": "Gõ xong cả form dài mà lỡ tay đóng tab bị mất trắng dữ liệu sẽ khiến user ức chế tột độ và có thể bỏ rơi app ngay lập tức.",
            "how": [
              "Thao tác thiết kế cụ thể: Tích hợp tính năng tự động hoàn thành (autocomplete) trong thanh tìm kiếm và form nhập liệu..",
              "Tự động lưu nháp (Auto-save) sau mỗi 2 giây ngừng gõ và lưu vào local storage trình duyệt.",
              "Phục hồi nguyên vẹn các trường đã nhập khi user lỡ tay reload trang hoặc bị rớt mạng."
            ],
            "do": "Mỗi khi user dừng gõ bài viết, góc màn hình hiện chữ mờ: 'Đã lưu nháp tự động lúc 14:02'.",
            "dont": "User điền form thanh toán 20 ô, lỡ tay bấm quẹt ngón tay back trang là mất sạch, phải gõ lại từ đầu."
          },
          {
            "id": 5,
            "title": "Cho phép user tự thiết lập phím tắt cá nhân cho các lệnh thường dùng.",
            "desc": "",
            "why": "User thao tác nghiệp vụ hàng ngày (kế toán, thu ngân) sẽ rất mỏi tay và chậm tiến độ nếu bắt buộc phải cầm chuột bấm từng ô.",
            "how": [
              "Thao tác thiết kế cụ thể: Cho phép user tự thiết lập phím tắt cá nhân cho các lệnh thường dùng..",
              "Hỗ trợ các tổ hợp phím tắt chuẩn: Cmd/Ctrl + S (Lưu), Esc (Đóng modal), Enter (Submit), Phím Tab (Nhảy ô).",
              "Hiển thị gợi ý phím tắt ngay trong tooltip khi rê chuột qua nút bấm."
            ],
            "do": "Trong ô tìm kiếm: Bấm phím '/' là con trỏ tự động nhảy vào ô search, bấm 'Esc' để thoát ra.",
            "dont": "Không hỗ trợ phím Tab, user gõ xong ô Họ tên phải nhấc tay cầm chuột click sang ô Số điện thoại."
          },
          {
            "id": 6,
            "title": "Hiển thị gợi ý phím tắt tương ứng khi user hover chuột vào nút bấm.",
            "desc": "",
            "why": "User thao tác nghiệp vụ hàng ngày (kế toán, thu ngân) sẽ rất mỏi tay và chậm tiến độ nếu bắt buộc phải cầm chuột bấm từng ô.",
            "how": [
              "Thao tác thiết kế cụ thể: Hiển thị gợi ý phím tắt tương ứng khi user hover chuột vào nút bấm..",
              "Hỗ trợ các tổ hợp phím tắt chuẩn: Cmd/Ctrl + S (Lưu), Esc (Đóng modal), Enter (Submit), Phím Tab (Nhảy ô).",
              "Hiển thị gợi ý phím tắt ngay trong tooltip khi rê chuột qua nút bấm."
            ],
            "do": "Trong ô tìm kiếm: Bấm phím '/' là con trỏ tự động nhảy vào ô search, bấm 'Esc' để thoát ra.",
            "dont": "Không hỗ trợ phím Tab, user gõ xong ô Họ tên phải nhấc tay cầm chuột click sang ô Số điện thoại."
          },
          {
            "id": 7,
            "title": "Hỗ trợ ra lệnh bằng giọng nói hoặc phím tắt nâng cao cho chuyên gia.",
            "desc": "",
            "why": "User thao tác nghiệp vụ hàng ngày (kế toán, thu ngân) sẽ rất mỏi tay và chậm tiến độ nếu bắt buộc phải cầm chuột bấm từng ô.",
            "how": [
              "Thao tác thiết kế cụ thể: Hỗ trợ ra lệnh bằng giọng nói hoặc phím tắt nâng cao cho chuyên gia..",
              "Hỗ trợ các tổ hợp phím tắt chuẩn: Cmd/Ctrl + S (Lưu), Esc (Đóng modal), Enter (Submit), Phím Tab (Nhảy ô).",
              "Hiển thị gợi ý phím tắt ngay trong tooltip khi rê chuột qua nút bấm."
            ],
            "do": "Trong ô tìm kiếm: Bấm phím '/' là con trỏ tự động nhảy vào ô search, bấm 'Esc' để thoát ra.",
            "dont": "Không hỗ trợ phím Tab, user gõ xong ô Họ tên phải nhấc tay cầm chuột click sang ô Số điện thoại."
          },
          {
            "id": 8,
            "title": "Ưu tiên hiển thị mặc định các lựa chọn dựa trên lịch sử thói quen của user.",
            "desc": "",
            "why": "Dùng biệt ngữ lập trình hoặc mã code nội bộ khiến user hoang mang, cảm giác app xa cách và không biết cần thao tác gì tiếp theo.",
            "how": [
              "Thao tác thiết kế cụ thể: Ưu tiên hiển thị mặc định các lựa chọn dựa trên lịch sử thói quen của user..",
              "Dùng ngôn từ đời thường mà khách hàng thực tế hay nói chuyện với nhau khi giao dịch.",
              "Cấm tiệt các từ code như NullPointer, QueryException, 404, Payload trong giao diện người dùng."
            ],
            "do": "Thông báo: 'Không tìm thấy đơn hàng này. Bạn kiểm tra lại mã vận đơn xem có gõ nhầm không nhé!'.",
            "dont": "Hiện popup: 'Exception at Module_Billing.dll with status code 0x80004005'."
          }
        ]
      },
      {
        "id": 3,
        "name": "Feedback",
        "criteria": [
          {
            "id": 1,
            "title": "Phản hồi trực quan hoặc âm thanh tức thì ngay khi user thực hiện thao tác.",
            "desc": "",
            "why": "Nếu không có phản hồi rõ ràng về tình trạng đơn hàng và thời gian xử lý, khách hàng sẽ lo lắng tiền đã bị trừ mà hệ thống không ghi nhận giao dịch.",
            "how": [
              "Bài học Clarks: Cập nhật phản hồi liên tục về tùy chọn vận chuyển và tiến độ đơn hàng theo thời gian thực.",
              "Bắn thông báo (toast notification) và cập nhật số lượng icon giỏ hàng ngay lập tức khi bấm 'Thêm vào giỏ'.",
              "Cung cấp trang theo dõi đơn hàng với các trạng thái trực quan: Đã tiếp nhận -> Đang đóng gói -> Đang giao hàng."
            ],
            "do": "Sau khi bấm mua: Nút chuyển sang trạng thái tích xanh kèm thông báo: 'Đã thêm vào giỏ! Mã đơn #8912 đang được chuẩn bị'.",
            "dont": "Bấm 'Thêm vào giỏ' mà màn hình không có bất kỳ phản hồi nào, khiến khách hàng phải click 4-5 lần tạo thành đơn trùng."
          },
          {
            "id": 2,
            "title": "Hiển thị chỉ báo loading trực tiếp trên nút bấm nếu tác vụ mất thời gian xử lý.",
            "desc": "",
            "why": "Nút bấm quá bé hoặc đặt sát sạt nhau trên mobile khiến ngón tay bấm trượt liên tục, gây bực mình và dễ kích hoạt nhầm tính năng.",
            "how": [
              "Thao tác thiết kế cụ thể: Hiển thị chỉ báo loading trực tiếp trên nút bấm nếu tác vụ mất thời gian xử lý..",
              "Thiết kế vùng chạm (touch target) tối thiểu 44x44px cho mọi nút bấm, icon và link trên điện thoại.",
              "Đặt khoảng cách giữa 2 nút bấm cạnh nhau tối thiểu 10-12px để không bị bấm nhầm nút bên cạnh."
            ],
            "do": "Nút 'Đặt hàng' nằm cố định ở đáy màn hình điện thoại với chiều cao 48px, bấm bằng ngón cái cực nhạy.",
            "dont": "Hai nút 'Chấp nhận' và 'Từ chối' bé tí xíu 18px nằm dính sát vào nhau, bấm ngón tay hay bị trúng nhầm."
          },
          {
            "id": 3,
            "title": "Viết thông báo thành công rõ ràng để user yên tâm (ví dụ: 'Tải file lên thành công').",
            "desc": "",
            "why": "Không đáp ứng chuẩn yêu cầu 'Viết thông báo thành công rõ ràng để user yên tâm (ví dụ: 'Tải file lên thành công').' sẽ làm gián đoạn luồng tư duy tự nhiên của user, gây bối rối và làm tăng tỷ lệ bỏ dở tính năng.",
            "how": [
              "Thiết kế hiển thị trực quan và dễ tiếp cận cho: viết thông báo thành công rõ ràng để user yên tâm (ví dụ: 'tải file lên thành công')..",
              "Cung cấp tín hiệu phản hồi ngay tức thì để user nhận biết rõ kết quả thao tác.",
              "Đơn giản hóa số bước thực hiện và loại bỏ mọi rào cản thao tác thừa thãi."
            ],
            "do": "Giao diện xử lý rõ ràng yêu cầu: 'Viết thông báo thành công rõ ràng để user yên tâm (ví dụ: 'Tải file lên thành công').', phản hồi tức thì và hiển thị chỉ dẫn dễ hiểu.",
            "dont": "Thực hiện qua loa tiêu chí 'Viết thông báo thành công rõ ràng để user yên tâm (ví dụ: 'Tải file lên thành công').', để giao diện hoạt động khó hiểu hoặc thiếu phản hồi cần thiết."
          },
          {
            "id": 4,
            "title": "Thông báo lỗi phải chỉ rõ nguyên nhân và gợi ý giải pháp xử lý cụ thể.",
            "desc": "",
            "why": "Thông báo lỗi chung chung kiểu 'Có lỗi xảy ra' làm user bế tắc vì không biết mình sai ở đâu và phải sửa thế nào.",
            "how": [
              "Thao tác thiết kế cụ thể: Thông báo lỗi phải chỉ rõ nguyên nhân và gợi ý giải pháp xử lý cụ thể..",
              "Chỉ rõ đích danh ô bị sai và cách sửa cụ thể bằng ngôn từ lịch sự, mang tính xây dựng.",
              "Tự động cuộn trang (auto-scroll) và trỏ tiêu điểm (focus) vào ô đầu tiên bị lỗi."
            ],
            "do": "Báo đỏ dưới ô mật khẩu: 'Mật khẩu cần thêm ít nhất 1 chữ số (ví dụ: 1, 2, 3)'.",
            "dont": "Hiện popup đỏ giữa màn hình: 'Lỗi 400 Bad Request' rồi xóa sạch toàn bộ mật khẩu vừa gõ bắt điền lại."
          },
          {
            "id": 5,
            "title": "Dùng animation hoặc tương tác vi mô để thông báo thay đổi trạng thái của hệ thống.",
            "desc": "",
            "why": "Không đáp ứng chuẩn yêu cầu 'Dùng animation hoặc tương tác vi mô để thông báo thay đổi trạng thái của hệ thống.' sẽ làm gián đoạn luồng tư duy tự nhiên của user, gây bối rối và làm tăng tỷ lệ bỏ dở tính năng.",
            "how": [
              "Thiết kế hiển thị trực quan và dễ tiếp cận cho: dùng animation hoặc tương tác vi mô để thông báo thay đổi trạng thái của hệ thống..",
              "Cung cấp tín hiệu phản hồi ngay tức thì để user nhận biết rõ kết quả thao tác.",
              "Đơn giản hóa số bước thực hiện và loại bỏ mọi rào cản thao tác thừa thãi."
            ],
            "do": "Giao diện xử lý rõ ràng yêu cầu: 'Dùng animation hoặc tương tác vi mô để thông báo thay đổi trạng thái của hệ thống.', phản hồi tức thì và hiển thị chỉ dẫn dễ hiểu.",
            "dont": "Thực hiện qua loa tiêu chí 'Dùng animation hoặc tương tác vi mô để thông báo thay đổi trạng thái của hệ thống.', để giao diện hoạt động khó hiểu hoặc thiếu phản hồi cần thiết."
          },
          {
            "id": 6,
            "title": "Hiển thị tích xanh/đỏ validate trực tiếp trên ô nhập liệu ngay khi user đang gõ.",
            "desc": "",
            "why": "Đảo lộn quy ước màu sắc tâm lý (như nút Xóa tô màu xanh lá) làm phản xạ bấm của user bị sai, gây ra thao tác nhầm tai hại.",
            "how": [
              "Thao tác thiết kế cụ thể: Hiển thị tích xanh/đỏ validate trực tiếp trên ô nhập liệu ngay khi user đang gõ..",
              "Tuân thủ tuyệt đối quy ước: Đỏ là nguy hiểm/xóa, Xanh lá là thành công/tiếp tục, Vàng là cảnh báo.",
              "Không bao giờ chỉ dùng mỗi màu sắc để biểu thị trạng thái; bắt buộc phải có icon hoặc chữ đi kèm."
            ],
            "do": "Nút 'Hủy vé máy bay' dùng viền đỏ chữ đỏ, nút 'Giữ vé' dùng nền xanh nổi bật.",
            "dont": "Tô màu xanh lá bắt mắt cho nút 'Xóa sạch tài khoản' khiến user tưởng là nút bấm hoàn tất đăng ký."
          },
          {
            "id": 7,
            "title": "Hiển thị hiệu ứng hover rõ nét khi di chuột qua các nút bấm và link liên kết.",
            "desc": "",
            "why": "Nút bấm quá bé hoặc đặt sát sạt nhau trên mobile khiến ngón tay bấm trượt liên tục, gây bực mình và dễ kích hoạt nhầm tính năng.",
            "how": [
              "Thao tác thiết kế cụ thể: Hiển thị hiệu ứng hover rõ nét khi di chuột qua các nút bấm và link liên kết..",
              "Thiết kế vùng chạm (touch target) tối thiểu 44x44px cho mọi nút bấm, icon và link trên điện thoại.",
              "Đặt khoảng cách giữa 2 nút bấm cạnh nhau tối thiểu 10-12px để không bị bấm nhầm nút bên cạnh."
            ],
            "do": "Nút 'Đặt hàng' nằm cố định ở đáy màn hình điện thoại với chiều cao 48px, bấm bằng ngón cái cực nhạy.",
            "dont": "Hai nút 'Chấp nhận' và 'Từ chối' bé tí xíu 18px nằm dính sát vào nhau, bấm ngón tay hay bị trúng nhầm."
          },
          {
            "id": 8,
            "title": "Hiển thị màn hình/popup xác nhận sau khi user hoàn thành task quan trọng (như đặt hàng thành công).",
            "desc": "",
            "why": "Xong một task mà màn hình dừng lại trơ trọi không hướng dẫn đi tiếp làm cụt mạch trải nghiệm và giảm tương tác sâu với app.",
            "how": [
              "Thao tác thiết kế cụ thể: Hiển thị màn hình/popup xác nhận sau khi user hoàn thành task quan trọng (như đặt hàng thành công)..",
              "Hiện màn hình xác nhận thành công kèm mã giao dịch và thông tin tóm tắt kết quả.",
              "Cung cấp 1 nút chính dẫn tới bước tiếp theo (ví dụ: 'Xem đơn hàng') và 1 nút phụ quay về trang chủ."
            ],
            "do": "Sau khi chuyển khoản thành công: Hiện màn hình tick xanh kèm 2 nút: 'Xem biên lai giao dịch' và 'Thực hiện chuyển khoản khác'.",
            "dont": "Bấm chuyển tiền xong màn hình đứng im, không có thông báo thành công, user không biết tiền đã đi chưa."
          }
        ]
      },
      {
        "id": 4,
        "name": "Closure",
        "criteria": [
          {
            "id": 1,
            "title": "Thông báo rõ ràng cho user khi họ đã hoàn thành xong một task.",
            "desc": "",
            "why": "Khi hoàn thành một quy trình phức tạp (đăng ký khóa học, mua hàng), nếu không có bước chốt luồng (closure) dứt khoát, người dùng sẽ băn khoăn không biết quy trình đã xong chưa.",
            "how": [
              "Bài học Unicef & Kaplan: Thiết kế màn hình xác nhận hoàn tất quy trình rõ ràng, minh bạch với thông điệp chúc mừng và hướng dẫn các bước tiếp theo.",
              "Gửi email xác nhận kèm hóa đơn điện tử ngay trong vòng 60 giây sau khi đơn hàng thành công.",
              "Cung cấp nút 'Quay lại trang quản lý' hoặc 'Bắt đầu sử dụng ngay' để khách hàng tiếp tục hành trình."
            ],
            "do": "Màn hình chúc mừng: 'Chúc mừng bạn đã hoàn tất đăng ký! Thông tin tài khoản đã được gửi đến email của bạn. Bấm để vào học ngay'.",
            "dont": "Xử lý form xong thì hệ thống tự động tải lại form trống trơn mà không có bất kỳ thông báo xác nhận đã hoàn tất nào."
          },
          {
            "id": 2,
            "title": "Kết thúc quy trình thanh toán hoặc gửi form bằng một trang xác nhận trực quan.",
            "desc": "",
            "why": "Xong một task mà màn hình dừng lại trơ trọi không hướng dẫn đi tiếp làm cụt mạch trải nghiệm và giảm tương tác sâu với app.",
            "how": [
              "Thao tác thiết kế cụ thể: Kết thúc quy trình thanh toán hoặc gửi form bằng một trang xác nhận trực quan..",
              "Hiện màn hình xác nhận thành công kèm mã giao dịch và thông tin tóm tắt kết quả.",
              "Cung cấp 1 nút chính dẫn tới bước tiếp theo (ví dụ: 'Xem đơn hàng') và 1 nút phụ quay về trang chủ."
            ],
            "do": "Sau khi chuyển khoản thành công: Hiện màn hình tick xanh kèm 2 nút: 'Xem biên lai giao dịch' và 'Thực hiện chuyển khoản khác'.",
            "dont": "Bấm chuyển tiền xong màn hình đứng im, không có thông báo thành công, user không biết tiền đã đi chưa."
          },
          {
            "id": 3,
            "title": "Gửi email hoặc thông báo đẩy xác nhận tự động ngay sau các giao dịch quan trọng.",
            "desc": "",
            "why": "Gõ xong cả form dài mà lỡ tay đóng tab bị mất trắng dữ liệu sẽ khiến user ức chế tột độ và có thể bỏ rơi app ngay lập tức.",
            "how": [
              "Thao tác thiết kế cụ thể: Gửi email hoặc thông báo đẩy xác nhận tự động ngay sau các giao dịch quan trọng..",
              "Tự động lưu nháp (Auto-save) sau mỗi 2 giây ngừng gõ và lưu vào local storage trình duyệt.",
              "Phục hồi nguyên vẹn các trường đã nhập khi user lỡ tay reload trang hoặc bị rớt mạng."
            ],
            "do": "Mỗi khi user dừng gõ bài viết, góc màn hình hiện chữ mờ: 'Đã lưu nháp tự động lúc 14:02'.",
            "dont": "User điền form thanh toán 20 ô, lỡ tay bấm quẹt ngón tay back trang là mất sạch, phải gõ lại từ đầu."
          },
          {
            "id": 4,
            "title": "Hiển thị thanh tiến trình (progress bar) cho các quy trình nhiều bước.",
            "desc": "",
            "why": "Tác vụ tải dữ liệu kéo dài mà màn hình đứng đơ khiến user tưởng app bị treo, bấm F5 liên tục làm nghẽn server.",
            "how": [
              "Thao tác thiết kế cụ thể: Hiển thị thanh tiến trình (progress bar) cho các quy trình nhiều bước..",
              "Hiện thanh tiến trình có số % cụ thể hoặc thời gian ước tính nếu tác vụ kéo dài trên 5 giây.",
              "Chuyển nút bấm sang trạng thái loading xoay tròn và disable nút để tránh bị bấm đúp đơn hàng."
            ],
            "do": "Nút 'Tải file' chuyển sang xoay nhẹ kèm dòng chữ: 'Đang tải lên 75% (còn khoảng 10 giây)'.",
            "dont": "Màn hình đứng im phăng phắc suốt 20 giây không có tín hiệu gì, user bấm nút liên tục tạo thành 5 đơn trùng."
          },
          {
            "id": 5,
            "title": "Cung cấp trang tóm tắt kết quả kèm nút tải xuống khi hoàn tất xuất báo cáo.",
            "desc": "",
            "why": "Tìm kiếm không ra kết quả mà quăng ra màn hình trắng trơn làm user tưởng app không có hàng và bỏ sang sàn khác mua.",
            "how": [
              "Thao tác thiết kế cụ thể: Cung cấp trang tóm tắt kết quả kèm nút tải xuống khi hoàn tất xuất báo cáo..",
              "Khi không có kết quả, gợi ý các từ khóa gần đúng hoặc hiển thị danh mục sản phẩm phổ biến.",
              "Hỗ trợ tìm kiếm chịu lỗi chính tả (ví dụ: gõ 'sámung' vẫn tìm được 'Samsung')."
            ],
            "do": "Hiện thông báo: 'Không tìm thấy áo sơ mi caro đỏ. Bạn thử xem các mẫu áo sơ mi khác bên dưới nhé!' kèm 4 gợi ý.",
            "dont": "Màn hình trắng xóa kèm chữ đỏ cộc lốc '0 items found' và không có bất kỳ nút nào để quay lại."
          },
          {
            "id": 6,
            "title": "Gợi ý hành động logic tiếp theo cho user sau khi họ kết thúc quy trình hiện tại.",
            "desc": "",
            "why": "Xong một task mà màn hình dừng lại trơ trọi không hướng dẫn đi tiếp làm cụt mạch trải nghiệm và giảm tương tác sâu với app.",
            "how": [
              "Thao tác thiết kế cụ thể: Gợi ý hành động logic tiếp theo cho user sau khi họ kết thúc quy trình hiện tại..",
              "Hiện màn hình xác nhận thành công kèm mã giao dịch và thông tin tóm tắt kết quả.",
              "Cung cấp 1 nút chính dẫn tới bước tiếp theo (ví dụ: 'Xem đơn hàng') và 1 nút phụ quay về trang chủ."
            ],
            "do": "Sau khi chuyển khoản thành công: Hiện màn hình tick xanh kèm 2 nút: 'Xem biên lai giao dịch' và 'Thực hiện chuyển khoản khác'.",
            "dont": "Bấm chuyển tiền xong màn hình đứng im, không có thông báo thành công, user không biết tiền đã đi chưa."
          },
          {
            "id": 7,
            "title": "Đặt tên nút ở bước cuối quy trình rõ nghĩa (ví dụ: 'Hoàn tất' thay vì nút 'Tiếp tục').",
            "desc": "",
            "why": "Không đáp ứng chuẩn yêu cầu 'Đặt tên nút ở bước cuối quy trình rõ nghĩa (ví dụ: 'Hoàn tất' thay vì nút 'Tiếp tục').' sẽ làm gián đoạn luồng tư duy tự nhiên của user, gây bối rối và làm tăng tỷ lệ bỏ dở tính năng.",
            "how": [
              "Thiết kế hiển thị trực quan và dễ tiếp cận cho: đặt tên nút ở bước cuối quy trình rõ nghĩa (ví dụ: 'hoàn tất' thay vì nút 'tiếp tục')..",
              "Cung cấp tín hiệu phản hồi ngay tức thì để user nhận biết rõ kết quả thao tác.",
              "Đơn giản hóa số bước thực hiện và loại bỏ mọi rào cản thao tác thừa thãi."
            ],
            "do": "Giao diện xử lý rõ ràng yêu cầu: 'Đặt tên nút ở bước cuối quy trình rõ nghĩa (ví dụ: 'Hoàn tất' thay vì nút 'Tiếp tục').', phản hồi tức thì và hiển thị chỉ dẫn dễ hiểu.",
            "dont": "Thực hiện qua loa tiêu chí 'Đặt tên nút ở bước cuối quy trình rõ nghĩa (ví dụ: 'Hoàn tất' thay vì nút 'Tiếp tục').', để giao diện hoạt động khó hiểu hoặc thiếu phản hồi cần thiết."
          }
        ]
      },
      {
        "id": 5,
        "name": "Error prevention",
        "criteria": [
          {
            "id": 1,
            "title": "Validate định dạng dữ liệu trực tiếp để ngăn user nhập ký tự không hợp lệ (ví dụ: chặn nhập chữ vào ô số điện thoại).",
            "desc": "",
            "why": "Không đáp ứng chuẩn yêu cầu 'Validate định dạng dữ liệu trực tiếp để ngăn user nhập ký tự không hợp lệ (ví dụ: chặn nhập chữ vào ô số điện thoại).' sẽ làm gián đoạn luồng tư duy tự nhiên của user, gây bối rối và làm tăng tỷ lệ bỏ dở tính năng.",
            "how": [
              "Thiết kế hiển thị trực quan và dễ tiếp cận cho: validate định dạng dữ liệu trực tiếp để ngăn user nhập ký tự không hợp lệ (ví dụ: chặn nhập chữ vào ô số điện thoại)..",
              "Cung cấp tín hiệu phản hồi ngay tức thì để user nhận biết rõ kết quả thao tác.",
              "Đơn giản hóa số bước thực hiện và loại bỏ mọi rào cản thao tác thừa thãi."
            ],
            "do": "Giao diện xử lý rõ ràng yêu cầu: 'Validate định dạng dữ liệu trực tiếp để ngăn user nhập ký tự không hợp lệ (ví dụ: chặn nhập chữ vào ô số điện thoại).', phản hồi tức thì và hiển thị chỉ dẫn dễ hiểu.",
            "dont": "Thực hiện qua loa tiêu chí 'Validate định dạng dữ liệu trực tiếp để ngăn user nhập ký tự không hợp lệ (ví dụ: chặn nhập chữ vào ô số điện thoại).', để giao diện hoạt động khó hiểu hoặc thiếu phản hồi cần thiết."
          },
          {
            "id": 2,
            "title": "Đánh dấu rõ ràng các trường bắt buộc phải điền.",
            "desc": "",
            "why": "Không đánh dấu trường bắt buộc khiến user điền thiếu rồi bị chặn submit, gây mất thời gian và ức chế tâm lý.",
            "how": [
              "Thao tác thiết kế cụ thể: Đánh dấu rõ ràng các trường bắt buộc phải điền..",
              "Gắn dấu sao đỏ (*) rõ ràng ở nhãn các ô bắt buộc, hoặc ghi nhãn '(Không bắt buộc)' ở ô phụ.",
              "Dùng placeholder làm ví dụ minh họa cách điền chứ không thay thế cho nhãn trường (label)."
            ],
            "do": "Nhãn: 'Email công ty *', placeholder: 'Ví dụ: hotro@congty.vn' - gõ sai định dạng báo đỏ ngay dưới chân ô.",
            "dont": "Ẩn hết label, chỉ để placeholder, khi gõ chữ vào thì biến mất không nhớ ô đó đang hỏi ngày sinh hay ngày cấp."
          },
          {
            "id": 3,
            "title": "Yêu cầu confirm bằng hộp thoại trước khi thực hiện hành động xóa hoặc hủy.",
            "desc": "",
            "why": "Gõ xong cả form dài mà lỡ tay đóng tab bị mất trắng dữ liệu sẽ khiến user ức chế tột độ và có thể bỏ rơi app ngay lập tức.",
            "how": [
              "Thao tác thiết kế cụ thể: Yêu cầu confirm bằng hộp thoại trước khi thực hiện hành động xóa hoặc hủy..",
              "Tự động lưu nháp (Auto-save) sau mỗi 2 giây ngừng gõ và lưu vào local storage trình duyệt.",
              "Phục hồi nguyên vẹn các trường đã nhập khi user lỡ tay reload trang hoặc bị rớt mạng."
            ],
            "do": "Mỗi khi user dừng gõ bài viết, góc màn hình hiện chữ mờ: 'Đã lưu nháp tự động lúc 14:02'.",
            "dont": "User điền form thanh toán 20 ô, lỡ tay bấm quẹt ngón tay back trang là mất sạch, phải gõ lại từ đầu."
          },
          {
            "id": 4,
            "title": "Cung cấp tính năng Undo hoặc khôi phục dữ liệu nhanh.",
            "desc": "",
            "why": "Thao tác xóa nếu không có đường lui sẽ làm mất vĩnh viễn công sức nhập liệu của user, gây hoảng loạn và tạo ra các khiếu nại gay gắt.",
            "how": [
              "Thao tác thiết kế cụ thể: Cung cấp tính năng Undo hoặc khôi phục dữ liệu nhanh..",
              "Hiện toast 'Hoàn tác' (Undo) trong 5-7 giây ngay góc màn hình sau khi bấm xóa.",
              "Chuyển tài liệu vào thùng rác tạm lưu giữ 30 ngày trước khi dọn sạch hoàn toàn."
            ],
            "do": "Sau khi xóa chiến dịch: Hiện toast 'Đã chuyển vào thùng rác' kèm nút 'Hoàn tác (5s)'.",
            "dont": "Bấm nút xóa là database xóa thẳng tay, mất toàn bộ lịch sử không thể nào cứu lại."
          },
          {
            "id": 5,
            "title": "Cung cấp tooltip giải thích cho các trường thông tin phức tạp.",
            "desc": "",
            "why": "Không đáp ứng chuẩn yêu cầu 'Cung cấp tooltip giải thích cho các trường thông tin phức tạp.' sẽ làm gián đoạn luồng tư duy tự nhiên của user, gây bối rối và làm tăng tỷ lệ bỏ dở tính năng.",
            "how": [
              "Thiết kế hiển thị trực quan và dễ tiếp cận cho: cung cấp tooltip giải thích cho các trường thông tin phức tạp..",
              "Cung cấp tín hiệu phản hồi ngay tức thì để user nhận biết rõ kết quả thao tác.",
              "Đơn giản hóa số bước thực hiện và loại bỏ mọi rào cản thao tác thừa thãi."
            ],
            "do": "Giao diện xử lý rõ ràng yêu cầu: 'Cung cấp tooltip giải thích cho các trường thông tin phức tạp.', phản hồi tức thì và hiển thị chỉ dẫn dễ hiểu.",
            "dont": "Thực hiện qua loa tiêu chí 'Cung cấp tooltip giải thích cho các trường thông tin phức tạp.', để giao diện hoạt động khó hiểu hoặc thiếu phản hồi cần thiết."
          },
          {
            "id": 6,
            "title": "Validate định dạng email/mật khẩu trực tiếp ngay khi đang nhập form.",
            "desc": "",
            "why": "Không đáp ứng chuẩn yêu cầu 'Validate định dạng email/mật khẩu trực tiếp ngay khi đang nhập form.' sẽ làm gián đoạn luồng tư duy tự nhiên của user, gây bối rối và làm tăng tỷ lệ bỏ dở tính năng.",
            "how": [
              "Thiết kế hiển thị trực quan và dễ tiếp cận cho: validate định dạng email/mật khẩu trực tiếp ngay khi đang nhập form..",
              "Cung cấp tín hiệu phản hồi ngay tức thì để user nhận biết rõ kết quả thao tác.",
              "Đơn giản hóa số bước thực hiện và loại bỏ mọi rào cản thao tác thừa thãi."
            ],
            "do": "Giao diện xử lý rõ ràng yêu cầu: 'Validate định dạng email/mật khẩu trực tiếp ngay khi đang nhập form.', phản hồi tức thì và hiển thị chỉ dẫn dễ hiểu.",
            "dont": "Thực hiện qua loa tiêu chí 'Validate định dạng email/mật khẩu trực tiếp ngay khi đang nhập form.', để giao diện hoạt động khó hiểu hoặc thiếu phản hồi cần thiết."
          },
          {
            "id": 7,
            "title": "Đặt ra các ràng buộc mật khẩu rõ ràng (độ dài tối thiểu, ký tự đặc biệt).",
            "desc": "",
            "why": "Không đáp ứng chuẩn yêu cầu 'Đặt ra các ràng buộc mật khẩu rõ ràng (độ dài tối thiểu, ký tự đặc biệt).' sẽ làm gián đoạn luồng tư duy tự nhiên của user, gây bối rối và làm tăng tỷ lệ bỏ dở tính năng.",
            "how": [
              "Thiết kế hiển thị trực quan và dễ tiếp cận cho: đặt ra các ràng buộc mật khẩu rõ ràng (độ dài tối thiểu, ký tự đặc biệt)..",
              "Cung cấp tín hiệu phản hồi ngay tức thì để user nhận biết rõ kết quả thao tác.",
              "Đơn giản hóa số bước thực hiện và loại bỏ mọi rào cản thao tác thừa thãi."
            ],
            "do": "Giao diện xử lý rõ ràng yêu cầu: 'Đặt ra các ràng buộc mật khẩu rõ ràng (độ dài tối thiểu, ký tự đặc biệt).', phản hồi tức thì và hiển thị chỉ dẫn dễ hiểu.",
            "dont": "Thực hiện qua loa tiêu chí 'Đặt ra các ràng buộc mật khẩu rõ ràng (độ dài tối thiểu, ký tự đặc biệt).', để giao diện hoạt động khó hiểu hoặc thiếu phản hồi cần thiết."
          },
          {
            "id": 8,
            "title": "Dùng ngôn ngữ dễ hiểu cho thông báo lỗi, tránh dùng mã lỗi lập trình.",
            "desc": "",
            "why": "Thông báo lỗi chung chung kiểu 'Có lỗi xảy ra' làm user bế tắc vì không biết mình sai ở đâu và phải sửa thế nào.",
            "how": [
              "Thao tác thiết kế cụ thể: Dùng ngôn ngữ dễ hiểu cho thông báo lỗi, tránh dùng mã lỗi lập trình..",
              "Chỉ rõ đích danh ô bị sai và cách sửa cụ thể bằng ngôn từ lịch sự, mang tính xây dựng.",
              "Tự động cuộn trang (auto-scroll) và trỏ tiêu điểm (focus) vào ô đầu tiên bị lỗi."
            ],
            "do": "Báo đỏ dưới ô mật khẩu: 'Mật khẩu cần thêm ít nhất 1 chữ số (ví dụ: 1, 2, 3)'.",
            "dont": "Hiện popup đỏ giữa màn hình: 'Lỗi 400 Bad Request' rồi xóa sạch toàn bộ mật khẩu vừa gõ bắt điền lại."
          },
          {
            "id": 9,
            "title": "Chỉ dẫn chi tiết cách sửa lỗi ngay trong câu thông báo lỗi.",
            "desc": "",
            "why": "Thông báo lỗi chung chung kiểu 'Có lỗi xảy ra' làm user bế tắc vì không biết mình sai ở đâu và phải sửa thế nào.",
            "how": [
              "Thao tác thiết kế cụ thể: Chỉ dẫn chi tiết cách sửa lỗi ngay trong câu thông báo lỗi..",
              "Chỉ rõ đích danh ô bị sai và cách sửa cụ thể bằng ngôn từ lịch sự, mang tính xây dựng.",
              "Tự động cuộn trang (auto-scroll) và trỏ tiêu điểm (focus) vào ô đầu tiên bị lỗi."
            ],
            "do": "Báo đỏ dưới ô mật khẩu: 'Mật khẩu cần thêm ít nhất 1 chữ số (ví dụ: 1, 2, 3)'.",
            "dont": "Hiện popup đỏ giữa màn hình: 'Lỗi 400 Bad Request' rồi xóa sạch toàn bộ mật khẩu vừa gõ bắt điền lại."
          }
        ]
      },
      {
        "id": 6,
        "name": "Reversibility",
        "criteria": [
          {
            "id": 1,
            "title": "Cho phép dễ dàng Undo (hoàn tác) hoặc Redo hành động vừa thực hiện.",
            "desc": "",
            "why": "Khách hàng rất sợ bấm nhầm hoặc thao tác sai mà không có cơ hội sửa lại, đặc biệt là trong các quy trình thanh toán hoặc quản lý hợp đồng định kỳ.",
            "how": [
              "Bài học Dollar Shave Club: Cung cấp tính năng Undo hoặc cho phép tùy chỉnh/tạm dừng gói dịch vụ định kỳ bất kỳ lúc nào.",
              "Cho phép khách hàng chỉnh sửa địa chỉ giao hàng hoặc số điện thoại trong vòng 30 phút sau khi đặt hàng mà không cần hủy đơn.",
              "Cung cấp bản dùng thử miễn phí hoặc chính sách hoàn tiền 100% trong 30 ngày đầu tiên."
            ],
            "do": "Trong email xác nhận đơn hàng: 'Bạn cần đổi địa chỉ giao hàng? Bấm vào đây để chỉnh sửa trong vòng 30 phút tới'.",
            "dont": "Đơn hàng vừa đặt xong bị khóa cứng, nếu nhập nhầm số nhà thì bắt buộc phải hủy toàn bộ đơn và đặt lại từ đầu."
          },
          {
            "id": 2,
            "title": "Lưu trữ dữ liệu đã xóa vào thùng rác tạm thời để user có thể khôi phục khi cần.",
            "desc": "",
            "why": "Không đáp ứng chuẩn yêu cầu 'Lưu trữ dữ liệu đã xóa vào thùng rác tạm thời để user có thể khôi phục khi cần.' sẽ làm gián đoạn luồng tư duy tự nhiên của user, gây bối rối và làm tăng tỷ lệ bỏ dở tính năng.",
            "how": [
              "Thiết kế hiển thị trực quan và dễ tiếp cận cho: lưu trữ dữ liệu đã xóa vào thùng rác tạm thời để user có thể khôi phục khi cần..",
              "Cung cấp tín hiệu phản hồi ngay tức thì để user nhận biết rõ kết quả thao tác.",
              "Đơn giản hóa số bước thực hiện và loại bỏ mọi rào cản thao tác thừa thãi."
            ],
            "do": "Giao diện xử lý rõ ràng yêu cầu: 'Lưu trữ dữ liệu đã xóa vào thùng rác tạm thời để user có thể khôi phục khi cần.', phản hồi tức thì và hiển thị chỉ dẫn dễ hiểu.",
            "dont": "Thực hiện qua loa tiêu chí 'Lưu trữ dữ liệu đã xóa vào thùng rác tạm thời để user có thể khôi phục khi cần.', để giao diện hoạt động khó hiểu hoặc thiếu phản hồi cần thiết."
          },
          {
            "id": 3,
            "title": "Hiển thị popup confirm trước khi chạy các lệnh không thể đảo ngược.",
            "desc": "",
            "why": "Gõ xong cả form dài mà lỡ tay đóng tab bị mất trắng dữ liệu sẽ khiến user ức chế tột độ và có thể bỏ rơi app ngay lập tức.",
            "how": [
              "Thao tác thiết kế cụ thể: Hiển thị popup confirm trước khi chạy các lệnh không thể đảo ngược..",
              "Tự động lưu nháp (Auto-save) sau mỗi 2 giây ngừng gõ và lưu vào local storage trình duyệt.",
              "Phục hồi nguyên vẹn các trường đã nhập khi user lỡ tay reload trang hoặc bị rớt mạng."
            ],
            "do": "Mỗi khi user dừng gõ bài viết, góc màn hình hiện chữ mờ: 'Đã lưu nháp tự động lúc 14:02'.",
            "dont": "User điền form thanh toán 20 ô, lỡ tay bấm quẹt ngón tay back trang là mất sạch, phải gõ lại từ đầu."
          },
          {
            "id": 4,
            "title": "Cho phép khôi phục cài đặt cũ nếu user thay đổi cài đặt giao diện.",
            "desc": "",
            "why": "Không đáp ứng chuẩn yêu cầu 'Cho phép khôi phục cài đặt cũ nếu user thay đổi cài đặt giao diện.' sẽ làm gián đoạn luồng tư duy tự nhiên của user, gây bối rối và làm tăng tỷ lệ bỏ dở tính năng.",
            "how": [
              "Thiết kế hiển thị trực quan và dễ tiếp cận cho: cho phép khôi phục cài đặt cũ nếu user thay đổi cài đặt giao diện..",
              "Cung cấp tín hiệu phản hồi ngay tức thì để user nhận biết rõ kết quả thao tác.",
              "Đơn giản hóa số bước thực hiện và loại bỏ mọi rào cản thao tác thừa thãi."
            ],
            "do": "Giao diện xử lý rõ ràng yêu cầu: 'Cho phép khôi phục cài đặt cũ nếu user thay đổi cài đặt giao diện.', phản hồi tức thì và hiển thị chỉ dẫn dễ hiểu.",
            "dont": "Thực hiện qua loa tiêu chí 'Cho phép khôi phục cài đặt cũ nếu user thay đổi cài đặt giao diện.', để giao diện hoạt động khó hiểu hoặc thiếu phản hồi cần thiết."
          },
          {
            "id": 5,
            "title": "Lưu trạng thái phiên làm việc (session state) để tránh mất dữ liệu khi mất kết nối mạng đột ngột.",
            "desc": "",
            "why": "Không đáp ứng chuẩn yêu cầu 'Lưu trạng thái phiên làm việc (session state) để tránh mất dữ liệu khi mất kết nối mạng đột ngột.' sẽ làm gián đoạn luồng tư duy tự nhiên của user, gây bối rối và làm tăng tỷ lệ bỏ dở tính năng.",
            "how": [
              "Thiết kế hiển thị trực quan và dễ tiếp cận cho: lưu trạng thái phiên làm việc (session state) để tránh mất dữ liệu khi mất kết nối mạng đột ngột..",
              "Cung cấp tín hiệu phản hồi ngay tức thì để user nhận biết rõ kết quả thao tác.",
              "Đơn giản hóa số bước thực hiện và loại bỏ mọi rào cản thao tác thừa thãi."
            ],
            "do": "Giao diện xử lý rõ ràng yêu cầu: 'Lưu trạng thái phiên làm việc (session state) để tránh mất dữ liệu khi mất kết nối mạng đột ngột.', phản hồi tức thì và hiển thị chỉ dẫn dễ hiểu.",
            "dont": "Thực hiện qua loa tiêu chí 'Lưu trạng thái phiên làm việc (session state) để tránh mất dữ liệu khi mất kết nối mạng đột ngột.', để giao diện hoạt động khó hiểu hoặc thiếu phản hồi cần thiết."
          },
          {
            "id": 6,
            "title": "Tự động lưu bản nháp form để tránh mất bài viết khi vô tình đóng tab.",
            "desc": "",
            "why": "Gõ xong cả form dài mà lỡ tay đóng tab bị mất trắng dữ liệu sẽ khiến user ức chế tột độ và có thể bỏ rơi app ngay lập tức.",
            "how": [
              "Thao tác thiết kế cụ thể: Tự động lưu bản nháp form để tránh mất bài viết khi vô tình đóng tab..",
              "Tự động lưu nháp (Auto-save) sau mỗi 2 giây ngừng gõ và lưu vào local storage trình duyệt.",
              "Phục hồi nguyên vẹn các trường đã nhập khi user lỡ tay reload trang hoặc bị rớt mạng."
            ],
            "do": "Mỗi khi user dừng gõ bài viết, góc màn hình hiện chữ mờ: 'Đã lưu nháp tự động lúc 14:02'.",
            "dont": "User điền form thanh toán 20 ô, lỡ tay bấm quẹt ngón tay back trang là mất sạch, phải gõ lại từ đầu."
          },
          {
            "id": 7,
            "title": "Luôn hiển thị nút Hủy (Cancel) ở tất cả các bước trong quy trình nhập liệu.",
            "desc": "",
            "why": "Không đánh dấu trường bắt buộc khiến user điền thiếu rồi bị chặn submit, gây mất thời gian và ức chế tâm lý.",
            "how": [
              "Thao tác thiết kế cụ thể: Luôn hiển thị nút Hủy (Cancel) ở tất cả các bước trong quy trình nhập liệu..",
              "Gắn dấu sao đỏ (*) rõ ràng ở nhãn các ô bắt buộc, hoặc ghi nhãn '(Không bắt buộc)' ở ô phụ.",
              "Dùng placeholder làm ví dụ minh họa cách điền chứ không thay thế cho nhãn trường (label)."
            ],
            "do": "Nhãn: 'Email công ty *', placeholder: 'Ví dụ: hotro@congty.vn' - gõ sai định dạng báo đỏ ngay dưới chân ô.",
            "dont": "Ẩn hết label, chỉ để placeholder, khi gõ chữ vào thì biến mất không nhớ ô đó đang hỏi ngày sinh hay ngày cấp."
          },
          {
            "id": 8,
            "title": "Cho phép chỉnh sửa dữ liệu đã gửi nếu phát hiện sai sót.",
            "desc": "",
            "why": "Không đáp ứng chuẩn yêu cầu 'Cho phép chỉnh sửa dữ liệu đã gửi nếu phát hiện sai sót.' sẽ làm gián đoạn luồng tư duy tự nhiên của user, gây bối rối và làm tăng tỷ lệ bỏ dở tính năng.",
            "how": [
              "Thiết kế hiển thị trực quan và dễ tiếp cận cho: cho phép chỉnh sửa dữ liệu đã gửi nếu phát hiện sai sót..",
              "Cung cấp tín hiệu phản hồi ngay tức thì để user nhận biết rõ kết quả thao tác.",
              "Đơn giản hóa số bước thực hiện và loại bỏ mọi rào cản thao tác thừa thãi."
            ],
            "do": "Giao diện xử lý rõ ràng yêu cầu: 'Cho phép chỉnh sửa dữ liệu đã gửi nếu phát hiện sai sót.', phản hồi tức thì và hiển thị chỉ dẫn dễ hiểu.",
            "dont": "Thực hiện qua loa tiêu chí 'Cho phép chỉnh sửa dữ liệu đã gửi nếu phát hiện sai sót.', để giao diện hoạt động khó hiểu hoặc thiếu phản hồi cần thiết."
          }
        ]
      },
      {
        "id": 7,
        "name": "Control",
        "criteria": [
          {
            "id": 1,
            "title": "Thiết kế để user cảm thấy làm chủ giao diện thay vì bị hệ thống ép buộc luồng đi.",
            "desc": "",
            "why": "Không đáp ứng chuẩn yêu cầu 'Thiết kế để user cảm thấy làm chủ giao diện thay vì bị hệ thống ép buộc luồng đi.' sẽ làm gián đoạn luồng tư duy tự nhiên của user, gây bối rối và làm tăng tỷ lệ bỏ dở tính năng.",
            "how": [
              "Thiết kế hiển thị trực quan và dễ tiếp cận cho: thiết kế để user cảm thấy làm chủ giao diện thay vì bị hệ thống ép buộc luồng đi..",
              "Cung cấp tín hiệu phản hồi ngay tức thì để user nhận biết rõ kết quả thao tác.",
              "Đơn giản hóa số bước thực hiện và loại bỏ mọi rào cản thao tác thừa thãi."
            ],
            "do": "Giao diện xử lý rõ ràng yêu cầu: 'Thiết kế để user cảm thấy làm chủ giao diện thay vì bị hệ thống ép buộc luồng đi.', phản hồi tức thì và hiển thị chỉ dẫn dễ hiểu.",
            "dont": "Thực hiện qua loa tiêu chí 'Thiết kế để user cảm thấy làm chủ giao diện thay vì bị hệ thống ép buộc luồng đi.', để giao diện hoạt động khó hiểu hoặc thiếu phản hồi cần thiết."
          },
          {
            "id": 2,
            "title": "Hạn chế tối đa các popup bất ngờ gây xao nhãng hoặc cản trở thao tác.",
            "desc": "",
            "why": "Không đáp ứng chuẩn yêu cầu 'Hạn chế tối đa các popup bất ngờ gây xao nhãng hoặc cản trở thao tác.' sẽ làm gián đoạn luồng tư duy tự nhiên của user, gây bối rối và làm tăng tỷ lệ bỏ dở tính năng.",
            "how": [
              "Thiết kế hiển thị trực quan và dễ tiếp cận cho: hạn chế tối đa các popup bất ngờ gây xao nhãng hoặc cản trở thao tác..",
              "Cung cấp tín hiệu phản hồi ngay tức thì để user nhận biết rõ kết quả thao tác.",
              "Đơn giản hóa số bước thực hiện và loại bỏ mọi rào cản thao tác thừa thãi."
            ],
            "do": "Giao diện xử lý rõ ràng yêu cầu: 'Hạn chế tối đa các popup bất ngờ gây xao nhãng hoặc cản trở thao tác.', phản hồi tức thì và hiển thị chỉ dẫn dễ hiểu.",
            "dont": "Thực hiện qua loa tiêu chí 'Hạn chế tối đa các popup bất ngờ gây xao nhãng hoặc cản trở thao tác.', để giao diện hoạt động khó hiểu hoặc thiếu phản hồi cần thiết."
          },
          {
            "id": 3,
            "title": "Luôn cung cấp lối thoát (nút Exit/Cancel) rõ ràng ở mọi tác vụ.",
            "desc": "",
            "why": "Không đáp ứng chuẩn yêu cầu 'Luôn cung cấp lối thoát (nút Exit/Cancel) rõ ràng ở mọi tác vụ.' sẽ làm gián đoạn luồng tư duy tự nhiên của user, gây bối rối và làm tăng tỷ lệ bỏ dở tính năng.",
            "how": [
              "Thiết kế hiển thị trực quan và dễ tiếp cận cho: luôn cung cấp lối thoát (nút exit/cancel) rõ ràng ở mọi tác vụ..",
              "Cung cấp tín hiệu phản hồi ngay tức thì để user nhận biết rõ kết quả thao tác.",
              "Đơn giản hóa số bước thực hiện và loại bỏ mọi rào cản thao tác thừa thãi."
            ],
            "do": "Giao diện xử lý rõ ràng yêu cầu: 'Luôn cung cấp lối thoát (nút Exit/Cancel) rõ ràng ở mọi tác vụ.', phản hồi tức thì và hiển thị chỉ dẫn dễ hiểu.",
            "dont": "Thực hiện qua loa tiêu chí 'Luôn cung cấp lối thoát (nút Exit/Cancel) rõ ràng ở mọi tác vụ.', để giao diện hoạt động khó hiểu hoặc thiếu phản hồi cần thiết."
          },
          {
            "id": 4,
            "title": "Cho phép cá nhân hóa giao diện (đổi theme tối/sáng, chỉnh size chữ).",
            "desc": "",
            "why": "Mỗi lần mở app đều bắt user tìm kiếm lại từ đầu các mục quen thuộc làm tốn thời gian và giảm độ gắn kết với sản phẩm.",
            "how": [
              "Thao tác thiết kế cụ thể: Cho phép cá nhân hóa giao diện (đổi theme tối/sáng, chỉnh size chữ)..",
              "Hiển thị danh sách 3-5 tác vụ hoặc tài liệu mở gần đây nhất ngay trên Dashboard trang chủ.",
              "Cho phép gắn sao (Favorite/Bookmark) các báo cáo hay dùng để truy cập nhanh bằng 1 click."
            ],
            "do": "Trang chủ hiển thị mục 'Mở gần đây': hiện sẵn 3 dự án user vừa chỉnh sửa chiều hôm qua.",
            "dont": "Mỗi sáng vào làm việc đều phải bấm qua 5 tầng menu con để tìm lại đúng file bảng tính hôm qua đang làm dở."
          },
          {
            "id": 5,
            "title": "Không bao giờ thực hiện hành động không thể đảo ngược mà không cảnh báo trước.",
            "desc": "",
            "why": "Không đáp ứng chuẩn yêu cầu 'Không bao giờ thực hiện hành động không thể đảo ngược mà không cảnh báo trước.' sẽ làm gián đoạn luồng tư duy tự nhiên của user, gây bối rối và làm tăng tỷ lệ bỏ dở tính năng.",
            "how": [
              "Thiết kế hiển thị trực quan và dễ tiếp cận cho: không bao giờ thực hiện hành động không thể đảo ngược mà không cảnh báo trước..",
              "Cung cấp tín hiệu phản hồi ngay tức thì để user nhận biết rõ kết quả thao tác.",
              "Đơn giản hóa số bước thực hiện và loại bỏ mọi rào cản thao tác thừa thãi."
            ],
            "do": "Giao diện xử lý rõ ràng yêu cầu: 'Không bao giờ thực hiện hành động không thể đảo ngược mà không cảnh báo trước.', phản hồi tức thì và hiển thị chỉ dẫn dễ hiểu.",
            "dont": "Thực hiện qua loa tiêu chí 'Không bao giờ thực hiện hành động không thể đảo ngược mà không cảnh báo trước.', để giao diện hoạt động khó hiểu hoặc thiếu phản hồi cần thiết."
          },
          {
            "id": 6,
            "title": "Đảm bảo luồng điều hướng đi đúng kỳ vọng của user, không tự động chuyển hướng màn hình đột ngột.",
            "desc": "",
            "why": "Gõ xong cả form dài mà lỡ tay đóng tab bị mất trắng dữ liệu sẽ khiến user ức chế tột độ và có thể bỏ rơi app ngay lập tức.",
            "how": [
              "Thao tác thiết kế cụ thể: Đảm bảo luồng điều hướng đi đúng kỳ vọng của user, không tự động chuyển hướng màn hình đột ngột..",
              "Tự động lưu nháp (Auto-save) sau mỗi 2 giây ngừng gõ và lưu vào local storage trình duyệt.",
              "Phục hồi nguyên vẹn các trường đã nhập khi user lỡ tay reload trang hoặc bị rớt mạng."
            ],
            "do": "Mỗi khi user dừng gõ bài viết, góc màn hình hiện chữ mờ: 'Đã lưu nháp tự động lúc 14:02'.",
            "dont": "User điền form thanh toán 20 ô, lỡ tay bấm quẹt ngón tay back trang là mất sạch, phải gõ lại từ đầu."
          },
          {
            "id": 7,
            "title": "Dẫn dắt trải nghiệm một cách tự nhiên, tránh ép buộc user theo một kịch bản cứng nhắc.",
            "desc": "",
            "why": "Không đáp ứng chuẩn yêu cầu 'Dẫn dắt trải nghiệm một cách tự nhiên, tránh ép buộc user theo một kịch bản cứng nhắc.' sẽ làm gián đoạn luồng tư duy tự nhiên của user, gây bối rối và làm tăng tỷ lệ bỏ dở tính năng.",
            "how": [
              "Thiết kế hiển thị trực quan và dễ tiếp cận cho: dẫn dắt trải nghiệm một cách tự nhiên, tránh ép buộc user theo một kịch bản cứng nhắc..",
              "Cung cấp tín hiệu phản hồi ngay tức thì để user nhận biết rõ kết quả thao tác.",
              "Đơn giản hóa số bước thực hiện và loại bỏ mọi rào cản thao tác thừa thãi."
            ],
            "do": "Giao diện xử lý rõ ràng yêu cầu: 'Dẫn dắt trải nghiệm một cách tự nhiên, tránh ép buộc user theo một kịch bản cứng nhắc.', phản hồi tức thì và hiển thị chỉ dẫn dễ hiểu.",
            "dont": "Thực hiện qua loa tiêu chí 'Dẫn dắt trải nghiệm một cách tự nhiên, tránh ép buộc user theo một kịch bản cứng nhắc.', để giao diện hoạt động khó hiểu hoặc thiếu phản hồi cần thiết."
          },
          {
            "id": 8,
            "title": "Cung cấp quyền tắt/bật các đề xuất tự động từ hệ thống.",
            "desc": "",
            "why": "Gõ xong cả form dài mà lỡ tay đóng tab bị mất trắng dữ liệu sẽ khiến user ức chế tột độ và có thể bỏ rơi app ngay lập tức.",
            "how": [
              "Thao tác thiết kế cụ thể: Cung cấp quyền tắt/bật các đề xuất tự động từ hệ thống..",
              "Tự động lưu nháp (Auto-save) sau mỗi 2 giây ngừng gõ và lưu vào local storage trình duyệt.",
              "Phục hồi nguyên vẹn các trường đã nhập khi user lỡ tay reload trang hoặc bị rớt mạng."
            ],
            "do": "Mỗi khi user dừng gõ bài viết, góc màn hình hiện chữ mờ: 'Đã lưu nháp tự động lúc 14:02'.",
            "dont": "User điền form thanh toán 20 ô, lỡ tay bấm quẹt ngón tay back trang là mất sạch, phải gõ lại từ đầu."
          }
        ]
      },
      {
        "id": 8,
        "name": "Reduce memory load",
        "criteria": [
          {
            "id": 1,
            "title": "Hiển thị sẵn các tính năng then chốt trên thanh menu thay vì giấu sâu bên trong.",
            "desc": "",
            "why": "Cấu trúc menu lộn xộn hoặc đặt ở vị trí lạ đời làm user bị lạc, không biết mình đang ở đâu và phải thoát ra ngoài bằng cách nào.",
            "how": [
              "Thao tác thiết kế cụ thể: Hiển thị sẵn các tính năng then chốt trên thanh menu thay vì giấu sâu bên trong..",
              "Đặt thanh điều hướng chính ở vị trí quen thuộc (thanh ngang trên đỉnh hoặc thanh dock dưới đáy app).",
              "Gắn thanh breadcrumbs cho các trang sâu từ 2 cấp trở lên để user click nhảy ngược về trang cha tức thì."
            ],
            "do": "Vào mục 'Cài đặt » Tài khoản » Đổi mật khẩu', thanh breadcrumbs cho phép bấm thẳng vào 'Tài khoản' để quay lại.",
            "dont": "Vào sâu 3 tầng menu con nhưng thanh sidebar không sáng mục nào, không có nút back, user phải bấm reload trang chủ."
          },
          {
            "id": 2,
            "title": "Hiển thị tooltip giải thích nhanh khi hover qua các nút chức năng.",
            "desc": "",
            "why": "Nút bấm không đổi màu khi rê chuột hoặc không có hiệu ứng nhấn chìm làm user phân vân không biết nút có ăn lệnh hay không.",
            "how": [
              "Thao tác thiết kế cụ thể: Hiển thị tooltip giải thích nhanh khi hover qua các nút chức năng..",
              "Khai báo rõ 5 trạng thái cho mọi nút: Default, Hover (sáng lên), Active (nhấn chìm), Focus (viền sáng), Disabled (mờ).",
              "Nút CTA chính (Primary) phải có màu sắc tương phản nổi bật nhất màn hình để dẫn dắt hành động."
            ],
            "do": "Nút 'Đăng ký ngay' đổi màu đậm hơn khi rê chuột và lún nhẹ xuống 1px khi nhấn phím, tạo cảm giác bấm cơ học rất thật.",
            "dont": "Nút bấm trơ như một bức ảnh vẽ, rê chuột hay bấm vào không hề có bất kỳ phản hồi đổi màu nào."
          },
          {
            "id": 3,
            "title": "Không bắt user ghi nhớ thông tin giữa các màn hình (ví dụ: tự động copy địa chỉ giao hàng sang địa chỉ thanh toán).",
            "desc": "",
            "why": "Gõ xong cả form dài mà lỡ tay đóng tab bị mất trắng dữ liệu sẽ khiến user ức chế tột độ và có thể bỏ rơi app ngay lập tức.",
            "how": [
              "Thao tác thiết kế cụ thể: Không bắt user ghi nhớ thông tin giữa các màn hình (ví dụ: tự động copy địa chỉ giao hàng sang địa chỉ thanh toán)..",
              "Tự động lưu nháp (Auto-save) sau mỗi 2 giây ngừng gõ và lưu vào local storage trình duyệt.",
              "Phục hồi nguyên vẹn các trường đã nhập khi user lỡ tay reload trang hoặc bị rớt mạng."
            ],
            "do": "Mỗi khi user dừng gõ bài viết, góc màn hình hiện chữ mờ: 'Đã lưu nháp tự động lúc 14:02'.",
            "dont": "User điền form thanh toán 20 ô, lỡ tay bấm quẹt ngón tay back trang là mất sạch, phải gõ lại từ đầu."
          },
          {
            "id": 4,
            "title": "Cung cấp breadcrumbs hoặc sơ đồ hướng dẫn cho các quy trình nghiệp vụ phức tạp.",
            "desc": "",
            "why": "Cấu trúc menu lộn xộn hoặc đặt ở vị trí lạ đời làm user bị lạc, không biết mình đang ở đâu và phải thoát ra ngoài bằng cách nào.",
            "how": [
              "Thao tác thiết kế cụ thể: Cung cấp breadcrumbs hoặc sơ đồ hướng dẫn cho các quy trình nghiệp vụ phức tạp..",
              "Đặt thanh điều hướng chính ở vị trí quen thuộc (thanh ngang trên đỉnh hoặc thanh dock dưới đáy app).",
              "Gắn thanh breadcrumbs cho các trang sâu từ 2 cấp trở lên để user click nhảy ngược về trang cha tức thì."
            ],
            "do": "Vào mục 'Cài đặt » Tài khoản » Đổi mật khẩu', thanh breadcrumbs cho phép bấm thẳng vào 'Tài khoản' để quay lại.",
            "dont": "Vào sâu 3 tầng menu con nhưng thanh sidebar không sáng mục nào, không có nút back, user phải bấm reload trang chủ."
          },
          {
            "id": 5,
            "title": "Giữ label trường nhập luôn hiển thị (tránh dùng placeholder thay thế cho label).",
            "desc": "",
            "why": "Không đánh dấu trường bắt buộc khiến user điền thiếu rồi bị chặn submit, gây mất thời gian và ức chế tâm lý.",
            "how": [
              "Thao tác thiết kế cụ thể: Giữ label trường nhập luôn hiển thị (tránh dùng placeholder thay thế cho label)..",
              "Gắn dấu sao đỏ (*) rõ ràng ở nhãn các ô bắt buộc, hoặc ghi nhãn '(Không bắt buộc)' ở ô phụ.",
              "Dùng placeholder làm ví dụ minh họa cách điền chứ không thay thế cho nhãn trường (label)."
            ],
            "do": "Nhãn: 'Email công ty *', placeholder: 'Ví dụ: hotro@congty.vn' - gõ sai định dạng báo đỏ ngay dưới chân ô.",
            "dont": "Ẩn hết label, chỉ để placeholder, khi gõ chữ vào thì biến mất không nhớ ô đó đang hỏi ngày sinh hay ngày cấp."
          },
          {
            "id": 6,
            "title": "Lưu lịch sử tìm kiếm và thông tin nhập liệu cũ để user truy cập nhanh khi cần.",
            "desc": "",
            "why": "Tìm kiếm không ra kết quả mà quăng ra màn hình trắng trơn làm user tưởng app không có hàng và bỏ sang sàn khác mua.",
            "how": [
              "Thao tác thiết kế cụ thể: Lưu lịch sử tìm kiếm và thông tin nhập liệu cũ để user truy cập nhanh khi cần..",
              "Khi không có kết quả, gợi ý các từ khóa gần đúng hoặc hiển thị danh mục sản phẩm phổ biến.",
              "Hỗ trợ tìm kiếm chịu lỗi chính tả (ví dụ: gõ 'sámung' vẫn tìm được 'Samsung')."
            ],
            "do": "Hiện thông báo: 'Không tìm thấy áo sơ mi caro đỏ. Bạn thử xem các mẫu áo sơ mi khác bên dưới nhé!' kèm 4 gợi ý.",
            "dont": "Màn hình trắng xóa kèm chữ đỏ cộc lốc '0 items found' và không có bất kỳ nút nào để quay lại."
          },
          {
            "id": 7,
            "title": "Cung cấp hướng dẫn từng bước rõ ràng cho các luồng nghiệp vụ khó.",
            "desc": "",
            "why": "Gặp sự cố thanh toán hay kẹt quy trình mà không có chỗ hỏi đáp sẽ biến người dùng thành khách hàng giận dữ đòi xóa app.",
            "how": [
              "Thao tác thiết kế cụ thể: Cung cấp hướng dẫn từng bước rõ ràng cho các luồng nghiệp vụ khó..",
              "Đặt icon dấu hỏi (?) hoặc nút Trợ giúp ngay tại chỗ user đang gặp khúc mắc.",
              "Mở tài liệu hướng dẫn dạng slide panel bên phải để user vừa đọc vừa thao tác tiếp."
            ],
            "do": "Cạnh ô 'Mã số thuế doanh nghiệp' có icon '?' nhỏ, bấm vào hiện ví dụ hóa đơn thực tế chỉ rõ chỗ lấy mã.",
            "dont": "Bấm nút Trợ giúp là trang web nhảy sang một website tài liệu hoàn toàn khác, làm mất sạch form đang nhập dở."
          },
          {
            "id": 8,
            "title": "Cho phép dễ dàng truy cập lịch sử hoạt động gần đây của user.",
            "desc": "",
            "why": "Mỗi lần mở app đều bắt user tìm kiếm lại từ đầu các mục quen thuộc làm tốn thời gian và giảm độ gắn kết với sản phẩm.",
            "how": [
              "Thao tác thiết kế cụ thể: Cho phép dễ dàng truy cập lịch sử hoạt động gần đây của user..",
              "Hiển thị danh sách 3-5 tác vụ hoặc tài liệu mở gần đây nhất ngay trên Dashboard trang chủ.",
              "Cho phép gắn sao (Favorite/Bookmark) các báo cáo hay dùng để truy cập nhanh bằng 1 click."
            ],
            "do": "Trang chủ hiển thị mục 'Mở gần đây': hiện sẵn 3 dự án user vừa chỉnh sửa chiều hôm qua.",
            "dont": "Mỗi sáng vào làm việc đều phải bấm qua 5 tầng menu con để tìm lại đúng file bảng tính hôm qua đang làm dở."
          },
          {
            "id": 9,
            "title": "Cung cấp nhật ký hoạt động (activity log) trực quan để user dễ tra cứu lại.",
            "desc": "",
            "why": "Không đáp ứng chuẩn yêu cầu 'Cung cấp nhật ký hoạt động (activity log) trực quan để user dễ tra cứu lại.' sẽ làm gián đoạn luồng tư duy tự nhiên của user, gây bối rối và làm tăng tỷ lệ bỏ dở tính năng.",
            "how": [
              "Thiết kế hiển thị trực quan và dễ tiếp cận cho: cung cấp nhật ký hoạt động (activity log) trực quan để user dễ tra cứu lại..",
              "Cung cấp tín hiệu phản hồi ngay tức thì để user nhận biết rõ kết quả thao tác.",
              "Đơn giản hóa số bước thực hiện và loại bỏ mọi rào cản thao tác thừa thãi."
            ],
            "do": "Giao diện xử lý rõ ràng yêu cầu: 'Cung cấp nhật ký hoạt động (activity log) trực quan để user dễ tra cứu lại.', phản hồi tức thì và hiển thị chỉ dẫn dễ hiểu.",
            "dont": "Thực hiện qua loa tiêu chí 'Cung cấp nhật ký hoạt động (activity log) trực quan để user dễ tra cứu lại.', để giao diện hoạt động khó hiểu hoặc thiếu phản hồi cần thiết."
          }
        ]
      }
    ]
  }
};
