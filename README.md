# Hyunae Park — Forward Deployed Engineer

AI 엔지니어 채용을 위한 한·영 포트폴리오입니다. 대표 사례의 문제, 본인 역할, 설계 선택, 평가 근거와 공개 범위를 연결합니다.

- [포트폴리오](https://aengdo.vercel.app/portfolio.html) · [English](https://aengdo.vercel.app/en.html)
- 대표 사례: **MED-RAG → Terracotta → Meeting Assistant → MED-RAG Serving Lab**
- **Anatomy Atlas**: 실제 전체 구조 / 계통 분해 캡처 비교와 라이브 링크
- **Archive**: 프로젝트 검색·분야·라이브 필터. **Vision Lab**은 관계 인식, 동작 비교, 물리 제어, 3D 추적, DeepLabCut 키포인트·포즈 추정의 다섯 실험을 하나의 항목으로 소개합니다. **VisionEye**는 원본·분석 비교와 실제 실행 기록, 생성 영상 검수 및 미실행 다음 실험을 소개합니다. **Venue Atlas**는 세 공연장의 3D 투어, 문·조명·관객 조작과 ZIP 다운로드를 소개합니다. 실제 Blender 렌더와 한·영 기능·재구성 범위를 함께 제공합니다. **Golden Drive**, **B737-8 3D Explorer**, **Modely · 모델리**와 기존 작업도 유지합니다.
- **Creative**: 영상·이미지. 기존 레트로 OS는 **Playground**에서 실행
- **History**: 이전 포트폴리오의 2017–2026 경력·연구·학력·강의·활동 22개를 복원한 상세 이력. 홈과 메뉴, PDF에서 연결합니다.

## 타임리 Backend Engineer 지원

`roles/timely/index.html`은 영문 CV의 타이포와 여백을 따른 한국어 3쪽 사례집입니다. 경력·Meeting Assistant, 인증·결제 프로젝트, PostgreSQL·MCP 검증을 순서대로 소개하며 회의 어시스턴트의 공개 데모 이미지 한 장만 사용합니다. 웹은 어두운 배경, 인쇄본은 흰 배경으로 제공하고 상단 버튼으로 A4 PDF를 저장할 수 있습니다. 수치와 공개 범위는 `applications/timely/verification.json`에 기록합니다. 별도 `backend-ledger-lab/`은 TypeScript·Prisma·PostgreSQL의 원장·동시성·migration·인덱스 검증이며 기존 서비스의 PostgreSQL 운영 경력으로 표현하지 않습니다.

## MED-RAG Serving Lab 실행 기록

[실행 기록 탐색](https://aengdo.vercel.app/work/serving-lab/)에서 구현한 5개 모듈, 12개 합성 품질 사례, 실제 HTTP 정상·과부하·장애·복구 기록을 확인할 수 있습니다. 31개 Python 테스트와 14개 rehearsal 계약을 확인했습니다. 모델 inference·GPU 성능과 실제 배포 롤백은 미측정이며, 웹은 저장된 검증 결과를 탐색합니다.

## 편집과 실행

```sh
node scripts/build-portfolio.cjs
python -m http.server 8765
# http://localhost:8765/
```

`assets/portfolio-content.js`의 한·영 데이터를 수정한 뒤 빌드합니다. 기존 아카이브 데이터는 `assets/portfolio-archive.js`, VisionEye 사례와 카드는 `assets/portfolio-visioneye.js`에서 함께 관리합니다. 빌드는 홈, 아카이브, Creative, 사례의 한·영 정적 HTML과 sitemap을 생성합니다. 생성된 HTML도 커밋하므로 GitHub Pages에서 별도 빌드 서버 없이 제공합니다. 웹과 PDF가 같은 콘텐츠를 사용합니다. `featured: false`인 사례는 홈 대표 작업에서 제외합니다. 하위 사례의 `parentCase`는 상위 사례로 돌아가는 링크를 지정합니다.

공식 주소는 https://aengdo.vercel.app/ 입니다. 이전 주소(hyunaeee.github.io/aengdo-portfolio/)도 계속 열리며, 열면 같은 페이지의 공식 주소로 넘어갑니다. 넘기는 코드는 `scripts/host-forward.cjs`에 있고 빌드가 각 페이지에 넣습니다. HTML 페이지를 손으로 새로 추가했다면 `node scripts/host-forward.cjs`를 실행합니다.

## Vision Lab

[포트폴리오 소개](https://aengdo.vercel.app/work/vision-lab/) · [통합 실험 화면](https://relateanything-lab.vercel.app/)

`assets/portfolio-vision-lab.js`에서 다섯 실험과 구현 범위, 현재 한계를 한·영으로 관리합니다. RelateAnything과 MotionCheck의 별도 목록 카드는 Vision Lab 하나로 묶고, 기존 상세 페이지와 원시 기록은 유지합니다. `/work/relateanything/`과 `/work/motion-check/`에서 Vision Lab 소개로 돌아갈 수 있으며 기존 아카이브 해시 링크도 유지합니다. 전체 아카이브 PDF에도 통합 항목이 한 번만 표시됩니다.

Track3D는 TraceAnything의 저장된 실행 결과입니다. TrackEverything 재현, 999프레임 추적, 검증된 추적 정확도로 소개하지 않습니다. DeepLabCut은 춤 90프레임의 17관절과 생쥐 120프레임의 27개 키포인트를 추론하고, 같은 춤 영상에 FMPose3D의 골반 기준 17관절 3D 추정을 추가했습니다. 기본 설정의 대상 전환, 최대 박스 선택의 한계와 남은 관절 오차를 함께 설명하며 신뢰도를 정확도로 표현하지 않습니다. VisionEye와 RoboSkill은 별도 프로젝트로 유지합니다.

| 경로 | 역할 |
|---|---|
| `index.html`, `portfolio.html`, `en.html` | 채용용 홈. 진입 시 부팅 대기 없음 |
| `work/{med-rag,terracotta,meeting,anatomy,serving-lab,visioneye}/` | 사례별 한국어 `index.html`, 영어 `en.html` |
| `archive.html`, `archive-en.html` | 프로젝트 검색과 공개 범위 |
| `creative.html`, `creative-en.html` | 창작 작업 |
| `history.html`, `history-en.html` | 상세 커리어 히스토리 |
| `playground.html` | 기존 HYUNAE OS와 앱 에뮬레이터 |
| `assets/portfolio.css`, `assets/portfolio-app.js` | 반응형 레이아웃과 탐색·비교 기능 |
| `assets/portfolio-export.js`, `assets/portfolio-print.css` | A4 인쇄·PDF 구성 |
| `med-rag-serving/` | CPU 검증을 마친 MLOps 실험 기반과 실행 조건 |

기존 `index.html#os`, `#phone`, `#hb` 주소는 Playground로 이어집니다. `story.html`, `classic.html`, `game.html`, `times.html`과 기존 제품 UI 데모는 보존합니다.

## PDF

상단 **PDF** 버튼에서 언어와 강조 역량을 선택하고 브라우저 인쇄 창의 **PDF로 저장**을 사용합니다. 대표 사례 중심의 A4 문서이며 전체 아카이브는 별도 선택입니다. 토스 Brain·AIOC 한국어판은 8쪽, OpenAI Applied AI 영문판은 7쪽으로 검수했습니다. 일반판, 에이전트·평가·사용자 피드백 중심(Toss Brain·AIOC), 제품 구현 중심(Motif), 고객 문제·평가 중심(Cohere)의 순서와 소개가 달라집니다. 토스 Brain·AIOC판은 MED-RAG → Meeting Assistant → Terracotta → Serving Lab, OpenAI Applied AI판은 Meeting Assistant → MED-RAG → Terracotta 순서로 구성합니다. 회사별 경력이나 실측 성과를 새로 만들어 넣지 않습니다.

PDF는 검색 가능한 텍스트, 원문 링크, 실제 캡처를 포함합니다. 브라우저 머리글·바닥글은 끄는 편이 좋습니다. Chromium에서 화면·중첩 사례 경로·인쇄를 확인했습니다. `output/`의 로컬 PDF와 `tmp/` 검수 캡처는 저장소에서 제외합니다.

## 3D Mac Studio와 안내

첫 화면은 Mac Studio, Mac mini, 모니터, MacBook, Magic Keyboard, Magic Mouse로 구성한 3D 장면입니다. 모니터에는 macOS 스타일 데스크톱 위에 **Hyunae Park / Forward Deployed Engineer** 창이, MacBook에는 `Welcome to my portfolio!`를 출력하는 에이전트 코드 화면이 떠 있습니다. 드래그와 방향키로 회전하며, 처음 각도로 돌아가는 버튼이 있습니다. 자동 회전은 하지 않습니다. WebGL이나 JavaScript를 사용할 수 없을 때는 같은 장면의 정지 이미지를 표시합니다.

revision 4부터는 로컬 Blender 5.2에서 `scripts/build-studio-scene.py`로 생성합니다(`blender -b --factory-startup -P scripts/build-studio-scene.py -- assets`). 각 제품의 공개 외형 치수를 기준으로 한 절차적 메시이며, 내려받은 모델·로고·배경화면은 쓰지 않았습니다. 화면 텍스처 원본은 `scripts/studio-screen/screen.html`입니다. 화면의 글자만 바꿀 때는 이 파일을 고쳐 `display.png`·`macbook.png`를 다시 찍고 `python scripts/swap-studio-screens.py`로 모델 안의 화면 그림만 교체합니다(형상은 그대로 둡니다). 직함은 `assets/portfolio-content.js`의 `person.role`(History 제목은 `roleShort`) 한 곳에서 바꿉니다. 모델과 이미지는 `assets/hyunae-mac-studio.glb`, `assets/hyunae-mac-studio.png`로 제공하고, 출처와 리비전은 `assets/hyunae-mac-studio.source.json`에 기록했습니다. revision 3까지는 [Higgsfield 3D Jutsu / Mac Studio](https://higgsfield.ai/3d-jutsu/778e498b-7d74-4c2b-8fd2-2d1350f752ca)에서 제작했습니다.

[Higgsfield 3D Jutsu / Portfolio Guide](https://higgsfield.ai/3d-jutsu/c6e6b80f-2b0c-40a9-949c-d13740d9e6ba) revision 3에서 만든 캐릭터입니다. `hyunae-guide-v2.glb`는 원본 메시·재질·리그·4초 `GreetingLoop`를 보존하고 로컬에서 `Idle` 4.8초와 `Point` 2.8초 클립을 추가한 파생 파일입니다. 출처와 검증 기록은 `assets/hyunae-guide-v2.source.json`에 있습니다.

체리는 상단의 작은 버튼으로만 엽니다. 첫 방문에는 캐릭터 패널을 표시하거나 캐릭터 GLB를 내려받지 않습니다. 펼친 패널 안의 캐릭터는 96px이며, 안내 닫기·Escape·바깥 영역 클릭으로 접힙니다. 패널을 닫거나 탭을 벗어나면 동작을 멈춥니다. 일시정지, 동작 줄이기 설정, 정지 이미지 대체를 지원합니다. 모델 뷰어 4.1.0과 라이선스는 `assets/vendor/`에 있습니다. PDF의 포지션도 Forward Deployed Engineer이며, 인쇄는 별도의 텍스트·프로젝트 레이아웃을 사용합니다.

## 근거와 MLOps 범위

- MED-RAG 초기 로컬 실행은 사용자 확인 **RTX 5090**, 현재 회의 어시스턴트 운영은 **RTX 4090**입니다. QLoRA 기록의 RTX 4090 학습과 별도로 설명합니다.
- 공개 MED-RAG 평가는 합성 데이터입니다. 거부 예제 오라벨 22%의 분모는 **37개 중 8개**이며 전체 학습셋이 아닙니다.
- Terracotta 정책 시뮬레이션, 컨테이너 발행, 서비스 가용성은 서로 다른 근거입니다.
- Serving Lab의 버전 고정·gate·SSE client·release 준비는 CPU에서 검증했습니다. **실제 GPU 추론, 성능 개선, 장애 복구 시간은 아직 측정하지 않았습니다.** 운영 중인 회의 서비스와 분리한 환경에서 후속 실험합니다.

설계안: [포트폴리오 개편안](PORTFOLIO_REDESIGN_PLAN.md), [MLOps 실행 계획](MLOPS_TARGET_ROADMAP.md). 실제 검증 범위는 [Serving Lab 상태](med-rag-serving/reports/STATUS.md)를 참조합니다.

Hyunae Park · hyunaeee@gmail.com

## Golden Drive

[다른 작업들 · Golden Drive](https://aengdo.vercel.app/archive.html#golden-drive)의 Play 분류에 실제 게임 캡처와 한국어·영어 소개를 게시했습니다. 15개 차량 설정, 뉴욕·서울 2개 도시, 6개 코스와 AI 경쟁 차량 4대, 120Hz 물리·경주 규칙·최적화의 구현 범위를 정리합니다. 2026년 11월의 2.0에서 더한 산책 모드(광화문·경주·부산, 동물 캐릭터 8종, 몸짓으로만 만나는 무작위 짝짓기, 113개 테스트)도 함께 소개하며, 만든 과정은 [Devlog 글](https://aengdo-devlog.vercel.app/posts/golden-drive-walk/)에 적었습니다.

현재 공개 범위는 프로젝트 소개와 화면 이미지입니다. 게임 소스와 3D 에셋, 플레이 데모는 이 저장소에 포함하지 않습니다. 대표 이미지는 산책 모드의 경주 화면입니다. 화면의 캐릭터와 건물은 그림 한 장에서 AI(Higgsfield의 GPT Image, Meshy, Tripo)로 생성한 3D 모델이고, 나무와 땅은 코드로 만들었습니다.

이전 대표 이미지(`assets/golden-drive-live-20260930.jpg`, 드라이브 모드)의 차량 출처: [Tesla White car. — aarajesh](https://sketchfab.com/3d-models/tesla-white-car-2a4ee44439dc4b1b98f452a9ff427116), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). 게임용 크기·배치·재질을 적용한 차량의 실제 렌더링 화면이며, 이미지의 도시·UI와 장면 구성은 Golden Drive 작업입니다.

## RoboSkill Lab

[한국어 사례](https://aengdo.vercel.app/work/robo-skill/) · [English case](https://aengdo.vercel.app/work/robo-skill/en.html) · [실험 재생](https://aengdo.vercel.app/robo-skill-lab/viewer/)

제작 이유, 작업 실패 문제, MuJoCo 제어 전략 비교, 24회 개발 실험의 성공률·시간, 관측된 실패와 검증 과정의 수정, 다음 개선 실험을 정리했습니다. 실제 실행 GIF와 원본 JSON을 공개합니다. 기본 버전은 규칙 제어와 시뮬레이터 좌표를 사용하며 카메라 인식·LLM 추론·학습 정책은 미실행입니다. 콘텐츠는 `assets/portfolio-roboskill.js`, 사례 생성기는 `scripts/build-roboskill-page.cjs`에서 관리합니다.

## AI Agent Engineering

[직무별 포트폴리오](https://aengdo.vercel.app/roles/ai-agent/) · [English](https://aengdo.vercel.app/roles/ai-agent/en.html)

Terracotta → Meeting Assistant → MED-RAG → Serving Lab 순서로 도구 실행·업무 적용·평가·운영 증거를 연결합니다. PDF 메뉴의 AI Agent 구성도 같은 순서입니다. 현재 구현과 검증 범위를 구분하며 RoboSkill ExperimentOps Agent는 미구현 확장 설계로 표시합니다. 소스는 scripts/build-agent-role.cjs입니다.

## Banjjak Note · 반짝 노트

[한국어 사례](https://aengdo.vercel.app/work/banjjak-note/) · [English case](https://aengdo.vercel.app/work/banjjak-note/en.html) · [라이브 · 체험 모드](https://banjjak-note.vercel.app/)

초등 과학 ‘태양계’ 수업용 AI 노트 보드입니다. 수업 계획서의 단계(질문 틀 → AI 자료 → 확인 근거 → 내 설명 → 정리 답)를 화면 장치와 서버 규칙으로 옮긴 과정, 폴링으로 나아가는 생성 상태 기계, 그림 속 한글 규칙과 모델 확인 결과(한글 문구 28/28 정확, 지구 자전 방향 0/2 정확), 원화 기준 비용과 하루 한도를 정리했습니다.

공개 사이트는 체험 모드이며 미리 만든 견본으로 응답합니다. 실제 Claude 호출, 앱의 OAuth 경로를 통한 생성, 교실 사용은 검증하지 않았습니다. 화면 이미지는 가상 학생의 견본 데이터입니다. 앱 소스는 이 저장소에 포함하지 않습니다.

콘텐츠는 `assets/portfolio-banjjak.js`, 사례 전용 스타일은 `assets/portfolio-banjjak.css`에서 관리합니다. 사례 구역에 `figures`를 넣으면 표 아래에 화면 이미지가 들어가며, `figureLayout: 'stack'`은 한 줄에 한 장씩 배치합니다.

## English CV

[English CV](https://aengdo.vercel.app/cv/) is a text-first resume with a dark two-column screen layout and a light print stylesheet. English portfolio pages link to it through CV navigation and the home page’s Read CV link. Experience, research, teaching, and project work retain their distinct roles and dates.

Content: assets/portfolio-cv.js. Layout: assets/portfolio-cv.css. Builder: scripts/build-cv.cjs, called by the main portfolio build. The existing visual portfolio and previous resume URLs remain available.
