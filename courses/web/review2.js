/* Công nghệ web: ôn tập mô hình MVC (id 401+). Nội dung CHỈ lấy từ tài liệu "Mô Hinh MVC-PHP". */
(function () {
  window.TOPICS = window.TOPICS.concat([{
    k: 'mvc', t: 'Mô hình MVC (PHP)',
    note: [
      'MVC chia công việc cho các phần khác nhau trong ứng dụng; mỗi phần chỉ làm việc của mình và trả kết quả. Lỗi ở phần nào sửa phần đó, giúp dễ sửa chữa, gỡ rối, bảo trì và phát triển. MVC dùng lần đầu trong Smalltalk, sau phổ biến trong Java và hiện rất phổ biến trong các framework PHP.',
      'Model: quản lý dữ liệu, giao tiếp với CSDL, lưu trữ/truy vấn dữ liệu. View: giao diện, biểu diễn dữ liệu thành dạng nhìn thấy được. Controller: quản lý và điều phối luồng hoạt động, nhận request từ client, điều phối Model và View để ra output thích hợp rồi trả kết quả cho người dùng.',
      'Ví dụ đầu đĩa – TV – remote: đầu máy = Model (xử lý dữ liệu), màn hình TV = View (chỉ trình bày), điều khiển từ xa = Controller (chọn đúng model đưa ra view, kết nối người dùng với đầu máy và TV).',
      'Quan hệ: Controller phụ thuộc Model (model đổi thì controller đổi theo); View lệ thuộc interface của Model (interface Model đổi thì View đổi, còn thay đổi cài đặt bên trong Model thì không ảnh hưởng); Controller là đối tượng chọn View theo yêu cầu người dùng và kết quả xử lý của Model.',
      'Ứng dụng minh hoạ MVC-EXAMPLE (quản lý sinh viên): Controller/C_Student.php; Model/M_Student.php và E_Student.php (lớp Entity mô phỏng đối tượng thực tế); View/StudentList.htm, StudentDetail.htm; Index.php. Controller phân biệt chức năng (danh sách / chi tiết) bằng tham số đầu vào "stid"; mọi thao tác CSDL (xem, thêm, sửa, xoá) đặt hết trong tầng Model; Controller truyền biến dữ liệu vào View, View nhúng mã PHP vào HTML.',
      'Nhúng PHP vào HTML làm code phức tạp, khó kiểm soát → sinh ra "template engine" tách mã PHP khỏi HTML. Với ứng dụng thuần AJAX, View có thể do JavaScript đảm nhiệm với cấu trúc JSON. Lợi ích: Model và View tách biệt, độc lập nên linh hoạt, dễ bảo trì; có thể thay đổi giao diện hoặc thay CSDL bằng Web service; Model và View có thể chạy trên hai máy chủ khác nhau (back-end / front-end).'
    ]
  }]);

  // [chủ đề, câu hỏi, [đáp án], [chỉ số đúng], giải thích]
  const N = [
    ['mvc', 'MVC là viết tắt của?', ['Model – View – Controller', 'Module – View – Class', 'Model – Value – Control', 'Main – View – Controller'], [0], 'Mô hình MVC gồm 3 lớp: Model, View, Controller.'],
    ['mvc', 'Mục đích chính của việc dùng mô hình MVC là gì?', ['Dễ dàng sửa chữa, gỡ rối, bảo trì và phát triển ứng dụng', 'Làm cho CSDL lớn hơn', 'Loại bỏ nhu cầu viết giao diện', 'Chỉ để chạy trên một máy chủ'], [0], 'MVC chia công việc cho các phần khác nhau; có lỗi phần nào thì sửa phần đó, không phải mở cả project lên tìm lỗi.'],
    ['mvc', 'Mô hình MVC được sử dụng lần đầu tiên trong ngôn ngữ nào?', ['Smalltalk', 'PHP', 'Java', 'JavaScript'], [0], 'Smalltalk là ngôn ngữ hướng đối tượng; sau đó MVC phổ biến trong Java và nay rất phổ biến trong các framework PHP.'],
    ['mvc', 'Lớp nào chịu trách nhiệm quản lý dữ liệu, giao tiếp với cơ sở dữ liệu, lưu trữ hoặc truy vấn dữ liệu?', ['Model', 'View', 'Controller', 'Template'], [0], 'Đây là nhiệm vụ của lớp Model.'],
    ['mvc', 'Lớp nào là giao diện của ứng dụng, biểu diễn dữ liệu thành các dạng nhìn thấy được?', ['View', 'Model', 'Controller', 'Entity'], [0], 'View chỉ trình bày kết quả đã được xử lý.'],
    ['mvc', 'Lớp nào quản lý và điều phối luồng hoạt động, nhận request từ client rồi điều phối Model và View?', ['Controller', 'Model', 'View', 'Entity'], [0], 'Controller trả kết quả về cho người dùng sau khi điều phối Model và View.'],
    ['mvc', 'Trong ví dụ đầu đĩa – màn hình TV – điều khiển từ xa, thành phần nào đóng vai trò Model?', ['Đầu máy đọc đĩa (nơi xử lý dữ liệu)', 'Màn hình TV', 'Điều khiển từ xa', 'Người dùng A'], [0], 'Đầu máy là nơi xử lý dữ liệu, chọn lựa cách thức xử lý và nội dung cần thiết.'],
    ['mvc', 'Trong ví dụ đầu đĩa – màn hình TV – điều khiển từ xa, màn hình TV đóng vai trò gì?', ['View: chỉ trình bày kết quả mà Model đã thực hiện', 'Model', 'Controller', 'Cơ sở dữ liệu'], [0], 'Màn hình TV không thể lựa chọn, chỉ trình bày các thành phần đã được xử lý truyền đến.'],
    ['mvc', 'Trong ví dụ đầu đĩa – màn hình TV – điều khiển từ xa, bộ điều khiển từ xa (remote control) là thành phần nào?', ['Controller', 'Model', 'View', 'Entity'], [0], 'Chức năng của điều khiển là chọn đúng model để đưa ra view.'],
    ['mvc', 'Mối quan hệ nào giữa Controller và Model theo tài liệu?', ['Controller phụ thuộc Model: model thay đổi thì controller phải thay đổi theo', 'Model phụ thuộc Controller', 'Hai thành phần hoàn toàn độc lập', 'Model không bao giờ thay đổi'], [0], 'Controller được thiết kế để kết nối, điều khiển và truy xuất Model.'],
    ['mvc', 'Vì sao View lại lệ thuộc Model theo tài liệu?', ['Khi interface của Model thay đổi thì View phải thay đổi theo', 'Vì View truy vấn trực tiếp CSDL', 'Vì View điều khiển Model', 'Vì View lưu dữ liệu của Model'], [0], 'Còn khi chỉ thay đổi phần cài đặt bên trong Model (không đổi interface) thì hệ thống vẫn uyển chuyển.'],
    ['mvc', 'Thành phần nào là đối tượng lựa chọn View để hiển thị?', ['Controller', 'Model', 'CSDL', 'Trình duyệt'], [0], 'Controller chọn View tuỳ theo yêu cầu của người dùng và kết quả xử lý của Model.'],
    ['mvc', 'Controller chọn View dựa vào những yếu tố nào? (Chọn 2 đáp án đúng)', ['Yêu cầu sử dụng của người dùng', 'Kết quả xử lý của Model', 'Màu sắc của giao diện', 'Dung lượng đĩa cứng'], [0, 1], 'Đây là hai căn cứ được tài liệu nêu.'],
    ['mvc', 'Ý nghĩa của MVC là tách biệt hoàn toàn phần nào với phần nào?', ['Phần lưu trữ và xử lý dữ liệu (Model) với phần trình bày kết quả cho người dùng (View)', 'Controller với trình duyệt', 'Server với client', 'HTML với CSS'], [0], 'Cho phép tách biệt công việc xây dựng chức năng và công việc xây dựng giao diện.'],
    ['mvc', 'Mô hình MVC không cho người dùng thao tác trực tiếp vào dữ liệu vật lý mà phải thông qua thành phần nào?', ['Model', 'View', 'Controller', 'Template engine'], [0], 'Vì vậy dù dữ liệu vật lý đổi cấu trúc thì cấu trúc Model cho việc truy cập, xử lý, lưu trữ không bị ảnh hưởng.'],
    ['mvc', 'Trong ứng dụng minh hoạ MVC-EXAMPLE, file C_Student.php thuộc thành phần nào?', ['Controller', 'Model', 'View', 'Entity'], [0], 'C_Student.php nằm trong thư mục Controller, điều phối chức năng quản lý sinh viên.'],
    ['mvc', 'Trong ứng dụng minh hoạ MVC-EXAMPLE, các file M_Student.php và E_Student.php thuộc thư mục nào?', ['Model', 'Controller', 'View', 'Thư mục gốc'], [0], 'Tầng Model gồm lớp Model_Student và lớp thực thể Entity_Student.'],
    ['mvc', 'Trong ứng dụng minh hoạ MVC-EXAMPLE, các file StudentList.htm và StudentDetail.htm thuộc thành phần nào?', ['View', 'Model', 'Controller', 'Entity'], [0], 'Có 2 tính năng (danh sách sinh viên, chi tiết sinh viên) nên có 2 View tương ứng.'],
    ['mvc', 'Trong ứng dụng minh hoạ, file Index.php nằm ở đâu?', ['Ở thư mục gốc, ngang hàng với các thư mục Controller, Model, View', 'Trong thư mục View', 'Trong thư mục Model', 'Trong thư mục Controller'], [0], 'Cấu trúc: MVC-EXAMPLE gồm Controller, Model, View và Index.php.'],
    ['mvc', 'Tầng Controller trong ví dụ phân biệt chức năng "danh sách" và "chi tiết" sinh viên bằng cách nào?', ['Kiểm tra tham số đầu vào "stid"', 'Kiểm tra tên file View', 'Kiểm tra tên CSDL', 'Đọc cookie'], [0], 'Tuỳ trường hợp mà Controller gọi View tương ứng.'],
    ['mvc', 'Nhiệm vụ của tầng Controller trong ví dụ gồm những việc nào? (Chọn 2 đáp án đúng)', ['Nhận request từ client và phân tích request', 'Gọi tầng Model lấy dữ liệu và tầng View để hiển thị dữ liệu', 'Trực tiếp viết câu lệnh SQL thêm/sửa/xoá', 'Lưu trữ dữ liệu vật lý'], [0, 1], 'Mọi thao tác với CSDL phải đặt ở tầng Model, không phải Controller.'],
    ['mvc', 'Các thao tác với CSDL (xem, thêm, sửa, xoá…) phải được đặt ở tầng nào?', ['Tầng Model', 'Tầng View', 'Tầng Controller', 'File Index.php'], [0], 'Tầng Model chứa các thao tác cơ bản để truy vấn CSDL.'],
    ['mvc', 'Lớp thực thể (Entity class) như Entity_Student dùng để làm gì?', ['Mô phỏng các đối tượng trong thực tế (ví dụ một sinh viên: tên, tuổi, trường…)', 'Hiển thị giao diện', 'Điều phối request', 'Kết nối mạng'], [0], 'Entity class mô tả các bảng trong CSDL và nằm trong tầng Model.'],
    ['mvc', 'Lớp Model_Student trong ví dụ có vai trò gì?', ['Giao tiếp với CSDL, sử dụng lớp thực thể để cấu trúc dữ liệu lấy từ Database', 'Hiển thị danh sách sinh viên', 'Nhận request từ trình duyệt', 'Chọn View'], [0], 'Lớp Model phụ trách phần liên kết dữ liệu với Database.'],
    ['mvc', 'Controller truyền dữ liệu cho View như thế nào trong ví dụ?', ['Truyền các biến dữ liệu vào View, View nhúng mã PHP vào HTML để hiển thị', 'View tự truy vấn CSDL', 'Qua file Entity', 'Qua cookie'], [0], 'Việc này được thực hiện bằng cách nhúng mã PHP vào trong mã HTML.'],
    ['mvc', 'Nhược điểm của việc nhúng mã PHP vào HTML trong View, và giải pháp tài liệu nêu là gì?', ['Mã nguồn phức tạp, khó kiểm soát; giải pháp là dùng "template engine" tách mã PHP khỏi HTML', 'Chạy chậm; giải pháp là dùng nhiều máy chủ', 'Mất dữ liệu; giải pháp là sao lưu', 'Không hiển thị được; giải pháp là dùng Flash'], [0], 'Template engine giúp code rõ ràng hơn rất nhiều.'],
    ['mvc', 'Với các ứng dụng thuần AJAX, phần View có thể được triển khai bởi gì?', ['JavaScript, sử dụng cấu trúc JSON', 'Chỉ PHP', 'Chỉ CSS', 'Chỉ cơ sở dữ liệu'], [0], 'Tài liệu nêu rõ: View có thể do JavaScript đảm nhiệm với cấu trúc JSON.'],
    ['mvc', 'Ưu điểm của MVC so với website truyền thống "một nùi code trong một file" là gì? (Chọn 2 đáp án đúng)', ['Model và View tách biệt nên ứng dụng linh hoạt hơn', 'Dễ bảo trì hơn', 'Không cần cơ sở dữ liệu', 'Không cần viết giao diện'], [0, 1], 'Model và View độc lập nên có thể thay đổi, chỉnh sửa riêng.'],
    ['mvc', 'Nhờ tách biệt Model và View, một ứng dụng MVC có thể triển khai như thế nào?', ['Máy chủ A chỉ xử lý Model (back-end), máy chủ B chỉ xử lý giao diện (front-end)', 'Bắt buộc chạy trên một máy duy nhất', 'Không thể tách ra máy chủ khác', 'Chỉ chạy trên máy khách'], [0], 'Model và View có thể coi là tách biệt, độc lập.'],
    ['mvc', 'Theo tài liệu, nhờ đặc điểm nào của MVC mà ta có thể thay đổi View để tạo ứng dụng giao tiếp thông minh hơn, hoặc thay CSDL bằng Web service?', ['Model và View được tách biệt nên thay đổi độc lập', 'Phải viết lại toàn bộ ứng dụng', 'Xoá Controller', 'Không thể làm được'], [0], 'Đó là lợi ích của việc tách biệt Model và View.']
  ];

  /* Xáo vị trí đáp án theo id (cố định, không đổi giữa các lần tải). */
  const shuffle = (n, seed) => { const a = [...Array(n).keys()]; let s = seed * 9301 + 49297; for (let i = n - 1; i > 0; i--) { s = (s * 9301 + 49297) % 233280; const j = Math.floor(s / 233280 * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const K = 'abcdef', start = 401;
  window.REVIEW_Q = window.REVIEW_Q || [];
  N.forEach(([topic, q, opts, ans, ex], i) => {
    const id = start + i, p = shuffle(opts.length, id);
    window.REVIEW_Q.push({ id, q, ex, opts: p.map((o, j) => ({ k: K[j], t: opts[o] })), ans: p.map((o, j) => ans.includes(o) ? K[j] : null).filter(Boolean), multi: ans.length > 1, topic, rv: 1 });
  });
})();
