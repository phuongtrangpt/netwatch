## 1.0.33
- Bộ cài tải từ web NetWatch tại mang.vietphuong.io.vn dùng địa chỉ HTTPS mới.
- Bản nâng cấp collector v7 chuyển router đang dùng mang.homephuongtrang.online sang địa chỉ mới, giữ mã dự án và khóa kết nối.

## 1.0.32
- Dùng logo chủ dự án cho biểu tượng và logo add-on Home Assistant.
- Đồng bộ logo trang đăng nhập, thanh bên và biểu tượng tab trình duyệt.
- Logo đăng nhập được tải công khai; dữ liệu và API vẫn yêu cầu xác thực.

## 1.0.31
- Tắt hoàn toàn hiệu ứng dây khi bật Chỉnh sơ đồ; tự bật lại khi Xong chỉnh sơ đồ.
- Khắc phục sơ đồ khựng khi mở/chỉnh sửa: tính đường dây tránh vật cản bằng Web Worker, không chặn giao diện.
- Gộp yêu cầu tính lại, hủy công việc cũ, giữ kết quả khi chỉ đổi màu hoặc nhận dữ liệu trạng thái mới.
- Chỉ dựng phần tử trong vùng nhìn; tái sử dụng cạnh và biểu tượng, giảm tần suất vẽ hiệu ứng dây vàng, tạm dừng khi kéo/phóng sơ đồ.
- Giữ nền tùy chọn, vị trí thiết bị, neo và góc dây đã lưu. Không cần cập nhật script router.

# 1.0.30

- Dây có kết nối chuyển sang vàng và chuyển động theo đường dây; trạng thái Offline/Chưa xác định vẫn có kiểu nét và ký hiệu riêng.
- Thêm Nền sơ đồ: Đen, Trắng, Xám và màu tùy chọn; lưu riêng trong trình duyệt, áp dụng mọi dự án tại cùng địa chỉ web. Mặc định nền đen.
- Nền tối tự đổi thẻ thiết bị, chữ, thước, đường canh và điều khiển để giữ tương phản; dây vàng có viền đậm trên nền sáng.
- Giữ vị trí thiết bị, đường đi, góc và neo; thay đổi màu không cần mở khóa sơ đồ hoặc nâng script router.

# 1.0.29

- Sơ đồ tương phản cao mặc định: nền trung tính, chữ/icon đậm, trạng thái có biểu tượng và kiểu nét riêng để không phụ thuộc phân biệt màu.
- Thêm thước ngang/dọc theo tọa độ sơ đồ, hít lưới 10 px và đường canh hàng/cạnh/tâm khi kéo; có tùy chọn bật/tắt và nút zoom 100%.
- Sửa Gỡ rối dây để bỏ góc cũ và tính lại đường đi, giữ vị trí thiết bị và neo đã đặt; ưu tiên tách dây, thêm lượt tối ưu thứ tự và tăng khoảng trống cho nhánh tự động.
- Chọn dây để hiện các góc thực tế, kéo góc và cập nhật đoạn kề vuông góc; thêm góc bằng nhấn đúp đúng vị trí trên dây; có danh sách chọn dây khi nhiều dây nằm sát nhau.
- Góc/neo vẫn cần Lưu đường dây; sơ đồ mặc định khóa, người xem không chỉnh được. Dây bị ràng buộc không thể tách được có cảnh báo để chỉnh tiếp.

# 1.0.28

- Sơ đồ dùng thẻ ngang nhỏ gọn 176×84 thay thẻ 210×170; icon nét đơn riêng cho router, switch, AP, camera, NVR, server, PC và máy in.
- Giữ tên/IP/trạng thái, chấm màu và dấu ghim; tên dài có tooltip và vẫn xem đầy đủ khi chọn thiết bị.
- Thu hẹp khoảng cách nhánh khi tự sắp xếp; giữ vị trí kéo tay và neo tương đối của sơ đồ cũ.
- Thêm Vừa khung và mở rộng mức thu nhỏ cho sơ đồ đông thiết bị; giữ chế độ khóa sơ đồ mặc định.

# 1.0.27

