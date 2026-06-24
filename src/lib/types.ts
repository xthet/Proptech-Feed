export type VendorType =
	| "Individual"
	| "Agent"
	| "Developer"
	| "Owner"
	| "Broker"

export type PostType = "General" | "Property" | "Request"

export interface Story {
	name: string
	/** avatar filename inside /public/images e.g. "story-pfp-1.png" */
	pfp: string
}

export type MediaType = "image" | "video"

export interface Liker {
	pfp: string
}

export interface Comment {
	user: string
	content: string
}

export interface MediaItem {
	type: MediaType
	src: string
	/** duration label, present on videos e.g. "0:20" */
	timestamp?: string
}

export interface Post {
	/** poster avatar */
	pfp: string
	name: string
	vendorType: VendorType
	postType: PostType
	/** relative time label e.g. "12m", "Just Now" */
	timestamp: string
	content: string
	location: string
	likeCount: number
	commentCount: number
	shareCount: number
	bookmarkCount: number
	hasMedia: boolean
	mediaCount: number
	/** username shown first in the "Liked by" row */
	mainLiker: string
	forSale: boolean
	forRent: boolean
	verified: boolean
	/** poster has an active story → avatar gets a ring */
	hasStory: boolean
	likers: Liker[]
	comments: Comment[]
	media: MediaItem[]
}
