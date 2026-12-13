-- 시공사례 게시판 (관리자 글쓰기 → 방문할 때 바로 보임)
CREATE TABLE IF NOT EXISTS posts (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  created_at  TEXT    NOT NULL DEFAULT (datetime('now')),
  updated_at  TEXT    NOT NULL DEFAULT (datetime('now')),
  work_date   TEXT,                         -- 시공일 YYYY-MM-DD (모르면 비움 → 올린 날 기준 정렬)
  region      TEXT,                         -- yangju | dongducheon | namyangju | guri | uijeongbu | NULL(그 외)
  place       TEXT    NOT NULL,             -- 화면 표기 (예: 양주 옥정동)
  business    TEXT    NOT NULL,             -- 업종 (예: 케이크)
  work        TEXT    NOT NULL,             -- 작업 (예: 어닝 + 간판)
  types       TEXT    NOT NULL,             -- 종류 JSON 배열 ["galva","awning"]
  body        TEXT    NOT NULL DEFAULT '',  -- 짧은 설명 (선택)
  photos      TEXT    NOT NULL,             -- 사진 JSON [{src,alt,width,height}] 첫 장 = 대표
  pinned      INTEGER NOT NULL DEFAULT 0,   -- 메인 고정
  published   INTEGER NOT NULL DEFAULT 1    -- 0 = 숨김 (관리자에게만 보임)
);
CREATE INDEX IF NOT EXISTS posts_sort ON posts (published, work_date, created_at);
