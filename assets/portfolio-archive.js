/* Preserved project archive; shared by web and PDF. */
(function(root,data){if(typeof module==='object'&&module.exports)module.exports=data;else root.HYUNAE_ARCHIVE=data;})(typeof globalThis!=='undefined'?globalThis:this, [
{
  "id": "brick-play-lab",
  "title": "Brick Play Lab",
  "summary": {
    "ko": "브릭을 찍으면 내 부품에 맞는 3D 도안과 조립 설명서를 만듭니다.",
    "en": "Turn a photo of your bricks into a 3D build with a step-by-step guide."
  },
  "category": "ai",
  "live": true,
  "status": {
    "ko": "LIVE / 사진 인식 · 3D 조립",
    "en": "LIVE / VISION & 3D"
  },
  "period": "2026.12",
  "video": "assets/videos/brick-play-lab.mp4",
  "poster": "assets/brick-play-lab.jpg",
  "videoWidth": 1600,
  "videoHeight": 900,
  "subtitlesEn": "assets/videos/brick-play-lab.en.vtt",
  "videoLabel": {
    "ko": "브릭 사진 인식과 예인선 조립, 두 방향에서 본 오리의 입체 도안, 쌍탑 요새의 부품 대체와 전동 도개교 시뮬레이션을 담은 36초 시연",
    "en": "36-second demo of local brick recognition, tugboat instructions, a two-view duck model, inventory swaps and a simulated motorized drawbridge."
  },
  "links": [
    {
      "label": {
        "ko": "예시 사진으로 체험하기 ↗",
        "en": "Try the sample photo ↗"
      },
      "url": "https://aengdo.vercel.app/brick-play-lab/",
      "urlEn": "https://aengdo.vercel.app/brick-play-lab/?lang=en"
    },
    {
      "label": {
        "ko": "시연 영상 보기 · 36초 · 12.5 MB",
        "en": "Watch the demo · 36 sec · 12.5 MB"
      },
      "url": "https://aengdo.vercel.app/assets/videos/brick-play-lab.mp4",
      "kind": "video"
    }
  ],
  "stack": [
    "TypeScript",
    "Three.js",
    "Cannon ES",
    "React",
    "Python",
    "WebGL",
    "Vercel"
  ],
  "keywords": [
    "레고",
    "브릭",
    "사진 인식",
    "부품 인식",
    "컴퓨터 비전",
    "브릭 공방",
    "도안",
    "테크닉",
    "물리 엔진",
    "3D",
    "Brick AI Builder",
    "LEGO",
    "LDraw",
    "computer vision",
    "physics",
    "brick recognition",
    "machine learning"
  ],
  "problem": {
    "ko": "설명서에 적힌 부품이 하나만 없어도 조립이 멈춥니다. 그래서 가진 부품부터 확인해 그 수량으로 만들 수 있는 도안을 찾도록 설계했습니다. 영상에서는 인식한 브릭 14개를 모두 써서 8단계로 예인선을 만듭니다.",
    "en": "A single missing part can stop a build. I started with the pieces on hand and worked backwards to find designs that fit. In the demo, all 14 detected pieces go into an eight-step tugboat."
  },
  "build": [
    {
      "ko": "브라우저에서 사진 속 부품의 위치와 종류를 추정합니다. 사용자가 잘못 읽은 번호와 수량을 고치면 그 재고에 맞춰 조립 단계를 계산합니다. 사진은 기기 안에서만 처리합니다.",
      "en": "Detection and classification run in the browser. Builders can correct IDs and counts before generating instructions. Photos stay on the device."
    },
    {
      "ko": "대상 사진의 윤곽과 색상에서 입체 도안을 만들고 옆 사진으로 깊이를 조정합니다. 영상의 오리 예시에서는 같은 색의 인접한 판을 묶어 692개를 389개로 줄였습니다.",
      "en": "I combined a learned depth estimate with a side silhouette to build a 3D plan. Merging adjacent plates of the same color reduced the demo duck from 692 to 389 pieces."
    },
    {
      "ko": "전동 쌍탑 요새는 4,416개 부품을 762단계로 안내합니다. 예시 재고에서 외장과 가동부를 유지하고 내부를 교체·보강해 부족분을 157개에서 18개로 줄였습니다. LDraw 도면과 부품표를 내보낼 수 있습니다.",
      "en": "The motorized castle has 4,416 parts and 762 steps. With a sample inventory, replacing and reinforcing hidden parts brought the shortfall from 157 to 18 while preserving the exterior and moving assemblies. The app exports LDraw plans and parts lists."
    }
  ],
  "limitations": {
    "ko": "브릭 인식에는 실물 사진을 모은 예시를, 오리 도안에는 두 방향에서 렌더링한 이미지를 사용했습니다. 가려진 면의 깊이는 추정값입니다. 전동 동작은 배속으로 편집한 시뮬레이션이며 실물의 하중과 강도는 검증하지 않았습니다. LEGO 그룹과 무관한 개인 프로젝트입니다.",
    "en": "The scan uses a collage of real brick photos. The duck uses two rendered views. Hidden geometry is estimated. Motor sequences are time-compressed simulations, and physical loads and strength remain untested. Independent project unaffiliated with the LEGO Group."
  }
},
{
  "id": "namsan-locks",
  "title": "Namsan Locks · 남산 사랑의 자물쇠",
  "summary": {
    "ko": "남산 전망대에 자물쇠를 걸고, 풍경을 단서로 다시 찾는 3D 웹사이트.",
    "en": "Hang a love lock on Namsan and find it again by remembering the view."
  },
  "category": "play",
  "live": true,
  "status": {
    "ko": "LIVE / 인터랙티브 3D",
    "en": "LIVE / INTERACTIVE 3D"
  },
  "period": "2026.12",
  "video": "assets/videos/namsan-locks.mp4",
  "poster": "assets/namsan-locks.jpg",
  "videoWidth": 1280,
  "videoHeight": 720,
  "videoLabel": {
    "ko": "남산 야경을 지나 전망대에 입장해 파란 자물쇠에 ‘우리의 겨울’과 하트를 새기고 난간에 건 뒤 기념사진을 만드는 연습 모드 시연",
    "en": "Practice mode demo. Fly up to the observation deck, inscribe a blue lock with “Our winter” in Korean, draw a heart, hang the lock and make a keepsake photo."
  },
  "links": [
    {
      "label": { "ko": "전망대 둘러보기 ↗", "en": "Explore the deck ↗" },
      "url": "https://namsan-locks.app/"
    },
    {
      "label": { "ko": "로그인 없이 걸어보기 ↗", "en": "Try without signing in ↗" },
      "url": "https://namsan-locks.app/practice?edit=1"
    },
    {
      "label": { "ko": "시연 영상 보기 · 30초 · 8.3 MB", "en": "Watch the demo · 30 sec · 8.3 MB" },
      "url": "https://aengdo.vercel.app/assets/videos/namsan-locks.mp4",
      "kind": "video"
    }
  ],
  "stack": ["Three.js", "Blender", "PostgreSQL", "WebGL", "Vercel"],
  "keywords": ["남산타워", "서울타워", "손글씨", "편지", "야경", "N Seoul Tower", "Seoul", "love locks", "interactive 3D"],
  "problem": {
    "ko": "빼곡한 난간에서 내가 건 자물쇠를 다시 찾아가는 재미를 살리고 싶었습니다. 검색창과 목록을 빼고, 벤치나 전망경의 위치와 옆에 걸린 자물쇠를 기억해 두면 찾을 수 있게 만들었습니다.",
    "en": "Part of the fun is finding your own lock on a crowded railing. I left out search and lists so visitors can retrace their steps using the bench, the viewing telescope and the locks nearby."
  },
  "build": [
    {
      "ko": "Blender로 만든 타워와 자물쇠를 Three.js로 렌더링합니다. 난간을 따라 움직이면 서울 풍경이 360°로 이어지고, 서울의 일출·일몰 시각에 맞춰 하늘이 바뀝니다.",
      "en": "Three.js renders the tower and locks I modeled in Blender. Moving along the railing reveals a 360° view of Seoul. The sky changes with local sunrise and sunset."
    },
    {
      "ko": "자물쇠 25종마다 글씨와 그림이 테두리나 번호판을 침범하지 않도록 새길 영역을 따로 잡았습니다. 손으로 고리를 거는 순간과 손을 뗀 뒤의 흔들림도 구현했습니다.",
      "en": "I mapped the writable area on each of the 25 lock shapes to keep text and drawings clear of the rim and dials. I also animated the hand closing the shackle and the swing after release."
    },
    {
      "ko": "자물쇠가 걸린 위치와 연결 관계는 PostgreSQL에 저장합니다. 기념사진은 브라우저에서 내 자물쇠 앞면만 따로 그려서 만듭니다. 사진을 공유해도 위치와 안쪽 편지는 보이지 않습니다.",
      "en": "PostgreSQL stores each lock’s position and which lock it hangs from. The browser renders just the front of the visitor’s lock for the keepsake photo, leaving out its location and the letter inside."
    }
  ],
  "limitations": {
    "ko": "전망대와 서울 풍경은 현장 자료를 참고해 재구성했습니다. 영상은 연습 모드로 녹화했고, 연습한 자물쇠는 해당 탭에만 남습니다. 공개 난간에는 Google 계정당 한 개를 걸 수 있습니다. 앞뒷면은 공개되며 새 편지는 비밀번호로 엽니다.",
    "en": "The deck and skyline are reconstructions based on reference material. The video uses practice mode, where locks stay in the current tab. Each Google account can place one lock on the public railing. Both faces are public. New letters require a password to open."
  }
},
{
  "id": "comfy-drama",
  "title": "ComfyUI Drama Pipeline",
  "summary": {
    "ko": "대본 파일 하나에서 캐릭터시트, 스토리보드, 컷별 5초 영상, 합본까지 만드는 로컬 생성 파이프라인. ComfyUI를 HTTP API로 구동하고, 인물이 컷마다 같게 나오도록 컷 종류별로 참조 이미지를 다르게 줍니다. 예시 대본(인물 2명, 6컷)으로 30초 합본을 끝까지 만들었습니다.",
    "en": "A local generation pipeline that turns one script file into character sheets, storyboard stills, 5-second clips per shot and a final cut. It drives ComfyUI over its HTTP API and picks different reference images per shot type to keep characters consistent. A sample script (two characters, six shots) was run end to end into a 30-second cut."
  },
  "category": "ai",
  "status": {
    "ko": "CODE / 로컬 실험",
    "en": "CODE / LOCAL EXPERIMENT"
  },
  "period": "2026.11",
  "image": "assets/comfy-drama.jpg",
  "imageWidth": 1600,
  "imageHeight": 1000,
  "imageAlt": {
    "ko": "예시 대본의 여섯 컷 영상 프레임과, 그 아래 인물 한 명의 캐릭터시트(기준 사진, 전신 3방향, 표정 2종)",
    "en": "Frames from the six sample shots, with one character's sheet below (base portrait, three full-body views, two expressions)"
  },
  "links": [
    {
      "label": {
        "ko": "작업 기록 읽기 ↗",
        "en": "Read the write-up (Korean) ↗"
      },
      "url": "https://aengdo-devlog.vercel.app/posts/comfyui-drama-pipeline/",
      "read": true
    }
  ],
  "stack": [
    "ComfyUI",
    "Qwen-Image 2512",
    "Qwen-Image-Edit 2511",
    "Wan 2.2 I2V",
    "Python",
    "ffmpeg",
    "Claude Code"
  ],
  "keywords": [
    "ComfyUI",
    "drama",
    "storyboard",
    "character sheet",
    "video generation",
    "드라마",
    "스토리보드",
    "캐릭터시트",
    "영상 생성"
  ],
  "live": false,
  "problem": {
    "ko": "생성 모델로 여러 컷을 만들면 인물이 컷마다 달라지고, 컷 크기 지시가 무시됩니다. 원인은 프롬프트보다 참조 이미지였습니다. 편집 모델이 참조의 구도를 따라가고, 한 인물의 참조를 여러 장 주면 그 인물을 여러 번 그렸습니다.",
    "en": "Generated shots drift: characters change between shots and shot-size instructions are ignored. The cause was the reference images rather than the prompt. The edit model follows the framing of its references, and draws a character once per reference image it is given."
  },
  "build": [
    {
      "ko": "인물마다 기준 사진 한 장을 만들고, 그 사진을 참조로 전신 3방향과 표정 2종을 만들어 캐릭터시트로 묶었습니다.",
      "en": "One base portrait per character; three full-body views and two expressions are generated from it and stitched into a character sheet."
    },
    {
      "ko": "클로즈업 컷은 얼굴 클로즈업 참조 한 장만 주고 장소는 글로 묘사해, 미디엄 샷으로 나오던 문제를 고쳤습니다.",
      "en": "Close-ups get a single close portrait as reference, with the location described in text, which fixed close-ups coming out as medium shots."
    },
    {
      "ko": "2인 오버더숄더 컷은 인물이 복제되어 세 명이 그려졌습니다. 다섯 가지 방법을 시험한 뒤, 마주 보는 인물로 구도를 잡고 전경 인물만 바꾸는 두 단계 방식으로 정했습니다.",
      "en": "Two-person over-the-shoulder shots duplicated a character into three people. After five attempts it became a two-pass edit: compose with the facing character, then swap only the foreground figure."
    },
    {
      "ko": "RTX 4090 한 장에서 캐릭터시트 12장 약 4분, 스토리보드 6컷 약 3분 30초, 1280×720 81프레임 영상 6개 1,129초가 걸렸습니다. 단계마다 결과 파일이 있으면 건너뛰어, 고칠 컷만 다시 만듭니다.",
      "en": "On one RTX 4090: 12 sheet images in about 4 minutes, 6 storyboard stills in about 3.5 minutes, six 1280×720 81-frame clips in 1,129 seconds. Each stage skips existing files, so only the shots being fixed are regenerated."
    }
  ],
  "limitations": {
    "ko": "예시 대본 한 편으로만 확인했습니다. 오버더숄더 두 단계 방식은 한 컷에서 확인했고, 영상에는 소리가 없습니다. Claude API로 대본을 만드는 단계는 코드만 있고 실행하지 않았습니다. 코드와 결과 영상은 공개하지 않았습니다.",
    "en": "Verified on one sample script only. The two-pass over-the-shoulder method was checked on a single shot, and clips have no audio. The Claude API script-generation step is written but has not been run. Code and output video are not public."
  }
},
{
  "id": "fall-in-korea",
  "title": "Fall in Korea · 폴 인 코리아",
  "summary": {
    "ko": "AI와 함께 기획·코드·이미지 제작·반복 테스트를 진행한 한국 여행 머지 게임. 한옥 마을부터 현대 한국까지 여행하며 주문을 완성하고 달빛 놀이터에서 미니게임 20종을 즐겨 보세요.",
    "en": "A Korean travel merge game developed with AI-assisted code, image generation and iterative testing. Travel from a hanok village to modern Korea, fill orders and try 20 mini games in the Moonlight Arcade."
  },
  "category": "play",
  "live": true,
  "status": {
    "ko": "LIVE / AI 제작·테스트 실험",
    "en": "LIVE / AI-ASSISTED GAME EXPERIMENT"
  },
  "period": "2026.09",
  "image": "assets/fall-in-korea.svg",
  "imageWidth": 900,
  "imageHeight": 560,
  "imageAlt": {
    "ko": "등불을 든 아기 호랑이와 까치가 등장하는 폴 인 코리아의 달빛 축제 포스터",
    "en": "The Fall in Korea moonlit festival poster with a tiger cub, a lantern and a magpie"
  },
  "stack": [
    "Codex",
    "AI image generation",
    "JavaScript",
    "Node.js tests",
    "Capacitor",
    "PWA"
  ],
  "links": [
    {
      "label": {
        "ko": "휴대폰으로 체험하기 ↗",
        "en": "Play the phone demo ↗"
      },
      "url": "work/fall-in-korea/index.html",
      "urlEn": "work/fall-in-korea/en.html",
      "kind": "demo"
    },
    {
      "label": {
        "ko": "미니게임 20종 ↗",
        "en": "Play 20 mini games ↗"
      },
      "url": "work/fall-in-korea/game/index.html?lang=ko&arcade=1",
      "urlEn": "work/fall-in-korea/game/index.html?lang=en&arcade=1",
      "kind": "demo"
    },
    {
      "label": {
        "ko": "테스트 실행 기록 ↗",
        "en": "Test run evidence ↗"
      },
      "url": "work/fall-in-korea/evidence.json",
      "kind": "source"
    }
  ],
  "problem": {
    "ko": "한국 전통 공예와 여행을 합성 게임으로 풀어내고, AI가 작성한 구현을 실제 플레이와 자동 검사로 반복 수정했습니다.",
    "en": "Turn Korean craft and travel into a merge game, then iterate on AI-assisted implementation through real browser interactions and automated checks."
  },
  "build": [
    {
      "ko": "전통 매듭→노리개 등 14계열·84아이템, 15캐릭터, 4시대·12건물과 한·영 전환.",
      "en": "14 merge chains and 84 items, 15 characters, four eras, 12 buildings and Korean/English controls."
    },
    {
      "ko": "이미지 모델로 에셋 생성 후 스프라이트 경계를 맞추고, 생성함·합성 안내·양축 드래그 맵을 피드백에 따라 수정.",
      "en": "Generate art with an image model, map sprite bounds, and refine crates, merge guides and two-axis map dragging from feedback."
    },
    {
      "ko": "실제 자동 테스트 116/116 통과. 합성·주문·미니게임·보상·저장 이관·오프라인 캐시·네이티브 저장 순서를 검증하고 원본 기록과 재현 소스를 공개.",
      "en": "116/116 automated tests passed for merging, orders, mini games, rewards, save migration, offline caching and native write ordering, with raw results and reproducible test sources."
    }
  ],
  "limitations": {
    "ko": "휴대폰 프레임의 웹 프로토타입이며 실행 중 AI 모델을 호출하지 않습니다. iOS 프로젝트는 준비했지만 실기기·Xcode 컴파일·앱스토어 출시 검증은 완료하지 않았습니다.",
    "en": "A web prototype in a phone frame; gameplay does not call a live AI model. The iOS project is prepared, but real-device testing, Xcode compilation and App Store release are not complete."
  }
},
{
  "id": "signal-lab",
  "title": "Signal Lab · CTR / CVR",
  "summary": {
    "ko": "클릭률·전환율·참여·재구매 예측 비교. 실제 공개 데이터 10종 · 예측 과제 12개 · 비교 방법 4종. 실험 과정·예상과 결과·점수 해설의 한·영 탐색.",
    "en": "Compare predictions of clicks, conversions, engagement and repeat purchases across 10 real public datasets, 12 tasks and 4 methods, with bilingual explanations of the process, expectations, results and scores."
  },
  "category": "ai",
  "live": true,
  "status": {
    "ko": "LIVE / 실제 데이터 · 오프라인 검증",
    "en": "LIVE / REAL DATA · OFFLINE EVALUATION"
  },
  "period": "2026.09",
  "image": "assets/signal-lab.jpg",
  "imageWidth": 600,
  "imageHeight": 732,
  "imageAlt": {
    "ko": "Signal Lab 실제 화면: 데이터 10종·예측 과제 12개·비교 방법 4종",
    "en": "Actual Signal Lab interface showing 10 datasets, 12 prediction tasks and 4 comparison methods"
  },
  "stack": [
    "Python",
    "scikit-learn",
    "JavaScript",
    "CTR / CVR",
    "Calibration",
    "Vercel"
  ],
  "links": [
    {
      "label": {
        "ko": "실험 결과 보기 ↗",
        "en": "Explore the results ↗"
      },
      "url": "https://cvr-ctr.vercel.app/#real",
      "kind": "demo"
    },
    {
      "label": {
        "ko": "공개 코드 ↗",
        "en": "Source code ↗"
      },
      "url": "https://github.com/hyunaeee/CVR-CTR",
      "kind": "code"
    }
  ],
  "problem": {
    "ko": "모델 점수 변화와 실제 서비스 개선의 구분. 동일 시험 기록에서 방법별 예측 품질 비교.",
    "en": "Distinguish changes in model scores from live service improvements by comparing prediction methods on the same test records."
  },
  "build": [
    {
      "ko": "학습·방법 선택·최종 시험 자료 분리. 평균 확률·기본 예측·조건 조합·확률 조정 비교.",
      "en": "Separate training, method selection and final evaluation; compare a constant prior, logistic regression, boosted trees and probability calibration."
    },
    {
      "ko": "예측 점수·확률 일치도·반복 추출 구간 비교. 개선·악화·추가 확인 필요 구분.",
      "en": "Compare predictive metrics, calibration and resampling intervals, distinguishing improvements, regressions and uncertain results."
    },
    {
      "ko": "데이터 출처·평가 결과·허용된 샘플 예시·재현 코드 공개. 합성 시뮬레이션 별도 표시.",
      "en": "Publish data sources, evaluation outputs, permitted sample predictions and reproduction code; label the synthetic sandbox separately."
    }
  ],
  "limitations": {
    "ko": "공개 데이터의 오프라인 예측 평가. 실제 클릭·구매·매출 증가 및 인과 효과 미검증. 실제 매출·광고비를 연결한 ROAS 측정 없음.",
    "en": "Offline predictive evaluation on public data. Live click, purchase and revenue gains, and causal effects, remain untested. No real ROAS measurement with linked revenue and ad spend."
  }
},
{
  "id": "serving-lab",
  "title": "MED-RAG Serving Lab",
  "summary": {
    "ko": "LLM 변경을 검사하고 배포 후보를 준비하는 MLOps 실험. 실제 HTTP 게이트웨이에 장애를 주입하고, 품질 회귀와 artifact 변조를 배포 준비 단계에서 차단했습니다.",
    "en": "An MLOps lab for validating LLM changes and preparing release candidates. It exercises the real HTTP gateway under injected faults and blocks quality regressions and artifact tampering before packaging."
  },
  "category": "ai",
  "status": {
    "ko": "LIVE / 실행 기록 탐색 · CPU 검증",
    "en": "LIVE / EVIDENCE EXPLORER · CPU VERIFIED"
  },
  "period": "2026.09",
  "image": "assets/serving-lab.png",
  "imageAlt": {
    "ko": "MED-RAG Serving Lab의 실제 화면: 구현 모듈과 품질 gate, 요청 기록",
    "en": "Actual MED-RAG Serving Lab interface: implemented modules, quality gates and request evidence"
  },
  "live": true,
  "caseId": "serving-lab",
  "stack": [
    "MLOps",
    "Python",
    "HTTP / SSE",
    "Docker Compose",
    "Prometheus",
    "GitHub Actions"
  ],
  "links": [
    {
      "label": {
        "ko": "실행 기록 탐색",
        "en": "Explore recorded evidence"
      },
      "url": "https://aengdo.vercel.app/work/serving-lab/",
      "kind": "demo"
    },
    {
      "label": {
        "ko": "구현 코드",
        "en": "Source code"
      },
      "url": "https://github.com/hyunaeee/aengdo-portfolio/tree/main/med-rag-serving",
      "kind": "code"
    },
    {
      "label": {
        "ko": "원본 실행 기록",
        "en": "Raw run evidence"
      },
      "url": "https://aengdo.vercel.app/med-rag-serving/reports/rehearsal/evidence.json",
      "kind": "source"
    },
    {
      "label": {
        "ko": "자동 검사",
        "en": "CI runs"
      },
      "url": "https://github.com/hyunaeee/aengdo-portfolio/actions/workflows/serving-lab.yml",
      "kind": "source"
    }
  ],
  "limitations": {
    "ko": "GPU inference·모델 지연·처리량·독립 품질 평가·실제 배포 교체 및 롤백은 미측정입니다. 현재 사이트는 저장된 실행 기록을 탐색하며 inference 서버를 호출하지 않습니다.",
    "en": "GPU inference, model latency/throughput, independent quality and live rollout/rollback remain unmeasured. This site explores recorded evidence and does not call an inference service."
  }
},
  {
    "id": "vr360-space",
    "title": "360° VR Video Generation Skill",
    "summary": {
      "ko": "NASA 3D 모델·위성 지도·원본 사진으로 만든 360° VR 우주 체험. 보이저 1호의 창백한 푸른 점, 국제우주정거장 내부와 한반도의 밤, 아르테미스 1호 우주선 안에서 창밖을 보며 발사대에서 달 뒷면까지 가는 여정, 지구의 자전·공전과 달의 모양·계절별 별자리, 태양과 여덟 행성을 도는 태양계, 빅뱅에서 지구의 바다가 생기기까지, 138억 년을 1년 달력에 담은 우주 달력을 브라우저 미리보기와 4K 360 영상으로 봅니다.",
      "en": "360° VR space experiences built from NASA 3D models, satellite maps and original photos: Voyager 1's Pale Blue Dot, the ISS interior and night over Korea, an Artemis I ride from the launch pad to the lunar far side seen through the capsule windows, Earth's rotation and revolution with Moon phases and seasonal constellations, a tour of the Sun and the eight planets, the story from the Big Bang to Earth's first oceans, and a cosmic calendar that squeezes 13.8 billion years into one year, as browser previews and 4K 360 videos."
    },
    "category": "play",
    "status": {
      "ko": "LIVE / 360 VR",
      "en": "LIVE / 360 VR"
    },
    "period": "2026.09",
    "image": "assets/vr360-space.jpg",
    "imageWidth": 1600,
    "imageHeight": 1000,
    "imageAlt": {
      "ko": "국제우주정거장 360 영상 장면: 큐폴라 창과 트랭퀼리티 모듈, 아래로 보이는 지구",
      "en": "ISS 360 video frame: the Cupola windows and the Tranquility module with Earth below"
    },
    "links": [
      {
        "label": {
          "ko": "체험·영상 보기 ↗",
          "en": "Open the experiences ↗"
        },
        "url": "https://vr360-space.vercel.app"
      },
      {
        "label": {
          "ko": "Blender 에셋 ↗",
          "en": "Blender assets ↗"
        },
        "url": "https://vr360-space.vercel.app/downloads.html"
      },
      {
        "label": {
          "ko": "보이저 360 영상 ↗",
          "en": "Voyager 360 video ↗"
        },
        "url": "https://vr360-space.vercel.app/watch.html?v=videos%2Fvoyager360_4k_xl.mp4&t=Voyager%201%20%C2%B7%204K%20360%20XL"
      }
    ],
    "stack": [
      "Blender Cycles",
      "Python",
      "Three.js",
      "glTF",
      "NASA data",
      "ElevenLabs",
      "AI image generation",
      "numpy audio",
      "Vercel"
    ],
    "keywords": [
      "VR",
      "360",
      "Voyager",
      "ISS",
      "space",
      "solar system",
      "우주",
      "보이저",
      "우주정거장",
      "태양계",
      "별자리"
    ],
    "live": true,
    "problem": {
      "ko": "AI 영상 생성기로는 이음새 없는 360° 등장방형 영상과 사실적인 천체 크기를 얻기 어렵습니다. 장면을 Python으로 생성해 Blender 파노라마 카메라로 렌더링하고, AI는 나레이션처럼 강점이 있는 부분에만 썼습니다.",
      "en": "AI video generators struggle with seamless equirectangular 360° footage and consistent scale. Scenes are generated in Python and rendered with a Blender panoramic camera; AI is used where it is strong, such as narration."
    },
    "build": [
      {
        "ko": "보이저: NASA Eyes 3D 모델과 PIA00452 원본 사진을 비교하며 창백한 푸른 점 장면을 재현하고, 1:54 영상을 4K 3,420프레임으로 렌더링했습니다.",
        "en": "Voyager: recreated the Pale Blue Dot against NASA's PIA00452 using the NASA Eyes model and rendered 1:54 at 4K (3,420 frames)."
      },
      {
        "ko": "ISS: NASA IGOAL 모델(300만 폴리곤), Blue/Black Marble 위성 지도, ESA 실사 360° 내부 사진으로 큐폴라 근접·내부·한반도 야경을 구성했습니다.",
        "en": "ISS: NASA's IGOAL model (3M polygons), Blue/Black Marble maps and ESA 360° interior photos for a Cupola close-up, interior tour and night over Korea."
      },
      {
        "ko": "달: NASA SLS 모델의 부스터·코어·탈출탑을 실제 분리 시각에 떼어 내고, 궤도·전이 궤도·달 근접 쌍곡선 궤적을 계산해 실제 5일 6시간을 3분 20초로 압축했습니다. 시점은 실사풍 오리온 조종실(계기판·창틀, AI 생성 이미지) 안에서 창밖을 내다보는 자리이고, 화면에 실제 경과 시간과 배속을 함께 표시합니다.",
        "en": "Moon: separates the NASA SLS model's boosters, core and abort tower at the real mission times, computes the parking orbit, translunar coast and lunar hyperbolic flyby, and compresses 5 days 6 hours into 3:20, seen from inside a photographic Orion cabin (instrument panel and window frames, AI-generated image) through its windows, with the real mission clock and speed-up on screen."
      },
      {
        "ko": "자전·공전: 아이 눈높이로 7분 56초. 햇빛을 곧은 빛줄기로 그려 낮과 밤의 경계를 설명하고, 서울 땅 위에서 해·달·별의 하루, 달 모양이 바뀌는 까닭, 계절마다 바뀌는 별자리와 실사 풍경(벚꽃·숲·단풍·설경)을 보여 줍니다. 별자리 그림은 별 위치 도면을 참조 이미지로 넣어 생성해 별과 정확히 겹치고, 태양은 표면과 불꽃이 이글거립니다. 달은 NASA LRO 지도입니다. 4분 요약판과, 자전·공전 / 별자리로 나눈 두 편도 있습니다.",
        "en": "Rotation and revolution: 7:56 at a child's level. Sunlight drawn as straight beams explains the day/night line; from the ground in Seoul it shows a day of Sun, Moon and stars, why the Moon changes shape, and the constellations and photographic scenery of each season (cherry blossom, forest, autumn leaves, snow). The constellation art is generated from a star chart used as a reference image, so it lines up with the stars; the Sun's surface and flames keep moving; the Moon is a NASA LRO map. There is also a 4-minute summary cut and a two-part split (rotation and revolution / constellations)."
      },
      {
        "ko": "태양계: 3분 6초. 태양계 전체 → 태양 → 여덟 행성과 토성의 달 타이탄을 하나씩 정면에서 → 실제 크기 비율 비교 → 공전 속도와 소행성대 → 대한민국이 보이는 지구로 천천히 다가가며 끝. 행성마다 빛나는 자전축을 잠깐 보여 주고 실제 자전 주기(1초 = 1시간)로 돌리며, 지구는 낮과 밤 경계와 도시 불빛까지 보입니다. 옆에는 탐사선이 찍은 NASA 실제 사진(메신저·매리너 10·아폴로 17·바이킹·주노·카시니·하위헌스·보이저 2)을 띄웁니다.",
        "en": "Solar system: 3:06. The whole system, the Sun, each of the eight planets and Saturn's moon Titan straight ahead, a true-scale size line-up, orbital speeds and the asteroid belt, then a slow approach to Earth with Korea in view. Each planet briefly shows a glowing spin axis and turns at its real day length (1 s = 1 h); Earth shows the day/night line and city lights. Real NASA mission photos (MESSENGER, Mariner 10, Apollo 17, Viking, Juno, Cassini, Huygens, Voyager 2) appear beside each one."
      },
      {
        "ko": "빅뱅에서 지구까지: 2분. 빅뱅 → 첫 원소 → 우주배경복사(38만 년) → 암흑시대와 첫 별 → 92억 년 뒤 태양 성운 → 원반에서 거대 행성과 암석 행성이 자람 → 지구의 핵, 테이아 충돌과 달, 마그마 바다, 첫 비와 바다. 연대는 Planck 2018, CAI 연대(Connelly 2012), 목성 핵(Kruijer 2017), 잭힐스 지르콘(Wilde 2001) 등으로 확인했고, 플랑크 우주배경복사 지도·제임스 웹 카리나 성운·ALMA HL 타우리 원반 같은 실제 관측 사진을 함께 보여 줍니다.",
        "en": "Big Bang to Earth: 2:00. The Big Bang, the first nuclei, the cosmic microwave background (380,000 years), the dark ages and first stars, the solar nebula 9.2 billion years later, giant and rocky planets growing in the disc, then Earth's core, the Theia impact and the Moon, the magma ocean, the first rain and oceans. Dates are checked against Planck 2018, CAI ages (Connelly 2012), Jupiter's early core (Kruijer 2017) and the Jack Hills zircons (Wilde 2001); real observations (Planck CMB map, JWST Carina, ALMA HL Tau) appear alongside."
      },
      {
        "ko": "우주 달력: 2분. 138억 년을 1년으로 줄여(하루 ≈ 3780만 년) 빅뱅 1월 1일, 우주배경복사 0시 14분, 첫 별 1월 4일, 태양과 지구 9월 초, 공룡 12월 25~30일, 인류 12월 31일 밤 11시 48분으로 보여 줍니다. 플랑크 위성 지도를 다시 투영해 시청자를 실제 우주배경복사로 둘러싸고, 발밑의 12달 고리를 따라 빛이 한 바퀴 돌며 시간이 흐릅니다.",
        "en": "Cosmic calendar: 2:00. 13.8 billion years squeezed into one year (one day ≈ 37.8 million years): the Big Bang on Jan 1, the CMB at 00:14, the first stars on Jan 4, the Sun and Earth in early September, dinosaurs Dec 25–30, humans at 23:48 on Dec 31. The Planck map is re-projected so the viewer stands inside the real cosmic microwave background, and a light travels round a twelve-month ring at the viewer's feet as time passes."
      },
      {
        "ko": "VR 멀미를 줄이려고 회전 속도를 초당 10° 이하로 측정·제한하고, 큰 방향 전환은 짧은 암전으로 바꿨습니다. 장면이 바뀔 때마다 봐야 할 대상이 정면에 오도록 했습니다.",
        "en": "Measured and capped rotation at 10°/s for comfort, replaced large turns with blink cuts, and put the subject straight ahead at every cut."
      },
      {
        "ko": "영상은 사이트 안에서 바로 스트리밍 재생됩니다(빠른 시작, 휴대폰·느린 회선에서는 2K 자동 선택). 행성·태양·우주선·텍스처는 Blender용으로 묶어 썸네일과 3D 미리보기를 붙였습니다: 360° 카메라가 든 태양계 .blend, 천체별 glTF, SLS·오리온·보이저 모델.",
        "en": "Videos stream in the site's own 360 player (fast start; 2K picked automatically on phones and slow connections). Planets, Sun, spacecraft and textures are packaged for Blender with thumbnails and a 3D preview: a solar-system .blend with a 360° camera, per-body glTF files, and the SLS/Orion and Voyager models."
      },
      {
        "ko": "three.js 미리보기, 한국어 나레이션(ElevenLabs), numpy로 합성한 음악·효과음, 360 메타데이터 삽입까지 하나의 재사용 가능한 스킬로 정리했습니다.",
        "en": "Packaged the three.js previs, Korean narration (ElevenLabs), numpy-synthesised music and SFX, and 360 metadata injection into a reusable skill."
      }
    ],
    "limitations": {
      "ko": "거리와 크기는 체험을 위해 압축했습니다(실제 비율 아님). 행성 광채 등 일부는 연출입니다. 계절 풍경·별자리 그림·조종실·태양 그림·수성 지도는 AI로 생성한 이미지입니다. ESA 내부 사진은 비상업 용도로 출처를 밝혀 사용했습니다.",
      "en": "Distances and sizes are compressed for the experience, and some glows are artistic. The seasonal scenery, constellation art, cabin, Sun artwork and Mercury map are AI-generated images. ESA interior photos are used non-commercially with credit."
    }
  },
  {
    "id": "chiikawa-house-cleaning",
    "title": "Chiikawa House Cleaning · 치이카와 하우스 대청소",
    "summary": {
      "ko": "치이카와 친구들이 집 안 방을 하나씩 맡아 컴퓨터에 쌓인 캐시·임시 파일·오래된 다운로드를 찾아 주고, 치우기 전에 꼭 하나씩 물어보는 PC 정리 앱. 윈도우·맥용으로 만들고 한국어판과 글로벌판(일본어 손글씨 말풍선 + 영어) 두 가지로 냈습니다. 비공식 개인 팬 프로젝트입니다.",
      "en": "A PC cleaner in which Chiikawa and friends each look after a room of the house, find the caches, temp files and old downloads piling up, and always ask before tidying anything. Built for Windows and macOS in a Korean edition and a global edition (handwritten Japanese speech bubbles with an English UI). An unofficial personal fan project."
    },
    "category": "app",
    "status": {
      "ko": "데모 영상 / 비공식 팬 프로젝트",
      "en": "DEMO VIDEO / UNOFFICIAL FAN PROJECT"
    },
    "period": "2026.10",
    "video": "assets/videos/chiikawa-house-cleaning.mp4",
    "poster": "assets/chiikawa-house-cleaning.jpg",
    "videoWidth": 1280,
    "videoHeight": 720,
    "videoLabel": {
      "ko": "치이카와 하우스 대청소 체험 모드 화면 녹화",
      "en": "Screen recording of Chiikawa House Cleaning in demo mode"
    },
    "links": [
      {
        "label": {
          "ko": "데모 영상 보기 · 59초 · 3.7 MB",
          "en": "Watch the demo · 59 sec · 3.7 MB"
        },
        "url": "https://aengdo.vercel.app/assets/videos/chiikawa-house-cleaning.mp4",
        "kind": "video"
      }
    ],
    "stack": [
      "Node.js",
      "Windows · macOS",
      "AI image generation",
      "Single executable app",
      "GitHub Actions",
      "Puppeteer"
    ],
    "live": false,
    "problem": {
      "ko": "PC 정리 프로그램은 무엇을 지우는지 알기 어렵고 겁이 납니다. 방마다 무엇이 얼마나 쌓였는지 캐릭터가 보여 주고, 사용자가 허락한 것만 치우도록 만들었습니다.",
      "en": "Cleanup tools are hard to read and a little scary. Here each character shows what has piled up in its room and how much, and only tidies what the user agrees to."
    },
    "build": [
      {
        "ko": "방 8개가 정리 영역 8개입니다: 임시 파일, 브라우저 캐시, 개발 도구 캐시, 게임 런처, 오류 기록, 앱 캐시, 오래된 다운로드, 휴지통. 코드에 정해 둔 폴더 안에서만 지우고, 하루가 안 된 임시 파일과 켜져 있는 앱은 건너뛰며, 다운로드는 휴지통으로만 옮깁니다.",
        "en": "Eight rooms map to eight areas: temp files, browser caches, developer tool caches, game launchers, crash logs, app caches, old downloads and the Recycle Bin/Trash. It only deletes inside folders fixed in code, skips temp files younger than a day and apps that are open, and only moves downloads to the bin."
      },
      {
        "ko": "Node 단일 실행 파일로 묶어 설치 없이 바로 실행됩니다(윈도우 .exe, 맥 .app). 화면은 이 컴퓨터 안에서만 열리는 로컬 서버와 실행할 때마다 바뀌는 토큰으로 지켜, 다른 웹페이지가 정리를 요청할 수 없습니다.",
        "en": "Packaged as a Node single executable that runs without installing (a Windows .exe and a macOS .app). The page talks to a local-only server guarded by a per-run token, so no other web page can ask it to clean."
      },
      {
        "ko": "캐릭터·방·소품 그림은 이미지 생성 모델로 만들었습니다. GitHub Actions가 윈도우·맥 빌드, 실행 점검, 이 데모 영상 녹화까지 자동으로 합니다.",
        "en": "Characters, rooms and props were drawn with an image generation model. GitHub Actions builds the Windows and Mac apps, checks that they run, and records this demo video."
      }
    ],
    "limitations": {
      "ko": "치이카와 캐릭터의 권리는 나가노 작가에게 있습니다(©nagano / chiikawa committee). 허락받지 않은 개인 팬 프로젝트라 소스 코드와 설치 파일은 공개하거나 배포하지 않고, 가짜 데이터로 도는 체험 모드 화면 녹화만 공개합니다.",
      "en": "Chiikawa characters belong to nagano (©nagano / chiikawa committee). As an unlicensed personal fan project, the source code and installers are not published or distributed; only a screen recording of the demo mode, which runs on made-up data, is shown here."
    }
  },
  {
    "id": "venue-atlas",
    "title": "Venue Atlas",
    "summary": {
      "ko": "시드니 오페라하우스·예술의전당·국립국악원의 외부와 내부를 둘러보는 3D 투어. 문을 열고 연결 공간을 걸으며, 시점·조명과 관객 애니메이션을 조작합니다.",
      "en": "A 3D tour of Sydney Opera House, Seoul Arts Center and the National Gugak Center. Explore exteriors and interiors, open doors, walk through connected spaces, and control viewpoints, lighting and audience animation."
    },
    "category": "play",
    "status": {
      "ko": "LIVE / 인터랙티브 3D",
      "en": "LIVE / INTERACTIVE 3D"
    },
    "period": "2026.09",
    "image": "assets/venue-atlas-live-20260930.jpg",
    "imageWidth": 1600,
    "imageHeight": 1000,
    "imageAlt": {
      "ko": "Venue Atlas 실제 웹 화면: 시드니 오페라하우스 외관",
      "en": "Actual Venue Atlas web view showing the Sydney Opera House exterior"
    },
    "links": [
      {
        "label": {
          "ko": "공연장 둘러보기 ↗",
          "en": "Explore the venues ↗"
        },
        "url": "https://venue-atlas.vercel.app"
      },
      {
        "label": {
          "ko": "국악원 실내 보기 ↗",
          "en": "Explore the Gugak Center interiors ↗"
        },
        "url": "https://venue-atlas.vercel.app/#ngc/ngc-yeak"
      }
    ],
    "stack": [
      "Three.js",
      "Blender",
      "Python",
      "WebGL",
      "glTF / GLB",
      "PBR",
      "Vercel"
    ],
    "live": true,
    "problem": {
      "ko": "사진과 공개 자료로 재구성한 공연장을 반복해서 탐색하고 연출할 수 있는 웹 경험으로 연결했습니다. 좌석·소품·문은 Blender 원본에서 개별 편집하고, 웹에서는 정적 메시를 병합·인스턴싱해 표시합니다.",
      "en": "Photo-informed venue reconstructions become repeatable spaces for exploration and staging. Seats, props and doors remain individually editable in Blender; the web viewer merges and instances static geometry for display."
    },
    "build": [
      {
        "ko": "세 시설의 31개 공간을 마우스 회전·이동·확대/축소와 보행 모드로 탐색합니다. 공간 단독 보기, 저장된 시점과 조명 조절을 제공합니다.",
        "en": "Explore 31 spaces across three venues with orbit, pan, zoom and walking modes, plus space isolation, saved viewpoints and lighting controls."
      },
      {
        "ko": "문짝 56개에 회전·슬라이딩 개폐를 연결하고, 좌석 지지면과 문을 통과하는 동선을 점검했습니다. 목재·석재·패브릭 재질과 문틀·손잡이·좌석 디테일을 보강했습니다.",
        "en": "Connected 56 door leaves to hinged or sliding controls and checked seating support and door passages. Refined wood, stone and fabric materials alongside frames, handles and seat details."
      },
      {
        "ko": "관객 표시를 켜고 끄며 박수·환호·걷기 동작을 재생합니다. 기존 인물 리그의 애니메이션과 추가 GLB 가져오기를 지원합니다.",
        "en": "Toggle audience visibility and play applause, cheering and walking animations. Supports existing character rigs and additional GLB imports."
      },
      {
        "ko": "Blender 원본, 애니메이션 인물과 오프라인 웹 뷰어를 ZIP으로 제공합니다. CC0 재질과 MIT 인물 자산의 출처·라이선스를 함께 보존했습니다.",
        "en": "Download native Blender scenes, animated characters and an offline web viewer as ZIP archives, with sources and licenses for CC0 materials and MIT character assets."
      }
    ],
    "limitations": {
      "ko": "사진과 공개 자료를 참고한 시각적 재구성입니다. 실측 도면으로 확인하지 못한 일부 치수와 연결 통로는 추정이며, 시설 전체를 정확히 복제한 디지털 트윈은 아닙니다.",
      "en": "A visual reconstruction based on photographs and public references. Some dimensions and connections are inferred without surveyed drawings; it is not an exact digital twin of every facility."
    }
  },
  {
    "id": "golden-drive",
    "title": "Golden Drive",
    "summary": {
      "ko": "노을 지는 광화문·경주·부산을 동물 캐릭터로 천천히 걷는 힐링 산책 게임. 같은 곳을 고른 낯선 사람 한 명과 만나 말 없이 몸짓으로만 인사합니다. 자동차로 뉴욕과 서울을 달리는 드라이브 모드(15개 차량 설정, 6개 코스, AI 차량 4대)도 함께 들어 있습니다.",
      "en": "A cozy walking game: stroll through Gwanghwamun, Gyeongju or Busan at sunset as an animal character, meet one stranger who chose the same place, and greet each other with gestures only. A driving mode through Manhattan- and Gwanghwamun-inspired cities (15 vehicle configurations, six courses, four AI rivals) is included."
    },
    "category": "play",
    "status": {
      "ko": "브라우저 게임 / 로컬 데모",
      "en": "BROWSER GAME / LOCAL DEMO"
    },
    "period": "2026.09 – 2026.11",
    "image": "assets/golden-drive-walk-20261125.jpg",
    "imageWidth": 1600,
    "imageHeight": 1000,
    "imageAlt": {
      "ko": "Golden Drive 산책 모드의 실제 게임 화면: 경주의 핑크뮬리 밭 사이 흙길을 걷는 진돗개 캐릭터",
      "en": "Actual Golden Drive walking-mode gameplay: a Jindo dog character on an earth path between pink muhly fields in Gyeongju"
    },
    "links": [
      {
        "label": {
          "ko": "산책하러 가기 ↗",
          "en": "Play the walk ↗"
        },
        "url": "https://golden-drive-kappa.vercel.app/walk.html"
      },
      {
        "label": {
          "ko": "드라이브하기 ↗",
          "en": "Play the drive ↗"
        },
        "url": "https://golden-drive-kappa.vercel.app/"
      },
      {
        "label": {
          "ko": "화면 이미지 출처 ↗",
          "en": "Image credits ↗"
        },
        "url": "https://github.com/hyunaeee/aengdo-portfolio#golden-drive"
      },
      {
        "label": {
          "ko": "산책 모드를 만든 과정 (Devlog) ↗",
          "en": "How the walking mode was built (Devlog, Korean) ↗"
        },
        "url": "https://aengdo-devlog.vercel.app/posts/golden-drive-walk/",
        "read": true
      }
    ],
    "stack": [
      "Three.js",
      "cannon-es",
      "JavaScript",
      "WebGL",
      "glTF / GLB",
      "WebSocket",
      "Node.js",
      "GitHub Pages"
    ],
    "live": false,
    "problem": {
      "ko": "바쁘게 겨루지 않고 노을 속을 천천히 걷기만 해도 좋은 게임을 만들고 싶었습니다. 처음에는 설치 없이 도시의 노을을 즐기며 달릴 수 있는 드라이브 게임으로 시작했고, 같은 세계를 걸어서 만나는 산책 게임으로 넓혔습니다. 차량과 거리의 상세도를 높이면서 생긴 렌더링 부하를 줄이고, 조작감과 경주 판정도 함께 개선했습니다.",
      "en": "I wanted a game that is pleasant even when you only walk slowly through the sunset, with nothing to win. It began as a browser game for driving through a city at sunset and grew into a walking game where you meet someone on foot in the same world. As vehicle and street detail increased, I refined the rendering workload, handling, and race adjudication together."
    },
    "build": [
      {
        "ko": "게임 구성 — 뉴욕·서울 2개 도시, 6개 코스, 15개 차량 설정과 자유 주행. 도시·차량 선택부터 카메라·HUD·최고 기록까지 연결하고 키보드·터치·게임패드를 지원합니다.",
        "en": "Game structure — two cities, six courses, 15 vehicle configurations, and free driving. City and vehicle selection connect to cameras, HUD, and personal records, with keyboard, touch, and gamepad controls."
      },
      {
        "ko": "주행 물리 — cannon-es의 120Hz 고정 간격 계산에 가속·제동·코너링이 공유하는 접지력 한도와 속도별 조향을 적용했습니다. 차종별 무게·출력·접지 설정으로 조작감을 구분합니다.",
        "en": "Vehicle physics — cannon-es runs at a fixed 120Hz with a shared grip budget for acceleration, braking, and cornering, plus speed-sensitive steering. Vehicle-specific mass, power, and grip settings produce different handling."
      },
      {
        "ko": "AI와 경주 규칙 — 경쟁 차량 4대가 같은 물리 공간에서 주행합니다. 연속 이동 기반 체크포인트 판정, 결승 시점 보간, 복귀 +5초와 페널티 반영 순위를 구현하고 자율주행·복귀 기록은 최고 기록에서 제외합니다.",
        "en": "AI and race rules — four rivals drive in the same physical world. Continuous-motion checkpoints, interpolated finish times, and a five-second recovery penalty determine results. Assisted or recovered runs do not set personal records."
      },
      {
        "ko": "도시와 성능 — 강변·광화문 거리와 보행자·강아지 산책을 구성했습니다. 차량 모델 경량화, 인스턴싱, 거리별 상세 표시, 움직임 보간과 자동 그래픽 조절로 렌더링 부하를 관리합니다.",
        "en": "Cities and rendering — waterfront and Gwanghwamun street scenes include pedestrians and dog walkers. Lighter vehicle models, instancing, distance-based detail, motion interpolation, and adaptive graphics manage rendering work."
      },
      {
        "ko": "산책 모드 (2.0) — 광화문·경주·부산 세 장소를 동물 캐릭터 8종으로 걷습니다. 같은 장소를 고른 로그인 사용자 둘을 무작위로 짝짓고, 위치와 몸짓 8가지만 주고받습니다. 헤어질 때 둘 다 원할 때만 로그인으로 확인된 이메일 주소를 건넵니다. 캐릭터·행인 12종·건물은 그림 한 장에서 뽑은 3D 모델이고, 걷기와 몸짓은 뼈 이름으로 각도를 넣는 코드 하나를 모든 캐릭터가 함께 씁니다. 만남 서버는 외부 패키지 없이 WebSocket과 구글 토큰 검증을 직접 구현했습니다.",
        "en": "Walking mode (2.0) — walk three places (Gwanghwamun, Gyeongju, Busan Haeundae) as one of eight animal characters. Two signed-in walkers who chose the same place are matched at random and exchange only positions and eight gestures; at parting, verified email addresses are shared only if both agree. Characters, twelve passers-by and buildings are 3D models generated from a single image each, and one procedural pose rig that addresses bones by name animates every character. The meeting server implements WebSocket and Google token verification without external packages."
      },
      {
        "ko": "검증 — 1.4 업데이트에서 차량 역학·경주 판정·AI 완주·렌더링 예산 등을 다룬 자동 테스트 65개를 통과했습니다. 브라우저에서 뉴욕·서울 완주와 모바일 터치 가속·제동·일시정지를 확인했습니다. 2.0에서는 산책 모드의 만남 규칙, 토큰 검증, 장소 구성까지 자동 테스트가 113개로 늘었고, 창 두 개로 만남부터 작별까지 확인했습니다.",
        "en": "Verification — version 1.4 passed 65 automated tests covering vehicle dynamics, race adjudication, AI completion, and rendering budgets. Browser checks covered race completion in both cities and mobile touch acceleration, braking, and pause. Version 2.0 grew the suite to 113 tests covering the meeting rules, token verification and place construction, and a two-window run checked a meeting from greeting to parting."
      }
    ],
    "limitations": {
      "ko": "현재 이 페이지에는 프로젝트 소개와 실제 화면을 공개하며, 플레이 데모는 아직 공개하지 않았습니다. 도시는 실측·스캔 복원이 아닌 게임용 재해석입니다. 물리는 브라우저 조작감을 위한 아케이드 근사이며 제조사의 실제 성능을 재현하지 않습니다. 성능은 기기·브라우저에 따라 달라지고 간헐적인 프레임 지연이 남아 있습니다. 차량에는 외부 3D 모델을 활용했습니다. 대표 이미지의 캐릭터와 건물은 그림 한 장에서 AI로 생성한 3D 모델이고, 나무와 땅은 코드로 만들었습니다. 화면은 조작 안내를 숨기고 찍었습니다. 산책 모드의 만남 서버는 로컬에서만 실행해 확인했고, 실제 구글 로그인과 실제 휴대폰 기기에서의 확인은 하지 못했습니다.",
      "en": "This page publishes the project overview and actual screenshots; the playable demo is not public yet. The cities are game interpretations rather than surveyed or scanned reconstructions. Physics uses an arcade approximation and does not reproduce manufacturer performance. Frame rate varies by device and browser, with occasional delays remaining. Vehicles include third-party 3D models. The characters and buildings in the cover screenshot are 3D models generated by AI from a single image each, and the trees and ground are procedural; the screenshot hides the on-screen controls. The walking mode’s meeting server has only been run locally; real Google sign-in and real phones have not been tested."
    }
  },
  {
    "id": "b737-explorer",
    "title": "B737-8 Assembly Atlas",
    "summary": {
      "ko": "보잉 737-8이 골격에서 엔진까지 여덟 단계로 조립되는 과정을 보여 주는 3D 조립도. 번호가 붙은 분해도와 부품표로 조립체를 골라 보고, 실물 사진을 보고 다시 모델링한 154석 객실·갤리·화장실과 조종석·LEAP-1B 엔진, 창문·테이블·날개의 동작을 직접 살펴봅니다.",
      "en": "A 3D assembly drawing that builds a Boeing 737-8 in eight stages, from the bare airframe to the engines. Pick assemblies from a numbered exploded view and parts list, then explore a 154-seat cabin with galleys and lavatories remodelled from photographs, the cockpit and LEAP-1B engines, and operate window shades, tray tables and wing controls."
    },
    "category": "play",
    "status": {
      "ko": "LIVE / 인터랙티브 3D",
      "en": "LIVE / INTERACTIVE 3D"
    },
    "period": "2026.09 – 2026.11",
    "image": "assets/b737-assembly-atlas-live-20261118.jpg",
    "imageWidth": 1600,
    "imageHeight": 900,
    "imageAlt": {
      "ko": "B737-8 Assembly Atlas 실제 웹 화면: 리버리를 입힌 전체 기체와 부품표",
      "en": "Actual B737-8 Assembly Atlas web view showing the full aircraft in its livery beside the parts list"
    },
    "links": [
      {
        "label": {
          "ko": "객실 들어가 보기 ↗",
          "en": "Step into the cabin ↗"
        },
        "url": "https://airplane-sample.vercel.app/?view=cabin&shot=aft&v=f8da179"
      },
      {
        "label": {
          "ko": "분해도 열기 ↗",
          "en": "Open the exploded view ↗"
        },
        "url": "https://airplane-sample.vercel.app/?view=all&explode=100&v=f8da179"
      },
      {
        "label": {
          "ko": "조립 과정 보기 ↗",
          "en": "Watch it assemble ↗"
        },
        "url": "https://airplane-sample.vercel.app/?view=assembly&v=f8da179"
      },
      {
        "label": {
          "ko": "부품 움직여 보기 ↗",
          "en": "Try the mechanisms ↗"
        },
        "url": "https://airplane-sample.vercel.app/?view=details&v=f8da179"
      }
    ],
    "stack": [
      "Three.js",
      "Blender",
      "Python",
      "WebGL",
      "glTF / GLB",
      "PBR",
      "Vercel"
    ],
    "live": true,
    "problem": {
      "ko": "제공받은 항공기 모델의 창문·외피 정합과 문·선반 리깅을 수정하고, 정적인 형상을 내부 구조와 작동 원리까지 살펴볼 수 있는 웹 경험으로 확장했습니다.",
      "en": "Starting from a supplied aircraft model, I corrected window-to-skin alignment and door/bin rigging, then extended the static geometry into a web experience for exploring internal structures and mechanisms."
    },
    "build": [
      {
        "ko": "2026년 11월 뷰어를 조립도 중심으로 다시 만들었습니다. 동체 골격, 계통·화물칸·바닥, 조종석·객실 내장, 좌석, 외피·도어, 주익, 꼬리날개, 랜딩기어·엔진의 여덟 단계로 조립되며 단계마다 카메라가 따라갑니다.",
        "en": "In November 2026 I rebuilt the viewer around an assembly drawing. The aircraft comes together in eight stages — airframe, systems and floor, cockpit and cabin interior, seats, skin and doors, wings, tail, then landing gear and engines — with the camera following each stage."
      },
      {
        "ko": "분해도는 외피 부품 이름에 남은 41–48번 섹션 경계로 동체를 나눈 뒤 외피·내장·날개를 층별로 펼칩니다. 18개 조립체에 번호와 지시선, 부품표를 연결했고 층이 서로 겹치지 않는지 자동 테스트로 확인합니다.",
        "en": "The exploded view splits the fuselage at the section 41–48 joints recorded in the skin part names, then spreads skin, interior and wings in layers. Eighteen assemblies carry numbered call-outs linked to a parts list, and automated tests check that the layers never overlap."
      },
      {
        "ko": "상자와 판으로 만들어져 있던 좌석을 공개된 배치·치수와 유사 제품 사진을 조사해 다시 모델링했습니다. 봉제선이 있는 쿠션과 성형 등판 쉘, 모니터와 수납 포켓, 비즈니스의 고정 쉘과 콘솔을 만들고, 이코노미 3인석은 실제처럼 레그 프레임 두 개가 받치게 했습니다. 기존 안전벨트와 접이식 테이블이 새 형상과 맞물리는지는 154석 전부를 자동 테스트로 확인합니다.",
        "en": "The seats, originally assembled from boxes and slabs, were remodelled after researching published layouts, dimensions and photographs of comparable products: cushions with sewn seams, moulded seat-back shells with screens and pockets, fixed shells and consoles in business, and economy triples carried by two leg frames as on a real aircraft. Automated tests check on all 154 seats that the retained belts and tray tables still fit the new shapes."
      },
      {
        "ko": "이어서 단색이던 동체와 상자로 돼 있던 객실 설비를 실물 사진과 대조해 다시 만들었습니다. 동체에는 패널 이음·리벳 도장과 리버리를 입히고, 머리 위 선반과 서비스 유닛, 트롤리가 들어간 갤리, 내부까지 만든 화장실, 접힌 승무원 좌석을 모델링했습니다. 선반 문은 기존 힌지 리그를 그대로 따라 열리며, 교체한 부품과 리그 동작, GitHub 파일 용량 한도를 자동 테스트로 확인합니다.",
        "en": "Next, the single-colour fuselage and box-shaped cabin monuments were rebuilt against photographs of the real aircraft: painted skin with panel joints, fasteners and the livery; overhead bins and service units; galleys with trolleys; lavatories modelled inside as well; and stowed cabin attendant seats. The bin doors still open on the original hinge rigs, and automated tests cover the replaced parts, the rig motion and GitHub's file-size limit."
      },
      {
        "ko": "35,732개 부품을 이름으로 검색·선택·단독 표시하고 분해합니다. 선택 부품의 재질과 관련 애니메이션을 GLB로 내보내며, 전체 GLB·Blender 파일도 제공합니다.",
        "en": "Search, select, isolate and separate 35,732 parts. Export a selected part with its materials and relevant animation as GLB, or download the complete GLB and Blender files."
      },
      {
        "ko": "Singapore Airlines의 737-8 운항 사례를 참고한 비즈니스 10석·이코노미 144석, 조종석과 LEAP-1B 엔진을 구성했습니다. 일등석은 별도 디자인 콘셉트로 구분합니다.",
        "en": "The cabin references Singapore Airlines' 737-8 layout of 10 business and 144 economy seats, alongside cockpit and LEAP-1B engine views. First class is presented as a separate design concept."
      },
      {
        "ko": "88개 창문 덮개의 곡면 슬라이딩과 좌석별 잠금 해제·테이블 펼침을 구현했습니다. 위치별 또는 연동 조작을 지원하며, 날개는 플랩·앞전 장치, 스포일러, 보조익으로 나누어 제어합니다.",
        "en": "Implemented 88 curved sliding shades and seat-specific latch and tray sequences. Controls can target one window, seat or wing, or link matching assemblies; wing controls separately drive flaps with their leading-edge devices, spoilers and ailerons."
      },
      {
        "ko": "FlightGear 공개 메시와 CC0 재질을 수정·활용하고, PBR·HDR 환경광과 네 가지 라이팅 프리셋을 연결했습니다. 출처·라이선스·재생성 소스는 뷰어에서 제공합니다.",
        "en": "Adapted FlightGear meshes and CC0 materials feed a PBR renderer with HDR environment lighting and four lighting presets. Sources, licenses and reproducible build archives are available in the viewer."
      },
      {
        "ko": "웹·GLB·Blender의 부품 위치, 재질과 애니메이션을 교차 검증하고, 실제 브라우저 조작과 Blender 렌더로 확인했습니다. 배포 자산과 다운로드 파일도 로컬 최종본과 대조했습니다.",
        "en": "Cross-checked part positions, materials and animation across the web viewer, GLB and Blender, then inspected browser interactions and native renders. Published assets and downloads were compared with the verified local release."
      }
    ],
    "limitations": {
      "ko": "공개 사양과 제공 모델에 맞춘 시각적 재현입니다. 좌석과 객실 설비, 동체 도장은 제조사 CAD나 항공사 원본 아트워크가 아닌 참고 자료 기반 모델입니다. 조립 순서는 이미 놓인 부품을 통과하지 않도록 배열한 설명용 재구성이며 실제 공장의 공정 순서가 아닙니다. 제조사 CAD를 확보하지 않은 내부 단면·링크 치수·작동 경로는 추정이며, 애니메이션 시간은 검사 시연용입니다. 실제 기체의 모든 부품이나 비행 절차를 완전히 재현한 시뮬레이터는 아닙니다.",
      "en": "This is a visual reconstruction fitted to public specifications and the supplied model. The seats, cabin monuments and paint are modelled from references, not manufacturer CAD, airline artwork or licensed replicas. The build order is an illustrative arrangement in which no part passes through one already installed, not the sequence of a real assembly line. Internal sections, linkage dimensions and motion paths without manufacturer CAD are illustrative; animation timing serves inspection. It is not a complete aircraft-parts or flight-procedure simulator."
    }
  },
  {
    "id": "modely",
    "title": "Modely · 모델리",
    "summary": {
      "ko": "정책 위반 응대, 티켓 오분류, 문서 필드 누락, 콘텐츠 검수 실패를 줄이기 위한 AI 튜닝 설계 도구. 업무별 데이터·목표 출력·평가 기준을 연결하고 레시피와 검증 계획을 공유합니다.",
      "en": "A task-specific AI tuning design tool for policy-adherence failures, ticket misrouting, missing document fields and content-review errors. Connect data, target outputs and evaluation criteria, then share recipes and test plans."
    },
    "category": "ai",
    "status": {
      "ko": "LIVE / 제품 UX 데모",
      "en": "LIVE / PRODUCT UX DEMO"
    },
    "period": "2026.08 – 진행 중",
    "image": "assets/modely-console.png",
    "imageAlt": {
      "ko": "모델리 실제 데모 화면: 네 가지 행동 다이얼, 성향 표시와 레시피 저장",
      "en": "Live Modely demo showing four behavior dials, a profile display and recipe saving"
    },
    "links": [
      {
        "label": {
          "ko": "직접 조작하기 ↗",
          "en": "Try the demo ↗"
        },
        "url": "https://fine-tuning-visualization.vercel.app/"
      },
      {
        "label": {
          "ko": "공개 코드 ↗",
          "en": "Source code ↗"
        },
        "url": "https://github.com/hyunaeee/fine-tuning-visualization"
      }
    ],
    "stack": [
      "Next.js",
      "React",
      "TypeScript",
      "Vercel",
      "localStorage",
      "Fine-tuning UX"
    ],
    "live": true,
    "problem": {
      "ko": "말투를 바꾸는 것만으로는 파인튜닝의 필요성을 설명하기 어렵습니다. 반복되는 업무 오류를 정의하고, 프롬프트·검색·구조화 출력으로 해결할 수 있는 문제와 학습을 검토할 문제를 구분하도록 설계했습니다.",
      "en": "Changing tone alone is not a strong reason to fine-tune. The product starts with recurring business errors and distinguishes problems to address with prompting, retrieval or structured outputs from those worth evaluating with training."
    },
    "build": [
      {
        "ko": "네 가지 업무 시나리오: 정책·승인 사례 → 조건 확인과 예외 이관, 전문가 라벨 티켓 → 유형·우선순위·담당 팀, 원문·필드 정의 → JSON과 미확인 값 null, 승인 상품 사실 → 검수 문구와 수정 사유. 실패 유형과 목표 출력 예시를 비교합니다.",
        "en": "Four workflows: policies and reviewed cases → condition checks and escalation; expert-labeled tickets → category, priority and team; source text and field definitions → JSON with null for unknowns; approved product facts → reviewed copy and revision reasons. Compare failure patterns with target-output examples."
      },
      {
        "ko": "파란색 입체 UI와 업무 기준 다이얼로 출력 동작을 쉽게 체험합니다. 목적별로 해결할 오류, 학습 대상 동작, 먼저 비교할 방법을 표시하고 Macro-F1·필드 정확 일치·예외 이관 등 검증 항목을 연결했습니다. 실제 측정과 설정 시뮬레이션은 구분합니다.",
        "en": "A blue tactile UI and a task-rule dial make output behavior approachable. Each purpose connects the error, training target and baseline alternatives to checks such as Macro-F1, field exact match and exception escalation. Actual evaluation is distinct from configuration simulation."
      },
      {
        "ko": "모델·목적·질문·다이얼을 레시피로 저장하고 공유 링크로 복원합니다. 고객 인계 JSON에는 입력·출력 예시와 업무 목적, 학습과 분리한 평가셋 비교 계획 및 미실행 상태를 담습니다. 기존 레시피 호환성도 유지했습니다.",
        "en": "Save the model, goal, questions and dial settings as recipes and restore them through share links. Handoff JSON includes input/output examples, business rationale and a held-out comparison plan explicitly marked not run. Existing recipes remain compatible."
      }
    ],
    "limitations": {
      "ko": "현재 공개판은 프런트엔드 제품 데모입니다. 답변·다이얼 지표는 규칙 기반 예시이며, 실제 API 호출·파일 분석·학습·고객별 배포는 연결되지 않았습니다. 가상의 성능 향상 수치는 제거했습니다. 평가 항목은 미실행 계획이며 모델 제공사의 학습 지원과 계정 접근 조건은 별도 확인이 필요합니다.",
      "en": "The public build is a frontend product demo. Responses and dial indicators are rule-based examples; APIs, file analysis, training and customer deployment are not connected. Invented improvement figures were removed. Evaluation criteria are unexecuted plans, and provider training support and account access require separate verification."
    }
  },
  {
    "id": "anatomy",
    "title": "Anatomy Atlas",
    "summary": {
      "ko": "계통별 분리·검색·원본 내보내기를 지원하는 3D 해부학 탐색기.",
      "en": "A 3D anatomy explorer with system separation, search, and original-model export."
    },
    "category": "play",
    "status": {
      "ko": "LIVE",
      "en": "LIVE"
    },
    "period": "2026.09",
    "image": "assets/anatomy-exploded.jpg",
    "links": [
      {
        "label": "LIVE ↗",
        "url": "https://anatomy-sample.vercel.app/"
      }
    ],
    "stack": [
      "React 19",
      "TypeScript",
      "Three.js",
      "Vite",
      "meshoptimizer",
      "Vercel"
    ],
    "live": true,
    "problem": {
      "ko": "계통별 분리·검색·원본 내보내기를 지원하는 3D 해부학 탐색기.",
      "en": "A 3D anatomy explorer with system separation, search, and original-model export."
    },
    "build": [],
    "limitations": {
      "ko": "상세 사례에서 검증 조건과 한계를 확인하세요.",
      "en": "See the case study for verification conditions and limitations."
    },
    "caseId": "anatomy"
  },
  {
    "id": "medrag",
    "title": "MED-RAG",
    "summary": {
      "ko": "안암병원 유방암 진료 교수의 개인 PC에서 사용하는 RAG. 2025년 10월 설치 이후 원격 업데이트를 지원하며, 공개 평가·튜닝은 별도 합성 데이터 실험입니다.",
      "en": "RAG used on the personal PC of a professor treating breast cancer at Anam Hospital. Installed in October 2025 with ongoing remote updates; public evaluation and tuning use separate synthetic data."
    },
    "category": "ai",
    "status": {
      "ko": "사용 중 / 원격 유지보수",
      "en": "IN USE / REMOTE MAINTENANCE"
    },
    "period": "2025.10 –",
    "image": "assets/medrag.jpg",
    "links": [
      {
        "label": "LIVE DEMO ↗",
        "url": "med-rag/"
      },
      {
        "label": "클라우드 포팅 ↗",
        "url": "https://github.com/hyunaeee/aengdo-portfolio/tree/main/med-rag-vertex"
      }
    ],
    "stack": [
      "Python",
      "LangChain",
      "Gemma 3 27B (Ollama, 온프렘)",
      "Chroma",
      "Vertex AI + ADK (포트)",
      "LLM-judge 평가",
      "Docker"
    ],
    "live": false,
    "problem": {
      "ko": "교수 개인 PC에서 증례·가이드라인을 검색하고 답변의 근거를 확인하는 로컬 RAG. 설치 이후 원격 업데이트를 이어갑니다.",
      "en": "Local RAG on a professor’s personal PC for retrieving cases and guidelines and inspecting answer sources, with remote updates after installation."
    },
    "build": [],
    "limitations": {
      "ko": "상세 사례에서 검증 조건과 한계를 확인하세요.",
      "en": "See the case study for verification conditions and limitations."
    },
    "caseId": "med-rag"
  },
  {
    "id": "orchestra",
    "title": "Agent Orchestra",
    "summary": {
      "ko": "LangGraph 멀티에이전트 구조, 재작성 루프와 오프라인 구조 검증.",
      "en": "A LangGraph multi-agent reference with rewrite loops and offline structural verification."
    },
    "category": "ai",
    "status": {
      "ko": "CODE / EXPERIMENT",
      "en": "CODE / EXPERIMENT"
    },
    "period": "2026.07",
    "links": [
      {
        "label": "실행 리포트 ↗",
        "url": "agent-orchestra/",
        "read": true
      },
      {
        "label": "GITHUB ↗",
        "url": "https://github.com/hyunaeee/agent-orchestra"
      }
    ],
    "stack": [
      "Python",
      "LangGraph (병렬 fan-out)",
      "LangSmith",
      "Claude API (선택)",
      "결정적 오프라인 mock",
      "평가 하네스"
    ],
    "live": false,
    "problem": {
      "ko": "멀티에이전트 시스템의 뼈대(오케스트레이션·메모리·평가)는 모델 품질과 분리해서 검증할 수 있어야 합니다. med-rag를 납품하며 배운 '검증 가능한 에이전트' 원칙을 일반화한 오픈소스 레퍼런스예요.",
      "en": "The skeleton of a multi-agent system — orchestration, memory, evaluation — should be verifiable independently of model quality. A minimal-complete reference that generalizes the 'verifiable agent' principles learned shipping med-rag."
    },
    "build": [
      {
        "ko": "supervisor → 병렬 리서처 → critic → 재작성 흐름을 구현합니다.",
        "en": "A supervisor fans out to researchers, then a critic can request a rewrite."
      }
    ],
    "limitations": {
      "ko": "오프라인 mock은 구조 검증입니다. 실제 모델 품질이나 매 실행의 개선을 입증하지 않습니다.",
      "en": "Offline mocks verify wiring, not model quality or improvement on every run."
    }
  },
  {
    "id": "terracotta",
    "title": "Terracotta",
    "summary": {
      "ko": "모델 라우팅·도구 승인·사용량 기록·Docker 셀프호스팅을 연결한 개인 AI 작업실.",
      "en": "A personal AI workspace with model routing, tool approvals, usage records, and Docker self-hosting."
    },
    "category": "ai",
    "status": {
      "ko": "PROTOTYPE / CODE",
      "en": "PROTOTYPE / CODE"
    },
    "period": "2026.07",
    "image": "assets/terracotta.jpg",
    "links": [
      {
        "label": "GITHUB ↗",
        "url": "https://github.com/hyunaeee/terracotta"
      }
    ],
    "stack": [
      "TypeScript",
      "Next.js 16 + Cloudflare Workers",
      "D1 + Drizzle (레지스트리·사용량 원장)",
      "MCP (Streamable HTTP + OAuth PKCE)",
      "라우팅 정책 벤치마크"
    ],
    "live": false,
    "problem": {
      "ko": "모델 라우팅·도구 승인·사용량 기록·Docker 셀프호스팅을 연결한 개인 AI 작업실.",
      "en": "A personal AI workspace with model routing, tool approvals, usage records, and Docker self-hosting."
    },
    "build": [],
    "limitations": {
      "ko": "상세 사례에서 검증 조건과 한계를 확인하세요.",
      "en": "See the case study for verification conditions and limitations."
    },
    "caseId": "terracotta"
  },
  {
    "id": "docent",
    "title": "Smart Docent — Location-Aware AI Guide",
    "summary": {
      "ko": "위치 기반 AI 가이드의 4인 팀 프로젝트. PM으로 기획·우선순위·일정·역할 분담을 맡고, 장소 데이터 파이프라인과 광고 영상을 제작했습니다.",
      "en": "A four-person team project for a location-aware AI guide. As PM, I handled product planning, priorities, scheduling and role allocation, and worked on the place-data pipeline and promotional video."
    },
    "category": "ai",
    "status": {
      "ko": "광고 영상 / 팀 프로젝트",
      "en": "PROMOTIONAL VIDEO / TEAM PROJECT"
    },
    "period": "2025.08 – 진행 중",
    "video": "assets/videos/smart-docent-ad.mp4",
    "poster": "video/clips/smart-docent-ad.jpg",
    "videoLabel": {
      "ko": "스마트 도슨트 광고 영상",
      "en": "Smart Docent promotional video"
    },
    "links": [
      {
        "label": {
          "ko": "광고 영상 보기 · 32초 · 2.5 MB",
          "en": "Watch promotional video · 32 sec · 2.5 MB"
        },
        "url": "https://aengdo.vercel.app/assets/videos/smart-docent-ad.mp4",
        "kind": "video"
      }
    ],
    "stack": [
      "Product planning",
      "Team PM",
      "Data pipeline",
      "Video production",
      "LangGraph",
      "Mapbox"
    ],
    "live": false,
    "problem": {
      "ko": "관광객이 방문한 장소와 이동 맥락에 맞는 안내를 얻도록 위치 기반 AI 가이드를 기획한 개인 팀 프로젝트입니다.",
      "en": "A personal team project planning a location-aware AI guide around the places visitors explore and the context of their trip."
    },
    "build": [
      {
        "ko": "PM — 기능 기획, 우선순위 설정, 일정 관리, 팀원 역할 분담과 출시 준비를 담당했습니다.",
        "en": "PM — owned feature planning, prioritization, scheduling, role allocation and release preparation."
      },
      {
        "ko": "개발 — 장소·관광 콘텐츠의 데이터 파이프라인을 담당하고 아키텍처에 참여했습니다. 에이전트 구현은 팀원과 분담했습니다.",
        "en": "Development — worked on the place and tourism-content data pipeline and contributed to architecture. Agent implementation was shared with teammates."
      },
      {
        "ko": "광고 영상 — 서비스의 사용 맥락을 소개하는 32초 광고 영상을 직접 제작했습니다.",
        "en": "Promotional video — created a 32-second video introducing the intended use of the service."
      }
    ],
    "limitations": {
      "ko": "이 페이지에서는 직접 제작한 광고 영상과 본인의 담당 역할을 공개합니다.",
      "en": "This page presents the promotional video I created and my responsibilities in the team project."
    }
  },
  {
    "id": "meeting",
    "title": "Meeting Assistant",
    "summary": {
      "ko": "현재 RTX 4090에서 운영하는 사내 회의 어시스턴트. 공개 화면은 샘플 데이터 데모입니다.",
      "en": "An internal meeting assistant currently running on RTX 4090. The public interface is a sample-data demo."
    },
    "category": "ai",
    "status": {
      "ko": "INTERNAL / UI DEMO",
      "en": "INTERNAL / UI DEMO"
    },
    "period": "2026.06 – 2026.07",
    "image": "assets/meeting.jpg",
    "links": [
      {
        "label": "LIVE ↗",
        "url": "meeting/"
      }
    ],
    "stack": [
      "Python 백엔드",
      "faster-whisper large-v3 (CUDA)",
      "pyannote 3.1",
      "Claude API",
      "Notion API",
      "SMTP",
      "Docker Compose"
    ],
    "live": false,
    "problem": {
      "ko": "현재 RTX 4090에서 운영하는 사내 회의 어시스턴트. 공개 화면은 샘플 데이터 데모입니다.",
      "en": "An internal meeting assistant currently running on RTX 4090. The public interface is a sample-data demo."
    },
    "build": [],
    "limitations": {
      "ko": "상세 사례에서 검증 조건과 한계를 확인하세요.",
      "en": "See the case study for verification conditions and limitations."
    },
    "caseId": "meeting"
  },
  {
    "id": "dg",
    "title": "Design Gallery",
    "summary": {
      "ko": "유명 디자인을 코드로 배우는 갤러리 · 63개 데모 · KO/EN",
      "en": "63 dependency-free demos reproducing well-known interface designs in code — one file each, live preview beside its source, bilingual down to the text inside every demo."
    },
    "category": "web",
    "status": {
      "ko": "LIVE",
      "en": "LIVE"
    },
    "period": "2026.07",
    "image": "assets/dg.jpg",
    "links": [
      {
        "label": "LIVE ↗",
        "url": "https://hyunaeee.github.io/design-gallery/"
      },
      {
        "label": "GITHUB ↗",
        "url": "https://github.com/hyunaeee/design-gallery"
      }
    ],
    "stack": [
      "HTML/CSS/JS (무의존)",
      "Three.js WebGL",
      "Higgsfield AI 에셋",
      "GitHub Pages"
    ],
    "live": true,
    "problem": {
      "ko": "스크린샷으로만 보는 디자인 레퍼런스가 아니라, 열어서 만져보고 복사해서 바로 쓰는 '살아있는 레퍼런스'가 필요했어요.",
      "en": "A design reference you can only look at in a screenshot is dead. I wanted a living one — open it, poke at it, copy it straight into your own project."
    },
    "build": [
      {
        "ko": "1데모 = 1파일 — 인라인 CSS/JS, 빌드 도구 없음. 어디든 복사해서 동작",
        "en": "One demo = one file — inline CSS/JS and no build tooling, so any demo runs wherever you paste it"
      },
      {
        "ko": "갤러리 뷰어 — 라이브 미리보기 + 소스 코드를 한 화면에서",
        "en": "Gallery viewer — live preview and source shown side by side"
      },
      {
        "ko": "이중언어 전파 — ?lang=en 파라미터가 데모 내부 텍스트까지 전환",
        "en": "Bilingual propagation — a `?lang=en` parameter switches the gallery chrome and the copy inside each demo"
      },
      {
        "ko": "AI 에셋 파이프라인 — Higgsfield 생성 → 배경 제거 → 경량화 → 데모 삽입",
        "en": "Asset pipeline — AI-generated imagery background-removed and size-optimized before it ships into a demo"
      }
    ],
    "limitations": {
      "ko": "빌드가 없는 구조라 데모 간 코드 재사용·컴포넌트화가 안 되고, 데모가 늘수록 관리 비용이 커집니다.",
      "en": "With no build step there is no component reuse between demos, and curation cost grows with the collection."
    }
  },
  {
    "id": "ppt",
    "title": "PPT Studio — AI Deck Builder",
    "summary": {
      "ko": "브랜드 디자인 시스템 기반 슬라이드 제작 · AI 슬라이드 생성 · PPTX/PDF 내보내기",
      "en": "Upload a document and Claude turns it into a deck through Structured Outputs, then it exports genuinely editable PPTX — vector text and shapes, not image snapshots."
    },
    "category": "ai",
    "status": {
      "ko": "LIVE",
      "en": "LIVE"
    },
    "period": "2026.07",
    "image": "assets/ppt.jpg",
    "links": [
      {
        "label": "LIVE ↗",
        "url": "https://hyunaeee.github.io/ppt-test/"
      },
      {
        "label": "GITHUB ↗",
        "url": "https://github.com/hyunaeee/ppt-test"
      }
    ],
    "stack": [
      "Next.js 16",
      "React 19",
      "TypeScript 5",
      "Tailwind CSS 4",
      "Zustand",
      "Claude API",
      "pptxgenjs"
    ],
    "live": true,
    "problem": {
      "ko": "발표자료마다 디자인을 처음부터 다시 잡는 게 아까웠어요. 실제 브랜드의 디자인 시스템을 토큰으로 정리하면 클릭 한 번으로 덱 전체의 룩을 바꿀 수 있습니다.",
      "en": "Rebuilding slide design from scratch for every presentation is wasted work. Encode real brands' design systems as tokens, and one click restyles a whole deck."
    },
    "build": [
      {
        "ko": "디자인 시스템 엔진 — Apple·Stripe·Linear 등 35개 브랜드의 색·타이포·간격 토큰화",
        "en": "Design-system engine — color, type and spacing tokens for 35 brands (Apple, Stripe, Linear and others), swappable across the deck"
      },
      {
        "ko": "드래그앤드롭 에디터 — Zustand 스토어 기반 undo/redo·자동저장 캔버스",
        "en": "Drag-and-drop editor — a Zustand-backed canvas with undo/redo and autosave"
      },
      {
        "ko": "AI 변환 — PDF/DOCX 업로드 → Claude Structured Outputs로 슬라이드 JSON 생성, 자연어로 덱 수정",
        "en": "AI conversion — upload a PDF or DOCX and Claude emits slide structure via Structured Outputs (JSON Schema); the deck is then revisable in natural language (\"make this tighter\")"
      },
      {
        "ko": "진짜 내보내기 — pptxgenjs로 벡터 텍스트·도형 OOXML 생성 (PowerPoint에서 계속 편집 가능)",
        "en": "Real export — pptxgenjs writes vector text and shapes as OOXML, so the result keeps editing in PowerPoint instead of arriving as flat images"
      }
    ],
    "limitations": {
      "ko": "정적 데모는 API 키가 없어 AI 생성이 꺼져 있고(편집·테마·내보내기는 동작), 복잡한 PPTX 임포트는 일부 손실이 있습니다.",
      "en": "The static demo has no API key, so AI generation is disabled there (editing, theming and export all work). Complex PPTX imports lose some fidelity."
    }
  },
  {
    "id": "maeum",
    "title": "이불 안 마음친구",
    "summary": {
      "ko": "멘탈 케어 앱 · iOS/Android+웹 · 기획·디자인·개발 전부 직접 — 실제로 작동하는 에뮬레이터 제공",
      "en": "An emotional-support app for iOS, Android, and web. Independently planned, designed, and developed, with a working browser emulator."
    },
    "category": "app",
    "status": {
      "ko": "PRE-RELEASE",
      "en": "PRE-RELEASE"
    },
    "period": "2026.07",
    "image": "assets/sadout.jpg",
    "links": [
      {
        "label": {
          "ko": "에뮬레이터 ▶",
          "en": "Emulator ▶"
        },
        "url": "playground.html#phone"
      }
    ],
    "stack": [
      "HTML/CSS/JS (바닐라)",
      "PWA",
      "Capacitor (iOS/Android)",
      "Node.js 서버 (선택)"
    ],
    "live": false,
    "problem": {
      "ko": "힘든 밤, 판단하지 않고 들어주는 존재가 있으면 좋겠다는 생각에서 시작한 첫 엔드투엔드 앱 프로젝트입니다.",
      "en": "My first end-to-end app began with a simple idea: a companion that listens without judgment on difficult nights."
    },
    "build": [
      {
        "ko": "3플랫폼 아키텍처 — 웹 프론트 하나로 PWA + Capacitor iOS/Android 커버",
        "en": "Three platforms from one web frontend: a PWA plus Capacitor wrappers for iOS and Android."
      },
      {
        "ko": "서버리스 전환 — 런타임 설정(apiBaseUrl)으로 데모↔서버 연동 전환, 코어 루프는 전부 로컬 동작",
        "en": "A runtime apiBaseUrl setting switches between the standalone demo and a server connection. The core interaction loop runs locally."
      },
      {
        "ko": "감성 디자인 — 폰트·일러스트까지 직접 골라 만든 포근한 UI",
        "en": "A warm visual interface with individually selected typefaces and illustrations."
      }
    ],
    "limitations": {
      "ko": "스토어 배포 전이고, AI 대화 등 서버 의존 기능은 데모에서 제한됩니다.",
      "en": "Not yet released to app stores. Server-dependent features, including AI conversations, are limited in the demo."
    }
  },
  {
    "id": "hb",
    "title": "후방위 (HEARTBREAKER)",
    "summary": {
      "ko": "이별 후폭풍 방지 앱 · 연락 충동 진정·90일 회복 여정·AI 가상 대화 — 이것도 에뮬레이터에서 실제로 작동해요",
      "en": "A post-breakup support app with a calming timer, a 90-day recovery journey, and simulated AI conversations. Available as a working browser emulator."
    },
    "category": "app",
    "status": {
      "ko": "PRE-RELEASE",
      "en": "PRE-RELEASE"
    },
    "period": "2026.07",
    "image": "assets/hubangwi.jpg",
    "links": [
      {
        "label": {
          "ko": "에뮬레이터 ▶",
          "en": "Emulator ▶"
        },
        "url": "playground.html#hb"
      }
    ],
    "stack": [
      "Next.js (React 19)",
      "Tailwind CSS 4",
      "OpenAI API (서버)",
      "Capacitor 8",
      "Cloudflare Workers"
    ],
    "live": false,
    "problem": {
      "ko": "이별 직후의 충동적인 연락이 가장 큰 후회를 만듭니다. 그 순간을 붙잡아주는 도구를 만들었어요.",
      "en": "Impulsive contact after a breakup can lead to regret. I built a tool that helps users pause at that moment."
    },
    "build": [
      {
        "ko": "행동 개입 루프 — 90초 충동 진정 타이머, 술·새벽 연락 방지, 보내지 않는 편지",
        "en": "A pause-before-contact loop: a 90-second calming timer, interventions for late-night or intoxicated messaging, and unsent letters."
      },
      {
        "ko": "AI 가상 대화 — 작별·욕하고 비우기·재회 점검 3모드, 서버 API로 분리",
        "en": "Three AI conversation modes for saying goodbye, venting, and considering reconciliation, implemented through a separate server API."
      },
      {
        "ko": "오프라인 우선 — 단일 React 클라이언트 + localStorage라 서버 없이도 대부분 동작 (포폴 에뮬레이터가 그 증거)",
        "en": "Offline-first interactions: a single React client and localStorage keep most features usable without a server, as demonstrated in the portfolio emulator."
      },
      {
        "ko": "90일 회복 여정 — 단계별 미션과 진행률로 감정 정리를 구조화",
        "en": "A 90-day recovery journey organizes reflection through staged activities and progress tracking."
      }
    ],
    "limitations": {
      "ko": "배포 전이고, 번호 보호는 OS 수준 차단이 아닌 앱 내 개입입니다. 에뮬레이터의 AI 응답은 데모 답변이에요.",
      "en": "Not yet released. Contact protection is an in-app intervention, not an operating-system block. AI responses in the emulator are demo responses."
    }
  },
  {
    "id": "walkmate",
    "title": "워크메이트 (WALK-MATE)",
    "summary": {
      "ko": "테마별 서울 산책 코스 추천 · 3D 지도 위를 캐릭터가 실제 보행로 따라 걷는 프리뷰",
      "en": "Themed walking routes in Seoul, with a character preview that follows pedestrian paths on a 3D map."
    },
    "category": "app",
    "status": {
      "ko": "LIVE",
      "en": "LIVE"
    },
    "period": "2026.07",
    "image": "assets/walkmate.jpg",
    "links": [
      {
        "label": "LIVE ↗",
        "url": "https://hyunaeee.github.io/walk-mate/"
      },
      {
        "label": "GITHUB ↗",
        "url": "https://github.com/hyunaeee/walk-mate"
      }
    ],
    "stack": [
      "Expo SDK 55",
      "React Native 0.83",
      "MapLibre GL JS 5",
      "Higgsfield 일러스트",
      "GitHub Pages"
    ],
    "live": true,
    "problem": {
      "ko": "지도 앱은 최단 경로만 알려주지만 산책에도 취향이 있어요. 테마와 시간을 고르면 코스를 추천받고, 걷기 전에 그 길을 미리 '걸어볼' 수 있게 했습니다.",
      "en": "A walk involves personal preferences as well as directions. Users choose a theme and time, receive a suggested route, and preview the walk before setting out."
    },
    "build": [
      {
        "ko": "3D 경로 프리뷰 — MapLibre GL 기울어진 지도에서 캐릭터가 보행로 좌표를 따라 걷고 카메라가 추적 (배속 x12~x48)",
        "en": "A 3D route preview on a tilted MapLibre GL map: the camera follows a character along pedestrian-path coordinates at 12x to 48x speed."
      },
      {
        "ko": "취향 온보딩 — 테마 8종 × 시간대 선택 → 맞춤 코스, 기기 저장",
        "en": "Preference onboarding combines eight themes with time-of-day choices to suggest routes, with preferences saved on the device."
      },
      {
        "ko": "퀘스트 게임화 — 코스마다 체크포인트 4~5개, 도착 토스트·포인트·완주 모달",
        "en": "Each route has four or five checkpoints, arrival notifications, points, and a completion dialog."
      },
      {
        "ko": "동화책 디자인 — '종이 위의 산책' 컨셉, Higgsfield 일러스트 8장",
        "en": "A storybook visual concept, 'a walk on paper,' using eight Higgsfield illustrations."
      }
    ],
    "limitations": {
      "ko": "코스가 서울 8개에 한정되고, 실제 걷기 GPS 트래킹은 아직 없습니다.",
      "en": "Currently limited to eight routes in Seoul. Live GPS tracking during a walk is not implemented."
    }
  },
  {
    "id": "tableon",
    "title": "TableON",
    "summary": {
      "ko": "주문·예약·CRM과 AI 분석 흐름을 보여주는 레스토랑 관리 데모.",
      "en": "A restaurant-management demo connecting orders, reservations, CRM, and AI analytics."
    },
    "category": "web",
    "status": {
      "ko": "UI DEMO",
      "en": "UI DEMO"
    },
    "period": "2026.07",
    "image": "assets/tableon.jpg",
    "links": [
      {
        "label": "LIVE ↗",
        "url": "tableon/"
      }
    ],
    "stack": [
      "HTML/CSS/JS",
      "SVG 차트",
      "Claude API",
      "인브라우저 API 시뮬레이터",
      "GitHub Pages"
    ],
    "live": false,
    "problem": {
      "ko": "식당 사장님들이 주문·예약·고객·급여를 제각각의 도구로 관리하는 걸 보고, 올인원에 AI 경영 분석까지 얹은 구독형 SaaS를 설계했습니다.",
      "en": "Restaurant owners juggle separate tools for orders, reservations, customers and payroll. TableON puts them in one subscription with an AI business analyst on top."
    },
    "build": [
      {
        "ko": "인브라우저 시뮬레이터 — 가상 데이터 위에서 전 기능이 실제로 동작하는 데모",
        "en": "In-browser simulator — the demo runs every feature on generated data, no backend required"
      },
      {
        "ko": "RFM CRM — 자동 세그먼트(VIP·이탈 위험 단골 등), 방문 주기 기반 '다시 부를 고객' 감지",
        "en": "RFM CRM — automatic segments (VIP, at-risk regulars, sleeping customers) and 'customers to call back' detection from visit cadence"
      },
      {
        "ko": "가게별 AI — 2분 온보딩 인터뷰 + 데이터 요약으로 시스템 프롬프트 생성 → 일반론이 아닌 우리 가게 기준 답변",
        "en": "Per-store AI — an onboarding interview plus an automatic data summary compile into a store-specific system prompt, so Claude answers from this store's reality, not generalities"
      },
      {
        "ko": "운영 자동화 — 생일 쿠폰·문자 자동 발송, 월급 자동 정산, 역할 3단계 권한",
        "en": "Ops automation — birthday coupons and SMS, payroll settlement from clock-in records, 3-tier role permissions"
      }
    ],
    "limitations": {
      "ko": "데모는 새로고침 시 초기화되고, 실제 결제·문자 발송은 연동 키가 필요합니다.",
      "en": "The demo resets on refresh; real payments/SMS need integration keys."
    }
  },
  {
    "id": "dailybook",
    "title": "하루 한 장 (DAILY BOOK)",
    "summary": {
      "ko": "일기를 모아 한 권의 책으로 만드는 웹앱 · Google 로그인/게스트",
      "en": "A web app that gathers diary entries into a book, with Google sign-in and guest access."
    },
    "category": "web",
    "status": {
      "ko": "LIVE",
      "en": "LIVE"
    },
    "period": "2026.01",
    "image": "assets/dailybook.jpg",
    "links": [
      {
        "label": "LIVE ↗",
        "url": "https://daily-book-bce82.web.app/"
      },
      {
        "label": "GITHUB ↗",
        "url": "https://github.com/hyunaeee/daily-book"
      }
    ],
    "stack": [
      "React",
      "Vite",
      "Firebase Auth",
      "Firestore",
      "Firebase Hosting"
    ],
    "live": true,
    "problem": {
      "ko": "흩어져 사라지는 하루의 기록을 모아 '한 권의 책'이라는 물성으로 돌려주고 싶었어요.",
      "en": "I wanted scattered daily records to become a coherent collection, with the tangible feeling of a book."
    },
    "build": [
      {
        "ko": "기록 → 책 메타포 — 일기가 쌓이면 책 형태 뷰로 엮이는 UI",
        "en": "An entry-to-book interface assembles accumulated diary entries into a book-shaped view."
      },
      {
        "ko": "Firebase 풀스택 — Auth(Google/게스트) + Firestore + Hosting",
        "en": "A Firebase stack combining Google and guest authentication, Firestore storage, and Hosting."
      }
    ],
    "limitations": {
      "ko": "PDF·실물 인쇄 내보내기와 검색·태그가 아직 없습니다.",
      "en": "PDF or physical-print export, search, and tags are not yet implemented."
    }
  },
  {
    "id": "factory",
    "title": "Factory Studio",
    "summary": {
      "ko": "대본·워크오더·영상 생성·조립을 연결하는 로컬 제작 도구.",
      "en": "A local production tool connecting scripts, work orders, generation, and assembly."
    },
    "category": "ai",
    "status": {
      "ko": "PRIVATE / LOCAL TOOL",
      "en": "PRIVATE / LOCAL TOOL"
    },
    "period": "2026.08",
    "image": "assets/automation.jpg",
    "links": [],
    "stack": [
      "Python (표준 라이브러리 위주)",
      "ffmpeg",
      "Higgsfield API",
      "단일 파일 UI (ko/en/ja)",
      "로컬 큐 러너"
    ],
    "live": false,
    "problem": {
      "ko": "숏드라마·지식쇼츠·광고를 만들 때마다 프롬프트를 처음부터 다시 짜고 있었어요. 매체와 템플릿만 갈아 끼우면 같은 구조로 도는 '공장'을 만들면 그 반복이 사라집니다.",
      "en": "Every short drama, explainer or ad meant writing prompts from scratch again. Encode the structure once as a work order, and the medium and template become parameters instead of a rewrite."
    },
    "build": [
      {
        "ko": "워크오더 컴파일러 — 스펙 JSON → 샷그룹별 프롬프트 전문. 표준 라이브러리만 써서 단독 임포트 가능",
        "en": "Work-order compiler — a spec JSON becomes per-shot-group prompt text; standard library only, so it imports and runs standalone"
      },
      {
        "ko": "대본 생성 — 한 줄/주제에서 기승전결 아크와 관통 소품을 잡고 발화 예산을 자동으로 맞춤",
        "en": "Script generation — a one-line premise expands into a four-act arc with a recurring prop, and the dialogue budget is fitted to the shot length automatically"
      },
      {
        "ko": "병렬 생성 + 리트라이 래더 — 웨이브 단위로 생성하고, 실패하면 재제출 → 완곡화 순으로 자동 승급",
        "en": "Parallel waves with a retry ladder — shots generate in waves; a rejected shot is resubmitted, then softened, before it is allowed to fail"
      },
      {
        "ko": "재개 설계 — manifest가 job_id를 폴링 전에 기록해서 재시작해도 이어서 진행 (중복 과금 차단)",
        "en": "Idempotent resume — the manifest records each job_id before polling, so an interrupted run continues instead of paying twice"
      },
      {
        "ko": "조립·영수증 — concat + 산술 SRT + 그룹별 실측 길이와 리트라이 내역이 담긴 assembly.json",
        "en": "Assembly and receipt — concat, arithmetic SRT, and an assembly.json carrying measured per-group durations and the full retry history"
      }
    ],
    "limitations": {
      "ko": "영상 생성 단계는 외부 API 로그인·크레딧이 필요해서 공개 배포하지 않았습니다. 로컬에서 python studio/server.py 로 띄웁니다.",
      "en": "Generation needs an authenticated external API with credits, so this one is not publicly deployed. It runs locally against a queue runner."
    }
  },
  {
    "id": "realty",
    "title": "Seoul Property Analysis System",
    "summary": {
      "ko": "지도 위 실거래가 · 동네 추천 · 대출·세금 자금 계획 · 갈아타기 시나리오 · 재개발 뉴스 시그널 · 규제 모니터링",
      "en": "Transaction prices on a live map, neighbourhood search by local nickname, and a financing engine that turns cash + salary into an LTV/DSR loan ceiling, acquisition tax and the cash you actually need — plus redevelopment news signals and regulation monitoring."
    },
    "category": "web",
    "status": {
      "ko": "LIVE",
      "en": "LIVE"
    },
    "period": "2026.08",
    "image": "assets/realty.jpg",
    "links": [
      {
        "label": "LIVE ↗",
        "url": "https://real-property-checking-system.vercel.app/"
      }
    ],
    "stack": [
      "FastAPI",
      "Leaflet 지도 SPA",
      "국토부 실거래가 API",
      "카카오 지오코딩",
      "Vercel 서버리스(Python/ASGI)"
    ],
    "live": true,
    "problem": {
      "ko": "집을 알아볼 때 실거래가, 동네 평판, 대출 한도, 세금, 규제를 전부 다른 사이트에서 찾아야 했습니다. 지도 한 화면에서 '내 자금으로 여기를 살 수 있는가'까지 답이 나오게 만들었습니다.",
      "en": "Looking for a flat meant checking transaction prices, neighbourhood reputation, loan limits, tax and regulation on five different sites. This puts them on one map and answers the question that actually matters: can I buy here with what I have?"
    },
    "build": [
      {
        "ko": "매물 수집 — 아파트·연립다세대·단독다가구 실거래가 API를 유형별로 호출하고, 오피스텔·도시형생활주택은 제외 규칙으로 걸러냅니다",
        "en": "Listing pipeline — apartments, row houses and detached houses come from three separate government APIs; officetels and urban-living housing are excluded by rule and reported as a filtered count"
      },
      {
        "ko": "동네 검색 — 별칭(망리단길 등) → 법정동 이름 매칭 → OSM 지오코딩 후 최근접 법정동 스냅 순으로 해석",
        "en": "Neighbourhood search — resolves a query through local nicknames, then legal dong names, then OSM geocoding snapped to the nearest legal dong"
      },
      {
        "ko": "자금 계획 엔진 — 보유현금·연봉(부부합산)·생애최초·출산 여부로 LTV·DSR·절대한도 대출 가능액을 추정하고, 취득세 감면과 중개보수를 반영해 실제 필요 현금을 산출",
        "en": "Financing engine — cash, household salary, first-time-buyer and childbirth status produce an LTV/DSR/absolute-cap loan estimate, then acquisition-tax relief and broker fees give the real cash requirement"
      },
      {
        "ko": "역세권 계산 — 매물과 최근접 역의 하버사인 거리를 도보 67m/분으로 환산해 800m 이내를 역세권으로 표시",
        "en": "Transit proximity — haversine distance to the nearest station converted at 67 m per walking minute, flagged within 800 m"
      },
      {
        "ko": "뉴스 시그널 — 구글 뉴스 RSS를 크롤링해 호재·악재 키워드 가중치로 상승·하락 시그널을 내고, 규제 뉴스는 별도로 변경을 감지",
        "en": "News signals — Google News RSS crawled and weighted by positive/negative keywords, with regulation news monitored separately for change"
      }
    ],
    "limitations": {
      "ko": "실거래가 API가 좌표를 주지 않아 지도 마커는 단지별 근사 위치입니다. 뉴스 시그널은 기사 제목 키워드 기반 참고 지표이고 투자 자문이 아닙니다. 규제 정보는 작성 시점 기준이며, 서버리스라 지오코딩 캐시는 인스턴스 메모리에만 유지됩니다.",
      "en": "The transaction API returns no coordinates, so map markers are approximate per complex. News signals are a keyword-based reference, not investment advice, and regulation data is point-in-time. On serverless the geocoding cache lives only in instance memory."
    }
  },
  {
    "id": "studybrief",
    "title": "Daily Study Briefing",
    "summary": {
      "ko": "CS·마케팅·AI를 매일 아침 자동으로 큐레이션하는 학습 포털 · 퀴즈·마인드맵·잔디·복습",
      "en": "A learning portal that rewrites itself every morning — three concepts, AI news and papers — then holds on to them with quizzes, mind maps and a review queue built from the questions you got wrong. No backend, no external API."
    },
    "category": "web",
    "status": {
      "ko": "LIVE",
      "en": "LIVE"
    },
    "period": "2026.08",
    "image": "assets/studybrief.jpg",
    "links": [
      {
        "label": "LIVE ↗",
        "url": "https://hyunaeee.github.io/daily-study-briefing/"
      },
      {
        "label": "GITHUB ↗",
        "url": "https://github.com/hyunaeee/daily-study-briefing"
      }
    ],
    "stack": [
      "순수 정적 HTML/JS/JSON",
      "GitHub Pages",
      "Claude CLI 배치",
      "localStorage",
      "SVG"
    ],
    "live": true,
    "problem": {
      "ko": "매일 뭘 공부할지 찾는 데 시간을 다 썼어요. '오늘 볼 것'을 대신 정해주고, 본 걸 잊지 않게 붙잡아주는 개인 포털이 필요했습니다.",
      "en": "Deciding what to study was eating the time meant for studying. I wanted something that picks the day's material for me and then makes sure I do not lose it a week later."
    },
    "build": [
      {
        "ko": "무인 갱신 — 로컬 PC의 Claude CLI가 새 콘텐츠 JSON을 만들어 push → GitHub Pages 자동 재배포",
        "en": "Unattended refresh — a scheduled Claude CLI run on my own machine writes the day's JSON, pushes, and GitHub Pages redeploys itself"
      },
      {
        "ko": "학습 루프 — 딥다이브 → SVG 마인드맵 → 4문제 퀴즈(채점·해설) → 틀린 문제 자동 수집 → 복습 모드",
        "en": "Learning loop — deep dive, SVG mind map, then a four-question quiz with explanations; missed questions are collected into a review mode that drops them once answered correctly"
      },
      {
        "ko": "지속 장치 — 학습 스트릭·평균 정답률·GitHub식 잔디 20주 그래프, 전부 localStorage",
        "en": "Adherence mechanics — study streak, running accuracy and a GitHub-style 20-week contribution grid, all in localStorage"
      },
      {
        "ko": "포털 UX — 지난 날짜 전체 검색, 학습 달력, 보관함(☆ 저장), 키워드 랭킹, 해시 라우팅 딥링크",
        "en": "Portal UX — full-archive search, a study calendar, a starred library, keyword ranking, and hash routing so any concept is a deep link"
      }
    ],
    "limitations": {
      "ko": "진도가 브라우저 localStorage에만 남아서 기기를 옮기면 초기화되고, 갱신은 제 PC가 켜져 있어야 돕니다.",
      "en": "Progress lives only in browser localStorage, so it does not follow you across devices, and the refresh depends on my machine being awake."
    }
  },
  {
    "id": "universe",
    "title": "Universe — 3D Solar System",
    "summary": {
      "ko": "실제 천문 데이터로 도는 3D 태양계 · 날짜 달력·조종석 비행·138억 년 탄생 시네마",
      "en": "Pick any date between year 1 and 9999 and the planets move to where they actually were, computed from J2000 elements. Then fly it from a cockpit, or watch 13.8 billion years replay as a cinema."
    },
    "category": "play",
    "status": {
      "ko": "LIVE",
      "en": "LIVE"
    },
    "period": "2026.08",
    "image": "assets/universe.jpg",
    "links": [
      {
        "label": "LIVE ↗",
        "url": "https://universe-sample.vercel.app"
      },
      {
        "label": "GITHUB ↗",
        "url": "https://github.com/hyunaeee/universe-sample"
      }
    ],
    "stack": [
      "Three.js r128",
      "GLSL 셰이더",
      "바닐라 JS 단일 모듈",
      "WebAudio",
      "Vercel"
    ],
    "live": true,
    "problem": {
      "ko": "천문 시뮬레이터는 대개 '정확하지만 지루하거나', '예쁘지만 데이터가 없거나' 둘 중 하나였어요. 실제 궤도 계산 위를 직접 날아다닐 수 있는 우주를 만들고 싶었습니다.",
      "en": "Astronomy simulators tend to be either accurate and inert, or beautiful and empty. I wanted real orbital computation you are allowed to fly through."
    },
    "build": [
      {
        "ko": "J2000 역기점 계산 — 평균 황경 + 실측 공전 주기로 임의 날짜의 행성 배치 산출 (원 궤도 근사)",
        "en": "J2000 epoch math — mean longitude plus measured orbital periods gives the configuration for an arbitrary date (circular-orbit approximation)"
      },
      {
        "ko": "실측 물리 — 자전 주기·자전축 기울기 반영, 금성·천왕성·명왕성은 IAU 기준으로 역행 자전",
        "en": "Measured physics — rotation periods and axial tilts are real values; Venus, Uranus and Pluto spin retrograde under the IAU convention"
      },
      {
        "ko": "위성 좌표계 보정 — 1/T_rel = 1/T_moon − 1/T_planet 로 모행성 기준 실제 공전 주기 재현",
        "en": "Moon frame correction — 1/T_rel = 1/T_moon − 1/T_planet, so satellites orbit at their true period in the parent's frame"
      },
      {
        "ko": "조종석 비행 — 추력·롤·자동 항법(장애물 회피)·레이더·WebAudio 엔진음, 충돌 판정과 폭발 연출",
        "en": "Cockpit flight — thrust, roll, auto-navigation with obstacle avoidance, radar, a WebAudio engine, and collision handling that tells you what you hit"
      },
      {
        "ko": "탄생 시네마 — 빅뱅 화이트아웃부터 오늘까지 9단계, 파티클 4,500개 + 지구 텍스처 3장 크로스페이드",
        "en": "Genesis cinema — nine stages from a Big Bang whiteout to today, with 4,500 particles and three cross-faded Earth textures"
      }
    ],
    "limitations": {
      "ko": "크기·거리 비율은 교육용으로 과장돼 있고(실제 비율이면 화면에 아무것도 안 보여요), 원 궤도 근사라 실제 천체력과 수 도 차이가 납니다.",
      "en": "Sizes and distances are exaggerated for legibility (at true scale the screen is empty), and the circular-orbit approximation drifts a few degrees from a real ephemeris."
    }
  },
  {
    "id": "sajumob",
    "title": "천기연 天機緣",
    "summary": {
      "ko": "신녀 연화의 AI 사주 풀이 · 만세력·진태양시 보정·대운·신살 — 고민 맞춤 해석",
      "en": "Character-led AI saju readings with traditional calendar calculations, true-solar-time correction, fortune cycles, and symbolic influences, tailored to the user's questions."
    },
    "category": "ai",
    "status": {
      "ko": "LIVE",
      "en": "LIVE"
    },
    "period": "2026.07",
    "image": "assets/cheongiyeon.jpg",
    "links": [
      {
        "label": "LIVE ↗",
        "url": "https://saju-ai-mobile-demo.vercel.app"
      },
      {
        "label": "GITHUB ↗",
        "url": "https://github.com/hyunaeee/saju-ai-mobile"
      }
    ],
    "stack": [
      "HTML/CSS/JS (바닐라)",
      "자체 만세력·사주 엔진",
      "Claude API",
      "Vercel Functions"
    ],
    "live": true,
    "problem": {
      "ko": "사주 서비스 대부분이 생년월일만 받아 누구에게나 비슷한 결과를 줍니다. 절기·시각·태어난 지역까지 제대로 계산하는 '진짜' 사주 풀이를 만들고 싶었어요.",
      "en": "I wanted to move beyond generic birth-date readings by incorporating seasonal solar terms, birth time, and birthplace into the traditional saju calculations."
    },
    "build": [
      {
        "ko": "계산 엔진 — 절기 기준 만세력으로 연주·월주, 60갑자 일주 산출 (lunar.js·saju.js)",
        "en": "The calculation engine derives year and month pillars from solar terms and the day pillar from the 60-part cycle, using lunar.js and saju.js."
      },
      {
        "ko": "진태양시 보정 — 출생지 경도로 시간 보정, 같은 날 태어나도 결과가 달라짐",
        "en": "True-solar-time correction adjusts birth time using birthplace longitude, allowing different calculations for people born on the same date."
      },
      {
        "ko": "AI 해석 — 계산 결과 + 사용자의 고민을 Claude(Vercel 서버리스)에 넘겨 맞춤 풀이",
        "en": "Calculated results and the user's questions are sent to Claude through Vercel serverless functions for a tailored interpretation."
      },
      {
        "ko": "신녀 연화 UX — 캐릭터 몰입형 모바일 인터페이스",
        "en": "An immersive mobile interface guided by the character Yeonhwa."
      }
    ],
    "limitations": {
      "ko": "데모라 실제 결제는 없고 후기는 샘플입니다 (실서비스 모드는 결제 연동 후 전환).",
      "en": "The demo has no real payments, and reviews are samples. A live-service mode requires payment integration."
    }
  },
  {
    "id": "legal",
    "title": "Legal PDF RAG",
    "period": "2025.06–2026.07",
    "summary": {
      "ko": "법률 PDF 검색과 근거 인용을 연결한 RAG 챗봇.",
      "en": "A legal PDF chatbot with document retrieval and evidence citations."
    },
    "category": "ai",
    "status": {
      "ko": "CODE",
      "en": "CODE"
    },
    "live": false,
    "stack": [
      "Python",
      "LangChain",
      "Chroma"
    ],
    "links": [
      {
        "label": "GitHub",
        "url": "https://github.com/hyunaeee/legal-pdf-rag-chatbot"
      }
    ],
    "build": [],
    "limitations": {
      "ko": "공개 코드는 학습·제품 실험 범위입니다.",
      "en": "Public code documents a learning and product experiment."
    }
  },
  {
    "id": "higgs",
    "title": "HiggsMCP",
    "period": "2026.07",
    "summary": {
      "ko": "이미지·영상 생성과 게시 모듈을 연결하는 콘텐츠 자동화 실험.",
      "en": "A content automation experiment connecting generation and publishing modules."
    },
    "category": "ai",
    "status": {
      "ko": "CODE / EXPERIMENT",
      "en": "CODE / EXPERIMENT"
    },
    "live": false,
    "stack": [
      "Python",
      "FastAPI",
      "Docker",
      "MCP"
    ],
    "links": [
      {
        "label": "GitHub",
        "url": "https://github.com/hyunaeee/higgsMCP"
      }
    ],
    "build": [],
    "limitations": {
      "ko": "공개 scheduler의 일부 게시 호출은 미연결 상태입니다. 완전 무인 운영을 입증하지 않습니다.",
      "en": "Some scheduler publishing calls are not connected. Fully unattended operation is not established."
    }
  }
]);
