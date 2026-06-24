import { createHash } from "node:crypto";
import type { RawJob } from "./types";

/** تطبيع نص لأغراض البصمة فقط (إزالة التشكيل والمسافات الزائدة) */
function norm(s: string): string {
  return s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[ً-ٟؐ-ؚ]/g, "") // تشكيل عربي
    .replace(/\s+/g, " ")
    .trim();
}

/** المضيف + المسار من الرابط (يتجاهل بارامترات التتبّع) */
function urlKey(u: string): string {
  try {
    const url = new URL(u);
    return url.host + url.pathname.replace(/\/+$/, "");
  } catch {
    return u;
  }
}

/**
 * بصمة فريدة لمنع التكرار: تعتمد على الجهة + العنوان + رابط التقديم.
 * هكذا لا تتكرّر الفرصة نفسها بين تشغيلات يومية متتالية.
 */
export function fingerprint(orgId: string, job: RawJob): string {
  const basis = `${orgId}|${norm(job.title)}|${urlKey(job.applyUrl)}`;
  return createHash("sha1").update(basis).digest("hex").slice(0, 16);
}
