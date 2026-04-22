3) Dependency Injection trong NestJS là gì?

Trả lời:

Dependency Injection là cơ chế Nest 
tự tạo và inject dependency vào class 
thay vì mình tự new. Ví dụ controller inject service, 
service inject repository.

Nó giúp code loose coupling hơn, dễ mock khi test, và 
quản lý lifecycle tốt hơn.