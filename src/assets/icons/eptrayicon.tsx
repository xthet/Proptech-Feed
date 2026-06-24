import { type SVGProps } from "react"

export default function EPTrayIcon(props: SVGProps<SVGSVGElement>) {
	return (
		<svg
			width="13"
			height="12"
			viewBox="0 0 13 12"
			fill="none"
			xmlns="http://www.w3.org/2000/svg"
			{...props}
		>
			<path
				d="M12.5 6.59524L10.615 1.48876C10.3954 0.894016 9.83577 0.5 9.2105 0.5H3.7895C3.16423 0.5 2.60455 0.894016 2.38501 1.48876L0.5 6.59524V9.64286C0.5 10.4844 1.17157 11.1667 2 11.1667H11C11.8284 11.1667 12.5 10.4844 12.5 9.64286V6.59524ZM0.5 6.59524H3.5L4.5 7.6619H8.5L9.5 6.59524H12.5"
				stroke="currentColor"
				stroke-linecap="round"
				stroke-linejoin="round"
			/>
		</svg>
	)
}
