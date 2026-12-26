import { HugeiconsIcon, type IconSvgElement } from '@hugeicons/react'

export function Icon({ icon, className }: { icon: IconSvgElement; className?: string }) {
  return <HugeiconsIcon icon={icon} className={className} aria-hidden="true" />
}
