import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

function IconBase({ children, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      {children}
    </svg>
  );
}

export function SearchIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </IconBase>
  );
}

export function HeartIcon({ filled = false, ...props }: IconProps & { filled?: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M20.8 5.6a5.1 5.1 0 0 0-7.2 0L12 7.2l-1.6-1.6a5.1 5.1 0 0 0-7.2 7.2l1.5 1.5L12 21l7.3-6.7 1.5-1.5a5.1 5.1 0 0 0 0-7.2Z" />
    </svg>
  );
}

export function CartIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M3 4h2l2.2 10.2a2 2 0 0 0 2 1.6h7.9a2 2 0 0 0 2-1.6L21 7H6" />
      <circle cx="10" cy="20" r="1.2" />
      <circle cx="18" cy="20" r="1.2" />
    </IconBase>
  );
}

export function MenuIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </IconBase>
  );
}

export function CloseIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="m6 6 12 12M18 6 6 18" />
    </IconBase>
  );
}

export function ChevronDownIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="m6 9 6 6 6-6" />
    </IconBase>
  );
}

export function PlusIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M12 5v14M5 12h14" />
    </IconBase>
  );
}

export function ArrowLeftIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M19 12H5M11 18l-6-6 6-6" />
    </IconBase>
  );
}

export function PhoneIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M6.6 3.5 4.2 4a2 2 0 0 0-1.4 2.4 17.5 17.5 0 0 0 14.8 14.8A2 2 0 0 0 20 19.8l.5-2.4a1.6 1.6 0 0 0-1.2-1.9l-2.7-.6a1.6 1.6 0 0 0-1.7.7l-.8 1.2a13.4 13.4 0 0 1-6.1-6.1l1.2-.8a1.6 1.6 0 0 0 .7-1.7l-.6-2.7a1.6 1.6 0 0 0-1.9-1Z" />
    </IconBase>
  );
}

export function MapPinIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M20 10c0 5.5-8 11-8 11S4 15.5 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.6" />
    </IconBase>
  );
}

export function InstagramIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="3.8" />
      <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" stroke="none" />
    </IconBase>
  );
}

export function CheckIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="m4.5 12.5 5 5 10-11" />
    </IconBase>
  );
}

export function ChevronLeftIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="m14.5 6-6 6 6 6" />
    </IconBase>
  );
}

export function ChevronRightIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="m9.5 6 6 6-6 6" />
    </IconBase>
  );
}

export function ShieldCheckIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M12 21c4.5-2.2 7-5.6 7-10V5.5L12 3 5 5.5V11c0 4.4 2.5 7.8 7 10Z" />
      <path d="m8.8 11.8 2.2 2.2 4.2-4.4" />
    </IconBase>
  );
}

export function GemIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="m6 3-4 6 10 12L22 9l-4-6H6Z" />
      <path d="M2 9h20M9.5 3 8 9l4 12M14.5 3 16 9l-4 12" />
    </IconBase>
  );
}

export function TruckIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M3 7h11v9H3zM14 10h4l3 3v3h-7" />
      <circle cx="7" cy="18" r="1.6" />
      <circle cx="18" cy="18" r="1.6" />
    </IconBase>
  );
}

export function SparklesIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M12 3.5 13.7 9l5.5 1.7-5.5 1.7L12 18l-1.7-5.6L4.8 10.7 10.3 9 12 3.5Z" />
      <path d="M18.5 15.5 19.3 18l2.5.8-2.5.8-.8 2.4-.8-2.4-2.4-.8 2.4-.8.8-2.5Z" />
    </IconBase>
  );
}

// Category Icons
export function RingIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <circle cx="12" cy="12" r="8" />
      <circle cx="12" cy="12" r="4" />
    </IconBase>
  );
}

export function NecklaceIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M12 3c-4.5 0-8 3.5-8 8s3.5 8 8 8 8-3.5 8-8-3.5-8-8-8z" />
      <path d="M12 7v5l3 3" />
      <circle cx="17" cy="17" r="2" fill="currentColor" stroke="none" />
    </IconBase>
  );
}

export function EarringIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <circle cx="8" cy="10" r="3" />
      <circle cx="16" cy="10" r="3" />
      <path d="M8 13v6M16 13v6" strokeWidth="1.5" />
    </IconBase>
  );
}

export function BraceletIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M6 12a6 6 0 1 0 12 0" />
      <path d="M12 6v6" />
      <path d="M9 12h6" />
    </IconBase>
  );
}

export function BangleIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <circle cx="12" cy="12" r="8" />
      <circle cx="12" cy="12" r="5" />
      <path d="M12 4v3M12 17v3M4 12h3M17 12h3" strokeWidth="1.5" />
    </IconBase>
  );
}

export function CoinIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <circle cx="12" cy="12" r="8" />
      <circle cx="12" cy="12" r="4.5" />
      <path d="M12 8.5v7M9.5 10.5h5M9.5 13.5h5" strokeWidth="1.5" />
    </IconBase>
  );
}

export function CharmIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
      <circle cx="12" cy="12" r="3" fill="currentColor" stroke="none" />
    </IconBase>
  );
}

