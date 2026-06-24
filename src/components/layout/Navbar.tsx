import { BellIcon, CaretDownIcon, ListIcon } from "@phosphor-icons/react"
import ExpertListingButton from "../buttons/expl_button"
import { cn } from "@/lib/utils"

const MENU = [
	{ label: "Feed", href: "#", hasSubMenu: false },
	{ label: "Rent", href: "#", hasSubMenu: true },
	{ label: "Buy", href: "#", hasSubMenu: true },
	{ label: "Snagging", href: "#", hasSubMenu: false },
	{ label: "Shortlets", href: "#", hasSubMenu: false },
	{ label: "Find Professionals", href: "#", hasSubMenu: false },
]

export function Navbar() {
	return (
		<header className="shrink-0 lg:border-b border-border1 bg-base w-full">
			<nav className="fl-cl fl-sb mx-auto w-full max-w-360 gap-6 py-3 pl-6 pr-5 lg:p-6">
				{/* left — full logo */}
				<a href="/" className="fl-cl shrink-0 hfade">
					<img
						src="/images/logo-full.svg"
						alt="Expert Listing"
						className="w-42.25 lg:w-42.5 h-auto shrink-0 object-cover object-center"
					/>
				</a>

				{/* middle — menu (hidden below lg) */}
				<ul className="fl-cc hidden flex-1 lg:flex">
					{MENU.map((item) => (
						<li
							key={item.label}
							className={cn(
								"fl-cl gap-1 px-2.5 py-3 font-medium",
								item.label == "Feed" ? "border-b-[1.5px] border-selected" : "",
							)}
						>
							<a href={item.href} className="text-text-secondary hfade">
								{item.label}
							</a>
							{item.hasSubMenu && <CaretDownIcon className="size-4" />}
						</li>
					))}
				</ul>

				{/* right — sign in cta (always) + hamburger (only below lg) */}
				<div className="fl-cr shrink-0 gap-3 lg:gap-6 text-text-secondary">
					<BellIcon className="size-5 hidden lg:flex" />
					<a href="#" className="hidden lg:flex">
						List Property
					</a>
					<ExpertListingButton className="hidden lg:flex">
						<span>Sign In</span>
					</ExpertListingButton>
					<span className="lg:hidden font-semibold">Sign In</span>
					<button
						type="button"
						aria-label="Open menu"
						className="fl-cc lg:hidden hfade"
					>
						<ListIcon weight="bold" className="text-text-primary size-6" />
					</button>
				</div>
			</nav>
		</header>
	)
}
