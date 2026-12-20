<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/JungMK0720/JungMK0720/main/assets/header-dark.svg">
    <img alt="Jung Minkyu — AI-Assisted Systems Builder across Web, Games & Fintech" src="https://raw.githubusercontent.com/JungMK0720/JungMK0720/main/assets/header-light.svg" width="100%">
  </picture>
</p>

<p align="center">
  <a href="https://minkyulabs.com"><img alt="Minkyu Labs" src="https://img.shields.io/badge/Minkyu%20Labs-minkyulabs.com-111827?style=flat-square&logo=googlechrome&logoColor=white"></a>
  <a href="https://jungminkyu.netlify.app/%EC%A0%95%EB%AF%BC%EA%B7%9C_%ED%8F%AC%ED%8A%B8%ED%8F%B4%EB%A6%AC%EC%98%A4.pdf"><img alt="Portfolio (PDF)" src="https://img.shields.io/badge/Portfolio-PDF-002968?style=flat-square&logo=adobeacrobatreader&logoColor=white"></a>
  <a href="https://leetcode.com/u/MKJung/"><img alt="LeetCode MKJung" src="https://img.shields.io/badge/LeetCode-MKJung-002968?style=flat-square&logo=leetcode&logoColor=white"></a>
  <a href="https://solved.ac/u/k5until30"><img alt="Baekjoon k5until30 on solved.ac" src="https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2FJungMK0720%2FJungMK0720%2Foutput%2Fboj.json&style=flat-square"></a>
  <a href="https://github.com/minkyu-k530"><img alt="SKALA Archive on minkyu-k530" src="https://img.shields.io/badge/SKALA%20Archive-minkyu--k530-0B4EA2?style=flat-square&logo=github&logoColor=white"></a>
</p>

<p align="center">
  <sub>I leverage AI across <b>web services, 3D games, fintech, and AI agents</b> — pushing past my limits to adapt fast, verify fixes with data, and keep services running.</sub>
</p>

---

## Selected Work

### D-MIN · Berth Operations &amp; Demurrage Optimization AI Console
<sub>SKALA 4th Final Project · Team of 6 (Deployment &amp; Monitoring) · Nov–Dec 2026 · <a href="https://github.com/team-laytime/D-MIN-front">Frontend Repo</a></sub>  
<sub><code>Amazon EKS</code> <code>RDS PostgreSQL</code> <code>GitHub Actions</code> <code>Prometheus</code> <code>Grafana</code> <code>AI Agent</code></sub>

<p align="center">
  <img alt="D-MIN — Live berth status, optimization candidates, AI claim briefing, and counter-claim email" src="https://raw.githubusercontent.com/JungMK0720/JungMK0720/main/assets/shots/dmin-motion.webp" width="100%">
</p>

<table>
  <tr>
    <td width="50%" valign="top">
      <strong>Product</strong><br>
      <sub>Real-time Ulsan terminal berth scheduling under gale &amp; on-site constraints, plus AI charter-party review, claim dispute briefing, and counter-claim email drafting.</sub>
    </td>
    <td width="50%" valign="top">
      <strong>My Role · Deployment &amp; Incident Response</strong><br>
      <sub>Fixed OOMKill by correcting JVM heap headroom (50Mi → safe margin), added an automated DB migration check, and scoped the 300s auto-rollback gate to new Pods only.</sub>
    </td>
  </tr>
</table>

<details>
<summary><b>📈 Observability Proof: Grafana container memory panel</b></summary>
<br>
<p align="center">
  <img alt="Grafana panel of server memory against its container limit" src="https://raw.githubusercontent.com/JungMK0720/JungMK0720/main/assets/shots/dmin-memory.webp" width="75%">
</p>
</details>

<br>

