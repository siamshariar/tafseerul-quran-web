import Link from "next/link";
import { youtube } from "../lib/config";
import Image from "next/image";

export default function Footer() {
	return (
		<footer className="footer">
			<div className="footer-ctn top">
				<div className="page-width">
					<div className="box">
						<div className="foot-col-1">
							<Link href="/" legacyBehavior>
								<a className="footer-logo">
									<div
										style={{display: "inline-block", maxWidth: "100%", overflow: "hidden", position: "relative", boxSizing: "border-box", margin: 0, }}
									>
										<div
											style={{boxSizing: "border-box", display: "block", maxWidth: "100%",}}
										>
											<Image
												alt=""
												aria-hidden="true"
												role="presentation"
												width={200}
												height={174}
												src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjIxIiBoZWlnaHQ9IjE3NCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB2ZXJzaW9uPSIxLjEiLz4="
												style={{
												maxWidth: "100%",
												display: "block",
												margin: 0,
												border: "none",
												padding: 0,
												}}
											/>
										</div>
										<Image
											src="/img/Tafseerul-Quran-Logo.png"
											alt=""
											width={221}
											height={174}
											style={{
											visibility: "inherit",
											position: "absolute",
											inset: 0,
											boxSizing: "border-box",
											padding: 0,
											border: "none",
											margin: "auto",
											display: "block",
											width: 0,
											height: 0,
											minWidth: "100%",
											maxWidth: "100%",
											minHeight: "100%",
											maxHeight: "100%",
											objectFit: "cover",
											objectPosition: "left center",
										}}
										loading="eager"
										unoptimized
										/>
									</div>
								</a>
							</Link>
						</div>
						<div className="foot-col-2">
							<h3 className="title-s">আমাদের সম্পর্কে</h3>
							<p>
								তাফসীরুল কুরআন এ ওয়েব সাইটটি সম্পূর্ণরূপে বিশুদ্ধ ঈমান ও আমলের
								দাওয়াতী ওয়েবসাইট। আমাদের আক্বীদাহ আহলুস সুন্নাহ ওয়াল জামা‘আতের
								আক্বীদাহ। আমাদের মানহাজ সালাফে সালেহীনদের মানহাজ। আমাদের দাওয়াত
								শিরকমুক্ত, কুফরমুক্ত, নিফাক্বমুক্ত ও বিদ‘আতমুক্ত ঈমান ও আমলের
								উপর প্রতিষ্ঠিত। তাওহীদ ও সুন্নাত ভিত্তিক ঈমান ও আমল গড়ে তোলাই
								আমাদের লক্ষ্য।
							</p>
							<div>
								আমাদের সাথে যোগাযোগ করুন:{" "}
								<a className="link-r" href="mailto:contact@tafseerulquran.com">
									contact@tafseerulquran.com
								</a>
							</div>
						</div>

						<div className="foot-col-3">
							<h3 className="title-s">সামাজিক যোগাযোগ</h3>
							<div className="foot-link">
								<a
									className="link-r"
									href="https://www.facebook.com/NSBJMosque/"
									target="_blank">
									<i className="facebook fab fa-facebook-f"></i>ফেইসবুক
								</a>
								<a
									className="link-r"
									href="https://www.youtube.com/channel/UC3kG-1vBavgcATRxs0XRFQw"
									target="_blank">
									<i className="youtube fab fa-youtube"></i>ইউটিউব
								</a>
							</div>
						</div>
					</div>
				</div>
			</div>

			<div className="footer-ctn bottom">
				<div className="page-width">
					<div className="box">
						<p className="footer-copyright">&copy; ২০২৩, সর্বস্বত্ব সংরক্ষিত</p>
						<p className="footer-powered-by">
							Powered By -{" "}
							<a
								className="link-r"
								href="https://deeniinfotech.com"
								target="_blank">
								Deeni Info Tech
							</a>
						</p>
					</div>
				</div>
			</div>
		</footer>
	);
}
