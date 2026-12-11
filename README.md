# Ôn thi trắc nghiệm — Điện toán đám mây & Công nghệ web

Ứng dụng web tĩnh (HTML/CSS/JS thuần, không cần build) để ôn thi trắc nghiệm hai môn. Tiến độ lưu ngay trong trình duyệt.

## Tính năng

- **Một ngân hàng câu hỏi cho mỗi môn**, chia theo chủ đề (Đám mây: 5 chủ đề, 199 câu; Công nghệ web: 8 chủ đề, 318 câu).
- **Chủ đề**: tóm tắt kiến thức, tiến độ từng chủ đề. Bấm *Luyện tập* là vào làm luôn chủ đề đó (câu xếp từ dễ đến khó); có thêm *Thi thử chủ đề* và *Câu sai*.
- **Luyện tập**: mặc định ngẫu nhiên toàn bộ câu hỏi, hiện đáp án và giải thích ngay sau mỗi câu. Có thể lọc theo chủ đề, theo tình trạng (chưa làm, sai, đã nắm, đã đánh dấu) hoặc chuyển sang chế độ *Theo chặng* (mỗi chặng khoảng 15 câu, dễ → khó).
- **Thi thử**: chọn toàn môn hoặc vài chủ đề, đặt số câu và thời gian, đếm ngược, chỉ xem đáp án sau khi nộp. Tuỳ chọn phân bổ đều theo chủ đề và sắp câu từ dễ đến khó. Kết quả có thống kê theo chủ đề.
- **Mẹo thi**: mẹo nhớ nhanh và các bẫy hay gặp theo từng chủ đề, cùng chiến thuật làm trắc nghiệm.
- **Câu hỏi có code**: khối code tô màu cú pháp (PHP, JSP/Java, SQL, HTML, JS, CSS) và nút sao chép.
- Ngân hàng câu hỏi (tra cứu, tìm kiếm, đánh dấu), lịch sử làm bài, xuất/nhập tiến độ, 4 giao diện: Tự động, Sáng, Sáng ấm, Tối.

- **Di động & PWA**: thanh dưới 5 nút (nút giữa "Thêm" mở menu các mục còn lại), khoá zoom, nút Câu trước / Câu sau ghim ở đáy khi làm bài. Có thể "Thêm vào màn hình chính" để cài như app và dùng offline (service worker `sw.js`, `manifest.webmanifest`, icon trong `icons/`). Khi thêm file mới vào app, cập nhật danh sách `CORE` và đổi `CACHE` trong `sw.js`.
- **Chế độ nghiêm túc**: toàn màn hình, viền đỏ; rời chuột/tab bị tính vi phạm, quá 4 lần bị đuổi khỏi bài và khoá 2 phút.

## Chạy

Chỉ cần serve thư mục này bằng một web server tĩnh bất kỳ:

```bash
python3 -m http.server 8000
# mở http://localhost:8000
```

Mở trực tiếp `index.html` bằng `file://` cũng được. Chọn môn bằng nút chuyển môn trong app hoặc `?c=cloud` / `?c=web`.

## Triển khai

Đẩy lên nhánh `main`, bật GitHub Pages (Deploy from branch → `main` / root). File `.nojekyll` đã có sẵn. Địa chỉ Pages có dạng `https://<user>.github.io/<tên-repo>/`, nên **đổi tên repo thì link cũ sẽ hỏng**.

Khi sửa `app.js`, `styles.css` hoặc dữ liệu, tăng chuỗi `?v=...` trong [index.html](index.html) để trình duyệt không dùng bản cache cũ.

## Cấu trúc

```
index.html        trang duy nhất, nạp môn đang chọn
courses.js        khai báo các môn (id, tên, khoá lưu trữ, danh sách file)
app.js            toàn bộ logic và giao diện
styles.css        giao diện và các theme
courses/<môn>/
  data.js         chủ đề (TOPICS + tóm tắt) và đề gốc (QUESTIONS)
  review.js       câu hỏi bổ sung (REVIEW_Q)
  review2.js      câu hỏi bổ sung (REVIEW_Q)
  dups.js         id các câu trùng nội dung, bị loại khỏi ngân hàng (DUP_IDS)
  tips.js         mẹo thi theo chủ đề (TIPS)
```

`QUESTIONS` và `REVIEW_Q` được gộp thành một ngân hàng khi chạy; câu trùng nội dung tự bị bỏ (cả theo `DUP_IDS`).

## Thêm câu hỏi, chủ đề hoặc môn

- **Câu hỏi**: thêm đối tượng vào `data.js` hoặc `review*.js` của môn. `id` phải duy nhất trong môn.

  ```js
  { id: 501, q: "Nội dung câu hỏi", ex: "Giải thích đáp án",
    opts: [{k:"a",t:"…"},{k:"b",t:"…"},{k:"c",t:"…"},{k:"d",t:"…"}],
    ans: ["c"], multi: false, topic: "ph", rv: 1 }
  ```

  Câu có code: xuống dòng bằng `\n` trong `q`, app tự nhận diện và định dạng. Câu nhiều đáp án: `multi: true` và `ans` có nhiều phần tử. Câu có hình: thêm `img` trỏ tới `courses/<môn>/assets/img/…`.
- **Chủ đề**: thêm vào `window.TOPICS` (`k`, `t`, `note[]`); `topic` của câu hỏi phải khớp `k`.
- **Mẹo**: thêm vào `window.TIPS` (`k` trùng chủ đề; mục `k: '*'` là chiến thuật chung).
- **Môn mới**: tạo `courses/<id>/`, rồi khai báo trong [courses.js](courses.js).

Độ khó không lưu sẵn mà được ước lượng tự động (nhiều đáp án, có code, đề/đáp án dài, câu phủ định).

## Dữ liệu người dùng

Tiến độ, lịch sử, đánh dấu và cài đặt lưu trong `localStorage` (khoá `cloudexam.v1`, `webexam.v1`), tách theo môn và theo địa chỉ trang. Dùng *Cài đặt → Xuất tiến độ* để sao lưu hoặc chuyển thiết bị.
