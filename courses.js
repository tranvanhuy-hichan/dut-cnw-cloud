/* Đăng ký các môn học. Thêm môn mới: tạo thư mục courses/<id>/ rồi khai báo ở đây. */
window.COURSES = {
  cloud: {
    id: 'cloud', name: 'Điện toán đám mây', short: 'Đám mây', app: 'CloudExam', icon: 'cloud',
    key: 'cloudexam.v1', // giữ nguyên khoá cũ để không mất tiến độ đã học
    files: ['courses/cloud/data.js', 'courses/cloud/review.js', 'courses/cloud/review2.js', 'courses/cloud/tips.js', 'courses/cloud/dups.js']
  },
  web: {
    id: 'web', name: 'Công nghệ web', short: 'Công nghệ web', app: 'WebExam', icon: 'code',
    key: 'webexam.v1',
    files: ['courses/web/data.js', 'courses/web/review.js', 'courses/web/review2.js', 'courses/web/tips.js', 'courses/web/dups.js']
  }
};
