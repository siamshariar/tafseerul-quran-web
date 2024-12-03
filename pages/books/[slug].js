import { server } from "../../lib/config";
import parse from "html-react-parser";
import {
	getBooks,
	getBookDetails,
	getRelatedBooks,
	getAllPlaylists2,
	getDiscussionPlaylists,
	getScholarsPlaylists,
	getShortVdoPlaylists,
	getTafseerPlaylists,
} from "../../lib/fetch";
import Image from "next/image";
import Layout from "../../components/layout";
import Meta from "../../components/meta";
import Share from "../../components/share";
import MenuBookIcon from "@mui/icons-material/MenuBook";

BookDetail.title = "বই সমূহ";

export default function BookDetail({
	detail,
	books,
	playlists,
	tafseerPlaylists,
	discussionPlaylists,
	shortVdoPlaylists,
	scholarsPlaylists,
	tafseerPlaylistsTitle,
	discussionPlaylistsTitle,
	shortVdoPlaylistsTitle,
	scholarsPlaylistsTitle,
	isTab,
}) {
	const goToLink = (link) => {
		window.open(link, "_blank");
	};

	return (
		<>
			<Layout>
				<Meta
					title={detail.bookName}
					description="তাফসীরুল কুরআন এ ওয়েব সাইটটি সম্পূর্ণরূপে বিশুদ্ধ ঈমান ও আমলের দাওয়াতী ওয়েবসাইট। আমাদের আক্বীদাহ আহলুস সুন্নাহ ওয়াল জামা‘আতের আক্বীদাহ। আমাদের মানহাজ সালাফে সালেহীনদের মানহাজ। আমাদের দাওয়াত শিরকমুক্ত, কুফরমুক্ত, নিফাক্বমুক্ত ও বিদ‘আতমুক্ত ঈমান ও আমলের উপর প্রতিষ্ঠিত। তাওহীদ ও সুন্নাত ভিত্তিক ঈমান ও আমল গড়ে তোলাই আমাদের লক্ষ্য।"
					url={`${server}/books/${detail.bookSlug}`}
					image={server + detail.imageSrc}
					type="article"
				/>

				<section className="blog-detail-ctn">
					<div className="page-width">
						<div className="box">
							<div className="blog-area">
								<div className="blog-detail book-detail">
									<div className="row margin-bottom-0">
										<div className="col s12 l5">
											<div className="book-detail-left-wrapper">
												<div className="book-detail-left">
													<div className="book-detail-left-inner">
														<Image
															src={detail.imageSrc}
															alt=""
															layout="fill"
															objectFit="cover"
															objectPosition="center center"
															loading="eager"
															unoptimized
														/>
													</div>
												</div>
											</div>
										</div>

										<div className="col s12 l7">
											<div className="book-detail-right">
												<h2 className="book-title">{detail.bookName}</h2>

												{/*<div className="book-writer-area">*/}
												{/*	<p>লেখক: <i>{detail.writer}</i></p>*/}
												{/*	/!*<p>অনুবাদ: <i>{detail.translator}</i></p>*!/*/}
												{/*	/!*<p>সম্পাদনা: <i>{detail.editor}</i></p>*!/*/}
												{/*</div>*/}

												<div className="book-action">
													<div className="book-btn">
														{detail.link != "" && (
															<a
																className="btn-r read-more"
																target="_blank"
																href={`${detail.link}`}>
																<MenuBookIcon />
																<span>পড়ুন</span>
															</a>
														)}

														{detail.purchaseLink != "" && isTab ? (
															<div
																className="btn-r read-more a"
																onClick={() => goToLink(detail.purchaseLink)}>
																<MenuBookIcon />
																<span>ক্রয় করতে</span>
															</div>
														) : (
															<a
																className="btn-r read-more"
																target="_blank"
																href={`${detail.purchaseLink}`}>
																<MenuBookIcon />
																<span>ক্রয় করতে</span>
															</a>
														)}

														{detail.pdf != "" && (
															<a
																className="btn-r read-more"
																target="_blank"
																href={`${server}/pdf-viewer/web/viewer.html?file=${detail.pdf}`}>
																<MenuBookIcon />
																<span>পড়ুন</span>
															</a>
														)}

														{detail.link == "" &&
															detail.purchaseLink == "" &&
															detail.pdf == "" && (
																<span className="no-link">
																	{detail.linkNotAvailableText}...
																</span>
															)}
													</div>

													<div className="blog-share book-share">
														<Share
															urlWeb={`books/${detail.bookSlug}`}
															urlMobile={detail.bookSlug}
															title={detail.bookName}
														/>
													</div>
												</div>

												<div className="book-detail-desc">
													{parse(detail.bookDesc)}
												</div>
											</div>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>
				</section>

				{/*<section className="blog-page-related">*/}
				{/*	<div className="page-width">*/}
				{/*		<div className="box">*/}
				{/*			<h1 className="title-r">*/}
				{/*				<span>সম্পর্কিত পোস্ট</span>*/}
				{/*			</h1>*/}

				{/*			<div className="row row-r">*/}
				{/*			{*/}
				{/*				books && books.length && books.map(books =>*/}
				{/*					<div className="col col-r s12 l6 xl4" key={books.id}>*/}
				{/*						<BookCard books={books} />*/}
				{/*					</div>*/}
				{/*				)*/}
				{/*			}*/}
				{/*			</div>*/}
				{/*		</div>*/}
				{/*	</div>*/}
				{/*</section>*/}
			</Layout>
		</>
	);
}

export async function getStaticProps({ params }) {
	//const resRelated = await fetch(`${server}/api/books/related`)
	//const books = await resRelated.json()

	const slug = params.slug;
	const detail = await getBookDetails(slug);
	const books = await getRelatedBooks();
	// const playlists = await getAllPlaylists2();

	const tafseerPlaylists = await getTafseerPlaylists();
	const discussionPlaylists = await getDiscussionPlaylists();
	const shortVdoPlaylists = await getShortVdoPlaylists();
	const scholarsPlaylists = await getScholarsPlaylists();

	return {
		props: {
			detail,
			books,
			// playlists: playlists.playlists,
			tafseerPlaylists: tafseerPlaylists.playlists,
			discussionPlaylists: discussionPlaylists.playlists,
			shortVdoPlaylists: shortVdoPlaylists.playlists,
			scholarsPlaylists: scholarsPlaylists.playlists,
			tafseerPlaylistsTitle: tafseerPlaylists.playlistsTitle,
			discussionPlaylistsTitle: discussionPlaylists.playlistsTitle,
			shortVdoPlaylistsTitle: shortVdoPlaylists.playlistsTitle,
			scholarsPlaylistsTitle: scholarsPlaylists.playlistsTitle,
			prev_page: "/books",
		},
	};
}

export async function getStaticPaths() {
	//const res = await fetch(`${server}/api/books/listpage`)
	//const books = await res.json()

	const books = await getBooks();

	const paths = books.map((book) => ({
		params: { slug: book.bookSlug },
	}));

	return {
		paths,
		fallback: false,
	};
}
