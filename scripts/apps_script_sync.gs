/**
 * [선택 기능] 구글 시트 상단에 '🥭 망고패밀리 웹 반영' 메뉴를 추가합니다.
 * 설치 방법: 구글 시트 > 확장 프로그램 > Apps Script 에 붙여넣고
 * 아래 GITHUB_OWNER, GITHUB_REPO, GITHUB_TOKEN(Fine-grained PAT: Contents/Actions 권한)만 입력 후 저장하세요.
 */
const GITHUB_OWNER = '여기에_깃허브_아이디';
const GITHUB_REPO  = 'mango-family-trip';
const GITHUB_TOKEN = '여기에_깃허브_토큰';

function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('🥭 망고패밀리 웹')
    .addItem('🚀 웹사이트 즉시 반영 (GitHub 동기화)', 'triggerGitHubSync')
    .addToUi();
}

function triggerGitHubSync() {
  const url = `https://api.github.com/repos/${GITHUB_OWNER}/${GITHUB_REPO}/dispatches`;
  const options = {
    method: 'post',
    contentType: 'application/json',
    headers: {
      Authorization: 'Bearer ' + GITHUB_TOKEN,
      Accept: 'application/vnd.github+json'
    },
    payload: JSON.stringify({ event_type: 'sheet-updated' }),
    muteHttpExceptions: true
  };
  const res = UrlFetchApp.fetch(url, options);
  if (res.getResponseCode() === 204) {
    SpreadsheetApp.getUi().alert('✅ 동기화 요청 완료! 약 1분 뒤 가족 링크에 최신 일정이 반영됩니다.');
  } else {
    SpreadsheetApp.getUi().alert('⚠️ 오류(' + res.getResponseCode() + '): ' + res.getContentText());
  }
}
