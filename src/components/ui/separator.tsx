import * as React from "react"

export const Separator = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ className = "h-px w-full bg-muted", ...props }, ref) => (
	<div ref={ref} className={className} {...props} />
))
Separator.displayName = "Separator"