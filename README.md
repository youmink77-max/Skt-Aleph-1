# T01 · 자기소개 웹사이트 (Beom Yun Joon · Louis)

채용 담당자에게 설계부터 운영·보안까지 끝까지 책임지고 구현하는 풀스택·인프라 개발자 **Beom Yun Joon (Louis)**의 실제 공개 프로젝트 경험과 문제 해결 방식을 소개하는 정적 1페이지 라이트 픽셀 스튜디오 웹사이트입니다.

| 항목 | 내용 |
| --- | --- |
| **라이브 URL** | https://youmink77-max.github.io/Skt-Aleph-1/ |
| **소스 저장소** | https://github.com/youmink77-max/Skt-Aleph-1 |
| **접근 방식** | 무인증 공개 정적 웹 (로그인·비밀번호·OAuth·CAPTCHA 없이 새 시크릿 창에서 즉시 열람) |
| **핵심 기술** | Vanilla HTML5 · CSS3 · JavaScript (24×24 crispEdges 픽셀 SVG · Pretendard + `keep-all`) |
| **검증 현황** | `1366×768` · `1920×1080` · `390×844` 가로 오버플로 0건 · WCAG 최저 대비 `6.41:1` · 콘솔 오류 0건 |

---

## 1. 화면 미리보기

<table>
  <tr>
    <td align="center" width="50%">
      <img src="docs/screenshots/viewport-1366x768.png" alt="T01 1366x768 첫 화면" width="100%" /><br />
      <sub>1366×768 첫 화면 (소개 · 장점 탭 · 근거 요약 동시 노출)</sub>
    </td>
    <td align="center" width="50%">
      <img src="docs/screenshots/evidence-expanded-1366x768.png" alt="T01 근거 상세 펼침 화면" width="100%" /><br />
      <sub>근거 상세 보기 펼침 및 STAR 기반 프로젝트 근거</sub>
    </td>
  </tr>
</table>

---

## 2. 핵심 구현 및 기능

- **라이트 픽셀 스튜디오 1페이지 레이아웃 (`index.html`, `styles.css`, `script.js`)**
  - `24×24` 픽셀 개발자 아바타·동물 마스코트·탭 아이콘 SVG(`shape-rendering="crispEdges"`), 도트 그리드 배경, 하드 픽셀 그림자를 적용했습니다.
  - `Pretendard` 한글 통일 및 `word-break: keep-all`을 적용하고, `1366×768`(노트북) 및 `1920×1080`(대형 모니터) 첫 화면에 소개·활동·근거 영역이 동시에 보이도록 구성했습니다.
