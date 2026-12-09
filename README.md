# 🥭 망고패밀리가 떴다! — 가족여행 아카이브 (GitHub Pages)

## 1. 3분 만에 고정 웹 링크 만들기 (최초 1회)
1. GitHub에서 새 저장소(`mango-family-trip`, Public)를 생성합니다.
2. 이 압축 파일의 모든 폴더와 파일을 저장소에 업로드(Commit)합니다.
3. 저장소 상단 **Settings → Pages → Branch: `main` / `/ (root)` → Save**를 누릅니다.
4. 약 1분 후 아래 고정 주소가 생성됩니다.
   - **가족 아카이브 홈**: `https://<깃허브아이디>.github.io/mango-family-trip/`
   - **시즌4 일반 링크**: `https://<깃허브아이디>.github.io/mango-family-trip/season4/`
   - **부모님 큰글씨 전용 링크**: `https://<깃허브아이디>.github.io/mango-family-trip/season4/?mode=senior`

## 2. 배너 이미지 나중에 바꾸는 법 (10초)
- `season4/assets/banner.jpg` 파일을 새 이미지(같은 파일명 `banner.jpg`)로 덮어쓰기만 하면 아카이브 홈과 시즌4 가이드북 배너가 동시에 바뀝니다.

## 3. 구글 시트 수정 → 웹사이트 자동 반영 (A+B 하이브리드)
- **사전 설정 1가지**: 구글 시트 우측 상단 `공유` → **링크가 있는 모든 사용자: 뷰어**로 설정해 주세요.
- **방법 ① (가장 간편 · 기본 활성화)**: 매일 자정 자동 동기화되며, 즉시 반영하고 싶을 땐 GitHub **Actions → Sync Google Sheet & Deploy Pages → Run workflow** 버튼만 누르면 됩니다.
- **방법 ② (선택 · 시트 안에서 1클릭 반영)**: `scripts/apps_script_sync.gs` 코드를 구글 시트 `확장 프로그램 → Apps Script`에 붙여넣으면 시트 상단에 `🥭 망고패밀리 웹 → 🚀 웹사이트 즉시 반영` 버튼이 생깁니다.
