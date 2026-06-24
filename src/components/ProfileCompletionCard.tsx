import Link from "next/link";
import { ProgressBar } from "@/components/states";
import { profileCompletion } from "@/data/profile";
import type { CandidateProfile } from "@/lib/types";
import { CheckCircle2, Circle, ArrowLeft } from "lucide-react";

/** بطاقة اكتمال الملف الشخصي مع العناصر الناقصة */
export function ProfileCompletionCard({
  profile,
}: {
  profile: CandidateProfile;
}) {
  const { percent, missing } = profileCompletion(profile);

  return (
    <div className="rounded-2xl border border-border bg-surface p-5 shadow-soft sm:p-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-base font-extrabold text-ink">اكتمال ملفك</h3>
          <p className="mt-0.5 text-sm text-ink-muted">
            كلما اكتمل ملفك، زادت دقّة المطابقة.
          </p>
        </div>
        <div className="text-left">
          <span className="text-3xl font-extrabold text-brand-700 tabular-nums">
            {percent}%
          </span>
        </div>
      </div>

      <ProgressBar value={percent} className="mt-4" tone={percent >= 80 ? "success" : "brand"} />

      <ul className="mt-4 space-y-2">
        {missing.length === 0 ? (
          <li className="flex items-center gap-2 text-sm font-bold text-success">
            <CheckCircle2 className="h-4 w-4" />
            ملفك مكتمل — أحسنت!
          </li>
        ) : (
          missing.slice(0, 4).map((m) => (
            <li
              key={m}
              className="flex items-center gap-2 text-sm text-ink-soft"
            >
              <Circle className="h-3.5 w-3.5 text-ink-muted" />
              {m}
            </li>
          ))
        )}
      </ul>

      {missing.length > 0 && (
        <Link
          href="/profile"
          className="mt-4 inline-flex items-center gap-1.5 text-sm font-extrabold text-brand-700 hover:text-brand-800"
        >
          أكمل ملفك الآن
          <ArrowLeft className="h-4 w-4" />
        </Link>
      )}
    </div>
  );
}
