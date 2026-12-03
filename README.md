# myserver-hello

Test app for a self-hosted auto-deploy pipeline:

`git push` → GitHub Actions (test + build) → `ghcr.io/mirshoh/myserver-hello:main` → pull agent on the server (health check, automatic rollback) → Traefik → Cloudflare Tunnel → https://hello.elink.uz

- `GET /` – page with version and commit
- `GET /health` – `200 ok` (used by the Docker health check)

Run locally: `npm test`, `npm start`.