- Thêm lịch sử trạng thái 24 giờ/7 ngày, dải xanh/đỏ/xám, uptime trên thời gian có dữ liệu, độ phủ dữ liệu và tổng thời gian gián đoạn.
- Ghi nhận sự cố theo luồng dữ liệu router, link WAN, Internet WAN và ping thiết bị; giữ lịch sử qua khởi động lại, bắt đầu từ dữ liệu mới sau nâng cấp.
- Bảo trì có thời hạn cho dự án hoặc từng IP: 30 phút/1 giờ/4 giờ/24 giờ; tiếp tục thu thập, tạm ngừng cảnh báo, hủy cảnh báo chờ liên quan; hết hạn tự tiếp tục cảnh báo và báo sự cố còn tồn tại.
- Khi mất dữ liệu router, các đối tượng phụ thuộc chuyển chưa xác định, không gửi dồn cảnh báo thiết bị; không suy diễn lỗi kiểm tra ping thành mất Internet.
- Bộ thu thập MikroTik v7 gửi thêm RTT trung bình từ hai gói ping sẵn có; cần tải bản nâng cấp script giữ nguyên khóa trong Kết nối router. Chỉ cập nhật web chưa đủ có ping ms. NEC chưa có RTT/ping IP.

# 1.0.26

- Quy hoạch Cấu hình giám sát thành 5 nhóm: Giám sát mạng, Thông báo, Quản trị viên, Người xem và Hỗ trợ.
- Danh sách interface WAN thành bảng cuộn có tiêu đề cố định, tìm kiếm và lọc đã chọn; nút lưu nằm ngay dưới bảng.
- Bố cục máy tính có cột cảnh báo/chính sách riêng, Telegram chia hai khối; giao diện điện thoại cuộn bảng trong vùng riêng.
- Giữ bản nháp WAN khi dữ liệu tự làm mới mà cấu hình không đổi; giữ đầy đủ tính năng và phân quyền hiện có.

# 1.0.25

- Thêm chọn hãng MikroTik / NEC khi tạo dự án; dự án cũ giữ MikroTik.
- NEC IX2106: kết nối SNMP v2c chỉ đọc từ máy chủ, community mã hóa, kiểm tra kết nối và báo lỗi trên web.
- Thu thập tên, mô tả firmware, uptime SNMP, trạng thái interface và lưu lượng Counter64; WAN chọn thủ công, dùng chung nhật ký và cảnh báo link Telegram.
- NEC đang thử nghiệm, chưa kiểm thử trên IX2106 thật; chưa có ping IP, private MIB, DHCP/ARP, route hoặc quản lý tài khoản PPPoE. Xem docs/NEC.md.

# 1.0.24

- Bổ sung miễn trừ trách nhiệm và lưu ý sử dụng tại đăng nhập, Thông tin trang, tài liệu và trang công khai /disclaimer; có thể đọc trước khi đăng nhập.
- Nêu rõ phần mềm theo hiện trạng, rủi ro vận hành/cảnh báo/dữ liệu, yêu cầu sao lưu/thử nghiệm và giới hạn trách nhiệm trong phạm vi pháp luật cho phép.

# 1.0.23

- Thêm tiến trình tải cập nhật Windows theo phần trăm và dung lượng thực; vòng xoay và các bước kiểm tra, sao lưu/cài đặt, khởi động lại.
- Hiện trạng thái ngay khi bấm cập nhật, tiếp tục hiển thị trong khi mất kết nối để khởi động lại và tự tải lại trang khi bản mới sẵn sàng.
- Poll trạng thái qua API gọn, không gọi GitHub để đọc tiến trình.

# 1.0.22

- Thêm xóa dự án cho quản trị viên, hiển thị tên dự án và yêu cầu mật khẩu tài khoản quản trị đang đăng nhập để xác nhận.
- Xóa dữ liệu theo dự án trong một giao dịch, thu hồi khóa kết nối và dọn hàng đợi Telegram; giữ dữ liệu dự án khác và dự án mặc định Mạng chính.

# 1.0.20

- Kiểm tra phiên bản ưu tiên manifest đi kèm bản phát hành, giảm phụ thuộc vào giới hạn GitHub API; vẫn xác minh URL, dung lượng và SHA-256 gói Windows.
- Cache phiên bản 5 phút và lỗi kiểm tra 1 phút để tránh gọi GitHub liên tục khi bị giới hạn.

# 1.0.19

- Sửa Invalid origin khi thêm/sửa dự án hoặc lưu cấu hình qua HTTPS/reverse proxy: dùng kết quả xác thực origin của server, tiếp tục chặn yêu cầu khác nguồn.

- Nâng tối đa 100 IP theo dõi và 32 switch ảo mỗi dự án; tăng giới hạn lưu vị trí, đường dây và điểm neo tương ứng.
- Collector v6 ping được toàn bộ 100 IP; nâng cấp script router một lần bằng file tải ở mục Sơ đồ, giữ nguyên khóa kết nối.
- Đồng bộ giới hạn giao diện, API lưu sơ đồ và API nhận kết quả ping; giữ sơ đồ hiện có.

