"use client";

export function DeleteButton({
  children = "حذف",
  confirmMessage = "این مورد حذف شود؟ این کار قابل بازگشت نیست.",
  className = "text-xs text-rose-700 transition-colors hover:text-rose-900 hover:underline",
}: {
  children?: React.ReactNode;
  confirmMessage?: string;
  className?: string;
}) {
  return (
    <button
      type="submit"
      onClick={(event) => {
        if (!window.confirm(confirmMessage)) event.preventDefault();
      }}
      className={className}
    >
      {children}
    </button>
  );
}
