import { server, youtube } from "../../lib/config";
import { date as dateFormat } from "../../lib/format";
import { useState, useEffect } from "react";
import { generateVParam } from "../home/banner-slider";

import Link from "next/link";
import Image from "next/image";

export default function PostCardRecent({ snippet, isTab, item, onClick, videoId, statistics, smallCard } = {}) {
	// console.log(thumbnails);
	const id = item?.snippet?.resourceId?.videoId || item?.id;
	const image = item.image;
		const title = snippet.title;
		const [pathname, setPathname] = useState("");
		const [urlParams, setUrlParams] = useState(null);
		const [modalTitle, setModalTitle] = useState("");
		const [isModalOpen, setIsModalOpen] = useState(false);
	
		useEffect(() => {
			if (typeof window !== "undefined") {
			  const generatedPathname = `/lectures?v=${generateVParam(id, title)}`;
			  const params = new URLSearchParams(window.location.search);
			  params.set("v", generateVParam(id, videoId, title));
		
			  setPathname(generatedPathname);
			  setUrlParams(params);
			}
		  }, [id, title, videoId]);
		
		  const getVideoUrl = (slug) => {
			if (urlParams) {
			  urlParams.set("v", slug);
			  return `${pathname}`;
			}
			return pathname;
		  };
		
		  const handleVideoClick = () => {
			setIsModalOpen(true); // Open modal
			setModalTitle(title);
			if (onClick) {
			  onClick({ id, title, videoId, statistics });
			}
		  };
		
		  const handleClick = (event) => {
			event.preventDefault(); // Prevent redirect
			handleVideoClick();
		  };

	return (
		<div className="recent-item">
			{isTab ? (
				<div
					onClick={() => onClick(handleClick)}
					passHref>
						
					<div className="recent-ctn">
						{/* <img src={image} alt="" /> */}
						<Image
							//src={image}
							src={
								snippet.thumbnails.maxres?.url ||
								snippet.thumbnails.standard?.url ||
								snippet.thumbnails.high?.url ||
								snippet.thumbnails.medium?.url ||
								`https://i.ytimg.com/vi/${id}/default.jpg`
							}
							alt=""
							layout="fill"
							objectFit={snippet.thumbnails.maxres ? "fill" : "cover"}
							objectPosition="center center"
							loading="eager"
							unoptimized
						/>
						<div className="recent-text">
							<span className="heading-r a">{snippet.title}</span>
							<span className="date-r">{dateFormat(snippet.date)}</span>
						</div>
					</div>
				</div>
			) : (
				<div onClick={() => onClick(handleClick)}>
					<a
					href={getVideoUrl(item.slug, pathname, urlParams)}
					onClick={(e) => {
						if (!isModalOpen) {
							e.preventDefault(); // Prevent redirect
							handleVideoClick(); // Open modal
						}
					}}
				>
					<div className="recent-ctn">
						{/* <img src={image} alt="" /> */}
						<Image
							//src={image}
							src={
								snippet.thumbnails.maxres?.url ||
								snippet.thumbnails.standard?.url ||
								snippet.thumbnails.high?.url ||
								snippet.thumbnails.medium?.url ||
								`https://i.ytimg.com/vi/${id}/default.jpg`
							}
							alt=""
							layout="fill"
							objectFit={snippet.thumbnails.maxres ? "fill" : "cover"}
							objectPosition="center center"
							loading="eager"
							unoptimized
						/>
						<div className="recent-text">
							<a className="heading-r">{snippet.title}</a>
							<span className="date-r">{dateFormat(snippet.publishedAt)}</span>
						</div>
					</div>
				</a>
				</div>
			)}
		</div>
	);
}
