# 문종건 · AI Engineer Portfolio

경로 추천과 영어 논문 RAG 프로젝트, 결과 수치와 AI 활용 사례를 정리한 개인 포트폴리오입니다.

🔗 **Live**: https://lunar-kiki.github.io  
✉️ **Contact**: lxnx.kiki@gmail.com

## 사이트 구성

- 히어로: 역할 소개와 대표 결과 2줄
- 프로젝트: 동넷, Cube-RAG. 한 줄 소개, 대표 수치, 맡은 일, 주요 결정 2개, 관련 커밋
- AI 활용: 프로젝트 3개에서 AI에 맡긴 일과 제가 확인하고 정한 것을 나눈 표
- 활동과 학력: KT디지털인재장학생 활동, 학력, 병역
- 그 밖의 프로젝트: 창업지원 RAG 챗봇, Hot's POD, CODE BLUE, KB 아파트 매매가격지수 예측, TMDb 멀티모달 장르 분류
- 기술

## 로컬 확인

```bash
npm run check
npm run build
python -m http.server 4173 -d dist
```

브라우저에서 `http://127.0.0.1:4173/`을 엽니다.

## GitHub Pages 배포

`main`에 push하면 GitHub Actions가 `npm run check → npm run build`를 실행하고, 생성된 `dist/`만 GitHub Pages artifact로 배포합니다.

과거 archive 페이지는 저장소와 배포 대상에서 제거했고, production에는 포트폴리오에 필요한 정적 파일만 포함합니다.

## 콘텐츠 원칙

- 수치는 각 프로젝트 저장소의 커밋, README, 보고서에서 확인한 값만 씁니다.
- 대표 프로젝트 카드는 `소개 → 대표 수치 → 맡은 일 → 세부 수치·기술 → 주요 결정 → 자료·관련 커밋` 순서입니다.
- 오류 메시지나 구조 변경 같은 과정은 각 프로젝트 저장소에 두고, 포트폴리오에는 한두 문장과 링크만 둡니다.
- 프로젝트 이미지는 각 저장소 원본을 줄여 `assets/projects/`에 WebP로 두고, 이미지를 누르면 원본이 열립니다.
