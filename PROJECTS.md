# Featured projects
All completed. Architecture descriptions are preliminary, based on prior README review and user descriptions; verify against source before presenting as definitive. Do not claim tests were run or metrics measured. Exclude Callifex as standalone project and Sezzle Calculator.
## QuorumLock (`quorumlock`)
Concurrent Reservation & Inventory Quota Engine — December 2026; Individual Developer.
A reservation management system designed to prevent overselling in limited-capacity events and handle concurrent requests reliably.
Stack: C#, .NET 10, ASP.NET Core, EF Core, SQL Server, React, TypeScript, Tailwind CSS, Docker, Nginx. Features to verify: RowVersion optimistic concurrency, idempotency, reservation expiration and quota restoration, JWT/RBAC, transactional audit logs, webhook retries, automated tests. Contribution: individual development. Architecture draft: React → Nginx → API → Application → Domain/Infrastructure → SQL Server; webhook delivery from infrastructure. Verify dependency directions separately from runtime flow.
GitHub: https://github.com/Doga4635/QuorumLock
Gallery: Event Pools (cover), Reservations, logo.
## ApartCom (`apartcom`)
Apartment Management Application — February–May 2024; Team Leader & Developer.
Mobile application connecting residents, building managers and caretakers to simplify daily apartment operations. Flutter, Dart, Firebase. Features: caretaker requests, dues/payment operations, apartment registration, authentication and real-time synchronization. Contribution: architecture, frontend/backend, database design, task allocation. Challenge: outsiders could register as residents; designed manager approval with default-denied isAllowed flag, tested scenarios. Do not claim complete security without checking server/database rules. Firebase selected for Flutter integration, real-time sync and authentication. Architecture draft: three user roles → Flutter → Firebase Auth and database; verify exact database product. GitHub: https://github.com/Doga4635/apartment_management_app
Gallery: Welcome (cover), Main Dashboard, Apartment Registration, User Profile (private until reviewed), logo.
## SmartLead AI (`smartlead-ai`)
AI-Powered Lead Management & Career Advisor — July–August 2026; Individual Developer.
Flask backend integrating conversational career guidance and lead management into a Wix platform. Python, Flask, Groq API, SQLite, Wix Velo. Features: chat history, lead capture, admin dashboard, modular service structure, CORS and environment-based API key configuration. Architecture draft: Wix Velo → Flask REST API → chat service → Groq API; lead service → SQLite. Callifex is integration platform only. GitHub: https://github.com/Doga4635/smartlead_ai
Demo: https://dogaunal4635.wixstudio.com/callifex (verify public access and admin authorization before linking).
Gallery: Lead Capture Form (safe initial cover), AI-Powered Career Advisor, Lead Management Dashboard (private until anonymized), integration platform logo.
## ShopList (`shoplist`)
E-Commerce Web Application — July–August 2023; Backend Developer, Monovi internship team project.
An e-commerce application enabling sellers to manage product listings and customers to browse products and manage shopping carts. .NET, Microsoft SQL Server. Features: product CRUD, categorization, search/filtering, cart operations, product administration. Contribution: backend API development, product and cart operations, debugging and testing. Architecture draft: seller/customer UI → .NET backend → SQL Server. Verify exact frameworks from source. GitHub: https://github.com/Doga4635/ShopListWebApp
Gallery: Product Catalog (cover), Product Creation, Product Management Dashboard, logo. Confirm permission before public release.
## Movie Lottery (`movie-lottery`)
Movie Library & Recommendation App — May 2026; Individual Developer.
Personal movie collection with watch status tracking and random selection of the next movie to watch. React, TypeScript, Vite, Tailwind CSS, LocalStorage, Netlify (prior README review; verify). Features: movie management, watchlist filters, statistics, random selection, browser persistence. Architecture draft: React components → application state → storage utility → LocalStorage; random selection and filtering operate on state. GitHub: https://github.com/Doga4635/movie_lottery
Demo: https://movielottery.netlify.app/
Gallery: Movie Library Dashboard (cover), Movie Creation Form, logo.
