async function loadModules() {
	import("./header.js")

	function has(selector) {
		return !!document.querySelector(selector)
	}

	if (has(".splide")) {
		import("./sliders.js")
	}

	if (has(".component_select")) {
		import("./select.js")
	}

	if (has(".filter-trigger")) {
		import("./filters.js")
	}
}

// Запускаем после загрузки DOM
document.addEventListener("DOMContentLoaded", loadModules);