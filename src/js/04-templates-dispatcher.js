    function renderLessonActionStack(pdfHref, easaPanelId) {
      const btnCls = "no-print w-full inline-flex items-center justify-between gap-2 px-3 py-1.5 rounded-none text-xs font-semibold text-white bg-[#009FE3] hover:bg-[#0284c7] transition-colors cursor-pointer no-underline";
      const firstBtn = pdfHref
        ? `<a href="${pdfHref}" target="_blank" rel="noopener noreferrer" class="${btnCls}"><span class="inline-flex items-center gap-1.5"><svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg><span>Worksheet</span></span><span aria-hidden="true">&rarr;</span></a>`
        : `<button type="button" onclick="window.printLessonContent()" class="${btnCls}"><span class="inline-flex items-center gap-1.5"><svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4H7v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"/></svg><span>Print / Save Lesson PDF</span></span><span aria-hidden="true">&rarr;</span></button>`;
      const secondBtn = easaPanelId
        ? `<button type="button" onclick="var el=document.getElementById('${easaPanelId}'); if(el){el.scrollIntoView({behavior:'smooth', block:'start'});}" class="${btnCls}"><span class="inline-flex items-center gap-1.5"><svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg><span>EASA Docs</span></span><span aria-hidden="true">&rarr;</span></button>`
        : `<button type="button" onclick="openSessionOverviewModal(modalState.modNum, modalState.sessionNum)" class="${btnCls}"><span class="inline-flex items-center gap-1.5"><svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg><span>Overview &amp; Speaking Task</span></span><span aria-hidden="true">&rarr;</span></button>`;
      return `
        <div class="no-print flex flex-col gap-1.5 w-full sm:w-56 shrink-0">
          ${firstBtn}
          ${secondBtn}
          <button type="button" onclick="openVocabActivitiesModal()" class="${btnCls}">
            <span class="inline-flex items-center gap-1.5"><svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"/></svg><span>Vocabulary Activities</span></span>
            <span aria-hidden="true">&rarr;</span>
          </button>
        </div>`;
    }

    function renderActivityInstructions(act, theme) {
      if (!act) return "";
      const badges = Array.isArray(act.modeBadges) ? act.modeBadges : [];
      const steps = Array.isArray(act.instructions) ? act.instructions : [];
      const deliverable = act.deliverable || "";
      const teacherNotes = act.teacherNotes || "";

      if (badges.length === 0 && steps.length === 0 && !deliverable && !teacherNotes) {
        return "";
      }

      let html = '<div class="border-0 sm:border sm:border-slate-200/90 bg-transparent sm:bg-slate-50/70 px-0 py-2 sm:p-3.5 space-y-2.5 sm:space-y-3 mb-3 text-left rounded-none">';

      // 1. Activity Mode Pills Bar
      if (badges.length > 0) {
        let badgePills = "";
        badges.forEach(b => {
          let text = "";
          if (typeof b === "object" && b !== null) {
            text = b.label || b.name || b.text || "";
          } else {
            text = String(b || "");
          }
          if (text && !text.toLowerCase().includes("timing")) {
            badgePills += '<span class="inline-flex items-center px-2 sm:px-2.5 py-0.5 rounded-none text-[10.5px] sm:text-[11px] font-semibold bg-slate-100/80 sm:bg-white text-slate-700 border border-slate-200">' + text + '</span>';
          }
        });
        if (badgePills) {
          html += '<div class="flex flex-wrap items-center gap-1.5">';
          html += '<span class="text-[10px] font-mono font-semibold uppercase tracking-wider text-slate-500 mr-1">Activity Mode:</span>';
          html += badgePills;
          html += '</div>';
        }
      }

      // 2. Student Action Steps & Deliverable
      if (steps.length > 0 || deliverable) {
        html += '<div class="border-t border-slate-200 sm:border sm:border-sky-200 bg-transparent sm:bg-white px-0 pt-2.5 pb-2 sm:p-3 rounded-none space-y-2">';
        html += '<div class="flex items-center gap-2 text-slate-900 border-b border-slate-200 pb-1.5">';
        html += '<svg width="15" height="15" class="text-[#0284c7] shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"/></svg>';
        html += '<span class="text-xs font-bold uppercase tracking-wide text-slate-900">Student Instructions &amp; Action Steps</span>';
        html += '</div>';

        if (steps.length > 0) {
          html += '<ol class="space-y-1.5 text-xs text-slate-700 leading-relaxed pl-1">';
          steps.forEach(st => {
            let stepHtml = "";
            if (typeof st === "object" && st !== null) {
              const prefix = st.step || st.title || "";
              const detail = st.detail || st.desc || st.text || "";
              stepHtml = (prefix ? '<strong class="text-slate-900 font-semibold">' + prefix + ':</strong> ' : "") + detail;
            } else {
              stepHtml = String(st || "");
            }
            html += '<li class="flex items-start gap-2">';
            html += '<span class="w-1.5 h-1.5 rounded-none bg-[#009FE3] shrink-0 mt-1.5"></span>';
            html += '<span>' + stepHtml + '</span>';
            html += '</li>';
          });
          html += '</ol>';
        }

        if (deliverable) {
          html += '<div class="mt-2 pt-2 border-t border-slate-200 flex items-start gap-2 text-xs">';
          html += '<span class="px-2 py-0.5 rounded-none text-[10px] font-mono font-semibold uppercase tracking-wider text-[#0284c7] bg-sky-50 border border-sky-200 shrink-0 mt-0.5">Expected Output</span>';
          html += '<span class="text-slate-800 font-medium">' + deliverable + '</span>';
          html += '</div>';
        }

        html += '</div>';
      }

      // 3. Collapsible Teacher Tips & Speaking Prompts
      if (teacherNotes && (typeof teacherNotes !== "object" || (Array.isArray(teacherNotes) ? teacherNotes.length > 0 : Object.keys(teacherNotes).length > 0))) {
        html += '<details class="group rounded-none border border-slate-200 bg-slate-50 p-2.5 transition-colors text-xs">';
        html += '<summary class="flex items-center justify-between font-semibold text-slate-900 cursor-pointer select-none">';
        html += '<span class="flex items-center gap-2">';
        html += '<svg width="15" height="15" class="text-[#0284c7] shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/></svg>';
        html += '<span>Teacher Tips &amp; Speaking Prompts</span>';
        html += '</span>';
        html += '<span class="text-[11px] text-slate-600 font-semibold group-open:rotate-180 transition-transform duration-200">▾</span>';
        html += '</summary>';
        html += '<div class="mt-2 pt-2 border-t border-slate-200 text-slate-700 leading-relaxed pl-6 space-y-1">';
        if (Array.isArray(teacherNotes)) {
          teacherNotes.forEach(tn => {
            html += '<p class="flex items-start gap-1.5"><span class="text-[#0284c7] font-bold">&bull;</span><span>' + tn + '</span></p>';
          });
        } else {
          html += teacherNotes;
        }
        html += '</div>';
        html += '</details>';
      }

      html += '</div>';
      return html;
    }

    function renderLessonContentTab(sessionData, theme) {
      if (modalState.modNum === 2) {
        if (modalState.sessionNum === 1) {
          renderAas2LessonContentTabSession1(sessionData, theme);
        } else if (modalState.sessionNum === 2) {
          renderAas2LessonContentTabSession2(sessionData, theme);
        } else if (modalState.sessionNum === 3) {
          renderAas2LessonContentTabSession3(sessionData, theme);
        } else {
          renderAas2LessonContentTabSession4(sessionData, theme);
        }
        return;
      }

      if (modalState.modNum === 3) {
        if (modalState.sessionNum === 1) {
          renderAas3LessonContentTabSession1(sessionData, theme);
        } else if (modalState.sessionNum === 2) {
          renderAas3LessonContentTabSession2(sessionData, theme);
        } else if (modalState.sessionNum === 3) {
          renderAas3LessonContentTabSession3(sessionData, theme);
        } else if (modalState.sessionNum === 4) {
          renderAas3LessonContentTabSession4(sessionData, theme);
        }
        return;
      }

      if (modalState.sessionNum === 1) {
        renderLessonContentTabSession1(sessionData, theme);
      } else if (modalState.sessionNum === 2) {
        renderLessonContentTabSession2(sessionData, theme);
      } else if (modalState.sessionNum === 3) {
        renderLessonContentTabSession3(sessionData, theme);
      } else if (modalState.sessionNum === 4) {
        renderLessonContentTabSession4(sessionData, theme);
      } else if (modalState.sessionNum === 5) {
        renderLessonContentTabSession5(sessionData, theme);
      } else if (modalState.sessionNum === 6) {
        renderLessonContentTabSession6(sessionData, theme);
      } else if (modalState.sessionNum === 7) {
        renderLessonContentTabSession7(sessionData, theme);
      } else {
        renderLessonContentTabSession4(sessionData, theme);
      }
    }

