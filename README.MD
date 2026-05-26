Project description:

Technologies used:
-Spring Boot (Java)
-ReactJS Vite
-Git & GitHub
Steps to run backend:
cd wealthwise
.\mvnw.cmd spring-boot:run 

Steps to run web app:
cd web
npm run dev

Steps to run mobile app:

List of API endpoints:

POST /api/auth/register
body: RegisterRequest

POST /api/auth/login
body: LoginRequest
GET /api/user/me

query: email
POST /api/transactions

query: email
body: Transaction
GET /api/transactions

query: email
GET /api/transactions/{id}
path: id

query: email
DELETE /api/transactions/{id}
path: id

query: email
GET /api/budgets

query: email
POST /api/budgets

query: email
query: category
query: limitAmount
DELETE /api/budgets/{id}

path: id
GET /api/reports/monthly