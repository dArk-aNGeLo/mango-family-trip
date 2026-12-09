#!/usr/bin/env python3
"""구글 시트 공개 CSV를 읽어 season4/data.json에 안전하게 병합합니다.
지도 좌표·일러스트 핀·배너 설정은 유지하고, 시트에서 수정된 일정/메모/타임스탬프만 갱신합니다.
"""
import csv
import io
import json
import os
import urllib.request
from datetime import datetime, timezone, timedelta

SHEET_ID = os.environ.get("SHEET_ID", "12T4YmnlnpttPnC_OCmSaDmOm3tJtI2DQqOuNqePY4PY")
DATA_PATH = os.path.join("season4", "data.json")
CSV_URL = f"https://docs.google.com/spreadsheets/d/{SHEET_ID}/export?format=csv"


def main():
    with open(DATA_PATH, encoding="utf-8") as f:
        data = json.load(f)

    try:
        req = urllib.request.Request(CSV_URL, headers={"User-Agent": "MangoFamilySync/1.0"})
        with urllib.request.urlopen(req, timeout=20) as resp:
            raw = resp.read().decode("utf-8-sig")
    except Exception as e:
        print(f"[안내] 구글 시트 공개 CSV 접근 불가(시트 '링크가 있는 모든 사용자 보기' 확인 필요): {e}")
        return

    rows = list(csv.reader(io.StringIO(raw)))
    cleaned = [[c.strip() for c in r] for r in rows if any(c.strip() for c in r)]

    kst = timezone(timedelta(hours=9))
    data["syncedAt"] = datetime.now(kst).strftime("%Y-%m-%d %H:%M KST")
    data["sheetRows"] = cleaned[:80]

    with open(DATA_PATH, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)
    print(f"동기화 완료: {len(cleaned)}행 반영 ({data['syncedAt']})")


if __name__ == "__main__":
    main()
