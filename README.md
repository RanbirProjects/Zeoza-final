# ZeOza website

| Folder | What it is |
|---|---|
| `web/` | **Production website** (Next.js) |
| `backend/` | Java Spring Boot enquiry API (unchanged) |
| `frontend/` | Previous v9 Vite site, kept for reference. Not deployed. |

## Run locally
Needs Node.js 20.11 or newer (22 recommended).

```bash
cd web
npm install
cp .env.example .env.local
npm run dev        # http://localhost:3000
npm run verify     # production build + type check
```

## Deploy on Netlify
1. Push this whole folder to a Git repository and import it in Netlify.
2. The root `netlify.toml` sets base `web`, command `npm run build`, publish `.next`, Node 22. In the Netlify UI, clear any older base or publish settings (for example `frontend` / `dist`).
3. Add environment variables under Site configuration > Environment variables (below), then redeploy.

The site includes a server route (`/api/enquiry`), so it needs a build on Netlify (Git import or `netlify deploy --build`). Drag-and-drop of the folder will not work.

## Enquiry delivery
Configure one option. These are server-side only; never prefix them with `NEXT_PUBLIC_`.

| Variable | Purpose |
|---|---|
| `LEADS_API_URL` | Base URL of the hosted Java API, e.g. `https://api.example.in` (no `/api` suffix) |
| `RESEND_API_KEY`, `ENQUIRY_FROM`, `ENQUIRY_TO` | Email delivery through Resend. Takes priority over `LEADS_API_URL` if all three are set |

With neither set, the form says it is not configured and offers email and WhatsApp links.

## Java backend (hosted separately)
Netlify cannot run Java. Host it on a Java 17 service or VPS:

```bash
cd backend
mvn clean package
java -jar target/zeoza-1.0.jar     # port 8080
```

Then set `LEADS_API_URL` in Netlify. The website calls the API from its server, so no CORS change is needed.

Limits of the existing API:
- Leads are held in memory and logged, and are lost on restart. Add a database or use Resend before relying on it.
- It accepts only 10-digit Indian mobile numbers starting 6-9; the website sends the last 10 digits, so other numbers are rejected.

## Before launch
- Send a test enquiry on the deployed site.
- Add the verified office address and confirm contact details in `web/lib/site.ts`.
- Have `/privacy` and `/terms` reviewed; they are drafts.
- Run `npm audit` and review the findings.
# Zeoza-final