export function PearlIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <circle cx="12" cy="12" r="9" />
      <circle cx="10" cy="10" r="3" fill="currentColor" stroke="none" opacity="0.3" />
    </IconBase>
  );
}

export function GoldStyleIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M12 3v18M3 12h18" strokeWidth="1.2" />
      <circle cx="12" cy="12" r="6" />
      <path d="M12 7v5l3 3" strokeWidth="2" />
    </IconBase>
  );
}

export function PiercingIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M8 12a4 4 0 1 1 8 0c0 2.5-3 4-4 4s-4-1.5-4-4z" />
      <circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none" />
    </IconBase>
  );
}

export function MensIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 20c0-4 4-6 8-6s8 2 8 6" />
    </IconBase>
  );
}

export function SolitaireIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M12 2l1.5 4h4l-3 3 1.5 4L12 14 7.5 18l1.5-4-3-3h4z" />
    </IconBase>
  );
}

export function HalfSetIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M6 10a4 4 0 1 1 8 0c0 2-2 4-4 4s-4-2-4-4z" />
      <path d="M18 14a4 4 0 1 1 8 0c0 2-2 4-4 4s-4-2-4-4z" />
      <circle cx="10" cy="10" r="1.5" fill="currentColor" stroke="none" />
      <circle cx="22" cy="14" r="1.5" fill="currentColor" stroke="none" />
    </IconBase>
  );
}

export function KidsIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <circle cx="12" cy="6" r="3" />
      <path d="M4 20c0-3.5 3.5-6 8-6s8 2.5 8 6" />
      <path d="M8 14h8" strokeWidth="1.5" />
    </IconBase>
  );
}

export function NoMakingChargeIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 6v12M6 12h12" strokeWidth="2" />
      <path d="M8 16h8" strokeWidth="1.5" />
    </IconBase>
  );
}

export function OmegaIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M4 12c0-4.4 3.6-8 8-8s8 3.6 8 8" />
      <path d="M12 4v16" strokeWidth="1.5" />
      <path d="M12 12c0-2.2 1.8-4 4-4s4 1.8 4 4" strokeWidth="1.5" />
    </IconBase>
  );
}

export function GalleryIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <circle cx="9" cy="9" r="2" />
      <path d="M21 15l-5-5L5 21" />
    </IconBase>
  );
}

export function TestimonialsIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M14 9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v4z" />
      <path d="M20 9a2 2 0 0 1-2 2h-6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v4z" />
      <path d="M17 19a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v4z" />
    </IconBase>
  );
}

export function ServicesIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6-1.6 1.6a1 1 0 0 0 1.4 1.4l2-2a1 1 0 0 0 0-1.4z" />
      <path d="M20 4v16H4V4h16m-2 2H6v12h12V6z" />
      <circle cx="12" cy="12" r="3" fill="currentColor" stroke="none" />
    </IconBase>
  );
}

export function AboutIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <circle cx="12" cy="12" r="10" />
      <path d="M12 8v4M12 16h.01" />
    </IconBase>
  );
}

export function LifestyleIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2z" />
      <path d="M12 6v6l4 2" />
      <path d="M8 14c0-2.5 2-4 5-4s5 1.5 5 4" />
    </IconBase>
  );
}

export function StarIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M12 2l1.5 4h4l-3 3 1.5 4L12 14 7.5 18l1.5-4-3-3h4z" />
    </IconBase>
  );
}

export function CalendarIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
      <path d="M16 2v4M8 2v4M3 10h18" />
    </IconBase>
  );
}

export function CameraIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
      <circle cx="12" cy="13" r="4" />
    </IconBase>
  );
}

export function WrenchIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6-1.6 1.6a1 1 0 0 0 1.4 1.4l2-2a1 1 0 0 0 0-1.4z" />
      <path d="M20 4v16H4V4h16m-2 2H6v12h12V6z" />
      <circle cx="12" cy="12" r="3" fill="currentColor" stroke="none" />
    </IconBase>
  );
}

export function RulerIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M3 3h18v18H3z" />
      <path d="M3 9h18M9 3v18M5 13h14M5 17h14" strokeWidth="1.2" />
    </IconBase>
  );
}

export function GiftIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <rect x="3" y="8" width="18" height="12" rx="1" />
      <path d="M12 8V4a2 2 0 0 1 2-2h0a2 2 0 0 1 2 2v4" />
      <path d="M7 13h10" strokeWidth="1.5" />
    </IconBase>
  );
}

export function ShieldIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M12 22c5.5-2.5 9-7 9-12S17.5 5 12 5 3 9.5 3 14s3.5 10 9 12z" />
      <path d="M9 12l2 2 4-4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </IconBase>
  );
}

export function HeadphonesIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
      <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 1 2-2h1a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H3z" />
    </IconBase>
  );
}

export function RefreshCwIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M3 12a9 9 0 1 0 9-9.5M3 12a9 9 0 1 1 9-9.5" />
      <path d="M3 6h5v5M21 18h-5v-5" />
    </IconBase>
  );
}
