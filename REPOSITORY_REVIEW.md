# Phase 1 source review

Reviewed 22 December 2026. Links point to repository snapshots. Findings come from the READMEs and selected source files. No featured application or test suite was run. Dates, roles and personal contributions remain author-supplied. The flows in `data/projects.ts` describe runtime interactions for future diagrams.

## [QuorumLock](https://github.com/Doga4635/QuorumLock/tree/489d5083dfbe5d3ea62df9ec34eb0882ca7ebdb9)

- The README describes Docker Compose. `frontend/package.json` and `frontend/nginx.conf` show React, TypeScript, Tailwind, static hosting and API proxying.
- Under `backend/src`, the .NET 10 project references run from Api to Application and Infrastructure, from Infrastructure to Application, and from Application to Domain. Infrastructure uses EF Core with SQL Server.
- `Infrastructure/Persistence/Configurations/EventPoolConfiguration.cs` maps RowVersion. `Application/Reservations/ReservationService.cs` handles idempotency, expiry and audit writes within the reservation commit. `Domain/Entities/Reservation.cs` restores quota. `Api/Auth/ApiAuthentication.cs` defines JWT role policies. `Infrastructure/Background/WebhookDispatcher.cs` schedules retries. Test projects exist under `backend/tests`. No performance or concurrency guarantees inferred.

## [ApartCom](https://github.com/Doga4635/apartment_management_app/tree/54232a6476ef81b295e457f9b1d0c9aaf31c4a67)

`pubspec.yaml` lists Firebase Auth and Cloud Firestore. In `lib/screens`, register_flat_screen.dart sets isAllowed to false for non-manager roles. permission_screen.dart streams pending records and updates approval. flat_screen.dart reads orders. Payment and trash tracking screens exist. Database rules and enforcement remain unverified.

## [SmartLead AI](https://github.com/Doga4635/smartlead_ai/tree/75c8d28f4004a1449db17b79254bf2007c02bebd)

`app/__init__.py` configures Flask and CORS. `app/routes.py` forwards supplied chat history to `app/services/ai_service.py` for Groq and calls SQLite helpers in `app/database.py` directly. The README describes Wix Velo. No client integration was independently verified. `config.py` reads environment settings and includes a fallback admin credential. Check deployed access controls with the owner before linking. No live records requested.

## [ShopList](https://github.com/Doga4635/ShopListWebApp/tree/ed5f34505dec8d078066d08dd044131410c2c102)

`ShopListAppNKatmanli/ShopListAppNKatmanli.csproj` targets .NET 6. ItemController and CartController under Controllers use HTTP calls for product CRUD and cart changes. `DataAccessLayer/DataAccessLayer.csproj` and `Contexts/AppDbContext.cs` establish EF Core SQL Server support and entity mappings. The API implementation connecting these layers was not confirmed. Filtering is README-described. Confirm team release rights.

## [Movie Lottery](https://github.com/Doga4635/movie_lottery/tree/edbee981e70900d0cb0ac356199c2702e90ad827)

`package.json` lists React, TypeScript, Vite and Tailwind. `src/pages/Home.tsx` manages state, counts, watch filters and random selection. `src/utils/filmStorage.ts` persists changes to LocalStorage. The README links Netlify. Live availability remains unchecked.
