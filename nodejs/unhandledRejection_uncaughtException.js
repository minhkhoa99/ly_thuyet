6. unhandledRejection và uncaughtException là gì? Nên xử lý sao?

Ý cần nói

unhandledRejection: Promise reject mà không catch.
uncaughtException: lỗi không bắt được ở runtime sync.
Có thể log, alert, graceful shutdown.
Không nên cố “nuốt lỗi” rồi chạy tiếp mù quáng.

Ví dụ thực tế

DB connection bị lỗi ngẫu nhiên, app vào trạng thái không an toàn.
Nên stop nhận request mới, đóng kết nối dần, rồi restart bằng PM2/K8s.

Câu trả lời khá

Em xem các lỗi kiểu này là tín hiệu app có thể đang ở 
trạng thái không đảm bảo. Em sẽ log đầy đủ, trigger alert, 
graceful shutdown rồi để process manager restart.