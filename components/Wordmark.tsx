import { PlaneMark } from "./icons";

/**
 * Text version of the Flight Access logo (FLIGHT / airplane-line / ACCESS).
 * Uses currentColor so it adapts to light or dark backgrounds.
 */
export default function Wordmark({
  className = "",
  size = "md",
  align = "center",
}: {
  className?: string;
  size?: "sm" | "md" | "lg";
  align?: "center" | "start";
}) {
  const scale = {
    sm: { word: "text-[15px]", line: "w-8", gap: "gap-1.5" },
    md: { word: "text-[19px]", line: "w-10", gap: "gap-2" },
    lg: { word: "text-[26px]", line: "w-14", gap: "gap-2.5" },
  }[size];

  return (
    <span
      className={`flex flex-col leading-none ${
        align === "start" ? "items-start" : "items-center"
      } ${className}`}
      aria-label="Flight Access"
    >
      <span className={`${scale.word} font-light tracking-[0.42em] indent-[0.42em]`}>
        FLIGHT
      </span>
      <span className={`my-1 flex items-center ${scale.gap}`} aria-hidden="true">
        <span className={`h-px ${scale.line} bg-current opacity-70`} />
        <PlaneMark className="h-2.5 w-auto" />
        <span className={`h-px ${scale.line} bg-current opacity-70`} />
      </span>
      <span className={`${scale.word} font-light tracking-[0.42em] indent-[0.42em]`}>
        ACCESS
      </span>
    </span>
  );
}
