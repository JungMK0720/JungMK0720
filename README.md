<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/JungMK0720/JungMK0720/main/assets/header-dark.svg">
    <img alt="Jung Minkyu — AI-Assisted Builder across Web, Games & Fintech" src="https://raw.githubusercontent.com/JungMK0720/JungMK0720/main/assets/header-light.svg" width="100%">
  </picture>
</p>

<p align="center">
  <a href="https://minkyulabs.com"><img alt="Minkyu Labs" src="https://img.shields.io/badge/Minkyu%20Labs-minkyulabs.com-111827?style=flat-square&logo=googlechrome&logoColor=white"></a>
  <a href="https://jungminkyu.netlify.app/%EC%A0%95%EB%AF%BC%EA%B7%9C_%ED%8F%AC%ED%8A%B8%ED%8F%B4%EB%A6%AC%EC%98%A4.pdf"><img alt="Portfolio (PDF)" src="https://img.shields.io/badge/Portfolio-PDF-002968?style=flat-square&logo=adobeacrobatreader&logoColor=white"></a>
  <a href="https://leetcode.com/u/MKJung/"><img alt="LeetCode MKJung" src="https://img.shields.io/badge/LeetCode-MKJung-002968?style=flat-square&logo=leetcode&logoColor=white"></a>
  <a href="https://solved.ac/u/k5until30"><img alt="Baekjoon k5until30 on solved.ac" src="https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2FJungMK0720%2FJungMK0720%2Foutput%2Fboj.json&style=flat-square"></a>
  <a href="https://github.com/minkyu-k530"><img alt="SKALA Archive on minkyu-k530" src="https://img.shields.io/badge/SKALA%20Archive-minkyu--k530-0B4EA2?style=flat-square&logo=github&logoColor=white"></a>
</p>

---

### Hi, I'm Minkyu.

I actively leverage **AI tools to build across domains — web services, real-time games, fintech, and data analysis**.  
Rather than staying inside a comfort zone, I keep pushing past my own limits to build fast adaptability and practical AI-assisted engineering skills. When something breaks, I restore service first, narrow down the root cause with logs and metrics, and turn manual checks into code.

<table>
  <tr>
    <td width="33%" valign="top">
      <strong>01 · Cross-Domain Building</strong><br>
      <sub>Shipping web apps, real-time games, fintech services, and AI agents without restricting myself to a single domain.</sub>
    </td>
    <td width="33%" valign="top">
      <strong>02 · Pushing Limits with AI</strong><br>
      <sub>Combining AI across planning, prototyping, implementation, and debugging to adapt rapidly to unfamiliar stacks.</sub>
    </td>
    <td width="33%" valign="top">
      <strong>03 · Verify with Data</strong><br>
      <sub>Proving fixes with numbers — from load tests (<code>537 ms → 28.7 ms</code>) and network latency analysis to production incident metrics.</sub>
    </td>
  </tr>
</table>

---

## Flagship Projects

### 1. D-MIN · Berth Operations &amp; Demurrage Optimization AI Console
<sub>SKALA 4th Final Project · Team of 6 (Deployment &amp; Monitoring) · Nov–Dec 2026 · <a href="https://github.com/team-laytime/D-MIN-front">Frontend Repo</a></sub>  
<sub><code>Amazon EKS</code> <code>RDS PostgreSQL</code> <code>GitHub Actions</code> <code>Prometheus</code> <code>Grafana</code> <code>React 19</code> <code>AI Agent</code></sub>

<p align="center">
  <img alt="D-MIN — Berth status, candidate optimization, AI claim briefing, and counter-claim email motion graphic" src="https://raw.githubusercontent.com/JungMK0720/JungMK0720/main/assets/shots/dmin-motion.webp" width="100%">
</p>

