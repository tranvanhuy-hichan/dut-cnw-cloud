/* Công nghệ web: mẹo nhớ nhanh & bẫy hay gặp khi đi thi (dựa trên tóm tắt kiến thức của từng chủ đề). */
window.TIPS = [
 { k: 'cs', items: [
  { t: 'Cổng mặc định', d: 'HTTP 80, HTTPS 443.' },
  { t: 'GET vs POST', d: 'GET: tham số hiện trên URL, dùng lấy dữ liệu. POST: gửi trong body, không hiện trên URL.', trap: 'Câu hỏi "gửi mật khẩu/dữ liệu nhạy cảm" → POST.' },
  { t: 'Mã trạng thái', d: '200 OK · 301/302 chuyển hướng · 404 không tìm thấy · 500 lỗi server.' },
  { t: 'Stateless', d: 'HTTP không nhớ người dùng → dùng Session/Cookie. 3 lớp Client/Server: Presentation – Application Logic – Data Management.' }
 ]},
 { k: 'ht', items: [
  { t: 'Radio vs Checkbox', d: 'Radio cùng thuộc tính name → chỉ chọn được 1; checkbox chọn nhiều.' },
  { t: 'Độ ưu tiên CSS', d: 'inline > #id > .class > thẻ. 3 cách nhúng: inline, <style>, <link rel="stylesheet">.' },
  { t: 'Box model', d: 'Từ trong ra ngoài: content → padding → border → margin.' },
  { t: 'position', d: 'static (mặc định), relative, absolute, fixed.' }
 ]},
 { k: 'js', items: [
  { t: '== và ===', d: '== chuyển kiểu rồi so ("5" == 5 → true); === so cả kiểu ("5" === 5 → false).', trap: 'Đọc kỹ đang là 2 hay 3 dấu bằng.' },
  { t: 'switch thiếu break', d: 'Không có break thì chạy tiếp (fall-through) sang case kế tiếp. Khi dò kết quả, chạy tới khi gặp break.' },
  { t: 'Sự kiện', d: 'onload (tải xong trang) · onblur (mất focus) · onfocus · onchange · onsubmit · onclick · onmouseover.' },
  { t: 'Mảng', d: 'push/pop thêm-bớt ở cuối; shift lấy đầu; join (mảng→chuỗi); split (chuỗi→mảng).' }
 ]},
 { k: 'ph', items: [
  { t: 'Biến PHP', d: 'Bắt đầu bằng $, không khai báo kiểu. Dấu nối chuỗi là dấu chấm (.), không phải +.' },
  { t: 'Nháy kép vs nháy đơn', d: '"…" nội suy biến ("$a" ra giá trị), \'…\' giữ nguyên chữ $a.', trap: 'Câu hỏi dò output: nhìn kiểu nháy trước!' },
  { t: 'explode vs implode', d: 'explode: chuỗi → mảng. implode: mảng → chuỗi.' },
  { t: 'require vs include', d: 'require thiếu file → lỗi và dừng. include thiếu file → chỉ cảnh báo, chạy tiếp.' },
  { t: 'Chú thích PHP', d: 'Có đủ 3 kiểu: //, #, /* */ — nếu có đáp án "tất cả đều đúng" thì đó là đáp án.' }
 ]},
 { k: 'db', items: [
  { t: '$_GET / $_POST', d: '$_GET lấy từ URL, $_POST từ body, $_REQUEST gộp cả hai. Kiểm tra bằng isset()/empty().' },
  { t: 'session_start()', d: 'Phải gọi trước mọi output. Session lưu trên SERVER, cookie lưu ở TRÌNH DUYỆT.' },
  { t: 'header("Location")', d: 'Chuyển hướng, cũng phải gọi trước khi có output.' },
  { t: 'Chuỗi hàm MySQL', d: 'mysqli_connect → mysqli_query → mysqli_fetch_assoc/array → mysqli_close.' },
  { t: 'Upload file', d: 'Form phải có enctype="multipart/form-data", method POST; đọc bằng $_FILES. Chống SQL injection: prepared statement.' }
 ]},
 { k: 'jsp', items: [
  { t: 'Bảng thẻ JSP — dễ nhầm nhất', d: '<% %> scriptlet · <%= %> xuất giá trị (KHÔNG có dấu ;) · <%-- --%> chú thích · <%! %> khai báo toàn trang · <%@ page %> chỉ dẫn.', trap: '<%= x; %> là sai vì thừa dấu chấm phẩy.' },
  { t: 'include vs jsp:include', d: '<%@ include file %> chèn MÃ NGUỒN lúc dịch (như #include của C). <jsp:include> chèn KẾT QUẢ kết xuất lúc chạy.' },
  { t: 'forward vs sendRedirect', d: 'jsp:forward chuyển tiếp và mang theo dữ liệu request. response.sendRedirect chỉ gọi trang mới, không mang tham số.' },
  { t: 'Đối tượng mặc định', d: 'out, request (getParameter), session, response, exception (chỉ có ở trang errorPage).' },
  { t: 'JSP vs Servlet', d: 'JSP là đối thủ ASP của Microsoft; JSP không cần tự biên dịch, server dịch thành servlet.' }
 ]},
 { k: 'jdbc', items: [
  { t: 'Thứ tự JDBC', d: 'Class.forName → DriverManager.getConnection → createStatement → executeQuery (ResultSet) / executeUpdate (số dòng).', trap: 'SELECT dùng executeQuery; INSERT/UPDATE/DELETE dùng executeUpdate.' },
  { t: '4 kiểu driver', d: '1 cầu nối ODBC · 2 driver đặc thù CSDL (nhanh hơn 1) · 3 qua middleware (có thể chậm) · 4 thuần Java, nối thẳng CSDL ở xa.' },
  { t: 'Chuỗi kết nối ODBC', d: 'jdbc:odbc:<tên CSDL>, driver sun.jdbc.odbc.JdbcOdbcDriver.' },
  { t: 'Connection Pool', d: 'Mở sẵn kết nối, dùng xong TRẢ LẠI (release) chứ không đóng. Web server hỗ trợ sẵn gọi là Data Source.' },
  { t: 'Jrun', d: 'Cổng 8100 = web thường; 8000 = quản trị (Management Console). Cần cài JDK trước. Log ở [Jrun_Home]\\logs.' }
 ]},
 { k: 'mvc', items: [
  { t: 'Ba chữ cái', d: 'Model = dữ liệu + CSDL; View = giao diện; Controller = điều phối request.', trap: 'Mọi thao tác CSDL (xem/thêm/sửa/xoá) nằm ở Model, không nằm ở Controller hay View.' },
  { t: 'Ví dụ đầu đĩa – TV – remote', d: 'Đầu máy = Model; màn hình = View; điều khiển từ xa = Controller.' },
  { t: 'Phụ thuộc', d: 'Controller phụ thuộc Model; View lệ thuộc interface của Model (đổi cài đặt bên trong Model thì View không bị ảnh hưởng).' },
  { t: 'MVC-EXAMPLE', d: 'Controller phân biệt chức năng bằng tham số "stid"; Entity (E_Student) mô phỏng đối tượng thực tế; template engine tách PHP khỏi HTML.' }
 ]},
 { k: '*', items: [
  { t: 'Câu dò output code', d: 'Chạy tay từng dòng, ghi giá trị biến ra giấy; chú ý nháy kép/đơn, ==/===, thiếu break, dấu ; thừa/thiếu.' },
  { t: 'Câu "KHÔNG / SAI"', d: 'Gạch chân từ phủ định trước khi đọc đáp án.' },
  { t: 'Đáp án "Tất cả đều đúng"', d: 'Kiểm tra từng phương án: nếu ≥2 phương án chắc chắn đúng thì thường chọn "tất cả".' }
 ]}
];
