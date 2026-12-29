export default {
	async fetch(request: Request): Promise<Response> {
		return new Response("Fortnite proxy is working!", {
			headers: {
				"Content-Type": "text/plain",
			},
		});
	},
};
