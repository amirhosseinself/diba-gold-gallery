"use client";

import { useRef } from "react";
import { useRouter } from "next/navigation";

type Props = {
  children: React.ReactNode;
  className?: string;
};

export function ProductFiltersForm({ children, className }: Props) {
  const formRef = useRef<HTMLFormElement>(null);
  const router = useRouter();

  const handleReset = () => {
    formRef.current?.reset();
    router.push("/products");
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const params = new URLSearchParams();

    for (const [key, value] of formData.entries()) {
      const str = String(value).trim();
      if (str) params.set(key, str);
    }

    const qs = params.toString();
    router.push(qs ? `/products?${qs}` : "/products");
  };

  return (
    <form
      ref={formRef}
      action="/products"
      method="get"
      onSubmit={handleSubmit}
      onReset={(e) => {
        e.preventDefault();
        handleReset();
      }}
      className={className}
    >
      {children}
    </form>
  );
}