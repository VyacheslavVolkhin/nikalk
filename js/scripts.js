document.addEventListener("DOMContentLoaded", function() {


	// field textarea counter with maxlength
	document.querySelectorAll('textarea[maxlength]').forEach(function(textarea) {
		const max = textarea.getAttribute('maxlength');
		const counter = document.createElement('div');
		counter.className = 'field-counter';
		textarea.insertAdjacentElement('afterend', counter);
		function update() {
		const current = textarea.value.length;
		counter.textContent = current + '/' + max + ' символов';
		counter.closest('.frm-field-input').classList.toggle('is-full', current >= max);
		}
		update();
		textarea.addEventListener('input', update);
	});

	


	//select
	const singleSelects = document.querySelectorAll('.frm-field select:not([multiple])');
	const multiSelects = document.querySelectorAll('.frm-field select[multiple]');
	if (singleSelects) {
		singleSelects.forEach(function(select) {
			new Choices(select, {
				searchEnabled: true,
				itemSelectText: '',
				shouldSort: false
			});
		});
	}
	if (multiSelects) {
		multiSelects.forEach(function(select) {
			new Choices(select, {
				searchEnabled: true,
				removeItemButton: true, 
				itemSelectText: '',
				shouldSort: false
			});
		});
	}


	//field-password
	const passwordToggle = document.querySelectorAll(".js-password-toggle");
	for (let i = 0; i < passwordToggle.length; i++) {
	  passwordToggle[i
		].addEventListener("click", function (e) {
		if (this.classList.contains("active")) {
		  this.classList.remove("active");
		  const input = this.closest(".frm-field-input").querySelector(
			".form-input"
		  );
		  input.type = "password";
			} else {
		  this.classList.add("active");
		  const input = this.closest(".frm-field-input").querySelector(
			".form-input"
		  );
		  input.type = "text";
			}
		e.preventDefault();
		})
	}




	//tables checkboxes
    const tables = document.querySelectorAll('.tbl-inner-wrap table');
    
    if (tables) {
		tables.forEach(table => {
			const headCheckbox = table.querySelector('thead input[type="checkbox"]');
			const bodyCheckboxes = table.querySelectorAll('tbody input[type="checkbox"]');
			if (headCheckbox && bodyCheckboxes.length > 0) {
				headCheckbox.addEventListener('change', function() {
					bodyCheckboxes.forEach(checkbox => {
						checkbox.checked = headCheckbox.checked;
					});
				});
				bodyCheckboxes.forEach(checkbox => {
					checkbox.addEventListener('change', function() {
						const allChecked = Array.from(bodyCheckboxes).every(cb => cb.checked);
						const anyChecked = Array.from(bodyCheckboxes).some(cb => cb.checked);
						
						headCheckbox.checked = allChecked;
						headCheckbox.indeterminate = anyChecked && !allChecked;
					});
				});
			}
		});
	}

	//datepicker
	flatpickr(".frm-field-input.type-date input", {
		firstDayOfWeek: 0,
		monthSelectorType: "dropdown",
		minDate: "today",
		dateFormat: "Y-m-d",
		locale: "ru",
		disable: [
			function(date) {
				// disable every multiple of 8
				//return !(date.getDate() % 8);
			}
		]
	});
	flatpickr(".frm-field-input.type-date-period input", {
		firstDayOfWeek: 0,
		monthSelectorType: "dropdown",
		mode: "range",
		minDate: "today",
		dateFormat: "Y-m-d",
		locale: "ru",
		disable: [
			function(date) {
				// disable every multiple of 8
				//return !(date.getDate() % 8);
			}
		]
	});


	//table popups
	document.addEventListener('click', function (e) {
	const openBtn = e.target.closest('.td-btn-action');
	if (openBtn) {
		const cell = openBtn.closest('td');
		const popup = cell && cell.querySelector('.popup-inner-box');
		if (popup) {
		document.querySelectorAll('.popup-inner-box.active').forEach(p => {
			if (p !== popup) p.classList.remove('active');
		});

		popup.classList.add('active');
		document.body.classList.add('popup-open');
		popup.removeAttribute('hidden');

		e.preventDefault();
		e.stopPropagation();
		return false;
		}
	}
	const closeBtn = e.target.closest('.td-btn-action-close');
	if (closeBtn) {
		const popup = closeBtn.closest('.popup-inner-box');
		if (popup) {
		popup.classList.remove('active');
		document.body.classList.remove('popup-open');
		e.preventDefault();
		e.stopPropagation();
		return false;
		}
	}
	const popup = e.target.closest('.popup-inner-box');
	if (popup && popup.classList.contains('active')) {
		const insideBox = e.target.closest('.popup-box');
		if (!insideBox) {
		popup.classList.remove('active');
		document.body.classList.remove('popup-open');
		e.preventDefault();
		e.stopPropagation();
		return false;
		}
	}
	const isClickInsidePopup = e.target.closest('.popup-inner-box');
	const isClickOnOpenBtn = e.target.closest('.td-btn-action');
	if (document.body.classList.contains('popup-open') && !isClickInsidePopup && !isClickOnOpenBtn) {
		document.querySelectorAll('.popup-inner-box.active').forEach(p => p.classList.remove('active'));
		document.body.classList.remove('popup-open');
	}
	});
	document.addEventListener('keydown', function (e) {
	if (e.key === 'Escape') {
		const opened = document.querySelectorAll('.popup-inner-box.active');
		if (opened.length) {
		opened.forEach(p => p.classList.remove('active'));
		document.body.classList.remove('popup-open');
		e.preventDefault();
		e.stopPropagation();
		return false;
		}
	}
	});


	//js tabs
	const tabsNav = document.querySelectorAll('.js-tabs-nav')
	const tabsBlocks = document.querySelectorAll('.js-tab-block')
	const tabsButtonTitle = document.querySelectorAll('.js-tab-title')
	const tabsButtonContent = document.querySelectorAll('.js-tab-content')
	function tabsActiveStart() {
		for (iTab = 0; iTab < tabsBlocks.length; iTab++) {
			if (tabsBlocks[iTab].classList.contains('active')) {
				tabsBlocks[iTab].classList.remove('active')
			}
		}
		for (i = 0; i < tabsNav.length; i++) {
			let tabsNavElements = tabsNav[i].querySelectorAll('[data-tab]')
			for (iElements = 0; iElements < tabsNavElements.length; iElements++) {
				if (tabsNavElements[iElements].classList.contains('active')) {
					let tabsNavElementActive = tabsNavElements[iElements].dataset.tab
					for (j = 0; j < tabsBlocks.length; j++) {
						if (tabsBlocks[j].dataset.tab.toString().indexOf(tabsNavElementActive) > -1) {
							console.log(tabsBlocks[j].dataset.tab.toString().indexOf(tabsNavElementActive))
							tabsBlocks[j].classList.add('active')
						}
					}
				}
			}
		}
		
	}
	for (i = 0; i < tabsButtonTitle.length; i++) {
		tabsButtonTitle[i].addEventListener('click', function (e) {
			this.classList.toggle('active')
			e.preventDefault()
			e.stopPropagation()
			return false
		})
	}
	for (i = 0; i < tabsNav.length; i++) {
		tabsNav[i].addEventListener('click', function (e) {
			if (e.target.closest('[data-tab]')) {
				let tabsNavElements = this.querySelector('[data-tab].active')
				tabsNavElements ? tabsNavElements.classList.remove('active') : false
				e.target.closest('[data-tab]').classList.add('active')
				tabsActiveStart()
				e.preventDefault()
				e.stopPropagation()
				return false
			}
		})
	}
	tabsActiveStart()


	//fancybox
	Fancybox.bind("[data-fancybox]", {
		//settings
	});


	//menu toggle
	const menuToggleButton = document.querySelector('.js-btn-popup-menu');
	menuToggleButton.addEventListener('click', function(e) {
		document.body.classList.toggle('menu-active');
		e.preventDefault()
	})

	//menu toggle width
	const menuToggleButtonWidth = document.querySelector('.js-btn-menu-toggle-width');
	menuToggleButtonWidth.addEventListener('click', function(e) {
		document.body.classList.toggle('menu-hide');
		e.preventDefault()
	})


	//tr action toggle
	let trActions = document.querySelectorAll('.js-tr-action .td-title-button')
	trActions.forEach(function(trAction) {
		trAction.addEventListener('click', function() {
			this.closest('.js-tr-action').classList.toggle('open')
		})
	})


	//js popup wrap
	const togglePopupButtons = document.querySelectorAll('.js-btn-popup-toggle')
	const closePopupButtons = document.querySelectorAll('.js-btn-popup-close')
	const popupElements = document.querySelectorAll('.js-popup-wrap')
	const wrapWidth = document.querySelector('.wrap').offsetWidth
	const bodyElem = document.querySelector('body')
	function popupElementsClear() {
		document.body.classList.remove('menu-show')
		document.body.classList.remove('filter-show')
		document.body.classList.remove('search-show')
		popupElements.forEach(element => element.classList.remove('popup-right'))
	}
	function popupElementsClose() {
		togglePopupButtons.forEach(element => {
			if (window.innerWidth < 1024) {
				if (!element.closest('.no-close-mobile') && !element.closest('.no-close')) {
					element.classList.remove('active')
				}

			} else {
				if (!element.closest('.no-close')) {
					element.classList.remove('active')
				}
			}
			
		})
	}
	function popupElementsContentPositionClass() {
		popupElements.forEach(element => {
			let pLeft = element.offsetLeft
			let pWidth = element.querySelector('.js-popup-block').offsetWidth
			let pMax = pLeft + pWidth;
			if (pMax > wrapWidth) {
				element.classList.add('popup-right')
			} else {
				element.classList.remove('popup-right')
			}
		})
	}
	for (i = 0; i < togglePopupButtons.length; i++) {
		togglePopupButtons[i].addEventListener('click', function (e) {
			popupElementsClear()
			if (this.classList.contains('active')) {
				this.classList.remove('active')
			} else {
				popupElementsClose()
				this.classList.add('active')
				if (this.closest('.popup-menu-wrap')) {
					document.body.classList.add('menu-show')
				}
				if (this.closest('.popup-search-wrap')) {
					document.body.classList.add('search-show')
				}
				if (this.closest('.popup-filter-wrap')) {
					document.body.classList.add('filter-show')
				}
				popupElementsContentPositionClass()
			}
			e.preventDefault()
			e.stopPropagation()
			return false
		})
	}
	for (i = 0; i < closePopupButtons.length; i++) {
		closePopupButtons[i].addEventListener('click', function (e) {
			popupElementsClear()
			popupElementsClose()
			e.preventDefault()
			e.stopPropagation()
			return false;
		})
	}
	document.onclick = function (event) {
		if (!event.target.closest('.js-popup-block')) {
			popupElementsClear()
			popupElementsClose()
		}
	}
	popupElements.forEach(element => {
		if (element.classList.contains('js-popup-select')) {
			let popupElementSelectItem = element.querySelectorAll('.js-popup-block li a')
			if (element.querySelector('.js-popup-block .active')) {
				element.classList.add('select-active')
				let popupElementActive = element.querySelector('.js-popup-block .active').innerHTML
				let popupElementButton = element.querySelector('.js-btn-popup-toggle')
				popupElementButton.innerHTML = ''
				popupElementButton.insertAdjacentHTML('beforeend', popupElementActive)
			} else {
				element.classList.remove('select-active')
			}
			for (i = 0; i < popupElementSelectItem.length; i++) {
				popupElementSelectItem[i].addEventListener('click', function (e) {
					this.closest('.js-popup-wrap').classList.add('select-active')
					if (this.closest('.js-popup-wrap').querySelector('.js-popup-block .active')) {
						this.closest('.js-popup-wrap').querySelector('.js-popup-block .active').classList.remove('active')
					}
					this.classList.add('active')
					let popupElementActive = element.querySelector('.js-popup-block .active').innerHTML
					let popupElementButton = element.querySelector('.js-btn-popup-toggle')
					popupElementButton.innerHTML = ''
					popupElementButton.insertAdjacentHTML('beforeend', popupElementActive)
					popupElementsClear()
					popupElementsClose()
					if (!this.closest('.js-tabs-nav')) {
						e.preventDefault()
						e.stopPropagation()
						return false
					}
				})
			}
		}
	})



	// Popups
	let popupCurrent;
	let popupsList = document.querySelectorAll('.popup-outer-box');
	let popupTimer = null;
	document.querySelectorAll(".js-popup-open").forEach(function (element) {
		element.addEventListener("click", function (e) {
			document.querySelector(".popup-outer-box").classList.remove("active");
			document.body.classList.add("popup-open");
			if (popupTimer) {
			clearTimeout(popupTimer);
			popupTimer = null;
			}
			
			for (i = 0; i < popupsList.length; i++) {
			popupsList[i].classList.remove("active");
			}

			popupCurrent = this.getAttribute("data-popup");
			const popupElement = document.querySelector(`.popup-outer-box[id="${popupCurrent}"]`);
			popupElement.classList.add("active");

			const timerValue = this.getAttribute("data-popup-timer");
			if (timerValue) {
			const timerMs = parseInt(timerValue);
			if (!isNaN(timerMs) && timerMs > 0) {
				popupTimer = setTimeout(function() {
				document.body.classList.remove("popup-open");
				document.body.classList.remove("popup-open-scroll");
				popupElement.classList.remove("active");
				popupTimer = null;
				}, timerMs);
			}
			}

			e.preventDefault();
			e.stopPropagation();
			return false;
		});
	});
	document.querySelectorAll(".js-popup-close").forEach(function (element) {
		element.addEventListener("click", function (event) {
			if (popupTimer) {
			clearTimeout(popupTimer);
			popupTimer = null;
			}
			
			document.body.classList.remove("popup-open");
			for (i = 0; i < popupsList.length; i++) {
			popupsList[i].classList.remove("active");
			}
			event.preventDefault();
			event.stopPropagation();
		});
	});
	// document.querySelectorAll(".popup-outer-box").forEach(function (element) {
	// 	element.addEventListener("click", function (event) {
	// 		if (!event.target.closest(".popup-box")) {
	// 		if (popupTimer) {
	// 			clearTimeout(popupTimer);
	// 			popupTimer = null;
	// 		}
			
	// 		document.body.classList.remove("popup-open");
	// 		document.body.classList.remove("popup-open-scroll");
	// 		document.querySelectorAll(".popup-outer-box").forEach(function (e) {
	// 			e.classList.remove("active");
	// 		});
	// 		return false;
	// 		}
	// 	});
	// });

	//field-select checkboxes
	const buttonSelects = document.querySelectorAll('.js-field-button-select');
	
	function updateButtonTitle(button) {
		const checkboxes = button.closest('.js-field-select').querySelectorAll('.frm-select input[type="radio"]');
		const selectedTexts = Array.from(checkboxes)
			.filter(checkbox => checkbox.checked)
			.map(checkbox => checkbox.nextElementSibling.textContent);
		
		const buttonTitle = button.querySelector('.button-title');
		buttonTitle.textContent = selectedTexts.length > 0 ? selectedTexts.join(', ') : buttonTitle.dataset.placeholder;
	
		if (selectedTexts.length > 0) {
			button.setAttribute('data-count', selectedTexts.length);
		} else {
			button.removeAttribute('data-count');
		}
	}
	
	buttonSelects.forEach(button => {
		updateButtonTitle(button);
		button.addEventListener('click', function (e) {
			e.preventDefault();
			buttonSelects.forEach(otherButton => {
				if (otherButton !== button) {
					otherButton.classList.remove('active');
				}
			});
			if (this.classList.contains('active')) {
				button.classList.remove('active');
			} else {
				button.classList.add('active');
			}
			updateButtonTitle(this);
		});
		
		const checkboxes = button.closest('.js-field-select').querySelectorAll('.frm-select input[type="radio"]');
		checkboxes.forEach(checkbox => {
			checkbox.addEventListener('change', function () {
				updateButtonTitle(button);
			});
		});
	});
	
	document.addEventListener('click', function (e) {
		if (!e.target.closest('.js-field-select')) {
			buttonSelects.forEach(button => {
				if (button.classList.contains('active')) {
					button.classList.remove('active');
				}
			});
		}
	});
	
	document.addEventListener('click', function (e) {
		if (!e.target.closest('.js-field-select')) {
			buttonSelects.forEach(button => {
				button.classList.remove('active');
			});
		}
	});


})

