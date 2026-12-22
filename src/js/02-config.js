    const DOCS_BASE_URL = "https://powerforcemotiondrive-pixel.github.io/ENAC_docs/gsea/s3/m1/";
    const docUrl = (path) => {
      if (!path || /^https?:\/\//i.test(path) || path === "#") return path || "#";
      return `${DOCS_BASE_URL}${path.replace(/^docs\//, "")}`;
    };
    window.DOCS_BASE_URL = DOCS_BASE_URL;
    window.docUrl = docUrl;

    const createModulePages = (modNumber) => {
      const feSessionNum = modNumber === 1 ? 7 : 8;
      const aasSessionTitles = {
        1: {
          s1: "Session 1 - EASA Document Architecture & Regulatory Hierarchy",
          s2: "Session 2 - Decoding the EASA Alphanumeric Matrix & Real-World Case Application",
          s3: "Session 3 - The Language of Obligation & Aeronautical Picture Investigation",
          s4: "Session 4 - Navigating AMC & GM for Operational Problem-Solving & Real-World Incident Case Studies",
          s5: "Session 5 - Analyzing Regulatory Changes (EASA NPAs) & Real-World Rulemaking Case Studies",
          s6: "Session 6 - Capstone Simulation — Operational Incident & Executive Briefing"
        },
        2: {
          s1: "Session 1 - Introduction to the MTF ICAO Level Test",
          s2: "Session 2 - The MTF Picture Exercise & Spoken Description Practice",
          s3: "Session 3 - The MTF Listening Section & Audio Comprehension Practice",
          s4: "Session 4 - The MTF Text Exercise & Technical Summary Practice",
          s5: "Session 5 - MTF Practice Test (Part 1 - Individual 30-Min Oral Trials)",
          s6: "Session 6 - MTF Practice Test (Part 2 - Individual 30-Min Oral Trials)",
          s7: "Session 7 - MTF Comprehensive Revision & Error Analysis",
          s8: "Session 8 - MTF Final Revision & Test Readiness"
        }
      };

      const titles = aasSessionTitles[modNumber] || aasSessionTitles[1];

      const moduleImages = {
        1: {
          card1: "images/s3_m1_session1_easa.jpg",
          card2: "images/s3_m1_session2_audit.jpg",
          card3: "images/s3_m1_session3_derogation.jpg",
          card4: "images/s3_m1_session4_aerodrome.jpg",
          card5: "images/s3_m1_session5_investigation.jpg",
          card6: "images/s3_m1_session6_cap.jpg",
          fe: "images/fe_progress_check.jpg",
          ddrs: "images/ddrs_aas_mod1.jpg",
          admin: "images/course_admin.jpg"
        },
        2: {
          card1: "images/aas_m2card1.jpg",
          card2: "images/aas_m2card2.jpg",
          card3: "images/aas_m2card3.jpg",
          card4: "images/aas_m2card4.jpg",
          fe: "images/fe_progress_check.jpg",
          ddrs: "images/ddrs_aas_mod2.jpg",
          admin: "images/course_admin.jpg"
        },
        3: {
          card1: "images/aas_m3card1.jpg",
          card2: "images/aas_m3card2.jpg",
          card3: "images/aas_m3card3.jpg",
          card4: "images/aas_m3card4.jpg",
          fe: "images/fe_progress_check.jpg",
          ddrs: "images/ddrs_aas_mod3.jpg",
          admin: "images/course_admin.jpg"
        }
      };

      const images = moduleImages[modNumber] || moduleImages[1];

      const formativeEvaluationNotice = `Everything we practice in class helps you build practical confidence for your evaluation in Session ${feSessionNum}. Remember that your teacher will adapt the pace and omit parts as needed—active speaking comes first. If you need help with your English at any time, contact: <a href="mailto:philip.parris@enac.fr" class="underline font-semibold text-[#0284c7] hover:text-[#0369a1]">philip.parris@enac.fr</a>.`;

      const aasDescriptions = {
        1: {
          s1: `Learn how European aviation rules are structured and how to navigate live EASA PDFs without getting lost in legal text.`,
          s2: `Decode any EASA reference code in two seconds using the Postal Code / GPS method, look up six real-world operational scenarios in live PDFs, and match 4 incident news texts to their governing EASA rules.`,
          s3: `Separate mandatory Hard Law (<code>shall</code>) from Soft Law (<code>should</code>) and discretionary options (<code>may</code>) in Part-ATCO &amp; ATM/ANS, then describe 4 aeronautical scenes and prove their governing EASA rules.`,
          s4: `Execute a 3-step EASA search (<code>IR → AMC → GM</code>) to resolve four urgent Ops Desk crises, then investigate four real-world aviation incidents and brief the class on their governing AMC/GM baselines.`,
          s5: `Read EASA Notice of Proposed Amendment (NPA) "Track-Diffs", calculate staffing and maintenance impacts, deliver a 60-second counter-proposal, and investigate four real-world rulemaking case studies (UAS, GRF, Part-IS, RECAT-EU).`,
          s6: `Synthesize every skill from Sessions 1–5 in the 08:15 UTC Crisis Room: interrogate four live EASA PDFs under time pressure, deliver an assessed 3-minute executive briefing, draft a DSAC CAP memo, and race in the 6-round cross-module relay.`
        },
        2: {
          s1: `Welcome to Module 2! In this opening session, we introduce the official MTF ICAO English examination approved by the DSAC. We break down the test structure, examine the six ICAO Level 4 language criteria (pronunciation, grammatical structures, vocabulary, fluency, comprehension, and interactions), and practice self-introductions and initial spoken questions.<br><br><em>Subject overview:</em> MTF test structure overview, ICAO rating scale benchmarks, pronunciation clarity, and speaking confidence strategies.<br><br>${formativeEvaluationNotice}`,
          s2: `Welcome to Session 2! Today we focus on the MTF Picture Exercise. We develop practical spoken methods for describing complex aviation scenes, positioning elements clearly in space, identifying hazards, and explaining cause and effect under timed test conditions.<br><br><em>Subject overview:</em> Spatial description vocabulary, operational hazard identification, chronological sequence language, and individual timed speaking simulations.<br><br>${formativeEvaluationNotice}`,
          s3: `Welcome to Session 3! In this class, we practice the MTF Listening Section. We listen to authentic air-ground communications, emergency transmissions, and non-routine radio calls, practicing note-taking and delivering immediate spoken summaries.<br><br><em>Subject overview:</em> Telemetry audio comprehension, standard phraseology vs. plain English in non-routine events, repetition strategies, and timed spoken question responses.<br><br>${formativeEvaluationNotice}`,
          s4: `Welcome to Session 4! Today we tackle the MTF Text Exercise. We practice scanning technical aviation safety bulletins and reports under strict time limits, isolating essential facts, and delivering a clear 2-minute spoken summary.<br><br><em>Subject overview:</em> Technical text analysis, rapid paraphrasing, structured oral synthesis, and answering examiner follow-up questions.<br><br>${formativeEvaluationNotice}`,
          s5: `Welcome to Session 5! Today is Part 1 of the MTF Individual Practice Test. Each student takes part in an individual 30-minute oral mock trial with their teacher under realistic exam conditions, covering picture description, audio comprehension, and technical text explanation.<br><br><em>Subject overview:</em> Individual 30-minute oral mock test trials (Week 1 of 2) with immediate examiner feedback, individual scoring against ICAO Level 4 descriptors, and personal action points.<br><br>${formativeEvaluationNotice}`,
          s6: `Welcome to Session 6! Today is Part 2 of the MTF Individual Practice Test. We complete individual 30-minute oral mock trials for remaining candidates under authentic test conditions with targeted feedback from your teacher.<br><br><em>Subject overview:</em> Individual 30-minute oral mock test trials (Week 2 of 2) with immediate examiner feedback, individual scoring against ICAO Level 4 descriptors, and personal action points.<br><br>${formativeEvaluationNotice}`,
          s7: `Welcome to Session 7! In this comprehensive revision session, we review common errors from the practice tests, tackle high-frequency pronunciation and grammar pitfalls, and strengthen conversational strategies.<br><br><em>Subject overview:</em> Practice test debrief and error analysis, fluency repair strategies, technical vocabulary consolidation, and peer speaking clinics.<br><br>${formativeEvaluationNotice}`,
          s8: `Welcome to Session 8! Today is our final MTF revision and test readiness session before the official exam. We conduct final speed-speaking drills, review exam-day best practices, and answer any remaining questions.<br><br><em>Subject overview:</em> Final MTF exam readiness, timed speaking warm-ups, confidence-building drills, and examination guidelines.<br><br><strong>Note: The official DSAC ICAO MTF Examination is also scheduled during Week 11.</strong>`
        }
      };

      const desc = aasDescriptions[modNumber] || aasDescriptions[1];

      const aasCardCallouts = {
        1: {
          s1: {
            focus: `<strong>Hour 1:</strong> EASA 4-tier legal stack (IR, AMC, GM, AltMoC), Level 1 vs. Level 2 findings &amp; live PDF walkthrough. <strong>Hour 2:</strong> Operational case study briefings &amp; MTF spoken practice.`,
            feTip: `We use <strong>Approche par Compétences (APC)</strong>: you are assessed on real operational speaking—like explaining EASA rules in plain English without reading from the screen—rather than memorizing theory.`,
            why: `As future GSEA / TSEEAC officers, you must rapidly tell binding law (<em>shall</em>) from guidance (<em>should/may</em>) during audits, inspections, and shift handovers.`,
            mtf: `Builds your ability to scan technical aviation texts quickly, isolate key facts, and give clear 60–90s spoken summaries for the Module 2 ICAO MTF exam.`
          },
          s2: {
            focus: `<strong>Hour 1:</strong> Decoding <code>.AR.</code>, <code>.OR.</code>, <code>.OPS.</code> &amp; <code>SERA</code> + 6 live EASA scenario lookups &amp; 45-second handovers. <strong>Hour 2:</strong> 4 incident gap-fill news texts + EASA Rule Match.`,
            feTip: `We use <strong>Approche par Compétences (APC)</strong>: you build real workplace skills—using the PDF Bookmark Tree to cite exact rule coordinates and thresholds live—rather than memorizing theory.`,
            why: `Knowing whether a rule targets DSAC (<code>.AR.</code>), the ANSP/airport (<code>.OR.</code>), or shift staff (<code>.OPS.</code>) lets you solve live operational questions fast.`,
            mtf: `Directly trains the Module 2 MTF Text Exercise: deducing aviation vocabulary from context, paraphrasing with active verbs, and linking incidents to EASA rules.`
          },
          s3: {
            focus: `<strong>Hour 1:</strong> Traffic-signal modal force (<code>shall</code>, <code>should</code>, <code>may</code>), Courtroom shortcuts &amp; 4 Part-ATCO Audit Cards. <strong>Hour 2:</strong> 4 operational pictures + EASA rule proof.`,
            feTip: `We use <strong>Approche par Compétences (APC)</strong>: you are assessed on practical communication—using <em>shall / should / may</em> to justify real operational decisions—rather than memorizing theory.`,
            why: `Confusing <em>shall</em> (binding law) with <em>should</em> (AMC recipe) or <em>may</em> (authority discretion) leads directly to Level 1 audit findings or invalid exams.`,
            mtf: `Directly trains the Module 2 MTF Picture Exercise: 5-step spatial description, present-continuous actions, and immediate operational decisions.`
          },
          s4: {
            focus: `<strong>Hour 1:</strong> 3-step <code>IR → AMC → GM</code> search + 4 urgent Ops Desk Helpdesk crises &amp; back-to-back phone roleplays. <strong>Hour 2:</strong> 4 real-world incident case studies (Air Canada 759, Tenerife, NATS UK, Asiana 214) linked to EASA rules.`,
            feTip: `We use <strong>Approche par Compétences (APC)</strong>: you are assessed on practical problem-solving—raiding AMC/GM to guide stressed ops staff calmly over the phone and briefing real incidents clearly—rather than memorizing theory.`,
            why: `High-level Implementing Rules are too broad during a live crisis; knowing how to scroll down into AMC and GM lets GSEA / TSEEAC officers deliver fast, lawful action checklists.`,
            mtf: `Directly trains structured 3-minute operational briefings: incident snapshot, root-cause breakdown, EASA rule proof, and clear safety takeaways.`
          },
          s5: {
            focus: `<strong>Hour 1:</strong> 6-stage EASA Rulemaking Lifecycle, NPA Track-Diffs (<code>ATM/ANS.OR.A.045</code> &amp; <code>ATCO.D.055</code>) &amp; 60s CRT pitches. <strong>Hour 2:</strong> 4 rulemaking case studies (Gatwick UAS, Southwest GRF, Part-IS Cyber, A380 RECAT-EU).`,
            feTip: `We use <strong>Approche par Compétences (APC)</strong>: you are assessed on practical regulatory communication—objecting constructively to draft NPAs and briefing real rulemaking triggers in plain English—rather than memorizing theory.`,
            why: `An NPA has zero legal force today, but if technical officers fail to spot unworkable additions during consultation, they become binding EU law for a decade.`,
            mtf: `Trains high-pressure 60-second counter-proposals and structured 3-minute operational briefings linking real incidents to live EASA rules.`
          },
          s6: {
            focus: `<strong>Hour 1:</strong> 08:15 UTC Crisis Room (radar blackout, CAT II incursion, unapproved patch) &amp; assessed 3-minute Executive Briefing. <strong>Hour 2:</strong> Written DSAC CAP Memo &amp; 6-round Cross-Module EASA Speed-Lookup Relay.`,
            feTip: `We use <strong>Approche par Compétences (APC)</strong>: your capstone briefing is assessed on a 20-point APC rubric (citation accuracy, modal logic, plain-English translation, executive structure &amp; Q&amp;A)—no verbatim reading.`,
            why: `In a real aviation crisis, senior management and DSAC need the facts, legal breaches, 72-hour reporting duties, and immediate safety orders in three clear minutes.`,
            mtf: `Direct capstone preparation for Module 2 ICAO MTF: high-pressure synthesis, structured 3-minute delivery, and crisp spontaneous Q&amp;A.`
          }
        }
      };

      const sessionCount = modNumber === 1 ? 6 : 8;
      const teachingPages = [];
      for (let s = 1; s <= sessionCount; s++) {
        let tagLabel = `Module ${modNumber} • Session ${s}`;
        if (modNumber === 1) {
          tagLabel = s <= 3 ? `Module 1 • EASA Docs • Session ${s}` : `Module 1 • Safety, Audits & FE • Session ${s}`;
        } else if (modNumber === 2) {
          if (s === 1) tagLabel = "Module 2 • MTF Intro • Session 1";
          else if (s === 2) tagLabel = "Module 2 • Picture Test • Session 2";
          else if (s === 3) tagLabel = "Module 2 • Listening Test • Session 3";
          else if (s === 4) tagLabel = "Module 2 • Text Exercise • Session 4";
          else if (s === 5) tagLabel = "Module 2 • Mock Test Part 1 • Session 5";
          else if (s === 6) tagLabel = "Module 2 • Mock Test Part 2 • Session 6";
          else if (s === 7) tagLabel = "Module 2 • Revision & Errors • Session 7";
          else if (s === 8) tagLabel = "Module 2 • Final Revision • Session 8";
        }
        teachingPages.push({
          tag: tagLabel,
          title: titles[`s${s}`] || titles.s4,
          description: desc[`s${s}`] || desc.s4,
          cardCallouts: (aasCardCallouts[modNumber] && aasCardCallouts[modNumber][`s${s}`]) || null,
          sessionNum: s,
          imageUrl: images[`card${s}`] || images.card4
        });
      }

      const noticeboardPage = {
        tag: "Semester 3 • Noticeboard",
        title: "Student Noticeboard",
        description: "Welcome to Semester 3 Technical English (LV125E)! Here is your home bulletin for weekly lessons, EASA regulations, MTF ICAO Level 4 exam preparation, study resources, and course announcements.",
        isNoticeboard: true,
        sessionNum: 0,
        imageUrl: "images/semester_objectives.jpg"
      };

      const pages = [
        noticeboardPage,
        ...teachingPages
      ];

      if (modNumber === 1) {
        pages.push({
          tag: `Module 1 • FE • Session 7`,
          title: `Session 7 - EASA Regulatory Extract & Class Activity Evaluation`,
          description: `Welcome to Session 7! In this Formative Evaluation, student teams of up to 4 take the floor to deliver an engaging 30-minute interactive session based on an official EASA documentation extract of their choice. Your team will deliver a comprehensive spoken breakdown in plain English, teach 3 to 5 new technical words, and lead creative reading and speaking exercises for classmates.<br><br><em>Subject overview:</em> Formative Evaluation 1 — EASA Regulatory Extract &amp; Class Activity: Regulatory breakdown, technical vocabulary teaching, creative classmate exercises, and final teacher feedback.<br><br>All work in this session contributes directly toward your Formative Evaluation.`,
          sessionNum: 7,
          isFe: true,
          imageUrl: images.fe
        });
      }

      pages.push({
        tag: "GSEA 25A • Course Admin",
        title: "Course Admin",
        description: "Welcome to the GSEA 25A Course Administration Hub. Access your official class groups (Group A, Group B & Group C), teacher assignments, weekly schedules, and dynamic 30-minute evaluation rotas.<br><br><em>Subject overview:</em> Weekly classes for Technical English (AT • LV125E).<br><br>Consult your designated timeslots and arrive 5 minutes before your slot with your presentation supports and updated learning portfolio ready.",
        sessionNum: modNumber === 1 ? 8 : 9,
        isAdmin: true,
        adminUrl: "admin.html",
        imageUrl: images.admin
      });

      pages.push({
        tag: "Technical English • Course Guidance",
        title: "Student Guide & Objectives",
        description: "Essential student guidance for Semester 3: how to navigate European aerodrome regulations, MTF exam preparation, continuous speaking progress, evaluation guidelines, portfolio logging, and official ENAC course objectives (English &amp; French).",
        sessionNum: modNumber === 1 ? 9 : 10,
        isObjectives: true,
        imageUrl: "images/semester_objectives.jpg"
      });

      if (modNumber === 1) {
        pages.push({
          tag: "Technical English • Documents Library",
          title: "Documents Library",
          description: "Welcome to the Module 1 Documents Library. Access the complete, all-in-one Module 1 Student Book or directly download individual session PDF worksheets and authentic EASA technical dossiers.<br><br><em>Subject overview:</em> Comprehensive 79-page student course book (complete with syllabus objectives, study guide, 7 session worksheets, authentic EASA regulation dossiers, and FE1 flipped lesson guidelines) plus 1-click downloads for every session file.<br><br>Download the full Student Book for offline study on tablet or laptop, or consult individual dossiers during classroom discussions.",
          sessionNum: 10,
          isDocsHub: true,
          imageUrl: "images/ddrs_aas_mod1.jpg"
        });
      }

      pages.push({
        tag: "Technical English • Portfolio",
        title: "Learning Portfolio",
        description: "Open your GSEA Semester 3 Formative Learning Portfolio to log weekly classroom vocabulary, pronunciation notes, self-study reflections, and Formative Evaluation readiness.",
        sessionNum: modNumber === 1 ? 11 : 11,
        isPortfolio: true,
        imageUrl: "images/course_admin.jpg"
      });

      return pages;
    };

    const AAS_MODULE_THEMES = {
      1: {
        primary: "#1e293b",
        primaryDark: "#0f172a",
        primaryDarker: "#0f172a",
        accent: "#009FE3",
        accentDark: "#0284c7",
        accentDarker: "#0369a1",
        highlight: "#f0f9ff",
        worksheet: "#1e293b",
        worksheetDark: "#0f172a",
        activeMenuBg: "rgba(0, 159, 227, 0.08)",
        activeMenuText: "#0f172a",
        activeMenuBorder: "#009FE3"
      },
      2: {
        primary: "#1e293b",
        primaryDark: "#0f172a",
        primaryDarker: "#0f172a",
        accent: "#009FE3",
        accentDark: "#0284c7",
        accentDarker: "#0369a1",
        highlight: "#f0f9ff",
        worksheet: "#1e293b",
        worksheetDark: "#0f172a",
        activeMenuBg: "rgba(0, 159, 227, 0.08)",
        activeMenuText: "#0f172a",
        activeMenuBorder: "#009FE3"
      }
    };

    const MODULE_THEMES = AAS_MODULE_THEMES;

    const PROGRAMS_CONFIG = {
      aas: {
        id: "aas",
        code: "AT",
        name: "Technical English",
        footerDesc: "GSEA Semester 3 Technical English (AT) • Phil PARRIS (LH/LAN) • V2.0.1",
        modules: [
          {
            id: 1,
            name: "Module 1",
            subtitle: "EASA Docs, Safety & Audits",
            supertitle: "GSEA AT SEMESTER 3 - MODULE 1: EASA DOCS, SAFETY & AUDITS",
            ...AAS_MODULE_THEMES[1],
            pages: createModulePages(1, 'aas')
          },
          {
            id: 2,
            name: "Module 2",
            subtitle: "MTF ICAO Level 4 Test Preparation",
            supertitle: "GSEA AT SEMESTER 3 - MODULE 2: MTF ICAO LEVEL 4 TEST PREPARATION",
            disabled: false,
            isMuted: false,
            ...AAS_MODULE_THEMES[2],
            pages: createModulePages(2, 'aas')
          }
        ]
      }
    };

    let currentProgram = 'aas';
    let modulesData = PROGRAMS_CONFIG[currentProgram].modules;
    let currentModuleIndex = 0;
    let currentIndex = 0;

    // Centralized Cohort Configuration (Single Source of Truth)
    const COHORT_CONFIG = {
      promoName: "GSEA25A",
      calendarWeek: 51,
      fe1Date: "Fri 15 Jan",
      mtfExamWeekLabel: "Week 12",
      teachers: {
        groupA: "Teacher A (TBC)",
        groupB: "Teacher B (TBC)",
        groupC: "Teacher C (TBC)"
      }
    };
