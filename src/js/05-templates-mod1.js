/**
 * Renders the introductory Session Briefing & Pedagogical Roadmap banner
 * placed under the hero image banner across Sessions 1 to 6.
 * Zero-Bloat Data-Driven Architecture: pulls dynamically from courseData.
 * Complies with Rule 1.I (Zero jargon, no faculty) and Rule 1.Q (Zero timings, teacher pacing autonomy).
 */
function renderSessionBriefingBanner(sessionInput, theme) {
  let sessionData = sessionInput;
  if (typeof sessionInput === 'number' || typeof sessionInput === 'string') {
    const sNum = String(sessionInput);
    if (typeof COURSE_DATA !== 'undefined' && COURSE_DATA['1'] && COURSE_DATA['1'].sessions) {
      sessionData = COURSE_DATA['1'].sessions[sNum] || {};
    } else if (typeof window !== 'undefined' && window.COURSE_DATA && window.COURSE_DATA['1'] && window.COURSE_DATA['1'].sessions) {
      sessionData = window.COURSE_DATA['1'].sessions[sNum] || {};
    }
  }
  if (!sessionData) return '';

  const ov = sessionData.overview || {};
  const intro = ov.intro || (typeof ov === 'string' ? ov : '') || (sessionData.lessonContent?.hero?.subtitle || '');
  const objs = (sessionData.objectives?.items || []).slice(0, 4);
  const rawParts = sessionData.lessonPlan?.items || sessionData.lessonPlan?.parts || sessionData.lessonPlan?.structure || [];
  const heroTitle = sessionData.lessonContent?.hero?.title || sessionData.title || sessionData.session || 'Session Overview';
  const primaryColor = (theme && theme.primary) || '#1d4ed8';

  return `
      <!-- Session Context & Pedagogical Roadmap Grid -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-3.5">
        <!-- Left: Operational Context & Spoken Goals -->
        <div class="lg:col-span-7 bg-white border border-slate-200 rounded-none p-4 sm:p-5 flex flex-col justify-between space-y-3.5">
            <div class="space-y-1.5">
              <div class="flex items-center gap-2">
                <span class="text-[10.5px] font-bold font-mono uppercase tracking-wider text-slate-500">SESSION BRIEFING • OPERATIONAL CONTEXT</span>
              </div>
              <h4 class="text-sm sm:text-base font-black text-slate-900">${heroTitle}</h4>
              ${intro ? `<p class="text-xs sm:text-[12.5px] text-slate-600 leading-relaxed">${intro}</p>` : ''}
            </div>

            ${objs.length > 0 ? `
              <div class="pt-2.5 border-t border-slate-100 space-y-1.5">
                <div class="flex items-center gap-2">
                  <span class="text-xs"></span>
                  <span class="text-[10px] font-black uppercase tracking-wider text-slate-700">Core Spoken Objectives (B2 Standards)</span>
                </div>
                <ul class="space-y-1 text-xs text-slate-700">
                  ${objs.map(obj => `
                    <li class="flex items-start gap-1.5">
                      <span class="text-blue-600 font-bold mt-0.5">•</span>
                      <span><strong class="text-slate-900">${obj.title || ('Objective ' + obj.num)}:</strong> ${obj.description || ''}</span>
                    </li>
                  `).join('')}
                </ul>
              </div>
            ` : ''}
          </div>

          <!-- Right: How This Session Works & Progression -->
          <div class="lg:col-span-5 bg-white border border-slate-200 rounded-none p-4 sm:p-5 flex flex-col justify-between space-y-3">
            <div class="space-y-2">
              <div class="flex items-center gap-2">
                <span class="text-xs"></span>
                <span class="text-[10.5px] font-black uppercase tracking-wider text-slate-500">How This Session Works</span>
              </div>
              <div class="p-2.5 bg-sky-50/70 border border-sky-200 rounded-none text-xs text-slate-900 space-y-1">
                <div class="flex items-center gap-1.5 font-bold text-[#0284c7]">
                  <svg width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/></svg>
                  <span>Spoken Focus &amp; Teacher Pacing</span>
                </div>
                <p class="text-[11px] text-slate-700 leading-relaxed">
                  Active conversation and spoken confidence come first. Classroom teachers adapt pacing, discussion depth, and may omit sections to match student flow.
                </p>
              </div>
            </div>

            ${rawParts.length > 0 ? `
              <div class="space-y-1.5">
                <div class="flex items-center justify-between">
                  <span class="text-[9.5px] font-black uppercase tracking-wider text-slate-500">Stage Progression</span>
                  <span class="text-[9.5px] font-semibold text-slate-400">${rawParts.length} Stages</span>
                </div>
                <div class="space-y-1 max-h-48 overflow-y-auto pr-1">
                  ${rawParts.map((p, idx) => {
                    let partLabel = p.num || p.part || ('Part ' + (idx + 1));
                    if (partLabel.includes(':')) {
                      partLabel = partLabel.split(':')[0].trim();
                    }
                    const rawTitle = p.title || p.part || p.focus || '';
                    const cleanTitle = rawTitle.replace(/^Part\s*\d+[A-Z]?\s*:\s*/i, '');
                    return `
                      <div class="flex items-center justify-between text-[10.5px] p-1.5 bg-white border border-slate-200/80 rounded-none">
                        <div class="flex items-center gap-1.5 min-w-0">
                          <span class="text-[9px] font-black px-1.5 py-0.5 rounded-none text-white shrink-0" style="background-color: ${primaryColor};">${partLabel}</span>
                          <span class="font-bold text-slate-800 truncate">${cleanTitle || rawTitle}</span>
                        </div>
                      </div>
                    `;
                  }).join('')}
                </div>
              </div>
            ` : ''}
          </div>
        </div>`;
}

