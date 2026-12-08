# Trương Quốc Phong — 3D Interactive IT Portfolio

Self-hosted interactive IT System & Automation Engineer portfolio built with **HTML5 / CSS3 / Vanilla JS**, **Three.js** (skeleton-free GLSL vertex-shader character animation from custom `.glb` meshes), **Nginx**, **Docker**, and **Cloudflare Tunnel**.

```mermaid
flowchart LR
    A["Visitor Browser"] -->|"HTTPS"| B["Cloudflare Tunnel"]
    B -->|"Proxy :80"| C["Nginx Container"]
    C -->|"Serve"| D["index.html + Three.js GLB Shaders"]
    C -->|"/mywork & /projects.html"| E["20-Project Archive + Search/Filter"]
```

## Quick Start
1. Copy `.env.example` to `.env` and set `CF_TUNNEL_TOKEN`.
2. Run `docker compose up -d --build`.
