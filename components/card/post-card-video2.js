import { server, youtube } from "../../lib/config";
import Link from "next/link";
import Image from "next/image";
import { date, formatNumber } from "../../lib/format";

export default function PostCardVideo2({ isTab, baseUrl, item }) {
	const id = item.resourceId.videoId;
	const image =
		typeof item.thumbnails.high !== "undefined" ? item.thumbnails.high.url : "";
	const title = item.title;
	const publishedAt = date(item.publishedAt);

	return (
		<div className="card card-r pc-video">
			<div className="card-image">
				{/*TODO: Consider prefetch*/}
				{isTab ? (
					<Link
						href={
							baseUrl
								? `${baseUrl}/${id}`
								: `/lectures/watch/${youtube.uploadPlaylistID}/${id}`
						}
						passHref>
						<div className="image-r a">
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
					</Link>
				) : (
					<Link
						href={
							baseUrl
								? `${baseUrl}/${id}`
								: `/lectures/watch/${youtube.uploadPlaylistID}/${id}`
						}>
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
					</Link>
				)}
			</div>

			<div className="card-content">
				{isTab ? (
					<Link
						href={
							baseUrl
								? `${baseUrl}/${id}`
								: `/lectures/watch/${youtube.uploadPlaylistID}/${id}`
						}
						passHref>
						<span className="heading-r a">{title}</span>
					</Link>
				) : (
					<Link
						href={
							baseUrl
								? `${baseUrl}/${id}`
								: `/lectures/watch/${youtube.uploadPlaylistID}/${id}`
						}>
						<a className="heading-r">{title}</a>
					</Link>
				)}

				<div className="data-line">
					{/* <span className="view-r">{formatNumber(viewCount)} views</span> */}
					<span className="date-r">{publishedAt}</span>
				</div>
			</div>
		</div>
	);
}
