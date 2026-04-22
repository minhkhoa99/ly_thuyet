8. Backpressure là gì?

Ý cần nói

Khi tốc độ đọc dữ liệu nhanh hơn tốc độ ghi/consume.
Stream trong Node có cơ chế kiểm soát để tránh đầy bộ nhớ.

Ví dụ thực tế

Đọc file rất nhanh nhưng upload sang S3 hoặc ghi network chậm.
Nếu không tôn trọng backpressure, memory tăng mạnh.

Trả lời tốt

Em ưu tiên dùng pipeline() hoặc stream chuẩn thay vì tự 
data event thủ công, vì nó xử lý error và backpressure tốt hơn.