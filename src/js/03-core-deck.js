    function initDeck() {
      ScormAPI.init();
      window.addEventListener('beforeunload', () => ScormAPI.finish());
      window.addEventListener('pagehide', () => ScormAPI.finish());
      window.addEventListener('unload', () => ScormAPI.finish());
      const prevBtn = document.getElementById('prev-btn');
      if (prevBtn) prevBtn.addEventListener('click', () => stepDeck(-1));
      const nextBtn = document.getElementById('next-btn');
      if (nextBtn) nextBtn.addEventListener('click', () => stepDeck(1));


      // Modal Drawer Close triggers
      const modalCloseBtn = document.getElementById('modal-close-btn');
      if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeModalDrawer);

      const modalBackdrop = document.getElementById('resource-modal-backdrop');
      if (modalBackdrop) modalBackdrop.addEventListener('click', closeModalDrawer);

      const portModalBackdrop = document.getElementById('portfolio-modal-backdrop');
      if (portModalBackdrop) portModalBackdrop.addEventListener('click', closePortfolioDrawer);

      // Modal Tab buttons
      const tabBtns = document.querySelectorAll('.modal-tab-btn');
      tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
          const tabKey = btn.getAttribute('data-tab');
          if (tabKey) switchModalTab(tabKey);
        });
      });

      // Enhanced keyboard navigation (Deck, Drawer Tabs, Flashcards & Modal Escape)
      document.addEventListener('keydown', (e) => {
        // 1. ESCAPE KEY: Close topmost open modal or drawer
        const critModalEl = document.getElementById('criteria-modal');
        const isCritModalOpen = critModalEl && !critModalEl.classList.contains('hidden');

        if (e.key === 'Escape' && isCritModalOpen) {
          closeCriteriaModal();
          return;
        }

        const portModalEl = document.getElementById('deck-portfolio-modal');
        const isPortModalOpen = portModalEl && !portModalEl.classList.contains('hidden');

        if (e.key === 'Escape' && isPortModalOpen) {
          closePortfolioDrawer();
          return;
        }

        const overviewModalEl = document.getElementById('session-overview-modal');
        const isOverviewModalOpen = overviewModalEl && !overviewModalEl.classList.contains('hidden');

        if (e.key === 'Escape' && isOverviewModalOpen) {
          closeSessionOverviewModal();
          return;
        }

        const vocabModalEl = document.getElementById('vocab-activities-modal');
        const isVocabModalOpen = vocabModalEl && !vocabModalEl.classList.contains('hidden');

        if (e.key === 'Escape' && isVocabModalOpen) {
          closeVocabActivitiesModal();
          return;
        }

        const projEl = document.getElementById('gsea-projector-theatre-modal');
        const isProjOpen = projEl && !projEl.classList.contains('hidden');

        if (e.key === 'Escape' && isProjOpen) {
          if (window.toggleProjectorMode) window.toggleProjectorMode(false);
          return;
        }

        const s3OverviewEl = document.getElementById('s3-overview-guide-modal');
        const isS3OverviewOpen = s3OverviewEl && !s3OverviewEl.classList.contains('hidden');

        if (e.key === 'Escape' && isS3OverviewOpen) {
          if (window.closeSemester3OverviewModal) window.closeSemester3OverviewModal();
          return;
        }

        const modalEl = document.getElementById('deck-resource-modal');
        const isModalOpen = modalEl && !modalEl.classList.contains('hidden');

        if (e.key === 'Escape' && isModalOpen) {
          closeModalDrawer();
          return;
        }

        // 2. FORM INPUT GUARD: Never intercept arrow keys while typing in form fields
        const activeTag = document.activeElement ? document.activeElement.tagName.toLowerCase() : '';
        if (activeTag === 'input' || activeTag === 'textarea' || activeTag === 'select' || document.activeElement?.isContentEditable) {
          return;
        }

        // 3. FLASHCARD FLIP (Space / Enter inside Flashcards mode)
        const isFlashcardsMode = isModalOpen && modalState.tab === 'revision' && modalState.flashcardMode === 'flashcards';
        if (isFlashcardsMode && (e.key === ' ' || e.key === 'Enter')) {
          e.preventDefault();
          toggleFlashcardFlip();
          return;
        }

        // 4. ARROW KEYS: Left / Right Navigation (Drawer Tabs, Flashcards, or Deck Cards)
        if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
          // If projector theatre mode is open:
          const projEl = document.getElementById('gsea-projector-theatre-modal');
          const isProjOpen = projEl && !projEl.classList.contains('hidden');
          if (isProjOpen) {
            e.preventDefault();
            if (e.key === 'ArrowLeft' && window.changePresentationSlide) { window.changePresentationSlide(-1); return; }
            if (e.key === 'ArrowRight' && window.changePresentationSlide) { window.changePresentationSlide(1); return; }
            return;
          }

          // If drawer is open:
          if (isModalOpen) {
            // If in active presentation slides mode without Shift key, step through slides!
            const isSlidesMode = modalState.tab === 'slides';
            if (isSlidesMode && !e.shiftKey) {
              e.preventDefault();
              if (e.key === 'ArrowLeft' && window.changePresentationSlide) { window.changePresentationSlide(-1); return; }
              if (e.key === 'ArrowRight' && window.changePresentationSlide) { window.changePresentationSlide(1); return; }
            }

            // If in active flashcards mode without Shift key, step through flashcards
            if (isFlashcardsMode && !e.shiftKey) {
              if (e.key === 'ArrowLeft') { prevFlashcard(); return; }
              if (e.key === 'ArrowRight') { nextFlashcard(); return; }
            }

            // Otherwise, navigate between all visible drawer tabs (Lesson Plan, Content, Vocabulary, Materials, Quizzes, etc.)
            const tabStrip = document.getElementById('modal-tab-strip');
            if (tabStrip) {
              const visibleTabs = Array.from(tabStrip.querySelectorAll('.modal-tab-btn:not(.hidden):not([disabled])'));
              if (visibleTabs.length > 1) {
                const currentIndex = visibleTabs.findIndex(btn => btn.getAttribute('data-tab') === modalState.tab);
                if (currentIndex !== -1) {
                  e.preventDefault();
                  if (e.key === 'ArrowRight') {
                    const nextIndex = (currentIndex + 1) % visibleTabs.length;
                    switchModalTab(visibleTabs[nextIndex].getAttribute('data-tab'));
                  } else {
                    const prevIndex = (currentIndex - 1 + visibleTabs.length) % visibleTabs.length;
                    switchModalTab(visibleTabs[prevIndex].getAttribute('data-tab'));
                  }
                  return;
                }
              }
            }
            return;
          }

          // If no modal/drawer is open, step through main flight deck cards
          if (!isModalOpen && !isPortModalOpen && !isCritModalOpen) {
            e.preventDefault();
            if (e.key === 'ArrowLeft') stepDeck(-1);
            if (e.key === 'ArrowRight') stepDeck(1);
          }
        }
      });

      // Card plates render inline SVG/HTML without external image loading
      const imgEl = document.getElementById('card-image');
      const imageContainer = document.getElementById('image-container');

      // Fullscreen change listener to sync deck expand/compress icons
      const updateDeckFsIcons = () => {
        const isFs = !!(document.fullscreenElement || document.webkitFullscreenElement);
        const expandIcon = document.getElementById('deck-fs-icon-expand');
        const compressIcon = document.getElementById('deck-fs-icon-compress');
        const btn = document.getElementById('deck-fullscreen-btn');
        if (expandIcon) expandIcon.classList.toggle('hidden', isFs);
        if (compressIcon) compressIcon.classList.toggle('hidden', !isFs);
        if (btn) btn.title = isFs ? "Exit Fullscreen" : "Toggle Fullscreen";
      };

      document.addEventListener('fullscreenchange', updateDeckFsIcons);
      document.addEventListener('webkitfullscreenchange', updateDeckFsIcons);

      // Mouse wheel / trackpad scroll listener on the ribbon to cycle through active modules (MOD 1 & MOD 2)
      const navContainer = document.getElementById('flight-deck-ribbon');
      if (navContainer) {
        let isWheelThrottled = false;
        navContainer.addEventListener('wheel', (e) => {
          e.preventDefault();
          if (isWheelThrottled) return;
          const delta = Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
          if (Math.abs(delta) > 10) {
            isWheelThrottled = true;
            const enabledMods = (modulesData || []).filter(m => !m.disabled && !m.isMuted);
            if (enabledMods.length > 1) {
              const activeCount = enabledMods.length;
              if (delta > 0) {
                const nextMod = (currentModuleIndex + 1) % activeCount;
                switchModule(nextMod, 0);
              } else {
                const prevMod = (currentModuleIndex - 1 + activeCount) % activeCount;
                switchModule(prevMod, 0);
              }
            }
            setTimeout(() => { isWheelThrottled = false; }, 320);
          }
        }, { passive: false });
      }

      // Program Switcher Click listeners (AG disabled in Semester 3; AT locked)
      const progBtnAas = document.getElementById('prog-btn-aas');
      if (progBtnAas) {
        progBtnAas.addEventListener('click', () => switchProgram('aas'));
      }

      // Read initial program, module and active card from URL hash or sessionStorage
      function getInitialSelection() {
        const prog = 'aas'; // Semester 3 is strictly AT (LV125E)
        let mod = 0;
        let card = 0;
        try {
          const hash = (window.location.hash + ' ' + window.location.search).toLowerCase();

          if (hash.includes('mod2') || hash.includes('module2') || hash.includes('module-2')) {
            mod = 1;
          } else {
            mod = 0;
          }

          // Noticeboard explicit hash check
          if (hash.includes('home') || hash.includes('noticeboard') || hash.includes('card-0') || hash.includes('card0')) {
            card = 0;
          } else {
            // Check if card index is directly in hash (e.g. #aas-module1-card3 or #card-3)
            const cardMatch = hash.match(/card-?(\d+)/);
            if (cardMatch) {
              card = parseInt(cardMatch[1], 10);
            } else {
              // Restore card memory from sessionStorage
              const savedMod = sessionStorage.getItem(`gsea_${prog}_last_mod`) || sessionStorage.getItem('gsea_last_mod');
              const savedCard = sessionStorage.getItem(`gsea_${prog}_last_card`) || sessionStorage.getItem('gsea_last_card');
              if (savedMod !== null) {
                const parsedMod = parseInt(savedMod, 10);
                if (parsedMod === 0 || parsedMod === 1) {
                  if (!hash.includes('mod1') && !hash.includes('module1') && !hash.includes('module-1') && !hash.includes('mod2') && !hash.includes('module2') && !hash.includes('module-2')) {
                    mod = parsedMod;
                  }
                  if (parsedMod === mod && savedCard !== null) {
                    card = parseInt(savedCard, 10);
                  }
                }
              }
            }
          }
        } catch (e) {}
        return { prog, mod, card };
      }

      const initialSelection = getInitialSelection();
      currentProgram = 'aas';
      modulesData = PROGRAMS_CONFIG[currentProgram].modules;
      if (modulesData[initialSelection.mod] && (modulesData[initialSelection.mod].disabled || modulesData[initialSelection.mod].isMuted)) {
        initialSelection.mod = 0;
        initialSelection.card = 0;
      }
      updateHeaderIconAndFooter();
      switchModule(initialSelection.mod, initialSelection.card);

      // Listen for hash changes dynamically (e.g., browser back/forward or intra-page links)
      window.addEventListener('hashchange', () => {
        try {
          const target = getInitialSelection();
          if (modulesData[target.mod] && (modulesData[target.mod].disabled || modulesData[target.mod].isMuted)) return;
          if (target.mod !== currentModuleIndex || target.card !== currentIndex) {
            switchModule(target.mod, target.card);
          }
        } catch (e) {}
      });
    }

    function updateHeaderIconAndFooter() {
      const mainTitle = document.getElementById('deck-main-title');
      if (mainTitle) {
        mainTitle.textContent = 'GSEA Semester 3';
      }
      const courseCode = document.getElementById('deck-course-code');
      if (courseCode) {
        courseCode.textContent = 'LV125E';
      }
      const footerTrack = document.getElementById('footer-curriculum-track');
      if (footerTrack) {
        footerTrack.textContent = 'GSEA Semester 3 Technical English (AT) • ';
      } else {
        const footerCurriculum = document.getElementById('footer-curriculum-label');
        if (footerCurriculum && PROGRAMS_CONFIG[currentProgram]) {
          footerCurriculum.textContent = PROGRAMS_CONFIG[currentProgram].footerDesc;
        }
      }
    }

    function renderProgramSwitcher() {
      const agBtn = document.getElementById('prog-btn-ag');
      const aasBtn = document.getElementById('prog-btn-aas');
      if (!agBtn || !aasBtn) return;

      // AG is permanently disabled in Semester 3
      agBtn.disabled = true;
      agBtn.setAttribute('aria-disabled', 'true');
      agBtn.setAttribute('aria-selected', 'false');
      agBtn.className = "px-1 py-1 rounded-none text-xs font-mono font-medium transition-colors cursor-not-allowed flex items-center gap-1.5 border-b-2 border-transparent text-slate-500 opacity-40 select-none";
      agBtn.onmouseenter = null;
      agBtn.onmouseleave = null;

      // AT is active in Semester 3
      aasBtn.setAttribute('aria-selected', 'true');
      aasBtn.className = "px-1 py-1 rounded-none text-xs font-mono font-semibold transition-colors cursor-pointer flex items-center gap-1.5 border-b-2 border-[#009FE3] text-white";
      aasBtn.onmouseenter = null;
      aasBtn.onmouseleave = null;
    }

    function switchProgram(progKey, targetMod = null, targetCard = null) {
      if (progKey !== 'aas') return; // Semester 3 is strictly AT (LV125E)
      if (!PROGRAMS_CONFIG[progKey]) return;
      if (progKey === currentProgram && targetMod === null && targetCard === null) return;

      const workspace = document.querySelector('.workspace-split');
      const headerInfo = document.getElementById('deck-header-info');
      const footerCurriculum = document.getElementById('footer-curriculum-label');

      // Phase 1 (Exit - 300ms): Coordinated optical dissolve out
      if (workspace) {
        workspace.classList.remove('track-crossfade-enter');
        workspace.classList.add('track-crossfade-exit');
      }
      if (headerInfo) {
        headerInfo.classList.remove('header-crossfade-enter');
        headerInfo.classList.add('header-crossfade-exit');
      }
      if (footerCurriculum) {
        footerCurriculum.classList.remove('header-crossfade-enter');
        footerCurriculum.classList.add('header-crossfade-exit');
      }

      // Immediate visual feedback on the program switcher buttons
      const agBtn = document.getElementById('prog-btn-ag');
      const aasBtn = document.getElementById('prog-btn-aas');
      if (agBtn && aasBtn) {
        agBtn.setAttribute('aria-selected', progKey === 'ag' ? 'true' : 'false');
        aasBtn.setAttribute('aria-selected', progKey === 'aas' ? 'true' : 'false');
      }

      // Phase 2 (Midpoint data swap at 300ms, then Enter - 450ms)
      setTimeout(() => {
        currentProgram = progKey;
        modulesData = PROGRAMS_CONFIG[currentProgram].modules;
        updateHeaderIconAndFooter();

        let modToLoad = (targetMod !== null) ? targetMod : currentModuleIndex;
        let cardToLoad = (targetCard !== null) ? targetCard : 0;

        if (targetMod === null && targetCard === null) {
          try {
            const savedProgMod = sessionStorage.getItem(`gsea_${currentProgram}_last_mod`);
            const savedProgCard = sessionStorage.getItem(`gsea_${currentProgram}_last_card`);
            if (savedProgMod !== null) {
              modToLoad = parseInt(savedProgMod, 10);
              if (savedProgCard !== null) cardToLoad = parseInt(savedProgCard, 10);
            }
          } catch (e) {}
        }

        switchModule(modToLoad, cardToLoad);
        renderProgramSwitcher();

        if (workspace) {
          workspace.classList.remove('track-crossfade-exit');
          workspace.classList.add('track-crossfade-enter');
        }
        if (headerInfo) {
          headerInfo.classList.remove('header-crossfade-exit');
          headerInfo.classList.add('header-crossfade-enter');
        }
        if (footerCurriculum) {
          footerCurriculum.classList.remove('header-crossfade-exit');
          footerCurriculum.classList.add('header-crossfade-enter');
        }

        // Clean up enter animation classes once the 450ms ease-in is complete
        setTimeout(() => {
          if (workspace) workspace.classList.remove('track-crossfade-enter');
          if (headerInfo) headerInfo.classList.remove('header-crossfade-enter');
          if (footerCurriculum) footerCurriculum.classList.remove('header-crossfade-enter');
        }, 460);
      }, 300);
    }

    function renderModuleSelector() {
      const container = document.getElementById('module-selector-container');
      if (!container) return;
      container.innerHTML = '';

      modulesData.forEach((mod, idx) => {
        const isDisabled = !!(mod.disabled || mod.isMuted || idx >= 2);
        const isSelected = !isDisabled && idx === currentModuleIndex;
        const btn = document.createElement('button');
        btn.type = 'button';

        if (isDisabled) {
          btn.disabled = true;
          btn.setAttribute('aria-disabled', 'true');
          btn.setAttribute('aria-pressed', 'false');
          const mutedTitle = (mod.disabled || mod.isMuted) ? `Module 0${idx + 1} (Muted / Coming Soon)` : `Module 0${idx + 1} (Not scheduled in Semester 3)`;
          btn.setAttribute('aria-label', mutedTitle);
          btn.setAttribute('title', mutedTitle);
          btn.className = "flex items-center justify-center px-1 py-1 rounded-none text-xs font-mono tabular-nums font-medium tracking-wide transition-colors border-b-2 border-transparent cursor-not-allowed select-none opacity-40 text-slate-500";
        } else if (isSelected) {
          btn.setAttribute('aria-pressed', 'true');
          btn.setAttribute('aria-label', `Module 0${idx + 1}: ${mod.subtitle || mod.name}`);
          btn.setAttribute('title', `Module 0${idx + 1}: ${mod.subtitle || mod.name}`);
          btn.className = "flex items-center justify-center px-1 py-1 rounded-none text-xs font-mono tabular-nums font-semibold tracking-wide transition-colors border-b-2 border-[#009FE3] cursor-pointer select-none text-white";
        } else {
          btn.setAttribute('aria-pressed', 'false');
          btn.setAttribute('aria-label', `Module 0${idx + 1}: ${mod.subtitle || mod.name}`);
          btn.setAttribute('title', `Module 0${idx + 1}: ${mod.subtitle || mod.name}`);
          btn.className = "flex items-center justify-center px-1 py-1 rounded-none text-xs font-mono tabular-nums font-medium tracking-wide transition-colors border-b-2 border-transparent cursor-pointer select-none text-slate-400 hover:text-white";
        }

        btn.textContent = `MOD ${idx + 1}`;

        if (!isDisabled) {
          btn.addEventListener('click', () => {
            closeModalDrawer();
            closePortfolioDrawer();
            switchModule(idx, 0);
          });
        }

        container.appendChild(btn);
      });
    }

    function switchModule(modIdx, cardIdx = 0) {
      if (modIdx < 0 || modIdx >= modulesData.length || (modulesData[modIdx] && (modulesData[modIdx].disabled || modulesData[modIdx].isMuted))) return;
      currentModuleIndex = modIdx;
      currentIndex = cardIdx;

      applyTheme(modulesData[currentModuleIndex]);
      buildMenu();
      renderCard(currentIndex);
      renderModuleSelector();
      renderProgramSwitcher();

      // Update URL hash with card memory and program (Cross-Origin History API Guard)
      try {
        sessionStorage.setItem('gsea_active_prog', currentProgram);
        sessionStorage.setItem(`gsea_${currentProgram}_last_mod`, String(modIdx));
        sessionStorage.setItem(`gsea_${currentProgram}_last_card`, String(cardIdx));
        sessionStorage.setItem('gsea_last_mod', String(modIdx));
        sessionStorage.setItem('gsea_last_card', String(cardIdx));
        if (window.history && typeof window.history.replaceState === 'function') {
          const targetPage = modulesData[modIdx] && modulesData[modIdx].pages && modulesData[modIdx].pages[cardIdx];
          if (targetPage && targetPage.isNoticeboard) {
            window.history.replaceState(null, '', `#${currentProgram}-module${modIdx + 1}-noticeboard`);
          } else {
            window.history.replaceState(null, '', `#${currentProgram}-module${modIdx + 1}-card${cardIdx}`);
          }
        }
      } catch (err) {
        // Silently swallow SecurityError if embedded in a restricted or cross-origin Moodle iframe
      }
    }

    function applyTheme(mod) {
      const mainTitle = document.getElementById('deck-main-title');
      if (mainTitle) {
        mainTitle.textContent = 'GSEA Semester 3';
      }

      const subtitle = document.getElementById('deck-subtitle');
      if (subtitle) {
        subtitle.textContent = `${mod.name} - ${mod.subtitle}`;
      }

      document.body.style.backgroundColor = '#f1f5f9';
    }

    function buildMenu() {
      const menuEl = document.getElementById('deck-menu');
      if (!menuEl) return;
      menuEl.innerHTML = '';
      const mod = modulesData[currentModuleIndex];

      let adminDividerAdded = false;
      mod.pages.forEach((page, idx) => {
        if (page.sessionNum === 1) {
          const divider = document.createElement('div');
          divider.className = "mt-1.5 pt-2 pb-1 px-3 border-t border-slate-200/80 text-[10px] font-mono font-semibold uppercase tracking-wider text-slate-500 select-none";
          divider.textContent = "Core Lessons";
          menuEl.appendChild(divider);
        }

        if (!adminDividerAdded && (page.sessionNum === 8 || page.isAdmin)) {
          adminDividerAdded = true;
          const divider = document.createElement('div');
          divider.className = "mt-1.5 pt-2 pb-1 px-3 border-t border-slate-200/80 text-[10px] font-mono font-semibold uppercase tracking-wider text-slate-500 select-none";
          divider.textContent = "Admin & Guides";
          menuEl.appendChild(divider);
        }

        if (page.isPortfolio) {
          const divider = document.createElement('div');
          divider.className = "mt-1.5 pt-2 pb-1 px-3 border-t border-slate-200/80 text-[10px] font-mono font-semibold uppercase tracking-wider text-slate-500 select-none";
          divider.textContent = "Portfolio";
          menuEl.appendChild(divider);
        }

        const item = document.createElement('button');
        item.type = 'button';
        item.setAttribute('data-card-idx', idx);
        const badgeNum = page.isNoticeboard ? '00' : (page.sessionNum < 10 ? `0${page.sessionNum}` : `${page.sessionNum}`);
        const cleanTitle = page.title.replace(/^Session\s+\d+\s*[-–:]\s*/i, '');
        const SHORT_MENU_TITLES_SHARED = {
          '00': 'Student Noticeboard',
          '08': 'Course Admin',
          '09': 'Student Guide',
          '10': 'Documents Library',
          '11': 'Learning Portfolio'
        };
        const SHORT_MENU_TITLES_M1 = {
          '01': 'EASA Architecture',
          '02': 'Alphanumeric Matrix',
          '03': 'Obligation Language',
          '04': 'AMC & GM',
          '05': 'Regulatory Changes',
          '06': 'Capstone Simulation',
          '07': 'FE1 Evaluation'
        };
        const displayTitle = SHORT_MENU_TITLES_SHARED[badgeNum]
          || (currentModuleIndex === 0 ? SHORT_MENU_TITLES_M1[badgeNum] : null)
          || cleanTitle;

        if (page.isMuted) {
          item.setAttribute('aria-label', `${cleanTitle} (Muted)`);
          item.setAttribute('disabled', 'true');
          item.title = cleanTitle;
          item.className = "w-full text-left px-3 py-1.5 rounded-none flex items-baseline gap-2.5 text-[13px] border-l-[3px] border-transparent text-slate-400 cursor-not-allowed opacity-55 select-none";
          item.innerHTML = `
            <span class="flight-strip-badge font-mono tabular-nums text-[11px] text-slate-400 shrink-0">${badgeNum}</span>
            <span class="flight-strip-title truncate flex-1">${displayTitle}</span>
          `;
        } else {
          item.setAttribute('aria-label', `Navigate to ${cleanTitle}`);
          item.title = cleanTitle;
          item.className = "w-full text-left px-3 py-1.5 rounded-none flex items-baseline gap-2.5 text-[13px] border-l-[3px] border-transparent text-slate-700 hover:bg-slate-200/70 hover:text-slate-900 cursor-pointer transition-colors";
          item.innerHTML = `
            <span class="flight-strip-badge font-mono tabular-nums text-[11px] text-slate-400 shrink-0">${badgeNum}</span>
            <span class="flight-strip-title truncate flex-1">${displayTitle}</span>
          `;
          item.addEventListener('click', () => {
            closeModalDrawer();
            closePortfolioDrawer();
            renderCard(idx);
          });
        }
        menuEl.appendChild(item);
      });
      updateMenu(currentIndex);
    }

    function updateMenu(activeIdx) {
      const menuEl = document.getElementById('deck-menu');
      if (!menuEl) return;
      const items = menuEl.querySelectorAll('button');
      const mod = modulesData[currentModuleIndex];

      items.forEach((item, idx) => {
        const page = mod.pages && mod.pages[idx];
        if (page && page.isMuted) return;

        const isActive = idx === activeIdx;
        const badge = item.querySelector('.flight-strip-badge');

        if (isActive) {
          item.className = "w-full text-left px-3 py-1.5 rounded-none flex items-baseline gap-2.5 text-[13px] bg-white text-[#0f172a] font-semibold border-l-[3px] border-l-[#0284c7] border-y border-slate-200 cursor-pointer transition-colors";
          if (badge) {
            badge.className = "flight-strip-badge font-mono tabular-nums text-[11px] text-[#0284c7] font-semibold shrink-0";
          }
        } else {
          item.className = "w-full text-left px-3 py-1.5 rounded-none flex items-baseline gap-2.5 text-[13px] border-l-[3px] border-transparent text-slate-700 hover:bg-slate-200/70 hover:text-slate-900 cursor-pointer transition-colors";
          if (badge) {
            badge.className = "flight-strip-badge font-mono tabular-nums text-[11px] text-slate-400 shrink-0";
          }
        }
      });
    }

    const RESOURCE_GUIDE_TEXT = "Use Open Resources below for the lesson plan, classroom activities, vocabulary, and study materials.";

    function formatCardDescription(rawDesc, page, cardIdx) {
      if (!rawDesc) return { leadHtml: '', calloutsHtml: '' };

      // Check if DDRS card
      if (page && page.detailsUrl) {
        const parts = rawDesc.split(/<br\s*\/?>\s*<br\s*\/?>/i);
        if (parts.length >= 3) {
          const defText = parts[0].replace(/<strong>Definition:<\/strong>\s*/i, '').trim();
          const areasText = parts[1].replace(/<strong>Key areas covered:<\/strong>\s*/i, '').trim();
          const whyText = parts[2].replace(/<strong>Why we discuss DDRS in English:<\/strong>\s*/i, '').trim();

          const leadHtml = `
            <p class="text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
              <strong class="font-bold text-slate-900">Definition:</strong> ${defText}
            </p>
            <p class="text-[11.5px] sm:text-xs text-slate-500 leading-relaxed font-normal">
              ${RESOURCE_GUIDE_TEXT}
            </p>
          `;

          const calloutsHtml = `
            <div class="p-4 bg-white border border-slate-200 rounded-none flex flex-col items-start gap-2 h-full">
              <span class="text-[10.5px] font-mono font-semibold uppercase tracking-wider text-[#0284c7]">Key Areas</span>
              <p class="text-xs sm:text-[13px] text-slate-700 leading-relaxed font-normal">
                ${areasText}
              </p>
            </div>
            <div class="p-4 bg-white border border-slate-200 rounded-none flex flex-col items-start gap-2 h-full">
              <span class="text-[10.5px] font-mono font-semibold uppercase tracking-wider text-[#0284c7]">Framework</span>
              <p class="text-xs sm:text-[13px] text-slate-700 font-normal leading-relaxed">
                ${whyText}
              </p>
            </div>
          `;

          return { leadHtml, calloutsHtml };
        }
      }

      // Structured 4-Box Landing Card Format (Focus, FE Tip, Why We Are Doing This, MTF)
      if (page && page.cardCallouts) {
        const c = page.cardCallouts;
        const leadHtml = `
          <p class="text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
            ${rawDesc}
          </p>
          <p class="text-[11.5px] sm:text-xs text-slate-500 leading-relaxed font-normal">
            ${RESOURCE_GUIDE_TEXT}
          </p>
        `;
        const calloutsHtml = `
          <div class="p-3.5 bg-white border border-slate-200 rounded-none flex flex-col items-start gap-1.5 h-full">
            <span class="text-[10.5px] font-mono font-semibold uppercase tracking-wider text-[#0284c7]">Focus</span>
            <p class="text-xs sm:text-[13px] text-slate-700 leading-relaxed font-normal">${c.focus || ''}</p>
          </div>
          <div class="p-3.5 bg-white border border-slate-200 rounded-none flex flex-col items-start gap-1.5 h-full">
            <span class="text-[10.5px] font-mono font-semibold uppercase tracking-wider text-[#0284c7]">APC (Approche par Compétences)</span>
            <p class="text-xs sm:text-[13px] text-slate-700 leading-relaxed font-normal">${c.feTip || ''}</p>
          </div>
          <div class="p-3.5 bg-white border border-slate-200 rounded-none flex flex-col items-start gap-1.5 h-full">
            <span class="text-[10.5px] font-mono font-semibold uppercase tracking-wider text-[#0284c7]">Why We Are Doing This</span>
            <p class="text-xs sm:text-[13px] text-slate-700 leading-relaxed font-normal">${c.why || ''}</p>
          </div>
          <div class="p-3.5 bg-white border border-slate-200 rounded-none flex flex-col items-start gap-1.5 h-full">
            <span class="text-[10.5px] font-mono font-semibold uppercase tracking-wider text-[#0284c7]">MTF</span>
            <p class="text-xs sm:text-[13px] text-slate-700 leading-relaxed font-normal">${c.mtf || ''}</p>
          </div>
        `;
        return { leadHtml, calloutsHtml };
      }

      // Standard Sessions 1 to 5, Admin, Objectives, Immersion
      const parts = rawDesc.split(/<br\s*\/?>\s*<br\s*\/?>/i);
      if (parts.length >= 2) {
        const introText = parts[0].trim();
        let overviewText = parts[1].replace(/<\/?em>/gi, '')
                                   .replace(/Subject overview:\s*/i, '')
                                   .replace(/Academic & cultural goals:\s*/i, '')
                                   .trim();
        let milestoneText = (parts[2] || "").trim();
        milestoneText = milestoneText.replace(/,\s*for which you will receive a GO \/ NO GO\.?/gi, '.')
                                     .replace(/\.?\s*for which you will receive a GO \/ NO GO/gi, '')
                                     .replace(/you will receive a GO \/ NO GO based on your performance\.?/gi, 'performance evaluated against official grading criteria.')
                                     .replace(/GO\s*\/\s*NO\s*GO/gi, '')
                                     .trim();

        const leadHtml = `
          <p class="text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
            ${introText}
          </p>
          <p class="text-[11.5px] sm:text-xs text-slate-500 leading-relaxed font-normal">
            ${RESOURCE_GUIDE_TEXT}
          </p>
        `;

        let calloutsHtml = '';
        if (overviewText) {
          const focusLabel = (page && page.isImmersion) ? 'Academic Goals' : 'Focus';
          calloutsHtml += `
            <div class="p-4 bg-white border border-slate-200 rounded-none flex flex-col items-start gap-2 h-full">
              <span class="text-[10.5px] font-mono font-semibold uppercase tracking-wider text-[#0284c7]">${focusLabel}</span>
              <p class="text-xs sm:text-[13px] text-slate-700 leading-relaxed font-normal">
                ${overviewText}
              </p>
            </div>
          `;
        }

        if (milestoneText) {
          const badgeText = (page && page.isFe) ? 'FE Target' : ((page && page.isAdmin) ? 'Admin Action' : (page && page.isImmersion ? 'Homestay' : (page && page.isObjectives ? 'Syllabus' : (page && page.isDocsHub ? 'Course Docs' : 'APC (Approche par Compétences)'))));
          const displayMilestone = badgeText === 'APC (Approche par Compétences)'
            ? 'This course follows <strong>Approche par Compétences (APC)</strong>: you are assessed on real operational communication—explaining rules, briefing clearly, and interacting in English—rather than memorizing theory.'
            : milestoneText;
          calloutsHtml += `
            <div class="p-4 bg-white border border-slate-200 rounded-none flex flex-col items-start gap-2 h-full">
              <span class="text-[10.5px] font-mono font-semibold uppercase tracking-wider text-[#0284c7]">${badgeText}</span>
              <p class="text-xs sm:text-[13px] text-slate-700 leading-relaxed font-normal">
                ${displayMilestone}
              </p>
            </div>
          `;
        }

        return { leadHtml, calloutsHtml };
      }

      return {
        leadHtml: `
          <p class="text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">${rawDesc}</p>
          <p class="text-[11.5px] sm:text-xs text-slate-500 leading-relaxed font-normal">${RESOURCE_GUIDE_TEXT}</p>
        `,
        calloutsHtml: ''
      };
    }

    function renderCardPlate(page, mod, idx) {
      const sNum = (page && typeof page.sessionNum !== 'undefined') ? Number(page.sessionNum) : (idx + 1);
      const isMod1 = mod && Number(mod.id) === 1;
      const isMod2 = mod && Number(mod.id) === 2;

      const motifs = {
        stack: '<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2"><rect x="14" y="14" width="72" height="14"/><rect x="14" y="34" width="72" height="14"/><rect x="14" y="54" width="72" height="14"/><rect x="14" y="74" width="72" height="14"/></svg>',
        grid: '<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2"><rect x="12" y="12" width="34" height="34"/><rect x="54" y="12" width="34" height="34"/><rect x="12" y="54" width="34" height="34"/><rect x="54" y="54" width="34" height="34"/></svg>',
        triangle: '<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2"><polygon points="50,10 90,82 10,82"/><line x1="50" y1="36" x2="50" y2="58"/><circle cx="50" cy="70" r="2" fill="currentColor"/></svg>',
        flow: '<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2"><rect x="15" y="14" width="70" height="18"/><path d="M50 32 L50 48"/><rect x="15" y="48" width="70" height="18"/><path d="M50 66 L50 82"/><polyline points="42,74 50,82 58,74"/></svg>',
        nodes: '<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2"><circle cx="24" cy="28" r="10"/><circle cx="76" cy="28" r="10"/><circle cx="50" cy="74" r="10"/><line x1="33" y1="33" x2="44" y2="66"/><line x1="67" y1="33" x2="56" y2="66"/><line x1="34" y1="28" x2="66" y2="28"/></svg>',
        checklist: '<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2"><rect x="16" y="14" width="68" height="72"/><polyline points="26,34 33,41 44,29"/><line x1="52" y1="36" x2="74" y2="36"/><polyline points="26,56 33,63 44,51"/><line x1="52" y1="58" x2="74" y2="58"/></svg>',
        radar: '<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2"><circle cx="50" cy="50" r="38" stroke-dasharray="4 4"/><line x1="50" y1="5" x2="50" y2="95"/><line x1="5" y1="50" x2="95" y2="50"/><circle cx="50" cy="50" r="14"/></svg>'
      };

      let kicker = 'ENAC • LV125E';
      let main = 'GSEA25A';
      let pill = 'SEMESTER 3';
      let footer = 'TECHNICAL ENGLISH • AT TRACK';
      let motif = motifs.radar;

      if (page && page.isFe) {
        kicker = 'ASSESSMENT • FE';
        main = 'FE EVALUATION';
        pill = 'APC BRIEFING';
        footer = 'APPROCHE PAR COMPÉTENCES';
        motif = motifs.checklist;
      } else if (page && page.isAdmin) {
        kicker = 'ENAC • LV125E';
        main = 'GSEA25A';
        pill = 'COURSE ADMIN';
        footer = 'TIMETABLE • GROUPS • ROTAS';
      } else if (page && page.isObjectives) {
        kicker = 'ENAC • LV125E';
        main = 'SYLLABUS';
        pill = 'SEMESTER 3';
        footer = 'OBJECTIVES • ROADMAP • APC';
        motif = motifs.stack;
      } else if (page && page.isDocsHub) {
        kicker = 'MODULE 1 • LIBRARY';
        main = 'EASA DOCS';
        pill = 'PDF HUB';
        footer = 'WORKSHEETS • EASY ACCESS RULES';
        motif = motifs.grid;
      } else if (page && page.isPortfolio) {
        kicker = 'CONTINUOUS TRACK';
        main = 'PORTFOLIO';
        pill = 'LEARNING LOG';
        footer = 'VOCABULARY • REFLECTIONS';
        motif = motifs.checklist;
      } else if (page && page.detailsUrl) {
        kicker = 'ENAC • DDRS';
        main = 'DDRS';
        pill = 'SUSTAINABILITY';
        footer = 'CLIMATE • ETHICS • GOVERNANCE';
        motif = motifs.nodes;
      } else if (isMod1 && sNum >= 1 && sNum <= 6) {
        const m1 = {
          1: { kicker: 'MODULE 1 • SESSION 01', main: 'EASA STACK', pill: 'IR • AMC • GM', footer: 'REG. (EU) 2017/373 • PART-ATM/ANS', motif: motifs.stack },
          2: { kicker: 'MODULE 1 • SESSION 02', main: 'ADR.OPS.B', pill: 'GPS CODE', footer: 'PART • SUBPART • SECTION • RULE', motif: motifs.grid },
          3: { kicker: 'MODULE 1 • SESSION 03', main: 'SHALL / MAY', pill: 'MODAL FORCE', footer: 'PART-ATCO • ADR • PART-CAT • SERA', motif: motifs.triangle },
          4: { kicker: 'MODULE 1 • SESSION 04', main: 'IR → GM', pill: 'OPS DESK', footer: 'AIR CANADA 759 • TENERIFE • NATS', motif: motifs.flow },
          5: { kicker: 'MODULE 1 • SESSION 05', main: 'NPA DIFF', pill: 'RULEMAKING', footer: 'EPAS • NPA • PART-IS • GRF • RECAT', motif: motifs.nodes },
          6: { kicker: 'MODULE 1 • SESSION 06', main: '08:15 UTC', pill: 'CAPSTONE', footer: 'REG. 376/2014 • ATM/ANS • ADR • SERA', motif: motifs.checklist }
        }[sNum];
        kicker = m1.kicker;
        main = m1.main;
        pill = m1.pill;
        footer = m1.footer;
        motif = m1.motif;
      } else if (isMod2 && sNum >= 1 && sNum <= 8) {
        kicker = `MODULE 2 • SESSION ${String(sNum).padStart(2, '0')}`;
        main = `MTF ${String(sNum).padStart(2, '0')}`;
        pill = 'ICAO LEVEL 4+';
        footer = 'PICTURE • LISTENING • TEXT • ORAL';
        motif = motifs.radar;
      }

      return `
        <div class="p-5 relative flex-1 flex flex-col justify-between overflow-hidden bg-[#0B1426] text-white">
          <div class="text-[#009FE3]/20 w-24 h-24 absolute right-3 top-3 pointer-events-none">${motif}</div>
          <div>
            <span class="inline-flex self-start border border-slate-700 text-[#7dd3fc] px-2.5 py-0.5 font-mono text-[9.5px] font-semibold uppercase tracking-[0.14em]">${kicker}</span>
            <div class="text-2xl sm:text-[28px] font-bold tracking-tight leading-none text-white my-3">${main}</div>
            <span class="inline-flex self-start bg-[#009FE3] text-white font-mono text-[10px] font-bold uppercase tracking-[0.14em] px-2.5 py-1">${pill}</span>
          </div>
          <div class="border-t border-slate-800 pt-2.5 mt-3 font-mono text-[9.5px] tracking-[0.12em] text-slate-400 uppercase flex items-center justify-between gap-2">
            <span class="truncate">${footer}</span>
            <span class="text-[#38bdf8] font-bold shrink-0">GSEA25A</span>
          </div>
        </div>
      `;
    }

    function renderCard(idx) {
      const mod = modulesData[currentModuleIndex];
      const pages = mod.pages;
      if (idx < 0 || idx >= pages.length) return;

      if (pages[idx] && pages[idx].isMuted) {
        let targetIdx = idx - 1;
        while (targetIdx >= 0 && pages[targetIdx] && pages[targetIdx].isMuted) {
          targetIdx--;
        }
        if (targetIdx >= 0) {
          renderCard(targetIdx);
          return;
        }
      }

      currentIndex = idx;
      const page = pages[currentIndex];

      const noticeboardView = document.getElementById('deck-noticeboard-view');
      const cardView = document.getElementById('deck-card-view');

      if (page.isNoticeboard) {
        if (cardView) cardView.classList.add('hidden');
        if (noticeboardView) {
          noticeboardView.classList.remove('hidden');
          noticeboardView.classList.remove('deck-card-fade');
          void noticeboardView.offsetWidth;
          noticeboardView.classList.add('deck-card-fade');
          renderNoticeboardContent(mod);
        }
      } else {
        if (noticeboardView) noticeboardView.classList.add('hidden');
        if (cardView) {
          cardView.classList.remove('hidden');
          cardView.classList.remove('deck-card-fade');
          void cardView.offsetWidth;
          cardView.classList.add('deck-card-fade');
        }
      }

      // Update card tag pill
      const tagPill = document.getElementById('card-tag-pill');
      if (tagPill) {
        let tagText = page.tag || (page.isPortfolio ? "Portfolio" : (page.isAdmin ? "Administration" : (page.isFe ? "Formative Evaluation" : (page.isObjectives ? "Curriculum" : (page.isDocsHub ? "Documentation Hub" : (page.isImmersion ? "Immersion" : `Session ${String(page.sessionNum || (currentIndex + 1)).padStart(2, '0')}`))))));
        tagPill.textContent = tagText;
      }

      // Update card title
      const cardHeading = document.getElementById('card-heading');
      if (cardHeading) {
        cardHeading.textContent = page.title;
      }

      // Update card description & twin callout tiles (Option A Balanced Horizontal Grid)
      const descContent = formatCardDescription(page.description, page, currentIndex);
      const descEl = document.getElementById('card-desc');
      const calloutsEl = document.getElementById('card-callouts');
      const imageContainer = document.getElementById('image-container');
      const imgEl = document.getElementById('card-image');

      if (descEl) descEl.innerHTML = descContent.leadHtml;
      if (calloutsEl) {
        calloutsEl.innerHTML = descContent.calloutsHtml;
        const hasCallouts = descContent.calloutsHtml && descContent.calloutsHtml.trim() !== "";
        if (!hasCallouts) {
          calloutsEl.classList.add('hidden');
        } else {
          calloutsEl.classList.remove('hidden');
        }
      }

      const plateEl = document.getElementById('card-plate');
      if (plateEl && imageContainer) {
        plateEl.innerHTML = renderCardPlate(page, mod, currentIndex);
        imageContainer.classList.remove('hidden');
      } else if (imageContainer) {
        imageContainer.classList.add('hidden');
      }

      const actionContainer = document.getElementById('action-links-container');
      actionContainer.innerHTML = '';



      // Update Action Dock Label
      const dockDot = document.getElementById('action-dock-dot');
      const dockTitle = document.getElementById('action-dock-title');
      if (dockDot) dockDot.style.backgroundColor = mod.accent || mod.primary;
      if (dockTitle) {
        if (page.isImmersion || (page.tag && page.tag.includes("Immersion"))) {
          dockTitle.textContent = "English Immersion & Destinations";
        } else if (page.isDocsHub || page.title.includes("Library") || page.title.includes("Student Book")) {
          dockTitle.textContent = "Documents Library";
        } else if (page.isObjectives || page.title === "Semester Objectives" || page.title === "Student Guide & Objectives") {
          dockTitle.textContent = "Semester 3 Objectives";
        } else if (page.isAdmin) {
          dockTitle.textContent = "GSEA 25A Administration Hub";
        } else if (page.detailsUrl) {
          dockTitle.textContent = "DDRS Sustainability Guide";
        } else if (page.isFe) {
          dockTitle.textContent = `Session ${String((typeof page.sessionNum !== 'undefined') ? page.sessionNum : (currentIndex + 1)).padStart(2, '0')} Evaluation Center`;
        } else {
          dockTitle.textContent = `Session ${String((typeof page.sessionNum !== 'undefined') ? page.sessionNum : (currentIndex + 1)).padStart(2, '0')} Study Resources`;
        }
      }

      const sNumber = (page.sessionNum !== undefined && page.sessionNum !== null) ? page.sessionNum : (currentIndex + 1);

      const createThemedCTA = (label, tabKey, fallbackHref) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = "inline-flex items-center gap-2 bg-[#009FE3] hover:bg-[#0284c7] active:bg-[#0369a1] text-white px-4 py-2 rounded-none text-xs font-semibold tracking-wide transition-colors cursor-pointer select-none";
        btn.innerHTML = `<span>${label}</span> <span aria-hidden="true">&rarr;</span>`;
        btn.addEventListener('click', () => {
          openModalDrawer(tabKey, mod.id, sNumber, fallbackHref);
        });
        return btn;
      };

      if (page.isPortfolio) {
        const portBtn = document.createElement('button');
        portBtn.type = 'button';
        portBtn.className = "inline-flex items-center gap-2 bg-[#009FE3] hover:bg-[#0284c7] active:bg-[#0369a1] text-white px-4 py-2 rounded-none text-xs font-semibold tracking-wide transition-colors cursor-pointer select-none";
        portBtn.innerHTML = `<span>Open Learning Portfolio</span> <span aria-hidden="true">&rarr;</span>`;
        portBtn.addEventListener('click', () => {
          openPortfolioDrawer('aas');
        });
        actionContainer.appendChild(portBtn);
      } else if (page.isImmersion) {
        actionContainer.appendChild(createThemedCTA("Open Immersion Guide", "immersion_overview", "immersion.html"));
      } else if (page.isDocsHub || page.title.includes("Library") || page.title.includes("Student Book")) {
        actionContainer.appendChild(createThemedCTA("Open Documents Library", "docs_hub", ""));
      } else if (page.isObjectives || page.title === "Semester Objectives" || page.title === "Student Guide & Objectives") {
        actionContainer.appendChild(createThemedCTA("Open Student Guide", "student_guide", ""));
      } else if (page.isAdmin) {
        actionContainer.appendChild(createThemedCTA("Open Course Admin", "admin_groups", "admin.html"));
      } else if (page.detailsUrl) {
        actionContainer.appendChild(createThemedCTA("Open Resources", "ddrs", ""));
      } else if (page.isFe) {
        actionContainer.appendChild(createThemedCTA("Open Resources", "fe_guidelines", ""));
      } else {
        actionContainer.appendChild(createThemedCTA("Open Resources", "content", ""));
      }

      const accessiblePages = pages.filter(p => !p.isMuted);
      const isNextDisabled = (currentIndex === pages.length - 1) || (pages[currentIndex + 1] && pages[currentIndex + 1].isMuted);

      const counterBadgeEl = document.getElementById('counter-badge');
      const footerStatusEl = document.getElementById('footer-status');
      if (page.isNoticeboard) {
        if (counterBadgeEl) counterBadgeEl.textContent = `Noticeboard`;
        if (footerStatusEl) footerStatusEl.textContent = `Active: Student Noticeboard • GSEA25A`;
      } else {
        if (counterBadgeEl) counterBadgeEl.textContent = `${currentIndex + 1} of ${accessiblePages.length}`;
        if (footerStatusEl) footerStatusEl.textContent = `Active: ${mod.name} - ${page.title}`;
      }

      const prevBtnEl = document.getElementById('prev-btn');
      const nextBtnEl = document.getElementById('next-btn');
      if (prevBtnEl) prevBtnEl.disabled = (currentIndex === 0);
      if (nextBtnEl) nextBtnEl.disabled = isNextDisabled;

      updateMenu(currentIndex);
      try {
        sessionStorage.setItem('gsea_active_prog', currentProgram);
        sessionStorage.setItem(`gsea_${currentProgram}_last_mod`, String(currentModuleIndex));
        sessionStorage.setItem(`gsea_${currentProgram}_last_card`, String(currentIndex));
        sessionStorage.setItem('gsea_last_mod', String(currentModuleIndex));
        sessionStorage.setItem('gsea_last_card', String(currentIndex));
        if (window.history && typeof window.history.replaceState === 'function') {
          if (page.isNoticeboard) {
            window.history.replaceState(null, '', `#${currentProgram}-module${currentModuleIndex + 1}-noticeboard`);
          } else {
            window.history.replaceState(null, '', `#${currentProgram}-module${currentModuleIndex + 1}-card${currentIndex}`);
          }
        }
      } catch (e) {}
      if (page.isNoticeboard) {
        ScormAPI.setProgress(`${currentProgram}-mod${currentModuleIndex + 1}-noticeboard`, true);
      } else {
        ScormAPI.setProgress(`${currentProgram}-mod${currentModuleIndex + 1}-card${currentIndex}`, true);
      }
    }

    function stepDeck(direction) {
      const mod = modulesData[currentModuleIndex];
      const newIndex = currentIndex + direction;
      if (newIndex >= 0 && newIndex < mod.pages.length) {
        if (mod.pages[newIndex] && mod.pages[newIndex].isMuted) return;
        renderCard(newIndex);
      }
    }

    // --- Audio Pronunciation Engine (Mobile / WebKit / Cross-Platform) ---
    let cachedVoices = [];

    function initSpeechEngine() {
      if (!('speechSynthesis' in window)) return;
      try {
        cachedVoices = window.speechSynthesis.getVoices() || [];
        if (window.speechSynthesis.onvoiceschanged !== undefined) {
          window.speechSynthesis.onvoiceschanged = () => {
            cachedVoices = window.speechSynthesis.getVoices() || [];
          };
        }
        if (window.speechSynthesis.paused) {
          window.speechSynthesis.resume();
        }
      } catch (e) {}
    }

    // Prime speech synthesis on first touch/click to unlock WebKit audio session on mobile
    const primeSpeechOnce = () => {
      initSpeechEngine();
      if ('speechSynthesis' in window) {
        try {
          if (window.speechSynthesis.paused) {
            window.speechSynthesis.resume();
          }
          const dummy = new SpeechSynthesisUtterance('');
          dummy.volume = 0;
          window.speechSynthesis.speak(dummy);
        } catch (e) {}
      }
      document.removeEventListener('touchstart', primeSpeechOnce);
      document.removeEventListener('click', primeSpeechOnce);
    };
    document.addEventListener('touchstart', primeSpeechOnce, { passive: true });
    document.addEventListener('click', primeSpeechOnce, { passive: true });

    function speakWord(text) {
      if (!('speechSynthesis' in window)) return;
      try {
        const clean = text.replace(/[^a-zA-Z\s\-]/g, '').trim();
        if (!clean) return;

        // Cancel previous speech to prevent hanging utterances on iOS/Android
        window.speechSynthesis.cancel();

        // Unpause if mobile browser paused it
        if (window.speechSynthesis.paused) {
          window.speechSynthesis.resume();
        }

        const utterance = new SpeechSynthesisUtterance(clean);
        utterance.lang = 'en-US';
        utterance.rate = 0.9;
        utterance.pitch = 1.0;

        if (!cachedVoices.length) {
          cachedVoices = window.speechSynthesis.getVoices() || [];
        }
        if (cachedVoices.length) {
          const enVoice = cachedVoices.find(v => v.lang === 'en-US' || v.lang === 'en-GB' || (v.lang && v.lang.startsWith('en')));
          if (enVoice) utterance.voice = enVoice;
        }

        utterance.onerror = (e) => {
          console.warn('Speech synthesis error:', e);
        };

        window.speechSynthesis.speak(utterance);
      } catch (e) {
        console.warn('Speech synthesis exception:', e);
      }
    }

    // --- In-Worksheet Digital Note-Taking & Storage Controller ---
    window.__GSEA_NOTES_CACHE = window.__GSEA_NOTES_CACHE || {};

    window.getLessonNote = function(sessionNum, noteKey) {
      const fullKey = `gsea_s3_m1_s${sessionNum}_${noteKey}`;
      try {
        const val = localStorage.getItem(fullKey);
        return val !== null ? val : (window.__GSEA_NOTES_CACHE[fullKey] || '');
      } catch (e) {
        return window.__GSEA_NOTES_CACHE[fullKey] || '';
      }
    };

    window.saveLessonNote = function(sessionNum, noteKey, value) {
      const fullKey = `gsea_s3_m1_s${sessionNum}_${noteKey}`;
      try {
        localStorage.setItem(fullKey, value);
      } catch (e) {
        window.__GSEA_NOTES_CACHE[fullKey] = value;
      }
      const printEl = document.getElementById(`print-notes-${noteKey}-s${sessionNum}`);
      if (printEl) {
        printEl.textContent = value || `[No ${noteKey} notes recorded]`;
      }

      const statusEl = document.getElementById(`notes-status-s${sessionNum}`);
      if (statusEl) {
        statusEl.innerHTML = `<svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/></svg><span>Auto-saved locally</span>`;
      }
    };

    window.clearLessonNotes = function(target) {
      if (!confirm('Clear your saved notes?')) return;
      if (Array.isArray(target)) {
        target.forEach(fieldId => {
          const el = document.getElementById(`notes-${fieldId}`);
          if (el) el.value = '';
          try { localStorage.removeItem(`gsea_note_${fieldId}`); } catch (e) {}
        });
        return;
      }
      const sessionNum = target;
      ['roleplay', 'safety', 'warmup', 'reflection', 'activity', 'roles', 'flipped_hook', 'flipped_activity', 'flipped_roles'].forEach(noteKey => {
        if (window.saveLessonNote) window.saveLessonNote(sessionNum, noteKey, '');
        const textarea = document.getElementById(`notes-${noteKey}-s${sessionNum}`);
        if (textarea) textarea.value = '';
        const printEl = document.getElementById(`print-notes-${noteKey}-s${sessionNum}`);
        if (printEl) printEl.textContent = `[No ${noteKey} notes recorded]`;
      });
    };

    // --- Continuous Assessment Criteria Deep-Dive Data & Modal Controller ---
    const CRITERIA_DATA = {
      'Fluency': {
        word: 'Fluency',
        ipa: '/ˈfluː.ən.si/',
        category: 'ICAO Rating Dimension 4 • Spoken Delivery',
        icon: `<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>`,
        definition: 'Speaking smoothly and naturally at an even tempo, without long pauses, awkward silences, or repetitive self-stopping.',
        aviation: 'In air traffic and flight operations, long hesitations tie up radio frequencies and introduce ambiguity. A steady, predictable tempo signals calm situational control and professionalism.',
        operational: 'Spontaneous oral briefings evaluate continuous delivery without dead air. Steady pacing and natural pauses score higher than searching for obscure vocabulary.',
        strategy: 'Use conversational bridges instead of dead silence: <em>"Looking at the current apron conditions..."</em> or <em>"From an operational standpoint..."</em>'
      },
      'Grammar': {
        word: 'Grammar',
        ipa: '/ˈɡræm.ər/',
        category: 'ICAO Rating Dimension 2 • Sentence Structure',
        icon: `<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h7"/></svg>`,
        definition: 'Using clear, accurate sentence patterns (verb tenses, modal verbs of obligation, cause-and-effect clauses) that convey your meaning without ambiguity.',
        aviation: 'Standard operational phrasing relies on strict modals (<em>must, should, are required to</em>) and passive incident reporting (<em>"The runway was inspected before landing"</em>). Errors in tense or obligation cause immediate safety hazards.',
        operational: 'Consistent subject-verb agreement, clear modal distinctions (shall / should / may), and conditional clauses distinguish professional technical communication.',
        strategy: 'Keep sentence structures direct and controlled: <em>"Due to technical delays, the aircraft was held at the holding point before departure."</em>'
      },
      'Vocabulary': {
        word: 'Vocabulary',
        ipa: '/vəˈkæb.jʊ.lər.i/',
        category: 'ICAO Rating Dimension 3 • Terminology & Precision',
        icon: `<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/></svg>`,
        definition: 'Selecting accurate, context-specific words for aerodromes, turnaround operations, weather, and sustainable aviation instead of vague terms like <em>"thing"</em> or <em>"problem"</em>.',
        aviation: 'Precise aeronautical terminology (FOD, pushback tug, holding pattern, go-around, turnaround schedule) guarantees instant mutual comprehension across multinational crews.',
        operational: 'High-scoring technical briefings replace general terms (<em>"good"</em>, <em>"big"</em>) with precise operational vocabulary (<em>"cost-effective"</em>, <em>"substantial"</em>, <em>"redundant"</em>, <em>"compliant"</em>).',
        strategy: 'Paraphrase accurately if a specific word escapes you: <em>"The paved safety boundary alongside the runway, also known as the shoulder..."</em>'
      },
      'Pronunciation': {
        word: 'Pronunciation',
        ipa: '/prəˌnʌn.siˈeɪ.shən/',
        category: 'ICAO Rating Dimension 1 • Intelligibility & Rhythm',
        icon: `<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 100-6 3 3 0 000 6z"/></svg>`,
        definition: 'Clear word stress, distinct syllable rhythm, and accurate sounds so that international listeners understand your speech easily on the first attempt.',
        aviation: 'You do not need a native British or American accent; you need clear intelligibility. Correct word stress (<em>pro-CE-dure</em>, not <em>PRO-ce-dure</em>) prevents fatal misunderstandings on VHF frequencies.',
        operational: 'Clear syllable stress, natural pausing at operational chunks, and intelligible international phonetic delivery ensure error-free transmission.',
        strategy: 'Emphasize key informative words (runway numbers, flight levels, speed instructions) and slow down slightly on technical terms.'
      },
      'Comprehension': {
        word: 'Comprehension',
        ipa: '/ˌkɒm.prɪˈhen.ʃən/',
        category: 'ICAO Rating Dimension 5 • Understanding Global Accents',
        icon: `<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"/></svg>`,
        definition: 'Understanding spoken English quickly and accurately across diverse international accents, unexpected scenarios, and technical briefings.',
        aviation: 'Aviation is an international team environment. You must understand flight crews and engineers with Spanish, German, Chinese, or French accents without repeatedly asking them to say again.',
        operational: 'Listening comprehension in operational briefings requires identifying key numerical parameters, equipment statuses, and safety restrictions under real-time constraints.',
        strategy: 'Use active readback confirmations when verifying complex instructions: <em>"Confirming your instruction: taxi via Alpha to holding point Runway 27 Right, correct?"</em>'
      },
      'Discussion': {
        word: 'Discussion',
        ipa: '/dɪˈskʌʃ.ən/',
        category: 'Communicative Competence • Collaborative Debate',
        icon: `<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z"/></svg>`,
        definition: 'Actively contributing arguments, evaluating alternatives, and working toward consensus with a partner or team during seminar discussions.',
        aviation: 'Modern aviation operations rely on Crew Resource Management (CRM). Constructive, respectful debate among engineers, pilots, and controllers prevents errors before operations commence.',
        operational: 'Professional technical interaction requires presenting a firm position supported by concrete operational rationale and addressing safety counterarguments.',
        strategy: 'Invite peer input constructively: <em>"I agree that turnaround times are tight, but how would you handle the baggage transfer constraint?"</em>'
      },
      'Correction': {
        word: 'Correction',
        ipa: '/kəˈrek.ʃən/',
        category: 'Communicative Competence • Spontaneous Self-Repair',
        icon: `<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/></svg>`,
        definition: 'Recognizing your own speech slips or misunderstandings and repairing them naturally without losing composure or freezing.',
        aviation: 'In aeronautical radiotelephony, when a slip occurs, the official procedure is to state <em>"Correction"</em> followed immediately by the accurate data. Self-repair is an active indicator of operational vigilance.',
        operational: 'Smoothly repairing an operational slip or restating a parameter demonstrates active situational awareness and professional linguistic control.',
        strategy: 'Use professional repair markers: <em>"Correction, the departure runway is 14 Left, not 14 Right."</em> or <em>"What I meant to say was..."</em>'
      },
      'Interaction': {
        word: 'Interaction',
        ipa: '/ˌɪn.təˈræk.ʃən/',
        category: 'ICAO Rating Dimension 6 • Team Coordination & Feedback',
        icon: `<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"/></svg>`,
        definition: 'Engaging actively with your conversation partner: listening attentively, maintaining mutual focus, and building collaboratively on each other\'s ideas.',
        aviation: 'Aviation communication is never a monologue; it is an active closed-loop system. Confirming, verifying, and challenging constructively prevents dangerous assumptions.',
        operational: 'Assessed throughout collaborative simulation and paired tasks. Spontaneous turn-taking, active listening confirmations (<em>"Understood"</em>, <em>"Copied"</em>), and follow-up queries earn top marks.',
        strategy: 'Build on your peer\'s proposal: <em>"Building on what Thomas said, we should also examine the energy impact on ground power units."</em>'
      },
      'Assessment': {
        word: 'Assessment',
        ipa: '/əˈses.mənt/',
        category: 'Evaluation Framework • Continuous Formative Feedback',
        icon: `<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>`,
        definition: 'Regular, formative feedback from your teacher and peers to help you track your spoken English development against CEFR B2 and ICAO benchmarks.',
        aviation: 'Continuous assessment mirrors operational safety audits and recurring flight-simulator checks. It identifies individual strengths and specific areas for targeted improvement before evaluations.',
        operational: 'Tracking your performance across weekly mini-briefings and pronunciation drills eliminates recurring errors before your Formative and MTF evaluations.',
        strategy: 'Solicit targeted feedback after briefings: <em>"Did the timeline of the turnaround sequence come across clearly, or was the delivery too fast?"</em>'
      },
      'Portfolio': {
        word: 'Portfolio',
        ipa: '/pɔːtˈfəʊ.li.əʊ/',
        category: 'Autonomous Learning • Formative Dossier',
        icon: `<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4"/></svg>`,
        definition: 'Your personal digital dossier of coursework, reflections, vocabulary revision logs, and formative evaluation grades across the entire semester.',
        aviation: 'Professional aeronautical careers demand lifelong continuous learning and documentation. Your portfolio cultivates autonomous self-audit habits essential for civil aviation specialists and operational managers.',
        operational: 'Systematically reviewing and recording mastered technical vocabulary and regulatory notes in your portfolio directly boosts retention for MTF oral proficiency.',
        strategy: 'Use your portfolio to set concrete weekly goals: <em>"For this week\'s simulation, my personal objective is to deploy three new modal structures in the team debrief."</em>'
      }
    };

    function showCriteriaModal(key) {
      const data = CRITERIA_DATA[key];
      if (!data) return;

      const modalEl = document.getElementById('criteria-modal');
      const backdropEl = document.getElementById('criteria-modal-backdrop');
      const cardEl = document.getElementById('criteria-modal-card');
      const titleEl = document.getElementById('criteria-modal-title');
      const ipaEl = document.getElementById('criteria-modal-ipa');
      const subtitleEl = document.getElementById('criteria-modal-subtitle');
      const badgeEl = document.getElementById('criteria-modal-badge');
      const audioBtn = document.getElementById('criteria-modal-audio-btn');
      const bodyEl = document.getElementById('criteria-modal-body');

      const mod = modulesData[currentModuleIndex] || { accent: '#009FE3', primaryDark: '#0f172a' };

      if (titleEl) titleEl.textContent = data.word;
      if (ipaEl) ipaEl.textContent = data.ipa;
      if (subtitleEl) subtitleEl.textContent = data.category;
      if (badgeEl) {
        badgeEl.style.backgroundColor = mod.accent;
        badgeEl.innerHTML = data.icon;
      }
      if (audioBtn) {
        audioBtn.onclick = () => speakWord(data.word);
      }

      if (bodyEl) {
        bodyEl.innerHTML = `
          <!-- Section 1: Plain English Definition -->
          <div class="p-3.5 rounded-none bg-white border border-slate-200/90">
            <div class="flex items-center gap-2 mb-1.5 text-slate-900 font-bold text-xs uppercase tracking-wider">
              <span class="w-2 h-2 rounded-none" style="background-color: ${mod.accent};"></span>
              <span>Plain B2 Definition</span>
            </div>
            <p class="text-xs sm:text-[13px] leading-relaxed text-slate-700">${data.definition}</p>
          </div>

          <!-- Section 2: Why It Matters in Aviation & Professional English -->
          <div class="p-3.5 rounded-none bg-sky-50/70 border border-sky-100">
            <div class="flex items-center gap-2 mb-1.5 text-sky-950 font-bold text-xs uppercase tracking-wider">
              <svg class="w-3.5 h-3.5 text-sky-600 shrink-0" fill="currentColor" viewBox="0 0 24 24"><path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"/></svg>
              <span>Why It Matters in Aviation Operations &amp; Safety</span>
            </div>
            <p class="text-xs sm:text-[13px] leading-relaxed text-slate-700">${data.aviation}</p>
          </div>

          <!-- Section 3: Operational Benchmark & Assessment Strategy -->
          <div class="p-3.5 rounded-none bg-white border border-slate-200/90">
            <div class="flex items-center gap-2 mb-1.5 text-[#0284c7] font-bold text-xs uppercase tracking-wider">
              <svg class="w-3.5 h-3.5 text-[#0284c7] shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"/></svg>
              <span>Operational Benchmark &amp; Assessment Strategy</span>
            </div>
            <p class="text-xs sm:text-[13px] leading-relaxed text-slate-700">${data.operational || data.toeic}</p>
          </div>

          <!-- Section 4: Practical Spoken Strategy / Phrase -->
          <div class="p-3.5 rounded-none bg-sky-50/70 border border-sky-200">
            <div class="flex items-center gap-2 mb-1.5 text-[#0284c7] font-bold text-xs uppercase tracking-wider">
              <svg class="w-3.5 h-3.5 text-[#0284c7] shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/></svg>
              <span>Useful Spoken Pattern for Class</span>
            </div>
            <p class="text-xs sm:text-[13px] leading-relaxed text-[#0284c7] font-medium">${data.strategy}</p>
          </div>
        `;
      }

      if (modalEl) modalEl.classList.remove('hidden');
      requestAnimationFrame(() => {
        if (backdropEl) backdropEl.classList.remove('opacity-0');
        if (cardEl) {
          cardEl.classList.remove('scale-95', 'opacity-0');
          cardEl.classList.add('scale-100', 'opacity-100');
        }
      });
    }

    function closeCriteriaModal() {
      const modalEl = document.getElementById('criteria-modal');
      const backdropEl = document.getElementById('criteria-modal-backdrop');
      const cardEl = document.getElementById('criteria-modal-card');

      if (backdropEl) backdropEl.classList.add('opacity-0');
      if (cardEl) {
        cardEl.classList.remove('scale-100', 'opacity-100');
        cardEl.classList.add('scale-95', 'opacity-0');
      }
      setTimeout(() => {
        if (modalEl) modalEl.classList.add('hidden');
      }, 200);
    }

    window.speakWord = speakWord;

    // --- Session Overview & Group Speaking Task Modal Controller ---
    function openSessionOverviewModal(modNum, sessionNum) {
      const modalEl = document.getElementById('session-overview-modal');
      const backdropEl = document.getElementById('overview-modal-backdrop');
      const cardEl = document.getElementById('overview-modal-card');
      const headerEl = document.getElementById('overview-modal-header');
      const badgeEl = document.getElementById('overview-modal-badge');
      const trackTagEl = document.getElementById('overview-modal-track-tag');
      const sessionNumEl = document.getElementById('overview-modal-session-num');
      const titleEl = document.getElementById('overview-modal-title');
      const bodyEl = document.getElementById('overview-modal-body');

      if (!modalEl || !bodyEl) return;

      const progKey = currentProgram || 'aas';
      const rootData = window.COURSE_DATA || {};
      const progData = rootData[progKey] || (rootData['1'] ? rootData : (rootData.aas || {}));
      const modCourse = progData[modNum] || rootData[modNum] || {};
      const sessionData = (modCourse.sessions && modCourse.sessions[sessionNum]) || {};
      const overview = sessionData.overview;
      const modTheme = modulesData[modNum - 1] || { accent: '#009FE3', primary: '#1e293b', primaryDark: '#0f172a' };
      const progConfig = PROGRAMS_CONFIG[progKey] || PROGRAMS_CONFIG.aas;
      const trackName = progConfig.name || 'Technical English';

      if (trackTagEl) trackTagEl.textContent = `${progConfig.code} • ${trackName}`;
      if (sessionNumEl) sessionNumEl.textContent = `Session 0${sessionNum}`;
      if (badgeEl) {
        badgeEl.style.backgroundColor = modTheme.accent || '#009FE3';
      }
      if (headerEl) {
        headerEl.style.backgroundColor = modTheme.primaryDark || '#0f172a';
      }

      const targetPageForOverview = modTheme.pages && (modTheme.pages.find(p => p.sessionNum === sessionNum) || modTheme.pages[sessionNum - 1]);
      const sessionTitle = (targetPageForOverview && targetPageForOverview.title) ||
                           (sessionData.objectives && sessionData.objectives.title) ||
                           `Session ${sessionNum}`;
      if (titleEl) {
        titleEl.textContent = sessionTitle;
      }

      bodyEl.innerHTML = renderOverviewBodyHTML(overview, sessionData, modTheme);

      modalEl.classList.remove('hidden');
      document.body.style.overflow = 'hidden';
      void modalEl.offsetWidth; // force reflow
      if (backdropEl) backdropEl.classList.remove('opacity-0');
      if (cardEl) {
        cardEl.classList.remove('scale-95', 'opacity-0');
        cardEl.classList.add('scale-100', 'opacity-100');
      }
    }

    function closeSessionOverviewModal() {
      const modalEl = document.getElementById('session-overview-modal');
      const backdropEl = document.getElementById('overview-modal-backdrop');
      const cardEl = document.getElementById('overview-modal-card');
      if (!modalEl || modalEl.classList.contains('hidden')) return;

      if (backdropEl) backdropEl.classList.add('opacity-0');
      if (cardEl) {
        cardEl.classList.remove('scale-100', 'opacity-100');
        cardEl.classList.add('scale-95', 'opacity-0');
      }
      document.body.style.overflow = '';

      setTimeout(() => {
        modalEl.classList.add('hidden');
        if ('speechSynthesis' in window) window.speechSynthesis.cancel();
      }, 200);
    }

    function renderOverviewBodyHTML(overview, sessionData, modTheme) {
      const accent = modTheme.accent || '#009FE3';

      // 1. Note to Students & Teachers (Permanent Instruction)
      const noteHTML = `
        <div class="p-3.5 sm:p-4 rounded-none bg-white border border-slate-200/90 text-slate-800 text-xs sm:text-[13px] leading-relaxed space-y-2.5">
          <div class="flex items-center gap-2 font-bold text-[#0284c7] uppercase tracking-wider text-[11px]">
            <svg class="w-4 h-4 text-[#0284c7] shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/>
            </svg>
            <span>Important Note for Students &amp; Teachers</span>
          </div>
          <p class="font-bold text-[#0284c7] leading-relaxed">
            Welcome to Technical English! Real aviation documents from EASA, ICAO, or civil aviation authorities are often long, dense, and full of complex vocabulary. Our goal in this module is simple: to give you practical confidence to read technical documents, find the essential safety information, and explain it clearly in spoken English.
          </p>
          <p class="text-[#0284c7]/95 leading-relaxed">
            <strong>Active speaking comes first:</strong> These classes are conversational workshops where active discussion and sharing ideas are strongly encouraged. <strong>Teacher flexibility:</strong> You do not need to learn or complete every single word in these sessions! Your teacher will adapt the material to your group's pace, omitting some parts and developing others more deeply. The material is here to guide your progress and prepare you for your Formative Evaluation in Session 7.
          </p>
          <p class="text-[#0284c7]/95 leading-relaxed">
            We are here at all times to assist you. If you need help with any aspect of your English or course materials, please feel free to contact us at any time: <a href="mailto:philip.parris@enac.fr" class="font-bold underline text-[#0284c7] hover:text-[#0284c7]">philip.parris@enac.fr</a>.
          </p>
        </div>
      `;

      // Fallback values if overview is missing
      const intro = (overview && overview.intro) ||
                    (sessionData.objectives && sessionData.objectives.summary) ||
                    "This session focuses on practical spoken communication, essential workplace vocabulary, and interactive discussions in Technical English.";

      const whyItMatters = (overview && overview.whyItMatters) ||
                           "Developing accurate spoken communication and clear technical terminology is essential for international collaboration in modern civil aviation operations.";

      // 10 Useful Words
      let terms = (overview && overview.keyTerms) || [];
      if (!terms || terms.length === 0) {
        const revTerms = (sessionData.revision && sessionData.revision.terms) || [];
        terms = revTerms.slice(0, 10).map(t => ({
          term: t.term,
          ipa: "",
          definition: t.definition
        }));
      }

      const keyTermsHTML = terms.map((t, idx) => `
        <div class="p-2.5 rounded-none bg-slate-50 border border-slate-200/80 hover:bg-slate-100/80 transition-colors flex flex-col justify-between">
          <div>
            <div class="flex items-center justify-between gap-1 mb-1">
              <div class="flex items-center gap-1.5 min-w-0">
                <span class="text-[10px] font-mono font-bold text-slate-400">#${idx + 1}</span>
                <span class="font-bold text-xs text-slate-900 truncate">${t.term}</span>
              </div>
              <button type="button" onclick="speakWord('${t.term.replace(/'/g, "\\'")}')" class="p-1 rounded-none text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 transition-colors cursor-pointer shrink-0" title="Listen to pronunciation">
                <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z"/></svg>
              </button>
            </div>
            ${t.ipa ? `<div class="text-[10.5px] font-mono text-slate-500 mb-1">${t.ipa}</div>` : ''}
            <p class="text-[11.5px] text-slate-600 leading-snug">${t.definition}</p>
          </div>
        </div>
      `).join('');

      // Speaking Task & Document
      const task = (overview && overview.speakingTask) || {
        title: "Additional Speaking Activity • Practice in Groups of 3",
        instructions: "This additional speaking activity provides extra spoken English practice. Divide the class into 3 groups (or working trios). Each group is assigned one statement below to discuss together, give reasons and examples, and prepare a short 2-minute spoken summary using today's vocabulary.",
        requirements: [
          "Use at least 4 of today's 10 technical words.",
          "Give at least two clear reasons or real-world examples to support your position.",
          "Ensure both partners actively speak during your spoken summary."
        ],
        statements: {
          group1: "Group 1 Statement: Discuss your opinion with supporting arguments.",
          group2: "Group 2 Statement: Discuss your opinion with supporting arguments.",
          group3: "Group 3 Statement: Discuss your opinion with supporting arguments."
        },
        usefulPhrases: [
          "Our group evaluated the regulatory requirement under...",
          "The critical modal anchor here is 'shall', which indicates...",
          "From an operational standpoint on the apron...",
          "To summarise our group's main argument..."
        ]
      };

      // Document banner if present (checking task.document or overview.document)
      const doc = (task && task.document) || (overview && overview.document);
      let documentBannerHTML = '';
      if (doc) {
        const docTitle = doc.title || "Official EASA Document";
        const docSubtitle = doc.subtitle || doc.desc || "EASA Regulatory Publication";
        const docPath = docUrl(doc.path || doc.url || "#");
        const docNote = doc.moodleNote || "Also available in your ENAC Moodle course space under Regulatory Documentation";
        const docButtonText = doc.buttonText || (docTitle.includes("BEA") || docTitle.includes("Incident") ? "Open Incident Dossier (PDF)" : "Open EASA Extract (PDF)");
        documentBannerHTML = `
          <div class="p-3.5 bg-white border border-sky-200 rounded-none flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div class="flex items-center gap-3 min-w-0">
              <div class="w-10 h-10 rounded-none bg-sky-50 text-[#0284c7] flex items-center justify-center font-bold text-lg shrink-0">
                </div>
              <div class="min-w-0">
                <div class="text-xs font-bold text-slate-900 truncate">${docTitle}</div>
                <div class="text-[11px] text-slate-500 truncate">${docSubtitle}</div>
                <div class="text-[10.5px] text-[#0284c7] font-semibold mt-0.5">${docNote}</div>
              </div>
            </div>
            <a href="${docPath}" target="_blank" class="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-none text-xs font-bold text-white bg-[#009FE3] hover:bg-[#009FE3] transition-all cursor-pointer shrink-0 w-full sm:w-auto">
              <span>${docButtonText}</span>
              <span aria-hidden="true">&rarr;</span>
            </a>
          </div>
        `;
      }

      // Checking phrases if present
      let checkingPhrasesHTML = '';
      if (task.checkingPhrases && task.checkingPhrases.length > 0) {
        checkingPhrasesHTML = `
          <div class="p-3 rounded-none bg-sky-50/70 border border-sky-200 space-y-1.5">
            <div class="text-[11px] font-bold uppercase tracking-wider text-[#0284c7]">Active Checking &amp; Interrupting Phrases (Partner B)</div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-[#0284c7] font-medium">
              ${task.checkingPhrases.map(cp => `<div class="flex items-center gap-1.5"><span class="text-[#0284c7] font-bold">&bull;</span><span>${cp}</span></div>`).join('')}
            </div>
          </div>
        `;
      }

      const checklistHTML = (task.requirements || []).map(r => `
        <li class="flex items-center gap-2">
          <svg class="w-3.5 h-3.5 text-[#0284c7] shrink-0" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/></svg>
          <span>${r}</span>
        </li>
      `).join('');

      // Build 3 statements for 3 groups
      let rawStatements = [];
      if (task.statements) {
        if (Array.isArray(task.statements)) {
          rawStatements = task.statements;
        } else if (typeof task.statements === 'object') {
          if (task.statements.group1) rawStatements.push({ group: "Group 1", statement: task.statements.group1 });
          if (task.statements.group2) rawStatements.push({ group: "Group 2", statement: task.statements.group2 });
          if (task.statements.group3) rawStatements.push({ group: "Group 3", statement: task.statements.group3 });
        }
      }

      const statementsHTML = rawStatements.map((item, idx) => `
        <div class="p-3.5 rounded-none bg-white border border-sky-200 space-y-1.5">
          <div class="flex items-center justify-between gap-2">
            <div class="flex items-center gap-2">
              <span class="px-2 py-0.5 rounded-none bg-[#009FE3] text-white font-bold text-[10px] uppercase tracking-wider">${item.group || `Group ${idx + 1}`} Statement</span>
              <span class="text-[11px] font-semibold text-slate-500">Discuss &amp; defend your operational position</span>
            </div>
          </div>
          <p class="text-xs sm:text-[12.5px] text-slate-800 font-medium leading-relaxed italic">
            &ldquo;${item.statement}&rdquo;
          </p>
        </div>
      `).join('');

      const phrasesHTML = (task.usefulPhrases || []).map(ph => `
        <span class="inline-block px-2.5 py-1 rounded-none bg-sky-50 border border-sky-200 text-[#0284c7] font-medium text-[11px]">${ph}</span>
      `).join('');

      return `
        <!-- Note to Students & Teachers -->
        ${noteHTML}

        <!-- Section 1: About This Session -->
        <div class="p-4 rounded-none bg-white border border-slate-200/90">
          <div class="flex items-center gap-2 mb-2 text-slate-900 font-bold text-xs uppercase tracking-wider">
            <span class="w-2.5 h-2.5 rounded-none" style="background-color: ${accent};"></span>
            <span>About This Session</span>
          </div>
          <p class="text-slate-700 leading-relaxed text-xs sm:text-[13px]">${intro}</p>
        </div>

        <!-- Section 2: Why This Subject Matters -->
        <div class="p-4 rounded-none bg-sky-50/70 border border-sky-100">
          <div class="flex items-center gap-2 mb-2 text-sky-950 font-bold text-xs uppercase tracking-wider">
            <svg class="w-4 h-4 text-sky-600 shrink-0" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/></svg>
            <span>Why This Subject Matters</span>
          </div>
          <p class="text-slate-700 leading-relaxed text-xs sm:text-[13px]">${whyItMatters}</p>
        </div>

        <!-- Section 3: 10 Useful Words -->
        <div class="p-4 rounded-none bg-white border border-slate-200/90 space-y-3">
          <div class="flex items-center justify-between">
            <div class="flex items-center gap-2 text-slate-900 font-bold text-xs uppercase tracking-wider">
              <span class="w-2.5 h-2.5 rounded-none" style="background-color: ${accent};"></span>
              <span>10 Useful Words for This Session</span>
            </div>
            <span class="text-[11px] font-mono text-slate-400">Click speaker to listen</span>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            ${keyTermsHTML}
          </div>
        </div>

${((overview && overview.hideSpeakingTask) || (sessionData && (sessionData.session === 7 || sessionData.session === '7')) || !task || (!task.instructions && !task.title)) ? '' : `
        <!-- Section 4: ADDITIONAL SPEAKING ACTIVITY -->
        <div class="p-4 sm:p-5 rounded-none bg-sky-50/80 border border-sky-200 space-y-4">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-sky-200 pb-3">
            <div>
              <div class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-none bg-[#009FE3] text-white font-bold text-[10px] uppercase tracking-wider mb-1">
                <svg class="w-3 h-3" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4"/></svg>
                <span>ADDITIONAL SPEAKING ACTIVITY</span>
              </div>
              <h4 class="text-sm font-bold text-[#0284c7]">${task.title}</h4>
            </div>
            <span class="inline-flex items-center text-[11px] font-semibold text-[#0284c7] bg-white px-2.5 py-1 rounded-none border border-sky-200 shrink-0">
              Authentic EASA Workshop • Pairs / Trios
            </span>
          </div>

          <p class="text-xs sm:text-[13px] text-[#0284c7] leading-relaxed font-medium">
            ${task.instructions}
          </p>

          ${documentBannerHTML}

          ${checkingPhrasesHTML}

          <div class="space-y-1.5">
            <div class="text-[11px] font-bold uppercase tracking-wider text-[#0284c7]">Speaking Criteria</div>
            <ul class="space-y-1 text-xs text-[#0284c7]">
              ${checklistHTML}
            </ul>
          </div>

          <div class="space-y-2.5 pt-1">
            <div class="text-[11px] font-bold uppercase tracking-wider text-[#0284c7]">Statements for the 3 Groups</div>
            <div class="grid grid-cols-1 gap-2.5">
              ${statementsHTML}
            </div>
          </div>

          <div class="p-3 rounded-none bg-white border border-sky-200 space-y-1.5">
            <div class="text-[11px] font-bold uppercase tracking-wider text-slate-800">Useful Speaking Phrases for Your Spoken Summary</div>
            <div class="flex flex-wrap gap-1.5">
              ${phrasesHTML}
            </div>
          </div>
        </div>
        `}
      `;
    }

    window.openSessionOverviewModal = openSessionOverviewModal;
    window.closeSessionOverviewModal = closeSessionOverviewModal;
    window.showCriteriaModal = showCriteriaModal;
    window.closeCriteriaModal = closeCriteriaModal;

    // --- Mastered Vocabulary Learning State ---
    function getMasteredKey(modNum, sessionNum, progKey = (modalState && modalState.program) || currentProgram || 'ag') {
      return `gsea_${progKey}_m${modNum}_s${sessionNum}_mastered`;
    }

    function getMasteredTerms(modNum, sessionNum) {
      try {
        const raw = localStorage.getItem(getMasteredKey(modNum, sessionNum));
        return raw ? JSON.parse(raw) : [];
      } catch (e) {
        return [];
      }
    }

    function toggleMasteredTerm(modNum, sessionNum, term) {
      const list = getMasteredTerms(modNum, sessionNum);
      const idx = list.indexOf(term);
      if (idx >= 0) {
        list.splice(idx, 1);
      } else {
        list.push(term);
      }
      try {
        localStorage.setItem(getMasteredKey(modNum, sessionNum), JSON.stringify(list));
        ScormAPI.setSuspendData(`m${modNum}_s${sessionNum}_count:${list.length}`);
      } catch (e) {}
      return list;
    }

    // --- Slide-Over Resource Modal State & Controller ---
    let modalState = {
      modNum: 1,
      sessionNum: 1,
      tab: 'objectives',
      program: 'ag',
      flashcardIdx: 0,
      flashcardFlipped: false,
      flashcardMode: 'grid', // Defaults to 'grid' (Full List)
      toeicIdx: 0,
      toeicAnswers: {},
      toeicSelected: null,
      standaloneUrl: '#'
    };

    function openModalDrawer(tabKey, modNum, sessionNum, standaloneUrl) {
      modalState.modNum = modNum;
      modalState.sessionNum = sessionNum;
      modalState.tab = tabKey;
      modalState.program = currentProgram;
      modalState.flashcardIdx = 0;
      modalState.flashcardFlipped = false;
      modalState.flashcardMode = 'grid'; // Default to full list
      modalState.toeicIdx = 0;
      modalState.toeicAnswers = {};
      modalState.toeicSelected = null;
      modalState.standaloneUrl = standaloneUrl || '#';

      // Close portfolio workspace if open
      const portModal = document.getElementById('deck-portfolio-modal');
      if (portModal && !portModal.classList.contains('hidden')) {
        portModal.classList.add('hidden');
        portModal.classList.remove('flex');
      }

      const modalEl = document.getElementById('deck-resource-modal');
      const noticeboardView = document.getElementById('deck-noticeboard-view');
      const cardView = document.getElementById('deck-card-view');
      const tagEl = document.getElementById('modal-tag');
      const titleEl = document.getElementById('modal-title');
      const ddrsTabBtn = document.getElementById('modal-tab-ddrs');

      const progConfig = PROGRAMS_CONFIG[modalState.program] || PROGRAMS_CONFIG.ag;
      const activeModForModal = modulesData[modalState.modNum - 1];
      const activePageForModal = activeModForModal && activeModForModal.pages && (activeModForModal.pages.find(p => p.sessionNum === modalState.sessionNum) || activeModForModal.pages[modalState.sessionNum - 1]);
      const isDocsHubSession = tabKey === 'docs_hub' || modalState.tab === 'docs_hub' || Boolean(activePageForModal && activePageForModal.isDocsHub);
      const isObjectivesSession = !isDocsHubSession && (tabKey === 'student_guide' || tabKey.startsWith('sem_obj_') || modalState.tab === 'student_guide' || modalState.tab.startsWith('sem_obj_'));
      const isImmersionSession = !isDocsHubSession && !isObjectivesSession && (tabKey === 'immersion' || tabKey.startsWith('immersion_'));
      const isAdminSession = !isDocsHubSession && !isObjectivesSession && !isImmersionSession && tabKey.startsWith('admin_');
      const isFeSession = !isDocsHubSession && !isObjectivesSession && !isImmersionSession && !isAdminSession && (Boolean(activePageForModal && activePageForModal.isFe) || tabKey.startsWith('fe_'));
      const isDdrsSession = !isDocsHubSession && !isObjectivesSession && !isImmersionSession && !isAdminSession && tabKey === 'ddrs';

      const docsHubTab = document.getElementById('modal-tab-docs-hub');
      const studentGuideTab = document.getElementById('modal-tab-student-guide');
      const semObjEnTab = document.getElementById('modal-tab-sem-obj-en');
      const semObjFrTab = document.getElementById('modal-tab-sem-obj-fr');
      const feGuidelinesTab = document.getElementById('modal-tab-fe-guidelines');
      const feObjectivesTab = document.getElementById('modal-tab-fe-objectives');
      const feCriteriaTab = document.getElementById('modal-tab-fe-criteria');
      const adminGroupsTab = document.getElementById('modal-tab-admin-groups');
      const adminCalendarTab = document.getElementById('modal-tab-admin-calendar');
      const adminRotaTab = document.getElementById('modal-tab-admin-rota');
      const immersionOverviewTab = document.getElementById('modal-tab-immersion-overview');
      const immersionCitiesTab = document.getElementById('modal-tab-immersion-cities');
      const tabPlanObj = document.getElementById('modal-tab-plan-obj');
      const tabContent = document.getElementById('modal-tab-content');
      const tabObjectives = document.getElementById('modal-tab-objectives');
      const tabPlan = document.getElementById('modal-tab-plan');
      const tabSlides = document.getElementById('modal-tab-slides');
      const standardTabs = document.querySelectorAll('.modal-tab-standard');

      if (tabPlanObj) tabPlanObj.classList.add('hidden');
      if (tabContent) tabContent.classList.add('hidden');
      if (tabSlides) tabSlides.classList.add('hidden');

      if (isDocsHubSession) {
        if (immersionOverviewTab) immersionOverviewTab.classList.add('hidden');
        if (immersionCitiesTab) immersionCitiesTab.classList.add('hidden');
        if (adminGroupsTab) adminGroupsTab.classList.add('hidden');
        if (adminCalendarTab) adminCalendarTab.classList.add('hidden');
        if (adminRotaTab) adminRotaTab.classList.add('hidden');
        if (ddrsTabBtn) ddrsTabBtn.classList.add('hidden');
        if (feGuidelinesTab) feGuidelinesTab.classList.add('hidden');
        if (feObjectivesTab) feObjectivesTab.classList.add('hidden');
        if (feCriteriaTab) feCriteriaTab.classList.add('hidden');
        if (studentGuideTab) studentGuideTab.classList.add('hidden');
        if (semObjEnTab) semObjEnTab.classList.add('hidden');
        if (semObjFrTab) semObjFrTab.classList.add('hidden');
        standardTabs.forEach(t => t.classList.add('hidden'));

        if (docsHubTab) docsHubTab.classList.remove('hidden');

        modalState.tab = 'docs_hub';
        tagEl.textContent = "LV125E • Technical English";
        titleEl.textContent = "Documents Library";
      } else if (isObjectivesSession) {
        if (docsHubTab) docsHubTab.classList.add('hidden');
        if (immersionOverviewTab) immersionOverviewTab.classList.add('hidden');
        if (immersionCitiesTab) immersionCitiesTab.classList.add('hidden');
        if (adminGroupsTab) adminGroupsTab.classList.add('hidden');
        if (adminCalendarTab) adminCalendarTab.classList.add('hidden');
        if (adminRotaTab) adminRotaTab.classList.add('hidden');
        if (ddrsTabBtn) ddrsTabBtn.classList.add('hidden');
        if (feGuidelinesTab) feGuidelinesTab.classList.add('hidden');
        if (feObjectivesTab) feObjectivesTab.classList.add('hidden');
        if (feCriteriaTab) feCriteriaTab.classList.add('hidden');
        standardTabs.forEach(t => t.classList.add('hidden'));

        if (studentGuideTab) studentGuideTab.classList.remove('hidden');
        if (semObjEnTab) semObjEnTab.classList.remove('hidden');
        if (semObjFrTab) semObjFrTab.classList.remove('hidden');

        tagEl.textContent = "LV125E • Technical English";
        titleEl.textContent = "Student Guide & Objectives";
      } else if (isImmersionSession) {
        if (docsHubTab) docsHubTab.classList.add('hidden');
        if (studentGuideTab) studentGuideTab.classList.add('hidden');
        if (semObjEnTab) semObjEnTab.classList.add('hidden');
        if (semObjFrTab) semObjFrTab.classList.add('hidden');
        if (ddrsTabBtn) ddrsTabBtn.classList.add('hidden');
        if (feGuidelinesTab) feGuidelinesTab.classList.add('hidden');
        if (feObjectivesTab) feObjectivesTab.classList.add('hidden');
        if (feCriteriaTab) feCriteriaTab.classList.add('hidden');
        if (adminGroupsTab) adminGroupsTab.classList.add('hidden');
        if (adminCalendarTab) adminCalendarTab.classList.add('hidden');
        if (adminRotaTab) adminRotaTab.classList.add('hidden');
        standardTabs.forEach(t => t.classList.add('hidden'));

        if (immersionOverviewTab) immersionOverviewTab.classList.remove('hidden');
        if (immersionCitiesTab) immersionCitiesTab.classList.remove('hidden');

        tagEl.textContent = "General English • S2 Milestone";
        titleEl.textContent = "English Immersion & Destination Guides (End of S2)";
      } else if (isAdminSession) {
        if (docsHubTab) docsHubTab.classList.add('hidden');
        if (studentGuideTab) studentGuideTab.classList.add('hidden');
        if (semObjEnTab) semObjEnTab.classList.add('hidden');
        if (semObjFrTab) semObjFrTab.classList.add('hidden');
        if (immersionOverviewTab) immersionOverviewTab.classList.add('hidden');
        if (immersionCitiesTab) immersionCitiesTab.classList.add('hidden');
        if (ddrsTabBtn) ddrsTabBtn.classList.add('hidden');
        if (feGuidelinesTab) feGuidelinesTab.classList.add('hidden');
        if (feObjectivesTab) feObjectivesTab.classList.add('hidden');
        if (feCriteriaTab) feCriteriaTab.classList.add('hidden');
        standardTabs.forEach(t => t.classList.add('hidden'));

        if (adminGroupsTab) adminGroupsTab.classList.remove('hidden');
        if (adminCalendarTab) adminCalendarTab.classList.remove('hidden');
        if (adminRotaTab) adminRotaTab.classList.remove('hidden');
        if (modalState.tab === 'admin_presentation') modalState.tab = 'admin_groups';

        tagEl.textContent = "GSEA 25A • Course Admin";
        titleEl.textContent = "Course Admin — Class Groups, Teachers, Weekly Calendar & FE Rotas";
      } else if (isFeSession) {
        if (docsHubTab) docsHubTab.classList.add('hidden');
        if (studentGuideTab) studentGuideTab.classList.add('hidden');
        if (semObjEnTab) semObjEnTab.classList.add('hidden');
        if (semObjFrTab) semObjFrTab.classList.add('hidden');
        if (immersionOverviewTab) immersionOverviewTab.classList.add('hidden');
        if (immersionCitiesTab) immersionCitiesTab.classList.add('hidden');
        if (adminGroupsTab) adminGroupsTab.classList.add('hidden');
        if (adminCalendarTab) adminCalendarTab.classList.add('hidden');
        if (adminRotaTab) adminRotaTab.classList.add('hidden');
        if (ddrsTabBtn) ddrsTabBtn.classList.add('hidden');
        standardTabs.forEach(t => t.classList.add('hidden'));
        if (feGuidelinesTab) feGuidelinesTab.classList.remove('hidden');
        if (feObjectivesTab) feObjectivesTab.classList.add('hidden'); // Merged into Guidelines & Objectives
        if (feCriteriaTab) feCriteriaTab.classList.remove('hidden');

        // For Module 1 Session 7: Show Guidelines & Objectives, Criteria, Live Classroom Studio, and Assessment Criteria
        if (modalState.sessionNum === 7 && modalState.modNum === 1) {
          if (feGuidelinesTab) feGuidelinesTab.classList.remove('hidden');
          if (feObjectivesTab) feObjectivesTab.classList.add('hidden');
          if (feCriteriaTab) feCriteriaTab.classList.remove('hidden');
          if (tabContent) tabContent.classList.add('hidden');
          if (tabPlan) tabPlan.classList.add('hidden');
          const tabVocab = document.getElementById('modal-tab-revision');
          const tabMat = document.getElementById('modal-tab-materials');
          const tabCriteria = document.getElementById('modal-tab-criteria');
          if (tabVocab) tabVocab.classList.add('hidden');
          if (tabMat) tabMat.classList.add('hidden');
          if (tabCriteria) tabCriteria.classList.remove('hidden');

          if (['plan', 'content', 'objectives', 'revision', 'materials', 'fe_objectives'].includes(modalState.tab)) {
            modalState.tab = 'fe_guidelines';
          }
        }

        tagEl.textContent = `${progConfig.code} Module ${modalState.modNum} • Session ${modalState.sessionNum}`;
        titleEl.textContent = `Session ${modalState.sessionNum} - Formative Evaluation`;
      } else if (isDdrsSession) {
        if (docsHubTab) docsHubTab.classList.add('hidden');
        if (studentGuideTab) studentGuideTab.classList.add('hidden');
        if (semObjEnTab) semObjEnTab.classList.add('hidden');
        if (semObjFrTab) semObjFrTab.classList.add('hidden');
        if (immersionOverviewTab) immersionOverviewTab.classList.add('hidden');
        if (immersionCitiesTab) immersionCitiesTab.classList.add('hidden');
        if (adminGroupsTab) adminGroupsTab.classList.add('hidden');
        if (adminCalendarTab) adminCalendarTab.classList.add('hidden');
        if (adminRotaTab) adminRotaTab.classList.add('hidden');
        if (ddrsTabBtn) ddrsTabBtn.classList.remove('hidden');
        standardTabs.forEach(t => t.classList.add('hidden'));
        if (feGuidelinesTab) feGuidelinesTab.classList.add('hidden');
        if (feObjectivesTab) feObjectivesTab.classList.add('hidden');
        if (feCriteriaTab) feCriteriaTab.classList.add('hidden');

        tagEl.textContent = `${progConfig.code} Module ${modalState.modNum} • Focus`;
        titleEl.textContent = "DDRS Regulatory Framework";
      } else {
        if (docsHubTab) docsHubTab.classList.add('hidden');
        if (studentGuideTab) studentGuideTab.classList.add('hidden');
        if (semObjEnTab) semObjEnTab.classList.add('hidden');
        if (semObjFrTab) semObjFrTab.classList.add('hidden');
        if (immersionOverviewTab) immersionOverviewTab.classList.add('hidden');
        if (immersionCitiesTab) immersionCitiesTab.classList.add('hidden');
        if (adminGroupsTab) adminGroupsTab.classList.add('hidden');
        if (adminCalendarTab) adminCalendarTab.classList.add('hidden');
        if (adminRotaTab) adminRotaTab.classList.add('hidden');
        if (ddrsTabBtn) ddrsTabBtn.classList.add('hidden');
        if (feGuidelinesTab) feGuidelinesTab.classList.add('hidden');
        if (feObjectivesTab) feObjectivesTab.classList.add('hidden');
        if (feCriteriaTab) feCriteriaTab.classList.add('hidden');

        const activeModCourse = getActiveModalCourseData();
        const activeSessionData = (activeModCourse.sessions && activeModCourse.sessions[modalState.sessionNum]) || {};
        const hasLessonContent = Boolean(activeSessionData.lessonContent);

        standardTabs.forEach(t => t.classList.remove('hidden'));
        if (tabSlides) tabSlides.classList.add('hidden');
        if (tabObjectives) tabObjectives.classList.add('hidden');
        if (tabPlan) tabPlan.classList.add('hidden');
        if (tabPlanObj) tabPlanObj.classList.add('hidden');

        if (hasLessonContent) {
          if (tabContent) tabContent.classList.remove('hidden');
          if (['objectives', 'plan', 'plan_obj', 'notepad', 'toeic', 'toeic_guide'].includes(modalState.tab)) {
            modalState.tab = 'content';
          }
        } else {
          if (tabContent) tabContent.classList.add('hidden');
          if (tabObjectives) tabObjectives.classList.remove('hidden');
          if (tabPlan) tabPlan.classList.remove('hidden');
          if (['content', 'plan_obj', 'notepad', 'toeic', 'toeic_guide'].includes(modalState.tab)) {
            modalState.tab = 'objectives';
          }
        }

        tagEl.textContent = `${progConfig.code} Module ${modalState.modNum} • Session ${modalState.sessionNum}`;
        const activeMod = modulesData[modalState.modNum - 1];
        const activeTargetPage = activeMod && activeMod.pages && (activeMod.pages.find(p => p.sessionNum === modalState.sessionNum) || activeMod.pages[modalState.sessionNum - 1]);
        titleEl.textContent = (activeTargetPage && activeTargetPage.title) || `Session ${modalState.sessionNum}`;
      }

      if (noticeboardView) noticeboardView.classList.add('hidden');
      if (cardView) cardView.classList.add('hidden');
      if (modalEl) {
        modalEl.classList.remove('hidden');
        modalEl.classList.add('flex');
      }
      const contentPanel = document.querySelector('.content-panel');
      if (contentPanel) contentPanel.scrollTop = 0;

      switchModalTab(modalState.tab);
    }

    function closeModalDrawer() {
      const modalEl = document.getElementById('deck-resource-modal');
      if (!modalEl || modalEl.classList.contains('hidden')) return;

      modalEl.classList.add('hidden');
      modalEl.classList.remove('flex');
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();

      const mod = modulesData[currentModuleIndex];
      const page = mod && mod.pages && mod.pages[currentIndex];
      const noticeboardView = document.getElementById('deck-noticeboard-view');
      const cardView = document.getElementById('deck-card-view');
      if (page && page.isNoticeboard) {
        if (noticeboardView) noticeboardView.classList.remove('hidden');
      } else {
        if (cardView) cardView.classList.remove('hidden');
      }
    }

    function toggleDeckFullScreen() {
      if (!document.fullscreenElement && !document.webkitFullscreenElement) {
        if (document.documentElement.requestFullscreen) {
          document.documentElement.requestFullscreen().catch(() => {});
        } else if (document.documentElement.webkitRequestFullscreen) {
          document.documentElement.webkitRequestFullscreen();
        }
      } else {
        if (document.exitFullscreen) {
          document.exitFullscreen().catch(() => {});
        } else if (document.webkitExitFullscreen) {
          document.webkitExitFullscreen();
        }
      }
    }
    window.toggleDeckFullScreen = toggleDeckFullScreen;
    window.renderCard = renderCard;
    window.switchModule = switchModule;
    window.openModalDrawer = openModalDrawer;
    window.closeModalDrawer = closeModalDrawer;
    window.switchModalTab = switchModalTab;

    window.syncPortfolioDrawerHeader = function() {
      const titleEl = document.getElementById('portfolio-drawer-title');
      if (titleEl) titleEl.innerText = "GSEA Semester 3 AT — Learning Portfolio";
    };

    window.openPortfolioDrawer = function() {
      const activeTrack = 'aas';
      const targetUrl = `portfolio.html?track=${activeTrack}&_v=2.0.1`;

      const modalEl = document.getElementById('deck-portfolio-modal');
      const iframeEl = document.getElementById('portfolio-drawer-iframe');
      const noticeboardView = document.getElementById('deck-noticeboard-view');
      const cardView = document.getElementById('deck-card-view');

      if (!modalEl || !iframeEl) return;

      closeModalDrawer();
      window.syncPortfolioDrawerHeader(activeTrack);

      const loadedTrack = iframeEl.getAttribute('data-loaded-track');
      if (loadedTrack !== activeTrack || iframeEl.src === 'about:blank' || !iframeEl.src) {
        iframeEl.src = targetUrl;
        iframeEl.setAttribute('data-loaded-track', activeTrack);
      } else {
        try {
          if (iframeEl.contentWindow && typeof iframeEl.contentWindow.switchTrack === 'function') {
            iframeEl.contentWindow.switchTrack(activeTrack, false);
          }
        } catch (e) {}
      }

      if (noticeboardView) noticeboardView.classList.add('hidden');
      if (cardView) cardView.classList.add('hidden');
      modalEl.classList.remove('hidden');
      modalEl.classList.add('flex');
      const contentPanel = document.querySelector('.content-panel');
      if (contentPanel) contentPanel.scrollTop = 0;
    };

    window.closePortfolioDrawer = function() {
      const modalEl = document.getElementById('deck-portfolio-modal');
      if (!modalEl || modalEl.classList.contains('hidden')) return;

      modalEl.classList.add('hidden');
      modalEl.classList.remove('flex');
      const mod = modulesData[currentModuleIndex];
      const page = mod && mod.pages && mod.pages[currentIndex];
      const noticeboardView = document.getElementById('deck-noticeboard-view');
      const cardView = document.getElementById('deck-card-view');
      if (page && page.isNoticeboard) {
        if (noticeboardView) noticeboardView.classList.remove('hidden');
      } else {
        if (cardView) cardView.classList.remove('hidden');
      }
    };

    window.setDrawerTrack = function(trackKey) {
      if (trackKey !== 'aas') return; // Semester 3 is strictly AT (LV125E)
      window.syncPortfolioDrawerHeader('aas');
      const iframeEl = document.getElementById('portfolio-drawer-iframe');
      if (iframeEl && iframeEl.contentWindow && typeof iframeEl.contentWindow.switchTrack === 'function') {
        try {
          iframeEl.contentWindow.switchTrack('aas', true);
        } catch (e) {}
      }
    };

    window.syncPortfolioDrawerTrack = function() {
      const modalEl = document.getElementById('deck-portfolio-modal');
      const isOpen = modalEl && !modalEl.classList.contains('hidden');
      if (isOpen) {
        window.setDrawerTrack('aas');
      }
    };

    function switchModalTab(tabKey) {
      modalState.tab = tabKey;
      const tabBtns = document.querySelectorAll('.modal-tab-btn');
      tabBtns.forEach(btn => {
        if (btn.disabled) return;
        const isSelected = btn.getAttribute('data-tab') === tabKey;
        if (isSelected) {
          btn.classList.add('text-[#009FE3]', 'border-[#009FE3]', 'font-semibold');
          btn.classList.remove('text-slate-600', 'border-transparent', 'font-medium', 'hover:text-slate-900');
          if (btn.scrollIntoView) {
            btn.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'nearest' });
          }
        } else {
          btn.classList.remove('text-[#009FE3]', 'border-[#009FE3]', 'font-semibold');
          btn.classList.add('text-slate-600', 'border-transparent', 'font-medium', 'hover:text-slate-900');
        }
      });

      renderModalBody();
    }

    function getActiveModalCourseData() {
      const progKey = modalState.program || currentProgram || 'aas';
      const rootData = window.COURSE_DATA || {};
      const progData = rootData[progKey] || rootData.aas || rootData;
      return progData[modalState.modNum] || rootData[modalState.modNum] || {};
    }

    function renderModalBody() {
      const bodyEl = document.getElementById('modal-body');
      if (!bodyEl) return;
      const theme = modulesData[modalState.modNum - 1];
      const modCourse = getActiveModalCourseData();
      const sessionData = (modCourse.sessions && modCourse.sessions[modalState.sessionNum]) || {};

      if (modalState.tab === 'docs_hub') {
        renderDocumentationHubTab(theme);
      } else if (modalState.tab === 'student_guide') {
        renderStudentGuideTab(theme);
      } else if (modalState.tab === 'sem_obj_en') {
        renderSemesterObjectivesTab('en', theme);
      } else if (modalState.tab === 'sem_obj_fr') {
        renderSemesterObjectivesTab('fr', theme);
      } else if (modalState.tab === 'admin_groups') {
        renderAdminGroupsTab(theme);
      } else if (modalState.tab === 'admin_calendar') {
        renderAdminCalendarTab(theme);
      } else if (modalState.tab === 'admin_rota') {
        renderAdminRotaTab(theme);
      } else if (modalState.tab === 'admin_presentation') {
        modalState.tab = 'admin_groups';
        renderAdminGroupsTab(theme);
      } else if (modalState.tab === 'fe_guidelines') {
        renderFeGuidelinesTab(modalState.modNum, theme);
      } else if (modalState.tab === 'fe_objectives') {
        renderFeObjectivesTab(modalState.modNum, theme);
      } else if (modalState.tab === 'fe_criteria') {
        renderFeCriteriaTab(modalState.modNum, theme);
      } else if (modalState.tab === 'objectives') {
        const obj = sessionData.objectives || { items: [], summary: '' };
        bodyEl.innerHTML = `
          <div class="space-y-4">
            <div class="p-4 bg-white border border-slate-200 rounded-none">
              <span class="text-xs font-bold uppercase tracking-wider text-slate-500">Session Objectives Overview</span>
              <p class="text-xs sm:text-sm text-slate-700 leading-relaxed mt-1">${obj.summary || 'Key competencies targeted in this session.'}</p>
            </div>
            <div class="space-y-2.5">
              ${(obj.items || []).map(item => `
                <div class="flex items-start gap-3 p-3.5 bg-white border border-slate-200 rounded-none hover:border-slate-300 transition-all">
                  <span class="text-white text-xs font-bold px-2.5 py-1 rounded-none shrink-0" >${item.num}</span>
                  <div>
                    <h4 class="text-xs sm:text-sm font-bold text-slate-800">${item.title}</h4>
                    <p class="text-[11px] sm:text-xs text-slate-600 leading-relaxed mt-0.5">${item.description}</p>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        `;
      } else if (modalState.tab === 'plan') {
        const plan = sessionData.lessonPlan || { items: [], summary: '' };
        bodyEl.innerHTML = `
          <div class="space-y-4">
            <div class="p-4 bg-white border border-slate-200 rounded-none">
              <span class="text-xs font-bold uppercase tracking-wider text-slate-500">Session Outline &amp; Stages</span>
              <p class="text-xs sm:text-sm text-slate-700 leading-relaxed mt-1">${plan.summary || 'Pacing and breakdown across the 2-hour lesson.'}</p>
            </div>
            <div class="space-y-2.5">
              ${(plan.items || []).map((item, idx) => `
                <div class="grid grid-cols-[68px_1fr] items-center gap-3 p-3 bg-white border border-slate-200 rounded-none">
                  <span class="text-white text-xs font-bold py-1 rounded-none text-center shrink-0" >${item.part || item.step || ('Part ' + (idx + 1))}</span>
                  <div>
                    <div class="flex items-center gap-1.5">
                      <span class="text-xs font-bold" >${idx + 1}.</span>
                      <h4 class="text-xs sm:text-sm font-bold text-slate-800">${item.title}</h4>
                    </div>
                    <p class="text-[11px] sm:text-xs text-slate-600 leading-relaxed mt-0.5">${item.description}</p>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        `;
      } else if (modalState.tab === 'plan_obj') {
        renderLessonPlanObjectivesTab(sessionData, theme);
      } else if (modalState.tab === 'content') {
        renderLessonContentTab(sessionData, theme);
      } else if (modalState.tab === 'revision') {
        renderRevisionTab(sessionData, theme);
      } else if (modalState.tab === 'materials') {
        renderMaterialsTab(sessionData, theme);
      } else if (modalState.tab === 'criteria') {
        renderAssessmentCriteriaTab(theme);
      } else if (modalState.tab === 'slides') {
        renderPresentationSlideDeckTab(sessionData, theme);
      } else if (modalState.tab === 'ddrs') {
        renderDdrsTab(theme);
      }
    }

    function renderAssessmentCriteriaTab(theme) {
      const bodyEl = document.getElementById('modal-body');
      if (!bodyEl) return;
      const items = Object.values(CRITERIA_DATA || {});
      bodyEl.innerHTML = `
        <div class="space-y-5">
          <div class="bg-white border border-slate-200 border-t-2 border-t-[#009FE3] rounded-none px-3 py-4 sm:p-5 space-y-1">
            <span class="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#009FE3]">Continuous Assessment Criteria &bull; 10 Core Dimensions</span>
            <h3 class="text-lg sm:text-xl font-bold tracking-tight text-slate-900">How Your Spoken English Is Assessed</h3>
            <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">Click any criterion below to expand its plain-English definition, aviation context, and practical speaking strategy, or listen to the pronunciation.</p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            ${items.map((c, idx) => `
              <details class="group bg-white border border-slate-200 rounded-none overflow-hidden">
                <summary class="p-3.5 sm:p-4 cursor-pointer select-none flex items-center justify-between gap-3 hover:bg-slate-50 transition-colors list-none">
                  <div class="min-w-0">
                    <div class="flex items-center gap-2 flex-wrap">
                      <span class="font-mono text-[11px] font-semibold text-[#009FE3] tabular-nums">${String(idx + 1).padStart(2, '0')}</span>
                      <span class="text-sm font-bold uppercase tracking-wide text-slate-900">${c.word}</span>
                      <span class="font-mono text-xs text-slate-500">${c.ipa}</span>
                    </div>
                    <p class="text-[11px] text-slate-500 mt-0.5 truncate">${c.category}</p>
                  </div>
                  <div class="flex items-center gap-2 shrink-0">
                    <button type="button" onclick="event.preventDefault(); event.stopPropagation(); speakWord('${c.word}')" class="px-2 py-1 rounded-none text-[11px] font-mono font-semibold text-[#0284c7] bg-sky-50 hover:bg-sky-100 border border-sky-200 transition-colors cursor-pointer" title="Listen to pronunciation">
                      Listen
                    </button>
                    <svg class="w-4 h-4 text-slate-400 group-open:rotate-180 transition-transform" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7"/></svg>
                  </div>
                </summary>
                <div class="px-3.5 sm:px-4 pb-4 pt-3 border-t border-slate-100 bg-slate-50/50 space-y-2.5 text-xs text-slate-700 leading-relaxed">
                  <div>
                    <span class="font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-500 block mb-0.5">What It Means</span>
                    <p>${c.definition}</p>
                  </div>
                  <div>
                    <span class="font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-500 block mb-0.5">Aviation Context</span>
                    <p>${c.aviation}</p>
                  </div>
                  <div class="p-2.5 bg-sky-50 border border-sky-200 border-l-2 border-l-[#009FE3] rounded-none text-slate-800">
                    <span class="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#0284c7] block mb-0.5">Speaking Tip</span>
                    <p>${c.strategy}</p>
                  </div>
                </div>
              </details>
            `).join('')}
          </div>
        </div>
      `;
    }

    window.openVocabActivitiesModal = function() {
      const modalEl = document.getElementById('vocab-activities-modal');
      const backdropEl = document.getElementById('vocab-activities-backdrop');
      const cardEl = document.getElementById('vocab-activities-card');
      const bodyEl = document.getElementById('vocab-activities-body');
      if (!modalEl || !bodyEl) return;

      const games = [
        { title: "Taboo / Forbidden Words", mode: "Pairs or Teams • 8–10 mins", desc: "Explain a key aviation term to your partner without saying the word itself or its root." },
        { title: "30-Second Operational Pitch", mode: "Pairs • 5–8 mins", desc: "Pick 3 vocabulary words from the lesson and use all 3 naturally in a 30-second ramp or safety briefing." },
        { title: "Back-to-the-Board Hot Seat", mode: "Small Groups • 10 mins", desc: "One student faces away from the board while teammates give real-world clues to help them guess the term." },
        { title: "Pronunciation Stress Relay", mode: "Pairs • 5 mins", desc: "Read terms aloud using the IPA stress guide; your partner marks the stressed syllable and gives immediate feedback." },
        { title: "Sentence Upgrade Challenge", mode: "Pairs • 8 mins", desc: "Take a vague sentence ('There is a problem on the apron') and rebuild it using 2 precise lesson terms." },
        { title: "True or False Safety Claim", mode: "Groups of 3 • 8 mins", desc: "Create two true operational statements and one false one using lesson vocabulary; classmates spot the false claim." },
        { title: "Radio Readback Drill", mode: "Pairs • 6 mins", desc: "Dictate a short operational instruction containing 2 target terms; your partner reads it back accurately from memory." },
        { title: "Category Sort & Justify", mode: "Pairs • 6 mins", desc: "Group the lesson's 10 terms into Urgent Safety, Routine Ops, or Regulatory Compliance and defend your choices." },
        { title: "Picture / Diagram Callout", mode: "Pairs • 8 mins", desc: "Point to a zone on the session diagram or photo and describe what is happening using at least 4 target terms." },
        { title: "2-Minute Vocabulary Chain", mode: "Circle / Group • 5 mins", desc: "Each speaker adds one sentence to a shared incident story, weaving in the next vocabulary item on the list." }
      ];

      bodyEl.innerHTML = games.map((g, i) => `
        <div class="p-3 bg-white border border-slate-200 rounded-none flex items-start gap-3">
          <span class="font-mono text-xs font-semibold text-[#009FE3] shrink-0 mt-0.5">${String(i + 1).padStart(2, '0')}</span>
          <div class="min-w-0">
            <div class="flex flex-wrap items-center gap-2">
              <h4 class="text-xs sm:text-sm font-bold text-slate-900">${g.title}</h4>
              <span class="font-mono text-[10px] px-1.5 py-0.5 bg-sky-50 border border-sky-200 text-[#0284c7]">${g.mode}</span>
            </div>
            <p class="text-xs text-slate-600 mt-1 leading-relaxed">${g.desc}</p>
          </div>
        </div>
      `).join('');

      modalEl.classList.remove('hidden');
      void modalEl.offsetWidth;
      if (backdropEl) {
        backdropEl.classList.remove('opacity-0');
        backdropEl.classList.add('opacity-100');
      }
      if (cardEl) {
        cardEl.classList.remove('opacity-0');
        cardEl.classList.add('opacity-100');
      }
    };

    window.closeVocabActivitiesModal = function() {
      const modalEl = document.getElementById('vocab-activities-modal');
      const backdropEl = document.getElementById('vocab-activities-backdrop');
      const cardEl = document.getElementById('vocab-activities-card');
      if (!modalEl || modalEl.classList.contains('hidden')) return;
      if (backdropEl) {
        backdropEl.classList.remove('opacity-100');
        backdropEl.classList.add('opacity-0');
      }
      if (cardEl) {
        cardEl.classList.remove('opacity-100');
        cardEl.classList.add('opacity-0');
      }
      setTimeout(() => modalEl.classList.add('hidden'), 180);
    };

    function renderLessonPlanObjectivesTab(sessionData, theme) {
      const bodyEl = document.getElementById('modal-body');
      if (!bodyEl) return;
      const obj = sessionData.objectives || { items: [], summary: '' };
      const plan = sessionData.lessonPlan || { items: [], summary: '' };

      bodyEl.innerHTML = `
        <div class="space-y-6">
          <!-- Session Header / Summary Card -->
          <div class="p-4 sm:p-5 bg-white border border-slate-200 rounded-none">
            <div class="flex items-center justify-between gap-3 mb-2">
              <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-none text-[11px] font-bold text-white uppercase tracking-wider" >
                2-Hour Session Plan &amp; Learning Targets
              </span>
              <button onclick="switchModalTab('content')" class="inline-flex items-center gap-1.5 px-3 py-1 rounded-none text-xs font-bold text-white transition-all cursor-pointer" >
                <span>View Lesson Content</span>
                <span aria-hidden="true">&rarr;</span>
              </button>
            </div>
            <h3 class="text-base sm:text-lg font-bold text-slate-800">${obj.title || 'Ground Operations & Turnaround'}</h3>
            <p class="text-xs sm:text-sm text-slate-600 leading-relaxed mt-1.5">${obj.summary || ''}</p>
          </div>

          <!-- Competencies & Language Objectives -->
          <div class="space-y-3">
            <div class="flex items-center gap-2 border-b border-slate-200 pb-2">
              <div class="w-2 h-4 rounded-xs" ></div>
              <h4 class="text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-700">Target Competencies &amp; Language Focus</h4>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
              ${(obj.items || []).map(item => `
                <div class="flex items-start gap-3 p-3.5 bg-white border border-slate-200 rounded-none hover:border-slate-300 transition-all">
                  <span class="text-white text-xs font-bold px-2.5 py-1 rounded-none shrink-0" >${item.num}</span>
                  <div>
                    <h5 class="text-xs sm:text-sm font-bold text-slate-800">${item.title}</h5>
                    <p class="text-[11px] sm:text-xs text-slate-600 leading-relaxed mt-1">${item.description}</p>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>

          <!-- 2-Hour Pacing Timeline -->
          <div class="space-y-3">
            <div class="flex items-center gap-2 border-b border-slate-200 pb-2">
              <div class="w-2 h-4 rounded-xs" ></div>
              <h4 class="text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-700">Session Progression &amp; Learning Steps</h4>
            </div>
            <div class="space-y-2.5">
              ${(plan.items || []).map((item, idx) => `
                <div class="grid grid-cols-[68px_1fr] items-center gap-3 p-3.5 bg-white border border-slate-200 rounded-none">
                  <span class="text-white text-xs font-bold py-1.5 rounded-none text-center shrink-0" >${item.part || item.step || ('Part ' + (idx + 1))}</span>
                  <div>
                    <div class="flex items-center gap-1.5">
                      <span class="text-xs font-bold" >${idx + 1}.</span>
                      <h5 class="text-xs sm:text-sm font-bold text-slate-800">${item.title}</h5>
                    </div>
                    <p class="text-[11px] sm:text-xs text-slate-600 leading-relaxed mt-1">${item.description}</p>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>

          <!-- Bottom Action Switcher -->
          <div class="p-4 bg-slate-100 rounded-none border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div>
              <p class="text-xs font-bold text-slate-700">Ready to proceed to classroom activities?</p>
              <p class="text-[11px] text-slate-500">${modalState.sessionNum === 1 ? 'Access the aviation news warm-up, speed-dating survey, modals practice, and EU261 role-play.' : (modalState.sessionNum === 2 ? 'Access the terminal flow map, spatial prepositions practice, apron access role-play, and guidance workshop.' : (modalState.sessionNum >= 4 ? 'Access the aviation roles overview, roles & responsibilities practice, day-in-the-life simulations, and career dilemma debate.' : 'Access the interactive vehicle cards, turnaround clock, and role-play simulations.'))}</p>
            </div>
            <button onclick="switchModalTab('content')" class="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2 rounded-none text-xs font-bold text-white transition-all cursor-pointer" >
              <span>Open Lesson Content</span>
              <span aria-hidden="true">&rarr;</span>
            </button>
          </div>
        </div>
      `;
    }


    // Lightbox modal for full-resolution ramp photo inspection
    window.openImageLightbox = function(src, title) {
      let modal = document.getElementById('gsea-image-lightbox-modal');
      if (!modal) {
        modal = document.createElement('div');
        modal.id = 'gsea-image-lightbox-modal';
        modal.className = 'fixed inset-0 z-[200] bg-slate-950/90  flex flex-col items-center justify-center p-4 transition-opacity';
        modal.onclick = function(e) {
          if (e.target === modal) modal.classList.add('hidden');
        };
        document.body.appendChild(modal);
      }
      modal.innerHTML = `
        <div class="relative max-w-4xl max-h-[92vh] bg-slate-800 border border-slate-700 rounded-none overflow-hidden flex flex-col w-full" onclick="event.stopPropagation()">
          <div class="flex items-center justify-between px-4 py-2.5 bg-slate-950 border-b border-slate-800 text-white text-xs font-bold">
            <span class="truncate">${title || 'Ramp Photo Exhibit'}</span>
            <button type="button" onclick="document.getElementById('gsea-image-lightbox-modal').classList.add('hidden')" class="px-2 py-0.5 rounded-none hover:bg-slate-800 text-slate-400 hover:text-white cursor-pointer transition-colors text-base font-bold">&times;</button>
          </div>
          <div class="p-2 sm:p-3 overflow-auto flex items-center justify-center bg-black/60">
            <img src="${src}" alt="${title || 'Exhibit'}" class="max-w-full max-h-[76vh] object-contain rounded-none">
          </div>
        </div>
      `;
      modal.classList.remove('hidden');
    };

    // In-Deck Full-Text Article Reader Modal (100% Offline & 0% 404s)
    window.closeArticleReader = function() {
      const modal = document.getElementById("gsea-article-reader-modal");
      if (modal) modal.classList.add("hidden");
      document.body.style.overflow = "";
    };

    window.openArticleReader = function(sessionNum, articleIndex) {
      let modal = document.getElementById("gsea-article-reader-modal");
      if (!modal) {
        modal = document.createElement("div");
        modal.id = "gsea-article-reader-modal";
        modal.className = "fixed inset-0 z-[200] bg-slate-950/85  flex items-center justify-center p-3 sm:p-4 overflow-y-auto";
        modal.onclick = function(e) {
          if (e.target === modal) window.closeArticleReader();
        };
        document.body.appendChild(modal);
      }

      const rootData = window.COURSE_DATA || {};
      const progKey = window.currentProgram || "aas";
      const progData = rootData[progKey] || rootData["1"] || rootData.aas || {};
      const modCourse = progData["1"] || rootData["1"] || {};
      const sessionData = (modCourse.sessions && modCourse.sessions[sessionNum]) || {};
      const articles = (sessionData.materials && sessionData.materials.articles) || [];
      const a = articles[articleIndex] || {};

      const topic = a.topic || "Case Study";
      const sourceTag = a.sourceTag || "Technical Briefing";
      const heading = a.heading || a.title || "Aviation Safety Article";
      const snippet = a.snippet || a.summary || "";
      const readTime = a.readTime || "5 min read";
      const url = a.url || "https://www.easa.europa.eu";

      let bodyParagraphsHTML = "";
      if (Array.isArray(a.content)) {
        bodyParagraphsHTML = a.content.map(p => `<p class="text-xs sm:text-[13.5px] text-slate-700 leading-relaxed mb-3.5">${p}</p>`).join("");
      } else if (typeof a.content === "string" && a.content.trim()) {
        bodyParagraphsHTML = a.content.split("\n\n").map(p => `<p class="text-xs sm:text-[13.5px] text-slate-700 leading-relaxed mb-3.5">${p}</p>`).join("");
      } else {
        bodyParagraphsHTML = `<p class="text-xs sm:text-[13.5px] text-slate-700 leading-relaxed mb-3.5">${snippet}</p>`;
      }

      let takeawaysHTML = "";
      if (a.takeaways && a.takeaways.length > 0) {
        takeawaysHTML = `
          <div class="v2-card-accent p-3.5 text-slate-900 space-y-1.5 my-4">
            <span class="text-[10px] font-bold font-mono uppercase tracking-wider text-sky-400">KEY OPERATIONAL TAKEAWAYS</span>
            <ul class="space-y-1 text-xs text-slate-200">
              ${a.takeaways.map(t => `<li class="flex items-start gap-1.5"><span class="text-sky-400 font-bold">&bull;</span><span>${t}</span></li>`).join("")}
            </ul>
          </div>
        `;
      }

      let vocabHTML = "";
      if (a.vocab && a.vocab.length > 0) {
        vocabHTML = `
          <div class="p-3 bg-sky-50 border border-sky-200 rounded-none space-y-1.5 my-4">
            <span class="text-[10px] font-bold uppercase tracking-wider text-[#0284c7]">Spoken Technical Vocabulary in Context</span>
            <div class="flex flex-wrap gap-1.5">
              ${a.vocab.map(v => `<span class="px-2 py-0.5 rounded-none bg-white border border-sky-200 text-[#0284c7] font-bold text-[11px]">${v}</span>`).join("")}
            </div>
          </div>
        `;
      }

      modal.innerHTML = `
        <div class="relative w-full max-w-2xl max-h-[92vh] bg-white border border-slate-300 rounded-none overflow-hidden flex flex-col my-auto" onclick="event.stopPropagation()">
          
          <!-- Top Header Bar -->
          <div class="px-4 py-3 bg-slate-800 border-b border-slate-800 text-white flex items-center justify-between gap-3 shrink-0">
            <div class="flex items-center gap-2 min-w-0">
              <span class="px-2 py-0.5 rounded-none text-[10px] font-bold uppercase tracking-wider bg-sky-500 text-white shrink-0">${topic}</span>
              <span class="text-[11px] font-semibold text-slate-300 truncate">${sourceTag}</span>
              <span class="text-slate-500 text-xs">&bull;</span>
              <span class="text-[11px] font-medium text-slate-400 shrink-0">${readTime}</span>
            </div>
            <button type="button" onclick="window.closeArticleReader()" class="p-1.5 rounded-none text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer shrink-0 text-base font-bold" title="Close reader">&times;</button>
          </div>

          <!-- Scrollable Body Content -->
          <div class="p-4 sm:p-6 overflow-y-auto space-y-3">
            <h2 class="text-base sm:text-xl font-bold text-slate-900 leading-snug">${heading}</h2>
            
            ${snippet ? `
              <div class="p-3 rounded-none bg-slate-50 text-slate-600 text-xs sm:text-[13px] italic leading-relaxed">
                ${snippet}
              </div>
            ` : ""}

            <div class="pt-2">
              ${bodyParagraphsHTML}
            </div>

            ${takeawaysHTML}
            ${vocabHTML}
          </div>

          <!-- Bottom Footer Action Bar -->
          <div class="px-4 py-3 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 shrink-0">
            <a href="${url}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-slate-900 underline transition-colors">
              <span>View Official Regulatory Source ↗</span>
            </a>
            <button type="button" onclick="window.closeArticleReader()" class="px-4 py-1.5 rounded-none text-xs font-bold text-white bg-slate-800 hover:bg-black transition-all cursor-pointer">
              Close Reader
            </button>
          </div>

        </div>
      `;

      modal.classList.remove("hidden");
      document.body.style.overflow = "hidden";
    };

    // Corrective Action Plan (CAP) Tab Switcher (Session 6)
    window.switchCapTab = function(tabId) {
      const btns = document.querySelectorAll(".cap-tab-btn");
      btns.forEach(b => {
        if (b.getAttribute("data-cap-tab") === tabId) {
          b.classList.add("border-sky-200", "text-[#0284c7]", "bg-sky-50/50");
          b.classList.remove("border-transparent", "text-slate-500");
        } else {
          b.classList.remove("border-sky-200", "text-[#0284c7]", "bg-sky-50/50");
          b.classList.add("border-transparent", "text-slate-500");
        }
      });
      const panes = document.querySelectorAll(".cap-pane");
      panes.forEach(p => {
        if (p.id === "cap-pane-" + tabId) {
          p.classList.remove("hidden");
        } else {
          p.classList.add("hidden");
        }
      });
    };

    // Field Inspection Exhibits Tab Switcher (Session 4)
    window.switchExhibitTab = function(tabId) {
      const btns = document.querySelectorAll(".exhibit-tab-btn");
      btns.forEach(b => {
        if (b.getAttribute("data-exhibit-tab") === tabId) {
          b.classList.add("border-sky-200", "text-[#0284c7]", "bg-sky-50/50");
          b.classList.remove("border-transparent", "text-slate-500");
        } else {
          b.classList.remove("border-sky-200", "text-[#0284c7]", "bg-sky-50/50");
          b.classList.add("border-transparent", "text-slate-500");
        }
      });
      const panes = document.querySelectorAll(".exhibit-pane");
      panes.forEach(p => {
        if (tabId === "all" || p.id === "exhibit-pane-" + tabId) {
          p.classList.remove("hidden");
        } else {
          p.classList.add("hidden");
        }
      });
    };

    // Multi-Source Dossier Tab Switcher (Session 5)
    window.switchDossierTab = function(tabId) {
      const btns = document.querySelectorAll(".dossier-tab-btn");
      btns.forEach(b => {
        if (b.getAttribute("data-dossier-tab") === tabId) {
          b.classList.add("border-sky-600", "text-sky-700", "bg-sky-50/50");
          b.classList.remove("border-transparent", "text-slate-500");
        } else {
          b.classList.remove("border-sky-600", "text-sky-700", "bg-sky-50/50");
          b.classList.add("border-transparent", "text-slate-500");
        }
      });
      const panes = document.querySelectorAll(".dossier-pane, [id^='dossier-tab-pane-'], [id^='dossier-pane-']");
      panes.forEach(p => {
        if (p.id === "dossier-pane-" + tabId || p.id === "dossier-tab-pane-" + tabId) {
          p.classList.remove("hidden");
        } else {
          p.classList.add("hidden");
        }
      });
    };

    // Global Print and Diagnostic Utility Handlers
    window.printLessonContent = function() {
      window.print();
    };

    window.toggleDiagnosticAnswer = function(id) {
      const el = document.getElementById(`diagnostic-ans-${id}`);
      const btn = document.getElementById(`diagnostic-btn-${id}`);
      if (!el || !btn) return;
      const isHidden = el.classList.contains('hidden');
      if (isHidden) {
        el.classList.remove('hidden');
        btn.innerHTML = '<span>Hide Answer</span> &larr;';
      } else {
        el.classList.add('hidden');
        btn.innerHTML = '<span>Reveal Answer</span> &rarr;';
      }
    };

    // --- Active Session & Calendar Synchronizer (Semester 3 Noticeboard) ---
    function getActiveNoticeboardSession() {
      const now = new Date();
      const sessionSchedule = [
        {
          modIdx: 0,
          cardIdx: 1,
          sessionNum: 1,
          week: 47,
          start: new Date('2026-11-16T00:00:00'),
          title: "Session 1 — EASA Rules & Modal Precision",
          desc: "European aerodrome regulatory framework (EASA CS-ADR-DSN), distinguishing mandatory rules from guidance, and the Obstacle Clarification role-play."
        },
        {
          modIdx: 0,
          cardIdx: 2,
          sessionNum: 2,
          week: (typeof COHORT_CONFIG !== 'undefined' ? COHORT_CONFIG.calendarWeek : 51),
          start: new Date('2026-11-23T00:00:00'),
          title: "Session 2 — Safety Alerts & Ramp Briefings",
          desc: "EASA Safety Information Bulletin (SIB 2024-09) on ramp collisions, speed limits, vehicle telematics, and 90-second spoken ramp briefings."
        },
        {
          modIdx: 0,
          cardIdx: 3,
          sessionNum: 3,
          week: 49,
          start: new Date('2026-11-30T00:00:00'),
          title: "Session 3 — Special Requests & Runway Safety Cases",
          desc: "Authentic runway safety cases, Article 71 urgent exemptions, conditional phrasing ('provided that', 'in lieu of'), and pilot runway briefings."
        },
        {
          modIdx: 0,
          cardIdx: 4,
          sessionNum: 4,
          week: 50,
          start: new Date('2026-12-07T00:00:00'),
          title: "Session 4 — Navigating AMC & GM for Operational Problem-Solving & Real-World Incident Case Studies",
          desc: "3-step EASA PDF search (IR → AMC → GM) for Ops Desk crises and four real-world incident case studies (Air Canada 759, Tenerife, NATS UK, Asiana 214)."
        },
        {
          modIdx: 0,
          cardIdx: 5,
          sessionNum: 5,
          week: (typeof COHORT_CONFIG !== 'undefined' ? COHORT_CONFIG.calendarWeek : 51),
          start: new Date('2026-12-14T00:00:00'),
          title: "Session 5 — Analyzing Regulatory Changes (EASA NPAs) & Real-World Rulemaking Case Studies",
          desc: "NPA Track-Diff analysis (ATM/ANS.OR.A.045 & ATCO.D.055), 60-second CRT counter-proposals, and four real-world rulemaking case studies."
        },
        {
          modIdx: 0,
          cardIdx: 6,
          sessionNum: 6,
          week: 1,
          start: new Date('2027-01-04T00:00:00'),
          title: "Session 6 — Capstone Simulation — Operational Incident & Executive Briefing",
          desc: "08:15 UTC multi-PDF crisis simulation, assessed 3-minute executive briefing, DSAC CAP memo, and 6-round cross-module speed-lookup relay."
        },
        {
          modIdx: 0,
          cardIdx: 7,
          sessionNum: 7,
          week: 2,
          start: new Date('2027-01-11T00:00:00'),
          title: "Session 7 — FORMATIVE EVALUATION 1 (FE1): EASA Regulatory Extract & Class Activity Evaluation",
          desc: "Student teams deliver 30-minute interactive technical workshops based on authentic EASA documentation extracts.",
          isFe: true
        },
        {
          modIdx: 1,
          cardIdx: 1,
          sessionNum: 1,
          week: 3,
          start: new Date('2027-01-18T00:00:00'),
          title: "Session 1 — Introduction to the MTF ICAO Level Test",
          desc: "Overview of the MTF test format, scoring criteria against ICAO holistic descriptors, and diagnostic evaluation."
        },
        {
          modIdx: 1,
          cardIdx: 2,
          sessionNum: 2,
          week: 4,
          start: new Date('2027-01-25T00:00:00'),
          title: "Session 2 — The MTF Picture Exercise & Spoken Description Practice",
          desc: "Aviation imagery analysis, structured 2-minute spoken descriptions, spatial prepositions, and operational deduction."
        },
        {
          modIdx: 1,
          cardIdx: 3,
          sessionNum: 3,
          week: 5,
          start: new Date('2027-02-01T00:00:00'),
          title: "Session 3 — The MTF Listening Section & Audio Comprehension Practice",
          desc: "Authentic radiotelephony & non-routine airside transmissions, note-taking strategies, and comprehension drills."
        },
        {
          modIdx: 1,
          cardIdx: 4,
          sessionNum: 4,
          week: 7,
          start: new Date('2027-02-15T00:00:00'),
          title: "Session 4 — The MTF Text Exercise & Technical Summary Practice",
          desc: "Rapid extraction of technical aeronautical articles, concise oral summarization, and examiner follow-up Q&A."
        },
        {
          modIdx: 1,
          cardIdx: 5,
          sessionNum: 5,
          week: 8,
          start: new Date('2027-02-22T00:00:00'),
          title: "Session 5 — MTF Practice Test (Part 1 - Individual 30-Min Oral Trials)",
          desc: "Individual 30-minute mock trials under authentic test conditions with targeted feedback from your teacher (Week 1 of 2)."
        },
        {
          modIdx: 1,
          cardIdx: 6,
          sessionNum: 6,
          week: 9,
          start: new Date('2027-03-01T00:00:00'),
          title: "Session 6 — MTF Practice Test (Part 2 - Individual 30-Min Oral Trials)",
          desc: "Individual 30-minute mock trials under authentic test conditions with targeted feedback from your teacher (Week 2 of 2)."
        },
        {
          modIdx: 1,
          cardIdx: 7,
          sessionNum: 7,
          week: 10,
          start: new Date('2027-03-08T00:00:00'),
          title: "Session 7 — MTF Comprehensive Revision & Error Analysis",
          desc: "Systematic review of mock test error trends, fluency repair strategies, and technical vocabulary consolidation."
        },
        {
          modIdx: 1,
          cardIdx: 8,
          sessionNum: 8,
          week: 11,
          start: new Date('2027-03-15T00:00:00'),
          title: "Session 8 — MTF Final Revision & Test Readiness",
          desc: "Final speed-speaking warm-ups, confidence drills, exam-day logistics, and preparation for the official DSAC examination."
        }
      ];

      let current = sessionSchedule[2]; // Default to Session 3 (W49)
      for (let i = 0; i < sessionSchedule.length; i++) {
        const item = sessionSchedule[i];
        const next = sessionSchedule[i + 1];
        if (now >= item.start && (!next || now < next.start)) {
          current = item;
          break;
        }
      }
      if (now < sessionSchedule[0].start) {
        current = sessionSchedule[0];
      }

      return {
        modIdx: current.modIdx,
        cardIdx: current.cardIdx,
        sessionNum: current.sessionNum,
        weekNum: current.week,
        sessionName: current.title,
        sessionDesc: current.desc,
        isFe: !!current.isFe,
        feWeek: 2
      };
    }

    // --- Weekly Recommended Listening & e-Campus Homework Data (Semester 3 Noticeboard) ---
    const S3_WEEKLY_LISTENING_CONFIG = {
      week: (typeof COHORT_CONFIG !== 'undefined' ? COHORT_CONFIG.calendarWeek : 51),
      title: "NATION-WIDE GROUND STOP Across The U.S. | Outage Nationally?",
      channel: "VASAviation",
      duration: "12 min",
      videoId: "UMjXqEvhifQ",
      startTime: 6,
      watchUrl: "https://www.youtube.com/watch?v=UMjXqEvhifQ&t=6s",
      embedUrl: "https://www.youtube-nocookie.com/embed/UMjXqEvhifQ?start=6",
      summary: "Authentic air traffic control recordings and ground communications during national airspace disruption. Practice listening to controller instructions, ground delays, and pilot readbacks under high-workload conditions.",
      currentHomework: "PLT 1 & PLT 2",
      moodleUrl: "https://e-campus.enac.fr/moodle/course/view.php?id=175"
    };

    const S3_HOMEWORK_SCHEDULE = [
      { series: "PLT", week: "Week 48", date: "Fri 27 Nov", tasks: "PLT 1 & PLT 2", topic: "Ramp Safety & Telematics Rules", isCurrent: true },
      { series: "PLT", week: "Week 49", date: "Fri 04 Dec", tasks: "PLT 3 & PLT 4", topic: "Special Requests & Runway Safety Cases", isCurrent: false },
      { series: "PLT", week: "Week 50", date: "Fri 11 Dec", tasks: "PLT 5 & PLT 6", topic: "AMC/GM Problem-Solving & Incident Case Studies", isCurrent: false },
      { series: "PLT", week: "Week 51", date: "Fri 18 Dec", tasks: "PLT 7 & PLT 8", topic: "EASA NPAs & Real-World Rulemaking Case Studies", isCurrent: false },
      { isHoliday: true, text: "Weeks 52 & 53 — Christmas & Winter Vacation (No Assignments)" },
      { series: "TLT", week: "Week 01", date: "Fri 08 Jan", tasks: "TLT 1 & TLT 2", topic: "Capstone Simulation & Executive Briefing", isCurrent: false },
      { series: "TLT", week: "Week 02", date: "Fri 15 Jan", tasks: "TLT 3 & TLT 4", topic: "FE1 Oral Team Teaching Preparation", isCurrent: false },
      { series: "TLT", week: "Week 03", date: "Fri 22 Jan", tasks: "TLT 5 & TLT 6", topic: "Introduction to MTF ICAO Level Test", isCurrent: false },
      { series: "ELT", week: "Week 04", date: "Fri 29 Jan", tasks: "ELT 1 & ELT 2", topic: "MTF Picture Exercise & Description", isCurrent: false },
      { series: "ELT", week: "Week 05", date: "Fri 05 Feb", tasks: "ELT 3 & ELT 4", topic: "MTF Audio Comprehension Practice", isCurrent: false },
      { isHoliday: true, text: "Week 06 — Mid-Semester Break (No Assignments)" },
      { series: "ELT", week: "Week 07", date: "Fri 19 Feb", tasks: "ELT 5 & ELT 6", topic: "MTF Text Exercise & Technical Summary", isCurrent: false },
      { series: "ELT", week: "Week 08", date: "Fri 26 Feb", tasks: "ELT 7 & ELT 8", topic: "MTF Practice Test (Part 1 - Mock Trials)", isCurrent: false },
      { series: "ALT", week: "Week 09", date: "Fri 05 Mar", tasks: "ALT 1 & ALT 2", topic: "MTF Practice Test (Part 2 - Mock Trials)", isCurrent: false },
      { series: "ALT", week: "Week 10", date: "Fri 12 Mar", tasks: "ALT 3 & ALT 4", topic: "MTF Comprehensive Revision & Errors", isCurrent: false },
      { series: "ALT", week: "Week 11", date: "Fri 19 Mar", tasks: "ALT 5 & ALT 6", topic: "MTF Final Revision & Exam Preparation", isCurrent: false },
      { series: "ALT", week: "Week 12", date: "Fri 26 Mar", tasks: "ALT 7 & ALT 8", topic: "Post-Exam Consolidation & Self-Study Wrap-up", isCurrent: false }
    ];

    function renderRefactoredNoticeboardPreview(noticeboardEl) {
      const activeInfo = getActiveNoticeboardSession();
      const activeModIdx = activeInfo.modIdx;
      const activeCardIdx = activeInfo.cardIdx;
      const isMod2 = currentModuleIndex === 1;
      const heroImage = isMod2 ? "images/noticeboard_banner_m2.jpg" : "images/noticeboard_banner.jpg";
      const promoCode = (typeof ADMIN_PROMO_CONFIG !== 'undefined' && ADMIN_PROMO_CONFIG.promoName) ? ADMIN_PROMO_CONFIG.promoName : 'GSEA26A';

      noticeboardEl.innerHTML = `
        <!-- 1. Arrival Banner (Matches Current Banner Depth & Style) -->
        <section class="relative overflow-hidden rounded-none border border-slate-200 bg-[#0f172a]">
          <div class="relative w-full min-h-[176px] sm:h-48 md:h-52 flex flex-col justify-between">
            <img src="${heroImage}" alt="Semester 3 Noticeboard" class="absolute inset-0 w-full h-full object-cover object-center select-none" />
            <div class="absolute inset-0 z-10" style="background: linear-gradient(to right, rgba(15, 23, 42, 0.82) 0%, rgba(15, 23, 42, 0.45) 55%, transparent 100%);"></div>

            <div class="relative z-20 flex justify-end p-3 sm:p-4">
              <span class="font-mono text-[11px] font-semibold tracking-widest text-slate-200 bg-[#0f172a]/75 border border-white/15 px-2 py-0.5 rounded-none select-none">${promoCode}</span>
            </div>

            <div class="relative z-20 px-4 pb-3.5 sm:px-5 sm:pb-4">
              <div class="w-full h-px bg-white/25 mb-2.5" aria-hidden="true"></div>
              <span class="text-[10.5px] sm:text-[11px] font-mono font-semibold text-[#38bdf8] uppercase tracking-wider block">
                TECHNICAL ENGLISH (LV125E) &bull; SEMESTER 3 NOTICEBOARD
              </span>
              <h1 class="text-lg sm:text-xl font-bold text-white leading-tight tracking-tight mt-0.5">
                Student Noticeboard
              </h1>
              <div class="mt-1.5 inline-flex flex-wrap items-center gap-x-2 gap-y-1 bg-[#0f172a]/80 border border-white/15 px-2.5 py-1 text-[10.5px] font-mono font-semibold text-slate-100 uppercase tracking-wider">
                <span class="text-[#38bdf8]">WEEK 51</span>
                <span class="text-slate-500">&bull;</span>
                <span>MODULE 1</span>
                <span class="text-slate-500">&bull;</span>
                <span class="text-white">NEXT SESSION: FRI 13:15</span>
              </div>
            </div>
          </div>
        </section>

        <!-- 2. Zone 1 — Happening Now (Action Strip) -->
        <section class="space-y-2">
          <div class="flex items-center justify-between px-0.5">
            <h2 class="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-600">Happening Now</h2>
            <span class="text-[10.5px] font-mono text-slate-400">Active Focus &amp; Deadlines</span>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-12 gap-3">
            <div class="lg:col-span-7 rounded-none border border-slate-200 border-l-4 border-l-[#009FE3] bg-white p-4 flex flex-col justify-between gap-3">
              <div>
                <div class="flex items-center gap-2">
                  <span class="inline-flex items-center px-2 py-0.5 rounded-none text-[10px] font-semibold uppercase tracking-wider bg-sky-50 text-[#0284c7] border border-sky-200 font-mono">ACTIVE LESSON</span>
                  <span class="text-[11px] font-mono text-slate-500">Week 51 &bull; Module 1</span>
                </div>
                <h3 class="text-base sm:text-lg font-bold text-[#0f172a] leading-snug mt-2">
                  Session 5: Analyzing Regulatory Changes (EASA NPAs)
                </h3>
                <p class="text-xs sm:text-[13px] text-slate-600 leading-relaxed mt-1">
                  Examine how Notices of Proposed Amendment (NPAs) modify Part-ADR rules, distinguish mandatory from advisory language, and prepare concise operational briefings.
                </p>
              </div>
              <div class="flex flex-wrap items-center gap-2.5 pt-2 border-t border-slate-100">
                <button type="button" onclick="switchModule(${activeModIdx}, ${activeCardIdx})" class="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-none bg-[#009FE3] hover:bg-[#0284c7] text-white text-xs font-semibold transition-colors cursor-pointer">
                  <span>Open Session 5 Lesson</span>
                  <span aria-hidden="true">&rarr;</span>
                </button>
                <button type="button" onclick="openModalDrawer('admin_calendar', 1, 8)" class="inline-flex items-center justify-center px-3 py-2 rounded-none border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-semibold transition-colors cursor-pointer">
                  Weekly Calendar
                </button>
              </div>
            </div>

            <div class="lg:col-span-5 rounded-none border border-slate-200 bg-white p-4 flex flex-col justify-between gap-2.5">
              <div>
                <div class="text-[10.5px] font-mono font-bold uppercase tracking-wider text-slate-500 pb-2 border-b border-slate-100">
                  This Week&rsquo;s Tasks &amp; Milestones
                </div>
                <ul class="divide-y divide-slate-100 text-xs mt-1">
                  <li class="py-2 flex items-start justify-between gap-2">
                    <span class="font-semibold text-slate-800">e-Campus</span>
                    <span class="text-slate-600 text-right">PLT 1 &amp; PLT 2</span>
                  </li>
                  <li class="py-2 flex items-start justify-between gap-2">
                    <span class="font-semibold text-slate-800">Portfolio</span>
                    <span class="text-slate-600 text-right">+3 technical terms &amp; 1 reflection line</span>
                  </li>
                  <li class="py-2 flex items-start justify-between gap-2">
                    <span class="font-semibold text-slate-800">Upcoming FE1</span>
                    <span class="font-mono text-[11px] font-semibold text-[#0284c7] text-right">Fri 15 Jan</span>
                  </li>
                  <li class="pt-2 flex items-start justify-between gap-2">
                    <span class="font-semibold text-slate-800">MTF Exam</span>
                    <span class="font-mono text-[11px] font-semibold text-slate-600 text-right">Week 12 (ICAO L4+)</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <!-- 3. Zone 2 — Study Tips & Method -->
        <section class="bg-slate-50 border border-slate-200 p-4 space-y-2.5">
          <div class="flex items-center justify-between">
            <h2 class="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-600">Study Tips &amp; Method</h2>
            <span class="text-[10.5px] font-mono text-slate-400">3 Core Habits</span>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div class="bg-white/80 border border-slate-200/80 p-3.5 rounded-none">
              <div class="text-[10px] font-mono font-bold uppercase tracking-wider text-[#0284c7]">01 &bull; Precision</div>
              <h3 class="text-xs sm:text-[13px] font-bold text-slate-900 mt-1">Modal Precision</h3>
              <p class="text-xs text-slate-600 leading-relaxed mt-1">
                <span class="font-semibold text-slate-800">&ldquo;shall / must&rdquo;</span> = mandatory compliance vs. <span class="font-semibold text-slate-800">&ldquo;should / may&rdquo;</span> = advisory or optional guidance.
              </p>
            </div>

            <div class="bg-white/80 border border-slate-200/80 p-3.5 rounded-none">
              <div class="text-[10px] font-mono font-bold uppercase tracking-wider text-[#0284c7]">02 &bull; Speaking</div>
              <h3 class="text-xs sm:text-[13px] font-bold text-slate-900 mt-1">Active Spoken English</h3>
              <p class="text-xs text-slate-600 leading-relaxed mt-1">
                Convert passive regulatory prose into clear, direct spoken instructions for operational briefings.
              </p>
            </div>

            <div class="bg-white/80 border border-slate-200/80 p-3.5 rounded-none">
              <div class="text-[10px] font-mono font-bold uppercase tracking-wider text-[#0284c7]">03 &bull; Retention</div>
              <h3 class="text-xs sm:text-[13px] font-bold text-slate-900 mt-1">Portfolio Habit</h3>
              <p class="text-xs text-slate-600 leading-relaxed mt-1">
                Log 3 new technical terms and 1 reflection line right after Friday class while concepts are fresh.
              </p>
            </div>
          </div>
        </section>

        <!-- 4. Zone 3 — Aviation Pulse (Current Events + Media) -->
        <section class="space-y-2.5">
          <div class="flex items-center justify-between px-0.5">
            <h2 class="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-600">Aviation Pulse &bull; Current Events &amp; Media</h2>
            <span class="text-[10.5px] font-mono text-slate-400">Weekly Reading &amp; Listening</span>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-3 items-stretch">
            <article class="rounded-none border border-slate-200 bg-white p-3.5 flex flex-col justify-between gap-2.5">
              <div>
                <span class="inline-block text-[10px] font-mono font-semibold uppercase tracking-wider text-slate-500 bg-slate-100 px-2 py-0.5 border border-slate-200">Technical Reading</span>
                <h3 class="text-xs sm:text-[13px] font-bold text-slate-900 mt-2 leading-snug">EASA NPA Structure &amp; Aerodrome Safety Bulletins</h3>
                <p class="text-xs text-slate-600 leading-relaxed mt-1">
                  Scan the Explanatory Note first to identify the safety issue, then check the proposed AMC/GM amendments.
                </p>
              </div>
              <div class="text-[11px] font-mono text-[#0284c7] pt-2 border-t border-slate-100">e-Campus &bull; Module 1 Folder</div>
            </article>

            <article class="rounded-none border border-slate-200 bg-white p-3.5 flex flex-col justify-between gap-2.5">
              <div>
                <span class="inline-block text-[10px] font-mono font-semibold uppercase tracking-wider text-[#0284c7] bg-sky-50 px-2 py-0.5 border border-sky-200">ATC Listening / Media</span>
                <h3 class="text-xs sm:text-[13px] font-bold text-slate-900 mt-2 leading-snug">LFBO / LFPG Runway Incursion &amp; Ground Ops Brief</h3>
                <p class="text-xs text-slate-600 leading-relaxed mt-1">
                  Compact 4-min audio/video clip: note standard phraseology under workload and readback accuracy.
                </p>
              </div>
              <div class="bg-slate-900 text-slate-100 px-2.5 py-1.5 text-[11px] font-mono flex items-center justify-between">
                <span>&#9654; PLT 1 &amp; PLT 2 Audio</span>
                <span class="text-slate-400">04:15</span>
              </div>
            </article>

            <article class="rounded-none border border-slate-200 bg-white p-3.5 flex flex-col justify-between gap-2.5">
              <div>
                <span class="inline-block text-[10px] font-mono font-semibold uppercase tracking-wider text-slate-500 bg-slate-100 px-2 py-0.5 border border-slate-200">Current Events</span>
                <h3 class="text-xs sm:text-[13px] font-bold text-slate-900 mt-2 leading-snug">Winter Ops: De-icing &amp; Runway Surface Reporting</h3>
                <p class="text-xs text-slate-600 leading-relaxed mt-1">
                  Global Reporting Format (GRF) SNOWTAM updates across European hubs as winter weather intensifies.
                </p>
              </div>
              <div class="text-[11px] font-mono text-slate-500 pt-2 border-t border-slate-100">ICAO GRF &bull; Seasonal Brief</div>
            </article>
          </div>
        </section>

        <!-- 5. Zone 4 — Culture Corner -->
        <section class="rounded-none bg-amber-50/70 border border-amber-200/80 p-4 space-y-2.5">
          <div class="flex items-center justify-between">
            <h2 class="text-[11px] font-mono font-bold uppercase tracking-wider text-amber-900">Culture Corner &bull; General &amp; Cultural Context</h2>
            <span class="text-[10.5px] font-mono text-amber-700">Non-EASA</span>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
            <div class="bg-white/75 border border-amber-200/70 p-3 rounded-none">
              <div class="text-[10px] font-mono font-bold uppercase tracking-wider text-amber-800">Culture / Heritage</div>
              <h3 class="font-bold text-slate-900 mt-1">Toulouse &amp; Aeropostale</h3>
              <p class="text-slate-600 leading-relaxed mt-1">
                From Montaudran&rsquo;s early night-mail pioneers to modern flight-test corridors, aviation history shapes local vocabulary.
              </p>
            </div>

            <div class="bg-white/75 border border-amber-200/70 p-3 rounded-none">
              <div class="text-[10px] font-mono font-bold uppercase tracking-wider text-amber-800">France / Europe</div>
              <h3 class="font-bold text-slate-900 mt-1">Cross-Border Airspace</h3>
              <p class="text-slate-600 leading-relaxed mt-1">
                Coordinating between French DSNA centers and neighboring European ANSPs relies on shared English clarity.
              </p>
            </div>

            <div class="bg-white/75 border border-amber-200/70 p-3 rounded-none">
              <div class="text-[10px] font-mono font-bold uppercase tracking-wider text-amber-800">Discussion Prompt</div>
              <h3 class="font-bold text-slate-900 mt-1">2-Minute Warm-Up</h3>
              <p class="text-slate-600 leading-relaxed mt-1">
                &ldquo;Which airport design or passenger experience outside France impressed you most, and why?&rdquo;
              </p>
            </div>
          </div>
        </section>

        <!-- 6. Zone 5 — Teaching Team & Course Administration -->
        <footer class="rounded-none border border-slate-200 bg-white px-4 py-3 text-xs text-slate-600">
          <div class="flex flex-col md:flex-row md:items-center justify-between gap-2.5">
            <div class="flex flex-wrap items-center gap-x-4 gap-y-1">
              <div>
                <span class="font-mono text-[10.5px] uppercase tracking-wider text-slate-400 mr-1.5">Coordinator</span>
                <span class="font-semibold text-slate-900">Phil PARRIS</span>
                <span class="text-slate-400 mx-1">&bull;</span>
                <span class="font-mono text-[11px] text-[#0284c7]">phil.parris@enac.fr</span>
              </div>
              <div>
                <span class="font-mono text-[10.5px] uppercase tracking-wider text-slate-400 mr-1.5">AT (LV125E)</span>
                <span>Wed 13h15&ndash;15h15</span>
              </div>
              <div>
                <span class="font-mono text-[10.5px] uppercase tracking-wider text-slate-400 mr-1.5">AG (LV101E)</span>
                <span>Fri 08h00&ndash;10h00</span>
              </div>
            </div>
            <div class="font-mono text-[10.5px] text-slate-500">
              ENAC &bull; Département LH / LAN &bull; GSEA Semester 3
            </div>
          </div>
        </footer>
      `;
    }

    // --- Student Noticeboard Engine (Card 00) ---
    function renderNoticeboardContent(theme) {
      const noticeboardEl = document.getElementById('deck-noticeboard-view');
      if (!noticeboardEl) return;
      renderRefactoredNoticeboardPreview(noticeboardEl);
      return;

      const activeInfo = getActiveNoticeboardSession();
      const activeModIdx = activeInfo.modIdx;
      const activeCardIdx = activeInfo.cardIdx;
      const isMod2 = currentModuleIndex === 1;
      const heroImage = isMod2 ? "images/noticeboard_banner_m2.jpg" : "images/noticeboard_banner.jpg";
      const promoCode = (typeof ADMIN_PROMO_CONFIG !== 'undefined' && ADMIN_PROMO_CONFIG.promoName) ? ADMIN_PROMO_CONFIG.promoName : 'GSEA26A';

      noticeboardEl.innerHTML = `
        <div class="relative overflow-hidden rounded-none border border-slate-200 bg-[#0f172a]">
          <div class="relative w-full min-h-[176px] sm:h-48 md:h-52 flex flex-col justify-between">
            <img src="${heroImage}" alt="Semester 3 Noticeboard" class="absolute inset-0 w-full h-full object-cover object-center select-none" />
            <div class="absolute inset-0 z-10" style="background: linear-gradient(to right, rgba(15, 23, 42, 0.82) 0%, rgba(15, 23, 42, 0.45) 55%, transparent 100%);"></div>
            <div class="relative z-20 flex justify-end p-3 sm:p-4">
              <span class="font-mono text-[11px] font-semibold tracking-widest text-slate-200 bg-[#0f172a]/75 border border-white/15 px-2 py-0.5 rounded-none select-none">${promoCode}</span>
            </div>
            <div class="relative z-20 px-4 pb-3.5 sm:px-5 sm:pb-4">
              <div class="w-full h-px bg-white/25 mb-2.5" aria-hidden="true"></div>
              <span class="text-[10.5px] sm:text-[11px] font-mono font-semibold text-[#38bdf8] uppercase tracking-wider block">
                ${heroBadge}
              </span>
              <h2 class="text-lg sm:text-xl font-bold text-white leading-tight tracking-tight mt-0.5">
                Student Noticeboard
              </h2>
              <p class="text-xs sm:text-[13px] text-slate-200 font-normal leading-snug mt-1 max-w-2xl">
                ${heroSubtitle}
              </p>
            </div>
          </div>
        </div>

        <!-- 1b. Course Roadmap Card (Uniform 1px border-slate-200) -->
        <div class="rounded-none border border-slate-200 bg-white p-4 space-y-3">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pb-2.5 border-b border-slate-200">
            <div>
              <div class="text-[10.5px] font-mono font-semibold uppercase tracking-wider text-slate-500">
                Course Roadmap <span class="text-slate-300 mx-1">//</span> <span class="text-[#0284c7]">LV125E Technical English</span>
              </div>
              <h3 class="text-sm sm:text-base font-bold text-[#0f172a] leading-tight mt-0.5">
                Semester 3 Technical English: What to Expect &amp; How to Succeed
              </h3>
            </div>
            <button type="button" onclick="window.openSemester3OverviewModal()" class="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-none bg-[#009FE3] hover:bg-[#0284c7] active:bg-[#0369a1] text-white text-xs font-semibold transition-colors cursor-pointer self-start sm:self-auto shrink-0">
              <span>Open Full Guide &amp; Tips</span>
              <span aria-hidden="true">&rarr;</span>
            </button>
          </div>

          <p class="text-xs sm:text-[13px] text-slate-700 leading-relaxed font-normal">
            Semester 3 develops your professional command of technical aviation documentation and spoken operational synthesis. You will learn to read and dissect complex EASA and ICAO safety rules, extract critical compliance requirements, and deliver clear, authoritative spoken briefings for your future career as GSEA graduates and TSEEAC professionals in aerodrome safety and civil aviation operations.
          </p>

          <div class="grid grid-cols-2 sm:grid-cols-4 -mx-4 -mb-4 mt-3 border-t border-slate-200 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 bg-slate-50/60 text-[11px]">
            <div class="px-3 py-2">
              <div class="font-bold text-[#0f172a] leading-tight">Document Literacy</div>
              <div class="text-[10.5px] text-slate-500 mt-0.5">EASA Part-ADR &amp; ICAO rules</div>
            </div>
            <div class="px-3 py-2">
              <div class="font-bold text-[#0f172a] leading-tight">Spoken Synthesis</div>
              <div class="text-[10.5px] text-slate-500 mt-0.5">Briefings &amp; Session 7 FE1</div>
            </div>
            <div class="px-3 py-2">
              <div class="font-bold text-[#0f172a] leading-tight">Weekly Self-Study</div>
              <div class="text-[10.5px] text-slate-500 mt-0.5">Live Traffic (1h/wk eCampus)</div>
            </div>
            <div class="px-3 py-2">
              <div class="font-bold text-[#0f172a] leading-tight">MTF Exam Target</div>
              <div class="text-[10.5px] text-slate-500 mt-0.5">Week 12 &bull; ICAO Level 4+</div>
            </div>
          </div>
        </div>

        <!-- 2. Quick Navigation Bar -->
        <div class="space-y-2">
          <div class="flex items-center justify-between px-1">
            <span class="text-[10.5px] font-mono font-semibold uppercase tracking-wider text-slate-500">QUICK NAVIGATION</span>
            <span class="text-[10px] font-mono text-slate-400 hidden sm:inline">1-Click Direct Access</span>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3">
            <!-- Button 1: Jump to Active Lesson -->
            <button type="button" onclick="switchModule(${activeModIdx}, ${activeCardIdx})" class="flex items-center justify-between px-3.5 py-3 rounded-none bg-white hover:bg-slate-50 border border-slate-200 hover:border-[#009FE3] transition-colors cursor-pointer text-left">
              <div class="min-w-0">
                <div class="inline-flex items-center px-2 py-0.5 rounded-none text-[10px] font-semibold uppercase tracking-wider bg-sky-50 text-[#0284c7] border border-sky-200 font-mono w-fit">ACTIVE LESSON</div>
                <div class="text-xs sm:text-[13px] font-bold text-slate-900 truncate mt-1">Jump to Today's Lesson</div>
                <div class="text-[10.5px] font-mono text-slate-500 mt-0.5">Week ${activeInfo.weekNum} &bull; ${activeSessionName.replace(/^(Session\s+\d+)\s*[-–:]\s*.+$/i, '$1')}</div>
              </div>
              <span class="text-[#009FE3] font-bold text-sm ml-2 shrink-0">&rarr;</span>
            </button>

            <!-- Button 2: Weekly Calendar -->
            <button type="button" onclick="openModalDrawer('admin_calendar', 1, 8)" class="flex items-center justify-between px-3.5 py-3 rounded-none bg-white hover:bg-slate-50 border border-slate-200 hover:border-slate-300 transition-colors cursor-pointer text-left">
              <div class="min-w-0">
                <div class="inline-flex items-center px-2 py-0.5 rounded-none text-[10px] font-semibold uppercase tracking-wider bg-slate-100 text-slate-700 border border-slate-200 font-mono w-fit">SCHEDULE</div>
                <div class="text-xs sm:text-[13px] font-bold text-slate-900 truncate mt-1">Weekly Calendar</div>
                <div class="text-[10.5px] font-mono text-slate-500 truncate mt-0.5">Dates, rooms &amp; rotas</div>
              </div>
              <span class="text-slate-400 font-bold text-sm ml-2 shrink-0">&rarr;</span>
            </button>

            <!-- Button 3: Learning Portfolio -->
            <button type="button" onclick="openPortfolioDrawer('aas')" class="flex items-center justify-between px-3.5 py-3 rounded-none bg-white hover:bg-slate-50 border border-slate-200 hover:border-slate-300 transition-colors cursor-pointer text-left">
              <div class="min-w-0">
                <div class="inline-flex items-center px-2 py-0.5 rounded-none text-[10px] font-semibold uppercase tracking-wider bg-slate-100 text-slate-700 border border-slate-200 font-mono w-fit">PORTFOLIO</div>
                <div class="text-xs sm:text-[13px] font-bold text-slate-900 truncate mt-1">Learning Portfolio</div>
                <div class="text-[10.5px] font-mono text-slate-500 truncate mt-0.5">Log vocabulary &amp; reflections</div>
              </div>
              <span class="text-slate-400 font-bold text-sm ml-2 shrink-0">&rarr;</span>
            </button>
          </div>
        </div>

        <!-- Section Divider -->
        <div class="pt-1">
          <div class="h-px bg-slate-200"></div>
        </div>

        <!-- 3. Weekly Announcements & Course Focus -->
        <div class="space-y-2.5">
          <div class="flex items-center justify-between px-1">
            <span class="text-xs font-bold uppercase tracking-wider text-slate-800 font-mono">This Week's Course Focus</span>
            <span class="text-[10.5px] font-mono font-semibold text-slate-600 bg-slate-100 px-2 py-0.5 rounded-none border border-slate-200">Week ${activeInfo.weekNum} • Module ${activeInfo.modIdx + 1}</span>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            <!-- Announcement 1: Active Class Overview -->
            <div class="p-4 rounded-none border border-slate-200 bg-white space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="inline-flex items-center px-2 py-0.5 rounded-none text-[10px] font-semibold uppercase tracking-wider bg-slate-100 text-slate-700 border border-slate-200 font-mono">FRIDAY &bull; TECHNICAL ENGLISH</span>
                <span class="text-[10.5px] font-mono text-slate-500 font-medium">13:15 – 15:15</span>
              </div>
              <h3 class="text-xs sm:text-sm font-bold text-slate-900">
                ${activeInfo.sessionName}
              </h3>
              <p class="text-[11.5px] sm:text-xs text-slate-600 leading-relaxed font-normal">
                ${activeInfo.sessionDesc}
              </p>
            </div>

            <!-- Announcement 2: Assessment Focus -->
            <div class="p-4 rounded-none border border-slate-200 bg-white space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="inline-flex items-center px-2 py-0.5 rounded-none text-[10px] font-semibold uppercase tracking-wider bg-slate-100 text-slate-700 border border-slate-200 font-mono">${activeInfo.isFe ? "ACTIVE EVALUATION" : "ASSESSMENT MILESTONES"}</span>
                <span class="text-[10.5px] font-mono text-slate-500 font-medium">Week ${activeInfo.feWeek} &amp; Week 12</span>
              </div>
              <h3 class="text-xs sm:text-sm font-bold text-slate-900">
                ${activeInfo.isFe ? "Formative Evaluation 1 (FE1) in Progress" : "Formative Evaluation 1 (FE1) &amp; MTF Exam"}
              </h3>
              <p class="text-[11.5px] sm:text-xs text-slate-600 leading-relaxed font-normal">
                ${activeInfo.isFe ? "Oral team teaching sessions are active this week. Consult your designated 30-minute timeslot in the Weekly Calendar tab and arrive 5 minutes early." : "In Session 7 (Fri 15 Jan), student teams deliver a 30-minute interactive workshop on an EASA regulatory extract. In Week 12, all students sit the MTF examination."}
              </p>
            </div>

            <!-- Announcement 3: Portfolio Habit -->
            <div class="p-4 rounded-none border border-slate-200/90 bg-white space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-none text-[10px] font-bold uppercase tracking-wider bg-slate-100 text-slate-700 border border-slate-200 font-mono">PORTFOLIO HABIT</span>
                <span class="text-[10.5px] font-mono text-[#0284c7] font-medium">Continuous Practice</span>
              </div>
              <h3 class="text-xs sm:text-sm font-bold text-[#0284c7]">
                Update Your Portfolio
              </h3>
              <p class="text-[11.5px] sm:text-xs text-slate-600 leading-relaxed font-normal">
                Add at least 3 new technical words and 1 reflection sentence to your portfolio after each session. Regular updates build confidence for your oral evaluations.
              </p>
            </div>

            <!-- Announcement 4: Regulatory Precision -->
            <div class="p-4 rounded-none border border-slate-200/90 bg-white space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-none text-[10px] font-bold uppercase tracking-wider bg-slate-100 text-slate-700 border border-slate-200 font-mono">TECHNICAL METHOD</span>
                <span class="text-[10.5px] font-mono text-[#0284c7] font-medium">EASA Standards</span>
              </div>
              <h3 class="text-xs sm:text-sm font-bold text-[#0284c7]">
                Modal Precision &amp; Active Phrasing
              </h3>
              <p class="text-[11.5px] sm:text-xs text-slate-600 leading-relaxed font-normal">
                Distinguish mandatory requirements (shall, must) from advisory guidance (should, may). Practice converting passive regulatory prose into direct, active spoken instructions.
              </p>
            </div>
          </div>
        </div>

        <!-- 4. Weekly Study & Case Studies (Reading & Technical Practice) -->
        <div class="space-y-2.5">
          <div class="flex items-center justify-between px-1">
            <span class="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-500">Weekly Study &amp; Technical Reading</span>
            <span class="text-[10px] font-mono text-slate-400 hidden sm:inline">Authentic EASA Case Studies</span>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            <!-- Card 1: Ground Safety Audit -->
            <div class="p-3.5 rounded-none border border-slate-200 bg-white flex flex-col justify-between space-y-2.5">
              <div class="space-y-1.5">
                <div class="flex items-center justify-between gap-2">
                  <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-none text-[10px] font-bold uppercase tracking-wider bg-slate-100 text-slate-700 border border-slate-200 font-mono shrink-0">EASA REGULATORY AUDIT</span>
                  <span class="text-[10px] font-mono text-slate-400 font-semibold shrink-0">Part-ADR.AR.C.055 &bull; 4 min</span>
                </div>
                <h4 class="text-xs sm:text-sm font-bold text-slate-900 leading-snug">
                  "Ground Safety Non-Compliances &amp; Level 1 / Level 2 Classifications"
                </h4>
                <p class="text-[11.5px] sm:text-xs text-slate-600 leading-relaxed font-normal">
                  How airside safety inspectors identify, document, and categorize aerodrome non-conformities—from Jet A-1 fuel spill containment to runway rubber removal.
                </p>
              </div>
              <button type="button" onclick="window.openArticleReader(4, 0)" class="w-fit inline-flex items-center gap-1.5 px-3 py-1.5 rounded-none border border-slate-200 hover:border-[#0284c7] bg-white hover:bg-slate-50 text-[#0284c7] font-semibold text-xs transition-colors cursor-pointer">
                <span>Read Technical Article</span>
                <span aria-hidden="true">&rarr;</span>
              </button>
            </div>

            <!-- Card 2: Corrective Action Plan (CAP) -->
            <div class="p-3.5 rounded-none border border-slate-200 bg-white flex flex-col justify-between space-y-2.5">
              <div class="space-y-1.5">
                <div class="flex items-center justify-between gap-2">
                  <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-none text-[10px] font-bold uppercase tracking-wider bg-slate-100 text-slate-700 border border-slate-200 font-mono shrink-0">Safety Management</span>
                  <span class="text-[10px] font-mono text-slate-400 font-semibold shrink-0">Part-ADR.OR.D.005 &bull; 5 min</span>
                </div>
                <h4 class="text-xs sm:text-sm font-bold text-slate-900 leading-snug">
                  "The Legal and Operational Framework of Corrective Action Plans"
                </h4>
                <p class="text-[11.5px] sm:text-xs text-slate-600 leading-relaxed font-normal">
                  How aerodrome operators formulate root-cause analyses, prevent hazard recurrence, and present verifiable safety enhancements to authority auditors.
                </p>
              </div>
              <button type="button" onclick="window.openArticleReader(6, 0)" class="w-fit inline-flex items-center gap-1.5 px-3 py-1.5 rounded-none border border-slate-200 hover:border-[#0284c7] bg-white hover:bg-slate-50 text-[#0284c7] font-semibold text-xs transition-colors cursor-pointer">
                <span>Read Technical Article</span>
                <span aria-hidden="true">&rarr;</span>
              </button>
            </div>
          </div>
        </div>

        <!-- 5. Weekly Recommended Listening & e-Campus Homework -->
        <div class="space-y-2.5">
          <div class="flex items-center justify-between px-1">
            <span class="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-500">Weekly Media &amp; Homework</span>
            <span class="text-[10px] font-mono text-slate-400 hidden sm:inline">Week ${weeklyMedia.week} Recommended Practice</span>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-2 gap-3.5">
            <!-- Left Card: Weekly Recommended Listening (YouTube Video Player) -->
            <div class="p-3.5 rounded-none border border-slate-200 bg-white flex flex-col justify-between space-y-2.5">
              <div class="space-y-2">
                <div class="flex items-center justify-between gap-2 pb-1.5 border-b border-slate-200">
                  <span class="text-[10.5px] font-mono font-semibold uppercase tracking-wider text-slate-600">Recommended Listening &bull; Week ${weeklyMedia.week}</span>
                  <a href="${weeklyMedia.watchUrl}" target="_blank" rel="noopener noreferrer" class="text-[10.5px] font-mono font-semibold text-[#0284c7] hover:text-[#0369a1] shrink-0 no-underline transition-colors">Watch on YouTube &rarr;</a>
                </div>
                <div>
                  <h4 class="text-xs sm:text-sm font-bold text-slate-900 leading-snug line-clamp-1" title="${weeklyMedia.title}">
                    ${weeklyMedia.title}
                  </h4>
                  <div class="text-[10.5px] font-mono text-slate-400 mt-0.5">${weeklyMedia.channel} • ${weeklyMedia.duration}</div>
                </div>

                <!-- Dual-Mode Player (Live Iframe on Web Server / LMS, Interactive Video Poster on Local file://) -->
                <div class="aspect-video w-full my-1.5 bg-[#0f172a] rounded-none overflow-hidden border border-slate-200 relative group">
                  ${(typeof window !== 'undefined' && window.location && window.location.protocol === 'file:') ? `
                    <!-- Local / Offline Poster Card (Prevents YouTube Error 153 on file://) -->
                    <a href="${weeklyMedia.watchUrl}" target="_blank" rel="noopener noreferrer" class="relative w-full h-full block bg-[#0f172a] overflow-hidden no-underline group/thumb cursor-pointer">
                      <img src="https://img.youtube.com/vi/${weeklyMedia.videoId}/hqdefault.jpg" alt="${weeklyMedia.title}" class="w-full h-full object-cover opacity-55 group-hover/thumb:opacity-75 transition-opacity duration-200" onerror="this.style.display='none'" />
                      <div class="absolute inset-0 bg-[#0f172a]/50 flex flex-col justify-between p-3">
                        <div class="flex items-center justify-end">
                          <span class="px-2 py-0.5 rounded-none text-[10px] font-mono font-semibold bg-[#0f172a]/85 border border-white/15 text-slate-200">${weeklyMedia.duration}</span>
                        </div>
                        <div class="flex items-center justify-center my-auto">
                          <div class="w-11 h-11 rounded-none bg-[#0f172a]/90 border border-white/25 group-hover/thumb:border-[#009FE3] text-white flex items-center justify-center transition-colors">
                            <svg class="w-5 h-5 ml-0.5" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                          </div>
                        </div>
                        <div class="text-[10px] text-slate-300 font-mono text-center">
                          Local / Offline Mode &bull; Opens in external browser
                        </div>
                      </div>
                    </a>
                  ` : `
                    <!-- Live Embedded YouTube Player (Active on ENAC eCampus & Web Servers) -->
                    <iframe class="w-full h-full" src="${weeklyMedia.embedUrl}" title="${weeklyMedia.title}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
                  `}
                </div>

                <p class="text-[11.5px] sm:text-xs text-slate-600 leading-relaxed font-normal">
                  ${weeklyMedia.summary}
                </p>
              </div>

              <div class="pt-2 border-t border-slate-100 text-[10.5px] text-slate-500 font-mono">
                Listening practice for authentic RT &amp; MTF
              </div>
            </div>

            <!-- Right Card: e-Campus Homework Schedule -->
            <div class="p-3.5 rounded-none border border-slate-200 bg-white flex flex-col justify-between space-y-2.5">
              <div class="space-y-2.5">
                <div class="flex items-center justify-between gap-2 pb-1.5 border-b border-slate-200">
                  <span class="text-[10.5px] font-mono font-semibold uppercase tracking-wider text-slate-600">Weekly Homework</span>
                  <span class="text-[10px] font-mono text-slate-500 font-semibold shrink-0">e-Campus Course 175</span>
                </div>

                <div>
                  <h4 class="text-xs sm:text-sm font-bold text-[#0f172a] leading-snug">
                    e-Campus Online Self-Study &amp; Listening Practice
                  </h4>
                  <p class="text-[11.5px] sm:text-xs text-slate-600 leading-relaxed font-normal mt-1">
                    Complete 2 targeted listening exercises each week on the ENAC e-Campus platform to build fluency, technical vocabulary, and prepare for the MTF examination.
                  </p>
                </div>

                <!-- Active Week Homework Focus Strip -->
                <div class="p-3 rounded-none bg-slate-50 border border-slate-200 border-l-[3px] border-l-[#0284c7] space-y-1">
                  <div class="flex items-center justify-between gap-2">
                    <span class="text-[10px] font-mono font-semibold uppercase tracking-wider text-slate-500">Current Assigned Tasks</span>
                    <span class="text-[10px] font-mono font-semibold uppercase tracking-wider text-[#0284c7] shrink-0">Week ${weeklyMedia.week} Active</span>
                  </div>
                  <div class="text-xs sm:text-[13px] font-bold text-[#0f172a]">
                    Complete: <span class="font-mono text-[#0284c7]">${weeklyMedia.currentHomework}</span>
                  </div>
                  <p class="text-[11px] text-slate-600 leading-snug">
                    Log in to ENAC e-Campus to complete your 2 weekly tasks before the next technical session.
                  </p>
                </div>
              </div>

              <!-- Compact Action Row -->
              <div class="pt-2 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
                <a href="${weeklyMedia.moodleUrl}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-none bg-[#009FE3] hover:bg-[#0284c7] text-white font-semibold text-xs transition-colors no-underline cursor-pointer">
                  <span>Open e-Campus Moodle Portal (Course 175)</span>
                  <span aria-hidden="true">&rarr;</span>
                </a>
                <button type="button" onclick="window.openHomeworkScheduleModal()" class="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-none border border-slate-200 hover:border-slate-300 bg-white hover:bg-slate-50 text-slate-700 font-semibold text-xs transition-colors cursor-pointer">
                  <span>15-Week Schedule</span>
                </button>
              </div>

              <div class="pt-2 border-t border-slate-100 flex items-center justify-between text-[10.5px] text-slate-500 font-mono">
                <span>Pacing: 2 exercises / week</span>
                <span>PLT • TLT • ELT • ALT</span>
              </div>
            </div>
          </div>
        </div>

        <!-- 6. Course Administration & Teaching Team Directory -->
        <div class="p-4 sm:p-5 rounded-none border border-slate-200/80 bg-white space-y-3 text-xs text-slate-700">
          <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/80 pb-2.5">
            <div class="flex items-center gap-2">
              
              <span class="font-bold text-slate-900 uppercase tracking-wide text-[11px]">Teaching Team &amp; Course Administration</span>
            </div>
            <span class="text-[10.5px] font-mono text-slate-500">ENAC Département LH/LAN</span>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-3 text-[11.5px] sm:text-xs">
            <!-- Box 1: Course Coordinator -->
            <div class="p-3 rounded-none bg-slate-50 border border-slate-200/70 space-y-1">
              <div class="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-500">Course Coordinator</div>
              <div class="font-bold text-slate-900 text-sm">Phil PARRIS</div>
              <div class="text-slate-600 font-mono text-[11px]">philip.parris@enac.fr</div>
              <div class="text-slate-500 text-[10.5px] pt-0.5">Office: LH/LAN</div>
            </div>

            <!-- Box 2: Technical English Teachers -->
            <div class="p-3 rounded-none bg-slate-50 border border-slate-200/70 space-y-1">
              <div class="text-[10px] font-mono font-bold uppercase tracking-wider text-sky-700">Technical English (LV125E)</div>
              <div class="text-slate-900 font-semibold text-xs pt-0.5">
                <div><span class="font-mono text-slate-500 text-[10.5px]">Group A:</span> ${teacherA}</div>
                <div class="mt-0.5"><span class="font-mono text-slate-500 text-[10.5px]">Group B:</span> ${teacherB}</div>
                <div class="mt-0.5"><span class="font-mono text-slate-500 text-[10.5px]">Group C:</span> ${teacherC}</div>
              </div>
              <div class="text-slate-500 text-[10.5px] pt-1">Fridays 13:15 – 15:15</div>
            </div>

            <!-- Box 3: Key Assessment Milestones -->
            <div class="p-3 rounded-none bg-slate-50 border border-slate-200/70 space-y-1">
              <div class="text-[10px] font-mono font-bold uppercase tracking-wider text-sky-700">Key Milestones</div>
              <div class="text-slate-900 font-semibold text-xs pt-0.5">
                <div><span class="font-mono text-slate-500 text-[10.5px]">Session 7:</span> FE1 Team Workshop</div>
                <div class="mt-0.5"><span class="font-mono text-slate-500 text-[10.5px]">Week 12:</span> MTF Exam</div>
              </div>
              <div class="text-slate-500 text-[10.5px] pt-1">Rooms: Consult Weekly Calendar</div>
            </div>
          </div>

          <!-- Contact Note -->
          <div class="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-slate-100 text-[11px] text-slate-500">
            <div>
              Have a question about your group or oral evaluation? Speak to your teacher at the end of class or contact the coordinator.
            </div>
            <div class="font-mono text-[10.5px] text-slate-400">
              ENAC Département LH/LAN
            </div>
          </div>
        </div>
      `;
    }

    // --- Semester 3 Overview & Student Success Strategy Modal Controller ---
    window.openSemester3OverviewModal = function() {
      let modal = document.getElementById('s3-overview-guide-modal');
      if (!modal) {
        modal = document.createElement('div');
        modal.id = 's3-overview-guide-modal';
        modal.className = 'fixed inset-0 z-[95] bg-slate-950/80  flex items-center justify-center p-3 sm:p-6 overflow-y-auto hidden';
        modal.setAttribute('role', 'dialog');
        modal.setAttribute('aria-modal', 'true');
        modal.setAttribute('aria-labelledby', 's3-modal-title');
        modal.onclick = function(e) {
          if (e.target === modal) window.closeSemester3OverviewModal();
        };

        modal.innerHTML = `
          <div class="relative w-full max-w-4xl bg-white rounded-none border border-slate-200 overflow-hidden flex flex-col max-h-[90vh] my-auto">
            <!-- Header -->
            <div class="bg-gradient-to-r from-slate-900 via-sky-950 to-slate-900 text-white p-4 sm:p-6 border-b border-sky-900/60 flex items-start justify-between gap-4 shrink-0">
              <div>
                <div class="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-bold tracking-wider uppercase text-sky-400 bg-sky-950/90 border border-sky-800/80 px-2.5 py-0.5 rounded-none">
                  <span>GSEA SEMESTER 3 • TECHNICAL ENGLISH (LV125E)</span>
                </div>
                <h2 id="s3-modal-title" class="text-lg sm:text-2xl font-bold text-white mt-1.5 leading-tight">
                  Semester 3 Overview &amp; Student Success Guide
                </h2>
                <p class="text-xs sm:text-sm text-slate-300 font-normal mt-1 leading-relaxed max-w-2xl">
                  What to expect, key competencies, weekly self-study requirements, and strategies for success.
                </p>
              </div>
              <button type="button" onclick="window.closeSemester3OverviewModal()" class="w-8 h-8 sm:w-9 sm:h-9 rounded-none bg-white/10 hover:bg-white/20 active:bg-white/30 text-white flex items-center justify-center transition-colors cursor-pointer shrink-0 text-base sm:text-lg font-bold" aria-label="Close modal">
                
              </button>
            </div>

            <!-- Scrollable Body -->
            <div class="p-4 sm:p-6 overflow-y-auto space-y-6 text-slate-800 text-xs sm:text-sm leading-relaxed">
              
              <!-- Section 1: What Will You Do This Semester? (The Dual-Core Focus) -->
              <div class="space-y-3">
                <div class="flex items-center gap-2">
                  <span class="text-base"></span>
                  <h3 class="text-sm sm:text-base font-semibold text-slate-900 uppercase tracking-wide">
                    1. What Will You Do This Semester? The Dual-Core Approach
                  </h3>
                </div>
                <p class="text-slate-600 leading-relaxed">
                  Semester 3 Technical English (LV125E) is specifically designed around two complementary skill sets required for modern aviation safety, aerodrome coordination, and civil aviation operations management:
                </p>

                <div class="grid grid-cols-1 md:grid-cols-2 gap-3.5 pt-1">
                  <!-- Core 1: Reading Complex Technical Documents -->
                  <div class="p-4 rounded-none bg-sky-50/60 border border-sky-200/80 space-y-2">
                    <div class="flex items-center gap-2 text-sky-900 font-bold text-xs sm:text-sm">
                      <span class="p-1 rounded-none bg-sky-200/70 text-sky-800 text-xs"></span>
                      <span>A. Reading Complex Technical Documents</span>
                    </div>
                    <p class="text-[12px] sm:text-[12.5px] text-slate-700 leading-relaxed">
                      Module 1 is not just about conversation—it trains you to read, analyze, and dissect authentic international regulations:
                    </p>
                    <ul class="text-[11.5px] sm:text-xs text-slate-600 space-y-1.5 list-disc list-inside">
                      <li><strong class="text-slate-800">EASA &amp; ICAO Regulations:</strong> Easy Access Rules (Part-ADR), CS-ADR-DSN specifications, and ICAO Annex 14 aerodrome design standards.</li>
                      <li><strong class="text-slate-800">Regulatory Precision:</strong> Recognizing the vital legal distinction between mandatory rules (<code class="bg-sky-100 text-sky-900 px-1 py-0.5 rounded-none font-mono text-[10.5px]">shall / must</code>), recommended compliance (<code class="bg-sky-100 text-sky-900 px-1 py-0.5 rounded-none font-mono text-[10.5px]">should</code>), and optional permissions (<code class="bg-sky-100 text-sky-900 px-1 py-0.5 rounded-none font-mono text-[10.5px]">may</code>).</li>
                      <li><strong class="text-slate-800">Incident Reports:</strong> Reviewing official BEA and AAIB accident investigation reports to extract safety findings quickly.</li>
                    </ul>
                  </div>

                  <!-- Core 2: Spoken Operational Synthesis -->
                  <div class="p-4 rounded-none bg-sky-50/60 border border-sky-200/80 space-y-2">
                    <div class="flex items-center gap-2 text-slate-800 font-bold text-xs sm:text-sm">
                      <span class="p-1 rounded-none bg-sky-200/70 text-slate-800 text-xs"></span>
                      <span>B. Spoken Operational Synthesis</span>
                    </div>
                    <p class="text-[12px] sm:text-[12.5px] text-slate-700 leading-relaxed">
                      Reading is only half the battle. You will turn complex written rules into concise, spoken operational briefings:
                    </p>
                    <ul class="text-[11.5px] sm:text-xs text-slate-600 space-y-1.5 list-disc list-inside">
                      <li><strong class="text-slate-800">30-Second Operational Briefings:</strong> Summarizing multi-page technical directives into clear, actionable spoken messages for operations teams.</li>
                      <li><strong class="text-slate-800">Session 7 Team Teaching Workshop:</strong> Collaborating in peer trios to facilitate a 20-minute technical lesson (Formative Evaluation 1).</li>
                      <li><strong class="text-slate-800">Professional Speaking Composure:</strong> Asking sharp clarifying questions, defending safety recommendations, and explaining technical choices with confidence.</li>
                    </ul>
                  </div>
                </div>
              </div>

              <!-- Section 2: Why Are You Doing These Lessons? (Future Career Value) -->
              <div class="space-y-3 pt-2 border-t border-slate-100">
                <div class="flex items-center gap-2">
                  <span class="text-base"></span>
                  <h3 class="text-sm sm:text-base font-semibold text-slate-900 uppercase tracking-wide">
                    2. Why Are You Doing These Lessons? Your Future Career Advantage
                  </h3>
                </div>
                <div class="p-4 rounded-none bg-slate-50 border border-slate-200 space-y-2.5">
                  <p class="text-slate-700 leading-relaxed">
                    As future GSEA graduates and TSEEAC professionals in aerodrome operations, safety oversight, and air transport management, English is not just an academic subject—it is the universal operating language of civil aviation.
                  </p>
                  <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs pt-1">
                    <div class="p-3 rounded-none bg-white border border-slate-200 space-y-1">
                      <div class="font-bold text-slate-900">International Airfield Teams</div>
                      <p class="text-[11.5px] text-slate-500 leading-relaxed">You will coordinate with multinational airlines, foreign civil aviation inspectors, and global equipment manufacturers.</p>
                    </div>
                    <div class="p-3 rounded-none bg-white border border-slate-200 space-y-1">
                      <div class="font-bold text-slate-900">Zero Ambiguity in Safety</div>
                      <p class="text-[11.5px] text-slate-500 leading-relaxed">Safety depends on precision. A misunderstanding of an EASA directive or NOTAM can lead to runway closures or safety incidents.</p>
                    </div>
                    <div class="p-3 rounded-none bg-white border border-slate-200 space-y-1">
                      <div class="font-bold text-slate-900">Executive Career Mobility</div>
                      <p class="text-[11.5px] text-slate-500 leading-relaxed">GSEA and TSEEAC professionals who can summarize complex regulations clearly to management and operational teams advance rapidly into key technical leadership roles.</p>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Section 3: Weekly Self-Study: Live Traffic on eCampus (1 Hour per Week) -->
              <div class="space-y-3 pt-2 border-t border-slate-100">
                <div class="flex items-center gap-2">
                  <span class="text-base"></span>
                  <h3 class="text-sm sm:text-base font-semibold text-slate-900 uppercase tracking-wide">
                    3. Weekly Self-Study: "Live Traffic" on eCampus (1 Hour / Week)
                  </h3>
                </div>
                <div class="p-4 rounded-none bg-gradient-to-r from-slate-50 via-white to-sky-50/50 border border-sky-200 space-y-3">
                  <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div class="flex items-center gap-2">
                      <span class="font-bold text-xs sm:text-sm text-[#0284c7]">Mandatory Weekly Self-Study Programme</span>
                      <span class="text-[10px] font-mono font-semibold uppercase bg-sky-50 text-[#0284c7] border border-sky-200 px-2 py-0.5 rounded-none">1 Hour / Week</span>
                    </div>
                    <span class="text-[11px] font-mono text-slate-500">Available on ENAC eCampus</span>
                  </div>
                  <p class="text-slate-700 leading-relaxed">
                    In addition to your 2-hour classroom sessions, you have an official self-study course on <strong class="text-slate-900">ENAC eCampus</strong> called <strong class="text-slate-900">"Live Traffic"</strong>. This programme provides authentic listening practice and technical reading comprehension.
                  </p>
                  <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                    <div class="p-3 rounded-none bg-white/90 border border-sky-200 space-y-1">
                      <div class="font-bold text-[#0284c7]">What does Live Traffic include?</div>
                      <p class="text-[11.5px] text-slate-600 leading-relaxed">
                        Real-world ATC tower and ground communications, cockpit voice recordings, pilot debriefings, and authentic technical aviation audio from around the world.
                      </p>
                    </div>
                    <div class="p-3 rounded-none bg-white/90 border border-sky-200 space-y-1">
                      <div class="font-bold text-sky-900">How does it prepare you for the MTF Exam?</div>
                      <p class="text-[11.5px] text-slate-600 leading-relaxed">
                        The Week 12 MTF Exam tests your technical listening comprehension under pressure. Doing 1 hour per week trains your ear to decode international accents and noisy radio transmissions with ease.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Section 4: 4 Practical Tips on How to Succeed -->
              <div class="space-y-3 pt-2 border-t border-slate-100">
                <div class="flex items-center gap-2">
                  <h3 class="text-sm sm:text-base font-semibold text-slate-900 uppercase tracking-wide font-mono">
                    4. FOUR GOLDEN RULES TO SUCCEED IN SEMESTER 3
                  </h3>
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <div class="p-3.5 rounded-none bg-white border border-slate-200 space-y-1.5">
                    <div class="flex items-center gap-2 font-bold text-xs sm:text-sm text-slate-900">
                      <span class="w-6 h-6 rounded-none bg-sky-100 text-sky-800 text-xs flex items-center justify-center font-bold shrink-0">1</span>
                      <span>Skim Technical Texts Before Class</span>
                    </div>
                    <p class="text-[11.5px] sm:text-xs text-slate-600 leading-relaxed">
                      Open the session materials on your deck before class. Identify unfamiliar acronyms and keywords ahead of time so your 2 hours in class are spent speaking and debating, not reading in silence.
                    </p>
                  </div>

                  <div class="p-3.5 rounded-none bg-white border border-slate-200 space-y-1.5">
                    <div class="flex items-center gap-2 font-bold text-xs sm:text-sm text-slate-900">
                      <span class="w-6 h-6 rounded-none bg-sky-100 text-sky-800 text-xs flex items-center justify-center font-bold shrink-0">2</span>
                      <span>Speak Out Loud Early &amp; Often</span>
                    </div>
                    <p class="text-[11.5px] sm:text-xs text-slate-600 leading-relaxed">
                      Aim for clarity rather than perfection. Classroom speaking is a laboratory to experiment with new technical phrasing, test explanations, and receive immediate coaching from your teacher.
                    </p>
                  </div>

                  <div class="p-3.5 rounded-none bg-white border border-slate-200 space-y-1.5">
                    <div class="flex items-center gap-2 font-bold text-xs sm:text-sm text-slate-900">
                      <span class="w-6 h-6 rounded-none bg-sky-100 text-sky-800 text-xs flex items-center justify-center font-bold shrink-0">3</span>
                      <span>Update Your Portfolio Every Week</span>
                    </div>
                    <p class="text-[11.5px] sm:text-xs text-slate-600 leading-relaxed">
                      Immediately after each session, spend 5 minutes updating your digital portfolio. Record your self-reflection, top technical words, and areas where you want to improve next week.
                    </p>
                  </div>

                  <div class="p-3.5 rounded-none bg-white border border-slate-200 space-y-1.5">
                    <div class="flex items-center gap-2 font-bold text-xs sm:text-sm text-slate-900">
                      <span class="w-6 h-6 rounded-none bg-sky-100 text-sky-800 text-xs flex items-center justify-center font-bold shrink-0">4</span>
                      <span>Schedule Your 1-Hour Live Traffic Slot</span>
                    </div>
                    <p class="text-[11.5px] sm:text-xs text-slate-600 leading-relaxed">
                      Treat your 1-hour weekly eCampus Live Traffic self-study as a fixed appointment in your schedule. Regular weekly practice builds long-term listening endurance for the MTF Exam.
                    </p>
                  </div>
                </div>
              </div>

              <!-- Section 5: Key Assessment Milestones -->
              <div class="space-y-3 pt-2 border-t border-slate-100">
                <div class="flex items-center gap-2">
                  <span class="text-base"></span>
                  <h3 class="text-sm sm:text-base font-semibold text-slate-900 uppercase tracking-wide">
                    5. Key Assessment Milestones
                  </h3>
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs pt-1">
                  <div class="p-3.5 rounded-none bg-white border border-slate-200/90 space-y-1">
                    <div class="flex items-center justify-between">
                      <span class="font-bold text-slate-800">Session 7: FE1 Team Teaching Workshop</span>
                      <span class="text-[10px] font-mono font-bold v2-badge-sky px-1.5 py-0.5 rounded-none">FORMATIVE EVAL</span>
                    </div>
                    <p class="text-[11.5px] text-slate-600 leading-relaxed">
                      You will collaborate in small peer groups to co-teach a 20-minute technical lesson on an assigned aerodrome safety topic, demonstrating clear spoken instruction and student interaction.
                    </p>
                  </div>

                  <div class="p-3.5 rounded-none bg-sky-50/70 border border-sky-200/80 space-y-1">
                    <div class="flex items-center justify-between">
                      <span class="font-bold text-sky-950">Week 12: MTF Exam</span>
                      <span class="text-[10px] font-mono font-bold bg-sky-200 text-sky-900 px-1.5 py-0.5 rounded-none">Final Assessment</span>
                    </div>
                    <p class="text-[11.5px] text-slate-600 leading-relaxed">
                      Comprehensive written and listening evaluation assessing your technical comprehension of aviation operations, regulations, and authentic radio transmissions at ICAO Level 4 standard.
                    </p>
                  </div>
                </div>
              </div>

            </div>

            <!-- Footer -->
            <div class="p-4 sm:p-5 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shrink-0">
              <div class="text-[11px] sm:text-xs text-slate-500">
                <span>Have questions about the semester? Ask your teacher during class or consult the </span>
                <button type="button" onclick="window.closeSemester3OverviewModal(); openModalDrawer('admin_calendar', 1, 8);" class="text-sky-600 hover:text-sky-800 font-bold underline cursor-pointer">Weekly Calendar</button>.
              </div>
              <button type="button" onclick="window.closeSemester3OverviewModal()" class="w-full sm:w-auto px-5 py-2.5 rounded-none bg-slate-800 hover:bg-slate-800 active:bg-slate-950 text-white font-bold text-xs transition-colors cursor-pointer text-center">
                Got it • Close Guide
              </button>
            </div>
          </div>
        `;
        document.body.appendChild(modal);
      }
      modal.classList.remove('hidden');
      document.body.style.overflow = 'hidden';
    };

    window.closeSemester3OverviewModal = function() {
      const modal = document.getElementById('s3-overview-guide-modal');
      if (modal) {
        modal.classList.add('hidden');
      }
      const resModal = document.getElementById('deck-resource-modal');
      const isResOpen = resModal && !resModal.classList.contains('hidden');
      const projModal = document.getElementById('gsea-projector-theatre-modal');
      const isProjOpen = projModal && !projModal.classList.contains('hidden');
      if (!isResOpen && !isProjOpen) {
        document.body.style.overflow = '';
      }
    };

    // --- Semester 3 Homework & Self-Study Schedule Modal Controller ---
    window.openHomeworkScheduleModal = function() {
      let modal = document.getElementById('s3-homework-schedule-modal');
      if (!modal) {
        modal = document.createElement('div');
        modal.id = 's3-homework-schedule-modal';
        modal.className = 'fixed inset-0 z-[95] bg-slate-950/80  flex items-center justify-center p-3 sm:p-6 overflow-y-auto hidden';
        modal.setAttribute('role', 'dialog');
        modal.setAttribute('aria-modal', 'true');
        modal.setAttribute('aria-labelledby', 's3-homework-modal-title');
        modal.onclick = function(e) {
          if (e.target === modal) window.closeHomeworkScheduleModal();
        };

        const sched = S3_HOMEWORK_SCHEDULE;
        const moodleUrl = S3_WEEKLY_LISTENING_CONFIG.moodleUrl;

        modal.innerHTML = `
          <div class="relative w-full max-w-4xl bg-white rounded-none border border-slate-200 overflow-hidden flex flex-col max-h-[90vh] my-auto">
            <!-- Header -->
            <div class="bg-gradient-to-r from-slate-900 via-sky-950 to-slate-900 text-white p-4 sm:p-6 border-b border-sky-900/60 flex items-start justify-between gap-4 shrink-0">
              <div>
                <div class="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-bold tracking-wider uppercase text-sky-400 bg-sky-950/90 border border-sky-800/80 px-2.5 py-0.5 rounded-none">
                  <span>ENAC E-CAMPUS (COURSE ID 175) • HOMEWORK &amp; SELF-STUDY</span>
                </div>
                <h2 id="s3-homework-modal-title" class="text-lg sm:text-2xl font-bold text-white mt-1.5 leading-tight">
                  Semester 3 Weekly Homework Schedule
                </h2>
                <p class="text-xs sm:text-sm text-slate-300 font-normal mt-1 leading-relaxed max-w-2xl">
                  Please complete the following exercises during the upcoming weeks (matched to the Semester 3 program). Each week includes 2 designated exercises.
                </p>
              </div>
              <button type="button" onclick="window.closeHomeworkScheduleModal()" class="w-8 h-8 sm:w-9 sm:h-9 rounded-none bg-white/10 hover:bg-white/20 active:bg-white/30 text-white flex items-center justify-center transition-colors cursor-pointer shrink-0 text-base sm:text-lg font-bold" aria-label="Close modal">
                
              </button>
            </div>

            <!-- Scrollable Body -->
            <div class="p-4 sm:p-6 overflow-y-auto space-y-5 text-slate-800 text-xs sm:text-sm leading-relaxed">
              
              <!-- Top Banner with Moodle Action -->
              <div class="p-4 rounded-none bg-gradient-to-r from-sky-50 via-sky-50/60 to-sky-50/60 border border-sky-200/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div class="space-y-1">
                  <div class="flex items-center gap-2">
                    <span class="text-base leading-none"></span>
                    <span class="font-bold text-sky-950 text-xs sm:text-sm">ENAC e-Campus Portal • English S3 (Course 175)</span>
                  </div>
                  <p class="text-[11.5px] sm:text-xs text-slate-600 leading-relaxed font-normal">
                    Log in with your ENAC credentials to access listening audio tracks, interactive quizzes, and automated scoring.
                  </p>
                </div>
                <a href="${moodleUrl}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-none bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold transition-all shrink-0 no-underline cursor-pointer">
                  <span>Launch e-Campus (Course 175)</span>
                  <span class="text-xs">↗</span>
                </a>
              </div>

              <!-- Exercise Series Progression Overview -->
              <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-[11px]">
                <div class="p-2.5 rounded-none bg-slate-50 border border-slate-200/80 space-y-1">
                  <div class="font-bold text-slate-900 flex items-center gap-1.5">
                    <span class="w-2 h-2 rounded-none bg-sky-500"></span>
                    <span>PLT 1 – 8</span>
                  </div>
                  <div class="text-[10.5px] text-slate-500">Weeks 48–51 • 4 Weeks</div>
                </div>
                <div class="p-2.5 rounded-none bg-slate-50 border border-slate-200/80 space-y-1">
                  <div class="font-bold text-slate-900 flex items-center gap-1.5">
                    <span class="w-2 h-2 rounded-none bg-sky-600"></span>
                    <span>TLT 1 – 6</span>
                  </div>
                  <div class="text-[10.5px] text-slate-500">Weeks 01–03 • 3 Weeks</div>
                </div>
                <div class="p-2.5 rounded-none bg-slate-50 border border-slate-200/80 space-y-1">
                  <div class="font-bold text-slate-900 flex items-center gap-1.5">
                    <span class="w-2 h-2 rounded-none bg-sky-600"></span>
                    <span>ELT 1 – 8</span>
                  </div>
                  <div class="text-[10.5px] text-slate-500">Weeks 04–08 • 4 Weeks</div>
                </div>
                <div class="p-2.5 rounded-none bg-slate-50 border border-slate-200/80 space-y-1">
                  <div class="font-bold text-slate-900 flex items-center gap-1.5">
                    
                    <span>ALT 1 – 8</span>
                  </div>
                  <div class="text-[10.5px] text-slate-500">Weeks 09–12 • 4 Weeks</div>
                </div>
              </div>

              <!-- Detailed Weekly Schedule Table -->
              <div class="space-y-2">
                <div class="flex items-center justify-between px-1">
                  <span class="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-500">Weekly Exercise Schedule</span>
                  <span class="text-[10.5px] font-mono text-slate-400">Total: 30 Exercises • 2 per week</span>
                </div>

                <div class="border border-slate-200 rounded-none overflow-hidden">
                  <div class="overflow-x-auto">
                    <table class="w-full text-left text-xs border-collapse">
                      <thead>
                        <tr class="bg-slate-100 text-slate-700 font-bold border-b border-slate-200 text-[11px] font-mono uppercase tracking-wider">
                          <th class="py-2.5 px-3">Week</th>
                          <th class="py-2.5 px-3">Date</th>
                          <th class="py-2.5 px-3">Series</th>
                          <th class="py-2.5 px-3">Assigned Tasks</th>
                          <th class="py-2.5 px-3">Aligned Session Topic</th>
                          <th class="py-2.5 px-3 text-right">Status</th>
                        </tr>
                      </thead>
                      <tbody class="divide-y divide-slate-100">
                        ${sched.map(item => {
                          if (item.isHoliday) {
                            return `
                              <tr class="bg-slate-50/70 text-slate-500 italic text-[11.5px]">
                                <td colspan="6" class="py-2 px-3 text-center">
                                  ${item.text}
                                </td>
                              </tr>
                            `;
                          }
                          const isCurrent = item.isCurrent;
                          const seriesColor = item.series === 'PLT' ? 'bg-sky-100 text-sky-800 border-sky-200' :
                                              item.series === 'TLT' ? 'bg-sky-100 text-slate-800 border-sky-200' :
                                              item.series === 'ELT' ? 'bg-sky-100 text-slate-800 border-sky-200' :
                                              'bg-sky-50 text-[#0284c7] border-sky-200';
                          return `
                            <tr class="${isCurrent ? 'bg-sky-50/80 font-semibold' : 'hover:bg-slate-50/60'} transition-colors">
                              <td class="py-2.5 px-3 font-mono text-[11px] font-bold ${isCurrent ? 'text-sky-900' : 'text-slate-700'}">
                                ${item.week}
                              </td>
                              <td class="py-2.5 px-3 text-slate-500 font-mono text-[11px]">
                                ${item.date}
                              </td>
                              <td class="py-2.5 px-3">
                                <span class="inline-block px-1.5 py-0.5 rounded-none text-[10px] font-bold font-mono border ${seriesColor}">
                                  ${item.series}
                                </span>
                              </td>
                              <td class="py-2.5 px-3 font-mono font-bold ${isCurrent ? 'text-sky-950' : 'text-slate-900'}">
                                ${item.tasks}
                              </td>
                              <td class="py-2.5 px-3 text-slate-600">
                                ${item.topic}
                              </td>
                              <td class="py-2.5 px-3 text-right">
                                ${isCurrent ? `
                                  <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-none text-[10px] font-bold bg-sky-600 text-white">
                                    ● Current Week
                                  </span>
                                ` : `
                                  <span class="text-[10.5px] font-mono text-slate-400">Scheduled</span>
                                `}
                              </td>
                            </tr>
                          `;
                        }).join('')}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              <!-- Study Tips Box -->
              <div class="p-4 rounded-none bg-slate-50 border border-slate-200/80 space-y-1.5 text-[11.5px] text-slate-600">
                <div class="font-bold text-slate-900 flex items-center gap-1.5 text-xs">
                  <span class="font-mono uppercase tracking-wider text-slate-900">HOW TO APPROACH YOUR WEEKLY HOMEWORK</span>
                </div>
                <ul class="space-y-1 list-disc list-inside text-slate-600">
                  <li><strong>Regular Weekly Rhythm:</strong> Dedicate 45 to 60 minutes each week to complete your 2 designated tasks on e-Campus.</li>
                  <li><strong>Active Listening:</strong> Listen without looking at the transcript on your first attempt, then read along to verify missed technical terms.</li>
                  <li><strong>Portfolio Connection:</strong> Add any new technical words or challenging RT phrases directly into your digital portfolio.</li>
                </ul>
              </div>

            </div>

            <!-- Footer -->
            <div class="p-4 sm:p-5 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shrink-0">
              <div class="text-[11px] sm:text-xs text-slate-500">
                <span>Access your online tasks directly on </span>
                <a href="${moodleUrl}" target="_blank" rel="noopener noreferrer" class="text-sky-600 hover:text-sky-800 font-bold underline">ENAC e-Campus (Course 175) ↗</a>.
              </div>
              <button type="button" onclick="window.closeHomeworkScheduleModal()" class="w-full sm:w-auto px-5 py-2.5 rounded-none bg-slate-800 hover:bg-slate-800 active:bg-slate-950 text-white font-bold text-xs transition-colors cursor-pointer text-center">
                Close Schedule
              </button>
            </div>
          </div>
        `;
        document.body.appendChild(modal);
      }
      modal.classList.remove('hidden');
      document.body.style.overflow = 'hidden';
    };

    window.closeHomeworkScheduleModal = function() {
      const modal = document.getElementById('s3-homework-schedule-modal');
      if (modal) {
        modal.classList.add('hidden');
      }
      const resModal = document.getElementById('deck-resource-modal');
      const isResOpen = resModal && !resModal.classList.contains('hidden');
      const s3GuideModal = document.getElementById('s3-overview-guide-modal');
      const isS3GuideOpen = s3GuideModal && !s3GuideModal.classList.contains('hidden');
      if (!isResOpen && !isS3GuideOpen) {
        document.body.style.overflow = '';
      }
    };