function renderModule1SessionLaunchpad(sessionNum, sessionData, theme, briefingHtml) {
      const bodyEl = document.getElementById('modal-body');
      if (!bodyEl) return;
      const easaBase = 'https://powerforcemotiondrive-pixel.github.io/ENAC_docs/EASA/';

      const configs = {
        1: {
          title: 'EASA Document Architecture & Regulatory Hierarchy',
          subtitle: 'Mapping the 4-Tier Legal Stack, Live EASA PDF Navigation, Hard Law vs. Soft Law & AltMoC',
          formatLabel: 'Hour 1 EASA Architecture &bull; Hour 2 MTF Speaking Studio',
          pdfFile: 'GSEA_S3_M1_S1_Lesson_Worksheet.pdf',
          easaDocs: [
            { tag: 'PDF 1 &bull; Reg. (EU) 2017/373', title: 'Easy Access Rules for ATM/ANS', desc: 'Cover Regulation, Annex III (ATM/ANS.OR), and Annex IV (Part-ATS).', url: easaBase + 'EASA_EAR_ATM-ANS.pdf' },
            { tag: 'PDF 2 &bull; Reg. (EU) No 139/2014', title: 'Easy Access Rules for Aerodromes', desc: 'Part-ADR.AR, Part-ADR.OR, and Part-ADR.OPS.', url: easaBase + 'EASA_EAR_Aerodromes_139-2014_Apr2022.pdf' }
          ]
        },
        2: {
          title: 'Decoding the EASA Alphanumeric Matrix & Real-World Case Application',
          subtitle: 'The Postal Code / GPS Method, Six Live EASA PDF Lookups & 45-Second Operational Handovers',
          formatLabel: 'Hour 1 Alphanumeric GPS &bull; Hour 2 News Gap-Fill',
          pdfFile: 'GSEA_S3_M1_S2_Lesson_Worksheet.pdf',
          easaDocs: [
            { tag: 'PDF 1 &bull; Reg. (EU) 2017/373', title: 'Easy Access Rules for ATM/ANS', desc: 'Part-ATM/ANS.OR, Part-ATS, Part-MET, and Part-CNS.', url: easaBase + 'EASA_EAR_ATM-ANS.pdf' },
            { tag: 'PDF 2 &bull; Reg. (EU) No 139/2014', title: 'Easy Access Rules for Aerodromes', desc: 'Part-ADR.AR, Part-ADR.OR, and Part-ADR.OPS.', url: easaBase + 'EASA_EAR_Aerodromes_139-2014_Apr2022.pdf' },
            { tag: 'PDF 3 &bull; Reg. (EU) 2015/340', title: 'Easy Access Rules for ATCO Licensing', desc: 'Part-ATCO, Subpart A–D endorsements & medicals.', url: easaBase + 'EASA_EAR_ATCO_Licensing_Certification_Nov2026.pdf' },
            { tag: 'PDF 4 &bull; Reg. (EU) No 923/2012', title: 'Easy Access Rules for SERA', desc: 'Standardised European Rules of the Air & VMC.', url: easaBase + 'EASA_EAR_SERA.pdf' }
          ]
        },
        3: {
          title: 'The Language of Obligation & Aeronautical Picture Investigation',
          subtitle: 'Separating Mandatory Hard Law (shall), Soft Law (should), and Discretion (may) + 4 Aeronautical Scenes',
          formatLabel: 'Hour 1 Shall/Should/May &bull; Hour 2 Picture Investigation',
          pdfFile: 'GSEA_S3_M1_S3_Lesson_Worksheet.pdf',
          easaDocs: [
            { tag: 'PDF 1 &bull; Reg. (EU) 2015/340', title: 'Easy Access Rules for ATCO Licensing', desc: 'Part-ATCO OJTI, STDI, Assessor & ELP rules.', url: easaBase + 'EASA_EAR_ATCO_Licensing_Certification_Nov2026.pdf' },
            { tag: 'PDF 2 &bull; Reg. (EU) 2017/373', title: 'Easy Access Rules for ATM/ANS', desc: 'ATS.OR, ATM/ANS.OR, and Part-CNS clauses.', url: easaBase + 'EASA_EAR_ATM-ANS.pdf' },
            { tag: 'PDF 3 &bull; Reg. (EU) No 139/2014', title: 'Easy Access Rules for Aerodromes', desc: 'ADR.OPS.B.015 & ADR.OPS.B.025 (Apron & Fuelling).', url: easaBase + 'EASA_EAR_Aerodromes_139-2014_Apr2022.pdf' },
            { tag: 'PDF 4 &bull; Reg. (EU) No 923/2012', title: 'Easy Access Rules for SERA', desc: 'SERA.11000 distress/urgency calls & air ops cross-checks.', url: easaBase + 'EASA_EAR_SERA.pdf' }
          ]
        },
        4: {
          title: 'Navigating AMC & GM for Operational Problem-Solving & Real-World Incident Case Studies',
          subtitle: '3-Step Regulatory Search (IR → AMC → GM), Ops Desk Phone Roleplay & Four Historical Incident Dossiers',
          formatLabel: 'Hour 1 AMC/GM Ops Desk &bull; Hour 2 Incident Case Studies',
          pdfFile: 'GSEA_S3_M1_S4_Lesson_Worksheet.pdf',
          easaDocs: [
            { tag: 'PDF 1 &bull; Reg. (EU) 2017/373', title: 'Easy Access Rules for ATM/ANS', desc: 'Annex III (ATM/ANS.OR), Annex IV (Part-ATS), Annex VI (Part-AIS).', url: easaBase + 'EASA_EAR_ATM-ANS.pdf' },
            { tag: 'PDF 2 &bull; Reg. (EU) No 139/2014', title: 'Easy Access Rules for Aerodromes', desc: 'ADR.OPS.A.005 (NOTAM) & ADR.OPS.B.005 (Emergency Planning).', url: easaBase + 'EASA_EAR_Aerodromes_139-2014_Apr2022.pdf' },
            { tag: 'PDF 3 &bull; Reg. (EU) No 923/2012', title: 'Easy Access Rules for SERA', desc: 'SERA.14001 & SERA.14055 (Radiotelephony & Readbacks).', url: easaBase + 'EASA_EAR_SERA.pdf' }
          ]
        },
        5: {
          title: 'Analyzing Regulatory Changes (EASA NPAs) & Real-World Rulemaking Case Studies',
          subtitle: 'NPA Track-Diff Analysis, 60-Second CRT Stakeholder Pitches & Four Real-World Rulemaking Case Studies',
          formatLabel: 'Hour 1 EASA NPAs &bull; Hour 2 Rulemaking Case Studies',
          pdfFile: 'GSEA_S3_M1_S5_Lesson_Worksheet.pdf',
          easaDocs: [
            { tag: 'PDF 1 &bull; Reg. (EU) 2017/373', title: 'Easy Access Rules for ATM/ANS', desc: 'ATM/ANS.OR.A.045 functional system changes & ATS.TR.210.', url: easaBase + 'EASA_EAR_ATM-ANS.pdf' },
            { tag: 'PDF 2 &bull; Reg. (EU) 2015/340', title: 'Easy Access Rules for ATCO Licensing', desc: 'ATCO.D.055 unit refresher training & STD rules.', url: easaBase + 'EASA_EAR_ATCO_Licensing_Certification_Nov2026.pdf' },
            { tag: 'PDF 3 &bull; Reg. (EU) No 139/2014', title: 'Easy Access Rules for Aerodromes', desc: 'ADR.OPS.A.060 / B.035 (GRF) & ADR.OPS.B.015 (UAS monitoring).', url: easaBase + 'EASA_EAR_Aerodromes_139-2014_Apr2022.pdf' },
            { tag: 'PDF 4 &bull; Reg. (EU) No 923/2012', title: 'Easy Access Rules for SERA', desc: 'Wake turbulence separation & airspace rulemaking cross-checks.', url: easaBase + 'EASA_EAR_SERA.pdf' }
          ]
        },
        6: {
          title: 'Capstone Simulation — Operational Incident & Executive Briefing',
          subtitle: '08:15 UTC Multi-PDF Crisis Room, 20-Point APC Briefing Rubric, DSAC CAP Memo & 6-Round Speed-Lookup Relay',
          formatLabel: 'Hour 1 Capstone Crisis &bull; Hour 2 CAP Memo &amp; Relay',
          pdfFile: 'GSEA_S3_M1_S6_Lesson_Worksheet.pdf',
          easaDocs: [
            { tag: 'PDF 1 &bull; Reg. (EU) No 376/2014', title: 'Easy Access Rules for Occurrence Reporting', desc: 'Art. 4(1) & 4(6) + Reg. 2015/1018 Annex II & III (72h reporting).', url: easaBase + 'EASA_EAR_Occurrence_Reporting_376-2014_Dec2022.pdf' },
            { tag: 'PDF 2 &bull; Reg. (EU) 2017/373', title: 'Easy Access Rules for ATM/ANS', desc: 'ATM/ANS.OR.A.040 / A.045 & ATS.OR.135 contingency rules.', url: easaBase + 'EASA_EAR_ATM-ANS.pdf' },
            { tag: 'PDF 3 &bull; Reg. (EU) No 139/2014', title: 'Easy Access Rules for Aerodromes', desc: 'ADR.OPS.B.045 (LVP), ADR.OPS.B.015 & ADR.AR.C.055.', url: easaBase + 'EASA_EAR_Aerodromes_139-2014_Apr2022.pdf' },
            { tag: 'PDF 4 &bull; Reg. (EU) No 923/2012', title: 'Easy Access Rules for SERA & Part-ATCO', desc: 'SERA.8015 procedural separation & cross-module relay rules.', url: easaBase + 'EASA_EAR_SERA.pdf' }
          ]
        }
      };

      const cfg = configs[sessionNum] || configs[1];
      const title = (sessionData && sessionData.title) || cfg.title;
      const docsGridCols = cfg.easaDocs.length === 2 ? 'sm:grid-cols-2' : (cfg.easaDocs.length === 3 ? 'sm:grid-cols-3' : 'sm:grid-cols-2 lg:grid-cols-4');

      bodyEl.innerHTML = `
        <div class="space-y-5 printable-lesson-container">
          <!-- 1. AT Module 1 • Session X -->
          <div class="bg-white border border-slate-200 rounded-none">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 sm:p-5 bg-white">
              <div class="min-w-0 space-y-1">
                <span class="font-mono text-[10.5px] font-semibold uppercase tracking-wider text-[#009FE3] block">AT Module 1 &bull; Session ${sessionNum}</span>
                <h3 class="text-lg sm:text-xl font-bold tracking-tight text-slate-900">${title}</h3>
                <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">${cfg.subtitle}</p>
              </div>
              ${renderLessonActionStack(DOCS_BASE_URL + cfg.pdfFile, 'easa-docs-panel-s' + sessionNum)}
            </div>
            <div class="px-4 sm:px-5 py-2.5 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-600">
              <div class="flex flex-wrap items-center gap-2">
                <span class="font-semibold text-slate-800">Target Level:</span>
                <span class="font-mono text-[11px] font-semibold bg-sky-50 text-[#0284c7] border border-sky-200 px-2 py-0.5 rounded-none">CEFR B2</span>
                <span class="text-slate-400">&bull;</span>
                <span class="font-semibold text-slate-800">Role Context:</span>
                <span class="text-slate-600">GSEA / TSEEAC</span>
              </div>
              <div class="flex items-center gap-1.5">
                <span class="font-semibold text-slate-800">Format:</span>
                <span class="font-mono font-semibold text-slate-900">${cfg.formatLabel}</span>
              </div>
            </div>
          </div>

          <!-- 2. Live Reference Library • Direct PDF Access -->
          <div id="easa-docs-panel-s${sessionNum}" class="no-print p-4 sm:p-5 bg-white border border-slate-200 border-l-4 border-l-[#009FE3] rounded-none space-y-3">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 pb-2.5">
              <div>
                <span class="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#0284c7] block">Live Reference Library &bull; Direct PDF Access</span>
                <h4 class="text-sm font-bold text-slate-900">Official EASA Easy Access Rules (Open in Split-Screen)</h4>
              </div>
              <a href="${DOCS_BASE_URL + cfg.pdfFile}" target="_blank" class="font-mono text-[11px] font-semibold text-[#0284c7] hover:underline shrink-0">Open Full Session ${sessionNum} Worksheet PDF &rarr;</a>
            </div>
            <div class="grid grid-cols-1 ${docsGridCols} gap-2.5 text-xs">
              ${cfg.easaDocs.map(d => `
                <a href="${d.url}" target="_blank" class="flex flex-col justify-between gap-1.5 p-3 bg-sky-50/80 border border-sky-200 hover:bg-sky-100 transition-colors">
                  <div>
                    <span class="font-mono text-[10px] font-semibold uppercase text-[#0284c7] block">${d.tag}</span>
                    <span class="font-bold text-slate-900 block mt-0.5">${d.title}</span>
                    <span class="text-[11px] text-slate-600 block mt-1 leading-snug">${d.desc}</span>
                  </div>
                  <span class="font-mono text-[10.5px] text-[#0284c7] font-semibold">Open PDF &rarr;</span>
                </a>
              `).join('')}
            </div>
          </div>

          <!-- 3. How This Session Works -->
          ${typeof briefingHtml === 'string' ? briefingHtml : renderSessionBriefingBanner(sessionData, theme)}

          <!-- 4. MTF Spoken Practice Studio (Pop-Up Launcher) -->
          <div class="no-print p-4 sm:p-5 bg-white border border-slate-200 border-l-4 border-l-[#009FE3] rounded-none flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div class="space-y-1.5 min-w-0">
              <span class="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#0284c7] block">Hour 2 &bull; Module 2 MTF Bridge</span>
              <h4 class="text-sm sm:text-base font-bold text-slate-900">MTF Spoken Practice Studio</h4>
              <p class="text-xs text-slate-600 leading-relaxed">Launch the interactive Hour 2 speaking studio in a pop-up window: Picture Description, Short Aviation News Summaries, and Real-World Case Studies.</p>
            </div>
            <button type="button" onclick="if(window.openMtfStudioModal){window.openMtfStudioModal(${sessionNum});}" class="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#009FE3] hover:bg-[#0284c7] text-white text-xs font-bold tracking-wide transition-colors cursor-pointer shrink-0 rounded-none">
              <span>Open MTF Spoken Practice Studio</span>
              <span>&rarr;</span>
            </button>
          </div>

          <!-- 5. Pair Vocabulary Games (Optional Booster) -->
          ${typeof window.renderPairVocabGamesCard === 'function' ? window.renderPairVocabGamesCard() : ''}
        </div>
      `;
    }

    function renderLessonContentTabSession1(sessionData, theme) {
      return renderModule1SessionLaunchpad(1, sessionData, theme, renderSessionBriefingBanner(sessionData, theme));
    }

    function renderLessonContentTabSession2(sessionData, theme) {
      return renderModule1SessionLaunchpad(2, sessionData, theme, renderSessionBriefingBanner(sessionData, theme));
    }

    function renderLessonContentTabSession3(sessionData, theme) {
      return renderModule1SessionLaunchpad(3, sessionData, theme, renderSessionBriefingBanner(sessionData, theme));
    }

    function renderLessonContentTabSession4(sessionData, theme) {
      return renderModule1SessionLaunchpad(4, sessionData, theme, renderSessionBriefingBanner(sessionData, theme));
    }

    function renderLessonContentTabSession5(sessionData, theme) {
      return renderModule1SessionLaunchpad(5, sessionData, theme, renderSessionBriefingBanner(sessionData, theme));
    }

    function renderLessonContentTabSession6(sessionData, theme) {
      return renderModule1SessionLaunchpad(6, sessionData, theme, renderSessionBriefingBanner(sessionData, theme));
    }
    function renderLessonContentTabSession7(sessionData, theme) {
      const bodyEl = document.getElementById('modal-body');
      const accent = theme.accent || '#2563eb';
      const primary = theme.primary || '#1e3a8a';
      const primaryDark = theme.primaryDark || '#0f172a';

      const content = sessionData.lessonContent || {};
      const hero = content.hero || {};
      const opening = content.openingSession || {};
      const diag = opening.diagnostic || [];
      const arch = content.presentationSimulation || content.architecture || {};
      const stages = arch.stages || [];
      const toolkit = content.facilitationToolkit || {};
      const categories = toolkit.categories || [];
      const clinic = content.languageClinic || {};
      const drills = clinic.drills || [];
      const rubric = content.evaluationRubric || {};
      const criteria = rubric.criteria || [];
      const bands = rubric.performanceBands || [];
      const safety = content.safetyCheck || {};
      const debrief = content.closingDebrief || content.closingReview || content.notesDebrief || {};

      bodyEl.innerHTML = `
        <div class="space-y-6 printable-lesson-container">
          <!-- Printable Action Bar -->
          <div class="no-print flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 bg-white border border-slate-200 rounded-xl shadow-xs">
            <div>
              <div class="flex items-center gap-2">
                <span class="text-white text-[10px] font-black px-2 py-0.5 rounded shadow-xs" style="background-color: ${primary};">DIGITAL WORKSHEET</span>
                <span class="text-xs font-bold text-slate-700">AT Module 1 &bull; Session 7</span>
              </div>
              <h3 class="text-sm sm:text-base font-black text-slate-900 mt-1">${hero.title || 'Session 7: EASA Regulatory Extract & Class Activity Evaluation'}</h3>
            </div>
            <a href="docs/GSEA_S3_M1_S7_Lesson_Worksheet.pdf" target="_blank" class="inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-lg text-xs font-bold text-white bg-blue-700 hover:bg-blue-800 shadow-xs transition-all cursor-pointer shrink-0">
              <svg width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>
              <span>Lesson Worksheet (PDF)</span>
              <span aria-hidden="true">&rarr;</span>
            </a>
          </div>

          <!-- Hero Header Card -->
          <div class="relative overflow-hidden rounded-2xl border border-slate-200/80 shadow-md bg-slate-900 text-white">
            <div class="absolute inset-0 z-0">
              <img src="images/s3_s7_peer_lesson_delivery.jpg" alt="Session 7 Peer Teaching" class="w-full h-full object-cover opacity-25 filter brightness-90">
              <div class="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900/90 to-transparent"></div>
            </div>
            <div class="relative z-10 p-5 sm:p-7 space-y-3">
              <div class="flex flex-wrap items-center gap-2">
                <span class="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider text-amber-300 bg-amber-950/80 border border-amber-600/50">
                  ${hero.badge || 'Formative Evaluation 1 • Technical English (AT • LV125E)'}
                </span>
                <span class="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider text-emerald-300 bg-emerald-950/80 border border-emerald-600/50">
                  30-Minute Team Lessons
                </span>
                <span class="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider text-sky-300 bg-sky-950/80 border border-sky-600/50">
                  Graded out of 20 Points
                </span>
              </div>
              <div>
                <h3 class="text-lg sm:text-2xl font-black text-white tracking-tight">${hero.title || 'Session 7: EASA Regulatory Extract & Class Activity Evaluation'}</h3>
                <p class="text-xs sm:text-sm text-slate-300 max-w-2xl mt-1 leading-relaxed">
                  ${hero.subtitle || 'Student teams of up to 4 take the floor to deliver an engaging 30-minute interactive session based on an authentic EASA regulatory extract.'}
                </p>
              </div>
              <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 text-xs border-t border-slate-800/80">
                ${(hero.metrics || [
                  { label: "Format", val: "30-Min Lessons" },
                  { label: "Grading", val: "20 Points (FE1)" },
                  { label: "Teams", val: "3 to 4 Instructors" },
                  { label: "Standard", val: "CEFR B2 Spoken" }
                ]).map(m => `
                  <div class="border-l-2 border-amber-400 pl-2.5">
                    <span class="text-[10px] uppercase font-bold text-slate-400 block tracking-wider">${m.label}</span>
                    <span class="text-xs sm:text-sm font-black text-amber-300">${m.val}</span>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>

          <!-- Part 1: Entry Diagnostic Spot-Check -->
          <div class="p-4 sm:p-5 bg-white border border-slate-200 rounded-xl shadow-xs space-y-4">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 pb-3">
              <div class="flex items-center gap-2">
                <span class="text-white text-xs font-black px-2.5 py-1 rounded-md shadow-xs" style="background-color: ${primary};">Part 1</span>
                <div>
                  <h4 class="text-sm sm:text-base font-black text-slate-900">${opening.title || 'EASA Extract Breakdown & Interactive Class Activity Guidelines'}</h4>
                  <p class="text-[11px] text-slate-500">${opening.desc || 'Review the 4 core steps for leading your 30-minute interactive session with your classmates.'}</p>
                </div>
              </div>
              <span class="text-[11px] font-bold text-amber-700 bg-amber-50 border border-amber-200 px-2.5 py-1 rounded-full shrink-0">Session 7 Activity Steps</span>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              ${(diag.length ? diag : [
                {
                  num: 1,
                  question: "Step 1: Spoken Breakdown of the EASA Extract",
                  answer: "Present your chosen EASA extract clearly. Explain what regulatory domain it covers, what the main safety requirement is, and why it matters in real aerodrome operations. Do not read aloud from slides or notes!"
                },
                {
                  num: 2,
                  question: "Step 2: Teach 3 to 5 New Technical Words",
                  answer: "Highlight 3 to 5 key specialized terms from your extract. Explain what each word means in plain English and give a clear operational example so your classmates can understand and use it."
                },
                {
                  num: 3,
                  question: "Step 3: Lead Interactive Classmate Exercises",
                  answer: "Distribute or project little exercises for your classmates to complete (reading comprehension questions, a quick true/false quiz, definition matching, or pair discussion). Creativity and imagination are strongly encouraged!"
                },
                {
                  num: 4,
                  question: "Step 4: Classroom Wrap-Up & Final Teacher Feedback",
                  answer: "Check answers with the class, answer questions, and summarize the key safety takeaway. In the final minutes of class, the teacher delivers constructive feedback and spoken language corrections."
                }
              ]).map((d, dIdx) => `
                <div class="p-3.5 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
                  <div class="flex items-start gap-2">
                    <span class="w-5 h-5 rounded-full flex items-center justify-center text-white text-[11px] font-black shrink-0" style="background-color: ${accent};">${d.num || (dIdx + 1)}</span>
                    <p class="text-xs font-bold text-slate-800 leading-snug">${d.question}</p>
                  </div>
                  <div class="pt-1.5 border-t border-slate-200/60">
                    <details class="group cursor-pointer" open>
                      <summary class="text-[11px] font-bold text-blue-700 hover:text-blue-900 select-none flex items-center justify-between">
                        <span>Delivery Guidelines</span>
                        <span class="group-open:rotate-180 transition-transform text-xs">&darr;</span>
                      </summary>
                      <p class="mt-2 text-xs text-slate-700 bg-white p-2.5 rounded-lg border border-slate-200 leading-relaxed font-sans">
                        ${d.answer}
                      </p>
                    </details>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>

          <!-- Part 2: 4-Step 30-Minute Activity Flow -->
          <div class="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 shadow-xs space-y-3">
            <div class="flex items-center justify-between pb-2 border-b border-slate-200">
              <div class="flex items-center gap-2">
                <span class="text-white text-xs font-black px-2.5 py-1 rounded-md shadow-xs" style="background-color: ${primary};">Part 2</span>
                <h4 class="text-xs sm:text-sm font-bold text-slate-900 uppercase tracking-wide">
                  ${arch.title || 'The 30-Minute Activity Flow (4 Steps)'}
                </h4>
              </div>
              <span class="text-[11px] font-semibold text-slate-400">Zero Rigid Timings • Complete Facilitation Flow</span>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              ${(stages.length ? stages : [
                { stage: "Step 1", name: "Extract Spoken Breakdown", badge: "Step 1", desc: "Introduce your team, present your chosen EASA extract, and explain the core safety issue in plain English." },
                { stage: "Step 2", name: "Vocabulary Spotlight: New Words", badge: "Step 2", desc: "Teach 3 to 5 new technical words from the extract with simple explanations and clear operational examples." },
                { stage: "Step 3", name: "Classmate Exercises & Activity", badge: "Step 3", desc: "Classmates complete your reading comprehension questions, quiz, or speaking task in pairs or small groups." },
                { stage: "Step 4", name: "Wrap-Up & Solution Check", badge: "Step 4", desc: "Review answers together, ask classmates what they learned, and conclude your team presentation." }
              ]).map((stg, sIdx) => `
                <div class="p-3.5 ${sIdx === 0 ? 'bg-slate-50 border-slate-200' : (sIdx === 1 ? 'bg-amber-50/50 border-amber-200' : (sIdx === 2 ? 'bg-blue-50/50 border-blue-200' : 'bg-emerald-50/50 border-emerald-200'))} border rounded-xl space-y-1.5">
                  <div class="flex items-center justify-between">
                    <span class="text-[10px] font-black uppercase text-slate-500">${stg.stage}</span>
                    <span class="px-2 py-0.5 rounded text-[10px] font-bold text-white ${sIdx === 0 ? 'bg-slate-700' : (sIdx === 1 ? 'bg-amber-700' : (sIdx === 2 ? 'bg-blue-700' : 'bg-emerald-700'))}">${stg.badge}</span>
                  </div>
                  <h5 class="text-xs font-bold text-slate-800">${stg.name}</h5>
                  <p class="text-[11px] text-slate-600 leading-relaxed">${stg.desc}</p>
                </div>
              `).join('')}
            </div>
          </div>

          <!-- Part 3: Spoken Toolkit & Language Clinic -->
          <div class="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 shadow-xs space-y-4">
            <div class="flex items-center justify-between pb-2 border-b border-slate-200">
              <div class="flex items-center gap-2">
                <span class="text-white text-xs font-black px-2.5 py-1 rounded-md shadow-xs" style="background-color: ${primary};">Part 3</span>
                <h4 class="text-xs sm:text-sm font-bold text-slate-900 uppercase tracking-wide">
                  ${toolkit.title || 'Spoken Presentation Toolkit • Useful Phrases for Presenters'}
                </h4>
              </div>
              <span class="text-[11px] font-semibold text-slate-400">Deploy During Delivery</span>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              ${(categories.length ? categories : [
                {
                  category: "Introducing the Extract & Context",
                  icon: "",
                  phrases: [
                    "Good morning everyone. Today our team is looking at an extract from EASA Part-ADR regarding...",
                    "This regulation specifically applies to aerodrome operators and deals with...",
                    "The main purpose of this statutory requirement is to ensure that...",
                    "In practical terms, this means that airfield operations must..."
                  ]
                },
                {
                  category: "Teaching New Technical Words",
                  icon: "",
                  phrases: [
                    "The first key term we want to teach you today is...",
                    "In simple words, this term means...",
                    "For example, when an aircraft lands on a wet runway, this word describes...",
                    "Can anyone give another example using this word?"
                  ]
                },
                {
                  category: "Setting Up Classmate Exercises",
                  icon: "",
                  phrases: [
                    "Now we would like you to look at the short reading exercise on the screen / handout.",
                    "Please work in pairs with the person next to you to answer questions 1 to 3.",
                    "You will have a few minutes to read the paragraph and find the two safety hazards.",
                    "Take a look at the quiz questions and decide whether each statement is True or False."
                  ]
                },
                {
                  category: "Reviewing Answers & Class Debrief",
                  icon: "",
                  phrases: [
                    "Let us check the answers together. Table 2, what did you find for Question 1?",
                    "Does anyone have a different answer or interpretation?",
                    "That is correct, because under the EASA rule...",
                    "Thank you everyone for your active participation!"
                  ]
                }
              ]).map((cat, cIdx) => `
                <div class="p-3.5 rounded-xl border ${cIdx === 0 ? 'border-blue-200 bg-blue-50/40' : (cIdx === 1 ? 'border-amber-200 bg-amber-50/40' : (cIdx === 2 ? 'border-purple-200 bg-purple-50/40' : 'border-emerald-200 bg-emerald-50/40'))} space-y-2">
                  <div class="flex items-center gap-1.5 font-bold ${cIdx === 0 ? 'text-blue-900' : (cIdx === 1 ? 'text-amber-900' : (cIdx === 2 ? 'text-purple-900' : 'text-emerald-900'))}">
                    <span>${cat.icon}</span>
                    <span class="uppercase tracking-wider text-[11px]">${cat.category}</span>
                  </div>
                  <ul class="space-y-1 text-slate-700 leading-relaxed pl-3 list-disc">
                    ${cat.phrases.map(p => `<li>${p}</li>`).join('')}
                  </ul>
                </div>
              `).join('')}
            </div>

            <!-- Language Clinic Drills -->
            <div class="mt-4 p-4 rounded-xl border border-indigo-200 bg-indigo-50/30 space-y-3">
              <div class="flex items-center justify-between border-b border-indigo-200/80 pb-2">
                <div class="flex items-center gap-2">
                  <span class="text-xs font-black px-2 py-0.5 rounded text-white bg-indigo-700 shadow-2xs">Language Clinic</span>
                  <h5 class="text-xs sm:text-sm font-bold text-indigo-950">${clinic.title || 'Language Clinic: Natural Presentation & Instruction Drills'}</h5>
                </div>
                <span class="text-[11px] font-semibold text-indigo-700">5 Spoken Scenarios</span>
              </div>
              <p class="text-xs text-slate-600 leading-relaxed">${clinic.desc || 'Practice transforming stiff or hesitant presentation talk into natural, confident spoken English.'}</p>

              <div class="space-y-2.5">
                ${(drills.length ? drills : [
                  { scenario: "Introducing your chosen EASA extract and why it matters.", hesitant: "Our paper is about rules for airports. It is a bit boring and long.", fluent: "Today our team is presenting an extract from EASA SIB 2024-09 on apron safety. This regulation is crucial because ramp vehicle speeding causes over 50 ground collisions every year.", focus: "Contextual hook + operational importance" },
                  { scenario: "Explaining a new technical word to classmates.", hesitant: "The word is 'displaced threshold'. It is in the dictionary.", fluent: "Our first new term is 'displaced threshold'. That means a runway threshold that is not located at the physical beginning of the runway, usually because of temporary construction work.", focus: "Clear plain English definition + practical context" },
                  { scenario: "Giving instructions for a reading comprehension exercise.", hesitant: "Read this and answer the questions if you want.", fluent: "Please look at Exhibit A on your sheet. With your partner, read the short incident notice and answer the two comprehension questions. You have four minutes.", focus: "Numbered steps + clear pair task" },
                  { scenario: "Checking answers with the class after an activity.", hesitant: "Does someone have the answer? Anyone?", fluent: "Let us see what you found. Table 1, what did your pair conclude: is this non-compliance a Level 1 hazard or a Level 2 finding?", focus: "Direct table nomination + specific question" },
                  { scenario: "Wrapping up your team presentation before teacher debrief.", hesitant: "That is all. We are finished.", fluent: "To conclude, this EASA rule reminds us that clear reporting prevents repeat incidents. Thank you for your active participation, and we now hand over to our teacher.", focus: "Polite conclusion + professional handover" }
                ]).map((drl, drlIdx) => `
                  <div class="p-3 bg-white border border-slate-200 rounded-xl space-y-1.5 shadow-2xs text-xs">
                    <div class="flex items-center justify-between text-[11px]">
                      <span class="font-bold text-slate-800">Scenario ${drlIdx + 1}: ${drl.scenario}</span>
                      <span class="text-[10px] font-bold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-200">${drl.focus}</span>
                    </div>
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 text-[11.5px]">
                      <div class="p-2 rounded-lg bg-rose-50/60 border border-rose-200 text-rose-950">
                        <strong class="block text-[10px] font-black uppercase text-rose-700">❌ Hesitant / Vague:</strong>
                        <em>"${drl.hesitant}"</em>
                      </div>
                      <div class="p-2 rounded-lg bg-emerald-50/60 border border-emerald-200 text-emerald-950">
                        <strong class="block text-[10px] font-black uppercase text-emerald-700">✅ Plain B2 Presentation:</strong>
                        <em>"${drl.fluent}"</em>
                      </div>
                    </div>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>

          <!-- Part 4: Official 20-Point Formative Evaluation Marking Rubric -->
          <div class="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 shadow-xs space-y-4">
            <div class="flex items-center justify-between pb-2 border-b border-slate-200">
              <div class="flex items-center gap-2">
                <span class="text-white text-xs font-black px-2.5 py-1 rounded-md shadow-xs" style="background-color: ${primary};">Part 4</span>
                <h4 class="text-xs sm:text-sm font-bold text-slate-900 uppercase tracking-wide">
                  ${rubric.title || 'Official 20-Point Formative Evaluation Marking Rubric'}
                </h4>
              </div>
              <span class="text-xs font-bold px-2.5 py-0.5 rounded-md text-white font-mono shadow-xs" style="background-color: ${primary};">Total: 20 Points • 4 Criteria</span>
            </div>

            <!-- Rubric Table -->
            <div class="overflow-x-auto rounded-xl border border-slate-200 shadow-2xs">
              <table class="w-full text-left border-collapse text-xs">
                <thead>
                  <tr class="bg-slate-100 text-slate-700 border-b border-slate-200">
                    <th class="p-3 font-bold w-1/3">Assessment Criterion</th>
                    <th class="p-3 font-bold w-16 text-center">Pts</th>
                    <th class="p-3 font-bold">Teacher &amp; Peer Expectations (B2 CEFR • Spoken Technical English)</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-100 bg-white text-slate-700">
                  ${(criteria.length ? criteria : [
                    { title: "1. EASA Extract Breakdown & Reading Comprehension", pts: 5, desc: "Clear, well-structured spoken breakdown explaining the regulatory extract and its practical aerodrome purpose in plain B2 English. Zero reading aloud from slides or notes!" },
                    { title: "2. Teaching Technical Vocabulary & Definitions", pts: 5, desc: "Effective teaching of 3 to 5 new technical words from the extract with accurate plain English definitions and operational examples." },
                    { title: "3. Classmate Exercises & Creative Engagement", pts: 5, desc: "Engaging, creative exercises (reading comprehension questions, quiz, matching, or pair discussion) that get classmates actively thinking and talking." },
                    { title: "4. Spoken English Fluency, Pronunciation & Team Balance", pts: 5, desc: "Confident spoken English, intelligible pronunciation, natural conversational tone, and equal speaking contribution across all group members." }
                  ]).map(cr => `
                    <tr class="hover:bg-slate-50/60">
                      <td class="p-3 font-bold text-slate-800">${cr.title}</td>
                      <td class="p-3 text-center font-bold font-mono text-white rounded" style="background-color: ${primary};">${cr.pts}</td>
                      <td class="p-3 text-slate-600 leading-relaxed text-[11.5px]">${cr.desc}</td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>

            <!-- Performance Bands Grid -->
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 text-xs">
              ${(bands.length ? bands : [
                { band: "Exemplary", pts: "18–20 pts", desc: "Dynamic student presentation; crystal-clear breakdown; excellent vocabulary teaching; highly engaging and creative classmate activity; equal team speaking." },
                { band: "Solid B2", pts: "14–17 pts", desc: "Good explanation of the extract; clear vocabulary definitions; classmates participate actively in the exercise; minor language slips; good teamwork." },
                { band: "Developing", pts: "10–13 pts", desc: "Overly lecture-based; exercises are rushed or unclear; unequal speaking time among group members; occasional reading from notes." },
                { band: "Needs Improvement", pts: "<10 pts", desc: "Direct reading aloud from notes or slides; no interactive exercise for classmates; extract not explained clearly; lack of preparation." }
              ]).map((b, bIdx) => `
                <div class="p-3 ${bIdx === 0 ? 'bg-emerald-50 border-emerald-200' : (bIdx === 1 ? 'bg-blue-50 border-blue-200' : (bIdx === 2 ? 'bg-amber-50 border-amber-200' : 'bg-rose-50 border-rose-200'))} border rounded-xl space-y-1">
                  <div class="flex items-center justify-between">
                    <strong class="font-bold ${bIdx === 0 ? 'text-emerald-900' : (bIdx === 1 ? 'text-blue-900' : (bIdx === 2 ? 'text-amber-900' : 'text-rose-900'))}">${b.band}</strong>
                    <span class="text-[10px] font-mono font-bold px-1.5 py-0.2 rounded bg-white/80 border">${b.pts}</span>
                  </div>
                  <p class="text-[11px] text-slate-600 leading-relaxed">${b.desc}</p>
                </div>
              `).join('')}
            </div>
          </div>

          <!-- Part 5: Peer Observer Studio & Active Observation Notes -->
          <div class="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 shadow-xs space-y-3">
            <div class="flex items-center justify-between pb-2 border-b border-slate-200">
              <div class="flex items-center gap-2">
                <span class="text-white text-xs font-black px-2.5 py-1 rounded-md shadow-xs" style="background-color: ${primary};">Part 5</span>
                <h4 class="text-xs sm:text-sm font-bold text-slate-900 uppercase tracking-wide">
                  Classmate Observation Notes &bull; Active Peer Listening
                </h4>
              </div>
              <span class="text-[10px] text-slate-400 no-print">Auto-Saves In Browser</span>
            </div>

            <p class="text-xs text-slate-600 leading-relaxed">
              While other groups present, record brief notes on what you learned from their EASA extract and activity.
            </p>

            <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <!-- Note 1: Extract Summary -->
              <div class="notes-textarea-container space-y-1.5">
                <label class="block text-xs font-bold text-slate-800 flex items-center justify-between">
                  <span>1. What was their EASA extract about?</span>
                  <span class="text-[10px] font-normal text-slate-400 no-print">Auto-saved</span>
                </label>
                <textarea id="notes-s7_strengths" oninput="window.saveLessonNote('7', 'peer_strengths', this.value)" rows="3" placeholder="e.g., Team 1 explained EASA rules on temporary displaced thresholds during runway resurfacing..." class="w-full p-2.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white text-slate-800 placeholder-slate-400 leading-relaxed font-sans">${window.getLessonNote ? window.getLessonNote('7', 'peer_strengths') : ''}</textarea>
                <div id="print-notes-s7_strengths" class="notes-print-display">${(window.getLessonNote ? window.getLessonNote('7', 'peer_strengths') : '') || '[No extract notes recorded]'}</div>
              </div>

              <!-- Note 2: Vocabulary Deployed -->
              <div class="notes-textarea-container space-y-1.5">
                <label class="block text-xs font-bold text-slate-800 flex items-center justify-between">
                  <span>2. New Technical Words Learned:</span>
                  <span class="text-[10px] font-normal text-slate-400 no-print">Auto-saved</span>
                </label>
                <textarea id="notes-s7_vocab" oninput="window.saveLessonNote('7', 'peer_vocab', this.value)" rows="3" placeholder="e.g., Declared distances (TORA, TODA, ASDA, LDA), runway safety area, stopway..." class="w-full p-2.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white text-slate-800 placeholder-slate-400 leading-relaxed font-sans">${window.getLessonNote ? window.getLessonNote('7', 'peer_vocab') : ''}</textarea>
                <div id="print-notes-s7_vocab" class="notes-print-display">${(window.getLessonNote ? window.getLessonNote('7', 'peer_vocab') : '') || '[No vocabulary recorded]'}</div>
              </div>

              <!-- Note 3: Actionable Tip -->
              <div class="notes-textarea-container space-y-1.5">
                <label class="block text-xs font-bold text-slate-800 flex items-center justify-between">
                  <span>3. What did you enjoy about their exercise?</span>
                  <span class="text-[10px] font-normal text-slate-400 no-print">Auto-saved</span>
                </label>
                <textarea id="notes-s7_tip" oninput="window.saveLessonNote('7', 'peer_tip', this.value)" rows="3" placeholder="e.g., The mini-quiz was fun and made our pair discuss whether the runway was safe to land on..." class="w-full p-2.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white text-slate-800 placeholder-slate-400 leading-relaxed font-sans">${window.getLessonNote ? window.getLessonNote('7', 'peer_tip') : ''}</textarea>
                <div id="print-notes-s7_tip" class="notes-print-display">${(window.getLessonNote ? window.getLessonNote('7', 'peer_tip') : '') || '[No feedback recorded]'}</div>
              </div>
            </div>

            <div class="flex items-center justify-between pt-1">
              <span class="text-[11px] text-slate-400">Notes remain stored locally in your browser and link directly to your personal portfolio.</span>
              <button type="button" onclick="window.clearLessonNotes('7')" class="text-slate-400 hover:text-rose-600 underline text-xs font-medium cursor-pointer no-print">Clear Session 7 Notes</button>
            </div>
          </div>

          <!-- Activity 5: Safety Check: Clear Communication in Airfield Regulations -->
          <div class="p-5 bg-white border border-slate-200 rounded-xl shadow-xs space-y-4">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 pb-3">
              <div class="flex items-center gap-2">
                <span class="text-white text-xs font-black px-2.5 py-1 rounded-md shadow-xs" style="background-color: ${primary};">Part 6</span>
                <div>
                  <h4 class="text-sm sm:text-base font-black text-slate-900">${safety.title || 'Activity 5: Simple Safety Check: Clear Communication in Airfield Regulations'}</h4>
                  <p class="text-[11px] text-slate-500">${safety.summary || 'Review the 4 questions in the table below to reflect on why reading comprehension and clear spoken explanation are essential in civil aviation oversight.'}</p>
                </div>
              </div>
              <span class="text-[11px] font-bold text-slate-400 uppercase tracking-wider shrink-0">Simple Safety Check</span>
            </div>

            <!-- Table -->
            <div class="overflow-x-auto rounded-xl border border-slate-200 shadow-2xs">
              <table class="w-full text-xs text-left">
                <thead class="bg-slate-100 text-slate-800 font-bold border-b border-slate-200">
                  <tr>
                    <th class="p-3 w-1/3">Simple Safety Question</th>
                    <th class="p-3 w-2/3">Agreed Class Answer</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-200 text-slate-700 bg-white">
                  ${(safety.rows || [
                    { question: "1. What is the communication challenge?", answer: "EASA regulations and technical aerodrome specifications use dense legal English that can be difficult for operational teams to interpret quickly." },
                    { question: "2. What could happen if misunderstood?", answer: "Misinterpreting safety requirements leads to non-compliant airfield operations, inadequate risk mitigation, and heightened danger of runway or ramp incidents." },
                    { question: "3. How do we fix it?", answer: "Civil aviation technical officers must know how to break down complex texts into plain, actionable English, teach key vocabulary, and verify team understanding." },
                    { question: "4. Operational Takeaway", answer: "Clear spoken communication and interactive peer engagement turn regulatory rules into everyday safe operational habits." }
                  ]).map(row => `
                    <tr class="hover:bg-slate-50">
                      <td class="p-3 font-bold text-slate-900 bg-slate-50/50">${row.question}</td>
                      <td class="p-3 text-[11px] leading-relaxed text-slate-800">${row.answer}</td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </div>

          <!-- Activity 6: Operational Notes & Portfolio Debriefing -->
          <div class="p-5 bg-white border border-slate-200 rounded-xl shadow-xs space-y-4">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 pb-3">
              <div class="flex items-center gap-2">
                <span class="text-white text-xs font-black px-2.5 py-1 rounded-md shadow-xs bg-slate-800">NOTES</span>
                <div>
                  <h4 class="text-sm sm:text-base font-black text-slate-900">${debrief.title || 'Activity 6: Presentation Reflections & Teacher Feedback'}</h4>
                  <p class="text-[11px] text-slate-500">${debrief.summary || 'Record your team reflections, teacher feedback on language and pronunciation, and action points for your semester portfolio. Auto-saved in browser.'}</p>
                </div>
              </div>
              <div class="flex items-center gap-2 text-[11px]">
                <span id="notes-status-s7" class="font-bold text-emerald-600 flex items-center gap-1">
                  <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/></svg>
                  <span>Auto-saved locally</span>
                </span>
                <button type="button" onclick="window.clearLessonNotes('7')" class="text-slate-400 hover:text-rose-600 underline cursor-pointer no-print ml-2 font-medium">Clear</button>
              </div>
            </div>

            <div class="space-y-4">
              <div class="notes-textarea-container">
                <label class="block text-xs font-bold text-slate-800 mb-1 flex items-center justify-between">
                  <span>1. Team Presentation Self-Evaluation:</span>
                  <span class="text-[10px] font-normal text-slate-400 no-print">Auto-saves on typing</span>
                </label>
                <textarea id="notes-s7_delivery" oninput="window.saveLessonNote('7', 'delivery', this.value)" rows="3" placeholder="Record your team thoughts: How clearly did you explain your EASA extract? How well did classmates engage with your exercises? What went best?" class="w-full p-3 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white text-slate-800 placeholder-slate-400 leading-relaxed font-sans">${window.getLessonNote ? window.getLessonNote('7', 'delivery') : ''}</textarea>
                <div id="print-notes-s7_delivery" class="notes-print-display">${(window.getLessonNote ? window.getLessonNote('7', 'delivery') : '') || '[No delivery notes recorded]'}</div>
              </div>

              <div class="notes-textarea-container">
                <label class="block text-xs font-bold text-slate-800 mb-1 flex items-center justify-between">
                  <span>2. Teacher Feedback &amp; Language Corrections:</span>
                  <span class="text-[10px] font-normal text-slate-400 no-print">Auto-saves on typing</span>
                </label>
                <textarea id="notes-s7_reflection" oninput="window.saveLessonNote('7', 'reflection', this.value)" rows="3" placeholder="Record the feedback delivered by your teacher at the end of class: Spoken technical fluency highlights, pronunciation corrections, and goals for Module 2..." class="w-full p-3 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white text-slate-800 placeholder-slate-400 leading-relaxed font-sans">${window.getLessonNote ? window.getLessonNote('7', 'reflection') : ''}</textarea>
                <div id="print-notes-s7_reflection" class="notes-print-display">${(window.getLessonNote ? window.getLessonNote('7', 'reflection') : '') || '[No reflection recorded]'}</div>
              </div>
            </div>
          </div>

          <!-- Collaborative Reflection Exhibit -->
          <div class="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 shadow-xs space-y-3">
            <div class="flex flex-col sm:flex-row items-center gap-4">
              <div class="w-full sm:w-1/3 rounded-xl overflow-hidden shadow-xs border border-slate-200 shrink-0">
                <img src="images/s3_s7_peer_feedback_circle.jpg" alt="Peer Reflection Circle" class="w-full h-40 object-cover">
              </div>
              <div class="space-y-2">
                <span class="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider text-emerald-800 bg-emerald-100">
                  Continuous Assessment Milestone
                </span>
                <h4 class="text-xs sm:text-sm font-bold text-slate-900">
                  Formative Assessment &amp; Portfolio Integration
                </h4>
                <p class="text-xs text-slate-600 leading-relaxed">
                  Congratulations on completing Module 1! Presenting a complex technical EASA extract, teaching key vocabulary, and leading interactive exercises for your peers develops the communication agility, instruction clarity, and leadership confidence required for international aviation operations. Be sure to log your key reflections, teacher feedback targets, and active vocabulary in your digital portfolio.
                </p>
              </div>
            </div>
          </div>

        </div>
      `;
    }
