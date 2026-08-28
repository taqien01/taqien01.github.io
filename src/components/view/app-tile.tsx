import Image from "next/image"

import type { Project } from "@/lib/project_data"
import { cn } from "@/lib/utils"

type AppTileProps = {
  project: Project
  /** Rendered width in CSS pixels — drives the image request. */
  size: number
  className?: string
}

/**
 * A project as it looks on a home screen: its own ground, its own edge.
 * Projects without a designed icon get a monogram on ink instead.
 */
export function AppTile({ project, size, className }: AppTileProps) {
  if (!project.image) {
    return (
      <div
        className={cn(
          "tile flex items-center justify-center !bg-[#12161F] ring-white/10",
          className
        )}
      >
        <span
          className="font-display font-semibold text-[hsl(38_90%_60%)]"
          style={{ fontSize: size * 0.34, letterSpacing: "-0.02em" }}
        >
          {project.monogram}
        </span>
      </div>
    )
  }

  return (
    <div className={cn("tile", className)}>
      <Image
        src={project.image}
        alt=""
        width={size * 2}
        height={size * 2}
        className={cn(
          "h-full w-full",
          project.imageBleed ? "object-cover" : "object-contain p-[14%]"
        )}
      />
    </div>
  )
}
