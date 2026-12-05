/* Công nghệ web: câu hỏi trích từ đề giữa kỳ & tài liệu ôn tập. */
window.TOPICS=[
 {
  "k": "cs",
  "t": "Internet, Client/Server & HTTP",
  "note": [
   "Mô hình Client/Server gồm 3 lớp xử lý: Presentation (giao diện), Application Logic (nghiệp vụ), Data Management (dữ liệu).",
   "URL gồm: giao thức://tên-miền[:cổng]/đường-dẫn?query#fragment. HTTP mặc định cổng 80, HTTPS cổng 443.",
   "HTTP là giao thức không trạng thái (stateless) → cần Session/Cookie để nhớ người dùng. Phương thức chính: GET (lấy dữ liệu, tham số hiện trên URL), POST (gửi dữ liệu trong body).",
   "Mã trạng thái: 200 OK, 301/302 chuyển hướng, 404 không tìm thấy, 500 lỗi server.",
   "Trang tĩnh do server gửi nguyên file; trang động được server sinh ra (PHP, JSP, ASP...) trước khi gửi về trình duyệt."
  ]
 },
 {
  "k": "ht",
  "t": "HTML, Form & CSS",
  "note": [
   "Cấu trúc: <html> → <head> (title, meta, link, style, script) và <body>. Thẻ: h1–h6, p, a, img, table (tr/td/th), ul/ol/li, div/span.",
   "Form: <form action=\"...\" method=\"get|post\">; input type: text, password, radio (cùng name để chọn 1), checkbox, submit, reset, hidden; thêm select/option, textarea.",
   "CSS: selector theo thẻ, .class, #id; 3 cách nhúng: inline (thuộc tính style), internal (<style>), external (<link rel=\"stylesheet\">). Độ ưu tiên: inline > id > class > thẻ.",
   "Box model: content + padding + border + margin. display: block / inline / none; position: static, relative, absolute, fixed."
  ]
 },
 {
  "k": "js",
  "t": "JavaScript",
  "note": [
   "JavaScript là ngôn ngữ thông dịch, chạy ở phía client (trong trình duyệt), nhúng bằng <script>…</script> hoặc file .js.",
   "Biến: var / let / const; kiểu: number, string, boolean, object, undefined, null. So sánh == (chuyển kiểu) khác === (so cả kiểu).",
   "Hàm: parseInt(), parseFloat(), isNaN(); hộp thoại alert(), confirm(), prompt(). switch không có break thì chạy tiếp (fall-through) sang case sau.",
   "Sự kiện: onload (tải xong trang), onclick, onblur (mất focus), onfocus, onchange, onmouseover, onsubmit.",
   "DOM: document.getElementById(), getElementsByTagName(), querySelector(); đổi nội dung bằng innerHTML / value; mảng có push, pop, shift, join, split."
  ]
 },
 {
  "k": "ph",
  "t": "PHP cơ bản",
  "note": [
   "Mã PHP đặt trong <?php … ?>; lệnh kết thúc bằng dấu ;. Biến bắt đầu bằng $, không cần khai báo kiểu. Chú thích: //, #, /* … */.",
   "Chuỗi: nối bằng dấu chấm (.); \"…\" nội suy biến còn '…' thì không. Hàm hay gặp: strlen, strpos, substr, str_replace, explode (tách chuỗi → mảng), implode (mảng → chuỗi).",
   "Mảng: array() hoặc [], chỉ số hoặc kết hợp (key => value); count(), array_push, sort, foreach ($arr as $k => $v).",
   "Toán tử: == so sánh giá trị, === so cả kiểu; echo/print xuất ra; require/include nhúng file (require lỗi thì dừng, include chỉ cảnh báo).",
   "switch/case không break sẽ chạy tiếp; continue bỏ qua vòng lặp hiện tại, break thoát vòng lặp."
  ]
 },
 {
  "k": "db",
  "t": "PHP, MySQL, Session & Cookie",
  "note": [
   "Nhận dữ liệu form: $_GET (từ URL), $_POST (từ body), $_REQUEST (cả hai). Luôn kiểm tra bằng isset()/empty().",
   "Session lưu trên server, gọi session_start() trước mọi output, dùng $_SESSION['key']; huỷ bằng session_destroy(). Cookie lưu ở trình duyệt: setcookie(tên, giá trị, hạn), đọc bằng $_COOKIE.",
   "Kết nối MySQL: mysqli_connect(host, user, pass, db) hoặc PDO; truy vấn bằng mysqli_query(); lấy dòng bằng mysqli_fetch_assoc()/mysqli_fetch_array(); đóng bằng mysqli_close().",
   "SQL cơ bản: SELECT … FROM … WHERE …; INSERT INTO … VALUES …; UPDATE … SET … WHERE …; DELETE FROM … WHERE …. Dùng prepared statement để chống SQL injection.",
   "header('Location: …') chuyển hướng (phải gọi trước khi có output); file upload dùng $_FILES và enctype=\"multipart/form-data\"."
  ]
 }
];
window.QUESTIONS=[
 {
  "id": 1,
  "q": "Đâu là chú thích được dùng trong PHP?",
  "ex": "PHP hỗ trợ chú thích nhiều dòng /* */, một dòng // và #.",
  "opts": [
   {
    "k": "a",
    "t": "/* commented code here */"
   },
   {
    "k": "b",
    "t": "// you are handsome"
   },
   {
    "k": "c",
    "t": "# you are gay"
   },
   {
    "k": "d",
    "t": "Tất cả đều đúng"
   }
  ],
  "ans": [
   "d"
  ],
  "multi": false,
  "topic": "ph",
  "rv": 1
 },
 {
  "id": 2,
  "q": "Lệnh nào để tách 1 chuỗi thành 1 mảng?\n$str = \"30/4/2023\";",
  "ex": "explode(delimiter, string) tách chuỗi thành mảng; split() đã bị loại bỏ từ PHP 7.",
  "opts": [
   {
    "k": "a",
    "t": "$arr = array(\"/\", $str);"
   },
   {
    "k": "b",
    "t": "$arr = split(\"/\", $str);"
   },
   {
    "k": "c",
    "t": "$arr = explode(\"/\", $str);"
   },
   {
    "k": "d",
    "t": "Tất cả đều sai"
   }
  ],
  "ans": [
   "c"
  ],
  "multi": false,
  "topic": "ph",
  "rv": 1
 },
 {
  "id": 3,
  "q": "Cho đoạn lệnh sau:\n<?php\n$b=false;\nif($b=true)\nprint(\"true\");\nelse\nprint(\"false\");\n?>\nKết quả đoạn lệnh trên là gì?",
  "ex": "Dùng một dấu = nên đây là phép gán $b=true; biểu thức có giá trị true nên in \"true\".",
  "opts": [
   {
    "k": "a",
    "t": "false"
   },
   {
    "k": "b",
    "t": "true"
   },
   {
    "k": "c",
    "t": "true false"
   },
   {
    "k": "d",
    "t": "Lỗi"
   }
  ],
  "ans": [
   "b"
  ],
  "multi": false,
  "topic": "ph",
  "rv": 1
 },
 {
  "id": 4,
  "q": "Cho đoạn lệnh:\n<?php\n$foo = 'bar';\necho '$foo\\' '. \"$foo\\' \";\n?>\nKết quả là gì?",
  "ex": "Trong nháy đơn, $foo không được nội suy và \\' thành '; trong nháy kép $foo thành bar còn \\' giữ nguyên cả dấu \\. Kết quả: $foo' bar\\' (khoảng trắng bị bỏ qua trong đáp án).",
  "opts": [
   {
    "k": "a",
    "t": "$foobar"
   },
   {
    "k": "b",
    "t": "$foo'bar\\'"
   },
   {
    "k": "c",
    "t": "bar'$foo\\'"
   },
   {
    "k": "d",
    "t": "$foo'bar"
   }
  ],
  "ans": [
   "b"
  ],
  "multi": false,
  "topic": "ph",
  "rv": 1
 },
 {
  "id": 5,
  "q": "Cho đoạn lệnh:\n<?php\n$string1 = \"ab\";\n$string2 = \"cd\";\n$string1 = $string1.$string2;\n$string3 = \"abc\";\n$string1 .= $string3;\necho $string1;\n?>\nKết quả là gì?",
  "ex": "$string1 = \"abcd\", sau đó nối thêm \"abc\" thành \"abcdabc\".",
  "opts": [
   {
    "k": "a",
    "t": "cdabcab"
   },
   {
    "k": "b",
    "t": "abcdabc"
   },
   {
    "k": "c",
    "t": "abc"
   },
   {
    "k": "d",
    "t": "cdabc"
   }
  ],
  "ans": [
   "b"
  ],
  "multi": false,
  "topic": "ph",
  "rv": 1
 },
 {
  "id": 6,
  "q": "Cho đoạn lệnh:\n<?php\n$a=5; $b=4;\n$c=($a++ * ++$b);\necho $c;\n?>\nKết quả là bao nhiêu?",
  "ex": "$a++ trả về 5 rồi mới tăng; ++$b tăng lên 5 rồi trả về 5. Vậy 5*5 = 25.",
  "opts": [
   {
    "k": "a",
    "t": "21"
   },
   {
    "k": "b",
    "t": "25"
   },
   {
    "k": "c",
    "t": "27"
   },
   {
    "k": "d",
    "t": "20"
   }
  ],
  "ans": [
   "b"
  ],
  "multi": false,
  "topic": "ph",
  "rv": 1
 },
 {
  "id": 7,
  "q": "Cho đoạn lệnh:\n1. if (null === false) { echo 'true'; } else { echo 'false'; }\n2. $a = array(); if ($a == null) { echo 'true'; } else { echo 'false'; }\n3. $var = 1 / 2;\n4. $var = '0'; if ($var) { echo 'true'; } else { echo 'false'; }\nKết quả lần lượt của 4 câu là gì?",
  "ex": "(1) === so sánh cả kiểu nên null !== false -> false. (2) mảng rỗng == null là true. (3) 1/2 = 0.5. (4) chuỗi \"0\" được coi là false.",
  "opts": [
   {
    "k": "a",
    "t": "False False 0.5 True"
   },
   {
    "k": "b",
    "t": "True False 0.5 False"
   },
   {
    "k": "c",
    "t": "True True 0.5 False"
   },
   {
    "k": "d",
    "t": "False True 0.5 False"
   }
  ],
  "ans": [
   "d"
  ],
  "multi": false,
  "topic": "ph",
  "rv": 1
 },
 {
  "id": 8,
  "q": "Cho đoạn lệnh:\n<?php\n$a=array(10, 20, '0', '10hello', 'hello10');\necho array_sum($a);\n?>\nKết quả là bao nhiêu?",
  "ex": "array_sum ép kiểu số: 10+20+0+10+0 = 40 (\"10hello\" thành 10, \"hello10\" thành 0).",
  "opts": [
   {
    "k": "a",
    "t": "40"
   },
   {
    "k": "b",
    "t": "20"
   },
   {
    "k": "c",
    "t": "30"
   },
   {
    "k": "d",
    "t": "Tất cả đều sai"
   }
  ],
  "ans": [
   "a"
  ],
  "multi": false,
  "topic": "ph",
  "rv": 1
 },
 {
  "id": 9,
  "q": "Đoạn lệnh sau cho kết quả bao nhiêu?\n<?php\n$a = array(\n null => 'a',\n true => 'b',\n false => 'c',\n 0 => 'd',\n 1 => 'e',\n \"\" => 'f'\n);\necho count($a);\n?>",
  "ex": "Khóa được chuẩn hóa: null và \"\" thành \"\", true thành 1, false thành 0. Chỉ còn 3 khóa duy nhất: \"\", 0, 1.",
  "opts": [
   {
    "k": "a",
    "t": "2"
   },
   {
    "k": "b",
    "t": "6"
   },
   {
    "k": "c",
    "t": "3"
   },
   {
    "k": "d",
    "t": "5"
   }
  ],
  "ans": [
   "c"
  ],
  "multi": false,
  "topic": "ph",
  "rv": 1
 },
 {
  "id": 10,
  "q": "Hàm nào dùng để chuyển 1 mảng thành 1 chuỗi?",
  "ex": "implode(glue, array) nối các phần tử mảng thành chuỗi; explode làm ngược lại.",
  "opts": [
   {
    "k": "a",
    "t": "explode"
   },
   {
    "k": "b",
    "t": "implode"
   },
   {
    "k": "c",
    "t": "array_to_str"
   },
   {
    "k": "d",
    "t": "array_str"
   }
  ],
  "ans": [
   "b"
  ],
  "multi": false,
  "topic": "ph",
  "rv": 1
 },
 {
  "id": 11,
  "q": "Hàm nào dùng để chuyển 1 chuỗi thành 1 mảng?",
  "ex": "explode tách chuỗi theo ký tự phân cách thành mảng.",
  "opts": [
   {
    "k": "a",
    "t": "str_to_array"
   },
   {
    "k": "b",
    "t": "implode"
   },
   {
    "k": "c",
    "t": "explode"
   },
   {
    "k": "d",
    "t": "str_array"
   }
  ],
  "ans": [
   "c"
  ],
  "multi": false,
  "topic": "ph",
  "rv": 1
 },
 {
  "id": 12,
  "q": "Làm sao để truy cập vào 1 thuộc tính của class thông qua $this?",
  "ex": "Trong PHP truy cập thành viên đối tượng bằng toán tử -> và tên thuộc tính không có dấu $.",
  "opts": [
   {
    "k": "a",
    "t": "$this.varname"
   },
   {
    "k": "b",
    "t": "$this->$varname"
   },
   {
    "k": "c",
    "t": "$this.$varname"
   },
   {
    "k": "d",
    "t": "$this->varname"
   }
  ],
  "ans": [
   "d"
  ],
  "multi": false,
  "topic": "ph",
  "rv": 1
 },
 {
  "id": 13,
  "q": "Cho đoạn mã:\n<?php\nfunction h($a = 5)\n{\n $a = $a / 2;\n return $a;\n}\n$a = 10;\nh($a);\necho $a;\n?>\nKết quả là gì?",
  "ex": "Tham số truyền theo giá trị, $a trong hàm là biến cục bộ nên $a ngoài hàm vẫn là 10.",
  "opts": [
   {
    "k": "a",
    "t": "5"
   },
   {
    "k": "b",
    "t": "10"
   },
   {
    "k": "c",
    "t": "2"
   },
   {
    "k": "d",
    "t": "Kết quả khác"
   }
  ],
  "ans": [
   "b"
  ],
  "multi": false,
  "topic": "ph",
  "rv": 1
 },
 {
  "id": 14,
  "q": "Giá trị mặc định của một biến chưa được gán giá trị trong PHP là từ khóa nào?",
  "ex": "Biến chưa gán có giá trị NULL.",
  "opts": [
   {
    "k": "a",
    "t": "under"
   },
   {
    "k": "b",
    "t": "null"
   },
   {
    "k": "c",
    "t": "none"
   },
   {
    "k": "d",
    "t": "Không có khái niệm như vậy trong PHP"
   }
  ],
  "ans": [
   "b"
  ],
  "multi": false,
  "topic": "ph",
  "rv": 1
 },
 {
  "id": 15,
  "q": "Cho đoạn mã:\n<?php\n$RESULT = 11 + 11 + 0x11;\necho \"$RESULT\";\n?>\nKết quả là gì?",
  "ex": "0x11 là số thập lục phân bằng 17; 11+11+17 = 39.",
  "opts": [
   {
    "k": "a",
    "t": "11"
   },
   {
    "k": "b",
    "t": "29"
   },
   {
    "k": "c",
    "t": "22"
   },
   {
    "k": "d",
    "t": "39"
   }
  ],
  "ans": [
   "d"
  ],
  "multi": false,
  "topic": "ph",
  "rv": 1
 },
 {
  "id": 16,
  "q": "Đoạn lệnh sau cho kết quả là gì?\nif(null == false){\n echo 'true';\n}else{\n echo 'false';\n}",
  "ex": "== không so sánh kiểu, null == false là true.",
  "opts": [
   {
    "k": "a",
    "t": "false"
   },
   {
    "k": "b",
    "t": "lỗi"
   },
   {
    "k": "c",
    "t": "true"
   },
   {
    "k": "d",
    "t": "Tất cả đều sai"
   }
  ],
  "ans": [
   "c"
  ],
  "multi": false,
  "topic": "ph",
  "rv": 1
 },
 {
  "id": 17,
  "q": "Cho đoạn mã:\n<?php\n$a=1;\nfunction test($a=4){\n echo \"a=$a\";\n}\ntest();\n?>\nKết quả là gì?",
  "ex": "Hàm dùng tham số mặc định $a=4 nên in \"a=4\", không có đáp án nào đúng.",
  "opts": [
   {
    "k": "a",
    "t": "a=1"
   },
   {
    "k": "b",
    "t": "a=2"
   },
   {
    "k": "c",
    "t": "a=3"
   },
   {
    "k": "d",
    "t": "Không có đáp án nào đúng"
   }
  ],
  "ans": [
   "d"
  ],
  "multi": false,
  "topic": "ph",
  "rv": 1
 },
 {
  "id": 18,
  "q": "Đâu KHÔNG phải là phép toán so sánh trong PHP?",
  "ex": "PHP có <=> (spaceship) nhưng không có <==>.",
  "opts": [
   {
    "k": "a",
    "t": "!="
   },
   {
    "k": "b",
    "t": "<==>"
   },
   {
    "k": "c",
    "t": "==="
   },
   {
    "k": "d",
    "t": ">="
   }
  ],
  "ans": [
   "b"
  ],
  "multi": false,
  "topic": "ph",
  "rv": 1
 },
 {
  "id": 19,
  "q": "Cho đoạn mã:\n<?php\n$check = 'false';\nif ($check) {\n echo 'true';\n} else {\n echo 'false';\n}\n?>\nĐoạn lệnh in ra kết quả nào?",
  "ex": "\"false\" là chuỗi không rỗng và khác \"0\" nên được xem là true.",
  "opts": [
   {
    "k": "a",
    "t": "true"
   },
   {
    "k": "b",
    "t": "true false"
   },
   {
    "k": "c",
    "t": "false"
   },
   {
    "k": "d",
    "t": "Tất cả đều sai"
   }
  ],
  "ans": [
   "a"
  ],
  "multi": false,
  "topic": "ph",
  "rv": 1
 },
 {
  "id": 20,
  "q": "Cho đoạn mã:\nclass A{\n static $word = \"hello\";\n static function hello(){\n  print static::$word;\n }\n}\nclass B extends A{\n static $word = \"byte\";\n}\nB::hello();\nKết quả là gì?",
  "ex": "static:: dùng late static binding nên tham chiếu lớp được gọi (B), do đó in \"byte\".",
  "opts": [
   {
    "k": "a",
    "t": "hello"
   },
   {
    "k": "b",
    "t": "có lỗi xảy ra"
   },
   {
    "k": "c",
    "t": "hellobyte"
   },
   {
    "k": "d",
    "t": "byte"
   }
  ],
  "ans": [
   "d"
  ],
  "multi": false,
  "topic": "ph",
  "rv": 1
 },
 {
  "id": 21,
  "q": "Làm thế nào để lưu một biến age có giá trị 28 vào session trong PHP?",
  "ex": "Cách chuẩn là gán vào mảng siêu toàn cục $_SESSION (sau session_start()). Đáp án gốc chọn session_register nhưng hàm này đã bị loại bỏ từ PHP 5.4.",
  "opts": [
   {
    "k": "a",
    "t": "$age = 28; session_register('age');"
   },
   {
    "k": "b",
    "t": "$_SESSION['age'] = 28;"
   },
   {
    "k": "c",
    "t": "session_register('age', 28);"
   },
   {
    "k": "d",
    "t": "$HTTP_SESSION_VARS['age'] = 28;"
   }
  ],
  "ans": [
   "b"
  ],
  "multi": false,
  "topic": "db",
  "rv": 1
 },
 {
  "id": 22,
  "q": "Làm thế nào sử dụng session trong PHP?",
  "ex": "Phải gọi session_start() ở đầu trang trước khi xuất nội dung. Đáp án gốc session_register() đã bị loại bỏ; start_session() không tồn tại.",
  "opts": [
   {
    "k": "a",
    "t": "Gọi hàm start_session()"
   },
   {
    "k": "b",
    "t": "Gọi hàm session_start()"
   },
   {
    "k": "c",
    "t": "Luôn được tự động gọi"
   },
   {
    "k": "d",
    "t": "Gọi hàm session_register()"
   }
  ],
  "ans": [
   "b"
  ],
  "multi": false,
  "topic": "db",
  "rv": 1
 },
 {
  "id": 23,
  "q": "Cách nào giúp nhận dữ liệu gửi từ Form khi không chắc chắn cơ chế gửi (GET hay POST)?",
  "ex": "$_REQUEST chứa dữ liệu của cả GET, POST và COOKIE.",
  "opts": [
   {
    "k": "a",
    "t": "$_GET[]"
   },
   {
    "k": "b",
    "t": "$_POST[]"
   },
   {
    "k": "c",
    "t": "$_REQUEST[]"
   },
   {
    "k": "d",
    "t": "$_SEND[]"
   }
  ],
  "ans": [
   "c"
  ],
  "multi": false,
  "topic": "db",
  "rv": 1
 },
 {
  "id": 24,
  "q": "Thuộc tính method của form chỉ ra phương thức gửi dữ liệu. Nếu giá trị là _______ dữ liệu gửi như một khối dữ liệu; nếu là _______ trình duyệt gửi bằng truy vấn gồm URL, tên và giá trị các điều khiển.",
  "ex": "POST gửi dữ liệu trong thân yêu cầu, GET nối chuỗi truy vấn vào URL.",
  "opts": [
   {
    "k": "a",
    "t": "post / get"
   },
   {
    "k": "b",
    "t": "get / post"
   },
   {
    "k": "c",
    "t": "put / get"
   },
   {
    "k": "d",
    "t": "post / put"
   }
  ],
  "ans": [
   "a"
  ],
  "multi": false,
  "topic": "db",
  "rv": 1
 },
 {
  "id": 25,
  "q": "Từ khóa nào dùng để đặt tên mới (bí danh) cho cột trong câu SQL?",
  "ex": "SELECT col AS ten_moi dùng AS để đặt bí danh.",
  "opts": [
   {
    "k": "a",
    "t": "ALIAS"
   },
   {
    "k": "b",
    "t": "AS"
   },
   {
    "k": "c",
    "t": "NEW_COLUMN_NAME"
   },
   {
    "k": "d",
    "t": "NEW_NAME"
   }
  ],
  "ans": [
   "b"
  ],
  "multi": false,
  "topic": "db",
  "rv": 1
 },
 {
  "id": 26,
  "q": "SQL là chữ viết tắt của?",
  "ex": "SQL = Structured Query Language.",
  "opts": [
   {
    "k": "a",
    "t": "Structure Question Language"
   },
   {
    "k": "b",
    "t": "Structured Query Language"
   },
   {
    "k": "c",
    "t": "Strong Query Language"
   },
   {
    "k": "d",
    "t": "Super Question Language"
   }
  ],
  "ans": [
   "b"
  ],
  "multi": false,
  "topic": "db",
  "rv": 1
 },
 {
  "id": 27,
  "q": "Từ khóa nào dùng để loại bỏ các dòng kết quả trùng nhau?",
  "ex": "SELECT DISTINCT trả về các dòng phân biệt.",
  "opts": [
   {
    "k": "a",
    "t": "ANY"
   },
   {
    "k": "b",
    "t": "ONLY"
   },
   {
    "k": "c",
    "t": "DISTINCT"
   },
   {
    "k": "d",
    "t": "ALL"
   }
  ],
  "ans": [
   "c"
  ],
  "multi": false,
  "topic": "db",
  "rv": 1
 },
 {
  "id": 28,
  "q": "Câu lệnh SQL nào dùng để xóa bảng khỏi cơ sở dữ liệu?",
  "ex": "DROP TABLE tên_bảng xóa hẳn bảng.",
  "opts": [
   {
    "k": "a",
    "t": "DELETE TABLE"
   },
   {
    "k": "b",
    "t": "DELETE TABLE FROM DATABASE"
   },
   {
    "k": "c",
    "t": "DROP TABLE"
   },
   {
    "k": "d",
    "t": "DROP TABLE FROM DATABASE"
   }
  ],
  "ans": [
   "c"
  ],
  "multi": false,
  "topic": "db",
  "rv": 1
 },
 {
  "id": 29,
  "q": "Cho bảng user (id, firstname, lastname, email). Cụm nào in ra tên đầy đủ (firstname + khoảng trắng + lastname)?",
  "ex": "CONCAT nối chuỗi theo thứ tự các đối số: firstname, khoảng trắng, lastname.",
  "opts": [
   {
    "k": "a",
    "t": "concat(lastname,\" \",firstname)"
   },
   {
    "k": "b",
    "t": "concat(firstname,\" \",lastname)"
   },
   {
    "k": "c",
    "t": "join(lastname,\" \",firstname)"
   },
   {
    "k": "d",
    "t": "join(firstname,\" \",lastname)"
   }
  ],
  "ans": [
   "b"
  ],
  "multi": false,
  "topic": "db",
  "rv": 1
 },
 {
  "id": 30,
  "q": "Làm thế nào để chọn tất cả các cột trong bảng Table1 mà cột FirstName có giá trị là Tom?",
  "ex": "* chọn mọi cột, WHERE FirstName = 'Tom' lọc bằng điều kiện bằng; <> là khác.",
  "opts": [
   {
    "k": "a",
    "t": "SELECT * FROM Table1 WHERE FirstName <> 'Tom'"
   },
   {
    "k": "b",
    "t": "SELECT [all] FROM Table1 WHERE FirstName LIKE 'Tom'"
   },
   {
    "k": "c",
    "t": "SELECT * FROM Table1 WHERE FirstName = 'Tom'"
   },
   {
    "k": "d",
    "t": "SELECT [all] FROM Table1 WHERE FirstName = 'Tom'"
   }
  ],
  "ans": [
   "c"
  ],
  "multi": false,
  "topic": "db",
  "rv": 1
 },
 {
  "id": 31,
  "q": "Dịch vụ HTTP chạy ngầm định ở cổng bao nhiêu?",
  "ex": "HTTP mặc định cổng 80 (HTTPS là 443).",
  "opts": [
   {
    "k": "a",
    "t": "23"
   },
   {
    "k": "b",
    "t": "21"
   },
   {
    "k": "c",
    "t": "80"
   },
   {
    "k": "d",
    "t": "Kết quả khác"
   }
  ],
  "ans": [
   "c"
  ],
  "multi": false,
  "topic": "cs",
  "rv": 1
 },
 {
  "id": 32,
  "q": "Dịch vụ Telnet hoạt động ngầm định ở cổng bao nhiêu?",
  "ex": "Telnet dùng cổng 23.",
  "opts": [
   {
    "k": "a",
    "t": "21"
   },
   {
    "k": "b",
    "t": "23"
   },
   {
    "k": "c",
    "t": "80"
   },
   {
    "k": "d",
    "t": "Kết quả khác"
   }
  ],
  "ans": [
   "b"
  ],
  "multi": false,
  "topic": "cs",
  "rv": 1
 },
 {
  "id": 33,
  "q": "Dịch vụ FTP chạy ngầm định ở cổng bao nhiêu?",
  "ex": "FTP dùng cổng 21 cho kênh điều khiển.",
  "opts": [
   {
    "k": "a",
    "t": "23"
   },
   {
    "k": "b",
    "t": "80"
   },
   {
    "k": "c",
    "t": "21"
   },
   {
    "k": "d",
    "t": "Kết quả khác"
   }
  ],
  "ans": [
   "c"
  ],
  "multi": false,
  "topic": "cs",
  "rv": 1
 },
 {
  "id": 34,
  "q": "Các lớp cơ bản của mô hình xử lý Client/Server là?",
  "ex": "Mô hình gồm lớp trình bày (Presentation), lớp xử lý nghiệp vụ (Application Logic) và lớp quản lý dữ liệu (Data Management).",
  "opts": [
   {
    "k": "a",
    "t": "Presentation"
   },
   {
    "k": "b",
    "t": "Application Logic"
   },
   {
    "k": "c",
    "t": "Data Management"
   },
   {
    "k": "d",
    "t": "All Correct"
   }
  ],
  "ans": [
   "d"
  ],
  "multi": false,
  "topic": "cs",
  "rv": 1
 },
 {
  "id": 35,
  "q": "Các thành phần cơ bản của mô hình xử lý Client/Server là?",
  "ex": "Gồm Front end Client, Back end Server và mạng (Network) nối giữa chúng.",
  "opts": [
   {
    "k": "a",
    "t": "Back end Server"
   },
   {
    "k": "b",
    "t": "Network"
   },
   {
    "k": "c",
    "t": "Front end Client"
   },
   {
    "k": "d",
    "t": "All Correct"
   }
  ],
  "ans": [
   "d"
  ],
  "multi": false,
  "topic": "cs",
  "rv": 1
 },
 {
  "id": 36,
  "q": "ISP là viết tắt của?",
  "ex": "ISP = Internet Service Provider, nhà cung cấp dịch vụ Internet.",
  "opts": [
   {
    "k": "a",
    "t": "Internet Service Protocol"
   },
   {
    "k": "b",
    "t": "InCorrect"
   },
   {
    "k": "c",
    "t": "Information Service Provider"
   },
   {
    "k": "d",
    "t": "Internet Service Provider"
   }
  ],
  "ans": [
   "d"
  ],
  "multi": false,
  "topic": "cs",
  "rv": 1
 },
 {
  "id": 37,
  "q": "IAP là viết tắt của?",
  "ex": "IAP = Internet Access Provider, nhà cung cấp truy cập Internet.",
  "opts": [
   {
    "k": "a",
    "t": "InCorrect"
   },
   {
    "k": "b",
    "t": "Information Access Protocol"
   },
   {
    "k": "c",
    "t": "Information Access Provider"
   },
   {
    "k": "d",
    "t": "Internet Access Provider"
   }
  ],
  "ans": [
   "d"
  ],
  "multi": false,
  "topic": "cs",
  "rv": 1
 },
 {
  "id": 38,
  "q": "Địa chỉ (đường dẫn) xác định một tài nguyên trên web được gọi là?",
  "ex": "URL (Uniform Resource Locator) định vị tài nguyên trên web.",
  "opts": [
   {
    "k": "a",
    "t": "URL"
   },
   {
    "k": "b",
    "t": "HTML"
   },
   {
    "k": "c",
    "t": "HTTP"
   },
   {
    "k": "d",
    "t": "FTP"
   }
  ],
  "ans": [
   "a"
  ],
  "multi": false,
  "topic": "cs",
  "rv": 1
 },
 {
  "id": 39,
  "q": "Đường dẫn nào cung cấp địa chỉ URL đầy đủ (bao gồm cả giao thức) tới tài liệu được liên kết?",
  "ex": "Đường dẫn tuyệt đối (absolute) gồm giao thức, tên miền và đường dẫn đầy đủ.",
  "opts": [
   {
    "k": "a",
    "t": "Relative"
   },
   {
    "k": "b",
    "t": "Root-relative"
   },
   {
    "k": "c",
    "t": "Absolute"
   },
   {
    "k": "d",
    "t": "Document-relative"
   }
  ],
  "ans": [
   "c"
  ],
  "multi": false,
  "topic": "cs",
  "rv": 1
 },
 {
  "id": 40,
  "q": "Phương thức viết chương trình JavaScript như thế nào?",
  "ex": "JS có thể nằm trong file .js riêng hoặc nhúng trực tiếp trong trang HTML.",
  "opts": [
   {
    "k": "a",
    "t": "Không có dạng nào"
   },
   {
    "k": "b",
    "t": "Viết riêng một dạng"
   },
   {
    "k": "c",
    "t": "Viết riêng một trang hoặc chung với HTML"
   },
   {
    "k": "d",
    "t": "Viết chung với HTML"
   }
  ],
  "ans": [
   "c"
  ],
  "multi": false,
  "topic": "js",
  "rv": 1
 },
 {
  "id": 41,
  "q": "Lệnh prompt() trong JavaScript để làm gì?",
  "ex": "prompt() mở hộp thoại cho người dùng nhập dữ liệu; Yes/No là confirm().",
  "opts": [
   {
    "k": "a",
    "t": "Xác thực thông tin cần nhập"
   },
   {
    "k": "b",
    "t": "Hiện một thông báo nhập thông tin"
   },
   {
    "k": "c",
    "t": "Tất cả đều sai"
   },
   {
    "k": "d",
    "t": "Hiện một thông báo dạng Yes, No"
   }
  ],
  "ans": [
   "b"
  ],
  "multi": false,
  "topic": "js",
  "rv": 1
 },
 {
  "id": 42,
  "q": "Hàm alert() dùng để làm gì?",
  "ex": "alert() chỉ hiển thị hộp thoại thông báo.",
  "opts": [
   {
    "k": "a",
    "t": "Dùng để chuyển đổi số sang chữ"
   },
   {
    "k": "b",
    "t": "Dùng để hiện một thông báo"
   },
   {
    "k": "c",
    "t": "Dùng để hiện một thông báo nhập"
   },
   {
    "k": "d",
    "t": "Tất cả đều đúng"
   }
  ],
  "ans": [
   "b"
  ],
  "multi": false,
  "topic": "js",
  "rv": 1
 },
 {
  "id": 43,
  "q": "JavaScript được bắt đầu bằng cặp thẻ nào?",
  "ex": "Mã JS đặt trong thẻ <script>.",
  "opts": [
   {
    "k": "a",
    "t": "<script> ... </script>"
   },
   {
    "k": "b",
    "t": "<Javascript> ... </Javascript>"
   },
   {
    "k": "c",
    "t": "<java> ... </java>"
   },
   {
    "k": "d",
    "t": "Tất cả các dạng trên"
   }
  ],
  "ans": [
   "a"
  ],
  "multi": false,
  "topic": "js",
  "rv": 1
 },
 {
  "id": 44,
  "q": "JavaScript là ngôn ngữ thông dịch hay biên dịch?",
  "ex": "JS được trình duyệt thông dịch (kèm JIT) khi chạy. Đáp án gốc ghi \"Biên dịch\" chưa chính xác.",
  "opts": [
   {
    "k": "a",
    "t": "Thông dịch"
   },
   {
    "k": "b",
    "t": "Biên dịch"
   },
   {
    "k": "c",
    "t": "Cả 2 dạng"
   },
   {
    "k": "d",
    "t": "Không có dạng nào ở trên"
   }
  ],
  "ans": [
   "a"
  ],
  "multi": false,
  "topic": "js",
  "rv": 1
 },
 {
  "id": 45,
  "q": "JavaScript là ngôn ngữ kịch bản có giấu được mã nguồn không?",
  "ex": "Mã JS được tải về và chạy ở trình duyệt nên người dùng xem được mã nguồn.",
  "opts": [
   {
    "k": "a",
    "t": "Hai phát biểu đều đúng"
   },
   {
    "k": "b",
    "t": "Hai phát biểu đều sai"
   },
   {
    "k": "c",
    "t": "Giấu được vì chương trình hoạt động độc lập với trình duyệt"
   },
   {
    "k": "d",
    "t": "Không giấu được vì các kịch bản chạy ở client"
   }
  ],
  "ans": [
   "d"
  ],
  "multi": false,
  "topic": "js",
  "rv": 1
 },
 {
  "id": 46,
  "q": "Sự kiện onLoad trong JavaScript thực hiện khi nào?",
  "ex": "onload xảy ra khi trang được nạp xong.",
  "opts": [
   {
    "k": "a",
    "t": "Khi kết thúc một chương trình"
   },
   {
    "k": "b",
    "t": "Khi bắt đầu chương trình chạy (trang được nạp xong)"
   },
   {
    "k": "c",
    "t": "Khi di chuyển chuột qua"
   },
   {
    "k": "d",
    "t": "Khi click chuột"
   }
  ],
  "ans": [
   "b"
  ],
  "multi": false,
  "topic": "js",
  "rv": 1
 },
 {
  "id": 47,
  "q": "Sự kiện onUnload thực hiện khi nào?",
  "ex": "onunload xảy ra khi người dùng rời khỏi/đóng trang.",
  "opts": [
   {
    "k": "a",
    "t": "Khi kết thúc một chương trình (rời trang)"
   },
   {
    "k": "b",
    "t": "Khi bắt đầu chương trình chạy"
   },
   {
    "k": "c",
    "t": "Khi click chuột"
   },
   {
    "k": "d",
    "t": "Khi di chuyển chuột qua"
   }
  ],
  "ans": [
   "a"
  ],
  "multi": false,
  "topic": "js",
  "rv": 1
 },
 {
  "id": 48,
  "q": "Sự kiện onChange thực hiện khi nào?",
  "ex": "onchange kích hoạt khi giá trị phần tử form thay đổi.",
  "opts": [
   {
    "k": "a",
    "t": "Khi click chuột vào nút lệnh"
   },
   {
    "k": "b",
    "t": "Khi một đối tượng trong form mất focus"
   },
   {
    "k": "c",
    "t": "Khi giá trị của một trường trong form được người dùng thay đổi"
   },
   {
    "k": "d",
    "t": "Khi một đối tượng trong form có focus"
   }
  ],
  "ans": [
   "c"
  ],
  "multi": false,
  "topic": "js",
  "rv": 1
 },
 {
  "id": 49,
  "q": "Sự kiện onBlur thực hiện khi nào?",
  "ex": "blur là mất focus; focus mới là nhận focus.",
  "opts": [
   {
    "k": "a",
    "t": "Khi click chuột vào nút lệnh"
   },
   {
    "k": "b",
    "t": "Khi một đối tượng mất focus (chuyển focus khỏi phần tử trong form)"
   },
   {
    "k": "c",
    "t": "Khi một đối tượng trong form có focus"
   },
   {
    "k": "d",
    "t": "Khi di chuyển chuột qua các phần tử"
   }
  ],
  "ans": [
   "b"
  ],
  "multi": false,
  "topic": "js",
  "rv": 1
 },
 {
  "id": 50,
  "q": "Sự kiện onMouseOver thực hiện khi nào?",
  "ex": "onmouseover xảy ra khi con trỏ chuột đi vào phần tử.",
  "opts": [
   {
    "k": "a",
    "t": "Khi một đối tượng trong form mất focus"
   },
   {
    "k": "b",
    "t": "Khi di chuyển con chuột qua một đối tượng"
   },
   {
    "k": "c",
    "t": "Khi click chuột vào nút lệnh"
   },
   {
    "k": "d",
    "t": "Khi đối tượng có focus"
   }
  ],
  "ans": [
   "b"
  ],
  "multi": false,
  "topic": "js",
  "rv": 1
 },
 {
  "id": 51,
  "q": "Sự kiện onClick thực hiện khi nào?",
  "ex": "onclick xảy ra khi người dùng click vào phần tử.",
  "opts": [
   {
    "k": "a",
    "t": "Khi một đối tượng trong form có focus"
   },
   {
    "k": "b",
    "t": "Khi click chuột vào một đối tượng trong form"
   },
   {
    "k": "c",
    "t": "Khi một đối tượng trong form mất focus"
   },
   {
    "k": "d",
    "t": "Khi di chuột qua"
   }
  ],
  "ans": [
   "b"
  ],
  "multi": false,
  "topic": "js",
  "rv": 1
 },
 {
  "id": 52,
  "q": "Cho đoạn code:\nfor(i = 0; i = -1; i = 1){\n document.write(i);\n if(i != 1) break;\n}\nKết quả là gì?",
  "ex": "Điều kiện i = -1 là phép gán, giá trị -1 (truthy). Vòng lặp chạy, in -1, vì i != 1 nên break.",
  "opts": [
   {
    "k": "a",
    "t": "Lỗi biên dịch"
   },
   {
    "k": "b",
    "t": "-1"
   },
   {
    "k": "c",
    "t": "0"
   },
   {
    "k": "d",
    "t": "Kết quả khác"
   }
  ],
  "ans": [
   "b"
  ],
  "multi": false,
  "topic": "js",
  "rv": 1
 },
 {
  "id": 53,
  "q": "Kết quả của đoạn JavaScript sau:\n+true;\n!\"ICT Hà Nội\";",
  "ex": "+true = 1; chuỗi không rỗng là truthy nên phủ định là false.",
  "opts": [
   {
    "k": "a",
    "t": "false và false"
   },
   {
    "k": "b",
    "t": "Tất cả đều sai"
   },
   {
    "k": "c",
    "t": "1 và false"
   },
   {
    "k": "d",
    "t": "false và NaN"
   }
  ],
  "ans": [
   "c"
  ],
  "multi": false,
  "topic": "js",
  "rv": 1
 },
 {
  "id": 54,
  "q": "Cho biết kết quả của các biểu thức sau:\n!!null;\n!!\"\";\n!!1;",
  "ex": "null và \"\" là falsy -> !! cho false; 1 là truthy -> true.",
  "opts": [
   {
    "k": "a",
    "t": "false true false"
   },
   {
    "k": "b",
    "t": "false true true"
   },
   {
    "k": "c",
    "t": "false false true"
   },
   {
    "k": "d",
    "t": "true true false"
   }
  ],
  "ans": [
   "c"
  ],
  "multi": false,
  "topic": "js",
  "rv": 1
 },
 {
  "id": 55,
  "q": "Cho đoạn code:\nvar m, n = 3;\nswitch (n << 2) {\n case 10:\n  m = n - 2;\n  break;\n case 11:\n  m = n * 2;\n case 12:\n  m = n - 2;\n default:\n  m = n + 2;\n}\nconsole.log(\"m \", m);",
  "ex": "n<<2 = 12 nên vào case 12: m=1, không có break nên chạy tiếp default: m = 3+2 = 5.",
  "opts": [
   {
    "k": "a",
    "t": "m = 1"
   },
   {
    "k": "b",
    "t": "m = 6"
   },
   {
    "k": "c",
    "t": "Kết quả khác"
   },
   {
    "k": "d",
    "t": "m = 5"
   }
  ],
  "ans": [
   "d"
  ],
  "multi": false,
  "topic": "js",
  "rv": 1
 },
 {
  "id": 56,
  "q": "Cho biết kết quả:\nvar num = 8;\nvar num = 10;\nconsole.log(num);",
  "ex": "var cho phép khai báo lại cùng tên; giá trị cuối là 10.",
  "opts": [
   {
    "k": "a",
    "t": "10"
   },
   {
    "k": "b",
    "t": "8"
   },
   {
    "k": "c",
    "t": "SyntaxError"
   },
   {
    "k": "d",
    "t": "ReferenceError"
   }
  ],
  "ans": [
   "a"
  ],
  "multi": false,
  "topic": "js",
  "rv": 1
 },
 {
  "id": 57,
  "q": "Kết quả của chương trình sau là gì?\nclass Chameleon{\n static colorChange(newColor){\n  this.newColor = newColor;\n  return this.newColor;\n }\n constructor({newColor='green'} = {}){\n  this.newColor = newColor;\n }\n}\nconst freddie = new Chameleon({newColor: 'purple'});\nfreddie.colorChange('orange')",
  "ex": "colorChange là phương thức static, chỉ gọi được trên lớp, không có trên instance nên gọi freddie.colorChange gây TypeError.",
  "opts": [
   {
    "k": "a",
    "t": "purple"
   },
   {
    "k": "b",
    "t": "Orange"
   },
   {
    "k": "c",
    "t": "TypeError"
   },
   {
    "k": "d",
    "t": "Green"
   }
  ],
  "ans": [
   "c"
  ],
  "multi": false,
  "topic": "js",
  "rv": 1
 },
 {
  "id": 58,
  "q": "Kết quả của chương trình sau là gì?\nfunction Person(firstName, lastName){\n this.firstName = firstName;\n this.lastName = lastName;\n}\nconst lydia = new Person(\"Lydia\", \"Hallie\");\nconst sarah = Person(\"Sarah\", \"Smith\");\nconsole.log(lydia);\nconsole.log(sarah);",
  "ex": "Gọi Person không có new thì không tạo object và hàm không return gì nên sarah là undefined (this trỏ về đối tượng toàn cục).",
  "opts": [
   {
    "k": "a",
    "t": "Person {firstName: \"Lydia\", lastName: \"Hallie\"} và undefined"
   },
   {
    "k": "b",
    "t": "Person {...Lydia} và ReferenceError"
   },
   {
    "k": "c",
    "t": "Person {...Lydia} và Person {firstName: \"Sarah\", lastName: \"Smith\"}"
   },
   {
    "k": "d",
    "t": "Person {...Lydia} và {}"
   }
  ],
  "ans": [
   "a"
  ],
  "multi": false,
  "topic": "js",
  "rv": 1
 },
 {
  "id": 59,
  "q": "Cách nào để thêm comment nhiều dòng trong JavaScript?",
  "ex": "/* ... */ là comment nhiều dòng trong JS.",
  "opts": [
   {
    "k": "a",
    "t": "/*Đây là comment nhiều dòng*/"
   },
   {
    "k": "b",
    "t": "//Đây là comment"
   },
   {
    "k": "c",
    "t": "<!-- comment -->"
   },
   {
    "k": "d",
    "t": "# comment"
   }
  ],
  "ans": [
   "a"
  ],
  "multi": false,
  "topic": "js",
  "rv": 1
 },
 {
  "id": 60,
  "q": "Làm cách nào để gọi hàm myFunction trong JavaScript?",
  "ex": "Gọi hàm bằng tên hàm kèm cặp ngoặc.",
  "opts": [
   {
    "k": "a",
    "t": "call myFunction"
   },
   {
    "k": "b",
    "t": "call function myFunction()"
   },
   {
    "k": "c",
    "t": "myFunction()"
   },
   {
    "k": "d",
    "t": "function myFunction()"
   }
  ],
  "ans": [
   "c"
  ],
  "multi": false,
  "topic": "js",
  "rv": 1
 },
 {
  "id": 61,
  "q": "Có thể đặt mã JavaScript ở đâu trong trang web?",
  "ex": "Script có thể đặt ở <head>, <body> hoặc file .js ngoài.",
  "opts": [
   {
    "k": "a",
    "t": "Trong phần <head> hoặc <body>"
   },
   {
    "k": "b",
    "t": "Chỉ trong <head>"
   },
   {
    "k": "c",
    "t": "Chỉ trong <body>"
   },
   {
    "k": "d",
    "t": "Chỉ trong file riêng"
   }
  ],
  "ans": [
   "a"
  ],
  "multi": false,
  "topic": "js",
  "rv": 1
 },
 {
  "id": 62,
  "q": "Cách khai báo mảng nào đúng trong JavaScript?",
  "ex": "Mảng được khai báo bằng cặp ngoặc vuông [ ].",
  "opts": [
   {
    "k": "a",
    "t": "var colors = \"red\", \"green\", \"blue\""
   },
   {
    "k": "b",
    "t": "var colors = [\"red\", \"green\", \"blue\"]"
   },
   {
    "k": "c",
    "t": "var colors = (1:\"red\", 2:\"green\")"
   },
   {
    "k": "d",
    "t": "var colors = 1 = (\"red\")"
   }
  ],
  "ans": [
   "b"
  ],
  "multi": false,
  "topic": "js",
  "rv": 1
 },
 {
  "id": 63,
  "q": "Cách nào tạo một hàm trong JavaScript?",
  "ex": "Cú pháp: function tenHam() { ... }.",
  "opts": [
   {
    "k": "a",
    "t": "function = myFunction()"
   },
   {
    "k": "b",
    "t": "function:myFunction()"
   },
   {
    "k": "c",
    "t": "function myFunction()"
   },
   {
    "k": "d",
    "t": "new function myFunction()"
   }
  ],
  "ans": [
   "c"
  ],
  "multi": false,
  "topic": "js",
  "rv": 1
 },
 {
  "id": 64,
  "q": "Câu lệnh nào đúng để gọi script ngoài tên xxx.js?",
  "ex": "Thuộc tính src của thẻ <script> trỏ đến file JS ngoài.",
  "opts": [
   {
    "k": "a",
    "t": "<script href=\"xxx.js\"></script>"
   },
   {
    "k": "b",
    "t": "<script name=\"xxx.js\"></script>"
   },
   {
    "k": "c",
    "t": "<script src=\"xxx.js\"></script>"
   },
   {
    "k": "d",
    "t": "<script file=\"xxx.js\"></script>"
   }
  ],
  "ans": [
   "c"
  ],
  "multi": false,
  "topic": "js",
  "rv": 1
 },
 {
  "id": 65,
  "q": "Dùng cách nào biết được trình duyệt đang sử dụng ở máy client?",
  "ex": "Đối tượng navigator chứa thông tin trình duyệt, ví dụ navigator.appName.",
  "opts": [
   {
    "k": "a",
    "t": "client.navigator"
   },
   {
    "k": "b",
    "t": "window.browser"
   },
   {
    "k": "c",
    "t": "navigator.appName"
   },
   {
    "k": "d",
    "t": "document.browser"
   }
  ],
  "ans": [
   "c"
  ],
  "multi": false,
  "topic": "js",
  "rv": 1
 },
 {
  "id": 66,
  "q": "Sự kiện nào xảy ra khi người dùng kích vào một phần tử HTML?",
  "ex": "onclick được kích hoạt khi click phần tử.",
  "opts": [
   {
    "k": "a",
    "t": "onclick"
   },
   {
    "k": "b",
    "t": "onmouseclick"
   },
   {
    "k": "c",
    "t": "onchange"
   },
   {
    "k": "d",
    "t": "onmouseover"
   }
  ],
  "ans": [
   "a"
  ],
  "multi": false,
  "topic": "js",
  "rv": 1
 },
 {
  "id": 67,
  "q": "Câu lệnh nào khai báo một biến trong JavaScript?",
  "ex": "Dùng var (hoặc let, const) để khai báo biến.",
  "opts": [
   {
    "k": "a",
    "t": "v carName;"
   },
   {
    "k": "b",
    "t": "var carName;"
   },
   {
    "k": "c",
    "t": "variable carName;"
   },
   {
    "k": "d",
    "t": "dim carName;"
   }
  ],
  "ans": [
   "b"
  ],
  "multi": false,
  "topic": "js",
  "rv": 1
 },
 {
  "id": 68,
  "q": "Ngôn ngữ JavaScript có phân biệt chữ hoa, chữ thường không?",
  "ex": "JS phân biệt hoa thường: myVar và myvar là hai biến khác nhau.",
  "opts": [
   {
    "k": "a",
    "t": "Có"
   },
   {
    "k": "b",
    "t": "Không"
   },
   {
    "k": "c",
    "t": "Chỉ với biến"
   },
   {
    "k": "d",
    "t": "Chỉ với hàm"
   }
  ],
  "ans": [
   "a"
  ],
  "multi": false,
  "topic": "js",
  "rv": 1
 },
 {
  "id": 69,
  "q": "Cách viết câu lệnh IF nào sau đây đúng?",
  "ex": "Điều kiện đặt trong ngoặc tròn và dùng == để so sánh.",
  "opts": [
   {
    "k": "a",
    "t": "if i = 5 then"
   },
   {
    "k": "b",
    "t": "if i == 5 then"
   },
   {
    "k": "c",
    "t": "if (i == 5)"
   },
   {
    "k": "d",
    "t": "if i = 5"
   }
  ],
  "ans": [
   "c"
  ],
  "multi": false,
  "topic": "js",
  "rv": 1
 },
 {
  "id": 70,
  "q": "Cách nào làm tròn 7.25 tới số nguyên gần nhất trong JavaScript?",
  "ex": "Math.round(7.25) = 7.",
  "opts": [
   {
    "k": "a",
    "t": "rnd(7.25)"
   },
   {
    "k": "b",
    "t": "round(7.25)"
   },
   {
    "k": "c",
    "t": "Math.round(7.25)"
   },
   {
    "k": "d",
    "t": "Math.rnd(7.25)"
   }
  ],
  "ans": [
   "c"
  ],
  "multi": false,
  "topic": "js",
  "rv": 1
 },
 {
  "id": 71,
  "q": "Cách viết câu lệnh lặp for đúng trong JavaScript là?",
  "ex": "Các phần của for được ngăn cách bằng dấu chấm phẩy ;.",
  "opts": [
   {
    "k": "a",
    "t": "for (biến = giá trị đầu; điều kiện; giá trị tăng)"
   },
   {
    "k": "b",
    "t": "for (biến = giá trị đầu, điều kiện, giá trị tăng)"
   },
   {
    "k": "c",
    "t": "for biến = giá trị đầu to giá trị cuối"
   },
   {
    "k": "d",
    "t": "for (điều kiện; giá trị tăng)"
   }
  ],
  "ans": [
   "a"
  ],
  "multi": false,
  "topic": "js",
  "rv": 1
 },
 {
  "id": 72,
  "q": "Kiểm tra nếu biến i không bằng 5, câu lệnh nào đúng?",
  "ex": "Toán tử khác trong JS là != (hoặc !==).",
  "opts": [
   {
    "k": "a",
    "t": "if (i != 5)"
   },
   {
    "k": "b",
    "t": "if i <> 5"
   },
   {
    "k": "c",
    "t": "if (i <> 5)"
   },
   {
    "k": "d",
    "t": "if i =! 5 then"
   }
  ],
  "ans": [
   "a"
  ],
  "multi": false,
  "topic": "js",
  "rv": 1
 },
 {
  "id": 73,
  "q": "Hàm parseInt() dùng để làm gì?",
  "ex": "parseInt(\"12.5\") trả về 12.",
  "opts": [
   {
    "k": "a",
    "t": "Chuyển một chuỗi thành số thực"
   },
   {
    "k": "b",
    "t": "Chuyển một chuỗi thành số nguyên"
   },
   {
    "k": "c",
    "t": "Chuyển số thành chuỗi"
   },
   {
    "k": "d",
    "t": "Làm tròn số"
   }
  ],
  "ans": [
   "b"
  ],
  "multi": false,
  "topic": "js",
  "rv": 1
 },
 {
  "id": 74,
  "q": "Hàm parseFloat() dùng để làm gì?",
  "ex": "parseFloat(\"12.5\") trả về 12.5.",
  "opts": [
   {
    "k": "a",
    "t": "Chuyển một chuỗi thành số nguyên"
   },
   {
    "k": "b",
    "t": "Chuyển một chuỗi thành số thực"
   },
   {
    "k": "c",
    "t": "Chuyển số thành chuỗi"
   },
   {
    "k": "d",
    "t": "Làm tròn số"
   }
  ],
  "ans": [
   "b"
  ],
  "multi": false,
  "topic": "js",
  "rv": 1
 },
 {
  "id": 75,
  "q": "Vòng lặp while là dạng vòng lặp nào?",
  "ex": "while kiểm tra điều kiện trước mỗi lần lặp, số lần lặp không biết trước.",
  "opts": [
   {
    "k": "a",
    "t": "Xác định, xét điều kiện rồi mới lặp"
   },
   {
    "k": "b",
    "t": "Không xác định và xét điều kiện rồi mới lặp"
   },
   {
    "k": "c",
    "t": "Không xác định và lặp rồi mới xét điều kiện"
   },
   {
    "k": "d",
    "t": "Lặp vô hạn"
   }
  ],
  "ans": [
   "b"
  ],
  "multi": false,
  "topic": "js",
  "rv": 1
 },
 {
  "id": 76,
  "q": "Vòng lặp do...while là dạng vòng lặp nào?",
  "ex": "do...while thực hiện thân vòng lặp ít nhất một lần rồi mới kiểm tra điều kiện.",
  "opts": [
   {
    "k": "a",
    "t": "Không xác định và xét điều kiện rồi mới lặp"
   },
   {
    "k": "b",
    "t": "Không xác định và lặp rồi mới xét điều kiện"
   },
   {
    "k": "c",
    "t": "Xác định số lần lặp"
   },
   {
    "k": "d",
    "t": "Chỉ lặp một lần"
   }
  ],
  "ans": [
   "b"
  ],
  "multi": false,
  "topic": "js",
  "rv": 1
 },
 {
  "id": 77,
  "q": "Lệnh break kết hợp với vòng for dùng để làm gì?",
  "ex": "break thoát khỏi vòng lặp; bỏ qua lần lặp hiện tại là continue.",
  "opts": [
   {
    "k": "a",
    "t": "Ngưng vòng for nếu gặp lệnh này"
   },
   {
    "k": "b",
    "t": "Bỏ qua lần lặp hiện tại"
   },
   {
    "k": "c",
    "t": "Lặp lại từ đầu"
   },
   {
    "k": "d",
    "t": "Kết thúc chương trình"
   }
  ],
  "ans": [
   "a"
  ],
  "multi": false,
  "topic": "js",
  "rv": 1
 },
 {
  "id": 78,
  "q": "Biến trong JavaScript được khai báo thế nào?",
  "ex": "JS dùng var/let/const; var x=5; hoặc var x; đều hợp lệ.",
  "opts": [
   {
    "k": "a",
    "t": "int x = 5;"
   },
   {
    "k": "b",
    "t": "var x = 5; var x;"
   },
   {
    "k": "c",
    "t": "$x = 5;"
   },
   {
    "k": "d",
    "t": "dim x"
   }
  ],
  "ans": [
   "b"
  ],
  "multi": false,
  "topic": "js",
  "rv": 1
 },
 {
  "id": 79,
  "q": "Kiểu gán nào sau đây KHÔNG hợp lệ trong JavaScript?",
  "ex": "Không tồn tại toán tử -*=.",
  "opts": [
   {
    "k": "a",
    "t": "x += y"
   },
   {
    "k": "b",
    "t": "x -= y"
   },
   {
    "k": "c",
    "t": "x *= y"
   },
   {
    "k": "d",
    "t": "x -*= y"
   }
  ],
  "ans": [
   "d"
  ],
  "multi": false,
  "topic": "js",
  "rv": 1
 },
 {
  "id": 80,
  "q": "Để gộp chuỗi trong JavaScript ta dùng ký hiệu nào?",
  "ex": "Toán tử + nối chuỗi trong JS (. là của PHP).",
  "opts": [
   {
    "k": "a",
    "t": "+"
   },
   {
    "k": "b",
    "t": "&"
   },
   {
    "k": "c",
    "t": "."
   },
   {
    "k": "d",
    "t": "||"
   }
  ],
  "ans": [
   "a"
  ],
  "multi": false,
  "topic": "js",
  "rv": 1
 },
 {
  "id": 81,
  "q": "Sự kiện nào sau đây KHÔNG có trong Form?",
  "ex": "Không có sự kiện oncharge; sự kiện đúng là onchange.",
  "opts": [
   {
    "k": "a",
    "t": "Onchange"
   },
   {
    "k": "b",
    "t": "Onblur"
   },
   {
    "k": "c",
    "t": "Onfocus"
   },
   {
    "k": "d",
    "t": "Oncharge"
   }
  ],
  "ans": [
   "d"
  ],
  "multi": false,
  "topic": "js",
  "rv": 1
 },
 {
  "id": 82,
  "q": "Ký hiệu nào dùng để tạo một tab trong chuỗi JavaScript?",
  "ex": "\\t là tab, \\n xuống dòng, \\b backspace.",
  "opts": [
   {
    "k": "a",
    "t": "\\n"
   },
   {
    "k": "b",
    "t": "\\t"
   },
   {
    "k": "c",
    "t": "\\b"
   },
   {
    "k": "d",
    "t": "\\r"
   }
  ],
  "ans": [
   "b"
  ],
  "multi": false,
  "topic": "js",
  "rv": 1
 },
 {
  "id": 83,
  "q": "Từ nào sau đây KHÔNG phải từ khóa trong JavaScript?",
  "ex": "\"continues\" không phải từ khóa (đúng là continue).",
  "opts": [
   {
    "k": "a",
    "t": "continue"
   },
   {
    "k": "b",
    "t": "break"
   },
   {
    "k": "c",
    "t": "function"
   },
   {
    "k": "d",
    "t": "continues"
   }
  ],
  "ans": [
   "d"
  ],
  "multi": false,
  "topic": "js",
  "rv": 1
 },
 {
  "id": 84,
  "q": "Để chèn ký tự đặc biệt dấu \" vào chuỗi JavaScript ta viết thế nào?",
  "ex": "Dùng ký tự thoát \\\" để chèn dấu nháy kép vào trong chuỗi.",
  "opts": [
   {
    "k": "a",
    "t": "document.write(\" \\\"This text inside quotes.\\\" \");"
   },
   {
    "k": "b",
    "t": "document.write(\" \"This text\" \");"
   },
   {
    "k": "c",
    "t": "document.write(\" //\"text//\" \");"
   },
   {
    "k": "d",
    "t": "document.write(\" <q>text\"); "
   }
  ],
  "ans": [
   "a"
  ],
  "multi": false,
  "topic": "js",
  "rv": 1
 },
 {
  "id": 85,
  "q": "Để khai báo mảng trong JavaScript ta dùng ký hiệu nào?",
  "ex": "Mảng dùng [ ], object dùng { }.",
  "opts": [
   {
    "k": "a",
    "t": "{ }"
   },
   {
    "k": "b",
    "t": "( )"
   },
   {
    "k": "c",
    "t": "< >"
   },
   {
    "k": "d",
    "t": "[ ]"
   }
  ],
  "ans": [
   "d"
  ],
  "multi": false,
  "topic": "js",
  "rv": 1
 },
 {
  "id": 86,
  "q": "Biểu thức 15<<2 (dịch trái 2 bit) có kết quả là bao nhiêu?",
  "ex": "Dịch trái 2 bit tương đương nhân 4: 15*4 = 60.",
  "opts": [
   {
    "k": "a",
    "t": "30"
   },
   {
    "k": "b",
    "t": "60"
   },
   {
    "k": "c",
    "t": "45"
   },
   {
    "k": "d",
    "t": "15"
   }
  ],
  "ans": [
   "b"
  ],
  "multi": false,
  "topic": "js",
  "rv": 1
 },
 {
  "id": 87,
  "q": "Từ khóa this trong JavaScript thể hiện điều gì?",
  "ex": "this chỉ đối tượng hiện thời trong ngữ cảnh gọi hàm/phương thức.",
  "opts": [
   {
    "k": "a",
    "t": "Đối tượng hiện thời (đối tượng đang gọi phương thức/hàm)"
   },
   {
    "k": "b",
    "t": "Đối tượng cha"
   },
   {
    "k": "c",
    "t": "Biến toàn cục"
   },
   {
    "k": "d",
    "t": "Một hàm tạo mảng"
   }
  ],
  "ans": [
   "a"
  ],
  "multi": false,
  "topic": "js",
  "rv": 1
 },
 {
  "id": 88,
  "q": "Cho đoạn code:\nvar a = [1, 2, 3];\nvar b = [1, 2, 3];\nvar c = '1,2,3';\nconsole.log(a == c);\nconsole.log(b == c);\nconsole.log(a == b);\nKết quả là gì?",
  "ex": "Mảng so sánh với chuỗi được ép thành \"1,2,3\" nên bằng nhau; hai mảng so sánh bằng tham chiếu nên khác nhau.",
  "opts": [
   {
    "k": "a",
    "t": "true, true, false"
   },
   {
    "k": "b",
    "t": "true, false, false"
   },
   {
    "k": "c",
    "t": "false, false, false"
   },
   {
    "k": "d",
    "t": "true, true, true"
   }
  ],
  "ans": [
   "a"
  ],
  "multi": false,
  "topic": "js",
  "rv": 1
 },
 {
  "id": 89,
  "q": "Cho đoạn code:\nvar a = [9];\nvar b = [10];\nconsole.log(a == 9);\nconsole.log(b == 10);\nconsole.log(a < b);\nKết quả là gì?",
  "ex": "[9] ép thành \"9\" == 9 đúng; a<b so sánh hai chuỗi \"9\" < \"10\" theo thứ tự từ điển nên sai.",
  "opts": [
   {
    "k": "a",
    "t": "true true true"
   },
   {
    "k": "b",
    "t": "false false true"
   },
   {
    "k": "c",
    "t": "true true false"
   },
   {
    "k": "d",
    "t": "false true false"
   }
  ],
  "ans": [
   "c"
  ],
  "multi": false,
  "topic": "js",
  "rv": 1
 },
 {
  "id": 90,
  "q": "Cho đoạn code:\nlet i = 0;\nconst arr = new Array(5);\narr.forEach(() => i++);\nconsole.log(i);\nKết quả là gì?",
  "ex": "new Array(5) tạo mảng thưa không có phần tử thực; forEach bỏ qua ô trống nên i vẫn bằng 0.",
  "opts": [
   {
    "k": "a",
    "t": "0"
   },
   {
    "k": "b",
    "t": "5"
   },
   {
    "k": "c",
    "t": "undefined"
   },
   {
    "k": "d",
    "t": "Lỗi"
   }
  ],
  "ans": [
   "a"
  ],
  "multi": false,
  "topic": "js",
  "rv": 1
 },
 {
  "id": 91,
  "q": "Hàm sau có lấy được phần tử lớn nhất cho mọi mảng không?\nfunction greatestNumberInArray(arr) {\n let greatest = 0;\n for (let i = 0; i < arr.length; i++) {\n  if (greatest < arr[i]) greatest = arr[i];\n }\n return greatest;\n}",
  "ex": "Với mảng toàn số âm, kết quả sai vì greatest khởi tạo bằng 0.",
  "opts": [
   {
    "k": "a",
    "t": "Có"
   },
   {
    "k": "b",
    "t": "Không"
   }
  ],
  "ans": [
   "b"
  ],
  "multi": false,
  "topic": "js",
  "rv": 1
 },
 {
  "id": 92,
  "q": "Hai cách a (reduce với spread) và b (vòng for) tạo cùng một object từ mảng. Cách nào tối ưu hơn?\nconst a = arr.reduce((acc, el, i) => ({ ...acc, [el]: i }), {});\nconst b = {};\nfor (let i = 0; i < arr.length; i++) { b[arr[i]] = i; }",
  "ex": "Cách a tạo object mới và sao chép toàn bộ ở mỗi vòng lặp (O(n²)), còn b chỉ gán trực tiếp (O(n)).",
  "opts": [
   {
    "k": "a",
    "t": "a"
   },
   {
    "k": "b",
    "t": "b"
   }
  ],
  "ans": [
   "b"
  ],
  "multi": false,
  "topic": "js",
  "rv": 1
 },
 {
  "id": 93,
  "q": "Kết quả là gì?\nconst arr = [x => x * 1, x => x * 2, x => x * 3, x => x * 4];\nconsole.log(arr.reduce((agg, el) => agg + el(agg), 1));",
  "ex": "agg: 1 -> 1+1*1=2 -> 2+2*2=6 -> 6+6*3=24 -> 24+24*4=120.",
  "opts": [
   {
    "k": "a",
    "t": "10"
   },
   {
    "k": "b",
    "t": "24"
   },
   {
    "k": "c",
    "t": "30"
   },
   {
    "k": "d",
    "t": "120"
   }
  ],
  "ans": [
   "d"
  ],
  "multi": false,
  "topic": "js",
  "rv": 1
 },
 {
  "id": 94,
  "q": "Cho đoạn code:\nconst ar = [5, 1, 3, 7, 25];\nconst ar1 = ar;\nconsole.log(ar1.sort());\n([5, 25].indexOf(ar[1]) != -1 && console.log(ar.reverse())) || (ar[3] == 25 && console.log(ar));\nconsole.log(ar1);\nKết quả (theo thứ tự các dòng in) là?",
  "ex": "sort() mặc định so chuỗi nên ra [1,25,3,5,7] và sắp xếp tại chỗ; ar[1]=25 nằm trong [5,25] nên reverse() in [7,5,3,25,1]; console.log trả undefined nên chạy tiếp vế || nhưng ar[3]==25 và in lại cùng mảng; ar và ar1 là cùng một tham chiếu.",
  "opts": [
   {
    "k": "a",
    "t": "[1, 25, 3, 5, 7] [1, 25, 3, 5, 7] [7, 5, 3, 25, 1] [7, 5, 3, 25, 1]"
   },
   {
    "k": "b",
    "t": "[1, 3, 5, 7, 25] [25, 7, 5, 3, 1] [25, 7, 5, 3, 1] [25, 7, 5, 3, 1]"
   },
   {
    "k": "c",
    "t": "[1, 25, 3, 5, 7] [7, 5, 3, 25, 1] [7, 5, 3, 25, 1] [7, 5, 3, 25, 1]"
   },
   {
    "k": "d",
    "t": "[1, 25, 3, 5, 7] [7, 5, 3, 25, 1] [1, 25, 3, 5, 7] [7, 5, 3, 25, 1]"
   }
  ],
  "ans": [
   "c"
  ],
  "multi": false,
  "topic": "js",
  "rv": 1
 },
 {
  "id": 95,
  "q": "Cho đoạn code:\nconst arr1 = ['a', 'b', 'c'];\nconst arr2 = ['b', 'c', 'a'];\nconsole.log(arr1.sort() === arr1, arr2.sort() == arr2, arr1.sort() === arr2.sort());\nKết quả là gì?",
  "ex": "sort() trả về chính mảng gốc nên hai so sánh đầu true; arr1 và arr2 là hai mảng khác nhau nên so sánh thứ ba false.",
  "opts": [
   {
    "k": "a",
    "t": "true true true"
   },
   {
    "k": "b",
    "t": "true true false"
   },
   {
    "k": "c",
    "t": "false false false"
   },
   {
    "k": "d",
    "t": "true false false"
   }
  ],
  "ans": [
   "b"
  ],
  "multi": false,
  "topic": "js",
  "rv": 1
 },
 {
  "id": 96,
  "q": "Cho đoạn code:\nfunction ArrayBoolean() {\n if ([] == true && [1] == true) return [true, true];\n else if ([] == true && [1] == false) return [true, false];\n else if ([] == false && [1] == true) return [false, true];\n else return [false, false];\n}\nArrayBoolean();\nKết quả là gì?",
  "ex": "[] -> \"\" -> 0 nên [] == false đúng, [] == true sai; [1] -> 1 nên [1] == true đúng.",
  "opts": [
   {
    "k": "a",
    "t": "[true, true]"
   },
   {
    "k": "b",
    "t": "[true, false]"
   },
   {
    "k": "c",
    "t": "[false, true]"
   },
   {
    "k": "d",
    "t": "[false, false]"
   }
  ],
  "ans": [
   "c"
  ],
  "multi": false,
  "topic": "js",
  "rv": 1
 },
 {
  "id": 97,
  "q": "Cho đoạn code:\nlet dog = {\n breed: 'Border Collie',\n sound: 'Wooh',\n getBreed: () => { return this.breed; },\n getSound: function() { return this.sound; }\n};\nconsole.log(dog.getBreed(), dog.getSound());",
  "ex": "Arrow function không có this riêng nên this.breed không trỏ tới dog (undefined); hàm thường thì this là dog nên trả \"Wooh\".",
  "opts": [
   {
    "k": "a",
    "t": "Border Collie, Wooh"
   },
   {
    "k": "b",
    "t": "undefined, undefined"
   },
   {
    "k": "c",
    "t": "undefined, Wooh"
   },
   {
    "k": "d",
    "t": "Border Collie, undefined"
   }
  ],
  "ans": [
   "c"
  ],
  "multi": false,
  "topic": "js",
  "rv": 1
 },
 {
  "id": 98,
  "q": "Đoạn code sau cho kết quả thế nào?\nconst person = { name: 'duthaho' };\nfunction sayHi(age) { return `${this.name} is ${age}`; }\nconsole.log(sayHi.call(person, 69));\nconsole.log(sayHi.bind(person, 69));",
  "ex": "call gọi hàm ngay; bind trả về một hàm mới (bound function), không gọi nên in ra function.",
  "opts": [
   {
    "k": "a",
    "t": "duthaho is 69 duthaho is 69"
   },
   {
    "k": "b",
    "t": "undefined is 69 function"
   },
   {
    "k": "c",
    "t": "duthaho is 69 undefined"
   },
   {
    "k": "d",
    "t": "duthaho is 69 function"
   }
  ],
  "ans": [
   "d"
  ],
  "multi": false,
  "topic": "js",
  "rv": 1
 },
 {
  "id": 99,
  "q": "Kết quả đoạn code sau?\nfunction withVar() { const b = () => a; var a = 24; return b; }\nfunction withLet() { const b = () => a; let a = 24; return b; }\nfunction changingValue() { let a = 24; const b = () => a; a = 42; return b; }\nconsole.log(withVar()());\nconsole.log(withLet()());\nconsole.log(changingValue()());",
  "ex": "Closure lấy biến theo tham chiếu; b chỉ được gọi sau khi a đã gán, nên cho 24 và 24; ở hàm thứ ba a đã đổi thành 42.",
  "opts": [
   {
    "k": "a",
    "t": "24 24 24"
   },
   {
    "k": "b",
    "t": "undefined 24 42"
   },
   {
    "k": "c",
    "t": "24 24 42"
   },
   {
    "k": "d",
    "t": "24 ReferenceError 42"
   }
  ],
  "ans": [
   "c"
  ],
  "multi": false,
  "topic": "js",
  "rv": 1
 },
 {
  "id": 100,
  "q": "Kết quả của câu lệnh console.log(fetch) là gì?",
  "ex": "Trình duyệt và Node 18+ có fetch (in ra hàm); môi trường cũ không có sẽ báo ReferenceError.",
  "opts": [
   {
    "k": "a",
    "t": "Hàm fetch"
   },
   {
    "k": "b",
    "t": "undefined"
   },
   {
    "k": "c",
    "t": "Phụ thuộc môi trường chạy (It depends)"
   },
   {
    "k": "d",
    "t": "ReferenceError luôn xảy ra"
   }
  ],
  "ans": [
   "c"
  ],
  "multi": false,
  "topic": "js",
  "rv": 1
 },
 {
  "id": 101,
  "q": "Cho đoạn code:\nconst a = 0.1;\nconst b = 0.2;\nconst c = 0.3;\nconsole.log(a + b === c);\nKết quả là gì?",
  "ex": "0.1+0.2 = 0.30000000000000004 do sai số số thực dấu phẩy động nên khác 0.3.",
  "opts": [
   {
    "k": "a",
    "t": "true"
   },
   {
    "k": "b",
    "t": "false"
   }
  ],
  "ans": [
   "b"
  ],
  "multi": false,
  "topic": "js",
  "rv": 1
 },
 {
  "id": 102,
  "q": "Đoạn code sau cho kết quả gì?\nbar();\nvar bar;\nfunction bar() { console.log('first'); }\nbar = function () { console.log('second'); };\nbar();\nfoo();\nfunction foo() { console.log(1); }\nvar foo = function () { console.log(2); };\nfunction foo() { console.log(3); }\nfoo();",
  "ex": "Khai báo hàm được hoist nên bar() đầu tiên in first (var bar không ghi đè trước khi chạy); sau khi gán bar in second. Với foo, khai báo hàm sau cùng (in 3) thắng nên foo() đầu in 3; sau đó foo được gán hàm in 2.",
  "opts": [
   {
    "k": "a",
    "t": "first second 1 2"
   },
   {
    "k": "b",
    "t": "first second 3 2"
   },
   {
    "k": "c",
    "t": "undefined second 3 2"
   },
   {
    "k": "d",
    "t": "TypeError"
   }
  ],
  "ans": [
   "b"
  ],
  "multi": false,
  "topic": "js",
  "rv": 1
 },
 {
  "id": 103,
  "q": "Cho đoạn code:\nfunction sayHi() { return (() => 0)(); }\nconsole.log(typeof sayHi());",
  "ex": "IIFE arrow trả về 0 nên typeof là \"number\".",
  "opts": [
   {
    "k": "a",
    "t": "undefined"
   },
   {
    "k": "b",
    "t": "number"
   },
   {
    "k": "c",
    "t": "function"
   },
   {
    "k": "d",
    "t": "object"
   }
  ],
  "ans": [
   "b"
  ],
  "multi": false,
  "topic": "js",
  "rv": 1
 },
 {
  "id": 104,
  "q": "Cho đoạn code:\nconst a = { stringField: 'Joe', numberField: 123, dateField: new Date('1995-12-17T03:24:00'), nestedField: { field: 'Nested' } };\nconst b = JSON.parse(JSON.stringify(a));\nconsole.log(a.stringField === b.stringField, a.numberField === b.numberField, a.dateField === b.dateField, a.nestedField.field === b.nestedField.field);",
  "ex": "JSON chuyển Date thành chuỗi nên b.dateField là string, không bằng Date gốc; các trường còn lại giữ nguyên giá trị.",
  "opts": [
   {
    "k": "a",
    "t": "true true true true"
   },
   {
    "k": "b",
    "t": "true true false true"
   },
   {
    "k": "c",
    "t": "false true false true"
   },
   {
    "k": "d",
    "t": "true false false true"
   }
  ],
  "ans": [
   "b"
  ],
  "multi": false,
  "topic": "js",
  "rv": 1
 },
 {
  "id": 105,
  "q": "Kết quả của đoạn code:\nconst notifications = 1;\nconsole.log(`You have ${notifications} notification${notifications !== 1 && 's'}`);",
  "ex": "notifications !== 1 là false nên false && 's' = false, được chèn vào chuỗi thành \"false\".",
  "opts": [
   {
    "k": "a",
    "t": "You have 1 notification"
   },
   {
    "k": "b",
    "t": "You have 1 notifications"
   },
   {
    "k": "c",
    "t": "You have 1 notificationfalse"
   },
   {
    "k": "d",
    "t": "You have 1 notificationundefined"
   }
  ],
  "ans": [
   "c"
  ],
  "multi": false,
  "topic": "js",
  "rv": 1
 },
 {
  "id": 106,
  "q": "Kết quả của đoạn code:\nconst compare = a => a === a;\nconsole.log(compare(null));\nconsole.log(compare(undefined));\nconsole.log(compare(NaN));\nconsole.log(compare([NaN]));",
  "ex": "NaN không bằng chính nó; mọi giá trị khác (kể cả mảng chứa NaN, cùng một tham chiếu) đều bằng chính nó.",
  "opts": [
   {
    "k": "a",
    "t": "true true true true"
   },
   {
    "k": "b",
    "t": "true true false true"
   },
   {
    "k": "c",
    "t": "true false false true"
   },
   {
    "k": "d",
    "t": "false false false false"
   }
  ],
  "ans": [
   "b"
  ],
  "multi": false,
  "topic": "js",
  "rv": 1
 },
 {
  "id": 107,
  "q": "Cho đoạn code:\nconst n = 5;\nconsole.log(1..n);",
  "ex": "1. là số 1 và .n là truy cập thuộc tính n của Number, không tồn tại nên undefined.",
  "opts": [
   {
    "k": "a",
    "t": "5"
   },
   {
    "k": "b",
    "t": "undefined"
   },
   {
    "k": "c",
    "t": "1.5"
   },
   {
    "k": "d",
    "t": "SyntaxError"
   }
  ],
  "ans": [
   "b"
  ],
  "multi": false,
  "topic": "js",
  "rv": 1
 },
 {
  "id": 108,
  "q": "Cho đoạn code:\nconst a = { stringField: 'Joe', nestedField: { field: 'Nested' }, functionField: () => 'aReturn' };\nconst b = Object.assign({}, a);\nb.stringField = 'Bob';\nb.nestedField.field = 'Changed';\nb.functionField = () => 'bReturn';\nconsole.log(a.stringField, a.nestedField.field, a.functionField());",
  "ex": "Object.assign chỉ sao chép nông: nestedField dùng chung tham chiếu nên bị đổi, còn thuộc tính nguyên thủy và hàm được gán lại chỉ trong b.",
  "opts": [
   {
    "k": "a",
    "t": "Bob Changed bReturn"
   },
   {
    "k": "b",
    "t": "Joe Nested aReturn"
   },
   {
    "k": "c",
    "t": "Joe Changed aReturn"
   },
   {
    "k": "d",
    "t": "Bob Nested bReturn"
   }
  ],
  "ans": [
   "c"
  ],
  "multi": false,
  "topic": "js",
  "rv": 1
 },
 {
  "id": 109,
  "q": "Cho đoạn code:\nconst url = 'quiz.duthaho.com';\nconst { length: ln, [ln - 1]: domain = 'quiz' } = url.split('.').filter(Boolean);\nconsole.log(domain);",
  "ex": "Mảng có 3 phần tử, ln = 3 nên [ln-1] là chỉ số 2 -> \"com\".",
  "opts": [
   {
    "k": "a",
    "t": "\"quiz\""
   },
   {
    "k": "b",
    "t": "\"duthaho\""
   },
   {
    "k": "c",
    "t": "\"com\""
   },
   {
    "k": "d",
    "t": "undefined"
   }
  ],
  "ans": [
   "c"
  ],
  "multi": false,
  "topic": "js",
  "rv": 1
 },
 {
  "id": 110,
  "q": "Cho đoạn code:\nconst obj = { a: 'one', b: 'two', a: 'three' };\nconsole.log(obj);",
  "ex": "Khóa trùng thì giá trị sau ghi đè, nhưng vị trí khóa vẫn là vị trí đầu tiên.",
  "opts": [
   {
    "k": "a",
    "t": "{a: \"three\", b: \"two\"}"
   },
   {
    "k": "b",
    "t": "{a: \"one\", b: \"two\"}"
   },
   {
    "k": "c",
    "t": "{b: \"two\", a: \"three\"}"
   },
   {
    "k": "d",
    "t": "SyntaxError"
   }
  ],
  "ans": [
   "a"
  ],
  "multi": false,
  "topic": "js",
  "rv": 1
 },
 {
  "id": 111,
  "q": "Cho đoạn code:\nconst user = { name: 'lao Hac', age: 69, pet: { type: 'cho', name: 'vang' } };\nObject.freeze(user);\nuser.pet.name = 'shiba';\nconsole.log(user.pet.name);",
  "ex": "Object.freeze chỉ đóng băng nông, object lồng bên trong (pet) vẫn sửa được.",
  "opts": [
   {
    "k": "a",
    "t": "shiba"
   },
   {
    "k": "b",
    "t": "vang"
   },
   {
    "k": "c",
    "t": "TypeError"
   },
   {
    "k": "d",
    "t": "undefined"
   }
  ],
  "ans": [
   "a"
  ],
  "multi": false,
  "topic": "js",
  "rv": 1
 },
 {
  "id": 112,
  "q": "Kết quả của:\nconst obj = { 1: 1, 2: 2, 3: 3 };\nconsole.log(Object.keys(obj), Object.values(obj));",
  "ex": "Khóa object luôn là chuỗi nên Object.keys trả về chuỗi, còn giá trị giữ kiểu số.",
  "opts": [
   {
    "k": "a",
    "t": "[1, 2, 3] [1, 2, 3]"
   },
   {
    "k": "b",
    "t": "[\"1\", \"2\", \"3\"] [1, 2, 3]"
   },
   {
    "k": "c",
    "t": "[\"1\", \"2\", \"3\"] [\"1\", \"2\", \"3\"]"
   },
   {
    "k": "d",
    "t": "[1, 2, 3] [\"1\", \"2\", \"3\"]"
   }
  ],
  "ans": [
   "b"
  ],
  "multi": false,
  "topic": "js",
  "rv": 1
 },
 {
  "id": 113,
  "q": "Cho đoạn code:\nconst obj = { 1: 'a', 2: 'b', 3: 'c' };\nconst set = new Set([1, 2, 3, 4, 5]);\nobj.hasOwnProperty('1');\nobj.hasOwnProperty(1);\nset.has('1');\nset.has(1);\nKết quả bốn lệnh lần lượt là?",
  "ex": "Khóa object được ép sang chuỗi nên cả '1' và 1 đều có; Set phân biệt kiểu nên '1' không có, 1 có.",
  "opts": [
   {
    "k": "a",
    "t": "true true false true"
   },
   {
    "k": "b",
    "t": "true false false true"
   },
   {
    "k": "c",
    "t": "true true true true"
   },
   {
    "k": "d",
    "t": "false true false true"
   }
  ],
  "ans": [
   "a"
  ],
  "multi": false,
  "topic": "js",
  "rv": 1
 },
 {
  "id": 114,
  "q": "Đoạn code cho kết quả gì?\nconst a = {};\nconst b = { key: 'b' };\nconst c = { key: 'c' };\na[b] = 123;\na[c] = 456;\nconsole.log(a[b]);",
  "ex": "Khóa object bị ép thành \"[object Object]\" nên b và c dùng cùng một khóa, giá trị sau ghi đè.",
  "opts": [
   {
    "k": "a",
    "t": "123"
   },
   {
    "k": "b",
    "t": "456"
   },
   {
    "k": "c",
    "t": "undefined"
   },
   {
    "k": "d",
    "t": "TypeError"
   }
  ],
  "ans": [
   "b"
  ],
  "multi": false,
  "topic": "js",
  "rv": 1
 },
 {
  "id": 115,
  "q": "Kết quả của đoạn code:\nconst scrambled = { 2: 'e', 5: 'o', 1: 'h', 4: 'l', 3: 'l' };\nconsole.log(Object.values(scrambled).reduce((agg, el) => agg + el, ''));",
  "ex": "Khóa là số nguyên được duyệt theo thứ tự tăng dần 1..5 nên ghép lại thành \"hello\".",
  "opts": [
   {
    "k": "a",
    "t": "hello"
   },
   {
    "k": "b",
    "t": "eholl"
   },
   {
    "k": "c",
    "t": "Lỗi"
   },
   {
    "k": "d",
    "t": "undefined"
   }
  ],
  "ans": [
   "a"
  ],
  "multi": false,
  "topic": "js",
  "rv": 1
 },
 {
  "id": 116,
  "q": "Kết quả của đoạn code:\nlet b = '4';\nconsole.log(b++ + 3, b);",
  "ex": "b++ trả giá trị cũ rồi ép thành số: 4 + 3 = 7; sau đó b = 5.",
  "opts": [
   {
    "k": "a",
    "t": "43 5"
   },
   {
    "k": "b",
    "t": "7 4"
   },
   {
    "k": "c",
    "t": "7 5"
   },
   {
    "k": "d",
    "t": "43 4"
   }
  ],
  "ans": [
   "c"
  ],
  "multi": false,
  "topic": "js",
  "rv": 1
 },
 {
  "id": 117,
  "q": "Kết quả của đoạn code:\nconsole.log(1 < 2 < 3);\nconsole.log(3 > 2 > 1);",
  "ex": "1<2 là true -> true<3 (1<3) đúng; 3>2 là true -> true>1 (1>1) sai.",
  "opts": [
   {
    "k": "a",
    "t": "true true"
   },
   {
    "k": "b",
    "t": "true false"
   },
   {
    "k": "c",
    "t": "false true"
   },
   {
    "k": "d",
    "t": "false false"
   }
  ],
  "ans": [
   "b"
  ],
  "multi": false,
  "topic": "js",
  "rv": 1
 },
 {
  "id": 118,
  "q": "Cấu trúc đơn giản của một trang HTML được khai báo theo thứ tự nào?",
  "ex": "Thẻ html bao ngoài cùng, trong đó head đứng trước body.",
  "opts": [
   {
    "k": "a",
    "t": "BODY, HEAD, HTML"
   },
   {
    "k": "b",
    "t": "HEAD, BODY, HTML"
   },
   {
    "k": "c",
    "t": "HTML, BODY, HEAD"
   },
   {
    "k": "d",
    "t": "HTML, HEAD, BODY"
   }
  ],
  "ans": [
   "d"
  ],
  "multi": false,
  "topic": "ht",
  "rv": 1
 },
 {
  "id": 119,
  "q": "Để trình bày một đoạn văn bản trong tài liệu HTML ta dùng thẻ nào?",
  "ex": "<p> là thẻ đoạn văn.",
  "opts": [
   {
    "k": "a",
    "t": "<br>"
   },
   {
    "k": "b",
    "t": "<p>"
   },
   {
    "k": "c",
    "t": "<h1>"
   },
   {
    "k": "d",
    "t": "<hr>"
   }
  ],
  "ans": [
   "b"
  ],
  "multi": false,
  "topic": "ht",
  "rv": 1
 },
 {
  "id": 120,
  "q": "Để khai báo một vị trí được đánh dấu (neo) trên trang web ta dùng thẻ <a> với thuộc tính nào?",
  "ex": "<a name=\"...\"> hoặc id tạo neo để liên kết đến bằng #.",
  "opts": [
   {
    "k": "a",
    "t": "name"
   },
   {
    "k": "b",
    "t": "href"
   },
   {
    "k": "c",
    "t": "src"
   },
   {
    "k": "d",
    "t": "target"
   }
  ],
  "ans": [
   "a"
  ],
  "multi": false,
  "topic": "ht",
  "rv": 1
 },
 {
  "id": 121,
  "q": "Để chèn hình ảnh vào trang web ta dùng thẻ nào?",
  "ex": "<img src=\"...\"> chèn ảnh.",
  "opts": [
   {
    "k": "a",
    "t": "<picture>"
   },
   {
    "k": "b",
    "t": "<img>"
   },
   {
    "k": "c",
    "t": "<image>"
   },
   {
    "k": "d",
    "t": "<src>"
   }
  ],
  "ans": [
   "b"
  ],
  "multi": false,
  "topic": "ht",
  "rv": 1
 },
 {
  "id": 122,
  "q": "Để hiển thị thông tin như tác giả, địa chỉ, chữ ký trong tài liệu HTML ta dùng thẻ nào?",
  "ex": "<address> dành cho thông tin liên hệ.",
  "opts": [
   {
    "k": "a",
    "t": "<address>"
   },
   {
    "k": "b",
    "t": "<sign>"
   },
   {
    "k": "c",
    "t": "<author>"
   },
   {
    "k": "d",
    "t": "<info>"
   }
  ],
  "ans": [
   "a"
  ],
  "multi": false,
  "topic": "ht",
  "rv": 1
 },
 {
  "id": 123,
  "q": "Để khai báo một danh sách có thứ tự (đánh số) ta sử dụng thẻ nào?",
  "ex": "<ol> là danh sách có thứ tự, <ul> không thứ tự; <li> chỉ là mục. Đáp án gốc ghi <li> chưa đúng.",
  "opts": [
   {
    "k": "a",
    "t": "<li>"
   },
   {
    "k": "b",
    "t": "<ul>"
   },
   {
    "k": "c",
    "t": "<ol>"
   },
   {
    "k": "d",
    "t": "<dl>"
   }
  ],
  "ans": [
   "c"
  ],
  "multi": false,
  "topic": "ht",
  "rv": 1
 },
 {
  "id": 124,
  "q": "Để khai báo một bảng trên trang web ta dùng thẻ nào?",
  "ex": "<table> tạo bảng, <tr> hàng, <td> ô.",
  "opts": [
   {
    "k": "a",
    "t": "<tab>"
   },
   {
    "k": "b",
    "t": "<tr>"
   },
   {
    "k": "c",
    "t": "<table>"
   },
   {
    "k": "d",
    "t": "<td>"
   }
  ],
  "ans": [
   "c"
  ],
  "multi": false,
  "topic": "ht",
  "rv": 1
 },
 {
  "id": 125,
  "q": "Để khai báo một hàng trong bảng ta dùng thẻ nào?",
  "ex": "<tr> = table row.",
  "opts": [
   {
    "k": "a",
    "t": "<tr>"
   },
   {
    "k": "b",
    "t": "<td>"
   },
   {
    "k": "c",
    "t": "<th>"
   },
   {
    "k": "d",
    "t": "<row>"
   }
  ],
  "ans": [
   "a"
  ],
  "multi": false,
  "topic": "ht",
  "rv": 1
 },
 {
  "id": 126,
  "q": "Thuộc tính nào giúp ô trong bảng kéo rộng ra nhiều hàng?",
  "ex": "rowspan gộp ô theo chiều dọc (nhiều hàng); colspan gộp theo cột.",
  "opts": [
   {
    "k": "a",
    "t": "Colspan"
   },
   {
    "k": "b",
    "t": "Cellpadding"
   },
   {
    "k": "c",
    "t": "Rowspan"
   },
   {
    "k": "d",
    "t": "Valign"
   }
  ],
  "ans": [
   "c"
  ],
  "multi": false,
  "topic": "ht",
  "rv": 1
 },
 {
  "id": 127,
  "q": "Thuộc tính nào dùng để canh lề dọc cho các ô trong bảng?",
  "ex": "valign (vertical align) canh lề dọc.",
  "opts": [
   {
    "k": "a",
    "t": "Align"
   },
   {
    "k": "b",
    "t": "Halign"
   },
   {
    "k": "c",
    "t": "Margin"
   },
   {
    "k": "d",
    "t": "Valign"
   }
  ],
  "ans": [
   "d"
  ],
  "multi": false,
  "topic": "ht",
  "rv": 1
 },
 {
  "id": 128,
  "q": "Để khai báo phần tử nhập văn bản một dòng ta dùng thẻ nào?",
  "ex": "<input type=\"text\"> là ô nhập một dòng; textarea nhiều dòng.",
  "opts": [
   {
    "k": "a",
    "t": "<input type=\"text\">"
   },
   {
    "k": "b",
    "t": "<textarea>"
   },
   {
    "k": "c",
    "t": "<input type=\"textline\">"
   },
   {
    "k": "d",
    "t": "<text>"
   }
  ],
  "ans": [
   "a"
  ],
  "multi": false,
  "topic": "ht",
  "rv": 1
 },
 {
  "id": 129,
  "q": "Để khai báo phần tử điều khiển ẩn chứa một value không hiển thị ta dùng?",
  "ex": "type=\"hidden\" lưu giá trị gửi kèm form nhưng không hiển thị.",
  "opts": [
   {
    "k": "a",
    "t": "<input type=\"invisible\">"
   },
   {
    "k": "b",
    "t": "<input type=\"hidden\">"
   },
   {
    "k": "c",
    "t": "<input type=\"secret\">"
   },
   {
    "k": "d",
    "t": "<hidden>"
   }
  ],
  "ans": [
   "b"
  ],
  "multi": false,
  "topic": "ht",
  "rv": 1
 },
 {
  "id": 130,
  "q": "Để khai báo phần tử cho phép người dùng chọn một hay nhiều giá trị ta dùng?",
  "ex": "checkbox cho phép chọn nhiều; radio chỉ chọn một trong nhóm.",
  "opts": [
   {
    "k": "a",
    "t": "<input type=\"radio\">"
   },
   {
    "k": "b",
    "t": "<input type=\"text\">"
   },
   {
    "k": "c",
    "t": "<input type=\"checkbox\">"
   },
   {
    "k": "d",
    "t": "<input type=\"button\">"
   }
  ],
  "ans": [
   "c"
  ],
  "multi": false,
  "topic": "ht",
  "rv": 1
 },
 {
  "id": 131,
  "q": "Để khai báo phần tử khi nhấn vào sẽ gửi thông tin của form đi ta dùng?",
  "ex": "type=\"submit\" gửi form.",
  "opts": [
   {
    "k": "a",
    "t": "<input type=\"button\">"
   },
   {
    "k": "b",
    "t": "<input type=\"submit\">"
   },
   {
    "k": "c",
    "t": "<input type=\"reset\">"
   },
   {
    "k": "d",
    "t": "<input type=\"send\">"
   }
  ],
  "ans": [
   "b"
  ],
  "multi": false,
  "topic": "ht",
  "rv": 1
 },
 {
  "id": 132,
  "q": "Để tạo một nút nhấn thông thường trên trang web ta dùng?",
  "ex": "<input type=\"button\"> là nút không tự gửi form.",
  "opts": [
   {
    "k": "a",
    "t": "<input type=\"submit\">"
   },
   {
    "k": "b",
    "t": "<input type=\"button\">"
   },
   {
    "k": "c",
    "t": "<button type=\"link\">"
   },
   {
    "k": "d",
    "t": "<input type=\"push\">"
   }
  ],
  "ans": [
   "b"
  ],
  "multi": false,
  "topic": "ht",
  "rv": 1
 },
 {
  "id": 133,
  "q": "Để khai báo phần tử mở hộp thoại chọn file trên máy tính ta dùng?",
  "ex": "type=\"file\" mở hộp thoại chọn tệp.",
  "opts": [
   {
    "k": "a",
    "t": "<input type=\"file\">"
   },
   {
    "k": "b",
    "t": "<input type=\"open\">"
   },
   {
    "k": "c",
    "t": "<input type=\"browse\">"
   },
   {
    "k": "d",
    "t": "<file>"
   }
  ],
  "ans": [
   "a"
  ],
  "multi": false,
  "topic": "ht",
  "rv": 1
 },
 {
  "id": 134,
  "q": "Thuộc tính nào xác định trình tự nhận tiêu điểm của phần tử khi dùng phím Tab?",
  "ex": "tabindex quy định thứ tự focus bằng bàn phím.",
  "opts": [
   {
    "k": "a",
    "t": "Tabindex"
   },
   {
    "k": "b",
    "t": "Tabsort"
   },
   {
    "k": "c",
    "t": "Focusorder"
   },
   {
    "k": "d",
    "t": "Order"
   }
  ],
  "ans": [
   "a"
  ],
  "multi": false,
  "topic": "ht",
  "rv": 1
 },
 {
  "id": 135,
  "q": "Thứ tự xếp tầng của CSS theo độ ưu tiên từ thấp đến cao là?",
  "ex": "Mặc định < external < internal < inline (theo thứ tự khai báo, inline thắng).",
  "opts": [
   {
    "k": "a",
    "t": "Inline style, internal style sheet, external style sheet, browser default"
   },
   {
    "k": "b",
    "t": "External style sheet, browser default, inline style, internal style sheet"
   },
   {
    "k": "c",
    "t": "Browser default, internal style sheet, external style sheet, inline style"
   },
   {
    "k": "d",
    "t": "Browser default, external style sheet, internal style sheet, inline style"
   }
  ],
  "ans": [
   "d"
  ],
  "multi": false,
  "topic": "ht",
  "rv": 1
 },
 {
  "id": 136,
  "q": "CSS định nghĩa các style khác nhau cho cùng một loại phần tử HTML bằng cách dùng?",
  "ex": "Class selector (.ten) cho phép nhiều kiểu cho cùng một loại thẻ.",
  "opts": [
   {
    "k": "a",
    "t": "Class selector"
   },
   {
    "k": "b",
    "t": "Tag selector"
   },
   {
    "k": "c",
    "t": "Style tag"
   },
   {
    "k": "d",
    "t": "Link tag"
   }
  ],
  "ans": [
   "a"
  ],
  "multi": false,
  "topic": "ht",
  "rv": 1
 },
 {
  "id": 137,
  "q": "Để liên kết tới external style sheet ta dùng thẻ nào?",
  "ex": "<link rel=\"stylesheet\" href=\"...\"> đặt trong <head>.",
  "opts": [
   {
    "k": "a",
    "t": "<style>"
   },
   {
    "k": "b",
    "t": "<css>"
   },
   {
    "k": "c",
    "t": "<link>"
   },
   {
    "k": "d",
    "t": "<script>"
   }
  ],
  "ans": [
   "c"
  ],
  "multi": false,
  "topic": "ht",
  "rv": 1
 },
 {
  "id": 138,
  "q": "Đâu là thẻ tạo tiêu đề có kích cỡ lớn nhất?",
  "ex": "<h1> lớn nhất, <h6> nhỏ nhất.",
  "opts": [
   {
    "k": "a",
    "t": "<head>"
   },
   {
    "k": "b",
    "t": "<h1>"
   },
   {
    "k": "c",
    "t": "<h6>"
   },
   {
    "k": "d",
    "t": "<heading>"
   }
  ],
  "ans": [
   "b"
  ],
  "multi": false,
  "topic": "ht",
  "rv": 1
 },
 {
  "id": 139,
  "q": "Đâu là cách đặt màu nền cho trang web (thuộc tính cũ)?",
  "ex": "Thuộc tính bgcolor của <body> (cách hiện đại là CSS background-color).",
  "opts": [
   {
    "k": "a",
    "t": "<background>yellow</background>"
   },
   {
    "k": "b",
    "t": "<body bgcolor=\"yellow\">"
   },
   {
    "k": "c",
    "t": "<body color=\"yellow\">"
   },
   {
    "k": "d",
    "t": "<bg>yellow</bg>"
   }
  ],
  "ans": [
   "b"
  ],
  "multi": false,
  "topic": "ht",
  "rv": 1
 },
 {
  "id": 140,
  "q": "Đâu là thẻ tạo chữ in đậm?",
  "ex": "<b> (hoặc <strong>) in đậm.",
  "opts": [
   {
    "k": "a",
    "t": "<b>"
   },
   {
    "k": "b",
    "t": "<bold>"
   },
   {
    "k": "c",
    "t": "<bb>"
   },
   {
    "k": "d",
    "t": "<strongest>"
   }
  ],
  "ans": [
   "a"
  ],
  "multi": false,
  "topic": "ht",
  "rv": 1
 },
 {
  "id": 141,
  "q": "Đâu là thẻ tạo chữ in nghiêng?",
  "ex": "<i> (hoặc <em>) in nghiêng.",
  "opts": [
   {
    "k": "a",
    "t": "<italics>"
   },
   {
    "k": "b",
    "t": "<ii>"
   },
   {
    "k": "c",
    "t": "<i>"
   },
   {
    "k": "d",
    "t": "<slant>"
   }
  ],
  "ans": [
   "c"
  ],
  "multi": false,
  "topic": "ht",
  "rv": 1
 },
 {
  "id": 142,
  "q": "Đâu là cách tạo liên kết (link) trong web?",
  "ex": "Thuộc tính href chứa địa chỉ đích.",
  "opts": [
   {
    "k": "a",
    "t": "<a url=\"http://www.w3schools.com\">w3schools</a>"
   },
   {
    "k": "b",
    "t": "<a>http://www.w3schools.com</a>"
   },
   {
    "k": "c",
    "t": "<a href=\"http://www.w3schools.com\">w3schools</a>"
   },
   {
    "k": "d",
    "t": "<link>http://www.w3schools.com</link>"
   }
  ],
  "ans": [
   "c"
  ],
  "multi": false,
  "topic": "ht",
  "rv": 1
 },
 {
  "id": 143,
  "q": "Đâu là cách tạo liên kết đến email?",
  "ex": "Dùng giao thức mailto: trong href.",
  "opts": [
   {
    "k": "a",
    "t": "<mail>xxx@yyy</mail>"
   },
   {
    "k": "b",
    "t": "<a href=\"mailto:xxx@yyy\">"
   },
   {
    "k": "c",
    "t": "<a href=\"xxx@yyy\">"
   },
   {
    "k": "d",
    "t": "<mail href=\"xxx@yyy\">"
   }
  ],
  "ans": [
   "b"
  ],
  "multi": false,
  "topic": "ht",
  "rv": 1
 },
 {
  "id": 144,
  "q": "Làm sao để khi click vào link thì mở cửa sổ (tab) mới?",
  "ex": "target=\"_blank\" mở trong cửa sổ/tab mới.",
  "opts": [
   {
    "k": "a",
    "t": "<a href=\"url\" new>"
   },
   {
    "k": "b",
    "t": "<a href=\"url\" target=\"new\">"
   },
   {
    "k": "c",
    "t": "<a href=\"url\" target=\"_blank\">"
   },
   {
    "k": "d",
    "t": "<a href=\"url\" open=\"new\">"
   }
  ],
  "ans": [
   "c"
  ],
  "multi": false,
  "topic": "ht",
  "rv": 1
 },
 {
  "id": 145,
  "q": "Đâu là các thẻ dùng để tạo bảng?",
  "ex": "Bảng gồm table, tr (hàng) và td (ô).",
  "opts": [
   {
    "k": "a",
    "t": "<table><tr><td>"
   },
   {
    "k": "b",
    "t": "<table><head><tfoot>"
   },
   {
    "k": "c",
    "t": "<thead><body><tr>"
   },
   {
    "k": "d",
    "t": "<table><tt><tr>"
   }
  ],
  "ans": [
   "a"
  ],
  "multi": false,
  "topic": "ht",
  "rv": 1
 },
 {
  "id": 146,
  "q": "Đâu là cách căn lề trái nội dung một ô trong bảng?",
  "ex": "Thuộc tính align=\"left\" (hoặc CSS text-align:left).",
  "opts": [
   {
    "k": "a",
    "t": "<td leftalign>"
   },
   {
    "k": "b",
    "t": "<td valign=\"left\">"
   },
   {
    "k": "c",
    "t": "<td align=\"left\">"
   },
   {
    "k": "d",
    "t": "<td style=\"text:left\">"
   }
  ],
  "ans": [
   "c"
  ],
  "multi": false,
  "topic": "ht",
  "rv": 1
 },
 {
  "id": 147,
  "q": "Thẻ nào tạo danh sách đứng đầu bằng số?",
  "ex": "<ol> đánh số thứ tự.",
  "opts": [
   {
    "k": "a",
    "t": "<ul>"
   },
   {
    "k": "b",
    "t": "<dl>"
   },
   {
    "k": "c",
    "t": "<ol>"
   },
   {
    "k": "d",
    "t": "<list>"
   }
  ],
  "ans": [
   "c"
  ],
  "multi": false,
  "topic": "ht",
  "rv": 1
 },
 {
  "id": 148,
  "q": "Thẻ nào tạo danh sách đứng đầu bằng dấu chấm?",
  "ex": "<ul> là danh sách không thứ tự (bullet).",
  "opts": [
   {
    "k": "a",
    "t": "<ol>"
   },
   {
    "k": "b",
    "t": "<ul>"
   },
   {
    "k": "c",
    "t": "<dl>"
   },
   {
    "k": "d",
    "t": "<list>"
   }
  ],
  "ans": [
   "b"
  ],
  "multi": false,
  "topic": "ht",
  "rv": 1
 },
 {
  "id": 149,
  "q": "Thẻ nào tạo một drop-down list?",
  "ex": "<select> chứa các <option>.",
  "opts": [
   {
    "k": "a",
    "t": "<select>"
   },
   {
    "k": "b",
    "t": "<list>"
   },
   {
    "k": "c",
    "t": "<input type=\"list\">"
   },
   {
    "k": "d",
    "t": "<input type=\"dropdown\">"
   }
  ],
  "ans": [
   "a"
  ],
  "multi": false,
  "topic": "ht",
  "rv": 1
 },
 {
  "id": 150,
  "q": "Thẻ nào tạo một text area?",
  "ex": "<textarea> là ô nhập nhiều dòng.",
  "opts": [
   {
    "k": "a",
    "t": "<input type=\"textarea\">"
   },
   {
    "k": "b",
    "t": "<textarea>"
   },
   {
    "k": "c",
    "t": "<text>"
   },
   {
    "k": "d",
    "t": "<area>"
   }
  ],
  "ans": [
   "b"
  ],
  "multi": false,
  "topic": "ht",
  "rv": 1
 },
 {
  "id": 151,
  "q": "Thẻ nào dùng để chèn hình vào web?",
  "ex": "Dùng <img src=\"...\">.",
  "opts": [
   {
    "k": "a",
    "t": "<image src=\"image.gif\">"
   },
   {
    "k": "b",
    "t": "<img href=\"image.gif\">"
   },
   {
    "k": "c",
    "t": "<img src=\"image.gif\">"
   },
   {
    "k": "d",
    "t": "<picture>image.gif</picture>"
   }
  ],
  "ans": [
   "c"
  ],
  "multi": false,
  "topic": "ht",
  "rv": 1
 },
 {
  "id": 152,
  "q": "Thẻ nào dùng để tạo hình nền cho web?",
  "ex": "Thuộc tính background của <body> (hoặc CSS background-image).",
  "opts": [
   {
    "k": "a",
    "t": "<body background=\"background.gif\">"
   },
   {
    "k": "b",
    "t": "<img src=\"background.gif\" background>"
   },
   {
    "k": "c",
    "t": "<background img=\"background.gif\">"
   },
   {
    "k": "d",
    "t": "<body image=\"background.gif\">"
   }
  ],
  "ans": [
   "a"
  ],
  "multi": false,
  "topic": "ht",
  "rv": 1
 },
 {
  "id": 153,
  "q": "CSS là viết tắt của?",
  "ex": "CSS = Cascading Style Sheets.",
  "opts": [
   {
    "k": "a",
    "t": "Computer Style Sheets"
   },
   {
    "k": "b",
    "t": "Colorful Style Sheets"
   },
   {
    "k": "c",
    "t": "Cascading Style Sheets"
   },
   {
    "k": "d",
    "t": "Creative Style Sheets"
   }
  ],
  "ans": [
   "c"
  ],
  "multi": false,
  "topic": "ht",
  "rv": 1
 },
 {
  "id": 154,
  "q": "Muốn liên kết HTML với một file CSS ta dùng dòng nào?",
  "ex": "<link rel=\"stylesheet\" href=\"...\"> là cách chuẩn.",
  "opts": [
   {
    "k": "a",
    "t": "<style src=\"mystyle.css\">"
   },
   {
    "k": "b",
    "t": "<link rel=\"stylesheet\" type=\"text/css\" href=\"mystyle.css\">"
   },
   {
    "k": "c",
    "t": "<stylesheet>mystyle.css</stylesheet>"
   },
   {
    "k": "d",
    "t": "<css href=\"mystyle.css\">"
   }
  ],
  "ans": [
   "b"
  ],
  "multi": false,
  "topic": "ht",
  "rv": 1
 },
 {
  "id": 155,
  "q": "Dòng liên kết với file CSS được đặt ở vùng nào trong file HTML?",
  "ex": "Đặt trong <head>.",
  "opts": [
   {
    "k": "a",
    "t": "Ở cuối <body>"
   },
   {
    "k": "b",
    "t": "Trong phần <head>"
   },
   {
    "k": "c",
    "t": "Ở đầu tài liệu, trước <html>"
   },
   {
    "k": "d",
    "t": "Trong thẻ <footer>"
   }
  ],
  "ans": [
   "b"
  ],
  "multi": false,
  "topic": "ht",
  "rv": 1
 },
 {
  "id": 156,
  "q": "Thẻ nào định nghĩa CSS ngay trong file HTML?",
  "ex": "<style> chứa CSS nội tuyến trong tài liệu (internal).",
  "opts": [
   {
    "k": "a",
    "t": "<script>"
   },
   {
    "k": "b",
    "t": "<css>"
   },
   {
    "k": "c",
    "t": "<style>"
   },
   {
    "k": "d",
    "t": "<link>"
   }
  ],
  "ans": [
   "c"
  ],
  "multi": false,
  "topic": "ht",
  "rv": 1
 },
 {
  "id": 157,
  "q": "Thuộc tính nào định nghĩa CSS ngay trong một thẻ?",
  "ex": "Thuộc tính style tạo inline style.",
  "opts": [
   {
    "k": "a",
    "t": "font"
   },
   {
    "k": "b",
    "t": "class"
   },
   {
    "k": "c",
    "t": "styles"
   },
   {
    "k": "d",
    "t": "style"
   }
  ],
  "ans": [
   "d"
  ],
  "multi": false,
  "topic": "ht",
  "rv": 1
 },
 {
  "id": 158,
  "q": "Dòng nào tuân theo đúng cú pháp CSS?",
  "ex": "Cú pháp: selector { thuộc-tính: giá-trị }.",
  "opts": [
   {
    "k": "a",
    "t": "body {color: black}"
   },
   {
    "k": "b",
    "t": "{body;color:black}"
   },
   {
    "k": "c",
    "t": "body:color=black"
   },
   {
    "k": "d",
    "t": "{body:color=black(body}"
   }
  ],
  "ans": [
   "a"
  ],
  "multi": false,
  "topic": "ht",
  "rv": 1
 },
 {
  "id": 159,
  "q": "Dòng nào là comment đúng trong CSS?",
  "ex": "CSS chỉ dùng /* ... */.",
  "opts": [
   {
    "k": "a",
    "t": "/* this is a comment */"
   },
   {
    "k": "b",
    "t": "// this is a comment"
   },
   {
    "k": "c",
    "t": "' this is a comment"
   },
   {
    "k": "d",
    "t": "<!-- this is a comment -->"
   }
  ],
  "ans": [
   "a"
  ],
  "multi": false,
  "topic": "ht",
  "rv": 1
 },
 {
  "id": 160,
  "q": "Thuộc tính nào dùng để đổi màu nền?",
  "ex": "background-color đổi màu nền; color đổi màu chữ.",
  "opts": [
   {
    "k": "a",
    "t": "bgcolor:"
   },
   {
    "k": "b",
    "t": "color:"
   },
   {
    "k": "c",
    "t": "background-color:"
   },
   {
    "k": "d",
    "t": "background:color"
   }
  ],
  "ans": [
   "c"
  ],
  "multi": false,
  "topic": "ht",
  "rv": 1
 },
 {
  "id": 161,
  "q": "Làm thế nào thêm màu nền cho tất cả các phần tử <h1>?",
  "ex": "Selector h1 áp dụng cho mọi thẻ h1.",
  "opts": [
   {
    "k": "a",
    "t": "h1.all {background-color:#ffffff}"
   },
   {
    "k": "b",
    "t": "h1 {background-color:#ffffff}"
   },
   {
    "k": "c",
    "t": "all.h1 {background-color:#ffffff}"
   },
   {
    "k": "d",
    "t": "h1 {bgcolor:#ffffff}"
   }
  ],
  "ans": [
   "b"
  ],
  "multi": false,
  "topic": "ht",
  "rv": 1
 },
 {
  "id": 162,
  "q": "Thuộc tính nào dùng để đổi màu chữ?",
  "ex": "color đặt màu chữ.",
  "opts": [
   {
    "k": "a",
    "t": "text-color:"
   },
   {
    "k": "b",
    "t": "fgcolor:"
   },
   {
    "k": "c",
    "t": "color:"
   },
   {
    "k": "d",
    "t": "font-color:"
   }
  ],
  "ans": [
   "c"
  ],
  "multi": false,
  "topic": "ht",
  "rv": 1
 },
 {
  "id": 163,
  "q": "Thuộc tính nào thay đổi kích cỡ chữ?",
  "ex": "font-size đặt cỡ chữ.",
  "opts": [
   {
    "k": "a",
    "t": "text-size"
   },
   {
    "k": "b",
    "t": "font-size"
   },
   {
    "k": "c",
    "t": "font-style"
   },
   {
    "k": "d",
    "t": "text-style"
   }
  ],
  "ans": [
   "b"
  ],
  "multi": false,
  "topic": "ht",
  "rv": 1
 },
 {
  "id": 164,
  "q": "Cách nào làm chữ trong thẻ p thành chữ đậm?",
  "ex": "font-weight:bold làm chữ đậm.",
  "opts": [
   {
    "k": "a",
    "t": "p {text-size:bold}"
   },
   {
    "k": "b",
    "t": "<p style=\"font-size:bold\">"
   },
   {
    "k": "c",
    "t": "p {font-weight:bold}"
   },
   {
    "k": "d",
    "t": "<p style=\"text-size:bold\">"
   }
  ],
  "ans": [
   "c"
  ],
  "multi": false,
  "topic": "ht",
  "rv": 1
 },
 {
  "id": 165,
  "q": "Làm sao hiển thị liên kết không có gạch chân?",
  "ex": "text-decoration:none bỏ gạch chân.",
  "opts": [
   {
    "k": "a",
    "t": "a {underline:none}"
   },
   {
    "k": "b",
    "t": "a {text-decoration:no underline}"
   },
   {
    "k": "c",
    "t": "a {decoration:no underline}"
   },
   {
    "k": "d",
    "t": "a {text-decoration:none}"
   }
  ],
  "ans": [
   "d"
  ],
  "multi": false,
  "topic": "ht",
  "rv": 1
 },
 {
  "id": 166,
  "q": "Làm sao để viết hoa chữ cái đầu mỗi từ?",
  "ex": "capitalize viết hoa chữ cái đầu mỗi từ; uppercase viết hoa toàn bộ.",
  "opts": [
   {
    "k": "a",
    "t": "text-transform:capitalize"
   },
   {
    "k": "b",
    "t": "text-transform:uppercase"
   },
   {
    "k": "c",
    "t": "text-transform:lowercase"
   },
   {
    "k": "d",
    "t": "text-style:capitalize"
   }
  ],
  "ans": [
   "a"
  ],
  "multi": false,
  "topic": "ht",
  "rv": 1
 },
 {
  "id": 167,
  "q": "Thuộc tính nào dùng để thay đổi font chữ của phần tử?",
  "ex": "font-family chọn họ phông chữ.",
  "opts": [
   {
    "k": "a",
    "t": "font-style:"
   },
   {
    "k": "b",
    "t": "font:"
   },
   {
    "k": "c",
    "t": "font-family:"
   },
   {
    "k": "d",
    "t": "f:"
   }
  ],
  "ans": [
   "c"
  ],
  "multi": false,
  "topic": "ht",
  "rv": 1
 },
 {
  "id": 168,
  "q": "Làm sao tạo chữ đậm bằng CSS?",
  "ex": "Dùng font-weight:bold. Đáp án gốc \"Style:bold\" không phải thuộc tính CSS hợp lệ.",
  "opts": [
   {
    "k": "a",
    "t": "style:bold"
   },
   {
    "k": "b",
    "t": "font:b"
   },
   {
    "k": "c",
    "t": "font-weight:bold"
   },
   {
    "k": "d",
    "t": "text:bold"
   }
  ],
  "ans": [
   "c"
  ],
  "multi": false,
  "topic": "ht",
  "rv": 1
 },
 {
  "id": 169,
  "q": "Cách nào đặt viền: trên 10px, dưới 5px, trái 20px, phải 1px?",
  "ex": "Thứ tự giá trị: trên, phải, dưới, trái -> 10px 1px 5px 20px.",
  "opts": [
   {
    "k": "a",
    "t": "border-width:10px 20px 5px 1px"
   },
   {
    "k": "b",
    "t": "border-width:5px 20px 10px 1px"
   },
   {
    "k": "c",
    "t": "border-width:10px 1px 5px 20px"
   },
   {
    "k": "d",
    "t": "border-width:10px 5px 20px 1px"
   }
  ],
  "ans": [
   "c"
  ],
  "multi": false,
  "topic": "ht",
  "rv": 1
 },
 {
  "id": 170,
  "q": "Cách nào thay đổi lề trái của một phần tử?",
  "ex": "margin-left đặt lề ngoài bên trái.",
  "opts": [
   {
    "k": "a",
    "t": "margin-left:"
   },
   {
    "k": "b",
    "t": "indent:"
   },
   {
    "k": "c",
    "t": "padding-left:"
   },
   {
    "k": "d",
    "t": "margin:left"
   }
  ],
  "ans": [
   "a"
  ],
  "multi": false,
  "topic": "ht",
  "rv": 1
 },
 {
  "id": 171,
  "q": "Thuộc tính padding có thể nhận giá trị âm không?",
  "ex": "padding không chấp nhận giá trị âm (margin thì có).",
  "opts": [
   {
    "k": "a",
    "t": "Có"
   },
   {
    "k": "b",
    "t": "Không"
   }
  ],
  "ans": [
   "b"
  ],
  "multi": false,
  "topic": "ht",
  "rv": 1
 },
 {
  "id": 172,
  "q": "Làm thế nào để đầu mỗi dòng của list có hình vuông?",
  "ex": "Thuộc tính đúng là list-style-type: square. Đáp án gốc \"List-type\" không phải thuộc tính CSS.",
  "opts": [
   {
    "k": "a",
    "t": "type: square"
   },
   {
    "k": "b",
    "t": "list-type: square"
   },
   {
    "k": "c",
    "t": "list-style-type: square"
   },
   {
    "k": "d",
    "t": "list: square"
   }
  ],
  "ans": [
   "c"
  ],
  "multi": false,
  "topic": "ht",
  "rv": 1
 },
 {
  "id": 173,
  "q": "Nút lệnh nào cho phép gửi thông tin form tới server khi được click?",
  "ex": "Nút Submit gửi form.",
  "opts": [
   {
    "k": "a",
    "t": "Reset"
   },
   {
    "k": "b",
    "t": "Button"
   },
   {
    "k": "c",
    "t": "Cancel"
   },
   {
    "k": "d",
    "t": "Submit"
   }
  ],
  "ans": [
   "d"
  ],
  "multi": false,
  "topic": "ht",
  "rv": 1
 },
 {
  "id": 174,
  "q": "Câu lệnh nào trả về phần tử đầu tiên của mảng và xóa nó khỏi mảng?",
  "ex": "shift() lấy và xóa phần tử đầu; pop() xử lý phần tử cuối.",
  "opts": [
   {
    "k": "a",
    "t": "pop"
   },
   {
    "k": "b",
    "t": "push"
   },
   {
    "k": "c",
    "t": "unshift"
   },
   {
    "k": "d",
    "t": "shift"
   }
  ],
  "ans": [
   "d"
  ],
  "multi": false,
  "topic": "ht",
  "rv": 1
 },
 {
  "id": 175,
  "q": "Thuộc tính nào KHÔNG phải là thuộc tính của text box?",
  "ex": "rows thuộc về <textarea>.",
  "opts": [
   {
    "k": "a",
    "t": "size"
   },
   {
    "k": "b",
    "t": "maxlength"
   },
   {
    "k": "c",
    "t": "rows"
   },
   {
    "k": "d",
    "t": "value"
   }
  ],
  "ans": [
   "c"
  ],
  "multi": false,
  "topic": "ht",
  "rv": 1
 },
 {
  "id": 176,
  "q": "Danh sách định nghĩa (definition list) được đóng bởi thẻ nào?",
  "ex": "<dl> ... </dl>.",
  "opts": [
   {
    "k": "a",
    "t": "</ul>"
   },
   {
    "k": "b",
    "t": "</ol>"
   },
   {
    "k": "c",
    "t": "</li>"
   },
   {
    "k": "d",
    "t": "</dl>"
   }
  ],
  "ans": [
   "d"
  ],
  "multi": false,
  "topic": "ht",
  "rv": 1
 },
 {
  "id": 177,
  "q": "Để liên kết đến một neo (anchor), ký tự nào dùng trong thuộc tính href?",
  "ex": "href=\"#ten_neo\" nhảy tới vị trí neo.",
  "opts": [
   {
    "k": "a",
    "t": "#"
   },
   {
    "k": "b",
    "t": "@"
   },
   {
    "k": "c",
    "t": "&"
   },
   {
    "k": "d",
    "t": "*"
   }
  ],
  "ans": [
   "a"
  ],
  "multi": false,
  "topic": "ht",
  "rv": 1
 },
 {
  "id": 178,
  "q": "Một ô trong bảng được định nghĩa bằng thẻ nào?",
  "ex": "<td> = table data (ô).",
  "opts": [
   {
    "k": "a",
    "t": "<tr>"
   },
   {
    "k": "b",
    "t": "<table>"
   },
   {
    "k": "c",
    "t": "<th>"
   },
   {
    "k": "d",
    "t": "<td>"
   }
  ],
  "ans": [
   "d"
  ],
  "multi": false,
  "topic": "ht",
  "rv": 1
 },
 {
  "id": 179,
  "q": "Thuộc tính nào của thẻ table chỉ độ rộng của bảng?",
  "ex": "width đặt độ rộng bảng.",
  "opts": [
   {
    "k": "a",
    "t": "width"
   },
   {
    "k": "b",
    "t": "height"
   },
   {
    "k": "c",
    "t": "size"
   },
   {
    "k": "d",
    "t": "border"
   }
  ],
  "ans": [
   "a"
  ],
  "multi": false,
  "topic": "ht",
  "rv": 1
 },
 {
  "id": 180,
  "q": "Kiểu mặc định của phần tử input là gì?",
  "ex": "Nếu không có type thì mặc định là text.",
  "opts": [
   {
    "k": "a",
    "t": "button"
   },
   {
    "k": "b",
    "t": "password"
   },
   {
    "k": "c",
    "t": "text"
   },
   {
    "k": "d",
    "t": "submit"
   }
  ],
  "ans": [
   "c"
  ],
  "multi": false,
  "topic": "ht",
  "rv": 1
 },
 {
  "id": 181,
  "q": "Thuộc tính text-indent dùng để làm gì?",
  "ex": "text-indent thụt đầu dòng đầu tiên của đoạn văn.",
  "opts": [
   {
    "k": "a",
    "t": "Thiết lập khoảng cách thụt đầu dòng"
   },
   {
    "k": "b",
    "t": "Canh lề chữ"
   },
   {
    "k": "c",
    "t": "Đặt khoảng cách giữa các chữ"
   },
   {
    "k": "d",
    "t": "Đặt độ cao dòng"
   }
  ],
  "ans": [
   "a"
  ],
  "multi": false,
  "topic": "ht",
  "rv": 1
 },
 {
  "id": 182,
  "q": "Trong mã màu RGB thập lục phân, #FFFFFF là màu gì?",
  "ex": "FF cho cả ba kênh R, G, B ở mức tối đa nên là trắng.",
  "opts": [
   {
    "k": "a",
    "t": "Đen"
   },
   {
    "k": "b",
    "t": "Trắng"
   },
   {
    "k": "c",
    "t": "Đỏ"
   },
   {
    "k": "d",
    "t": "Xanh"
   }
  ],
  "ans": [
   "b"
  ],
  "multi": false,
  "topic": "ht",
  "rv": 1
 },
 {
  "id": 183,
  "q": "Mức độ ưu tiên áp dụng CSS là?",
  "ex": "Inline có độ ưu tiên cao nhất.",
  "opts": [
   {
    "k": "a",
    "t": "External CSS < Internal CSS < Inline CSS"
   },
   {
    "k": "b",
    "t": "Inline CSS < Internal CSS < External CSS"
   },
   {
    "k": "c",
    "t": "Internal CSS < External CSS < Inline CSS"
   },
   {
    "k": "d",
    "t": "Tất cả bằng nhau"
   }
  ],
  "ans": [
   "a"
  ],
  "multi": false,
  "topic": "ht",
  "rv": 1
 },
 {
  "id": 184,
  "q": "Thuộc tính z-index dùng để làm gì?",
  "ex": "z-index quy định thứ tự chồng lớp.",
  "opts": [
   {
    "k": "a",
    "t": "Phóng to phần tử"
   },
   {
    "k": "b",
    "t": "Đặt độ trong suốt"
   },
   {
    "k": "c",
    "t": "Xoay phần tử"
   },
   {
    "k": "d",
    "t": "Đặt các thành phần web ở các lớp khác nhau"
   }
  ],
  "ans": [
   "d"
  ],
  "multi": false,
  "topic": "ht",
  "rv": 1
 },
 {
  "id": 185,
  "q": "text-transform: uppercase dùng để định dạng chữ như thế nào?",
  "ex": "uppercase biến toàn bộ chữ thành chữ in hoa.",
  "opts": [
   {
    "k": "a",
    "t": "In hoa"
   },
   {
    "k": "b",
    "t": "In thường"
   },
   {
    "k": "c",
    "t": "In nghiêng"
   },
   {
    "k": "d",
    "t": "Viết hoa chữ đầu mỗi từ"
   }
  ],
  "ans": [
   "a"
  ],
  "multi": false,
  "topic": "ht",
  "rv": 1
 },
 {
  "id": 186,
  "q": "Làm thế nào để bo tròn góc các phần tử?",
  "ex": "border-radius bo tròn góc.",
  "opts": [
   {
    "k": "a",
    "t": "border: 30px"
   },
   {
    "k": "b",
    "t": "corner-radius: 30px"
   },
   {
    "k": "c",
    "t": "round: 30px"
   },
   {
    "k": "d",
    "t": "border-radius: 30px;"
   }
  ],
  "ans": [
   "d"
  ],
  "multi": false,
  "topic": "ht",
  "rv": 1
 },
 {
  "id": 187,
  "q": "Làm thế nào để thêm bóng (shadow) cho phần tử trong CSS3?",
  "ex": "box-shadow: ngang dọc nhòe màu.",
  "opts": [
   {
    "k": "a",
    "t": "box-shadow: 10px 10px 5px grey;"
   },
   {
    "k": "b",
    "t": "shadow: 10px 10px grey"
   },
   {
    "k": "c",
    "t": "element-shadow: 10px"
   },
   {
    "k": "d",
    "t": "border-shadow: 10px"
   }
  ],
  "ans": [
   "a"
  ],
  "multi": false,
  "topic": "ht",
  "rv": 1
 },
 {
  "id": 188,
  "q": "Làm thế nào để dùng hình ảnh làm đường viền trong CSS3?",
  "ex": "border-image đặt ảnh làm viền.",
  "opts": [
   {
    "k": "a",
    "t": "border-picture: url(border.png)"
   },
   {
    "k": "b",
    "t": "image-border: url(border.png)"
   },
   {
    "k": "c",
    "t": "border-image: url(border.png) 30 30 round;"
   },
   {
    "k": "d",
    "t": "border: url(border.png)"
   }
  ],
  "ans": [
   "c"
  ],
  "multi": false,
  "topic": "ht",
  "rv": 1
 },
 {
  "id": 189,
  "q": "Làm cách nào đổi kích thước ảnh nền bằng CSS3?",
  "ex": "background-size thay đổi kích thước ảnh nền.",
  "opts": [
   {
    "k": "a",
    "t": "background-size: 80px 60px;"
   },
   {
    "k": "b",
    "t": "bg-size: 80px 60px"
   },
   {
    "k": "c",
    "t": "image-size: 80px 60px"
   },
   {
    "k": "d",
    "t": "background: size 80px 60px"
   }
  ],
  "ans": [
   "a"
  ],
  "multi": false,
  "topic": "ht",
  "rv": 1
 },
 {
  "id": 190,
  "q": "Làm cách nào thêm bóng cho đoạn text bằng CSS3?",
  "ex": "text-shadow dành cho chữ; box-shadow dành cho khung phần tử.",
  "opts": [
   {
    "k": "a",
    "t": "font-shadow: 5px 5px 5px grey;"
   },
   {
    "k": "b",
    "t": "shadow: 5px 5px grey;"
   },
   {
    "k": "c",
    "t": "text-shadow: 5px 5px 5px grey;"
   },
   {
    "k": "d",
    "t": "box-shadow: text 5px"
   }
  ],
  "ans": [
   "c"
  ],
  "multi": false,
  "topic": "ht",
  "rv": 1
 },
 {
  "id": 191,
  "q": "Làm cách nào để xoay phần tử trong CSS3?",
  "ex": "transform: rotate(góc).",
  "opts": [
   {
    "k": "a",
    "t": "rotate: 30deg"
   },
   {
    "k": "b",
    "t": "transform: rotate(30deg);"
   },
   {
    "k": "c",
    "t": "transform: turn(30deg);"
   },
   {
    "k": "d",
    "t": "rotation: 30deg"
   }
  ],
  "ans": [
   "b"
  ],
  "multi": false,
  "topic": "ht",
  "rv": 1
 },
 {
  "id": 192,
  "q": "Đâu là cách thay đổi kích thước/tỷ lệ phần tử bằng CSS3?",
  "ex": "transform: scale(x, y) phóng to/thu nhỏ theo trục ngang/dọc.",
  "opts": [
   {
    "k": "a",
    "t": "transform: scale(2,4);"
   },
   {
    "k": "b",
    "t": "transform: size(2,4);"
   },
   {
    "k": "c",
    "t": "scale: 2 4"
   },
   {
    "k": "d",
    "t": "zoom: 2,4"
   }
  ],
  "ans": [
   "a"
  ],
  "multi": false,
  "topic": "ht",
  "rv": 1
 },
 {
  "id": 193,
  "q": "Làm cách nào tạo hiệu ứng chuyển tiếp (transition) bằng CSS3?",
  "ex": "transition: thuộc-tính thời-gian.",
  "opts": [
   {
    "k": "a",
    "t": "transition: width 2s;"
   },
   {
    "k": "b",
    "t": "animate: width 2s"
   },
   {
    "k": "c",
    "t": "change: width 2s"
   },
   {
    "k": "d",
    "t": "effect: width 2s"
   }
  ],
  "ans": [
   "a"
  ],
  "multi": false,
  "topic": "ht",
  "rv": 1
 },
 {
  "id": 194,
  "q": "Cần thêm tiền tố nào để các thuộc tính CSS3 hoạt động trên Firefox cũ?",
  "ex": "-moz- là tiền tố của Firefox (webkit: Chrome/Safari, o: Opera, ms: IE).",
  "opts": [
   {
    "k": "a",
    "t": "-webkit-"
   },
   {
    "k": "b",
    "t": "-moz-"
   },
   {
    "k": "c",
    "t": "-o-"
   },
   {
    "k": "d",
    "t": "-ms-"
   }
  ],
  "ans": [
   "b"
  ],
  "multi": false,
  "topic": "ht",
  "rv": 1
 },
 {
  "id": 195,
  "q": "Ba giá trị đầu tiên của text-shadow theo thứ tự là gì?",
  "ex": "text-shadow: x y blur color.",
  "opts": [
   {
    "k": "a",
    "t": "blur, horizontal, vertical"
   },
   {
    "k": "b",
    "t": "color, horizontal, vertical"
   },
   {
    "k": "c",
    "t": "vertical, horizontal, blur"
   },
   {
    "k": "d",
    "t": "horizontal, vertical, blur"
   }
  ],
  "ans": [
   "d"
  ],
  "multi": false,
  "topic": "ht",
  "rv": 1
 },
 {
  "id": 196,
  "q": "4 giá trị của border-radius lần lượt là?",
  "ex": "Theo chiều kim đồng hồ bắt đầu từ góc trên trái.",
  "opts": [
   {
    "k": "a",
    "t": "top-left, bottom-left, top-right, bottom-right"
   },
   {
    "k": "b",
    "t": "top-right, bottom-right, bottom-left, top-left"
   },
   {
    "k": "c",
    "t": "top-left, top-right, bottom-right, bottom-left"
   },
   {
    "k": "d",
    "t": "bottom-left, bottom-right, top-right, top-left"
   }
  ],
  "ans": [
   "c"
  ],
  "multi": false,
  "topic": "ht",
  "rv": 1
 },
 {
  "id": 197,
  "q": "RGBa có nghĩa là gì?",
  "ex": "a là alpha, độ trong suốt.",
  "opts": [
   {
    "k": "a",
    "t": "Red Green Blue average"
   },
   {
    "k": "b",
    "t": "Red Green Blue alpha"
   },
   {
    "k": "c",
    "t": "Red Green Black alpha"
   },
   {
    "k": "d",
    "t": "Real Green Blue alpha"
   }
  ],
  "ans": [
   "b"
  ],
  "multi": false,
  "topic": "ht",
  "rv": 1
 },
 {
  "id": 198,
  "q": "Khi dùng thẻ DIV có class=\"x\" thì trong CSS ta đặt tên đối tượng thế nào?",
  "ex": "Class selector dùng dấu chấm; id selector dùng #.",
  "opts": [
   {
    "k": "a",
    "t": "Có dấu . ở đầu tên (.x)"
   },
   {
    "k": "b",
    "t": "Có dấu # ở đầu tên (#x)"
   },
   {
    "k": "c",
    "t": "Không có ký hiệu nào"
   },
   {
    "k": "d",
    "t": "Có dấu @ ở đầu tên"
   }
  ],
  "ans": [
   "a"
  ],
  "multi": false,
  "topic": "ht",
  "rv": 1
 },
 {
  "id": 199,
  "q": "CSS chạy từ phía nào?",
  "ex": "CSS do trình duyệt áp dụng để hiển thị trang.",
  "opts": [
   {
    "k": "a",
    "t": "Phía máy chủ"
   },
   {
    "k": "b",
    "t": "Phía máy khách (trình duyệt)"
   },
   {
    "k": "c",
    "t": "Cả hai"
   },
   {
    "k": "d",
    "t": "Phía cơ sở dữ liệu"
   }
  ],
  "ans": [
   "b"
  ],
  "multi": false,
  "topic": "ht",
  "rv": 1
 },
 {
  "id": 200,
  "q": "Trong CSS muốn tạo đối tượng có nền màu đỏ, lệnh nào đúng?",
  "ex": "background (hoặc background-color) đặt nền; color đặt màu chữ.",
  "opts": [
   {
    "k": "a",
    "t": "bgcolor: red;"
   },
   {
    "k": "b",
    "t": "color: red;"
   },
   {
    "k": "c",
    "t": "back: red;"
   },
   {
    "k": "d",
    "t": "background: red;"
   }
  ],
  "ans": [
   "d"
  ],
  "multi": false,
  "topic": "ht",
  "rv": 1
 },
 {
  "id": 201,
  "q": "Thuộc tính border: solid dùng để mô tả gì?",
  "ex": "solid là đường viền liền.",
  "opts": [
   {
    "k": "a",
    "t": "Đường viền đứt nét"
   },
   {
    "k": "b",
    "t": "Đường viền chấm"
   },
   {
    "k": "c",
    "t": "Đường viền liền nét"
   },
   {
    "k": "d",
    "t": "Đường viền kép"
   }
  ],
  "ans": [
   "c"
  ],
  "multi": false,
  "topic": "ht",
  "rv": 1
 },
 {
  "id": 202,
  "q": "Để mô tả khung (frame) trong một frameset, thẻ nào chia trang web thành nhiều phần theo cột?",
  "ex": "frameset cols chia theo cột, frameset rows chia theo dòng (HTML4, đã lỗi thời).",
  "opts": [
   {
    "k": "a",
    "t": "<frameset cols>"
   },
   {
    "k": "b",
    "t": "<frameset rows>"
   },
   {
    "k": "c",
    "t": "<table cols>"
   },
   {
    "k": "d",
    "t": "<div cols>"
   }
  ],
  "ans": [
   "a"
  ],
  "multi": false,
  "topic": "ht",
  "rv": 1
 },
 {
  "id": 203,
  "q": "Khi lưu tài liệu HTML phần mở rộng có thể là gì?",
  "ex": "Cả .html và .htm đều hợp lệ.",
  "opts": [
   {
    "k": "a",
    "t": "Phải là .html hoặc .htm"
   },
   {
    "k": "b",
    "t": "Chỉ .html"
   },
   {
    "k": "c",
    "t": "Chỉ .htm"
   },
   {
    "k": "d",
    "t": "Chỉ .php"
   }
  ],
  "ans": [
   "a"
  ],
  "multi": false,
  "topic": "ht",
  "rv": 1
 },
 {
  "id": 204,
  "q": "Thuộc tính của các cặp thẻ HTML được quy định thế nào?",
  "ex": "Thuộc tính nằm trong thẻ mở: tên=\"giá trị\".",
  "opts": [
   {
    "k": "a",
    "t": "Luôn đặt trong thẻ bắt đầu, dạng tên=\"giá trị\""
   },
   {
    "k": "b",
    "t": "Đặt trong thẻ đóng"
   },
   {
    "k": "c",
    "t": "Đặt trong nội dung thẻ"
   },
   {
    "k": "d",
    "t": "Đặt ở đầu tài liệu"
   }
  ],
  "ans": [
   "a"
  ],
  "multi": false,
  "topic": "ht",
  "rv": 1
 },
 {
  "id": 205,
  "q": "IAP được viết tắt của cụm từ nào?",
  "ex": "IAP là Internet Access Provider (nhà cung cấp dịch vụ truy cập Internet); đáp án 'Internet Access Provide' là cách viết thiếu chữ r trong đề.",
  "opts": [
   {
    "k": "a",
    "t": "InCorrect"
   },
   {
    "k": "b",
    "t": "Information Access Protocol"
   },
   {
    "k": "c",
    "t": "Internet Access Provide(r)"
   },
   {
    "k": "d",
    "t": "Information Access Provide"
   }
  ],
  "ans": [
   "c"
  ],
  "multi": false,
  "topic": "cs",
  "rv": 1
 },
 {
  "id": 206,
  "q": "ISP được viết tắt của cụm từ nào?",
  "ex": "ISP là Internet Service Provider, nhà cung cấp dịch vụ Internet.",
  "opts": [
   {
    "k": "a",
    "t": "InCorrect"
   },
   {
    "k": "b",
    "t": "Internet Service Provide(r)"
   },
   {
    "k": "c",
    "t": "Information Service Provide"
   },
   {
    "k": "d",
    "t": "Internet Service Protocol"
   }
  ],
  "ans": [
   "b"
  ],
  "multi": false,
  "topic": "cs",
  "rv": 1
 },
 {
  "id": 207,
  "q": "Các lớp cơ bản của mô hình xử lý Client/Server là gì?",
  "ex": "Mô hình gồm ba lớp: Presentation, Application Logic và Data Management nên chọn 'Tất cả đều đúng'.",
  "opts": [
   {
    "k": "a",
    "t": "Presentation"
   },
   {
    "k": "b",
    "t": "Tất cả đều đúng"
   },
   {
    "k": "c",
    "t": "Data Management"
   },
   {
    "k": "d",
    "t": "Application Logic"
   }
  ],
  "ans": [
   "b"
  ],
  "multi": false,
  "topic": "cs",
  "rv": 1
 },
 {
  "id": 208,
  "q": "Các thành phần cơ bản của mô hình xử lý Client/Server là gì?",
  "ex": "Mô hình gồm Front end Client, Back end Server và Network kết nối giữa chúng.",
  "opts": [
   {
    "k": "a",
    "t": "Back end Server"
   },
   {
    "k": "b",
    "t": "Network"
   },
   {
    "k": "c",
    "t": "Front end Client"
   },
   {
    "k": "d",
    "t": "Tất cả đều đúng"
   }
  ],
  "ans": [
   "d"
  ],
  "multi": false,
  "topic": "cs",
  "rv": 1
 },
 {
  "id": 209,
  "q": "Cho biết kết quả của đoạn chương trình sau:\nvar i = 1;\nswitch (i) {\n case 1: document.writeln(i); i+=3;\n case 2: document.writeln(i); i+=4;\n}\ndocument.writeln(i);",
  "ex": "Vào case 1 in 1, i=4; không có break nên rơi xuống case 2 in 4, i=8; sau switch in 8.",
  "opts": [
   {
    "k": "a",
    "t": "1 1"
   },
   {
    "k": "b",
    "t": "1 4 8"
   },
   {
    "k": "c",
    "t": "1 4 1"
   },
   {
    "k": "d",
    "t": "1"
   }
  ],
  "ans": [
   "b"
  ],
  "multi": false,
  "topic": "js",
  "rv": 1
 },
 {
  "id": 210,
  "q": "Cho biết kết quả khi chạy đoạn chương trình sau:\nvar i=1;\nfor(i=0;i=-1;i=1)\n{\ndocument.write(i);\nif(i!=1) break;\n}",
  "ex": "Khởi tạo i=0; điều kiện là phép gán i=-1 (truthy) nên vào thân, in -1; i!=1 nên break.",
  "opts": [
   {
    "k": "a",
    "t": "Kết quả khác"
   },
   {
    "k": "b",
    "t": "-1"
   },
   {
    "k": "c",
    "t": "Lỗi biên dịch"
   },
   {
    "k": "d",
    "t": "0"
   }
  ],
  "ans": [
   "b"
  ],
  "multi": false,
  "topic": "js",
  "rv": 1
 },
 {
  "id": 211,
  "q": "Trong JavaScript sự kiện onClick thực hiện khi nào?",
  "ex": "onClick xảy ra khi click chuột vào một đối tượng (không chỉ riêng nút lệnh).",
  "opts": [
   {
    "k": "a",
    "t": "Khi một đối tượng trong form mất focus"
   },
   {
    "k": "b",
    "t": "Khi click chuột vào một đối tượng trong form"
   },
   {
    "k": "c",
    "t": "Khi click chuột vào nút lệnh"
   },
   {
    "k": "d",
    "t": "Khi một đối tượng trong form có focus"
   }
  ],
  "ans": [
   "b"
  ],
  "multi": false,
  "topic": "js",
  "rv": 1
 },
 {
  "id": 212,
  "q": "Lệnh prompt() trong JavaScript dùng để làm gì?",
  "ex": "prompt() hiện hộp thoại cho người dùng nhập dữ liệu; hộp Yes/No là confirm().",
  "opts": [
   {
    "k": "a",
    "t": "Xác thực thông tin cần nhập"
   },
   {
    "k": "b",
    "t": "Hiện một thông báo nhập thông tin"
   },
   {
    "k": "c",
    "t": "Tất cả đều sai"
   },
   {
    "k": "d",
    "t": "Hiện một thông báo dạng Yes, No"
   }
  ],
  "ans": [
   "b"
  ],
  "multi": false,
  "topic": "js",
  "rv": 1
 },
 {
  "id": 213,
  "q": "Trong JavaScript sự kiện onBlur thực hiện khi nào?",
  "ex": "onBlur xảy ra khi phần tử mất focus.",
  "opts": [
   {
    "k": "a",
    "t": "Khi một đối tượng trong form có focus"
   },
   {
    "k": "b",
    "t": "Khi di chuyển con chuột qua các phần tử trên form"
   },
   {
    "k": "c",
    "t": "Khi click chuột vào nút lệnh"
   },
   {
    "k": "d",
    "t": "Khi một đối tượng di chuyển focus khỏi phần tử trong form"
   }
  ],
  "ans": [
   "d"
  ],
  "multi": false,
  "topic": "js",
  "rv": 1
 },
 {
  "id": 214,
  "q": "Cho biết kết quả của đoạn lệnh sau:\nvar a=2;\nb=c=5;\nc = (a>b) ? ++a : a|b;\ndocument.write(c);",
  "ex": "a>b sai nên c = a|b = 2|5 = 010|101 = 111 = 7.",
  "opts": [
   {
    "k": "a",
    "t": "3"
   },
   {
    "k": "b",
    "t": "7"
   },
   {
    "k": "c",
    "t": "5"
   },
   {
    "k": "d",
    "t": "2"
   }
  ],
  "ans": [
   "b"
  ],
  "multi": false,
  "topic": "js",
  "rv": 1
 },
 {
  "id": 215,
  "q": "Trong JavaScript sự kiện onChange thực hiện khi nào?",
  "ex": "onChange kích hoạt khi giá trị của trường form bị người dùng thay đổi.",
  "opts": [
   {
    "k": "a",
    "t": "Khi click chuột vào nút lệnh"
   },
   {
    "k": "b",
    "t": "Khi một đối tượng trong form có focus"
   },
   {
    "k": "c",
    "t": "Khi một đối tượng trong form mất focus"
   },
   {
    "k": "d",
    "t": "Khi giá trị của một trường trong form được người dùng thay đổi"
   }
  ],
  "ans": [
   "d"
  ],
  "multi": false,
  "topic": "js",
  "rv": 1
 },
 {
  "id": 216,
  "q": "Cho biết kết quả đoạn lệnh sau:\nvar n=6;\nm=n;\nswitch (n) {\ncase 5:\ncase 6:\ncase 7: m = n >> 1; break;\ncase 8: m = n << 1;\n}\ndocument.write(\"m=\",m);",
  "ex": "n=6 khớp case 6, rơi xuống case 7: m = 6>>1 = 3 (chia 2), rồi break.",
  "opts": [
   {
    "k": "a",
    "t": "m=6"
   },
   {
    "k": "b",
    "t": "m=3"
   },
   {
    "k": "c",
    "t": "m=12"
   },
   {
    "k": "d",
    "t": "Kết quả khác"
   }
  ],
  "ans": [
   "b"
  ],
  "multi": false,
  "topic": "js",
  "rv": 1
 },
 {
  "id": 217,
  "q": "Trong JS sự kiện onLoad thực hiện khi nào?",
  "ex": "onLoad xảy ra khi trang/tài liệu được tải xong, tức lúc bắt đầu chạy chương trình.",
  "opts": [
   {
    "k": "a",
    "t": "Khi bắt đầu chương trình chạy (trang được tải)"
   },
   {
    "k": "b",
    "t": "Khi kết thúc một chương trình"
   },
   {
    "k": "c",
    "t": "Khi click chuột"
   },
   {
    "k": "d",
    "t": "Khi di chuyển chuột qua"
   }
  ],
  "ans": [
   "a"
  ],
  "multi": false,
  "topic": "js",
  "rv": 1
 },
 {
  "id": 218,
  "q": "Cho đoạn lệnh:\nvar m, n = 3;\nswitch (n << 2) {\n    case 10:\n        m = n - 2;\n        break;\n    case 11:\n        m = n * 2;\n    case 12:\n        m = n - 2;\n    default:\n        m = n + 2;\n}\nconsole.log(\"m \", m);\nKết quả m là gì?",
  "ex": "n<<2 = 12 nhưng không gán lại n (n vẫn 3); vào case 12: m=1, không break nên rơi xuống default: m = 3+2 = 5.",
  "opts": [
   {
    "k": "a",
    "t": "m = 5"
   },
   {
    "k": "b",
    "t": "Kết quả khác"
   },
   {
    "k": "c",
    "t": "m = 1"
   },
   {
    "k": "d",
    "t": "m = 6"
   }
  ],
  "ans": [
   "a"
  ],
  "multi": false,
  "topic": "js",
  "rv": 1
 },
 {
  "id": 219,
  "q": "Trong JS sự kiện onMouseOver thực hiện khi nào?",
  "ex": "onMouseOver xảy ra khi con trỏ chuột di chuyển vào phần tử.",
  "opts": [
   {
    "k": "a",
    "t": "Khi di chuyển con chuột qua một đối tượng trong form"
   },
   {
    "k": "b",
    "t": "Khi một đối tượng trong form mất focus"
   },
   {
    "k": "c",
    "t": "Khi click chuột vào nút lệnh"
   },
   {
    "k": "d",
    "t": "Khi có một đối tượng trong form có focus"
   }
  ],
  "ans": [
   "a"
  ],
  "multi": false,
  "topic": "js",
  "rv": 1
 },
 {
  "id": 220,
  "q": "Trong JavaScript sự kiện onUnload thực hiện khi nào?",
  "ex": "onUnload xảy ra khi người dùng rời/đóng trang.",
  "opts": [
   {
    "k": "a",
    "t": "Khi di chuyển chuột qua"
   },
   {
    "k": "b",
    "t": "Khi bắt đầu chương trình chạy"
   },
   {
    "k": "c",
    "t": "Khi kết thúc một chương trình (rời trang)"
   },
   {
    "k": "d",
    "t": "Khi click chuột"
   }
  ],
  "ans": [
   "c"
  ],
  "multi": false,
  "topic": "js",
  "rv": 1
 },
 {
  "id": 221,
  "q": "Cho đoạn lệnh sau:\n<?php\nswitch(1)\n{\ncase 1: print(\"One\");\ncase 2: print(\"Two\");\ndefault: print(\"Other\");\n}\n?>\nKết quả đoạn lệnh là gì?",
  "ex": "Khớp case 1 nhưng không có break nên chạy tiếp case 2 và default, in OneTwoOther.",
  "opts": [
   {
    "k": "a",
    "t": "One"
   },
   {
    "k": "b",
    "t": "OneTwoOther"
   },
   {
    "k": "c",
    "t": "Tất cả đều sai"
   },
   {
    "k": "d",
    "t": "Two"
   }
  ],
  "ans": [
   "b"
  ],
  "multi": false,
  "topic": "ph",
  "rv": 1
 },
 {
  "id": 222,
  "q": "Cho đoạn lệnh sau:\n<?php\n$b=false;\nif($b=true)\nprint(\"true\");\nelse\nprint(\"false\");\n?>\nKết quả là gì?",
  "ex": "$b=true là phép gán (không phải so sánh), giá trị true nên in true.",
  "opts": [
   {
    "k": "a",
    "t": "false"
   },
   {
    "k": "b",
    "t": "true false"
   },
   {
    "k": "c",
    "t": "true"
   },
   {
    "k": "d",
    "t": "Lỗi"
   }
  ],
  "ans": [
   "c"
  ],
  "multi": false,
  "topic": "ph",
  "rv": 1
 },
 {
  "id": 223,
  "q": "<?php\n$check = 'false';\nif ($check) {\n    echo 'true';\n} else {\n    echo 'false';\n}\n?>\nĐoạn lệnh in ra gì?",
  "ex": "Chuỗi 'false' không rỗng và khác '0' nên được coi là true.",
  "opts": [
   {
    "k": "a",
    "t": "true"
   },
   {
    "k": "b",
    "t": "true false"
   },
   {
    "k": "c",
    "t": "Tất cả đều sai"
   },
   {
    "k": "d",
    "t": "false"
   }
  ],
  "ans": [
   "a"
  ],
  "multi": false,
  "topic": "ph",
  "rv": 1
 },
 {
  "id": 224,
  "q": "Cho đoạn lệnh:\n<?php\n$a = 5; $b = 12; $c = 10; $d = 7;\n$e = ($a * $b) + $c * $d / $a;\nprint($e);\n?>\nKết quả là gì?",
  "ex": "5*12 = 60; 10*7/5 = 14; tổng 74.",
  "opts": [
   {
    "k": "a",
    "t": "26"
   },
   {
    "k": "b",
    "t": "30"
   },
   {
    "k": "c",
    "t": "74"
   },
   {
    "k": "d",
    "t": "154"
   }
  ],
  "ans": [
   "c"
  ],
  "multi": false,
  "topic": "ph",
  "rv": 1
 },
 {
  "id": 225,
  "q": "Cho đoạn lệnh:\n<?php\n$array = array(\"a1\" => 'x', \"a2\" => 'e', \"a3\" => 'z');\nasort($array);\nforeach ($array as $keys => $values) {\n    print \"$keys = $values, \";\n}\n?>\nKết quả là gì?",
  "ex": "asort sắp xếp theo giá trị (e<x<z) và giữ nguyên key đi kèm: a2=e, a1=x, a3=z.",
  "opts": [
   {
    "k": "a",
    "t": "Kết quả khác"
   },
   {
    "k": "b",
    "t": "0 = e, 1 = x, 2 = z"
   },
   {
    "k": "c",
    "t": "a2 = e, a1 = x, a3 = z"
   },
   {
    "k": "d",
    "t": "a1 = e, a2 = x, a3 = z"
   }
  ],
  "ans": [
   "c"
  ],
  "multi": false,
  "topic": "ph",
  "rv": 1
 },
 {
  "id": 226,
  "q": "Cho đoạn mã:\n<?php\nfor ($x = 1; $x <= 2; $x++) {\n    for ($y = 1; $y <= 3; $y++) {\n        if ($x == $y) continue;\n        print(\"x=$x y=$y \");\n    }\n}\n?>\nCác cặp nào được in ra? (Chọn 4 đáp án)",
  "ex": "continue bỏ qua các cặp x==y nên chỉ in các cặp x khác y: (1,2), (1,3), (2,1), (2,3).",
  "opts": [
   {
    "k": "a",
    "t": "x=2 y=1"
   },
   {
    "k": "b",
    "t": "x=1 y=2"
   },
   {
    "k": "c",
    "t": "x=2 y=2"
   },
   {
    "k": "d",
    "t": "x=1 y=3"
   },
   {
    "k": "e",
    "t": "x=1 y=1"
   },
   {
    "k": "f",
    "t": "x=2 y=3"
   }
  ],
  "ans": [
   "a",
   "b",
   "d",
   "f"
  ],
  "multi": true,
  "topic": "ph",
  "rv": 1
 },
 {
  "id": 227,
  "q": "Đoạn lệnh sau cho kết quả bao nhiêu?\n<?php\n$a = array(\n    null => 'a',\n    true => 'b',\n    false => 'c',\n    0 => 'd',\n    1 => 'e',\n    '' => 'f'\n);\necho count($a);\n?>",
  "ex": "Key null -> '', true -> 1, false -> 0; chỉ còn 3 key phân biệt (\"\", 0, 1), các giá trị sau ghi đè giá trị trước.",
  "opts": [
   {
    "k": "a",
    "t": "3"
   },
   {
    "k": "b",
    "t": "6"
   },
   {
    "k": "c",
    "t": "5"
   },
   {
    "k": "d",
    "t": "2"
   }
  ],
  "ans": [
   "a"
  ],
  "multi": false,
  "topic": "ph",
  "rv": 1
 },
 {
  "id": 228,
  "q": "Đoạn lệnh sau cho kết quả là gì?\nif (null == false) {\necho 'true';\n} else {\necho 'false';\n}",
  "ex": "null khi so sánh lỏng (==) với false đều là false nên bằng nhau, in true.",
  "opts": [
   {
    "k": "a",
    "t": "Tất cả đều sai"
   },
   {
    "k": "b",
    "t": "false"
   },
   {
    "k": "c",
    "t": "lỗi"
   },
   {
    "k": "d",
    "t": "true"
   }
  ],
  "ans": [
   "d"
  ],
  "multi": false,
  "topic": "ph",
  "rv": 1
 },
 {
  "id": 229,
  "q": "Cho đoạn lệnh:\n<?php\n$array=array(\"a1\"=>'x', \"a2\"=>'e', \"a3\"=>'z');\nksort($array);\nforeach($array as $keys=>$values) {\nprint \"$keys = $values, \";\n}\n?>\nKết quả là gì?",
  "ex": "ksort sắp theo key (a1,a2,a3) và giữ nguyên cặp key=>value.",
  "opts": [
   {
    "k": "a",
    "t": "Kết quả khác"
   },
   {
    "k": "b",
    "t": "0 = e, 1 = x, 2 = z"
   },
   {
    "k": "c",
    "t": "a1 = e, a2 = x, a3 = z"
   },
   {
    "k": "d",
    "t": "a1 = x, a2 = e, a3 = z"
   }
  ],
  "ans": [
   "d"
  ],
  "multi": false,
  "topic": "ph",
  "rv": 1
 },
 {
  "id": 230,
  "q": "Cho đoạn lệnh:\n<?php\nclass number{\npublic $a=10;\npublic $b=20;\nprivate $c=30;\n}\n$number = new number();\nforeach($numbers as $var => $value) {\necho \"$value \";\n}\n?>",
  "ex": "Biến duyệt là $numbers (không tồn tại, khác $number) nên không in ra 10 20; theo đáp án đề là lỗi (thực tế PHP chỉ báo warning).",
  "opts": [
   {
    "k": "a",
    "t": "10 20 30"
   },
   {
    "k": "b",
    "t": "The script will throw an error"
   },
   {
    "k": "c",
    "t": "10 20"
   },
   {
    "k": "d",
    "t": "10 20 0"
   }
  ],
  "ans": [
   "b"
  ],
  "multi": false,
  "topic": "ph",
  "rv": 1
 },
 {
  "id": 231,
  "q": "Cho đoạn lệnh:\n<?php\n$a=array(10, 20, '0', '10hello', 'hello10');\necho array_sum($a);\n?>\nKết quả là gì?",
  "ex": "'10hello' tính là 10 (lấy phần số đầu chuỗi), 'hello10' tính 0: 10+20+0+10+0 = 40.",
  "opts": [
   {
    "k": "a",
    "t": "40"
   },
   {
    "k": "b",
    "t": "20"
   },
   {
    "k": "c",
    "t": "30"
   },
   {
    "k": "d",
    "t": "Tất cả đều sai"
   }
  ],
  "ans": [
   "a"
  ],
  "multi": false,
  "topic": "ph",
  "rv": 1
 },
 {
  "id": 232,
  "q": "Cho khai báo:\n$a = array(\n'a',\n3 => 'b',\n1 => 'c',\n'd'\n);\nTruy cập phần tử có giá trị 'd' bằng cách nào?",
  "ex": "'a' có chỉ số 0; phần tử không chỉ định key nhận chỉ số lớn nhất hiện có +1 = 4, nên 'd' ở $a[4].",
  "opts": [
   {
    "k": "a",
    "t": "$a[3]"
   },
   {
    "k": "b",
    "t": "$a[4]"
   },
   {
    "k": "c",
    "t": "$a[1]"
   },
   {
    "k": "d",
    "t": "$a[2]"
   }
  ],
  "ans": [
   "b"
  ],
  "multi": false,
  "topic": "ph",
  "rv": 1
 },
 {
  "id": 233,
  "q": "Đoạn lệnh sau in ra gì?\n$a = array();\nif ($a == null) { echo 'true'; } else { echo 'false'; }",
  "ex": "Mảng rỗng khi so sánh lỏng với null thì bằng nhau (cùng là falsy), in true.",
  "opts": [
   {
    "k": "a",
    "t": "true"
   },
   {
    "k": "b",
    "t": "false"
   },
   {
    "k": "c",
    "t": "Lỗi"
   },
   {
    "k": "d",
    "t": "Không in gì"
   }
  ],
  "ans": [
   "a"
  ],
  "multi": false,
  "topic": "ph",
  "rv": 1
 },
 {
  "id": 234,
  "q": "Đoạn lệnh sau in ra gì?\n$var = '0';\nif ($var) { echo 'true'; } else { echo 'false'; }",
  "ex": "Chuỗi '0' được PHP coi là false khi ép sang boolean.",
  "opts": [
   {
    "k": "a",
    "t": "true"
   },
   {
    "k": "b",
    "t": "false"
   },
   {
    "k": "c",
    "t": "Lỗi"
   },
   {
    "k": "d",
    "t": "Không in gì"
   }
  ],
  "ans": [
   "b"
  ],
  "multi": false,
  "topic": "ph",
  "rv": 1
 },
 {
  "id": 235,
  "q": "Hàm nào dùng để khai báo hằng số trong PHP?",
  "ex": "define('TEN', giá_trị) khai báo hằng số (ngoài ra còn từ khóa const).",
  "opts": [
   {
    "k": "a",
    "t": "const_define()"
   },
   {
    "k": "b",
    "t": "define()"
   },
   {
    "k": "c",
    "t": "constant()"
   },
   {
    "k": "d",
    "t": "var()"
   }
  ],
  "ans": [
   "b"
  ],
  "multi": false,
  "topic": "ph",
  "rv": 1
 },
 {
  "id": 236,
  "q": "<?php\n$RESULT = 11 + 11 + 0x11;\necho \"$RESULT\";\n?>\nKết quả là gì?",
  "ex": "0x11 là số hex = 17, nên 11+11+17 = 39.",
  "opts": [
   {
    "k": "a",
    "t": "11"
   },
   {
    "k": "b",
    "t": "29"
   },
   {
    "k": "c",
    "t": "22"
   },
   {
    "k": "d",
    "t": "39"
   }
  ],
  "ans": [
   "d"
  ],
  "multi": false,
  "topic": "ph",
  "rv": 1
 },
 {
  "id": 237,
  "q": "Cho đoạn lệnh:\n<?php\n$a=5; $b=4;\n$c=($a++ * ++$b);\necho $c;\n?>\nKết quả là gì?",
  "ex": "$a++ trả về 5 rồi mới tăng; ++$b tăng lên 5 rồi trả về 5; 5*5 = 25.",
  "opts": [
   {
    "k": "a",
    "t": "27"
   },
   {
    "k": "b",
    "t": "25"
   },
   {
    "k": "c",
    "t": "21"
   },
   {
    "k": "d",
    "t": "20"
   }
  ],
  "ans": [
   "b"
  ],
  "multi": false,
  "topic": "ph",
  "rv": 1
 },
 {
  "id": 238,
  "q": "<?php\n$a=1;\nfunction test(){\necho \"a=$a\";\n}\ntest();\n?>\nKết quả của đoạn lệnh là gì?",
  "ex": "$a ở ngoài hàm là biến toàn cục, trong hàm không truy cập được nên chỉ in 'a=' kèm cảnh báo undefined variable; không đáp án nào đúng.",
  "opts": [
   {
    "k": "a",
    "t": "1"
   },
   {
    "k": "b",
    "t": "2"
   },
   {
    "k": "c",
    "t": "Không có đáp án nào đúng"
   },
   {
    "k": "d",
    "t": "3"
   }
  ],
  "ans": [
   "c"
  ],
  "multi": false,
  "topic": "ph",
  "rv": 1
 },
 {
  "id": 239,
  "q": "Cho đoạn lệnh:\n<?php\necho (int) \"1234Billy\";\n?>\nKết quả là gì?",
  "ex": "Ép kiểu chuỗi sang int lấy phần số ở đầu chuỗi: 1234.",
  "opts": [
   {
    "k": "a",
    "t": "0"
   },
   {
    "k": "b",
    "t": "Lỗi xảy ra"
   },
   {
    "k": "c",
    "t": "1234Billy"
   },
   {
    "k": "d",
    "t": "1234"
   }
  ],
  "ans": [
   "d"
  ],
  "multi": false,
  "topic": "ph",
  "rv": 1
 },
 {
  "id": 240,
  "q": "Cho đoạn lệnh:\n<?php\n$str = 'val1,val2,val4,';\necho count(explode(',',$str));\n?>\nKết quả là gì?",
  "ex": "explode tách theo dấu ',' thành val1, val2, val4 và một phần tử rỗng cuối chuỗi: 4 phần tử.",
  "opts": [
   {
    "k": "a",
    "t": "4"
   },
   {
    "k": "b",
    "t": "5"
   },
   {
    "k": "c",
    "t": "6"
   },
   {
    "k": "d",
    "t": "7"
   },
   {
    "k": "e",
    "t": "8"
   }
  ],
  "ans": [
   "a"
  ],
  "multi": false,
  "topic": "ph",
  "rv": 1
 },
 {
  "id": 241,
  "q": "Cho đoạn lệnh:\n<?php\nclass A{\n    static $word = \"hello\";\n    static function hello(){\n        print static::$word;\n    }\n}\nclass B extends A{\n    static $word = \"byte\";\n}\nB::hello();\n?>",
  "ex": "static:: dùng late static binding, trỏ về lớp gọi (B) nên in $word của B là 'byte'.",
  "opts": [
   {
    "k": "a",
    "t": "hello"
   },
   {
    "k": "b",
    "t": "Có lỗi xảy ra"
   },
   {
    "k": "c",
    "t": "hellobyte"
   },
   {
    "k": "d",
    "t": "byte"
   }
  ],
  "ans": [
   "d"
  ],
  "multi": false,
  "topic": "ph",
  "rv": 1
 },
 {
  "id": 242,
  "q": "Làm sao để truy cập thuộc tính trong class thông qua $this?",
  "ex": "PHP dùng toán tử -> và tên thuộc tính không có dấu $: $this->varname.",
  "opts": [
   {
    "k": "a",
    "t": "$this->varname"
   },
   {
    "k": "b",
    "t": "$this.$varname"
   },
   {
    "k": "c",
    "t": "$this->$varname"
   },
   {
    "k": "d",
    "t": "$this.varname"
   }
  ],
  "ans": [
   "a"
  ],
  "multi": false,
  "topic": "ph",
  "rv": 1
 },
 {
  "id": 243,
  "q": "Đoạn lệnh sau in ra gì?\n<?php\nfor($a = 1; $a <=9; $a++) {\n    if($a == 5)\n        continue;\n    print($a);\n}\n?>",
  "ex": "continue bỏ qua lần lặp a=5 nên in 1234 rồi 6789.",
  "opts": [
   {
    "k": "a",
    "t": "123456789"
   },
   {
    "k": "b",
    "t": "56789"
   },
   {
    "k": "c",
    "t": "12346789"
   },
   {
    "k": "d",
    "t": "12345"
   }
  ],
  "ans": [
   "c"
  ],
  "multi": false,
  "topic": "ph",
  "rv": 1
 },
 {
  "id": 244,
  "q": "Hàm nào chuyển một mảng thành một chuỗi?",
  "ex": "implode(delimiter, mảng) nối các phần tử thành chuỗi; explode làm ngược lại.",
  "opts": [
   {
    "k": "a",
    "t": "implode"
   },
   {
    "k": "b",
    "t": "array_str"
   },
   {
    "k": "c",
    "t": "array_to_str"
   },
   {
    "k": "d",
    "t": "explode"
   }
  ],
  "ans": [
   "a"
  ],
  "multi": false,
  "topic": "ph",
  "rv": 1
 },
 {
  "id": 245,
  "q": "Mặc định của một biến không có giá trị được thể hiện bằng từ khóa nào?",
  "ex": "Biến chưa gán/không giá trị có kiểu NULL (từ khóa null).",
  "opts": [
   {
    "k": "a",
    "t": "Không có khái niệm như vậy trong PHP"
   },
   {
    "k": "b",
    "t": "null"
   },
   {
    "k": "c",
    "t": "none"
   },
   {
    "k": "d",
    "t": "under"
   }
  ],
  "ans": [
   "b"
  ],
  "multi": false,
  "topic": "ph",
  "rv": 1
 },
 {
  "id": 246,
  "q": "Cho đoạn lệnh:\n<?php\nclass object {\n    function Object($entity) {\n        $entity->name = \"Billy\";\n    }\n}\nclass Entity {\n    var $name = \"Elly\";\n}\n$entity = new Entity();\n$obj = new Object($entity);\nprint $entity->name;\n?>",
  "ex": "'object' là từ dành riêng, không được dùng làm tên lớp nên script báo lỗi.",
  "opts": [
   {
    "k": "a",
    "t": "The script will throw an error message"
   },
   {
    "k": "b",
    "t": "Billy"
   },
   {
    "k": "c",
    "t": "BillyElly"
   },
   {
    "k": "d",
    "t": "Elly"
   }
  ],
  "ans": [
   "a"
  ],
  "multi": false,
  "topic": "ph",
  "rv": 1
 },
 {
  "id": 247,
  "q": "Cho đoạn lệnh:\n<?php\nfunction b($a = 4) {\n    $a = $a/2;\n    return $a;\n}\n$a = 10;\nb($a);\necho $a;\n?>\nKết quả là gì?",
  "ex": "Tham số truyền theo giá trị và giá trị trả về không được gán nên $a vẫn 10.",
  "opts": [
   {
    "k": "a",
    "t": "5"
   },
   {
    "k": "b",
    "t": "Kết quả khác"
   },
   {
    "k": "c",
    "t": "10"
   },
   {
    "k": "d",
    "t": "2"
   }
  ],
  "ans": [
   "c"
  ],
  "multi": false,
  "topic": "ph",
  "rv": 1
 },
 {
  "id": 248,
  "q": "Đâu KHÔNG phải là toán tử so sánh trong PHP?",
  "ex": "'<==>' không tồn tại (toán tử spaceship là <=>); các toán tử còn lại đều là toán tử so sánh.",
  "opts": [
   {
    "k": "a",
    "t": "<==>"
   },
   {
    "k": "b",
    "t": "!="
   },
   {
    "k": "c",
    "t": "==="
   },
   {
    "k": "d",
    "t": ">="
   }
  ],
  "ans": [
   "a"
  ],
  "multi": false,
  "topic": "ph",
  "rv": 1
 },
 {
  "id": 249,
  "q": "Phát biểu nào sau đây SAI về phương thức __construct()?",
  "ex": "Constructor có thể không có tham số. (Đáp án 'đặt tên trùng tên class' cũng không đúng với __construct nhưng đề chọn đáp án đầu.)",
  "opts": [
   {
    "k": "a",
    "t": "__construct() phải có tham số được truyền"
   },
   {
    "k": "b",
    "t": "__construct() được gọi tự động và được gọi đầu tiên khi một object được khởi tạo"
   },
   {
    "k": "c",
    "t": "__construct() được đặt tên trùng với tên class"
   },
   {
    "k": "d",
    "t": "__construct() thường dùng để khởi tạo giá trị ban đầu"
   }
  ],
  "ans": [
   "a"
  ],
  "multi": false,
  "topic": "ph",
  "rv": 1
 },
 {
  "id": 250,
  "q": "Cho đoạn lệnh:\n<?php\n$string1 = \"ab\";\n$string2 = \"cd\";\n$string1 = $string1.$string2;\n$string3 = \"abc\";\n$string1 .= $string3;\necho $string1;\n?>",
  "ex": "\"ab\".\"cd\" = \"abcd\"; sau đó .= \"abc\" cho \"abcdabc\".",
  "opts": [
   {
    "k": "a",
    "t": "abcdabc"
   },
   {
    "k": "b",
    "t": "abc"
   },
   {
    "k": "c",
    "t": "cdabcab"
   },
   {
    "k": "d",
    "t": "cdabc"
   }
  ],
  "ans": [
   "a"
  ],
  "multi": false,
  "topic": "ph",
  "rv": 1
 },
 {
  "id": 251,
  "q": "Thẻ <Frame src=\"duong dan\"> dùng để làm gì?",
  "ex": "Thuộc tính src của frame chỉ đến trang khác để hiển thị trong khung đó.",
  "opts": [
   {
    "k": "a",
    "t": "Dùng để chèn ảnh"
   },
   {
    "k": "b",
    "t": "Kết quả khác"
   },
   {
    "k": "c",
    "t": "Dùng để lấy dữ liệu từ một trang khác"
   },
   {
    "k": "d",
    "t": "Tất cả đều đúng"
   }
  ],
  "ans": [
   "c"
  ],
  "multi": false,
  "topic": "ht",
  "rv": 1
 },
 {
  "id": 252,
  "q": "___ là một tập hợp các frame dùng để điều khiển sự hiển thị của các frame riêng lẻ để tạo nên một trang web.",
  "ex": "Frameset là thẻ chứa và bố cục các frame.",
  "opts": [
   {
    "k": "a",
    "t": "Frameset"
   },
   {
    "k": "b",
    "t": "Frames"
   },
   {
    "k": "c",
    "t": "Trang web"
   },
   {
    "k": "d",
    "t": "Kết quả khác"
   }
  ],
  "ans": [
   "a"
  ],
  "multi": false,
  "topic": "ht",
  "rv": 1
 },
 {
  "id": 253,
  "q": "Tag nào tạo ra một drop-down list?",
  "ex": "Danh sách thả xuống dùng <select> cùng các thẻ <option>.",
  "opts": [
   {
    "k": "a",
    "t": "<select>"
   },
   {
    "k": "b",
    "t": "<list>"
   },
   {
    "k": "c",
    "t": "<input type=\"list\">"
   },
   {
    "k": "d",
    "t": "<input type=\"dropdown\">"
   }
  ],
  "ans": [
   "a"
  ],
  "multi": false,
  "topic": "ht",
  "rv": 1
 },
 {
  "id": 254,
  "q": "Làm sao để khi click vào link thì mở ra cửa sổ mới?",
  "ex": "target=\"_blank\" là giá trị chuẩn để mở liên kết trong cửa sổ/tab mới.",
  "opts": [
   {
    "k": "a",
    "t": "Kết quả khác"
   },
   {
    "k": "b",
    "t": "<a href=\"url\" new>"
   },
   {
    "k": "c",
    "t": "<a href=\"url\" target=\"new\">"
   },
   {
    "k": "d",
    "t": "<a href=\"url\" target=\"_blank\">"
   }
  ],
  "ans": [
   "d"
  ],
  "multi": false,
  "topic": "ht",
  "rv": 1
 },
 {
  "id": 255,
  "q": "Tag nào dùng để tạo hình nền cho web?",
  "ex": "Thuộc tính background của thẻ <body> đặt ảnh nền cho trang.",
  "opts": [
   {
    "k": "a",
    "t": "Kết quả khác"
   },
   {
    "k": "b",
    "t": "<body background=\"background.gif\">"
   },
   {
    "k": "c",
    "t": "<img src=\"background.gif\" background>"
   },
   {
    "k": "d",
    "t": "<background img=\"background.gif\">"
   }
  ],
  "ans": [
   "b"
  ],
  "multi": false,
  "topic": "ht",
  "rv": 1
 },
 {
  "id": 256,
  "q": "Cách nào giúp nhận dữ liệu gửi từ Form mà không chắc chắn phương thức gửi (GET hay POST)?",
  "ex": "$_REQUEST chứa dữ liệu từ cả GET, POST và COOKIE.",
  "opts": [
   {
    "k": "a",
    "t": "$_GET[]"
   },
   {
    "k": "b",
    "t": "$_POST[]"
   },
   {
    "k": "c",
    "t": "$_REQUEST[]"
   },
   {
    "k": "d",
    "t": "$_SEND[]"
   }
  ],
  "ans": [
   "c"
  ],
  "multi": false,
  "topic": "db",
  "rv": 1
 },
 {
  "id": 257,
  "q": "Cho bảng user gồm id, firstname, lastname, email. Dùng cụm nào để in tên đầy đủ (firstname + khoảng trắng + lastname)?",
  "ex": "CONCAT nối chuỗi theo thứ tự tham số: firstname, khoảng trắng, lastname.",
  "opts": [
   {
    "k": "a",
    "t": "concat(lastname,\" \",firstname)"
   },
   {
    "k": "b",
    "t": "concat(firstname,\" \",lastname)"
   },
   {
    "k": "c",
    "t": "join(lastname,\" \",firstname)"
   },
   {
    "k": "d",
    "t": "join(firstname,\" \",lastname)"
   }
  ],
  "ans": [
   "b"
  ],
  "multi": false,
  "topic": "db",
  "rv": 1
 },
 {
  "id": 258,
  "q": "Để hiển thị các dòng phân biệt (loại bỏ kết quả trùng) dùng từ khóa nào?",
  "ex": "SELECT DISTINCT loại bỏ các dòng trùng lặp.",
  "opts": [
   {
    "k": "a",
    "t": "ANY"
   },
   {
    "k": "b",
    "t": "ONLY"
   },
   {
    "k": "c",
    "t": "DISTINCT"
   },
   {
    "k": "d",
    "t": "ALL"
   }
  ],
  "ans": [
   "c"
  ],
  "multi": false,
  "topic": "db",
  "rv": 1
 },
 {
  "id": 259,
  "q": "Làm thế nào để sử dụng session trong PHP?",
  "ex": "Hàm đúng là session_start() (không có start_session); trong các đáp án chỉ auto_start là hợp lệ. session_register() đã bị bỏ từ PHP 5.4 dù đề cũ có thể chọn đáp án đó.",
  "opts": [
   {
    "k": "a",
    "t": "Gọi hàm start_session()"
   },
   {
    "k": "b",
    "t": "Luôn được tự động gọi"
   },
   {
    "k": "c",
    "t": "Thiết lập session.auto_start trong cấu hình"
   },
   {
    "k": "d",
    "t": "Gọi hàm session_register()"
   }
  ],
  "ans": [
   "c"
  ],
  "multi": false,
  "topic": "db",
  "rv": 1
 },
 {
  "id": 260,
  "q": "Làm thế nào để lưu biến age có giá trị 28 vào session?",
  "ex": "Cách chuẩn hiện nay là gán vào mảng $_SESSION (sau session_start()); session_register và $HTTP_SESSION_VARS đã lỗi thời.",
  "opts": [
   {
    "k": "a",
    "t": "$_SESSION['age'] = 28;"
   },
   {
    "k": "b",
    "t": "session_register('age', 28);"
   },
   {
    "k": "c",
    "t": "$age = 28;"
   },
   {
    "k": "d",
    "t": "session_register('age')"
   },
   {
    "k": "e",
    "t": "$HTTP_SESSION_VARS['age'] = 28;"
   }
  ],
  "ans": [
   "a"
  ],
  "multi": false,
  "topic": "db",
  "rv": 1
 },
 {
  "id": 261,
  "q": "SQL là chữ viết tắt của cụm từ nào?",
  "ex": "SQL = Structured Query Language, ngôn ngữ truy vấn có cấu trúc.",
  "opts": [
   {
    "k": "a",
    "t": "Structure Question Language"
   },
   {
    "k": "b",
    "t": "Structured Query Language"
   },
   {
    "k": "c",
    "t": "Strong Query Language"
   },
   {
    "k": "d",
    "t": "Super Question Language"
   }
  ],
  "ans": [
   "b"
  ],
  "multi": false,
  "topic": "db",
  "rv": 1
 },
 {
  "id": 262,
  "q": "Sử dụng từ khóa nào để đặt tên mới (bí danh) cho cột trong truy vấn SQL?",
  "ex": "SELECT cột AS tên_mới đặt alias cho cột.",
  "opts": [
   {
    "k": "a",
    "t": "ALIAS"
   },
   {
    "k": "b",
    "t": "AS"
   },
   {
    "k": "c",
    "t": "NEW_COLUMN_NAME"
   },
   {
    "k": "d",
    "t": "NEW_NAME"
   }
  ],
  "ans": [
   "b"
  ],
  "multi": false,
  "topic": "db",
  "rv": 1
 }
];
