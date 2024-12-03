import { server, youtube, headerDropdown } from "../lib/config";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
// import SearchModal from "./search-modal";
import MobileNav from "./mobile-nav";
import HeaderShare from "./share-header";
import { useRouter } from "next/router";
import {
	arrowBackSharp,
	menuSharp,
	chevronBack,
	shareSocialOutline,
} from "ionicons/icons";
import ExpandMoreIcon from "@mui/icons-material/ExpandMoreOutlined";

export default function Header({
	prev_page,
	isTab,
	title,
	tafseerPlaylists,
	discussionPlaylists,
	shortVdoPlaylists,
	scholarsPlaylists,
	tafseerPlaylistsTitle,
	discussionPlaylistsTitle,
	shortVdoPlaylistsTitle,
	scholarsPlaylistsTitle,
	initPlaylistId,
}) {
	const router = useRouter();
	const [historyLength, setHistoryLength] = useState(0);

	useEffect(() => {
		setHistoryLength(window.history.length);
	});

	// const [offset, setOffset] = useState(0)

	// useEffect(() => {
	// 	window.onscroll = () => {
	// 		setOffset(window.pageYOffset)
	// 	}
	// 	if (offset > 5) {
	// 		document.querySelector(".header").classList.add("scrolled")
	// 	} else {
	// 		document.querySelector(".header").classList.remove("scrolled")
	// 	}
	// })

	// show hide header on scroll
	const header = useRef(null);
	// const [lastScrollTop, setLastScrollTop] = useState(0);
	// const [scrollTop, setScrollTop] = useState(0);
	// const [didMount, setDidMount] = useState(false);
	// const num = Math.ceil(playlists.length / 3);
	// const firstList = playlists.slice(0, num);
	// const secondList = playlists.slice(num, num * 2);
	// const thirdList = playlists.slice(num * 2, playlists.length);

	// useEffect(() => {
	// 	setDidMount(true)
	//
	// 	window.onscroll = () => {
	// 		setScrollTop(window.pageYOffset)
	// 	}
	// 	if (scrollTop > lastScrollTop) {
	// 		header.current.classList.add("scroll_up")
	// 	}
	// 	else {
	// 		header.current.classList.remove("scroll_up")
	// 	}
	// 	setLastScrollTop(scrollTop)
	//
	// 	return () => setDidMount(false)
	// }, [scrollTop])

	// const showSearchModal = (event) => {
	// 	document.querySelector(".search-modal-wrap").classList.add("active");
	// 	document.querySelector(".search-modal").classList.add("active");
	// 	document.body.classList.add("modal-active");

	// 	setTimeout(function () {
	// 		document
	// 			.querySelector('.search-modal form.search input[type="text"]')
	// 			.focus();
	// 	}, 400);
	// };

	const [mobileNavOpen, setMobileNavOpen] = useState(false);
	const toggleMobileNav = (open) => (event) => {
		if (
			event.type === "keydown" &&
			(event.key === "Tab" || event.key === "Shift")
		) {
			return;
		}
		setMobileNavOpen(open);
	};

	const goBack = () => {
		// e.preventDefault();

		const listPagesPath = ["/lectures/[pid]", "/books", "/questions/[pid]"];

		// if (listPagesPath.includes(router.pathname, 1)) {
		// 	// router.push(router.pathname.split("/")[1]).then(r => "/");
		// 	router.push("/");
		// } else

		// if (window.history?.length) {
		// 	router.back();
		// } else {
		// 	router.replace(href || "/");
		// }

		// if (historyLength > 2) {
		if (window.history?.length) {
			router.back();
		} else {
			router.push(`${prev_page}`).then((r) => "/");
		}

		// if (prev_page !== "/") {
		// 	router.back();
		// } else router.push("/");
	};

	const listPagesNotShare = ["/", "_offline"];

	// arrange the array into number of column array in column wise
	// which arrange a dropdown list serially in row wise
	//  [1,2,3,4,5,6]
	//   [1,4]
	//   [2,5]
	//   [3,6]
	const arrangeDropdownList = (playlist, num) => {
		let count = 0;
		let arrPlaylists = [];

		for (let i = 0; i < num; i++) {
			arrPlaylists.push([]);
		}

		for (let i = 0; i < playlist.length; i++) {
			arrPlaylists[count].push(playlist[i]);
			count++;
			if (count >= num) {
				count = 0;
			}
		}
		return arrPlaylists;
	};

	const arrangedTafseerPlaylist = arrangeDropdownList(
		tafseerPlaylists,
		headerDropdown.tafseerCol
	);
	const arrangedDiscussionPlaylist = arrangeDropdownList(
		discussionPlaylists,
		headerDropdown.discussionCol
	);
	const arrangedShortVdoPlaylist = arrangeDropdownList(
		shortVdoPlaylists,
		headerDropdown.shortVdoCol
	);

	return (
		<div className="header-container">
			{isTab ? (
				<ion-header>
					<ion-toolbar>
						<ion-buttons slot="start">
							{router.pathname == "/" ? (
								<div className="menu-btn">
									<ion-button onClick={toggleMobileNav(true)}>
										<ion-icon icon={menuSharp}></ion-icon>
									</ion-button>
								</div>
							) : (
								<>
									{/* <ion-back-button
										icon="chevron-back"
										default-href="/"
										onClick={goBack}></ion-back-button> */}
									{/* <Link href={prev_page} passHref> */}
									<div className="back-btn">
										<ion-button onClick={goBack}>
											<ion-icon icon={arrowBackSharp}></ion-icon>
										</ion-button>
										<ion-button onClick={goBack}>
											<ion-icon icon={chevronBack}></ion-icon>
											{/* <span>Back</span> */}
										</ion-button>
									</div>
									{/* </Link> */}
								</>
							)}
						</ion-buttons>
						<ion-title>
							<h3 style={{ color: "#106690" }}>
								{tafseerPlaylistsTitle[initPlaylistId] ||
									discussionPlaylistsTitle[initPlaylistId] ||
									shortVdoPlaylistsTitle[initPlaylistId] ||
									scholarsPlaylistsTitle[initPlaylistId] ||
									title}
							</h3>
						</ion-title>
						{/*{!listPagesNotShare.includes(router.pathname, 1) && (*/}
						{router.pathname !== "/" ? (
							<HeaderShare
								asPath={router.asPath}
								title={
									tafseerPlaylistsTitle[initPlaylistId] ||
									discussionPlaylistsTitle[initPlaylistId] ||
									shortVdoPlaylistsTitle[initPlaylistId] ||
									scholarsPlaylistsTitle[initPlaylistId] ||
									title
								}
							/>
						) : (
							<ion-buttons slot="end" class="invisible">
								<ion-button slot="end">
									<ion-icon icon={shareSocialOutline} />
								</ion-button>
							</ion-buttons>
						)}
					</ion-toolbar>
				</ion-header>
			) : (
				<>
					<div className="header-top">
						<div className="page-width">
							<div className="box header-top-ctn">
								{/* <ul className="header-top__links">
									<li>
										<Link href="/contact">
											<a
												className={
													router.pathname === "/contact" ? "active" : null
												}>
												যোগাযোগ
											</a>
										</Link>
									</li>
									<li>
										<Link href="/about">
											<a
												className={
													router.pathname === "/about" ? "active" : null
												}>
												আমাদের পরিচিতি
											</a>
										</Link>
									</li>
									<li>
										<a
											href="https://drive.google.com/drive/folders/16unzCWOCqrJhGC0J-5vUlZQktuRUk1s0"
											target="_blank"
											className="d-flex align-center">
											<span>অডিও</span>
											<Image
												src="/img/audio-dn.png"
												alt=""
												width={16}
												height={16}
												objectFit="contain"
												objectPosition="left center"
												loading="eager"
												unoptimized
											/>
										</a>
									</li>
								</ul> */}
								<p>
									আমাদের দাওয়াত, শিরকমুক্ত তাওহীদি ঈমান বিদ‍‌‌‌‌‌‌‌‌‌‌‘আত মুক্ত
									সুন্নাতী আ’মাল।
								</p>
								<div className="d-flex align-center">
									<ul className="header-top__links right">
										<li>
											<Link href="/contact" legacyBehavior>
												<a
													className={
														router.pathname === "/contact" ? "active" : null
													}>
													যোগাযোগ
												</a>
											</Link>
										</li>
										<li>
											<Link href="/about" legacyBehavior>
												<a
													className={
														router.pathname === "/about" ? "active" : null
													}>
													আমাদের পরিচিতি
												</a>
											</Link>
										</li>
									</ul>
									<div className="h-socials">
										<ul className="d-flex">
											<li>
												<a
													href="https://www.facebook.com/NSBJMosque/"
													target="_blank">
													<i className="facebook fab fa-facebook-f"></i>
												</a>
											</li>
											<li>
												<a
													href="https://www.youtube.com/channel/UC3kG-1vBavgcATRxs0XRFQw"
													target="_blank">
													<i className="youtube fab fa-youtube"></i>
												</a>
											</li>
										</ul>
									</div>
								</div>
							</div>
						</div>
					</div>
					<header className="header header-3" ref={header}>
						<div className="page-width">
							<div className="box">
								<div className="header-ctn">
									<Link href="/" legacyBehavior>
										<a className="header-logo">
											<Image
												src="/img/Tafseerul-Quran-Logo.png"
												alt=""
												width={100}
												height={100}
												objectFit="contain"
												objectPosition="left center"
												loading="eager"
												unoptimized
											/>
										</a>
									</Link>

									<ul className="main-menu">
										<li>
											<Link href={`/lectures/${youtube.uploadPlaylistID}`} legacyBehavior>
												<a
													className={
														router.query.pid == youtube.uploadPlaylistID
															? "active"
															: null
													}>
													সকল ভিডিও
												</a>
											</Link>
										</li>
										<li>
											<Link
												href={`/lectures/PLrIXHGCtjCauqeGssSUB_fqAPTatIbds6`} legacyBehavior>
												<a
													className={
														router.query.pid ==
														"PLrIXHGCtjCauqeGssSUB_fqAPTatIbds6"
															? "active"
															: null
													}>
													জুমু’আর খুতবাহ
												</a>
											</Link>
										</li>
										<li>
											<a
												className={
													router.pathname.startsWith("/lectures/tafseer")
														? "active"
														: ""
												}>
												তাফসীর
												<span className="main-menu-icon icon-more">
													<ExpandMoreIcon />
												</span>
											</a>
											<div className="sub-menu">
												<div className="sub-menu-wrap scrollbar">
													{arrangedTafseerPlaylist &&
														arrangedTafseerPlaylist.map((listArr, i) => (
															<ul key={i}>
																{listArr.map((playlist, i) => (
																	<li key={playlist.id + i}>
																		<Link
																			href={`/lectures/tafseer/${playlist.id}`} legacyBehavior>
																			<a
																				className={
																					router.query.pid === playlist.id
																						? "active"
																						: null
																				}>
																				{playlist.name}
																			</a>
																		</Link>
																	</li>
																))}
															</ul>
														))}
												</div>
											</div>
										</li>
										<li>
											<Link href="/lectures/PLrIXHGCtjCautR06S-tWXRS_EuwaXMH_o" legacyBehavior>
												<a
													className={
														router.query.pid ==
														"PLrIXHGCtjCautR06S-tWXRS_EuwaXMH_o"
															? "active"
															: null
													}>
													সীরাত
												</a>
											</Link>
										</li>
										<li>
											<Link href="/lectures/PLrIXHGCtjCaveTTZNZE96-yJFu-PHh_H-" legacyBehavior>
												<a
													className={
														router.query.pid ==
														"PLrIXHGCtjCaveTTZNZE96-yJFu-PHh_H-"
															? "active"
															: null
													}>
													হালাকা
												</a>
											</Link>
										</li>
										<li>
											<a
												className={
													router.pathname.startsWith("/lectures/short-video")
														? "active"
														: ""
												}>
												শর্ট ভিডিও
												<span className="main-menu-icon icon-more">
													<ExpandMoreIcon />
												</span>
											</a>
											<div className="sub-menu two-col">
												<div className="sub-menu-wrap scrollbar">
													{arrangedShortVdoPlaylist &&
														arrangedShortVdoPlaylist.map((listArr, i) => (
															<ul key={i}>
																{listArr.map((playlist, i) => (
																	<li key={playlist.id + i}>
																		<Link
																			href={`/lectures/short-video/${playlist.id}`} legacyBehavior>
																			<a
																				className={
																					router.query.pid === playlist.id
																						? "active"
																						: null
																				}>
																				{playlist.name}
																			</a>
																		</Link>
																	</li>
																))}
															</ul>
														))}
												</div>
											</div>
										</li>
										<li>
											<Link href="/lectures/PLrIXHGCtjCaseJSusnpnI585eTwP1vGAv" legacyBehavior>
												<a
													className={
														router.query.pid ==
														"PLrIXHGCtjCaseJSusnpnI585eTwP1vGAv"
															? "active"
															: null
													}>
													মাহ্‌ফিল
												</a>
											</Link>
										</li>
										<li>
											<a
												className={
													router.pathname.startsWith("/lectures/discussion")
														? "active"
														: ""
												}>
												বিষয়ভিত্তিক
												<span className="main-menu-icon icon-more">
													<ExpandMoreIcon />
												</span>
											</a>
											<div className="sub-menu two-col to-middle">
												<div className="sub-menu-wrap scrollbar">
													{arrangedDiscussionPlaylist &&
														arrangedDiscussionPlaylist.map((listArr, i) => (
															<ul key={i}>
																{listArr.map((playlist, i) => (
																	<li key={playlist.id + i}>
																		<Link
																			href={`/lectures/discussion/${playlist.id}`} legacyBehavior>
																			<a
																				className={
																					router.query.pid === playlist.id
																						? "active"
																						: null
																				}>
																				{playlist.name}
																			</a>
																		</Link>
																	</li>
																))}
															</ul>
														))}
												</div>
											</div>
										</li>
										<li>
											<Link href="/lectures/PLrIXHGCtjCatLBTqySuniUVXkAsMB97iO" legacyBehavior>
												<a
													className={
														router.query.pid ==
														"PLrIXHGCtjCatLBTqySuniUVXkAsMB97iO"
															? "active"
															: null
													}>
													প্রশ্নোত্তর
												</a>
											</Link>
										</li>
										<li>
											<Link href="/books" legacyBehavior>
												<a
													className={
														router.asPath.startsWith("/books") ? "active" : null
													}>
													বইসমূহ
												</a>
											</Link>
										</li>
										<li>
											<a
												className={
													router.pathname.startsWith("/lectures/scholar")
														? "active"
														: ""
												}>
												অন্যান্য শায়েখ
												<span className="main-menu-icon icon-more">
													<ExpandMoreIcon />
												</span>
											</a>
											<div className="sub-menu one-col to-left">
												<div className="sub-menu-wrap scrollbar">
													<ul>
														{scholarsPlaylists &&
															scholarsPlaylists.map((playlist, i) => (
																<li key={playlist.id + i}>
																	<Link
																		href={`/lectures/scholar/${playlist.id}`} legacyBehavior>
																		<a
																			className={
																				router.query.pid === playlist.id
																					? "active"
																					: null
																			}>
																			{playlist.name}
																		</a>
																	</Link>
																</li>
															))}
													</ul>
												</div>
											</div>
										</li>
										{/* <li> */}
										{/* <Link href="/about"> */}
										{/* <a> */}
										{/*<span className="main-menu-icon">*/}
										{/*  <InfoIcon />*/}
										{/*</span>*/}
										{/* <span>জীবন বৃত্তান্ত</span> */}
										{/* </a> */}
										{/* </Link> */}
										{/* </li> */}
										{/* <li>
											<Link href="/contact">
												<a>
													যোগাযোগ
												</a>
											</Link>
										</li>
										<li>
											<Link href="/mobile-app">
												<a>
													মোবাইল অ্যাপ
												</a>
											</Link>
										</li> */}
									</ul>

									<ul className="mobile-icons">
										<li className="menu-burger" onClick={toggleMobileNav(true)}>
											<i className="fas fa-bars"></i>
										</li>
									</ul>
								</div>
							</div>
						</div>
					</header>
				</>
			)}
			{/* <SearchModal /> */}
			<MobileNav
				navOpen={mobileNavOpen}
				navControl={toggleMobileNav}
				tafseerPlaylists={tafseerPlaylists}
				discussionPlaylists={discussionPlaylists}
				shortVdoPlaylists={shortVdoPlaylists}
				scholarsPlaylists={scholarsPlaylists}
				activeId={initPlaylistId}
			/>
		</div>
	);
}
