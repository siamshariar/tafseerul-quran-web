import Link from "next/link";
import BookCard from "../card/book2";

export default function HomeBooks({ books, isSmScr, isTab }) {
	return (
		<section className="h-sec h-books">
			<div className="page-width">
				<div className="box">
					<h1 className="title-r">
						{/* <span>বই সমূহ</span> */}
						{/* <Link href="/books"> */}
						<span className="title">বই সমূহ</span>
						{/* </Link> */}
						{isTab ? (
							<Link href="/books">
								<span className="a see-more">আরও দেখুন</span>
							</Link>
						) : (
							<Link href="/books" legacyBehavior>
								<a className="see-more">আরও দেখুন</a>
							</Link>
						)}
					</h1>

					<div className="row row-r">
						{books.map((book, i) => (
							<div className="col col-r s6 m4 l2 xl2 hoverable-card" key={i}>
								<BookCard book={book} isTab={isTab} />
							</div>
						))}
					</div>
				</div>
			</div>
		</section>
		
	);
}
