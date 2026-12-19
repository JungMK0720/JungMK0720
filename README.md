<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/JungMK0720/JungMK0720/main/assets/header-dark.svg">
    <img alt="Jung Minkyu (정민규) — End-to-End Backend, Cloud & Real-Time Systems Engineer" src="https://raw.githubusercontent.com/JungMK0720/JungMK0720/main/assets/header-light.svg" width="100%">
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

### 안녕하세요, 정민규입니다.

**브라우저 화면부터 백엔드 엔진, 데이터베이스, Kubernetes 클러스터 운영까지** 서비스의 전 구간을 직접 만들고 끝까지 책임집니다.  
장애가 나면 먼저 복구해 서비스를 살리고, 로그와 메트릭으로 원인을 좁힌 뒤, 사람이 수동으로 확인하던 절차를 배포 파이프라인의 코드로 자동화합니다.

<table>
  <tr>
    <td width="33%" valign="top">
      <strong>01 · End-to-End 구축</strong><br>
      <sub>React·Three.js 프론트엔드부터 Spring Boot·FastAPI 백엔드, PostgreSQL, Docker·EKS 배포까지 한 흐름으로 설계합니다.</sub>
    </td>
    <td width="33%" valign="top">
      <strong>02 · 실시간성 &amp; 성능 검증</strong><br>
      <sub>100ms 틱 서버 부하 테스트(537ms → 28.7ms), 비복호화 네트워크 지연 측정 등 수치로 병목을 증명하고 개선합니다.</sub>
    </td>
    <td width="33%" valign="top">
      <strong>03 · 장애 복구 자동화</strong><br>
      <sub>OOMKill 힙 여유 확보, DB 마이그레이션 게이트, 300초 신규 Pod 자동 롤백 등 재발 방지 장치를 코드화합니다.</sub>
    </td>
  </tr>
</table>

---

## Flagship Projects

### 1. D-MIN · 선석 운영 &amp; 체선료 최적화 AI 콘솔
<sub>SKALA 4th 파이널 프로젝트 · 6인 팀 (인프라·배포·모니터링 전담) · 2026.11 – 2026.12 · <a href="https://github.com/team-laytime/D-MIN-front">Frontend Repo</a></sub>  
<sub><code>Amazon EKS</code> <code>RDS PostgreSQL</code> <code>GitHub Actions</code> <code>Prometheus</code> <code>Grafana</code> <code>React 19</code> <code>AI Agent</code></sub>

<p align="center">
  <img alt="D-MIN — 실제 선석 운영 현황, 후보 비교 최적화, AI 청구 브리핑 및 의견 메일 모션 그래픽" src="https://raw.githubusercontent.com/JungMK0720/JungMK0720/main/assets/shots/dmin-motion.webp" width="100%">
</p>

<table>
  <tr>
    <td width="50%" valign="top">
      <strong>Service · 체선료 최적화 &amp; AI 정산</strong>
      <ul>
        <li><b>운영 현황 &amp; 선석 최적화:</b> 울산항 부두·강풍 경보·입항 21척을 통합 관제하고 현장 조건 3건 반영 재계산으로 후보 A/B/C 체선료를 실시간 비교합니다.</li>
        <li><b>계약 대조 &amp; AI 협상:</b> 용선 계약서(C/P)와 SOF 기록을 대조해 쟁점·금액 차이를 요약하고 선주 반박 메일 초안까지 자동 작성합니다.</li>
      </ul>
    </td>
    <td width="50%" valign="top">
      <strong>My Ownership · 인프라 &amp; 무중단 운영</strong>
      <ul>
        <li><b>OOMKill 근본 해결:</b> 컨테이너 한도 상향으로 즉시 복구한 뒤, JVM 힙 외 여유 공간이 50Mi뿐이던 설정을 교정했습니다.</li>
        <li><b>DB 마이그레이션 게이트:</b> 이력 꼬임으로 발생한 재시작 장애를 복구하고, 배포 전 자동 검증 단계를 파이프라인에 추가했습니다.</li>
        <li><b>300초 자동 롤백:</b> 배포 후 300초 메트릭 판정을 신규 Pod에만 스코핑해 초기 오탐을 제거했습니다.</li>
      </ul>
    </td>
  </tr>
