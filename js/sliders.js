import "./libs/splide.min.js"

(function () {
	Splide.defaults = {
		pagination: false,
		arrows: false,
	}

	function createSwiper(swiperSelector, options) {
		const hasSwiper = !!document.querySelector(swiperSelector);
		if (hasSwiper) {
			let splide = new Splide(swiperSelector, options);
			splide.mount();

			return splide;
		}
	}

	createSwiper("#splide_main", {
		pagination: true,
		perPage: 1,
		type: "fade",
		autoplay: true,
	})

	createSwiper("#splide_popular-programs", {
		padding: "calc((100vw - 100%) / 2)",
		perPage: 5,
		drag: false,
		gap: 10,

		breakpoints: {
			1023: {
				drag: true,
				omitEnd: true,
				focus: 0,
				fixedWidth: 285,
				gap: 8,
			}
		}
	})

	createSwiper("#splide_study-place", {
		padding: "calc((100vw - 100%) / 2)",
		perPage: 3,
		drag: false,
		gap: 16,

		breakpoints: {
			1023: {
				fixedWidth: 314,
				drag: true,
				omitEnd: true,
				focus: 0,
			}
		}
	})

	createSwiper("#splide_development-steps", {
		padding: "calc((100vw - 100%) / 2)",
		gap: 16,
		fixedWidth: 285,
		omitEnd: true,
		focus: 0,

		breakpoints: {
			767: {
				gap: 8,
			}
		}
	})

	createSwiper("#splide_cases", {
		gap: 16,
		perPage: 2,
		omitEnd: true,
		focus: 0,
		arrows: true,

		breakpoints: {
			1023: {
				padding: "calc((100vw - 100%) / 2)",
			},
			767: {
				gap: 8,
				fixedWidth: 285,
			}
		}
	})

	createSwiper("#splide_professors", {
		gap: 16,
		omitEnd: true,
		fixedWidth: 248,
		focus: 0,
		arrows: true,

		breakpoints: {
			1023: {
				padding: "calc((100vw - 100%) / 2)",
			},
			767: {
				fixedWidth: 285,
				gap: 8,
			}
		}
	})

	createSwiper("#splide_experts", {
		padding: "calc((100vw - 100%) / 2)",
		gap: 16,
		perPage: 3,

		breakpoints: {
			1023: {
				focus: 0,
				omitEnd: true,
				fixedWidth: 285,
			},
			767: {
				gap: 8,
			},
		}
	})

	createSwiper("#splide_comments", {
		gap: 16,
		perPage: 2,
		arrows: true,

		breakpoints: {
			1023: {
				padding: "calc((100vw - 100%) / 2)",
				focus: 0,
				omitEnd: true,
			},
			767: {
				fixedWidth: 285,
			},
		}
	})
}())
