import { server } from "../lib/config";
import Layout from "../components/layout";
import Meta from "../components/meta";
import {
	getDiscussionPlaylists,
	getScholarsPlaylists,
	getShortVdoPlaylists,
	getTafseerPlaylists,
} from "../lib/fetch";

Donation.title = "দান করুন";

export default function Donation({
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
					title="আমাদের দান করুন"
					description="তাফসীরুল কুরআন এ ওয়েব সাইটটি সম্পূর্ণরূপে বিশুদ্ধ ঈমান ও আমলের দাওয়াতী ওয়েবসাইট। আমাদের আক্বীদাহ আহলুস সুন্নাহ ওয়াল জামা‘আতের আক্বীদাহ। আমাদের মানহাজ সালাফে সালেহীনদের মানহাজ। আমাদের দাওয়াত শিরকমুক্ত, কুফরমুক্ত, নিফাক্বমুক্ত ও বিদ‘আতমুক্ত ঈমান ও আমলের উপর প্রতিষ্ঠিত। তাওহীদ ও সুন্নাত ভিত্তিক ঈমান ও আমল গড়ে তোলাই আমাদের লক্ষ্য।"
					url={`${server}/donation`}
					image={`${server}/img/id/default_share.jpg`}
					type="website"
				/>
				<section className="about-page-ctn donation">
					<div className="page-width">
						<div className="box">
							<div className="blog-area">
								<div className="about-top">
									<h1>দান করুন</h1>
								</div>

								<div className="row">
									<div className="col s12 m12 l12">
										<div className="about-left">
											<div className="about-text">
												<p>
													দানের মাধ্যমে দাওয়াতী কাজে আপনিও অংশগ্রহণ করতে পারেন।
												</p>
												<h2 className="title-r about-title">মোবাইল ব্যাংকিং</h2>
												<p>বিকাশঃ 01977542452</p>
												<h2 className="title-r about-title">ব্যাংক</h2>
												<p>
													EXIM BANK <br />
													A/C Name: Abdul Gaffer Romel <br />
													A/C Number: 02912100214596 <br />
												</p>
											</div>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>
				</section>
			</Layout>
		</>
	);
}

export async function getStaticProps() {
	const tafseerPlaylists = await getTafseerPlaylists();
	const discussionPlaylists = await getDiscussionPlaylists();
	const shortVdoPlaylists = await getShortVdoPlaylists();
	const scholarsPlaylists = await getScholarsPlaylists();

	return {
		props: {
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
