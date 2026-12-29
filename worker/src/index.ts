export default {
	async fetch(request: Request): Promise<Response> {
		const url = new URL(request.url);

		// Only allow requests to the root endpoint
		if (url.pathname !== "/") {
			return new Response("Not found", { status: 404 });
		}

		try {
			const response = await fetch("https://fortnite.gg/sprites", {
				headers: {
					"User-Agent": "Mozilla/5.0",
				},
			});

			const html = await response.text();

			return new Response(html, {
				status: response.status,
				headers: {
					"Content-Type": "text/html; charset=utf-8",
					"Access-Control-Allow-Origin": "*",
				},
			});
		} catch (error) {
			return new Response("Failed to fetch fortnite.gg", {
				status: 502,
			});
		}
	},
};
