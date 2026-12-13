import { existsSync } from "node:fs";
import path from "node:path";

/** 빌드 시점에 public 폴더에 이미지가 있는지 확인 (없으면 자리표시 박스를 그린다) */
export function hasPublicFile(src: string) {
  return existsSync(path.join(process.cwd(), "public", src));
}
