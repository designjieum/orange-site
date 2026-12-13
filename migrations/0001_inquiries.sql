-- 견적 문의함 (D1). 문의일로부터 6개월이 지나면 새 문의가 들어올 때 자동 삭제된다.
-- 같은 연락처로 30분 안에 다시 보내면 새로 만들지 않고 기존 문의를 덮어쓴다 (updated_at 갱신).
CREATE TABLE IF NOT EXISTS inquiries (
  id           INTEGER PRIMARY KEY AUTOINCREMENT,
  created_at   TEXT    NOT NULL DEFAULT (datetime('now')),
  updated_at   TEXT,
  status       TEXT    NOT NULL DEFAULT 'new', -- new / contacted / done
  business     TEXT    NOT NULL,
  region       TEXT    NOT NULL,
  types        TEXT    NOT NULL,
  place        TEXT,
  existing     TEXT,
  open_date    TEXT,
  size         TEXT,
  note         TEXT,
  name         TEXT    NOT NULL,
  phone        TEXT    NOT NULL,
  phone_digits TEXT    NOT NULL, -- 숫자만 (중복 확인용)
  message      TEXT    NOT NULL,
  page         TEXT
);
CREATE INDEX IF NOT EXISTS idx_inquiries_created ON inquiries (created_at);
CREATE INDEX IF NOT EXISTS idx_inquiries_phone ON inquiries (phone_digits, created_at);