# 1.0.17

- Đổi mật khẩu quản trị ngay trên web; xác nhận mật khẩu hiện tại, thu hồi phiên cũ, giữ khóa router và mã hóa Telegram.
- Thêm tài khoản quản trị toàn quyền, bật/tắt, đặt lại mật khẩu và xóa tài khoản bổ sung; giữ admin mặc định và không cho tự xóa/tắt tài khoản đang dùng.
- Thêm Thông tin trang, kiểm tra phiên bản khi quản trị viên đăng nhập và popup báo bản mới; có thể hoãn và kiểm tra thủ công.
- Windows portable cập nhật từ web: kiểm tra SHA-256, sao lưu sau khi dừng ứng dụng, thay bản mới, kiểm tra khởi động và phục hồi bản cũ/dữ liệu nếu lỗi.
- Home Assistant/Docker hiển thị phiên bản và hướng dẫn cập nhật theo môi trường; không tự thay container đang chạy.

# 1.0.15

- Không vẽ nhánh cổng rỗng trên sơ đồ: loại các đoạn ether1/ether2 bị thừa khi PPPoE chưa có ánh xạ cổng vật lý.
- Giữ nguyên hai nhánh WAN, nhánh LAN có thiết bị phía sau và vị trí biểu tượng đã lưu. Chỉ thay đổi hiển thị sơ đồ, không đổi cấu hình router.

# 1.0.14

- Thống nhất tiêu đề Telegram có tên dự án cho cảnh báo WAN/thiết bị/router, tin phục hồi và nhắc lại.
- Lấy tên từ dự án đã lưu thay vì bảng router không có trường tên; áp dụng cho cả kênh tổng, nhóm và tin gửi lại từ hàng đợi.

# 1.0.13

- Bỏ nhánh cổng vật lý dùng làm đường truyền PPPoE khỏi phần nhánh LAN, hỗ trợ cả PPPoE qua VLAN và khi danh sách WAN chưa đồng bộ.
- Hiển thị phiên bản gói đang chạy trên thanh đầu trang, chân trang và trang đăng nhập; dùng số phiên bản từ gói ứng dụng.

# 1.0.12

- Thêm tùy chọn nhắc WAN một lần, mỗi 30 phút hoặc mỗi giờ tại Cấu hình giám sát; cấu hình riêng theo dự án.
- Nhắc cho WAN còn mất Link/Internet khi dữ liệu mới xác nhận sự cố; tự dừng khi phục hồi hoặc bỏ WAN khỏi danh sách. Không gửi nhắc dựa trên dữ liệu đã cũ.
- Lưu mốc nhắc để không mất chu kỳ sau khi khởi động lại. Mặc định giữ chế độ một lần cho các cài đặt cũ.

# 1.0.11

- Sơ đồ mặc định khóa: chỉ bật kéo thả, thêm/xóa/sửa thiết bị, ghim, ping, tự sắp xếp và chỉnh dây sau khi bấm Chỉnh sơ đồ. Xong chỉnh sơ đồ khóa lại; đổi dự án cũng khóa lại.
- Gửi cảnh báo Telegram khi interface WAN mất/phục hồi Link, kể cả một WAN hoặc collector chưa gửi ping WAN; các sự kiện cổng LAN không gửi dưới dạng WAN.
- Sửa xác nhận ping Internet: chỉ báo mất sau hai lần thất bại liên tiếp, không báo phục hồi ở lần thất bại đầu và không lặp cảnh báo mất khi WAN vẫn offline.
- Lưu hàng đợi Telegram riêng từng Chat ID, thử lại khi gửi lỗi và sau khởi động lại, tối đa 24 giờ; ghi nhận gửi lỗi trong nhật ký.

# 1.0.10

- Thống nhất giao diện và hướng dẫn cho MikroTik và máy chủ NetWatch; model chỉ xuất hiện trong phần chọn thiết bị khi thêm/sửa dự án.
- Thêm hướng dẫn kiểm tra fetch/scheduler, bật trong device-mode và xác nhận vật lý trước khi cài collector.
- Mở rộng lựa chọn model và tách lựa chọn model khỏi mục đích giám sát.

# 1.0.9

- Sửa trang trắng sau đăng nhập trên Windows: phục vụ JavaScript/CSS đúng với dấu phân cách đường dẫn của hệ điều hành.
- Kiểm tra gói Windows bằng đăng nhập thật và tải các tài nguyên giao diện sau đăng nhập.
- Bổ sung hướng dẫn cập nhật Windows giữ nguyên dữ liệu.

