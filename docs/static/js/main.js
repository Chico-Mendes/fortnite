const API_URL = "";
const ids = [3925413];
const docs = [];
let seasons = [];
init();

async function init() {
	// ids.forEach(async (id) => {
	//     const doc = await getDocument(`${API_URL}?id=${id}`);
	//     docs.push(doc);
	// });
	// const template = document.querySelector("template");
	// docs.push(template.content);

	// console.log(getSeasons());

	// test worker
	const response = await fetch(
		"https://fortnite-proxy.chico-mendes.workers.dev/",
	);
	const html = await response.text();
	console.log(html);
}

async function getDocument(url) {
	const response = await fetch(url);
	const html = await response.text();

	return new DOMParser().parseFromString(html, "text/html");
}

function getSeasons() {
	const div = docs[0].getElementById("sprites-season-filters");
	const season_divs = div.querySelectorAll("[data-sprite-season]");
	seasons = [...season_divs]
		.map((sd) => Number(sd.dataset.spriteSeason))
		.filter(Number.isFinite);

	return seasons;
}
