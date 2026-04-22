7. Stream dùng khi nào?

Ý cần nói

Dùng khi xử lý dữ liệu lớn: file lớn, export CSV, upload/download, proxy.
Tránh đọc toàn bộ vào memory.

Ví dụ thực tế

Export 1 triệu dòng đơn hàng ra CSV.
Không nên query hết rồi giữ trong RAM mới res.send.
Nên stream từ DB/file sang response.