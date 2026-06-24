import { cn } from "@/lib/utils"
import React from "react"

type HTMLProps = React.ButtonHTMLAttributes<HTMLButtonElement>

interface ExpertListingButtonProps extends HTMLProps {
	className?: string
}

const ExpertListingButton: React.FC<ExpertListingButtonProps> = ({
	children,
	className = "",
	...props
}) => {
	const combinedClassName =
		`text-text-iwhite bg-primary-main shrink-0 px-4.5 py-3 rounded-full fl-cc gap-2 text-base md:text-sm font-medium hfade cursor-pointer disabled:opacity-80 disabled:cursor-not-allowed outline-0 focus:outline-0`.trim()

	return (
		<button className={cn(combinedClassName, className)} {...props}>
			<>{children}</>
		</button>
	)
}

export default ExpertListingButton
