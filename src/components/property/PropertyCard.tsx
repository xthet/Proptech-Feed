import {
	BookmarkSimpleIcon,
	CaretRightIcon,
	ChatCircleIcon,
	DotsThreeIcon,
	HeartIcon,
	KeyIcon,
	MapPinIcon,
	PaperPlaneTiltIcon,
	SealCheckIcon,
	TagIcon,
	UserIcon,
} from "@phosphor-icons/react"
import { cn, formatNumber } from "@/lib/utils"
import type { Post } from "@/lib/types"
import EPPlayIcon from "@/assets/icons/epplayicon"
import EPUserIcon from "@/assets/icons/epusericon"

/** small middot used between meta labels */
function Dot() {
	return <span className="bg-text-disabled size-1 shrink-0 rounded-full" />
}

export function PropertyCard({ post }: { post: Post }) {
	const {
		pfp,
		name,
		vendorType,
		postType,
		timestamp,
		content,
		location,
		likeCount,
		commentCount,
		shareCount,
		bookmarkCount,
		hasMedia,
		mediaCount,
		mainLiker,
		forSale,
		forRent,
		verified,
		hasStory,
		likers,
		comments,
		media,
	} = post

	const cover = media[0]
	const othersLiked = Math.max(likeCount - 1, 0)

	return (
		<article className="fl-tl w-full gap-2 lg:rounded-2xl lg:border border-t border-border1 bg-base p-4">
			<div
				className={cn(
					"shrink-0 rounded-full",
					hasStory && "ring-2 ring-primary-main ring-offset-2 ring-offset-base",
				)}
			>
				<img
					src={pfp}
					alt={name}
					className="size-10 shrink-0 rounded-full object-cover"
				/>
			</div>
			<div className="fl-tl fl-c grow gap-3">
				{/* header */}
				<div className="fl-cl fl-sb w-full gap-3">
					<div className="fl-cl min-w-0 gap-2.5">
						<div className="fl-tl fl-c min-w-0 gap-0.5">
							<div className="fl-cl gap-1.5">
								<h4 className="truncate font-medium text-text-primary">
									{name}
								</h4>
								{verified && (
									<SealCheckIcon
										weight="fill"
										className="size-4 shrink-0 text-blue-main"
									/>
								)}
								<Dot />
								<span className="shrink-0 text-sm text-text-tet">
									{vendorType}
								</span>
							</div>
							<div className="fl-cl gap-1.5 text-sm text-text-tet">
								<span>{postType}</span>
								<Dot />
								<span>{timestamp}</span>
							</div>
						</div>
					</div>
					<button
						type="button"
						aria-label="More options"
						className="hfade shrink-0"
					>
						<DotsThreeIcon weight="bold" className="size-6 text-text-primary" />
					</button>
				</div>
				{/* body text */}
				<p className="pclamp w-full text-[15px] leading-relaxed text-text-secondary">
					{content}
				</p>
				{/* location + listing chip */}
				<div className="fl-cl w-full flex-wrap gap-2.5">
					<div className="fl-cl gap-1 text-text-tet">
						<MapPinIcon className="size-4 shrink-0" />
						<span className="text-sm">{location}</span>
					</div>
					{forSale && (
						<span className="fl-cc gap-1 rounded-full bg-blue-tint px-2.5 py-1 text-sm font-medium text-blue-text">
							<TagIcon className="size-3.5 rotate-90" />
							For Sale
						</span>
					)}
					{forRent && (
						<span className="fl-cc gap-1 rounded-full bg-primary-tint px-2.5 py-1 text-sm font-medium text-primary-text">
							<KeyIcon className="size-3.5" />
							For Rent
						</span>
					)}
				</div>
				{/* media */}
				{hasMedia && cover && (
					<div className="relative w-full overflow-hidden rounded-2xl">
						<img
							src={cover.src}
							alt={name}
							className="aspect-square w-full object-cover lg:aspect-16/10"
						/>
						{cover.type === "video" && (
							<>
								<span className="fl-cc absolute inset-0 m-auto size-12 rounded-full bg-overlay/40 ">
									<EPPlayIcon className="size-5 text-overlay relative left-0.5" />
								</span>
								{cover.timestamp && (
									<span className="absolute bottom-3 left-3 px-2 py-1 gap-1 fl-cc rounded-full bg-overlay  text-xs font-medium text-text-iwhite">
										<EPPlayIcon className="size-3 text-text-iwhite" />
										<span>{cover.timestamp}</span>
									</span>
								)}
							</>
						)}
						{mediaCount > 1 && (
							<button
								type="button"
								aria-label="Next image"
								className="hfade fl-cc absolute top-1/2 right-3 size-8 -translate-y-1/2 rounded-full bg-overlay text-text-iwhite"
							>
								<CaretRightIcon weight="bold" className="size-4" />
							</button>
						)}
					</div>
				)}
				{hasMedia && cover && mediaCount > 1 && (
					<div className="fl-cc w-full gap-1.5">
						{Array.from({ length: mediaCount }).map((_, i) => (
							<span
								key={i}
								className={cn(
									"size-1.5 rounded-full transition-colors",
									i === 0 ? "bg-primary-main" : "bg-text-disabled",
								)}
							/>
						))}
					</div>
				)}
				{/* actions */}
				<div className="fl-cl fl-sb w-full text-text-secondary">
					<div className="fl-cl gap-5">
						<button type="button" className="hfade fl-cl gap-1.5">
							<HeartIcon className="size-6" />
							{likeCount > 0 && (
								<span className="text-sm font-medium">
									{formatNumber(likeCount)}
								</span>
							)}
						</button>
						<button type="button" className="hfade fl-cl gap-1.5">
							<ChatCircleIcon className="size-6" />
							{commentCount > 0 && (
								<span className="text-sm font-medium">
									{formatNumber(commentCount)}
								</span>
							)}
						</button>
						<button type="button" className="hfade fl-cl gap-1.5">
							<PaperPlaneTiltIcon className="size-6" />
							{shareCount > 0 && (
								<span className="text-sm font-medium">
									{formatNumber(shareCount)}
								</span>
							)}
						</button>
					</div>
					<button type="button" className="hfade fl-cl gap-1.5">
						<BookmarkSimpleIcon className="size-6" />
						{bookmarkCount > 0 && (
							<span className="text-sm font-medium">
								{formatNumber(bookmarkCount)}
							</span>
						)}
					</button>
				</div>
				{/* liked by */}
				{likeCount > 0 && (
					<div className="fl-cl w-full gap-2">
						<div className="fl-cl">
							{likers.map((liker, i) => (
								<img
									key={i}
									src={liker.pfp}
									alt=""
									className={cn(
										"size-6 rounded-full border-2 border-base object-cover",
										i > 0 && "-ml-2",
									)}
								/>
							))}
						</div>
						<span className="text-sm text-text-secondary">
							Liked by{" "}
							<span className="font-medium text-text-primary">{mainLiker}</span>
							{othersLiked > 0 && ` and ${formatNumber(othersLiked)} others`}
						</span>
					</div>
				)}
				{/* comments */}
				{comments.length > 0 && (
					<div className="fl-tl fl-c w-full gap-2 border-t border-border1 pt-3">
						{comments.map((comment, i) => (
							<p key={i} className="text-sm text-text-secondary">
								<span className="font-medium text-text-primary">
									{comment.user}
								</span>{" "}
								{comment.content}
							</p>
						))}
						{commentCount > comments.length && (
							<button type="button" className="hfade text-sm text-text-tet">
								View all {commentCount} comments
							</button>
						)}
					</div>
				)}
				{/* add a comment */}
				<div className="fl-cl fl-sb w-full gap-3">
					<div className="fl-cl min-w-0 grow gap-2 text-text-tet">
						<span className="fl-cc size-7 shrink-0 rounded-full bg-border1 text-text-secondary">
							<EPUserIcon className="size-4" />
						</span>
						<span className="truncate text-sm">Add a comment...</span>
					</div>
					<button
						type="button"
						className="hfade shrink-0 text-sm font-medium text-text-tet"
					>
						Reply
					</button>
				</div>
			</div>
		</article>
	)
}