# 1.0.7

- Thêm tên hiển thị quản trị viên có thể chỉnh sửa riêng cho từng bản cài; không đổi tài khoản đăng nhập hoặc mật khẩu.

# 1.0.6

- Thêm bật/tắt cảnh báo Telegram cho từng IP được thêm vào sơ đồ; chọn gửi một lần, nhắc mỗi 30 phút hoặc mỗi giờ khi chưa phục hồi.
- Xác nhận thiết bị offline sau hai chu kỳ ping thất bại liên tiếp; gửi tin phục hồi khi ping thông trở lại.
- Dùng một bot chung: Admin nhận cảnh báo tổng mọi dự án; mỗi dự án có thể gửi bản tin riêng vào nhóm Telegram của chính dự án đó.
- Gửi bản tin tổng hợp hằng ngày cho Admin, gồm trạng thái dự án và sự cố trong 24 giờ; mặc định 08:00 giờ Việt Nam, có thể đổi giờ hoặc tắt.
- Giữ cấu hình Telegram 1.0.5 hoạt động cho tới khi Admin lưu cấu hình bot dùng chung mới.

# 1.0.5

- Chọn interface cho từng line WAN; từ hai line trở lên, kiểm tra Internet riêng bằng ping 8.8.8.8 qua interface đã chọn.
- Hiển thị riêng trạng thái Link và Internet; xác nhận mất line sau hai chu kỳ ping liên tiếp thất bại.
- Cảnh báo Telegram theo từng dự án khi WAN mất/phục hồi Internet hoặc router ngừng/gửi dữ liệu trở lại.
- Lưu Bot Token đã mã hóa trong `/data`; Viewer không truy cập hoặc thay đổi cấu hình Telegram.
- Bộ cài và nâng cấp collector v5 giữ nguyên khóa, không thay đổi cấu hình mạng trên MikroTik.

# 1.0.4

- Chuyển Docker base sang Node.js 22 LTS Alpine để hỗ trợ an toàn ba kiến trúc, gồm ARMv7.
- Image Docker hỗ trợ x86-64, ARM64 và ARMv7; dùng được trên Windows/macOS Docker Desktop và Linux Docker Engine.
- Thêm gói Windows 10/11 x64 portable có sẵn Node.js, mật khẩu Admin nhập kín và dữ liệu giữ trong thư mục riêng.
- GitHub Actions kiểm tra gói Windows, build đa kiến trúc và đính kèm ZIP vào GitHub Release.

# 1.0.3

- Sửa đăng nhập điện thoại và proxy: xác thực Origin hỗ trợ yêu cầu same-origin hợp lệ mà không tắt CSRF.
- Quản lý nhiều tài khoản Viewer; phân quyền độc lập cho từng dự án và từng chức năng, kiểm tra ở API.
- Banner hỗ trợ kỹ thuật do Admin tự cấu hình (tên, số điện thoại, Facebook, nội dung, vị trí và đối tượng hiển thị).
- Làm mới giao diện đăng nhập, bổ sung chân trang liên hệ, thông báo sử dụng miễn phí và tối ưu màn hình nhỏ.
- Giữ dữ liệu NetWatch cũ trong /data; tự chuyển tài khoản Viewer 1.0.2 sang định dạng mới.

# 1.0.2

- Thêm một tài khoản chỉ xem, do quản trị viên tạo/đổi mật khẩu/bật tắt trên web.
- Chặn quyền ghi tại API; tài khoản xem không nhận bộ cài hoặc khóa router.
- Giữ đăng nhập quản trị và dữ liệu cũ; lưu cấu hình viewer riêng trong /data.
- Sửa nút thêm IP/switch ảo khi truy cập trang qua HTTP.
- Build ARM64 trên runner ARM64 thật, ARMv7 qua QEMU.

# 1.0.1

- Sửa bộ cài HTTP: không truyền tùy chọn chỉ dành cho HTTPS.
- Giữ kiểm tra chứng chỉ với HTTPS, kể cả khi nâng cấp script.
- Hiển thị lỗi gửi dữ liệu gốc và sửa lệnh thoát khi collector chạy trùng.

# 1.0.0

- Đóng gói NetWatch cho HAOS và máy chủ.
- Lưu dữ liệu SQLite cục bộ trong /data.
- Giữ sơ đồ thủ công, neo, điểm uốn, switch ảo và nhiều dự án.
- GitHub Actions build image ARM64/ARMv7 và kiểm tra khởi động qua QEMU.
