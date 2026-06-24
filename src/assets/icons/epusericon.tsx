import { type SVGProps } from "react"

export default function EPUserIcon(props: SVGProps<SVGSVGElement>) {
	return (
		<svg
			width="13"
			height="16"
			viewBox="0 0 13 16"
			fill="none"
			xmlns="http://www.w3.org/2000/svg"
			{...props}
		>
			<path
				d="M9.71566 3.32743C9.71566 5.16512 8.2759 6.65487 6.49987 6.65487C4.72383 6.65487 3.28408 5.16512 3.28408 3.32743C3.28408 1.48974 4.72383 0 6.49987 0C8.2759 0 9.71566 1.48974 9.71566 3.32743Z"
				fill="currentColor"
			/>
			<path
				d="M13 11.0442V13.1681C12.2316 14.799 9.61262 16 6.49987 16C3.38711 16 0.768133 14.799 0 13.1681V11.0442C0 9.48026 1.91579 7.78761 6.29474 7.78761C10.6737 7.78761 13 9.48026 13 11.0442Z"
				fill="currentColor"
			/>
		</svg>
	)
}
