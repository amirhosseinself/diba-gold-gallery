"use client";

import { useCart } from "@/components/providers/CartProvider";
import Image from "next/image";
import Link from "next/link";
import { useWishlist } from "@/components/providers/WishlistProvider";
import { useToast } from "@/components/providers/ToastProvider";

const CloseIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

export function MiniCartDrawer({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const { items, removeItem, updateQuantity, subtotal, clear } = useCart();
  const { remove } = useWishlist();
  const { show } = useToast();

  const handleRemove = (productId: string) => {
    removeItem(productId);
    remove(productId);
    show("محصول از سبد خرید حذف شد");
  };

  const handleCheckout = () => {
    if (items.length === 0) return;
    onClose();
  };

  if (!isOpen) return null;

  return (
    <>
      <div
        className="fixed inset-0 z-40 bg-black/30 backdrop-blur-sm"
        onClick={onClose}
        role="overlay"
        aria-label="بستن سبد خرید"
      />
      <div
        className="fixed inset-y-0 right-0 z-50 w-full max-w-md bg-surface border-l border-border shadow-lg flex flex-col transition-transform duration-300 ease-in-out rtl:right-0 rtl:left-full"
        style={{ overscrollBehavior: "contain" }}
      >
        <div className="absolute top-0 right-0 left-0 z-10 flex items-center justify-between px-4 py-3 border-b border-border">
          <h2 className="text-lg font-semibold text-text-primary">سبد خرید</h2>
          <button
            onClick={onClose}
            className="rounded-full p-2 hover:bg-bg-secondary text-text-secondary focus-visible:outline-accent focus-visible:outline-2 focus-visible:outline-offset-2"
            aria-label="بستن سبد خرید"
          >
            <CloseIcon />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {items.length === 0 ? (
            <div className="text-center py-10">
              <p className="text-sm text-text-secondary">سبد خرید خالی است</p>
              <Link
                href="/products"
                className="mt-4 inline-flex rounded-md bg-text-primary px-5 py-2 text-sm text-bg-secondary"
              >
                مشاهده محصولات
              </Link>
            </div>
          ) : (
            <>
              {items.map((item) => (
                <div key={item.product.id} className="flex gap-3 rounded-lg bg-bg-secondary p-3 border border-border">
                  <Image
                    src={item.product.imageUrl}
                    alt={item.product.name}
                    width={60}
                    height={60}
                    className="rounded-md object-cover"
                  />
                  <div className="flex-1 space-y-1">
                    <Link
                      href={`/products/${item.product.slug}`}
                      className="text-sm font-medium text-text-primary hover:text-accent"
                    >
                      {item.product.name}
                    </Link>
                    <p className="text-xs text-text-secondary">
                      {item.product.purity} · {item.product.netWeight} گرم
                    </p>
                    <p className="text-sm font-semibold text-price">
                      {new Intl.NumberFormat("fa-IR").format(item.product.manualPrice)} تومان
                    </p>
                  </div>
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                        className="rounded border border-border px-2 py-1 text-xs hover:bg-bg-secondary"
                        aria-label="کم کردن تعداد"
                      >
                        −
                      </button>
                      <span className="text-xs text-text-primary">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                        className="rounded border border-border px-2 py-1 text-xs hover:bg-bg-secondary"
                        aria-label="افزایش تعداد"
                      >
                        +
                      </button>
                    </div>
                    <button
                      onClick={() => handleRemove(item.product.id)}
                      className="text-xs text-error hover:underline"
                      aria-label="حذف محصول"
                    >
                      حذف
                    </button>
                  </div>
                </div>
              ))}
              <div className="pt-4 border-t border-border">
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-medium text-text-primary">جمع کل:</span>
                  <span className="text-sm font-semibold text-price">
                    {new Intl.NumberFormat("fa-IR").format(subtotal)} تومان
                  </span>
                </div>
                <button
                  onClick={handleCheckout}
                  className="w-full rounded-md bg-text-primary px-4 py-2 text-sm text-bg-secondary hover:bg-deep-rose-gold disabled:opacity-60"
                  disabled={items.length === 0}
                >
                  ادامه سفارش
                </button>
                <button
                  onClick={() => {
                    clear();
                    onClose();
                    show("سبد خرید خالی شد");
                  }}
                  className="w-full mt-2 rounded-md border border-border px-4 py-2 text-sm text-text-primary hover:bg-bg-secondary"
                >
                  خالی کردن سبد
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
}