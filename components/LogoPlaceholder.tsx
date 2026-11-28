import Image from "next/image";

export function LogoPlaceholder() {
  return (
    <span
      aria-hidden="true"
      className="inline-flex h-10 w-12 shrink-0 items-center justify-center rounded-xl border border-border bg-white px-2 py-1.5 shadow-xs dark:bg-[#F3F1EA]"
    >
      <Image
        src="/gdg-logo.png"
        alt=""
        width={40}
        height={26}
        className="h-5 w-auto object-contain"
        priority
      />
    </span>
  );
}
