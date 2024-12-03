import { useState } from "react";
import classNames from "classnames";
import Link from "next/link";
import Drawer from "@mui/material/Drawer";
import { server, youtube } from "../lib/config";
import VideoLibraryIcon from "@mui/icons-material/VideoLibrary";
import ClassIcon from "@mui/icons-material/Class";
import AssessmentIcon from "@mui/icons-material/Assessment";
import QuestionAnswerIcon from "@mui/icons-material/QuestionAnswer";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import LibraryBooksIcon from "@mui/icons-material/LibraryBooks";
import CorporateFareIcon from "@mui/icons-material/CorporateFare";
import PersonIcon from "@mui/icons-material/Person";
import MailIcon from "@mui/icons-material/Mail";
import HomeIcon from "@mui/icons-material/Home";
import ArticleIcon from "@mui/icons-material/Article";
import Collapse from "@mui/material/Collapse";

export default function MobileNav(props) {
	const [expandTafseer, setExpandTafseer] = useState(false);
	const handleClickTafseer = () => {
		setExpandTafseer(!expandTafseer);
	};

	const [expandShortVideo, setExpandShortVideo] = useState(false);
	const handleClickShortVideo = () => {
		setExpandShortVideo(!expandShortVideo);
	};

	const [expandDiscussion, setExpandDiscussion] = useState(false);
	const handleClickDiscussion = () => {
		setExpandDiscussion(!expandDiscussion);
	};

	const [expandScholars, setExpandScholars] = useState(false);
	const handleClickScholars = () => {
		setExpandScholars(!expandScholars);
	};

	return (
		<Drawer
			anchor="left"
			open={props.navOpen}
			onClose={props.navControl(false)}
			className="mobile-menu-root">
			<div className="mobile-menu">
				<div className="m-menu-wrap">
					<div className="m-menu-ctn">
						<div className="m-menu-top">
							<div
								className="m-menu-close"
								onClick={(e) => props.navControl(false)(e)}>
								<span></span>
								<span></span>
							</div>
						</div>

						<ul className="m-menu">
							<li>
								<Link href="/" legacyBehavior>
									<a onClick={(e) => props.navControl(false)(e)}>
										<HomeIcon />
										হোম
									</a>
								</Link>
							</li>
							<li>
								<Link href={`/lectures/${youtube.uploadPlaylistID}`} legacyBehavior>
									<a onClick={(e) => props.navControl(false)(e)}>
										<VideoLibraryIcon />
										সকল ভিডিও
									</a>
								</Link>
							</li>
							<li>
								<Link href={`/lectures/PLrIXHGCtjCauqeGssSUB_fqAPTatIbds6`} legacyBehavior>
									<a onClick={(e) => props.navControl(false)(e)}>
										<VideoLibraryIcon />
										জুমু’আর খুতবাহ
									</a>
								</Link>
							</li>
							<li>
								{/* <Link href={`/lectures/${youtube.defaultPlaylistID}`}> */}
								<div className="m-sub-menu-wrap">
									<button
										className={classNames(
											"m-sub-menu-label",
											expandTafseer ? "expand" : ""
										)}
										onClick={() => handleClickTafseer()}>
										<div className="d-flex align-center">
											<VideoLibraryIcon />
											তাফসীর
										</div>
										<span>
											<i className="fa-solid fa-chevron-down"></i>
										</span>
									</button>
									<Collapse in={expandTafseer} timeout="auto" unmountOnExit>
										<ul className="m-sub-menu">
											{props.tafseerPlaylists &&
												props.tafseerPlaylists.map((item, i) => (
													<li key={item.id + i}>
														<Link href={`/lectures/tafseer/${item.id}`} legacyBehavior>
															<a
																className={
																	item.id === props.activeId ? "active" : ""
																}
																onClick={(e) => props.navControl(false)(e)}>
																{item.name}
															</a>
														</Link>
													</li>
												))}
										</ul>
									</Collapse>
								</div>
								{/* </Link> */}
							</li>
							<li>
								<Link href={`/lectures/PLrIXHGCtjCautR06S-tWXRS_EuwaXMH_o`} legacyBehavior>
									<a onClick={(e) => props.navControl(false)(e)}>
										<VideoLibraryIcon />
										সীরাত
									</a>
								</Link>
							</li>
							<li>
								<Link href={`/lectures/PLrIXHGCtjCaveTTZNZE96-yJFu-PHh_H-`} legacyBehavior>
									<a onClick={(e) => props.navControl(false)(e)}>
										<VideoLibraryIcon />
										হালাকা
									</a>
								</Link>
							</li>
							<li>
								<div className="m-sub-menu-wrap">
									<button
										className={classNames(
											"m-sub-menu-label",
											expandShortVideo ? "expand" : ""
										)}
										onClick={() => handleClickShortVideo()}>
										<div className="d-flex align-center">
											<VideoLibraryIcon />
											শর্ট ভিডিও
										</div>
										<span>
											<i className="fa-solid fa-chevron-down"></i>
										</span>
									</button>
									<Collapse in={expandShortVideo} timeout="auto" unmountOnExit>
										<ul className="m-sub-menu">
											{props.shortVdoPlaylists &&
												props.shortVdoPlaylists.map((item) => (
													<li key={item.id}>
														<Link href={`/lectures/short-video/${item.id}`} legacyBehavior>
															<a
																className={
																	item.id === props.activeId ? "active" : ""
																}
																onClick={(e) => props.navControl(false)(e)}>
																{item.name}
															</a>
														</Link>
													</li>
												))}
										</ul>
									</Collapse>
								</div>
							</li>
							<li>
								<Link href="/lectures/PLrIXHGCtjCaseJSusnpnI585eTwP1vGAv" legacyBehavior>
									<a onClick={(e) => props.navControl(false)(e)}>
										<VideoLibraryIcon /> মাহ্‌ফিল
									</a>
								</Link>
							</li>
							<li>
								<div className="m-sub-menu-wrap">
									<button
										className={classNames(
											"m-sub-menu-label",
											expandDiscussion ? "expand" : ""
										)}
										onClick={() => handleClickDiscussion()}>
										<div className="d-flex align-center">
											<VideoLibraryIcon />
											বিষয়ভিত্তিক
										</div>
										<span>
											<i className="fa-solid fa-chevron-down"></i>
										</span>
									</button>
									<Collapse in={expandDiscussion} timeout="auto" unmountOnExit>
										<ul className="m-sub-menu">
											{props.discussionPlaylists &&
												props.discussionPlaylists.map((item) => (
													<li key={item.id}>
														<Link href={`/lectures/discussion/${item.id}`} legacyBehavior>
															<a
																className={
																	item.id === props.activeId ? "active" : ""
																}
																onClick={(e) => props.navControl(false)(e)}>
																{item.name}
															</a>
														</Link>
													</li>
												))}
										</ul>
									</Collapse>
								</div>
							</li>
							<li>
								<Link href="/lectures/PLrIXHGCtjCatLBTqySuniUVXkAsMB97iO" legacyBehavior>
									<a onClick={(e) => props.navControl(false)(e)}>
										<VideoLibraryIcon /> প্রশ্নোত্তর
									</a>
								</Link>
							</li>
							<li>
								<Link href="/books" legacyBehavior>
									<a onClick={(e) => props.navControl(false)(e)}>
										<LibraryBooksIcon />
										বইসমূহ
									</a>
								</Link>
							</li>
							<li>
								<div className="m-sub-menu-wrap">
									<button
										className={classNames(
											"m-sub-menu-label",
											expandScholars ? "expand" : ""
										)}
										onClick={() => handleClickScholars()}>
										<div className="d-flex align-center">
											<VideoLibraryIcon />
											অন্যান্য শায়েখ
										</div>
										<span>
											<i className="fa-solid fa-chevron-down"></i>
										</span>
									</button>
									<Collapse in={expandScholars} timeout="auto" unmountOnExit>
										<ul className="m-sub-menu">
											{props.scholarsPlaylists &&
												props.scholarsPlaylists.map((item) => (
													<li key={item.id}>
														<Link href={`/lectures/scholar/${item.id}`} legacyBehavior>
															<a
																className={
																	item.id === props.activeId ? "active" : ""
																}
																onClick={(e) => props.navControl(false)(e)}>
																{item.name}
															</a>
														</Link>
													</li>
												))}
										</ul>
									</Collapse>
								</div>
							</li>

							<li>
								<Link href="/contact" legacyBehavior>
									<a onClick={(e) => props.navControl(false)(e)}>
										<MailIcon />
										যোগাযোগ
									</a>
								</Link>
							</li>
							<li>
								<Link href="/about" legacyBehavior>
									<a onClick={(e) => props.navControl(false)(e)}>
										<PersonIcon />
										পরিচিতি
									</a>
								</Link>
							</li>
						</ul>
					</div>

					<div className="m-menu-bottom">
						<div className="m-menu-social">
							<a href="https://www.facebook.com/NSBJMosque/" target="_blank">
								<i className="facebook fab fa-facebook-f"></i>
								<span>Facebook</span>
							</a>
							{/* <a
								href="https://instagram.com/assimalhakeem?igshid=1v9psnayget6c"
								target="_blank">
								<i className="instagram fab fa-instagram"></i>
								<span>Instagram</span>
							</a> */}
							{/* <a href="https://twitter.com/Assimalhakeem" target="_blank">
								<i className="twitter fab fa-twitter"></i>
								<span>Twitter</span>
							</a> */}
							<a
								href="https://www.youtube.com/channel/UC3kG-1vBavgcATRxs0XRFQw"
								target="_blank">
								<i className="youtube fab fa-youtube"></i>
								<span>YouTube</span>
							</a>
							{/* <a
								href="https://podcasts.apple.com/ca/podcast/hacene-chebbani/id1138416079"
								target="_blank">
								<i className="fa fa-podcast"></i>
								<span>Apple Podcast</span>
							</a> */}
						</div>
						<p
							className="footer-powered-by"
							style={{ marginTop: "32px", color: "#fff" }}>
							Powered By -{" "}
							<a
								className="link-r"
								href="https://www.deeniinfotech.com"
								target="_blank"
								style={{ color: "#fff", opacity: "0.7" }}>
								Deeni Info Tech
							</a>
						</p>
					</div>

					{/*<div className="m-menu-bottom m-menu-address">*/}
					{/*  <p>Islamic Information Society of Calgary (IISC)</p>*/}
					{/*  <p>PO Box 64295, Thorncliffe PO</p>*/}
					{/*  <p>Calgary, AB, T2K 6J7</p>*/}
					{/*</div>*/}

					{/* <div className="m-menu-bottom">
            <hr className="m-menu-hr" />
          </div> */}

					{/*<div className="m-menu-bottom">*/}
					{/*  <p className="footer-powered-by">*/}
					{/*    Powered By -{" "}*/}
					{/*    <a*/}
					{/*      className="link-r"*/}
					{/*      href="https://www.deeniinfotech.com"*/}
					{/*      target="_blank"*/}
					{/*    >*/}
					{/*      Deeni Info Tech*/}
					{/*    </a>*/}
					{/*  </p>*/}
					{/*</div>*/}
				</div>
			</div>
		</Drawer>
	);
}
