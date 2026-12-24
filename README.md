# TaskFlow frontend

## Run locally

The frontend expects the TaskFlow API to run at `http://localhost:5000/api`.

In PowerShell, from this `frontend` directory:

```powershell
Copy-Item .env.example .env
npm run dev
```

Set `VITE_API_URL` in `.env` if the backend uses another URL. Restart Vite after changing it. The API server must be running separately and allow the frontend origin (`http://localhost:5173`) through CORS.

The frontend expects authentication responses to contain `user` and `token`, task-list responses to contain `tasks`, and task-by-ID/create/update responses to contain `task`.

## Validation

```powershell
npm run lint
npm run build
```
