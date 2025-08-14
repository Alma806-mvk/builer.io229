import * as React from "react"

export function Skeleton({ className = "bg-muted rounded-md", ...props }: React.HTMLAttributes<HTMLDivElement>) {
	return <div className={className} {...props} />
}