</table>

<details>
<summary><b>📈 D-MIN 운영 증빙: Grafana 컨테이너 메모리 안정화 패널</b></summary>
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
      <sub>서버 장애 대응을 체험하는 3D 실시간 웹 시뮬레이터 · 개인 프로젝트 · 2026.10</sub><br>
      <sub><code>Java</code> <code>Spring Boot</code> <code>PostgreSQL</code> <code>React</code> <code>Three.js</code></sub>
      <ul>
        <li><b>틱 예산 확보:</b> 100명 동시 부하 시 클라이언트 전송을 틱 루프에서 분리해 최악 틱을 <b>537 ms → 28.7 ms</b>(100ms 예산 이내)로 단축했습니다.</li>
        <li><b>장애 복구 설계:</b> 디스크 가득 참 시 무음 저장 실패(27초 손실)를 즉시 노출하고, 손상 세이브는 2세대 롤링 백업에서 자동 복구합니다.</li>
      </ul>
    </td>
    <td width="50%" valign="top">
      <img alt="Warhop — live multiplayer browser game" src="https://raw.githubusercontent.com/JungMK0720/JungMK0720/main/assets/shots/warhop.webp" width="100%">
      <br><br>
      <strong><a href="https://github.com/minkyu-k530/warhop-core">Warhop</a></strong><br>
      <sub>직접 운영 중인 브라우저 멀티플레이어 게임 · 가입자 262명 · 2026.11 – 현재</sub><br>
      <sub><code>Cloudflare Pages</code> <code>Supabase</code> <code>AWS EC2</code> <code>Terraform</code></sub>
      <ul>
        <li><b>서비스 이전:</b> 기존 호스트 장애 시 Cloudflare Pages + AWS EC2 신규 도메인으로 서비스를 안정적으로 이전했습니다.</li>
        <li><b>데이터 무결성 &amp; 배포:</b> 클라이언트 총점 신뢰 버그를 서버 델타 검증으로 수정하고, 진행 중 매치 확인 절차를 배포 스크립트에 반영했습니다.</li>
      </ul>
    </td>
  </tr>
</table>

<details>
<summary><b>📊 Server Room Simulator 성능 검증: 100명 부하 테스트 (537 ms → 28.7 ms)</b></summary>
<br>
<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/JungMK0720/JungMK0720/main/assets/srs-chart-dark.svg">
    <img alt="Max tick time with 100 players: 537 ms before, 28.7 ms after moving sends off the tick thread" src="https://raw.githubusercontent.com/JungMK0720/JungMK0720/main/assets/srs-chart-light.svg" width="65%">
  </picture>
</p>
</details>

---

## Project Index — 분야별 전체 프로젝트

