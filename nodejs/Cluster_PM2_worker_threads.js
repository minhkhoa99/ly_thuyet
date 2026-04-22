9. Cluster, PM2, worker_threads khác nhau ra sao?

Ý cần nói

cluster: chạy nhiều process Node để tận dụng multi-core cho HTTP server.
PM2: process manager, hỗ trợ cluster mode, restart, log.
worker_threads: cho tác vụ CPU-bound trong cùng app.

Ví dụ thực tế

API server: thường scale bằng nhiều process/container.
Resize ảnh, hash nặng, parse file lớn: cân nhắc worker_threads.

Điểm cộng

Node hợp I/O-bound. Nếu có CPU-bound nặng như generate report 
PDF lớn hoặc xử lý ảnh, em tách sang worker/thread hoặc service riêng.