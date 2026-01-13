(function () {
	const filterTrigger = document.querySelector(".filter-trigger")
	const filters = document.querySelector(".programs .left")
	const close = document.querySelector(".programs .close")

	filterTrigger.addEventListener("click", () => {
		filters.classList.add("_open")
	})
	close.addEventListener("click", () => {
		filters.classList.remove("_open")
	})
}())