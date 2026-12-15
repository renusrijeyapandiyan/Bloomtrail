# Bloomtrail — Campaign & Lead Tracker
Run: backend -> `cd backend && ./mvnw spring-boot:run` (needs MySQL db `campaign_tracker`); frontend -> `cd frontend && npm install && npm run dev`.
Open http://localhost:5173 and create an account. Each business only sees its own leads and campaigns.
Set a real `JWT_SECRET` environment variable (32+ chars) before deploying.
