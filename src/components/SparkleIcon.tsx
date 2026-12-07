import React from "react";

interface BrandMarkProps {
  size?: "sm" | "md";
}

export const BrandMark: React.FC<BrandMarkProps> = ({ size = "md" }) => (
  <span
    aria-hidden="true"
    className={`inline-flex items-center justify-center bg-[#141414] text-[#FFC03D] font-mono font-extrabold tracking-tight shrink-0 shadow-xs ${
      size === "sm"
        ? "w-5 h-5 rounded-[5px] text-[9px]"
        : "w-7 h-7 rounded-lg text-[11px]"
    }`}
  >
    PN
  </span>
);

export const HeroPinkStarburst: React.FC = () => (
  <svg
    viewBox="0 0 640 720"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className="pointer-events-none select-none absolute -top-12 -left-16 w-[430px] sm:w-[540px] lg:w-[640px] h-auto z-0"
  >
    {/* Sweeping asymmetrical pink accent behind the hero typography */}
    <path
      d="M-40 -35 C120 35, 225 45, 325 -30 C255 125, 240 245, 425 565 C225 365, 115 355, -70 465 C45 275, 45 140, -40 -35 Z"
      fill="#F67CB8"
    />
  </svg>
);

export const FooterPinkStarburst: React.FC = () => (
  <svg
    viewBox="0 0 500 500"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className="pointer-events-none select-none absolute -bottom-16 -right-12 w-[300px] sm:w-[380px] h-auto opacity-95"
  >
    <path
      d="M280 20 C295 160, 355 210, 495 225 C355 245, 295 305, 275 475 C250 305, 195 245, 35 225 C195 205, 250 155, 280 20 Z"
      fill="#F67CB8"
    />
  </svg>
);
