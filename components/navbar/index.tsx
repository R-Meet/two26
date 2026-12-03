import Link from "../ui/link"
import NextLink from 'next/link'
import TwoSvgLogo from "./two_logo_svg"
import LetsTalk from "../lets-talk"

const Navbar = () => {
	return (
		<div className="bg-transparent fixed top-0 left-0 z-60 w-full h-17 text-black overflow-hidden">
			<div className="h-full w-full flex items-center justify-between px-4 py-2">
				<div className="flex gap-3">
					<Link href="/work" className="px-5 py-2 text-sm font-neue-medium">Work</Link>
					<Link href="/about" className="px-5 py-2 text-sm font-neue-medium">About us</Link>
				</div>
				<div className="">
					<NextLink href={""}>
						<TwoSvgLogo/>
					</NextLink>
				</div>
				<div className="flex gap-8">
					<div className="text-xs flex flex-col font-semibold">
						<span>Monday – Friday</span>
						<span>10:00 – 17:00</span>
					</div>
					<LetsTalk/>
				</div>
			</div>
		</div>
	)
}

export default Navbar