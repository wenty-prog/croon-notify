import { createHash, timingSafeEqual } from "node:crypto";

export type CronAuthResult =
  | { ok: true }
  | { ok: false; status: 401 | 500; error: string };

function sha256(value: string): Buffer {
  return createHash("sha256").update(value).digest();
}

// 驗證 cron-job.org 帶來的 Authorization: Bearer <CRON_SECRET>
export function verifyCronRequest(request: Request): CronAuthResult {
  const secret = process.env.CRON_SECRET;
  if (!secret) {
    console.error("[cronAuth] 環境變數 CRON_SECRET 未設定");
    return { ok: false, status: 500, error: "伺服器設定錯誤" };
  }

  const header = request.headers.get("authorization") ?? "";
  // 先雜湊成固定長度再以 timingSafeEqual 比對，避免以回應時間推測密鑰
  const isValid = timingSafeEqual(sha256(header), sha256(`Bearer ${secret}`));

  return isValid ? { ok: true } : { ok: false, status: 401, error: "Unauthorized" };
}