### 1) Cloud · DevOps · AI Systems
| 프로젝트 | 유형 | 핵심 내용 | 주요 기술 |
| --- | --- | --- | --- |
| **[D-MIN](https://github.com/team-laytime/D-MIN-front)** | `SKALA 파이널` | 울산항 선석·체선료 최적화 및 AI 청구 정산 서비스 (EKS·자동롤백 전담) | `EKS` `RDS` `Prometheus` `Grafana` `AI Agent` |
| **[따릉이 재배치 관제](https://github.com/minkyu-k530/skala_seoul_bike)** | `SKALA 캡스톤` | OR-Tools 경로 최적화 + RAG MCP + AI Agent 기반 따릉이 재배치 시스템 | `Python` `OR-Tools` `MCP` `RAG` `Docker` |
| **[SKALA Agile MSA](https://github.com/minkyu-k530/SKALA-Agile-MSA)** | `SKALA 팀` | 5조 애자일 MSA 팀 프로젝트 및 ML 서빙 파이프라인 구축 | `Python` `MSA` `ML` `Agile` |
| **PlantGuard AI** | `AI 팀` | 반도체 설비 8대 학습 기반 미지 설비 조기 이상예지 모델 (4인 팀) | `Python` `Time-Series` `ML` |
| **[CNCF-Board](https://github.com/JungMK0720/CNCF-Board)** · **[k8s-study](https://github.com/JungMK0720/k8s-study)** | `인프라` | Kubernetes · ArgoCD · GitHub Actions · CNCF 클라우드 네이티브 실습 및 발표 | `Kubernetes` `ArgoCD` `GitHub Actions` |

### 2) Real-Time Services &amp; 3D Web
| 프로젝트 | 유형 | 핵심 내용 | 주요 기술 |
| --- | --- | --- | --- |
| **Server Room Simulator** | `개인` | 100ms 틱 서버 기반 3D 서버실 장애 대응 시뮬레이터 (`537ms → 28.7ms`) | `Java` `Spring Boot` `PostgreSQL` `Three.js` |
| **[Warhop](https://github.com/minkyu-k530/warhop-core)** | `실운영` | 가입자 262명 브라우저 멀티플레이어 게임 서버·DB 운영 및 Terraform 배포 | `JavaScript` `Supabase` `EC2` `Terraform` |
| **[SKALA FPS](https://github.com/JungMK0720/skala-fps)** | `라이브 데모` | 빌드 없는 초경량 Three.js 멀티 3D FPS ([바로 플레이](https://jungmk0720.github.io/skala-fps/)) | `Three.js` `JavaScript` `WebGL` |
| **[sk-portwise](https://github.com/minkyu-k530/sk-portwise)** | `SKALA` | SK 울산 액체부두 2D 관제 지도 + 3D 선박 입출항 시뮬레이션 | `JavaScript` `Three.js` `Node.js` |
| **[demurrage-desk](https://github.com/minkyu-k530/demurrage-desk)** | `SKALA` | 브라우저 내 Python(Pyodide) 엔진으로 동작하는 체선료 계산 프로토타입 | `Pyodide` `Python` `JavaScript` |
| **[rpg-taikoon](https://github.com/minkyu-k530/rpg-taikoon)** · **skalaRider** | `3D 실험` | 3D 방치형 노점 타이쿤 &amp; Java 21·Spring Boot 4 기반 3D 드리프트 레이싱 | `React` `Three.js` `Java 21` `Spring Boot` |

### 3) Fintech · Finance &amp; Performance Analysis
| 프로젝트 | 유형 | 핵심 내용 | 주요 기술 |
| --- | --- | --- | --- |
| **[FinMATE](https://github.com/oh-my-finance/omf-frontend)** | `금융 서비스` | 규칙 엔진 기반 투자 성향 진단 &amp; 파생상품 학습 서비스 | `React` `Spring Boot` `Rule Engine` |
| **[OhMyBank](https://github.com/oh-my-bank/frontend)** · **[CapiMATE](https://github.com/oh-my-capital/frontend)** · **CardMATE** | `금융 패밀리` | 은행·캐피탈·카드 도메인 풀스택 멀티 레포 아키텍처 시리즈 | `Java` `Spring` `React` `MSA` |
| **[compare-stock](https://github.com/minkyu-k530/compare-stock)** | `성능 분석` | 토스·한국투자 앱 체감 지연을 비복호화 네트워크 트래픽으로 정량 비교 | `Python` `Network Analysis` `Benchmark` |
| **tradingBot** | `자동화` | 증권사 모의투자 Open API 기반 ETF 지정가 봇 (일손실 제한·킬스위치·재시도) | `Python` `Open API` `Logging` |
| **[bank-api-practice](https://github.com/minkyu-k530/bank-api-practice)** | `백엔드` | 금융 계좌 시스템 계층별 직접 구현 실습 (동시성·트랜잭션) | `Java` `Gradle` `Docker Compose` |

### 4) Web Products · Tools &amp; CS Foundations
| 프로젝트 | 유형 | 핵심 내용 | 주요 기술 |
| --- | --- | --- | --- |
| **[Minkyu Labs](https://minkyulabs.com)** | `포트폴리오` | 실시간 백엔드·인프라 운영 아키텍처와 장애 대응 기록을 정리한 개인 허브 | `Web` `Architecture` `Docs` |
| **[AdCheck (Y-ai)](https://github.com/JungMK0720/Y-ai)** | `메이커톤` | 영등포구 매장 협찬·광고 공개 정보 비교 MVP ([라이브 체험](https://jungmk0720.github.io/Y-ai/)) | `TypeScript` `React` `Search API` |
| **[discord-study-bot](https://github.com/JungMK0720/discord-study-bot)** | `자동화` | 2026 취업 스터디 출석·알림 자동화 디스코드 봇 | `Python` `Discord.py` |
| **[windows-folder-icon-customizer](https://github.com/JungMK0720/windows-folder-icon-customizer)** | `유틸리티` | Windows 폴더 아이콘 일괄 커스터마이징 도구 | `Python` `Windows` |
| **[mju-pipes-and-filters](https://github.com/JungMK0720/mju-pipes-and-filters)** · **[분산프로그래밍](https://github.com/JungMK0720/mju-distributed-programming-1)** | `CS 아키텍처` | Pipes-and-Filters 데이터 파이프라인 &amp; 분산 시스템 프로젝트 | `Java` `Architecture` `Distributed` |

<sub>링크가 없는 프로젝트는 비공개 저장소입니다. SKALA 주차별 실습 저장소는 <a href="https://github.com/minkyu-k530">@minkyu-k530</a>에 라벨링·아카이브되어 있습니다.</sub>

---

## SKALA 4th Milestone

<details open>
<summary><b>🏆 SK AI Leader Academy (SKALA) 4기 수료 (862시간) &amp; 2반 Key Player 수상</b></summary>
<br>
<p align="center">
  <img alt="SKALA 4th Certificate and Key Player Award — Jung Minkyu (정민규)" src="https://raw.githubusercontent.com/JungMK0720/JungMK0720/main/assets/shots/skala-award-card.webp" width="92%">
</p>
</details>

---

## Tech Stack

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://skillicons.dev/icons?i=java%2Cspring%2Cpython%2Cpostgres%2Credis%2Ckubernetes%2Cdocker%2Caws%2Cterraform%2Cgithubactions%2Cprometheus%2Cgrafana%2Cts%2Creact%2Cthreejs&theme=dark">
    <img alt="Java, Spring, Python, PostgreSQL, Redis, Kubernetes, Docker, AWS, Terraform, GitHub Actions, Prometheus, Grafana, TypeScript, React, Three.js" src="https://skillicons.dev/icons?i=java%2Cspring%2Cpython%2Cpostgres%2Credis%2Ckubernetes%2Cdocker%2Caws%2Cterraform%2Cgithubactions%2Cprometheus%2Cgrafana%2Cts%2Creact%2Cthreejs&theme=light">
  </picture>
</p>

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

- **Training** SK AI Leader Academy (SKALA) 4th Cohort 수료 (`2026.07.14 – 2026.12.18`, 총 862시간)
- **Education** 명지대학교 응용소프트웨어전공 학사 (`2026.08`)
- **Certifications** 정보처리기사 · 빅데이터분석기사 · SQLD · ADsP
- **Awards**
  - **Key Player 상 (내 동료가 뽑은 최고의 동료상)**, SKALA 4기 2반 (`2026.12`)
  - 컬쳐랜드 프리-미션 우수상 (3위 / 100명, `2026`)
  - 비즈니스 모델 경진대회 최우수상 — TrustBuilder (1위 / 27팀, `2026`)
  - 명지대 전공멘토단 최우수 활동상 (`2025`)
  - 한국어 튜터링 우수상 — 팀장 (`2024`)

<br>

<p align="center">
  <sub>Activity cards combine <code>@JungMK0720</code> and <code>@minkyu-k530</code> and are redrawn every night by <a href="https://github.com/JungMK0720/JungMK0720/blob/main/.github/workflows/profile.yml">GitHub Actions</a>.</sub>
</p>
