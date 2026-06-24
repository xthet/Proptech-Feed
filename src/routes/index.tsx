import { createFileRoute } from "@tanstack/react-router"
import { Navbar } from "../components/layout/Navbar"
import { BottomNav } from "../components/layout/BottomNav"
import { PropertyCard } from "../components/property/PropertyCard"
import { StoryCarousel } from "../components/feed/StoryCarousel"
import { PostEditor } from "../components/feed/PostEditor"
import ExpertListingButton from "@/components/buttons/expl_button"
import {
	ArrowRightIcon,
	BookmarkSimpleIcon,
	CaretDownIcon,
	EnvelopeSimpleIcon,
	FireIcon,
	MapPinIcon,
	PlusIcon,
	RocketLaunchIcon,
	UsersIcon,
} from "@phosphor-icons/react"
import { cn, formatNumber } from "@/lib/utils"
import { useMediaQuery } from "react-responsive"
import type { Post } from "@/lib/types"
import postsData from "@/lib/json/posts.json"
import postsmbData from "@/lib/json/posts-mb.json"

const posts = postsData as Post[]
const postsmb = postsmbData as Post[]

export const Route = createFileRoute("/")({
	component: Home,
})

function Home() {
	const isMobile = useMediaQuery({ maxWidth: 1023 })
	const feed = isMobile ? postsmb : posts

	return (
		<div className="fl-c h-dvh gap-4 fl-cl bg-base lg:bg-surface overflow-x-hidden overflow-y-auto">
			<Navbar />

			<div className="mx-auto grid w-full max-w-360 min-h-0 flex-1 grid-cols-1 gap-10 lg:py-8 lg:px-13 lg:grid-cols-[240px_minmax(0,1fr)_240px]">
				{/* LEFT — utility column  */}
				<aside className="fl-tl fl-c hidden h-full min-h-0 gap-6 overflow-y-auto text-text-secondary lg:flex no-scroll [&>div]:fl-c [&>div]:fl-tl [&>div]:rounded-xl [&>div]:border [&>div]:border-border1 [&>div]:bg-base [&>div]:w-full">
					<div className="p-2 [&>div]:w-full [&>div]:px-4 [&>div]:py-3 [&>div]:gap-2 [&>div]:fl-cl [&>div>:first-child]:size-5">
						<div>
							<EnvelopeSimpleIcon />
							<span>Messages</span>
						</div>
						<div>
							<RocketLaunchIcon />
							<span>My Boosts</span>
						</div>
						<div>
							<BookmarkSimpleIcon />
							<span>Saved</span>
						</div>
						<div>
							<UsersIcon />
							<span>Communities</span>
						</div>
					</div>

					<div>
						{[
							{ label: "Location" },
							{ label: "Listing Type" },
							{ label: "Budget" },
							{ label: "User Type" },
						].map((item, index) => (
							<div
								className={cn(
									"w-full fl-cl fl-sb px-6 py-5 gap-2",
									index < 3 ? "border-b border-border1" : "",
								)}
								key={item.label}
							>
								<span>{item.label}</span>
								<CaretDownIcon className="size-4" />
							</div>
						))}
					</div>

					<ExpertListingButton className="text-text-iwhite w-full py-2">
						<PlusIcon className="size-4" />
						<span>Create Post</span>
					</ExpertListingButton>
				</aside>

				{/* MIDDLE — the feed (widest, always visible). scrolls internally */}
				<main className="fl-cl fl-c gap-6 w-full pb-28 lg:pb-0">
					<StoryCarousel />

					<div className="hidden w-full lg:block">
						<PostEditor />
					</div>

					{feed.map((post, i) => (
						<PropertyCard key={i} post={post} />
					))}
				</main>

				{/* RIGHT — extra details. its own scroll; hidden below lg */}
				<aside className="fl-bl fl-c hidden h-full min-h-0 gap-6 overflow-y-auto lg:flex no-scroll [&>div]:w-full [&>div]:bg-base [&>div]:border-border1 [&>div]:border [&>div]:rounded-2xl [&>div]:p-4 [&>div]:gap-4 [&>div]:fl-tl [&>div]:fl-c">
					<div>
						<div className="fl-cl gap-2 w-full">
							<MapPinIcon className="size-4 text-yellow-text" />
							<span className="font-medium text-text-primary text-[13px]">
								Trending Locations
							</span>
						</div>

						<div className="w-full fl-tl fl-c gap-2 [&_p]:font-medium [&_p]:text-text-primary [&_p]:text-[13px] [&_p~p]:font-normal [&_p~p]:text-text-tet [&_p~p]:text-xs [&>div]:w-full [&>div]:fl-tl [&>div]:fl-c [&>div]:gap-1">
							<div>
								<p>Lekki Epe</p>
								<p>120 post today</p>
							</div>
							<div>
								<p>2 Bedroom Rental Abuja</p>
								<p>60 post today</p>
							</div>
							<div>
								<p>Ajah</p>
								<p>250 post today</p>
							</div>
						</div>
					</div>

					<div>
						<div className="fl-cl gap-2 w-full">
							<FireIcon className="size-4 text-yellow-text" />
							<span className="font-medium text-text-primary text-[13px]">
								Hot Requests
							</span>
						</div>

						<div className="fl-tl fl-c gap-2 w-full">
							{[
								{
									action: "buy",
									address: "Lekki Phase 1, Lagos",
									title: "Looking for a 4-bed detached in Lekki Phase 1",
									budget: "₦180M – ₦230M",
									responses: 12,
								},
								{
									action: "rent",
									address: "Ikoyi",
									title: "2-bed serviced apartment in Ikoyi, max ₦15M/yr",
									budget: "₦10M – ₦15M",
									responses: 7,
								},
							].map((property, index) => (
								<div
									key={index}
									className="text-xs text-text-tet fl-tl fl-c w-full p-2 gap-1.5 rounded-lg border border-border1"
								>
									<div className="fl-cl w-full gap-2 text-text-primary text-[13px] font-medium">
										<span className="first-letter:uppercase">
											{property.action}
										</span>
										<span className="bg-text-disabled size-1 rounded-full" />
										<span>{property.address}</span>
									</div>
									<p>{property.title}</p>
									<div className="fl-cl w-full gap-1">
										<span>{property.budget}</span>
										<span>• {property.responses} responses</span>
									</div>
								</div>
							))}
						</div>
					</div>

					<div>
						<div className="fl-cl gap-2 w-full">
							<UsersIcon className="size-4 text-yellow-text" />
							<span className="font-medium text-text-primary text-[13px]">
								Top Communities
							</span>
						</div>
						<div className="w-full fl-tl fl-c gap-4">
							{[
								{ name: "Lekki Landlords", members: 12400 },
								{ name: "Abuja Developers Group", members: 5600 },
								{ name: "House hunting Circle", members: 1400 },
							].map((community, index) => (
								<div
									key={index}
									className="text-text-tet text-xs fl-tl fl-c w-full gap-1.5 border border-border1 p-2 rounded-lg"
								>
									<div className="w-full fl-sb fl-cl gap-2">
										<p className="grow truncate text-text-primary text-[13px] font-medium">
											{community.name}
										</p>
										<ArrowRightIcon className="size-3.5 text-text-secondary" />
									</div>
									<p>
										{`${formatNumber(community.members)}`.toLowerCase()} members
									</p>
								</div>
							))}
						</div>
					</div>
				</aside>
			</div>

			<BottomNav />
		</div>
	)
}
