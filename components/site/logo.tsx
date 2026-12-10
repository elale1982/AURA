import Image from "next/image"
import { cn } from "@/lib/utils"

type LogoProps = {
  className?: string
  tone?: "dark" | "light"
}

export function Logo({ className, tone = "dark" }: LogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <span
        className={cn(
          "flex shrink-0 items-center justify-center",
          tone === "light" && "rounded-full bg-background p-1.5",
        )}
      >
        <Image
          src="/images/aura-emblem.png"
          alt=""
          width={509}
          height={477}
          priority={tone === "dark"}
          className="h-12 w-auto md:h-14"
        />
      </span>
      <span
        className={cn(
          "inline-flex flex-col items-start leading-none",
          tone === "dark" ? "text-foreground" : "text-primary-foreground",
        )}
      >
        <span className="font-heading text-3xl font-semibold tracking-[0.3em] md:text-4xl">AURA</span>
        <span
          className={cn(
            "mt-1 text-[10px] font-medium uppercase tracking-[0.3em]",
            tone === "dark" ? "text-accent-strong" : "text-primary-foreground/80",
          )}
        >
          Cuidados paliativos
        </span>
      </span>
    </span>
  )
}
