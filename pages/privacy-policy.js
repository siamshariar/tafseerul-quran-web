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

PrivacyPolicy.title = "Privacy Policy";

export default function PrivacyPolicy({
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
					title="Privacy Policy"
					description="তাফসীরুল কুরআন এ ওয়েব সাইটটি সম্পূর্ণরূপে বিশুদ্ধ ঈমান ও আমলের দাওয়াতী ওয়েবসাইট। আমাদের আক্বীদাহ আহলুস সুন্নাহ ওয়াল জামা‘আতের আক্বীদাহ। আমাদের মানহাজ সালাফে সালেহীনদের মানহাজ। আমাদের দাওয়াত শিরকমুক্ত, কুফরমুক্ত, নিফাক্বমুক্ত ও বিদ‘আতমুক্ত ঈমান ও আমলের উপর প্রতিষ্ঠিত। তাওহীদ ও সুন্নাত ভিত্তিক ঈমান ও আমল গড়ে তোলাই আমাদের লক্ষ্য।"
					url={`${server}/privacy-policy`}
					image={`${server}/img/id/default_share.jpg`}
					type="website"
				/>
				<section className="about-page-ctn">
					<div className="page-width">
						<div className="box">
							<div className="blog-area">
								<div className="about-top">
									<h1>Privacy Policy</h1>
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
												<h2>Privacy Policy</h2>
												<p>Last updated: June 01, 2023</p>
												<p>
													At AbdullahJahangir App, one of our main priorities is
													the privacy of our visitors. This Privacy Policy
													document contains types of information that is
													collected and recorded by AbdullahJahangir App.com and
													how we use it.
												</p>
												<p>
													If you have additional questions or require more
													information about our Privacy Policy, do not hesitate
													to contact us
												</p>
												<p>
													This Privacy Policy applies only to our online
													activities and is valid for visitors to our website
													with regards to the information that they shared
													and/or collect in AbdullahJahangir App.com. This
													policy is not applicable to any information collected
													offline or via channels other than this website.
												</p>
												<h2 style={{ fontSize: `20px`, marginTop: `20px` }}>
													Information Collection
												</h2>
												<p>
													We do not collect any personal data. This is pure
													content app.
												</p>
												<h2>Third Party Privacy Policies</h2>
												<p>
													AbdullahJahangir App Privacy Policy does not apply to
													other advertisers or websites. Thus, we are advising
													you to consult the respective Privacy Policies of
													these third-party ad servers for more detailed
													information. It may include their practices and
													instructions about how to opt-out of certain options.
												</p>
												<h2 style={{ fontSize: `20px`, marginTop: `20px` }}>
													Children’s Privacy
												</h2>
												Children’s can use this app.
												<h2 style={{ fontSize: `20px`, marginTop: `20px` }}>
													Changes to This Privacy Policy
												</h2>
												<p>
													We may update our Privacy Policy from time to time.
													Thus, you are advised to review this page periodically
													for any changes. We will notify you of any changes by
													posting the new Privacy Policy on this page.
												</p>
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