// new 12.2026
document.addEventListener("DOMContentLoaded", function() {

	//copy button
	document.querySelectorAll('.js-btn-copy').forEach(function(btn) {
		btn.addEventListener('click', function(e) {
			e.preventDefault();
			const content = btn.getAttribute('data-content');
			if (content) {
				navigator.clipboard.writeText(content)
					.then(() => {
						// alert('Скопировано!');
					})
					.catch(err => {
						// Обработка ошибок, если не удалось скопировать
						alert('Ошибка копирования');
					});
			}
		});
	});



	//btn tgl and add
	let tglButtons = document.querySelectorAll('.js-tbl-btn-toggle')
	let buttonsTglOne = document.querySelectorAll('.js-tbl-btn-toggle-one');
	for (i = 0;i < tglButtons.length;i++) {
		tglButtons[i].addEventListener('click', function(e) {
			this.classList.contains('active') ? this.classList.remove('active') : this.classList.add('active')
			e.preventDefault()
			return false
		})
	}
	buttonsTglOne.forEach(function(button) {
		button.addEventListener('click', function(e) {
			e.preventDefault();
			let toggleButtonsWrap = this.closest('.js-tbl-toggle-buttons');
	
			if (this.classList.contains('active')) {
				this.classList.remove('active');
			} else {
				toggleButtonsWrap.querySelectorAll('.js-tbl-btn-toggle-one').forEach(function(btn) {
					btn.classList.remove('active');
				});
				this.classList.add('active');
			}
			return false;
		});
	});
	
	
})