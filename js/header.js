(function () {
	const header = document.querySelector("header")
	const burger = header.querySelector(".burger")
	const menu = header.querySelector(".menu")

	burger.addEventListener("click", (e) => {
		if (!e.target.closest(".menu")) {
			header.classList.toggle("_open")
		}
	})

	document.addEventListener("click", (e) => {
		if (!e.target.closest(".burger")) {
			header.classList.remove("_open")
		}
	})
}())