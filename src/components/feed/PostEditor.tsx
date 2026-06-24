import { useState } from "react"
import { BuildingsIcon, MapPinIcon } from "@phosphor-icons/react"
import { cn } from "@/lib/utils"
import ExpertListingButton from "@/components/buttons/expl_button"
import type { PostType } from "@/lib/types"
import EPUserIcon from "@/assets/icons/epusericon"
import EPChatCircleIcon from "@/assets/icons/epchatcircleicon"
import EPTrayIcon from "@/assets/icons/eptrayicon"

const tabs: { type: PostType; label: string }[] = [
	{ type: "Property", label: "Property" },
	{ type: "General", label: "General" },
	{ type: "Request", label: "Request" },
]

function renderTabIcon(type: PostType) {
	switch (type) {
		case "Property":
			return <BuildingsIcon className="size-5" />
		case "General":
			return <EPChatCircleIcon className="size-5" />
		case "Request":
			return <EPTrayIcon className="size-5" />
	}
}

export function PostEditor() {
	const [active, setActive] = useState<PostType>("General")

	return (
		<div className="fl-tl fl-c w-full gap-4 rounded-2xl border border-border1 bg-base p-4">
			{/* tabs */}
			<div className="fl-cl w-full gap-6 border-b border-border1">
				{tabs.map(({ type, label }) => (
					<button
						key={type}
						type="button"
						onClick={() => setActive(type)}
						className={cn(
							"hfade fl-cl -mb-px gap-2 border-b-2 pb-3 text-sm font-medium",
							active === type
								? "border-primary-main text-primary-main"
								: "border-transparent text-text-secondary [&>:first-child]:text-text-disabled",
						)}
					>
						{renderTabIcon(type)}
						<span>{label}</span>
					</button>
				))}
			</div>

			{/* input */}
			<div className="fl-tl w-full gap-3">
				<span className="fl-cc size-10 shrink-0 rounded-full bg-border1 text-text-secondary">
					<EPUserIcon className="size-5" />
				</span>
				<textarea
					rows={1}
					placeholder="Share an update, ask a question, say hi..."
					className="min-h-10 w-full resize-none bg-transparent py-2.5 text-text-primary outline-0 placeholder:text-text-tet"
				/>
			</div>

			{/* footer */}
			<div className="fl-cl fl-sb w-full gap-3">
				<button type="button" className="hfade fl-cl gap-1.5 text-text-tet">
					<MapPinIcon className="size-5" />
					<span className="text-sm">Location</span>
				</button>
				<ExpertListingButton className="px-4 py-2 opacity-50">
					<span>Post</span>
				</ExpertListingButton>
			</div>
		</div>
	)
}
