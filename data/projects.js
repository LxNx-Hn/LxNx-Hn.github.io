export const projects = [
  {
    "slug": "dongnet",
    "title": "동넷",
    "repo": "https://github.com/Lunar-KiKi/KT-10",
    "meta": [
      "KT 디지털인재장학생 · 한국교통안전공단 협업",
      "AI Team Lead",
      "2026.06–08"
    ],
    "tagline": "이동취약자 맞춤 경로 추천 서비스",
    "intro": "경로마다 소요시간과 함께 경사, 환승, 접근성, 시간대별 건물 그늘을 비교해 보여 줍니다.",
    "headline": "출발·도착 380쌍, 경로 1,137개로 프로필 6개 XGBRanker를 학습해 추천 API에 연결",
    "built": [
      "프로필 6개 평가표를 경로 1,137개에 적용해 학습 라벨 6,822개 생성",
      "프로필별 XGBRanker 학습",
      "VWorld 건물 정보와 태양 위치로 출발 시각별 건물 그늘 비율 계산",
      "추천 결과를 FastAPI 백엔드에 붙여 서비스 화면에 표시"
    ],
    "results": [
      "출발·도착 380쌍, 실제 경로 후보 1,137개",
      "평가용 출발·도착 76쌍에서 경로 쌍의 순서를 맞힌 비율 0.707~0.834 (무작위 기대값 0.5, 현재 모델, 평가표 라벨 기준)",
      "NDCG@3 0.922~0.966. 쌍마다 후보가 약 3개라 무작위 순서도 0.862~0.874가 나오는 지표",
      "NDCG@3는 무작위 순서보다 0.05~0.10 높지만, 일반·청소년 프로필은 최단 시간 정렬, 장애인 프로필은 최단 도보 정렬보다 낮고 임산부 프로필은 최단 도보와 비슷함 (단일 홀드아웃, 신뢰구간 미계산)",
      "평가 라벨은 LLM 채점을 참고한 평가표 기준이며, 실제 사용자 검증 전"
    ],
    "notes": [
      {
        "title": "빠진 직행버스를 BIMS 노선으로 보완",
        "text": "실제 경로와 대조하자 일부 직행버스가 후보에서 빠져 있었습니다. BIMS와 TMAP에 함께 나온 노선은 버스 번호가 같고 출발·도착 정류장명이나 좌표가 맞으면 하나로 합쳤습니다.",
        "link": {
          "label": "12e4b37",
          "url": "https://github.com/Lunar-KiKi/KT-10/commit/12e4b37bcb4f5564894718b5634636911e77ee0c"
        }
      },
      {
        "title": "후보 10개를 비교한 뒤 5개 표시",
        "text": "후보를 처음부터 화면 개수(5개)로 자르자 특정 프로필에 맞는 직행 경로가 빠졌습니다.",
        "link": {
          "label": "c69be12",
          "url": "https://github.com/Lunar-KiKi/KT-10/commit/c69be12b69936cb64b27839ac024a0b6a6793ad9"
        }
      },
      {
        "title": "확인 안 된 정보는 계산과 지도에서 제외",
        "text": "계단 수, 엘리베이터, 저상버스 정보는 확인된 경로가 없어 평가 계산에서 뺐습니다. 정류장 순서만 있는 BIMS 노선은 지도에 추정 이동선을 그리지 않았습니다.",
        "link": {
          "label": "ec3d39a",
          "url": "https://github.com/Lunar-KiKi/KT-10/commit/ec3d39a4603e5a30bfeaa2183da21b14b66ab8c2"
        }
      }
    ],
    "stack": [
      "Python",
      "XGBRanker",
      "GeoPandas",
      "Shapely",
      "FastAPI",
      "PostgreSQL",
      "React",
      "Docker",
      "AWS ECS"
    ],
    "media": {
      "layout": "portrait",
      "items": [
        {
          "src": "./assets/projects/dongnet-route-compare.webp",
          "source": "https://raw.githubusercontent.com/Lunar-KiKi/KT-10/main/presentation/public/app/kt-route-compare.png",
          "alt": "동넷 추천 경로 비교 화면",
          "caption": "추천 경로 비교",
          "sourceSha": "ce52a5e67ede0bd7ad233f1924404aa567ea2b39"
        },
        {
          "src": "./assets/projects/dongnet-route-detail.webp",
          "source": "https://raw.githubusercontent.com/Lunar-KiKi/KT-10/main/presentation/public/app/kt-route-detail.png",
          "alt": "동넷 경로 상세 정보 화면",
          "caption": "경로 상세와 접근성 정보",
          "sourceSha": "f2b87c354834d6c7b79ae78718babd9abcb3f080"
        }
      ]
    },
    "links": [
      {
        "label": "단순 정렬 기준선 비교",
        "url": "https://github.com/Lunar-KiKi/KT-10/blob/main/ai/docs/BASELINE_EVALUATION.md#단순-정렬-기준선과-비교"
      },
      {
        "label": "발표 화면 (2026.08.25 발표 당시)",
        "url": "https://lunar-kiki.github.io/KT-10/"
      }
    ],
    "commits": [
      {
        "label": "프로필 평가표",
        "sha": "32aacbd",
        "url": "https://github.com/Lunar-KiKi/KT-10/commit/32aacbd603abb466d0f4fa1b4ace037ca33750fd"
      },
      {
        "label": "학습 라벨 6,822개",
        "sha": "ec3d39a",
        "url": "https://github.com/Lunar-KiKi/KT-10/commit/ec3d39a4603e5a30bfeaa2183da21b14b66ab8c2"
      },
      {
        "label": "XGBRanker 재학습 (현재 모델)",
        "sha": "bcb1e94",
        "url": "https://github.com/Lunar-KiKi/KT-10/commit/bcb1e94b967f422c6ed7c46deb05d9520d5bfd8d"
      },
      {
        "label": "후보 10개 비교",
        "sha": "c69be12",
        "url": "https://github.com/Lunar-KiKi/KT-10/commit/c69be12b69936cb64b27839ac024a0b6a6793ad9"
      }
    ]
  },
  {
    "slug": "cube-rag",
    "title": "Cube-RAG",
    "repo": "https://github.com/Lunar-KiKi/M_RAG",
    "meta": [
      "졸업논문",
      "2026.11 제출"
    ],
    "tagline": "영어 논문을 한국어로 묻고 답하는 RAG, 졸업논문 연구 프로젝트",
    "intro": "검색 단계의 HyDE와 생성 단계의 CAD·SCD를 켜고 끄며, 질문 유형마다 어떤 조합이 나은지 비교했습니다.",
    "headline": "질문 60개 × 8조건 = 답변 480개, HyDE 적용 시 답변 관련성 0.683 → 0.763",
    "built": [
      "검색·재정렬·생성 설정은 그대로 두고 HyDE·CAD·SCD 조합 8개 조건 설계",
      "답변 480개 생성과 RAGAS 평가",
      "질문을 수치형 18개, 방법형 25개, 개념과 결과형 17개로 나눠 유형별 비교 (검정하지 않은 탐색 분석)"
    ],
    "results": [
      "방법형 질문 25개: HyDE 답변 관련성 0.575 → 0.745",
      "수치형 질문 18개: CAD 근거 충실도 평균 0.826 → 0.896 (0.05 넘게 오른 질문 6개, 내린 질문 6개), 처리 시간 약 4배(KV 캐시 없는 구현 기준). 60개 전체에서는 유의한 차이 없음",
      "SCD를 쓴 4개 조건의 한국어 비율 0.699~0.807 (SCD 미적용 4개 조건 0.488~0.556)",
      "질문 단위 짝 비교: HyDE 답변 관련성 +0.080 (95% CI +0.012~+0.151, Holm 보정 p=0.021), SCD 4개 조건 한국어 비율 모두 p<0.001"
    ],
    "notes": [
      {
        "title": "향상이 우연인지 검정",
        "text": "질문 60개를 기준 조건과 짝지어 95% 신뢰구간과 Wilcoxon 검정으로 비교했습니다. 답변 관련성에서 기준보다 유의하게 높은 조건은 HyDE 단독뿐이었습니다.",
        "link": {
          "label": "유의성 검정 보고서",
          "url": "https://github.com/Lunar-KiKi/M_RAG/blob/main/experiments/reports/paired_significance_60q_KO.md"
        }
      },
      {
        "title": "답변 관련성이 우선이면 HyDE만 적용",
        "text": "기법을 두 개 이상 묶은 4개 조건은 답변 관련성이 모두 HyDE 하나만 쓴 조건보다 낮았습니다.",
        "link": {
          "label": "졸업자격실험보고서",
          "url": "https://github.com/Lunar-KiKi/M_RAG/blob/main/FINALDOCS/DELIVERY/GRADUATION_REPORT_60Q_FINAL.pdf"
        }
      },
      {
        "title": "SCD를 원 논문 수식대로 다시 구현",
        "text": "처음 구현한 SCD는 한국어 비율에 효과가 없었습니다(평균 변화 −0.014). 다시 구현한 뒤에는 중간 실험(질문 19개)의 SCD 적용·미적용 답변 76쌍 중 68쌍에서 한국어 비율이 올랐습니다.",
        "link": {
          "label": "재실험 보고서",
          "url": "https://github.com/Lunar-KiKi/M_RAG/blob/main/experiments/reports/reference_scd_rerun_report_KO.md"
        }
      }
    ],
    "stack": [
      "Python",
      "BGE-M3",
      "BM25",
      "CrossEncoder",
      "ChromaDB",
      "Mi:dm 2.0 Base",
      "PyTorch",
      "RAGAS"
    ],
    "media": {
      "layout": "wide",
      "items": [
        {
          "src": "./assets/projects/cube-rag-research-setting.webp",
          "source": "https://raw.githubusercontent.com/Lunar-KiKi/M_RAG/main/FINALDOCS/FIGURES/fig1_1_research_setting.png",
          "alt": "RAG의 검색 단계와 생성 단계에서 HyDE, CAD, SCD가 적용되는 위치",
          "caption": "HyDE · CAD · SCD 적용 위치",
          "sourceSha": "5612edc12801bb0283bffd25c69b2df3f53f9eaa"
        }
      ]
    },
    "links": [
      {
        "label": "졸업자격실험보고서 PDF",
        "url": "https://github.com/Lunar-KiKi/M_RAG/blob/main/FINALDOCS/DELIVERY/GRADUATION_REPORT_60Q_FINAL.pdf"
      },
      {
        "label": "A1 포스터 PDF",
        "url": "https://github.com/Lunar-KiKi/M_RAG/blob/main/FINALDOCS/POSTER/FINAL/M_RAG_A1_FINAL_PRINT.pdf"
      }
    ],
    "commits": [
      {
        "label": "처음 구현한 SCD 재검증",
        "sha": "4a9f33a",
        "url": "https://github.com/Lunar-KiKi/M_RAG/commit/4a9f33afd5b7f7cb5f29713465f47ad9c013fe7a"
      },
      {
        "label": "원 논문 방식 SCD",
        "sha": "34c328e",
        "url": "https://github.com/Lunar-KiKi/M_RAG/commit/34c328e62ab043d8520515da96c98ce59e65ccf8"
      },
      {
        "label": "채점 모델 교차 평가",
        "sha": "ae5b64e",
        "url": "https://github.com/Lunar-KiKi/M_RAG/commit/ae5b64e87b5ae4c02c2bfa80da0ec4ced068bfcb"
      },
      {
        "label": "최종 논문·포스터 (질문 60개)",
        "sha": "f62b7ff",
        "url": "https://github.com/Lunar-KiKi/M_RAG/commit/f62b7fff6387efe9cf9b823a080b6ad0a5000a85"
      }
    ]
  },
  {
    "slug": "startup-rag",
    "title": "창업지원 RAG 챗봇",
    "repo": "https://github.com/Lunar-KiKi/chatbot-with-kt-dgucenter",
    "meta": [
      "KT 디지털인재장학생 · 대구광역시 협업",
      "Project Leader · Technical Lead",
      "2025.08"
    ],
    "tagline": "창업 희망자의 질문에 답하는 RAG 챗봇 서비스, 2025.08 해커톤 결과물",
    "intro": "질문 분류에 따라 검색할 데이터를 고르고, 검색한 통계와 공고를 근거로 답하는 RAG를 설계했습니다.",
    "headline": "질문을 창업·정책·트렌드로 나눠 통계 CSV, 공고 API, 검색량 API에서 답을 찾는 RAG",
    "built": [
      "분류마다 검색 대상을 나눈 RAG 설계와 구현: 창업은 통계·사업장 CSV, 정책은 대구창업허브·K-Startup 공고 API, 트렌드는 네이버 데이터랩 API",
      "ko-sroberta 임베딩으로 통계·사업장·정책 문서 검색",
      "Midm-2.0-Mini가 A~D 한 글자로 답하게 해 질문을 창업·정책·트렌드·범위 밖 4종으로 나누는 분류기 개발",
      "FastAPI·React 연결, 2026.07 한 달간 Cloud Run(최소 인스턴스 0)과 Netlify로 재배포해 시연, NIM Llama-3.1-8B와 키워드 검색으로 경량화 (현재 종료)"
    ],
    "resultsLabel": "설계 기준",
    "results": [
      "창업 질문 문맥: 해당 업종 최근 3년 통계와 임베딩 검색 결과를 합쳐 최대 8개",
      "답변 프롬프트로 동성로 지역과 데이터에 있는 수치만 답하게 제한"
    ],
    "notes": [
      {
        "title": "분류 라벨은 생성 초반에 정하기",
        "text": "2025년 8월에는 분류를 가볍게 하려고, 생성 초반 몇 단계에서 라벨을 정하는 방식을 검토했습니다. 후보는 선택지 로짓 합산, 최고 로짓 선택, 생성된 A~D 글자 읽기였습니다. POC 기준인 1초 이내 분류를 가장 간단하게 통과한 글자 읽기 방식을 썼고, 출력 토큰은 4개로 제한했습니다.",
        "link": {
          "label": "labeling.py",
          "url": "https://github.com/Lunar-KiKi/chatbot-with-kt-dgucenter/blob/52269ceb61332a532e24cc8bf48794181c01ba86/DSL_CHAT_BOT/backend/services/labeling.py"
        }
      },
      {
        "title": "통계 수치는 데이터에서 그대로 넣기",
        "text": "창업 답변의 연도별 통계와 대표 사업장은 검색한 데이터를 그대로 목록으로 넣었습니다. LLM에는 통계 해석, 창업 조언, 요약만 맡겼습니다.",
        "link": {
          "label": "startup_service.py",
          "url": "https://github.com/Lunar-KiKi/chatbot-with-kt-dgucenter/blob/52269ceb61332a532e24cc8bf48794181c01ba86/DSL_CHAT_BOT/backend/services/startup_service.py"
        }
      },
      {
        "title": "업종을 먼저 찾고 검색",
        "text": "질문에 나온 업종은 동의어 사전으로 먼저 찾았습니다. 그 업종의 최근 통계를 임베딩 검색 결과보다 앞에 넣었습니다.",
        "link": {
          "label": "startup_service.py",
          "url": "https://github.com/Lunar-KiKi/chatbot-with-kt-dgucenter/blob/52269ceb61332a532e24cc8bf48794181c01ba86/DSL_CHAT_BOT/backend/services/startup_service.py"
        }
      }
    ],
    "stack": [
      "Python",
      "FastAPI",
      "React",
      "Midm-2.0-Mini",
      "Sentence Transformers",
      "NVIDIA NIM",
      "Cloud Run",
      "Netlify"
    ],
    "media": {
      "layout": "square",
      "items": [
        {
          "src": "./assets/projects/startup-rag-responsive.webp",
          "source": "https://raw.githubusercontent.com/Lunar-KiKi/chatbot-with-kt-dgucenter/main/ops/images/Screenshot/%EB%B0%98%EC%9D%91%ED%98%95UI.png",
          "alt": "태블릿과 휴대폰에서 연 창업지원 챗봇 화면. 카테고리 선택 안내와 트렌드 답변",
          "caption": "태블릿·휴대폰 화면",
          "sourceSha": "2943dd623db082667af7b2fca4f24f7f30f6aa8e"
        }
      ]
    },
    "links": [
      {
        "label": "시연 영상 (mp4 다운로드, 27MB)",
        "url": "https://github.com/Lunar-KiKi/chatbot-with-kt-dgucenter/blob/main/ops/presentations/%EC%8B%9C%EC%97%B0%EC%98%81%EC%83%81.mp4"
      }
    ],
    "commits": [
      {
        "label": "분류기와 카테고리별 답변 (2025.08 데모)",
        "sha": "52269ce",
        "url": "https://github.com/Lunar-KiKi/chatbot-with-kt-dgucenter/commit/52269ceb61332a532e24cc8bf48794181c01ba86"
      },
      {
        "label": "Cloud Run·Netlify 배포",
        "sha": "d111c15",
        "url": "https://github.com/Lunar-KiKi/chatbot-with-kt-dgucenter/commit/d111c15ac7754c3cc96824f891d5e613a0efe532"
      },
      {
        "label": "Cloud Run 비용 설정",
        "sha": "3f2a33c",
        "url": "https://github.com/Lunar-KiKi/chatbot-with-kt-dgucenter/commit/3f2a33c9a92b619555850751005f9bae8d32be9f"
      }
    ]
  }
];

