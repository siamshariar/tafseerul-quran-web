import { server } from "../../lib/config";
import {
	getBooks,
	getAllPlaylists2,
	getDiscussionPlaylists,
	getScholarsPlaylists,
	getShortVdoPlaylists,
	getTafseerPlaylists,
} from "../../lib/fetch";
import Layout from "../../components/layout";
import Meta from "../../components/meta";
import BookCard from "../../components/card/book2";

BookList.title = "বই সমূহ";

export default function BookList({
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
}) {
	return (
		<>
			<Layout>
				<Meta
					title="বই সমূহ"
					description="তাফসীরুল কুরআন এ ওয়েব সাইটটি সম্পূর্ণরূপে বিশুদ্ধ ঈমান ও আমলের দাওয়াতী ওয়েবসাইট। আমাদের আক্বীদাহ আহলুস সুন্নাহ ওয়াল জামা‘আতের আক্বীদাহ। আমাদের মানহাজ সালাফে সালেহীনদের মানহাজ। আমাদের দাওয়াত শিরকমুক্ত, কুফরমুক্ত, নিফাক্বমুক্ত ও বিদ‘আতমুক্ত ঈমান ও আমলের উপর প্রতিষ্ঠিত। তাওহীদ ও সুন্নাত ভিত্তিক ঈমান ও আমল গড়ে তোলাই আমাদের লক্ষ্য।"
					url={`${server}/books`}
					image={`${server}/img/id/default_share.jpg`}
					type="website"
				/>

				<section className="cat-page-top">
					<div className="page-width">
						<div className="box">
							<h1>বই সমূহ</h1>
						</div>
					</div>
				</section>

				<section className="cat-page-books">
					<div className="page-width">
						<div className="box">
							<div className="row row-r">
								{books &&
									books.length &&
									books.map((book) => (
										<div className="col col-r s6 m4 l2 xl2" key={book.id}>
											<BookCard book={book} />
										</div>
									))}
							</div>
							{/*<p style={{ marginBottom: "30px" }}>*/}
							{/*  আরও দেখুন:{" "}*/}
							{/*  <a*/}
							{/*    href="https://islamhouse.com/bn/author/25506/books/showall/1"*/}
							{/*    target="_blank"*/}
							{/*  >*/}
							{/*    https://islamhouse.com/bn/author/25506/books/showall/1*/}
							{/*  </a>*/}
							{/*</p>*/}
						</div>
					</div>
				</section>
			</Layout>
		</>
	);
}

export async function getStaticProps(context) {
	//const res = await fetch(`${server}/api/books/listpage`)
	//const books = await res.json()

	const books = await getBooks();
	// const playlists = await getAllPlaylists2();

	const tafseerPlaylists = await getTafseerPlaylists();
	const discussionPlaylists = await getDiscussionPlaylists();
	const shortVdoPlaylists = await getShortVdoPlaylists();
	const scholarsPlaylists = await getScholarsPlaylists();

	return {
		props: {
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
		},
	};
}
