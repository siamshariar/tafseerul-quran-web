import Slider from "react-slick";
import PostCardRecent from "../card/post-card-recent";
// import PostCardVideo from "../card/post-card-video2";
import KeyboardArrowLeftIcon from "@mui/icons-material/KeyboardArrowLeft";
import KeyboardArrowRightIcon from "@mui/icons-material/KeyboardArrowRight";
import Link from "next/link";
import { youtube, constants } from "../../lib/config";
import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import VideoModal from "../modal/VideoModal";


export const generateVParam = (videoID, title) => {
    const formattedTitle = (title || "").split(" ").join("=$");
    return `${videoID}=$$=${formattedTitle}`;
};
  
  
  const parseVParam = (slug) => {
	const [videoID, title] = slug.split("=$$=");
	const videoTitle = title.split("=$").join(" ");
	return { videoID, videoTitle };
  }


export default function BannerSlider({ first100Videos, isSmScr, isTab }) {
	const settings = {
		autoplay: true,
		autoplaySpeed: 5000,
		arrows: true,
		prevArrow: <RecentPrev />,
		nextArrow: <RecentNext />,
		dots: false,
		draggable: true,
		slidesToShow: 1,
		slidesToScroll: 1,
		speed: 500,
		infinite: true,
		cssEase: "ease",
		centerMode: true,
		mobileFirst: false,
		centerPadding: "0px",
		responsive: [
			// {
			// 	breakpoint: 1200,
			// 	settings: {
			// 		slidesToShow: 4,
			// 	},
			// },
			// {
			// 	breakpoint: 900,
			// 	settings: {
			// 		slidesToShow: 3,
			// 	},
			// },
			// {
			// 	breakpoint: 600,
			// 	settings: {
			// 		slidesToShow: 2,
			// 		centerPadding: "130px",
			// 		arrows: false,
			// 	},
			// },
			// {
			// 	breakpoint: 500,
			// 	settings: {
			// 		slidesToShow: 1,
			// 		centerPadding: "87px",
			// 		arrows: false,
			// 	},
			// },
			// {
			// 	breakpoint: 420,
			// 	settings: {
			// 		autoplay: false,
			// 		slidesToShow: 1,
			// 		centerPadding: "47px",
			// 		arrows: false,
			// 	},
			// },
		],
	};

	const [selectedVideo, setSelectedVideo] = useState(null);
	const [modalTitle, setModalTitle] = useState(""); 

	useEffect(() => {
		const params = new URLSearchParams(window.location.search);
		const v = params.get("v");
	
		if (v) {
		  const { videoID, videoTitle } = parseVParam(v);
		  setModalTitle(videoTitle);
		  openModal({ id: videoID, title: videoTitle });
		}
	  }, []);

	  const openModal = (item) => {
		const id = item?.snippet?.resourceId?.videoId || item?.id;
		const title = item?.snippet?.title || item?.title || "Untitled";
		const description = item?.snippet?.description || item?.description || "No description available";
	
		if (!id) {
			console.error("Invalid item structure, missing video ID:", item);
			return;
		}
	
		setSelectedVideo({ id, title, description });
		setModalTitle(title);
	
		const urlParams = new URLSearchParams(window.location.search);
		urlParams.set("v", generateVParam(id, title));
		
		// Ensure /lectures is added only once
		const basePath = window.location.pathname.startsWith('/lectures') 
			? window.location.pathname 
			: `/lectures${window.location.pathname}`;
	
		const updatedUrl = `${basePath}?${urlParams.toString()}`;
		window.history.replaceState(null, "", updatedUrl);
	};
	
	
	
	const closeModal = () => {
		setSelectedVideo(null);
		setModalTitle("");
	
		const urlParams = new URLSearchParams(window.location.search);
		urlParams.delete("v");
	
		// Remove the `/lectures` prefix if it's not part of the actual route
		const basePath = window.location.pathname.replace('/lectures', '');
		const updatedUrl = `${basePath}${urlParams.toString() ? `?${urlParams.toString()}` : ''}`;
		window.history.replaceState(null, "", updatedUrl);
	};
	


	return (
		<section className="h-sec h-recent h-banner">
			<div className="page-width">
				<div className="box">
					<div className="row row-r">
						<div className="col col-r s6 banner-right">
							{/* <PostCardRecent
								recent={
									sliderVideos.videoLists.videos[
										constants.HOME_BANNER_VIDEOS - 2
									]
								}
								isTab={isTab}
								smallCard={true}
							/> */}
							{/* <PostCardRecent
								recent={
									sliderVideos.videoLists.videos[
										constants.HOME_BANNER_VIDEOS - 1
									]
								}
								isTab={isTab}
								smallCard={true}
							/> */}
							<div className="sidebar-profile sc-1">
								<div className="s-profile-image">
									{/* <img src="/img/id/profile-01.png" alt="" /> */}
									<Image
										src="/img/id/Imam-Hossain2.png"
										alt=""
										layout="fill"
										objectFit="contain"
										objectPosition="center center"
										loading="eager"
									/>
								</div>
								<div className="text">
									<h2 className="s-profile-name">ড. মোহাম্মাদ ইমাম হোসাইন</h2>

									{/*<h3 className="s-profile-title">ইসলামিক স্কলার</h3>*/}

									<ul className="text-detail">
										<li>পিএইচডি, ইসলামী বিশ্ববিদ্যালয়, কুষ্টিয়া। </li>
										<li>সহকারী অধ্যাপক, জাতীয় বিশবিদ্যালয়, গাজীপুর।</li>
										<li>
											খতিব, নদ্দা সরকারবাড়ী মসজিদ ও উত্তরা বায়তুন নূর জামে
											মসজিদ।
										</li>
										<li>ঢাকা, বাংলাদেশ। </li>
									</ul>

									<ul className="s-profile-social">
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
										{/*<li>*/}
										{/*	<a href="https://twitter.com/dr_manjureelahi" target="_blank">*/}
										{/*		<i className="twitter fab fa-twitter"></i>*/}
										{/*	</a>*/}
										{/*</li>*/}
									</ul>
								</div>
							</div>
						</div>
						<div className="col col-r s6 recent-slider-outer">
							<div className="recent-slider-inner">
								<Slider className="recent-slider" {...settings}>
									{first100Videos.map((item, i) => {
										if (i >= constants.HOME_BANNER_VIDEOS) {
											return;
										} else {
											const title = item.snippet.title.toString();
											// TODO: Have to fix Private watch in better way
											if (
												title === "Private watch" ||
												title === "Private video" ||
												title === "Deleted video"
											) {
											} else {
												if (
													item.snippet.description
														.toLowerCase()
														.includes("#live")
												) {
													return (
														<div className="hoverable-card" key={item.id}>
															<PostCardRecent
																snippet={item.snippet}
																isTab={isTab}
																item={item}
																onClick={() => openModal(item)}
															/>
														</div>
													);
												}
											}
										}
									})}
								</Slider>
							</div>

							<section className=" h3-quote quote1 h-banner-2 banner-bottom">
								<div className="page-width">
									{/* <div className=" h-banner-ctn"> */}
									<div className="row row-r">
										<div className="col col-r s12 m6 l6 ">
											<div className="h3-quote-left bcard">
												<h2>
													তাফসীরুল কুরআন এর দাওয়াতী কাজে আপনিও অংশগ্রহণ করতে
													পারেন।
												</h2>
												<Link href="/donation">
													<button className="btn-r">দান করুন</button>
												</Link>
											</div>
										</div>
										<div className="col col-r s12 m6 l6 ">
											<div className="bcard">
												<div
													className="h3-quote-right"
													onClick={() => window.open('https://drive.google.com/drive/folders/1QgDfUvw9DYtDwbuoOokBq5tMewuA5IR6?usp=drive_link', '_blank')}
												>
													<a
														href="https://drive.google.com/drive/folders/1QgDfUvw9DYtDwbuoOokBq5tMewuA5IR6?usp=drive_link"
														target="_blank"
														style={{ position: 'absolute', inset: 0, zIndex: 10 }}
													>
														<Image
															src="/img/audio-dn.png"
															alt=""
															fill={true}
															style={{ objectFit: 'contain', objectPosition: 'center' }}
															loading="eager"
															unoptimized
														/>
													</a>
												</div>
												<a
													className="quote-right-text"
													href="https://drive.google.com/drive/folders/1QgDfUvw9DYtDwbuoOokBq5tMewuA5IR6?usp=drive_link"
													target="_blank">
													আমাদের অডিও সমূহ
												</a>
											</div>
										</div>
									</div>
									{/* </div> */}
								</div>
							</section>
						</div>
						<div className="col col-r s6 recent-slider-outer"></div>
					</div>
				</div>
			</div>
			{selectedVideo && (
				<VideoModal
				isOpen={!!selectedVideo}
				onClose={closeModal}
				videoId={selectedVideo.id}
				title={modalTitle}
				description={selectedVideo.description}
				/>
			)}
		</section>
	);
}

const RecentPrev = (props) => {
	return (
		<span className="recent-prev" onClick={props.onClick}>
			<KeyboardArrowLeftIcon />
		</span>
	);
};

const RecentNext = (props) => {
	return (
		<span className="recent-next" onClick={props.onClick}>
			<KeyboardArrowRightIcon />
		</span>
	);
};
