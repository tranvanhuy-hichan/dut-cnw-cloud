/* Công nghệ web: bộ ôn tập bổ sung về Servlet & JSP (id 301+), tách riêng với đề gốc. */
(function () {
  window.TOPICS = window.TOPICS.concat([
    {
      k: 'sv', t: 'Servlet',
      note: [
        'Servlet là lớp Java chạy trên web container (Tomcat, Jetty…) để nhận request và sinh response. Lớp thường kế thừa HttpServlet (gói jakarta.servlet.* hoặc javax.servlet.* với phiên bản cũ).',
        'Vòng đời: container nạp lớp → init() (gọi 1 lần) → service() cho mỗi request, chuyển tới doGet()/doPost()… → destroy() (gọi 1 lần khi gỡ). Mỗi servlet chỉ có MỘT instance, nhiều request chạy trên nhiều luồng nên cần chú ý an toàn luồng (thread-safe).',
        'Khai báo: chú thích @WebServlet("/path") hoặc <servlet> + <servlet-mapping> trong WEB-INF/web.xml. Tham số khởi tạo: <init-param> / getInitParameter().',
        'HttpServletRequest: getParameter(), getParameterValues(), getHeader(), getSession(), getCookies(), setAttribute()/getAttribute(), getRequestDispatcher(). HttpServletResponse: setContentType(), getWriter(), sendRedirect(), setStatus(), addCookie().',
        'forward (RequestDispatcher.forward): chuyển nội bộ phía server, URL không đổi, dùng chung request. sendRedirect: server bảo trình duyệt gửi request MỚI, URL đổi, mất dữ liệu request.',
        'Phạm vi (scope): page < request < session < application (ServletContext). ServletContext dùng chung cho toàn ứng dụng.'
      ]
    },
    {
      k: 'jsp', t: 'JSP',
      note: [
        'JSP (JavaServer Pages) là trang HTML nhúng mã Java; lần đầu được dịch (translate) thành servlet rồi biên dịch và chạy. Các lần sau dùng lại servlet đã biên dịch (chỉ dịch lại khi file JSP đổi).',
        'Vòng đời: translate → compile → jspInit() → _jspService() → jspDestroy().',
        'Thành phần: scriptlet <% … %> (mã Java), expression <%= … %> (in giá trị), declaration <%! … %> (khai báo biến/phương thức), comment <%-- … --%> (không gửi về client).',
        'Directive: <%@ page … %> (import, contentType, errorPage, isErrorPage, session), <%@ include file="…" %> (chèn lúc dịch), <%@ taglib … %>. Action: <jsp:include> (chèn lúc chạy), <jsp:forward>, <jsp:useBean>, <jsp:setProperty>, <jsp:getProperty>.',
        '9 đối tượng ẩn: request, response, out, session, application, config, pageContext, page, exception (chỉ có trong trang isErrorPage="true").'
      ]
    },
    {
      k: 'mv', t: 'MVC, EL/JSTL, Session & JDBC',
      note: [
        'MVC: Model (dữ liệu, JavaBean/DAO), View (JSP hiển thị), Controller (Servlet điều khiển). Controller nhận request → gọi Model → đặt dữ liệu vào request attribute → forward sang JSP.',
        'JavaBean: lớp public có constructor không tham số, thuộc tính private, getter/setter theo quy tắc getXxx/setXxx (isXxx cho boolean).',
        'EL (Expression Language): ${tên} tìm attribute theo thứ tự page → request → session → application; ${param.x} lấy tham số, ${sessionScope.u.name}, ${pageContext.request.contextPath}.',
        'JSTL core: <%@ taglib prefix="c" uri="jakarta.tags.core" %> (hoặc http://java.sun.com/jsp/jstl/core); thẻ c:out, c:if, c:choose/c:when/c:otherwise, c:forEach, c:set, c:url, c:redirect.',
        'Session: HttpSession lưu trạng thái người dùng (JSESSIONID là cookie); setAttribute/getAttribute, invalidate(), setMaxInactiveInterval(). Nếu cookie bị tắt có thể ghi lại URL bằng encodeURL().',
        'JDBC: nạp driver → DriverManager.getConnection(url, user, pass) → PreparedStatement (chống SQL Injection) → executeQuery()/executeUpdate() → ResultSet.next() → đóng tài nguyên (try-with-resources).'
      ]
    }
  ]);

  // [chủ đề, câu hỏi, [đáp án], [chỉ số đúng], giải thích]
  const N = [
    // ---- Servlet (24)
    ['sv', 'Servlet là gì?', ['Một lớp Java chạy trên web container để xử lý request và tạo response', 'Một ngôn ngữ kịch bản chạy trên trình duyệt', 'Một hệ quản trị cơ sở dữ liệu', 'Một thẻ HTML mở rộng'], [0], 'Servlet là thành phần Java phía server, được web container (Tomcat…) quản lý vòng đời.'],
    ['sv', 'Phương thức nào của servlet được container gọi ĐÚNG MỘT LẦN khi khởi tạo servlet?', ['init()', 'service()', 'doGet()', 'destroy()'], [0], 'init() chạy một lần sau khi tạo instance; service() chạy cho mỗi request; destroy() chạy một lần khi gỡ servlet.'],
    ['sv', 'Thứ tự đúng trong vòng đời của servlet là?', ['init() → service() → destroy()', 'service() → init() → destroy()', 'init() → destroy() → service()', 'destroy() → init() → service()'], [0], 'Khởi tạo → phục vụ nhiều request → huỷ.'],
    ['sv', 'Với mỗi request đến servlet, container làm gì?', ['Tạo một luồng (thread) mới gọi service() trên cùng một instance servlet', 'Tạo một instance servlet mới', 'Gọi lại init() cho mỗi request', 'Gọi destroy() sau mỗi request'], [0], 'Chỉ có một instance servlet, nhiều request xử lý song song bằng nhiều thread.'],
    ['sv', 'Vì sao không nên dùng biến instance (thuộc tính của lớp servlet) để lưu dữ liệu riêng của từng người dùng?', ['Vì một instance servlet được nhiều thread/request dùng chung nên dữ liệu bị lẫn và không an toàn luồng', 'Vì servlet không cho khai báo biến', 'Vì biến instance tự động bị xoá sau init()', 'Vì biến instance chỉ lưu được kiểu String'], [0], 'Dữ liệu theo người dùng nên để trong biến cục bộ, request hoặc session.'],
    ['sv', 'Khi trình duyệt gửi request GET tới servlet kế thừa HttpServlet, phương thức nào được gọi (qua service())?', ['doGet()', 'doPost()', 'doPut()', 'init()'], [0], 'HttpServlet.service() đọc phương thức HTTP rồi chuyển tới doGet/doPost/…'],
    ['sv', 'Gửi form có method="post" tới servlet nhưng servlet chỉ ghi đè doGet(). Kết quả thường là gì?', ['Lỗi HTTP 405 (Method Not Allowed)', 'Vẫn chạy doGet()', 'Lỗi 404', 'Servlet tự chuyển sang doPost() mặc định có dữ liệu'], [0], 'doPost() mặc định của HttpServlet trả về lỗi 405 (hoặc 400 với HTTP/1.1) nếu không được ghi đè.'],
    ['sv', 'Cách nào dưới đây khai báo servlet ánh xạ với đường dẫn /hello bằng chú thích?', ['@WebServlet("/hello")', '@Servlet("/hello")', '@Path("/hello")', '@Mapping("/hello")'], [0], '@WebServlet (Servlet 3.0+) thay thế khai báo trong web.xml.'],
    ['sv', 'Tệp cấu hình triển khai (deployment descriptor) của ứng dụng web Java nằm ở đâu?', ['WEB-INF/web.xml', 'META-INF/web.xml', 'src/web.xml', 'WEB-INF/classes/config.xml'], [0], 'web.xml đặt trong thư mục WEB-INF, thư mục này không thể truy cập trực tiếp từ trình duyệt.'],
    ['sv', 'Trong web.xml, thẻ nào liên kết một servlet với một URL pattern?', ['<servlet-mapping>', '<servlet-class>', '<url-link>', '<init-param>'], [0], '<servlet> khai báo tên và lớp; <servlet-mapping> gán URL pattern cho tên servlet đó.'],
    ['sv', 'Phương thức nào dùng để đọc giá trị một tham số từ form/query string?', ['request.getParameter("name")', 'request.getAttribute("name")', 'response.getParameter("name")', 'session.getParameter("name")'], [0], 'getParameter trả về String (hoặc null nếu không có); getAttribute dùng cho dữ liệu do server gán.'],
    ['sv', 'Với nhóm checkbox cùng tên, phương thức nào lấy được TẤT CẢ giá trị được chọn?', ['request.getParameterValues("name")', 'request.getParameter("name")', 'request.getParameterMap("name")', 'request.getAttributes("name")'], [0], 'getParameterValues trả về mảng String[].'],
    ['sv', 'Trước khi ghi nội dung HTML ra response bằng PrintWriter, cần làm gì để trình duyệt hiểu đúng?', ['response.setContentType("text/html;charset=UTF-8")', 'request.setContentType("text/html")', 'response.setHeader("html")', 'out.setType("html")'], [0], 'Phải đặt Content-Type (và charset) trước khi gọi getWriter().'],
    ['sv', 'Để đọc đúng tiếng Việt có dấu gửi từ form bằng POST, nên gọi lệnh nào TRƯỚC khi gọi getParameter()?', ['request.setCharacterEncoding("UTF-8")', 'response.setCharacterEncoding("UTF-8")', 'session.setEncoding("UTF-8")', 'out.setEncoding("UTF-8")'], [0], 'setCharacterEncoding của request quyết định cách giải mã tham số trong body.'],
    ['sv', 'Khác biệt chính giữa forward và sendRedirect là gì? (Chọn 2 đáp án đúng)', ['forward xử lý ở phía server, URL trên trình duyệt không đổi', 'sendRedirect khiến trình duyệt gửi một request mới và URL thay đổi', 'forward luôn tạo request mới', 'sendRedirect giữ nguyên các attribute của request cũ'], [0, 1], 'forward dùng chung request/response; sendRedirect trả mã 302 và trình duyệt gọi URL mới nên attribute của request cũ mất.'],
    ['sv', 'Muốn chuyển sang trang khác mà vẫn dùng được request.setAttribute() đã gán ở servlet, nên dùng?', ['RequestDispatcher.forward()', 'response.sendRedirect()', 'response.setHeader("Location", …)', 'session.invalidate()'], [0], 'forward dùng chung đối tượng request nên attribute còn nguyên.'],
    ['sv', 'Sau khi xử lý form POST thêm dữ liệu thành công, nên dùng sendRedirect sang trang kết quả để tránh vấn đề gì?', ['Gửi lại form (double submit) khi người dùng bấm F5', 'Lỗi biên dịch', 'Mất session', 'Lỗi 404'], [0], 'Mẫu Post/Redirect/Get: redirect khiến F5 chỉ tải lại trang GET, không gửi lại POST.'],
    ['sv', 'Mã trạng thái HTTP mà sendRedirect() thường trả về là?', ['302', '200', '404', '500'], [0], 'sendRedirect gửi 302 (Found) kèm header Location.'],
    ['sv', 'Đối tượng nào có phạm vi (scope) rộng nhất, dùng chung cho toàn bộ ứng dụng web?', ['ServletContext (application)', 'HttpServletRequest', 'HttpSession', 'PageContext'], [0], 'ServletContext tồn tại suốt vòng đời ứng dụng và dùng chung cho mọi người dùng.'],
    ['sv', 'Hãy sắp xếp phạm vi theo thứ tự từ HẸP đến RỘNG.', ['page → request → session → application', 'request → page → application → session', 'application → session → request → page', 'session → page → request → application'], [0], 'page chỉ trong một trang; request trong một lượt yêu cầu; session theo người dùng; application toàn ứng dụng.'],
    ['sv', 'Muốn lấy session hiện tại và tạo mới nếu chưa có, dùng lệnh nào?', ['request.getSession()', 'request.getSession(false)', 'response.getSession()', 'new HttpSession()'], [0], 'getSession() (hoặc getSession(true)) tạo mới nếu chưa có; getSession(false) trả về null nếu chưa có.'],
    ['sv', 'Muốn đọc tham số khởi tạo của một servlet khai báo bằng <init-param>, dùng?', ['getServletConfig().getInitParameter("tên")', 'request.getInitParameter("tên")', 'response.getInitParameter("tên")', 'session.getInitParameter("tên")'], [0], '<init-param> trong <servlet> là của riêng servlet (ServletConfig); <context-param> là của cả ứng dụng (ServletContext).'],
    ['sv', 'Muốn gửi cookie về trình duyệt từ servlet, ta làm thế nào?', ['Tạo đối tượng Cookie rồi gọi response.addCookie(cookie)', 'request.addCookie(cookie)', 'session.setCookie(cookie)', 'out.println(cookie)'], [0], 'Cookie gửi về qua response; đọc cookie từ request bằng request.getCookies().'],

    // ---- JSP (24)
    ['jsp', 'JSP được web container xử lý như thế nào ở lần truy cập đầu tiên?', ['Dịch thành một servlet Java, biên dịch rồi chạy', 'Chạy trực tiếp trong trình duyệt', 'Được thông dịch từng dòng HTML', 'Chuyển thành file JavaScript'], [0], 'JSP thực chất là servlet; sau lần dịch đầu, các request sau dùng lại bản đã biên dịch.'],
    ['jsp', 'Phương thức nào chứa mã sinh từ phần thân của trang JSP và chạy cho mỗi request?', ['_jspService()', 'jspInit()', 'jspDestroy()', 'service() do lập trình viên viết'], [0], '_jspService() do container sinh ra, không được ghi đè; jspInit/jspDestroy có thể ghi đè trong khai báo <%! %>.'],
    ['jsp', 'Cú pháp nào là biểu thức (expression) JSP, dùng để in giá trị ra trang?', ['<%= a + b %>', '<% a + b %>', '<%! a + b %>', '<%@ a + b %>'], [0], 'Expression <%= … %> được chuyển thành out.print(…).'],
    ['jsp', 'Thẻ <% … %> trong JSP gọi là gì?', ['Scriptlet, chứa các câu lệnh Java', 'Directive', 'Declaration', 'Comment'], [0], 'Mã trong scriptlet nằm trong _jspService() nên khai báo biến ở đó là biến cục bộ.'],
    ['jsp', 'Thẻ <%! … %> dùng để làm gì?', ['Khai báo biến/phương thức ở cấp lớp (declaration)', 'In giá trị biểu thức', 'Chèn một tệp khác', 'Viết chú thích'], [0], 'Biến khai báo bằng <%! %> trở thành biến instance của servlet được sinh ra (dùng chung giữa các request).'],
    ['jsp', 'Đoạn nào là chú thích JSP, KHÔNG được gửi về trình duyệt?', ['<%-- ghi chú --%>', '<!-- ghi chú -->', '// ghi chú trong thẻ HTML', '/* ghi chú */ ngoài scriptlet'], [0], 'Chú thích HTML <!-- --> vẫn được gửi về client; chú thích JSP thì bị bỏ khi dịch.'],
    ['jsp', 'Directive nào dùng để import gói Java trong JSP?', ['<%@ page import="java.util.*" %>', '<%@ include import="java.util.*" %>', '<jsp:import package="java.util.*" />', '<%! import java.util.*; %>'], [0], 'Thuộc tính import của directive page.'],
    ['jsp', 'Thuộc tính nào của directive page chỉ định trang xử lý lỗi khi JSP phát sinh ngoại lệ?', ['errorPage', 'isErrorPage', 'onError', 'exceptionPage'], [0], 'errorPage="err.jsp" ở trang gây lỗi; trang err.jsp phải có isErrorPage="true" mới dùng được đối tượng exception.'],
    ['jsp', 'Đối tượng ẩn exception chỉ dùng được khi nào?', ['Trang có khai báo isErrorPage="true"', 'Trang có errorPage="true"', 'Mọi trang JSP', 'Chỉ khi dùng JSTL'], [0], 'Đây là điều kiện để đối tượng exception có sẵn.'],
    ['jsp', 'Sự khác nhau giữa <%@ include file="a.jsp" %> và <jsp:include page="a.jsp" /> là gì?', ['include directive chèn lúc dịch (translate); jsp:include chèn lúc chạy (request time)', 'include directive chèn lúc chạy; jsp:include chèn lúc dịch', 'Hai cách hoàn toàn giống nhau', 'jsp:include chỉ chèn file HTML'], [0], 'Với directive, nội dung file được gộp vào trang trước khi biên dịch; jsp:include gọi tài nguyên khi xử lý request nên thấy được thay đổi mới.'],
    ['jsp', 'Action nào chuyển điều khiển sang trang khác ở phía server?', ['<jsp:forward page="b.jsp" />', '<jsp:redirect page="b.jsp" />', '<jsp:goto page="b.jsp" />', '<jsp:include page="b.jsp" />'], [0], '<jsp:forward> tương đương RequestDispatcher.forward().'],
    ['jsp', 'Đối tượng ẩn nào dùng để ghi dữ liệu ra trang kết quả trong JSP?', ['out', 'in', 'response.html', 'page'], [0], 'out là JspWriter; <%= x %> tương đương out.print(x).'],
    ['jsp', 'Đối tượng ẩn nào sau đây KHÔNG thuộc 9 đối tượng ẩn của JSP?', ['servlet', 'application', 'pageContext', 'config'], [0], '9 đối tượng: request, response, out, session, application, config, pageContext, page, exception.'],
    ['jsp', 'Đối tượng ẩn application trong JSP tương ứng với kiểu nào?', ['ServletContext', 'HttpSession', 'ServletConfig', 'HttpServletRequest'], [0], 'application = ServletContext, chia sẻ cho toàn ứng dụng.'],
    ['jsp', 'Đối tượng ẩn config trong JSP tương ứng với kiểu nào?', ['ServletConfig', 'ServletContext', 'HttpSession', 'JspWriter'], [0], 'config chứa tham số khởi tạo của trang JSP/servlet đó.'],
    ['jsp', 'Đối tượng ẩn session mặc định có trong JSP. Muốn tắt để tiết kiệm tài nguyên ta dùng?', ['<%@ page session="false" %>', '<%@ page noSession="true" %>', '<%@ session off %>', '<jsp:session enable="false" />'], [0], 'Mặc định mọi JSP đều có session (session="true").'],
    ['jsp', 'Đoạn mã JSP sau in ra gì?\n<% int x = 3; %>\n<%= x * 2 %>', ['6', '3', 'x * 2', 'Lỗi biên dịch'], [0], 'Scriptlet khai báo x = 3; expression in x * 2 = 6.'],
    ['jsp', 'Đoạn mã sau thực hiện việc gì?\n<% for (int i = 1; i <= 3; i++) { %>\n<li>Mục <%= i %></li>\n<% } %>', ['In ra 3 thẻ <li>: Mục 1, Mục 2, Mục 3', 'In ra một thẻ <li> duy nhất', 'Lỗi vì không đóng vòng lặp', 'Không in gì'], [0], 'Phần HTML nằm giữa hai scriptlet được lặp theo vòng for.'],
    ['jsp', 'Để lấy giá trị ô nhập tên có name="user" từ form trong JSP, ta viết?', ['request.getParameter("user")', 'request.getAttribute("user")', 'session.getParameter("user")', 'out.getParameter("user")'], [0], 'Tham số form lấy qua getParameter.'],
    ['jsp', 'Vì sao nhồi nhiều mã Java vào JSP (scriptlet) bị coi là không tốt?', ['Khó đọc, khó bảo trì, trộn lẫn giao diện và nghiệp vụ', 'Vì JSP không cho viết Java', 'Vì scriptlet chạy ở trình duyệt', 'Vì scriptlet làm HTML sai cú pháp'], [0], 'Nên dùng MVC + EL/JSTL để tách logic khỏi giao diện.'],
    ['jsp', 'Phần mở rộng tệp của trang JSP là gì?', ['.jsp', '.java', '.jspx.html', '.servlet'], [0], 'JSP có đuôi .jsp (dạng XML là .jspx).'],
    ['jsp', 'Để trang JSP hiển thị đúng tiếng Việt, directive nào thường được đặt đầu trang?', ['<%@ page contentType="text/html; charset=UTF-8" pageEncoding="UTF-8" %>', '<%@ page lang="vi" %>', '<%@ page encoding="vi" %>', '<%@ page charset="vietnamese" %>'], [0], 'contentType quy định Content-Type gửi đi; pageEncoding quy định cách đọc file JSP.'],
    ['jsp', 'Đối tượng ẩn page trong JSP tương đương với từ khoá nào của Java?', ['this', 'super', 'static', 'new'], [0], 'page tham chiếu đến chính instance servlet được sinh ra từ trang JSP.'],
    ['jsp', 'Đối tượng pageContext dùng để làm gì?', ['Truy cập mọi đối tượng ẩn và các attribute ở mọi phạm vi', 'Chỉ lưu cookie', 'Kết nối cơ sở dữ liệu', 'Chỉ ghi dữ liệu ra trang'], [0], 'pageContext là cửa ngõ tới request, session, application… và quản lý attribute ở các scope.'],

    // ---- MVC, EL/JSTL, Session, JDBC (24)
    ['mv', 'Trong mô hình MVC của ứng dụng web Java, vai trò Controller thường do thành phần nào đảm nhiệm?', ['Servlet', 'JSP', 'JavaBean', 'Tệp CSS'], [0], 'Servlet nhận request, gọi xử lý nghiệp vụ rồi chọn view (JSP) để hiển thị.'],
    ['mv', 'Trong MVC, thành phần View thường là?', ['Trang JSP', 'Servlet', 'Lớp DAO', 'Lớp kết nối CSDL'], [0], 'View chỉ lo hiển thị dữ liệu; không nên chứa nghiệp vụ.'],
    ['mv', 'Luồng chuẩn của MVC trong Servlet/JSP là?', ['Request → Servlet (Controller) → Model → request.setAttribute → forward → JSP (View)', 'Request → JSP → CSDL → Servlet', 'Request → Model → View → Controller', 'Request → CSS → JSP → Servlet'], [0], 'Controller điều phối, Model xử lý dữ liệu, View hiển thị.'],
    ['mv', 'JavaBean đúng chuẩn cần có đặc điểm nào? (Chọn 2 đáp án đúng)', ['Có constructor public không tham số', 'Thuộc tính private với getter/setter public', 'Mọi thuộc tính đều public', 'Bắt buộc kế thừa HttpServlet'], [0, 1], 'Quy ước JavaBean giúp JSP (useBean, EL) truy cập thuộc tính theo tên.'],
    ['mv', 'Action nào dùng để tạo hoặc lấy đối tượng JavaBean trong JSP?', ['<jsp:useBean id="u" class="model.User" scope="session" />', '<jsp:newBean …/>', '<jsp:bean …/>', '<jsp:object …/>'], [0], 'useBean tìm bean theo id trong scope, nếu chưa có thì tạo mới.'],
    ['mv', '<jsp:setProperty name="u" property="*" /> có tác dụng gì?', ['Gán mọi tham số request có tên trùng với thuộc tính của bean', 'Xoá mọi thuộc tính của bean', 'Tạo bean mới', 'Gửi bean về trình duyệt'], [0], 'Dấu * tự khớp tên tham số form với thuộc tính của bean.'],
    ['mv', 'EL ${user.name} sẽ làm gì?', ['Tìm attribute "user" (page → request → session → application) rồi gọi getName()', 'Gọi trực tiếp thuộc tính private name', 'Lấy tham số form tên user.name', 'Luôn lỗi nếu không import lớp'], [0], 'EL gọi phương thức getter theo quy ước JavaBean.'],
    ['mv', 'Biểu thức EL nào lấy tham số form có tên "email"?', ['${param.email}', '${email.param}', '${request.email}', '${form.email}'], [0], 'param là đối tượng ẩn của EL đại diện cho các tham số request.'],
    ['mv', 'Biểu thức EL nào lấy attribute "cart" lưu trong session?', ['${sessionScope.cart}', '${session.cart}.get', '${cartSession}', '${scope.session.cart}'], [0], 'Dùng sessionScope, requestScope, applicationScope, pageScope để chỉ rõ phạm vi.'],
    ['mv', 'Khi dùng ${x} mà x có ở cả request và session, EL ưu tiên lấy từ đâu trước?', ['page, rồi request, rồi session, rồi application (request đứng trước session)', 'application trước', 'session trước request', 'Luôn báo lỗi'], [0], 'EL tìm từ phạm vi hẹp đến rộng: page → request → session → application.'],
    ['mv', 'Nếu EL ${abc} không tìm thấy attribute nào tên abc thì kết quả hiển thị ra trang là gì?', ['Chuỗi rỗng (không có lỗi)', 'null', 'Lỗi NullPointerException', 'Chữ "abc"'], [0], 'EL xử lý giá trị rỗng/null một cách "êm", in ra chuỗi rỗng.'],
    ['mv', 'JSTL là viết tắt của?', ['JavaServer Pages Standard Tag Library', 'Java Servlet Template Language', 'JavaScript Tag Library', 'Java Standard Template Layer'], [0], 'JSTL cung cấp bộ thẻ chuẩn (core, fmt, sql, xml, functions).'],
    ['mv', 'Muốn dùng thẻ JSTL core với tiền tố c, ta khai báo?', ['<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>', '<%@ page prefix="c" import="jstl.core" %>', '<%@ include prefix="c" file="jstl" %>', '<jsp:taglib name="c" />'], [0], 'Directive taglib; với Jakarta EE 10 URI là jakarta.tags.core.'],
    ['mv', 'Thẻ JSTL nào dùng để duyệt một danh sách (collection)?', ['<c:forEach items="${list}" var="x">', '<c:loop list="${list}">', '<c:for each="${list}">', '<c:iterate items="${list}">'], [0], 'c:forEach lặp qua items; var là biến phần tử hiện tại.'],
    ['mv', 'Thẻ nào của JSTL dùng để kiểm tra điều kiện đơn giản (không có else)?', ['<c:if test="${x > 0}">', '<c:when test="${x > 0}">', '<c:check if="${x > 0}">', '<c:condition test="${x > 0}">'], [0], 'Muốn có nhiều nhánh/else dùng c:choose – c:when – c:otherwise.'],
    ['mv', 'Thẻ <c:out value="${name}" /> có lợi ích gì so với ${name} đặt thẳng vào trang?', ['Tự động escape ký tự HTML đặc biệt, giúp chống XSS', 'Chạy nhanh hơn gấp nhiều lần', 'Cho phép gọi phương thức bất kỳ', 'Lưu giá trị vào session'], [0], 'c:out mặc định escapeXml="true" nên <script> không bị thực thi.'],
    ['mv', 'Lệnh nào huỷ session hiện tại khi người dùng đăng xuất?', ['session.invalidate()', 'session.remove()', 'session.close()', 'request.endSession()'], [0], 'invalidate() xoá session và mọi attribute bên trong.'],
    ['mv', 'Mã định danh session thường được trình duyệt gửi kèm thế nào?', ['Qua cookie JSESSIONID', 'Qua thẻ <meta>', 'Qua file CSS', 'Qua thuộc tính style'], [0], 'Nếu cookie bị tắt, container dùng URL rewriting (…;jsessionid=…) với response.encodeURL().'],
    ['mv', 'session.setMaxInactiveInterval(600) nghĩa là?', ['Session hết hạn sau 600 giây không hoạt động', 'Session sống tối đa 600 phút', 'Có tối đa 600 session', 'Session lưu 600 attribute'], [0], 'Đơn vị là giây; giá trị âm nghĩa là không bao giờ hết hạn.'],
    ['mv', 'Kiểm tra người dùng đã đăng nhập chưa, lệnh nào hợp lý nhất?', ['session.getAttribute("user") != null', 'request.getParameter("user") == null', 'application.getAttribute("user") == null', 'response.getHeader("user") != null'], [0], 'Sau khi đăng nhập đúng, lưu user vào session; các trang khác kiểm tra attribute này.'],
    ['mv', 'Thứ tự các bước kết nối CSDL bằng JDBC là?', ['Nạp driver → tạo Connection → tạo Statement → thực thi → xử lý ResultSet → đóng', 'Tạo ResultSet → tạo Connection → nạp driver', 'Thực thi truy vấn → nạp driver → đóng kết nối', 'Tạo Statement → đóng → nạp driver'], [0], 'Luôn đóng ResultSet, Statement, Connection (nên dùng try-with-resources).'],
    ['mv', 'Vì sao nên dùng PreparedStatement thay vì ghép chuỗi vào Statement?', ['Chống SQL Injection và tái sử dụng câu lệnh đã biên dịch', 'Vì Statement không chạy được SELECT', 'Vì PreparedStatement không cần Connection', 'Vì chỉ PreparedStatement mới đọc được ResultSet'], [0], 'Tham số ? được truyền riêng, dữ liệu người dùng không bị hiểu thành mã SQL.'],
    ['mv', 'Câu lệnh nào của JDBC dùng cho INSERT, UPDATE, DELETE?', ['executeUpdate()', 'executeQuery()', 'executeSelect()', 'getResultSet()'], [0], 'executeUpdate trả về số dòng bị ảnh hưởng; executeQuery dành cho SELECT và trả về ResultSet.']
  ];

  const K = 'abcdef', start = 301;
  window.REVIEW_Q = window.REVIEW_Q || [];
  N.forEach(([topic, q, opts, ans, ex], i) => {
    window.REVIEW_Q.push({ id: start + i, q, ex, opts: opts.map((t, j) => ({ k: K[j], t })), ans: ans.map(j => K[j]), multi: ans.length > 1, topic, rv: 1 });
  });
})();
