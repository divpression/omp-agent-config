# Server & VPS Configuration Template (vps.md)

> **CRITICAL SECURITY NOTE:**
> Never commit your actual `vps.md` file. It is explicitly listed in `.gitignore`.
> Copy this template to `vps.md` on your local workstation only:
> ```bash
> cp vps.example.md vps.md
> chmod 600 vps.md
> ```

---

## Remote Infrastructure Inventory

### 1. Staging Server
- **Host / IP:** `staging.example.com` (or `192.168.1.100`)
- **Port:** `22`
- **User:** `deploy`
- **Auth Method:** SSH Key (`~/.ssh/id_ed25519`)
- **Webroot / App Directory:** `/var/www/staging.example.com`
- **Service Name (systemd / docker):** `my-app-staging.service`
- **Health Check Endpoint:** `https://staging.example.com/health`

### 2. Production Server
- **Host / IP:** `app.example.com` (or `192.168.1.200`)
- **Port:** `22`
- **User:** `deploy`
- **Auth Method:** SSH Key (`~/.ssh/id_ed25519`)
- **Webroot / App Directory:** `/var/www/app.example.com`
- **Service Name (systemd / docker):** `my-app.service`
- **Health Check Endpoint:** `https://app.example.com/health`

---

## Deployment & Release Procedures
1. Ensure all local tests pass and worktree is clean before initiating release.
2. Deployment skill requires explicit user authorization before connecting or executing remote commands.
3. Post-deploy health checks must verify response `200 OK` from health check endpoints.
