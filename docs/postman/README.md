# DevTrack Postman Collection

## Import Instructions

1. Open Postman and click **Import**.
2. Select `docs/postman/DevTrack.postman_collection.json`.
3. Confirm the collection variables:
   - `baseUrl`: `http://localhost:5000/api` (update if testing a deployed URL)
   - `token`: Automatically populated when you run **Auth → POST Login**
   - `issueId`: Automatically populated when you run **Issues → POST Create Issue**

## Quick Walkthrough

1. Run **Health → GET Health Check** to verify the API and MongoDB are up.
2. Run **Auth → POST Login** (default body uses the seeded demo user `demo1@devtrack.com` / `Demo1234`). The test script saves the JWT into `{{token}}`.
3. Run **Issues → POST Create Issue**, then test **GET Issue By ID**, **PATCH Update Issue**, **PATCH Change Issue Status**, **DELETE Issue**, and **Dashboard → GET Dashboard Stats**.
