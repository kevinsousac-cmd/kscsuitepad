    const slides = Array.from(document.querySelectorAll('.slide'));
    const leftBtn = document.getElementById('arrow-left');
    const rightBtn = document.getElementById('arrow-right');
    const slideContainer = document.getElementById('slide-container');
    const timeInfo = document.getElementById('time-info');

    let currentSlide = 1;
    const maxSlide = slides.length;
    let userOverride = false;

    const pages = {
      1: document.getElementById('page-breakfast'),
      2: document.getElementById('page-speisekarte'),
      3: document.getElementById('page-nachtkarte'),
    };

    function showSlide(n) {
      if (n < 1) n = 1;
      if (n > maxSlide) n = maxSlide;
      currentSlide = n;
      slides.forEach((slide, index) => {
        slide.classList.toggle('active', index === currentSlide - 1);
      });
    }

    function getSlideForTime() {
      const now = new Date();
      const hours = now.getHours();
      const minutes = now.getMinutes();
      const totalMinutes = hours * 60 + minutes;

      if (totalMinutes >= 6 * 60 && totalMinutes <= 11 * 60 + 29) {
        return 1;
      }

      if (totalMinutes >= 11 * 60 + 30 && totalMinutes <= 21 * 60 + 59) {
        return 2;
      }

      return 3;
    }

    function updateSlideByTime() {
      const desired = getSlideForTime();
      if (!userOverride || desired !== currentSlide) {
        showSlide(desired);
        userOverride = false;
      }
    }

    function closeAllPages() {
      document.querySelectorAll('.page').forEach((page) => {
        if (page) page.style.display = 'none';
      });
    }

    function hideTimeInfo() {
      if (timeInfo) timeInfo.style.display = 'none';
    }

    function showTimeInfo() {
      if (timeInfo) timeInfo.style.display = 'block';
    }

    function resetBreakfastState() {
      [breakfastMenuKontinental, breakfastMenuAmerikanisch, breakfastMenuBauraulac, breakfastMenuAlacarte].forEach((item) => {
        if (item) item.classList.remove('active');
      });
      if (breakfastDefaultContent) {
        breakfastDefaultContent.style.display = 'block';
      }
      if (breakfastEmptyContent) {
        breakfastEmptyContent.style.display = 'none';
      }
      if (breakfastKontinentalContent) {
        breakfastKontinentalContent.classList.remove('active');
      }
      if (breakfastAmerikanischContent) {
        breakfastAmerikanischContent.classList.remove('active');
      }
      if (breakfastPlaceholderContent) {
        breakfastPlaceholderContent.classList.remove('active');
      }
      if (breakfastAlacarteContent) {
        breakfastAlacarteContent.classList.remove('active');
        breakfastAlacarteContent.style.display = 'none';
      }

      const alacarteGridEl = document.getElementById('alacarte-grid');
      if (alacarteGridEl) {
        alacarteGridEl.style.display = 'grid';
      }
      document.querySelectorAll('.alacarte-detail').forEach((detail) => {
        detail.style.display = 'none';
      });

      if (breakfastOrderSummaryBar) {
        breakfastOrderSummaryBar.classList.remove('open');
      }
    }

    function openPageForCurrentSlide() {
      closeAllPages();
      if (slideContainer) slideContainer.style.display = 'none';
      if (currentSlide === 1) {
        resetBreakfastState();
      } else if (currentSlide === 2) {
        resetSpeisekarteState();
      }
      const page = pages[currentSlide];
      if (page) page.style.display = 'flex';
      hideTimeInfo();
    }

    function returnToSlides() {
      closeAllPages();
      if (slideContainer) slideContainer.style.display = 'flex';
      showTimeInfo();
      updateSlideByTime();
    }

    slideContainer.addEventListener('click', (event) => {
      if (event.target.closest('.arrow')) return;
      if (event.target.closest('.nav-zone-left') || event.target.closest('.nav-zone-right')) return;
      openPageForCurrentSlide();
    });

    const navZoneLeft = document.getElementById('nav-zone-left');
    const navZoneRight = document.getElementById('nav-zone-right');

    if (navZoneLeft) {
      navZoneLeft.addEventListener('click', (event) => {
        event.stopPropagation();
        currentSlide = (currentSlide - 2 + maxSlide) % maxSlide + 1;
        showSlide(currentSlide);
        userOverride = true;
      });
    }

    if (navZoneRight) {
      navZoneRight.addEventListener('click', (event) => {
        event.stopPropagation();
        currentSlide = (currentSlide % maxSlide) + 1;
        showSlide(currentSlide);
        userOverride = true;
      });
    }

    const backBreakfast = document.getElementById('page-breakfast-back');
    const backSpeisekarte = document.getElementById('page-speisekarte-back');
    const pageOrderConfirm = document.getElementById('page-order-confirm');
    const pageOrderConfirmBack = document.getElementById('page-order-confirm-back');
    const pageOrderNext = document.getElementById('page-order-next');
    const pageOrderNextBack = document.getElementById('page-order-next-back');
    const pageOrderSend = document.getElementById('page-order-send');
    const pageOrderSendBack = document.getElementById('page-order-send-back');
    const pageBreakfast = document.getElementById('page-breakfast');
    const orderConfirmCommentBox = document.getElementById('order-confirm-comment-box');
    const orderNextCommentBox = document.getElementById('order-next-comment-box');
    const orderConfirmCartList = document.getElementById('order-confirm-cart-list');
    const orderConfirmGrandTotal = document.getElementById('order-confirm-grand-total');
    const orderConfirmCommentList = document.getElementById('order-confirm-comment-list');
    const orderConfirmWeiter = document.getElementById('order-confirm-weiter');
    const virtualKeyboard = document.getElementById('virtual-keyboard');
    const virtualKeyboardClose = document.getElementById('virtual-keyboard-close');
    const virtualKeyboardShift = document.getElementById('virtual-keyboard-shift');
    const backNachtkarte = document.getElementById('page-nachtkarte-back');
    const breakfastMenuKontinental = document.getElementById('breakfast-menu-kontinental');
    const breakfastMenuAmerikanisch = document.getElementById('breakfast-menu-amerikanisch');
    const breakfastMenuBauraulac = document.getElementById('breakfast-menu-bauraulac');
    const breakfastMenuAlacarte = document.getElementById('breakfast-menu-alacarte');
    const breakfastMenuInfo = document.getElementById('breakfast-menu-info');
    const speisekarteMenuVorspeisen = document.getElementById('speisekarte-menu-vorspeisen');
    const speisekarteMenuHauptgaenge = document.getElementById('speisekarte-menu-hauptgaenge');
    const speisekarteMenuDesserts = document.getElementById('speisekarte-menu-desserts');
    const speisekarteMenuGetraenke = document.getElementById('speisekarte-menu-getraenke');
    const speisekarteDefaultContent = document.getElementById('speisekarte-default-content');
    const speisekarteVorspeisenContent = document.getElementById('speisekarte-vorspeisen-content');
    const speisekarteHauptgaengeContent = document.getElementById('speisekarte-hauptgaenge-content');
    const speisekarteDessertsContent = document.getElementById('speisekarte-desserts-content');
    const speisekarteGetraenkeContent = document.getElementById('speisekarte-getraenke-content');
    const breakfastPlusButtons = document.querySelectorAll('.breakfast-image-side-button');
    const halfPopupBackdrop = document.getElementById('half-popup-backdrop');
    const halfPopup = document.getElementById('half-popup');
    const breakfastDefaultContent = document.getElementById('breakfast-default-content');
    const breakfastEmptyContent = document.getElementById('breakfast-empty-content');
    const breakfastKontinentalContent = document.getElementById('breakfast-kontinental-content');
    const breakfastAmerikanischContent = document.getElementById('breakfast-amerikanisch-content');
    const breakfastPlaceholderContent = document.getElementById('breakfast-placeholder-content');
    const breakfastAlacarteContent = document.getElementById('breakfast-alacarte-content');
        // Função para esconder todos os conteúdos de menu de pequeno-almoço
        function hideAllBreakfastMenus() {
          breakfastDefaultContent.style.display = 'none';
          breakfastEmptyContent.style.display = 'none';
          breakfastKontinentalContent.style.display = 'none';
          breakfastAmerikanischContent.style.display = 'none';
          breakfastPlaceholderContent.style.display = 'none';
          if (breakfastAlacarteContent) breakfastAlacarteContent.style.display = 'none';
        }

        // Evento para novo menu À LA CARTE
        function setActiveBreakfastMenu(menuBtn, contentDiv) {
          hideAllBreakfastMenus();
          if (contentDiv) {
            contentDiv.style.display = 'block';
            // ensure .active uses block display elsewhere in CSS
            contentDiv.classList.add('active');
          }
          document.querySelectorAll('.breakfast-menu-item').forEach(btn => btn.classList.remove('active'));
          menuBtn.classList.add('active');
        }

        if (breakfastMenuAlacarte) {
          breakfastMenuAlacarte.addEventListener('click', () => {
            setActiveBreakfastMenu(breakfastMenuAlacarte, breakfastAlacarteContent);
          });
        }

        if (breakfastMenuKontinental) {
          breakfastMenuKontinental.addEventListener('click', () => {
            setActiveBreakfastMenu(breakfastMenuKontinental, breakfastKontinentalContent);
          });
        }
        if (breakfastMenuAmerikanisch) {
          breakfastMenuAmerikanisch.addEventListener('click', () => {
            setActiveBreakfastMenu(breakfastMenuAmerikanisch, breakfastAmerikanischContent);
          });
        }
        if (breakfastMenuBauraulac) {
          breakfastMenuBauraulac.addEventListener('click', () => {
            setActiveBreakfastMenu(breakfastMenuBauraulac, breakfastPlaceholderContent);
          });
        }
        if (breakfastMenuInfo) {
          breakfastMenuInfo.addEventListener('click', () => {
            resetBreakfastState();
          });
        }

        function resetSpeisekarteState() {
          [speisekarteMenuVorspeisen, speisekarteMenuHauptgaenge, speisekarteMenuDesserts, speisekarteMenuGetraenke].forEach((item) => {
            if (item) item.classList.remove('active');
          });
          [speisekarteVorspeisenContent, speisekarteHauptgaengeContent, speisekarteDessertsContent, speisekarteGetraenkeContent].forEach((content) => {
            if (!content) return;
            content.classList.remove('active');
            content.style.display = 'none';
          });
          if (speisekarteDefaultContent) {
            speisekarteDefaultContent.style.display = 'block';
          }
        }

        function setActiveSpeisekarteMenu(menuBtn, contentDiv) {
          if (speisekarteDefaultContent) speisekarteDefaultContent.style.display = 'none';
          [speisekarteVorspeisenContent, speisekarteHauptgaengeContent, speisekarteDessertsContent, speisekarteGetraenkeContent].forEach((content) => {
            if (!content) return;
            content.classList.remove('active');
            content.style.display = 'none';
          });
          [speisekarteMenuVorspeisen, speisekarteMenuHauptgaenge, speisekarteMenuDesserts, speisekarteMenuGetraenke].forEach((btn) => {
            if (btn) btn.classList.remove('active');
          });

          if (contentDiv) {
            contentDiv.style.display = 'block';
            contentDiv.classList.add('active');
          }
          if (menuBtn) menuBtn.classList.add('active');
        }

        if (speisekarteMenuVorspeisen) {
          speisekarteMenuVorspeisen.addEventListener('click', () => {
            setActiveSpeisekarteMenu(speisekarteMenuVorspeisen, speisekarteVorspeisenContent);
          });
        }

        if (speisekarteMenuHauptgaenge) {
          speisekarteMenuHauptgaenge.addEventListener('click', () => {
            setActiveSpeisekarteMenu(speisekarteMenuHauptgaenge, speisekarteHauptgaengeContent);
          });
        }

        if (speisekarteMenuDesserts) {
          speisekarteMenuDesserts.addEventListener('click', () => {
            setActiveSpeisekarteMenu(speisekarteMenuDesserts, speisekarteDessertsContent);
          });
        }

        if (speisekarteMenuGetraenke) {
          speisekarteMenuGetraenke.addEventListener('click', () => {
            setActiveSpeisekarteMenu(speisekarteMenuGetraenke, speisekarteGetraenkeContent);
          });
        }

        resetSpeisekarteState();
        // Alacarte card interactions: abrir página própria para cada cartão
        const alacarteGrid = document.getElementById('alacarte-grid');
        const alacarteDetails = Array.from(document.querySelectorAll('.alacarte-detail'));

        function hideAlacarteDetails() {
          alacarteDetails.forEach(d => d.style.display = 'none');
        }

        function showAlacarteGrid() {
          if (alacarteGrid) alacarteGrid.style.display = 'grid';
          hideAlacarteDetails();
        }

        function showAlacarteDetail(id) {
          if (!id) return;
          if (alacarteGrid) alacarteGrid.style.display = 'none';
          hideAlacarteDetails();
          const detail = document.getElementById(id);
          if (detail) detail.style.display = 'block';
        }

        // garantir que ao abrir o menu À LA CARTE mostramos o grid
        if (breakfastMenuAlacarte) {
          breakfastMenuAlacarte.addEventListener('click', () => {
            showAlacarteGrid();
          });
        }

        // adicionar listeners aos cartões
        document.querySelectorAll('.alacarte-card').forEach(card => {
          const target = card.getAttribute('data-target');
          card.addEventListener('click', () => {
            showAlacarteDetail(target);
          });
        });

        // remove event listeners for back buttons (buttons removed)
    const breakfastOrderSummaryBar = document.getElementById('breakfast-order-summary-bar');
    const breakfastOrderSummaryTotal = document.getElementById('breakfast-order-summary-total');
    const breakfastOrderSummaryWeiter = document.getElementById('breakfast-order-summary-weiter');

    if (breakfastOrderSummaryWeiter) {
      breakfastOrderSummaryWeiter.addEventListener('click', () => {
        syncBreakfastCartState();
        if (pageBreakfast) pageBreakfast.style.display = 'none';
        if (pageOrderConfirm) pageOrderConfirm.style.display = 'flex';
      });
    }

    if (orderConfirmWeiter) {
      orderConfirmWeiter.addEventListener('click', () => {
        if (breakfastCartItems.length === 0 || breakfastRunningTotal === 0) {
          return;
        }
        hideVirtualKeyboard();
        if (pageOrderConfirm) pageOrderConfirm.style.display = 'none';
        if (pageOrderNext) pageOrderNext.style.display = 'flex';
      });
    }

    if (pageOrderNextBack) {
      pageOrderNextBack.addEventListener('click', (event) => {
        event.stopPropagation();
        if (pageOrderNext) pageOrderNext.style.display = 'none';
        if (pageOrderConfirm) pageOrderConfirm.style.display = 'flex';
      });
    }

    const orderNextWeiter = document.getElementById('order-next-weiter');
    if (orderNextWeiter) {
      orderNextWeiter.addEventListener('click', () => {
        const checkboxes = Array.from(document.querySelectorAll('input[name="order-next-time"]'));
        const anyChecked = checkboxes.some(cb => cb.checked);
        if (!anyChecked) {
          checkboxes.forEach(cb => {
            cb.classList.remove('checkbox-error');
            void cb.offsetWidth;
            cb.classList.add('checkbox-error');
            cb.addEventListener('animationend', () => cb.classList.remove('checkbox-error'), { once: true });
          });
          return;
        }
        hideVirtualKeyboard();
        closeAllPages();
        if (pageOrderSend) pageOrderSend.style.display = 'flex';
      });
    }

    if (pageOrderSendBack) {
      pageOrderSendBack.addEventListener('click', (event) => {
        event.stopPropagation();
        closeAllPages();
        if (pageOrderNext) pageOrderNext.style.display = 'flex';
      });
    }

    const orderSendAbsenden = document.getElementById('order-send-absenden');
    const orderSendSuccessBackdrop = document.getElementById('order-send-success-backdrop');
    const orderSendSuccessModal = document.getElementById('order-send-success-modal');
    const orderSendSuccessOk = document.getElementById('order-send-success-ok');

    const hideOrderSendSuccessPopup = () => {
      if (orderSendSuccessBackdrop) orderSendSuccessBackdrop.classList.remove('open');
      if (orderSendSuccessModal) orderSendSuccessModal.classList.remove('open');
    };

    const flashOrderSendFieldError = (field) => {
      if (!field) return;
      field.classList.remove('input-error');
      void field.offsetWidth;
      field.classList.add('input-error');
      field.addEventListener('animationend', () => field.classList.remove('input-error'), { once: true });
      setTimeout(() => field.classList.remove('input-error'), 700);
      field.focus();
      showVirtualKeyboard(field);
    };

    if (orderSendAbsenden) {
      orderSendAbsenden.addEventListener('click', () => {
        const checkboxes = Array.from(document.querySelectorAll('input[name="order-send-contact"]'));
        const anyChecked = checkboxes.some(cb => cb.checked);
        if (!anyChecked) {
          checkboxes.forEach(cb => {
            cb.classList.remove('checkbox-error');
            void cb.offsetWidth;
            cb.classList.add('checkbox-error');
            cb.addEventListener('animationend', () => cb.classList.remove('checkbox-error'), { once: true });
          });
          return;
        }

        const selectedContact = checkboxes.find((cb) => cb.checked);
        if (selectedContact?.value === 'email') {
          const emailValue = (orderSendEmailBox?.textContent || '').replace(/\s+/g, ' ').trim();
          const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue);
          if (!emailValid) {
            flashOrderSendFieldError(orderSendEmailBox);
            return;
          }
        }

        if (selectedContact?.value === 'sms') {
          const smsValue = (orderSendSmsBox?.textContent || '').replace(/\s+/g, '').trim();
          const smsValid = /^\+?\d{6,15}$/.test(smsValue);
          if (!smsValid) {
            flashOrderSendFieldError(orderSendSmsBox);
            return;
          }
        }

        hideVirtualKeyboard();
        if (orderSendSuccessBackdrop) orderSendSuccessBackdrop.classList.add('open');
        if (orderSendSuccessModal) orderSendSuccessModal.classList.add('open');
      });
    }

    if (orderSendSuccessBackdrop) {
      orderSendSuccessBackdrop.addEventListener('click', hideOrderSendSuccessPopup);
    }

    if (orderSendSuccessOk) {
      orderSendSuccessOk.addEventListener('click', () => {
        hideOrderSendSuccessPopup();
        breakfastCartItems = [];
        closeAllPages();
        resetBreakfastState();
        syncBreakfastCartState();
        if (pageBreakfast) pageBreakfast.style.display = 'flex';
      });
    }

    const orderNextTimeCheckboxes = document.querySelectorAll('input[name="order-next-time"]');
    const orderSendContactCheckboxes = document.querySelectorAll('input[name="order-send-contact"]');
    const orderSendEmailBox = document.getElementById('order-send-email-box');
    const orderSendSmsBox = document.getElementById('order-send-sms-box');
    const orderNextAsapMessage = document.getElementById('order-next-asap-message');
    const orderNextLaterSelector = document.getElementById('order-next-later-selector');
    const orderNextDateWheel = document.getElementById('order-next-date-wheel');
    const orderNextHourWheel = document.getElementById('order-next-hour-wheel');
    const orderNextMinuteWheel = document.getElementById('order-next-minute-wheel');

    let orderNextDateOptions = [];
    let orderNextHourOptions = [];
    let orderNextMinuteOptions = [];
    let selectedOrderNextDate = '';
    let selectedOrderNextHour = '';
    let selectedOrderNextMinute = '';
    const wheelOptionHeight = 44;
    const wheelRepeatCount = 19;

    const getIsoDate = (date) => {
      const year = date.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, '0');
      const day = String(date.getDate()).padStart(2, '0');
      return `${year}-${month}-${day}`;
    };

    const isSelectedDateToday = () => {
      if (!selectedOrderNextDate) return false;
      const today = getIsoDate(new Date());
      return selectedOrderNextDate === today;
    };

    const isTodayIsoDate = (dateIso) => {
      if (!dateIso) return false;
      return dateIso === getIsoDate(new Date());
    };

    const formatDateLabel = (date) => {
      const weekday = new Intl.DateTimeFormat('de-DE', { weekday: 'short' }).format(date).replace('.', '');
      const day = String(date.getDate()).padStart(2, '0');
      const month = new Intl.DateTimeFormat('de-DE', { month: 'short' }).format(date).replace('.', '');
      return `${weekday} ${day} ${month}`;
    };

    const getMinuteOptionsForHour = (hourValue, dateIso = selectedOrderNextDate) => {
      const baseMinutes = ['00', '15', '30', '45'];
      if (!isTodayIsoDate(dateIso)) return baseMinutes;

      const now = new Date();
      const currentHour = now.getHours();
      const currentMinute = now.getMinutes();
      const hour = Number(hourValue);

      if (hour > currentHour) return baseMinutes;
      if (hour < currentHour) return [];
      return baseMinutes.filter((minute) => Number(minute) > currentMinute);
    };

    const hasAvailableSlotsForDate = (dateIso) => {
      for (let hour = 6; hour <= 11; hour++) {
        const hourValue = String(hour).padStart(2, '0');
        const minutes = getMinuteOptionsForHour(hourValue, dateIso);
        if (minutes.length > 0) {
          return true;
        }
      }
      return false;
    };

    const renderWheel = (wheelElement, options, selectedValue, onSelect, infinite = false) => {
      if (!wheelElement) return;
      wheelElement.innerHTML = '';
      wheelElement.dataset.selectedValue = selectedValue || '';

      const renderedOptions = [];
      if (infinite && options.length > 0) {
        for (let repeat = 0; repeat < wheelRepeatCount; repeat++) {
          options.forEach((optionData) => {
            renderedOptions.push(optionData);
          });
        }
      } else {
        renderedOptions.push(...options);
      }

      renderedOptions.forEach((optionData) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'order-next-wheel-option';
        if (optionData.disabled) {
          button.classList.add('is-disabled');
          button.disabled = true;
        }
        button.dataset.baseValue = optionData.value;
        button.textContent = optionData.label;
        button.addEventListener('click', () => {
          if (optionData.disabled) return;
          onSelect(optionData.value);
        });
        wheelElement.appendChild(button);
      });

      const findNearestEnabledIndex = (fromIndex) => {
        if (!options.length) return -1;
        if (!options[fromIndex]?.disabled) return fromIndex;

        for (let distance = 1; distance < options.length; distance++) {
          const down = fromIndex + distance;
          if (down < options.length && !options[down].disabled) {
            return down;
          }
          const up = fromIndex - distance;
          if (up >= 0 && !options[up].disabled) {
            return up;
          }
        }

        return -1;
      };

      const selectCenteredOption = () => {
        const allButtons = Array.from(wheelElement.querySelectorAll('.order-next-wheel-option'));
        allButtons.forEach((button) => button.classList.remove('selected'));

        if (!allButtons.length) return null;

        const rawCenterIndex = Math.max(
          0,
          Math.min(
            allButtons.length - 1,
            Math.round((wheelElement.scrollTop + (wheelElement.clientHeight - wheelOptionHeight) / 2) / wheelOptionHeight)
          )
        );

        let baseIndex = rawCenterIndex;
        if (infinite && options.length > 0) {
          baseIndex = rawCenterIndex % options.length;
        }

        if (options.length > 0 && options[baseIndex]?.disabled) {
          const nearestEnabled = findNearestEnabledIndex(baseIndex);
          if (nearestEnabled >= 0) {
            const shift = nearestEnabled - baseIndex;
            const adjustedIndex = Math.max(0, Math.min(allButtons.length - 1, rawCenterIndex + shift));
            baseIndex = nearestEnabled;
            const centeredButton = allButtons[adjustedIndex];
            centeredButton.classList.add('selected');
            return centeredButton;
          }
        }

        const centeredButton = allButtons[rawCenterIndex];
        centeredButton.classList.add('selected');
        return centeredButton;
      };

      const setWheelToValue = (value) => {
        const allButtons = Array.from(wheelElement.querySelectorAll('.order-next-wheel-option'));
        if (!allButtons.length) return;

        const fallbackValue = value || options[0]?.value;
        let baseIndex = options.findIndex((option) => option.value === fallbackValue);
        if (baseIndex < 0) return;
        if (options[baseIndex]?.disabled) {
          baseIndex = findNearestEnabledIndex(baseIndex);
          if (baseIndex < 0) return;
        }

        let renderIndex = baseIndex;
        if (infinite && options.length > 0) {
          renderIndex = Math.floor(wheelRepeatCount / 2) * options.length + baseIndex;
        }

        const targetTop = Math.max(0, renderIndex * wheelOptionHeight - (wheelElement.clientHeight - wheelOptionHeight) / 2);
        wheelElement.scrollTop = targetTop;
        selectCenteredOption();
      };

      const moveSelectionByStep = (step) => {
        if (!options.length || step === 0) return;

        const currentValue = wheelElement.dataset.selectedValue || selectedValue || options[0].value;
        const currentIndex = options.findIndex((option) => option.value === currentValue);
        const safeCurrentIndex = currentIndex >= 0 ? currentIndex : 0;

        let nextIndex = safeCurrentIndex + step;
        if (infinite) {
          nextIndex = ((nextIndex % options.length) + options.length) % options.length;
        } else {
          nextIndex = Math.max(0, Math.min(options.length - 1, nextIndex));
        }

        if (options[nextIndex]?.disabled) {
          const direction = step >= 0 ? 1 : -1;
          let probe = nextIndex;
          let foundEnabled = false;
          for (let i = 0; i < options.length; i++) {
            probe += direction;
            if (infinite) {
              probe = ((probe % options.length) + options.length) % options.length;
            }
            if (!infinite && (probe < 0 || probe >= options.length)) {
              break;
            }
            if (!options[probe]?.disabled) {
              nextIndex = probe;
              foundEnabled = true;
              break;
            }
          }

          if (!foundEnabled) {
            return;
          }
        }

        if (options[nextIndex]?.disabled) {
          return;
        }

        const nextValue = options[nextIndex].value;
        wheelElement.dataset.selectedValue = nextValue;
        setWheelToValue(nextValue);
        onSelect(nextValue);
      };

      setWheelToValue(selectedValue);

      wheelElement.onwheel = (event) => {
        event.preventDefault();
        if (event.deltaY > 0) {
          moveSelectionByStep(1);
        } else if (event.deltaY < 0) {
          moveSelectionByStep(-1);
        }
      };

      wheelElement.onscroll = () => {
        clearTimeout(wheelElement._scrollSnapTimeout);
        wheelElement._scrollSnapTimeout = setTimeout(() => {
          const centeredButton = selectCenteredOption();
          if (!centeredButton) return;

          const centeredValue = centeredButton.dataset.baseValue;

          if (infinite && options.length > 0) {
            const baseIndex = options.findIndex((option) => option.value === centeredValue);
            if (baseIndex >= 0) {
              const targetIndex = Math.floor(wheelRepeatCount / 2) * options.length + baseIndex;
              const targetTop = Math.max(0, targetIndex * wheelOptionHeight - (wheelElement.clientHeight - wheelOptionHeight) / 2);
              wheelElement.scrollTop = targetTop;
              selectCenteredOption();
            }
          }

          if (centeredValue !== (wheelElement.dataset.selectedValue || '')) {
            const centeredOption = options.find((option) => option.value === centeredValue);
            if (centeredOption?.disabled) {
              setWheelToValue(wheelElement.dataset.selectedValue || selectedValue);
              return;
            }
            onSelect(centeredValue);
          }
        }, 80);
      };

      if (!infinite) {
        const selectedOption = wheelElement.querySelector(`.order-next-wheel-option[data-base-value="${selectedValue}"]`);
        if (selectedOption) {
          selectedOption.classList.add('selected');
        }
      }
    };

    const renderOrderNextWheels = () => {
      renderWheel(orderNextDateWheel, orderNextDateOptions, selectedOrderNextDate, (value) => {
        if (value === selectedOrderNextDate) return;
        selectedOrderNextDate = value;
        rebuildHourAndMinuteOptions();
      }, false);

      renderWheel(orderNextHourWheel, orderNextHourOptions, selectedOrderNextHour, (value) => {
        if (value === selectedOrderNextHour) return;
        selectedOrderNextHour = value;
        rebuildMinuteOptions();
        renderOrderNextWheels();
      }, true);

      renderWheel(orderNextMinuteWheel, orderNextMinuteOptions, selectedOrderNextMinute, (value) => {
        if (value === selectedOrderNextMinute) return;
        selectedOrderNextMinute = value;
        renderOrderNextWheels();
      }, true);
    };

    const rebuildMinuteOptions = () => {
      if (!selectedOrderNextHour) {
        orderNextMinuteOptions = [];
        selectedOrderNextMinute = '';
        return;
      }

      const validMinutes = getMinuteOptionsForHour(selectedOrderNextHour);
      orderNextMinuteOptions = validMinutes.map((minute) => ({ value: minute, label: minute }));

      const hasSelectedMinute = orderNextMinuteOptions.some((option) => option.value === selectedOrderNextMinute);
      selectedOrderNextMinute = hasSelectedMinute ? selectedOrderNextMinute : (orderNextMinuteOptions[0]?.value || '');
    };

    const rebuildHourAndMinuteOptions = () => {
      orderNextHourOptions = [];
      for (let hour = 6; hour <= 11; hour++) {
        const value = String(hour).padStart(2, '0');
        const availableMinutes = getMinuteOptionsForHour(value, selectedOrderNextDate);
        if (availableMinutes.length === 0) {
          continue;
        }
        orderNextHourOptions.push({ value, label: value });
      }

      const hasSelectedHour = orderNextHourOptions.some((option) => option.value === selectedOrderNextHour);
      selectedOrderNextHour = hasSelectedHour ? selectedOrderNextHour : (orderNextHourOptions[0]?.value || '');

      rebuildMinuteOptions();
      renderOrderNextWheels();
    };

    const initializeOrderNextDateTimeSelectors = () => {
      if (!orderNextDateWheel || !orderNextHourWheel || !orderNextMinuteWheel) {
        return;
      }

      const now = new Date();
      orderNextDateOptions = [];
      for (let offset = 0; offset < 30 && orderNextDateOptions.length < 10; offset++) {
        const date = new Date(now);
        date.setDate(now.getDate() + offset);
        const dateIso = getIsoDate(date);
        if (!hasAvailableSlotsForDate(dateIso)) {
          continue;
        }
        orderNextDateOptions.push({
          value: dateIso,
          label: formatDateLabel(date)
        });
      }

      if (orderNextDateOptions.length > 0) {
        const firstDate = new Date(orderNextDateOptions[0].value);
        firstDate.setDate(firstDate.getDate() - 1);
        orderNextDateOptions.unshift({
          value: getIsoDate(firstDate),
          label: formatDateLabel(firstDate),
          disabled: true
        });
      }

      selectedOrderNextDate = orderNextDateOptions.find((option) => !option.disabled)?.value || '';
      rebuildHourAndMinuteOptions();
    };

    initializeOrderNextDateTimeSelectors();

    orderNextTimeCheckboxes.forEach((checkbox) => {
      checkbox.addEventListener('change', (event) => {
        if (event.target.checked) {
          orderNextTimeCheckboxes.forEach((cb) => {
            if (cb !== event.target) {
              cb.checked = false;
            }
          });
        }
        if (orderNextAsapMessage) {
          const asapCheckbox = Array.from(orderNextTimeCheckboxes).find(cb => cb.value === 'asap');
          if (asapCheckbox && asapCheckbox.checked) {
            orderNextAsapMessage.classList.add('show');
          } else {
            orderNextAsapMessage.classList.remove('show');
          }
        }
        if (orderNextLaterSelector) {
          const laterCheckbox = Array.from(orderNextTimeCheckboxes).find(cb => cb.value === 'later');
          if (laterCheckbox && laterCheckbox.checked) {
            initializeOrderNextDateTimeSelectors();
            orderNextLaterSelector.classList.add('show');
          } else {
            orderNextLaterSelector.classList.remove('show');
          }
        }
      });
    });

    orderSendContactCheckboxes.forEach((checkbox) => {
      checkbox.addEventListener('change', (event) => {
        if (event.target.checked) {
          orderSendContactCheckboxes.forEach((cb) => {
            if (cb !== event.target) {
              cb.checked = false;
            }
          });

          if (event.target.value === 'email' && orderSendEmailBox) {
            requestAnimationFrame(() => {
              orderSendEmailBox.focus();
              showVirtualKeyboard(orderSendEmailBox);
            });
          }

          if (event.target.value === 'sms' && orderSendSmsBox) {
            requestAnimationFrame(() => {
              orderSendSmsBox.focus();
              showVirtualKeyboard(orderSendSmsBox);
            });
          }
        }
      });
    });

    if (virtualKeyboard) {
      virtualKeyboard.addEventListener('mousedown', (event) => {
        event.preventDefault();
      });

      virtualKeyboard.addEventListener('click', (event) => {
        const keyButton = event.target.closest('[data-key], [data-char-key]');
        if (!keyButton) return;

        const key = keyButton.dataset.key;
        if (key === 'backspace') {
          deleteVirtualKeyboardChar();
          return;
        }
        if (key === 'shift') {
          virtualKeyboardShiftActive = !virtualKeyboardShiftActive;
          refreshVirtualKeyboardLabels();
          return;
        }
        if (key === 'space') {
          insertVirtualKeyboardText(' ');
          return;
        }
        if (key === 'enter') {
          const isOrderSendField = virtualKeyboardTarget && (
            virtualKeyboardTarget.id === 'order-send-email-box' ||
            virtualKeyboardTarget.id === 'order-send-sms-box'
          );
          if (isOrderSendField) {
            hideVirtualKeyboard();
            return;
          }
          insertVirtualKeyboardLineBreak();
          return;
        }

        const char = keyButton.dataset.charKey;
        if (!char) return;
        const outputChar = virtualKeyboardShiftActive && isKeyboardLetter(char) ? char.toUpperCase() : char;
        insertVirtualKeyboardText(outputChar);

        if (virtualKeyboardShiftActive) {
          virtualKeyboardShiftActive = false;
          refreshVirtualKeyboardLabels();
        }
      });
    }

    if (virtualKeyboardClose) {
      virtualKeyboardClose.addEventListener('click', () => {
        hideVirtualKeyboard();
        if (orderConfirmCommentBox) {
          orderConfirmCommentBox.blur();
        }
        if (orderNextCommentBox) {
          orderNextCommentBox.blur();
        }
        const selection = window.getSelection();
        if (selection) {
          selection.removeAllRanges();
        }
      });
    }

    document.addEventListener('focusin', (event) => {
      if (orderConfirmCommentBox && orderConfirmCommentBox.contains(event.target)) {
        showVirtualKeyboard(orderConfirmCommentBox);
      }
      if (orderNextCommentBox && orderNextCommentBox.contains(event.target)) {
        showVirtualKeyboard(orderNextCommentBox);
      }
      const orderSendEmailBox = document.getElementById('order-send-email-box');
      const orderSendSmsBox = document.getElementById('order-send-sms-box');
      if (orderSendEmailBox && orderSendEmailBox.contains(event.target)) {
        showVirtualKeyboard(orderSendEmailBox);
      }
      if (orderSendSmsBox && orderSendSmsBox.contains(event.target)) {
        showVirtualKeyboard(orderSendSmsBox);
      }
    });

    const orderSendEmailBoxEl = document.getElementById('order-send-email-box');
    const orderSendSmsBoxEl = document.getElementById('order-send-sms-box');
    const orderSendNoteMore = document.getElementById('order-send-note-more');
    const orderSendPrivacyBackdrop = document.getElementById('order-send-privacy-backdrop');
    const orderSendPrivacyModal = document.getElementById('order-send-privacy-modal');
    const orderSendPrivacyOk = document.getElementById('order-send-privacy-ok');

    const hideOrderSendPrivacyPopup = () => {
      if (orderSendPrivacyBackdrop) orderSendPrivacyBackdrop.classList.remove('open');
      if (orderSendPrivacyModal) orderSendPrivacyModal.classList.remove('open');
    };

    if (orderSendNoteMore) {
      orderSendNoteMore.addEventListener('click', (event) => {
        event.preventDefault();
        event.stopPropagation();
        hideVirtualKeyboard();
        if (orderSendPrivacyBackdrop) orderSendPrivacyBackdrop.classList.add('open');
        if (orderSendPrivacyModal) orderSendPrivacyModal.classList.add('open');
      });
    }

    if (orderSendPrivacyBackdrop) {
      orderSendPrivacyBackdrop.addEventListener('click', hideOrderSendPrivacyPopup);
    }

    if (orderSendPrivacyOk) {
      orderSendPrivacyOk.addEventListener('click', hideOrderSendPrivacyPopup);
    }

    [orderSendEmailBoxEl, orderSendSmsBoxEl].forEach((box) => {
      if (!box) return;
      box.addEventListener('click', (event) => {
        // Stop label default toggle when interacting with the editable box
        event.preventDefault();
        event.stopPropagation();

        const contactValue = box.id === 'order-send-email-box' ? 'email' : 'sms';
        const contactCheckbox = document.querySelector(`input[name="order-send-contact"][value="${contactValue}"]`);
        if (contactCheckbox && !contactCheckbox.checked) {
          contactCheckbox.checked = true;
          contactCheckbox.dispatchEvent(new Event('change', { bubbles: true }));
        }

        box.focus();
        showVirtualKeyboard(box);
      });
      box.addEventListener('mousedown', (event) => {
        event.stopPropagation();
      });
    });

    document.addEventListener('mousedown', (event) => {
      if (!virtualKeyboard || !virtualKeyboard.classList.contains('open')) return;
      const clickedInsideKeyboard = virtualKeyboard.contains(event.target);
      const clickedInsideComment = orderConfirmCommentBox && orderConfirmCommentBox.contains(event.target);
      const clickedInsideNextComment = orderNextCommentBox && orderNextCommentBox.contains(event.target);
      const orderSendEmailBox = document.getElementById('order-send-email-box');
      const orderSendSmsBox = document.getElementById('order-send-sms-box');
      const clickedInsideEmailBox = orderSendEmailBox && orderSendEmailBox.contains(event.target);
      const clickedInsideSmsBox = orderSendSmsBox && orderSendSmsBox.contains(event.target);
      if (!clickedInsideKeyboard && !clickedInsideComment && !clickedInsideNextComment && !clickedInsideEmailBox && !clickedInsideSmsBox) {
        hideVirtualKeyboard();
      }
    });

    if (pageOrderConfirmBack) {
      pageOrderConfirmBack.addEventListener('click', (event) => {
        event.stopPropagation();
        hideVirtualKeyboard();
        if (pageOrderConfirm) pageOrderConfirm.style.display = 'none';
        resetBreakfastState();
        syncBreakfastCartState();
        if (pageBreakfast) pageBreakfast.style.display = 'flex';
      });
    }

    const leaveShopBackdrop = document.getElementById('leave-shop-backdrop');
    const leaveShopModal = document.getElementById('leave-shop-modal');
    const leaveShopCancel = document.getElementById('leave-shop-cancel');
    const leaveShopOk = document.getElementById('leave-shop-ok');
    let breakfastRunningTotal = 0;
    let breakfastCartItems = [];
    let breakfastCartItemId = 1;
    let virtualKeyboardTarget = null;
    let virtualKeyboardShiftActive = false;

    const isKeyboardLetter = (char) => /^[a-zäöü]$/i.test(char);

    const refreshVirtualKeyboardLabels = () => {
      if (!virtualKeyboard) return;
      virtualKeyboard.querySelectorAll('[data-char-key]').forEach((keyButton) => {
        const char = keyButton.dataset.charKey;
        keyButton.textContent = virtualKeyboardShiftActive && isKeyboardLetter(char) ? char.toUpperCase() : char;
      });

      if (virtualKeyboardShift) {
        virtualKeyboardShift.classList.toggle('shift-active', virtualKeyboardShiftActive);
      }
    };

    const keepCaretVisibleAboveKeyboard = () => {
      if (!virtualKeyboardTarget || !virtualKeyboard || !virtualKeyboard.classList.contains('open')) return;

      const selection = window.getSelection();
      if (!selection || selection.rangeCount === 0) return;
      const range = selection.getRangeAt(0).cloneRange();
      range.collapse(true);

      const caretRect = range.getBoundingClientRect();
      const targetRect = virtualKeyboardTarget.getBoundingClientRect();
      const keyboardRect = virtualKeyboard.getBoundingClientRect();

      if (!caretRect || (!caretRect.top && !caretRect.bottom)) {
        virtualKeyboardTarget.scrollTop = virtualKeyboardTarget.scrollHeight;
        return;
      }

      const visibleTop = targetRect.top + 10;
      const visibleBottom = Math.min(targetRect.bottom - 10, keyboardRect.top - 10);

      if (caretRect.bottom > visibleBottom) {
        const extra = (caretRect.bottom - visibleBottom) + 24;
        virtualKeyboardTarget.scrollTop += extra;
      } else if (caretRect.top < visibleTop) {
        virtualKeyboardTarget.scrollTop -= (visibleTop - caretRect.top) + 14;
      }
    };

    const showVirtualKeyboard = (target) => {
      if (!virtualKeyboard || !target) return;
      if (virtualKeyboardTarget && virtualKeyboardTarget !== target) {
        virtualKeyboardTarget.classList.remove('keyboard-open-target');
      }
      virtualKeyboardTarget = target;
      virtualKeyboardTarget.classList.add('keyboard-open-target');
      virtualKeyboard.classList.add('open');
      refreshVirtualKeyboardLabels();
      requestAnimationFrame(keepCaretVisibleAboveKeyboard);
    };

    const hideVirtualKeyboard = () => {
      if (!virtualKeyboard) return;
      if (virtualKeyboardTarget) {
        virtualKeyboardTarget.classList.remove('keyboard-open-target');
      }
      virtualKeyboard.classList.remove('open');
      virtualKeyboardTarget = null;
      virtualKeyboardShiftActive = false;
      refreshVirtualKeyboardLabels();
    };

    const ensureCaretInsideTarget = () => {
      if (!virtualKeyboardTarget) return false;
      const selection = window.getSelection();
      if (!selection) return false;

      if (selection.rangeCount > 0) {
        const range = selection.getRangeAt(0);
        if (virtualKeyboardTarget.contains(range.commonAncestorContainer)) {
          return true;
        }
      }

      const range = document.createRange();
      range.selectNodeContents(virtualKeyboardTarget);
      range.collapse(false);
      selection.removeAllRanges();
      selection.addRange(range);
      return true;
    };

    const insertVirtualKeyboardText = (text) => {
      if (!virtualKeyboardTarget) return;
      virtualKeyboardTarget.focus();
      if (!ensureCaretInsideTarget()) return;

      const selection = window.getSelection();
      if (!selection || selection.rangeCount === 0) return;
      const range = selection.getRangeAt(0);
      range.deleteContents();
      const textNode = document.createTextNode(text);
      range.insertNode(textNode);
      range.setStartAfter(textNode);
      range.collapse(true);
      selection.removeAllRanges();
      selection.addRange(range);
      requestAnimationFrame(keepCaretVisibleAboveKeyboard);
    };

    const insertVirtualKeyboardLineBreak = () => {
      if (!virtualKeyboardTarget) return;
      virtualKeyboardTarget.focus();
      if (!ensureCaretInsideTarget()) return;

      const selection = window.getSelection();
      if (!selection || selection.rangeCount === 0) return;
      const range = selection.getRangeAt(0);
      range.deleteContents();
      const br = document.createElement('br');
      range.insertNode(br);

      // In contenteditable, a <br> as the last node is not rendered as a new line.
      // When the inserted <br> has no meaningful content after it, we need a sentinel
      // <br> so the cursor visibly appears on the new line.
      let hasContentAfter = false;
      let sibling = br.nextSibling;
      while (sibling) {
        if (sibling.nodeType === Node.ELEMENT_NODE) { hasContentAfter = true; break; }
        if (sibling.nodeType === Node.TEXT_NODE && sibling.textContent.length > 0) { hasContentAfter = true; break; }
        sibling = sibling.nextSibling;
      }

      if (!hasContentAfter) {
        const sentinel = document.createElement('br');
        br.parentNode.insertBefore(sentinel, br.nextSibling || null);
        range.setStartBefore(sentinel);
      } else {
        range.setStartAfter(br);
      }

      range.collapse(true);
      selection.removeAllRanges();
      selection.addRange(range);
      requestAnimationFrame(keepCaretVisibleAboveKeyboard);
    };

    const deleteVirtualKeyboardChar = () => {
      if (!virtualKeyboardTarget) return;
      virtualKeyboardTarget.focus();
      if (!ensureCaretInsideTarget()) return;
      document.execCommand('delete', false, null);
      requestAnimationFrame(keepCaretVisibleAboveKeyboard);
    };

    const getBreakfastCartName = () => {
      const activeMenu = [breakfastMenuKontinental, breakfastMenuAmerikanisch, breakfastMenuBauraulac].find((item) => item && item.classList.contains('active'));
      return activeMenu ? activeMenu.textContent.trim() : 'Frühstück';
    };

    const renderOrderConfirmSummary = () => {
      if (!orderConfirmCartList) return;

      if (breakfastCartItems.length === 0) {
        orderConfirmCartList.innerHTML = '<p class="order-confirm-empty">Noch keine Produkte im Warenkorb.</p>';
        return;
      }

      orderConfirmCartList.innerHTML = breakfastCartItems.map((item) => `
        <div class="order-confirm-cart-item" data-cart-item-id="${item.id}">
          <div class="order-confirm-product-name">${item.name}</div>
          <div class="order-confirm-item-controls">
            <button class="order-confirm-qty-btn" type="button" data-cart-action="decrease" aria-label="Menge verringern"><span>-</span></button>
            <span class="order-confirm-item-qty">${item.quantity}</span>
            <button class="order-confirm-qty-btn" type="button" data-cart-action="increase" aria-label="Menge erhöhen"><span>+</span></button>
            <span class="order-confirm-item-price">CHF ${item.totalPrice}</span>
            <button class="order-confirm-remove-btn" type="button" data-cart-action="remove" aria-label="Produkt entfernen"><span>×</span></button>
          </div>
        </div>
      `).join('');
    };

    const renderOrderConfirmComments = () => {
      if (!orderConfirmCommentList) return;

      const summaryItems = breakfastCartItems.filter((item) => item.summary && item.itemType !== 'addon');

      if (summaryItems.length === 0) {
        orderConfirmCommentList.innerHTML = '<p class="order-confirm-comment-item">Noch keine Zusammenfassung vorhanden.</p>';
        return;
      }

      const applyCurrentAddOnsToSummary = (baseItem) => {
        const groupAddOnNames = breakfastCartItems
          .filter((item) => item.itemType === 'addon' && item.groupId === baseItem.groupId)
          .map((item) => item.name);

        let summaryText = baseItem.summary || '';
        const hasAdditivesLine = /\* Zusätze: .*/.test(summaryText);

        if (groupAddOnNames.length > 0) {
          if (hasAdditivesLine) {
            summaryText = summaryText.replace(/\* Zusätze: .*/, `* Zusätze: ${groupAddOnNames.join(', ')}`);
          } else {
            summaryText += `\n* Zusätze: ${groupAddOnNames.join(', ')}`;
          }
        }

        return summaryText;
      };

      orderConfirmCommentList.innerHTML = summaryItems.map((item) => `
        <p class="order-confirm-comment-item">${item.name}\n${applyCurrentAddOnsToSummary(item)}</p>
      `).join('');
    };

    const syncBreakfastCartState = () => {
      breakfastRunningTotal = breakfastCartItems.reduce((sum, item) => sum + item.totalPrice, 0);
      const isCartOpen = breakfastRunningTotal > 0;
      if (breakfastOrderSummaryTotal) {
        breakfastOrderSummaryTotal.textContent = `CHF ${breakfastRunningTotal}`;
      }
      if (breakfastOrderSummaryBar) {
        breakfastOrderSummaryBar.classList.toggle('open', isCartOpen);
      }
      if (breakfastAlacarteContent) {
        breakfastAlacarteContent.classList.toggle('cart-open', isCartOpen);
      }
      if (orderConfirmGrandTotal) {
        orderConfirmGrandTotal.textContent = `CHF ${breakfastRunningTotal}`;
      }
      renderOrderConfirmSummary();
      renderOrderConfirmComments();
    };

    const setBreakfastCartQuantity = (itemId, nextQuantity) => {
      const item = breakfastCartItems.find((cartItem) => cartItem.id === itemId);
      if (!item) return;

      const safeQuantity = Math.max(0, nextQuantity);
      item.quantity = safeQuantity;
      item.totalPrice = item.unitPrice * safeQuantity;
      syncBreakfastCartState();
    };

    if (orderConfirmCartList) {
      orderConfirmCartList.addEventListener('click', (event) => {
        const actionButton = event.target.closest('[data-cart-action]');
        if (!actionButton) return;

        const cartItemRow = actionButton.closest('[data-cart-item-id]');
        if (!cartItemRow) return;
        const itemId = Number(cartItemRow.dataset.cartItemId);
        const item = breakfastCartItems.find((cartItem) => cartItem.id === itemId);
        if (!item) return;

        const action = actionButton.dataset.cartAction;
        if (action === 'decrease') {
          setBreakfastCartQuantity(itemId, item.quantity - 1);
        } else if (action === 'increase') {
          setBreakfastCartQuantity(itemId, item.quantity + 1);
        } else if (action === 'remove') {
          if (item.itemType === 'base') {
            breakfastCartItems = breakfastCartItems.filter((cartItem) => cartItem.groupId !== item.groupId);
          } else {
            breakfastCartItems = breakfastCartItems.filter((cartItem) => cartItem.id !== itemId);
          }
          syncBreakfastCartState();
        }
      });
    }

    syncBreakfastCartState();

    const closeLeaveShopModal = () => {
      if (leaveShopModal) leaveShopModal.classList.remove('open');
      if (leaveShopBackdrop) leaveShopBackdrop.classList.remove('open');
    };

    const handleBreakfastExit = () => {
      if (breakfastRunningTotal > 0) {
        if (leaveShopBackdrop) leaveShopBackdrop.classList.add('open');
        if (leaveShopModal) leaveShopModal.classList.add('open');
        return;
      }
      returnToSlides();
    };

    [backBreakfast, backSpeisekarte, backNachtkarte].forEach((btn) => {
      if (btn) {
        btn.addEventListener('click', (event) => {
          event.stopPropagation();
          if (btn === backBreakfast) {
            handleBreakfastExit();
          } else {
            returnToSlides();
          }
        });
        btn.addEventListener('keydown', (event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            if (btn === backBreakfast) {
              handleBreakfastExit();
            } else {
              returnToSlides();
            }
          }
        });
      }
    });

    if (leaveShopCancel) {
      leaveShopCancel.addEventListener('click', () => {
        closeLeaveShopModal();
      });
    }

    if (leaveShopOk) {
      leaveShopOk.addEventListener('click', () => {
        breakfastCartItems = [];
        syncBreakfastCartState();
        closeLeaveShopModal();
        returnToSlides();
      });
    }

    [breakfastMenuKontinental, breakfastMenuAmerikanisch, breakfastMenuBauraulac].forEach((item) => {
      if (item && breakfastDefaultContent && breakfastEmptyContent) {
        item.addEventListener('click', () => {
          [breakfastMenuKontinental, breakfastMenuAmerikanisch, breakfastMenuBauraulac].forEach((menu) => {
            if (menu) menu.classList.remove('active');
          });
          item.classList.add('active');
          breakfastDefaultContent.style.display = 'none';
          breakfastEmptyContent.style.display = 'block';

          if (breakfastKontinentalContent) {
            breakfastKontinentalContent.classList.toggle('active', item.id === 'breakfast-menu-kontinental');
          }
          if (breakfastAmerikanischContent) {
            breakfastAmerikanischContent.classList.toggle('active', item.id === 'breakfast-menu-amerikanisch');
          }
          if (breakfastPlaceholderContent) {
            breakfastPlaceholderContent.classList.toggle('active', item.id === 'breakfast-menu-bauraulac');
          }
          if (breakfastOrderSummaryBar) {
            breakfastOrderSummaryBar.classList.toggle('open', breakfastRunningTotal > 0);
          }
        });
      }
    });

    if (breakfastPlusButtons.length > 0 && halfPopup) {
      const halfPopup2 = document.getElementById('half-popup-2');
      const halfPopup3 = document.getElementById('half-popup-3');
      const halfPopup4 = document.getElementById('half-popup-4');
      const halfPopup5 = document.getElementById('half-popup-5');
      const halfPopup6 = document.getElementById('half-popup-6');
      const halfPopup7 = document.getElementById('half-popup-7');
      const halfPopup8 = document.getElementById('half-popup-8');
      const halfPopup9 = document.getElementById('half-popup-9');
      const halfPopup10 = document.getElementById('half-popup-10');
      const halfPopup11 = document.getElementById('half-popup-11');
      const halfPopup12 = document.getElementById('half-popup-12');
      const halfPopup13 = document.getElementById('half-popup-13');
      const halfPopup14 = document.getElementById('half-popup-14');
      const halfPopup15 = document.getElementById('half-popup-15');
      const halfPopup16 = document.getElementById('half-popup-16');
      const halfPopup17 = document.getElementById('half-popup-17');
      const halfPopup18 = document.getElementById('half-popup-18');
      const breakfastFlowPopups = [
        halfPopup,
        halfPopup2,
        halfPopup3,
        halfPopup4,
        halfPopup5,
        halfPopup6,
        halfPopup7,
        halfPopup8,
        halfPopup9,
        halfPopup10,
        halfPopup11,
        halfPopup12,
        halfPopup13,
        halfPopup14,
        halfPopup15,
        halfPopup16,
        halfPopup17,
        halfPopup18
      ];
      const popup3Title = halfPopup3 ? halfPopup3.querySelector('.popup-title') : null;

      const setFlowClassesOnPopups = (isBaurFlow, isAmericanFlow, isKontinentalFlow) => {
        breakfastFlowPopups.forEach((popupEl) => {
          if (!popupEl) return;
          popupEl.classList.toggle('baur-flow', isBaurFlow);
          popupEl.classList.toggle('american-flow', isAmericanFlow);
          popupEl.classList.toggle('kontinental-flow', isKontinentalFlow);
        });
      };

      const ensureBaurCloseButtons = () => {
        breakfastFlowPopups.forEach((popupEl) => {
          if (!popupEl) return;
          if (popupEl.querySelector('.popup-baur-close-test')) return;

          const closeBtn = document.createElement('button');
          closeBtn.type = 'button';
          closeBtn.className = 'popup-baur-close-test';
          closeBtn.setAttribute('aria-label', 'Schließen');
          closeBtn.innerHTML = '&times;';
          popupEl.appendChild(closeBtn);
        });
      };

      ensureBaurCloseButtons();

      breakfastPlusButtons.forEach((button) => {
        button.addEventListener('click', () => {
          isAmericanBreakfastFlow = !!button.closest('#breakfast-amerikanisch-content');
          isBaurAuLacBreakfastFlow = !!button.closest('#breakfast-placeholder-content');
          const isKontinentalBreakfastFlow = !!button.closest('#breakfast-kontinental-content');
          setFlowClassesOnPopups(isBaurAuLacBreakfastFlow, isAmericanBreakfastFlow, isKontinentalBreakfastFlow);
          if (halfPopupBackdrop) halfPopupBackdrop.classList.add('open');
          halfPopup.classList.add('open');
        });
      });

      const popupWeiter = document.getElementById('popup-weiter');
      const popupAbbrechen = document.getElementById('popup-abbrechen');
      const popup2Zuruck = document.getElementById('popup2-zuruck');
      const popup2Abbrechen = document.getElementById('popup2-abbrechen');
      const popup2Weiter = document.getElementById('popup2-weiter');
      const popup3Zuruck = document.getElementById('popup3-zuruck');
      const popup3Abbrechen = document.getElementById('popup3-abbrechen');
      const popup3Weiter = document.getElementById('popup3-weiter');
      const popup4Zuruck = document.getElementById('popup4-zuruck');
      const popup4Abbrechen = document.getElementById('popup4-abbrechen');
      const popup4Weiter = document.getElementById('popup4-weiter');
      const popup5Zuruck = document.getElementById('popup5-zuruck');
      const popup5Abbrechen = document.getElementById('popup5-abbrechen');
      const popup5Weiter = document.getElementById('popup5-weiter');
      const popup5SummaryList = document.getElementById('popup5-summary-list');
      const popup6Zuruck = document.getElementById('popup6-zuruck');
      const popup6Abbrechen = document.getElementById('popup6-abbrechen');
      const popup6Weiter = document.getElementById('popup6-weiter');
      const popup7Zuruck = document.getElementById('popup7-zuruck');
      const popup7Abbrechen = document.getElementById('popup7-abbrechen');
      const popup7Weiter = document.getElementById('popup7-weiter');
      const popup8Zuruck = document.getElementById('popup8-zuruck');
      const popup8Abbrechen = document.getElementById('popup8-abbrechen');
      const popup8Weiter = document.getElementById('popup8-weiter');
      const popup9Zuruck = document.getElementById('popup9-zuruck');
      const popup9Abbrechen = document.getElementById('popup9-abbrechen');
      const popup9Weiter = document.getElementById('popup9-weiter');
      const popup10Zuruck = document.getElementById('popup10-zuruck');
      const popup10Abbrechen = document.getElementById('popup10-abbrechen');
      const popup10Weiter = document.getElementById('popup10-weiter');
      const popup11Zuruck = document.getElementById('popup11-zuruck');
      const popup11Abbrechen = document.getElementById('popup11-abbrechen');
      const popup11Weiter = document.getElementById('popup11-weiter');
      const popup12Zuruck = document.getElementById('popup12-zuruck');
      const popup12Abbrechen = document.getElementById('popup12-abbrechen');
      const popup12Weiter = document.getElementById('popup12-weiter');
      const popup13Zuruck = document.getElementById('popup13-zuruck');
      const popup13Abbrechen = document.getElementById('popup13-abbrechen');
      const popup13Weiter = document.getElementById('popup13-weiter');
      const popup14Zuruck = document.getElementById('popup14-zuruck');
      const popup14Abbrechen = document.getElementById('popup14-abbrechen');
      const popup14Weiter = document.getElementById('popup14-weiter');
      const popup15Zuruck = document.getElementById('popup15-zuruck');
      const popup15Abbrechen = document.getElementById('popup15-abbrechen');
      const popup15Weiter = document.getElementById('popup15-weiter');
      const popup16Zuruck = document.getElementById('popup16-zuruck');
      const popup16Abbrechen = document.getElementById('popup16-abbrechen');
      const popup16Weiter = document.getElementById('popup16-weiter');
      const popup17Zuruck = document.getElementById('popup17-zuruck');
      const popup17Abbrechen = document.getElementById('popup17-abbrechen');
      const popup17Weiter = document.getElementById('popup17-weiter');
      const popup18Zuruck = document.getElementById('popup18-zuruck');
      const popup18Abbrechen = document.getElementById('popup18-abbrechen');
      const popup18Weiter = document.getElementById('popup18-weiter');
      const popup2Options = document.querySelectorAll('[data-popup2-option]');
      const popup3Options = document.querySelectorAll('[data-popup3-option]');
      const popup4Options = document.querySelectorAll('[data-popup4-option]');
      const popup6Options = document.querySelectorAll('[data-popup6-option]');
      const popup7Options = document.querySelectorAll('[data-popup7-option]');
      const popup8Options = document.querySelectorAll('[data-popup8-option]');
      const popup9Options = document.querySelectorAll('[data-popup9-option]');
      const popup10Options = document.querySelectorAll('[data-popup10-option]');
      const popup11Options = document.querySelectorAll('[data-popup11-option]');
      const popup12Options = document.querySelectorAll('[data-popup12-option]');
      const popup13Options = document.querySelectorAll('[data-popup13-option]');
      const popup14Options = document.querySelectorAll('[data-popup14-option]');
      const popup15Options = document.querySelectorAll('[data-popup15-option]');
      const popup16Options = document.querySelectorAll('[data-popup16-option]');
      const popup17Options = document.querySelectorAll('[data-popup17-option]');
      const popup18Options = document.querySelectorAll('[data-popup18-option]');
      const popup2DecafToggle = document.getElementById('popup2-decaf-toggle');
      let popup4Source = 'popup2';
      let popup3Source = 'popup2';
      let popup7Source = 'popup6';
      let popup10Source = 'popup6';
      let popup11Source = 'popup3';
      let popup12Source = 'popup11';
      let popup13Source = 'popup12';
      let popup14Source = 'popup4';
      let popup15Source = 'popup14';
      let popup16Source = 'popup14';
      let popup17Source = 'popup14';
      let popup18Source = 'popup15';
      let popup5Source = 'popup4';
      let isAmericanBreakfastFlow = false;
      let isBaurAuLacBreakfastFlow = false;
      let isAlacarteGetraenkeFlow = false;
      const addOnPriceMap = {
        'Smoothies': 26,
        'Grüner Smoothie': 26,
        'Ingwer & Zitronen Shot': 9,
        'Frischer Apfelsaft': 14,
        'Extra Croissant': 4,
        'Pain au Chocolat': 4,
        'Birchermüesli': 13,
        Speck: 11,
        Räucherlachs: 29,
        Käseteller: 22,
        'Joghurt Natur': 6,
        Fruchtsalat: 16,
        'Gemischte Beeren': 27,
        // Frische Obstsäfte prices
        'Orangensaft': 16,
        'Grapefruitsaft': 16,
        'Ananassaft': 26,
        'Cranberrysaft': 9,
        'Zitronensaft': 9,
        'Tomatensaft': 9,
        'Roter Apfelsaft': 14,
        'Grüner Apfelsaft': 14,
        'Karottensaft': 16,
        'Kiwisaft': 26,
        'Mangosaft': 26,
        'Selleriesaft': 16,
        'Birnensaft': 14
      };
      const baseBreakfastPriceKontinental = 44;
      const baseBreakfastPriceAmerikanisch = 56;
      const orderSelection = {
        category: '',
        product: '',
        decaf: false,
        milkTemperature: '',
        milkType: '',
        teaDrinkExtras: [],
        additives: [],
        chocolateTemperature: '',
        cereal: '',
        cerealMilkTemperature: '',
        cerealMilkType: '',
        eierspeise: '',
        kochzeit: '',
        zubereitungsart: '',
        spiegeleier_zubereitungsart: '',
        weitereBstandteile: []
      };

      const updateBreakfastOrderSummary = () => {
        if (breakfastOrderSummaryTotal) {
          breakfastOrderSummaryTotal.textContent = `CHF ${breakfastRunningTotal}`;
        }
        if (breakfastOrderSummaryBar) {
          breakfastOrderSummaryBar.classList.toggle('open', breakfastRunningTotal > 0);
        }
      };

      const getCurrentBaseBreakfastPrice = () => {
        return isAmericanBreakfastFlow ? baseBreakfastPriceAmerikanisch : baseBreakfastPriceKontinental;
      };

      const getCurrentSelectionTotal = () => {
        const addOnsTotal = orderSelection.additives.reduce((sum, addOnName) => sum + (addOnPriceMap[addOnName] || 0), 0);
        return getCurrentBaseBreakfastPrice() + addOnsTotal;
      };

      const buildOrderSummaryEntries = () => {
        const milkTypeMap = {
          'Normale Milch': 'normale Milch',
          'Laktosefreie Milch': 'laktosefreie Milch',
          Magermilch: 'Magermilch',
          Mandelmilch: 'Mandelmilch',
          Hafermilch: 'Hafermilch',
          Sojamilch: 'Sojamilch',
          Rahm: 'Rahm'
        };
        const orderedParts = [];
        if (orderSelection.product) {
          orderedParts.push(orderSelection.product);
        }
        if (orderSelection.decaf) {
          orderedParts.push('entkoffeiniert');
        }
        if (orderSelection.category === 'Schokolade' && (orderSelection.chocolateTemperature === 'Heiss' || orderSelection.chocolateTemperature === 'Kalt')) {
          orderedParts.push(orderSelection.chocolateTemperature === 'Heiss' ? 'heiß' : 'kalt');
        }
        if (orderSelection.milkType === 'Rahm') {
          orderedParts.push('Rahm');
        } else if (orderSelection.milkTemperature === 'Heisse' || orderSelection.milkTemperature === 'Kalte') {
          const tempText = orderSelection.milkTemperature === 'Heisse' ? 'heiße' : 'kalte';
          const milkText = milkTypeMap[orderSelection.milkType] || orderSelection.milkType || 'Milch';
          orderedParts.push(`${tempText} ${milkText}`);
        } else if (orderSelection.milkType && orderSelection.milkTemperature !== 'Nein') {
          const milkText = milkTypeMap[orderSelection.milkType] || orderSelection.milkType;
          orderedParts.push(milkText);
        }
        if (orderSelection.category === 'Tee' && orderSelection.teaDrinkExtras.length) {
          orderedParts.push(...orderSelection.teaDrinkExtras);
        }

        const drinkText = orderedParts.length ? orderedParts.join(', ') : '-';

        let cerealCombined = '';
        if (orderSelection.cereal) {
          cerealCombined = orderSelection.cereal;
          if (orderSelection.cerealMilkTemperature) {
            cerealCombined += `, ${orderSelection.cerealMilkTemperature}`;
          }
          if (orderSelection.cerealMilkType) {
            cerealCombined += ` ${orderSelection.cerealMilkType}`;
          }
        }

        const eierspeisePreparationText = orderSelection.zubereitungsart || orderSelection.spiegeleier_zubereitungsart || '';
        let eierspeiseCombined = '';
        if (orderSelection.eierspeise) {
          eierspeiseCombined = orderSelection.eierspeise;
          if (eierspeisePreparationText) {
            eierspeiseCombined += ` ${eierspeisePreparationText}`;
          }
          if (orderSelection.weitereBstandteile.length) {
            eierspeiseCombined += `, ${orderSelection.weitereBstandteile.join(', ')}`;
          }
        }

        let inklusiveText = 'Frischer Orangensaft, Brötchen & Croissant, Marmelade, Honig und Butter.';
        if (isAmericanBreakfastFlow) {
          inklusiveText = 'Frischer Orangensaft, Brötchen, Croissant, Dänischer Plunder, Muffin, Marmelade, Honig und Butter.';
        } else if (isBaurAuLacBreakfastFlow) {
          inklusiveText = 'Exotische Früchte, frische Melone, hausgemachtes Birchermüesli, Dänischer Plunder, Muffin, Käseteller, frischer Orangensaft, Brötchen, Croissant, Marmelade, Honig und Butter.';
        }
        const summaryEntries = [
          { label: 'Getränk', value: drinkText },
          { label: 'Inclusive', value: inklusiveText }
        ];

        if (cerealCombined) {
          summaryEntries.push({ label: 'Cerealien', value: cerealCombined });
        }
        if (eierspeiseCombined) {
          summaryEntries.push({ label: 'Eierspeise', value: eierspeiseCombined });
        }
        if (orderSelection.kochzeit) {
          summaryEntries.push({ label: 'Kochzeit', value: orderSelection.kochzeit });
        }
        if (orderSelection.additives.length) {
          summaryEntries.push({ label: 'Zusätze', value: orderSelection.additives.join(', ') });
        }

        return summaryEntries;
      };

      const buildOrderCommentSummary = () => {
        return buildOrderSummaryEntries()
          .map((entry) => `* ${entry.label}: ${entry.value}`)
          .join('\n');
      };

      const renderPopup5Summary = () => {
        if (!popup5SummaryList) return;
        const summaryEntries = buildOrderSummaryEntries();
        const summaryLines = summaryEntries
          .map((entry) => `<li class="popup-summary-item"><span class="popup-summary-label">${entry.label}:</span>${entry.value}</li>`)
          .join('');

        popup5SummaryList.innerHTML = `
          <ul>
            ${summaryLines}
          </ul>
        `;
      };
      const resetPopup2State = () => {
	      popup2Options.forEach(b => b.classList.remove('selected'));
        if (popup2Weiter) popup2Weiter.classList.remove('enabled');
        if (popup2DecafToggle) popup2DecafToggle.checked = false;
	    };

      const resetPopup3State = () => {
        popup3Options.forEach(b => b.classList.remove('selected'));
        if (popup3Weiter) popup3Weiter.classList.remove('enabled');
      };

      const resetPopup4State = () => {
        popup4Options.forEach(b => b.classList.remove('selected'));
        if (popup4Weiter) popup4Weiter.classList.remove('enabled');
      };

      const resetPopup5State = () => {
        if (popup5SummaryList) popup5SummaryList.innerHTML = '';
      };

      const resetPopup6State = () => {
        popup6Options.forEach(b => b.classList.remove('selected'));
        if (popup6Weiter) popup6Weiter.classList.remove('enabled');
      };

      const resetPopup7State = () => {
        popup7Options.forEach(b => b.classList.remove('selected'));
      };

      const resetPopup8State = () => {
        popup8Options.forEach(b => b.classList.remove('selected'));
        if (popup8Weiter) popup8Weiter.classList.remove('enabled');
      };

      const resetPopup9State = () => {
        popup9Options.forEach(b => b.classList.remove('selected'));
        if (popup9Weiter) popup9Weiter.classList.remove('enabled');
      };

      const resetPopup10State = () => {
        popup10Options.forEach(b => b.classList.remove('selected'));
      };

      const resetPopup11State = () => {
        popup11Options.forEach(b => b.classList.remove('selected'));
        if (popup11Weiter) popup11Weiter.classList.remove('enabled');
      };

      const resetPopup12State = () => {
        popup12Options.forEach(b => b.classList.remove('selected'));
        if (popup12Weiter) popup12Weiter.classList.remove('enabled');
      };

      const resetPopup13State = () => {
        popup13Options.forEach(b => b.classList.remove('selected'));
        if (popup13Weiter) popup13Weiter.classList.remove('enabled');
      };

      const resetPopup14State = () => {
        popup14Options.forEach(b => b.classList.remove('selected'));
        if (popup14Weiter) popup14Weiter.classList.remove('enabled');
      };

      const resetPopup15State = () => {
        popup15Options.forEach(b => b.classList.remove('selected'));
        if (popup15Weiter) popup15Weiter.classList.remove('enabled');
      };

      const resetPopup16State = () => {
        popup16Options.forEach(b => b.classList.remove('selected'));
        if (popup16Weiter) popup16Weiter.classList.remove('enabled');
      };

      const resetPopup17State = () => {
        popup17Options.forEach(b => b.classList.remove('selected'));
        if (popup17Weiter) popup17Weiter.classList.remove('enabled');
      };

      const resetPopup18State = () => {
        popup18Options.forEach(b => b.classList.remove('selected'));
      };

      const openNextAfterDrinkFlow = (source) => {
        if (isAlacarteGetraenkeFlow) {
          renderPopup5Summary();
          if (halfPopup5) halfPopup5.classList.add('open');
          popup5Source = source;
          resetPopup5State();
          return;
        }

        if (isBaurAuLacBreakfastFlow) {
          configurePopup14Options();
          if (halfPopup14) halfPopup14.classList.add('open');
          popup14Source = source;
          resetPopup14State();
          return;
        }

        if (isAmericanBreakfastFlow) {
          if (halfPopup11) halfPopup11.classList.add('open');
          popup11Source = source;
          resetPopup11State();
          return;
        }

        if (halfPopup7) halfPopup7.classList.add('open');
        popup7Source = source;
        resetPopup7State();
      };

      const configurePopup3Options = (source) => {
        popup3Options.forEach((btn) => {
          const labelEl = btn.querySelector('.popup-option-label');
          const labelText = labelEl ? labelEl.textContent.trim() : '';
          const shouldHide = source === 'popup10' && (labelText === 'Nein' || labelText === 'Rahm');
          btn.style.display = shouldHide ? 'none' : '';
        });
      };

      const configurePopup14Options = () => {
        const popup14 = document.getElementById('half-popup-14');
        popup14Options.forEach((btn) => {
          const labelEl = btn.querySelector('.popup-option-label');
          const labelText = labelEl ? labelEl.textContent.trim() : '';
          const shouldHide = labelText === '2 Gekochte Eier' && !isBaurAuLacBreakfastFlow;
          btn.style.display = shouldHide ? 'none' : '';
        });
        if (isBaurAuLacBreakfastFlow) {
          popup14.classList.add('baur-popup-size');
        } else {
          popup14.classList.remove('baur-popup-size');
        }
      };

      const configurePopup17Options = () => {
        popup17Options.forEach((btn) => {
          const labelEl = btn.querySelector('.popup-option-label');
          const labelText = labelEl ? labelEl.textContent.trim() : '';
          const isMinuteSelectionOption = labelText === 'Garzeit in Minuten wählen' || labelText === 'Garstufe in Minuten wählen';
          const shouldHide = isMinuteSelectionOption && (isAmericanBreakfastFlow || isBaurAuLacBreakfastFlow);
          btn.style.display = shouldHide ? 'none' : '';
        });
        if (halfPopup17) {
          halfPopup17.classList.toggle('baur-popup17-size', isBaurAuLacBreakfastFlow);
          halfPopup17.classList.toggle('american-popup17-size', isAmericanBreakfastFlow);
        }
      };

      const resetOrderSelection = () => {
        orderSelection.category = '';
        orderSelection.product = '';
        orderSelection.decaf = false;
        orderSelection.milkTemperature = '';
        orderSelection.milkType = '';
        orderSelection.teaDrinkExtras = [];
        orderSelection.additives = [];
        orderSelection.chocolateTemperature = '';
        orderSelection.cereal = '';
        orderSelection.cerealMilkTemperature = '';
        orderSelection.cerealMilkType = '';
        orderSelection.eierspeise = '';
        orderSelection.kochzeit = '';
      };

      const closeBreakfastPopupFlow = () => {
        halfPopup.classList.remove('open');
        setFlowClassesOnPopups(false, false, false);
        if (halfPopup2) halfPopup2.classList.remove('open');
        if (halfPopup3) halfPopup3.classList.remove('open');
        if (halfPopup4) halfPopup4.classList.remove('open');
        if (halfPopup5) halfPopup5.classList.remove('open');
        if (halfPopup6) halfPopup6.classList.remove('open');
        if (halfPopup7) halfPopup7.classList.remove('open');
        if (halfPopup8) halfPopup8.classList.remove('open');
        if (halfPopup9) halfPopup9.classList.remove('open');
        if (halfPopup10) halfPopup10.classList.remove('open');
        if (halfPopup11) halfPopup11.classList.remove('open');
        if (halfPopup12) halfPopup12.classList.remove('open');
        if (halfPopup13) halfPopup13.classList.remove('open');
        if (halfPopup14) halfPopup14.classList.remove('open');
        if (halfPopup15) halfPopup15.classList.remove('open');
        if (halfPopup16) halfPopup16.classList.remove('open');
        if (halfPopup17) halfPopup17.classList.remove('open');
        if (halfPopup18) halfPopup18.classList.remove('open');
        if (halfPopupBackdrop) halfPopupBackdrop.classList.remove('open');
        document.querySelectorAll('[data-popup-option]').forEach(b => b.classList.remove('selected'));
        if (popupWeiter) popupWeiter.classList.remove('enabled');
        resetPopup2State();
        resetPopup3State();
        resetPopup4State();
        resetPopup5State();
        resetPopup6State();
        resetPopup7State();
        resetPopup8State();
        resetPopup9State();
        resetPopup10State();
        resetPopup11State();
        resetPopup12State();
        resetPopup13State();
        resetPopup14State();
        resetPopup15State();
        resetPopup16State();
        resetPopup17State();
        resetPopup18State();
        isAlacarteGetraenkeFlow = false;
        resetOrderSelection();
      };

      document.querySelectorAll('.popup-baur-close-test').forEach((btn) => {
        btn.addEventListener('click', closeBreakfastPopupFlow);
      });

      document.querySelectorAll('[data-popup-option]').forEach(btn => {
        btn.addEventListener('click', () => {
          document.querySelectorAll('[data-popup-option]').forEach(b => b.classList.remove('selected'));
          btn.classList.add('selected');
          if (popupWeiter) popupWeiter.classList.add('enabled');
        });
      });

      if (popupAbbrechen) {
        popupAbbrechen.addEventListener('click', () => {
          closeBreakfastPopupFlow();
        });
      }

      [
        popup2Abbrechen,
        popup3Abbrechen,
        popup4Abbrechen,
        popup6Abbrechen,
        popup7Abbrechen,
        popup8Abbrechen,
        popup9Abbrechen,
        popup10Abbrechen,
        popup11Abbrechen,
        popup12Abbrechen,
        popup13Abbrechen,
        popup14Abbrechen,
        popup15Abbrechen,
        popup16Abbrechen,
        popup17Abbrechen,
        popup18Abbrechen
      ].forEach((btn) => {
        if (!btn) return;
        btn.addEventListener('click', closeBreakfastPopupFlow);
      });

      if (popupWeiter) {
        popupWeiter.addEventListener('click', () => {
          const selectedOption = document.querySelector('[data-popup-option].selected .popup-option-label');
          const selectedText = selectedOption ? selectedOption.textContent.trim() : '';
          if (selectedText !== 'Kaffee' && selectedText !== 'Tee' && selectedText !== 'Schokolade') {
            return;
          }

          halfPopup.classList.remove('open');
          if (halfPopup2) halfPopup2.classList.remove('open');
          if (halfPopup3) halfPopup3.classList.remove('open');
          if (halfPopup4) halfPopup4.classList.remove('open');
          if (halfPopup5) halfPopup5.classList.remove('open');
          if (halfPopup6) halfPopup6.classList.remove('open');
          if (halfPopup7) halfPopup7.classList.remove('open');
          if (halfPopup8) halfPopup8.classList.remove('open');
          if (halfPopup9) halfPopup9.classList.remove('open');
          if (halfPopup10) halfPopup10.classList.remove('open');
          if (halfPopup11) halfPopup11.classList.remove('open');
          if (halfPopup12) halfPopup12.classList.remove('open');
          if (halfPopup13) halfPopup13.classList.remove('open');
          if (halfPopup14) halfPopup14.classList.remove('open');
          resetPopup2State();
          resetPopup3State();
          resetPopup4State();
          resetPopup5State();
          resetPopup6State();
          resetPopup7State();
          resetPopup8State();
          resetPopup9State();
          resetPopup10State();
          resetPopup11State();
          resetPopup12State();
          resetPopup13State();
          resetPopup14State();
          resetOrderSelection();

          if (selectedText === 'Kaffee') {
            if (halfPopup2) halfPopup2.classList.add('open');
            orderSelection.category = 'Kaffee';
          } else if (selectedText === 'Tee') {
            if (halfPopup6) halfPopup6.classList.add('open');
            orderSelection.category = 'Tee';
          } else if (selectedText === 'Schokolade') {
            if (halfPopup8) halfPopup8.classList.add('open');
            orderSelection.category = 'Schokolade';
          }
        });
      }

      popup2Options.forEach(btn => {
        btn.addEventListener('click', () => {
          popup2Options.forEach(b => b.classList.remove('selected'));
          btn.classList.add('selected');
          if (popup2Weiter) popup2Weiter.classList.add('enabled');
        });
      });

      if (popup2Weiter) {
        popup2Weiter.addEventListener('click', () => {
          const selectedOption2 = document.querySelector('[data-popup2-option].selected .popup-option-label');
          const selectedText2 = selectedOption2 ? selectedOption2.textContent.trim() : '';
          const opensPopup3 = ['Espresso', 'Doppelter Espresso', 'Americano', 'Kaffee Portion'].includes(selectedText2);
          const opensPopup4Direct = ['Espresso Macchiato', 'Cappuccino', 'Latte Macchiato'].includes(selectedText2);

          orderSelection.product = selectedText2;
          orderSelection.decaf = popup2DecafToggle ? popup2DecafToggle.checked : false;
          orderSelection.milkTemperature = '';
          orderSelection.milkType = '';

          if (opensPopup3) {
            if (halfPopup2) halfPopup2.classList.remove('open');
            if (halfPopup3) halfPopup3.classList.add('open');
            if (halfPopup3) halfPopup3.classList.remove('popup3-tea-mode');
            popup3Source = 'popup2';
            if (popup3Title) popup3Title.textContent = 'Möchten Sie Milch?';
            configurePopup3Options('popup2');
            resetPopup3State();
            return;
          }

          if (opensPopup4Direct) {
            if (halfPopup2) halfPopup2.classList.remove('open');
            if (halfPopup4) halfPopup4.classList.add('open');
            popup4Source = 'popup2';
            resetPopup4State();
            return;
          }
        });
      }

      popup3Options.forEach(btn => {
        btn.addEventListener('click', () => {
          popup3Options.forEach(b => b.classList.remove('selected'));
          btn.classList.add('selected');
          if (popup3Weiter) popup3Weiter.classList.add('enabled');
        });
      });

      if (popup3Weiter) {
        popup3Weiter.addEventListener('click', () => {
          const selectedOption3 = document.querySelector('[data-popup3-option].selected .popup-option-label');
          const selectedText3 = selectedOption3 ? selectedOption3.textContent.trim() : '';
          if (selectedText3 === 'Nein') {
            orderSelection.milkTemperature = 'Nein';
            orderSelection.milkType = '';
            if (halfPopup3) halfPopup3.classList.remove('open');
            openNextAfterDrinkFlow('popup3');
            return;
          }

          if (selectedText3 === 'Rahm') {
            orderSelection.milkTemperature = '';
            orderSelection.milkType = 'Rahm';
            if (halfPopup3) halfPopup3.classList.remove('open');
            openNextAfterDrinkFlow('popup3');
            return;
          }

          const opensPopup4FromMilk = ['Heisse', 'Kalte'].includes(selectedText3);
          if (!opensPopup4FromMilk) {
            return;
          }

          orderSelection.milkTemperature = selectedText3;
          orderSelection.milkType = '';
          if (halfPopup3) halfPopup3.classList.remove('open');
          if (halfPopup4) halfPopup4.classList.add('open');
          popup4Source = 'popup3';
          resetPopup4State();
        });
      }

      popup4Options.forEach(btn => {
        btn.addEventListener('click', () => {
          popup4Options.forEach(b => b.classList.remove('selected'));
          btn.classList.add('selected');
          if (popup4Weiter) popup4Weiter.classList.add('enabled');
        });
      });

      if (popup4Weiter) {
        popup4Weiter.addEventListener('click', () => {
          const selectedOption4 = document.querySelector('[data-popup4-option].selected .popup-option-label');
          const selectedText4 = selectedOption4 ? selectedOption4.textContent.trim() : '';
          if (!selectedText4) {
            return;
          }

          if (popup4Source === 'popup12') {
            orderSelection.cerealMilkType = selectedText4;
            if (halfPopup4) halfPopup4.classList.remove('open');
            configurePopup14Options();
            if (halfPopup14) halfPopup14.classList.add('open');
            popup14Source = 'popup4';
            resetPopup14State();
            return;
          }

          orderSelection.milkType = selectedText4;

          if (halfPopup4) halfPopup4.classList.remove('open');
          openNextAfterDrinkFlow('popup4');
        });
      }

      popup6Options.forEach(btn => {
        btn.addEventListener('click', () => {
          popup6Options.forEach(b => b.classList.remove('selected'));
          btn.classList.add('selected');
          if (popup6Weiter) popup6Weiter.classList.add('enabled');
        });
      });

      if (popup6Zuruck) {
        popup6Zuruck.addEventListener('click', () => {
          if (halfPopup6) halfPopup6.classList.remove('open');
          halfPopup.classList.add('open');
          resetPopup6State();
        });
      }

      if (popup6Weiter) {
        popup6Weiter.addEventListener('click', () => {
          const selectedOption6 = document.querySelector('[data-popup6-option].selected .popup-option-label');
          const selectedText6 = selectedOption6 ? selectedOption6.textContent.trim() : '';
          if (!selectedText6) return;
          orderSelection.product = selectedText6;
          orderSelection.teaDrinkExtras = [];
          orderSelection.additives = [];
          orderSelection.milkTemperature = '';
          orderSelection.milkType = '';
          if (halfPopup6) halfPopup6.classList.remove('open');
          if (halfPopup10) halfPopup10.classList.add('open');
          popup10Source = 'popup6';
          resetPopup10State();
        });
      }

      popup7Options.forEach(btn => {
        btn.addEventListener('click', () => {
          btn.classList.toggle('selected');
        });
      });

      if (popup7Zuruck) {
        popup7Zuruck.addEventListener('click', () => {
          if (halfPopup7) halfPopup7.classList.remove('open');
          if (popup7Source === 'popup3') {
            if (halfPopup3) halfPopup3.classList.add('open');
          } else if (popup7Source === 'popup4') {
            if (halfPopup4) halfPopup4.classList.add('open');
          } else if (popup7Source === 'popup10') {
            if (halfPopup10) halfPopup10.classList.add('open');
          } else if (popup7Source === 'popup11') {
            if (halfPopup11) halfPopup11.classList.add('open');
          } else if (popup7Source === 'popup12') {
            if (halfPopup12) halfPopup12.classList.add('open');
          } else if (popup7Source === 'popup13') {
            if (halfPopup13) halfPopup13.classList.add('open');
          } else if (popup7Source === 'popup14') {
            if (halfPopup14) halfPopup14.classList.add('open');
          } else if (popup7Source === 'popup15') {
            if (halfPopup15) halfPopup15.classList.add('open');
          } else if (popup7Source === 'popup16') {
            if (halfPopup16) halfPopup16.classList.add('open');
          } else if (popup7Source === 'popup17') {
            if (halfPopup17) halfPopup17.classList.add('open');
          } else if (popup7Source === 'popup18') {
            if (halfPopup18) halfPopup18.classList.add('open');
          } else if (popup7Source === 'popup9') {
            if (halfPopup9) halfPopup9.classList.add('open');
          } else {
            if (halfPopup6) halfPopup6.classList.add('open');
          }
          resetPopup7State();
        });
      }

      if (popup7Weiter) {
        popup7Weiter.addEventListener('click', () => {
          const selectedPopup7Additives = Array.from(document.querySelectorAll('[data-popup7-option].selected .popup-option-label'))
            .map(el => el.textContent.trim());
          orderSelection.additives = selectedPopup7Additives;
          if (halfPopup7) halfPopup7.classList.remove('open');
          if (halfPopup5) halfPopup5.classList.add('open');
          popup5Source = 'popup7';
          renderPopup5Summary();
        });
      }

      popup8Options.forEach(btn => {
        btn.addEventListener('click', () => {
          popup8Options.forEach(b => b.classList.remove('selected'));
          btn.classList.add('selected');
          if (popup8Weiter) popup8Weiter.classList.add('enabled');
        });
      });

      if (popup8Zuruck) {
        popup8Zuruck.addEventListener('click', () => {
          if (halfPopup8) halfPopup8.classList.remove('open');
          halfPopup.classList.add('open');
          resetPopup8State();
        });
      }

      if (popup8Weiter) {
        popup8Weiter.addEventListener('click', () => {
          const selectedOption8 = document.querySelector('[data-popup8-option].selected .popup-option-label');
          const selectedText8 = selectedOption8 ? selectedOption8.textContent.trim() : '';
          if (!selectedText8) return;
          orderSelection.product = selectedText8;
          orderSelection.decaf = false;
          orderSelection.milkTemperature = '';
          orderSelection.milkType = '';
          orderSelection.teaDrinkExtras = [];
          orderSelection.additives = [];
          orderSelection.chocolateTemperature = '';
          if (halfPopup8) halfPopup8.classList.remove('open');
          if (halfPopup9) halfPopup9.classList.add('open');
          resetPopup9State();
        });
      }

      popup9Options.forEach(btn => {
        btn.addEventListener('click', () => {
          popup9Options.forEach(b => b.classList.remove('selected'));
          btn.classList.add('selected');
          if (popup9Weiter) popup9Weiter.classList.add('enabled');
        });
      });

      if (popup9Zuruck) {
        popup9Zuruck.addEventListener('click', () => {
          if (halfPopup9) halfPopup9.classList.remove('open');
          if (halfPopup8) halfPopup8.classList.add('open');
          resetPopup9State();
        });
      }

      if (popup9Weiter) {
        popup9Weiter.addEventListener('click', () => {
          const selectedOption9 = document.querySelector('[data-popup9-option].selected .popup-option-label');
          const selectedText9 = selectedOption9 ? selectedOption9.textContent.trim() : '';
          if (!selectedText9) return;
          orderSelection.chocolateTemperature = selectedText9;
          if (halfPopup9) halfPopup9.classList.remove('open');
          if (halfPopup4) halfPopup4.classList.add('open');
          popup4Source = 'popup9';
          resetPopup4State();
        });
      }

      popup10Options.forEach(btn => {
        btn.addEventListener('click', () => {
          btn.classList.toggle('selected');
        });
      });

      if (popup10Zuruck) {
        popup10Zuruck.addEventListener('click', () => {
          if (halfPopup10) halfPopup10.classList.remove('open');
          if (popup10Source === 'popup9') {
            if (halfPopup9) halfPopup9.classList.add('open');
          } else {
            if (halfPopup6) halfPopup6.classList.add('open');
          }
          resetPopup10State();
        });
      }

      if (popup10Weiter) {
        popup10Weiter.addEventListener('click', () => {
          const selectedPopup10 = Array.from(document.querySelectorAll('[data-popup10-option].selected .popup-option-label'))
            .map(el => el.textContent.trim());
          const wantsMilk = selectedPopup10.includes('Milch');
          orderSelection.teaDrinkExtras = selectedPopup10.filter(item => item !== 'Milch');

          if (wantsMilk) {
            orderSelection.milkTemperature = '';
            orderSelection.milkType = '';
            if (halfPopup10) halfPopup10.classList.remove('open');
            if (halfPopup3) halfPopup3.classList.add('open');
            if (halfPopup3) halfPopup3.classList.add('popup3-tea-mode');
            popup3Source = 'popup10';
            if (popup3Title) popup3Title.textContent = 'Wie möchten Sie Ihre Milch?';
            configurePopup3Options('popup10');
            resetPopup3State();
            return;
          }

          orderSelection.milkTemperature = '';
          orderSelection.milkType = '';
          if (halfPopup10) halfPopup10.classList.remove('open');
          openNextAfterDrinkFlow('popup10');
        });
      }

      popup11Options.forEach(btn => {
        btn.addEventListener('click', () => {
          popup11Options.forEach(b => b.classList.remove('selected'));
          btn.classList.add('selected');
          if (popup11Weiter) popup11Weiter.classList.add('enabled');
        });
      });

      if (popup11Zuruck) {
        popup11Zuruck.addEventListener('click', () => {
          if (halfPopup11) halfPopup11.classList.remove('open');
          if (popup11Source === 'popup3') {
            if (halfPopup3) halfPopup3.classList.add('open');
          } else if (popup11Source === 'popup4') {
            if (halfPopup4) halfPopup4.classList.add('open');
          } else {
            if (halfPopup10) halfPopup10.classList.add('open');
          }
          resetPopup11State();
        });
      }

      if (popup11Weiter) {
        popup11Weiter.addEventListener('click', () => {
          const selectedOption11 = document.querySelector('[data-popup11-option].selected .popup-option-label');
          const selectedText11 = selectedOption11 ? selectedOption11.textContent.trim() : '';
          if (!selectedText11) return;
          orderSelection.cereal = selectedText11;
          orderSelection.cerealMilkTemperature = '';
          orderSelection.cerealMilkType = '';
          if (halfPopup11) halfPopup11.classList.remove('open');
          if (halfPopup12) halfPopup12.classList.add('open');
          popup12Source = 'popup11';
          resetPopup12State();
        });
      }

      popup12Options.forEach(btn => {
        btn.addEventListener('click', () => {
          popup12Options.forEach(b => b.classList.remove('selected'));
          btn.classList.add('selected');
          if (popup12Weiter) popup12Weiter.classList.add('enabled');
        });
      });

      if (popup12Zuruck) {
        popup12Zuruck.addEventListener('click', () => {
          if (halfPopup12) halfPopup12.classList.remove('open');
          if (popup12Source === 'popup11') {
            if (halfPopup11) halfPopup11.classList.add('open');
          } else {
            if (halfPopup11) halfPopup11.classList.add('open');
          }
          resetPopup12State();
        });
      }

      if (popup12Weiter) {
        popup12Weiter.addEventListener('click', () => {
          const selectedOption12 = document.querySelector('[data-popup12-option].selected .popup-option-label');
          const selectedText12 = selectedOption12 ? selectedOption12.textContent.trim() : '';
          if (!selectedText12) return;
          orderSelection.cerealMilkTemperature = selectedText12;
          orderSelection.cerealMilkType = '';
          if (halfPopup12) halfPopup12.classList.remove('open');
          if (halfPopup4) halfPopup4.classList.add('open');
          popup4Source = 'popup12';
          resetPopup4State();
        });
      }

      popup14Options.forEach(btn => {
        btn.addEventListener('click', () => {
          popup14Options.forEach(b => b.classList.remove('selected'));
          btn.classList.add('selected');
          if (popup14Weiter) popup14Weiter.classList.add('enabled');
        });
      });

      if (popup14Zuruck) {
        popup14Zuruck.addEventListener('click', () => {
          if (halfPopup14) halfPopup14.classList.remove('open');
          if (popup14Source === 'popup3') {
            if (halfPopup3) halfPopup3.classList.add('open');
            resetPopup3State();
          } else if (popup14Source === 'popup4') {
            if (halfPopup4) halfPopup4.classList.add('open');
            resetPopup4State();
          } else if (popup14Source === 'popup10') {
            if (halfPopup10) halfPopup10.classList.add('open');
            resetPopup10State();
          } else {
            if (halfPopup4) halfPopup4.classList.add('open');
            popup4Source = 'popup12';
            resetPopup4State();
          }
          resetPopup14State();
        });
      }

      if (popup14Weiter) {
        popup14Weiter.addEventListener('click', () => {
          const selectedOption14 = document.querySelector('[data-popup14-option].selected .popup-option-label');
          const selectedText14 = selectedOption14 ? selectedOption14.textContent.trim() : '';
          if (!selectedText14) return;
          orderSelection.eierspeise = selectedText14;
          if (halfPopup14) halfPopup14.classList.remove('open');
          if (selectedText14 === '1 Gekochtes Ei' || selectedText14 === '2 Gekochte Eier') {
            if (halfPopup15) halfPopup15.classList.add('open');
            resetPopup15State();
            return;
          }
          if (selectedText14 === 'Rührei' || selectedText14 === 'Omelette') {
            if (halfPopup16) halfPopup16.classList.add('open');
            resetPopup16State();
            return;
          }
          if (selectedText14 === '2 Spiegeleier') {
            configurePopup17Options();
            if (halfPopup17) halfPopup17.classList.add('open');
            resetPopup17State();
            return;
          }
          if (halfPopup7) halfPopup7.classList.add('open');
          popup7Source = 'popup14';
          resetPopup7State();
        });
      }

      popup16Options.forEach(btn => {
        btn.addEventListener('click', () => {
          popup16Options.forEach(b => b.classList.remove('selected'));
          btn.classList.add('selected');
          if (popup16Weiter) popup16Weiter.classList.add('enabled');
        });
      });

      if (popup16Zuruck) {
        popup16Zuruck.addEventListener('click', () => {
          if (halfPopup16) halfPopup16.classList.remove('open');
          if (halfPopup14) halfPopup14.classList.add('open');
          resetPopup16State();
        });
      }

      if (popup16Weiter) {
        popup16Weiter.addEventListener('click', () => {
          const selectedOption16 = document.querySelector('[data-popup16-option].selected .popup-option-label');
          const selectedText16 = selectedOption16 ? selectedOption16.textContent.trim() : '';
          if (!selectedText16) return;
          orderSelection.zubereitungsart = selectedText16;
          if (halfPopup16) halfPopup16.classList.remove('open');
          if (halfPopup18) halfPopup18.classList.add('open');
          popup18Source = 'popup16';
          resetPopup18State();
        });
      }

      popup17Options.forEach(btn => {
        btn.addEventListener('click', () => {
          popup17Options.forEach(b => b.classList.remove('selected'));
          btn.classList.add('selected');
          if (popup17Weiter) popup17Weiter.classList.add('enabled');
        });
      });

      if (popup17Zuruck) {
        popup17Zuruck.addEventListener('click', () => {
          if (halfPopup17) halfPopup17.classList.remove('open');
          if (halfPopup14) halfPopup14.classList.add('open');
          resetPopup17State();
        });
      }

      if (popup17Weiter) {
        popup17Weiter.addEventListener('click', () => {
          const selectedOption17 = document.querySelector('[data-popup17-option].selected .popup-option-label');
          const selectedText17 = selectedOption17 ? selectedOption17.textContent.trim() : '';
          if (!selectedText17) return;
          orderSelection.spiegeleier_zubereitungsart = selectedText17;
          if (halfPopup17) halfPopup17.classList.remove('open');
          if (halfPopup18) halfPopup18.classList.add('open');
          popup18Source = 'popup17';
          resetPopup18State();
        });
      }

      popup18Options.forEach(btn => {
        btn.addEventListener('click', () => {
          btn.classList.toggle('selected');
        });
      });

      if (popup18Zuruck) {
        popup18Zuruck.addEventListener('click', () => {
          if (halfPopup18) halfPopup18.classList.remove('open');
          if (popup18Source === 'popup15') {
            if (halfPopup15) halfPopup15.classList.add('open');
          } else if (popup18Source === 'popup16') {
            if (halfPopup16) halfPopup16.classList.add('open');
          } else if (popup18Source === 'popup17') {
            if (halfPopup17) halfPopup17.classList.add('open');
          } else {
            if (halfPopup14) halfPopup14.classList.add('open');
          }
          resetPopup18State();
        });
      }

      if (popup18Weiter) {
        popup18Weiter.addEventListener('click', () => {
          const selectedPopup18 = Array.from(document.querySelectorAll('[data-popup18-option].selected .popup-option-label'))
            .map(el => el.textContent.trim());
          orderSelection.weitereBstandteile = selectedPopup18;
          if (halfPopup18) halfPopup18.classList.remove('open');
          if (halfPopup7) halfPopup7.classList.add('open');
          popup7Source = 'popup18';
          resetPopup7State();
        });
      }

      popup15Options.forEach(btn => {
        btn.addEventListener('click', () => {
          popup15Options.forEach(b => b.classList.remove('selected'));
          btn.classList.add('selected');
          if (popup15Weiter) popup15Weiter.classList.add('enabled');
        });
      });

      if (popup15Zuruck) {
        popup15Zuruck.addEventListener('click', () => {
          if (halfPopup15) halfPopup15.classList.remove('open');
          if (halfPopup14) halfPopup14.classList.add('open');
          resetPopup15State();
        });
      }

      if (popup15Weiter) {
        popup15Weiter.addEventListener('click', () => {
          const selectedOption15 = document.querySelector('[data-popup15-option].selected .popup-option-label');
          const selectedText15 = selectedOption15 ? selectedOption15.textContent.trim() : '';
          if (!selectedText15) return;
          orderSelection.kochzeit = selectedText15;
          if (halfPopup15) halfPopup15.classList.remove('open');
          if (halfPopup18) halfPopup18.classList.add('open');
          popup18Source = 'popup15';
          resetPopup18State();
        });
      }

      if (popup2Zuruck) {
        popup2Zuruck.addEventListener('click', () => {
          if (halfPopup2) halfPopup2.classList.remove('open');
          halfPopup.classList.add('open');
        });
      }

      if (popup3Zuruck) {
        popup3Zuruck.addEventListener('click', () => {
          if (halfPopup3) halfPopup3.classList.remove('open');
          if (popup3Source === 'popup10') {
            if (halfPopup10) halfPopup10.classList.add('open');
          } else {
            if (halfPopup2) halfPopup2.classList.add('open');
          }
          resetPopup3State();
        });
      }

      if (popup4Zuruck) {
        popup4Zuruck.addEventListener('click', () => {
          if (halfPopup4) halfPopup4.classList.remove('open');
          resetPopup4State();
          if (popup4Source === 'popup3') {
            if (halfPopup3) halfPopup3.classList.add('open');
          } else if (popup4Source === 'popup9') {
            if (halfPopup9) halfPopup9.classList.add('open');
          } else if (popup4Source === 'popup10') {
            if (halfPopup10) halfPopup10.classList.add('open');
          } else if (popup4Source === 'popup12') {
            if (halfPopup12) halfPopup12.classList.add('open');
          } else {
            if (halfPopup2) halfPopup2.classList.add('open');
          }
        });
      }

      if (popup5Zuruck) {
        popup5Zuruck.addEventListener('click', () => {
          if (halfPopup5) halfPopup5.classList.remove('open');
          if (popup5Source === 'popup3') {
            if (halfPopup3) halfPopup3.classList.add('open');
          } else if (popup5Source === 'popup7') {
            if (halfPopup7) halfPopup7.classList.add('open');
          } else if (popup5Source === 'popup8') {
            if (halfPopup8) halfPopup8.classList.add('open');
          } else if (popup5Source === 'popup9') {
            if (halfPopup9) halfPopup9.classList.add('open');
          } else {
            if (halfPopup4) halfPopup4.classList.add('open');
          }
        });
      }

      if (popup5Abbrechen) {
        popup5Abbrechen.addEventListener('click', () => {
          closeBreakfastPopupFlow();
        });
      }

      if (popup5Weiter) {
        popup5Weiter.addEventListener('click', () => {
          if (orderSelection.category) {
            const basePrice = getCurrentBaseBreakfastPrice();
            const breakfastName = getBreakfastCartName();
            const cartGroupId = breakfastCartItemId;

            breakfastCartItems.push({
              id: breakfastCartItemId,
              groupId: cartGroupId,
              itemType: 'base',
              name: breakfastName,
              quantity: 1,
              unitPrice: basePrice,
              totalPrice: basePrice,
              summary: buildOrderCommentSummary()
            });
            breakfastCartItemId += 1;

            orderSelection.additives.forEach((addOnName) => {
              const addOnPrice = addOnPriceMap[addOnName] || 0;
              breakfastCartItems.push({
                id: breakfastCartItemId,
                groupId: cartGroupId,
                itemType: 'addon',
                name: addOnName,
                quantity: 1,
                unitPrice: addOnPrice,
                totalPrice: addOnPrice,
                summary: ''
              });
              breakfastCartItemId += 1;
            });

            syncBreakfastCartState();
          }
          halfPopup.classList.remove('open');
          if (halfPopup2) halfPopup2.classList.remove('open');
          if (halfPopup3) halfPopup3.classList.remove('open');
          if (halfPopup4) halfPopup4.classList.remove('open');
          if (halfPopup5) halfPopup5.classList.remove('open');
          if (halfPopup6) halfPopup6.classList.remove('open');
          if (halfPopup7) halfPopup7.classList.remove('open');
          if (halfPopup8) halfPopup8.classList.remove('open');
          if (halfPopup9) halfPopup9.classList.remove('open');
          if (halfPopup10) halfPopup10.classList.remove('open');
          if (halfPopup11) halfPopup11.classList.remove('open');
          if (halfPopup12) halfPopup12.classList.remove('open');
          if (halfPopup13) halfPopup13.classList.remove('open');
          if (halfPopup14) halfPopup14.classList.remove('open');
          if (halfPopup15) halfPopup15.classList.remove('open');
          if (halfPopup16) halfPopup16.classList.remove('open');
          if (halfPopup17) halfPopup17.classList.remove('open');
          if (halfPopup18) halfPopup18.classList.remove('open');
          if (halfPopupBackdrop) halfPopupBackdrop.classList.remove('open');
          document.querySelectorAll('[data-popup-option]').forEach(b => b.classList.remove('selected'));
          if (popupWeiter) popupWeiter.classList.remove('enabled');
          resetPopup2State();
          resetPopup3State();
          resetPopup4State();
          resetPopup5State();
          resetPopup6State();
          resetPopup7State();
          resetPopup8State();
          resetPopup9State();
          resetPopup10State();
          resetPopup11State();
          resetPopup12State();
          resetPopup13State();
          resetPopup14State();
          resetPopup15State();
          resetPopup16State();
          resetPopup17State();
          resetPopup18State();
          resetOrderSelection();
        });
      }
    }

    leftBtn.addEventListener('click', (event) => {
      event.stopPropagation();
      currentSlide = (currentSlide - 2 + maxSlide) % maxSlide + 1;
      showSlide(currentSlide);
      userOverride = true;
    });

    rightBtn.addEventListener('click', (event) => {
      event.stopPropagation();
      currentSlide = (currentSlide % maxSlide) + 1;
      showSlide(currentSlide);
      userOverride = true;
    });

    // screen top-left arrows inside alacarte detail pages go back to the alacarte grid
    document.querySelectorAll('.alacarte-detail .screen-top-left-arrow').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        document.querySelectorAll('.alacarte-detail').forEach(d => d.style.display = 'none');
        const grid = document.getElementById('alacarte-grid');
        if (grid) grid.style.display = 'grid';
      });
    });

    // screen top-left arrows on other pages mirror leftBtn (previous slide)
    const screenTopLeftArrows = Array.from(document.querySelectorAll('.screen-top-left-arrow')).filter(btn => !btn.closest('.alacarte-detail'));
    if (screenTopLeftArrows.length && leftBtn) {
      screenTopLeftArrows.forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          leftBtn.click();
        });
      });
    }

    function updateCountdown() {
      const now = new Date();
      const current = getSlideForTime();
      let nextStart = new Date(now);
      let nextMenuName = '';
      if (current === 1) {
        nextStart.setHours(11, 30, 0, 0);
        nextMenuName = 'Speisekarte';
      } else if (current === 2) {
        nextStart.setHours(22, 0, 0, 0);
        nextMenuName = 'Nachtkarte';
      } else {
        nextStart.setDate(nextStart.getDate() + 1);
        nextStart.setHours(6, 0, 0, 0);
        nextMenuName = 'Frühstück';
      }

      if (nextStart <= now) {
        nextStart = new Date(nextStart.getTime() + 24 * 60 * 60 * 1000);
      }

      const diffMs = nextStart - now;
      const totalSeconds = Math.max(0, Math.floor(diffMs / 1000));
      const hours = String(Math.floor(totalSeconds / 3600)).padStart(2, '0');
      const minutes = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, '0');
      const seconds = String(totalSeconds % 60).padStart(2, '0');

      if (timeInfo) {
        timeInfo.innerText = `Zeit bis zum nächsten Menü: ${hours}:${minutes}:${seconds}\nNächstes Menü: ${nextMenuName}`;
      }
    }

    updateSlideByTime();
    updateCountdown();
    setInterval(updateSlideByTime, 60_000);
    setInterval(updateCountdown, 1_000);

    // ── HEISSE GETRÄNKE – KAFFEE FLOW (vollständig isoliert) ──────────────
    (function () {
      const backdrop = document.getElementById('half-popup-backdrop');
      const p1 = document.getElementById('hg-kaffee-1');
      const p2 = document.getElementById('hg-kaffee-2');
      const p3 = document.getElementById('hg-kaffee-3');
      const p4 = document.getElementById('hg-kaffee-4');
      const kaffePopups = [p1, p2, p3, p4];
      const summaryList = document.getElementById('hgk-summary-list');

      const sel = { product: '', productPrice: 0, decaf: false, milch: '', milchTyp: '' };

      const closeAll = () => [p1, p2, p3, p4].forEach(p => p && p.classList.remove('open'));
      const reset = () => {
        document.querySelectorAll('[data-hgk-option],[data-hgk2-option],[data-hgk3-option]')
          .forEach(b => b.classList.remove('selected'));
        document.getElementById('hgk-1-weiter').classList.remove('enabled');
        document.getElementById('hgk-2-weiter').classList.remove('enabled');
        document.getElementById('hgk-3-weiter').classList.remove('enabled');
        document.getElementById('hgk-decaf-toggle').checked = false;
        sel.product = ''; sel.productPrice = 0; sel.decaf = false; sel.milch = ''; sel.milchTyp = '';
      };

      const ensureKaffeeCloseButtons = () => {
        kaffePopups.forEach((popupEl) => {
          if (!popupEl) return;
          if (popupEl.querySelector('.popup-baur-close-test')) return;

          const closeBtn = document.createElement('button');
          closeBtn.type = 'button';
          closeBtn.className = 'popup-baur-close-test';
          closeBtn.setAttribute('aria-label', 'Schließen');
          closeBtn.innerHTML = '&times;';
          closeBtn.addEventListener('click', () => {
            closeAll();
            if (backdrop) backdrop.classList.remove('open');
            reset();
          });
          popupEl.appendChild(closeBtn);
        });
      };

      ensureKaffeeCloseButtons();

      // Öffnen
      const btnKaffee = document.getElementById('alacarte-getraenk-kaffee');
      if (btnKaffee) btnKaffee.addEventListener('click', () => {
        reset();
        if (backdrop) backdrop.classList.add('open');
        p1.classList.add('open');
      });

      // Popup 1 – Optionen
      document.querySelectorAll('[data-hgk-option]').forEach(btn => {
        btn.addEventListener('click', () => {
          document.querySelectorAll('[data-hgk-option]').forEach(b => b.classList.remove('selected'));
          btn.classList.add('selected');
          document.getElementById('hgk-1-weiter').classList.add('enabled');
        });
      });
      document.getElementById('hgk-1-zuruck').addEventListener('click', () => {
        closeAll();
        if (backdrop) backdrop.classList.remove('open');
      });
      document.getElementById('hgk-1-weiter').addEventListener('click', () => {
        const selectedOption = p1.querySelector('[data-hgk-option].selected');
        const label = selectedOption ? selectedOption.querySelector('.popup-option-label') : null;
        if (!label) return;
        sel.product = label.textContent.trim();
        const priceText = selectedOption ? selectedOption.querySelector('.popup-option-price')?.textContent : '';
        const parsedPrice = Number((priceText || '').replace(/[^\d]/g, ''));
        sel.productPrice = Number.isFinite(parsedPrice) ? parsedPrice : 0;
        sel.decaf = document.getElementById('hgk-decaf-toggle').checked;
        p1.classList.remove('open');
        p2.classList.add('open');
        document.querySelectorAll('[data-hgk2-option]').forEach(b => b.classList.remove('selected'));
        document.getElementById('hgk-2-weiter').classList.remove('enabled');
      });

      // Popup 2 – Milch Frage
      document.querySelectorAll('[data-hgk2-option]').forEach(btn => {
        btn.addEventListener('click', () => {
          document.querySelectorAll('[data-hgk2-option]').forEach(b => b.classList.remove('selected'));
          btn.classList.add('selected');
          document.getElementById('hgk-2-weiter').classList.add('enabled');
        });
      });
      document.getElementById('hgk-2-zuruck').addEventListener('click', () => {
        p2.classList.remove('open');
        p1.classList.add('open');
      });
      document.getElementById('hgk-2-weiter').addEventListener('click', () => {
        const label = p2.querySelector('[data-hgk2-option].selected .popup-option-label');
        if (!label) return;
        sel.milch = label.textContent.trim();
        p2.classList.remove('open');
        if (sel.milch === 'Nein' || sel.milch === 'Rahm') {
          renderSummary(); p4.classList.add('open');
        } else {
          document.querySelectorAll('[data-hgk3-option]').forEach(b => b.classList.remove('selected'));
          document.getElementById('hgk-3-weiter').classList.remove('enabled');
          p3.classList.add('open');
        }
      });

      // Popup 3 – Milch Auswahl
      document.querySelectorAll('[data-hgk3-option]').forEach(btn => {
        btn.addEventListener('click', () => {
          document.querySelectorAll('[data-hgk3-option]').forEach(b => b.classList.remove('selected'));
          btn.classList.add('selected');
          document.getElementById('hgk-3-weiter').classList.add('enabled');
        });
      });
      document.getElementById('hgk-3-zuruck').addEventListener('click', () => {
        p3.classList.remove('open');
        p2.classList.add('open');
      });
      document.getElementById('hgk-3-weiter').addEventListener('click', () => {
        const label = p3.querySelector('[data-hgk3-option].selected .popup-option-label');
        if (!label) return;
        sel.milchTyp = label.textContent.trim();
        p3.classList.remove('open');
        renderSummary(); p4.classList.add('open');
      });

      // Popup 4 – Zusammenfassung
      function renderSummary() {
        if (!summaryList) return;
        const drinkParts = [sel.product];
        if (sel.decaf) {
          drinkParts.push('entkoffeiniert');
        }
        if (sel.milch && sel.milch !== 'Nein') {
          if (sel.milch === 'Rahm') {
            drinkParts.push('rahm');
          } else if (sel.milchTyp) {
            drinkParts.push(`${sel.milch.toLowerCase()} ${sel.milchTyp.toLowerCase()}`);
          } else {
            drinkParts.push(sel.milch.toLowerCase());
          }
        }

        const lines = [
          { label: 'Getränk', value: drinkParts.filter(Boolean).join(', ') }
        ];
        summaryList.innerHTML = '<ul>' + lines.map(l =>
          `<li class="popup-summary-item"><span class="popup-summary-label">${l.label}:</span>${l.value}</li>`
        ).join('') + '</ul>';
      }
      document.getElementById('hgk-4-zuruck').addEventListener('click', () => {
        p4.classList.remove('open');
        sel.milch === 'Nein' || sel.milch === 'Rahm' ? p2.classList.add('open') : p3.classList.add('open');
      });
      document.getElementById('hgk-4-weiter').addEventListener('click', () => {
        const drinkParts = [sel.product];
        if (sel.decaf) {
          drinkParts.push('entkoffeiniert');
        }
        if (sel.milch && sel.milch !== 'Nein') {
          if (sel.milch === 'Rahm') {
            drinkParts.push('rahm');
          } else if (sel.milchTyp) {
            drinkParts.push(`${sel.milch.toLowerCase()} ${sel.milchTyp.toLowerCase()}`);
          } else {
            drinkParts.push(sel.milch.toLowerCase());
          }
        }

        const cartGroupId = breakfastCartItemId;
        breakfastCartItems.push({
          id: breakfastCartItemId,
          groupId: cartGroupId,
          itemType: 'base',
          name: sel.product || 'Kaffee',
          quantity: 1,
          unitPrice: sel.productPrice || 0,
          totalPrice: sel.productPrice || 0,
          summary: `* Getränk: ${drinkParts.filter(Boolean).join(', ')}`
        });
        breakfastCartItemId += 1;
        syncBreakfastCartState();

        closeAll();
        if (backdrop) backdrop.classList.remove('open');
        reset();
      });
    })();

    // ── HEISSE GETRÄNKE – TEE FLOW (vollständig isoliert) ─────────────────
    (function () {
      const backdrop = document.getElementById('half-popup-backdrop');
      const p1 = document.getElementById('hg-tee-1');
      const p2 = document.getElementById('hg-tee-2');
      const p3 = document.getElementById('hg-tee-3');
      const p4 = document.getElementById('hg-tee-4');
      const p5 = document.getElementById('hg-tee-5');
      const teePopups = [p1, p2, p3, p4, p5];
      const summaryList = document.getElementById('hgt-summary-list');
      const p3Title = p3 ? p3.querySelector('.popup-title') : null;
      const p3Options = p3 ? Array.from(p3.querySelectorAll('[data-hgt3-option]')) : [];

      const sel = { product: '', productPrice: 0, zusaetze: [], milch: '', milchTyp: '' };

      const closeAll = () => [p1, p2, p3, p4, p5].forEach(p => p && p.classList.remove('open'));
      const configureTeeMilkTemperaturePopup = () => {
        if (p3Title) {
          p3Title.textContent = 'Wie möchten Sie Ihre Milch?';
        }
        p3Options.forEach((btn) => {
          const label = btn.querySelector('.popup-option-label')?.textContent.trim();
          const show = label === 'Heiße' || label === 'Kalte';
          btn.style.display = show ? '' : 'none';
        });
      };

      const reset = () => {
        document.querySelectorAll('[data-hgt-option],[data-hgt2-option],[data-hgt3-option],[data-hgt4-option]')
          .forEach(b => b.classList.remove('selected'));
        document.getElementById('hgt-1-weiter').classList.remove('enabled');
        document.getElementById('hgt-3-weiter').classList.remove('enabled');
        document.getElementById('hgt-4-weiter').classList.remove('enabled');
        sel.product = ''; sel.productPrice = 0; sel.zusaetze = []; sel.milch = ''; sel.milchTyp = '';
        if (p3Title) {
          p3Title.textContent = 'Wie möchten Sie Ihre Milch?';
        }
        p3Options.forEach((btn) => {
          btn.style.display = '';
        });
      };

      const ensureTeeCloseButtons = () => {
        teePopups.forEach((popupEl) => {
          if (!popupEl) return;
          if (popupEl.querySelector('.popup-baur-close-test')) return;

          const closeBtn = document.createElement('button');
          closeBtn.type = 'button';
          closeBtn.className = 'popup-baur-close-test';
          closeBtn.setAttribute('aria-label', 'Schließen');
          closeBtn.innerHTML = '&times;';
          closeBtn.addEventListener('click', () => {
            closeAll();
            if (backdrop) backdrop.classList.remove('open');
            reset();
          });
          popupEl.appendChild(closeBtn);
        });
      };

      ensureTeeCloseButtons();

      const btnTee = document.getElementById('alacarte-getraenk-tee');
      if (btnTee) btnTee.addEventListener('click', () => {
        reset();
        if (backdrop) backdrop.classList.add('open');
        p1.classList.add('open');
      });

      // Popup 1 – Tee Auswahl (single select)
      document.querySelectorAll('[data-hgt-option]').forEach(btn => {
        btn.addEventListener('click', () => {
          document.querySelectorAll('[data-hgt-option]').forEach(b => b.classList.remove('selected'));
          btn.classList.add('selected');
          document.getElementById('hgt-1-weiter').classList.add('enabled');
        });
      });
      document.getElementById('hgt-1-zuruck').addEventListener('click', () => {
        closeAll();
        if (backdrop) backdrop.classList.remove('open');
      });
      document.getElementById('hgt-1-weiter').addEventListener('click', () => {
        const selectedOption = p1.querySelector('[data-hgt-option].selected');
        const label = selectedOption ? selectedOption.querySelector('.popup-option-label') : null;
        if (!label) return;
        sel.product = label.textContent.trim();
        const priceText = selectedOption ? selectedOption.querySelector('.popup-option-price')?.textContent : '';
        const parsedPrice = Number((priceText || '').replace(/[^\d]/g, ''));
        sel.productPrice = Number.isFinite(parsedPrice) ? parsedPrice : 0;
        p1.classList.remove('open');
        document.querySelectorAll('[data-hgt2-option]').forEach(b => b.classList.remove('selected'));
        p2.classList.add('open');
      });

      // Popup 2 – Zusätze (multi select, weiter sempre enabled)
      document.querySelectorAll('[data-hgt2-option]').forEach(btn => {
        btn.addEventListener('click', () => btn.classList.toggle('selected'));
      });
      document.getElementById('hgt-2-zuruck').addEventListener('click', () => {
        p2.classList.remove('open');
        p1.classList.add('open');
      });
      document.getElementById('hgt-2-weiter').addEventListener('click', () => {
        sel.zusaetze = Array.from(document.querySelectorAll('[data-hgt2-option].selected .popup-option-label'))
          .map(el => el.textContent.trim());
        sel.milch = '';
        sel.milchTyp = '';
        p2.classList.remove('open');
        const selectedMilkExtra = sel.zusaetze.includes('Milch');
        if (selectedMilkExtra) {
          configureTeeMilkTemperaturePopup();
          document.querySelectorAll('[data-hgt3-option]').forEach(b => b.classList.remove('selected'));
          document.getElementById('hgt-3-weiter').classList.remove('enabled');
          p3.classList.add('open');
        } else {
          renderSummary();
          p5.classList.add('open');
        }
      });

      // Popup 3 – Möchten Sie Milch?
      document.querySelectorAll('[data-hgt3-option]').forEach(btn => {
        btn.addEventListener('click', () => {
          document.querySelectorAll('[data-hgt3-option]').forEach(b => b.classList.remove('selected'));
          btn.classList.add('selected');
          document.getElementById('hgt-3-weiter').classList.add('enabled');
        });
      });
      document.getElementById('hgt-3-zuruck').addEventListener('click', () => {
        p3.classList.remove('open');
        p2.classList.add('open');
      });
      document.getElementById('hgt-3-weiter').addEventListener('click', () => {
        const label = p3.querySelector('[data-hgt3-option].selected .popup-option-label');
        if (!label) return;
        sel.milch = label.textContent.trim();
        p3.classList.remove('open');
        document.querySelectorAll('[data-hgt4-option]').forEach(b => b.classList.remove('selected'));
        document.getElementById('hgt-4-weiter').classList.remove('enabled');
        p4.classList.add('open');
      });

      // Popup 4 – Milch Auswahl
      document.querySelectorAll('[data-hgt4-option]').forEach(btn => {
        btn.addEventListener('click', () => {
          document.querySelectorAll('[data-hgt4-option]').forEach(b => b.classList.remove('selected'));
          btn.classList.add('selected');
          document.getElementById('hgt-4-weiter').classList.add('enabled');
        });
      });
      document.getElementById('hgt-4-zuruck').addEventListener('click', () => {
        p4.classList.remove('open');
        p3.classList.add('open');
      });
      document.getElementById('hgt-4-weiter').addEventListener('click', () => {
        const label = p4.querySelector('[data-hgt4-option].selected .popup-option-label');
        if (!label) return;
        sel.milchTyp = label.textContent.trim();
        p4.classList.remove('open');
        renderSummary(); p5.classList.add('open');
      });

      // Popup 5 – Zusammenfassung
      function buildTeaAdditivesForSummary() {
        const additives = sel.zusaetze
          .filter((item) => item !== 'Milch')
          .map((item) => item.toLowerCase());

        if (sel.milch && sel.milch !== 'Nein') {
          const milkCombined = [sel.milch, sel.milchTyp].filter(Boolean).join(' ').toLowerCase();
          if (milkCombined) {
            additives.unshift(milkCombined);
          }
        }

        return additives;
      }

      function renderSummary() {
        if (!summaryList) return;
        const teaAdditives = buildTeaAdditivesForSummary();
        const lines = [
          { label: 'Tee', value: sel.product },
          teaAdditives.length ? { label: 'Zusätze', value: teaAdditives.join(', ') } : null,
        ].filter(Boolean);
        summaryList.innerHTML = '<ul>' + lines.map(l =>
          `<li class="popup-summary-item"><span class="popup-summary-label">${l.label}:</span>${l.value}</li>`
        ).join('') + '</ul>';
      }
      document.getElementById('hgt-5-zuruck').addEventListener('click', () => {
        p5.classList.remove('open');
        sel.milch ? p4.classList.add('open') : p2.classList.add('open');
      });
      document.getElementById('hgt-5-weiter').addEventListener('click', () => {
        const teaParts = [sel.product];
        const teaAdditives = buildTeaAdditivesForSummary();
        if (teaAdditives.length) {
          teaParts.push(...teaAdditives);
        }

        const cartGroupId = breakfastCartItemId;
        breakfastCartItems.push({
          id: breakfastCartItemId,
          groupId: cartGroupId,
          itemType: 'base',
          name: sel.product || 'Tee',
          quantity: 1,
          unitPrice: sel.productPrice || 0,
          totalPrice: sel.productPrice || 0,
          summary: `* Getränk: ${teaParts.filter(Boolean).join(', ')}`
        });
        breakfastCartItemId += 1;
        syncBreakfastCartState();

        closeAll();
        if (backdrop) backdrop.classList.remove('open');
        reset();
      });
    })();

    // ── HEISSE GETRÄNKE – SCHOKOLADE FLOW (vollständig isoliert) ─────────
    (function () {
      const backdrop = document.getElementById('half-popup-backdrop');
      const p1 = document.getElementById('hg-schokolade-1');
      const p2 = document.getElementById('hg-schokolade-2');
      const p3 = document.getElementById('hg-schokolade-3');
      const p4 = document.getElementById('hg-schokolade-4');
      const schokoladePopups = [p1, p2, p3, p4];
      const summaryList = document.getElementById('hgs-summary-list');

      const sel = { product: '', productPrice: 0, chocolateType: '', milkType: '' };

      const closeAll = () => [p1, p2, p3, p4].forEach(p => p && p.classList.remove('open'));
      const reset = () => {
        document.querySelectorAll('[data-hgs-option],[data-hgs2-option],[data-hgs3-option]')
          .forEach(b => b.classList.remove('selected'));
        document.getElementById('hgs-1-weiter').classList.remove('enabled');
        document.getElementById('hgs-2-weiter').classList.remove('enabled');
        document.getElementById('hgs-3-weiter').classList.remove('enabled');
        sel.product = ''; sel.productPrice = 0; sel.chocolateType = ''; sel.milkType = '';
      };

      const ensureSchokoladeCloseButtons = () => {
        schokoladePopups.forEach((popupEl) => {
          if (!popupEl) return;
          if (popupEl.querySelector('.popup-baur-close-test')) return;

          const closeBtn = document.createElement('button');
          closeBtn.type = 'button';
          closeBtn.className = 'popup-baur-close-test';
          closeBtn.setAttribute('aria-label', 'Schließen');
          closeBtn.innerHTML = '&times;';
          closeBtn.addEventListener('click', () => {
            closeAll();
            if (backdrop) backdrop.classList.remove('open');
            reset();
          });
          popupEl.appendChild(closeBtn);
        });
      };

      ensureSchokoladeCloseButtons();

      const btnSchokolade = document.getElementById('alacarte-getraenk-schokolade');
      if (btnSchokolade) btnSchokolade.addEventListener('click', () => {
        reset();
        if (backdrop) backdrop.classList.add('open');
        p1.classList.add('open');
      });

      // Popup 1 – Schokolade Auswahl
      document.querySelectorAll('[data-hgs-option]').forEach(btn => {
        btn.addEventListener('click', () => {
          document.querySelectorAll('[data-hgs-option]').forEach(b => b.classList.remove('selected'));
          btn.classList.add('selected');
          document.getElementById('hgs-1-weiter').classList.add('enabled');
        });
      });

      document.getElementById('hgs-1-zuruck').addEventListener('click', () => {
        closeAll();
        if (backdrop) backdrop.classList.remove('open');
      });

      document.getElementById('hgs-1-weiter').addEventListener('click', () => {
        const selectedOption = p1.querySelector('[data-hgs-option].selected');
        const label = selectedOption ? selectedOption.querySelector('.popup-option-label') : null;
        if (!label) return;
        sel.product = label.textContent.trim();
        const priceText = selectedOption ? selectedOption.querySelector('.popup-option-price')?.textContent : '';
        const parsedPrice = Number((priceText || '').replace(/[^\d]/g, ''));
        sel.productPrice = Number.isFinite(parsedPrice) ? parsedPrice : 0;
        p1.classList.remove('open');
        p2.classList.add('open');
        document.querySelectorAll('[data-hgs2-option]').forEach(b => b.classList.remove('selected'));
        document.getElementById('hgs-2-weiter').classList.remove('enabled');
      });

      // Popup 2 – Wie möchten Sie Ihre Schokolade?
      document.querySelectorAll('[data-hgs2-option]').forEach(btn => {
        btn.addEventListener('click', () => {
          document.querySelectorAll('[data-hgs2-option]').forEach(b => b.classList.remove('selected'));
          btn.classList.add('selected');
          document.getElementById('hgs-2-weiter').classList.add('enabled');
        });
      });

      document.getElementById('hgs-2-zuruck').addEventListener('click', () => {
        p2.classList.remove('open');
        p1.classList.add('open');
      });

      document.getElementById('hgs-2-weiter').addEventListener('click', () => {
        const label = p2.querySelector('[data-hgs2-option].selected .popup-option-label');
        if (!label) return;
        sel.chocolateType = label.textContent.trim();
        p2.classList.remove('open');
        p3.classList.add('open');
        document.querySelectorAll('[data-hgs3-option]').forEach(b => b.classList.remove('selected'));
        document.getElementById('hgs-3-weiter').classList.remove('enabled');
      });

      // Popup 3 – Milch
      document.querySelectorAll('[data-hgs3-option]').forEach(btn => {
        btn.addEventListener('click', () => {
          document.querySelectorAll('[data-hgs3-option]').forEach(b => b.classList.remove('selected'));
          btn.classList.add('selected');
          document.getElementById('hgs-3-weiter').classList.add('enabled');
        });
      });

      document.getElementById('hgs-3-zuruck').addEventListener('click', () => {
        p3.classList.remove('open');
        p2.classList.add('open');
      });

      document.getElementById('hgs-3-weiter').addEventListener('click', () => {
        const label = p3.querySelector('[data-hgs3-option].selected .popup-option-label');
        if (!label) return;
        sel.milkType = label.textContent.trim();
        p3.classList.remove('open');

        if (summaryList) {
          summaryList.innerHTML = '<ul>' +
            `<li class="popup-summary-item"><span class="popup-summary-label">Getränk:</span>${[sel.product, sel.chocolateType.toLowerCase(), sel.milkType.toLowerCase()].filter(Boolean).join(', ')}</li>` +
            '</ul>';
        }
        p4.classList.add('open');
      });

      // Popup 4 – Zusammenfassung
      document.getElementById('hgs-4-zuruck').addEventListener('click', () => {
        p4.classList.remove('open');
        p3.classList.add('open');
      });

      document.getElementById('hgs-4-weiter').addEventListener('click', () => {
        const cartGroupId = breakfastCartItemId;
        breakfastCartItems.push({
          id: breakfastCartItemId,
          groupId: cartGroupId,
          itemType: 'base',
          name: sel.product || 'Schokolade',
          quantity: 1,
          unitPrice: sel.productPrice || 0,
          totalPrice: sel.productPrice || 0,
          summary: `* Getränk: ${[sel.product, sel.chocolateType.toLowerCase(), sel.milkType.toLowerCase()].filter(Boolean).join(', ')}`
        });
        breakfastCartItemId += 1;
        syncBreakfastCartState();

        closeAll();
        if (backdrop) backdrop.classList.remove('open');
        reset();
      });
    })();

    // ── HEISSE GETRÄNKE – MILCH FLOW (vollständig isoliert) ──────────────
    (function () {
      const backdrop = document.getElementById('half-popup-backdrop');
      const cerealPopup = document.getElementById('half-popup-11');
      const cerealPopupOptions = Array.from(document.querySelectorAll('[data-popup11-option]'));
      const cerealPopupZuruck = document.getElementById('popup11-zuruck');
      const cerealPopupWeiter = document.getElementById('popup11-weiter');
      const p1 = document.getElementById('hg-milch-1');
      const p2 = document.getElementById('hg-milch-2');
      const p3 = document.getElementById('hg-milch-3');
      const milchPopups = [p1, p2, p3];
      const summaryList = document.getElementById('hgm-summary-list');
      const p1MilkOptions = p1 ? Array.from(p1.querySelectorAll('[data-hgm-option]')) : [];
      const p1WaterOption = p1MilkOptions.find((btn) => {
        const label = btn.querySelector('.popup-option-label');
        return label && label.textContent.trim() === 'Wasser';
      });
      const p2Title = p2 ? p2.querySelector('.popup-title') : null;
      const p2OptionLabels = p2 ? Array.from(p2.querySelectorAll('[data-hgm2-option] .popup-option-label')) : [];

      const sel = { milkType: '', milkTemp: '' };
      const defaultFlowItem = { name: 'Milch', price: 6, summaryLabel: 'Getränk', summaryPrefix: '', allowWater: true };
      let currentFlowItem = { ...defaultFlowItem };
      let isAlacarteCerealienFlowActive = false;
      let selectedCerealLabel = '';

      const closeAll = () => [p1, p2, p3].forEach(p => p && p.classList.remove('open'));
      const resetCerealPopupState = () => {
        cerealPopupOptions.forEach(b => b.classList.remove('selected'));
        if (cerealPopupWeiter) cerealPopupWeiter.classList.remove('enabled');
      };

      const setMilkTemperatureStepTexts = () => {
        if (!p2Title || p2OptionLabels.length < 2) return;
        if (sel.milkType === 'Wasser') {
          p2Title.textContent = 'Wie möchten Sie Ihr Wasser?';
          p2OptionLabels[0].textContent = 'Heisses';
          p2OptionLabels[1].textContent = 'Kaltes';
          return;
        }
        p2Title.textContent = 'Wie möchten Sie Ihre Milch?';
        p2OptionLabels[0].textContent = 'Heisse';
        p2OptionLabels[1].textContent = 'Kalte';
      };

      const setMilkOptionsForCurrentFlow = () => {
        const showWaterOption = currentFlowItem.allowWater !== false;
        if (p1WaterOption) {
          p1WaterOption.style.display = showWaterOption ? '' : 'none';
          if (!showWaterOption) {
            p1WaterOption.classList.remove('selected');
          }
        }
        if (p1) {
          p1.classList.toggle('cerealien-no-wasser', !showWaterOption);
        }
      };

      const reset = () => {
        document.querySelectorAll('[data-hgm-option],[data-hgm2-option]')
          .forEach(b => b.classList.remove('selected'));
        document.getElementById('hgm-1-weiter').classList.remove('enabled');
        document.getElementById('hgm-2-weiter').classList.remove('enabled');
        sel.milkType = ''; sel.milkTemp = '';
        currentFlowItem = { ...defaultFlowItem };
        setMilkOptionsForCurrentFlow();
        setMilkTemperatureStepTexts();
        selectedCerealLabel = '';
        isAlacarteCerealienFlowActive = false;
      };

      const ensureMilchCloseButtons = () => {
        milchPopups.forEach((popupEl) => {
          if (!popupEl) return;
          if (popupEl.querySelector('.popup-baur-close-test')) return;

          const closeBtn = document.createElement('button');
          closeBtn.type = 'button';
          closeBtn.className = 'popup-baur-close-test';
          closeBtn.setAttribute('aria-label', 'Schließen');
          closeBtn.innerHTML = '&times;';
          closeBtn.addEventListener('click', () => {
            closeAll();
            if (cerealPopup) cerealPopup.classList.remove('open');
            if (backdrop) backdrop.classList.remove('open');
            resetCerealPopupState();
            reset();
          });
          popupEl.appendChild(closeBtn);
        });
      };

      ensureMilchCloseButtons();

      const openMilkFlow = (itemConfig = defaultFlowItem) => {
        reset();
        currentFlowItem = { ...defaultFlowItem, ...itemConfig };
        setMilkOptionsForCurrentFlow();
        if (backdrop) backdrop.classList.add('open');
        p1.classList.add('open');
      };

      const btnMilch = document.getElementById('alacarte-getraenk-milch');
      if (btnMilch) btnMilch.addEventListener('click', () => {
        openMilkFlow({ name: 'Milch', price: 6, summaryLabel: 'Getränk' });
      });

      const btnGlutenfreierHaferbrei = document.getElementById('alacarte-cerealien-glutenfreier-haferbrei');
      if (btnGlutenfreierHaferbrei) btnGlutenfreierHaferbrei.addEventListener('click', () => {
        openMilkFlow({ name: 'Glutenfreier Haferbrei', price: 13, summaryLabel: 'Glutenfreier Haferbrei' });
      });

      const btnCerealien = document.getElementById('alacarte-cerealien-cerealien');
      if (btnCerealien) btnCerealien.addEventListener('click', () => {
        reset();
        isAlacarteCerealienFlowActive = true;
        resetCerealPopupState();
        if (backdrop) backdrop.classList.add('open');
        if (cerealPopup) cerealPopup.classList.add('open');
      });

      cerealPopupOptions.forEach(btn => {
        btn.addEventListener('click', (event) => {
          if (!isAlacarteCerealienFlowActive) return;
          event.preventDefault();
          event.stopImmediatePropagation();
          cerealPopupOptions.forEach(b => b.classList.remove('selected'));
          btn.classList.add('selected');
          if (cerealPopupWeiter) cerealPopupWeiter.classList.add('enabled');
        }, true);
      });

      if (cerealPopupZuruck) {
        cerealPopupZuruck.addEventListener('click', (event) => {
          if (!isAlacarteCerealienFlowActive) return;
          event.preventDefault();
          event.stopImmediatePropagation();
          if (cerealPopup) cerealPopup.classList.remove('open');
          if (backdrop) backdrop.classList.remove('open');
          reset();
          resetCerealPopupState();
        }, true);
      }

      if (cerealPopupWeiter) {
        cerealPopupWeiter.addEventListener('click', (event) => {
          if (!isAlacarteCerealienFlowActive) return;
          event.preventDefault();
          event.stopImmediatePropagation();
          const selectedOption11 = cerealPopup ? cerealPopup.querySelector('[data-popup11-option].selected .popup-option-label') : null;
          const selectedText11 = selectedOption11 ? selectedOption11.textContent.trim() : '';
          if (!selectedText11) return;
          selectedCerealLabel = selectedText11;
          if (cerealPopup) cerealPopup.classList.remove('open');
          openMilkFlow({
            name: 'Cerealien',
            price: 13,
            summaryLabel: 'Cerealien',
            summaryPrefix: selectedCerealLabel,
            allowWater: false
          });
          isAlacarteCerealienFlowActive = true;
        }, true);
      }

      // Popup 1 – Milch (Wählen Sie Ihre Milch)
      document.querySelectorAll('[data-hgm-option]').forEach(btn => {
        btn.addEventListener('click', () => {
          document.querySelectorAll('[data-hgm-option]').forEach(b => b.classList.remove('selected'));
          btn.classList.add('selected');
          document.getElementById('hgm-1-weiter').classList.add('enabled');
        });
      });

      document.getElementById('hgm-1-zuruck').addEventListener('click', () => {
        if (isAlacarteCerealienFlowActive) {
          p1.classList.remove('open');
          if (cerealPopup) cerealPopup.classList.add('open');
          return;
        }
        closeAll();
        if (backdrop) backdrop.classList.remove('open');
      });

      document.getElementById('hgm-1-weiter').addEventListener('click', () => {
        const label = p1.querySelector('[data-hgm-option].selected .popup-option-label');
        if (!label) return;
        sel.milkType = label.textContent.trim();
        setMilkTemperatureStepTexts();
        p1.classList.remove('open');
        p2.classList.add('open');
        document.querySelectorAll('[data-hgm2-option]').forEach(b => b.classList.remove('selected'));
        document.getElementById('hgm-2-weiter').classList.remove('enabled');
      });

      // Popup 2 – Wie möchten Sie Ihre Milch?
      document.querySelectorAll('[data-hgm2-option]').forEach(btn => {
        btn.addEventListener('click', () => {
          document.querySelectorAll('[data-hgm2-option]').forEach(b => b.classList.remove('selected'));
          btn.classList.add('selected');
          document.getElementById('hgm-2-weiter').classList.add('enabled');
        });
      });

      document.getElementById('hgm-2-zuruck').addEventListener('click', () => {
        p2.classList.remove('open');
        p1.classList.add('open');
      });

      document.getElementById('hgm-2-weiter').addEventListener('click', () => {
        const label = p2.querySelector('[data-hgm2-option].selected .popup-option-label');
        if (!label) return;
        sel.milkTemp = label.textContent.trim();
        p2.classList.remove('open');

        if (summaryList) {
          const summaryText = [currentFlowItem.summaryPrefix, sel.milkTemp.toLowerCase(), sel.milkType.toLowerCase()]
            .filter(Boolean)
            .join(', ');
          summaryList.innerHTML = '<ul>' +
            `<li class="popup-summary-item"><span class="popup-summary-label">${currentFlowItem.summaryLabel}:</span>${summaryText}</li>` +
            '</ul>';
        }
        p3.classList.add('open');
      });

      // Popup 3 – Zusammenfassung
      document.getElementById('hgm-3-zuruck').addEventListener('click', () => {
        p3.classList.remove('open');
        p2.classList.add('open');
      });

      document.getElementById('hgm-3-weiter').addEventListener('click', () => {
        const summaryText = [currentFlowItem.summaryPrefix, sel.milkTemp.toLowerCase(), sel.milkType.toLowerCase()]
          .filter(Boolean)
          .join(', ');
        const cartGroupId = breakfastCartItemId;
        breakfastCartItems.push({
          id: breakfastCartItemId,
          groupId: cartGroupId,
          itemType: 'base',
          name: currentFlowItem.name,
          quantity: 1,
          unitPrice: currentFlowItem.price,
          totalPrice: currentFlowItem.price,
          summary: `* ${currentFlowItem.summaryLabel}: ${summaryText}`
        });
        breakfastCartItemId += 1;
        syncBreakfastCartState();

        closeAll();
        if (cerealPopup) cerealPopup.classList.remove('open');
        if (backdrop) backdrop.classList.remove('open');
        resetCerealPopupState();
        reset();
      });
    })();

    // Frische Obstsäfte Flow
    (() => {
      const backdrop = document.getElementById('half-popup-backdrop');
      const popup = document.getElementById('frische-obstsaft-popup');
      const summaryPopup = document.getElementById('frische-obstsaft-summary-popup');
      const options = document.querySelectorAll('[data-frische-obstsaft-option]');
      const zuruckBtn = document.getElementById('frische-obstsaft-zuruck');
      const weiterBtn = document.getElementById('frische-obstsaft-weiter');
      const closeXBtn = document.getElementById('frische-obstsaft-close-x');
      const summaryCloseXBtn = document.getElementById('frische-obstsaft-summary-close-x');
      const summaryList = document.getElementById('frische-obstsaft-summary-list');
      const summaryZuruckBtn = document.getElementById('frische-obstsaft-summary-zuruck');
      const summaryWeiterBtn = document.getElementById('frische-obstsaft-summary-weiter');
      const juicePriceMap = {
        'Orangensaft': 16,
        'Grapefruitsaft': 16,
        'Ananassaft': 26,
        'Cranberrysaft': 9,
        'Zitronensaft': 9,
        'Tomatensaft': 9,
        'Roter Apfelsaft': 14,
        'Grüner Apfelsaft': 14,
        'Karottensaft': 16,
        'Kiwisaft': 26,
        'Mangosaft': 26,
        'Selleriesaft': 16,
        'Birnensaft': 14
      };
      
      // Track selected item (single select)
      let selectedOrder = [];

      const closePopup = () => {
        if (popup) popup.classList.remove('open');
        if (summaryPopup) summaryPopup.classList.remove('open');
        if (backdrop) backdrop.classList.remove('open');
        resetSelection();
      };

      const resetSelection = () => {
        options.forEach(btn => btn.classList.remove('selected'));
        selectedOrder = [];
        if (weiterBtn) weiterBtn.classList.remove('enabled');
      };

      // Öffnen
      const btnFrischeObstsaft = document.getElementById('alacarte-getraenk-frische-obstsaft');
      if (btnFrischeObstsaft) btnFrischeObstsaft.addEventListener('click', () => {
        resetSelection();
        if (backdrop) backdrop.classList.add('open');
        if (popup) popup.classList.add('open');
      });

      // Optionen auswählen (single select)
      options.forEach(btn => {
        btn.addEventListener('click', () => {
          const labelEl = btn.querySelector('.popup-option-label');
          if (!labelEl) return;
          
          const optionText = labelEl.textContent.trim();
          const isCurrentlySelected = btn.classList.contains('selected');
          
          if (isCurrentlySelected) {
            // Deselect current option
            btn.classList.remove('selected');
            selectedOrder = selectedOrder.filter(item => item !== optionText);
          } else {
            // Ensure only one selected option at a time
            options.forEach(optionBtn => optionBtn.classList.remove('selected'));
            btn.classList.add('selected');
            selectedOrder = [optionText];
          }
          
          // Update button enabled state
          if (weiterBtn) {
            if (selectedOrder.length > 0) {
              weiterBtn.classList.add('enabled');
            } else {
              weiterBtn.classList.remove('enabled');
            }
          }
        });
      });

      // Zurück Button
      if (zuruckBtn) {
        zuruckBtn.addEventListener('click', () => {
          closePopup();
        });
      }

      if (closeXBtn) {
        closeXBtn.addEventListener('click', () => {
          closePopup();
        });
      }

      if (summaryCloseXBtn) {
        summaryCloseXBtn.addEventListener('click', () => {
          closePopup();
        });
      }

      const renderSummary = () => {
        if (!summaryList) return;
        const juiceName = selectedOrder[0] || '-';
        summaryList.innerHTML = '<ul>' +
          `<li class="popup-summary-item"><span class="popup-summary-label">Frische Obstsäfte:</span>${juiceName}</li>` +
          '</ul>';
      };

      if (summaryZuruckBtn) {
        summaryZuruckBtn.addEventListener('click', () => {
          if (summaryPopup) summaryPopup.classList.remove('open');
          if (popup) popup.classList.add('open');
        });
      }

      // Weiter Button
      if (weiterBtn) {
        weiterBtn.addEventListener('click', () => {
          if (selectedOrder.length > 0) {
            if (popup) popup.classList.remove('open');
            renderSummary();
            if (summaryPopup) summaryPopup.classList.add('open');
          }
        });
      }

      if (summaryWeiterBtn) {
        summaryWeiterBtn.addEventListener('click', () => {
          if (selectedOrder.length === 0) return;

          selectedOrder.forEach((juiceName) => {
            const juicePrice = juicePriceMap[juiceName] || 0;
            const cartGroupId = breakfastCartItemId;

            breakfastCartItems.push({
              id: breakfastCartItemId,
              groupId: cartGroupId,
              itemType: 'base',
              name: juiceName,
              quantity: 1,
              unitPrice: juicePrice,
              totalPrice: juicePrice,
              summary: `* Frische Obstsäfte: ${juiceName}`
            });
            breakfastCartItemId += 1;
          });

          syncBreakfastCartState();
          closePopup();
        });
      }
    })();

    // Smoothies Flow
    (() => {
      const backdrop = document.getElementById('half-popup-backdrop');
      const popup = document.getElementById('smoothies-popup');
      const summaryPopup = document.getElementById('smoothies-summary-popup');
      const options = document.querySelectorAll('[data-smoothie-option]');
      const zuruckBtn = document.getElementById('smoothies-zuruck');
      const weiterBtn = document.getElementById('smoothies-weiter');
      const closeXBtn = document.getElementById('smoothies-close-x');
      const summaryCloseXBtn = document.getElementById('smoothies-summary-close-x');
      const summaryList = document.getElementById('smoothies-summary-list');
      const summaryZuruckBtn = document.getElementById('smoothies-summary-zuruck');
      const summaryWeiterBtn = document.getElementById('smoothies-summary-weiter');
      const btnSmoothies = document.getElementById('alacarte-getraenk-smoothies');
      const smoothiePrice = 26;
      const maxIngredients = 5;

      let selectedOrder = [];

      const closePopup = () => {
        if (popup) popup.classList.remove('open');
        if (summaryPopup) summaryPopup.classList.remove('open');
        if (backdrop) backdrop.classList.remove('open');
        resetSelection();
      };

      const resetSelection = () => {
        options.forEach(btn => btn.classList.remove('selected'));
        selectedOrder = [];
        if (weiterBtn) weiterBtn.classList.remove('enabled');
      };

      const findOptionByLabel = (labelText) => {
        return Array.from(options).find(btn => {
          const labelEl = btn.querySelector('.popup-option-label');
          return labelEl && labelEl.textContent.trim() === labelText;
        });
      };

      if (btnSmoothies) {
        btnSmoothies.addEventListener('click', () => {
          resetSelection();
          if (backdrop) backdrop.classList.add('open');
          if (popup) popup.classList.add('open');
        });
      }

      options.forEach(btn => {
        btn.addEventListener('click', () => {
          const labelEl = btn.querySelector('.popup-option-label');
          if (!labelEl) return;

          const ingredientText = labelEl.textContent.trim();
          const isCurrentlySelected = btn.classList.contains('selected');

          if (isCurrentlySelected) {
            btn.classList.remove('selected');
            selectedOrder = selectedOrder.filter(item => item !== ingredientText);
          } else {
            if (selectedOrder.length >= maxIngredients) {
              const firstSelected = selectedOrder[0];
              const firstBtn = findOptionByLabel(firstSelected);
              if (firstBtn) {
                firstBtn.classList.remove('selected');
              }
              selectedOrder.shift();
            }

            btn.classList.add('selected');
            selectedOrder.push(ingredientText);
          }

          if (weiterBtn) {
            if (selectedOrder.length > 0) {
              weiterBtn.classList.add('enabled');
            } else {
              weiterBtn.classList.remove('enabled');
            }
          }
        });
      });

      if (zuruckBtn) {
        zuruckBtn.addEventListener('click', () => {
          closePopup();
        });
      }

      if (closeXBtn) {
        closeXBtn.addEventListener('click', () => {
          closePopup();
        });
      }

      if (summaryCloseXBtn) {
        summaryCloseXBtn.addEventListener('click', () => {
          closePopup();
        });
      }

      const renderSummary = () => {
        if (!summaryList) return;
        summaryList.innerHTML = '<ul>' +
          `<li class="popup-summary-item"><span class="popup-summary-label">Smoothies:</span>${selectedOrder.join(', ')}</li>` +
          '</ul>';
      };

      if (summaryZuruckBtn) {
        summaryZuruckBtn.addEventListener('click', () => {
          if (summaryPopup) summaryPopup.classList.remove('open');
          if (popup) popup.classList.add('open');
        });
      }

      if (weiterBtn) {
        weiterBtn.addEventListener('click', () => {
          if (selectedOrder.length > 0) {
            if (popup) popup.classList.remove('open');
            renderSummary();
            if (summaryPopup) summaryPopup.classList.add('open');
          }
        });
      }

      if (summaryWeiterBtn) {
        summaryWeiterBtn.addEventListener('click', () => {
          if (selectedOrder.length === 0) return;

          const cartGroupId = breakfastCartItemId;
          breakfastCartItems.push({
            id: breakfastCartItemId,
            groupId: cartGroupId,
            itemType: 'base',
            name: 'Smoothies',
            quantity: 1,
            unitPrice: smoothiePrice,
            totalPrice: smoothiePrice,
            summary: `* Zutaten: ${selectedOrder.join(', ')}`
          });
          breakfastCartItemId += 1;

          syncBreakfastCartState();
          closePopup();
        });
      }
    })();

    // Power Bowl Flow
    (() => {
      const backdrop = document.getElementById('half-popup-backdrop');
      const popup = document.getElementById('power-bowl-popup');
      const summaryPopup = document.getElementById('power-bowl-summary-popup');
      const options = document.querySelectorAll('[data-power-bowl-option]');
      const abbrechenBtn = document.getElementById('power-bowl-abbrechen');
      const closeXBtn = document.getElementById('power-bowl-close-x');
      const summaryCloseXBtn = document.getElementById('power-bowl-summary-close-x');
      const weiterBtn = document.getElementById('power-bowl-weiter');
      const summaryZuruckBtn = document.getElementById('power-bowl-summary-zuruck');
      const summaryWeiterBtn = document.getElementById('power-bowl-summary-weiter');
      const summaryList = document.getElementById('power-bowl-summary-list');
      const btnPowerBowl = document.getElementById('alacarte-cerealien-power-bowl');
      const addBtnPowerBowl = btnPowerBowl ? btnPowerBowl.querySelector('.smoothies-inline-add-btn') : null;
      const powerBowlPrice = 29;
      const minIngredients = 3;
      const maxIngredients = 5;

      let selectedOrder = [];

      const findOptionByLabel = (labelText) => {
        return Array.from(options).find(btn => {
          const labelEl = btn.querySelector('.popup-option-label');
          return labelEl && labelEl.textContent.trim() === labelText;
        });
      };

      const resetSelection = () => {
        options.forEach(btn => btn.classList.remove('selected'));
        selectedOrder = [];
        if (weiterBtn) weiterBtn.classList.remove('enabled');
      };

      const closeAll = () => {
        if (popup) popup.classList.remove('open');
        if (summaryPopup) summaryPopup.classList.remove('open');
        if (backdrop) backdrop.classList.remove('open');
        resetSelection();
      };

      const openPopup = () => {
        resetSelection();
        if (backdrop) backdrop.classList.add('open');
        if (popup) popup.classList.add('open');
      };

      const renderSummary = () => {
        if (!summaryList) return;
        summaryList.innerHTML = '<ul>' +
          `<li class="popup-summary-item"><span class="popup-summary-label">Power Bowl:</span>${selectedOrder.join(', ')}</li>` +
          '</ul>';
      };

      if (btnPowerBowl) {
        btnPowerBowl.addEventListener('click', openPopup);
      }

      if (addBtnPowerBowl) {
        addBtnPowerBowl.addEventListener('click', (event) => {
          event.stopPropagation();
          openPopup();
        });
      }

      options.forEach(btn => {
        btn.addEventListener('click', () => {
          const labelEl = btn.querySelector('.popup-option-label');
          if (!labelEl) return;
          const ingredientText = labelEl.textContent.trim();
          const isCurrentlySelected = btn.classList.contains('selected');

          if (isCurrentlySelected) {
            btn.classList.remove('selected');
            selectedOrder = selectedOrder.filter(item => item !== ingredientText);
          } else {
            if (selectedOrder.length >= maxIngredients) {
              const firstSelected = selectedOrder[0];
              const firstBtn = findOptionByLabel(firstSelected);
              if (firstBtn) {
                firstBtn.classList.remove('selected');
              }
              selectedOrder.shift();
            }
            btn.classList.add('selected');
            selectedOrder.push(ingredientText);
          }

          if (weiterBtn) {
            if (selectedOrder.length >= minIngredients && selectedOrder.length <= maxIngredients) {
              weiterBtn.classList.add('enabled');
            } else {
              weiterBtn.classList.remove('enabled');
            }
          }
        });
      });

      if (abbrechenBtn) {
        abbrechenBtn.addEventListener('click', closeAll);
      }

      if (closeXBtn) {
        closeXBtn.addEventListener('click', closeAll);
      }

      if (summaryCloseXBtn) {
        summaryCloseXBtn.addEventListener('click', closeAll);
      }

      if (weiterBtn) {
        weiterBtn.addEventListener('click', () => {
          if (selectedOrder.length < minIngredients || selectedOrder.length > maxIngredients) {
            return;
          }
          if (popup) popup.classList.remove('open');
          renderSummary();
          if (summaryPopup) summaryPopup.classList.add('open');
        });
      }

      if (summaryZuruckBtn) {
        summaryZuruckBtn.addEventListener('click', () => {
          if (summaryPopup) summaryPopup.classList.remove('open');
          if (popup) popup.classList.add('open');
        });
      }

      if (summaryWeiterBtn) {
        summaryWeiterBtn.addEventListener('click', () => {
          if (selectedOrder.length < minIngredients || selectedOrder.length > maxIngredients) {
            return;
          }

          const cartGroupId = breakfastCartItemId;
          breakfastCartItems.push({
            id: breakfastCartItemId,
            groupId: cartGroupId,
            itemType: 'base',
            name: 'Power Bowl',
            quantity: 1,
            unitPrice: powerBowlPrice,
            totalPrice: powerBowlPrice,
            summary: `* Zutaten: ${selectedOrder.join(', ')}`
          });
          breakfastCartItemId += 1;

          syncBreakfastCartState();
          closeAll();
        });
      }
    })();

    // Warme Speisen Flow (French Toast, Pfannkuchen, Waffeln)
    (() => {
      const backdrop = document.getElementById('half-popup-backdrop');
      const popup = document.getElementById('warme-speisen-popup');
      const summaryPopup = document.getElementById('warme-speisen-summary-popup');
      const popupTitle = document.getElementById('warme-speisen-popup-title');
      const options = document.querySelectorAll('[data-warme-speisen-option]');
      const abbrechenBtn = document.getElementById('warme-speisen-abbrechen');
      const closeXBtn = document.getElementById('warme-speisen-close-x');
      const summaryCloseXBtn = document.getElementById('warme-speisen-summary-close-x');
      const weiterBtn = document.getElementById('warme-speisen-weiter');
      const summaryZuruckBtn = document.getElementById('warme-speisen-summary-zuruck');
      const summaryWeiterBtn = document.getElementById('warme-speisen-summary-weiter');
      const summaryList = document.getElementById('warme-speisen-summary-list');

      const triggerCardIds = [
        'alacarte-warme-speisen-french-toast',
        'alacarte-warme-speisen-pfannkuchen',
        'alacarte-warme-speisen-waffeln'
      ];

      let selectedProductName = 'Produkt';
      let selectedProductPrice = 0;
      let selectedAddons = [];

      const parseCardData = (card) => {
        if (!card) return { name: 'Produkt', price: 0 };
        const name = card.querySelector('.btn-text')?.textContent.trim() || 'Produkt';
        const priceText = card.querySelector('.smoothies-inline-price')?.textContent || '';
        const parsedPrice = Number(priceText.replace(/[^\d]/g, ''));
        const price = Number.isFinite(parsedPrice) ? parsedPrice : 0;
        return { name, price };
      };

      const resetSelection = () => {
        options.forEach(btn => btn.classList.remove('selected'));
        selectedAddons = [];
      };

      const closeAll = () => {
        if (popup) popup.classList.remove('open');
        if (summaryPopup) summaryPopup.classList.remove('open');
        if (backdrop) backdrop.classList.remove('open');
        resetSelection();
      };

      const openPopup = (name, price) => {
        selectedProductName = name;
        selectedProductPrice = price;
        resetSelection();
        if (popupTitle) popupTitle.textContent = name;
        if (backdrop) backdrop.classList.add('open');
        if (popup) popup.classList.add('open');
      };

      const renderSummary = () => {
        if (!summaryList) return;
        const additivesText = selectedAddons.length ? selectedAddons.join(', ') : '-';
        summaryList.innerHTML = '<ul>' +
          `<li class="popup-summary-item"><span class="popup-summary-label">${selectedProductName}:</span>${additivesText}</li>` +
          '</ul>';
      };

      triggerCardIds.forEach((cardId) => {
        const card = document.getElementById(cardId);
        if (!card) return;

        const openForCard = () => {
          const { name, price } = parseCardData(card);
          openPopup(name, price);
        };

        card.addEventListener('click', openForCard);

        const addBtn = card.querySelector('.smoothies-inline-add-btn');
        if (addBtn) {
          addBtn.addEventListener('click', (event) => {
            event.stopPropagation();
            openForCard();
          });
        }
      });

      options.forEach(btn => {
        btn.addEventListener('click', () => {
          btn.classList.toggle('selected');
          selectedAddons = Array.from(options)
            .filter(optionBtn => optionBtn.classList.contains('selected'))
            .map(optionBtn => optionBtn.querySelector('.popup-option-label')?.textContent.trim())
            .filter(Boolean);
        });
      });

      if (abbrechenBtn) {
        abbrechenBtn.addEventListener('click', closeAll);
      }

      if (closeXBtn) {
        closeXBtn.addEventListener('click', closeAll);
      }

      if (summaryCloseXBtn) {
        summaryCloseXBtn.addEventListener('click', closeAll);
      }

      if (weiterBtn) {
        weiterBtn.addEventListener('click', () => {
          if (popup) popup.classList.remove('open');
          renderSummary();
          if (summaryPopup) summaryPopup.classList.add('open');
        });
      }

      if (summaryZuruckBtn) {
        summaryZuruckBtn.addEventListener('click', () => {
          if (summaryPopup) summaryPopup.classList.remove('open');
          if (popup) popup.classList.add('open');
        });
      }

      if (summaryWeiterBtn) {
        summaryWeiterBtn.addEventListener('click', () => {
          const additivesText = selectedAddons.length ? selectedAddons.join(', ') : '-';
          const cartGroupId = breakfastCartItemId;
          breakfastCartItems.push({
            id: breakfastCartItemId,
            groupId: cartGroupId,
            itemType: 'base',
            name: selectedProductName,
            quantity: 1,
            unitPrice: selectedProductPrice,
            totalPrice: selectedProductPrice,
            summary: `* Zusätze: ${additivesText}`
          });
          breakfastCartItemId += 1;

          syncBreakfastCartState();
          closeAll();
        });
      }
    })();

    // Gekochte Eier / Pochierte Eier Flow
    (() => {
      const backdrop = document.getElementById('half-popup-backdrop');
      const popup = document.getElementById('gekochte-eier-popup');
      const popupTitle = popup ? popup.querySelector('.popup-title') : null;
      const options = Array.from(document.querySelectorAll('[data-gekochte-eier-option]'));
      const abbrechenBtn = document.getElementById('gekochte-eier-abbrechen');
      const closeXBtn = document.getElementById('gekochte-eier-close-x');
      const weiterBtn = document.getElementById('gekochte-eier-weiter');
      const triggerBtnGekochte = document.getElementById('alacarte-eierspeisen-gekochte-eier');
      const triggerBtnPochierte = document.getElementById('alacarte-eierspeisen-pochierte-eier');
      const kochzeitPopup = document.getElementById('half-popup-15');
      const kochzeitOptions = document.querySelectorAll('[data-popup15-option]');
      const kochzeitZuruckBtn = document.getElementById('popup15-zuruck');
      const kochzeitWeiterBtn = document.getElementById('popup15-weiter');
      const zubereitungsartPopup = document.getElementById('half-popup-17');
      const zubereitungsartOptions = document.querySelectorAll('[data-popup17-option]');
      const zubereitungsartZuruckBtn = document.getElementById('popup17-zuruck');
      const zubereitungsartCloseXBtn = document.getElementById('popup17-close-x');
      const zubereitungsartWeiterBtn = document.getElementById('popup17-weiter');
      const summaryPopup = document.getElementById('gekochte-eier-summary-popup');
      const summaryList = document.getElementById('gekochte-eier-summary-list');
      const summaryZuruckBtn = document.getElementById('gekochte-eier-summary-zuruck');
      const summaryCloseXBtn = document.getElementById('gekochte-eier-summary-close-x');
      const summaryWeiterBtn = document.getElementById('gekochte-eier-summary-weiter');

      let selectedCount = '';
      let selectedPrice = 0;
      let selectedKochzeit = '';
      let selectedPreparation = '';
      let isGekochteEierKochzeitFlowActive = false;
      let isPochierteGarzeitFlowActive = false;
      let currentFlowItem = {
        cartName: 'Gekochte Eier',
        title: 'Gekochte Eier',
        summaryLabel: 'Gekochte Eier',
        prices: [10, 19, 27, 35],
        nextStep: 'kochzeit',
        stepLabel: 'Kochzeit'
      };

      const applyFlowItemToPopup = () => {
        if (popupTitle) popupTitle.textContent = currentFlowItem.title;
        options.forEach((btn, index) => {
          const priceEl = btn.querySelector('.popup-option-price');
          if (!priceEl) return;
          const price = currentFlowItem.prices[index] || 0;
          priceEl.textContent = `CHF ${price}`;
        });
      };

      const resetSelection = () => {
        options.forEach(btn => btn.classList.remove('selected'));
        selectedCount = '';
        selectedPrice = 0;
        selectedKochzeit = '';
        selectedPreparation = '';
        isGekochteEierKochzeitFlowActive = false;
        isPochierteGarzeitFlowActive = false;
        if (weiterBtn) weiterBtn.classList.remove('enabled');
        kochzeitOptions.forEach(btn => btn.classList.remove('selected'));
        if (kochzeitWeiterBtn) kochzeitWeiterBtn.classList.remove('enabled');
        zubereitungsartOptions.forEach(btn => btn.classList.remove('selected'));
        if (zubereitungsartWeiterBtn) zubereitungsartWeiterBtn.classList.remove('enabled');
      };

      const closePopup = () => {
        if (popup) popup.classList.remove('open');
        if (kochzeitPopup) kochzeitPopup.classList.remove('open');
        if (zubereitungsartPopup) zubereitungsartPopup.classList.remove('open');
        if (summaryPopup) summaryPopup.classList.remove('open');
        if (backdrop) backdrop.classList.remove('open');
        resetSelection();
      };

      const renderSummary = () => {
        if (!summaryList) return;
        const summaryStepLabel = currentFlowItem.nextStep === 'zubereitungsart' && isPochierteGarzeitFlowActive
          ? 'Kochzeit'
          : currentFlowItem.stepLabel;
        const summaryStepValue = currentFlowItem.nextStep === 'zubereitungsart' && isPochierteGarzeitFlowActive
          ? selectedKochzeit
          : selectedPreparation;
        summaryList.innerHTML = '<ul>' +
          `<li class="popup-summary-item"><span class="popup-summary-label">${currentFlowItem.summaryLabel}:</span>${selectedCount}</li>` +
          `<li class="popup-summary-item"><span class="popup-summary-label">${summaryStepLabel}:</span>${summaryStepValue}</li>` +
          '</ul>';
      };

      if (triggerBtnGekochte) {
        triggerBtnGekochte.addEventListener('click', () => {
          currentFlowItem = {
            cartName: 'Gekochte Eier',
            title: 'Gekochte Eier',
            summaryLabel: 'Gekochte Eier',
            prices: [10, 19, 27, 35],
            nextStep: 'kochzeit',
            stepLabel: 'Kochzeit'
          };
          resetSelection();
          applyFlowItemToPopup();
          if (backdrop) backdrop.classList.add('open');
          if (popup) popup.classList.add('open');
        });
      }

      if (triggerBtnPochierte) {
        triggerBtnPochierte.addEventListener('click', () => {
          currentFlowItem = {
            cartName: 'Pochierte Eier',
            title: 'Pochierte Eier',
            summaryLabel: 'Pochierte Eier',
            prices: [11, 20, 28, 35],
            nextStep: 'zubereitungsart',
            stepLabel: 'Zubereitungsart'
          };
          resetSelection();
          applyFlowItemToPopup();
          if (backdrop) backdrop.classList.add('open');
          if (popup) popup.classList.add('open');
        });
      }

      options.forEach(btn => {
        btn.addEventListener('click', () => {
          const countLabel = btn.querySelector('.popup-option-label')?.textContent.trim() || '';
          const priceText = btn.querySelector('.popup-option-price')?.textContent || '';
          const parsedPrice = Number(priceText.replace(/[^\d]/g, ''));

          options.forEach(b => b.classList.remove('selected'));
          btn.classList.add('selected');

          selectedCount = countLabel;
          selectedPrice = Number.isFinite(parsedPrice) ? parsedPrice : 0;

          if (weiterBtn) weiterBtn.classList.add('enabled');
        });
      });

      if (abbrechenBtn) {
        abbrechenBtn.addEventListener('click', closePopup);
      }

      if (closeXBtn) {
        closeXBtn.addEventListener('click', closePopup);
      }

      if (weiterBtn) {
        weiterBtn.addEventListener('click', () => {
          if (!selectedCount || selectedPrice <= 0) return;

          if (popup) popup.classList.remove('open');
          isGekochteEierKochzeitFlowActive = true;
          selectedKochzeit = '';
          selectedPreparation = '';
          isPochierteGarzeitFlowActive = false;

          if (currentFlowItem.nextStep === 'zubereitungsart') {
            zubereitungsartOptions.forEach(btn => btn.classList.remove('selected'));
            if (zubereitungsartWeiterBtn) zubereitungsartWeiterBtn.classList.remove('enabled');
            if (zubereitungsartPopup) zubereitungsartPopup.classList.add('open');
            return;
          }

          kochzeitOptions.forEach(btn => btn.classList.remove('selected'));
          if (kochzeitWeiterBtn) kochzeitWeiterBtn.classList.remove('enabled');
          if (kochzeitPopup) kochzeitPopup.classList.add('open');
        });
      }

      kochzeitOptions.forEach((btn) => {
        btn.addEventListener('click', (event) => {
          if (!isGekochteEierKochzeitFlowActive) return;
          if (currentFlowItem.nextStep !== 'kochzeit' && !isPochierteGarzeitFlowActive) return;
          event.preventDefault();
          event.stopImmediatePropagation();

          kochzeitOptions.forEach(optionBtn => optionBtn.classList.remove('selected'));
          btn.classList.add('selected');

          selectedKochzeit = btn.querySelector('.popup-option-label')?.textContent.trim() || '';
          if (kochzeitWeiterBtn) kochzeitWeiterBtn.classList.add('enabled');
        }, true);
      });

      if (kochzeitZuruckBtn) {
        kochzeitZuruckBtn.addEventListener('click', (event) => {
          if (!isGekochteEierKochzeitFlowActive) return;
          if (currentFlowItem.nextStep !== 'kochzeit' && !isPochierteGarzeitFlowActive) return;
          event.preventDefault();
          event.stopImmediatePropagation();

          if (kochzeitPopup) kochzeitPopup.classList.remove('open');
          if (isPochierteGarzeitFlowActive) {
            if (zubereitungsartPopup) zubereitungsartPopup.classList.add('open');
          } else if (popup) {
            popup.classList.add('open');
          }
        }, true);
      }

      if (kochzeitWeiterBtn) {
        kochzeitWeiterBtn.addEventListener('click', (event) => {
          if (!isGekochteEierKochzeitFlowActive) return;
          if (currentFlowItem.nextStep !== 'kochzeit' && !isPochierteGarzeitFlowActive) return;
          event.preventDefault();
          event.stopImmediatePropagation();
          const selectedTime = selectedKochzeit;
          if (!selectedCount || selectedPrice <= 0 || !selectedTime) return;

          if (currentFlowItem.nextStep === 'kochzeit') {
            selectedPreparation = selectedTime;
          }

          if (kochzeitPopup) kochzeitPopup.classList.remove('open');
          renderSummary();
          if (summaryPopup) summaryPopup.classList.add('open');
        }, true);
      }

      zubereitungsartOptions.forEach((btn) => {
        btn.addEventListener('click', (event) => {
          if (!isGekochteEierKochzeitFlowActive) return;
          if (currentFlowItem.nextStep !== 'zubereitungsart') return;
          event.preventDefault();
          event.stopImmediatePropagation();

          zubereitungsartOptions.forEach(optionBtn => optionBtn.classList.remove('selected'));
          btn.classList.add('selected');

          selectedPreparation = btn.querySelector('.popup-option-label')?.textContent.trim() || '';
          if (zubereitungsartWeiterBtn) zubereitungsartWeiterBtn.classList.add('enabled');
        }, true);
      });

      if (zubereitungsartZuruckBtn) {
        zubereitungsartZuruckBtn.addEventListener('click', (event) => {
          if (!isGekochteEierKochzeitFlowActive) return;
          if (currentFlowItem.nextStep !== 'zubereitungsart') return;
          event.preventDefault();
          event.stopImmediatePropagation();

          if (zubereitungsartPopup) zubereitungsartPopup.classList.remove('open');
          if (popup) popup.classList.add('open');
        }, true);
      }

      if (zubereitungsartCloseXBtn) {
        zubereitungsartCloseXBtn.addEventListener('click', (event) => {
          if (!isGekochteEierKochzeitFlowActive) return;
          if (currentFlowItem.nextStep !== 'zubereitungsart') return;
          event.preventDefault();
          event.stopImmediatePropagation();
          closePopup();
        }, true);
      }

      if (zubereitungsartWeiterBtn) {
        zubereitungsartWeiterBtn.addEventListener('click', (event) => {
          if (!isGekochteEierKochzeitFlowActive) return;
          if (currentFlowItem.nextStep !== 'zubereitungsart') return;
          event.preventDefault();
          event.stopImmediatePropagation();
          if (!selectedCount || selectedPrice <= 0 || !selectedPreparation) return;

          if (selectedPreparation === 'Garzeit in Minuten wählen' || selectedPreparation === 'Garstufe in Minuten wählen') {
            isPochierteGarzeitFlowActive = true;
            selectedKochzeit = '';
            if (kochzeitWeiterBtn) kochzeitWeiterBtn.classList.remove('enabled');
            kochzeitOptions.forEach(btn => btn.classList.remove('selected'));
            if (zubereitungsartPopup) zubereitungsartPopup.classList.remove('open');
            if (kochzeitPopup) kochzeitPopup.classList.add('open');
            return;
          }

          isPochierteGarzeitFlowActive = false;
          selectedKochzeit = '';

          if (zubereitungsartPopup) zubereitungsartPopup.classList.remove('open');
          renderSummary();
          if (summaryPopup) summaryPopup.classList.add('open');
        }, true);
      }

      if (summaryZuruckBtn) {
        summaryZuruckBtn.addEventListener('click', () => {
          if (!isGekochteEierKochzeitFlowActive) return;
          if (summaryPopup) summaryPopup.classList.remove('open');
          if (currentFlowItem.nextStep === 'zubereitungsart') {
            if (isPochierteGarzeitFlowActive) {
              if (kochzeitPopup) kochzeitPopup.classList.add('open');
            } else if (zubereitungsartPopup) {
              zubereitungsartPopup.classList.add('open');
            }
          } else if (kochzeitPopup) {
            kochzeitPopup.classList.add('open');
          }
        });
      }

      if (summaryCloseXBtn) {
        summaryCloseXBtn.addEventListener('click', closePopup);
      }

      if (summaryWeiterBtn) {
        summaryWeiterBtn.addEventListener('click', () => {
          const summaryStepValue = currentFlowItem.nextStep === 'zubereitungsart' && isPochierteGarzeitFlowActive
            ? selectedKochzeit
            : selectedPreparation;
          const summaryStepLabel = currentFlowItem.nextStep === 'zubereitungsart' && isPochierteGarzeitFlowActive
            ? 'Kochzeit'
            : currentFlowItem.stepLabel;
          if (!selectedCount || selectedPrice <= 0 || !summaryStepValue) return;

          const cartGroupId = breakfastCartItemId;
          breakfastCartItems.push({
            id: breakfastCartItemId,
            groupId: cartGroupId,
            itemType: 'base',
            name: currentFlowItem.cartName,
            quantity: 1,
            unitPrice: selectedPrice,
            totalPrice: selectedPrice,
            summary: `* ${currentFlowItem.summaryLabel}: ${selectedCount}\n* ${summaryStepLabel}: ${summaryStepValue}`
          });
          breakfastCartItemId += 1;

          syncBreakfastCartState();
          closePopup();
        });
      }
    })();

    // Omelette Flow using existing Zubereitungsart popup
    (() => {
      const backdrop = document.getElementById('half-popup-backdrop');
      const triggerBtn = document.getElementById('alacarte-eierspeisen-omelette');
      const popup = document.getElementById('half-popup-16');
      const popupTitle = popup ? popup.querySelector('.popup-title') : null;
      const defaultPopupTitle = popupTitle ? popupTitle.textContent : 'Zubereitungsart';
      const options = Array.from(document.querySelectorAll('[data-popup16-option]'));
      const zuruckBtn = document.getElementById('popup16-zuruck');
      const closeXBtn = document.getElementById('popup16-close-x');
      const weiterBtn = document.getElementById('popup16-weiter');
      const weiterePopup = document.getElementById('half-popup-18');
      const weitereOptions = Array.from(document.querySelectorAll('[data-popup18-option]'));
      const weitereZuruckBtn = document.getElementById('popup18-zuruck');
      const weitereCloseXBtn = document.getElementById('popup18-close-x');
      const weitereWeiterBtn = document.getElementById('popup18-weiter');
      const summaryPopup = document.getElementById('omelette-summary-popup');
      const summaryList = document.getElementById('omelette-summary-list');
      const summaryZuruckBtn = document.getElementById('omelette-summary-zuruck');
      const summaryCloseXBtn = document.getElementById('omelette-summary-close-x');
      const summaryWeiterBtn = document.getElementById('omelette-summary-weiter');

      let selectedPreparation = '';
      let selectedFurtherParts = [];
      let isOmeletteZubereitungsartFlowActive = false;

      const resetSelection = () => {
        options.forEach(btn => btn.classList.remove('selected'));
        weitereOptions.forEach(btn => btn.classList.remove('selected'));
        selectedPreparation = '';
        selectedFurtherParts = [];
        if (weiterBtn) weiterBtn.classList.remove('enabled');
      };

      const closePopup = () => {
        if (popup) popup.classList.remove('open');
        if (weiterePopup) weiterePopup.classList.remove('open');
        if (summaryPopup) summaryPopup.classList.remove('open');
        if (backdrop) backdrop.classList.remove('open');
        if (popupTitle) popupTitle.textContent = defaultPopupTitle;
        resetSelection();
        isOmeletteZubereitungsartFlowActive = false;
      };

      const renderSummary = () => {
        if (!summaryList) return;
        const furtherText = selectedFurtherParts.length ? selectedFurtherParts.join(', ') : '-';
        summaryList.innerHTML = '<ul>' +
          `<li class="popup-summary-item"><span class="popup-summary-label">Omelette:</span>${selectedPreparation}</li>` +
          `<li class="popup-summary-item"><span class="popup-summary-label">Weitere Bestandteile:</span>${furtherText}</li>` +
          '</ul>';
      };

      if (triggerBtn) {
        triggerBtn.addEventListener('click', () => {
          isOmeletteZubereitungsartFlowActive = true;
          resetSelection();
          if (popupTitle) popupTitle.textContent = 'Omelette';
          if (backdrop) backdrop.classList.add('open');
          if (popup) popup.classList.add('open');
        });
      }

      options.forEach(btn => {
        btn.addEventListener('click', (event) => {
          if (!isOmeletteZubereitungsartFlowActive) return;
          event.preventDefault();
          event.stopImmediatePropagation();

          options.forEach(optionBtn => optionBtn.classList.remove('selected'));
          btn.classList.add('selected');
          selectedPreparation = btn.querySelector('.popup-option-label')?.textContent.trim() || '';
          if (weiterBtn) weiterBtn.classList.add('enabled');
        }, true);
      });

      if (zuruckBtn) {
        zuruckBtn.addEventListener('click', (event) => {
          if (!isOmeletteZubereitungsartFlowActive) return;
          event.preventDefault();
          event.stopImmediatePropagation();
          closePopup();
        }, true);
      }

      if (closeXBtn) {
        closeXBtn.addEventListener('click', (event) => {
          if (!isOmeletteZubereitungsartFlowActive) return;
          event.preventDefault();
          event.stopImmediatePropagation();
          closePopup();
        }, true);
      }

      if (weiterBtn) {
        weiterBtn.addEventListener('click', (event) => {
          if (!isOmeletteZubereitungsartFlowActive) return;
          event.preventDefault();
          event.stopImmediatePropagation();
          if (!selectedPreparation) return;

          if (popup) popup.classList.remove('open');
          if (weiterePopup) weiterePopup.classList.add('open');
        }, true);
      }

      weitereOptions.forEach(btn => {
        btn.addEventListener('click', (event) => {
          if (!isOmeletteZubereitungsartFlowActive) return;
          event.preventDefault();
          event.stopImmediatePropagation();

          btn.classList.toggle('selected');
          selectedFurtherParts = weitereOptions
            .filter(optionBtn => optionBtn.classList.contains('selected'))
            .map(optionBtn => optionBtn.querySelector('.popup-option-label')?.textContent.trim())
            .filter(Boolean);
        }, true);
      });

      if (weitereZuruckBtn) {
        weitereZuruckBtn.addEventListener('click', (event) => {
          if (!isOmeletteZubereitungsartFlowActive) return;
          event.preventDefault();
          event.stopImmediatePropagation();
          if (weiterePopup) weiterePopup.classList.remove('open');
          if (popup) popup.classList.add('open');
        }, true);
      }

      if (weitereCloseXBtn) {
        weitereCloseXBtn.addEventListener('click', (event) => {
          if (!isOmeletteZubereitungsartFlowActive) return;
          event.preventDefault();
          event.stopImmediatePropagation();
          closePopup();
        }, true);
      }

      if (weitereWeiterBtn) {
        weitereWeiterBtn.addEventListener('click', (event) => {
          if (!isOmeletteZubereitungsartFlowActive) return;
          event.preventDefault();
          event.stopImmediatePropagation();
          if (!selectedPreparation) return;

          if (weiterePopup) weiterePopup.classList.remove('open');
          renderSummary();
          if (summaryPopup) summaryPopup.classList.add('open');
        }, true);
      }

      if (summaryZuruckBtn) {
        summaryZuruckBtn.addEventListener('click', () => {
          if (!isOmeletteZubereitungsartFlowActive) return;
          if (summaryPopup) summaryPopup.classList.remove('open');
          if (weiterePopup) weiterePopup.classList.add('open');
        });
      }

      if (summaryCloseXBtn) {
        summaryCloseXBtn.addEventListener('click', () => {
          if (!isOmeletteZubereitungsartFlowActive) return;
          closePopup();
        });
      }

      if (summaryWeiterBtn) {
        summaryWeiterBtn.addEventListener('click', () => {
          if (!selectedPreparation) return;
          const furtherText = selectedFurtherParts.length ? selectedFurtherParts.join(', ') : '-';

          const cartGroupId = breakfastCartItemId;
          breakfastCartItems.push({
            id: breakfastCartItemId,
            groupId: cartGroupId,
            itemType: 'base',
            name: 'Omelette',
            quantity: 1,
            unitPrice: 23,
            totalPrice: 23,
            summary: `* Zubereitungsart: ${selectedPreparation}\n* Weitere Bestandteile: ${furtherText}`
          });
          breakfastCartItemId += 1;

          syncBreakfastCartState();
          closePopup();
        });
      }
    })();

    // Ruehrei Flow using existing Zubereitungsart popup
    (() => {
      const backdrop = document.getElementById('half-popup-backdrop');
      const triggerBtn = document.getElementById('alacarte-eierspeisen-ruehrei');
      const popup = document.getElementById('half-popup-16');
      const popupTitle = popup ? popup.querySelector('.popup-title') : null;
      const defaultPopupTitle = popupTitle ? popupTitle.textContent : 'Zubereitungsart';
      const options = Array.from(document.querySelectorAll('[data-popup16-option]'));
      const zuruckBtn = document.getElementById('popup16-zuruck');
      const closeXBtn = document.getElementById('popup16-close-x');
      const weiterBtn = document.getElementById('popup16-weiter');
      const weiterePopup = document.getElementById('half-popup-18');
      const weitereOptions = Array.from(document.querySelectorAll('[data-popup18-option]'));
      const weitereZuruckBtn = document.getElementById('popup18-zuruck');
      const weitereCloseXBtn = document.getElementById('popup18-close-x');
      const weitereWeiterBtn = document.getElementById('popup18-weiter');
      const summaryPopup = document.getElementById('ruehrei-summary-popup');
      const summaryList = document.getElementById('ruehrei-summary-list');
      const summaryZuruckBtn = document.getElementById('ruehrei-summary-zuruck');
      const summaryCloseXBtn = document.getElementById('ruehrei-summary-close-x');
      const summaryWeiterBtn = document.getElementById('ruehrei-summary-weiter');

      let selectedPreparation = '';
      let selectedFurtherParts = [];
      let isRuehreiZubereitungsartFlowActive = false;

      const resetSelection = () => {
        options.forEach(btn => btn.classList.remove('selected'));
        weitereOptions.forEach(btn => btn.classList.remove('selected'));
        selectedPreparation = '';
        selectedFurtherParts = [];
        if (weiterBtn) weiterBtn.classList.remove('enabled');
      };

      const closePopup = () => {
        if (popup) popup.classList.remove('open');
        if (weiterePopup) weiterePopup.classList.remove('open');
        if (summaryPopup) summaryPopup.classList.remove('open');
        if (backdrop) backdrop.classList.remove('open');
        if (popupTitle) popupTitle.textContent = defaultPopupTitle;
        resetSelection();
        isRuehreiZubereitungsartFlowActive = false;
      };

      const renderSummary = () => {
        if (!summaryList) return;
        const furtherText = selectedFurtherParts.length ? selectedFurtherParts.join(', ') : '-';
        summaryList.innerHTML = '<ul>' +
          `<li class="popup-summary-item"><span class="popup-summary-label">Rührei:</span>${selectedPreparation}</li>` +
          `<li class="popup-summary-item"><span class="popup-summary-label">Weitere Bestandteile:</span>${furtherText}</li>` +
          '</ul>';
      };

      if (triggerBtn) {
        triggerBtn.addEventListener('click', () => {
          isRuehreiZubereitungsartFlowActive = true;
          resetSelection();
          if (popupTitle) popupTitle.textContent = 'Rührei';
          if (backdrop) backdrop.classList.add('open');
          if (popup) popup.classList.add('open');
        });
      }

      options.forEach(btn => {
        btn.addEventListener('click', (event) => {
          if (!isRuehreiZubereitungsartFlowActive) return;
          event.preventDefault();
          event.stopImmediatePropagation();

          options.forEach(optionBtn => optionBtn.classList.remove('selected'));
          btn.classList.add('selected');
          selectedPreparation = btn.querySelector('.popup-option-label')?.textContent.trim() || '';
          if (weiterBtn) weiterBtn.classList.add('enabled');
        }, true);
      });

      if (zuruckBtn) {
        zuruckBtn.addEventListener('click', (event) => {
          if (!isRuehreiZubereitungsartFlowActive) return;
          event.preventDefault();
          event.stopImmediatePropagation();
          closePopup();
        }, true);
      }

      if (closeXBtn) {
        closeXBtn.addEventListener('click', (event) => {
          if (!isRuehreiZubereitungsartFlowActive) return;
          event.preventDefault();
          event.stopImmediatePropagation();
          closePopup();
        }, true);
      }

      if (weiterBtn) {
        weiterBtn.addEventListener('click', (event) => {
          if (!isRuehreiZubereitungsartFlowActive) return;
          event.preventDefault();
          event.stopImmediatePropagation();
          if (!selectedPreparation) return;

          if (popup) popup.classList.remove('open');
          if (weiterePopup) weiterePopup.classList.add('open');
        }, true);
      }

      weitereOptions.forEach(btn => {
        btn.addEventListener('click', (event) => {
          if (!isRuehreiZubereitungsartFlowActive) return;
          event.preventDefault();
          event.stopImmediatePropagation();

          btn.classList.toggle('selected');
          selectedFurtherParts = weitereOptions
            .filter(optionBtn => optionBtn.classList.contains('selected'))
            .map(optionBtn => optionBtn.querySelector('.popup-option-label')?.textContent.trim())
            .filter(Boolean);
        }, true);
      });

      if (weitereZuruckBtn) {
        weitereZuruckBtn.addEventListener('click', (event) => {
          if (!isRuehreiZubereitungsartFlowActive) return;
          event.preventDefault();
          event.stopImmediatePropagation();
          if (weiterePopup) weiterePopup.classList.remove('open');
          if (popup) popup.classList.add('open');
        }, true);
      }

      if (weitereCloseXBtn) {
        weitereCloseXBtn.addEventListener('click', (event) => {
          if (!isRuehreiZubereitungsartFlowActive) return;
          event.preventDefault();
          event.stopImmediatePropagation();
          closePopup();
        }, true);
      }

      if (weitereWeiterBtn) {
        weitereWeiterBtn.addEventListener('click', (event) => {
          if (!isRuehreiZubereitungsartFlowActive) return;
          event.preventDefault();
          event.stopImmediatePropagation();
          if (!selectedPreparation) return;
          if (weiterePopup) weiterePopup.classList.remove('open');
          renderSummary();
          if (summaryPopup) summaryPopup.classList.add('open');
        }, true);
      }

      if (summaryZuruckBtn) {
        summaryZuruckBtn.addEventListener('click', () => {
          if (!isRuehreiZubereitungsartFlowActive) return;
          if (summaryPopup) summaryPopup.classList.remove('open');
          if (weiterePopup) weiterePopup.classList.add('open');
        });
      }

      if (summaryCloseXBtn) {
        summaryCloseXBtn.addEventListener('click', () => {
          if (!isRuehreiZubereitungsartFlowActive) return;
          closePopup();
        });
      }

      if (summaryWeiterBtn) {
        summaryWeiterBtn.addEventListener('click', () => {
          if (!selectedPreparation) return;
          const furtherText = selectedFurtherParts.length ? selectedFurtherParts.join(', ') : '-';

          const cartGroupId = breakfastCartItemId;
          breakfastCartItems.push({
            id: breakfastCartItemId,
            groupId: cartGroupId,
            itemType: 'base',
            name: 'Rührei',
            quantity: 1,
            unitPrice: 19,
            totalPrice: 19,
            summary: `* Zubereitungsart: ${selectedPreparation}\n* Weitere Bestandteile: ${furtherText}`
          });
          breakfastCartItemId += 1;

          syncBreakfastCartState();
          closePopup();
        });
      }
    })();

    // Egg Benedict Flow
    (() => {
      const backdrop = document.getElementById('half-popup-backdrop');
      const popup = document.getElementById('egg-benedict-popup');
      const options = document.querySelectorAll('[data-egg-benedict-option]');
      const abbrechenBtn = document.getElementById('egg-benedict-abbrechen');
      const closeXBtn = document.getElementById('egg-benedict-close-x');
      const weiterBtn = document.getElementById('egg-benedict-weiter');
      const triggerBtn = document.getElementById('alacarte-eierspeisen-egg-benedict');
      const zusatzPopup = document.getElementById('half-popup-7');
      const zusatzOptions = Array.from(document.querySelectorAll('[data-popup7-option]'));
      const zusatzZuruckBtn = document.getElementById('popup7-zuruck');
      const zusatzCloseXBtn = document.getElementById('popup7-close-x');
      const zusatzWeiterBtn = document.getElementById('popup7-weiter');
      const summaryPopup = document.getElementById('egg-benedict-summary-popup');
      const summaryList = document.getElementById('egg-benedict-summary-list');
      const summaryZuruckBtn = document.getElementById('egg-benedict-summary-zuruck');
      const summaryCloseXBtn = document.getElementById('egg-benedict-summary-close-x');
      const summaryWeiterBtn = document.getElementById('egg-benedict-summary-weiter');
      const customZusatzOptions = [
        { name: 'Würstchen', price: 11 },
        { name: 'Speck', price: 11 },
        { name: 'Räucherlachs', price: 29 },
        { name: 'Käseteller', price: 22 },
        { name: 'Extra Toast', price: 5 },
        { name: 'Extra Hollandaise (Sauce)', price: 5 }
      ];
      const defaultZusatzOptions = zusatzOptions.map((btn) => ({
        btn,
        display: btn.style.display,
        label: btn.querySelector('.popup-option-label')?.textContent || '',
        price: btn.querySelector('.popup-option-price')?.textContent || ''
      }));

      let selectedCount = '';
      let selectedPrice = 0;
      let selectedAddons = [];
      let isEggBenedictZusatzFlowActive = false;

      const parseZusatzOption = (btn) => {
        const name = btn.querySelector('.popup-option-label')?.textContent.trim() || '';
        const priceText = btn.querySelector('.popup-option-price')?.textContent || '';
        const parsedPrice = Number(priceText.replace(/[^\d]/g, ''));
        const price = Number.isFinite(parsedPrice) ? parsedPrice : 0;
        return { name, price };
      };

      const applyEggBenedictZusatzOptions = () => {
        zusatzOptions.forEach((btn, index) => {
          const config = customZusatzOptions[index];
          const labelEl = btn.querySelector('.popup-option-label');
          const priceEl = btn.querySelector('.popup-option-price');
          btn.classList.remove('selected');

          if (!config) {
            btn.style.display = 'none';
            return;
          }

          btn.style.display = '';
          if (labelEl) labelEl.textContent = config.name;
          if (priceEl) priceEl.textContent = `CHF ${config.price}`;
        });
      };

      const restoreDefaultZusatzOptions = () => {
        defaultZusatzOptions.forEach((state) => {
          const labelEl = state.btn.querySelector('.popup-option-label');
          const priceEl = state.btn.querySelector('.popup-option-price');
          state.btn.style.display = state.display;
          state.btn.classList.remove('selected');
          if (labelEl) labelEl.textContent = state.label;
          if (priceEl) priceEl.textContent = state.price;
        });
      };


      const resetSelection = () => {
        options.forEach(btn => btn.classList.remove('selected'));
        zusatzOptions.forEach(btn => btn.classList.remove('selected'));
        selectedCount = '';
        selectedPrice = 0;
        selectedAddons = [];
        isEggBenedictZusatzFlowActive = false;
        if (weiterBtn) weiterBtn.classList.remove('enabled');
      };

      const closePopup = () => {
        if (popup) popup.classList.remove('open');
        if (zusatzPopup) zusatzPopup.classList.remove('open');
        if (summaryPopup) summaryPopup.classList.remove('open');
        if (backdrop) backdrop.classList.remove('open');
        restoreDefaultZusatzOptions();
        resetSelection();
      };

      const renderSummary = () => {
        if (!summaryList) return;
        const addonText = selectedAddons.length ? selectedAddons.map((addon) => addon.name).join(', ') : '-';
        summaryList.innerHTML = '<ul>' +
          `<li class="popup-summary-item"><span class="popup-summary-label">Egg Benedict:</span>${selectedCount}</li>` +
          `<li class="popup-summary-item"><span class="popup-summary-label">Zusätze:</span>${addonText}</li>` +
          '</ul>';
      };

      if (triggerBtn) {
        triggerBtn.addEventListener('click', () => {
          resetSelection();
          if (backdrop) backdrop.classList.add('open');
          if (popup) popup.classList.add('open');
        });
      }

      options.forEach(btn => {
        btn.addEventListener('click', () => {
          const countLabel = btn.querySelector('.popup-option-label')?.textContent.trim() || '';
          const priceText = btn.querySelector('.popup-option-price')?.textContent || '';
          const parsedPrice = Number(priceText.replace(/[^\d]/g, ''));

          options.forEach(b => b.classList.remove('selected'));
          btn.classList.add('selected');

          selectedCount = countLabel;
          selectedPrice = Number.isFinite(parsedPrice) ? parsedPrice : 0;

          if (weiterBtn) weiterBtn.classList.add('enabled');
        });
      });

      if (abbrechenBtn) {
        abbrechenBtn.addEventListener('click', closePopup);
      }

      if (closeXBtn) {
        closeXBtn.addEventListener('click', closePopup);
      }

      if (weiterBtn) {
        weiterBtn.addEventListener('click', () => {
          if (!selectedCount || selectedPrice <= 0) return;

          if (popup) popup.classList.remove('open');
          isEggBenedictZusatzFlowActive = true;
          selectedAddons = [];
          applyEggBenedictZusatzOptions();
          zusatzOptions.forEach(btn => btn.classList.remove('selected'));
          if (zusatzPopup) zusatzPopup.classList.add('open');
        });
      }

      zusatzOptions.forEach((btn) => {
        btn.addEventListener('click', (event) => {
          if (!isEggBenedictZusatzFlowActive) return;
          event.preventDefault();
          event.stopImmediatePropagation();

          btn.classList.toggle('selected');
          selectedAddons = zusatzOptions
            .filter(optionBtn => optionBtn.classList.contains('selected'))
            .map(optionBtn => parseZusatzOption(optionBtn));
        }, true);
      });

      if (zusatzZuruckBtn) {
        zusatzZuruckBtn.addEventListener('click', (event) => {
          if (!isEggBenedictZusatzFlowActive) return;
          event.preventDefault();
          event.stopImmediatePropagation();

          if (zusatzPopup) zusatzPopup.classList.remove('open');
          if (popup) popup.classList.add('open');
        }, true);
      }

      if (zusatzCloseXBtn) {
        zusatzCloseXBtn.addEventListener('click', (event) => {
          if (!isEggBenedictZusatzFlowActive) return;
          event.preventDefault();
          event.stopImmediatePropagation();
          closePopup();
        }, true);
      }

      if (zusatzWeiterBtn) {
        zusatzWeiterBtn.addEventListener('click', (event) => {
          if (!isEggBenedictZusatzFlowActive) return;
          event.preventDefault();
          event.stopImmediatePropagation();
          if (!selectedCount || selectedPrice <= 0) return;

          if (zusatzPopup) zusatzPopup.classList.remove('open');
          renderSummary();
          if (summaryPopup) summaryPopup.classList.add('open');
        }, true);
      }

      if (summaryZuruckBtn) {
        summaryZuruckBtn.addEventListener('click', () => {
          if (!isEggBenedictZusatzFlowActive) return;
          if (summaryPopup) summaryPopup.classList.remove('open');
          if (zusatzPopup) zusatzPopup.classList.add('open');
        });
      }

      if (summaryCloseXBtn) {
        summaryCloseXBtn.addEventListener('click', () => {
          if (!isEggBenedictZusatzFlowActive) return;
          closePopup();
        });
      }

      if (summaryWeiterBtn) {
        summaryWeiterBtn.addEventListener('click', () => {
          if (!selectedCount || selectedPrice <= 0) return;

          const cartGroupId = breakfastCartItemId;
          breakfastCartItems.push({
            id: breakfastCartItemId,
            groupId: cartGroupId,
            itemType: 'base',
            name: 'Egg Benedict',
            quantity: 1,
            unitPrice: selectedPrice,
            totalPrice: selectedPrice,
            summary: `* Egg Benedict: ${selectedCount}${selectedAddons.length ? `\n* Zusätze: ${selectedAddons.map((addon) => addon.name).join(', ')}` : ''}`
          });
          breakfastCartItemId += 1;

          selectedAddons.forEach((addon) => {
            breakfastCartItems.push({
              id: breakfastCartItemId,
              groupId: cartGroupId,
              itemType: 'addon',
              name: addon.name,
              quantity: 1,
              unitPrice: addon.price,
              totalPrice: addon.price,
              summary: ''
            });
            breakfastCartItemId += 1;
          });

          syncBreakfastCartState();
          closePopup();
        });
      }
    })();

    // Spiegeleier Flow
    (() => {
      const backdrop = document.getElementById('half-popup-backdrop');
      const popup = document.getElementById('spiegeleier-popup');
      const options = document.querySelectorAll('[data-spiegeleier-option]');
      const abbrechenBtn = document.getElementById('spiegeleier-abbrechen');
      const closeXBtn = document.getElementById('spiegeleier-close-x');
      const weiterBtn = document.getElementById('spiegeleier-weiter');
      const triggerBtn = document.getElementById('alacarte-eierspeisen-spiegelei');
      const zubereitungsartPopup = document.getElementById('half-popup-17');
      const zubereitungsartOptions = Array.from(document.querySelectorAll('[data-popup17-option]'));
      const zubereitungsartZuruckBtn = document.getElementById('popup17-zuruck');
      const zubereitungsartCloseXBtn = document.getElementById('popup17-close-x');
      const zubereitungsartWeiterBtn = document.getElementById('popup17-weiter');
      const zusatzPopup = document.getElementById('half-popup-7');
      const zusatzOptions = Array.from(document.querySelectorAll('[data-popup7-option]'));
      const zusatzZuruckBtn = document.getElementById('popup7-zuruck');
      const zusatzWeiterBtn = document.getElementById('popup7-weiter');
      const summaryPopup = document.getElementById('spiegeleier-summary-popup');
      const summaryList = document.getElementById('spiegeleier-summary-list');
      const summaryZuruckBtn = document.getElementById('spiegeleier-summary-zuruck');
      const summaryCloseXBtn = document.getElementById('spiegeleier-summary-close-x');
      const summaryWeiterBtn = document.getElementById('spiegeleier-summary-weiter');
      const customZusatzOptions = [
        { name: 'Würstchen', price: 11 },
        { name: 'Speck', price: 11 },
        { name: 'Räucherlachs', price: 29 },
        { name: 'Käseteller', price: 22 },
        { name: 'Extra Toast', price: 5 },
        { name: 'Extra Hollandaise (Sauce)', price: 5 }
      ];
      const defaultZusatzOptions = zusatzOptions.map((btn) => ({
        btn,
        display: btn.style.display,
        label: btn.querySelector('.popup-option-label')?.textContent || '',
        price: btn.querySelector('.popup-option-price')?.textContent || ''
      }));

      let selectedCount = '';
      let selectedPrice = 0;
      let selectedPreparation = '';
      let selectedAddons = [];
      let isSpiegeleierZubereitungsartFlowActive = false;

      const parseZusatzOption = (btn) => {
        const name = btn.querySelector('.popup-option-label')?.textContent.trim() || '';
        const priceText = btn.querySelector('.popup-option-price')?.textContent || '';
        const parsedPrice = Number(priceText.replace(/[^\d]/g, ''));
        const price = Number.isFinite(parsedPrice) ? parsedPrice : 0;
        return { name, price };
      };

      const applySpiegeleierZusatzOptions = () => {
        zusatzOptions.forEach((btn, index) => {
          const config = customZusatzOptions[index];
          const labelEl = btn.querySelector('.popup-option-label');
          const priceEl = btn.querySelector('.popup-option-price');
          btn.classList.remove('selected');

          if (!config) {
            btn.style.display = 'none';
            return;
          }

          btn.style.display = '';
          if (labelEl) labelEl.textContent = config.name;
          if (priceEl) priceEl.textContent = `CHF ${config.price}`;
        });
      };

      const restoreDefaultZusatzOptions = () => {
        defaultZusatzOptions.forEach((state) => {
          const labelEl = state.btn.querySelector('.popup-option-label');
          const priceEl = state.btn.querySelector('.popup-option-price');
          state.btn.style.display = state.display;
          state.btn.classList.remove('selected');
          if (labelEl) labelEl.textContent = state.label;
          if (priceEl) priceEl.textContent = state.price;
        });
      };

      const resetSelection = () => {
        options.forEach(btn => btn.classList.remove('selected'));
        zubereitungsartOptions.forEach(btn => btn.classList.remove('selected'));
        zusatzOptions.forEach(btn => btn.classList.remove('selected'));
        selectedCount = '';
        selectedPrice = 0;
        selectedPreparation = '';
        selectedAddons = [];
        isSpiegeleierZubereitungsartFlowActive = false;
        if (weiterBtn) weiterBtn.classList.remove('enabled');
        if (zubereitungsartWeiterBtn) zubereitungsartWeiterBtn.classList.remove('enabled');
      };

      const closePopup = () => {
        if (popup) popup.classList.remove('open');
        if (zubereitungsartPopup) zubereitungsartPopup.classList.remove('open');
        if (zusatzPopup) zusatzPopup.classList.remove('open');
        if (summaryPopup) summaryPopup.classList.remove('open');
        if (backdrop) backdrop.classList.remove('open');
        restoreDefaultZusatzOptions();
        resetSelection();
      };

      const renderSummary = () => {
        if (!summaryList) return;
        const addonText = selectedAddons.length ? selectedAddons.map((addon) => addon.name).join(', ') : '-';
        summaryList.innerHTML = '<ul>' +
          `<li class="popup-summary-item"><span class="popup-summary-label">Spiegeleier:</span>${selectedCount}</li>` +
          `<li class="popup-summary-item"><span class="popup-summary-label">Zubereitungsart:</span>${selectedPreparation}</li>` +
          `<li class="popup-summary-item"><span class="popup-summary-label">Zusätze:</span>${addonText}</li>` +
          '</ul>';
      };

      if (triggerBtn) {
        triggerBtn.addEventListener('click', () => {
          resetSelection();
          if (backdrop) backdrop.classList.add('open');
          if (popup) popup.classList.add('open');
        });
      }

      options.forEach(btn => {
        btn.addEventListener('click', () => {
          const countLabel = btn.querySelector('.popup-option-label')?.textContent.trim() || '';
          const priceText = btn.querySelector('.popup-option-price')?.textContent || '';
          const parsedPrice = Number(priceText.replace(/[^\d]/g, ''));

          options.forEach(b => b.classList.remove('selected'));
          btn.classList.add('selected');

          selectedCount = countLabel;
          selectedPrice = Number.isFinite(parsedPrice) ? parsedPrice : 0;
          if (weiterBtn) weiterBtn.classList.add('enabled');
        });
      });

      if (abbrechenBtn) {
        abbrechenBtn.addEventListener('click', closePopup);
      }

      if (closeXBtn) {
        closeXBtn.addEventListener('click', closePopup);
      }

      if (weiterBtn) {
        weiterBtn.addEventListener('click', () => {
          if (!selectedCount || selectedPrice <= 0) return;

          if (popup) popup.classList.remove('open');
          isSpiegeleierZubereitungsartFlowActive = true;
          zubereitungsartOptions.forEach(btn => btn.classList.remove('selected'));
          selectedPreparation = '';
          if (zubereitungsartWeiterBtn) zubereitungsartWeiterBtn.classList.remove('enabled');
          if (zubereitungsartPopup) zubereitungsartPopup.classList.add('open');
        });
      }

      zubereitungsartOptions.forEach((btn) => {
        btn.addEventListener('click', (event) => {
          if (!isSpiegeleierZubereitungsartFlowActive) return;
          event.preventDefault();
          event.stopImmediatePropagation();

          zubereitungsartOptions.forEach(optionBtn => optionBtn.classList.remove('selected'));
          btn.classList.add('selected');
          selectedPreparation = btn.querySelector('.popup-option-label')?.textContent.trim() || '';
          if (zubereitungsartWeiterBtn) zubereitungsartWeiterBtn.classList.add('enabled');
        }, true);
      });

      if (zubereitungsartZuruckBtn) {
        zubereitungsartZuruckBtn.addEventListener('click', (event) => {
          if (!isSpiegeleierZubereitungsartFlowActive) return;
          event.preventDefault();
          event.stopImmediatePropagation();

          if (zubereitungsartPopup) zubereitungsartPopup.classList.remove('open');
          if (popup) popup.classList.add('open');
        }, true);
      }

      if (zubereitungsartCloseXBtn) {
        zubereitungsartCloseXBtn.addEventListener('click', (event) => {
          if (!isSpiegeleierZubereitungsartFlowActive) return;
          event.preventDefault();
          event.stopImmediatePropagation();
          closePopup();
        }, true);
      }

      if (zubereitungsartWeiterBtn) {
        zubereitungsartWeiterBtn.addEventListener('click', (event) => {
          if (!isSpiegeleierZubereitungsartFlowActive) return;
          event.preventDefault();
          event.stopImmediatePropagation();
          if (!selectedCount || selectedPrice <= 0 || !selectedPreparation) return;

          if (zubereitungsartPopup) zubereitungsartPopup.classList.remove('open');
          selectedAddons = [];
          applySpiegeleierZusatzOptions();
          zusatzOptions.forEach(btn => btn.classList.remove('selected'));
          if (zusatzPopup) zusatzPopup.classList.add('open');
        }, true);
      }

      zusatzOptions.forEach((btn) => {
        btn.addEventListener('click', (event) => {
          if (!isSpiegeleierZubereitungsartFlowActive) return;
          event.preventDefault();
          event.stopImmediatePropagation();

          btn.classList.toggle('selected');
          selectedAddons = zusatzOptions
            .filter(optionBtn => optionBtn.classList.contains('selected'))
            .map(optionBtn => parseZusatzOption(optionBtn));
        }, true);
      });

      if (zusatzZuruckBtn) {
        zusatzZuruckBtn.addEventListener('click', (event) => {
          if (!isSpiegeleierZubereitungsartFlowActive) return;
          event.preventDefault();
          event.stopImmediatePropagation();

          if (zusatzPopup) zusatzPopup.classList.remove('open');
          if (zubereitungsartPopup) zubereitungsartPopup.classList.add('open');
        }, true);
      }

      if (zusatzWeiterBtn) {
        zusatzWeiterBtn.addEventListener('click', (event) => {
          if (!isSpiegeleierZubereitungsartFlowActive) return;
          event.preventDefault();
          event.stopImmediatePropagation();
          if (!selectedCount || selectedPrice <= 0 || !selectedPreparation) return;

          if (zusatzPopup) zusatzPopup.classList.remove('open');
          renderSummary();
          if (summaryPopup) summaryPopup.classList.add('open');
        }, true);
      }

      if (summaryZuruckBtn) {
        summaryZuruckBtn.addEventListener('click', () => {
          if (!isSpiegeleierZubereitungsartFlowActive) return;
          if (summaryPopup) summaryPopup.classList.remove('open');
          if (zusatzPopup) zusatzPopup.classList.add('open');
        });
      }

      if (summaryCloseXBtn) {
        summaryCloseXBtn.addEventListener('click', () => {
          if (!isSpiegeleierZubereitungsartFlowActive) return;
          closePopup();
        });
      }

      if (summaryWeiterBtn) {
        summaryWeiterBtn.addEventListener('click', () => {
          if (!selectedCount || selectedPrice <= 0 || !selectedPreparation) return;

          const cartGroupId = breakfastCartItemId;
          breakfastCartItems.push({
            id: breakfastCartItemId,
            groupId: cartGroupId,
            itemType: 'base',
            name: 'Spiegeleier',
            quantity: 1,
            unitPrice: selectedPrice,
            totalPrice: selectedPrice,
            summary: `* Spiegeleier: ${selectedCount}\n* Zubereitungsart: ${selectedPreparation}${selectedAddons.length ? `\n* Zusätze: ${selectedAddons.map((addon) => addon.name).join(', ')}` : ''}`
          });
          breakfastCartItemId += 1;

          selectedAddons.forEach((addon) => {
            breakfastCartItems.push({
              id: breakfastCartItemId,
              groupId: cartGroupId,
              itemType: 'addon',
              name: addon.name,
              quantity: 1,
              unitPrice: addon.price,
              totalPrice: addon.price,
              summary: ''
            });
            breakfastCartItemId += 1;
          });

          syncBreakfastCartState();
          closePopup();
        });
      }
    })();

    // Quick add info popup (Ingwer + Brotauswahl products)
    (() => {
      const backdrop = document.getElementById('half-popup-backdrop');
      const popup = document.getElementById('ingwer-shot-popup');
      const abbrechenBtn = document.getElementById('ingwer-shot-abbrechen');
      const weiterBtn = document.getElementById('ingwer-shot-weiter');
      const popupTitle = popup ? popup.querySelector('.popup-title') : null;
      const popupIntro = popup ? popup.querySelector('.popup-intro') : null;

      let selectedProductName = 'Ingwer & Zitronen Shot';
      let selectedProductPrice = 9;

      const triggerCardIds = [
        'alacarte-ingwer-shot-option',
        'alacarte-brotauswahl-broetchen',
        'alacarte-brotauswahl-croissant',
        'alacarte-brotauswahl-muffin-blaubeeren',
        'alacarte-brotauswahl-muffin-schokolade',
        'alacarte-brotauswahl-daenischer-plunder',
        'alacarte-brotauswahl-pain-au-chocolat',
        'alacarte-brotauswahl-toast-butter',
        'alacarte-brotauswahl-butter',
        'alacarte-aufschnitt-wurste-wuerstchen',
        'alacarte-aufschnitt-wurste-schinken',
        'alacarte-aufschnitt-wurste-speck',
        'alacarte-aufschnitt-wurste-raucherschinken',
        'alacarte-aufschnitt-wurste-serrano-schinken',
        'alacarte-aufschnitt-wurste-buendnerfleisch',
        'alacarte-aufschnitt-wurste-raeucherlachs',
        'alacarte-kase-milchprodukte-kaeseteller',
        'alacarte-kase-milchprodukte-huettenkaese',
        'alacarte-kase-milchprodukte-philadelphia-kaese',
        'alacarte-kase-milchprodukte-magerquark',
        'alacarte-fruechte-fruchtsalat',
        'alacarte-fruechte-exotischer-fruechteteller',
        'alacarte-fruechte-gemischte-beeren',
        'alacarte-cerealien-hausgemachtes-birchermuesli'
      ];

      const parseCardData = (card) => {
        if (!card) return { name: 'Produkt', price: 0 };
        const name = card.querySelector('.btn-text')?.textContent.trim() || 'Produkt';
        const priceText = card.querySelector('.smoothies-inline-price, .shot-inline-price')?.textContent || '';
        const parsedPrice = Number(priceText.replace(/[^\d]/g, ''));
        const price = Number.isFinite(parsedPrice) ? parsedPrice : 0;
        return { name, price };
      };

      const setPopupContent = (name, price) => {
        selectedProductName = name;
        selectedProductPrice = price;
        if (popupTitle) popupTitle.textContent = name;
        if (popupIntro) popupIntro.textContent = `Möchten Sie ${name} (CHF ${price}) zum Warenkorb hinzufügen?`;
      };

      const openPopup = () => {
        if (backdrop) backdrop.classList.add('open');
        if (popup) popup.classList.add('open');
      };

      const closePopup = () => {
        if (popup) popup.classList.remove('open');
        if (backdrop) backdrop.classList.remove('open');
      };

      triggerCardIds.forEach((cardId) => {
        const card = document.getElementById(cardId);
        if (!card) return;

        const openForCard = () => {
          const { name, price } = parseCardData(card);
          setPopupContent(name, price);
          openPopup();
        };

        card.addEventListener('click', openForCard);

        const addBtn = card.querySelector('.shot-inline-add-btn, .smoothies-inline-add-btn');
        if (addBtn) {
          addBtn.addEventListener('click', (event) => {
            event.stopPropagation();
            openForCard();
          });
        }
      });

      if (abbrechenBtn) {
        abbrechenBtn.addEventListener('click', () => {
          closePopup();
        });
      }

      if (weiterBtn) {
        weiterBtn.addEventListener('click', () => {
          const cartGroupId = breakfastCartItemId;
          breakfastCartItems.push({
            id: breakfastCartItemId,
            groupId: cartGroupId,
            itemType: 'base',
            name: selectedProductName,
            quantity: 1,
            unitPrice: selectedProductPrice,
            totalPrice: selectedProductPrice,
            summary: `* Produkt: ${selectedProductName}`
          });
          breakfastCartItemId += 1;

          syncBreakfastCartState();
          closePopup();
        });
      }
    })();

    // Marmeladenauswahl Flow (3 Sorten mit FIFO)
    (() => {
      const backdrop = document.getElementById('half-popup-backdrop');
      const popup = document.getElementById('marmelade-popup');
      const summaryPopup = document.getElementById('marmelade-summary-popup');
      const options = Array.from(document.querySelectorAll('[data-marmelade-option]'));
      const slots = [
        document.getElementById('marmelade-slot-1'),
        document.getElementById('marmelade-slot-2'),
        document.getElementById('marmelade-slot-3')
      ];
      const zuruckBtn = document.getElementById('marmelade-abbrechen');
      const weiterBtn = document.getElementById('marmelade-weiter');
      const closeXBtn = document.getElementById('marmelade-close-x');
      const summaryCloseXBtn = document.getElementById('marmelade-summary-close-x');
      const summaryList = document.getElementById('marmelade-summary-list');
      const summaryZuruckBtn = document.getElementById('marmelade-summary-zuruck');
      const summaryWeiterBtn = document.getElementById('marmelade-summary-weiter');
      const marmeladeCard = document.getElementById('alacarte-brotauswahl-marmelade');
      const marmeladeAddBtn = marmeladeCard ? marmeladeCard.querySelector('.smoothies-inline-add-btn') : null;
      const maxSelections = 3;
      const marmeladePrice = 9;

      let selectedOrder = [];

      const removeFromSlot = (index) => {
        if (index < 0 || index >= selectedOrder.length) return;
        selectedOrder.splice(index, 1);
        updateSlots();
        updateOptionState();
        updateWeiterState();
      };

      const updateSlots = () => {
        slots.forEach((slot, index) => {
          if (!slot) return;
          const value = selectedOrder[index] || '';
          slot.innerHTML = '';
          slot.classList.toggle('filled', !!value);

          if (!value) return;

          const textEl = document.createElement('span');
          textEl.className = 'marmelade-slot-text';
          textEl.textContent = value;

          const removeBtn = document.createElement('button');
          removeBtn.type = 'button';
          removeBtn.className = 'marmelade-slot-remove';
          removeBtn.textContent = 'x';
          removeBtn.setAttribute('aria-label', `Auswahl entfernen: ${value}`);
          removeBtn.addEventListener('click', (event) => {
            event.preventDefault();
            event.stopPropagation();
            removeFromSlot(index);
          });

          slot.appendChild(textEl);
          slot.appendChild(removeBtn);
        });
      };

      const updateOptionState = () => {
        options.forEach((btn) => btn.classList.remove('selected'));
      };

      const updateWeiterState = () => {
        if (!weiterBtn) return;
        if (selectedOrder.length === maxSelections) {
          weiterBtn.classList.add('enabled');
        } else {
          weiterBtn.classList.remove('enabled');
        }
      };

      const resetSelection = () => {
        selectedOrder = [];
        updateSlots();
        updateOptionState();
        updateWeiterState();
      };

      const renderSummary = () => {
        if (!summaryList) return;
        summaryList.innerHTML = '<ul>' +
          `<li class="popup-summary-item"><span class="popup-summary-label">Marmeladenauswahl:</span>${selectedOrder.join(', ')}</li>` +
          '</ul>';
      };

      const closeAll = () => {
        if (popup) popup.classList.remove('open');
        if (summaryPopup) summaryPopup.classList.remove('open');
        if (backdrop) backdrop.classList.remove('open');
        resetSelection();
      };

      const openPopup = () => {
        resetSelection();
        if (backdrop) backdrop.classList.add('open');
        if (popup) popup.classList.add('open');
      };

      if (marmeladeCard) {
        marmeladeCard.addEventListener('click', openPopup);
      }

      if (marmeladeAddBtn) {
        marmeladeAddBtn.addEventListener('click', (event) => {
          event.stopPropagation();
          openPopup();
        });
      }

      options.forEach((btn) => {
        btn.addEventListener('click', () => {
          const name = btn.querySelector('.popup-option-label')?.textContent.trim() || '';
          if (!name) return;

          if (selectedOrder.length >= maxSelections) {
            selectedOrder.shift();
          }
          selectedOrder.push(name);

          updateSlots();
          updateOptionState();
          updateWeiterState();
        });
      });

      if (zuruckBtn) {
        zuruckBtn.addEventListener('click', closeAll);
      }

      if (closeXBtn) {
        closeXBtn.addEventListener('click', closeAll);
      }

      if (summaryCloseXBtn) {
        summaryCloseXBtn.addEventListener('click', closeAll);
      }

      if (weiterBtn) {
        weiterBtn.addEventListener('click', () => {
          if (selectedOrder.length !== maxSelections) return;
          if (popup) popup.classList.remove('open');
          renderSummary();
          if (summaryPopup) summaryPopup.classList.add('open');
        });
      }

      if (summaryZuruckBtn) {
        summaryZuruckBtn.addEventListener('click', () => {
          if (summaryPopup) summaryPopup.classList.remove('open');
          if (popup) popup.classList.add('open');
        });
      }

      if (summaryWeiterBtn) {
        summaryWeiterBtn.addEventListener('click', () => {
          if (selectedOrder.length !== maxSelections) return;

          const cartGroupId = breakfastCartItemId;
          breakfastCartItems.push({
            id: breakfastCartItemId,
            groupId: cartGroupId,
            itemType: 'base',
            name: 'Marmeladenauswahl (3 Sorten)',
            quantity: 1,
            unitPrice: marmeladePrice,
            totalPrice: marmeladePrice,
            summary: `* Marmeladenauswahl: ${selectedOrder.join(', ')}`
          });
          breakfastCartItemId += 1;

          syncBreakfastCartState();
          closeAll();
        });
      }
    })();

    // Joghurt Flow
    (() => {
      const backdrop = document.getElementById('half-popup-backdrop');
      const popup = document.getElementById('joghurt-popup');
      const options = Array.from(document.querySelectorAll('[data-joghurt-option]'));
      const zuruckBtn = document.getElementById('joghurt-zuruck');
      const closeXBtn = document.getElementById('joghurt-close-x');
      const weiterBtn = document.getElementById('joghurt-weiter');
      const zusatzPopup = document.getElementById('half-popup-7');
      const zusatzOptions = Array.from(document.querySelectorAll('[data-popup7-option]'));
      const zusatzZuruckBtn = document.getElementById('popup7-zuruck');
      const zusatzWeiterBtn = document.getElementById('popup7-weiter');
      const summaryPopup = document.getElementById('joghurt-summary-popup');
      const summaryList = document.getElementById('joghurt-summary-list');
      const summaryZuruckBtn = document.getElementById('joghurt-summary-zuruck');
      const summaryCloseXBtn = document.getElementById('joghurt-summary-close-x');
      const summaryWeiterBtn = document.getElementById('joghurt-summary-weiter');
      const customZusatzOptions = [
        { name: 'Gemischte Beeren', price: 7 },
        { name: 'Nüsse', price: 7 },
        { name: 'Banane', price: 5 },
        { name: 'Granola', price: 6 },
        { name: 'Müesli', price: 6 },
        { name: 'Honig', price: 3 }
      ];
      const defaultZusatzOptions = zusatzOptions.map((btn) => ({
        btn,
        display: btn.style.display,
        label: btn.querySelector('.popup-option-label')?.textContent || '',
        price: btn.querySelector('.popup-option-price')?.textContent || ''
      }));
      const joghurtCard = document.getElementById('alacarte-kase-milchprodukte-joghurt');
      const joghurtAddBtn = joghurtCard ? joghurtCard.querySelector('.smoothies-inline-add-btn') : null;
      const joghurtPrice = 6;

      let selectedFlavor = '';
      let selectedAddons = [];
      let isJoghurtZusatzFlowActive = false;

      const parseZusatzOption = (btn) => {
        const name = btn.querySelector('.popup-option-label')?.textContent.trim() || '';
        const priceText = btn.querySelector('.popup-option-price')?.textContent || '';
        const parsedPrice = Number(priceText.replace(/[^\d]/g, ''));
        const price = Number.isFinite(parsedPrice) ? parsedPrice : 0;
        return { name, price };
      };

      const applyJoghurtZusatzOptions = () => {
        zusatzOptions.forEach((btn, index) => {
          const config = customZusatzOptions[index];
          const labelEl = btn.querySelector('.popup-option-label');
          const priceEl = btn.querySelector('.popup-option-price');
          btn.classList.remove('selected');

          if (!config) {
            btn.style.display = 'none';
            return;
          }

          btn.style.display = '';
          if (labelEl) labelEl.textContent = config.name;
          if (priceEl) priceEl.textContent = `CHF ${config.price}`;
        });
      };

      const restoreDefaultZusatzOptions = () => {
        defaultZusatzOptions.forEach((state) => {
          const labelEl = state.btn.querySelector('.popup-option-label');
          const priceEl = state.btn.querySelector('.popup-option-price');
          state.btn.style.display = state.display;
          state.btn.classList.remove('selected');
          if (labelEl) labelEl.textContent = state.label;
          if (priceEl) priceEl.textContent = state.price;
        });
      };

      const resetSelection = () => {
        selectedFlavor = '';
        selectedAddons = [];
        isJoghurtZusatzFlowActive = false;
        options.forEach((btn) => btn.classList.remove('selected'));
        zusatzOptions.forEach((btn) => btn.classList.remove('selected'));
        if (weiterBtn) weiterBtn.classList.remove('enabled');
      };

      const closePopup = () => {
        if (popup) popup.classList.remove('open');
        if (zusatzPopup) zusatzPopup.classList.remove('open');
        if (summaryPopup) summaryPopup.classList.remove('open');
        if (backdrop) backdrop.classList.remove('open');
        restoreDefaultZusatzOptions();
        resetSelection();
      };

      const renderSummary = () => {
        if (!summaryList) return;
        const addonText = selectedAddons.length ? selectedAddons.map((addon) => addon.name).join(', ') : '-';
        summaryList.innerHTML = '<ul>' +
          `<li class="popup-summary-item"><span class="popup-summary-label">Joghurt:</span>${selectedFlavor}</li>` +
          `<li class="popup-summary-item"><span class="popup-summary-label">Zusätze:</span>${addonText}</li>` +
          '</ul>';
      };

      const openPopup = () => {
        resetSelection();
        if (backdrop) backdrop.classList.add('open');
        if (popup) popup.classList.add('open');
      };

      if (joghurtCard) {
        joghurtCard.addEventListener('click', openPopup);
      }

      if (joghurtAddBtn) {
        joghurtAddBtn.addEventListener('click', (event) => {
          event.stopPropagation();
          openPopup();
        });
      }

      options.forEach((btn) => {
        btn.addEventListener('click', () => {
          const flavor = btn.querySelector('.popup-option-label')?.textContent.trim() || '';
          if (!flavor) return;

          options.forEach((optionBtn) => optionBtn.classList.remove('selected'));
          btn.classList.add('selected');
          selectedFlavor = flavor;
          if (weiterBtn) weiterBtn.classList.add('enabled');
        });
      });

      if (zuruckBtn) {
        zuruckBtn.addEventListener('click', closePopup);
      }

      if (closeXBtn) {
        closeXBtn.addEventListener('click', closePopup);
      }

      if (weiterBtn) {
        weiterBtn.addEventListener('click', () => {
          if (!selectedFlavor) return;

          if (popup) popup.classList.remove('open');
          isJoghurtZusatzFlowActive = true;
          selectedAddons = [];
          applyJoghurtZusatzOptions();
          zusatzOptions.forEach((btn) => btn.classList.remove('selected'));
          if (zusatzPopup) zusatzPopup.classList.add('open');
        });
      }

      zusatzOptions.forEach((btn) => {
        btn.addEventListener('click', (event) => {
          if (!isJoghurtZusatzFlowActive) return;
          event.preventDefault();
          event.stopImmediatePropagation();

          btn.classList.toggle('selected');
          selectedAddons = zusatzOptions
            .filter((optionBtn) => optionBtn.classList.contains('selected'))
            .map((optionBtn) => parseZusatzOption(optionBtn));
        }, true);
      });

      if (zusatzZuruckBtn) {
        zusatzZuruckBtn.addEventListener('click', (event) => {
          if (!isJoghurtZusatzFlowActive) return;
          event.preventDefault();
          event.stopImmediatePropagation();

          if (zusatzPopup) zusatzPopup.classList.remove('open');
          if (popup) popup.classList.add('open');
        }, true);
      }

      if (zusatzWeiterBtn) {
        zusatzWeiterBtn.addEventListener('click', (event) => {
          if (!isJoghurtZusatzFlowActive) return;
          event.preventDefault();
          event.stopImmediatePropagation();
          if (!selectedFlavor) return;

          if (zusatzPopup) zusatzPopup.classList.remove('open');
          renderSummary();
          if (summaryPopup) summaryPopup.classList.add('open');
        }, true);
      }

      if (summaryZuruckBtn) {
        summaryZuruckBtn.addEventListener('click', () => {
          if (!isJoghurtZusatzFlowActive) return;
          if (summaryPopup) summaryPopup.classList.remove('open');
          if (zusatzPopup) zusatzPopup.classList.add('open');
        });
      }

      if (summaryCloseXBtn) {
        summaryCloseXBtn.addEventListener('click', () => {
          if (!isJoghurtZusatzFlowActive) return;
          closePopup();
        });
      }

      if (summaryWeiterBtn) {
        summaryWeiterBtn.addEventListener('click', () => {
          if (!selectedFlavor) return;

          const cartGroupId = breakfastCartItemId;
          breakfastCartItems.push({
            id: breakfastCartItemId,
            groupId: cartGroupId,
            itemType: 'base',
            name: 'Joghurt',
            quantity: 1,
            unitPrice: joghurtPrice,
            totalPrice: joghurtPrice,
            summary: `* Joghurt: ${selectedFlavor}${selectedAddons.length ? `\n* Zusätze: ${selectedAddons.map((addon) => addon.name).join(', ')}` : ''}`
          });
          breakfastCartItemId += 1;

          selectedAddons.forEach((addon) => {
            breakfastCartItems.push({
              id: breakfastCartItemId,
              groupId: cartGroupId,
              itemType: 'addon',
              name: addon.name,
              quantity: 1,
              unitPrice: addon.price,
              totalPrice: addon.price,
              summary: ''
            });
            breakfastCartItemId += 1;
          });

          syncBreakfastCartState();
          closePopup();
        });
      }
    })();

    // Frische Früchteauswahl Flow (bis zu 7 Früchte)
    (() => {
      const backdrop = document.getElementById('half-popup-backdrop');
      const popup = document.getElementById('frische-fruechteauswahl-popup');
      const summaryPopup = document.getElementById('frische-fruechteauswahl-summary-popup');
      const summaryList = document.getElementById('frische-fruechteauswahl-summary-list');
      const options = Array.from(document.querySelectorAll('[data-frische-fruechteauswahl-option]'));
      const zuruckBtn = document.getElementById('frische-fruechteauswahl-zuruck');
      const closeXBtn = document.getElementById('frische-fruechteauswahl-close-x');
      const weiterBtn = document.getElementById('frische-fruechteauswahl-weiter');
      const summaryZuruckBtn = document.getElementById('frische-fruechteauswahl-summary-zuruck');
      const summaryCloseXBtn = document.getElementById('frische-fruechteauswahl-summary-close-x');
      const summaryWeiterBtn = document.getElementById('frische-fruechteauswahl-summary-weiter');
      const card = document.getElementById('alacarte-fruechte-frische-fruechteauswahl');
      const addBtn = card ? card.querySelector('.smoothies-inline-add-btn') : null;
      const fruechtePrice = 35;
      const maxSelections = 7;

      let selectedOrder = [];

      const findOptionByLabel = (labelText) => {
        return options.find((btn) => {
          const labelEl = btn.querySelector('.popup-option-label');
          return labelEl && labelEl.textContent.trim() === labelText;
        });
      };

      const resetSelection = () => {
        options.forEach((btn) => btn.classList.remove('selected'));
        selectedOrder = [];
        if (weiterBtn) weiterBtn.classList.remove('enabled');
      };

      const closePopup = () => {
        if (popup) popup.classList.remove('open');
        if (summaryPopup) summaryPopup.classList.remove('open');
        if (backdrop) backdrop.classList.remove('open');
        resetSelection();
      };

      const renderSummary = () => {
        if (!summaryList) return;
        const fruitsText = selectedOrder.length ? selectedOrder.join(', ') : '-';
        summaryList.innerHTML = '<ul>' +
          `<li class="popup-summary-item"><span class="popup-summary-label">Früchte:</span>${fruitsText}</li>` +
          '</ul>';
      };

      const openPopup = () => {
        resetSelection();
        if (backdrop) backdrop.classList.add('open');
        if (popup) popup.classList.add('open');
      };

      if (card) {
        card.addEventListener('click', openPopup);
      }

      if (addBtn) {
        addBtn.addEventListener('click', (event) => {
          event.stopPropagation();
          openPopup();
        });
      }

      options.forEach((btn) => {
        btn.addEventListener('click', () => {
          const labelEl = btn.querySelector('.popup-option-label');
          if (!labelEl) return;
          const fruitName = labelEl.textContent.trim();
          const isSelected = btn.classList.contains('selected');

          if (isSelected) {
            btn.classList.remove('selected');
            selectedOrder = selectedOrder.filter((item) => item !== fruitName);
          } else {
            if (selectedOrder.length >= maxSelections) {
              const firstSelected = selectedOrder[0];
              const firstBtn = findOptionByLabel(firstSelected);
              if (firstBtn) firstBtn.classList.remove('selected');
              selectedOrder.shift();
            }
            btn.classList.add('selected');
            selectedOrder.push(fruitName);
          }

          if (weiterBtn) {
            if (selectedOrder.length > 0) {
              weiterBtn.classList.add('enabled');
            } else {
              weiterBtn.classList.remove('enabled');
            }
          }
        });
      });

      if (zuruckBtn) {
        zuruckBtn.addEventListener('click', closePopup);
      }

      if (closeXBtn) {
        closeXBtn.addEventListener('click', closePopup);
      }

      if (weiterBtn) {
        weiterBtn.addEventListener('click', () => {
          if (selectedOrder.length === 0) return;

          if (popup) popup.classList.remove('open');
          renderSummary();
          if (summaryPopup) summaryPopup.classList.add('open');
        });
      }

      if (summaryZuruckBtn) {
        summaryZuruckBtn.addEventListener('click', () => {
          if (summaryPopup) summaryPopup.classList.remove('open');
          if (popup) popup.classList.add('open');
        });
      }

      if (summaryCloseXBtn) {
        summaryCloseXBtn.addEventListener('click', closePopup);
      }

      if (summaryWeiterBtn) {
        summaryWeiterBtn.addEventListener('click', () => {
          if (selectedOrder.length === 0) return;

          const cartGroupId = breakfastCartItemId;
          breakfastCartItems.push({
            id: breakfastCartItemId,
            groupId: cartGroupId,
            itemType: 'base',
            name: 'Frische Früchteauswahl',
            quantity: 1,
            unitPrice: fruechtePrice,
            totalPrice: fruechtePrice,
            summary: `* Früchte: ${selectedOrder.join(', ')}`
          });
          breakfastCartItemId += 1;

          syncBreakfastCartState();
          closePopup();
        });
      }
    })();


