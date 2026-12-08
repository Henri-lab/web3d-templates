# Production Deployment

- URL: `https://realonly.fun/lab/`
- Server directory: `/opt/web-lab`
- Container: `web-lab-web-lab-web-1`
- Network alias: `web-lab-web`
- Caddy route: `handle /lab*` on the `realonly.fun` site

Deploy a new build:

```bash
npm run deploy:server
```

The script builds with Vite base `/lab/`, uploads the static bundle and deploy
files, builds `web-lab-studio:latest` on the server, and replaces the running
container.

Caddy is changed only when the route is first introduced. Before gateway
changes, back up `Caddyfile`, validate it inside `gateway-caddy-1`, then restart
the gateway:

```bash
docker exec gateway-caddy-1 caddy validate --config /etc/caddy/Caddyfile --adapter caddyfile
docker restart gateway-caddy-1
```
