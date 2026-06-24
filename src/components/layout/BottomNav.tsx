import {
	BellIcon,
	HouseIcon,
	MagnifyingGlassIcon,
	PlusIcon,
	PlusSquareIcon,
	UserIcon,
	type Icon,
} from "@phosphor-icons/react"
import { cn } from "@/lib/utils"

type NavItem = {
	label: string
	icon: Icon
	active?: boolean
}

const NAV_ITEMS: NavItem[] = [
	{ label: "Feed", icon: HouseIcon, active: true },
	{ label: "Search", icon: MagnifyingGlassIcon },
	{ label: "List", icon: PlusSquareIcon },
	{ label: "Notification", icon: BellIcon },
	{ label: "Profile", icon: UserIcon },
]

export function BottomNav() {
	return (
		<nav className="fixed inset-x-0 bottom-0 z-40 border-t border-border1 bg-base lg:hidden">
			{/* floating create-post button */}
			<button
				type="button"
				aria-label="Create post"
				className="hfade fl-cc absolute -top-15 right-4 size-14 rounded-full bg-primary-main text-text-iwhite shadow-lg"
			>
				<PlusIcon weight="bold" className="size-6" />
			</button>

			<ul className="fl-cl fl-sa w-full px-2 pb-[calc(env(safe-area-inset-bottom)+0.5rem)] pt-3">
				{NAV_ITEMS.map(({ label, icon: Icon, active }) => (
					<li key={label}>
						<button
							type="button"
							className={cn(
								"hfade fl-cc fl-c gap-1",
								active ? "text-primary-text" : "text-text-tet",
							)}
						>
							<Icon weight={active ? "fill" : "regular"} className="size-6" />
							<span className="text-xs font-medium">{label}</span>
						</button>
					</li>
				))}
			</ul>
		</nav>
	)
}
