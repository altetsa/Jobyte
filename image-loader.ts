// image-loader.ts - Custom image loader for Cloudflare Images
export default function cloudflareImageLoader({
	src,
	width,
	quality,
}: {
	src: string;
	width: number;
	quality?: number;
}): string {
	const params = [`w=${width}`];
	if (quality) params.push(`q=${quality}`);
	const paramsString = params.join(",");
	return `${src}?${paramsString}`;
}