<table>
  <tr>
    <td width="33%" valign="top">
      <img alt="Server Room Simulator" src="https://raw.githubusercontent.com/JungMK0720/JungMK0720/main/assets/shots/srs.webp" width="100%">
      <br><br>
      <strong>Server Room Simulator</strong><br>
      <sub>Solo · Built with AI tools · Oct 2026</sub><br>
      <sub><code>Java</code> <code>Spring Boot</code> <code>PostgreSQL</code> <code>Three.js</code></sub>
      <ul>
        <li>Cut 100-player worst tick <b>537 ms → 28.7 ms</b> by moving sends off the tick thread.</li>
        <li>Surfaced silent disk-full errors and added 2-generation rolling save recovery.</li>
      </ul>
    </td>
    <td width="33%" valign="top">
      <img alt="Warhop live multiplayer game" src="https://raw.githubusercontent.com/JungMK0720/JungMK0720/main/assets/shots/warhop.webp" width="100%">
      <br><br>
      <strong><a href="https://github.com/minkyu-k530/warhop-core">Warhop</a></strong><br>
      <sub>Live Service · 262 sign-ups · Nov 2026–Now</sub><br>
      <sub><code>Cloudflare Pages</code> <code>Supabase</code> <code>EC2</code> <code>Terraform</code></sub>
      <ul>
        <li>Migrated the live game to Cloudflare Pages &amp; AWS EC2 after host downtime.</li>
        <li>Replaced client-trusted point totals with server deltas and safer match-aware deploys.</li>
      </ul>
    </td>
    <td width="33%" valign="top">
      <img alt="FinMATE home screen" src="https://raw.githubusercontent.com/JungMK0720/JungMK0720/main/assets/shots/finmate.webp" width="100%">
      <br><br>
      <strong><a href="https://github.com/oh-my-finance/omf-frontend">FinMATE</a></strong><br>
      <sub>Fintech Learning Service · Team</sub><br>
      <sub><code>React</code> <code>Spring Boot</code> <code>Rule Engine</code></sub>
      <ul>
        <li>Investment &amp; derivatives learning platform powered by a deterministic rule engine.</li>
        <li>Extended into multi-repo finance suite (OhMyBank, CapiMATE, CardMATE).</li>
      </ul>
    </td>
  </tr>
</table>

<details>
<summary><b>📊 Benchmark: Server Room Simulator 100-player load test (537 ms → 28.7 ms)</b></summary>
<br>
<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/JungMK0720/JungMK0720/main/assets/srs-chart-dark.svg">
    <img alt="Max tick time with 100 players: 537 ms before, 28.7 ms after moving sends off the tick thread" src="https://raw.githubusercontent.com/JungMK0720/JungMK0720/main/assets/srs-chart-light.svg" width="65%">
  </picture>
</p>
</details>

<details>
<summary><b>🗂️ Explore All 15+ Projects &amp; Experiments (AI · Fintech · 3D · Prototypes)</b></summary>
<br>

