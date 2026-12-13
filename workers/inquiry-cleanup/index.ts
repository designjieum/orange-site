/**
 * 문의함 자동 정리 (Cloudflare Cron Worker, 하루 한 번)
 * 개인정보처리방침의 "문의일로부터 6개월 보관"을 지키기 위해, 새 문의가 없어도 날짜가 되면 지운다.
 * (functions/api/inquiry.ts 도 새 문의가 들어올 때 같은 정리를 한 번 더 한다)
 */
type Env = { DB: D1Database };

export default {
  async scheduled(_event: ScheduledController, env: Env) {
    const r = await env.DB.prepare("DELETE FROM inquiries WHERE created_at < datetime('now', '-6 months')").run();
    console.log(`inquiry cleanup: ${r.meta.changes} deleted`);
  },
} satisfies ExportedHandler<Env>;
