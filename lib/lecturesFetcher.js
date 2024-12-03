import { getYoutubeVideoListByUrl } from "../lib/fetch";
import { constants } from "./config";

export default async function (...args) {
	const videosData = await getYoutubeVideoListByUrl(args);
	return videosData;
}
