1. Event loop là gì? Vì sao Node.js “single-thread” nhưng vẫn xử 
lý được nhiều request?

Ý cần nói

Node.js chạy JS trên 1 main thread.
Nhưng I/O như đọc file, query DB, 
gọi network không block thread chính.
Các tác vụ async được libuv và OS handle, 
khi xong thì callback/promise quay lại event loop.

Ví dụ thực tế

API /users/:id vừa gọi DB, vừa gọi service profile, vừa gọi Redis.
Dù JS một luồng, server vẫn phục vụ nhiều request vì phần lớn thời 
gian là chờ I/O.


Node.js single-thread ở tầng JavaScript execution, 
nhưng không có nghĩa là chỉ xử lý được 1 request tại 1 thời điểm. 
Các tác vụ I/O được đưa ra ngoài main thread. 
Event loop sẽ nhận kết quả và tiếp tục xử lý. 
Vì vậy Node phù hợp với API, realtime, proxy, 
microservice thiên về I/O.

11. Làm sao phát hiện event loop bị block?

Ý cần nói

Theo dõi response time bất thường.
Dùng metrics event loop lag.
Dùng profiling: clinic.js, 0x, APM.

Ví dụ thực tế

Một route JSON stringify object quá lớn hoặc xử lý map/filter 
nhiều tầng trên 100k records.
CPU tăng, API khác cũng lag.

Câu trả lời tốt

Em thường nhìn p95/p99 latency, CPU, rồi profile hotspot. 
Có case không phải DB chậm mà là transform data quá nặng ở app layer.