(function () {
	const CLASSES = {
		SELECT: ".component_select",
		OPENED: "_open",
		OPTION: ".component_select__option",
		LABEL: ".component_select__label",
		MENU: ".component_select__menu",
	}
	const allASelect = document.querySelectorAll(CLASSES.SELECT)

	function init(select) {
		select.addEventListener("click", (e) => {
			select.classList.toggle(CLASSES.OPENED)

			document.addEventListener("click", handleClickOutside)

			const clicked = {
				menu: e.target.closest(CLASSES.MENU),
				option: e.target.closest(CLASSES.OPTION),
			}

			if (clicked.option) {
				const label = select.querySelector(CLASSES.LABEL)

				setOptionActive()

				label.innerText = clicked.option.innerText.trim()
			}

			if (clicked.menu && !clicked.option) {
				select.classList.add(CLASSES.OPENED)
			}

			// -------------------------------------------------------------
			function setOptionActive() {
				const allOption = select.querySelectorAll(CLASSES.OPTION)

				allOption.forEach(el => el.classList.remove("_active"))
				clicked.option.classList.add("_active")
			}
		})

		// -------------------------------------------------------------
		function handleClickOutside(e) {
			const isClicked = e.target.closest(CLASSES.SELECT)
			console.log(1)
			if (!isClicked) {
				document.removeEventListener("click", handleClickOutside)
				select.classList.remove(CLASSES.OPENED)
			}
		}
	}

	allASelect.forEach(el => {
		init(el)
	})
}())