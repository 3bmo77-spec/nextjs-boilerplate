"use client";

import { useRef, useState } from "react";
import {
  UploadCloud,
  FileText,
  CheckCircle2,
  Loader2,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";

export type UploadState =
  | { status: "idle" }
  | { status: "uploading"; progress: number; fileName: string }
  | { status: "done"; fileName: string };

/**
 * بطاقة رفع السيرة الذاتية — سحب وإفلات + محاكاة تقدّم الرفع.
 * عند الانتهاء يُستدعى onComplete لعرض المعاينة والتحليل.
 *
 * ملاحظة: الرفع هنا محاكاة على الواجهة. في الإنتاج تُرسل الملفات إلى
 * تخزين آمن (مثل Supabase Storage) ولا تُعرض بيانات السيرة علنًا.
 */
export interface UploadedCvMeta {
  fileName: string;
  sizeKb: number;
  fileType: "pdf" | "docx";
}

export function CVUploadCard({
  onComplete,
  existingFile,
}: {
  onComplete?: (meta: UploadedCvMeta) => void;
  existingFile?: string;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [drag, setDrag] = useState(false);
  const [state, setState] = useState<UploadState>(
    existingFile ? { status: "done", fileName: existingFile } : { status: "idle" }
  );

  function validate(file: File): boolean {
    const ok = /\.(pdf|docx)$/i.test(file.name);
    if (!ok) {
      alert("الرجاء رفع ملف بصيغة PDF أو DOCX فقط.");
    }
    return ok;
  }

  function handleFile(file: File) {
    if (!validate(file)) return;
    const meta: UploadedCvMeta = {
      fileName: file.name,
      sizeKb: Math.max(1, Math.round(file.size / 1024)),
      fileType: /\.docx$/i.test(file.name) ? "docx" : "pdf",
    };
    let progress = 0;
    setState({ status: "uploading", progress, fileName: file.name });
    const timer = setInterval(() => {
      progress += Math.random() * 22 + 8;
      if (progress >= 100) {
        clearInterval(timer);
        setState({ status: "done", fileName: file.name });
        onComplete?.(meta);
      } else {
        setState({ status: "uploading", progress, fileName: file.name });
      }
    }, 220);
  }

  return (
    <div className="rounded-2xl border border-border bg-surface p-5 shadow-soft sm:p-6">
      {state.status === "idle" && (
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDrag(true);
          }}
          onDragLeave={() => setDrag(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDrag(false);
            const file = e.dataTransfer.files?.[0];
            if (file) handleFile(file);
          }}
          onClick={() => inputRef.current?.click()}
          className={cn(
            "flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 py-12 text-center transition-colors",
            drag
              ? "border-brand-400 bg-brand-50"
              : "border-border bg-sand-50 hover:border-brand-300 hover:bg-brand-50/40"
          )}
        >
          <div className="grid h-16 w-16 place-items-center rounded-2xl bg-brand-100 text-brand-600">
            <UploadCloud className="h-8 w-8" />
          </div>
          <h3 className="mt-4 text-base font-extrabold text-ink">
            اسحب سيرتك الذاتية هنا أو اضغط للرفع
          </h3>
          <p className="mt-1 text-sm text-ink-muted">
            الصيغ المدعومة: PDF أو DOCX · الحد الأقصى 5MB
          </p>
          <input
            ref={inputRef}
            type="file"
            accept=".pdf,.docx"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) handleFile(file);
            }}
          />
        </div>
      )}

      {state.status === "uploading" && (
        <div className="flex flex-col items-center justify-center px-6 py-12 text-center">
          <Loader2 className="h-10 w-10 animate-spin text-brand-600" />
          <p className="mt-4 text-sm font-bold text-ink">
            جارٍ تحليل «{state.fileName}»…
          </p>
          <div className="mt-4 h-2.5 w-full max-w-xs overflow-hidden rounded-full bg-sand-200">
            <div
              className="h-full rounded-full bg-brand-600 transition-all duration-200"
              style={{ width: `${Math.min(100, state.progress)}%` }}
            />
          </div>
          <span className="mt-2 text-xs text-ink-muted tabular-nums">
            {Math.min(100, Math.round(state.progress))}%
          </span>
        </div>
      )}

      {state.status === "done" && (
        <div className="flex items-center gap-4">
          <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-success/10 text-success">
            <FileText className="h-7 w-7" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <p className="truncate text-sm font-extrabold text-ink">
                {state.fileName}
              </p>
              <CheckCircle2 className="h-4 w-4 shrink-0 text-success" />
            </div>
            <p className="mt-0.5 text-xs text-ink-muted">
              تم الرفع والتحليل بنجاح
            </p>
          </div>
          <Button
            variant="subtle"
            size="sm"
            onClick={() => {
              setState({ status: "idle" });
              if (inputRef.current) inputRef.current.value = "";
            }}
          >
            <X className="h-4 w-4" />
            استبدال
          </Button>
        </div>
      )}
    </div>
  );
}
