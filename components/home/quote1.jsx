import Image from "next/image";
import Link from "next/link";
import { constants, youtube } from "../../lib/config";
import { date, formatNumber } from "../../lib/format";

export default function Quote1() {
	return (
		<section className="h-sec h3-quote quote1 h-banner-2">
			{/* <section className="h-sec h3-quote h-some-lecs h-banner-2"> */}
			<div className="page-width">
				<div className="box h-banner-ctn">
					<div className="row row-r">
						<div className="col col-r s12 m6 l6">
							<div className="h3-quote-left">
								<h2>
									তাফসীরুল কুরআন এর দাওয়াতী কাজে আপনিও অংশগ্রহণ করতে পারেন।
								</h2>
								<Link href="/donation">
									<button className="btn-r">দান করুন</button>
								</Link>
							</div>
						</div>
						<div className="col col-r s12 m6 l6 h3-quote-right__wrap">
							<div className="h3-quote-right">
								<a
									href="https://drive.google.com/drive/folders/1QgDfUvw9DYtDwbuoOokBq5tMewuA5IR6?usp=drive_link"
									target="_blank">
									<Image
										src="/img/audio-dn.png"
										alt=""
										layout="fill"
										objectFit="contain"
										objectPosition="center center"
										loading="eager"
										unoptimized
									/>
								</a>
							</div>
							<a
								className="quote-right-text"
								href="https://drive.google.com/drive/folders/1QgDfUvw9DYtDwbuoOokBq5tMewuA5IR6?usp=drive_link"
								target="_blank">
								আমাদের অডিও সমূহ
							</a>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