<table>
  <tr>
    <td width="50%" valign="top">
      <strong>Service · Demurrage Optimization &amp; AI Settlement</strong>
      <ul>
        <li><b>Berth status &amp; optimization:</b> Monitors Ulsan terminal berths, gale alerts, and 21 incoming vessels, recalculating candidate plans A/B/C in real time with on-site constraint changes.</li>
        <li><b>Contract review &amp; AI negotiation:</b> Cross-checks charter-party clauses against SOF logs, summarizes claim disputes, and drafts counter-claim emails to shipowners.</li>
      </ul>
    </td>
    <td width="50%" valign="top">
      <strong>My Role · Deployment &amp; Incident Response</strong>
      <ul>
        <li><b>OOMKill fix:</b> Raised container limits to restore service immediately, then corrected a JVM setting that left only 50Mi outside the heap.</li>
        <li><b>DB migration gate:</b> Restored a broken migration history causing restart loops and added an automated check to the deploy pipeline.</li>
        <li><b>300s auto-rollback:</b> Scoped 300-second post-deploy metric checks to newly rolled Pods only, eliminating day-one false alarms.</li>
      </ul>
    </td>
  </tr>
</table>

<details>
<summary><b>📈 D-MIN Observability: Grafana container memory panel</b></summary>
<br>
<p align="center">
  <img alt="Grafana panel of server memory against its container limit" src="https://raw.githubusercontent.com/JungMK0720/JungMK0720/main/assets/shots/dmin-memory.webp" width="75%">
</p>
</details>

<br>

### 2. Server Room Simulator &amp; Warhop
<table>
  <tr>
    <td width="50%" valign="top">
      <img alt="Server Room Simulator — disk I/O alert on web-01" src="https://raw.githubusercontent.com/JungMK0720/JungMK0720/main/assets/shots/srs.webp" width="100%">
      <br><br>
      <strong>Server Room Simulator</strong><br>
      <sub>3D server failure simulation web game built with AI coding tools · Solo · Oct 2026</sub><br>
      <sub><code>Java</code> <code>Spring Boot</code> <code>PostgreSQL</code> <code>React</code> <code>Three.js</code></sub>
      <ul>
        <li><b>Tick budget:</b> Moved client broadcasts off the 100 ms tick loop under a 100-player load test, cutting worst tick from <b>537 ms → 28.7 ms</b>.</li>
        <li><b>Failure recovery:</b> Surfaced silent disk-full save failures (27 s loss) immediately and added automatic recovery across two rolling backup generations.</li>
      </ul>
    </td>
    <td width="50%" valign="top">
      <img alt="Warhop — live multiplayer browser game" src="https://raw.githubusercontent.com/JungMK0720/JungMK0720/main/assets/shots/warhop.webp" width="100%">
      <br><br>
      <strong><a href="https://github.com/minkyu-k530/warhop-core">Warhop</a></strong><br>
      <sub>Live browser multiplayer game operated in production · 262 sign-ups · Nov 2026–Now</sub><br>
      <sub><code>Cloudflare Pages</code> <code>Supabase</code> <code>AWS EC2</code> <code>Terraform</code></sub>
      <ul>
        <li><b>Service migration:</b> Migrated the live game to a new domain on Cloudflare Pages and AWS EC2 when the previous host went down.</li>
        <li><b>Integrity &amp; safer deploys:</b> Fixed a points bug by accepting server-validated deltas instead of client totals, and added active-match checks to deploy steps.</li>
      </ul>
    </td>
  </tr>
</table>

<details>
<summary><b>📊 Server Room Simulator Benchmark: 100-player load test (537 ms → 28.7 ms)</b></summary>
<br>
<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/JungMK0720/JungMK0720/main/assets/srs-chart-dark.svg">
    <img alt="Max tick time with 100 players: 537 ms before, 28.7 ms after moving sends off the tick thread" src="https://raw.githubusercontent.com/JungMK0720/JungMK0720/main/assets/srs-chart-light.svg" width="65%">
  </picture>
</p>
</details>

---

## Project Index — By Domain

