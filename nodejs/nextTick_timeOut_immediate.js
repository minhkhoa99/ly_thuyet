2. Phân biệt process.nextTick(), setImmediate(), setTimeout(..., 0)

Ý cần nói

process.nextTick(): chạy sớm nhất, 
trước cả next phase của event loop.

setImmediate(): chạy ở phase check.
setTimeout(fn, 0): vào timer queue, 
không đảm bảo chạy ngay lập tức.

Ví dụ thực tế

Khi viết thư viện nội bộ, 
cần emit event sau khi constructor setup xong nhưng trước
khi xây ra I/O tiếp theo, có thể dùng nextTick.
lạm dụng nextTick có thể làm nghẽn event loop.

Điểm cộng

Nếu có tác vụ nặng hoặc loop dài, 
cần dùng setImmediate, 
không dùng nhiều nextTick, vì có thể starve I/O.