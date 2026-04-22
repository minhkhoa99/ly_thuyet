2) Giải thích luồng request trong NestJS

Trả lời:

Một request đi qua các lớp thường theo thứ tự:

middleware -> guard -> interceptor (before) -> pipe -> 
controller -> service -> interceptor (after) -> exception filter

Middleware: xử lý chung như log, gắn request id
Guard: quyết định có được đi tiếp không, thường dùng auth/role
Pipe: validate và transform dữ liệu đầu vào
Interceptor: bọc request/response, log time, format response, cache
Exception filter: bắt lỗi và chuẩn hóa response lỗi

Ngữ cảnh thực tế:

Ví dụ API POST /orders:

middleware gắn x-request-id
guard kiểm tra JWT
pipe validate body tạo order
interceptor log thời gian xử lý
service tạo order
nếu lỗi business như hết hàng thì exception 
filter trả response chuẩn cho frontend