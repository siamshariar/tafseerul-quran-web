import { server, youtube } from "../../lib/config";
import Link from "next/link";
import { useState, useEffect } from "react";
import Image from "next/image";
import { date, formatNumber } from "../../lib/format";
import { generateVParam } from "../../pages/lectures/[pid]";



export default function PostCardVideo2({ isTab, baseUrl, videoId, statistics, onClick, item }) {
	const id = item.resourceId.videoId;
	const image =
		typeof item.thumbnails.high !== "undefined" ? item.thumbnails.high.url : "";
	const title = item.title;
	const publishedAt = date(item.publishedAt);
	const [pathname, setPathname] = useState("");
	const [urlParams, setUrlParams] = useState(null);
	const [modalTitle, setModalTitle] = useState("");
	const [isModalOpen, setIsModalOpen] = useState(false);


	useEffect(() => {
		if (typeof window !== "undefined") {
			const generatedPathname = `/lectures/UU3kG-1vBavgcATRxs0XRFQw?v=${generateVParam(id, title)}`;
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
			<div className="card card-r pc-video">
				<a
						href={getVideoUrl(item.slug, pathname, urlParams)}
						onClick={(e) => {
							if (!isModalOpen) {
								e.preventDefault(); // Prevent redirect
								handleVideoClick(); // Open modal
							}
						}}
					>
				<div className="card-image">
					{/*TODO: Consider prefetch*/}
					{isTab ? (
						
						<div onClick={() => onClick(handleClick)}>
							
							<div className="image-r">
								
									<Image
										src={
											image
												? `https://i.ytimg.com/vi/${id}/mqdefault.jpg`
												: `${server}/img/post/youtube-default.jpg`
										}
										alt=""
										layout="fill"
										objectFit="cover"
										objectPosition="center center"
										loading="eager"
										unoptimized
									/>
								
								</div>
								
							</div>
						
					) : (
						<div onClick={() => onClick(handleClick)}>
							<a className="image-r">
								<Image
									src={
										image
											? `https://i.ytimg.com/vi/${id}/mqdefault.jpg`
											: `${server}/img/post/youtube-default.jpg`
									}
									alt=""
									layout="fill"
									objectFit="cover"
									objectPosition="center center"
									loading="eager"
									unoptimized
								/>
								{/* <div className="data-line">
									<span className="view-r">{formatNumber(viewCount)} views</span>
									<span className="date-r">{publishedAt}</span>
								</div> */}
							</a>
						</div>
					)}
				</div>
				</a>
				<div className="card-content">
					{isTab ? (
						<div
						onClick={() => onClick(handleClick)}>
							<span className="heading-r a">{title}</span>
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
								className="heading-r"
							>
								{title}
							</a>
						</div>
					)}
	
					<div className="data-line">
						{/* <span className="view-r">{formatNumber(viewCount)} views</span> */}
						<span className="date-r">{publishedAt}</span>
					</div>
					
				</div>
				
			</div>
		);
}
