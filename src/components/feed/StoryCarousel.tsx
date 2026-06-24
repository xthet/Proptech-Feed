import { useRef } from "react"
import { CaretRightIcon } from "@phosphor-icons/react"
import storiesData from "@/lib/json/stories.json"
import type { Story } from "@/lib/types"

const stories = storiesData as Story[]

export function StoryCarousel() {
	const trackRef = useRef<HTMLDivElement>(null)

	const scrollRight = () =>
		trackRef.current?.scrollBy({ left: 240, behavior: "smooth" })

	return (
		<div className="relative w-full">
			<div
				ref={trackRef}
				className="fl-cl no-scroll w-full gap-4 overflow-x-auto scroll-smooth pl-5 lg:pl-0 pr-5 pt-1"
			>
				{stories.map((story, i) => (
					<button
						key={i}
						type="button"
						className="hfade fl-cl fl-c w-16 shrink-0 gap-2"
					>
						<div className="shrink-0 rounded-full ring-2 ring-primary-main ring-offset-2 ring-offset-base">
							<img
								src={`/images/${story.pfp}`}
								alt={story.name}
								className="size-14 rounded-full object-cover"
							/>
						</div>
						<span className="w-full truncate text-center text-xs text-text-secondary">
							{story.name}
						</span>
					</button>
				))}
			</div>

			<button
				type="button"
				aria-label="Scroll stories"
				onClick={scrollRight}
				className="hfade fl-cc absolute top-9 right-0 size-7 -translate-y-1/2 rounded-full border border-border1 bg-base text-text-secondary shadow-sm"
			>
				<CaretRightIcon weight="bold" className="size-4" />
			</button>
		</div>
	)
}
