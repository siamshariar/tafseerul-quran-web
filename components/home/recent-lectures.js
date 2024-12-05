// import Slider from "react-slick";
// import PostCardRecent from "../card/post-card-recent";
// import KeyboardArrowLeftIcon from "@mui/icons-material/KeyboardArrowLeft";
// import KeyboardArrowRightIcon from "@mui/icons-material/KeyboardArrowRight";
import Link from "next/link";
import { youtube } from "../../lib/config";
import HomeRecentVideoCard from "../card/home-card-video";
import { useState, useEffect, useRef } from "react";
import VideoModal from "../modal/VideoModal";

export const generateVParam = (videoID, title) => {
    const formattedTitle = (title || "").split(" ").join("=$");
    return `${videoID}=$$=${formattedTitle}`;
};
  
  
  const parseVParam = (slug) => {
	const [videoID, title] = slug.split("=$$=");
	const videoTitle = title.split("=$").join(" ");
	return { videoID, videoTitle };
  };

export default function HomeRecentLectures({
	tag,
	title,
	link,
	first100Videos,
	isSmScr,
	isTab,
}) {
	// const [videoList, setVideoList] = useState([]);
	let videoList = [];

	first100Videos.forEach((item, i) => {
		const title = item.snippet.title.toString();
		// TODO: Have to fix Private watch
		if (
			title == "Private watch" ||
			title == "Private video" ||
			title == "Deleted video"
		) {
			// TODO: Have to fix Private watch in better way
		} else {
			if (item.snippet.description.toLowerCase().includes(tag)) {
				let image =
					typeof item.snippet.thumbnails.high !== "undefined"
						? item.snippet.thumbnails.high.url
						: "";
				let obj = {
					id: item.snippet.resourceId.videoId,
					image: image,
					title: title,
					publishedAt: item.snippet.publishedAt,
					playlistId: item.snippet.playlistId,
				};

				// setVideoList((prevState) => [...prevState, obj]);
				videoList.push(obj);
			}
		}
	});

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
		const updatedUrl = `/lectures${window.location.pathname}?${urlParams.toString()}`;
		window.history.replaceState(null, "", updatedUrl);
	};
	
	  const closeModal = () => {
		setSelectedVideo(null);
		setModalTitle("");
	
		const urlParams = new URLSearchParams(window.location.search);
		urlParams.delete("v");
		const updatedUrl = `${window.location.pathname.replace('/lectures', '')}${
			urlParams.toString() ? `?${urlParams.toString()}` : ''
		  }`;
		window.history.replaceState(null, "", updatedUrl);
	  };

	return (
		<>
			{videoList.length > 0 && (
				<section className="h-sec h-recent">
					<div className="page-width">
						<div className="box">
							<h1 className="title-r">
								{/* <Link href={link}> */}
								<span className="title"> {title}</span>
								{/* </Link> */}
								{/* <span className="title">{lectures.title || title}</span> */}
								{isTab ? (
									<Link href={link}>
										<span className="a see-more">আরও দেখুন</span>
									</Link>
								) : (
									<Link href={link} legacyBehavior>
										<a className="see-more">আরও দেখুন</a>
									</Link>
								)}
							</h1>

							{/* {isSmScr ? ( */}
							<div className="row row-r">
								{videoList.map((item, i) => {
									if (i < 4)
										return (
											<div
												className="col col-r s12 m6 xl3 hoverable-card"
												key={item.id + i}>
												<HomeRecentVideoCard isTab={isTab} item={item} onClick={() => openModal(item)}/>
											</div>
										);
								})}
								
							</div>
							{/* ) : ( */}
							{/* <div className="recent-slider-outer">
							<div className="recent-slider-inner">
								<Slider className="recent-slider" {...settings}>
									{lectures.videoLists &&
										lectures.videoLists.videos.map((item) => (
											<div
												className="col col-r s12 m6 xl3 hoverable-card"
												key={item.id}>
												<PostCardVideo
													isTab={isTab}
													item={item}
													statistics={lectures.videoLists.videoStats}
												/>
											</div>
										))}
								</Slider>
							</div>
						</div> */}
							{/* )} */}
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
			)}
		</>
	);
}

// const RecentPrev = (props) => {
// 	return (
// 		<span className="recent-prev" onClick={props.onClick}>
// 			<KeyboardArrowLeftIcon />
// 		</span>
// 	);
// };

// const RecentNext = (props) => {
// 	return (
// 		<span className="recent-next" onClick={props.onClick}>
// 			<KeyboardArrowRightIcon />
// 		</span>
// 	);
// };
