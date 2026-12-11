import Image from "next/image";

type BrandLogoProps = {
  inverse?: boolean;
  size?: "sm" | "md" | "lg";
};

const sizes = {
  sm: { icon: 34, image: "size-[34px]", title: "text-sm", subtitle: "text-[9px]" },
  md: { icon: 42, image: "size-[42px]", title: "text-sm", subtitle: "text-[10px]" },
  lg: { icon: 54, image: "size-[54px]", title: "text-lg", subtitle: "text-[10px]" },
} as const;

export function BrandLogo({ inverse = false, size = "md" }: BrandLogoProps) {
  const scale = sizes[size];

  return (
    <span className="inline-flex items-center gap-2.5">
      <Image
        src="/txirbil-mark.svg"
        alt=""
        aria-hidden="true"
        width={scale.icon}
        height={scale.icon}
        className={`${scale.image} shrink-0`}
      />
      <span className="flex flex-col leading-none">
        <span
          className={`${scale.title} font-extrabold tracking-[0.12em] ${
            inverse ? "text-white" : "text-foreground"
          }`}
        >
          TXIRBIL
        </span>
        <span
          className={`mt-1.5 ${scale.subtitle} font-semibold uppercase tracking-[0.2em] ${
            inverse ? "text-slate-400" : "text-muted-foreground"
          }`}
        >
          Mecanizados · Planta 4.0
        </span>
      </span>
    </span>
  );
}
