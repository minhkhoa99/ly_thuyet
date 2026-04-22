3. Callback, Promise, Async/Await 
khác nhau thế nào? Khi nào dùng gì?

Ý cần nói

Callback: cũ, dễ callback hell.
Promise: chain tốt hơn, dễ compose.
Async/await: dễ đọc như sync, nhưng vẫn là Promise phía dưới.

Điểm phỏng vấn

Dùng Promise.all() khi các tác vụ độc lập.
Không await tuần tự nếu không cần.

Cách trả lời tốt

Với batch lớn, em thường dùng queue 
hoặc limit concurrency bằng p-limit, BullMQ, 
hoặc chia chunk để tránh bắn quá nhiều request cùng lúc.