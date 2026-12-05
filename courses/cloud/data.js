window.QUESTIONS=[
 {
  "id": 1,
  "q": "Cấu trúc logic của Active Directory bao gồm?",
  "ex": "Cấu trúc logic của AD gồm Domain, Tree, Forest và OU (tổ chức đối tượng trong domain). DC và Site thuộc cấu trúc vật lý.",
  "opts": [
   {
    "k": "a",
    "t": "Trees, Forest, Domain, Trust"
   },
   {
    "k": "b",
    "t": "Trees, Forest, Domain, DC"
   },
   {
    "k": "c",
    "t": "Trees, Forest, Domain, OUs"
   },
   {
    "k": "d",
    "t": "Trees, Forest, Domain, Sites"
   }
  ],
  "ans": [
   "c"
  ],
  "multi": false
 },
 {
  "id": 2,
  "q": "Công ty Tomato có tổng cộng 15 văn phòng, và toàn bộ thông tin nhân viên được lưu trữ trong các máy ảo của 1 đám mây riêng ảo (VPC). Chính sách của công ty cho phép tất cả các văn phòng đều có thể kết nối đến các máy ảo này sử dụng mạng riêng ảo (VPN). Vậy chính sách này sẽ nảy sinh vấn đề nào sau đây?",
  "ex": "AWS giới hạn mềm mặc định 10 kết nối VPN/VPC (có thể xin tăng). Các lựa chọn còn lại sai về mặt kỹ thuật.",
  "opts": [
   {
    "k": "a",
    "t": "Không thể tạo ra hơn 1 kết nối VPN với 1 VPC"
   },
   {
    "k": "b",
    "t": "Tất cả đáp án đều sai"
   },
   {
    "k": "c",
    "t": "Các tuyến (route) tĩnh đến các máy ảo này không thể cấu hình được trong trường hợp muốn cấu hình nhiều hơn 1 VPN với cổng ra vào ảo. (cổng ra vào vật lý thì có thể cấu hình được)"
   },
   {
    "k": "d",
    "t": "Không thể tạo ra hơn 10 kết nối VPN với 1 VPC (giới hạn mềm có thể được mở rộng)"
   }
  ],
  "ans": [
   "d"
  ],
  "multi": false
 },
 {
  "id": 3,
  "q": "Tính năng kết nối trực tiếp (Direct Connect) của AWS có cho phép truy cập đến các vùng khả dụng (Availability Zones) trong 1 khu vực?",
  "ex": "Direct Connect kết nối vào một Region nên truy cập được mọi AZ trong region đó.",
  "opts": [
   {
    "k": "a",
    "t": "Chỉ truy cập được đến 1 vùng khả dụng (được chọn) nếu có nhiều hơn 1 vùng khả dụng trong 1 khu vực"
   },
   {
    "k": "b",
    "t": "Không"
   },
   {
    "k": "c",
    "t": "Có"
   },
   {
    "k": "d",
    "t": "Phụ thuộc vào kiểu kết nối"
   }
  ],
  "ans": [
   "c"
  ],
  "multi": false
 },
 {
  "id": 4,
  "q": "Bằng cách nào 1 máy chủ RRAS biết về các tuyến đến mạng đích? (Chọn 3 đáp án đúng)",
  "ex": "RRAS học tuyến từ: mạng kết nối trực tiếp, tuyến tĩnh do admin cấu hình, và giao thức định tuyến động (RIP/OSPF) do các RRAS khác chuyển tiếp.",
  "opts": [
   {
    "k": "a",
    "t": "Thông tin được thu thập từ cấu hình của nó về các mạng kết nối trực tiếp."
   },
   {
    "k": "b",
    "t": "Các trạm chuyển thông tin về mạng đích đến mọi máy chủ RRAS."
   },
   {
    "k": "c",
    "t": "Các tuyến được cài đặt thủ công bởi người quản trị mạng."
   },
   {
    "k": "d",
    "t": "Các máy chủ RRAS chuyển tiếp thông tin về các mạng đã biết."
   },
   {
    "k": "e",
    "t": "Bộ chuyển mạch chuyển tiếp thông tin địa chỉ đích đến mọi máy chủ RRAS."
   },
   {
    "k": "f",
    "t": "Các tuyến được biết bởi thông tin thu thập được từ các bảng ARP."
   }
  ],
  "ans": [
   "a",
   "c",
   "d"
  ],
  "multi": true
 },
 {
  "id": 5,
  "q": "Đám mây riêng được triển khai cho công ty Banana với các máy ảo và bộ định tuyến (router) ảo. Nhằm từ chối host 204.204.7.89 truy cập đến máy chủ ftp server có địa chỉ 196.6.13.254 thì danh sách điều khiển truy cập (ACL) trên router ảo sẽ được viết như thế nào?",
  "ex": "FTP dùng cổng 20 (data) và 21 (control) → phải chặn range 20 21 rồi permit phần còn lại (deny đặt trước permit any).",
  "opts": [
   {
    "k": "a",
    "t": "access-list 111 deny tcp 204.204.7.89 0.0.0.0 196.6.13.254 0.0.0.0 eq 20 access-list 111 permit tcp any any"
   },
   {
    "k": "b",
    "t": "access-list 111 deny tcp 204.204.7.89 0.0.0.0 196.6.13.254 0.0.0.0 range 20 21 access-list 111 permit tcp any any"
   },
   {
    "k": "c",
    "t": "access-list 111 deny tcp 204.204.7.89 0.0.0.0 196.6.13.254 0.0.0.0 eq 69 access-list 111 permit tcp any any"
   },
   {
    "k": "d",
    "t": "access-list 111 deny tcp 204.204.7.89 0.0.0.0 196.6.13.254 0.0.0.0 range 21 access-list 111 permit tcp any any"
   },
   {
    "k": "e",
    "t": "access-list 111 deny tcp 204.204.7.89 0.0.0.0 196.6.13.254 0.0.0.0 eq 80 access-list 111 permit tcp any any"
   },
   {
    "k": "f",
    "t": "access-list 111 deny tcp 204.204.7.89 0.0.0.0 196.6.13.254 0.0.0.0 range 80 81 access-list 111 permit tcp any any"
   }
  ],
  "ans": [
   "b"
  ],
  "multi": false,
  "img": "courses/cloud/assets/img/q5.png"
 },
 {
  "id": 6,
  "q": "Máy Windows Server có 2 thiết bị giao tiếp mạng: một giao tiếp Internet và một giao tiếp với các Client. Người quản trị triển khai NAT trên Windows Server này để chia sẻ kết nối Internet. Sau khi triển khai xong thì Server giao tiếp Internet tốt, còn các Client thì không giao tiếp được mặc dùng đã khai báo đúng và đủ các thông số IP cho Clients. Nguyên nhân dẫn đến tình trạng trên:",
  "ex": "Khi cấu hình NAT phải chọn đúng giao diện nối Internet (public). Chọn sai thì Client không ra được Internet dù Server vẫn ra tốt.",
  "opts": [
   {
    "k": "a",
    "t": "Do Windows Server dùng phiên bản Standard, không hỗ trợ SecureNAT"
   },
   {
    "k": "b",
    "t": "Do Hệ Điều hành trên Client không hỗ trợ giao tiếp internet qua NAT Server"
   },
   {
    "k": "c",
    "t": "Do dịch vụ “Basic Firewall” ngăn không cho các Client giao tiếp internet"
   },
   {
    "k": "d",
    "t": "Khi triển khai NAT, người quản trị đã chọn sai thiết bị giao tiếp internet."
   }
  ],
  "ans": [
   "d"
  ],
  "multi": false
 },
 {
  "id": 7,
  "q": "Amazon Elastic Compute Cloud (EC2) chủ yếu được coi là loại mô hình điện toán đám mây nào?",
  "ex": "EC2 cung cấp máy ảo/hạ tầng tính toán → IaaS.",
  "opts": [
   {
    "k": "a",
    "t": "Cơ sở hạ tầng như một dịch vụ (IaaS)"
   },
   {
    "k": "b",
    "t": "Tất cả đáp án đều sai"
   },
   {
    "k": "c",
    "t": "Nền tảng như một dịch vụ (PaaS)"
   },
   {
    "k": "d",
    "t": "Phần mềm như một dịch vụ (SaaS)"
   }
  ],
  "ans": [
   "a"
  ],
  "multi": false
 },
 {
  "id": 8,
  "q": "Các máy chủ RRAS sử dụng địa chỉ nào sau đây để ra quyết định chuyển tiếp?",
  "ex": "Router/RRAS chuyển tiếp dựa trên địa chỉ IP đích (lớp 3) so với bảng định tuyến.",
  "opts": [
   {
    "k": "a",
    "t": "Địa chỉ IP đích"
   },
   {
    "k": "b",
    "t": "Địa chỉ MAC nguồn"
   },
   {
    "k": "c",
    "t": "Địa chỉ IP nguồn"
   },
   {
    "k": "d",
    "t": "Địa chỉ MAC đích"
   }
  ],
  "ans": [
   "a"
  ],
  "multi": false
 },
 {
  "id": 9,
  "q": "Nếu máy chủ nền Windows Server chạy dịch vụ DHCP trên đó mà lại làm việc trong 1 domain (có thể là 1 Server thành viên bình thường hoặc là 1 domain controller), dịch vụ DHCP muốn có thể hoạt động bình thường thì phải được:",
  "ex": "DHCP trong domain phải được Authorize (chứng thực) bởi Active Directory để tránh rogue DHCP server.",
  "opts": [
   {
    "k": "a",
    "t": "Khởi động lại dịch vụ sau khi cài đặt"
   },
   {
    "k": "b",
    "t": "Kích hoạt sau khi cài đặt"
   },
   {
    "k": "c",
    "t": "Chứng thực bởi Active Directory"
   },
   {
    "k": "d",
    "t": "Làm tươi dịch vụ sau khi cài đặt"
   }
  ],
  "ans": [
   "c"
  ],
  "multi": false
 },
 {
  "id": 10,
  "q": "Giả sử rằng có 16 máy chủ RRAS nối thẳng hàng với nhau đều sử dụng RIP để định tuyến và đã cấu hình đúng. Vậy gói tin từ Máy chủ 1 có thể đến Máy chủ 16 không?",
  "ex": "RIP giới hạn tối đa 15 hop; hop 16 là không thể đến được. Máy 1 → máy 16 cần 15 hop… theo đề/đáp án tham khảo là không đến được.",
  "opts": [
   {
    "k": "a",
    "t": "Có"
   },
   {
    "k": "b",
    "t": "Có nhưng phải đợi mạng hội tụ trong 5 phút"
   },
   {
    "k": "c",
    "t": "Không"
   },
   {
    "k": "d",
    "t": "Có nhưng phải đợi mạng hội tụ trong 3 phút"
   }
  ],
  "ans": [
   "c"
  ],
  "multi": false
 },
 {
  "id": 11,
  "q": "Các đặc điểm của Windows Server là: (Chọn tất cả các đáp án đúng)",
  "ex": "Windows Server: linh hoạt, chịu lỗi, độ tin cậy cao, hỗ trợ IPv6 mặc định. 'Khả năng quá tải' không phải ưu điểm.",
  "opts": [
   {
    "k": "a",
    "t": "Tính linh hoạt"
   },
   {
    "k": "b",
    "t": "Khả năng chịu lỗi"
   },
   {
    "k": "c",
    "t": "Độ tin cậy cao"
   },
   {
    "k": "d",
    "t": "Khả năng quá tải"
   },
   {
    "k": "e",
    "t": "Hỗ trợ mặc định IP phiên bản 6 (IPv6)"
   },
   {
    "k": "f",
    "t": "Tính khả chuyển"
   }
  ],
  "ans": [
   "a",
   "b",
   "c",
   "e"
  ],
  "multi": true
 },
 {
  "id": 12,
  "q": "Domain Tree là cấu trúc bao gồm nhiều domain được sắp xếp có cấp bậc theo cấu trúc hình cây. Forest được xây dựng trên 1 hoặc nhiều Domain Tree, nói cách khác Forest là tập hợp các Domain Tree có:",
  "ex": "Forest là tập hợp các Domain Tree có thiết lập quan hệ tin cậy (trust) và ủy quyền lẫn nhau.",
  "opts": [
   {
    "k": "a",
    "t": "Thiết lập quan hệ và ủy quyền cho nhau"
   },
   {
    "k": "b",
    "t": "Đặc tính tương tự nhau"
   },
   {
    "k": "c",
    "t": "Quan hệ phân cấp hoặc ngang hàng"
   },
   {
    "k": "d",
    "t": "Tất cả các đáp án đều sai"
   }
  ],
  "ans": [
   "a"
  ],
  "multi": false
 },
 {
  "id": 13,
  "q": "Ảo hoá là tính năng thiết yếu trên điện toán đám mây. Các công nghệ ảo hoá phổ biến là KVM, vSphere, Xen và Hyper-V. Trước khi ảo hoá được triển khai thì các máy chủ chỉ sử dụng …………… tài nguyên khả dụng?",
  "ex": "Trước ảo hóa, server vật lý thường chỉ dùng khoảng 10–20% tài nguyên.",
  "opts": [
   {
    "k": "a",
    "t": "Từ 10% đến 20%"
   },
   {
    "k": "b",
    "t": "Từ 20% đến 30%"
   },
   {
    "k": "c",
    "t": "Từ 40% đến 50%"
   },
   {
    "k": "d",
    "t": "Từ 30% đến 40%"
   }
  ],
  "ans": [
   "a"
  ],
  "multi": false
 },
 {
  "id": 14,
  "q": "Tùy chọn nào sau đây không phải là PaaS (Nền tảng như 1 dịch vụ)?",
  "ex": "Azure App Service, Google App Engine, AWS Elastic Beanstalk đều là PaaS; IBM App Mix không phải.",
  "opts": [
   {
    "k": "a",
    "t": "Azure App Service"
   },
   {
    "k": "b",
    "t": "Google App Engine"
   },
   {
    "k": "c",
    "t": "AWS Elastic Beanstalk"
   },
   {
    "k": "d",
    "t": "IBM App Mix"
   }
  ],
  "ans": [
   "d"
  ],
  "multi": false
 },
 {
  "id": 15,
  "q": "Quản trị mạng của công ty Banana được yêu cầu dựng lên 1 tường lửa Linux để kiểm soát truy cập đến các máy ảo trong đám mây riêng ảo (VPC). Chỉ những kết nối sử dụng địa chỉ 6.9.6.9 thì mới có thể truy cập SSH đến các máy ảo này. Đáp án nào sau đây có thể thoả mãn yêu cầu trên?",
  "ex": "Security group là tường lửa cấp instance, mặc định chặn hết và chỉ cần luật Allow cho SSH (TCP 22) từ 6.9.6.9. Đáp án d là luật security group phù hợp.",
  "opts": [
   {
    "k": "a",
    "t": "Sử dụng danh sách điều khiển truy cập (ACL), luật cho lưu lượng vào: Giao thức: UDP, Cổng 22, IP nguồn 6.9.6.9/32"
   },
   {
    "k": "b",
    "t": "Sử dụng danh sách điều khiển truy cập (ACL), luật cho lưu lượng vào: Giao thức: TCP, Cổng 22, IP nguồn 6.9.6.9/32"
   },
   {
    "k": "c",
    "t": "Sử dụng nhóm bảo mật (security group), Luật cho lưu lượng vào: Giao thức: UDP, Cổng 22, IP nguồn 6.9.6.9/32"
   },
   {
    "k": "d",
    "t": "Sử dụng nhóm bảo mật (Security Group), Luật cho lưu lượng vào: Giao thức: TCP, Cổng 22, IP nguồn 6.9.6.9/32"
   }
  ],
  "ans": [
   "d"
  ],
  "multi": false
 },
 {
  "id": 16,
  "q": "Ảo hoá là tính năng thiết yếu trên điện toán đám mây. Các công nghệ ảo hoá phổ biến là KVM, vSphere, Xen và Hyper-V. Cái nào không phải là vấn đề khi triển khai ảo hoá?",
  "ex": "Không phải vấn đề của ảo hóa là 'hỗ trợ quá nhiều phần cứng chuyên dụng'; ảo hóa trừu tượng hóa phần cứng. Còn lại là các thách thức quản lý thực tế.",
  "opts": [
   {
    "k": "a",
    "t": "Phải hỗ trợ quá nhiều đối với các phần cứng chuyên dụng"
   },
   {
    "k": "b",
    "t": "Xác định các máy ảo trên các máy chủ vật lý"
   },
   {
    "k": "c",
    "t": "Theo dõi các máy ảo trên các máy chủ vật lý"
   },
   {
    "k": "d",
    "t": "Tìm ra các nguồn vào/ ra gây lỗi nghẽn cổ chai"
   }
  ],
  "ans": [
   "a"
  ],
  "multi": false
 },
 {
  "id": 17,
  "q": "Dịch vụ VPS (Virtual Private Server) có các đặc điểm sau (Chọn 2 đáp án đúng):",
  "ex": "VPS trên một trạm ảo hóa duy nhất nên khả năng dự phòng khi hỏng vật lý kém; VPS hỗ trợ backup/snapshot.",
  "opts": [
   {
    "k": "a",
    "t": "Lưu trữ dữ liệu trên một trạm ảo hóa duy nhất"
   },
   {
    "k": "b",
    "t": "Khả năng dự phòng khi xảy ra sự cố vật lý trên máy ảo hóa kém"
   },
   {
    "k": "c",
    "t": "Hỗ trợ sao lưu hoặc tạo ảnh quá khứ máy chủ"
   },
   {
    "k": "d",
    "t": "Hỗ trợ tạo hệ thống mạng cục bộ (LAN) ảo khi muốn kết nối nội bộ với nhau."
   }
  ],
  "ans": [
   "b",
   "c"
  ],
  "multi": true
 },
 {
  "id": 18,
  "q": "Các dịch vụ nào sau đây được cung cấp bởi các máy chủ doanh nghiệp đặt tại MDF (Khung phân phối chính)? (Chọn 3 đáp án)",
  "ex": "MDF của doanh nghiệp chứa server cho DNS, email, truyền thông giữa chi nhánh và trụ sở. File/print sharing thường ở IDF/văn phòng.",
  "opts": [
   {
    "k": "a",
    "t": "Hệ thống phân giải tên miền (Domain Name System)"
   },
   {
    "k": "b",
    "t": "Chia sẻ tập tin (file sharing)"
   },
   {
    "k": "c",
    "t": "Chia sẻ việc in ấn (print sharing)"
   },
   {
    "k": "d",
    "t": "Các ứng dụng cho người dùng đầu cuối (end-user applications)"
   },
   {
    "k": "e",
    "t": "Truyền thông giữa các văn phòng chi nhánh và văn phòng trung tâm (corporate intranet)"
   },
   {
    "k": "f",
    "t": "Thư điện tử (e-mail)"
   }
  ],
  "ans": [
   "a",
   "e",
   "f"
  ],
  "multi": true
 },
 {
  "id": 19,
  "q": "Các gói tin quảng bá UDP nào sau đây được chuyển tiếp bởi 1 trạm tiếp sức DHCP (DHCP Relay Agent)? (Chọn tất cả các đáp án đúng)",
  "ex": "DHCP Relay chuyển tiếp các UDP broadcast: NetBIOS 137/138, DNS 53, NTP 37, TFTP 69. TACACS (49/79) không nằm trong nhóm.",
  "opts": [
   {
    "k": "a",
    "t": "Dịch vụ gói tin (NetBIOS cổng 137)"
   },
   {
    "k": "b",
    "t": "DNS (cổng 53)"
   },
   {
    "k": "c",
    "t": "NTP (cổng 37)"
   },
   {
    "k": "d",
    "t": "Dịch vụ tên (NetBIOS cổng 138)"
   },
   {
    "k": "e",
    "t": "TFTP (cổng 69)"
   },
   {
    "k": "f",
    "t": "TACACS (cổng 79)"
   }
  ],
  "ans": [
   "a",
   "b",
   "c",
   "d",
   "e"
  ],
  "multi": true
 },
 {
  "id": 20,
  "q": "Công cụ nào sau đây không cung cấp các tính năng để theo dõi và quản lý chi phí đám mây công cộng?",
  "ex": "AWS Glue là dịch vụ ETL dữ liệu, không phải công cụ quản lý chi phí.",
  "opts": [
   {
    "k": "a",
    "t": "Azure Cost Management"
   },
   {
    "k": "b",
    "t": "CloudHealth"
   },
   {
    "k": "c",
    "t": "RightScale"
   },
   {
    "k": "d",
    "t": "AWS Glue"
   }
  ],
  "ans": [
   "d"
  ],
  "multi": false
 },
 {
  "id": 21,
  "q": "Cơ sở hạ tầng như 1 dịch vụ (Infrastructure as a Service) được cung cấp bởi?",
  "ex": "AWS EC2 là IaaS.",
  "opts": [
   {
    "k": "a",
    "t": "Web Hosting"
   },
   {
    "k": "b",
    "t": "Microsoft Office"
   },
   {
    "k": "c",
    "t": "AWS EC2"
   },
   {
    "k": "d",
    "t": "Truy cập từ xa"
   }
  ],
  "ans": [
   "c"
  ],
  "multi": false
 },
 {
  "id": 22,
  "q": "Dịch vụ điện toán đám mây cung cấp các chức năng:",
  "ex": "Đáp án tham khảo là a (Lưu trữ). Ghi chú: đề gốc mơ hồ, nên đối chiếu lại với giáo trình.",
  "opts": [
   {
    "k": "a",
    "t": "Lưu trữ"
   },
   {
    "k": "b",
    "t": "Phân phối"
   },
   {
    "k": "c",
    "t": "Ảo hoá"
   },
   {
    "k": "d",
    "t": "Trừu tượng hoá vật lý"
   }
  ],
  "ans": [
   "a"
  ],
  "multi": false
 },
 {
  "id": 23,
  "q": "Công ty Banana đang triển khai 2 máy ảo trong 2 mạng con (subnet) khác nhau trên 1 đám mây riêng ảo (VPC). Một máy ảo chứa cơ sở dữ liệu và máy ảo còn lại chứa ứng dụng liên kết đến cơ sở dữ liệu đó. Cần phải thực hiện việc gì để đảm bảo ứng dụng có thể truy cập được vào cơ sở dữ liệu? (Chọn 2 đáp án đúng)",
  "ex": "Hai subnet khác nhau cần ACL (mức subnet) cho phép lưu lượng giữa 2 mạng và Security group (mức instance) cho phép ứng dụng truy cập DB.",
  "opts": [
   {
    "k": "a",
    "t": "Danh sách kiểm soát truy cập (ACL) cho phép truyền thông giữa 2 mạng con"
   },
   {
    "k": "b",
    "t": "Nhóm bảo mật (Security groups) được thiết lập cho phép ứng dụng truyền thông với cơ sở dữ liệu sử dụng cổng/ giao thức phù hợp"
   },
   {
    "k": "c",
    "t": "Tuyến ngầm định (default route) được thiết lập ở chế độ biên dịch địa chỉ mạng (NAT) hoặc cổng ra vào Internet (IGW) để các máy ảo truyền thông được với nhau"
   },
   {
    "k": "d",
    "t": "Tất cả các máy ảo phải sử dụng chung khoá truy cập"
   }
  ],
  "ans": [
   "a",
   "b"
  ],
  "multi": true
 },
 {
  "id": 24,
  "q": "Khi một doanh nghiệp di chuyển một ứng dụng lên đám mây mà không thực hiện bất kỳ sửa đổi nào, điều này được gọi là gì?",
  "ex": "Di chuyển nguyên trạng không sửa đổi là Rehosting (lift and shift).",
  "opts": [
   {
    "k": "a",
    "t": "Cấu trúc lại"
   },
   {
    "k": "b",
    "t": "Kiến trúc lại"
   },
   {
    "k": "c",
    "t": "Đẩy lại"
   },
   {
    "k": "d",
    "t": "Lưu trữ lại"
   }
  ],
  "ans": [
   "d"
  ],
  "multi": false
 },
 {
  "id": 25,
  "q": "Điện toán đám mây cho phép phát triển các ứng dụng phân tán (distributed processing). Để lưu trữ và quản lý các tập dữ liệu lớn (big data), ta có thể sử dụng hệ thống tập tin nào sau đây:",
  "ex": "HDFS là hệ thống tập tin phân tán dùng cho big data.",
  "opts": [
   {
    "k": "a",
    "t": "FAT32"
   },
   {
    "k": "b",
    "t": "NTFS"
   },
   {
    "k": "c",
    "t": "ext4"
   },
   {
    "k": "d",
    "t": "HDFS (Hadoop Distributed File System)"
   }
  ],
  "ans": [
   "d"
  ],
  "multi": false
 },
 {
  "id": 26,
  "q": "Đám mây riêng được triển khai cho công ty Banana với các máy ảo và bộ định tuyến (router) ảo. Router ảo có 2 cổng. Số lượng tối đa các IP hoặc IPX ACL đặt trên tất cả các cổng là bao nhiêu?",
  "ex": "Quy tắc: mỗi cổng, mỗi giao thức, mỗi chiều 1 ACL → 2 cổng × 2 chiều × 3 giao thức (IP, IPX, AppleTalk) = 12.",
  "opts": [
   {
    "k": "a",
    "t": "9"
   },
   {
    "k": "b",
    "t": "18"
   },
   {
    "k": "c",
    "t": "3"
   },
   {
    "k": "d",
    "t": "12"
   },
   {
    "k": "e",
    "t": "6"
   },
   {
    "k": "f",
    "t": "15"
   }
  ],
  "ans": [
   "d"
  ],
  "multi": false
 },
 {
  "id": 27,
  "q": "Xét hệ thống đa truy cập quảng bá gồm các máy chủ RRAS đang dùng OSPF để định tuyến. Giả sử rằng chúng đã bầu ra DR và BDR. Khi đó DR sẽ dùng địa chỉ IP nào để gửi cập nhật đến các máy chủ?",
  "ex": "OSPF: 224.0.0.5 là AllSPFRouters (DR gửi tới mọi router); 224.0.0.6 là AllDRouters (router gửi tới DR/BDR).",
  "opts": [
   {
    "k": "a",
    "t": "0.0.0.0"
   },
   {
    "k": "b",
    "t": "224.0.0.5"
   },
   {
    "k": "c",
    "t": "224.0.0.6"
   },
   {
    "k": "d",
    "t": "10.11.0.1"
   },
   {
    "k": "e",
    "t": "10.11.0.2"
   },
   {
    "k": "f",
    "t": "224.0.0.255"
   }
  ],
  "ans": [
   "b"
  ],
  "multi": false
 },
 {
  "id": 28,
  "q": "Thứ tự nào sau đây là đúng khi khi 1 địa chỉ IP động được cấp cho máy trạm (A-Acknowledgement, B-Discover, C-Offer, and D-Request)?",
  "ex": "DHCP DORA: Discover → Offer → Request → Acknowledgement = B, C, D, A.",
  "opts": [
   {
    "k": "a",
    "t": "ABCD"
   },
   {
    "k": "b",
    "t": "BADC"
   },
   {
    "k": "c",
    "t": "BCDA"
   },
   {
    "k": "d",
    "t": "CABD"
   }
  ],
  "ans": [
   "c"
  ],
  "multi": false
 },
 {
  "id": 29,
  "q": "Sau khi nâng cấp 1 standalone server thành domain controller mà không cấu hình DNS trước, khi gõ lệnh NSLOOKUP trong Command Run, ta sẽ gặp thông báo lỗi Name Server: Unknown và IP: 127.0.0.1. Ta phải làm gì để khắc phục lỗi trên? (Chọn tất cả các câu đúng)",
  "ex": "Cần cấu hình SOA/NS đúng tên miền và đặt DNS của máy là IP của chính Domain Controller để NSLOOKUP phân giải ngược được.",
  "opts": [
   {
    "k": "a",
    "t": "Cấu hình SOA và NS trùng với tên miền ta đã tạo"
   },
   {
    "k": "b",
    "t": "Cấu hình địa chỉ IP của DNS Primary Server là địa chỉ IP của Domain Controller"
   },
   {
    "k": "c",
    "t": "Cấu hình địa chỉ IP của DNS Secondary Server là địa chỉ IP của Domain Controller"
   },
   {
    "k": "d",
    "t": "Sau khi cấu hình địa chỉ IP, chỉ cần khởi động lại server"
   }
  ],
  "ans": [
   "a",
   "b"
  ],
  "multi": true
 },
 {
  "id": 30,
  "q": "AWS cung cấp những dịch vụ điện toán đám mây nào sau đây?",
  "ex": "AWS cung cấp EC2; Salesforce là dịch vụ của hãng khác.",
  "opts": [
   {
    "k": "a",
    "t": "Elastic Computing (EC2)"
   },
   {
    "k": "b",
    "t": "SalesForce"
   },
   {
    "k": "c",
    "t": "Tất cả các đáp án đều đúng"
   },
   {
    "k": "d",
    "t": "Linux Computing"
   }
  ],
  "ans": [
   "a"
  ],
  "multi": false
 },
 {
  "id": 31,
  "q": "Khi triển khai cơ sở hạ tầng mạng trên điện toán đám mây thì cơ chế biên dịch địa chỉ mạng (NAT/ PAT) là 1 tính năng quan trọng. Giả sử rằng bộ định tuyến (router) ảo trong 1 đám mây riêng đã cấu hình NAT/ PAT. Kết quả thu được sau khi kích hoạt \"debug ip nat\" như hình dưới. Địa chỉ IP 10.10.10.3 với ID 29855 là loại địa chỉ gì?",
  "ex": "Địa chỉ IP của host bên trong, trước khi dịch, gọi là inside local.",
  "opts": [
   {
    "k": "a",
    "t": "inside global"
   },
   {
    "k": "b",
    "t": "outside local"
   },
   {
    "k": "c",
    "t": "outside global"
   },
   {
    "k": "d",
    "t": "inside local"
   }
  ],
  "ans": [
   "d"
  ],
  "multi": false,
  "img": "courses/cloud/assets/img/q31.png"
 },
 {
  "id": 32,
  "q": "Đám mây riêng được triển khai cho công ty Banana với các máy ảo và bộ định tuyến (router) ảo. Danh sách điều khiển truy cập (ACL) trên router ảo sử dụng những tham số nào sau đây để lọc lưu lượng? (Chọn tất cả các đáp án đúng)",
  "ex": "ACL lọc theo giao thức, địa chỉ nguồn, địa chỉ đích (và cổng TCP/UDP nếu mở rộng), không theo kích thước gói.",
  "opts": [
   {
    "k": "a",
    "t": "Chồng giao thức"
   },
   {
    "k": "b",
    "t": "Cổng bộ định tuyến nguồn"
   },
   {
    "k": "c",
    "t": "Cổng bộ định tuyến đích"
   },
   {
    "k": "d",
    "t": "Địa chỉ nguồn"
   },
   {
    "k": "e",
    "t": "Kích thước gói tin"
   },
   {
    "k": "f",
    "t": "Địa chỉ đích"
   }
  ],
  "ans": [
   "a",
   "d",
   "f"
  ],
  "multi": true
 },
 {
  "id": 33,
  "q": "Khi tạo các máy ảo trên 1 hệ thống điện toán đám mây, mỗi máy ảo sẽ có:",
  "ex": "Mỗi máy ảo có địa chỉ IP riêng; hypervisor, máy vật lý thường dùng chung.",
  "opts": [
   {
    "k": "a",
    "t": "Một hypervisor riêng"
   },
   {
    "k": "b",
    "t": "Một địa chỉ IP riêng"
   },
   {
    "k": "c",
    "t": "Một máy vật lý riêng"
   },
   {
    "k": "d",
    "t": "Một image riêng"
   }
  ],
  "ans": [
   "b"
  ],
  "multi": false
 },
 {
  "id": 34,
  "q": "Máy chủ công ty Banana đang cung ứng dịch vụ DNS, tuy nhiên nếu máy chủ xảy ra sự cố thì yêu cầu phân giải tên miền của các máy trạm không thể được đáp ứng. Vậy phương pháp nào là tốt nhất để dịch vụ DNS luôn luôn khả dụng trên máy chủ?",
  "ex": "DNS tích hợp Active Directory với nhiều DNS server cho tính sẵn sàng cao nhất (đa master, tự đồng bộ).",
  "opts": [
   {
    "k": "a",
    "t": "Cấu hình dịch vụ DNS trên một máy chủ duy nhất"
   },
   {
    "k": "b",
    "t": "Cấu hình dịch vụ DNS trên 2 máy chủ khác nhau và lưu trữ cùng 1 cơ sở dữ liệu DNS"
   },
   {
    "k": "c",
    "t": "Cấu hình nhiều máy chủ DNS và sử dụng miền được tích hợp với Active Directory để lưu trữ cơ sở dữ liệu DNS"
   },
   {
    "k": "d",
    "t": "Tạo bản sao lưu cơ sở dữ liệu DNS"
   }
  ],
  "ans": [
   "c"
  ],
  "multi": false
 },
 {
  "id": 35,
  "q": "AWS sử dụng nhóm bảo mật (security group) và danh sách điều khiển truy cập (ACL) để lọc lưu lượng mạng. Các phát biểu nào sau đây là đúng khi mô tả ACL? (Chọn 2 đáp án đúng)",
  "ex": "ACL hỗ trợ cả Allow và Deny nên chặn được dải IP; ACL gắn với subnet. Security group thì chỉ Allow.",
  "opts": [
   {
    "k": "a",
    "t": "ACL chứa những luật lệ đơn giản còn nhóm bảo mật (security group) có thể hạn chế quyền truy cập cấp ứng dụng"
   },
   {
    "k": "b",
    "t": "Có thể từ chối quyền truy cập từ một dải IP cụ thể khi sử dụng ACL"
   },
   {
    "k": "c",
    "t": "Phản hồi đối với lưu lượng cho phép đi vào được chuyển ra ngoài bất kể luật lệ đi ra và ngược lại (phi trạng thái)"
   },
   {
    "k": "d",
    "t": "ACL được liên kết với một vùng khả dụng duy nhất (tương ứng với Mạng con)"
   }
  ],
  "ans": [
   "b",
   "d"
  ],
  "multi": true
 },
 {
  "id": 36,
  "q": "DNS chứa các bản ghi tài nguyên (Resource Records), Host A là 1 trong số đó. Bản ghi Host A được dùng để cung ứng dịch vụ nào sau đây?",
  "ex": "Bản ghi Host (A) ánh xạ hostname → địa chỉ IPv4. (MX là mail, PTR là IP → tên.)",
  "opts": [
   {
    "k": "a",
    "t": "Tất cả các đáp án đều sai"
   },
   {
    "k": "b",
    "t": "Ánh xạ Hostname thành IP"
   },
   {
    "k": "c",
    "t": "chuyển Mail trên Internet"
   },
   {
    "k": "d",
    "t": "Ánh xạ IP thành Hostname"
   }
  ],
  "ans": [
   "b"
  ],
  "multi": false
 },
 {
  "id": 37,
  "q": "Một máy ảo được khởi tạo trong 1 đám mây riêng ảo (VPC) với danh sách điều khiển truy cập (ACL) được cấu hình nhằm cho phép tất cả lưu lượng đi vào và chặn tất cả lưu lượng đi ra. Nhóm bảo mật (Security group) cấu hình cho phép SSH từ 1 IP bất kỳ và chặn tất cả lưu lượng đi ra. Tuy nhiên, sau khi kiểm tra thì thấy không thể SSH được. Phải chỉnh sửa cấu hình thế nào để thực hiện được SSH?",
  "ex": "ACL là stateless: phải mở cả chiều đi ra. Vì ACL chặn mọi lưu lượng ra nên cần điều chỉnh ACL.",
  "opts": [
   {
    "k": "a",
    "t": "Tất cả đáp án đều sai"
   },
   {
    "k": "b",
    "t": "Danh sách điều khiển truy cập (ACL) cần điều chỉnh để cho phép lưu lượng đi ra"
   },
   {
    "k": "c",
    "t": "Cần phải điều chỉnh cho phép lưu lượng đi ra trên cả nhóm bảo mật và danh sách điều khiển truy cập"
   },
   {
    "k": "d",
    "t": "Nhóm bảo mật (security group) cần điều chỉnh để cho phép lưu lượng đi ra"
   }
  ],
  "ans": [
   "b"
  ],
  "multi": false
 },
 {
  "id": 38,
  "q": "Máy chủ RRAS sử dụng địa chỉ nào sau đây để ra quyết định chuyển tiếp?",
  "ex": "Quyết định chuyển tiếp dựa vào IP đích.",
  "opts": [
   {
    "k": "a",
    "t": "Địa chỉ IP đích"
   },
   {
    "k": "b",
    "t": "Địa chỉ MAC nguồn"
   },
   {
    "k": "c",
    "t": "Địa chỉ MAC đích"
   },
   {
    "k": "d",
    "t": "Địa chỉ IP nguồn"
   }
  ],
  "ans": [
   "a"
  ],
  "multi": false
 },
 {
  "id": 39,
  "q": "Chỉ ra các điểm khác nhau giữa nhóm bảo mật (Security group) và danh sách điều khiển truy cập (ACL) trong đám mây riêng ảo (VPC)? (Chọn 3 đáp án đúng)",
  "ex": "SG: stateful, chỉ có luật Allow, gắn với instance (EC2). ACL: stateless, gắn subnet, có Allow và Deny.",
  "opts": [
   {
    "k": "a",
    "t": "Security group giới hạn truy cập đến mạng con trong khi ACL giới hạn truy cập đến đám mây linh hoạt (EC2)"
   },
   {
    "k": "b",
    "t": "Security group có thể thiết lập các luật lệ cho phép và từ chối (Allow/ Deny) trong khi ACL có thể thiết lập các luật lệ từ chối (Deny)"
   },
   {
    "k": "c",
    "t": "Security group có thể làm việc bên ngoài VPC trong khi ACL chỉ có thể làm việc bên trong VPC"
   },
   {
    "k": "d",
    "t": "ACL thực hiện việc lọc gói tin phi trạng thái còn Security group cung cấp khả năng lọc gói tin trạng thái đầy đủ"
   },
   {
    "k": "e",
    "t": "Security group chỉ có thể thiết lập các luật lệ cho phép (Allow) trong khi ACL có thể thiết lập các luật lệ từ chối & cho phép (Permit/ Deny)"
   },
   {
    "k": "f",
    "t": "Security group giới hạn truy cập đến đám mây linh hoạt (EC2) trong khi ACL giới hạn truy cập đến mạng con"
   }
  ],
  "ans": [
   "d",
   "e",
   "f"
  ],
  "multi": true
 },
 {
  "id": 40,
  "q": "Theo mô hình trách nhiệm chung trong đám mây công cộng, thành phần nào sau đây được khách hàng đám mây (không phải nhà cung cấp) chịu trách nhiệm?",
  "ex": "Mô hình trách nhiệm chung: khách hàng chịu trách nhiệm dữ liệu của mình; nhà cung cấp lo hạ tầng vật lý.",
  "opts": [
   {
    "k": "a",
    "t": "Bảo mật vật lý của các trung tâm dữ liệu đám mây"
   },
   {
    "k": "b",
    "t": "Bảo mật và bảo trì phần cứng cơ bản, chẳng hạn như máy chủ"
   },
   {
    "k": "c",
    "t": "Nhà cung cấp chịu trách nhiệm cho tất cả các thành phần trên"
   },
   {
    "k": "d",
    "t": "Bảo mật dữ liệu của người dung"
   }
  ],
  "ans": [
   "d"
  ],
  "multi": false
 },
 {
  "id": 41,
  "q": "Đám mây lai là gì?",
  "ex": "Đám mây lai là kết hợp public + private cloud với sự điều phối/liên kết giữa chúng.",
  "opts": [
   {
    "k": "a",
    "t": "Sự kết hợp giữa các dịch vụ đám mây công cộng và riêng tư với sự điều phối giữa chúng"
   },
   {
    "k": "b",
    "t": "Sự kết hợp giữa đám mây riêng và phần cứng đang sử dụng"
   },
   {
    "k": "c",
    "t": "Tất cả đáp án đều sai"
   },
   {
    "k": "d",
    "t": "Một dịch vụ đám mây được triển khai trên nhiều văn phòng hoặc địa điểm"
   }
  ],
  "ans": [
   "a"
  ],
  "multi": false
 },
 {
  "id": 42,
  "q": "Dịch vụ hệ điều hành được ảo hóa và không phụ thuộc vào phần cứng của PaaS là:",
  "ex": "Docker (container) ảo hóa ở mức hệ điều hành và không phụ thuộc phần cứng.",
  "opts": [
   {
    "k": "a",
    "t": "Image"
   },
   {
    "k": "b",
    "t": "Virtual machine"
   },
   {
    "k": "c",
    "t": "Docker"
   },
   {
    "k": "d",
    "t": "Kubernetes"
   }
  ],
  "ans": [
   "c"
  ],
  "multi": false
 },
 {
  "id": 43,
  "q": "Chức năng cung cấp không gian ảo, cơ sở hạ tầng cần thiết cho việc xây dựng hệ thống mạng, máy chủ, hệ điều hành,.. thông qua Internet là của dịch vụ điện toán đám mây nào sau đây:",
  "ex": "IaaS cung cấp hạ tầng ảo: mạng, máy chủ, hệ điều hành qua Internet.",
  "opts": [
   {
    "k": "a",
    "t": "PaaS"
   },
   {
    "k": "b",
    "t": "SaaS"
   },
   {
    "k": "c",
    "t": "NaaS"
   },
   {
    "k": "d",
    "t": "IaaS"
   }
  ],
  "ans": [
   "d"
  ],
  "multi": false
 },
 {
  "id": 44,
  "q": "Đám mây riêng được triển khai cho công ty Banana với các máy ảo và bộ định tuyến (router) ảo. Danh sách điều khiển truy cập (ACL) được sử dụng trên router ảo vì những nguyên nhân nào sau đây? (Chọn tất cả các đáp án đúng)",
  "ex": "ACL: tiết kiệm băng thông bằng điều khiển lưu lượng, chặn/cho phép host cụ thể, cung cấp bảo mật cơ bản.",
  "opts": [
   {
    "k": "a",
    "t": "Quyết định các gói tin nào sẽ được chuyển tiếp hoặc bị chặn tại cổng console của bộ định tuyến"
   },
   {
    "k": "b",
    "t": "Nâng cao hiệu năng mạng bằng cách lọc các gói tin có độ ưu tiên cao"
   },
   {
    "k": "c",
    "t": "Cho phép tất cả các gói tin đi qua bộ định tuyến đến mọi thành phần trong mạng"
   },
   {
    "k": "d",
    "t": "Bảo tồn băng thông bằng cách cung cấp 1 kỹ thuật điều khiển lưu lượng mạng"
   },
   {
    "k": "e",
    "t": "Chặn hoặc cho phép các host(đã được xác định từ trước) truy cập đến các thành phần trong mạng"
   },
   {
    "k": "f",
    "t": "Cung cấp 1 mức bảo mật cơ bản đối với truy cập mạng"
   }
  ],
  "ans": [
   "d",
   "e",
   "f"
  ],
  "multi": true
 },
 {
  "id": 45,
  "q": "Mối quan hệ giữa mạng riêng ảo và mạng đối tác (extranet) là gì?",
  "ex": "Một số extranet là VPN và một số VPN là extranet (hai khái niệm giao nhau).",
  "opts": [
   {
    "k": "a",
    "t": "1 số extranet là mạng riêng ảo; vài mạng riêng ảo là extranet"
   },
   {
    "k": "b",
    "t": "Mạng riêng ảo và extranet chia sẻ 1 kiểu mạng"
   },
   {
    "k": "c",
    "t": "1 số extranet là mạng riêng ảo; tất cả mạng riêng ảo là extranet"
   },
   {
    "k": "d",
    "t": "Mạng riêng ảo không liên quan gì đến extranet"
   }
  ],
  "ans": [
   "a"
  ],
  "multi": false
 },
 {
  "id": 46,
  "q": "Module nào của OpenStack cung cấp chức năng truy cập hệ thống thông qua giao diện Web?",
  "ex": "Horizon là dashboard web của OpenStack. Swift = object storage, Nova = compute, Glance = image.",
  "opts": [
   {
    "k": "a",
    "t": "Horizon"
   },
   {
    "k": "b",
    "t": "Swift"
   },
   {
    "k": "c",
    "t": "Nova"
   },
   {
    "k": "d",
    "t": "Glance"
   }
  ],
  "ans": [
   "a"
  ],
  "multi": false
 },
 {
  "id": 47,
  "q": "Khi triển khai cơ sở hạ tầng mạng trên điện toán đám mây thì cơ chế biên dịch địa chỉ mạng (NAT/ PAT) là 1 tính năng quan trọng. Giả sử rằng bộ định tuyến (router) ảo Raleigh trong 1 đám mây riêng đã cấu hình PAT như hình dưới. Nếu người quản trị mạng muốn thay đổi mạng riêng từ 192.168.10.0/24 sang 10.0.0.0/8 thì anh ta sẽ thay đổi những gì? (Chọn tất cả các đáp án đúng)",
  "ex": "Dựa vào hình: PAT dùng Access List (điều kiện) xác định địa chỉ nội bộ được dịch và cổng E0 là cổng inside. Đáp án tham khảo: a, d.",
  "opts": [
   {
    "k": "a",
    "t": "Câu điều kiện trong Access Control List"
   },
   {
    "k": "b",
    "t": "Cổng NAT đi ra"
   },
   {
    "k": "c",
    "t": "Cổng NAT đi vào"
   },
   {
    "k": "d",
    "t": "Địa chỉ cổng E0"
   },
   {
    "k": "e",
    "t": "Địa chỉ cổng S0"
   }
  ],
  "ans": [
   "a",
   "d"
  ],
  "multi": true,
  "img": "courses/cloud/assets/img/q47.png"
 },
 {
  "id": 48,
  "q": "Những yếu tố nào sau đây nên được xem xét khi lựa chọn 1 giao thức định tuyến? (Chọn 3 đáp án đúng)",
  "ex": "Khi chọn giao thức định tuyến xét: bộ nhớ, khả năng xử lý của router và mức tiêu hao băng thông.",
  "opts": [
   {
    "k": "a",
    "t": "Nơi đặt máy chủ RRAS"
   },
   {
    "k": "b",
    "t": "Khả năng điều khiển luồng của máy chủ RRAS"
   },
   {
    "k": "c",
    "t": "Các yêu cầu về bộ nhớ của máy chủ RRAS"
   },
   {
    "k": "d",
    "t": "Khả năng xử lý của máy chủ RRAS"
   },
   {
    "k": "e",
    "t": "Mức tiêu hao băng thông"
   },
   {
    "k": "f",
    "t": "Kích thước cây bao trùm"
   }
  ],
  "ans": [
   "c",
   "d",
   "e"
  ],
  "multi": true
 },
 {
  "id": 50,
  "q": "Đám mây riêng được triển khai cho công ty Banana với các máy ảo và bộ định tuyến (router) ảo. Câu nào sau đây là đúng khi nói về danh sách kiểm soát truy cập (ACL) mở rộng được áp dụng trên router ảo? (Chọn tất cả các đáp án đúng)",
  "ex": "ACL mở rộng kiểm tra nguồn/đích, có thể dùng số cổng. Kết thúc bằng deny ngầm định và dùng số 100–199.",
  "opts": [
   {
    "k": "a",
    "t": "ACL mở rộng kiểm nghiệm các địa chỉ nguồn và đích"
   },
   {
    "k": "b",
    "t": "Nhiều ACL sẽ được đặt trên cùng 1 cổng miễn là chúng lọc lưu lượng trên cùng 1 hướng"
   },
   {
    "k": "c",
    "t": "Các số hiệu cổng có thể được sử dụng để thắt chặt câu điều kiện"
   },
   {
    "k": "d",
    "t": "ACL mở rộng được kết thúc bằng 1 câu điều kiện permit ngầm định"
   },
   {
    "k": "e",
    "t": "ACL mở rộng sử dụng 1 số hiệu trong dãy số từ 1-99"
   }
  ],
  "ans": [
   "a",
   "c"
  ],
  "multi": true
 },
 {
  "id": 51,
  "q": "Global Catalog có các đặc điểm nào sau đây?",
  "ex": "Global Catalog nằm trên DC, chứa chỉ mục và một phần thuộc tính của các đối tượng trong forest.",
  "opts": [
   {
    "k": "a",
    "t": "Chứa các chỉ mục của các đối tượng"
   },
   {
    "k": "b",
    "t": "Tồn tại trên DCs"
   },
   {
    "k": "c",
    "t": "Tồn tại trên Sites"
   },
   {
    "k": "d",
    "t": "Chứa thuộc tính của các đối tượng"
   }
  ],
  "ans": [
   "a",
   "b",
   "d"
  ],
  "multi": true
 },
 {
  "id": 52,
  "q": "Chỉ có thể sử dụng phiên bản đám mây công cộng hoặc máy ảo theo yêu cầu, thay vì đặt trước một phiên bản.",
  "ex": "Sai: có thể dùng on-demand hoặc đặt trước (reserved).",
  "opts": [
   {
    "k": "a",
    "t": "Sai"
   },
   {
    "k": "b",
    "t": "Đúng"
   }
  ],
  "ans": [
   "a"
  ],
  "multi": false
 },
 {
  "id": 53,
  "q": "Ảo hoá là tính năng thiết yếu trên với điện toán đám mây. Các công nghệ ảo hoá phổ biến là KVM, vSphere, Xen và Hyper-V. Với một trung tâm dữ liệu được ảo hoá thì người quản trị mạng phải biết cân bằng các yêu cầu nào về điện toán sau đây?",
  "ex": "Cần cân bằng: nhiều VM trên ít máy chủ vật lý để tận dụng tài nguyên.",
  "opts": [
   {
    "k": "a",
    "t": "Nhiều máy ảo được triển khai trên số lượng ít các máy chủ ảo"
   },
   {
    "k": "b",
    "t": "Nhiều máy ảo được triển khai trên số lượng ít các máy chủ vật lý"
   },
   {
    "k": "c",
    "t": "Nhiều máy ảo được triển khai trên số lượng nhiều các máy chủ ảo"
   },
   {
    "k": "d",
    "t": "Nhiều máy ảo được triển khai trên số lượng nhiều các máy chủ vật lý"
   }
  ],
  "ans": [
   "b"
  ],
  "multi": false
 },
 {
  "id": 54,
  "q": "Active Directory không có chức năng nào sau đây?",
  "ex": "Mọi chức năng liệt kê đều là của AD nên đáp án đúng là 'tất cả đều sai'.",
  "opts": [
   {
    "k": "a",
    "t": "Tất cả các đáp án đều sai"
   },
   {
    "k": "b",
    "t": "Cho phép chúng ta chia nhỏ miền thành các miền con (subdomain) hay các đơn vị tổ chức OU (Organizational Unit)"
   },
   {
    "k": "c",
    "t": "Cho phép chúng ta tạo ra những tài khoản người dùng với những mức độ quyền (rights) khác nhau"
   },
   {
    "k": "d",
    "t": "Duy trì 1 bảng hướng dẫn hoặc 1 bảng chỉ mục (index) giúp các máy tính trong mạng có thể dò tìm nhanh 1 tài nguyên nào đó trên các máy tính khác trong vùng"
   },
   {
    "k": "e",
    "t": "Lưu giữ 1 danh sách tập trung các tên tài khoản người dùng, mật khẩu tương ứng"
   },
   {
    "k": "f",
    "t": "Cung cấp 1 Server đóng vai trò chứng thực (authentication server) hoặc Server quản lý đăng nhập (logon Server), Server này còn gọi là domain controller"
   }
  ],
  "ans": [
   "a"
  ],
  "multi": false
 },
 {
  "id": 55,
  "q": "Phần mềm như 1 dịch vụ (Software as a Service) được cung cấp bởi?",
  "ex": "SaaS: phần mềm dùng qua web như Office 365, Google Workspace.",
  "opts": [
   {
    "k": "a",
    "t": "Web Hosting"
   },
   {
    "k": "b",
    "t": "AWS EC2/ Beanstalk"
   },
   {
    "k": "c",
    "t": "Office 365/ Google Suite"
   },
   {
    "k": "d",
    "t": "Truy cập từ xa"
   }
  ],
  "ans": [
   "c"
  ],
  "multi": false
 },
 {
  "id": 56,
  "q": "Khi triển khai một hệ thống điện toán đám mây, các vấn đề chính về an toàn và bảo mật thông tin nào sau đây cần được xem xét:",
  "ex": "Rủi ro: vi phạm dữ liệu, DoS, mất dữ liệu, SQL injection. ISO 27006 là chuẩn kiểm toán.",
  "opts": [
   {
    "k": "a",
    "t": "Vi phạm dữ liệu"
   },
   {
    "k": "b",
    "t": "Tấn công từ chối dịch vụ"
   },
   {
    "k": "c",
    "t": "Chuẩn ISO/IEC 27006"
   },
   {
    "k": "d",
    "t": "Mất dữ liệu"
   },
   {
    "k": "e",
    "t": "Tấn công SQL Injection"
   },
   {
    "k": "f",
    "t": "Tái định vị dữ liệu"
   }
  ],
  "ans": [
   "a",
   "b",
   "d",
   "e"
  ],
  "multi": true
 },
 {
  "id": 57,
  "q": "Khi triển khai cơ sở hạ tầng mạng trên điện toán đám mây thì cơ chế biên dịch địa chỉ mạng (NAT/ PAT) là 1 tính năng quan trọng. Giả sử rằng người quản trị mạng đang cấu hình NAT trên router ảo Tampa như hình dưới, câu lệnh nào nên được cấu hình cho cổng S0?",
  "ex": "Theo hình, giao diện phía Internet của router Tampa cần lệnh ip nat outside.",
  "opts": [
   {
    "k": "a",
    "t": "ip nat inside"
   },
   {
    "k": "b",
    "t": "ip pat outside"
   },
   {
    "k": "c",
    "t": "ip pat inside"
   },
   {
    "k": "d",
    "t": "ip nat outside"
   }
  ],
  "ans": [
   "d"
  ],
  "multi": false,
  "img": "courses/cloud/assets/img/q57.png"
 },
 {
  "id": 58,
  "q": "Đám mây riêng được triển khai cho công ty Banana với các máy ảo và bộ định tuyến (router) ảo. Giả sử rằng danh sách điều khiển truy cập (ACL) sau đây đã được áp dụng vào cổng thích hợp trên router ảo. Hiệu ứng mà ACL này gây ra đối với lưu lượng mạng là gì? access-list 113 deny tcp 19.16.0.0 0.0.0.255 any eq 23",
  "ex": "ACL deny tcp từ mạng 19.16.0.0 tới cổng 23 (Telnet) → chặn Telnet từ mạng này.",
  "opts": [
   {
    "k": "a",
    "t": "Tất cả lưu lượng từ mạng 19.16.0.0 đến bất kỳ đích nào cũng bị từ chối"
   },
   {
    "k": "b",
    "t": "Tất cả lưu lượng Telnet từ mạng 19.16.0.0 đến bất kỳ đích nào cũng bị từ chối"
   },
   {
    "k": "c",
    "t": "Tất cả lưu lượng từ cổng 23 đến mạng 19.16.0.0 cũng bị từ chối"
   },
   {
    "k": "d",
    "t": "Tất cả lưu lượng tcp sẽ được phép vào/ra mạng 19.16.0.0"
   },
   {
    "k": "e",
    "t": "Tất cả lưu lượng đến mạng 19.16.0.0/24 sẽ bị từ chối"
   }
  ],
  "ans": [
   "b"
  ],
  "multi": false
 },
 {
  "id": 59,
  "q": "Ảo hoá là tính năng thiết yếu trên điện toán đám mây. Các công nghệ ảo hoá phổ biến là KVM, vSphere, Xen và Hyper-V. vSphere 4.0 và XenServer 5.5 đều đáp ứng 100% tiêu chí đánh giá \"bắt buộc\" của công ty Banana cho các nền tảng sẵn sàng cho doanh nghiệp, trong khi đó Hyper-V R2 đáp ứng ít hơn bao nhiêu phần trăm?",
  "ex": "Đáp án tham khảo: b (80%). Ghi chú gốc: có thể a tùy slide.",
  "opts": [
   {
    "k": "a",
    "t": "60%"
   },
   {
    "k": "b",
    "t": "80%"
   },
   {
    "k": "c",
    "t": "90%"
   },
   {
    "k": "d",
    "t": "70%"
   }
  ],
  "ans": [
   "b"
  ],
  "multi": false
 },
 {
  "id": 60,
  "q": "Phát biểu nào sau đây là đúng khi mô tả việc triển khai đám mây riêng?",
  "ex": "Private cloud: môi trường duy trì ở data center riêng của tổ chức, hoặc phần riêng trong hạ tầng cloud công cộng.",
  "opts": [
   {
    "k": "a",
    "t": "Dịch vụ đám mây không thể truy cập được đối với bất kỳ ai ngoại trừ những người quản trị"
   },
   {
    "k": "b",
    "t": "Dịch vụ đám mây không thể truy cập được đối với bất kỳ ai ngoại trừ những người được cấp phép"
   },
   {
    "k": "c",
    "t": "Môi trường đám mây được duy trì trong trung tâm dữ liệu riêng của doanh nghiệp"
   },
   {
    "k": "d",
    "t": "Môi trường riêng tư trong kiến ​​trúc của nhà cung cấp đám mây công cộng hoặc bên thứ ba"
   }
  ],
  "ans": [
   "c",
   "d"
  ],
  "multi": true
 }
];