- **장점 3선 STAR 탭 전환 및 근거 상세 보기**
  - **01. 검증 기반 풀스택**: [TravelLedger (Calen)](https://github.com/chefbeom/TravelLedger)
  - **02. 게이트웨이·장애대응**: [model-gateway-platform (AIConnect)](https://github.com/chefbeom/model-gateway-platform)
  - **03. 정합성·보안 확장**: [Fileinnoutdrive](https://github.com/chefbeom/Fileinnoutdrive)
  - 각 패널의 **근거 상세 보기** 토글과 공개 저장소 링크를 통해 상황(S)·행동(A)·결과(R)를 즉시 확인할 수 있습니다.
- **키보드 접근성 및 모션 제어**
  - 마우스 클릭뿐만 아니라 `Tab`, `Enter`, `Space`, `ArrowLeft`/`ArrowRight`, `Home`/`End` 키보드 조작을 완전 지원합니다.
  - OS `prefers-reduced-motion: reduce` 자동 반영 및 상단 `모션 줄이기` 토글 버튼을 제공합니다.
- **정보 공개 범위 기준**
  - **공개 (4항목)**: 영문명·닉네임(`Beom Yun Joon · Louis`), 관심 분야·기술 스택, 공개 프로젝트 3종·근거, 공개 GitHub 프로필
  - **비공개 (4항목)**: 한글 실명·생년월일, 개인 전화번호, 거주지 집 주소, 개인 이메일·학교·사진

---

## 3. 빠른 확인 방법

1. **접속**: 새 시크릿 창에서 https://youmink77-max.github.io/Skt-Aleph-1/ 에 로그인 없이 접속합니다.
2. **핵심 조작**: 상단 탭 `01`~`03`을 클릭하거나 `Tab` + `Enter`/`Space`로 전환하고, 각 패널의 **근거 상세 보기** 버튼을 눌러 STAR 근거와 **저장소 보기** 링크를 확인합니다.
3. **통과 기준**: `1366×768`·`1920×1080`에서 가로 스크롤 없이 소개·활동·근거가 함께 보이고, 탭 전환·근거 펼침·동물 캐릭터 반응이 콘솔 오류 0건으로 동작하면 정상입니다.

---

## 4. 로컬 실행 및 검증

정적 HTML/CSS/JS 프로젝트로 별도 빌드나 의존성 설치 없이 실행할 수 있습니다.

```powershell
# 로컬 정적 서버 실행 (http://127.0.0.1:8080)
python -m http.server 8080
```

---

## 5. 품질 · 보안 검증 요약

| 점검 항목 | 실측 결과 | 비고 |
| --- | --- | --- |
| **해상도 & 가로 오버플로** | `1366×768`(`1351px`) · `1920×1080`(`1920px`) · `390×844`(`375px`) | 가로 오버플로 0건 |
| **웹 접근성 & 명도 대비** | 가시 텍스트 87건 최저 대비 **`6.41:1`** · 건너뛴 헤딩 `0건` | Tab 순환 20단계 고대비 초점 |
| **링크 · 콘솔 · 네트워크** | 내부/외부 링크 10건 전수 정상 · 콘솔/예외/4xx·5xx **`0건`** | 인라인 SVG 파비콘 적용 |
| **개인정보 · 비밀값 보호** | 한글 실명·전화번호·주소·개인 이메일·비밀키 **`0건`** | 과제 전용 공개 계정 분리 |

---

## 6. 문서 및 산출물

- [기획서 및 구현 설계서 완성본](docs/T01_기획서_및_구현설계서_완성본.md)
- [5대 품질 검사 및 해상도 검증 기록서](docs/T01_5대_품질검사_및_해상도_검증기록.md)
- [최종 제출문](docs/T01_최종_제출문.md)
- 스크린샷: `docs/screenshots/viewport-1366x768.png`, `docs/screenshots/viewport-1920x1080.png`, `docs/screenshots/evidence-expanded-1366x768.png`

---

## 7. SKT-ALEPH 과제 시리즈

| 과제 | 프로젝트 | 라이브 | 저장소 |
| --- | --- | --- | --- |
| **T01 (현재)** | **자기소개 웹사이트 (Beom Yun Joon · Louis)** | **[라이브](https://youmink77-max.github.io/Skt-Aleph-1/)** | **[Skt-Aleph-1](https://github.com/youmink77-max/Skt-Aleph-1)** |
| T02 | 픽셀 크로니클: 5×12 2D 턴제 아레나 | [라이브](https://youmink77-max.github.io/Skt-Aleph-2/) | [Skt-Aleph-2](https://github.com/youmink77-max/Skt-Aleph-2) |
| T03 | 글담 스튜디오 (한글 카드·밈 이미지 편집기) | [라이브](https://youmink77-max.github.io/Skt-Aleph-3/) | [Skt-Aleph-3](https://github.com/youmink77-max/Skt-Aleph-3) |
| T04 | 서울 도트 기상판 (Seoul Pixel Info Board) | [라이브](https://youmink77-max.github.io/Skt-Aleph-4/) | [Skt-Aleph-4](https://github.com/youmink77-max/Skt-Aleph-4) |
| T05 | 대화가 끊겨도 이어지는 프로젝트 (세션 인수인계) | [보고서](https://youmink77-max.github.io/Skt-Aleph-5/) · [개선 앱](https://youmink77-max.github.io/Skt-Aleph-5/app/) | [Skt-Aleph-5](https://github.com/youmink77-max/Skt-Aleph-5) |
| T06 | 플랜두씨 다이어리 1 (Plan-Do-See 데이터 연계) | [라이브](https://youmink77-max.github.io/Skt-Aleph-6/) | [Skt-Aleph-6](https://github.com/youmink77-max/Skt-Aleph-6) |
| T07 | 플랜두씨 다이어리 2 (회원 인증·인가·세션) | [라이브](https://youmink77-max.github.io/Skt-Aleph-7/) | [Skt-Aleph-7](https://github.com/youmink77-max/Skt-Aleph-7) |
