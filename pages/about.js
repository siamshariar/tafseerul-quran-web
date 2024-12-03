import { server } from "../lib/config";
// import Image from "next/image";
import Layout from "../components/layout";
import Meta from "../components/meta";
import {
	getDiscussionPlaylists,
	getScholarsPlaylists,
	getShortVdoPlaylists,
	getTafseerPlaylists,
} from "../lib/fetch";

About.title = "আমাদের পরিচিতি";

export default function About({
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
					title="আমাদের পরিচিতি"
					description="তাফসীরুল কুরআন এ ওয়েব সাইটটি সম্পূর্ণরূপে বিশুদ্ধ ঈমান ও আমলের দাওয়াতী ওয়েবসাইট। আমাদের আক্বীদাহ আহলুস সুন্নাহ ওয়াল জামা‘আতের আক্বীদাহ। আমাদের মানহাজ সালাফে সালেহীনদের মানহাজ। আমাদের দাওয়াত শিরকমুক্ত, কুফরমুক্ত, নিফাক্বমুক্ত ও বিদ‘আতমুক্ত ঈমান ও আমলের উপর প্রতিষ্ঠিত। তাওহীদ ও সুন্নাত ভিত্তিক ঈমান ও আমল গড়ে তোলাই আমাদের লক্ষ্য।"
					url={`${server}/about`}
					image={`${server}/img/id/default_share.jpg`}
					type="website"
				/>
				<section className="about-page-ctn">
					<div className="page-width">
						<div className="box">
							<div className="blog-area">
								<div className="about-top">
									<h1>আমাদের পরিচিতি</h1>
								</div>

								{/*<div className="about-banner">*/}
								{/*	<Image*/}
								{/*		src="/img/bg/about-abdullah-jahangir.png"*/}
								{/*		alt=""*/}
								{/*		layout="fill"*/}
								{/*		objectFit="cover"*/}
								{/*		objectPosition="center center"*/}
								{/*		loading="eager"*/}
								{/*		unoptimized*/}
								{/*	/>*/}
								{/*</div>*/}

								<div className="row">
									<div className="col s12 m12 l12">
										<div className="about-left">
											<h2 className="title-r about-title">তাফসীরুল কুরআন</h2>
											<div className="about-text">
												<p>
													তাফসীরুল কুরআন এ ওয়েব সাইটটি সম্পূর্ণরূপে বিশুদ্ধ ঈমান
													ও আমলের দাওয়াতী ওয়েবসাইট। আমাদের আক্বীদাহ আহলুস
													সুন্নাহ ওয়াল জামা‘আতের আক্বীদাহ। আমাদের মানহাজ সালাফে
													সালেহীনদের মানহাজ। আমাদের দাওয়াত শিরকমুক্ত, কুফরমুক্ত,
													নিফাক্বমুক্ত ও বিদ‘আতমুক্ত ঈমান ও আমলের উপর
													প্রতিষ্ঠিত। তাওহীদ ও সুন্নাত ভিত্তিক ঈমান ও আমল গড়ে
													তোলাই আমাদের লক্ষ্য।
												</p>
											</div>

											<div className="about-text">
												<p>
													আমরা আহলুস সুন্নাহ ওয়াল জামা‘আতের আক্বীদাহর উপর লিখিত
													তাফসীর গ্রন্থসমূহ থেকে আল-কুরআনুল কারীমের সূরা সমূহের
													তাফসীর করে থাকি। ঈমান ও আমলকে বিশুদ্ধ করার জন্য
													বিভিন্ন বিষয় ভিত্তিক আলোচনা করে থাকি। জুমু‘আর খুতবা
													সমূহে ব্যক্তিগত, পারিবারিক, সামাজিক, অর্থনৈতিক ও
													ধর্মীয় বিভিন্ন বিষয়ে আল-কুরআন ও সহীহ হাদীসের আলোকে
													বিভিন্ন আলোচনা তুলে ধরার চেষ্টা করি। বাংলাদেশের
													বিভিন্ন অঞ্চলে কুরআন ও সুন্নাহ ভিত্তিক মাহফিল ও
													প্রশ্নোত্তর করে থাকি। ইসলামের বিভিন্ন বিষয়ে বই প্রকাশ
													করি। এটি সম্পূর্ণরূপে একটি অরাজনৈতিক ওয়েবসাইট। আমরা
													মহান আল্লাহর তাওহীদ ও রাসূল সাল্লাল্লাহু আলাইহি ওয়া
													সাল্লামের সুন্নাতের পক্ষে এবং শিরক ও বিদ‘আতের বিপক্ষে।
													আমাদের দাওয়াতী কার্যক্রম সরাসরি ড. ইমাম হোসাইন
													(হাফিজাহুল্লাহ) এর তত্ত্বাবধানে পরিচালিত হয়। আল্লাহ
													তায়ালা আমাদের এ দাওয়াতী কাজকে কবুল করুন। আমীন, ইয়া
													রাব্বাল আলামীন।
												</p>
											</div>

											<h2 className="title-r about-title">
												শাইখ ড. মোহাম্মাদ ইমাম হোসাইন
											</h2>
											<div className="about-text">
												<ul>
													<li>পিএইচডি, ইসলামী বিশ্ববিদ্যালয়, কুষ্টিয়া। </li>
													<li>সহকারী অধ্যাপক, জাতীয় বিশবিদ্যালয়, গাজীপুর।</li>
													<li>
														খতিব, নদ্দা সরকারবাড়ী মসজিদ ও উত্তরা বায়তুন নূর
														জামে মসজিদ।
													</li>
													<li>ঢাকা, বাংলাদেশ। </li>
												</ul>
											</div>
										</div>
									</div>

									{/*<div className="col s12 m12 l6">*/}
									{/*	<div className="about-right">*/}
									{/*		<h2 className="title-r about-title"> শিক্ষা জীবন</h2>*/}

									{/*		/!* <div className="about-card"> *!/*/}
									{/*		<p>*/}
									{/*			তিনি ১৯৬৮ সালে ঝিনাইদহ আলিয়া মাদরাসায় ভর্তি হন। সেখান থেকে*/}
									{/*			১৯৭৩ সালে দাখিল, ১৯৭৫ সালে আলিম এবং ১৯৭৭ সালে ফাযিল পাশ*/}
									{/*			করেন। তারপর তিনি উচ্চশিক্ষার স্বপ্ন নিয়ে ‘মাদরাসা-ই-আলিয়া,*/}
									{/*			ঢাকা’-তে (কামিল: হাদীস বিভাগ) ১৯৭৭-৭৯ শিক্ষাবর্ষে ভর্তি হন*/}
									{/*			এবং উক্ত বিভাগ থেকে মাদ্রাসা বোর্ডে ৮ম স্থান অধিকার করে*/}
									{/*			সুনামের সাথে কামিল পাশ করেন। ১৯৮১ সালে স্কলারশিপ অর্জন করে*/}
									{/*			সৌদি আরবের রাজধানী রিয়াদে অবস্থিত ইমাম মুহাম্মদ বিন সউদ*/}
									{/*			ইসলামি বিশ্ববিদ্যালয়ে পড়ার সুযোগ লাভ করেন। উক্ত*/}
									{/*			বিশ্ববিদ্যালয়ে তাঁর লিসান্স শেষ হয় ১৯৮৬ সালে, মাস্টার্স*/}
									{/*			সমাপ্ত হয় ১৯৯২ সালে। ১৯৯৮ সালে তিনি পিএইচডি ডিগ্রি লাভ*/}
									{/*			করেন।*/}
									{/*		</p>*/}
									{/*		/!* </div> *!/*/}

									{/*		/!*<h2 className="title-r about-title">গবেষণা</h2>*!/*/}
									{/*		/!*<div className="about-card">*!/*/}
									{/*		/!*	<p>আপনি যদি আপনার প্রশ্ন বা সমস্যার উত্তর না পেয়ে থাকেন, তবে অনুগ্রহ করে নিচের ফর্ম ব্যবহার করে আমাদের সাথে যোগাযোগ করুন এবং যত তাড়াতাড়ি সম্ভব আমরা আপনার সাথে যোগাযোগ করবো।</p>*!/*/}
									{/*		/!*</div>*!/*/}
									{/*	</div>*/}
									{/*</div>*/}
								</div>
								{/*<div className="blog-detail follow">*/}
								{/*	<div className="about-detail-follow-title">ফলো করুন</div>*/}

								{/*	<div className="about-detail-follow">*/}
								{/*		<p>*/}
								{/*			<a*/}
								{/*				href="https://www.facebook.com/Assunnahtrust"*/}
								{/*				target="_blank">*/}
								{/*				<i className="facebook fab fa-facebook-f"></i>*/}
								{/*				<span>Facebook</span>*/}
								{/*			</a>*/}
								{/*		</p>*/}
								{/*		<p>*/}
								{/*			<a*/}
								{/*				href="https://www.youtube.com/sunnahtrust"*/}
								{/*				target="_blank">*/}
								{/*				<i className="youtube fab fa-youtube"></i>*/}
								{/*				<span>Youtube</span>*/}
								{/*			</a>*/}
								{/*		</p>*/}
								{/*	</div>*/}
								{/*</div>*/}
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
