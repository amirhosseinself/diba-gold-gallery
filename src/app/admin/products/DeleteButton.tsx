"use client";

import { useFormStatus } from "react-dom";

export function DeleteButton({
  children = "حذف",
  confirmMessage = "این مورد حذف شود؟ این کار قابل بازگشت نیست.",
  className = "text-xs text-rose-700 transition-colors hover:text-rose-900 hover:underline disabled:cursor-not-allowed disabled:opacity-60",
  pendingLabel = "در حال حذف...",
}: {
  children?: React.ReactNode;
  confirmMessage?: string;
  className?: string;
  pendingLabel?: string;
}) {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      onClick={(event) => {
        if (pending) return;
        if (!window.confirm(confirmMessage)) event.preventDefault();
      }}
      className={className}
      aria-busy={pending}
    >
      {pending ? (
        <span className="inline-flex items-center gap-1.5">
          <span className="inline-block h-3.5 w-3.5 animate-spin rounded-full border-2 border-current/30 border-t-current" aria-hidden="true" />
          <span>{pendingLabel}</span>
        </span>
      ) : (
        children
      )}
    </button>
  );
}
