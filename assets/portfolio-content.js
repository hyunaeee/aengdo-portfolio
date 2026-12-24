/* Single source for the generated website and browser PDF. Run node scripts/build-portfolio.cjs after editing. */
(function (root, factory) {
  const data = factory(typeof module === 'object' && module.exports ? require('./portfolio-archive.js') : root.HYUNAE_ARCHIVE || []);
  if (typeof module === 'object' && module.exports) module.exports = data;
  else root.HYUNAE_PORTFOLIO = data;
})(typeof globalThis !== 'undefined' ? globalThis : this, function (archive) {
  'use strict';
  const L = (ko, en) => ({ ko, en });
  const repo = 'https://github.com/hyunaeee/aengdo-portfolio';
  const origin = 'https://aengdo.vercel.app/';
  const link = (ko, en, url, kind = 'source') => ({ label: L(ko, en), url, kind });
  const data = {
    updatedAt: '2026-10-13',
    history: typeof module === 'object' && module.exports ? require('./portfolio-history.js') : globalThis.HYUNAE_HISTORY || [],
    person: {
      name: 'Hyunae Park', email: 'hyunaeee@gmail.com', github: 'https://github.com/hyunaeee',
      role: L('Forward Deployed Engineer', 'Forward Deployed Engineer'), roleShort: 'FDE',
      headline: L('Hyunae Park · Forward Deployed Engineer', 'Hyunae Park · Forward Deployed Engineer'),
      intro: L('RAG · AI 에이전트 · MLOps', 'RAG · AI agents · MLOps'),
      location: L('대한민국 · 한국어 / 영어', 'South Korea · Korean / English')
    },
    projects: [
      {
        id: 'med-rag', number: '01', title: 'MED-RAG', nextCase: 'meeting',
        summary: L('고려대학교 안암병원 유방암 진료 교수의 개인 PC에서 사용하는 진료 보조 RAG. 2025년 10월 설치 이후 진료·필요 시 사용되며 원격 업데이트를 이어가고 있습니다.', 'A local RAG assistant used on the personal computer of a professor treating breast cancer at Korea University Anam Hospital. Installed in October 2025, it is used during clinical work and as needed, with ongoing remote updates.'),
        status: L('개인 PC에서 사용 중 · 원격 유지보수', 'In use on a personal PC · remote maintenance'),
        role: L('RAG 구현 · 설치·원격 유지보수 · 공개 평가·튜닝', 'RAG implementation · installation and remote maintenance · public evaluation and tuning'),
        period: '2025.10–',
        stack: ['Python', 'Ollama', 'Chroma', 'Vertex AI / ADK', 'QLoRA'],
        image: { src: 'assets/medrag.jpg', alt: L('합성 예시로 재현한 MED-RAG 화면: 답변 옆에서 검색 근거를 확인', 'MED-RAG UI demo with synthetic examples and visible retrieved evidence') },
        imageCaption: L('공개 UI 데모 · 예시 답변은 사전 구성된 합성 데이터입니다.', 'Public UI demo · responses are preconfigured synthetic examples.'),
        metrics: [
          { value: '23 / 24', label: L('정답 문서 검색', 'Gold-source retrieval'), note: L('39개 합성 문서 · 184개 청크', '39 synthetic documents · 184 chunks') },
          { value: '20 / 24', label: L('근거를 확인한 답변 평가 통과', 'Evidence-aware answer evaluation'), note: L('Gemini 2.5 Pro judge · 2026.07.29', 'Gemini 2.5 Pro judge · Jul 29, 2026') },
          { value: 'RTX 5090', label: L('초기 로컬 실행 환경', 'Initial local run'), note: L('초기 실행 기록 · 교수 개인 PC 사양과 구분', 'Initial run record · distinct from the professor’s PC specifications') }
        ],
        links: [
          link('평가 보고서', 'Evaluation report', repo + '/blob/main/med-rag-vertex/eval/report.md'),
          link('공개 코드', 'Public code', repo + '/tree/main/med-rag-vertex', 'code'),
          link('UI 데모', 'UI demo', origin + 'med-rag/', 'demo'),
          link('QLoRA 실험', 'QLoRA experiment', repo + '/tree/main/med-rag-tune'),
          link('Serving Lab 실행 기록', 'Serving Lab evidence', origin + 'work/serving-lab/', 'demo')
        ],
        decisions: [
          { title: L('개인 PC에서 실행하고 원격으로 유지보수', 'Local execution with remote maintenance'), body: L('Gemma 3 27B와 Ollama 기반 로컬 추론을 구성해 교수 개인 PC에 설치했습니다. 설치 이후에도 원격 업데이트를 담당하고 있습니다. 초기 RTX 5090 실행 기록은 교수 PC의 하드웨어 사양과 구분합니다.', 'The local Gemma 3 27B and Ollama system was installed on the professor’s personal PC, with remote updates after installation. The initial RTX 5090 run is separate from the hardware specification of that PC.') },
          { title: L('평가자에게 근거를 함께 전달하기', 'Give the judge the evidence'), body: L('질문과 답변만 평가하면 그럴듯한 설명이 높은 점수를 받았습니다. 검색된 문서를 함께 전달해 실제 근거성을 검사했습니다.', 'A judge that only sees a question and answer can reward plausibility. Passing the retrieved documents made grounding testable.') },
          { title: L('튜닝보다 나은 선택을 인정하기', 'Choose the stronger baseline'), body: L('QLoRA는 위조 인용을 줄였지만 과잉 거부를 늘렸습니다. 라벨을 고쳐도 기본 모델이 전반적인 judge 점수에서 앞서, 기본 모델과 엄격한 프롬프트를 권장했습니다.', 'QLoRA reduced fabricated quotes but increased over-refusal. Even after label repair, the base model led on overall judge scores, supporting a base-model-and-strict-prompt recommendation.') }
        ],
        sections: [
          { id: 'context', eyebrow: '01 / INSTALLATION & USE', title: L('설치와 현재 사용', 'Installation and current use'), body: [L('2025년 10월, 고려대학교 안암병원에서 유방암 진료를 담당하는 교수의 개인 PC에 설치했습니다. 교수는 진료 중이나 필요할 때 사용하고 있으며, 설치 이후에도 제가 원격으로 중간중간 업데이트하고 있습니다.', 'In October 2025, I installed the system on the personal computer of a professor treating breast cancer at Korea University Anam Hospital. The professor uses it during clinical work and as needed, and I continue to provide remote updates.'), L('증례와 가이드라인을 검색하고 답변의 근거 문서를 확인하는 구조입니다. 납품판 코드와 자료는 비공개이며, 공개한 성능 수치는 별도로 만든 Vertex 포트와 합성 데이터 실험의 결과입니다.', 'The system retrieves cases and guidelines and exposes the sources behind answers. The delivered code and material remain private; published performance metrics come from a separate Vertex port and synthetic-data experiments.')] },
          { id: 'delivery-scope', eyebrow: '02 / USE & EXPERIMENTS', title: L('개인 PC 운영과 공개 실험', 'Personal-PC use and public experiments'), body: [L('현재 사용·지원 현황은 2026.09.15 프로젝트 담당자가 제공한 내용입니다. 설치 범위는 교수 개인 PC이며, 원격 업데이트로 사용을 지원합니다. 공개 실험에서는 검색·답변 품질과 튜닝 선택을 별도로 검증했습니다.', 'Current use and support are reported by the project owner as of Sep 15, 2026. The installation is scoped to the professor’s personal PC, supported through remote updates. Separate public experiments evaluate retrieval, answer quality, and tuning choices.')], table: { headers: [L('단계', 'Stage'), L('환경', 'Environment'), L('사용·지원 또는 검증 범위', 'Use, support, or evaluation scope')], rows: [
            [L('설치 · 2025.10', 'Installed · Oct 2025'), L('교수 개인 PC · 로컬 추론', 'Professor’s personal PC · local inference'), L('진료 중·필요 시 사용 · 이후 원격 업데이트', 'Used during clinical work and as needed · remote updates since installation')],
            [L('공개 RAG 평가', 'Public RAG evaluation'), 'Vertex AI / ADK · Gemini 2.5 Flash', L('합성 문서 39개 · 질문 24개 · 코드와 평가 보고서', '39 synthetic documents · 24 questions · code and evaluation report')],
            [L('튜닝 비교', 'Fine-tuning comparison'), 'Qwen2.5-7B · QLoRA · RTX 4090', L('학습 154개 · 검증 30개 · Base / v1 / v2 비교', '154 training examples · 30 validation cases · Base / v1 / v2 comparison')]
          ] } },
          { id: 'architecture', eyebrow: '03 / SYSTEM', title: L('시스템 구조', 'Architecture'), body: [L('증례를 먼저 찾고 가이드라인으로 보완합니다. 같은 나이와 성별만으로 같은 증례라고 판단하지 않도록 조건을 두고, 근거가 약할 때 불확실성을 드러내게 했습니다. 공개 Vertex 포트에서는 검색·초안과 검토를 두 단계 에이전트로 구성했습니다.', 'Cases are retrieved first, then supported by guidelines. The system checks clinical similarity beyond age and sex and surfaces uncertainty when evidence is insufficient. The public Vertex port uses a two-stage research-and-review agent.')], diagram: [
            { label: L('질문', 'Question'), detail: L('증례 · 필요한 근거', 'Case and evidence needs') },
            { label: L('검색', 'Retrieve'), detail: L('Chroma · 증례 / 가이드라인', 'Chroma · cases / guidelines') },
            { label: L('초안', 'Research'), detail: L('근거를 포함한 답변', 'Draft with source evidence') },
            { label: L('검토', 'Review'), detail: L('근거 · 불확실성 확인', 'Grounding and uncertainty') }
          ] },
          { id: 'evaluation', eyebrow: '04 / EVIDENCE', title: L('평가 결과', 'Evaluation'), body: [L('기존 평가자는 실제 검색 문서를 보지 못했습니다. 문서를 전달한 뒤 답변 평가가 24/24에서 20/24로 바뀌었고, 존재하지 않는 인용과 근거 없는 설명을 발견했습니다.', 'The original judge never saw the retrieved documents. Including them changed the answer pass rate from 24/24 to 20/24 and exposed invented quotations and unsupported claims.'), L('검색 성공과 답변 품질을 나눠 평가했습니다. 정답 문서를 찾는 것만으로 근거 있는 답변이 보장되지는 않았습니다.', 'Retrieval and answer quality are measured separately: finding the right document did not guarantee a grounded answer.')], table: { headers: [L('검증 항목', 'Measure'), L('결과', 'Result'), L('조건', 'Conditions')], rows: [
            [L('정답 문서 검색', 'Gold document retrieved'), '23/24', L('파일명 기준 객관 평가', 'Objective source-filename check')],
            [L('답변 평가 통과', 'Answer evaluation pass'), '20/24', L('검색 문서를 보는 LLM judge', 'Evidence-aware LLM judge')],
            [L('근거성', 'Groundedness'), '4.42 / 5', L('24개 합성 질문', '24 synthetic questions')],
            [L('응답 시간 p50 / p95', 'Latency p50 / p95'), '35.98s / 52.99s', L('2단계 에이전트 전체 · n=24', 'Whole two-stage agent · n=24')],
            [L('요청당 비용', 'Cost per request'), '$0.006542', L('생성 + 임베딩 추정 · judge 제외', 'Generation + estimated embedding · excludes judge')]
          ] } },
          { id: 'failure-evidence', eyebrow: '05 / FAILURE ANALYSIS', title: L('정답 문서를 찾고도 실패한 답변', 'A retrieved source does not guarantee a grounded answer'), body: [L('q14는 정답 문서를 찾았지만, 평가에 제공된 근거에 없는 인용문으로 실패 판정을 받았습니다. 평가 보고서에서 실패한 q06·q14·q22·q23은 모두 정답 문서를 검색한 사례였습니다. 검색 recall만 보고 통과시키면 이 오류를 놓칩니다.', 'In q14, the correct source was retrieved, but the judge failed a quotation absent from the evidence it was given. All four failed cases, q06, q14, q22, and q23, retrieved a gold document. A retrieval-recall gate alone would miss these errors.'), L('반대로 q08은 정답 문서를 찾지 못했지만 적절한 답변 유보로 judge 평가를 통과했습니다. 검색 누락, 잘못된 근거 주장, 적절한 유보를 서로 다른 결과로 기록해야 한다는 판단으로 이어졌습니다.', 'Conversely, q08 missed the gold source but passed the judge through appropriate abstention. Retrieval misses, unsupported claims, and appropriate abstention therefore need separate outcomes.')], diagram: [
            { label: L('검색 검사', 'Retrieval check'), detail: L('정답 파일명과 대조', 'Compare gold source filenames') },
            { label: L('근거 전달', 'Evidence to judge'), detail: L('검색 문서 텍스트 포함', 'Include retrieved document text') },
            { label: L('답변 검사', 'Answer check'), detail: L('주장 · 인용 · 유보 구분', 'Claims · quotes · abstention') },
            { label: L('실패 분석', 'Inspect failures'), detail: L('문항별 판정 사유 확인', 'Read per-case reasons') }
          ], links: [link('문항별 평가 보고서', 'Per-case evaluation report', repo + '/blob/main/med-rag-vertex/eval/report.md'), link('평가 구현', 'Evaluation code', repo + '/blob/main/med-rag-vertex/eval/run_eval.py', 'code')] },
          { id: 'iteration', eyebrow: '06 / ITERATION', title: L('QLoRA 실험과 모델 선택', 'QLoRA experiments and model selection'), body: [L('Qwen2.5-7B를 154개 예제로 QLoRA 학습했습니다. 위조 인용은 2건에서 0건으로 줄었지만, 답할 수 있는 질문까지 거부하는 문제가 생겼습니다.', 'QLoRA training on 154 examples reduced fabricated quotes from two to zero, but the Qwen2.5-7B model began refusing answerable questions.'), L('거부 예제 37개 중 8개(약 22%)에 잘못된 라벨이 있었습니다. 이를 수정한 v2에서 근거성과 유용성이 회복됐지만 기본 모델은 넘지 못했습니다. 22%의 분모는 전체 학습셋이 아닌 거부 예제입니다.', 'Eight of 37 abstention examples (about 22%) were mislabeled. Repairing them improved v2, but it still trailed the base model. The 22% denominator is the abstention subset, not the full training set.'), L('이 비교에서는 기본 모델에 엄격한 프롬프트와 검토 단계를 결합하는 구성을 권장했습니다. 공개 실험의 모델 선택 결론이며 병원 납품판의 모델을 교체했다는 의미는 아닙니다.', 'This comparison supports recommending the base model with a strict prompt and review stage. It is a public-experiment recommendation, not evidence that the hospital delivery changed models.')], table: { headers: [L('모델', 'Model'), L('위조 인용', 'Fabricated quotes'), L('근거성 / 유용성', 'Grounding / helpfulness')], rows: [['Base', '2', '4.80 / 4.63'], ['QLoRA v1', '0', '4.40 / 4.13'], ['QLoRA v2', '0', '4.63 / 4.30']] }, bullets: [L('같은 30개 검증 문항을 Base·v1·v2 비교에 재사용했습니다. 반복 개선 후 처음 보는 최종 테스트셋 성적은 아닙니다.', 'The same 30 validation cases were reused for Base, v1, and v2. These are not results on an untouched final test set after iteration.'), L('초기 RTX 5090 로컬 실행과 QLoRA 기록의 RTX 4090 학습은 서로 다른 실험입니다.', 'Initial local inference on RTX 5090 and recorded QLoRA training on RTX 4090 are separate experiments.')] },
          { id: 'operations', eyebrow: '07 / SERVING LAB', title: L('MED-RAG Serving Lab', 'MED-RAG Serving Lab'), body: [L('품질 gate, 모델·데이터 버전 고정, 스트리밍 지연 측정과 수동 롤백 절차를 공개 코드로 구현했습니다. CPU 테스트 31개와 실제 로컬 HTTP 시나리오 계약 14개를 확인했습니다. 정상 fixture 통과, 결함 후보 및 변조된 요약의 release 차단을 실행 기록 탐색 페이지에서 확인할 수 있습니다.', 'Public code implements quality gates, pinned model and data versions, streaming latency measurement, and manual rollback procedures. Thirty-one CPU tests and 14 real-loopback rehearsal contracts pass. The evidence explorer shows a good fixture passing and defective candidates and edited summaries blocked before release preparation.'), L('GPU 성능과 복구 시간은 아직 측정하지 않았습니다. 현재 운영 중인 RTX 4090 회의 서비스와 분리된 환경에서 측정한 뒤 결과를 추가합니다.', 'GPU performance and recovery time have not yet been measured. Results will be added after testing in an environment separated from the active RTX 4090 meeting service.')], diagram: [
            { label: L('버전 기록', 'Version'), detail: L('코드 · 모델 · 데이터', 'Code · model · data') },
            { label: L('품질 확인', 'Evaluate'), detail: L('인용 오류 · 과잉 거부', 'Citation errors · over-refusal') },
            { label: L('서빙', 'Serve'), detail: L('지연 · 큐 · GPU', 'Latency · queues · GPU') },
            { label: L('복구', 'Recover'), detail: L('이전 artifact', 'Previous artifact') }
          ] }
        ],
        limitations: [L('실제 사용 범위는 교수 개인 PC입니다. 사용 횟수·시간 절감·임상 효과의 수치는 제시하지 않으며, 공개 합성 실험 점수는 이 운영 성과를 나타내지 않습니다.', 'Actual use is scoped to the professor’s personal PC. Usage counts, time savings, and clinical outcomes are not reported; public synthetic scores do not represent those operating outcomes.'), L('평가자에게 전달하는 문서는 파일별 앞 2,200자로 제한됩니다. LLM judge 점수는 전문가 검토와 독립적인 최종 테스트를 대신하지 않습니다.', 'Evidence sent to the judge is limited to the first 2,200 characters per document. LLM-judge scores do not replace expert review or an independent final test.'), L('MED-RAG 모델 서빙의 처리량·장애 복구 실측은 별도 실험 과제로 남아 있습니다.', 'MED-RAG model-serving throughput and incident recovery remain separate measurement tasks.')]
      },
      {
        id: 'terracotta', number: '02', title: 'Terracotta',
        summary: L('모델 선택부터 도구 승인, 비용 기록, 셀프호스팅까지 연결한 개인 AI 작업실. 사용자가 무엇이 실행되는지 알 수 있는 제품을 만들었습니다.', 'A personal AI workspace connecting model selection, tool approval, cost accounting, and self-hosting, with visible control over what gets executed.'),
        status: L('공개 코드 · 셀프호스팅 프로토타입', 'Public code · self-hosted prototype'),
        role: L('제품 기획 · UI · 에이전트/API · 배포 구성', 'Product design · UI · agent/API implementation · deployment'), period: '2026.07–',
        stack: ['TypeScript', 'React / Next.js', 'Cloudflare Workers', 'D1', 'MCP', 'Docker'],
        image: { src: 'assets/terracotta.jpg', alt: L('Terracotta 작업실: 대화, 모델 선택, 개인 가든', 'Terracotta workspace with chat, model selection, and a personal garden') },
        imageCaption: L('제품 화면 · 모델 호출에는 공급사 API 연결이 필요합니다.', 'Product interface · model calls require provider API access.'),
        metrics: [
          { value: 'MCP', label: L('에이전트 경로의 쓰기 승인', 'Write approval in the agent path'), note: L('도구 · 인자 · 만료 조건 표시', 'Tool, arguments, and expiry are visible') },
          { value: 'GHCR', label: L('컨테이너 이미지 발행', 'Container image publishing'), note: L('GitHub Actions 실행 기록 공개', 'Public GitHub Actions run history') },
          { value: 'D1', label: L('데이터 보존과 상태 확인', 'Persistence and health checks'), note: L('로컬 볼륨 · 백업 절차', 'Local volume · backup procedure') }
        ],
        links: [link('공개 코드', 'Source code', 'https://github.com/hyunaeee/terracotta', 'code'), link('셀프호스팅 가이드', 'Self-hosting guide', 'https://github.com/hyunaeee/terracotta/blob/main/SELF_HOSTING.md'), link('배포 기록', 'Build history', 'https://github.com/hyunaeee/terracotta/actions')],
        decisions: [
          { title: L('쓰는 행동에는 명시적 승인', 'Explicit approval for writes'), body: L('에이전트 루프에서 쓰기 도구로 분류한 호출은 실행 전 서비스·인자를 표시하고 승인을 기다립니다. 승인 상태와 실행 흔적을 남깁니다. 모든 API 진입점에서 동일한 승인 정책이 강제되는지와 동시 승인 시 중복 실행 여부는 추가 검증 항목입니다.', 'The agent loop shows the service and arguments and waits for approval for calls classified as write tools. Approval state and traces are stored. Uniform enforcement across all API entry points and duplicate execution under concurrent approval require further validation.') },
          { title: L('제품 상태를 컨테이너 수명과 분리', 'Keep state beyond a container'), body: L('사용량, 설정, 승인 기록과 암호화 키를 영속 볼륨에 보관하고 앱과 데이터베이스를 함께 검사합니다.', 'Usage, settings, approval records, and encryption keys persist in a volume. Health checks inspect both the application and database.') },
          { title: L('측정하지 않은 품질 주장은 철회', 'Remove an unmeasured quality claim'), body: L('정책 시뮬레이션의 직접 정의한 품질 상수를 모델 성능으로 볼 수 없어 품질 증가 주장을 제거했습니다. 비용도 비교 기준에 따라 해석합니다.', 'Hand-defined quality constants in a policy simulation cannot establish model quality. That claim was removed, and cost comparisons retain their baseline conditions.') }
        ],
        sections: [
          { id: 'context', eyebrow: L('01 / PRODUCT', '01 / PRODUCT'), title: L('프로젝트 개요', 'Overview'), body: [L('사용자가 여러 AI 창을 오가며 맥락과 비용을 따로 관리하는 문제에서 시작했습니다. 모델 선호, 연결된 도구, 작업 기록을 한 화면과 하나의 데이터 흐름으로 연결했습니다.', 'The product starts with the friction of switching AI tools while tracking context and cost separately. Model preferences, connected tools, and work history share a single flow.')] },
          { id: 'architecture', eyebrow: L('02 / SYSTEM', '02 / SYSTEM'), title: L('시스템 구조', 'Architecture'), diagram: [
            { label: L('라우터', 'Router'), detail: L('과제 · 모델 선호', 'Task and model preference') },
            { label: L('도구 루프', 'Tool loop'), detail: L('MCP · 승인 대기', 'MCP · pending approvals') },
            { label: L('교차 검토', 'Review'), detail: L('다른 공급사 모델', 'A second provider') },
            { label: L('원장', 'Ledger'), detail: L('사용량 · 실행 trace', 'Usage and execution traces') }
          ], body: [L('공급사의 모델 목록과 가격 정보, 실제 실행 사용량을 구분합니다. 모델 목록을 갱신하는 기능은 학습 artifact를 승격하는 모델 registry와 다른 역할입니다.', 'Provider model catalogs, price data, and execution usage are kept conceptually separate. Catalog refresh is distinct from a registry that promotes trained model artifacts.')] },
          { id: 'delivery', eyebrow: L('03 / DELIVERY', '03 / DELIVERY'), title: L('배포와 검증', 'Deployment and validation'), body: [L('Docker 이미지와 Compose 구성, DB healthcheck, 데이터 백업·업데이트 절차를 제공합니다. 컨테이너 이미지는 GitHub Actions에서 GHCR로 발행하며 실행 기록을 공개합니다.', 'Docker and Compose configuration, database health checks, backup instructions, and update procedures are published. GitHub Actions builds container images for GHCR with public run records.'), L('셀프호스트판은 개인용 프로토타입입니다. 공개 인터넷에서의 다중 사용자 운영과 고가용성을 입증하는 배포는 아닙니다.', 'The self-hosted edition is a personal prototype. It does not establish multi-user internet operation or high availability.')], bullets: [L('이미지 버전과 영속 데이터의 역할을 분리해 업데이트와 복원을 설명합니다.', 'Image versions and persistent state have separate update and recovery procedures.'), L('공개 main의 이미지 발행과 별도로 승인 동시성·MCP 실행 경계를 보강한 변경을 준비했습니다. 이 변경의 로컬 빌드와 17개 테스트, 타입검사를 통과했으며 실제 Cloudflare D1 분산 환경은 별도 검증 범위입니다.', 'Separately from image publishing on public main, an approval concurrency and MCP boundary change passes a local build, 17 tests, and type checking. Distributed Cloudflare D1 verification is a separate scope.')] },
          { id: 'evaluation', eyebrow: L('04 / TRADE-OFF', '04 / TRADE-OFF'), title: L('평가 결과', 'Evaluation'), body: [L('24개 태스크의 오프라인 정책 벤치마크에서 높은 가격의 단일 모델과 비교하면 비용이 낮아졌지만, 저가 모델 고정 정책보다 비쌌습니다. 라이브 API 호출로 측정한 절감률이 아닙니다.', 'An offline policy benchmark of 24 tasks estimated lower cost against a high-price single-model baseline, but higher cost against a low-price fixed model. This is not measured savings from live API traffic.'), L('품질 축은 직접 정의한 상수에 의존해 공개 성과에서 제외했습니다. 다음 검증은 실제 분류 결과, 사용자 과제 성공률과 비용을 함께 비교하는 일입니다.', 'The quality axis depended on hand-defined constants and was excluded from performance claims. The next evaluation compares real classification, task success, and cost together.')] }
        ],
        limitations: [L('실제 모델 응답에는 공급사 API가 필요합니다. 현재 구독·크레딧 UX는 프로토타입입니다.', 'Real model responses require provider APIs. Subscription and credit UX remain prototypes.'), L('컨테이너 발행 이력은 서비스 가용성이나 대규모 모델 서빙 성과와 다릅니다.', 'Container publication history is distinct from service availability or large-scale model serving.')]
      },
      {
        id: 'meeting', number: '03', title: 'Meeting Assistant', nextCase: 'med-rag',
        summary: L('약 32명 규모 회사의 교육사업본부·개발사업본부에서 사용하는 회의 어시스턴트. 기획부터 개발·배포·운영·유지보수까지 담당하며 RTX 4090 서버에서 운영합니다.', 'A meeting assistant used by the education and development departments of a company of approximately 32 people. I own planning, development, deployment, operations, and maintenance on an RTX 4090 server.'),
        status: L('사내 운영 · 공개 UI 데모', 'Internal operation · public UI demo'),
        role: L('단독 담당 · 기획 / 개발 / 배포 / 운영 / 유지보수', 'Sole owner · planning / development / deployment / operations / maintenance'), period: '2026.06–',
        stack: ['Python', 'faster-whisper', 'pyannote', 'Claude API', 'Docker', 'Google SSO'],
        image: { src: 'assets/meeting.jpg', alt: L('회의 어시스턴트의 녹음 설정과 마이크 테스트 UI 데모', 'Meeting Assistant UI demo showing meeting setup and microphone testing') },
        imageCaption: L('공개 UI 데모 · 샘플 데이터로 흐름을 체험합니다.', 'Public UI demo · explore the workflow with sample data.'),
        metrics: [
          { value: '54', label: L('누적 회의 건수', 'Total meetings'), note: L('2026.11.05 기준', 'As of Nov 5, 2026') },
          { value: '1,852 min', label: L('53건의 녹음 시간 합계', 'Total audio duration for 53 recordings'), note: L('회의 1건은 소요시간 미기록', 'One meeting has no recorded duration') },
          { value: 'RTX 4090', label: L('현재 운영 환경', 'Current deployment'), note: L('사내 서비스 · 단독 운영·유지보수', 'Internal service · sole operations and maintenance owner') }
        ],
        links: [link('UI 데모', 'UI demo', origin + 'meeting/', 'demo')],
        decisions: [
          { title: L('요청 수명과 작업 수명 분리', 'Separate requests from jobs'), body: L('긴 GPU 처리는 서버 작업으로 유지하고 화면은 작업 ID로 진행 상황을 조회합니다. 업로드 시작 응답이 유실된 경우에는 조건에 맞는 기존 작업을 찾아 연결합니다.', 'Long GPU processing lives in a server job while the UI polls its ID. If the upload response is lost, the client looks for a matching existing job and reconnects.') },
          { title: L('완성되지 않아도 남길 수 있는 결과 보존', 'Preserve useful partial results'), body: L('화자 분리 실패 시 화자 없는 전사로 이어가고, 요약 실패 시 전사본을 보존합니다. 생성된 회의록과 Notion 전달 오류도 각각 기록합니다.', 'Diarization failure can fall back to a transcript without speaker labels; summarization failure preserves the transcript. Generated minutes and Notion delivery errors are recorded separately.') },
          { title: L('복구 가능성과 성공률 구분', 'Distinguish recovery paths from success rates'), body: L('재연결·재처리 경로가 있다는 사실과 실제 복구 성공률은 다릅니다. 완료 상태만 세면 요약·외부 저장 실패가 누락될 수 있어 단계별 결과를 함께 봐야 합니다.', 'Implemented reconnection and retry paths do not establish a recovery success rate. A done status can coexist with summary or external-storage failure, so stage outcomes must be counted separately.') }
        ],
        sections: [
          { id: 'context', eyebrow: '01 / WORKFLOW', title: L('사용 맥락과 구현 범위', 'Workflow and implementation'), body: [L('CLI 도구를 사내 직원이 브라우저에서 사용하는 웹 UI와 Docker 서비스로 확장했습니다. 녹음 이후 전사, 발언자 구분, 회의록 작성, Notion 저장과 메일 전달까지 연결한 프로젝트입니다.', 'A CLI tool became a web interface and Docker service for internal staff, connecting recording, transcription, speaker attribution, minutes, Notion storage, and email delivery.'), L('기획부터 음성 처리 파이프라인과 웹 UI 개발, 로그인·권한 구성, 배포, 운영·유지보수까지 단독으로 담당했습니다. 교육사업본부·개발사업본부 사용자의 요청을 받아 오류 대응 화면, 녹음 파일 백업, 안드로이드 웹앱을 추가했습니다.', 'I am the sole owner across planning, the speech pipeline and web UI, sign-in and access boundaries, deployment, operations, and maintenance. Requests from education and development staff led to an error-management UI, recording backups, and an Android web app.')] },
          { id: 'usage-evidence', eyebrow: '02 / USAGE · 2026.08–11', title: L('회의 건수와 녹음 시간', 'Meeting count and recording duration'), body: [L('2026년 11월 5일 기준 누적 회의는 54건이며, 53건의 녹음은 총 1,852분입니다. 10월 27일 회의 1건은 소요시간이 기록되지 않아 회의 건수에만 포함했습니다.', 'As of November 5, 2026, the service logged 54 meetings. The 53 recordings with a known duration total 1,852 minutes. One October 27 meeting had no duration and is included only in the meeting count.')], table: { headers: [L('집계 구간', 'Reporting period'), L('회의 건수', 'Meetings'), L('시간 기록 건수', 'With duration'), L('녹음 시간 합계', 'Audio duration')], rows: [
            ['2026.08', '10', '10', L('363분', '363 min')],
            [L('2026.09 · 9월 15일 집계까지', 'Sep 2026 through the Sep 15 tally'), '22', '22', L('470분', '470 min')],
            [L('9월 15일 집계 후 11월 5일까지 추가된 기록', 'Additional records through Nov 5'), '22', '21', L('1,019분', '1,019 min')],
            [L('누적', 'Total'), '54', '53', L('1,852분', '1,852 min')]
          ] } },
          { id: 'user-feedback', eyebrow: '03 / USER REQUESTS', title: L('사용자 요청으로 바꾼 기능', 'Changes driven by user requests'), body: [L('오류가 나면 운영 담당자인 제가 바로 상태를 파악하고 처리할 수 있도록 로그·완료·실패 기록과 재시도를 UI에 모았습니다. 녹음 보관과 쉬운 모바일 사용 요청도 각각 백업 기능과 안드로이드 웹앱에 반영했습니다.', 'As the operations owner, I brought logs, completed and failed jobs, and retry actions into the UI so I can investigate failures and respond. Requests to retain recordings and simplify mobile use led to backups and an Android web app.')], table: { headers: [L('요청·운영 필요', 'Request or operational need'), L('반영한 변경', 'Delivered change')], rows: [
            [L('오류 위치를 확인하고 바로 대응', 'Locate failures and respond'), L('로그와 완료·실패 기록 조회, UI에서 재처리', 'Inspect logs and completed/failed records; retry from the UI')],
            [L('녹음 파일을 따로 보관', 'Keep a separate recording copy'), L('녹음 파일 백업 기능', 'Recording-file backup')],
            [L('고령 사용자도 쉽게 모바일 녹음', 'Make mobile recording easier for older users'), L('안드로이드 웹앱과 간단한 녹음 흐름', 'Android web app with a simplified recording flow')]
          ] }, bullets: [L('운영 담당자가 제공한 요청 요약과 구현 내용입니다. 사용자 발언의 직접 인용이나 만족도 평가로 제시하지 않습니다.', 'These are request summaries and implementation details supplied by the project owner, not verbatim user quotations or satisfaction measurements.')] },
          { id: 'architecture', eyebrow: '04 / SYSTEM', title: L('시스템 구조', 'Architecture'), diagram: [
            { label: L('음성', 'Audio'), detail: 'faster-whisper' },
            { label: L('화자 분리', 'Diarize'), detail: 'pyannote · RTX 4090' },
            { label: L('회의록', 'Minutes'), detail: 'Claude · structured JSON' },
            { label: L('저장·전달', 'Deliver'), detail: 'Notion · SMTP' }
          ], body: [L('RTX 4090에서 faster-whisper와 pyannote를 실행합니다. 전사·화자 분리 구간은 한 번에 하나씩 처리하고, 대기 중인 작업은 queued 상태로 표시합니다. 전사 텍스트는 외부 Claude API로 보내 구조화한 회의록을 생성합니다.', 'An RTX 4090 runs faster-whisper and pyannote. Transcription and diarization are serialized, with waiting jobs marked queued. Transcript text is sent to the external Claude API to generate structured minutes.'), L('음성 처리 전체를 하나의 HTTP 응답으로 기다리지 않고 작업 ID를 먼저 반환합니다. 화면은 짧은 상태 조회를 반복하므로, 긴 추론 작업의 수명을 프록시 요청 제한과 분리할 수 있습니다.', 'The server returns a job ID instead of holding an HTTP response for the full audio pipeline. Short status polls separate long inference jobs from proxy request limits.')] },
          { id: 'reconnection', eyebrow: '05 / CHANGE · 2026.09', title: L('업로드 응답이 끊겼을 때', 'When the upload response is lost'), body: [L('서버에는 작업이 생성됐는데 시작 응답이 HTML 오류로 돌아오면, 화면에서 JSON 해석 오류가 나고 사용자는 업로드 실패로 받아들일 수 있습니다. 이 경우 새로 업로드하기 전에 본인의 진행 중 작업을 찾아 연결하도록 변경했습니다.', 'A job can be created on the server while its start response arrives as an HTML error. A JSON parsing error then makes the upload appear to have failed. The client now looks for an existing in-progress job before asking the user to upload again.')], diagram: [
            { label: L('응답 확인', 'Inspect response'), detail: L('HTML / 5xx 감지', 'Detect HTML / 5xx') },
            { label: L('작업 조회', 'Find job'), detail: L('본인의 진행 중 작업', 'Own in-progress jobs') },
            { label: L('조건 비교', 'Match context'), detail: L('시각 · 부서 · 등록자 · 길이', 'Time · department · sender · duration') },
            { label: L('다시 연결', 'Reconnect'), detail: L('기존 작업 ID로 상태 조회', 'Poll the existing job ID') }
          ], bullets: [L('서버와 클라이언트의 시각 차이를 보정하고 여러 조건이 일치하는 경우에만 연결합니다. 조건 기반 재연결이며 중복 실행을 완전히 막는 idempotency 보장은 아닙니다.', 'Matching compensates for server/client clock differences and requires several conditions. This is heuristic reconnection, not an idempotency guarantee.'), L('2026.09.11 변경 기록과 구현에서 확인한 동작입니다. 실제 재연결 성공률이나 중복 감소율은 아직 집계하지 않았습니다.', 'The behavior is documented in the Sep 11, 2026 change and implementation. Reconnection success and duplicate reduction have not been aggregated.')] },
          { id: 'recovery', eyebrow: '06 / FAILURE HANDLING', title: L('단계별 실패와 결과 보존', 'Failures and retained results'), table: { headers: [L('상황', 'Failure'), L('구현한 처리', 'Implemented behavior')], rows: [
            [L('화자 분리 실패', 'Diarization fails'), L('화자 라벨 없이 전사 결과로 다음 단계 진행', 'Continue with the transcript without speaker labels')],
            [L('요약 API 실패', 'Summary API fails'), L('전사본과 요약 실패 안내를 저장', 'Save the transcript with a summary-failure notice')],
            [L('Notion 전달 실패', 'Notion delivery fails'), L('회의록을 로컬에 보존하고 전달 오류를 별도로 기록', 'Retain minutes locally and record the delivery error separately')],
            [L('처리 중 서버 재시작', 'Server restarts mid-job'), L('작업 기록을 복원해 중단 상태로 표시. 녹음이 남아 있으면 재처리', 'Restore the job record as interrupted; retry if source audio remains')]
          ] }, body: [L('서버 재시작 후 재처리는 남은 녹음으로 새 작업을 시작하는 방식입니다. 이전 추론의 중간 지점에서 자동 재개하는 구조는 아닙니다.', 'Retry after a restart starts a new job from retained audio; it does not resume inference at a saved checkpoint.')] },
          { id: 'access', eyebrow: '07 / DATA FLOW', title: L('SSO와 데이터 전달 범위', 'Sign-in and data flow'), body: [L('Google SSO로 로그인하며 앱의 목록·상세 화면에서는 본인이 등록한 회의록을 조회합니다. Notion은 별도의 부서별 전달 경로를 사용합니다. 음성의 로컬 처리와 전사 텍스트의 외부 요약 API 전송을 구분해 설명합니다.', 'Google SSO identifies the user; the app lists and opens meetings created by that user. Notion uses separate department delivery routes. Local audio processing is distinct from sending transcript text to an external summary API.'), L('공개 데모는 샘플 데이터로만 동작합니다. 사내 녹음, 전사본, 고객 정보와 운영 자격 증명은 공개 페이지에 포함하지 않습니다.', 'The public demo runs on sample data. Internal recordings, transcripts, customer information, and operational credentials are excluded.')] },
          { id: 'evaluation', eyebrow: '08 / EVIDENCE', title: L('확인한 결과와 측정 범위', 'Evidence and measurement scope'), body: [L('2026.09.15 기준 구현과 변경 기록에서 작업 재연결, 중단 기록 복원, 부분 결과 보존 경로를 확인했습니다. 현재 RTX 4090 사내 운영 환경과 공개 UI 데모는 별도입니다.', 'A Sep 15, 2026 review of implementation and change history confirms reconnection, interrupted-job records, and partial-result retention paths. The current internal RTX 4090 service is separate from the public UI demo.'), L('기존 기록의 “56분 파일, 약 28초”는 청크 방식 화자 분리 단계의 단일 사례입니다. 전체 처리 시간이나 반복 벤치마크로 사용하지 않습니다. 회의 건수와 녹음 시간은 위 이용 기록에 제시했습니다. 사람이 절약한 시간, 사용자 만족도와 단계별 성공률은 아직 측정하지 않았습니다.', 'The historical “56-minute file, about 28 seconds” observation covers chunked diarization only. It is not an end-to-end or repeated benchmark. The usage table above shows meeting counts and recording duration. Human time savings, satisfaction, and stage-level success rates have not been measured.')] }
        ],
        limitations: [L('구현 기록 검토는 장기 운영 성능이나 전체 보안 검증을 대신하지 않습니다. 사내 코드와 회의 데이터는 비공개입니다.', 'Implementation review does not establish long-term operating performance or a full security assessment. Internal code and meeting data remain private.'), L('완료 작업 수와 요약·전달 성공 수를 구분해야 합니다. 반복 사용, 수동 수정 시간, 재처리 성공률은 별도 집계가 필요합니다.', 'Completed jobs must be distinguished from successful summaries and deliveries. Repeat usage, manual editing time, and retry success require separate aggregation.')]
      },
      {
        id: 'anatomy', number: '04', title: 'Anatomy Atlas',
        summary: L('계통별 분리, 구조 검색, 숨김과 투명도, 원본 모델 내보내기를 지원하는 한국어 3D 해부학 탐색기입니다.', 'A Korean-language 3D anatomy explorer with system separation, structure search, isolation, opacity controls, and original-model export.'),
        status: L('라이브 · 인터랙티브 3D', 'Live · interactive 3D'), role: L('인터랙션 · 데이터 처리 · 웹 구현', 'Interaction · data processing · web implementation'), period: '2026.09',
        stack: ['React', 'TypeScript', 'Three.js', 'Web Worker', 'meshoptimizer'],
        image: { src: 'assets/anatomy-exploded.jpg', alt: L('Anatomy Atlas 실제 캡처: 근육, 장기, 순환계, 골격의 계통 분해도', 'Actual Anatomy Atlas capture: separated muscles, organs, circulation, and skeleton') },
        imageCaption: L('라이브 사이트 실제 캡처 · 계통별 분리 상태', 'Actual live-site capture · separated body systems'),
        metrics: [{ value: '2,234', label: L('남성 참조 부품', 'Male reference parts'), note: 'BodyParts3D' }, { value: '964', label: L('여성 참조 부품', 'Female reference parts'), note: L('HRA · 전신 커버리지 차이', 'HRA · incomplete full-body coverage') }],
        links: [link('라이브 열기', 'Open live site', 'https://anatomy-sample.vercel.app/', 'live')],
        decisions: [{ title: L('화면 상세도와 원본 데이터 분리', 'Separate display detail from source data'), body: L('화면에서는 Worker로 표시 상세도를 계산하고, 내보낼 때에는 원본 모델을 사용하도록 분리했습니다.', 'Workers compute display detail while exports preserve original model data.') }],
        sections: [{ id: 'explore', eyebrow: '01 / INTERACTION', title: L('기능과 데이터', 'Features and data'), body: [L('참조 데이터를 한국어·영어 이름과 계통으로 탐색합니다. 부품을 단독으로 보거나 투명도를 조절하고, GLB·OBJ·STL 형식으로 원본을 내려받을 수 있습니다.', 'Reference data can be explored by Korean/English names and body systems. Parts can be isolated, made transparent, and exported in GLB, OBJ, or STL formats.')], bullets: [L('부품 수는 데이터 규모이며 직접 모델링한 수나 사용자 성과가 아닙니다.', 'Part counts describe dataset size, not authored models or user outcomes.'), L('여성 데이터는 일부 전신 골격·근육이 없는 참조 장기 세트입니다.', 'The female reference set lacks some full-body skeletal and muscular coverage.')] }],
        limitations: [L('교육·탐색용 시각화이며 데이터 출처와 성별 커버리지가 다릅니다.', 'An educational explorer with different data sources and coverage by reference set.')]
      }
    ],
    experience: [
      { period: '2025.09–', org: L('라이크 코퍼레이션', 'LIKE Corporation'), role: L('AI 제품 개발', 'AI product engineering'), description: L('진료 보조 RAG, 회의 어시스턴트, 사내 서비스와 생성형 콘텐츠 제작.', 'Clinical RAG, a meeting assistant, internal products, and generative content.') },
      { period: '2025.08–', org: L('스마트 도슨트', 'Smart Docent'), role: L('4인 팀 리더', 'Team lead · four people'), description: L('위치 기반 AI 가이드의 기획과 개발. 문제 정의와 구현을 함께 이끌었습니다.', 'Planning and development of a location-aware AI guide, connecting problem definition and implementation.') },
      { period: '2023.04–2025.12', org: L('비욘드 코딩', 'Beyond Coding'), role: L('코딩 강의 · 영어 수업', 'Coding instructor · English-language classes'), description: L('국제학교 학생 대상 코딩 수업. 기술 개념을 상대방의 언어로 설명하는 경험.', 'Coding classes for international-school students, explaining technical ideas to a different audience.') },
      { period: '2023.08', org: L('고려대학교', 'Korea University'), role: L('컴퓨터융합소프트웨어 · 뇌인지융합과학', 'Computer software · brain and cognitive science'), description: L('컴퓨터융합소프트웨어와 뇌인지융합과학 융합전공 졸업. NUS Computer Science 교환 경험.', 'Graduated with interdisciplinary study in computer software and brain/cognitive science, with a Computer Science exchange at NUS.') }
    ],
    creative: [
      { id: 'vr360-space', title: '360° VR Video Generation Skill', subtitle: L('NASA 데이터 · 4K 360° 영상 7편 · 2026.10', 'NASA data · seven 4K 360° videos · Oct 2026'), image: 'assets/vr360-space.jpg', links: [link('체험·영상 보기', 'Open the experiences', 'https://vr360-space.vercel.app'), link('보이저 360 영상', 'Voyager 360 video', 'https://vr360-space.vercel.app/watch.html?v=videos%2Fvoyager360_4k_xl.mp4&t=Voyager%201%20%C2%B7%204K%20360%20XL')] },
      { id: 'khnp', title: L('KHNP · 어린이 에너지 교육', 'KHNP · energy education'), subtitle: L('5부작 교육 영상 · 2026.03', 'Five-part educational series · Mar 2026'), image: 'assets/khnp1.jpg', links: [link('EP.01', 'EP.01', 'https://drive.google.com/file/d/1qXeo93qAtf5ZScoGAg2sr_XUSUJUUD4k/view'),link('EP.02', 'EP.02','https://drive.google.com/file/d/1oCVM7z9ByHbd61RsIWd_DtN5Ya-glV-X/view'),link('EP.03','EP.03','https://drive.google.com/file/d/1OmeKei2SqGnEZbQDR4XhA7_KWz8U78xq/view'),link('EP.04','EP.04','https://drive.google.com/file/d/1Y9VC2tBBBYpbxYZggKfIQfQwfGhqx7TB/view'),link('EP.05','EP.05','https://drive.google.com/file/d/1FZ0CYLo6OuPIOsXauWf5Ls1_P6Nn6TWg/view')] },
      { id: 'smart-docent', title: L('Smart Docent · 광고 영상', 'Smart Docent · promotional video'), subtitle: L('직접 제작한 광고 영상 · 32초 · 2.5 MB', 'Original promotional video · 32 sec · 2.5 MB'), video: 'assets/videos/smart-docent-ad.mp4', videoLabel: L('스마트 도슨트 광고 영상', 'Smart Docent promotional video'), links: [link('광고 영상 열기', 'Open promotional video', origin + 'assets/videos/smart-docent-ad.mp4', 'video')] },
      { id: 'now', title: 'N.O.W', subtitle: L('서울콘 DDP 초대 전시 · 2025.12', 'Invited exhibition · SeoulCon DDP · Dec 2025'), image: 'assets/now-art.jpg', links: [link('작품 보기','View artwork',origin+'assets/now-art.jpg')] },
      { id: 'anam-splash', title: L('안암병원 앱 스플래시', 'Anam Hospital app splash'), subtitle: L('오프닝 · 로딩 디자인 · 2026.07', 'Opening and loading design · Jul 2026'), image: 'assets/anam-splash.jpg', links: [link('영상 보기','Watch video','https://drive.google.com/file/d/1gbLiowTyFQ6U6GwdoBja8qWKGgK_bbvH/view')] }
    ],
    archive
  };
  const serving = typeof module === 'object' && module.exports ? require('./portfolio-serving.js') : globalThis.HYUNAE_SERVING;
  data.projects.push(serving.project);
  const visioneye = typeof module === 'object' && module.exports ? require('./portfolio-visioneye.js') : globalThis.HYUNAE_VISIONEYE;
  data.projects.push(visioneye.project);
  const visioneyePosition = Math.max(0, archive.findIndex(item => item.id === 'serving-lab') + 1);
  data.archive = [...archive.slice(0, visioneyePosition), visioneye.archive, ...archive.slice(visioneyePosition)];
  const relateanything = typeof module === 'object' && module.exports ? require('./portfolio-relateanything.js') : globalThis.HYUNAE_RELATEANYTHING;
  data.projects.push(relateanything.project);
  const roboskill = typeof module === 'object' && module.exports ? require('./portfolio-roboskill.js') : globalThis.HYUNAE_ROBOSKILL;
  data.projects.push(roboskill.project);
  data.archive.unshift(roboskill.archive);
  const motionCheck = typeof module === 'object' && module.exports ? require('./portfolio-motion-check.js') : globalThis.HYUNAE_MOTION_CHECK;
  data.projects.push(motionCheck.project);
  const visionLab = typeof module === 'object' && module.exports ? require('./portfolio-vision-lab.js') : globalThis.HYUNAE_VISION_LAB;
  data.projects.push(visionLab.project);
  const visionLabPosition = data.archive.findIndex(item => item.id === 'visioneye') + 1;
  data.archive.splice(visionLabPosition, 0, { ...visionLab.archive, aliases: ['relateanything', 'motion-check'] });
  // Banjjak Note is optional in the browser so a page built before its script tag existed still loads.
  const banjjak = typeof module === 'object' && module.exports ? require('./portfolio-banjjak.js') : globalThis.HYUNAE_BANJJAK;
  if (banjjak) {
    data.projects.push(banjjak.project);
    data.archive.unshift(banjjak.archive);
  }
  const namsan = data.archive.find(item => item.id === 'namsan-locks');
  if (namsan) {
    const media = 'work/namsan-locks/';
    data.projects.push({
      id: namsan.id, number: '14', title: namsan.title, featured: false, nextCase: 'anatomy',
      status: namsan.status, period: namsan.period, updatedAt: '2026-12-24',
      role: L('개인 프로젝트 · 기획, 3D 모델링과 인터랙션, API 설계, 배포', 'Personal project · product design, 3D modeling, interaction, APIs and deployment'),
      stack: ['Blender', 'Python', 'Three.js', 'WebGL', 'Vercel', 'Neon PostgreSQL'],
      summary: L(
        '“전망경 왼쪽, 분홍 나비 옆.” 남산에 걸어 둔 자물쇠를 이런 단서로 다시 찾을 수 있을까요? 자물쇠를 꾸며 같은 난간에 걸고, 주변 풍경을 기억해 다시 찾아가는 3D 웹사이트를 만들었습니다.',
        '“Left of the telescope, beside the pink butterfly.” Could you find your lock again with just those clues? I built a shared observation deck above Seoul where visitors decorate a lock, hang it and find their way back by remembering the view.'
      ),
      image: { src: namsan.poster, width: 1280, height: 720, alt: namsan.videoLabel },
      demo: namsan,
      imageCaption: L('30초 시연 · 연습 모드에서 ‘우리의 겨울’을 새기고 난간에 건 뒤 기념사진을 만들었습니다. 음악은 이 프로젝트를 위해 만든 〈남산의 작은 밤〉입니다.',
        '30-second walkthrough in practice mode. A visitor inscribes “Our winter,” hangs the lock and makes a keepsake. The original score is A Little Night on Namsan.'),
      links: [
        link('남산 전망대 둘러보기', 'Explore the deck', 'https://namsan-locks.app/', 'demo'),
        link('로그인 없이 걸어보기', 'Try without signing in', 'https://namsan-locks.app/practice?edit=1', 'demo'),
        link('시연 영상 · 30초', 'Watch the 30-second demo', origin + namsan.video, 'video')
      ],
      metrics: [
        { value: '25', label: L('자물쇠 모양', 'Lock shapes'), note: L('재질 12종과 고리 색을 조합', '12 finishes and a choice of shackle colors') },
        { value: '54.2%', label: L('3D 파일 용량 절감', 'Smaller 3D files'), note: L('모델 4개 합계 · 6.43 → 2.94 MB', 'Four models combined · 6.43 → 2.94 MB') },
        { value: '22 / 22', label: L('자동 테스트 통과', 'Automated tests passed'), note: L('배치, 모델 복원, 등록과 소유권 등', 'Includes placement, decoding, registration and ownership') }
      ],
      sections: [
        {
          id: 'architecture', eyebrow: L('01 / 프로젝트 구조', '01 / Architecture'),
          title: L('하나의 자물쇠가 저장되고 다시 보이기까지', 'How a lock finds its way back onto the railing'),
          body: [
            L('모든 방문자가 같은 장소를 보려면 화면을 옮기거나 확대해도 자물쇠가 원래 자리에 남아야 합니다. 그래서 클릭한 지점을 난간의 좌표로 바꿔 저장합니다. 다른 사람이 그 구간에 오면 브라우저가 좌표와 각인 데이터를 받아 자물쇠를 다시 그립니다.',
              'Everyone needs to see the same lock in the same place, regardless of screen size or zoom. I convert a tap to a position on the railing. When another visitor reaches that stretch, their browser rebuilds the lock from its coordinates and inscription.')
          ],
          diagram: [
            { label: L('편집기', 'Editor'), detail: L('모양과 재질, 글씨, 손그림의 좌표를 한 묶음으로 만듭니다.', 'Collect the shape, finish, text and pen strokes.') },
            { label: L('Three.js 장면', 'Three.js scene'), detail: L('누른 지점에서 난간의 좌표나 연결할 자물쇠를 찾습니다.', 'Resolve a tap to a rail position or a parent lock.') },
            { label: L('Vercel 함수', 'Vercel Functions'), detail: L('로그인과 입력값을 확인하고 편지를 암호화합니다.', 'Check the session and input, then encrypt the letter.') },
            { label: L('PostgreSQL', 'PostgreSQL'), detail: L('자물쇠를 기록하고 요청한 구간의 공개 정보를 돌려줍니다.', 'Store the lock and serve public details for each stretch.') }
          ],
          table: {
            headers: [L('구성', 'Component'), L('주요 파일과 역할', 'Files and responsibilities')],
            rows: [
              [L('모델 제작', 'Models'), L('tower.py와 models.py가 Blender에서 타워와 자물쇠를 만들고 웹용 GLB로 내보냅니다.', 'tower.py and models.py build the tower and locks in Blender and export GLB files for the browser.')],
              [L('화면과 입력', 'Interface'), L('public/app.js가 편집과 위치 선택을 담당하고 public/account.js가 로그인 후 작성 중인 내용을 복원합니다.', 'public/app.js handles editing and placement. public/account.js restores a draft after sign-in.')],
              [L('장면과 배치', 'Scene'), L('flight.mjs가 타워에 접근하는 카메라를 제어합니다. deck.mjs와 hanging.mjs는 난간에 보일 모델과 앞뒤 간격을 정합니다.', 'flight.mjs controls the approach to the tower. deck.mjs and hanging.mjs choose which models to show and space them in depth.')],
              [L('등록과 열람', 'Storage'), L('api/의 요청을 vercel-rail.mjs가 전달합니다. rail-api.mjs는 위치 조회, 등록, 편지 열람, 소유 확인을 처리합니다.', 'vercel-rail.mjs routes requests from api/ to rail-api.mjs for rail queries, registration, letter access and ownership checks.')]
            ]
          }
        },
        {
          id: 'panorama', eyebrow: L('02 / 전망대', '02 / Panorama'),
          title: L('한 바퀴 돌아도 이어지는 서울 풍경', 'A continuous view around the deck'),
          body: [
            L('서울 전경은 남쪽과 북쪽을 바라본 두 장의 이미지로 만들었습니다. city.mjs에서 양쪽 끝을 겹칠 때 하늘은 넓게 섞고, 건물 윤곽이 겹쳐 보이는 지평선 부근은 좁게 섞었습니다. 난간을 따라 움직이면 그 방향에 맞춰 풍경의 다른 구간이 보입니다.',
              'I joined two views of Seoul, one facing south and one north. In city.mjs I blended the sky across a wide strip, then narrowed it near the horizon to avoid double edges on buildings. Moving along the railing reveals the corresponding part of the panorama.'),
            L('서울의 일출·일몰 시각에 맞춰 배경을 바꿉니다. 아래에서 시간대를 바꿔 보면 벤치와 전망경, 자물쇠가 같은 자리에 남아 있는 걸 확인할 수 있습니다.',
              'The scene follows sunrise and sunset in Seoul. Switch between the captures below and watch how the bench, telescope and locks stay in place as the light changes.')
          ],
          comparison: L('같은 자리에서 본 시간대별 화면', 'Compare the same spot at different times'),
          figures: [
            { src: media + 'day.jpg', width: 1280, height: 720, label: L('낮', 'Day'), alt: L('낮의 전망대에서 보이는 한강과 서울 시내', 'The Han River and Seoul skyline in daylight') },
            { src: media + 'sunset.jpg', width: 1280, height: 720, label: L('노을', 'Sunset'), alt: L('분홍빛 노을이 비치는 한강과 자물쇠 난간', 'Sunset over the river and the railing') },
            { src: media + 'night.jpg', width: 1280, height: 720, label: L('밤', 'Night'), alt: L('같은 위치에서 본 서울 야경과 다리의 조명', 'The same view with illuminated bridges at night') }
          ]
        },
        {
          id: 'modeling', eyebrow: L('03 / 3D 제작', '03 / 3D production'),
          title: L('몸체와 고리를 따로 만든 이유', 'Why the shackle is a separate part'),
          body: [
            L('손이 자물쇠를 쥔 채 고리만 밀어 닫으려면 두 부품을 따로 움직일 수 있어야 합니다. Blender에서 몸체의 윤곽을 만들고 가장자리를 둥글게 깎은 뒤, 테두리와 고리를 나누어 내보냈습니다. 브라우저에서는 같은 형태에 도장과 금속 재질을 바꿔 입힙니다.',
              'The hand holds the body still while the shackle slides shut. I beveled the body outline in Blender and exported the trim and shackle as separate parts. In the browser I can reuse that geometry with different enamel and metal finishes.'),
            L('손그림은 편집 화면의 크기와 관계없이 400 × 400 좌표로 기록합니다. 모델의 안쪽 윤곽을 정면에 투영해 그릴 수 있는 영역을 정하고, 번호판과 다이얼은 비워 둡니다. 이 영역을 미리보기와 3D 표면에 함께 씁니다.',
              'I record strokes on a 400 × 400 grid independent of screen size. Projecting the inner contour of each model gives the drawing area, with cutouts for number wheels and dials. The editor and the 3D surface share this boundary.')
          ],
          figures: [{ src: media + 'casting.jpg', width: 1620, height: 606,
            alt: L('하트 자물쇠의 분리한 부품, 파란 몸체와 금색 고리를 조립한 모습, 글씨와 하트가 들어간 정면', 'Separated parts, assembled blue body with gold shackle, then the inscribed front face'),
            caption: L('시연에 쓴 하트 모델 · 01 부품 분리 → 02 도장과 금속 재질 적용 → 03 글씨와 하트 새기기', 'The heart from the demo · 01 Separate parts → 02 Enamel and metal → 03 Text and drawing') }]
        },
        {
          id: 'placement', eyebrow: L('04 / 공간과 움직임', '04 / Placement'),
          title: L('두 사람이 같은 자리를 고르면', 'When two people pick the same spot'),
          body: [
            L('자물쇠를 옆으로 밀면 사용자가 기억해 둔 자리가 달라집니다. 걸린 지점은 고정하고, 몸체와 고리가 흔들릴 때 차지하는 범위를 각각 구했습니다. 먼저 걸린 자물쇠와 겹치는 경우 새 자물쇠를 방문자 쪽으로 조금씩 띄웁니다.',
              'Moving a lock sideways would change the spot a visitor remembers. I keep the anchor fixed and calculate the space swept by the body and shackle separately. If those volumes overlap an earlier lock, the new one sits a little closer to the viewer.'),
            L('자물쇠에 다른 자물쇠를 이어 걸 수도 있습니다. 이때는 위 자물쇠의 ID와 아래 칸의 좌표를 함께 기록합니다. 위 자물쇠의 주인이 고리를 잘라도 아래 자물쇠는 원래 좌표에 남습니다.',
              'A visitor can also hang a lock from another lock. I store the parent ID and the coordinates of the row below it. If the original owner cuts their lock off, the lower lock stays where it was.')
          ],
          figures: [
            { src: media + 'night.jpg', width: 1280, height: 720, alt: L('서울 야경과 벤치, 전망경, 자물쇠 난간이 보이는 전망대', 'The bench, telescope and railing overlooking Seoul at night'),
              caption: L('멀리서 본 난간 · 같은 모양의 예시 자물쇠는 묶어서 그립니다.', 'Wide view · Repeated sample shapes are drawn in batches.') },
            { src: namsan.poster, width: 1280, height: 720, alt: L('손이 파란 하트 자물쇠의 고리를 난간에 맞추는 장면', 'A hand aligns the open gold shackle with the railing'),
              caption: L('걸기 직전 · 카메라가 선택 지점으로 다가가고 손을 놓으면 흔들림이 잦아듭니다.', 'Close-up · The camera approaches the chosen spot. The swing settles after release.') }
          ]
        },
        {
          id: 'records', eyebrow: L('05 / 저장과 공유', '05 / Storage & sharing'),
          title: L('난간에 남길 것과 사진에 담을 것', 'What the railing and the photo reveal'),
          body: [
            L('공개 난간에서는 자물쇠 양면의 글씨와 그림을 누구나 볼 수 있습니다. 새 편지의 본문은 난간을 불러올 때 보내지 않습니다. 편지를 열 때마다 별도 요청으로 비밀번호를 확인합니다.',
              'Anyone can inspect the public faces of a lock. Loading the railing leaves out the text of new letters. Each time a visitor opens a letter, a separate request checks its password.'),
            L('화면을 그대로 캡처하면 다른 사람의 글씨까지 사진에 담깁니다. 그래서 public/keepsake.js에서 내 자물쇠 앞면만 다시 그린 뒤 낮·노을·밤 배경과 합성합니다. 공유 링크에는 자물쇠의 ID나 위치를 넣지 않고 첫 화면으로 연결했습니다.',
              'A screenshot would include other visitors’ inscriptions. In public/keepsake.js the browser redraws only the front face against a daytime, sunset or night view. The shared link opens the entrance, leaving the exact spot for the couple to remember.')
          ],
          figures: [{ src: media + 'photo.jpg', width: 1280, height: 720, alt: L('남산 야경 위에 내 자물쇠 하나만 담은 기념사진 편집 화면', 'The keepsake editor with a single blue lock against the night skyline'),
            caption: L('연습 모드의 기념사진 · 피드용 4:5와 스토리용 9:16을 브라우저에서 만듭니다.', 'Practice mode · The browser renders a 4:5 feed image or a 9:16 story.') }]
        },
        {
          id: 'verification', eyebrow: L('06 / 검증', '06 / Verification'),
          title: L('모델 용량과 동작을 확인한 방법', 'Measuring file size and testing behavior'),
          body: [
            L('타워, 자물쇠, 전망경, 손 모델을 그대로 gzip으로 압축한 뒤, 같은 네 파일의 정점 데이터를 재배열해 다시 압축했습니다. 합계가 6,428,339바이트에서 2,943,194바이트로 줄었습니다. 각 파일을 풀어 원본과 바이트 단위로 대조하고 Three.js에서 다시 열었습니다.',
              'I compared gzip on four original models with gzip after rearranging their geometry data. The tower, locks, telescope and hand went from 6,428,339 to 2,943,194 bytes combined. I compared each decoded file byte for byte with its original and loaded it in Three.js.')
          ],
          table: {
            headers: [L('시험 조건', 'Test'), L('확인한 결과', 'Result')],
            rows: [
              [L('같은 지점에 112개 배치', '112 locks on one pin'), L('각 모델의 크기와 회전을 달리했습니다. 서로의 경계가 겹치지 않았고, 좌우로 가장 많이 흔들릴 때도 몸체와 고리가 계산한 범위 안에 있었습니다.', 'With varied sizes and rotations, the bounds stayed separate. The body and shackle stayed inside their bounds at both ends of the swing.')],
              [L('모델 로딩 순서 변경', 'Delayed models'), L('타워와 데크를 번갈아 늦게 불러와도 입장 후 확대가 됐습니다. 동작 줄이기를 켜면 비행 장면을 건너뛰었습니다.', 'Zoom worked after entry with either the tower or the deck delayed. Reduced motion skipped the flight.')],
              [L('연습 후 새로고침', 'Practice and reload'), L('두 자물쇠의 위치와 연결 관계가 같은 탭에 남았습니다. 서버로 보낸 POST 요청은 0건이었습니다.', 'Two linked locks retained their coordinates and relationship in the tab. The browser sent zero POST requests.')],
              [L('모바일 등록과 열람', 'Mobile flow'), L('가상 Google 계정과 임시 DB로 로그인, 각인 복원, 등록, 소유 확인, 편지 열기와 로그아웃을 확인했습니다.', 'A simulated Google account and a temporary database covered sign-in, draft recovery, registration, ownership, opening a letter and sign-out.')]
            ]
          }
        }
      ],
      decisions: [
        { title: L('검색창을 두지 않은 이유', 'Finding the way back without search'),
          body: L('주변 풍경도 약속의 일부라고 생각했습니다. 난간을 따라가며 벤치와 전망경을 찾고, 근처 자물쇠의 색과 글씨를 살펴보도록 했습니다.', 'The view is part of the memory. Visitors retrace the railing by looking for the bench, the telescope and familiar colors or inscriptions.') },
        { title: L('응답이 늦어도 한 번만 등록', 'One registration, even after a retry'),
          body: L('같은 요청을 다시 보내면 작성자와 요청 토큰으로 기존 기록을 찾아 돌려줍니다. 같은 계정으로 다른 자물쇠를 동시에 보내도 DB의 고유 제약으로 한 개만 등록됩니다.', 'A retry returns the existing record for the same owner and request token. A database uniqueness constraint limits simultaneous submissions from one account to one lock.') },
        { title: L('먼저 걸어 볼 수 있는 연습 공간', 'A practice railing before committing'),
          body: L('공개 등록은 계정당 한 번이고 자물쇠를 내려도 기회가 돌아오지 않습니다. 연습 모드에서는 로그인 없이 같은 걸기 동작을 경험하고 현재 탭에만 결과를 보관할 수 있습니다.', 'A public registration uses the account’s one slot, even if the lock is later removed. Practice mode offers the same gesture without signing in and keeps the result in that tab.') }
      ],
      limitations: [
        L('남산 전망대와 서울 풍경은 현장 자료를 참고해 3D 모델과 생성 이미지로 재구성했습니다. 실제 배치와 차이가 있습니다. 손은 CC0 모델을 가볍게 변환하고 손가락 자세를 조정해 사용했습니다.', 'The deck and skyline use 3D models and generated imagery based on reference material. Their layout differs from the site in Seoul. I simplified a CC0 hand model and adjusted the finger poses.'),
        L('npm test로 자동 테스트 22개를 실행하고, Chrome에서 브라우저 시나리오를 별도로 확인했습니다. 용량은 3D 파일 네 개만 비교했습니다. 실제 이용자의 로딩 시간이나 동시 접속 성능은 측정하지 않았습니다.', 'The 22 tests ran under npm test. I checked the browser scenarios separately in Chrome. The size comparison covers four files. Visitor load times and production concurrency remain unmeasured.')
      ]
    });
  }

  const voice = {
    id: 'voice-agent', number: '13', title: '여울 · AI Voice Agent', nextCase: 'meeting',
    status: L('한국어 음성 상담 · 브라우저 AI와 재현 데모', 'KOREAN VOICE ASSISTANT · IN-BROWSER AI & REPLAY'),
    period: '2026.12',
    role: L('개인 프로젝트 · 상담 흐름 설계, 음성·예약 API 연동, 예외 검증', 'Personal project · conversation design, voice and booking integration, failure testing'),
    summary: L('“잠깐만요, 네 시로 바꿀게요.” 예약 안내를 멈추고 새 요청을 받습니다. API가 실패하면 한 번 재시도하고, 고객이 확인해야만 예약을 바꿉니다.',
      '“Wait, make it four.” The assistant stops speaking, takes the new request and retries a failed API call once. The booking changes only after explicit confirmation.'),
    stack: ['Whisper', 'E5', 'Qwen', 'RAG', 'Web Audio', 'Transformers.js'],
    image: { src:'voice-agent/preview.jpg', width:1280, height:800, alt:L('예약 변경 전의 상담 화면과 503 복구 기록', 'A pending time change and the recovered 503 request') },
    imageCaption: L('재현 모드 실제 화면 · 오후 4시 변경안을 제시한 상태로, 확정 전 예약은 오후 2시입니다.', 'Replay screenshot · the proposed 4 pm change leaves the original 2 pm booking intact until confirmed.'),
    links: [link('예약 상담 체험', 'Try the Korean demo', origin+'voice-agent/index.html', 'demo'),
      link('작동 영상', 'Watch the walkthrough', origin+'assets/videos/demo-voice-agent.mp4', 'demo')],
    metrics: [
      { value:'1,922 ms', label:L('로컬 AI 음성 지연 p50', 'Local AI voice p50'), note:L('발화 종료 감지부터 재생 시작까지 · 같은 합성 음성 5회', 'From detected speech end to playback · five runs of one synthetic clip') },
      { value:'3 / 3', label:L('합성 음성 시나리오', 'Synthetic voice scenarios'), note:L('조회, 변경 제안, 취소 제안 · 기능 검사', 'Lookup, proposed change and proposed cancellation · functional checks') },
      { value:'1', label:L('중복 확정 시 실제 반영 횟수', 'Updates after duplicate confirmation'), note:L('샘플 API의 응답 유실 테스트', 'Lost-response test on the sample API') }
    ],
    sections: [
      { id:'overview', eyebrow:L('01 / 고객 요구','01 / Customer need'), title:L('안내 중에도 예약을 정정할 수 있어야 합니다', 'Customers need to correct a booking mid-sentence'),
        body:[L('가상의 촬영 스튜디오에서 고객은 긴 안내를 기다리지 않고 예약을 바꾸고 싶고, 운영자는 실패한 요청이 중복 처리되지 않았는지 알고 싶습니다. 음성 대화를 누르고 “내 예약 확인해 줘”라고 말한 뒤 안내 도중 “오후 네 시로 바꿔 줘”라고 정정해 보세요. 마이크 없이도 데모 재생으로 끼어들기와 503 복구를 체험할 수 있습니다.',
          'A fictional studio needs faster corrections for callers and an audit trail for staff. Choose 음성 대화 to speak Korean with the agent, or 데모 재생 to interrupt a lookup and retry a 503 without a microphone. Confirm with 변경 확정 or decline with 아니요.')] },
      { id:'system', eyebrow:L('02 / 구현','02 / Implementation'), title:L('음성 인식과 예약 확정을 분리했습니다','Speech recognition and booking authorization'),
        diagram:[
          {label:L('발화 감지','Speech onset'),detail:L('브라우저가 발화를 감지하면 재생을 멈추고 이전 추론 응답을 무시합니다.','The browser stops playback and discards stale inference results.')},
          {label:L('전사와 검색','Transcribe and retrieve'),detail:L('Whisper가 중간·최종 자막을 만들고 가상 운영 문서 4건에서 관련 항목을 찾습니다.','Whisper transcribes partial and final audio. Keyword matching retrieves relevant policies from four documents.')},
          {label:L('의도와 확인','Route and confirm'),detail:L('E5가 발화의 의미를 예시와 비교하거나 Qwen이 요청을 분류합니다. 시간과 확인 문구는 별도로 검사합니다.','E5 compares the utterance with example requests, or Qwen classifies it. Separate rules validate times and consent.')},
          {label:L('예약과 응답','Book and respond'),detail:L('샘플 예약과 규정으로 답변을 구성하고 기기의 한국어 음성 또는 저장 음성으로 들려줍니다.','Responses use the sample booking and policies. The browser plays local Korean speech or prerecorded prompts.')}
        ] },
      { id:'evaluation', eyebrow:L('03 / 검증','03 / Evaluation'), title:L('운영자가 실패와 복구를 한 요청씩 확인합니다','Trace each failure and recovery'),
        body:[L('Chromium의 가상 입력 스트림에 같은 한국어 합성 음성을 5회 넣어 안내를 중단했습니다. 로컬 Whisper small, Qwen3.5 2B, HTTP 예약 API와 음성 합성을 거쳐 재생 시작까지 1,727~2,141ms가 걸렸습니다. 마이크와 스피커의 물리 지연은 제외했습니다.',
          'Five runs fed the same synthetic Korean interruption through a Chromium media stream. Local Whisper small, Qwen3.5 2B, HTTP and speech synthesis took 1,727–2,141 ms from detected speech end to playback start, excluding physical input and speaker delay.')],
        figures:[{src:'voice-agent/operations.jpg',width:1280,height:953,alt:L('상담 요청별 처리 시간과 재시도 근거','Per-request timing, retries and policy evidence'),caption:L('운영 대시보드 · 재현 모드와 로컬 AI의 지연을 따로 집계합니다.', 'Operator dashboard · replay and local AI latencies are reported separately.')}] }
    ],
    decisions:[
      {title:L('두 번 확인해도 한 번만 반영','Apply a repeated confirmation once'),body:L('변경과 취소는 2분 동안 유효한 확인 토큰을 사용합니다. 응답이 유실돼도 같은 토큰에는 기존 처리 결과를 반환합니다.','A confirmation token expires after two minutes. A repeated token retrieves the previous receipt if a response was lost.')},
      {title:L('장애가 계속되면 멈추기','Bound the retry'),body:L('일시적 오류만 250ms 뒤 한 번 재시도합니다. 확정 응답을 받지 못하면 성공을 단정하지 않고 다시 조회하도록 안내합니다.','Transient errors get one retry after 250 ms. An uncertain write prompts a fresh lookup.')}
    ],
    limitations:[
      L('공개 음성 대화는 첫 사용 때 Whisper base와 E5 또는 Qwen2.5 0.5B를 기기에 내려받습니다. 음성과 전사는 브라우저에서 처리합니다. 재현 모드는 모델을 받지 않습니다. 공개 예약은 메모리에만 저장하며 별도 PC 서버의 지연과 구분합니다.', 'Voice mode downloads Whisper base and either E5 or Qwen2.5 0.5B on first use. Audio and transcripts stay in the browser. Replay requires no model download. Public bookings use memory only. The latency benchmark covers the separate PC server.'),
      L('합성 음성 기능 검사와 한 PC의 측정 결과입니다. 소음 속 실제 대화, 실전화, 고객 데이터, 외부 예약 시스템과 운영 부하는 검증하지 않았습니다.','Functional checks used synthetic speech on one PC. Human conversations in noise, telephony, customer data, production traffic and external booking systems remain untested.')
    ]
  };
  data.projects.splice(1, 0, voice);
  data.archive.unshift({
    id:voice.id, title:voice.title, category:'ai', status:voice.status, summary:voice.summary, period:voice.period,
    image:voice.image.src, imageAlt:voice.image.alt, imageWidth:1280, imageHeight:800, live:true, caseId:voice.id,
    stack:voice.stack, links:voice.links, keywords:['STT','TTS','음성','한국어','예약','barge-in','voice','agent','booking'],
    limitations:voice.limitations[0]
  });
  return data;
});
