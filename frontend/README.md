# Campaign & Lead Tracker
React + Vite + Tailwind. `npm install && npm run dev`

Runs on sample data (src/data/sample.js) until you set `VITE_API_URL` (copy .env.example to .env).
All HTTP lives in `src/api/client.js`; `src/store.jsx` switches between sample data and the API.
Expected endpoints: POST /api/auth/login|register -> {token,user}; PUT /api/users/me;
GET/POST /api/leads, PUT/DELETE /api/leads/{id}; same for /api/campaigns.
Lead: {id,name,phone,email,source,campaignId,status,followUp}. Campaign: {id,name,channel,budget,start,end}.
Enable CORS for http://localhost:5173 in Spring Boot.
