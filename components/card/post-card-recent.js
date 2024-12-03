import { server, youtube } from "../../lib/config";
import { date as dateFormat } from "../../lib/format";
import Link from "next/link";
import Image from "next/image";

export default function PostCardRecent({ snippet, isTab, smallCard } = {}) {
	// console.log(thumbnails);
	return (
		<div className="recent-item">
			{isTab ? (
				<Link
					href={`/lectures/watch/${youtube.uploadPlaylistID}/${snippet.resourceId.videoId}`}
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
				</Link>
			) : (
				<Link
					href={`/lectures/watch/${youtube.uploadPlaylistID}/${snippet.resourceId.videoId}}`}>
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
				</Link>
			)}
		</div>
	);
}
