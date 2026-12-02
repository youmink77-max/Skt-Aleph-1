# T01 · 자기소개 웹사이트 (Beom Yun Joon · Louis)

채용 담당자에게 설계부터 운영·보안까지 끝까지 책임지고 구현하는 풀스택·인프라 개발자 **Beom Yun Joon (Louis)**의 실제 공개 프로젝트 경험과 문제 해결 방식을 소개하는 정적 1페이지 픽셀 아트 웹사이트입니다.

## 공개 및 저장소 정보

- **결과물 URL (GitHub Pages)**: `https://youmink77-max.github.io/Skt-Aleph-1/`
- **소스 저장소**: `https://github.com/youmink77-max/Skt-Aleph-1`
- **접근성 조건**: 로그인·인증·초대·비밀번호·OAuth·CAPTCHA 없이 새 시크릿 창에서 즉시 열람 가능

## 주요 구성 및 특징

1. **라이트 스튜디오 픽셀 아트 단일 페이지 (`index.html`, `styles.css`, `script.js`)**
   - 24×24 픽셀 개발자 아바타·마스코트·탭 아이콘 SVG(`shape-rendering="crispEdges"`), 도트 그리드 배경, 최상위 패널 하드 픽셀 그림자, `Pretendard` 한글 통일 및 `word-break: keep-all` 적용
   - `1366×768`(노트북) 및 `1920×1080`(대형 모니터) 첫 화면에 소개·활동·근거 영역 동시 노출 및 가로 오버플로 0건
2. **장점 3선 탭 전환 + 근거 상세 보기 (STAR 구조)**
   - **01. 검증 기반 풀스택**: [TravelLedger (Calen)](https://github.com/chefbeom/TravelLedger)
   - **02. 게이트웨이·장애대응**: [model-gateway-platform (AIConnect)](https://github.com/chefbeom/model-gateway-platform)
   - **03. 정합성·보안 확장**: [Fileinnoutdrive](https://github.com/chefbeom/Fileinnoutdrive)
   - 마우스 클릭 및 키보드(`Tab`, `Enter`, `Space`, `ArrowLeft`/`ArrowRight`, `Home`/`End`) 완전 호환
3. **모션 제어 및 웹 접근성**
   - OS `prefers-reduced-motion: reduce` 대응 및 상단 소형 `모션 줄이기` 토글 버튼 제공
   - WCAG 2.1 명도 대비 실측 최저 **6.41:1** 충족 (일반 4.5:1 이상, 큰 글자 3:1 이상)
   - `h1 → h2 → h3` 계층 준수 (수준 건너뛰기 0건)
4. **정보 공개 범위 및 보안 원칙**
   - 공개(4개): 영문명·닉네임(`Beom Yun Joon · Louis`), 관심 분야·기술 스택, 공개 프로젝트 3종·근거, 공개 GitHub 프로필
   - 비공개(4개): 한글 실명·생년월일, 개인 전화번호, 거주지 집 주소, 개인 이메일·학교·사진 (소스·문서·Git 기록 내 0건 유지)

## 로컬 실행 방법

정적 HTML/CSS/JS 파일로 구성되어 있어 별도 빌드 없이 실행할 수 있습니다.

```bash
python -m http.server 8080
```

브라우저에서 `http://127.0.0.1:8080` 으로 접속하면 확인할 수 있습니다.

## 첨부 산출물 목록

- [기획서 및 구현 설계서 완성본](docs/T01_기획서_및_구현설계서_완성본.md)
- [5대 품질 검사 및 해상도 검증 기록서](docs/T01_5대_품질검사_및_해상도_검증기록.md)
- [최종 제출문](docs/T01_최종_제출문.md)
- 검증 스크린샷: `docs/screenshots/viewport-1366x768.png`, `docs/screenshots/viewport-1920x1080.png`, `docs/screenshots/evidence-expanded-1366x768.png`