### 1) AI Services · Backend &amp; Cloud Study
| Project | Type | Summary | Stack |
| --- | --- | --- | --- |
| **[D-MIN](https://github.com/team-laytime/D-MIN-front)** | `SKALA Final` | Berth &amp; demurrage optimization console with AI claim settlement (deployment &amp; monitoring) | `EKS` `RDS` `Prometheus` `Grafana` `AI Agent` |
| **[Seoul Bike Rebalancing](https://github.com/minkyu-k530/skala_seoul_bike)** | `SKALA Capstone` | Public bike rebalancing optimization using OR-Tools, RAG MCP, and an AI Agent | `Python` `OR-Tools` `MCP` `RAG` `Docker` |
| **[SKALA Agile MSA](https://github.com/minkyu-k530/SKALA-Agile-MSA)** | `AI-Assisted · Team` | Agile MSA team project &amp; ML serving pipeline built with AI-assisted development | `Python` `MSA` `AI-Assisted` `ML` |
| **PlantGuard AI** | `AI-Assisted · Team` | Semiconductor equipment failure prediction trained on 8 machines, built with AI-assisted workflows (team of 4) | `Python` `Time-Series` `AI-Assisted` `ML` |
| **[k8s-study](https://github.com/JungMK0720/k8s-study)** · **[argocd-practice](https://github.com/JungMK0720/argocd-practice)** | `Fundamentals` | Ongoing foundational study notes and hands-on exercises for Kubernetes, ArgoCD, and GitHub Actions | `Kubernetes` `ArgoCD` `GitHub Actions` |

### 2) Web Games &amp; Interactive Prototypes
| Project | Type | Summary | Stack |
| --- | --- | --- | --- |
| **Server Room Simulator** | `Solo` | 3D server room failure simulator with a 100 ms tick backend (`537 ms → 28.7 ms`) | `Java` `Spring Boot` `PostgreSQL` `Three.js` |
| **[Warhop](https://github.com/minkyu-k530/warhop-core)** | `Live Service` | Browser multiplayer game server &amp; DB operated for 262 sign-ups with Terraform provisioning | `JavaScript` `Supabase` `EC2` `Terraform` |
| **[sk-portwise](https://github.com/minkyu-k530/sk-portwise)** | `SKALA` | SK Ulsan liquid terminal 2D operations map + 3D vessel berthing simulation | `JavaScript` `Three.js` `Node.js` |
| **[demurrage-desk](https://github.com/minkyu-k530/demurrage-desk)** | `SKALA` | Browser-based maritime demurrage prototype running a Python engine via Pyodide | `Pyodide` `Python` `JavaScript` |
| **[rpg-taikoon](https://github.com/minkyu-k530/rpg-taikoon)** | `3D Experiment` | Relaxed 3D street-food stall idle tycoon set along Unjungcheon in Pangyo | `React` `Three.js` |

### 3) Fintech · Finance &amp; Performance Analysis
| Project | Type | Summary | Stack |
| --- | --- | --- | --- |
| **[FinMATE](https://github.com/oh-my-finance/omf-frontend)** | `Fintech` | Investment &amp; derivatives learning service with rule-engine based profile grading | `React` `Spring Boot` `Rule Engine` |
| **[OhMyBank](https://github.com/oh-my-bank/frontend)** · **[CapiMATE](https://github.com/oh-my-capital/frontend)** · **CardMATE** | `Finance Suite` | Full-stack multi-repo architecture series across banking, capital, and card domains | `Java` `Spring` `React` `MSA` |
| **[compare-stock](https://github.com/minkyu-k530/compare-stock)** | `Performance` | Compares perceived latency of stock trading apps via non-decrypting network traffic analysis | `Python` `Network Analysis` `Benchmark` |
| **tradingBot** | `Automation` | ETF paper-trading bot on a broker Open API with limit orders, daily loss stop, kill switch, and hardened retries | `Python` `Open API` `Logging` |
| **[bank-api-practice](https://github.com/minkyu-k530/bank-api-practice)** | `Backend` | Layered banking account system practice focused on transactions and concurrency | `Java` `Gradle` `Docker Compose` |

### 4) Web Products · Rapid Prototypes &amp; CS Foundations
| Project | Type | Summary | Stack |
| --- | --- | --- | --- |
| **[Minkyu Labs](https://minkyulabs.com)** | `Portfolio` | Personal engineering hub documenting real-time backend architecture and incident write-ups | `Web` `Architecture` `Docs` |
| **[AdCheck (Y-ai)](https://github.com/JungMK0720/Y-ai)** | `Replit MVP` | Rapid planning-driven MVP **prototyped with Replit** to compare public sponsorship/ad signals for local venues ([Live Demo](https://jungmk0720.github.io/Y-ai/)) | `Replit` `TypeScript` `React` |
| **[CNCF-Board](https://github.com/JungMK0720/CNCF-Board)** | `Web Practice` | Simple bulletin board web project built for a CNCF final presentation | `JavaScript` `Web` |
| **[discord-study-bot](https://github.com/JungMK0720/discord-study-bot)** | `Automation` | Discord bot automating attendance checks and reminders for a 2026 job-prep study group | `Python` `Discord.py` |
| **[windows-folder-icon-customizer](https://github.com/JungMK0720/windows-folder-icon-customizer)** | `Utility` | Desktop utility for batch-customizing Windows folder icons | `Python` `Windows` |
| **[mju-pipes-and-filters](https://github.com/JungMK0720/mju-pipes-and-filters)** · **[Distributed Systems](https://github.com/JungMK0720/mju-distributed-programming-1)** | `CS Foundations` | Pipes-and-Filters data pipeline and distributed programming coursework | `Java` `Architecture` `Distributed` |

<sub>Projects without a link are private repositories. SKALA weekly coursework is labeled and archived on <a href="https://github.com/minkyu-k530">@minkyu-k530</a>.</sub>

---

## Tech Stack

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://skillicons.dev/icons?i=java%2Cspring%2Cpython%2Cpostgres%2Credis%2Cdocker%2Ckubernetes%2Caws%2Cterraform%2Cgithubactions%2Cprometheus%2Cgrafana%2Cts%2Creact%2Cthreejs&theme=dark">
    <img alt="Java, Spring, Python, PostgreSQL, Redis, Docker, Kubernetes, AWS, Terraform, GitHub Actions, Prometheus, Grafana, TypeScript, React, Three.js" src="https://skillicons.dev/icons?i=java%2Cspring%2Cpython%2Cpostgres%2Credis%2Cdocker%2Ckubernetes%2Caws%2Cterraform%2Cgithubactions%2Cprometheus%2Cgrafana%2Cts%2Creact%2Cthreejs&theme=light">
  </picture>
</p>

<sub>Currently building up Kubernetes and cloud infrastructure fundamentals through hands-on study and team deployment experience.</sub>

---

## Activity (Both Accounts Combined)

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

## About · Certifications · Awards

- **Training** SK AI Leader Academy (SKALA) 4th Cohort — Completed (`Jul 14 – Dec 18, 2026`, 862 hrs)
- **Education** Myongji University, B.S. in Applied Software (`Aug 2026`)
- **Certifications** Engineer Information Processing · Big Data Analysis Engineer · SQLD · ADsP
- **Awards**
  - Excellence Award, Cultureland Pre-Mission — 3rd of 100 (`2026`)
  - Best Award, Business Model Competition (TrustBuilder) — 1st of 27 (`2026`)
  - Best Active Participant Award, MJ Major Mentors (`2025`)
  - Excellence Award, Korean Tutoring — Team Leader (`2024`)

<br>

<p align="center">
  <sub>Activity cards combine <code>@JungMK0720</code> and <code>@minkyu-k530</code> and are redrawn every night by <a href="https://github.com/JungMK0720/JungMK0720/blob/main/.github/workflows/profile.yml">GitHub Actions</a>.</sub>
</p>
