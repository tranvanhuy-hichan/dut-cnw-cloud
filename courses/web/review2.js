/* Công nghệ web: bộ ôn tập MVC (Servlet/JSP và PHP), id 401+. */
(function () {
  window.TOPICS = window.TOPICS.concat([{
    k: 'mvc', t: 'Mô hình MVC (Servlet/JSP & PHP)',
    note: [
      'MVC chia ứng dụng thành 3 phần: Model (dữ liệu + nghiệp vụ, truy cập CSDL), View (giao diện hiển thị), Controller (nhận request, điều phối giữa Model và View). Mục đích: tách biệt trách nhiệm, dễ bảo trì, dễ kiểm thử, nhiều View dùng chung một Model.',
      'Java web: Controller = Servlet; View = JSP (dùng EL/JSTL, không viết logic); Model = JavaBean + lớp DAO (JDBC). Luồng: request → Servlet → DAO/Bean → request.setAttribute() → RequestDispatcher.forward() → JSP.',
      'Dùng forward (không dùng redirect) để View đọc được dữ liệu Controller gán vào request. Sau thao tác ghi dữ liệu (POST) nên redirect (Post/Redirect/Get).',
      'PHP: thường có front controller (index.php) đọc tham số/URL (vd index.php?controller=product&action=list), nạp lớp Controller, gọi phương thức action; Controller gọi Model (PDO/mysqli) rồi require file View (.php/.html) với dữ liệu truyền qua biến.',
      'Cấu trúc thư mục PHP điển hình: models/, views/, controllers/, index.php (+ .htaccess để URL đẹp). Java: model/, dao/, controller/ (servlet), WEB-INF/views/*.jsp.',
      'Đặt JSP trong WEB-INF để người dùng không truy cập trực tiếp được, buộc phải đi qua Controller. Không nên đặt SQL hay echo HTML trong Controller/Model.'
    ]
  }]);

  const N = [
    ['mvc', 'MVC là viết tắt của?', ['Model – View – Controller', 'Module – View – Class', 'Model – Value – Control', 'Main – View – Controller'], [0], 'Mẫu kiến trúc chia ứng dụng thành 3 thành phần Model, View, Controller.'],
    ['mvc', 'Trong MVC, thành phần nào chịu trách nhiệm truy cập và xử lý dữ liệu, nghiệp vụ?', ['Model', 'View', 'Controller', 'Router'], [0], 'Model chứa dữ liệu, luật nghiệp vụ và làm việc với CSDL.'],
    ['mvc', 'Trong MVC, thành phần nào chỉ lo hiển thị giao diện cho người dùng?', ['View', 'Model', 'Controller', 'DAO'], [0], 'View không nên chứa nghiệp vụ hay truy vấn CSDL.'],
    ['mvc', 'Trong MVC, thành phần nào nhận yêu cầu của người dùng và điều phối giữa Model và View?', ['Controller', 'View', 'Model', 'Template'], [0], 'Controller nhận request, gọi Model xử lý, chọn View để trả về.'],
    ['mvc', 'Lợi ích chính của MVC là gì? (Chọn 2 đáp án đúng)', ['Tách biệt giao diện và nghiệp vụ, dễ bảo trì', 'Nhiều giao diện có thể dùng chung một Model', 'Làm ứng dụng luôn chạy nhanh hơn gấp đôi', 'Không cần viết Controller'], [0, 1], 'MVC giúp chia việc, tái sử dụng và kiểm thử dễ hơn; không đảm bảo tăng tốc.'],
    ['mvc', 'Trong ứng dụng Java web theo MVC, thường dùng công nghệ nào cho Controller, View, Model?', ['Servlet – JSP – JavaBean/DAO', 'JSP – Servlet – CSS', 'JavaBean – JSP – Servlet', 'HTML – CSS – JavaScript'], [0], 'Servlet điều khiển, JSP hiển thị, JavaBean/DAO là Model.'],
    ['mvc', 'Servlet Controller muốn truyền danh sách sản phẩm sang JSP để hiển thị thì làm thế nào?', ['request.setAttribute("list", list) rồi forward sang JSP', 'response.sendRedirect("view.jsp") rồi dùng request.getAttribute', 'Ghi list vào file rồi JSP đọc', 'Gọi trực tiếp phương thức doGet của JSP'], [0], 'forward dùng chung request nên JSP đọc được attribute bằng EL ${list}.'],
    ['mvc', 'Vì sao Controller dùng forward (thay vì sendRedirect) khi chuyển dữ liệu sang View?', ['Vì forward giữ nguyên request nên attribute không bị mất', 'Vì forward đổi URL trình duyệt', 'Vì sendRedirect không chạy được với JSP', 'Vì forward tạo session mới'], [0], 'sendRedirect tạo request mới nên attribute của request cũ mất.'],
    ['mvc', 'Đoạn mã Servlet sau thuộc vai trò nào?\nprotected void doGet(HttpServletRequest req, HttpServletResponse res) {\n req.setAttribute("ds", dao.getAll());\n req.getRequestDispatcher("/WEB-INF/list.jsp").forward(req, res);\n}', ['Controller', 'View', 'Model', 'Filter bảo mật'], [0], 'Nhận request, gọi DAO (Model), chuyển tới JSP (View) là việc của Controller.'],
    ['mvc', 'Lớp DAO (Data Access Object) trong MVC thuộc thành phần nào?', ['Model', 'View', 'Controller', 'Không thuộc thành phần nào'], [0], 'DAO đóng gói truy vấn CSDL và là một phần của tầng Model.'],
    ['mvc', 'Vì sao nên đặt các trang JSP trong thư mục WEB-INF?', ['Để người dùng không gõ URL truy cập trực tiếp, buộc phải qua Controller', 'Để JSP chạy nhanh hơn', 'Để JSP tự biên dịch lại', 'Vì Tomcat chỉ chạy JSP trong WEB-INF'], [0], 'Tài nguyên trong WEB-INF không được phục vụ trực tiếp cho client.'],
    ['mvc', 'Điều nào sau đây VI PHẠM nguyên tắc MVC?', ['Viết câu lệnh SQL và vòng lặp xử lý nghiệp vụ lớn ngay trong file View', 'Controller gọi Model lấy dữ liệu', 'View chỉ hiển thị dữ liệu được truyền vào', 'Model không biết gì về giao diện'], [0], 'View không nên chứa truy vấn CSDL hay nghiệp vụ.'],
    ['mvc', 'Người dùng gửi form đăng nhập. Trong MVC, ai kiểm tra tài khoản/mật khẩu với CSDL?', ['Model (do Controller gọi)', 'View trực tiếp', 'Trình duyệt', 'Tệp CSS'], [0], 'Controller nhận dữ liệu, giao Model (DAO) kiểm tra; Controller chọn View theo kết quả.'],
    ['mvc', 'Sau khi Controller xử lý thêm mới dữ liệu (POST) thành công, cách nào tốt để tránh gửi lại form khi F5?', ['sendRedirect sang trang danh sách (Post/Redirect/Get)', 'forward lại về trang form', 'Không làm gì', 'Gọi lại doPost()'], [0], 'Redirect khiến trình duyệt tải trang GET mới nên F5 không gửi lại POST.'],

    ['mvc', 'Trong MVC bằng PHP thuần, file index.php thường đóng vai trò gì?', ['Front controller: điểm vào duy nhất, điều hướng request tới controller/action phù hợp', 'Chỉ chứa CSS', 'Model lưu dữ liệu', 'File cấu hình máy chủ MySQL'], [0], 'Mọi request đi qua index.php rồi được định tuyến tới lớp Controller tương ứng.'],
    ['mvc', 'URL index.php?controller=product&action=list trong MVC PHP thường có nghĩa là?', ['Gọi phương thức list của ProductController', 'Mở file product.php?action', 'Truy vấn bảng list', 'Tải tệp tên list'], [0], 'Tham số controller và action được front controller dùng để nạp lớp và gọi phương thức.'],
    ['mvc', 'Trong PHP MVC, Controller lấy tham số action từ URL bằng?', ['$_GET["action"]', '$_SESSION["action"]', '$_FILES["action"]', '$_SERVER["action"]'], [0], 'Tham số trên URL (query string) nằm trong $_GET.'],
    ['mvc', 'Cấu trúc thư mục PHP MVC thường gặp là?', ['models/, views/, controllers/ và index.php', 'css/, js/, img/ duy nhất', 'servlet/, jsp/, web.xml', 'src/main/java và pom.xml'], [0], 'Mỗi thành phần MVC có một thư mục riêng.'],
    ['mvc', 'Controller PHP truyền dữ liệu cho View như thế nào (cách đơn giản)?', ['Gán vào biến rồi require file View, View dùng các biến đó (hoặc extract($data))', 'Gọi sendRedirect()', 'Gọi request.setAttribute()', 'Ghi dữ liệu vào cookie'], [0], 'File View được require trong phạm vi hàm của Controller nên dùng chung biến.'],
    ['mvc', 'Lệnh nào thường dùng trong Controller PHP để nạp file View hoặc Model?', ['require_once / include', 'import', 'using', 'load.css'], [0], 'require_once nạp file một lần; nếu thiếu file sẽ dừng chương trình.'],
    ['mvc', 'Đoạn mã PHP sau thuộc vai trò nào?\nclass ProductModel {\n function getAll() {\n  $r = $this->db->query("SELECT * FROM product");\n  return $r->fetchAll();\n }\n}', ['Model', 'View', 'Controller', 'Router'], [0], 'Lớp truy vấn CSDL và trả dữ liệu là Model.'],
    ['mvc', 'Đoạn mã PHP sau thuộc vai trò nào?\n<?php foreach ($products as $p): ?>\n <li><?= htmlspecialchars($p["name"]) ?></li>\n<?php endforeach; ?>', ['View', 'Model', 'Controller', 'Front controller'], [0], 'Chỉ duyệt và hiển thị dữ liệu được truyền vào là việc của View.'],
    ['mvc', 'Vì sao nên dùng htmlspecialchars() khi in dữ liệu người dùng ra View trong PHP?', ['Để chống XSS bằng cách escape ký tự HTML đặc biệt', 'Để mã hoá mật khẩu', 'Để tăng tốc truy vấn', 'Để kết nối MySQL'], [0], 'Tương đương c:out trong JSTL.'],
    ['mvc', 'Trong PHP MVC, nên dùng gì để truy vấn CSDL an toàn trong Model?', ['Prepared statement (PDO hoặc mysqli) với tham số ràng buộc', 'Ghép trực tiếp $_POST vào chuỗi SQL', 'Dùng $_REQUEST làm điều kiện', 'Dùng eval()'], [0], 'Prepared statement chống SQL Injection, giống PreparedStatement trong JDBC.'],
    ['mvc', 'Trong PHP MVC, phản hồi sau khi xử lý POST thành công thường dùng lệnh nào để chuyển trang?', ['header("Location: index.php?action=list"); exit;', 'forward("list")', 'response.sendRedirect()', 'redirect.jsp'], [0], 'header Location tạo redirect (giống sendRedirect); nên gọi exit ngay sau đó.'],
    ['mvc', 'File .htaccess trong ứng dụng PHP MVC thường dùng để?', ['Viết lại URL (rewrite) để mọi request đi qua index.php, tạo URL đẹp', 'Lưu mật khẩu người dùng', 'Khai báo lớp Model', 'Biên dịch PHP thành Java'], [0], 'Apache mod_rewrite chuyển /product/list thành index.php?controller=product&action=list.'],

    ['mvc', 'Điểm tương đồng giữa MVC của Servlet/JSP và của PHP là?', ['Đều có Controller nhận request, Model xử lý dữ liệu, View hiển thị', 'Đều dùng web.xml', 'Đều biên dịch thành servlet', 'Đều dùng JSTL'], [0], 'Tư tưởng giống nhau, chỉ khác công nghệ cài đặt.'],
    ['mvc', 'Ghép đúng với MVC: Servlet ↔ ?, JSP ↔ ?, JavaBean/DAO ↔ ?', ['Controller, View, Model', 'View, Controller, Model', 'Model, View, Controller', 'Controller, Model, View'], [0], 'Servlet là Controller, JSP là View, JavaBean/DAO là Model.'],
    ['mvc', 'Khác biệt về cách chuyển dữ liệu sang View: Java dùng request.setAttribute + forward, còn PHP thường?', ['Dùng biến PHP và require file View (hoặc session/redirect kèm tham số)', 'Dùng web.xml', 'Dùng ServletContext', 'Dùng JSTL c:set'], [0], 'PHP không có RequestDispatcher; View là file được nạp trực tiếp.'],
    ['mvc', 'Mẫu Front Controller là gì?', ['Một điểm vào duy nhất xử lý mọi request rồi phân phối tới các controller con', 'Mỗi trang có một controller riêng không liên quan', 'Mẫu chỉ có ở PHP', 'Một cách thiết kế CSS'], [0], 'Servlet điều phối (DispatcherServlet) hoặc index.php là ví dụ.'],
    ['mvc', 'Khi thêm một giao diện mới (ví dụ bản mobile) mà vẫn dùng chung nghiệp vụ, MVC cho phép?', ['Viết thêm View mới, giữ nguyên Model', 'Viết lại toàn bộ Model', 'Sửa CSDL', 'Không thể làm được'], [0], 'Đây là lợi ích của việc tách View khỏi Model.']
  ];
  const K = 'abcdef', start = 401;
  window.REVIEW_Q = window.REVIEW_Q || [];
  N.forEach(([topic, q, opts, ans, ex], i) => {
    window.REVIEW_Q.push({ id: start + i, q, ex, opts: opts.map((t, j) => ({ k: K[j], t })), ans: ans.map(j => K[j]), multi: ans.length > 1, topic, rv: 1 });
  });
})();
