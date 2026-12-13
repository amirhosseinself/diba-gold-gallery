"use client";

import { useRef, useState } from "react";
import { SafeImage } from "@/components/ui/SafeImage";

const ACCEPT = "image/jpeg,image/png,image/webp,image/avif";
const ALLOWED = ACCEPT.split(",");
const MAX_BYTES = 6 * 1024 * 1024;

const smallButton =
  "inline-flex h-9 items-center justify-center rounded-lg border border-border bg-white px-3 text-xs text-text-primary transition-colors hover:border-accent hover:text-deep-rose-gold disabled:cursor-not-allowed disabled:opacity-60";

export function ImageUploader({
  name,
  defaultValue,
  multiple = true,
  max = 8,
}: {
  name: string;
  defaultValue: string;
  multiple?: boolean;
  max?: number;
}) {
  const initial = defaultValue
    .split(/\r?\n/)
    .map((value) => value.trim())
    .filter(Boolean);
  const [urls, setUrls] = useState<string[]>(multiple ? initial.slice(0, max) : initial.slice(0, 1));
  const [manual, setManual] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const value = multiple ? urls.join("\n") : urls[0] ?? "";
  const limit = multiple ? max : 1;

  const append = (url: string) => {
    setUrls((prev) => {
      if (prev.includes(url)) return prev;
      if (!multiple) return [url];
      if (prev.length >= max) return prev;
      return [...prev, url];
    });
  };

  const addManual = () => {
    const url = manual.trim();
    if (!url) return;
    append(url);
    setManual("");
    setError(null);
  };

  const remove = (url: string) => {
    setUrls((prev) => prev.filter((item) => item !== url));
  };

  const move = (index: number, direction: -1 | 1) => {
    setUrls((prev) => {
      const next = [...prev];
      const target = index + direction;
      if (target < 0 || target >= next.length) return prev;
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });
  };

  const onFiles = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setError(null);
    setPending(true);
    const uploaded: string[] = [];
    try {
      for (const file of Array.from(files)) {
        if (urls.length + uploaded.length >= limit) {
          if (multiple) setError(`حداکثر ${max} تصویر مجاز است.`);
          break;
        }
        if (!ALLOWED.includes(file.type)) {
          setError("فرمت مجاز: JPG، PNG، WebP یا AVIF.");
          continue;
        }
        if (file.size > MAX_BYTES) {
          setError("حجم هر تصویر باید کمتر از ۶ مگابایت باشد.");
          continue;
        }

        const body = new FormData();
        body.append("file", file);
        const response = await fetch("/api/admin/upload", { method: "POST", body });
        const data = (await response.json().catch(() => ({}))) as { url?: string; error?: string };
        if (!response.ok || !data.url) {
          setError(data.error ?? "آپلود تصویر ناموفق بود.");
          continue;
        }
        uploaded.push(data.url);
        if (!multiple) break;
      }

      if (uploaded.length > 0) {
        if (multiple) setUrls((prev) => [...prev, ...uploaded].slice(0, max));
        else setUrls([uploaded[0]]);
      }
    } catch {
      setError("ارتباط با سرور برقرار نشد. دوباره تلاش کنید.");
    } finally {
      setPending(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  };

  const atLimit = urls.length >= limit;

  return (
    <div className="space-y-3">
      <input type="hidden" name={name} value={value} />

      {urls.length > 0 ? (
        <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
          {urls.map((url, index) => (
            <li key={`${url}-${index}`} className="overflow-hidden rounded-lg border border-border bg-white">
              <div className="relative aspect-[4/5] bg-bg-primary">
                <SafeImage
                  src={url}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 15vw, 40vw"
                  className="object-cover"
                />
                {index === 0 && multiple ? (
                  <span className="absolute start-1.5 top-1.5 rounded-full bg-deep-teal/90 px-2 py-0.5 text-[10px] font-medium text-on-dark">
                    تصویر اصلی
                  </span>
                ) : null}
              </div>
              <div className="flex items-center justify-between gap-1 border-t border-border px-1.5 py-1.5">
                <div className="flex items-center gap-1">
                  {multiple ? (
                    <>
                      <button
                        type="button"
                        onClick={() => move(index, -1)}
                        disabled={index === 0}
                        aria-label="جابه‌جایی به راست"
                        className="inline-flex h-6 w-6 items-center justify-center rounded border border-border text-xs text-text-secondary transition-colors hover:border-accent hover:text-text-primary disabled:opacity-40"
                      >
                        ›
                      </button>
                      <button
                        type="button"
                        onClick={() => move(index, 1)}
                        disabled={index === urls.length - 1}
                        aria-label="جابه‌جایی به چپ"
                        className="inline-flex h-6 w-6 items-center justify-center rounded border border-border text-xs text-text-secondary transition-colors hover:border-accent hover:text-text-primary disabled:opacity-40"
                      >
                        ‹
                      </button>
                    </>
                  ) : null}
                </div>
                <button
                  type="button"
                  onClick={() => remove(url)}
                  className="text-[11px] text-rose-700 transition-colors hover:text-rose-900 hover:underline"
                >
                  حذف
                </button>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <div className="rounded-lg border border-dashed border-border bg-bg-primary/40 px-4 py-6 text-center text-xs text-text-secondary">
          هنوز تصویری انتخاب نشده است.
        </div>
      )}

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          disabled={pending || atLimit}
          className={smallButton}
        >
          {pending ? "در حال آپلود…" : multiple ? "آپلود تصویر" : "انتخاب تصویر"}
        </button>
        <input
          ref={fileRef}
          type="file"
          accept={ACCEPT}
          multiple={multiple}
          className="hidden"
          onChange={(event) => onFiles(event.target.files)}
        />
        <span className="text-[11px] text-text-secondary">
          JPG، PNG، WebP یا AVIF · حداکثر ۶ مگابایت{multiple ? ` · تا ${max} تصویر` : ""}
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <label htmlFor={`manual-url-${name}`} className="sr-only">
          افزودن تصویر با آدرس
        </label>
        <input
          id={`manual-url-${name}`}
          value={manual}
          onChange={(event) => setManual(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              event.preventDefault();
              addManual();
            }
          }}
          placeholder="یا آدرس تصویر را وارد کنید…"
          className="h-9 min-w-48 flex-1 rounded-lg border border-border bg-white px-3 text-xs text-text-primary outline-none transition-colors placeholder:text-text-secondary/50 focus:border-accent focus:ring-2 focus:ring-accent/20"
          dir="ltr"
        />
        <button
          type="button"
          onClick={addManual}
          disabled={!manual.trim() || atLimit}
          className={smallButton}
        >
          افزودن آدرس
        </button>
      </div>

      {error ? (
        <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs leading-5 text-red-700" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
