import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/router";

export default function BookCard({
	book: {
		bookSlug = "/", //
		imageSrc = "",
		bookName = "",
		bookText = "",
	},
	isTab,
} = {}) {
	const router = useRouter();
	return (
		<div className="books-item pc-3 bc-2">
			<div className="books-image">
				{isTab ? (
					<Link href={`/books/${bookSlug}`}>
						<div className="a">
							<Image
								src={imageSrc}
								alt=""
								layout="fill"
								objectFit="cover"
								objectPosition="center center"
								loading="eager"
								unoptimized
							/>
							<div className="book-layer">
								<span>বিস্তারিত দেখুন</span>
							</div>
						</div>
					</Link>
				) : (
					<Link href={`/books/${bookSlug}`} legacyBehavior>
						<a>
							<Image
								src={imageSrc}
								alt=""
								layout="fill"
								objectFit="cover"
								objectPosition="center center"
								loading="eager"
								unoptimized
							/>
							<div className="book-layer">
								<span>বিস্তারিত দেখুন</span>
							</div>
						</a>
					</Link>
				)}
			</div>

			<div className="books-detail">
				{isTab ? (
					<Link href={`/books/${bookSlug}`}>
						<span className="books-name a">{bookName}</span>
					</Link>
				) : (
					<Link href={`/books/${bookSlug}`} legacyBehavior>
						<a className="books-name">{bookName}</a>
					</Link>
				)}
				{router.asPath !== "/" && <p className="books-text">{bookText}</p>}
			</div>
		</div>
	);
}