export const otherProjects = [
  {
    "slug": "code-blue",
    "title": "CODE BLUE",
    "repo": "https://github.com/Lunar-KiKi/AI_FinalTerm",
    "meta": [
      "2026-1 인공지능 수업"
    ],
    "tagline": "PPO로 보스전 에이전트를 학습한 게임 AI 프로젝트",
    "results": [
      "사람과 같은 관측·조작 조건에서 보스전을 깨는 플레이어 에이전트 학습",
      "1M 스텝 학습 892판 중 보스 처치 199판, 학습 마지막 100판 클리어율 80%"
    ],
    "stack": [
      "Unity",
      "C#",
      "ML-Agents",
      "PPO"
    ],
    "links": [
      {
        "label": "1M 스텝 학습 결과 보고서",
        "url": "https://github.com/Lunar-KiKi/AI_FinalTerm/blob/main/docs/rl_final/PPO_1M_CLEAR_FINAL_REPORT.md"
      },
      {
        "label": "에이전트 플레이 영상 (100K→1M, YouTube)",
        "url": "https://youtu.be/Z8J5FgpiIC8"
      },
      {
        "label": "사람 플레이 영상 (YouTube)",
        "url": "https://youtu.be/coZqrOBU-jg"
      }
    ]
  },
  {
    "slug": "gan-vfls",
    "title": "GAN 학습 안정화 실험 (가설 기각)",
    "repo": "https://github.com/Lunar-KiKi/gan-vfls-stability",
    "meta": [
      "2026.03–04"
    ],
    "tagline": "판별자 출력의 분산으로 학습 강도를 조절하는 기법(VFLS)을 설계하고 검증한 GAN 실험 프로젝트",
    "results": [
      "기준 모델 2개(DCGAN·SNGAN)와 VFLS 변형 12개 × CIFAR-10·MNIST × 시드 3개로 84회 학습, FID·IS·KID 비교",
      "CIFAR-10 SNGAN 최고 FID 25.97±1.30 (기준 26.90±0.66), 후속 48회 실험의 CIFAR-10 설정도 Welch t-검정에서 모두 유의하지 않음",
      "가설을 기각하고, 학습 로그로 실패 원인(한 변형은 거의 모든 epoch에서 개입, 다른 변형은 초반 이후 비활성)을 기록"
    ],
    "stack": [
      "Python",
      "PyTorch",
      "SciPy",
      "Runpod"
    ],
    "links": []
  },
  {
    "slug": "kb-apartment-price-forecast",
    "title": "KB 아파트 매매가격지수 예측",
    "repo": "https://github.com/Lunar-KiKi/kb-apartment-price-forecast",
    "meta": [
      "2026-1 인공지능 수업"
    ],
    "tagline": "서울 아파트 매매가격지수 시계열 예측 프로젝트",
    "results": [
      "서울 6개 구의 KB 주간 지수 251주로 ARIMA와 SimpleRNN·GRU·LSTM 학습, 3주 뒤 지수 예측",
      "ARIMA 3주 뒤 예측 RMSE 0.409, 같은 평가 구간에서 추세를 반영하지 않는 무변화 기준(0.876) 대비 약 53% 감소"
    ],
    "stack": [
      "Python",
      "statsmodels",
      "PyTorch",
      "pandas"
    ],
    "links": []
  },
  {
    "slug": "lol-win-prediction",
    "title": "LoL 15분 데이터 승패 예측",
    "repo": "https://github.com/Lunar-KiKi/DataScience_3-1",
    "meta": [
      "데이터과학 수업"
    ],
    "tagline": "리그 오브 레전드 15분 시점 데이터로 승패를 예측한 데이터 분석 프로젝트",
    "results": [
      "Kaggle 경기 94,355개에서 양 팀 격차 변수의 승패 차이를 Welch t-검정으로 확인(전 변수 p<0.001), 다중공선성은 PCA로 줄임(주성분 13개로 분산 95%)",
      "원본·스케일링·PCA 데이터 × 로지스틱 회귀(Ridge·Lasso·ElasticNet 포함)·랜덤 포레스트·XGBoost 비교, 정확도 약 0.78, F1 최고 0.770",
      "Lasso가 고른 변수로 의사결정나무(정확도 0.7775)를 만들어 제가 플레이한 11경기에 적용"
    ],
    "stack": [
      "Python",
      "pandas",
      "SciPy",
      "scikit-learn",
      "XGBoost"
    ],
    "links": []
  },
  {
    "slug": "hots-pod",
    "title": "Hot's POD",
    "repo": "https://github.com/lh7721004/Hot-s-Pod",
    "meta": [
      "검색 설계·검증 담당",
      "2025.11"
    ],
    "tagline": "자연어로 소모임을 찾는 검색 서비스",
    "results": [
      "의미 검색으로 모임 후보를 찾고, 장소·카테고리 조건은 MariaDB에서 다시 확인",
      "조건 필터를 거치며 흐트러진 순서를 유사도 기준으로 다시 정렬",
      "LLM에는 DB에서 확인된 모임을 최대 5개만 전달"
    ],
    "stack": [
      "Python",
      "FastAPI",
      "Sentence Transformers",
      "ChromaDB",
      "MariaDB",
      "React"
    ],
    "links": [
      {
        "label": "유사도 순 재정렬 bde5c71",
        "url": "https://github.com/lh7721004/Hot-s-Pod/commit/bde5c71527ad0b3447d8b2f38f900aeea29ce6af"
      },
      {
        "label": "유사도 임계값 조정 2ff5366",
        "url": "https://github.com/lh7721004/Hot-s-Pod/commit/2ff5366e1b451184b9518a57155c4d5176af4a54"
      },
      {
        "label": "검색 정확도 개선 e1d6e14",
        "url": "https://github.com/lh7721004/Hot-s-Pod/commit/e1d6e143857955fbcd18d8cf45892b9184cedb2e"
      }
    ]
  },
  {
    "slug": "tmdb-multimodal-genre-classification",
    "title": "TMDb 멀티모달 장르 분류",
    "repo": "https://github.com/Lunar-KiKi/tmdb-multimodal-genre-classification",
    "meta": [
      "2026-1 인공지능 수업"
    ],
    "tagline": "포스터·줄거리 기반 멀티모달 분류 프로젝트",
    "results": [
      "영화 포스터와 줄거리로 장르 10개 분류, 이미지 인코더 2종 × 융합 방식 3종(early·late·joint)에 단독 모델 3개를 더한 9개 실험 비교",
      "ResNet50 + Transformer late fusion 테스트 정확도 0.7287, F1(weighted) 0.7274 (텍스트만 0.6893, 이미지만 0.4885)"
    ],
    "stack": [
      "Python",
      "PyTorch",
      "torchvision",
      "Runpod"
    ],
    "links": []
  }
];
