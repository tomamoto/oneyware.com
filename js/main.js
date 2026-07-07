// Reveal-on-scroll
const observer = new IntersectionObserver(
	(entries) => {
		for (const entry of entries) {
			if (entry.isIntersecting) {
				entry.target.classList.add("is-visible");
				observer.unobserve(entry.target);
			}
		}
	},
	{ threshold: 0.15 }
);

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

// Trailer facade — swap thumbnail for the real YouTube embed on click
const trailer = document.getElementById("trailer");
if (trailer) {
	trailer.querySelector(".trailer-facade").addEventListener("click", () => {
		const iframe = document.createElement("iframe");
		iframe.src = `https://www.youtube-nocookie.com/embed/${trailer.dataset.videoId}?autoplay=1`;
		iframe.title = "Bowlbo trailer";
		iframe.allow = "autoplay; encrypted-media; picture-in-picture";
		iframe.allowFullscreen = true;
		trailer.replaceChildren(iframe);
	});
}
