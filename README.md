# duduri97.github.io — Open Spatial & Backend Developer Tools

[![Pages Deployment](https://img.shields.io/badge/GitHub_Pages-Live-0ea5e9?style=flat-square&logo=github)](https://duduri97.github.io/)
[![Zero Upload](https://img.shields.io/badge/Privacy-100%25_Client--Side_(Zero_Upload)-10b981?style=flat-square)](#privacy--architecture)
[![License: MIT](https://img.shields.io/badge/License-MIT-f59e0b?style=flat-square)](./LICENSE)

> **Ecosystem Navigation**: [**🌐 Tool Hub (`duduri97.github.io`)**](https://duduri97.github.io/) · [🧊 `realtime-3d-twin`](https://github.com/duduri97/realtime-3d-twin) · [🛡️ `spatial-openapi-sdk`](https://github.com/duduri97/spatial-openapi-sdk) · [⚡ `sql-tuning-lab`](https://github.com/duduri97/sql-tuning-lab) · [🗺️ `spatial-data-qa`](https://github.com/duduri97/spatial-data-qa) · [👤 Profile](https://github.com/duduri97)

**설치·회원가입·서버 전송 없이 브라우저 로컬 메모리에서만 동작하는 공간정보(GIS) · PostgreSQL · 백엔드 무료 개발자 도구 모음입니다.**  
**Ad-free, 100% client-side GIS & PostgreSQL developer utilities.** All coordinate projections, WKT/GeoJSON parsing, `EXPLAIN ANALYZE` diagnostics, pool calculations, and Web Crypto operations execute locally in your browser—sensitive coordinates, schemas, and query plans never leave your machine.

---

## 🚀 Live Tools (1-Click Launch · Korean & English)

Press **`Ctrl + K`** (`⌘ + K` on macOS) on any page to jump instantly between tools, and use **`🔗 Copy Shareable Link`** to share reproducible state via URL parameters.

| Tool | What It Solves | Korean (`ko`) | English (`en`) |
| :--- | :--- | :---: | :---: |
| **🧭 Korean CRS Converter** | Pure-JS GRS80 Transverse Mercator transformation (`EPSG:4326 ↔ 5179 UTM-K ↔ 5186 Central Belt ↔ 3857`), PostGIS snippets, and CWE-1236 safe batch CSV export | [**열기**](https://duduri97.github.io/tools/crs-converter/?from=github) | [**Open**](https://duduri97.github.io/en/tools/crs-converter/?from=github) |
| **📐 WKT ↔ GeoJSON Map Editor** | Interactive Leaflet click-to-draw polygon/line/point editor synced in real time with WKT, GeoJSON, `EPSG:5186` metric area (m²), self-intersection check, and PostGIS `ST_GeomFromText` SQL | [**열기**](https://duduri97.github.io/tools/wkt-geojson/?from=github) | [**Open**](https://duduri97.github.io/en/tools/wkt-geojson/?from=github) |
| **📈 PostgreSQL `EXPLAIN ANALYZE` Advisor** | Parses text and `FORMAT JSON` plans locally to flag `Seq Scan` hotspots, `Rows Removed by Filter`, `External Disk Sort` spills, row estimate skew (`>=10x`), and suggests `CREATE INDEX CONCURRENTLY` & Keyset SQL | [**열기**](https://duduri97.github.io/tools/explain-analyzer/?from=github) | [**Open**](https://duduri97.github.io/en/tools/explain-analyzer/?from=github) |
| **⚙️ HikariCP × PgBouncer Calculator** | Multi-pod connection pool sizing via Little's Law (`L = λW`), PostgreSQL `max_connections` saturation warnings, and ready-to-paste `application.yml` + `pgbouncer.ini` generation | [**열기**](https://duduri97.github.io/tools/hikaricp-calculator/?from=github) | [**Open**](https://duduri97.github.io/en/tools/hikaricp-calculator/?from=github) |
| **📊 GeoJSON / CSV 100-Pt QA Profiler** | 100-point data quality scoring across completeness, uniqueness, Korean/WGS84 spatial bounds, and CSV Formula Injection (`CWE-1236`) with JSON report export | [**열기**](https://duduri97.github.io/tools/geojson-qa/?from=github) | — |
| **🔐 AES-256-GCM + Blind Index Lab** | Browser `SubtleCrypto` 96-bit random IV rotation, deterministic `HMAC-SHA256` Blind Index for `O(1) UNIQUE` DB lookups, and 1-byte GCM Auth-Tag tamper rejection | [**열기**](https://duduri97.github.io/tools/crypto-blind-index/?from=github) | — |

---

## 🌐 Connected Interactive Applications

| Application | Highlights | Live Demo | Source Repo |
| :--- | :--- | :---: | :---: |
| **🌏 Portfolio World** | Three.js island game: in English and Korean: pick a chibi character, ride a scooter over the stone bridge to a hanok village, collect 30 coins and play 3 mini missions; stand in front of 5 landmark buildings to open each project card; save a postcard photo of where you stand; seeded sample island shared with the 2D·3D map viewer, source in [`world-src/`](./world-src) | [**Launch**](https://duduri97.github.io/world/?from=github) | this repo |
| **🧊 Realtime 2D/3D Digital Twin** | Three.js `InstancedMesh` (`10,000` nodes in 1 draw call), `dFdx/dFdy` white-massing GLSL shader, bidirectional 2D↔3D camera sync, `EPSG:5186` subsurface cross-section, and 2-pass BFS underground pipe valve isolation simulator | [**Launch**](https://duduri97.github.io/realtime-3d-twin/?from=github#preset=subsurface) | [`realtime-3d-twin`](https://github.com/duduri97/realtime-3d-twin) |
| **🗺️ PostGIS Spatial QA Console** | `ST_IsValidDetail` topology error map, 1-click `ST_MakeValid` repair (`+59.1%` Web Mercator area distortion fix via `EPSG:5186`), optimistic locking (`409`), and 4-CRS map-click picker | [**Launch**](https://duduri97.github.io/spatial-data-qa/?from=github) | [`spatial-data-qa`](https://github.com/duduri97/spatial-data-qa) |

---

## 🔒 Privacy & Architecture

```mermaid
flowchart LR
    User["Developer Browser (100% Local JS / Web Crypto)"] --> CRS["GRS80 TM Engine (EPSG:5179 / 5186)"]
    User --> WKT["Leaflet Draw <-> WKT / GeoJSON / PostGIS SQL"]
    User --> EXP["PostgreSQL EXPLAIN Parser & Index Advisor"]
    User --> POOL["Little's Law HikariCP x PgBouncer Sizer"]
```

- **Zero Backend Dependency (tools)**: Static HTML/CSS/Vanilla JS (`0` build step required to run locally—just serve the root directory with any static HTTP server such as `npx serve .`).
- **Shareable State Without Databases**: Coordinates, WKT geometries, and encoded plans are kept in the URL fragment (`#crs=...`, `#wkt=...`, `#plan=...`), which browsers never send to a server. Pool parameters, which are only a few numbers, use the query (`?inst=...`).
- **One exception, the World race**: its ranking runs on a small Cloudflare Worker with D1 (`world-src/ranking`). It keeps the nickname, time and path a visitor chooses to post, and no address.
- **PWA & Keyboard-First UX**: Includes `manifest.json`, custom `404.html` recovery navigation, bidirectional `hreflang` (`ko`/`en`), and a global `Ctrl+K` command palette (`assets/portal-beacon.js`).

## License

Released under the [MIT License](./LICENSE).