**AI Services · Backend &amp; Cloud Study**
| Project | Type | Summary | Stack |
| --- | --- | --- | --- |
| **[Seoul Bike Rebalancing](https://github.com/minkyu-k530/skala_seoul_bike)** | `SKALA Capstone` | Public bike rebalancing optimization using OR-Tools, RAG MCP, and an AI Agent | `Python` `OR-Tools` `MCP` `RAG` |
| **[SKALA Agile MSA](https://github.com/minkyu-k530/SKALA-Agile-MSA)** | `AI-Assisted · Team` | Agile MSA team project &amp; ML serving pipeline built with AI-assisted development | `Python` `MSA` `AI-Assisted` `ML` |
| **PlantGuard AI** | `AI-Assisted · Team` | Semiconductor equipment failure prediction trained on 8 machines, built with AI-assisted workflows (team of 4) | `Python` `Time-Series` `AI-Assisted` |
| **[k8s-study](https://github.com/JungMK0720/k8s-study)** · **[argocd-practice](https://github.com/JungMK0720/argocd-practice)** | `Fundamentals` | Ongoing foundational study notes and exercises for Kubernetes, ArgoCD, and GitHub Actions | `Kubernetes` `ArgoCD` `CI/CD` |

**Fintech · Performance &amp; Automation**
| Project | Type | Summary | Stack |
| --- | --- | --- | --- |
| **[OhMyBank](https://github.com/oh-my-bank/frontend)** · **[CapiMATE](https://github.com/oh-my-capital/frontend)** · **CardMATE** | `Finance Suite` | Full-stack multi-repo architecture series across banking, capital, and card domains | `Java` `Spring` `React` `MSA` |
| **[compare-stock](https://github.com/minkyu-k530/compare-stock)** | `Performance` | Compares perceived latency of stock trading apps via non-decrypting network traffic analysis | `Python` `Network Analysis` |
| **tradingBot** | `Automation` | ETF paper-trading bot on a broker Open API (limit orders, daily loss stop, kill switch, hardened retries) | `Python` `Open API` |
| **[bank-api-practice](https://github.com/minkyu-k530/bank-api-practice)** | `Backend` | Layered banking account system practice focused on transactions and concurrency | `Java` `Gradle` `Docker` |

**Interactive Prototypes · Rapid MVPs &amp; Tools**
| Project | Type | Summary | Stack |
| --- | --- | --- | --- |
| **[AdCheck (Y-ai)](https://github.com/JungMK0720/Y-ai)** | `Replit MVP` | Rapid planning-driven MVP **prototyped with Replit** to compare public sponsorship/ad signals ([Live Demo](https://jungmk0720.github.io/Y-ai/)) | `Replit` `TypeScript` `React` |
| **[sk-portwise](https://github.com/minkyu-k530/sk-portwise)** | `SKALA` | SK Ulsan liquid terminal 2D operations map + 3D vessel berthing simulation | `JavaScript` `Three.js` `Node.js` |
| **[demurrage-desk](https://github.com/minkyu-k530/demurrage-desk)** | `SKALA` | Browser-based maritime demurrage prototype running a Python engine via Pyodide | `Pyodide` `Python` `JavaScript` |
| **[rpg-taikoon](https://github.com/minkyu-k530/rpg-taikoon)** | `3D Experiment` | Relaxed 3D street-food stall idle tycoon set along Unjungcheon in Pangyo | `React` `Three.js` |
| **[CNCF-Board](https://github.com/JungMK0720/CNCF-Board)** | `Web Practice` | Simple bulletin board web project built for a CNCF final presentation | `JavaScript` `Web` |
| **[discord-study-bot](https://github.com/JungMK0720/discord-study-bot)** · **[folder-icon-customizer](https://github.com/JungMK0720/windows-folder-icon-customizer)** | `Utilities` | Study-group attendance Discord bot &amp; Windows folder icon batch customizer | `Python` |
| **[mju-pipes-and-filters](https://github.com/JungMK0720/mju-pipes-and-filters)** · **[Distributed Systems](https://github.com/JungMK0720/mju-distributed-programming-1)** | `CS Foundations` | Pipes-and-Filters data pipeline and distributed programming coursework | `Java` `Architecture` |

<sub>Projects without a link are private repositories. SKALA weekly coursework is archived on <a href="https://github.com/minkyu-k530">@minkyu-k530</a>.</sub>

</details>

---

## Stack &amp; Activity

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://skillicons.dev/icons?i=java%2Cspring%2Cpython%2Cpostgres%2Credis%2Cdocker%2Ckubernetes%2Caws%2Cterraform%2Cgithubactions%2Cprometheus%2Cgrafana%2Cts%2Creact%2Cthreejs&theme=dark">
    <img alt="Java, Spring, Python, PostgreSQL, Redis, Docker, Kubernetes, AWS, Terraform, GitHub Actions, Prometheus, Grafana, TypeScript, React, Three.js" src="https://skillicons.dev/icons?i=java%2Cspring%2Cpython%2Cpostgres%2Credis%2Cdocker%2Ckubernetes%2Caws%2Cterraform%2Cgithubactions%2Cprometheus%2Cgrafana%2Cts%2Creact%2Cthreejs&theme=light">
  </picture>
</p>

<p align="center">
  <sub>Building up Kubernetes and cloud fundamentals through hands-on study and team deployment experience.</sub>
</p>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/JungMK0720/JungMK0720/output/calendar-dark.svg">
    <img alt="Contributions in the last year, both accounts combined" src="https://raw.githubusercontent.com/JungMK0720/JungMK0720/output/calendar-light.svg" width="100%">
  </picture>
</p>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/JungMK0720/JungMK0720/output/stats-dark.svg">
    <img alt="Activity in the last 12 months" src="https://raw.githubusercontent.com/JungMK0720/JungMK0720/output/stats-light.svg" width="49%">
  </picture>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/JungMK0720/JungMK0720/output/recent-dark.svg">
    <img alt="Recently pushed public repositories" src="https://raw.githubusercontent.com/JungMK0720/JungMK0720/output/recent-light.svg" width="49%">
  </picture>
</p>

---

## About

- **Training** SK AI Leader Academy (SKALA) 4th Cohort — Completed (`Jul 14 – Dec 18, 2026`, 862 hrs)
- **Education** Myongji University, B.S. in Applied Software (`Aug 2026`)
- **Certifications** Engineer Information Processing · Big Data Analysis Engineer · SQLD · ADsP
- **Awards** Cultureland Pre-Mission Excellence Award (3rd/100, `2026`) · TrustBuilder BM Competition Best Award (1st/27, `2026`) · MJ Major Mentors Best Active Award (`2025`) · Korean Tutoring Excellence Award (`2024`)

<p align="center">
  <sub>Activity cards combine <code>@JungMK0720</code> and <code>@minkyu-k530</code> and update nightly via <a href="https://github.com/JungMK0720/JungMK0720/blob/main/.github/workflows/profile.yml">GitHub Actions</a>.</sub>
</p>
