/* Điện toán đám mây: mẹo nhớ nhanh & bẫy hay gặp khi đi thi (dựa trên tóm tắt kiến thức của từng chủ đề). */
window.TIPS = [
 { k: 'tq', items: [
  { t: '5 đặc tính NIST', d: 'Nhớ "TA-TC-GT-CG-ĐL": Tự phục vụ, Truy cập mạng rộng, Gộp tài nguyên, Co giãn nhanh, Đo lường được.', trap: 'Câu "KHÔNG thuộc đặc tính" → đáp án thường là "mua/cài phần cứng riêng cho từng khách hàng" (trái với gộp tài nguyên).' },
  { t: 'IaaS – PaaS – SaaS', d: 'Mức quản lý giảm dần: IaaS tự lo HĐH trở lên (EC2) → PaaS chỉ lo code (Elastic Beanstalk) → SaaS chỉ dùng (Gmail, Office 365).', trap: 'Thấy "máy ảo/VPS/hạ tầng" → IaaS; "nền tảng chạy code" → PaaS; "dùng phần mềm qua web" → SaaS.' },
  { t: '4 mô hình triển khai', d: 'Công cộng, riêng, lai (hybrid), cộng đồng. Có cả hạ tầng nội bộ lẫn đám mây công cộng → Hybrid.' },
  { t: 'Trách nhiệm chung', d: 'Nhà cung cấp: bảo mật CỦA đám mây (phần cứng, hạ tầng). Khách hàng: bảo mật TRONG đám mây (dữ liệu, IAM, cấu hình).', trap: 'Dữ liệu, tài khoản, cấu hình luôn là trách nhiệm khách hàng.' }
 ]},
 { k: 'ao', items: [
  { t: 'Hypervisor loại 1 vs 2', d: 'Loại 1 (bare-metal) chạy thẳng trên phần cứng: KVM, Xen, ESXi, Hyper-V. Loại 2 chạy trên HĐH: VirtualBox, VMware Workstation.', trap: 'Có chữ "Workstation"/"VirtualBox" → loại 2.' },
  { t: 'Container vs máy ảo', d: 'Container (Docker) dùng chung nhân HĐH nên nhẹ, khởi động nhanh; máy ảo có HĐH riêng.' },
  { t: 'Thuộc lòng các thành phần OpenStack', d: 'Nova = tính toán; Neutron = mạng; Cinder = block storage; Swift = object storage; Glance = image; Keystone = định danh; Horizon = giao diện web; Heat = orchestration.', trap: 'Cinder (block, giống ổ đĩa) và Swift (object, giống S3) hay bị đảo nhau.' }
 ]},
 { k: 'aws', items: [
  { t: 'Security Group vs Network ACL', d: 'SG: cấp máy ảo, stateful, CHỈ có Allow. NACL: cấp subnet, stateless, có Allow và Deny.', trap: 'Cần chặn (Deny) một IP cụ thể → NACL, không phải Security Group.' },
  { t: 'Public vs private subnet', d: 'Public: route tới Internet Gateway. Private: ra Internet qua NAT Gateway (chỉ đi ra, không cho vào).' },
  { t: 'VPN vs Direct Connect', d: 'Site-to-Site VPN đi qua Internet (mã hoá). Direct Connect là đường riêng, không qua Internet.' },
  { t: 'Ghép tên dịch vụ – chức năng', d: 'EC2 máy chủ · S3 lưu object · EBS ổ đĩa của EC2 · RDS CSDL quan hệ · ELB cân bằng tải · Auto Scaling co giãn · CloudWatch giám sát · IAM phân quyền · Route 53 DNS.' }
 ]},
 { k: 'ws', items: [
  { t: 'Cấu trúc AD', d: 'Logic: Domain, Tree, Forest, OU. Vật lý: Domain Controller và Site.', trap: 'Đáp án chứa "DC" hoặc "Sites" trong danh sách cấu trúc LOGIC là sai.' },
  { t: 'Bản ghi DNS', d: 'A = tên→IPv4, AAAA = IPv6, CNAME = bí danh, MX = mail, PTR = IP→tên (tra ngược), NS = name server.' },
  { t: 'DHCP = DORA', d: 'Discover → Offer → Request → Acknowledge. Qua router khác mạng cần DHCP Relay.' },
  { t: 'Global Catalog & RRAS', d: 'Global Catalog chứa bản sao một phần của mọi domain trong forest. RRAS định tuyến (RIP, OSPF) dựa trên IP đích. AD cần DNS để tìm DC.' }
 ]},
 { k: 'bm', items: [
  { t: 'Đặc quyền tối thiểu', d: 'Chỉ cấp quyền đủ dùng + bật MFA + mã hoá khi lưu và khi truyền. Gặp phương án "cấp full quyền cho tiện" → loại.' },
  { t: 'Rủi ro hay ra thi', d: 'Lộ dữ liệu, kiểm soát truy cập yếu, cấu hình sai, phụ thuộc nhà cung cấp, tuân thủ pháp lý.' },
  { t: 'Quản lý chi phí', d: 'Cost Explorer (xem chi phí), Budgets (đặt ngân sách, cảnh báo); pay-as-you-go; Reserved (cam kết dài hạn, rẻ), Spot (rẻ nhất, có thể bị thu hồi).' }
 ]},
 { k: '*', items: [
  { t: 'Câu "KHÔNG / SAI / NGOẠI TRỪ"', d: 'Gạch chân từ phủ định trước khi đọc đáp án; đa số lỗi mất điểm là chọn đáp án đúng cho câu hỏi ngược.' },
  { t: 'Câu chọn nhiều đáp án', d: 'Số đáp án cần chọn hiển thị ngay dưới câu hỏi; chọn đủ số đó rồi mới bấm "Kiểm tra".' },
  { t: 'Loại trừ', d: 'Đáp án có từ tuyệt đối ("luôn luôn", "không bao giờ", "chỉ") thường sai; đáp án đầy đủ và cụ thể nhất thường đúng.' }
 ]}
];
