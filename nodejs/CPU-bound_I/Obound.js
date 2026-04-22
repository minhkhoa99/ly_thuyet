10. Phân biệt CPU-bound và I/O-bound trong Node.js

Ý cần nói

I/O-bound: chờ DB, file, network.
CPU-bound: mã hóa, nén, xử lý ảnh, loop tính toán nặng.

Ví dụ thực tế

API CRUD là I/O-bound.
API generate Excel cực lớn có format 
phức tạp hoặc encode video là CPU-bound.

Câu trả lời tốt

Nếu endpoint có xử lý CPU nặng trên main thread, 
toàn bộ event loop bị block, request khác cũng chậm theo.