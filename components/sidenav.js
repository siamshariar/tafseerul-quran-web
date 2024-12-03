import Link from "next/link";
import { useRouter } from "next/router";
import Image from "next/image";
import { isActive } from "../lib/utils";
import HomeIcon from "@mui/icons-material/Home";
import VideoLibraryIcon from "@mui/icons-material/VideoLibrary";
import { youtube } from "../lib/config";
import {
	LibraryBooks,
	Mail,
	MenuBook,
	Person,
	QuestionAnswer,
} from "@mui/icons-material";
import { CorporateFare } from "@mui/icons-material";
import { VolunteerActivism } from "@mui/icons-material";
// import InstallMobileIcon from "@mui/icons-material/InstallMobile";
import { SvgIcon } from "@mui/material"; // Import SvgIcon component

// Create the custom InstallMobileIcon using SvgIcon from MUI v5
function InstallMobileIcon(props) {
	return (
		<SvgIcon {...props}>
			<svg
				xmlns="http://www.w3.org/2000/svg"
				enableBackground="new 0 0 24 24"
				height="24px"
				viewBox="0 0 24 24"
				width="24px"
				fill="#39dece"
			>
				<g>
					<rect fill="none" height="24" width="24" />
				</g>
				<g>
					<g>
						<path d="M17,18H7V6h7V4H7V3h7V1.01L7,1C5.9,1,5,1.9,5,3v18c0,1.1,0.9,2,2,2h10c1.1,0,2-0.9,2-2v-5h-2V18z M17,21H7v-1h10V21z" />
						<polygon points="18,14 23,9 21.59,7.59 19,10.17 19,3 17,3 17,10.17 14.41,7.59 13,9" />
					</g>
				</g>
			</svg>
		</SvgIcon>
	);
}

export default function Sidenav() {
	const router = useRouter();

	return (
		<>
			<div className="side-nav">
				{/* sn: side-nav */}
				<div className="side-nav__without_footer">
					<div className="sn__logo-wrap">
						<Link href="/" legacyBehavior>
							<a>
								<Image
									src="/img/id/Tafseerul-Quran-Logo.png"
									alt=""
									width={"150"}
									height={"150"}
									objectPosition="left center"
									loading="eager"
								/>
							</a>
						</Link>
					</div>
					<div className="nav-container">
						<ul>
							<li>
								<Link href="/" passHref legacyBehavior>
									<a className={router.pathname === "/" ? "active" : null}>
										<div className="indicator"></div>
										<div className="wrap d-flex align-center com-transition">
											<HomeIcon /> হোম
										</div>
									</a>
								</Link>
							</li>
							<li>
								<Link href={`/lectures/${youtube.uploadPlaylistID}`} passHref legacyBehavior>
									<a className={isActive("/lectures", router.asPath)}>
										<div className="indicator"></div>
										<div className="wrap d-flex align-center com-transition">
											<VideoLibraryIcon /> ভিডিও লেকচার
										</div>
									</a>
								</Link>
							</li>
							<li>
								<Link href="/articles" passHref legacyBehavior>
									<a className={isActive("/articles", router.asPath)}>
										<div className="indicator"></div>
										<div className="wrap d-flex align-center com-transition">
											<LibraryBooks /> প্রবন্ধ সমূহ
										</div>
									</a>
								</Link>
							</li>
							<li>
								<Link href="/books/all" passHref legacyBehavior>
									<a className={isActive("/books", router.asPath)}>
										<div className="indicator"></div>
										<div className="wrap d-flex align-center com-transition">
											<MenuBook /> বই সমূহ
										</div>
									</a>
								</Link>
							</li>
							<li>
								<Link href="/questions/all" passHref legacyBehavior>
									<a className={isActive("/questions", router.asPath)}>
										<div className="indicator"></div>
										<div className="wrap d-flex align-center com-transition">
											<QuestionAnswer /> প্রশ্নোত্তর
										</div>
									</a>
								</Link>
							</li>
							<li>
								<Link href="/about" passHref legacyBehavior>
									<a className={router.pathname === "/about" ? "active" : null}>
										<div className="indicator"></div>
										<div className="wrap d-flex align-center com-transition">
											<Person /> জীবন বৃত্তান্ত
										</div>
									</a>
								</Link>
							</li>
							<li>
								<Link href="/contact" passHref legacyBehavior>
									<a
										className={
											router.pathname === "/contact" ? "active" : null
										}>
										<div className="indicator"></div>
										<div className="wrap d-flex align-center com-transition">
											<Mail /> যোগাযোগ
										</div>
									</a>
								</Link>
							</li>
							<li>
								<Link href="/assunnah-trust" passHref legacyBehavior>
									<a
										className={
											router.pathname === "/assunnah-trust" ? "active" : null
										}>
										<div className="indicator"></div>
										<div className="wrap d-flex align-center com-transition">
											<CorporateFare /> আস-সুন্নাহ ট্রাস্ট
										</div>
									</a>
								</Link>
							</li>
							<li>
								{/*<Link target="_blank" href="https://assunnahtrust.org/donation/" passHref>*/}
								<a target="_blank" href="https://assunnahtrust.org/donation/">
									<div className="indicator"></div>
									<div className="wrap d-flex align-center com-transition">
										<VolunteerActivism /> দান করুন
									</div>
								</a>
								{/*</Link>*/}
							</li>
							<li>
								<Link href="/mobile-app" passHref legacyBehavior>
									<a
										className={
											router.pathname === "/mobile-app" ? "active" : null
										}>
										<div className="indicator"></div>
										<div className="wrap d-flex align-center com-transition">
											<InstallMobileIcon /> মোবাইল অ্যাপ
										</div>
									</a>
								</Link>
							</li>
						</ul>
					</div>
				</div>
				<div className="sidenav-footer">
					<p className="footer-powered-by">
						Powered By -{" "}
						<a
							className="link-r"
							href="https://deeniinfotech.com"
							target="_blank">
							Deeni Info Tech
						</a>
					</p>
				</div>
			</div>
		</>
	);
}
