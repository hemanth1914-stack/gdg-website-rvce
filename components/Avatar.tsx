import Image from "next/image";

const GOOGLE_AVATAR_STYLES = [
  "bg-[#1558D6] text-white",
  "bg-[#D93025] text-white",
  "bg-brand-yellow text-[#1F1E1D]",
  "bg-[#188038] text-white",
] as const;

const SIZE_CLASSES = {
  sm: "h-9 w-9 text-sm",
  md: "h-12 w-12 text-base",
  lg: "h-16 w-16 text-xl",
} as const;

function getColorClass(name: string): string {
  let total = 0;
  for (let i = 0; i < name.length; i += 1) {
    total += name.charCodeAt(i);
  }
  return GOOGLE_AVATAR_STYLES[total % GOOGLE_AVATAR_STYLES.length];
}

export interface AvatarProps {
  name: string;
  photo?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function Avatar({
  name,
  photo,
  size = "md",
  className = "",
}: AvatarProps) {
  const sizeClass = SIZE_CLASSES[size];

  if (photo) {
    return (
      <div
        className={`relative shrink-0 overflow-hidden rounded-full border border-border bg-surface-2 ${sizeClass} ${className}`}
      >
        <Image
          src={photo}
          alt={name}
          fill
          sizes="64px"
          className="object-cover"
        />
      </div>
    );
  }

  const initial = name.trim().charAt(0).toUpperCase() || "?";
  const colorClass = getColorClass(name);

  return (
    <div
      role="img"
      aria-label={name}
      className={`inline-flex shrink-0 items-center justify-center rounded-full font-serif font-semibold select-none ${sizeClass} ${colorClass} ${className}`}
    >
      {initial}
    </div>
  );
}
