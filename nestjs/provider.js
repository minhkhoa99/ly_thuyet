5) Provider là gì?

Trả lời:

Provider là thành phần có thể được 
Nest quản lý qua DI container. Thường là service, repository, helper, factory.

Nest inject provider vào nơi cần dùng thông qua constructor.

Ngữ cảnh thực tế:

Ngoài service thông thường, mình hay tạo provider cho:

adapter gọi bên thứ ba
Redis service
mail service
payment gateway abstraction

Việc này giúp dễ thay implementation, 
ví dụ đổi từ mock payment sang Stripe.