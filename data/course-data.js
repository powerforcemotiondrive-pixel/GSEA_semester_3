/**
 * GSEA Semester 3 - Technical English (AT • LV125E)
 * Complete Course Data Architecture
 * Author: Phil PARRIS (LH/LAN)
 */
(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.COURSE_DATA = factory();
  }
})(typeof self !== "undefined" ? self : this, function () {
  const data = {
  "aas": {
    "1": {
      "id": 1,
      "name": "Aerodrome Regulations, Safety & Operations",
      "title": "Aerodrome Regulations & Safety Module 1",
      "ddrs": {
        "title": "Développement Durable & Responsabilité Sociétale : Tags et Définitions Officielles",
        "summary": "Le Référentiel National DD&RS de l'Enseignement Supérieur et de la Recherche (Label DD&RS) structure les engagements écologiques, sociétaux et éthiques des établissements et des grands projets de transport selon 5 axes stratégiques et leurs domaines transversaux d'application.",
        "pageUrl": "ddrs1.html",
        "axes": [
          {
            "badge": "Axe 1",
            "num": "1.",
            "title": "Gouvernance et Stratégie",
            "desc": "Intégration du développement durable dans la vision, le projet d'établissement et le pilotage décisionnel. Dialogue continu avec les parties prenantes (étudiants, personnels, collectivités, partenaires), allocation de budgets dédiés et suivi d'indicateurs d'impact mesurables."
          },
          {
            "badge": "Axe 2",
            "num": "2.",
            "title": "Formation et Pédagogie",
            "desc": "Sensibilisation et formation de 100 % des apprenants aux enjeux de la transition socio-écologique (limites planétaires, climat, biodiversité). Intégration transversale des compétences DD&RS (rapport Jouzel / socle MESR) pour préparer les ingénieurs à la prise de décision éthique et responsable."
          },
          {
            "badge": "Axe 3",
            "num": "3.",
            "title": "Recherche et Innovation",
            "desc": "Orientation et valorisation de l'activité scientifique et technologique en réponse aux Objectifs de Développement Durable (ODD). Soutien aux programmes interdisciplinaires, recherche sobre et responsable, éco-conception et transfert de technologies vertes au service de la société."
          },
          {
            "badge": "Axe 4",
            "num": "4.",
            "title": "Gestion Environnementale",
            "desc": "Maîtrise et réduction continue des impacts écologiques directs : décarbonation des mobilités pendulaires et professionnelles, efficacité et sobriété énergétique du patrimoine bâti, gestion circulaire des déchets, préservation de la biodiversité sur site et achats publics responsables."
          },
          {
            "badge": "Axe 5",
            "num": "5.",
            "title": "Politique Sociale et Inclusion",
            "desc": "Engagement institutionnel pour la responsabilité sociétale : égalité professionnelle femmes-hommes, inclusion et accessibilité des personnes en situation de handicap, égalité des chances, amélioration de la qualité de vie et santé globale, et prévention de toute forme de discrimination."
          }
        ],
        "items": [
          {
            "badge": "Axe 1",
            "num": "1.",
            "title": "Gouvernance et Stratégie",
            "desc": "Intégration du développement durable dans la vision, le projet d'établissement et le pilotage décisionnel. Dialogue continu avec les parties prenantes (étudiants, personnels, collectivités, partenaires), allocation de budgets dédiés et suivi d'indicateurs d'impact mesurables.",
            "isMuted": false
          },
          {
            "badge": "Axe 2",
            "num": "2.",
            "title": "Formation et Pédagogie",
            "desc": "Sensibilisation et formation de 100 % des apprenants aux enjeux de la transition socio-écologique (limites planétaires, climat, biodiversité). Intégration transversale des compétences DD&amp;RS (rapport Jouzel / socle MESR) pour préparer les ingénieurs à la prise de décision éthique et responsable.",
            "isMuted": false
          },
          {
            "badge": "Axe 3",
            "num": "3.",
            "title": "Recherche et Innovation",
            "desc": "Orientation et valorisation de l'activité scientifique et technologique en réponse aux Objectifs de Développement Durable (ODD). Soutien aux programmes interdisciplinaires, recherche sobre et responsable, éco-conception et transfert de technologies vertes au service de la société.",
            "isMuted": false
          },
          {
            "badge": "Axe 4",
            "num": "4.",
            "title": "Gestion Environnementale",
            "desc": "Maîtrise et réduction continue des impacts écologiques directs : décarbonation des mobilités pendulaires et professionnelles, efficacité et sobriété énergétique du patrimoine bâti, gestion circulaire des déchets, préservation de la biodiversité sur site et achats publics responsables.",
            "isMuted": false
          },
          {
            "badge": "Axe 5",
            "num": "5.",
            "title": "Politique Sociale et Inclusion",
            "desc": "Engagement institutionnel pour la responsabilité sociétale : égalité professionnelle femmes-hommes, inclusion et accessibilité des personnes en situation de handicap, égalité des chances, amélioration de la qualité de vie et santé globale, et prévention de toute forme de discrimination.",
            "isMuted": true
          },
          {
            "badge": "Tag",
            "num": "6.",
            "title": "Mobilité Durable &amp; Report Modal (Sustainable Mobility)",
            "desc": "Stratégie d'optimisation des transports articulée autour de la hiérarchie « Éviter - Transférer - Améliorer » (ASI). Promotion active du report modal vers le ferroviaire, les transports en commun et les mobilités douces face à l'autosolisme et aux vols court-courriers.",
            "isMuted": true
          },
          {
            "badge": "Tag",
            "num": "7.",
            "title": "Bilan d'Émissions de GES (BEGES / Bilan Carbone)",
            "desc": "Comptabilisation réglementaire des gaz à effet de serre (méthode ADEME / ISO 14064) sur les trois périmètres : Scope 1 (émissions directes), Scope 2 (émissions indirectes énergétiques) et Scope 3 (émissions indirectes amont/aval : déplacements, achats, logistique et cycle de vie).",
            "isMuted": false
          },
          {
            "badge": "Tag",
            "num": "8.",
            "title": "Sobriété Énergétique &amp; Efficacité",
            "desc": "Démarche articulant la sobriété (questionnement et réduction des consommations par la modification des comportements et des usages collectifs) et l'efficacité (optimisation technique des rendements énergétiques pour un même niveau de service).",
            "isMuted": false
          },
          {
            "badge": "Tag",
            "num": "9.",
            "title": "Préservation de la Biodiversité &amp; Zéro Artificialisation Nette (ZAN)",
            "desc": "Protection des écosystèmes et des continuités écologiques (trames vertes et bleues). Application des exigences légales (loi Climat et Résilience) visant à stopper la disparition nette d'espaces naturels et agricoles causée par les infrastructures et l'aménagement.",
            "isMuted": true
          },
          {
            "badge": "Tag",
            "num": "10.",
            "title": "Équité Territoriale &amp; Accessibilité (Territorial Equity)",
            "desc": "Principe de justice spatiale garantissant un accès universel, abordable et sécurisé aux réseaux de transport et aux services d'intérêt général pour l'ensemble des territoires (urbains, périurbains et ruraux), luttant contre la fracture et la précarité mobilité.",
            "isMuted": false
          },
          {
            "badge": "Tag",
            "num": "11.",
            "title": "Achats Responsables &amp; Analyse du Cycle de Vie (ACV / LCA)",
            "desc": "Intégration systématique de critères environnementaux et sociaux dans la commande publique et privée. Évaluation globale des impacts de chaque produit, infrastructure ou service de son extraction jusqu'à son recyclage ou élimination finale.",
            "isMuted": false
          },
          {
            "badge": "Tag",
            "num": "12.",
            "title": "Objectifs de Développement Durable (ODD - Agenda 2030)",
            "desc": "Cadre universel des Nations Unies comprenant 17 objectifs interdépendants pour concilier prospérité économique, progrès social et protection de la biosphère. Les politiques de transport et d'ingénierie s'articulent principalement autour des ODD 9, 11, 12 et 13.",
            "isMuted": false
          }
        ]
      },
      "sessions": {
        "1": {
          "session": 1,
          "overview": {
            "intro": "Welcome to Session 1! In this lesson, we learn how to read official European airport regulations without getting lost in legal text. You will discover the most important rule of reading technical documents: how to spot the difference between mandatory rules (shall, must) and advisory advice (should, may). You will also practice giving clear spoken explanations during a short airport crane safety activity.",
            "whyItMatters": "In civil aviation, one small word can change everything. If an aerodrome rule says 'shall', it is the law and you must follow it immediately. If it says 'should', it is recommended advice. Understanding this difference helps you read regulations quickly and explain safety rules clearly to contractors and colleagues on the airfield.",
            "keyTerms": [
              {
                "term": "Obstacle Limitation Surface (OLS)",
                "ipa": "/ˈɒb.stə.kl̩ ˌlɪm.ɪˈteɪ.ʃən ˈsɜː.fɪs/",
                "definition": "Airspace boundaries around an aerodrome kept strictly free from obstructions to protect aircraft during takeoff, climb, and approach."
              },
              {
                "term": "Safeguarding",
                "ipa": "/ˈseɪfˌɡɑː.dɪŋ/",
                "definition": "Mandatory surveillance and coordination process controlling developments, crane permits, and land use within and around the aerodrome."
              },
              {
                "term": "Visual Line of Sight (VCR)",
                "ipa": "/ˈvɪʒ.u.əl laɪn əv saɪt/",
                "definition": "Unobstructed direct visibility required from the Air Traffic Control Tower Visual Cab Room to all active movement areas."
              },
              {
                "term": "Displaced Threshold",
                "ipa": "/dɪsˈpleɪst ˈθreʃ.həʊld/",
                "definition": "A designated landing threshold relocated down the runway to provide obstacle clearance during aerodrome works."
              },
              {
                "term": "Declared Distances (TORA / LDA)",
                "ipa": "/dɪˈkleəd ˈdɪs.təns.ɪz/",
                "definition": "Officially published runway operational lengths (e.g. Take-Off Run Available, Landing Distance Available) recalculated during maintenance."
              },
              {
                "term": "NOTAM (Notice to Airmen)",
                "ipa": "/ˈnəʊ.tæm/",
                "definition": "Telecommunication notice published without delay to alert pilots to temporary changes in runway lengths, worksites, or unserviceable visual aids."
              },
              {
                "term": "Frangible Barrier",
                "ipa": "/ˈfræn.dʒɪ.bl̩ ˈbær.i.ər/",
                "definition": "Lightweight, hazard-marked barriers designed to break safely upon impact without endangering aircraft."
              },
              {
                "term": "Broom-Clean",
                "ipa": "/bruːm kliːn/",
                "definition": "Operational certification that a runway surface is completely swept, inspected, and certified free of foreign object debris (FOD) before reopening."
              },
              {
                "term": "Hand-Back Criteria",
                "ipa": "/hænd bæk kraɪˈtɪə.ri.ə/",
                "definition": "Formal safety conditions and joint physical inspection protocols required before returning a closed taxiway or runway to live air traffic."
              },
              {
                "term": "Conspicuous Marking",
                "ipa": "/kənˈspɪk.ju.əs ˈmɑː.kɪŋ/",
                "definition": "High-visibility paint schemes and flashing obstacle beacons required on all airside vehicles operating on movement areas."
              }
            ],
            "speakingTask": {
              "title": "Authentic EASA Workshop • Obstacle Safeguarding & Aerodrome Works Safety",
              "instructions": "This extension activity provides authentic spoken regulatory practice using the official EASA Part-ADR.OPS extract below. Working in pairs or trios, Student A acts as the Safeguarding Lead explaining crane restrictions, buffer zones, and NOTAM alerts, while Student B acts as the Airside Inspector auditing vehicle lighting and site clean-up criteria before reopening the area. Conclude with a 2-minute spoken summary.",
              "document": {
                "title": "EASA Part-ADR.OPS Synthesis: Obstacle Safeguarding & Aerodrome Works Safety",
                "subtitle": "Regulation (EU) No 139/2014 Extract • Points ADR.OPS.B.070, B.075 & B.080",
                "filename": "GSEA_S3_M1_S1_Lesson_Worksheet.pdf",
                "path": "docs/GSEA_S3_M1_S1_Lesson_Worksheet.pdf",
                "moodleNote": "Also available in your ENAC Moodle course space under Regulatory Documentation"
              },
              "requirements": [
                "Use at least 4 of today's 10 technical terms (e.g. OLS, Safeguarding, Displaced Threshold, Broom-Clean).",
                "Identify the critical modal anchor ('shall', 'should', or 'may') and justify why it matters operationally.",
                "Ensure both partners actively speak during your 2-minute summary or pair debate."
              ],
              "checkingPhrases": [
                "\"Hold on, does is that a strict mandatory rule (shall) or an advisory guideline (should)?\"",
                "\"Wait, what declared distances are affected: TORA, ASDA, or LDA?\"",
                "\"Stop there—has the pavement been certified broom-clean before hand-back?\"",
                "\"Let's verify the exact safety requirement regarding tower visual lines of sight...\""
              ],
              "statements": {
                "group1": "Contractor works near an active runway create higher incursion risks than normal flight operations, even when marked with unserviceability lights.",
                "group2": "Mandatory line-of-sight protection from the control tower (VCR) should strictly prohibit any temporary construction cranes within 3 km of the aerodrome boundary.",
                "group3": "A shortened runway declared distance (TORA/LDA) should automatically trigger daytime-only operations, regardless of weather conditions."
              },
              "usefulPhrases": [
                "Under Point ADR.OPS.B.070, the operator must establish procedures ensuring that...",
                "Prior to hand-back and return to service, a joint physical inspection must certify that...",
                "The obstacle limitation surface (OLS) is penetrated by mobile equipment, which requires...",
                "To mitigate the risk of surface contamination or runway incursions, our team proposes..."
              ]
            }
          },
          "objectives": {
            "title": "Session 1 Objectives — EASA Document Architecture & Regulatory Hierarchy",
            "summary": "By the end of this session, GSEA students will be able to map the 4-tier European aviation legal chain (Basic Regulation → Implementing Rules → AMC → GM), separate binding Hard Law from Soft Law, navigate real EASA Easy Access Rules PDFs using bookmarks and targeted search, explain how Alternative Means of Compliance (AltMoC) work, shut down compliance excuses in plain spoken English, and practice timed MTF spoken skills in Hour 2.",
            "items": [
              {
                "num": 1,
                "title": "The 4-Tier EASA Legal Stack",
                "description": "Map Basic Regulation (EU) 2018/1139, Implementing Rules (shall), AMC (should), and GM (may), and identify which level triggers an immediate DSAC safety finding.",
                "part": "Part 1A"
              },
              {
                "num": 2,
                "title": "Live EASA PDF Navigation",
                "description": "Open Easy Access Rules for ATM/ANS (Reg. (EU) 2017/373) in split-screen, use the Bookmarks panel (F4) and Advanced Search (Ctrl+Shift+F), and contrast Cover Regulations (Art. 1–10) with Technical Annexes (Annex IV ATS.OR.315 vs. AMC1 vs. GM).",
                "part": "Part 1B"
              },
              {
                "num": 3,
                "title": "\"Bluff the Auditor\" & Oral Clash",
                "description": "Verify four tower-manager claims directly in Reg. (EU) 2017/373 and challenge unapproved AMC deviations in plain spoken English with laptops turned away (ATM/ANS.OR.A.015).",
                "part": "Part 1C"
              },
              {
                "num": 4,
                "title": "Paired Regulatory Scavenger Hunt",
                "description": "Locate and explain Cover Regulation Articles vs. Annexes, the two AltMoC approval steps (ATM/ANS.OR.A.015), Part-CNS competence (Annex VIII, CNS.OR.100), and the Page 3 OJEU legal disclaimer.",
                "part": "Part 1D"
              },
              {
                "num": 5,
                "title": "MTF Spoken Practice Studio",
                "description": "Build Module 2 MTF exam fluency through Picture Descriptions + Vocab Games, Short Aviation News Summaries + Vocab Games, or Operational Case Study Briefings.",
                "part": "Hour 2"
              }
            ]
          },
          "lessonPlan": {
            "title": "Session 1 Lesson Plan — EASA Document Architecture & MTF Spoken Studio",
            "summary": "A 2-hour practical class for GSEA students. Hour 1 builds hands-on EASA Easy Access Rules navigation, Hard Law vs. Soft Law mastery, and AltMoC roleplay using live PDFs. Hour 2 develops Module 2 MTF spoken skills (picture description, aviation news summary, or case study briefing).",
            "items": [
              {
                "part": "Hour 1 • Stage 1",
                "title": "Opening Hook & 4-Tier EASA Stack",
                "description": "Bordeaux night-shift scenario + Constitution / Traffic Code / Driving Manual / Road-Trip Tips ladder."
              },
              {
                "part": "Hour 1 • Stage 2",
                "title": "Guided Live PDF Walkthrough",
                "description": "Split-screen setup, Bookmarks (F4), Reg. (EU) 2017/373 Cover Regs Art. 1–10 → Annex IV Part-ATS ATS.OR.315 vs. AMC1 vs. GM."
              },
              {
                "part": "Hour 1 • Stage 3",
                "title": "Activity 1 — \"Bluff the Auditor\" & Oral Clash",
                "description": "Verify 4 manager statements in the live PDF + Pair A Ops Manager vs. Pair B DSAC Inspector roleplay with laptops closed."
              },
              {
                "part": "Hour 1 • Stage 4",
                "title": "Activity 2 — 4-Case Scavenger Hunt & Debrief",
                "description": "Locate Cover Regs, ATM/ANS.OR.A.015 AltMoC hurdles, Annex VIII CNS.OR.100, and Page 3 OJEU disclaimer; debrief Cases 2 & 4."
              },
              {
                "part": "Hour 2",
                "title": "MTF Spoken Practice Studio",
                "description": "Teacher/pairs select Option 1 Picture Description + Vocab Games, Option 2 Short Aviation News Summary + Vocab Games, or Option 3 Operational Case Study Presentations."
              }
            ]
          },
          "lessonContent": {
            "hero": {
              "title": "EASA Document Architecture & Regulatory Hierarchy",
              "subtitle": "Mapping the 4-Tier Legal Stack, Live EASA PDF Navigation, Hard Law vs. Soft Law & AltMoC",
              "image": "images/s3_m1_session1_easa.jpg",
              "targetLevel": "CEFR B1–B2",
              "roleContext": "GSEA Student Training (TSEEAC Airside & Safeguarding Focus)",
              "duration": "120 Minutes"
            },
            "openingSession": {
              "title": "Activity 1: Warm-up & Entry Spot-Check",
              "summary": "Break the ice, discuss reading challenges in English, and test your baseline knowledge of airport rules.",
              "modeBadges": [
                "Pairs (2 students)",
                "Spoken Discussion"
              ],
              "instructions": [
                "In pairs, discuss the 3 opening questions about reading official manuals in English.",
                "Read each of the 4 Entry Spot-Check questions below and discuss your answers together.",
                "Click 'Reveal Answer' to check your reasoning and see the plain English explanation."
              ],
              "deliverable": "Shared agreement on 2 quick scanning tricks and completed 4-question diagnostic.",
              "teacherNotes": "Encourage spontaneous speaking. Don't worry about perfect grammar during warm-up; focus on building confidence and getting students comfortable talking about rules in English.",
              "newsPrompts": [
                {
                  "id": 1,
                  "question": "Why are official aviation manuals often 300 to 500 pages long?",
                  "exampleAnswers": [
                    "In my opinion, it is because aviation safety leaves zero room for guessing. The rules have to cover every possible weather condition, airport layout, aircraft size, and emergency scenario.",
                    "Also, many rules are written after real accidents. Every time investigators discover a new hazard, a new safety rule is added to make sure it never happens again."
                  ],
                  "part": "Part 1"
                },
                {
                  "id": 2,
                  "question": "When you need to find one specific rule in a huge PDF, what is your personal strategy?",
                  "exampleAnswers": [
                    "I always press Ctrl + F (or Cmd + F) and search for very specific keywords—like 'crane', 'gradient', or '28 days'—rather than reading through dozens of pages.",
                    "My strategy is to check the Table of Contents first to find the right Subpart (like Subpart H for obstacle surfaces), and then scan the section titles."
                  ],
                  "part": "Part 2"
                },
                {
                  "id": 3,
                  "question": "Have you ever had to explain a complicated rule to someone who didn't understand it?",
                  "exampleAnswers": [
                    "Yes, during an internship, I had to explain to a delivery driver why he couldn't park near the apron gate. I explained that an aircraft was arriving in 15 minutes and needed the space clear.",
                    "I think the best trick is to explain the safety reason behind the rule ('It protects landing planes from hitting obstacles') rather than just saying 'No, it's forbidden'."
                  ],
                  "part": "Part 3"
                }
              ],
              "diagnostic": {
                "title": "Airport Rules Entry Spot-Check",
                "instructions": "Discuss each question with your partner, then click to check your answer.",
                "questions": [
                  {
                    "id": 1,
                    "q": "What is the simple difference between a Law (Regulation) and a Guide (Guidance Material)?",
                    "answer": "A Law is mandatory (you must obey it 100% or face legal penalties). A Guide gives practical advice and examples to help you follow the law correctly.",
                    "part": "Part 1"
                  },
                  {
                    "id": 2,
                    "q": "In European aviation documents, what does the word 'SHALL' mean?",
                    "answer": "'Shall' means a mandatory requirement. You have no choice: it is required by law.",
                    "part": "Part 2"
                  },
                  {
                    "id": 3,
                    "q": "What is an 'Obstacle Limitation Surface' (OLS) in everyday words?",
                    "answer": "It is an invisible safety bubble or slope in the sky around the runway where tall cranes, trees, and buildings are strictly forbidden to protect landing planes.",
                    "part": "Part 3"
                  },
                  {
                    "id": 4,
                    "q": "What is a NOTAM (Notice to Airmen)?",
                    "answer": "A quick, urgent official alert sent to all pilots informing them about temporary airport hazards, such as closed taxiways, broken lights, or construction cranes.",
                    "part": "Part 4"
                  }
                ]
              },
              "modalSpectrum": [
                {
                  "level": "SHALL / MUST",
                  "commitment": "100% Mandatory",
                  "desc": "Strict legal obligation. Non-compliance constitutes a safety breach or legal violation.",
                  "tone": "Firm command / direct order",
                  "color": "rose"
                },
                {
                  "level": "SHALL NOT",
                  "commitment": "Prohibition",
                  "desc": "Zero tolerance. Strictly forbidden under law or operational directives.",
                  "tone": "Absolute restriction",
                  "color": "red"
                },
                {
                  "level": "SHOULD",
                  "commitment": "75% Recommended (AMC)",
                  "desc": "Acceptable Means of Compliance. Standard best practice; deviations require formal safety approval.",
                  "tone": "Strong recommendation / best practice",
                  "color": "amber"
                },
                {
                  "level": "MAY / CAN",
                  "commitment": "0–50% Discretionary (GM)",
                  "desc": "Guidance Material. An authorized option, illustrative example, or statutory permission.",
                  "tone": "Permitted option / practical method",
                  "color": "emerald"
                }
              ]
            },
            "documentExtract": {
              "title": "Activity 2: Reading the EASA Crane Rule",
              "summary": "Scan an authentic, expanded EASA regulatory extract to locate safety surfaces and crane rules.",
              "modeBadges": [
                "Pairs or Small Groups",
                "Document Scanning"
              ],
              "instructions": [
                "Examine the official EASA extract below (CS-ADR-DSN Subpart H & GM1).",
                "Notice the layout: Regulation number, title, sub-paragraphs, and Guidance Material.",
                "Work with your partner to answer the 4 reading questions below.",
                "Click 'Reveal Answer' to verify your answers."
              ],
              "deliverable": "Completed answers to all 4 reading questions with exact clause references.",
              "teacherNotes": "Point out how European rules use numbering (H.400, H.415) and how GM (Guidance Material) provides practical explanations. Remind students they don't need to read every single word—train them to scan for keywords like 'gradient', '28 days', and 'NOTAM'.",
              "docRef": "EASA CS-ADR-DSN • Subpart H — Obstacle Limitation Surfaces",
              "docText": "[EASA CS-ADR-DSN — BOOK 1: CERTIFICATION SPECIFICATIONS FOR AERODROMES DESIGN]\nSUBPART H — OBSTACLE LIMITATION SURFACES (OLS)\n\nCS-ADR-DSN.H.400 Purpose & Applicability\n(a) The purpose of the obstacle limitation surfaces is to define the airspace around aerodromes to be maintained free from obstacles so as to permit the intended aeroplane operations at the aerodromes to be conducted safely and to prevent the aerodromes from becoming unusable by the growth of obstacles around the aerodromes.\n(b) These specifications shall apply to all runways intended for use by commercial air transport aeroplanes.\n\nCS-ADR-DSN.H.415 Approach Surface Specifications\n(a) Applicability: An approach surface shall be established for each runway direction intended to be used for landing.\n(b) Characteristics: The limits of the approach surface shall comprise:\n    (1) An inner edge of specified length, horizontal and perpendicular to the extended runway centre line, located at a distance of 60 m prior to the runway threshold.\n    (2) Two sides originating at the ends of the inner edge and diverging uniformly at a rate of 10% (Code 3/4) from the extended runway centre line.\n    (3) An outer edge parallel to the inner edge located at the specified distance.\n(c) Elevation: The elevation of the inner edge shall be equal to the elevation of the midpoint of the threshold.\n(d) Slope: The slope of the approach surface shall be measured in the vertical plane containing the centre line of the runway and shall not exceed 2.0% (1:50 gradient) for code number 3 and 4 precision instrument runways.\n(e) Prohibition: New objects or extensions of existing objects shall not be permitted above an approach surface within the aerodrome safeguarding boundary except when, in the opinion of the appropriate authority, the new object or extension would be shielded by an existing immovable object.\n\nGM1 CS-ADR-DSN.H.415 Construction Equipment & Mobile Cranes\n(a) Mobile obstacles, including tall building cranes, concrete pump vehicles, and drilling rigs operating in the vicinity of the aerodrome, constitute temporary obstacles and shall be safeguarded in advance.\n(b) Construction contractors intending to erect any crane exceeding 25 metres above ground level within 4 kilometres of the aerodrome reference point shall provide written notification to the aerodrome operator at least 28 calendar days prior to assembly.\n(c) Where a temporary obstacle penetrates an established obstacle limitation surface, the aerodrome operator shall request the competent civil aviation authority to issue a Notice to Airmen (NOTAM), mandate low-intensity or medium-intensity red obstacle warning lights, and establish operational restrictions if safety margins are compromised.",
              "questions": [
                {
                  "id": 1,
                  "q": "Where does the Approach Surface start in relation to the runway threshold?",
                  "answer": "Clause H.415(b)(1) states it starts at an inner edge located 60 metres prior to the runway threshold.",
                  "part": "Part 1"
                },
                {
                  "id": 2,
                  "q": "What is the maximum allowed upward slope (gradient) for precision runways?",
                  "answer": "Clause H.415(d) states the slope shall not exceed 2.0% (which means a 1:50 gradient).",
                  "part": "Part 2"
                },
                {
                  "id": 3,
                  "q": "Are builders allowed to build new structures above this approach surface?",
                  "answer": "Clause H.415(e) states new objects shall not be permitted above an approach surface, unless they are shielded by an existing permanent object.",
                  "part": "Part 3"
                },
                {
                  "id": 4,
                  "q": "How many days in advance must a construction company tell the airport before putting up a crane over 25m?",
                  "answer": "Clause GM1 CS-ADR-DSN.H.415(b) requires written notification at least 28 calendar days prior to crane assembly.",
                  "part": "Part 4"
                }
              ],
              "jargonBuster": [
                {
                  "id": 1,
                  "formal": "Pursuant to Article 4(...)",
                  "plain": "Following / According to Article 4",
                  "note": "Direct reference to an active rule"
                },
                {
                  "id": 2,
                  "formal": "Without prejudice to Subpart C(...)",
                  "plain": "Without affecting or altering existing rules in Subpart C",
                  "note": "Protects existing regulations"
                },
                {
                  "id": 3,
                  "formal": "Shall enter into force on(...)",
                  "plain": "Becomes legally binding and active on [date]",
                  "note": "Official starting date"
                },
                {
                  "id": 4,
                  "formal": "Competent authority",
                  "plain": "The official oversight body (e.g., DSAC / DGAC in France)",
                  "note": "Regulatory inspectorate"
                },
                {
                  "id": 5,
                  "formal": "Derogation from the rule",
                  "plain": "An authorized exception to the general requirement",
                  "note": "Official exemption"
                },
                {
                  "id": 6,
                  "formal": "Consolidated version",
                  "plain": "Combined updated text containing all previous amendments",
                  "note": "All-in-one text"
                },
                {
                  "id": 7,
                  "formal": "Opt-outs notified by Member States",
                  "plain": "Formal exemptions permitted to Member States",
                  "note": "National exemptions"
                },
                {
                  "id": 8,
                  "formal": "Repealed with effect from(...)",
                  "plain": "Officially cancelled and replaced starting on [date]",
                  "note": "Outdated rule removed"
                }
              ]
            },
            "rulesPractice": {
              "title": "Activity 3: Words for Rules: Must, Shall, Should, May",
              "summary": "Master the words used in aviation rules to express legal obligations, prohibitions, and advice.",
              "modeBadges": [
                "Individual & Pairs",
                "Language Clinic"
              ],
              "instructions": [
                "Review the plain English explanation table below.",
                "Complete the 5 practice sentences by choosing the correct rule word.",
                "Click 'Check Answer' to verify your choice and read the reason."
              ],
              "deliverable": "Completed 5-question language clinic with 100% correct rule identification.",
              "teacherNotes": "Emphasize to students that in French 'doit' can mean both 'shall' and 'should'. In English aviation rules, 'shall' is 100% compulsory law, while 'should' is strong advice. Getting this wrong can cause major legal confusion!",
              "rulesTable": [
                {
                  "word": "Shall / Must",
                  "meaning": "100% Mandatory Rule",
                  "example": "The airport shall install red warning lights on the crane.",
                  "tip": "Use when the rule is required by law with zero choice.",
                  "part": "Part 1"
                },
                {
                  "word": "Shall not / Must not",
                  "meaning": "Strictly Forbidden",
                  "example": "Cranes shall not penetrate the approach surface.",
                  "tip": "Use when an action is illegal and dangerous.",
                  "part": "Part 2"
                },
                {
                  "word": "Should",
                  "meaning": "Strong Recommendation",
                  "example": "The builder should lower the crane boom at night.",
                  "tip": "Best practice and advice, but not an absolute legal duty.",
                  "part": "Part 3"
                },
                {
                  "word": "May",
                  "meaning": "Allowed / Optional",
                  "example": "The contractor may apply for a special night permit.",
                  "tip": "Use when an option or permission is available.",
                  "part": "Part 4"
                }
              ],
              "drills": [
                {
                  "id": 1,
                  "sentence": "Contractors _______ notify the airport operator 28 days before erecting a tall crane.",
                  "options": [
                    "shall",
                    "should",
                    "may"
                  ],
                  "correct": "shall",
                  "rationale": "This is a mandatory safety rule required by GM1 CS-ADR-DSN.H.415(b).",
                  "part": "Part 1"
                },
                {
                  "id": 2,
                  "sentence": "Unshielded objects _______ be permitted above the approach slope.",
                  "options": [
                    "shall not",
                    "may not",
                    "should not"
                  ],
                  "correct": "shall not",
                  "rationale": "Clause H.415(e) strictly forbids new obstacles penetrating the approach surface.",
                  "part": "Part 2"
                },
                {
                  "id": 3,
                  "sentence": "To reduce danger, builders _______ lower the crane boom whenever winds exceed 30 knots.",
                  "options": [
                    "should",
                    "may",
                    "shall not"
                  ],
                  "correct": "should",
                  "rationale": "This is a strong recommended safety precaution.",
                  "part": "Part 3"
                },
                {
                  "id": 4,
                  "sentence": "The airport operator _______ issue a temporary permit if all safety conditions are met.",
                  "options": [
                    "may",
                    "shall not",
                    "must not"
                  ],
                  "correct": "may",
                  "rationale": "The operator has the permission and authority to approve it if safe.",
                  "part": "Part 4"
                },
                {
                  "id": 5,
                  "sentence": "All airside construction workers _______ wear high-visibility vests at all times.",
                  "options": [
                    "must",
                    "may",
                    "could"
                  ],
                  "correct": "must",
                  "rationale": "High-visibility gear is an absolute mandatory safety requirement.",
                  "part": "Part 5"
                }
              ],
              "denominalizationClinic": [
                {
                  "id": 1,
                  "legal": "Implementation of immediate containment measures shall be conducted by the operator upon the identification of a hydraulic fluid spill exceeding 5 square metres.",
                  "direct": "Ground staff must contain hydraulic spills over 5 m² immediately.",
                  "explanation": "Convert passive nominalization \"implementation shall be conducted upon identification\" into direct, active imperative speech (\"must contain immediately\")."
                },
                {
                  "id": 2,
                  "legal": "Notification of the competent authority regarding runway incursions should be executed by the safety manager within a timeframe not exceeding 72 hours.",
                  "direct": "The safety manager should notify DSAC of runway incursions within 72 hours.",
                  "explanation": "Convert \"notification should be executed within a timeframe not exceeding\" into clear active verb \"should notify\"."
                },
                {
                  "id": 3,
                  "legal": "Placement of rubber chocks against the main landing gear tyres shall be performed immediately upon the complete cessation of aircraft movement.",
                  "direct": "Handlers must chock the main wheels immediately after the aircraft stops.",
                  "explanation": "Convert \"placement shall be performed upon complete cessation\" into direct spoken command \"must chock after the aircraft stops\"."
                }
              ]
            },
            "spokenActivity": {
              "title": "Activity 4: Speaking Role-Play: Talking to the Builder",
              "summary": "Role-play a polite, professional discussion between a GSEA safety officer and a construction contractor.",
              "modeBadges": [
                "Groups of 3",
                "Spoken Role-Play"
              ],
              "instructions": [
                "Form groups of 3 students: Student A (GSEA Safety Officer), Student B (Building Contractor), Student C (Observer / Coach).",
                "Read the scenario carefully. You have 5 minutes to prepare your arguments.",
                "Conduct the 6-minute spoken role-play using the 'Useful Phrases' box.",
                "Student C provides 2 minutes of feedback using the Peer Checklist, then switch roles."
              ],
              "deliverable": "Spoken role-play completed by all students with agreed safety compromise.",
              "teacherNotes": "Ensure students use polite, diplomatic English rather than aggressive confrontation. Useful phrases like 'According to the safety rules...' and 'What we can do is...' help maintain a cooperative atmosphere.",
              "scenario": "A construction company wants to put up a 48-metre mobile crane 1,200 metres from Runway 09 to build a new airport hotel. The crane will penetrate the approach surface by 6 metres. The contractor needs to start tomorrow, but they only sent the request yesterday!",
              "roles": [
                {
                  "title": "Student A: GSEA Safety Officer",
                  "badge": "Safety & Compliance",
                  "bullets": [
                    "Explain politely that the 28-day notification rule was not respected.",
                    "Show that the 48m crane penetrates the approach slope by 6m (illegal).",
                    "Propose a safe solution: lower the crane to 38m, work only at night (23h–05h) during runway closure, install flashing red lights, and wait 5 days for a NOTAM."
                  ],
                  "part": "Part 1"
                },
                {
                  "title": "Student B: Construction Manager",
                  "badge": "Project & Deadlines",
                  "bullets": [
                    "Explain that delays cost €15,000 per day in rented equipment.",
                    "Argue that the crane is off to the side and not directly in front of the runway.",
                    "Try to negotiate starting earlier, but agree to safety lights and night work if necessary."
                  ],
                  "part": "Part 2"
                },
                {
                  "title": "Student C: Observer & Coach",
                  "badge": "Peer Feedback",
                  "bullets": [
                    "Listen carefully to both speakers.",
                    "Check: Did Student A use correct rule words (shall, must, should)?",
                    "Check: Was the conversation polite and professional?",
                    "Give 2 positive points and 1 suggestion for improvement."
                  ],
                  "part": "Part 3"
                }
              ],
              "usefulPhrases": [
                "According to EASA safety rules, we cannot allow...",
                "I completely understand your deadline, but flight safety is our top priority.",
                "The problem is that the crane penetrates the approach safety surface by 6 metres.",
                "What we can propose instead is...",
                "If you agree to work only at night and install red lights, we can approve it.",
                "Let's write down this agreement so both sides are protected."
              ],
              "spotTheBug": {
                "title": "Activity 4A: Spot the Safety Bug (Partner Listening Game)",
                "instructions": [
                  "Form pairs: Student A (Reader) and Student B (Detector).",
                  "Student A reads their official copy aloud at a normal speaking pace.",
                  "Student B follows their bugged copy and interrupts immediately using checking phrases when they hear an error.",
                  "Click 'Reveal 3 Intentional Bugs' to check your answers, then switch roles."
                ],
                "checkingPhrases": [
                  "Hold on a second, did you say SHALL or SHOULD?",
                  "Wait, let me double check that number—did you say 5 km or 15 km?",
                  "Stop there—that sounds optional, but isn't it mandatory?",
                  "Wait, did you say 24 hours or 72 hours?"
                ],
                "pairs": [
                  {
                    "id": 1,
                    "topic": "Apron Vehicle Movement & Right of Way (ADR.OPS.B.028)",
                    "studentA": "Drivers operating on the airside movement area SHALL give way to moving aircraft, aircraft under tow, and emergency response vehicles displaying active visual beacons. Except when strictly necessary for aircraft servicing operations, vehicles SHALL NOT be driven within the designated aircraft safety envelope. Aerodrome operators SHOULD establish mandatory maximum apron speed limits not exceeding 25 km/h on standard roadways and 10 km/h in the vicinity of aircraft stands.",
                    "studentB": "Drivers operating on the airside movement area MAY give way to moving aircraft, aircraft under tow, and emergency response vehicles displaying active visual beacons. Except when strictly necessary for aircraft servicing operations, vehicles SHALL be driven within the designated aircraft safety envelope. Aerodrome operators SHOULD establish mandatory maximum apron speed limits not exceeding 40 km/h on standard roadways and 10 km/h in the vicinity of aircraft stands.",
                    "bugs": [
                      "Bug 1: 'shall give way' changed to 'may give way' (Replaced strict legal command with optional courtesy)",
                      "Bug 2: 'shall not be driven' changed to 'shall be driven' (Prohibited area turned into mandatory command)",
                      "Bug 3: '25 km/h' changed to '40 km/h' (Factual/numerical parameter alteration)"
                    ]
                  },
                  {
                    "id": 2,
                    "topic": "Fuelling Safety & Lightning (ADR.OPS.B.055)",
                    "studentA": "Aircraft refuelling with passengers embarking, on board, or disembarking SHALL only take place when ground staff maintain a clear evacuation path through at least two cabin exits. All refuelling operations SHALL cease immediately if lightning discharges are detected within a 5-kilometre radius of the aerodrome perimeter. Aerodrome personnel SHOULD verify that fire-fighting suppression equipment is positioned within 30 metres of the fuelling connection point.",
                    "studentB": "Aircraft refuelling with passengers embarking, on board, or disembarking SHOULD only take place when ground staff maintain a clear evacuation path through at least two cabin exits. All refuelling operations SHALL cease immediately if lightning discharges are detected within a 15-kilometre radius of the aerodrome perimeter. Aerodrome personnel MAY verify that fire-fighting suppression equipment is positioned within 30 metres of the fuelling connection point.",
                    "bugs": [
                      "Bug 1: 'shall only take place' changed to 'should only take place' (Demoted hard law to AMC recommendation)",
                      "Bug 2: '5-kilometre' changed to '15-kilometre' (Factual weather distance bug)",
                      "Bug 3: 'should verify' changed to 'may verify' (Demoted recommended safety measure to optional discretion)"
                    ]
                  },
                  {
                    "id": 3,
                    "topic": "Occurrence Reporting & Timelines (ADR.OPS.B.080)",
                    "studentA": "Aerodrome operators and ground handling service providers SHALL report any safety-related occurrence involving runway incursions or aircraft damage to the competent authority within 72 hours of becoming aware of the event. Reports SHALL contain all relevant factual details regarding the environmental conditions, personnel qualifications, and equipment involved. When supplementary safety information becomes available after the initial submission, the operator SHOULD provide an updated analysis to the competent authority without undue delay.",
                    "studentB": "Aerodrome operators and ground handling service providers SHALL report any safety-related occurrence involving runway incursions or aircraft damage to the competent authority within 24 hours of becoming aware of the event. Reports MAY contain all relevant factual details regarding the environmental conditions, personnel qualifications, and equipment involved. When supplementary safety information becomes available after the initial submission, the operator SHALL NOT provide an updated analysis to the competent authority without undue delay.",
                    "bugs": [
                      "Bug 1: '72 hours' changed to '24 hours' (Procedural deadline error)",
                      "Bug 2: 'shall contain' changed to 'may contain' (Diluted mandatory report contents into optional suggestions)",
                      "Bug 3: 'should provide' changed to 'shall not provide' (Reversed compliance obligation into a prohibition)"
                    ]
                  },
                  {
                    "id": 4,
                    "topic": "De-icing Fluid Containment & Runoff (ADR.OPS.B.035)",
                    "studentA": "De-icing operations SHALL take place exclusively on designated de-icing pads equipped with fluid recovery drainage valves. Aerodrome operators SHALL NOT permit contaminated glycol fluid to drain into unlined perimeter ditches or municipal freshwater channels. In the event of an uncontained chemical release exceeding 500 litres, the aerodrome operator SHALL inform the competent authority within 2 hours.",
                    "studentB": "De-icing operations SHOULD take place exclusively on designated de-icing pads equipped with fluid recovery drainage valves. Aerodrome operators MAY permit contaminated glycol fluid to drain into unlined perimeter ditches or municipal freshwater channels. In the event of an uncontained chemical release exceeding 50 litres, the aerodrome operator SHALL inform the competent authority within 2 hours.",
                    "bugs": [
                      "Bug 1: 'shall take place' changed to 'should take place' (Hard law downgraded to AMC)",
                      "Bug 2: 'shall not permit' changed to 'may permit' (Prohibited environmental violation turned into permitted action)",
                      "Bug 3: '500 litres' changed to '50 litres' (Threshold reporting parameter bug)"
                    ]
                  }
                ],
                "summary": "Practice catching errors in modal commitment, numbers, and deadlines as your partner reads authentic EASA rules.",
                "modeBadges": [
                  "Pairs (2 students)",
                  "Listening & Speaking Game"
                ],
                "deliverable": "Identified all 3 compliance bugs across the chosen scenario."
              },
              "roleplay": {
                "title": "Activity 4B: Speaking Role-Play: Talking to the Builder",
                "summary": "Role-play a polite, professional discussion between a GSEA safety officer, a construction contractor, and an observer.",
                "modeBadges": [
                  "Groups of 3",
                  "Spoken Role-Play"
                ],
                "instructions": [
                  "Form groups of 3 students: Student A (GSEA Safety Officer), Student B (Building Contractor), Student C (Observer / Coach).",
                  "Read the scenario carefully. You have 5 minutes to prepare your arguments.",
                  "Conduct the 6-minute spoken role-play using the 'Useful Phrases' box.",
                  "Student C provides 2 minutes of feedback using the interactive Peer Checklist below, then switch roles."
                ],
                "deliverable": "Spoken role-play completed by all students with agreed safety compromise.",
                "teacherNotes": "Ensure students use polite, diplomatic English rather than aggressive confrontation. Useful phrases like 'According to the safety rules...' and 'What we can do is...' help maintain a cooperative atmosphere.",
                "scenario": "A construction company wants to put up a 48-metre mobile crane 1,200 metres from Runway 09 to build a new airport hotel. The crane will penetrate the approach surface by 6 metres. The contractor needs to start tomorrow, but they only sent the request yesterday!",
                "roles": [
                  {
                    "title": "Student A: GSEA Safety Officer",
                    "badge": "Safety & Compliance",
                    "bullets": [
                      "Explain politely that the 28-day notification rule was not respected.",
                      "Show that the 48m crane penetrates the approach slope by 6m (illegal).",
                      "Propose a safe solution: lower the crane to 38m, work only at night (23h–05h) during runway closure, install flashing red lights, and wait 5 days for a NOTAM."
                    ],
                    "part": "Part 1"
                  },
                  {
                    "title": "Student B: Construction Manager",
                    "badge": "Project & Deadlines",
                    "bullets": [
                      "Explain that delays cost €15,000 per day in rented equipment.",
                      "Argue that the crane is off to the side and not directly in front of the runway.",
                      "Try to negotiate starting earlier, but agree to safety lights and night work if necessary."
                    ],
                    "part": "Part 2"
                  },
                  {
                    "title": "Student C: Observer & Coach",
                    "badge": "Peer Feedback",
                    "bullets": [
                      "Listen carefully to both speakers.",
                      "Check: Did Student A use correct rule words (shall, must, should)?",
                      "Check: Was the conversation polite and professional?",
                      "Give 2 positive points and 1 suggestion for improvement."
                    ],
                    "part": "Part 3"
                  }
                ],
                "usefulPhrases": [
                  "According to EASA safety rules, we cannot allow...",
                  "I completely understand your deadline, but flight safety is our top priority.",
                  "The problem is that the crane penetrates the approach safety surface by 6 metres.",
                  "What we can propose instead is...",
                  "If you agree to work only at night and install red lights, we can approve it.",
                  "Let's write down this agreement so both sides are protected."
                ],
                "peerChecklist": [
                  {
                    "id": 1,
                    "label": "Did Student A use correct rule words (shall, must, should, may) without hesitating?"
                  },
                  {
                    "id": 2,
                    "label": "Did Student B express the commercial deadlines and equipment costs clearly?"
                  },
                  {
                    "id": 3,
                    "label": "Was the conversation polite, professional, and diplomatic throughout?"
                  },
                  {
                    "id": 4,
                    "label": "Did both speakers reach a realistic safety compromise (night work, lower boom, red warning lights)?"
                  }
                ]
              }
            },
            "safetyCheck": {
              "title": "Activity 5: Safety Check: What Could Go Wrong?",
              "summary": "Work together to evaluate the crane hazard and confirm the safety decision.",
              "modeBadges": [
                "Whole Class / Pairs",
                "Safety Evaluation"
              ],
              "instructions": [
                "Review the 4 simple questions in the Safety Check table below.",
                "Ensure you can explain each row in clear, spoken English.",
                "Confirm the final decision as a team."
              ],
              "deliverable": "Completed Safety Check table verified by all students.",
              "teacherNotes": "This plain-English table replaces complicated technical risk matrices. It trains students to articulate problems, consequences, and solutions clearly.",
              "rows": [
                {
                  "question": "1. What is the problem?",
                  "answer": "A contractor wants to place a 48m crane near Runway 09 with only 24 hours notice, penetrating the approach surface by 6m.",
                  "part": "Part 1"
                },
                {
                  "question": "2. What could happen?",
                  "answer": "An approaching plane in bad weather or low visibility could collide with the crane, or pilots could get distracted.",
                  "part": "Part 2"
                },
                {
                  "question": "3. How do we fix it?",
                  "answer": "1) Reduce crane height to 38m maximum.<br>2) Install medium-intensity flashing red obstacle lights.<br>3) Restrict crane operations to night runway closure (23h00–05h00).<br>4) Issue an official NOTAM to all airlines.",
                  "part": "Part 3"
                },
                {
                  "question": "4. Our Decision",
                  "answer": "APPROVED WITH CONDITIONS: The contractor may proceed once the 4 protective steps are verified on site.",
                  "part": "Part 4"
                }
              ],
              "rulesToReality": {
                "title": "Rules to Reality: 60-Second Pair Spoken Wrap-Up",
                "prompt": "Pick one operational rule from today (crane height, FOD, apron speed, refuelling in lightning, or glycol runoff). In pairs, deliver an unscripted 60-second operational summary explaining: 1) What is the exact rule? 2) Why do ground teams sometimes ignore it? 3) What is the real-world safety consequence on the ramp?"
              }
            }
          },
          "presentation": {
            "title": "Session 1 Class Presentation • EASA Rules & Aerodrome Safeguarding",
            "subtitle": "Interactive Projection Slide Deck for Point ADR.OPS.B.070, Statutory Modals & OLS Protection",
            "slides": [
              {
                "num": "01",
                "badge": "01 • Legal Authority & Scope",
                "title": "EASA Regulation (EU) No 139/2014 • Part-ADR.OPS",
                "subtitle": "European Aviation Safety Framework for Aerodrome Operations",
                "takeaway": "Safety in the aerodrome environment is legally defined and regulated at European level, leaving zero tolerance for uncoordinated airside changes.",
                "cards": [
                  {
                    "tag": "Core Mandate",
                    "heading": "Protecting Aircraft Operations",
                    "text": "Establishes binding European standards to protect aircraft during approach, landing, taxiing, and departure within the aerodrome safeguarding perimeter."
                  },
                  {
                    "tag": "Key Operational Regulations",
                    "heading": "Point ADR.OPS.B.070 & B.075",
                    "text": "Direct statutory duty governing aerodrome works safety, obstacle reporting, and the safeguarding of visual lines of sight and obstacle limitation surfaces."
                  },
                  {
                    "tag": "Obligated Stakeholders",
                    "heading": "Who Must Comply?",
                    "text": "Aerodrome operators, air navigation service providers (ANSPs), airside contractors, and maintenance teams operate under unified EASA compliance."
                  }
                ],
                "teacherPrompt": "Ask the class: Why can a national airport not simply invent its own local obstacle rules? What gives EASA regulations superior legal force over individual aerodrome manuals?"
              },
              {
                "num": "02",
                "badge": "02 • Regulatory Architecture",
                "title": "Hard Law vs. Soft Law • How EASA Rules Work",
                "subtitle": "Understanding the Vital Operational Distinction between IR, AMC, and GM",
                "takeaway": "Implementing Rules tell you WHAT you must achieve by law; AMC gives an approved way HOW to do it; GM explains the technical reasoning.",
                "cards": [
                  {
                    "tag": "Hard Law (Mandatory)",
                    "heading": "Implementing Rules (IR)",
                    "text": "European Commission executive regulations. 100% legally binding across all EU Member States. Zero deviation permitted without formal state derogation."
                  },
                  {
                    "tag": "Soft Law (Approved Means)",
                    "heading": "Acceptable Means of Compliance (AMC)",
                    "text": "Official technical specifications illustrating approved compliance. Following AMC creates legal presumption of compliance; deviations require formal AltMOC validation."
                  },
                  {
                    "tag": "Advisory Material",
                    "heading": "Guidance Material (GM)",
                    "text": "Non-binding explanatory text, real-world examples, and statutory background assisting aerodrome personnel in everyday operational decision-making."
                  }
                ],
                "teacherPrompt": "Concept check: If an airport invents an innovative laser scanning method to monitor runway obstacle clearances instead of the published AMC, can they use it immediately? What is an AltMOC?"
              },
              {
                "num": "03",
                "badge": "03 • Statutory Modals",
                "title": "Words for Rules • Shall, Should, May & Shall Not",
                "subtitle": "Legal Precision & Operational Obligation in European Aviation Law",
                "takeaway": "In European aviation law, confusing 'shall' and 'should' is a severe regulatory error. One is an inescapable legal obligation; the other is recommended guidance.",
                "cards": [
                  {
                    "tag": "100% Law • Obligation",
                    "heading": "SHALL / MUST",
                    "text": "Absolute mandatory statutory duty. Zero choice, zero delay permitted. E.g.: 'The aerodrome operator shall establish procedures for aerodrome works safety.'"
                  },
                  {
                    "tag": "Prohibition • Violation",
                    "heading": "SHALL NOT / MUST NOT",
                    "text": "Strict prohibition. Non-compliance results in an immediate safety violation. E.g.: 'Unplanned works shall not take place on active runways.'"
                  },
                  {
                    "tag": "Recommendation • AMC",
                    "heading": "SHOULD",
                    "text": "Strongly recommended best practice. Advisable under AMC; alternatives require approved equivalent safety cases. E.g.: 'Equipment should remain outside active strips.'"
                  },
                  {
                    "tag": "Permission • Discretion",
                    "heading": "MAY / CAN",
                    "text": "Statutory discretion or optional authorization under defined regulatory conditions. E.g.: 'Low-height apron equipment may be exempted from flashing beacons.'"
                  }
                ],
                "warning": "⚠️ French Spoken Trap: The French verb 'devoir' translates to both 'shall' and 'should'. Always use 'shall/must' for binding obligations and 'should' for advisory guidance.",
                "teacherPrompt": "Pair exercise: Have students contrast: 'The contractor shall inspect the runway' vs. 'The contractor should inspect the runway.' Who is legally responsible if FOD causes an engine strike?"
              },
              {
                "num": "04",
                "badge": "04 • Airspace Protection",
                "title": "Obstacle Limitation Surfaces (OLS) & Safeguarding",
                "subtitle": "Protecting the 3D Flight Corridors around Active Runways",
                "takeaway": "The Shielding Principle: a new structure breaching an OLS can only be approved without operational restrictions if completely shielded by an existing permanent obstacle.",
                "cards": [
                  {
                    "tag": "In-Flight Corridors",
                    "heading": "Approach & Take-Off Climb",
                    "text": "Inclined 3D planes extending from runway ends to protect aircraft during the critical low-altitude approach, landing flare, and initial climb-out phases."
                  },
                  {
                    "tag": "Lateral Protection",
                    "heading": "Transitional & Inner Horizontal",
                    "text": "Sloping lateral surfaces flanking the runway strip and a horizontal ceiling protecting aircraft flying visual circuits and missed-approach maneuvers."
                  },
                  {
                    "tag": "Tower Visual Line of Sight",
                    "heading": "VCR Line of Sight & Infringement",
                    "text": "Direct line of sight from the Visual Control Room (Tower cab). Obstacle Infringement occurs whenever a crane or building breaches an established OLS plane."
                  }
                ],
                "teacherPrompt": "Ask the class: A mobile crane is 45m high and located 800m north of Runway 14L. Why must the aerodrome safety team check both OLS breach and Tower visual line of sight?"
              },
              {
                "num": "05",
                "badge": "05 • Works Safety",
                "title": "Aerodrome Works Safety & Threshold Displacement",
                "subtitle": "Point ADR.OPS.B.070 Requirements for Active Airside Maintenance",
                "takeaway": "No runway may be reopened following night maintenance without formal hand-back inspection and ATC clearance under the broom-clean standard.",
                "cards": [
                  {
                    "tag": "Runway Recalibration",
                    "heading": "Displaced Threshold & Distances",
                    "text": "When maintenance affects the runway extremity, the landing threshold is moved forward. Declared distances (TORA, TODA, ASDA, LDA) must be recalculated and published."
                  },
                  {
                    "tag": "Airside Demarcation",
                    "heading": "Frangible Barriers & Conspicuous Markings",
                    "text": "Worksite perimeters must feature low-mass frangible barriers, red/white chequered flags, and flashing aviation-yellow beacons visible day and night."
                  },
                  {
                    "tag": "Pavement Hand-Back",
                    "heading": "Broom-Clean Pavement Standard",
                    "text": "Before hand-back to flight operations at dawn, the pavement must be inspected, free of loose aggregate or tools, certified 100% FOD-free, and signed off with ATC."
                  }
                ],
                "teacherPrompt": "Discussion: What is the operational difference between TORA (Take-Off Run Available) and LDA (Landing Distance Available) when Runway 09 has a displaced threshold?"
              },
              {
                "num": "06",
                "badge": "06 • Information Flow",
                "title": "Operational Notice Flow • NOTAM & AIP Publishing",
                "subtitle": "How Airside Safeguarding Changes Reach the Cockpit & Dispatchers",
                "takeaway": "A pilot reads the NOTAM before engine start. Precise coordinates, heights in feet AMSL, and accurate operational times ensure international flight safety.",
                "cards": [
                  {
                    "tag": "Step 1 • Notification",
                    "heading": "Contractor / Sponsor Application",
                    "text": "Promoter submits exact GPS coordinates, maximum jib elevation AMSL, and operating schedule to the Aerodrome Operator 30+ days in advance."
                  },
                  {
                    "tag": "Step 2 • Safety Review",
                    "heading": "Aerodrome Technical Assessment",
                    "text": "Safety department verifies OLS penetration, Tower line-of-sight clearance, radar interference, and lighting requirements."
                  },
                  {
                    "tag": "Step 3 • State Validation",
                    "heading": "Civil Aviation Authority (CAA / DGAC)",
                    "text": "National competent authority validates the safeguarding analysis, conditions the permit, and authorizes aeronautical notification."
                  },
                  {
                    "tag": "Step 4 • Publication",
                    "heading": "NOTAM & AIP Dissemination",
                    "text": "AIS transmits temporary international NOTAM telecommunications or updates permanent AIP charts for global flight crew briefing."
                  }
                ],
                "teacherPrompt": "Wrap-up question: An uncoordinated crane arrives at 07:00 next to the taxiway. What immediate action must airside operations take, and what happens to flight operations until resolved?"
              }
            ]
          },
          "revision": {
            "title": "Session 1 Vocabulary • EASA Rules & Safeguarding",
            "summary": "Master the 30 high-frequency regulatory terms, modal indicators, and safeguarding concepts from Regulation (EU) No 139/2014 Part-ADR.OPS.",
            "terms": [
              {
                "num": "01",
                "term": "EASA",
                "definition": "European Union Aviation Safety Agency: the civil aviation authority establishing binding safety standards and Easy Access Rules across Europe.",
                "part": "Part 1"
              },
              {
                "num": "02",
                "term": "Hard Law (Implementing Rules / IR)",
                "definition": "Legally binding European Commission regulations that impose inescapable obligations under law across all EU Member States.",
                "part": "Part 2"
              },
              {
                "num": "03",
                "term": "Soft Law (AMC & GM)",
                "definition": "Non-binding technical standards, advisory guidelines, and explanatory materials providing acceptable means of compliance.",
                "part": "Part 3"
              },
              {
                "num": "04",
                "term": "Acceptable Means of Compliance (AMC)",
                "definition": "Official technical specifications illustrating an approved method to meet an Implementing Rule; deviations require formal validation.",
                "part": "Part 4"
              },
              {
                "num": "05",
                "term": "Guidance Material (GM)",
                "definition": "Non-binding explanatory text, illustrative practical examples, or statutory permissions assisting daily operational compliance.",
                "part": "Part 5"
              },
              {
                "num": "06",
                "term": "Alternative Means of Compliance (AltMOC)",
                "definition": "A formal alternative method proposed by an airport operator to satisfy an Implementing Rule instead of the published AMC.",
                "part": "Part 6"
              },
              {
                "num": "07",
                "term": "Shall / Shall Not",
                "definition": "The formal regulatory words designating a strict, mandatory legal obligation (100% commitment) or an absolute prohibition.",
                "part": "Part 7"
              },
              {
                "num": "08",
                "term": "Should",
                "definition": "The standard regulatory word designating an Acceptable Means of Compliance (AMC) recommendation or industry best practice.",
                "part": "Part 8"
              },
              {
                "num": "09",
                "term": "May / Can",
                "definition": "The formal regulatory words designating Guidance Material (GM), discretionary options, or statutory permission.",
                "part": "Part 9"
              },
              {
                "num": "10",
                "term": "Derogation",
                "definition": "An authorized legal exemption or formal waiver from a general regulatory requirement granted by the competent authority.",
                "part": "Part 10"
              },
              {
                "num": "11",
                "term": "Pursuant to",
                "definition": "Formal legal phrasing meaning 'following' or 'in strict accordance with' a specific article or regulatory subpart.",
                "part": "Part 11"
              },
              {
                "num": "12",
                "term": "Without prejudice to",
                "definition": "Formal legal phrasing indicating that a local rule or exception does not alter or invalidate existing regulations elsewhere.",
                "part": "Part 12"
              },
              {
                "num": "13",
                "term": "Obstacle Limitation Surface (OLS)",
                "definition": "Defined airspace planes (approach, transitional, horizontal) kept strictly free from obstructions to protect aircraft operations.",
                "part": "Part 13"
              },
              {
                "num": "14",
                "term": "Safeguarding Boundary",
                "definition": "The legally defined geographic consultation zone around an aerodrome protecting flight paths and line of sight.",
                "part": "Part 14"
              },
              {
                "num": "15",
                "term": "Visual Line of Sight (VCR)",
                "definition": "Unobstructed direct visibility required from the Air Traffic Control Tower Visual Cab Room to all active movement surfaces.",
                "part": "Part 15"
              },
              {
                "num": "16",
                "term": "Obstacle Infringement",
                "definition": "The unsafe condition when a permanent building, mobile crane, or temporary structure breaches or extends above an established OLS.",
                "part": "Part 16"
              },
              {
                "num": "17",
                "term": "Shielding Principle",
                "definition": "The regulatory allowance permitting an obstacle if an existing, permanent, and larger structure already shadows the obstruction.",
                "part": "Part 17"
              },
              {
                "num": "18",
                "term": "Competent Authority",
                "definition": "The designated national aviation safety oversight body (e.g. DSAC/DGAC in France, EASA in Europe) responsible for audits and permits.",
                "part": "Part 18"
              },
              {
                "num": "19",
                "term": "Aerodrome Works Safety",
                "definition": "Procedures under Point ADR.OPS.B.070 ensuring unannounced works are prohibited and aircraft operations remain uncompromised.",
                "part": "Part 19"
              },
              {
                "num": "20",
                "term": "Displaced Threshold",
                "definition": "A runway threshold relocated further down the paved surface to ensure obstacle clearance during resurfacing works.",
                "part": "Part 20"
              },
              {
                "num": "21",
                "term": "Declared Distances (TORA / LDA)",
                "definition": "Officially published operational runway lengths (e.g. Take-Off Run Available, Landing Distance Available) recalculated during maintenance.",
                "part": "Part 21"
              },
              {
                "num": "22",
                "term": "Frangible Barrier",
                "definition": "Lightweight, hazard-marked barriers and unserviceability cones designed to break safely upon impact without damaging aircraft.",
                "part": "Part 22"
              },
              {
                "num": "23",
                "term": "Broom-Clean",
                "definition": "Operational certification certifying that a pavement is completely swept and free of foreign object debris (FOD) before reopening.",
                "part": "Part 23"
              },
              {
                "num": "24",
                "term": "Hand-Back Criteria",
                "definition": "Formal safety conditions and joint physical inspection protocols satisfied before returning a closed runway to live traffic.",
                "part": "Part 24"
              },
              {
                "num": "25",
                "term": "Conspicuous Marking",
                "definition": "High-visibility paint schemes and contrasting geometric symbols required on all airside vehicles and mobile objects.",
                "part": "Part 25"
              },
              {
                "num": "26",
                "term": "Flashing Obstacle Beacon",
                "definition": "Mandatory high-intensity yellow or red service lights displayed on airside vehicles operating on movement areas.",
                "part": "Part 26"
              },
              {
                "num": "27",
                "term": "Foreign Object Debris (FOD)",
                "definition": "Any loose object, gravel, tool, or contaminant on movement areas capable of causing engine or structural damage.",
                "part": "Part 27"
              },
              {
                "num": "28",
                "term": "NOTAM (Notice to Airmen)",
                "definition": "An official telecommunication notice published without delay informing pilots of temporary runway closures, crane hazards, or altered lights.",
                "part": "Part 28"
              },
              {
                "num": "29",
                "term": "AIP (Aeronautical Information Publication)",
                "definition": "The permanent national manual containing authoritative aerodrome data, charts, and operational procedures.",
                "part": "Part 29"
              },
              {
                "num": "30",
                "term": "De-Nominalization",
                "definition": "Converting passive, noun-heavy legal phrasing ('Notification shall be executed') into direct, active spoken operational instructions ('Ground staff must notify').",
                "part": "Part 30"
              }
            ]
          },
          "materials": {
            "quizTitle": "Airside Scenario Quiz • EASA Rules & Obstacle Safeguarding",
            "quizSubtitle": "Target pace: ~45 seconds per scenario • Mix of Operational Dilemmas & Rule Spot-Checks",
            "videos": [
              {
                "title": "Video 1: Introduction to Obstacle Limitation Surfaces (OLS)",
                "channel": "Aviation Projects",
                "duration": "6 mins",
                "videoId": "TNvvNO6euu4",
                "watchUrl": "https://www.youtube.com/watch?v=TNvvNO6euu4",
                "embedUrl": "https://www.youtube-nocookie.com/embed/TNvvNO6euu4",
                "caption": "Visual breakdown of how Obstacle Limitation Surfaces (approach, transitional, and horizontal slopes) protect runways from cranes and tall structures.",
                "part": "Part 1"
              },
              {
                "title": "Video 2: EASA Aviation Regulations Explained",
                "channel": "Airline Basics",
                "duration": "12 mins",
                "videoId": "HomWJMlTnrQ",
                "watchUrl": "https://www.youtube.com/watch?v=HomWJMlTnrQ",
                "embedUrl": "https://www.youtube-nocookie.com/embed/HomWJMlTnrQ",
                "caption": "Clear walkthrough of how European EASA aviation regulations, Implementing Rules, AMC, and Guidance Material fit together.",
                "part": "Part 2"
              },
              {
                "title": "Video 3: What Are NOTAMs?",
                "channel": "FlightInsight",
                "duration": "7 mins",
                "videoId": "OXOqDqV7XPM",
                "watchUrl": "https://www.youtube.com/watch?v=OXOqDqV7XPM",
                "embedUrl": "https://www.youtube-nocookie.com/embed/OXOqDqV7XPM",
                "caption": "Practical explanation of how Notices to Airmen (NOTAMs) alert pilots and dispatchers to temporary runway works, cranes, and hazards.",
                "part": "Part 3"
              }
            ],
            "articles": [
              {
                "topic": "EASA Certification Specifications",
                "sourceTag": "Official Regulation • CS-ADR-DSN",
                "heading": "CS-ADR-DSN Subpart H: Obstacle Limitation Surfaces and Aerodrome Safeguarding",
                "title": "CS-ADR-DSN Subpart H: Obstacle Limitation Surfaces and Aerodrome Safeguarding",
                "snippet": "Official European Union Aviation Safety Agency specifications defining the geometry, slopes, and permissible boundaries for approach, take-off, and transitional surfaces around European commercial aerodromes.",
                "summary": "Official European Union Aviation Safety Agency specifications defining the geometry, slopes, and permissible boundaries for approach, take-off, and transitional surfaces around European commercial aerodromes.",
                "readTime": "Estimated read: 5 mins",
                "url": "https://www.easa.europa.eu/en/domains/aerodromes",
                "content": [
                  "Obstacle Limitation Surfaces (OLS) are imaginary three-dimensional surfaces that extend outward and upward from an aerodrome runway strip. Their statutory purpose under EASA CS-ADR-DSN Subpart H is to define the airspace boundaries around aerodromes that must be kept free from dangerous obstacles to protect aircraft during takeoff, final approach, and missed approach procedures.",
                  "The primary surfaces established under European law include the Approach Surface, the Take-off Climb Surface, the Transitional Surface, the Inner Horizontal Surface, and the Conical Surface. Any permanent structure, such as an office tower or wind turbine, or temporary equipment, such as mobile construction cranes, that penetrates these inclined planes constitutes an operational hazard.",
                  "Under Point ADR.OPS.B.075, aerodrome operators must establish an active aerodrome safeguarding process. This process mandates direct statutory coordination with local municipal planning authorities and construction developers within a 15-kilometer radius of the aerodrome reference point. Developers must submit crane height applications at least 28 calendar days before erecting lifting equipment to ensure rigorous aeronautical obstacle assessments.",
                  "If an obstacle penetrates an established OLS and cannot be lowered or removed, the aerodrome operator must issue an immediate NOTAM and collaborate with air navigation service providers (ANSPs) to publish revised instrument flight procedures, elevated decision altitudes (DA/H), or displaced runway thresholds to preserve the certified obstacle clearance limit (OCL)."
                ],
                "takeaways": [
                  "OLS establishes statutory airspace boundaries that protect aircraft during low-altitude arrival and departure phases.",
                  "Crane operators must apply for aerodrome safeguarding approval at least 28 days before erecting temporary lifting equipment.",
                  "Penetrations that cannot be removed require emergency NOTAM publication and recalculation of instrument approach minima."
                ],
                "vocab": [
                  "Obstacle Limitation Surface (OLS)",
                  "Aerodrome Safeguarding",
                  "Transitional Surface",
                  "Decision Altitude (DA/H)"
                ]
              },
              {
                "topic": "Safety Encyclopedia",
                "sourceTag": "SKYbrary Safety Review",
                "heading": "Obstacle Limitation Surfaces (OLS): Mitigating Construction Hazards Near Airports",
                "title": "Obstacle Limitation Surfaces (OLS): Mitigating Construction Hazards Near Airports",
                "snippet": "Comprehensive operational guide explaining the legal procedures for construction crane permits, the 28-day notification rule, obstacle lighting requirements, and temporary NOTAM publications.",
                "summary": "Comprehensive operational guide explaining the legal procedures for construction crane permits, the 28-day notification rule, obstacle lighting requirements, and temporary NOTAM publications.",
                "readTime": "Estimated read: 4 mins",
                "url": "https://skybrary.aero/articles/obstacle-limitation-surfaces-ols",
                "content": [
                  "Urban encroachment around international airports has intensified the friction between city developers and aerodrome safety regulators. Tall construction cranes operating on building sites directly beneath final approach corridors represent one of the most volatile risks to commercial flight safety.",
                  "A mobile jib crane can be extended to over 80 meters within hours, instantly piercing an approach surface that was completely clear the previous morning. For arriving pilots on an instrument ILS approach under low cloud ceilings, an unnotified, unlit crane arm hidden inside fog or twilight is an invisible lethal hazard.",
                  "To mitigate this risk, European aerodromes enforce a multi-tiered defense: (1) mandatory tall-structure permitting, (2) automated radar and laser obstacle scanning, and (3) compulsory medium-intensity Type B flashing red obstacle lights (2,000 candelas) installed on the highest point of every crane boom.",
                  "Furthermore, air traffic controllers must receive real-time notifications of approved crane locations. When mobile cranes are active near runway centerlines, ATC controllers must inform inbound flight crews during initial contact and verify that missed approach climb gradients remain completely unobstructed."
                ],
                "takeaways": [
                  "Unnotified construction cranes represent sudden, high-risk penetrations into final approach corridors.",
                  "Cranes exceeding obstacle limits must be fitted with 2,000-candela flashing red aviation warning lights.",
                  "ATC controllers must verbally inform approaching flight crews when active cranes operate within runway protection zones."
                ],
                "vocab": [
                  "Urban Encroachment",
                  "Mobile Jib Crane",
                  "Obstacle Warning Light",
                  "Missed Approach Climb Gradient"
                ]
              }
            ],
            "resources": [
              {
                "tag": "EASA Official",
                "name": "EASA Aerodrome Regulations & Standards",
                "desc": "Consolidated European rules for aerodrome certification, safety oversight, and management systems.",
                "url": "https://www.easa.europa.eu/en/domains/aerodromes"
              },
              {
                "tag": "National Authority",
                "name": "Direction Générale de l'Aviation Civile (DGAC)",
                "desc": "French civil aviation authority oversight circulars, aerodrome safety audits, and technical directives.",
                "url": "https://www.enac.fr/en"
              },
              {
                "tag": "Safety Encyclopedia",
                "name": "SKYbrary Aviation Safety Knowledgebase",
                "desc": "International operational safety articles covering apron safety, runway incursions, and human factors.",
                "url": "https://skybrary.aero"
              },
              {
                "tag": "Eurocontrol Hub",
                "name": "Eurocontrol Airport Operations & Safety",
                "desc": "European air traffic management data, apron collision alerts, and operational safety action groups.",
                "url": "https://www.eurocontrol.int"
              },
              {
                "tag": "Investigation Board",
                "name": "Bureau d'Enquêtes et d'Analyses (BEA)",
                "desc": "Official French aviation safety investigation authority reports and safety recommendations.",
                "url": "https://www.skybrary.aero/organisations/bureau-denquetes-et-danalyses-pour-la-securite-de-laviation-civile-bea"
              },
              {
                "tag": "US FAA Standards",
                "name": "FAA Airport Safety & Standards Hub",
                "desc": "Federal aviation administration advisory circulars, pavement marking standards, and FOD control guides.",
                "url": "https://www.faa.gov/airports/airport_safety"
              }
            ],
            "portals": [
              {
                "tag": "EASA Official",
                "name": "EASA Aerodrome Regulations & Standards",
                "desc": "Consolidated European rules for aerodrome certification, safety oversight, and management systems.",
                "url": "https://www.easa.europa.eu/en/domains/aerodromes"
              },
              {
                "tag": "National Authority",
                "name": "Direction Générale de l'Aviation Civile (DGAC)",
                "desc": "French civil aviation authority oversight circulars, aerodrome safety audits, and technical directives.",
                "url": "https://www.enac.fr/en"
              },
              {
                "tag": "Safety Encyclopedia",
                "name": "SKYbrary Aviation Safety Knowledgebase",
                "desc": "International operational safety articles covering apron safety, runway incursions, and human factors.",
                "url": "https://skybrary.aero"
              },
              {
                "tag": "Eurocontrol Hub",
                "name": "Eurocontrol Airport Operations & Safety",
                "desc": "European air traffic management data, apron collision alerts, and operational safety action groups.",
                "url": "https://www.eurocontrol.int"
              },
              {
                "tag": "Investigation Board",
                "name": "Bureau d'Enquêtes et d'Analyses (BEA)",
                "desc": "Official French aviation safety investigation authority reports and safety recommendations.",
                "url": "https://www.skybrary.aero/organisations/bureau-denquetes-et-danalyses-pour-la-securite-de-laviation-civile-bea"
              },
              {
                "tag": "US FAA Standards",
                "name": "FAA Airport Safety & Standards Hub",
                "desc": "Federal aviation administration advisory circulars, pavement marking standards, and FOD control guides.",
                "url": "https://www.faa.gov/airports/airport_safety"
              }
            ],
            "grammar": {
              "title": "Words for Rules: Shall, Must, Should & May",
              "badge": "CEFR B1–B2 Focus",
              "patternTitle": "Aviation Regulatory Rule Pattern",
              "formula": "Subject + SHALL / MUST + Base Verb (100% Law) | Subject + SHOULD + Base Verb (Recommendation)",
              "rulesTitle": "When to Use Each Rule Word",
              "rules": [
                "<strong>SHALL / MUST (Obligation):</strong> Used exclusively when an action is 100% required by aviation law. Zero choice or exception is permitted.",
                "<strong>SHALL NOT / MUST NOT (Prohibition):</strong> Used when an action is strictly forbidden and creates an immediate safety violation.",
                "<strong>SHOULD (Recommendation):</strong> Expresses recommended industry best practice or AMC guidance. It is strongly advised, but alternative methods (AltMOC) may be validated.",
                "<strong>MAY (Permission):</strong> Indicates that an option, discretion, or special statutory authorization is available under defined conditions."
              ],
              "trap": "<strong>⚠️ Spoken English Pitfall:</strong> In French, the verb <em>'devoir'</em> (il doit) is often translated as either <em>'shall'</em> or <em>'should'</em>. In European aviation law, confusing these two is a serious legal error! Always use <em>'shall/must'</em> for mandatory laws and <em>'should'</em> for advisory best practice.",
              "examplesTitle": "Authentic EASA Operational Examples (Point ADR.OPS.B.070 & B.075)",
              "examples": [
                "The aerodrome operator <strong>shall</strong> establish procedures ensuring aircraft safety is not compromised by aerodrome works.",
                "Unplanned works on active runways or taxiways <strong>shall not</strong> be permitted without prior coordination.",
                "Equipment and temporary scaffolding <strong>should</strong> remain strictly outside the cleared runway strip while active.",
                "Dedicated apron-only servicing equipment <strong>may</strong> be exempted from flashing beacons under conditions defined in the aerodrome manual."
              ]
            },
            "tip": {
              "title": "Reading Tip • EASA Hierarchy",
              "content": "Always check whether a requirement sits in an Implementing Rule (binding) or AMC/GM (advisory) before quoting it."
            }
          },
          "title": "EASA Rules & Modal Precision"
        },
        "2": {
          "session": 2,
          "title": "Safety Alerts & Ramp Briefings",
          "overview": {
            "intro": "Welcome to Session 2 of Technical English! Today we look at an authentic EASA Safety Information Bulletin (SIB) on ramp safety and vehicle speed limits. In real life, operational staff on the ramp do not have time to read long 5-page reports. You will learn how to scan a technical bulletin quickly, find the core danger, and turn it into a short, punchy 90-second spoken safety briefing.",
            "whyItMatters": "Airport ramps are noisy, busy, and dangerous areas where luggage vehicles, fuel tankers, and aircraft operate close together. Being able to read an official safety alert and explain it in simple, plain English helps keep ground teams safe and prevents costly damage to aircraft.",
            "keyTerms": [
              {
                "term": "Apron Driving Authorisation (ADA)",
                "ipa": "/ˈeɪ.prən ˈdraɪ.vɪŋ ˌɔː.θər.aɪˈzeɪ.ʃən/",
                "definition": "Official aerodrome permit certifying that an airside driver has completed mandatory regulatory safety training and vehicle handling assessments under ADR.OR.D.017."
              },
              {
                "term": "Ground Support Equipment (GSE)",
                "ipa": "/ɡraʊnd səˈpɔːt ɪˈkwɪp.mənt/",
                "definition": "Specialized ramp servicing vehicles, including baggage tugs, belt loaders, pushback tractors, catering lifters, and mobile passenger steps."
              },
              {
                "term": "Equipment Clearance Area (ECA)",
                "ipa": "/ɪˈkwɪp.mənt ˈklɪə.rəns ˈeə.ri.ə/",
                "definition": "Marked apron pavement surrounding an aircraft parking stand that must remain 100% clear of all vehicles until the aircraft has stopped and engines are shut down."
              },
              {
                "term": "Equipment Staging Area (ESA)",
                "ipa": "/ɪˈkwɪp.mənt ˈsteɪ.dʒɪŋ ˈeə.ri.ə/",
                "definition": "Designated painted holding box where ground equipment is parked safely before aircraft arrival and during turnaround servicing."
              },
              {
                "term": "Differentiated Speed Regimes",
                "ipa": "/ˌdɪf.əˈren.ʃi.eɪ.tɪd spiːd reɪˈʒiːmz/",
                "definition": "Tiered vehicular speed limits tailored to distinct apron zones: 25–30 km/h on main apron roadways, 5–10 km/h walking pace near aircraft, and 10–15 km/h in baggage tunnels."
              },
              {
                "term": "GPS Geofencing",
                "ipa": "/ˌdʒiː.piːˈes ˈdʒiː.əʊ.fens.ɪŋ/",
                "definition": "Satellite-based virtual perimeter that triggers automated telematics controls to physically restrict vehicle top speed upon entering aircraft parking stands."
              },
              {
                "term": "Speed Governor",
                "ipa": "/spiːd ˈɡʌv.ən.ər/",
                "definition": "Mechanical or electronic limiting device installed on ground vehicles to physically cap the maximum achievable velocity."
              },
              {
                "term": "Just Culture",
                "ipa": "/dʒʌst ˈkʌl.tʃər/",
                "definition": "Operational safety framework where frontline workers are actively encouraged to report occurrences and minor contacts without fear of punitive reprisal, except in cases of gross negligence."
              },
              {
                "term": "Ramp Safety Committee (RSC)",
                "ipa": "/ræmp ˈseɪf.ti kəˈmɪt.i/",
                "definition": "Regular collaborative forum uniting aerodrome operators, airlines, and ground handlers to analyze telematics trends, speed audits, and near-miss occurrences."
              },
              {
                "term": "Unreported Structural Impact",
                "ipa": "/ˌʌn.rɪˈpɔː.tɪd ˈstrʌk.tʃər.əl ˈɪm.pækt/",
                "definition": "Hazardous condition where a GSE contact or fuselage scrape is concealed or unrecorded, allowing an aircraft to depart with compromised airworthiness."
              }
            ],
            "speakingTask": {
              "title": "Authentic EASA Task • SIB 2024-09 Ramp Collision Mitigation",
              "instructions": "Working in pairs, review authentic EASA SIB No. 2024-09 below. Choose one operational area (Speed Regimes, Telematics & Governors, or Just Culture Reporting) and deliver a concise 2-minute spoken briefing explaining your ramp safety solutions using today's technical vocabulary.",
              "document": {
                "title": "EASA SIB No. 2024-09: Mitigation of Ramp Collision Risks & Speed Management",
                "subtitle": "EASA Safety Information Bulletin • Issued 14 October 2024 (4 Pages)",
                "filename": "GSEA_S3_M1_S2_Lesson_Worksheet.pdf",
                "path": "docs/GSEA_S3_M1_S2_Lesson_Worksheet.pdf",
                "moodleNote": "Also available in your ENAC Moodle course space under Regulatory Documentation"
              },
              "requirements": [
                "Use at least 4 of today's 10 technical terms from the list above.",
                "Cite specific operational measures from Section 4 of EASA SIB No. 2024-09.",
                "Ensure both partners actively speak and explain practical ramp solutions without reading verbatim."
              ],
              "statements": {
                "group1": "Area 1 (Infrastructure & Speed Regimes): How do differentiated speed limits (25–30 km/h on roadways vs. 5–10 km/h on stands) and CS-ADR-DSN road markings mitigate high-energy ramp impacts?",
                "group2": "Area 2 (Telematics & Equipment Control): Why are physical speed governors and GPS geofencing more effective than speed limit signs alone on high-workload turnaround aprons?",
                "group3": "Area 3 (Driver Authorisation & Just Culture): How can aerodrome operators balance strict Apron Driving Authorisation (ADA) testing with a non-punitive Just Culture so minor scrapes are reported immediately?"
              },
              "usefulPhrases": [
                "According to EASA SIB 2024-09, ground collisions are primarily caused by...",
                "Under Point ADR.OPS.B.025, the aerodrome operator must enforce...",
                "In the vicinity of parked aircraft, speed must be restricted to walking pace...",
                "A non-punitive Just Culture ensures that ground personnel report...",
                "To mitigate high-energy vehicle impacts on the ramp, our group recommends..."
              ]
            },
            "document": {
              "title": "EASA SIB No. 2024-09: Mitigation of Ramp Collision Risks & Speed Management",
              "subtitle": "EASA Safety Information Bulletin • Issued 14 October 2024 (4 Pages)",
              "filename": "GSEA_S3_M1_S2_Lesson_Worksheet.pdf",
              "path": "docs/GSEA_S3_M1_S2_Lesson_Worksheet.pdf",
              "moodleNote": "Also available in your ENAC Moodle course space under Regulatory Documentation"
            }
          },
          "objectives": {
            "title": "Session 2 Objectives — Decoding the EASA Alphanumeric Matrix & Real-World Case Application",
            "summary": "By the end of this session, GSEA students will be able to deconstruct any EASA reference string (.AR., .OR., .OPS., SERA), locate real provisions inside live EASA Easy Access Rules PDFs to solve six operational scenario questions, deliver a 45-second plain-English shift handover, and connect 4 gap-fill aviation incident news texts to their governing EASA rules.",
            "items": [
              {
                "num": 1,
                "title": "Deconstruct EASA Reference Strings",
                "description": "Break down any EASA code into its operational world (WHERE), target entity (WHO: .AR. DSAC, .OR. ANSP/Airport, .OPS. Front-line Staff), subpart, and rule number.",
                "part": "Hour 1 • 1A"
              },
              {
                "num": 2,
                "title": "Live EASA PDF Operational Lookups",
                "description": "Navigate modular structures and SERA four-digit sections via the PDF Bookmark Tree to answer 6 real-world operational scenario questions (right-of-way, VMC minima, ATC clearances, DSAC oversight, maintenance, RFFS limits).",
                "part": "Hour 1 • 1B–1D"
              },
              {
                "num": 3,
                "title": "45-Second Shift Handover",
                "description": "Brief a TSEEAC trainee in plain English on two assigned rules, explaining who must act and what operational risk is prevented without reading legal text.",
                "part": "Hour 1 • Step 4"
              },
              {
                "num": 4,
                "title": "MTF News Practice & EASA Rule Match",
                "description": "Solve 3-gap aeronautical incident news texts from context, deliver a 60–90s spoken summary using active verbs, and verify the governing EASA rule in live PDFs.",
                "part": "Hour 2 • 2A–2B"
              }
            ]
          },
          "lessonPlan": {
            "title": "Session 2 Lesson Plan — EASA Alphanumeric Matrix & Real-World Case Application",
            "summary": "A 2-hour integrated class connecting Hour 1 EASA coordinate lookups directly to Hour 2 real-world aviation incident news texts (with EASA Rule Match tasks and MTF oral summaries).",
            "items": [
              {
                "part": "Hour 1 • Workflow & 1A",
                "title": "How Hour 1 & Hour 2 Connect + Postal Code Analogy",
                "description": "Open the 3 official EASA PDFs (ADR, SERA, ATM/ANS or ATCO), learn the 2-second middle-letter scan (.AR., .OR., .OPS.), and predict the 6 naked codes with laptops closed."
              },
              {
                "part": "Hour 1 • 1C–1D",
                "title": "Coordinate Decoder & 6 Real-World EASA Scenario Lookups",
                "description": "Navigate via PDF Bookmark Tree (no Ctrl+F at first) to solve 6 operational scenarios (SERA.3210, SERA.5005(a), SERA.8015(a), ADR.AR.B.005, ADR.OR.D.015, ADR.OPS.B.010) and deliver 45-second shift handovers."
              },
              {
                "part": "Hour 2 • 2A–2B",
                "title": "4 Aeronautical Incident News Texts + EASA Rule Match",
                "description": "4 teams solve 3-paragraph gap-fill incident reports, look up the matching EASA rule (ADR.OPS.B.015 / SERA.8015 / AD vs. SIB / ATS.OR.315 / SERA.4001 & CZIBs), and present 60–90s MTF summaries."
              },
              {
                "part": "Wrap-Up",
                "title": "16-Term Plain-English Glossary & Self-Check",
                "description": "Consolidate key aviation terms (AD, CZIB, RTO, Readback Discipline, VMC) and complete the 4-item self-check."
              }
            ]
          },
          "lessonContent": {
            "hero": {
              "title": "Decoding the EASA Alphanumeric Matrix & Real-World Case Application",
              "subtitle": "Integrated EASA Document Lookups, Operational Scenarios & MTF Incident News Practice",
              "image": "images/s3_m1_session2_audit.jpg",
              "targetLevel": "CEFR B1–B2",
              "roleContext": "GSEA Student Training (TSEEAC Airside Safety & Ground Operations Focus)",
              "duration": "120 Minutes"
            },
            "openingSession": {
              "title": "Activity 1: Warm-up: Modal Quick-Fire & Ramp Hazard Scan",
              "summary": "Rapid retrieval sprint checking modal categories and pair brainstorming on apron danger zones.",
              "modeBadges": [
                {
                  "label": "Retrieval Sprint",
                  "color": "blue"
                },
                {
                  "label": "Pair Discussion",
                  "color": "amber"
                },
                {
                  "label": "Spoken Fluency",
                  "color": "emerald"
                }
              ],
              "instructions": [
                {
                  "step": "Step 1: Modal Quick-Fire Sprint (Individual / Pairs)",
                  "detail": "Read each of the 4 operational statements below and identify whether it represents a strict mandatory rule, standard best practice, or advisory guidance. Check the anchor modal verb."
                },
                {
                  "step": "Step 2: Ramp Hazard Brainstorming (Pairs)",
                  "detail": "Discuss why the apron is often called 'the most dangerous 500 metres of an airport.' Identify the top 3 hazards handlers face during morning departure waves."
                },
                {
                  "step": "Step 3: Diagnostic Check",
                  "detail": "Test entry knowledge with the 4 spot-check questions comparing mandatory directives, advisory bulletins, and spoken delivery rhythm."
                }
              ],
              "deliverable": "Completed modal sprint categorization, 3 agreed ramp danger zones, and entry diagnostic check.",
              "teacherNotes": [
                "Prompt students to identify modal anchors immediately: 'shall' / 'shall not' (Strict mandatory rule), 'should' (Standard guideline), 'may' (Permission / Advice).",
                "Encourage students to articulate WHY handing ground crews a 4-page PDF does not work on the ramp (insufficient turnaround time, cognitive overload)."
              ],
              "reviewSprint": [
                {
                  "id": 1,
                  "statement": "Aerodrome operators shall ensure that vehicles operating on aprons are equipped with high-visibility markings.",
                  "type": "Mandatory Rule (Shall)",
                  "anchor": "shall ensure",
                  "badgeColor": "rose",
                  "explanation": "Mandatory implementing rule under European regulation (EASA Part-ADR.OPS.B.025)."
                },
                {
                  "id": 2,
                  "statement": "Ground handling personnel should inspect fuel hydrants every morning before scheduled flight waves.",
                  "type": "Standard Guideline (Should)",
                  "anchor": "should inspect",
                  "badgeColor": "amber",
                  "explanation": "Standard industry best practice; deviation requires formal risk assessment and alternative safety justification."
                },
                {
                  "id": 3,
                  "statement": "The authority may grant temporary derogations during extraordinary winter weather operations.",
                  "type": "Permission / Discretion (May)",
                  "anchor": "may grant",
                  "badgeColor": "emerald",
                  "explanation": "Discretionary statutory power granted to the competent national civil aviation authority (DSAC)."
                },
                {
                  "id": 4,
                  "statement": "The de-icing pad drainage containment system shall not discharge directly into surface waters.",
                  "type": "Strict Negative Prohibition (Shall Not)",
                  "anchor": "shall not discharge",
                  "badgeColor": "rose",
                  "explanation": "Strict negative legal obligation with zero operational tolerance."
                }
              ],
              "newsPrompts": [
                {
                  "id": 1,
                  "question": "Why is the apron often described as 'the most dangerous 500 metres of an airport'?",
                  "exampleAnswers": [
                    "Baggage tugs, catering trucks, fuelling bowsers, and aircraft move in tight, congested spaces simultaneously.",
                    "High ambient engine noise drowns out vehicle horns, and night or rain drastically reduces driver visibility.",
                    "Ground personnel work under severe time pressure to meet strict 25- to 30-minute turnaround targets."
                  ]
                },
                {
                  "id": 2,
                  "question": "When a new safety bulletin arrives on your desk at 06h30, why is handing workers a 4-page technical PDF ineffective?",
                  "exampleAnswers": [
                    "Ground crews work on the tarmac in high-noise environments; they don't sit in front of computer monitors.",
                    "Dense bureaucratic legal text hides the critical action steps under heavy noun phrases.",
                    "A fast, direct 90-second verbal briefing with strong action verbs front-loads the vital commands immediately."
                  ]
                }
              ],
              "diagnostic": {
                "title": "Safety Alerts & Oral Delivery Entry Spot-Check",
                "instructions": "Test your entry understanding of safety notices and oral delivery before reading the bulletin.",
                "questions": [
                  {
                    "id": 1,
                    "q": "What is the primary operational difference between a Safety Directive (SD) and a Safety Information Bulletin (SIB)?",
                    "answer": "A Safety Directive is mandatory hard law requiring compulsory action by a set deadline. An SIB is an advisory safety alert recommending best practices to mitigate an emerging hazard."
                  },
                  {
                    "id": 2,
                    "q": "Why do aviation authorities write bulletins with heavy nouns instead of simple active verbs?",
                    "answer": "Bureaucratic and legal writers prefer formal noun structures (e.g., 'the execution of inspection') to appear neutral, but this slows down operational communication on the tarmac. Front-loading action verbs gives immediate clarity."
                  },
                  {
                    "id": 3,
                    "q": "What happens if a speaker delivers a technical safety briefing in English with a completely 'flat' rhythm?",
                    "answer": "Listeners lose focus and cannot distinguish critical safety instructions from background context. Vocal pauses and keyword stress guide the listener's attention."
                  },
                  {
                    "id": 4,
                    "q": "Why should operational briefings follow the 'Executive 3-Bullet Rule' (max 12 words per bullet)?",
                    "answer": "Working memory under operational stress can only retain 3 core commands. Short imperative sentences front-load the action so teams remember what to do."
                  }
                ]
              }
            },
            "documentExtract": {
              "title": "Activity 2: Reading Authentic Safety Bulletins (EASA SIB No. 2024-09)",
              "summary": "Scan authentic extracts from EASA SIB No. 2024-09 regarding GSE impacts, tiered speed regimes, telematics geofencing, and Just Culture reporting.",
              "modeBadges": [
                {
                  "label": "Authentic Extract",
                  "color": "blue"
                },
                {
                  "label": "Scanning Drill",
                  "color": "indigo"
                },
                {
                  "label": "Reading Check",
                  "color": "emerald"
                }
              ],
              "instructions": [
                {
                  "step": "Step 1: Scan EASA SIB No. 2024-09",
                  "detail": "Read the authentic extract below regarding vehicle speed and ramp collision risks. Identify: 1) What causes high-energy impacts, 2) Tiered speed limits, 3) Telematics and geofencing solutions, and 4) Why Just Culture reporting protects aircraft airworthiness."
                },
                {
                  "step": "Step 2: Complete the 4 Comprehension Checks",
                  "detail": "Answer the 4 comprehension checks to verify factual parameters before translating the text into operational commands."
                }
              ],
              "deliverable": "Extracted speed limits, telematics solutions, and Just Culture reporting guidelines.",
              "teacherNotes": [
                "Highlight operative technical terms: 'differentiated speed regimes', 'GSE', 'GPS geofencing', 'Equipment Clearance Area (ECA)', 'Just Culture'.",
                "Remind students that SIBs are advisory but carry high operational weight during safety audits."
              ],
              "docRef": "EASA SIB No. 2024-09 (Adapted Extract) • Subject: Mitigation of Ramp Collision Risks & Speed Management",
              "docText": "EUROPEAN UNION AVIATION SAFETY AGENCY\nSAFETY INFORMATION BULLETIN\nSIB No.: 2024-09\nIssued: 14 October 2024\nSubject: Mitigation of Ramp Collision Risks and Ground Vehicle Speed Management on Aprons\n\n1. Operational Background & Safety Concern:\nRecent occurrence data reported across European aerodromes highlights a persistent trend of ground vehicle collisions and high-energy Ground Support Equipment (GSE) impacts with aircraft during turnaround servicing. High turnaround workload, congested staging areas, and excessive vehicular velocity contribute to incidents where ground equipment strikes aircraft fuselages, engine cowlings, or radomes. In several occurrences, minor structural impacts have gone unreported by personnel due to fear of disciplinary reprisal, resulting in aircraft departing with undetected structural damage.\n\n2. Differentiated Apron Speed Regimes:\nAerodrome operators should enforce tiered speed limits reflecting localized operational risk:\n• Main Apron Roadways: Speed limits should not exceed 25–30 km/h.\n• Aircraft Stands & Vicinity of Aircraft: Speed must be strictly restricted to walking pace (5–10 km/h) upon entering the designated parking stand.\n• Baggage Make-Up Areas & Enclosed Tunnels: A maximum limit of 10–15 km/h should be enforced.\nProminent painted surface road markings and vertical signage must clearly delineate these speed boundaries.\n\n3. Telematics & Equipment Control:\nAerodrome operators and Ground Handling Service Providers (GHSPs) should promote the installation of physical or electronic speed governors on motorized GSE. Furthermore, GPS-enabled geofencing systems that automatically restrict vehicle maximum speed when penetrating aircraft stand boundaries should be progressively deployed across commercial handling fleets.\n\n4. Training, Authorisation & Just Culture:\nAll personnel operating vehicles airside must hold a valid Apron Driving Authorisation (ADA) in compliance with Point ADR.OR.D.017. Crucially, aerodromes must foster a non-punitive Just Culture framework wherein ground personnel are empowered and actively required to report any vehicle-to-aircraft contact immediately, without fear of automatic penalties, ensuring timely engineering inspections prior to flight release.",
              "questions": [
                {
                  "id": 1,
                  "q": "What is the primary danger when ground equipment strikes an aircraft at high speed on the apron?",
                  "answer": "Unreported structural damage to the fuselage, engine cowling, or radome, which can lead to an aircraft departing with undetected, dangerous structural compromise."
                },
                {
                  "id": 2,
                  "q": "What are the recommended differentiated speed limits for main apron roadways versus aircraft parking stands?",
                  "answer": "Maximum 25–30 km/h on main apron roadways, and walking pace (5–10 km/h) inside aircraft parking stands."
                },
                {
                  "id": 3,
                  "q": "How does GPS geofencing improve ramp vehicle safety compared to traditional speed limit signs alone?",
                  "answer": "GPS geofencing automatically caps the vehicle's maximum speed electronically as soon as it enters the aircraft parking stand, removing reliance on human compliance under time pressure."
                },
                {
                  "id": 4,
                  "q": "Why is a non-punitive 'Just Culture' essential for preventing catastrophic ramp incidents?",
                  "answer": "Because ground workers who fear automatic punishment will hide minor scratches or bumps. Just Culture ensures every vehicle-to-aircraft contact is reported immediately so engineers can inspect the aircraft before departure."
                }
              ]
            },
            "rulesPractice": {
              "title": "Activity 3: Speaking Clinic: Turning Regulations into Action Commands (The 3-Bullet Rule & Natural Rhythm)",
              "summary": "Convert heavy regulatory text into direct spoken commands, condense SIB 2024-09 into 3 bullets under 12 words, and practice spoken stress and natural rhythm.",
              "modeBadges": [
                {
                  "label": "Action Commands",
                  "color": "indigo"
                },
                {
                  "label": "Executive 3-Bullet",
                  "color": "amber"
                },
                {
                  "label": "Rhythm & Stress Clinic",
                  "color": "purple"
                }
              ],
              "instructions": [
                {
                  "step": "Step 1: Speaking Clinic: From Official Paperwork to Spoken Commands",
                  "detail": "Examine the 3-step Simplification Engine. Convert 3 dense regulatory formulations from SIB 2024-09 into crisp, direct spoken commands by uncovering the hidden action verb and front-loading the agent."
                },
                {
                  "step": "Step 2: The Executive 3-Bullet Challenge",
                  "detail": "Condense EASA SIB No. 2024-09 into exactly 3 bullet points. Respect the constraints: Maximum 12 words per bullet, starting with a strong active imperative verb."
                },
                {
                  "step": "Step 3: Natural Rhythm & Keyword Stress Clinic",
                  "detail": "Mark breath/idea pause lines (|) and identify the stressed content words to avoid flat, monotonous delivery when delivering technical instructions."
                }
              ],
              "deliverable": "3 active ramp commands, 3-bullet executive summary, and chunked read-aloud practice.",
              "teacherNotes": [
                "In Task A, highlight how official phrases like 'the execution of continuous surveillance' disguise simple actions like 'monitor continuously'.",
                "For rhythm, demonstrate monotone delivery vs. rhythmic English delivery with vocal pauses at natural phrase boundaries."
              ],
              "simplificationEngine": {
                "steps": [
                  {
                    "num": 1,
                    "title": "Find the hidden action verb inside the official text",
                    "example": "\"The execution of continuous surveillance...\" → \"Inspect / Monitor...\" | \"Prior to the entry of vehicles...\" → \"Before entering...\""
                  },
                  {
                    "num": 2,
                    "title": "Identify the active agent (Who must do it?)",
                    "example": "\"shall be conducted by the handling team\" → \"The handling team must...\""
                  },
                  {
                    "num": 3,
                    "title": "Front-load the critical operational command",
                    "example": "\"Drivers must reduce speed to walking pace before entering the stand.\""
                  }
                ],
                "taskA": [
                  {
                    "id": 1,
                    "sibText": "The execution of continuous surveillance of vehicle speeds on apron roadways shall be conducted by aerodrome safety officers.",
                    "activeCommand": "Ramp safety officers must monitor vehicle speeds on apron roadways continuously.",
                    "alternative": "Safety officers shall continuously monitor vehicle speeds on apron roads.",
                    "rationale": "Replaced heavy noun phrase 'execution of continuous surveillance' with the direct active verb 'monitor' and front-loaded the agent 'Ramp safety officers'."
                  },
                  {
                    "id": 2,
                    "sibText": "Prior to the entry of ground support equipment into the Equipment Clearance Area, complete cessation of aircraft movement and engine shutdown must be verified.",
                    "activeCommand": "Drivers must verify the aircraft has stopped and engines are shut down before entering the stand.",
                    "alternative": "Ground handlers must wait for complete aircraft shutdown before moving equipment inside the red lines.",
                    "rationale": "Replaced 'Prior to the entry of GSE' and 'complete cessation' with direct instructions 'verify the aircraft has stopped before entering'."
                  },
                  {
                    "id": 3,
                    "sibText": "Immediate mandatory notification of any vehicle contact with aircraft structure shall be submitted by ground personnel pursuant to Just Culture principles.",
                    "activeCommand": "Ground personnel must report any vehicle contact with an aircraft immediately.",
                    "alternative": "Handlers must immediately notify flight operations of any aircraft bump under Just Culture.",
                    "rationale": "Replaced 'Immediate mandatory notification shall be submitted' with direct command 'must report any vehicle contact immediately'."
                  }
                ]
              },
              "threeBulletRule": {
                "constraints": [
                  "Constraint 1: Exactly 3 bullet points.",
                  "Constraint 2: Maximum 12 words per bullet.",
                  "Constraint 3: Every bullet must begin with a strong, active action verb (e.g., Enforce, Fit, Report, Maintain, Restrict)."
                ],
                "modelAnswers": [
                  {
                    "bullet": 1,
                    "text": "Enforce walking pace speed limits inside all aircraft parking stands.",
                    "wordCount": 10,
                    "verb": "Enforce"
                  },
                  {
                    "bullet": 2,
                    "text": "Fit motorized ground equipment with electronic speed limiters and GPS geofencing.",
                    "wordCount": 11,
                    "verb": "Fit"
                  },
                  {
                    "bullet": 3,
                    "text": "Report any vehicle contact with aircraft immediately under Just Culture rules.",
                    "wordCount": 11,
                    "verb": "Report"
                  }
                ]
              },
              "chunkingClinic": {
                "title": "Speaking Clinic: Natural Rhythm & Keyword Stress",
                "explanation": "In fast-paced ramp operations, speaking in a flat monotone causes listeners to tune out. Breaking instructions into natural phrase chunks (|) and putting vocal weight on key action words guides the listener's attention immediately.",
                "example": {
                  "chunked": "On aircraft stands | reduce speed to walking pace | and watch for wingtip clearance.",
                  "stressed": [
                    "aircraft stands",
                    "reduce speed",
                    "walking pace",
                    "wingtip clearance"
                  ]
                },
                "drill": {
                  "raw": "When driving ground support equipment near parked aircraft drivers must maintain walking pace and immediately report any accidental contact to the safety supervisor.",
                  "chunked": "When driving ground support equipment near parked aircraft | drivers must maintain walking pace | and immediately report any accidental contact | to the safety supervisor.",
                  "stressed": [
                    "driving",
                    "ground support equipment",
                    "parked aircraft",
                    "walking pace",
                    "immediately report",
                    "accidental contact",
                    "safety supervisor"
                  ]
                }
              }
            },
            "spokenActivity": {
              "title": "Activity 4: Spoken Simulation: 'The 90-Second Stand-Up' Briefing",
              "summary": "Pair simulation delivering a 90-second morning ramp briefing as TSEEAC Airside Safety Officer, fielding 2 operational challenge questions, and receiving peer feedback.",
              "modeBadges": [
                {
                  "label": "Pairs (2 students)",
                  "color": "blue"
                },
                {
                  "label": "90-Second Briefing",
                  "color": "indigo"
                },
                {
                  "label": "Operational Challenges",
                  "color": "amber"
                },
                {
                  "label": "Peer Feedback",
                  "color": "purple"
                }
              ],
              "instructions": [
                {
                  "step": "Step 1: Role Setup & 3-Minute Preparation",
                  "detail": "Work in pairs: Student A is the TSEEAC Airside Safety Inspector (The Speaker); Student B is the Ground Service Supervisor (The Interlocutor). Student A selects Scenario 1, takes 3 minutes to plan delivery using strong action verbs, natural rhythm, and signposts. Do not read verbatim!"
                },
                {
                  "step": "Step 2: Deliver the 90-Second Stand-Up Briefing",
                  "detail": "Student A delivers a crisp 90-second spoken briefing to Student B using the target signposts ('Good morning team...', 'The primary takeaway is...', 'Under no circumstances should you...')."
                },
                {
                  "step": "Step 3: Interlocutor Challenges & Peer Feedback Checklist",
                  "detail": "Student B listens actively and asks their 2 mandatory operational challenge questions. Student A responds immediately. Student B then reviews the 4-item Peer Feedback Checklist and gives 1 minute of oral feedback before switching roles."
                },
                {
                  "step": "Step 4: Swap Roles for Scenario 2 or 3",
                  "detail": "Swap roles: Student B becomes the Speaker for Scenario 2 (Unreported Scrape) or Scenario 3 (Equipment Staging Congestion)."
                }
              ],
              "deliverable": "Delivered 90-second oral briefing, answered 2 operational challenges, and completed peer checklist evaluation.",
              "teacherNotes": [
                "Enforce strict 90-second pacing with a timer. Stand-up briefings on the ramp are brief, punchy, and direct.",
                "Ensure Student B does NOT read their questions until Student A finishes speaking. Focus on active listening."
              ],
              "context": "It is 06:45 AM at a busy regional airport hub in France. The morning departure push is starting. Aerodrome safety data from the past month shows 4 vehicle speeding alerts on Taxiway Bravo roadway and 1 unreported belt-loader scrape on an A320 cargo door. As TSEEAC Airside Safety Inspector, you are delivering the mandatory morning stand-up briefing to the ramp handling team.",
              "targetSignposts": [
                "\"Good morning team, I need your full attention for a safety alert...\"",
                "\"The primary takeaway from this bulletin is...\"",
                "\"Under no circumstances should you exceed walking pace near aircraft...\"",
                "\"Our top priority on the ramp today is...\"",
                "\"Under Just Culture, remember that reporting is non-punitive...\"",
                "\"Please make sure your teams document...\""
              ],
              "scenarios": [
                {
                  "id": 1,
                  "title": "Scenario 1: Apron Speeding & GPS Geofencing Enforcement",
                  "speaker": {
                    "role": "TSEEAC Airside Safety Inspector (The Speaker)",
                    "badge": "Speaker",
                    "mission": "Deliver a crisp 90-second briefing to the Baggage Handling Supervisor on vehicle speed enforcement.",
                    "points": [
                      "Telematics data recorded 6 baggage tugs exceeding 35 km/h on main apron roadways during yesterday's evening push.",
                      "Speed limits are strictly 25–30 km/h on roadways and 5–10 km/h (walking pace) once inside aircraft stands.",
                      "GPS geofencing will activate next Monday, automatically capping vehicle speed inside all stands.",
                      "Any driver repeatedly caught speeding faces immediate temporary suspension of their Apron Driving Authorisation (ADA)."
                    ],
                    "targetSignposts": [
                      "\"Good morning team, I need your full attention for a safety alert...\"",
                      "\"The primary takeaway from this bulletin is...\"",
                      "\"Under no circumstances should you exceed walking pace near aircraft...\""
                    ]
                  },
                  "interlocutor": {
                    "role": "Baggage Handling Supervisor (The Interlocutor)",
                    "badge": "Interlocutor",
                    "context": "You manage 18 baggage tug drivers under severe 25-minute low-cost turnaround targets.",
                    "mission": "Listen carefully and challenge Student A on real operational details with your 2 mandatory questions.",
                    "mandatoryQuestions": [
                      "\"If the GPS geofencing slows our tugs to 5 km/h inside the stand, how do we meet the 25-minute turnaround deadline without taking flight delays?\"",
                      "\"Who will pay for installing electronic speed limiters on our older diesel tractors?\""
                    ]
                  }
                },
                {
                  "id": 2,
                  "title": "Scenario 2: Unreported GSE Aircraft Scrape & Just Culture Reporting",
                  "speaker": {
                    "role": "TSEEAC Airside Safety Inspector (The Speaker)",
                    "badge": "Speaker",
                    "mission": "Deliver a 90-second briefing to the Aircraft Turnaround Team Lead on reporting accidental contacts.",
                    "points": [
                      "Last week, maintenance found a 15-cm dent on an A320 lower cargo door that was never reported by the handling crew.",
                      "Flying with undetected fuselage or composite skin damage can lead to inflight cabin depressurization.",
                      "Emphasize our non-punitive Just Culture: accidents and minor bumps reported immediately will not result in disciplinary action.",
                      "Concealing or failing to report vehicle contact is considered gross misconduct and leads to permanent revocation of airside access."
                    ],
                    "targetSignposts": [
                      "\"We have received an urgent safety update regarding...\"",
                      "\"Our top priority on the ramp today is...\"",
                      "\"Under Just Culture, remember that reporting is strictly non-punitive...\""
                    ]
                  },
                  "interlocutor": {
                    "role": "Aircraft Turnaround Team Lead (The Interlocutor)",
                    "badge": "Interlocutor",
                    "context": "You supervise the loading ramp crews who fear losing their jobs or bonuses if an incident is logged.",
                    "mission": "Listen to the briefing and ensure worker protection under the safety reporting system.",
                    "mandatoryQuestions": [
                      "\"My handlers are terrified they will be fired if they report a dent on a brand-new aircraft. Can you guarantee in writing they won't lose their jobs?\"",
                      "\"If we report a minor scrape, how long does the safety inspection take before the flight is cleared to depart?\""
                    ]
                  }
                },
                {
                  "id": 3,
                  "title": "Scenario 3: Equipment Staging Area (ESA) Congestion & Stand Clearance",
                  "speaker": {
                    "role": "TSEEAC Airside Safety Inspector (The Speaker)",
                    "badge": "Speaker",
                    "mission": "Deliver a 90-second briefing to the Catering & Fuelling Dispatcher on keeping stands clear before arrival.",
                    "points": [
                      "Ground vehicles are repeatedly parking inside the Equipment Clearance Area (ECA) before aircraft have completely stopped at the gate.",
                      "Marshallers and docking guidance systems (VDGS) are being obstructed by pre-positioned baggage carts and high-loaders.",
                      "All GSE must remain parked inside painted Equipment Staging Areas (ESA) until engines are shut down and anti-collision beacons are off.",
                      "Safety officers will issue immediate Level 2 non-compliance notices to any handler parking inside the red stand lines prematurely."
                    ],
                    "targetSignposts": [
                      "\"Due to persistent stand congestion, we are enforcing strict staging rules...\"",
                      "\"The critical operational trigger is...\"",
                      "\"Please make sure your teams document...\""
                    ]
                  },
                  "interlocutor": {
                    "role": "Catering & Fuelling Dispatcher (The Interlocutor)",
                    "badge": "Interlocutor",
                    "context": "You coordinate 12 high-lift catering trucks and 6 fuel bowsers serving consecutive departure banks.",
                    "mission": "Listen to the briefing and challenge Student A on space limitations during peak banks.",
                    "mandatoryQuestions": [
                      "\"The painted staging boxes are too small for our wide-body catering trucks. Where should our drivers wait during peak departure banks?\"",
                      "\"What should our driver do if the docking guidance system fails and the marshaller gives conflicting hand signals?\""
                    ]
                  }
                }
              ],
              "peerChecklist": [
                {
                  "id": 1,
                  "label": "Did Student A use strong action verbs without reading word-for-word from notes?"
                },
                {
                  "id": 2,
                  "label": "Did Student A respect the 90-second time limit without rushing or trailing off?"
                },
                {
                  "id": 3,
                  "label": "Did Student A use professional signposts (\"Good morning team...\", \"The primary takeaway is...\")?"
                },
                {
                  "id": 4,
                  "label": "Did Student A give a confident, safety-focused answer to both operational challenge questions?"
                }
              ]
            },
            "safetyCheck": {
              "title": "Activity 5: Safety Check: What Could Go Wrong?",
              "summary": "Collaborative 4-step ramp safety evaluation and 60-second stand-up reality wrap-up.",
              "modeBadges": [
                {
                  "label": "Collaborative Check",
                  "color": "emerald"
                },
                {
                  "label": "Risk Mitigation",
                  "color": "blue"
                },
                {
                  "label": "Spoken Wrap-Up",
                  "color": "amber"
                }
              ],
              "instructions": [
                {
                  "step": "Step 1: Complete the 4-Step Safety Evaluation",
                  "detail": "In pairs, analyze the vehicle collision and ramp safety chain: Hazard, Operational Risk, Preventative Mitigations, and Agreed Operational Decision."
                },
                {
                  "step": "Step 2: Rules to Reality (60-Second Pair Wrap-Up)",
                  "detail": "Deliver an unscripted 60-second verbal summary explaining why clear stand-up briefings and Just Culture are critical on the ramp."
                }
              ],
              "deliverable": "Completed safety analysis table and 60-second verbal stand-up wrap-up.",
              "teacherNotes": [
                "Prompt students to link the linguistic clarity of the morning briefing to concrete safety outcomes on the tarmac.",
                "Emphasize that unreported vehicle scrapes can cause catastrophic inflight skin failures."
              ],
              "rows": [
                {
                  "question": "1. The Operational Hazard: What is the primary physical hazard identified in EASA SIB No. 2024-09?",
                  "answer": "High-energy Ground Support Equipment (GSE) collisions with aircraft and personnel in congested apron areas under tight 30-minute turnaround pressures."
                },
                {
                  "question": "2. The Critical Risk: What catastrophic consequence occurs if GSE vehicle impacts go unreported?",
                  "answer": "Aircraft depart with undetected structural damage to fuselages, radomes, or engine cowlings, posing severe risks of inflight failure or cabin depressurization."
                },
                {
                  "question": "3. Agreed Mitigations: What physical and operational measures must aerodrome operators enforce?",
                  "answer": "Tiered speed limits (25–30 km/h on roadways, 5–10 km/h walking pace on stand), speed governors, GPS geofencing, and strict ADA training under ADR.OR.D.017."
                },
                {
                  "question": "4. Final Operational Decision: How does the TSEEAC Safety Officer maintain a healthy reporting culture?",
                  "answer": "Enforces a non-punitive Just Culture ensuring all accidental contacts are reported immediately without fear of reprisal, backed by regular Ramp Safety Committee reviews."
                }
              ],
              "rulesToReality": {
                "title": "Rules to Reality: 60-Second Stand-Up Spoken Wrap-Up",
                "prompt": "In pairs, deliver an unscripted 60-second operational summary explaining: 1) What is the core message of SIB 2024-09? 2) Why do ground crews sometimes exceed speed limits or conceal minor scrapes under tight turnarounds? 3) How does an active 90-second morning stand-up briefing prevent a serious aircraft accident?"
              }
            }
          },
          "revision": {
            "title": "Session 2 Vocabulary • Ramp Safety & Vehicle Speed Management",
            "summary": "Master the 30 high-frequency regulatory terms, ground equipment concepts, and occurrence reporting principles from EASA SIB No. 2024-09 and Part-ADR.OPS.B.025.",
            "terms": [
              {
                "num": "01",
                "term": "Safety Information Bulletin (SIB)",
                "definition": "An advisory, non-mandatory EASA safety publication highlighting recurring operational hazards and recommended risk mitigation strategies.",
                "part": "Part 1"
              },
              {
                "num": "02",
                "term": "Safety Directive (SD)",
                "definition": "A mandatory statutory order issued by a competent authority under ADR.AR.A.040 to address an immediate unsafe aerodrome condition.",
                "part": "Part 2"
              },
              {
                "num": "03",
                "term": "European Central Repository (ECR)",
                "definition": "The centralized EU database collecting and analyzing civil aviation occurrence reports pursuant to Regulation (EU) No 376/2014.",
                "part": "Part 3"
              },
              {
                "num": "04",
                "term": "Point ADR.OPS.B.025",
                "definition": "The EASA implementing rule establishing aerodrome operator obligations for vehicle operation, driver licensing, and movement area speed rules.",
                "part": "Part 4"
              },
              {
                "num": "05",
                "term": "National Competent Authority (NCA / DSAC)",
                "definition": "The national civil aviation administration responsible for safety certification, regulatory oversight, and statutory enforcement at aerodromes.",
                "part": "Part 5"
              },
              {
                "num": "06",
                "term": "Ground Handling Service Provider (GHSP)",
                "definition": "A commercial organization contracted by airlines to perform ramp servicing, baggage handling, pushback, and aircraft turnaround operations.",
                "part": "Part 6"
              },
              {
                "num": "07",
                "term": "Apron Roadway",
                "definition": "A painted, designated vehicular transit route on the apron surface outside aircraft parking positions, typically regulated at 25–30 km/h.",
                "part": "Part 7"
              },
              {
                "num": "08",
                "term": "Aircraft Stand / Servicing Zone",
                "definition": "The designated apron area where an aircraft is parked, where vehicular speeds are strictly capped at walking pace (5–10 km/h).",
                "part": "Part 8"
              },
              {
                "num": "09",
                "term": "Baggage Make-up Area",
                "definition": "An enclosed or semi-enclosed apron sorting facility with heavy tug traffic, capped at 10–15 km/h with mandatory blind-corner mirrors.",
                "part": "Part 9"
              },
              {
                "num": "10",
                "term": "Equipment Clearance Area (ECA)",
                "definition": "A marked perimeter surrounding an aircraft stand kept strictly clear of all vehicles until the aircraft has stopped and engines are shut down.",
                "part": "Part 10"
              },
              {
                "num": "11",
                "term": "Equipment Staging Area (ESA)",
                "definition": "A painted holding bay where ground support equipment waits safely outside the aircraft path prior to turnaround commencement.",
                "part": "Part 11"
              },
              {
                "num": "12",
                "term": "Differentiated Speed Limits",
                "definition": "Tiered vehicular speed boundaries tailored to specific risk levels across roadways, parking stands, and baggage handling facilities.",
                "part": "Part 12"
              },
              {
                "num": "13",
                "term": "Ground Support Equipment (GSE)",
                "definition": "Motorized and towed airside equipment including baggage tractors, belt loaders, pushback tugs, catering vehicles, and de-icing rigs.",
                "part": "Part 13"
              },
              {
                "num": "14",
                "term": "Speed Governor",
                "definition": "A mechanical or electronic device installed on airside vehicles that physically prevents the throttle from exceeding a calibrated speed limit.",
                "part": "Part 14"
              },
              {
                "num": "15",
                "term": "GPS Geofencing",
                "definition": "Satellite navigation technology that automatically throttles a ground vehicle's top speed when crossing into an aircraft parking stand perimeter.",
                "part": "Part 15"
              },
              {
                "num": "16",
                "term": "Vehicle Telematics",
                "definition": "On-board electronic logging systems monitoring vehicle location, speed thresholds, sudden braking, and collision impacts in real time.",
                "part": "Part 16"
              },
              {
                "num": "17",
                "term": "Tractor-Trailer Train",
                "definition": "A motorized baggage tug towing multiple connected baggage carts, requiring extended stopping distances and wide cornering clearances.",
                "part": "Part 17"
              },
              {
                "num": "18",
                "term": "Blind-Spot Geometry",
                "definition": "Areas around widebody aircraft fuselages, engines, and heavy GSE where the driver's direct field of view is completely obstructed.",
                "part": "Part 18"
              },
              {
                "num": "19",
                "term": "Apron Driving Authorisation (ADA)",
                "definition": "The mandatory aerodrome driving permit issued only after passing theoretical regulations and practical vehicle handling tests.",
                "part": "Part 19"
              },
              {
                "num": "20",
                "term": "Point ADR.OR.D.017",
                "definition": "The EASA organization requirement mandating formal training syllabi, driving proficiency tests, and recurrent assessments for airside staff.",
                "part": "Part 20"
              },
              {
                "num": "21",
                "term": "Vehicle Roadworthiness",
                "definition": "The certified mechanical condition of an airside vehicle, verifying operational brakes, steering, lights, horns, and emergency cut-offs.",
                "part": "Part 21"
              },
              {
                "num": "22",
                "term": "Mobile Radar Unit",
                "definition": "Portable speed-detection radar deployed by aerodrome safety inspectors to monitor vehicular compliance on major apron roadways.",
                "part": "Part 22"
              },
              {
                "num": "23",
                "term": "CS-ADR-DSN Visual Standards",
                "definition": "EASA Certification Specifications establishing official visual requirements for movement area road markings, roundels, and stop bars.",
                "part": "Part 23"
              },
              {
                "num": "24",
                "term": "Right-of-Way Rule",
                "definition": "The foundational airside traffic rule giving absolute priority to moving or taxiing aircraft and emergency vehicles over service traffic.",
                "part": "Part 24"
              },
              {
                "num": "25",
                "term": "Just Culture",
                "definition": "An operational safety framework where personnel are encouraged to report mistakes and near-misses without fear of punitive action.",
                "part": "Part 25"
              },
              {
                "num": "26",
                "term": "Unreported Aircraft Impact",
                "definition": "A hazardous situation where low-speed vehicle contact with an airframe is concealed, risking departure with uninspected structural damage.",
                "part": "Part 26"
              },
              {
                "num": "27",
                "term": "Near-Miss Occurrence",
                "definition": "An unplanned event that did not result in injury or structural damage but had significant potential to cause a collision.",
                "part": "Part 27"
              },
              {
                "num": "28",
                "term": "Ramp Safety Committee (RSC)",
                "definition": "A joint multi-agency forum uniting the airport operator, airlines, and ground handlers to review safety data and audit speed compliance.",
                "part": "Part 28"
              },
              {
                "num": "29",
                "term": "Joint Safety Audit",
                "definition": "A formal collaborative inspection conducted by aerodrome inspectors and ground handling managers to verify apron safety practices.",
                "part": "Part 29"
              },
              {
                "num": "30",
                "term": "De-Nominalization",
                "definition": "The communicative language technique of converting heavy passive noun phrases into direct, punchy active spoken commands.",
                "part": "Part 30"
              }
            ]
          },
          "materials": {
            "quizTitle": "Airside Scenario Quiz • Ramp Safety & SIB 2024-09",
            "quiz": [
              {
                "question": "Under EASA SIB No. 2024-09, what is the maximum recommended vehicle speed in the immediate vicinity of a parked aircraft on stand?",
                "options": [
                  "25–30 km/h (Standard apron road speed)",
                  "5–10 km/h (Strict walking pace)",
                  "15–20 km/h (Baggage tunnel speed)",
                  "No speed limit applies once the aircraft engines are off"
                ],
                "correct": 1,
                "explanation": "Section 4.A of SIB No. 2024-09 explicitly recommends that vehicle speeds in Aircraft Stand / Servicing Zones be strictly limited to 5–10 km/h (walking pace) in the vicinity of parked aircraft."
              },
              {
                "question": "What is the primary operational purpose of establishing a designated Equipment Clearance Area (ECA)?",
                "options": [
                  "To store decommissioned vehicles awaiting maintenance",
                  "To ensure the stand remains completely clear of GSE until the aircraft has stopped and engines are shutdown",
                  "To allow baggage tugs to overtake slower catering trucks",
                  "To park private passenger vehicles near the terminal gate"
                ],
                "correct": 1,
                "explanation": "Equipment Clearance Areas (ECA) ensure an unobstructed safety buffer around the aircraft trajectory during arrival, preventing premature servicing approaches while engines and collision lights are active."
              },
              {
                "question": "If a ground vehicle makes minor contact with an aircraft fuselage causing only a superficial scratch, what must happen under a Just Culture framework?",
                "options": [
                  "The driver should wipe the scratch and proceed if departure time is within 10 minutes",
                  "The driver must immediately report the contact to the safety team without fear of punishment, enabling a mandatory maintenance inspection",
                  "The handling company must issue an immediate suspension before investigating",
                  "Only contacts exceeding 20 km/h require mandatory occurrence reporting"
                ],
                "correct": 1,
                "explanation": "Under Section 4.B of SIB 2024-09 and Just Culture principles, even superficial low-speed scrapes must be reported immediately without punitive fear to guarantee certified maintenance release before flight."
              },
              {
                "question": "What is the fundamental legal difference between an EASA Safety Information Bulletin (SIB) and a Safety Directive (SD)?",
                "options": [
                  "An SIB is legally binding while an SD is merely advisory",
                  "An SIB is informative and non-mandatory guidance, whereas an SD is a mandatory European statutory order",
                  "An SIB is published by national airlines while an SD is issued by ICAO",
                  "There is no legal difference; both carry immediate regulatory penalties"
                ],
                "correct": 1,
                "explanation": "Section 5 of SIB 2024-09 specifies that an SIB is informative and non-mandatory. A Safety Directive (SD) under ADR.AR.A.040 is a mandatory statutory instrument issued to correct an urgent unsafe condition."
              }
            ],
            "videos": [
              {
                "title": "Video 1: Airport Ramp Operations & Safety Zones",
                "channel": "The Airport School",
                "duration": "6 mins",
                "videoId": "A9IvVzduE-I",
                "watchUrl": "https://www.youtube.com/watch?v=A9IvVzduE-I",
                "embedUrl": "https://www.youtube-nocookie.com/embed/A9IvVzduE-I",
                "caption": "Visual overview of airport apron zones, ground support equipment movement areas, and ramp safety boundaries.",
                "part": "Part 1"
              },
              {
                "title": "Video 2: What Happens to an Aircraft During Its Turnaround?",
                "channel": "Simple Flying",
                "duration": "8 mins",
                "videoId": "EiKeGmkX6fY",
                "watchUrl": "https://www.youtube.com/watch?v=EiKeGmkX6fY",
                "embedUrl": "https://www.youtube-nocookie.com/embed/EiKeGmkX6fY",
                "caption": "Step-by-step look at commercial aircraft turnaround operations, GSE staging clearances, and time pressures on the apron.",
                "part": "Part 2"
              },
              {
                "title": "Video 3: What Is a Just Culture?",
                "channel": "CAA International",
                "duration": "5 mins",
                "videoId": "ugl9FaBOlKA",
                "watchUrl": "https://www.youtube.com/watch?v=ugl9FaBOlKA",
                "embedUrl": "https://www.youtube-nocookie.com/embed/ugl9FaBOlKA",
                "caption": "Official UK Civil Aviation Authority briefing on how non-punitive Just Culture reporting prevents hidden structural damage and ramp incidents.",
                "part": "Part 3"
              }
            ],
            "articles": [
              {
                "topic": "Vehicle Telematics",
                "sourceTag": "EASA SIB 2024-09",
                "heading": "Telematics & Geofencing: How Modern Hubs Enforce Apron Speed Regimes",
                "title": "Telematics & Geofencing: How Modern Hubs Enforce Apron Speed Regimes",
                "snippet": "How European international aerodromes deploy automated satellite geofencing to physically restrict ground vehicle speed inside aircraft servicing bays.",
                "summary": "How European international aerodromes deploy automated satellite geofencing to physically restrict ground vehicle speed inside aircraft servicing bays.",
                "readTime": "Estimated read: 4 mins",
                "url": "https://ad.easa.europa.eu/ad/2024-09",
                "content": [
                  "Modern airport aprons are high-density, multi-stakeholder operational environments where tight turnaround targets collide with strict safety limits. Under Point ADR.OPS.B.025, aerodrome operators must establish enforceable movement rules.",
                  "Leading European hubs now integrate GPS telematics directly into ground support equipment (GSE). When a baggage tug or belt loader crosses the virtual boundary into an aircraft stand, on-board governors automatically restrict throttle response, capping speed at 10 km/h regardless of driver acceleration.",
                  "Data gathered from telematics transponders flows in real time to the airport Ramp Safety Committee. Any over-speed occurrence, harsh braking event, or unauthorized stand entry triggers an automated digital safety flag, enabling targeted driver coaching rather than punitive confrontation.",
                  "By physically eliminating the mechanical possibility of high-energy vehicle impacts near parked aircraft, geofenced speed limiters protect multimillion-euro airframes and ground personnel working in tight turnaround zones."
                ],
                "takeaways": [
                  "GPS geofencing automatically caps ground vehicle top speeds when entering aircraft servicing stands.",
                  "Telematics data enables constructive safety coaching under non-punitive Just Culture frameworks.",
                  "Restricting vehicles to walking pace (5-10 km/h) eliminates high-energy airframe collision damage."
                ],
                "vocab": [
                  "GPS Geofencing",
                  "Speed Governor",
                  "Apron Driving Authorisation (ADA)",
                  "Just Culture"
                ]
              },
              {
                "topic": "Composite Airframe Safety",
                "sourceTag": "Accident Investigation Digest",
                "heading": "The Hidden Hazard of Unreported Composite Airframe Ramp Contacts",
                "title": "The Hidden Hazard of Unreported Composite Airframe Ramp Contacts",
                "snippet": "Investigating how low-speed ground vehicle scrapes with carbon-fiber fuselages can cause internal composite delamination without visible exterior paint loss.",
                "summary": "Investigating how low-speed ground vehicle scrapes with carbon-fiber fuselages can cause internal composite delamination without visible exterior paint loss.",
                "readTime": "Estimated read: 5 mins",
                "url": "https://skybrary.aero/articles/ground-handling-risk",
                "content": [
                  "Unlike conventional aluminum alloy airframes which show visible dents following vehicle impacts, modern carbon-fiber reinforced polymer (CFRP) fuselages (such as on the Airbus A350 and Boeing 787) may absorb a low-speed GSE impact with zero visible surface deformation.",
                  "However, internal structural plies can suffer severe subsurface delamination. If ground staff fail to report a 5 km/h contact due to fear of disciplinary action, the aircraft may depart with critically degraded structural integrity.",
                  "During flight at 38,000 feet, internal cabin pressurization places high hoop stress on the fuselage barrel. Subsurface delaminations that went unnoticed on the ramp can propagate under cyclic cabin pressure loads, leading to emergency decompressions.",
                  "This makes Just Culture reporting vital: aerodromes must foster an operational environment where frontline handlers report even the slightest paint scuff immediately, enabling non-destructive ultrasonic testing before flight release."
                ],
                "takeaways": [
                  "Carbon-fiber composite airframes can suffer internal ply delamination with zero visible exterior denting.",
                  "Cyclic cabin pressurization loads can cause hidden ramp impact damage to propagate catastrophically in flight.",
                  "Frontline workers must feel empowered to report all vehicle contacts immediately under non-punitive Just Culture rules."
                ],
                "vocab": [
                  "Carbon-Fiber Composite (CFRP)",
                  "Subsurface Delamination",
                  "Cabin Pressurization Stress",
                  "Non-Destructive Testing (NDT)"
                ]
              }
            ],
            "grammar": {
              "title": "Active Ramp Commands & Modal Obligations",
              "badge": "CEFR B1–B2 Spoken Precision",
              "patternTitle": "The Simplification Formula",
              "formula": "Heavy Stiff Noun Phrase -> Direct Imperative Verb + Clear Operational Object",
              "rulesTitle": "Why De-Nominalization Matters on the Ramp",
              "rules": [
                "<strong>Heavy Written Style (Nominalization):</strong> Bureaucratic aviation texts stack abstract nouns (e.g., <em>'the execution of verification'</em>, <em>'prior to the initiation of pushback'</em>).",
                "<strong>Active Spoken Style (De-Nominalization):</strong> In real-time ramp briefings, replace abstract nouns with direct action verbs (e.g., <em>'verify immediately'</em>, <em>'before you push back'</em>).",
                "<strong>Clarity under Pressure:</strong> Ground handlers working with high-noise turbine environments require crisp, unmistakable instructions containing zero grammatical clutter."
              ],
              "trap": "<strong>⚠️ Spoken English Pitfall:</strong> French speakers frequently translate noun-heavy structures literally (<em>'procéder à la vérification'</em> -> <em>'proceed to the verification'</em>). In English ramp briefings, this sounds bureaucratic and slows comprehension. Always use the active verb: <strong>'Check the area'</strong> or <strong>'Inspect the stand'</strong>!",
              "examplesTitle": "Authentic EASA Part-ADR.OPS Simplification Examples",
              "examples": [
                "Passive: Vehicles are required to respect the 15 km/h apron limit. -> Active: Drivers must not exceed 15 km/h on the apron.",
                "Passive: Ramp contacts must be reported immediately. -> Active: Ground staff must report any ramp contact immediately."
              ],
              "rule": "Convert passive regulatory prose into direct active commands using must / must not + base verb."
            },
            "resources": [
              {
                "tag": "EASA Official",
                "name": "EASA Aerodrome Regulations & Standards",
                "desc": "Consolidated European rules for aerodrome certification, safety oversight, and management systems.",
                "url": "https://www.easa.europa.eu/en/domains/aerodromes"
              },
              {
                "tag": "National Authority",
                "name": "Direction Générale de l'Aviation Civile (DGAC)",
                "desc": "French civil aviation authority oversight circulars, aerodrome safety audits, and technical directives.",
                "url": "https://www.enac.fr/en"
              },
              {
                "tag": "Safety Encyclopedia",
                "name": "SKYbrary Aviation Safety Knowledgebase",
                "desc": "International operational safety articles covering apron safety, runway incursions, and human factors.",
                "url": "https://skybrary.aero"
              },
              {
                "tag": "Eurocontrol Hub",
                "name": "Eurocontrol Airport Operations & Safety",
                "desc": "European air traffic management data, apron collision alerts, and operational safety action groups.",
                "url": "https://www.eurocontrol.int"
              },
              {
                "tag": "Investigation Board",
                "name": "Bureau d'Enquêtes et d'Analyses (BEA)",
                "desc": "Official French aviation safety investigation authority reports and safety recommendations.",
                "url": "https://www.skybrary.aero/organisations/bureau-denquetes-et-danalyses-pour-la-securite-de-laviation-civile-bea"
              },
              {
                "tag": "US FAA Standards",
                "name": "FAA Airport Safety & Standards Hub",
                "desc": "Federal aviation administration advisory circulars, pavement marking standards, and FOD control guides.",
                "url": "https://www.faa.gov/airports/airport_safety"
              }
            ],
            "portals": [
              {
                "tag": "EASA Official",
                "name": "EASA Aerodrome Regulations & Standards",
                "desc": "Consolidated European rules for aerodrome certification, safety oversight, and management systems.",
                "url": "https://www.easa.europa.eu/en/domains/aerodromes"
              },
              {
                "tag": "National Authority",
                "name": "Direction Générale de l'Aviation Civile (DGAC)",
                "desc": "French civil aviation authority oversight circulars, aerodrome safety audits, and technical directives.",
                "url": "https://www.enac.fr/en"
              },
              {
                "tag": "Safety Encyclopedia",
                "name": "SKYbrary Aviation Safety Knowledgebase",
                "desc": "International operational safety articles covering apron safety, runway incursions, and human factors.",
                "url": "https://skybrary.aero"
              },
              {
                "tag": "Eurocontrol Hub",
                "name": "Eurocontrol Airport Operations & Safety",
                "desc": "European air traffic management data, apron collision alerts, and operational safety action groups.",
                "url": "https://www.eurocontrol.int"
              },
              {
                "tag": "Investigation Board",
                "name": "Bureau d'Enquêtes et d'Analyses (BEA)",
                "desc": "Official French aviation safety investigation authority reports and safety recommendations.",
                "url": "https://www.skybrary.aero/organisations/bureau-denquetes-et-danalyses-pour-la-securite-de-laviation-civile-bea"
              },
              {
                "tag": "US FAA Standards",
                "name": "FAA Airport Safety & Standards Hub",
                "desc": "Federal aviation administration advisory circulars, pavement marking standards, and FOD control guides.",
                "url": "https://www.faa.gov/airports/airport_safety"
              }
            ],
            "tip": {
              "title": "Reading Tip • Safety Alerts (SIBs)",
              "content": "Scan the Recommendation section of an EASA SIB first to spot immediate ramp actions."
            }
          },
          "presentation": {
            "title": "Session 2 Class Presentation • Ramp Safety & Apron Speed Management",
            "subtitle": "Interactive Classroom Slide Deck for EASA SIB No. 2024-09, Point ADR.OPS.B.025 & Just Culture",
            "slides": [
              {
                "num": "01",
                "badge": "01 • Legal Basis & Scope",
                "title": "EASA SIB No. 2024-09 • Ramp Collision Risk Mitigation",
                "subtitle": "Understanding Safety Information Bulletins & Point ADR.OPS.B.025",
                "takeaway": "An SIB is advisory guidance highlighting recurring European trends, whereas Point ADR.OPS.B.025 imposes mandatory apron vehicle movement rules.",
                "cards": [
                  {
                    "tag": "SIB Legal Status",
                    "heading": "Advisory vs. Mandatory",
                    "text": "Safety Information Bulletins are non-mandatory publications. They do not constitute binding regulations but represent urgent safety intelligence."
                  },
                  {
                    "tag": "European Data Source",
                    "heading": "ECR Trend Analysis",
                    "text": "Issued following recurring ground collision trends reported to the European Central Repository under Regulation (EU) No 376/2014."
                  },
                  {
                    "tag": "Regulatory Duty",
                    "heading": "Point ADR.OPS.B.025",
                    "text": "Mandates that aerodrome operators establish and enforce strict rules governing vehicle movement, speed, driver training, and roadworthiness."
                  }
                ],
                "teacherPrompt": "Ask the class: What is the legal difference between an EASA Safety Information Bulletin and a Safety Directive? Can an airport be fined for ignoring an SIB directly?"
              },
              {
                "num": "02",
                "badge": "02 • Hazard Assessment",
                "title": "Primary Ramp Collision Hazards & Operational Precursors",
                "subtitle": "Why High-Energy Vehicle Impacts Threaten Airworthiness & Personnel",
                "takeaway": "Excessive speed and blind-spot turns during high-workload turnarounds are the top precursors to catastrophic ramp structural damage.",
                "cards": [
                  {
                    "tag": "Airframe Integrity",
                    "heading": "Unreported Structural Damage",
                    "text": "High-speed GSE impacts with fuselages, radomes, and engine cowlings frequently go unreported, allowing aircraft to depart with hidden damage."
                  },
                  {
                    "tag": "Airside Incursions",
                    "heading": "Taxiway Separation Breaches",
                    "text": "Vehicles exceeding designated speed thresholds fail to brake before entering active aircraft taxi lanes, creating close-quarter collision hazards."
                  },
                  {
                    "tag": "Workplace Safety",
                    "heading": "Personnel Hazards in ECA / ESA",
                    "text": "Speeding inside congested Equipment Clearance Areas directly correlates with ground crew crush injuries during pushback and baggage handling."
                  }
                ],
                "teacherPrompt": "Concept check: Why is low-speed impact with a modern composite aircraft (e.g. A350) potentially more dangerous than impact with an older aluminum airframe?"
              },
              {
                "num": "03",
                "badge": "03 • Apron Speed Zoning",
                "title": "Differentiated Speed Regimes • Tailored Safety Limits",
                "subtitle": "Section 4.A Recommendations for Movement Area Infrastructure",
                "takeaway": "Speed limits must be strictly tiered by operational risk: 25–30 km/h on open roads, but strictly 5–10 km/h walking pace near aircraft.",
                "cards": [
                  {
                    "tag": "Apron Roadways",
                    "heading": "25–30 km/h Maximum",
                    "text": "General apron transit roads outside parking stands. Vehicles must yield right-of-way to all moving aircraft and emergency traffic."
                  },
                  {
                    "tag": "Aircraft Servicing Stands",
                    "heading": "5–10 km/h (Walking Pace)",
                    "text": "Immediate servicing perimeter around parked aircraft. Strict walking pace is enforced to prevent high-energy contact with airframe structures."
                  },
                  {
                    "tag": "Baggage Make-up Facilities",
                    "heading": "10–15 km/h with Mirrors",
                    "text": "Enclosed or semi-enclosed sorting halls and baggage tunnels. Capped speed and mandatory convex blind-corner mirrors protect foot personnel."
                  }
                ],
                "teacherPrompt": "Discussion: Why does EASA specify 'walking pace' for aircraft stands? How does a driver judge 5 km/h without staring constantly at their speedometer?"
              },
              {
                "num": "04",
                "badge": "04 • Tech Controls",
                "title": "Telematics, GPS Geofencing & Mechanical Limiting",
                "subtitle": "Using Modern Technology to Eliminate Human Error in Speed Control",
                "takeaway": "Physical speed governors and satellite geofencing enforce compliance automatically, removing reliance on driver judgment alone.",
                "cards": [
                  {
                    "tag": "Hardware Control",
                    "heading": "Physical & Electronic Governors",
                    "text": "Factory-calibrated speed limiters permanently fitted to GSE engines, making it mechanically impossible to exceed regulatory speed limits."
                  },
                  {
                    "tag": "Satellite Perimeter",
                    "heading": "Automated GPS Geofencing",
                    "text": "Real-time satellite positioning automatically throttles GSE acceleration down to 10 km/h the instant a vehicle enters a painted stand perimeter."
                  },
                  {
                    "tag": "Black-Box Telemetry",
                    "heading": "Vehicle Telematics Tracking",
                    "text": "On-board sensors log driving speed, harsh braking, and impact telemetry, providing verifiable data for safety audits and incident reviews."
                  }
                ],
                "teacherPrompt": "Debate: Ground handlers argue that GPS geofencing is too expensive for small contractors. How should an aerodrome operator answer this objection?"
              },
              {
                "num": "05",
                "badge": "05 • Human Factors",
                "title": "Driver Licensing Rigour (ADA) & Just Culture",
                "subtitle": "Balancing Strict Qualification with Transparent Incident Reporting",
                "takeaway": "A true Just Culture ensures ground staff report every low-speed bump immediately without fear of dismissal, protecting flight safety.",
                "cards": [
                  {
                    "tag": "Licensing Standards",
                    "heading": "Apron Driving Authorisation (ADA)",
                    "text": "ADR.OR.D.017 syllabi must include practical tests on stopping distances of heavy tractor-trailer trains and widebody blind spots."
                  },
                  {
                    "tag": "Active Enforcement",
                    "heading": "Radar Surveillance & Audits",
                    "text": "Deployment of mobile radar units and fixed speed cameras to detect speeding violations before collisions occur on major apron routes."
                  },
                  {
                    "tag": "Non-Punitive Culture",
                    "heading": "Transparent 'Just Culture'",
                    "text": "Frontline personnel report low-speed scrapes without fear of punishment. Safety inspections can then be completed prior to flight release."
                  }
                ],
                "teacherPrompt": "Pair exercise: A baggage driver scratches an aircraft belly panel. Role-play the conversation between the ramp supervisor and the driver under Just Culture principles."
              },
              {
                "num": "06",
                "badge": "06 • Governance",
                "title": "Stakeholder Coordination • Ramp Safety Committee (RSC)",
                "subtitle": "Section 4.C Framework for Multi-Agency Ground Safety Governance",
                "takeaway": "Ramp safety is a joint responsibility. The Ramp Safety Committee unites airport operators, ground handlers, and airlines into a single safety team.",
                "cards": [
                  {
                    "tag": "Collaborative Forum",
                    "heading": "Ramp Safety Committee (RSC)",
                    "text": "Regular monthly meetings reviewing vehicle telematics trends, speed audit violations, and near-miss occurrence reports across all operators."
                  },
                  {
                    "tag": "Joint Inspections",
                    "heading": "Joint Operational Safety Audits",
                    "text": "Aerodrome inspectors and ground handling managers conduct joint ramp spot-checks, ensuring third-party compliance with the Aerodrome Manual."
                  },
                  {
                    "tag": "Continuous Improvement",
                    "heading": "Safety Priority Ground Safety",
                    "text": "Feeding local ramp occurrence data into the European Plan for Aviation Safety (EPAS) to continually refine airport infrastructure design."
                  }
                ],
                "teacherPrompt": "Wrap-up question: What happens if an airline ground handler refuses to attend the Ramp Safety Committee? What legal power does the Aerodrome Operator possess?"
              }
            ]
          }
        },
        "3": {
          "session": 3,
          "title": "Special Requests & Runway Safety Cases",
          "overview": {
            "intro": "Welcome to Session 3 of Technical English! In this class, we look at what happens when an airport needs to do emergency runway repairs while keeping flights landing safely. You will read an authentic EASA exemption case and learn how to understand conditional phrases like 'provided that' (only if) and 'in lieu of' (instead of). You will then give a short spoken update to airline pilots.",
            "whyItMatters": "You cannot close an international runway for weeks without causing chaos. Aviation authorities use temporary exemptions to allow safe operations under strict conditions (like clear weather and shorter landing distances). Learning how to read and explain these conditions in English ensures flight crews know exactly how to operate safely.",
            "keyTerms": [
              {
                "term": "Article 71 Exemption",
                "ipa": "/ˈɑː.tɪ.kl̩ ˌsev.ən.tiˈwʌn ɪɡˈzemp.ʃən/",
                "definition": "The formal clause in Regulation (EU) 2018/1139 granting temporary flexibility from aviation standards for urgent operational needs up to 60 days."
              },
              {
                "term": "Derogation",
                "ipa": "/ˌder.əˈɡeɪ.ʃən/",
                "definition": "An official statutory relaxation or authorized deviation from an established aerodrome design specification approved by the competent authority."
              },
              {
                "term": "Safety Assessment / Safety Case",
                "ipa": "/ˈseɪf.ti keɪs/",
                "definition": "A documented technical justification proving that an operation with non-compliant dimensions achieves an equivalent level of safety through mitigations."
              },
              {
                "term": "Equivalent Level of Safety (ELOS)",
                "ipa": "/ɪˈkwɪv.əl.ənt ˈlev.l̩ əv ˈseɪf.ti/",
                "definition": "The statutory standard proving that alternative compensatory measures provide the same high level of protection as standard compliance."
              },
              {
                "term": "Compensatory Measure",
                "ipa": "/kəmˈpen.sə.tər.i ˈmeʒ.ər/",
                "definition": "An additional operational rule—such as dry-runway limitations or enhanced fire standby—implemented to balance a temporary reduction in safety buffers."
              },
              {
                "term": "Runway End Safety Area (RESA)",
                "ipa": "/ˈrʌn.weɪ end ˈseɪf.ti ˈeə.ri.ə/",
                "definition": "An unobstructed area symmetrical about the extended runway centerline protecting landing aircraft from overrun and undershoot hazards."
              },
              {
                "term": "Declared Distances (TORA / LDA)",
                "ipa": "/dɪˈkleəd ˈdɪs.təns.ɪz/",
                "definition": "The certified published runway lengths for flight planning: Take-Off Run Available (TORA) and Landing Distance Available (LDA)."
              },
              {
                "term": "AIP Supplement (SUP)",
                "ipa": "/ˌeɪ.aɪˈpiː ˈsʌp.lɪ.mənt/",
                "definition": "A temporary published operational document issued at least 28 days in advance detailing major aerodrome works, revised distances, and chart modifications."
              },
              {
                "term": "Condition Linker (Provided that)",
                "ipa": "/prəˈvaɪ.dɪd ðæt/",
                "definition": "A formal connecting phrase meaning 'on the strict condition that', establishing an essential prerequisite for an operational permission."
              },
              {
                "term": "Runway Safety Team (RST)",
                "ipa": "/ˈrʌn.weɪ ˈseɪf.ti tiːm/",
                "definition": "A multidisciplinary advisory group uniting aerodrome operators, air traffic controllers, pilots, and technical teams to prevent runway excursions."
              }
            ],
            "speakingTask": {
              "title": "Authentic EASA Task • Runway Safety Case & Operational Exemption",
              "instructions": "Working in pairs or trios, open the authentic EASA Exemption File (EASA/ADR-EXEMP/2024-009) below. Each group reviews one operational dimension of the Runway 26 culvert rehabilitation, analyzes the practical constraints, and delivers a concise 2-minute spoken briefing explaining their safety decisions using today's technical vocabulary.",
              "document": {
                "title": "EASA Exemption File & Safety Case: Runway 26 Culvert Rehabilitation",
                "subtitle": "Regulation (EU) 2018/1139 Article 71 Synthesis • Displaced Threshold & Reduced RESA",
                "filename": "GSEA_S3_M1_S3_Lesson_Worksheet.pdf",
                "path": "docs/GSEA_S3_M1_S3_Lesson_Worksheet.pdf",
                "moodleNote": "Also available in your ENAC Moodle course space under Regulatory Documentation"
              },
              "requirements": [
                "Use at least 4 of today's 10 technical terms from the list above.",
                "Cite specific operational measures from Section 4 and Section 6 of the EASA Exemption File.",
                "Ensure both partners actively speak and explain practical solutions without reading verbatim."
              ],
              "statements": {
                "group1": "Group 1 Statement (Physical Geometry & Declared Distances): How does displacing Threshold 26 forward by 180m alter the declared distances (TORA, TODA, ASDA, LDA), and how does a 55m temporary RESA with strict speed and weather limits guarantee overrun protection?",
                "group2": "Group 2 Statement (Compensatory Measures & ELOS): Why are dry-runway limitations, a 15-knot crosswind cap, and dedicated RFFS rapid intervention standby essential to achieve an Equivalent Level of Safety under Article 71?",
                "group3": "Group 3 Statement (Airline Briefing & Linguistic Connectors): Deliver a 2-minute verbal briefing to airline flight operations managers using conditional connecting words ('provided that', 'subject to', 'in lieu of') to reassure them that modified operations are safe."
              },
              "usefulPhrases": [
                "Under Article 71 of Regulation (EU) 2018/1139, our airport is implementing a temporary exemption for...",
                "To protect the excavation site, Threshold 26 is displaced by 180 metres in order to guarantee full stopping distance...",
                "Operations are strictly authorized provided that the runway surface condition remains completely dry...",
                "A temporary 55-metre RESA has been established in lieu of the standard 90-metre required buffer...",
                "We have issued AIP SUP 014/24 and trigger NOTAMs in order to ensure seamless flight planning for your dispatchers..."
              ]
            },
            "document": {
              "title": "EASA Exemption File & Safety Case: Runway 26 Culvert Rehabilitation",
              "subtitle": "Regulation (EU) 2018/1139 Article 71 Synthesis • Displaced Threshold & Reduced RESA",
              "filename": "GSEA_S3_M1_S3_Lesson_Worksheet.pdf",
              "path": "docs/GSEA_S3_M1_S3_Lesson_Worksheet.pdf",
              "moodleNote": "Also available in your ENAC Moodle course space under Regulatory Documentation"
            }
          },
          "objectives": {
            "title": "Session 3 Objectives — The Language of Obligation & Aeronautical Picture Investigation",
            "summary": "By the end of this session, GSEA students will be able to distinguish the legal force of modal verbs (shall, should, may) inside EASA regulations, separate a direct legal violation from an unapproved AMC deviation, conduct compliance audit checks in Part-ATCO and ATM/ANS, and deliver a structured 5-step spoken description of four aeronautical pictures backed by verified EASA rules.",
            "items": [
              {
                "num": 1,
                "title": "Decode Modal Legal Force (Shall / Should / May)",
                "description": "Use the Traffic-Signal framework to separate Hard Law (shall), Soft Law AMC recipes (should requiring AltMoC to deviate), and discretionary options (may).",
                "part": "Hour 1 • 1A–1B"
              },
              {
                "num": 2,
                "title": "\"Legal or Illegal?\" Courtroom Roleplay",
                "description": "Search Part-ATCO (Reg. 2015/340) live to classify four workplace shortcuts and defend or prosecute them in plain spoken English without reading from the screen.",
                "part": "Hour 1 • 1C"
              },
              {
                "num": 3,
                "title": "DSAC Safety Audit Cards",
                "description": "Investigate 4 realistic audit scenarios (STDI medicals, assessor endorsement, night-shift fatigue, ELP lapse) and deliver spoken audit justifications citing exact clauses.",
                "part": "Hour 1 • 1D"
              },
              {
                "num": 4,
                "title": "Aeronautical Picture Description & EASA Proof",
                "description": "Describe 4 operational photographs and non-routine incident illustrations using the 5-Step Framework and prove the governing shall / should / may rule in live PDFs.",
                "part": "Hour 2 • 2A–2B"
              }
            ]
          },
          "lessonPlan": {
            "title": "Session 3 Lesson Plan — Language of Obligation & Aeronautical Picture Investigation",
            "summary": "A 2-hour practical class. Hour 1 masters shall / should / may legal force through Part-ATCO courtroom debates and 4 DSAC Audit Cards. Hour 2 trains the Module 2 MTF Picture Exercise across 4 operational scenes linked to EASA rules.",
            "items": [
              {
                "part": "Hour 1 • 1A–1B",
                "title": "Traffic-Signal Modal Distinction & Part-ATCO Walkthrough",
                "description": "Contrast ATCO.MED.A.005 (shall) with AMC1 ATCO.MED.A.020 (should) in the live Part-ATCO PDF."
              },
              {
                "part": "Hour 1 • 1C",
                "title": "\"Legal or Illegal?\" PDF Raid & Courtroom Debate",
                "description": "Verify 4 workplace shortcuts in Part-ATCO (ATCO.MED.A.030, ATCO.B.030, ATCO.C.045, ATCO.AR.A.005) and argue Defense vs. Prosecutor roles."
              },
              {
                "part": "Hour 1 • 1D",
                "title": "4 DSAC Audit Cards & Oral Justifications",
                "description": "Search target clauses in Part-ATCO and ATM/ANS (ATS.OR.315, ATM/ANS.OR.A.015) and deliver spoken DSAC audit verdicts."
              },
              {
                "part": "Hour 2 • 2A–2B",
                "title": "5-Step Picture Description & EASA Rule Search",
                "description": "Describe 4 operational pictures (Security Checkpoint, Apron Turnaround, Cabin Medical, Cockpit Smoke) and cite the governing EASA / EU rule."
              }
            ]
          },
          "lessonContent": {
            "hero": {
              "title": "The Language of Obligation & Aeronautical Picture Investigation",
              "subtitle": "Shall, Should & May in Part-ATCO / ATM/ANS + 4 Operational Picture Investigations",
              "image": "images/s3_m1_session3_derogation.jpg",
              "targetLevel": "CEFR B1–B2",
              "roleContext": "GSEA Student Training • Aerodrome Safety & Works Planning",
              "duration": "120 Minutes"
            },
            "openingSession": {
              "title": "Activity 1: Warm-up: Keeping Airports Open During Repairs",
              "summary": "Explore how airports manage urgent runway construction without shutting down completely.",
              "modeBadges": [
                "Pairs (2 students)",
                "Spoken Brainstorm"
              ],
              "instructions": [
                "In pairs, brainstorm what an airport does when its only runway has damaged drainage pipes.",
                "Discuss the 4 Entry Check questions below.",
                "Click 'Reveal Answer' to verify your understanding."
              ],
              "deliverable": "Shared list of 3 runway repair challenges and completed 4-question check.",
              "teacherNotes": "Real airports cannot simply shut down for 6 weeks when runway pipes break. They need flexible solutions (called exemptions or derogations) that maintain 100% safety through compensatory rules.",
              "newsPrompts": [
                {
                  "id": 1,
                  "question": "What happens if an airport closes its main runway for a month? What is the impact on airlines and passengers?",
                  "exampleAnswers": [
                    "Airlines would have to cancel or divert hundreds of flights, costing millions of euros in lost revenue and leaving thousands of passengers stranded.",
                    "It would also overwhelm regional diversion airports that might not have enough gates or ground equipment to handle the extra traffic."
                  ],
                  "part": "Part 1"
                },
                {
                  "id": 2,
                  "question": "Why is the grass area at the end of a runway (RESA) so important for landing planes?",
                  "exampleAnswers": [
                    "If an aircraft touches down too late or suffers a braking problem on a wet runway, the RESA acts as a safety buffer to stop the plane before it crashes into roads or ditches.",
                    "It gives pilots and emergency crews valuable extra distance and time to prevent an overrun accident."
                  ],
                  "part": "Part 2"
                },
                {
                  "id": 3,
                  "question": "How can an airport prove that an unusual plan is just as safe as following standard rules?",
                  "exampleAnswers": [
                    "By adding strict compensatory safety rules—such as moving the landing line forward, banning landings in rain, and stationing a fire engine right next to the runway.",
                    "They also consult airline chief pilots in advance and publish NOTAMs so every pilot knows exactly what to expect before takeoff."
                  ],
                  "part": "Part 3"
                }
              ],
              "diagnostic": {
                "title": "Runway Works & Exemptions Entry Check",
                "instructions": "Discuss each question with your partner, then click to reveal the answer.",
                "questions": [
                  {
                    "id": 1,
                    "q": "What does RESA stand for, and what is its purpose?",
                    "answer": "Runway End Safety Area: a cleared, level grass or paved safety buffer beyond the runway designed to stop an aeroplane that overruns or undershoots.",
                    "part": "Part 1"
                  },
                  {
                    "id": 2,
                    "q": "What is a 'Displaced Threshold'?",
                    "answer": "A landing line moved down the runway away from the physical end, used during construction or to clear obstacles on approach.",
                    "part": "Part 2"
                  },
                  {
                    "id": 3,
                    "q": "In European law, what is an 'Article 71 Exemption'?",
                    "answer": "A legal clause allowing civil aviation authorities to grant temporary flexibility (up to 8 months) for urgent operational needs, provided equivalent safety is proven.",
                    "part": "Part 3"
                  },
                  {
                    "id": 4,
                    "q": "What is an 'Airline Flight Operations Committee'?",
                    "answer": "A regular operational meeting where airport managers brief airline chief pilots and flight dispatchers on runway changes, weather procedures, and construction.",
                    "part": "Part 4"
                  }
                ]
              }
            },
            "documentExtract": {
              "title": "Activity 2: Reading the Runway Work Request",
              "summary": "Scan an authentic temporary exemption file for Runway 26 drainage culvert repairs.",
              "modeBadges": [
                "Pairs or Small Groups",
                "Document Scanning"
              ],
              "instructions": [
                "Read the simulated Exemption File EASA/ADR-EXEMP/2024-009 below.",
                "Carefully note the 4 Mandatory Safety Rules protecting landing aircraft.",
                "Work with your partner to answer the 4 comprehension questions.",
                "Click 'Reveal Answer' to check your answers."
              ],
              "deliverable": "Completed comprehension answers identifying the 4 compensatory safety rules.",
              "teacherNotes": "Help students recognize the logical structure of an exemption file: 1) What is the problem? 2) Why is standard compliance impossible? 3) What extra safety steps are put in place? This forms the basis of their spoken briefing in Activity 4.",
              "docRef": "European Civil Aviation Authority • Exemption File EASA/ADR-EXEMP/2024-009",
              "docText": "[EUROPEAN UNION CIVIL AVIATION REGULATORY FRAMEWORK — OPERATIONAL EXEMPTION FILE]\nFile Reference: EASA/ADR-EXEMP/2024-009 • Date: 12 September 2024\nLegal Basis: Regulation (EU) 2018/1139, Article 71 (Urgent Operational Needs & Exceptional Circumstances)\nApplicant: Aerodrome Operations Authority — Toulouse-Blagnac Aerodrome (LFBO)\nSubject: Temporary 45-day Exemption: Runway End Safety Area (RESA) Length Reduction on Runway 26 for Critical Drainage Works\n\n1. Operational Background & Problem Statement\n(a) Heavy rainfall during the previous winter caused significant subsoil subsidence beneath the Runway 26 overrun area, damaging underground concrete stormwater culverts. Failure to replace these culverts threatens runway sub-base structural integrity.\n(b) To allow heavy excavation machinery and concrete pouring within the strip, the available Runway End Safety Area (RESA) beyond the end of the runway strip must be temporarily reduced from the standard 90 metres required by CS-ADR-DSN.A.045 down to 55 metres for a period of 45 consecutive days (15 October to 28 November 2024).\n\n2. Mandatory Compensatory Safety Rules (Flight Protection Barriers)\nPermission for this temporary reduction is granted provided that the aerodrome operator strictly enforces the following four mandatory safety rules:\nRule 1 — Displaced Landing Threshold:\nThe landing threshold for Runway 26 shall be temporarily displaced by 180 metres down the runway. This guarantees that landing aeroplanes have full standard landing distance available (LDA) and touch down well beyond the works zone.\nRule 2 — Wet Runway Ban:\nLandings on Runway 26 shall be strictly prohibited whenever braking action is reported as degraded, or when water depth exceeds 3 millimetres (wet / contaminated runway). Under such meteorological conditions, arriving flights must divert to secondary Runway 14/32 or an alternate aerodrome.\nRule 3 — Crosswind Limitation:\nThe maximum allowable crosswind component for arriving aircraft on Runway 26 is capped at 15 knots (reduced from the standard 25 knots) to prevent directional control loss during landing rollout.\nRule 4 — Dedicated Emergency Standby:\nA dedicated Crash Fire Rescue (RFFS) major foam vehicle shall remain stationary on immediate 60-second standby at Holding Point B2 during all scheduled flight movements.\n\n3. Duration & Notification\nThis operational exemption expires automatically after 45 days. The aerodrome operator shall publish comprehensive NOTAM and AIP Supplements at least 14 days prior to commencing works.",
              "questions": [
                {
                  "id": 1,
                  "q": "Why does the airport need to reduce the runway safety area (RESA)?",
                  "answer": "Heavy rain damaged concrete stormwater drainage pipes under the overrun area, requiring 45 days of excavation and repairs.",
                  "part": "Part 1"
                },
                {
                  "id": 2,
                  "q": "How many metres is the safety area reduced by?",
                  "answer": "It is reduced from standard 90 metres down to 55 metres (a reduction of 35 metres).",
                  "part": "Part 2"
                },
                {
                  "id": 3,
                  "q": "What four safety rules protect flights while the runway work takes place?",
                  "answer": "1) 180m displaced threshold, 2) strictly no landings on wet runways, 3) crosswind capped at 15 knots, and 4) fire engine on immediate standby at Holding Point B2.",
                  "part": "Part 3"
                },
                {
                  "id": 4,
                  "q": "What must arriving flights do if the runway becomes wet during rain?",
                  "answer": "Landings on Runway 26 are strictly prohibited in wet weather; flights must land on Runway 14/32 or divert to an alternate airport.",
                  "part": "Part 4"
                }
              ]
            },
            "rulesPractice": {
              "title": "Activity 3: Connecting Words: Giving Reasons & Explaining Conditions",
              "summary": "Learn how to link ideas in English using words for conditions, causes, purposes, and replacements.",
              "modeBadges": [
                "Individual & Pairs",
                "Language Clinic"
              ],
              "instructions": [
                "Study the Connecting Words table below.",
                "Notice how phrases like 'provided that', 'due to', and 'in lieu of' make your explanations clear and professional.",
                "Complete the 5 gap-fill sentences below, then click 'Check Answer' to see the explanation."
              ],
              "deliverable": "5 accurately completed sentences using professional connecting words.",
              "teacherNotes": "In spoken briefings, connecting words are essential. They allow students to explain WHY a decision was made and WHAT CONDITIONS must be met without sounding confused.",
              "rulesTable": [
                {
                  "word": "Provided that / As long as",
                  "meaning": "On the condition that",
                  "example": "Aircraft may land provided that the runway surface is dry.",
                  "tip": "Introduces a strict safety requirement.",
                  "part": "Part 1"
                },
                {
                  "word": "Due to / Because of",
                  "meaning": "For the reason that",
                  "example": "The safety area is reduced due to urgent drainage culvert repairs.",
                  "tip": "Followed by a noun phrase explaining the cause.",
                  "part": "Part 2"
                },
                {
                  "word": "In order to",
                  "meaning": "For the purpose of",
                  "example": "We displaced the threshold by 180m in order to protect stopping distance.",
                  "tip": "Followed by an infinitive verb ('in order to protect').",
                  "part": "Part 3"
                },
                {
                  "word": "In lieu of",
                  "meaning": "In place of / Instead of",
                  "example": "We positioned temporary orange markers in lieu of standard white paint.",
                  "tip": "Useful when one safety measure replaces another.",
                  "part": "Part 4"
                },
                {
                  "word": "Unless",
                  "meaning": "Except if",
                  "example": "No heavy aircraft may land unless the crosswind is under 15 knots.",
                  "tip": "Sets a clear boundary condition.",
                  "part": "Part 5"
                }
              ],
              "drills": [
                {
                  "id": 1,
                  "sentence": "Aircraft may land on Runway 26 _______ the runway surface is completely dry.",
                  "options": [
                    "provided that",
                    "in lieu of",
                    "due to"
                  ],
                  "correct": "provided that",
                  "rationale": "'Provided that' introduces the mandatory safety condition (dry runway).",
                  "part": "Part 1"
                },
                {
                  "id": 2,
                  "sentence": "The available safety area was temporarily reduced _______ urgent culvert reconstruction.",
                  "options": [
                    "due to",
                    "in order to",
                    "unless"
                  ],
                  "correct": "due to",
                  "rationale": "'Due to' is followed by the noun phrase 'urgent culvert reconstruction', explaining the cause.",
                  "part": "Part 2"
                },
                {
                  "id": 3,
                  "sentence": "The threshold was displaced by 180 metres _______ give pilots full stopping distance.",
                  "options": [
                    "in order to",
                    "provided that",
                    "in lieu of"
                  ],
                  "correct": "in order to",
                  "rationale": "'In order to' expresses the purpose and is followed by the base verb 'give'.",
                  "part": "Part 3"
                },
                {
                  "id": 4,
                  "sentence": "High-intensity flashing guard lights were installed _______ standard painted markings.",
                  "options": [
                    "in lieu of",
                    "unless",
                    "due to"
                  ],
                  "correct": "in lieu of",
                  "rationale": "'In lieu of' means 'instead of' or 'replacing'.",
                  "part": "Part 4"
                },
                {
                  "id": 5,
                  "sentence": "Approaching aircraft must divert to Runway 14/32 _______ the crosswind component is 15 knots or less.",
                  "options": [
                    "unless",
                    "in order to",
                    "because of"
                  ],
                  "correct": "unless",
                  "rationale": "'Unless' means 'except if the crosswind is 15 knots or less'.",
                  "part": "Part 5"
                }
              ]
            },
            "spokenActivity": {
              "title": "Activity 4: Spoken Briefing: Explaining the Plan to Airline Pilots",
              "summary": "Deliver a clear, reassuring 3-minute operational briefing to airline representatives.",
              "modeBadges": [
                "Pairs / Small Groups",
                "Spoken Presentation"
              ],
              "instructions": [
                "Work in pairs or groups of 3: Speaker 1 (GSEA Operations Officer), Speaker 2 (Airline Flight Ops Manager), Speaker 3 (Observer / Chief Pilot).",
                "You have 6 minutes to prepare your 3-minute spoken briefing using the 4-part structure.",
                "Deliver your briefing aloud. The airline manager asks 2 realistic questions about weather delays or diversions.",
                "Switch roles so everyone practices delivering the spoken briefing."
              ],
              "deliverable": "3-minute spoken briefing delivered with confident explanation of all 4 safety rules.",
              "teacherNotes": "This activity builds presentation confidence. Remind students: don't read word-for-word from notes! Speak directly, make eye contact, and use signpost phrases like 'Today I will explain...', 'First...', 'In conclusion...'.",
              "scenario": "You are the GSEA Aerodrome Operations Officer briefing the Airline Flight Operations Committee two weeks before the Runway 26 culvert repairs begin. The airline managers are worried about flight delays, diversions, and passenger disruption.",
              "roles": [
                {
                  "title": "Role A: GSEA Operations Officer (Presenter)",
                  "badge": "Spoken Briefing",
                  "bullets": [
                    "Welcome the airline representatives and state the purpose of the briefing.",
                    "Explain why the work is essential (damaged underground drainage culverts).",
                    "Present the 4 safety rules clearly: displaced threshold, wet ban, crosswind cap, fire engine standby.",
                    "Reassure airlines that flight safety is 100% protected."
                  ],
                  "part": "Part 1"
                },
                {
                  "title": "Role B: Airline Flight Ops Manager",
                  "badge": "Challenging Q&A",
                  "bullets": [
                    "Listen to the briefing and take notes on potential flight impacts.",
                    "Ask: 'What happens if sudden rain begins while our Airbus A320 is on final approach?'",
                    "Ask: 'Why is the crosswind limit reduced to 15 knots, and will this cause many diversions?'"
                  ],
                  "part": "Part 2"
                },
                {
                  "title": "Role C: Observer / Peer Coach",
                  "badge": "Feedback",
                  "bullets": [
                    "Check the briefing pace (ensure the explanation is clear and unhurried).",
                    "Check: Did the speaker explain all 4 safety rules clearly?",
                    "Check: Did the speaker use connecting words (provided that, due to, in order to)?",
                    "Give 2 positive points and 1 helpful suggestion."
                  ],
                  "part": "Part 3"
                }
              ],
              "usefulPhrases": [
                "Good morning everyone. Today I will brief you on the upcoming Runway 26 works...",
                "The repairs are necessary due to damaged stormwater drainage culverts.",
                "To ensure that all flights remain completely safe, we have put in place 4 mandatory safety rules.",
                "First, the threshold has been displaced by 180 metres in order to give aircraft full landing distance.",
                "Second, landings are strictly prohibited when the runway is wet; flights will divert to Runway 14/32.",
                "Third, crosswinds are capped at 15 knots, and fourth, a dedicated fire truck is on 60-second standby.",
                "Are there any questions regarding our operational plan?"
              ],
              "peerChecklist": [
                {
                  "id": 1,
                  "label": "Did Student A explain the 4 safety rules clearly (displaced threshold 180m, dry runway only, 15 kt crosswind, RFFS standby)?"
                },
                {
                  "id": 2,
                  "label": "Did both speakers use condition words correctly (provided that, due to, in lieu of, unless, in order to)?"
                },
                {
                  "id": 3,
                  "label": "Was the spoken briefing concise, reassuring, and delivered within the 3-minute limit?"
                },
                {
                  "id": 4,
                  "label": "Did Student A answer the airline pilot's safety questions with confidence and calm authority?"
                }
              ]
            },
            "safetyCheck": {
              "title": "Activity 5: Safety Check: Is it Safe to Land?",
              "summary": "Complete the decision check table evaluating the reduced safety area and safety rules.",
              "modeBadges": [
                "Whole Class / Pairs",
                "Safety Evaluation"
              ],
              "instructions": [
                "Review the 4 questions in the Safety Check table below.",
                "Check that you can explain each answer clearly in your own words.",
                "Agree on the final operational decision."
              ],
              "deliverable": "Completed Safety Check table verified by all students.",
              "teacherNotes": "Emphasize the concept of 'Compensatory Safety Steps' in plain English: when one standard margin is temporarily reduced, we add other safety rules so total safety never drops.",
              "rows": [
                {
                  "question": "1. What is the problem?",
                  "answer": "The Runway End Safety Area (RESA) on Runway 26 is reduced from 90m to 55m for 45 days during drainage works.",
                  "part": "Part 1"
                },
                {
                  "question": "2. What could happen?",
                  "answer": "If an aircraft lands too long or suffers a braking problem, it could overrun the runway into the excavation ditch.",
                  "part": "Part 2"
                },
                {
                  "question": "3. Why is it safe anyway?",
                  "answer": "Four strict safety rules protect flights:<br>1) 180m displaced threshold gives full stopping distance.<br>2) Landings banned on wet runways.<br>3) Crosswind limit capped at 15 knots.<br>4) Fire rescue engine on 60-second standby at Holding Point B2.",
                  "part": "Part 3"
                },
                {
                  "question": "4. Our Decision",
                  "answer": "APPROVED: The 4 safety rules protect flights; temporary permission is granted for 45 days.",
                  "part": "Part 4"
                }
              ]
            }
          },
          "revision": {
            "title": "Session 3 Vocabulary • Operational Exemptions & Runway Safety Cases",
            "summary": "Master the 30 essential regulatory terms, declared distance formulas, compensatory measures, and connecting linkers from Regulation (EU) 2018/1139 Article 71 and Point ADR.OR.B.040.",
            "terms": [
              {
                "num": "01",
                "term": "Article 71 Exemption",
                "definition": "The formal clause in Regulation (EU) 2018/1139 permitting temporary flexibility from standard technical requirements for urgent operational needs up to 60 days.",
                "part": "Part 1"
              },
              {
                "num": "02",
                "term": "Derogation",
                "definition": "An official statutory relaxation or authorized deviation from an established aerodrome design specification approved by the competent authority.",
                "part": "Part 2"
              },
              {
                "num": "03",
                "term": "Safety Assessment / Safety Case",
                "definition": "A documented technical justification proving that an operation with non-compliant dimensions achieves an equivalent level of safety through mitigations.",
                "part": "Part 3"
              },
              {
                "num": "04",
                "term": "Equivalent Level of Safety (ELOS)",
                "definition": "The statutory standard proving that alternative compensatory measures provide the same high level of protection as standard compliance.",
                "part": "Part 4"
              },
              {
                "num": "05",
                "term": "Compensatory Measure",
                "definition": "An additional operational rule—such as dry-runway limitations or enhanced fire standby—implemented to balance a temporary reduction in safety buffers.",
                "part": "Part 5"
              },
              {
                "num": "06",
                "term": "Aeronautical Study",
                "definition": "A formal engineering analysis evaluating the flight safety impact of non-standard aerodrome physical conditions on aircraft performance.",
                "part": "Part 6"
              },
              {
                "num": "07",
                "term": "Runway End Safety Area (RESA)",
                "definition": "An unobstructed area symmetrical about the extended runway centerline protecting landing aircraft from overrun and undershoot hazards.",
                "part": "Part 7"
              },
              {
                "num": "08",
                "term": "Displaced Threshold",
                "definition": "A runway threshold located at a point other than the physical extremity of the pavement, permanently or temporarily shortening landing distance.",
                "part": "Part 8"
              },
              {
                "num": "09",
                "term": "Declared Distances",
                "definition": "The four certified operational distances published for a runway: TORA, TODA, ASDA, and LDA, used by airlines for aircraft performance calculations.",
                "part": "Part 9"
              },
              {
                "num": "10",
                "term": "TORA (Take-Off Run Available)",
                "definition": "The length of runway declared available and suitable for the ground run of an aircraft taking off.",
                "part": "Part 10"
              },
              {
                "num": "11",
                "term": "ASDA (Accelerate-Stop Distance Available)",
                "definition": "The length of the take-off run available plus the length of any stopway declared available for an abandoned take-off.",
                "part": "Part 11"
              },
              {
                "num": "12",
                "term": "LDA (Landing Distance Available)",
                "definition": "The length of runway declared available and suitable for the ground run of an aircraft landing.",
                "part": "Part 12"
              },
              {
                "num": "13",
                "term": "Overrun",
                "definition": "An operational event where an aircraft fails to stop before the end of the declared runway surface during landing or rejected take-off.",
                "part": "Part 13"
              },
              {
                "num": "14",
                "term": "Undershoot",
                "definition": "An operational event where an arriving aircraft touches down short of the declared landing threshold.",
                "part": "Part 14"
              },
              {
                "num": "15",
                "term": "Contaminated Runway",
                "definition": "A runway where more than 25% of the surface area is covered by standing water, slush, or ice, significantly degrading braking friction.",
                "part": "Part 15"
              },
              {
                "num": "16",
                "term": "Braking Action Friction",
                "definition": "The measured or reported friction coefficient available between aircraft tyres and the pavement to decelerate safely.",
                "part": "Part 16"
              },
              {
                "num": "17",
                "term": "Crosswind Component",
                "definition": "The vector component of wind blowing perpendicular to the runway centerline, challenging directional control during landing rollout.",
                "part": "Part 17"
              },
              {
                "num": "18",
                "term": "Temporary Operational Restriction",
                "definition": "A short-term mandatory limitation placed on flight weights, weather minima, or aircraft types during aerodrome maintenance.",
                "part": "Part 18"
              },
              {
                "num": "19",
                "term": "RFFS (Rescue and Fire Fighting Services)",
                "definition": "The specialized aerodrome emergency service categorized by response times, water/foam discharge capacity, and vehicle fleets.",
                "part": "Part 19"
              },
              {
                "num": "20",
                "term": "Standby Status",
                "definition": "The positioning of emergency rescue vehicles at intermediate holding points to ensure rapid response times under 60 seconds.",
                "part": "Part 20"
              },
              {
                "num": "21",
                "term": "Holding Point",
                "definition": "A marked and lit position on a taxiway where aircraft and vehicles hold until explicitly cleared onto the active runway by ATC.",
                "part": "Part 21"
              },
              {
                "num": "22",
                "term": "Inter-Service Consultation",
                "definition": "Formal coordination between aerodrome safety managers, air traffic controllers, and airline flight operations before altering procedures.",
                "part": "Part 22"
              },
              {
                "num": "23",
                "term": "Runway Safety Team (RST)",
                "definition": "A multidisciplinary advisory committee uniting airport operators, controllers, pilots, and technical teams to prevent runway excursions.",
                "part": "Part 23"
              },
              {
                "num": "24",
                "term": "Flight Operations Briefing",
                "definition": "A concise operational briefing delivered to airline flight dispatchers detailing altered declared distances and worksite precautions.",
                "part": "Part 24"
              },
              {
                "num": "25",
                "term": "AIP Supplement (SUP)",
                "definition": "A temporary published operational circular issued 28 days in advance detailing major aerodrome works, revised distances, and chart changes.",
                "part": "Part 25"
              },
              {
                "num": "26",
                "term": "NOTAM Trigger",
                "definition": "An operational condition or threshold change that legally mandates the immediate transmission of a Notice to Airmen via AFTN.",
                "part": "Part 26"
              },
              {
                "num": "27",
                "term": "Condition Linker (Provided that)",
                "definition": "A formal connecting phrase meaning 'on the strict condition that', introducing an essential prerequisite for a regulatory permission.",
                "part": "Part 27"
              },
              {
                "num": "28",
                "term": "Condition Linker (Subject to)",
                "definition": "A formal connecting phrase subordinating an operational permission to continuous regulatory verification or external approval.",
                "part": "Part 28"
              },
              {
                "num": "29",
                "term": "Substitution Linker (In lieu of)",
                "definition": "A formal connecting phrase meaning 'in place of' or 'substituting for', identifying an approved alternative compliance measure.",
                "part": "Part 29"
              },
              {
                "num": "30",
                "term": "Concession Linker (Notwithstanding)",
                "definition": "A formal legal connector meaning 'despite' or 'without being restricted by', authorizing an exceptional action despite a general rule.",
                "part": "Part 30"
              }
            ]
          },
          "materials": {
            "quizTitle": "Airside Scenario Quiz • Operational Exemptions & Safety Cases",
            "quiz": [
              {
                "question": "Under Basic Regulation (EU) 2018/1139 Article 71, what is the maximum duration an aerodrome operator may benefit from an urgent operational exemption without formal Commission review?",
                "options": [
                  "14 calendar days",
                  "Two months (60 calendar days)",
                  "Six months",
                  "One full calendar year"
                ],
                "correct": 1,
                "explanation": "Article 71(1) stipulates that Member States and aerodrome operators may grant temporary exemptions for urgent unforeseen operational needs up to a statutory ceiling of two months (60 calendar days)."
              },
              {
                "question": "When Runway 26 has its landing threshold displaced forward by 320 metres, which declared distance is directly reduced for arriving aircraft?",
                "options": [
                  "TORA (Take-Off Run Available)",
                  "TODA (Take-Off Distance Available)",
                  "LDA (Landing Distance Available)",
                  "ASDA on the opposite runway"
                ],
                "correct": 2,
                "explanation": "Displacing the landing threshold forward reduces the Landing Distance Available (LDA) for Runway 26 by exactly 320m, because aircraft cannot land short of the displaced threshold."
              },
              {
                "question": "What is the primary operational function of an Equivalent Level of Safety (ELOS) assessment in a runway safety case?",
                "options": [
                  "To eliminate all aircraft landing weight restrictions",
                  "To demonstrate that alternative compensatory measures provide the same high level of safety as standard CS-ADR-DSN compliance",
                  "To bypass National Competent Authority safety audits",
                  "To authorize operations without publishing a NOTAM"
                ],
                "correct": 1,
                "explanation": "An ELOS assessment proves scientifically that mandated compensatory measures (e.g. dry runway limits, PAPI realignment, RFFS standby) fully offset non-standard runway dimensions, keeping overall risk at a low, acceptable level."
              },
              {
                "question": "In formal aviation safety briefings, what is the legal meaning of the connecting phrase 'provided that'?",
                "options": [
                  "It introduces an optional recommendation that pilots may ignore",
                  "It indicates an absolute prerequisite condition without which the operational permission is immediately invalid",
                  "It expresses a past historical event",
                  "It serves as a synonym for 'notwithstanding'"
                ],
                "correct": 1,
                "explanation": "'Provided that' establishes a binding conditional requirement. If the stated condition (e.g., dry surface) is breached, the authorization to land terminates immediately."
              }
            ],
            "videos": [
              {
                "title": "Video 1: Understanding Displaced Thresholds: Runway Safety Explained",
                "channel": "Aeroscope Aviation",
                "duration": "6 mins",
                "videoId": "nHTSrBWieq0",
                "watchUrl": "https://www.youtube.com/watch?v=nHTSrBWieq0",
                "embedUrl": "https://www.youtube-nocookie.com/embed/nHTSrBWieq0",
                "caption": "Clear visual guide to temporary and permanent displaced thresholds, Landing Distance Available (LDA), and Take-Off Run Available (TORA).",
                "part": "Part 1"
              },
              {
                "title": "Video 2: Runway End Safety Area (RESA) — ICAO Annex 14",
                "channel": "The World of ATC",
                "duration": "5 mins",
                "videoId": "kPBi2a262eo",
                "watchUrl": "https://www.youtube.com/watch?v=kPBi2a262eo",
                "embedUrl": "https://www.youtube-nocookie.com/embed/kPBi2a262eo",
                "caption": "Technical explanation of Runway End Safety Area (RESA) dimensions, overrun protection, and compensatory safety margins.",
                "part": "Part 2"
              },
              {
                "title": "Video 3: Airfield Runway Lighting & Night Maintenance",
                "channel": "Airfield Electric",
                "duration": "4 mins",
                "videoId": "LPZ63tRi4wQ",
                "watchUrl": "https://www.youtube.com/watch?v=LPZ63tRi4wQ",
                "embedUrl": "https://www.youtube-nocookie.com/embed/LPZ63tRi4wQ",
                "caption": "On-site look at runway pavement lighting maintenance and how airports carry out essential works while keeping runways operational.",
                "part": "Part 3"
              }
            ],
            "articles": [
              {
                "topic": "Operational Flexibility",
                "sourceTag": "Regulation (EU) 2018/1139 • Article 71",
                "heading": "The Engineering of Article 71: How European Airports Secure Urgent Operational Exemptions",
                "title": "The Engineering of Article 71: How European Airports Secure Urgent Operational Exemptions",
                "snippet": "An in-depth analysis of the legal mechanisms, safety cases, and EASA notification timelines required to obtain temporary exemptions under Regulation (EU) 2018/1139.",
                "summary": "An in-depth analysis of the legal mechanisms, safety cases, and EASA notification timelines required to obtain temporary exemptions under Regulation (EU) 2018/1139.",
                "readTime": "Estimated read: 5 mins",
                "url": "https://www.easa.europa.eu/en/document-library/regulations",
                "content": [
                  "Article 71(1) of the Basic Regulation is European civil aviation's primary statutory safety valve for unforeseen operational crises. When subterranean sinkholes, culvert collapses, or severe frost heave compromise an active runway, aerodromes cannot wait six months for standard regulatory amendments.",
                  "By compiling an urgent safety case detailing exact hazard mitigations, certified declared distance recalculations, and daily audit regimes, airports obtain up to 60 calendar days of temporary statutory relief while repairs proceed.",
                  "The statutory burden of proof rests entirely on the aerodrome operator: they must demonstrate that the proposed temporary dimensions achieve an Equivalent Level of Safety (ELOS). This requires mathematical risk modeling of landing rollouts, obstacle clearance surfaces, and fire-rescue response times.",
                  "Once approved by the National Competent Authority (such as the French DSAC), formal notification must be delivered to EASA and the European Commission, ensuring transparent regulatory oversight across the European aviation network."
                ],
                "takeaways": [
                  "Article 71 provides up to 60 days of temporary statutory relief for urgent aerodrome operational emergencies.",
                  "The aerodrome operator must prove an Equivalent Level of Safety (ELOS) through compensatory risk mitigations.",
                  "National authorities must formally notify EASA and the European Commission of granted exemptions."
                ],
                "vocab": [
                  "Article 71 Exemption",
                  "Equivalent Level of Safety (ELOS)",
                  "National Competent Authority",
                  "Compensatory Mitigation"
                ]
              },
              {
                "topic": "Runway Safety Buffers",
                "sourceTag": "CS-ADR-DSN.B.200 • Aerodrome Design",
                "heading": "Overrun Dynamics & RESA Compromises: Mitigating Risk with Engineered Arresting Systems",
                "title": "Overrun Dynamics & RESA Compromises: Mitigating Risk with Engineered Arresting Systems",
                "snippet": "How aerodrome operators balance shortened Runway End Safety Areas with dry-runway rules, crosswind caps, and arresting technologies during major works.",
                "summary": "How aerodrome operators balance shortened Runway End Safety Areas with dry-runway rules, crosswind caps, and arresting technologies during major works.",
                "readTime": "Estimated read: 4 mins",
                "url": "https://skybrary.aero/articles/runway-end-safety-area-resa",
                "content": [
                  "Standard EASA Certification Specifications recommend a 240-meter Runway End Safety Area (RESA) beyond the runway strip end to safely arrest overrunning jets.",
                  "When culvert excavation or resurfacing works force a temporary reduction to 120 meters, compensatory measures must eliminate the root causes of landing overruns. By mandating that flights only land on dry pavement, capping allowable crosswinds at 15 knots, and moving the PAPI aim point, the probability of an aircraft reaching the safety buffer drops dramatically.",
                  "In constrained physical environments where standard RESA length cannot be provided, operators increasingly install Engineered Material Arresting Systems (EMAS). These cellular concrete blocks crush reliably under aircraft landing gear, safely decelerating a 100-ton airliner from 70 knots to a complete halt within 90 meters.",
                  "Combining physical arresting systems with strict meteorological limits guarantees that passengers and airframes remain fully protected even when standard safety buffers are temporarily curtailed."
                ],
                "takeaways": [
                  "Standard EASA design recommends 240m RESA buffers to safely absorb landing overruns and undershoots.",
                  "Temporary RESA reductions mandate strict compensatory mitigations: dry pavement only and 15-knot crosswind caps.",
                  "Engineered Material Arresting Systems (EMAS) crush predictably to stop overrunning jets in compact spaces."
                ],
                "vocab": [
                  "Runway End Safety Area (RESA)",
                  "Compensatory Operating Rules",
                  "Engineered Material Arresting System (EMAS)",
                  "Overrun Deceleration"
                ]
              }
            ],
            "grammar": {
              "title": "Conditional Modals for Exemptions (Article 71)",
              "badge": "CEFR B1–B2 Focus",
              "patternTitle": "The Conditional Regulatory Pattern",
              "formula": "Main Safety Rule + CONNECTING WORD (Provided that / Subject to / In lieu of) + Condition Clause",
              "rulesTitle": "How to Use Each Connecting Word in Aviation Operations",
              "rules": [
                "<strong>PROVIDED THAT (Essential Condition):</strong> Means 'on the strict condition that'. Used when a permission depends 100% on a specific safety rule being satisfied.",
                "<strong>SUBJECT TO (Regulatory Oversight):</strong> Means 'dependent on formal approval or continuous monitoring'. Subordinates an action to ongoing supervision.",
                "<strong>IN LIEU OF (Substitution):</strong> Means 'in place of' or 'instead of'. Used when an approved alternative measure replaces a standard specification.",
                "<strong>NOTWITHSTANDING (Exceptional Override):</strong> Means 'in spite of' or 'despite'. Authorizes an exceptional action despite a general restriction."
              ],
              "trap": "<strong>⚠️ Spoken English Pitfall:</strong> French speakers frequently confuse 'provided that' with 'in case of' (<em>'en cas de'</em>). In aviation briefings, 'in case of' introduces an emergency contingency (<em>'in case of fire, evacuate'</em>), whereas 'provided that' introduces a mandatory condition for permission (<em>'landings are permitted provided that the runway is dry'</em>). Never mix them up!",
              "examplesTitle": "Authentic EASA Part-ADR.OPS Operational Examples",
              "examples": [
                "An aerodrome may apply for an Article 71 exemption only if equivalent safety is maintained.",
                "If RESA is reduced, flight crews must receive recalculated declared distances via NOTAM."
              ],
              "rule": "Use may / could / must to explain temporary operational exemptions and mandatory risk mitigations."
            },
            "resources": [
              {
                "tag": "EASA Official",
                "name": "EASA Aerodrome Regulations & Standards",
                "desc": "Consolidated European rules for aerodrome certification, safety oversight, and management systems.",
                "url": "https://www.easa.europa.eu/en/domains/aerodromes"
              },
              {
                "tag": "National Authority",
                "name": "Direction Générale de l'Aviation Civile (DGAC)",
                "desc": "French civil aviation authority oversight circulars, aerodrome safety audits, and technical directives.",
                "url": "https://www.enac.fr/en"
              },
              {
                "tag": "Safety Encyclopedia",
                "name": "SKYbrary Aviation Safety Knowledgebase",
                "desc": "International operational safety articles covering apron safety, runway incursions, and human factors.",
                "url": "https://skybrary.aero"
              },
              {
                "tag": "Eurocontrol Hub",
                "name": "Eurocontrol Airport Operations & Safety",
                "desc": "European air traffic management data, apron collision alerts, and operational safety action groups.",
                "url": "https://www.eurocontrol.int"
              },
              {
                "tag": "Investigation Board",
                "name": "Bureau d'Enquêtes et d'Analyses (BEA)",
                "desc": "Official French aviation safety investigation authority reports and safety recommendations.",
                "url": "https://www.skybrary.aero/organisations/bureau-denquetes-et-danalyses-pour-la-securite-de-laviation-civile-bea"
              },
              {
                "tag": "US FAA Standards",
                "name": "FAA Airport Safety & Standards Hub",
                "desc": "Federal aviation administration advisory circulars, pavement marking standards, and FOD control guides.",
                "url": "https://www.faa.gov/airports/airport_safety"
              }
            ],
            "portals": [
              {
                "tag": "EASA Official",
                "name": "EASA Aerodrome Regulations & Standards",
                "desc": "Consolidated European rules for aerodrome certification, safety oversight, and management systems.",
                "url": "https://www.easa.europa.eu/en/domains/aerodromes"
              },
              {
                "tag": "National Authority",
                "name": "Direction Générale de l'Aviation Civile (DGAC)",
                "desc": "French civil aviation authority oversight circulars, aerodrome safety audits, and technical directives.",
                "url": "https://www.enac.fr/en"
              },
              {
                "tag": "Safety Encyclopedia",
                "name": "SKYbrary Aviation Safety Knowledgebase",
                "desc": "International operational safety articles covering apron safety, runway incursions, and human factors.",
                "url": "https://skybrary.aero"
              },
              {
                "tag": "Eurocontrol Hub",
                "name": "Eurocontrol Airport Operations & Safety",
                "desc": "European air traffic management data, apron collision alerts, and operational safety action groups.",
                "url": "https://www.eurocontrol.int"
              },
              {
                "tag": "Investigation Board",
                "name": "Bureau d'Enquêtes et d'Analyses (BEA)",
                "desc": "Official French aviation safety investigation authority reports and safety recommendations.",
                "url": "https://www.skybrary.aero/organisations/bureau-denquetes-et-danalyses-pour-la-securite-de-laviation-civile-bea"
              },
              {
                "tag": "US FAA Standards",
                "name": "FAA Airport Safety & Standards Hub",
                "desc": "Federal aviation administration advisory circulars, pavement marking standards, and FOD control guides.",
                "url": "https://www.faa.gov/airports/airport_safety"
              }
            ],
            "tip": {
              "title": "Writing Tip • Exemption Requests",
              "content": "State the exact rule reference, operational constraint, and compensating safety measure in three short sentences."
            }
          },
          "presentation": {
            "title": "Session 3 Class Presentation • Operational Exemptions & Runway Safety Cases",
            "subtitle": "Interactive Classroom Slide Deck for Regulation (EU) 2018/1139 Article 71, ELOS & Declared Distances",
            "slides": [
              {
                "num": "01",
                "badge": "01 • Statutory Framework",
                "title": "Article 71 Exemptions • Flexibility in European Law",
                "subtitle": "Regulation (EU) 2018/1139 & Point ADR.OR.B.040 Legal Architecture",
                "takeaway": "Article 71 allows up to 60 days of temporary statutory relief for urgent operational needs, provided an Equivalent Level of Safety is proven.",
                "cards": [
                  {
                    "tag": "Statutory Jurisdiction",
                    "heading": "Article 71(1) Flexibility",
                    "text": "Empowers Member States and aerodrome operators to grant temporary exemptions from technical standards in urgent operational circumstances."
                  },
                  {
                    "tag": "Statutory Time Limit",
                    "heading": "60-Day Maximum Ceiling",
                    "text": "Exemptions cannot exceed two months (60 calendar days) without formal European Commission notification and safety review."
                  },
                  {
                    "tag": "Regulatory Duty",
                    "heading": "Point ADR.OR.B.040",
                    "text": "Mandates prior approval from the National Competent Authority (DSAC) before altering runway physical characteristics or declared distances."
                  }
                ],
                "teacherPrompt": "Ask the class: Why does European law provide Article 71 flexibility rather than forcing an airport to shut down completely when a runway defect occurs?"
              },
              {
                "num": "02",
                "badge": "02 • Safety Methodology",
                "title": "The Safety Case & Equivalent Level of Safety (ELOS)",
                "subtitle": "Proving that Alternative Mitigations Match Standard Safety Buffers",
                "takeaway": "An ELOS assessment scientifically demonstrates that operational restrictions compensate fully for reduced physical runway buffers.",
                "cards": [
                  {
                    "tag": "Core Concept",
                    "heading": "Equivalent Level of Safety (ELOS)",
                    "text": "Demonstrates that alternative operational rules provide the same level of risk protection as standard CS-ADR-DSN compliance."
                  },
                  {
                    "tag": "Risk Assessment",
                    "heading": "Hazard Identification (HIRA)",
                    "text": "Evaluates landing overrun, undershoot, and foreign object debris (FOD) probabilities under modified physical dimensions."
                  },
                  {
                    "tag": "Residual Risk",
                    "heading": "Tolerable Risk Matrix",
                    "text": "Initial high-risk ratings (e.g., 4A overrun risk) must be mitigated down to Low (1B) before operational approval is granted."
                  }
                ],
                "teacherPrompt": "Concept check: What is the difference between a Derogation (relaxation of a rule) and an ELOS (proof that safety remains 100% equivalent)?"
              },
              {
                "num": "03",
                "badge": "03 • Physical Geometry",
                "title": "Declared Distances & Threshold Displacement Geometry",
                "subtitle": "How Moving the Threshold by 320m Alters Runway Performance",
                "takeaway": "Displacing Threshold 26 forward reduces landing distance (LDA) but preserves full take-off run (TORA) on the opposite runway direction.",
                "cards": [
                  {
                    "tag": "Landing Distance",
                    "heading": "LDA Reduced to 2,680m",
                    "text": "Landing threshold displaced forward by 320m to clear the excavation zone. Aircraft must touch down beyond the worksite."
                  },
                  {
                    "tag": "Overrun Protection",
                    "heading": "Temporary 120m RESA",
                    "text": "A certified 120m by 90m Runway End Safety Area is established in lieu of the standard 240m buffer, exceeding Code 4 minimums."
                  },
                  {
                    "tag": "Opposite Direction",
                    "heading": "RWY 08 Overrun ASDA",
                    "text": "Full 3,000m TORA is available on Runway 08 for take-off, but ASDA is capped at 2,680m to protect the western excavation site."
                  }
                ],
                "teacherPrompt": "Discussion: Why can an aircraft take off over a displaced threshold, but cannot land on it? Contrast TORA and LDA."
              },
              {
                "num": "04",
                "badge": "04 • Operational Controls",
                "title": "Mandatory Compensatory Safety Measures in Action",
                "subtitle": "Strict Weather & Emergency Conditions Governing Modified Operations",
                "takeaway": "Compensatory measures are non-negotiable: dry runway only, 15-knot crosswind caps, and dedicated fire service standby.",
                "cards": [
                  {
                    "tag": "Surface Condition",
                    "heading": "Dry Runway Operation Only",
                    "text": "Nil standing water, slush, or ice. If rain reduces braking action below 'Good', commercial landings on Runway 26 are suspended."
                  },
                  {
                    "tag": "Wind Limitations",
                    "heading": "15-Knot Crosswind Cap",
                    "text": "Maximum allowable crosswind component is capped at 15 knots to prevent lateral landing deviation on the shortened pavement."
                  },
                  {
                    "tag": "Emergency Standby",
                    "heading": "RFFS Category 7 on Standby",
                    "text": "Heavy Rapid Intervention Vehicle stationed at Holding Point Bravo, maintaining emergency response times under 60 seconds."
                  }
                ],
                "teacherPrompt": "Ask students: What happens at 14:00 if a sudden heavy rainstorm wets the runway? Who makes the call to suspend operations?"
              },
              {
                "num": "05",
                "badge": "05 • Precision Language",
                "title": "Conditional Connecting Language • Words for Rules",
                "subtitle": "Mastering 'Provided that', 'Subject to', 'In lieu of' & 'Notwithstanding'",
                "takeaway": "In European aviation safety cases, connecting words establish inescapable legal prerequisites and statutory boundaries.",
                "cards": [
                  {
                    "tag": "Prerequisite Condition",
                    "heading": "Provided that",
                    "text": "Establishes a mandatory condition: 'Operations are permitted provided that the friction coefficient exceeds 0.50.'"
                  },
                  {
                    "tag": "Supervisory Condition",
                    "heading": "Subject to",
                    "text": "Subordinates an authorization to oversight: 'Approval is subject to daily joint safety audits between ATC and airport staff.'"
                  },
                  {
                    "tag": "Approved Substitution",
                    "heading": "In lieu of",
                    "text": "Replaces standard compliance: 'A 120m RESA is established in lieu of the standard 240m recommended buffer.'"
                  }
                ],
                "teacherPrompt": "Pair exercise: Have students practice constructing operational directives using 'provided that' and 'in lieu of' without looking at notes."
              },
              {
                "num": "06",
                "badge": "06 • Dissemination",
                "title": "Aeronautical Dissemination & Flight Ops Briefings",
                "subtitle": "How Operational Changes Reach Airline Dispatchers & Cockpits",
                "takeaway": "AIP Supplements and trigger NOTAMs ensure airline dispatchers calculate accurate landing performance before flight release.",
                "cards": [
                  {
                    "tag": "Advance Publication",
                    "heading": "AIP Supplement (SUP 014/24)",
                    "text": "Published 28 days in advance to update airline flight management computers (FMC) and navigation chart databases."
                  },
                  {
                    "tag": "Instant Notice",
                    "heading": "Class 1 Trigger NOTAM",
                    "text": "Promulgated globally via AFTN, detailing the 320m displaced threshold, recalculated distances, and dry-runway rules."
                  },
                  {
                    "tag": "Crew Coordination",
                    "heading": "Flight Ops Briefing Package",
                    "text": "Airline dispatchers brief flight crews on modified performance calculations, ensuring full operational awareness."
                  }
                ],
                "teacherPrompt": "Wrap-up question: An international flight is inbound from London Heathrow. Where and when does the pilot learn about the displaced threshold?"
              }
            ]
          }
        },
        "4": {
          "session": 4,
          "title": "Navigating AMC & GM for Operational Problem-Solving & Real-World Incident Case Studies",
          "overview": {
            "intro": "In Session 3, you learned how modal verbs (shall, should, may) separate Hard Law from Soft Law. In Session 4, you discover where practical operational solutions actually live inside EASA documents—and what happens in the real world when those AMC/GM procedures are ignored or poorly executed.",
            "whyItMatters": "High-level Implementing Rules (IR) are often too broad during an operational emergency. Knowing how to execute a 3-step PDF search (IR → AMC → GM) lets GSEA / TSEEAC officers extract concrete action checklists and deliver calm, lawful advice over the phone.",
            "keyTerms": [
              {
                "term": "AEP (Aerodrome Emergency Plan)",
                "ipa": "/ˌeɪ.iːˈpiː/",
                "definition": "The master airport plan coordinating RFFS, ATC, police, medical teams, and external municipal responders during an emergency."
              },
              {
                "term": "AIRAC Cycle",
                "ipa": "/ˈeɪ.ræk ˈsaɪ.kl̩/",
                "definition": "Aeronautical Information Regulation and Control; the standardized 28-day international schedule for publishing planned permanent aeronautical data changes."
              },
              {
                "term": "AltMoC",
                "ipa": "/ˈɔːlt.mɒk/",
                "definition": "Alternative Means of Compliance; an alternative way to satisfy an EU rule that requires a safety assessment and prior DSAC approval."
              },
              {
                "term": "AMC & GM",
                "ipa": "/ˌeɪ.emˈsiː ænd dʒiːˈem/",
                "definition": "Acceptable Means of Compliance (standard approved methods) and Guidance Material (practical explanations, checklists, and examples)."
              },
              {
                "term": "ANFR",
                "ipa": "/ˌeɪ.en.efˈɑːr/",
                "definition": "Agence Nationale des Fréquences; France's national radio spectrum agency responsible for locating and stopping illegal radio interference."
              },
              {
                "term": "Discrete Callsign",
                "ipa": "/dɪˈskriːt ˈkɔːl.saɪn/",
                "definition": "The full, unambiguous aircraft identification (e.g., Air France 124B) used instead of abbreviated callsigns when confusion or interference occurs."
              },
              {
                "term": "FDP / SDP",
                "ipa": "/ˌef.diːˈpiː / ˌes.diːˈpiː/",
                "definition": "Flight Data Processor / Surveillance Data Processor; core ATC computer systems that process flight plans and radar tracks."
              },
              {
                "term": "Functional System",
                "ipa": "/ˈfʌŋk.ʃən.əl ˈsɪs.təm/",
                "definition": "Any combination of equipment, software, procedures, and human operators performing an ATM/ANS or aerodrome safety function."
              },
              {
                "term": "Heterodyne / Blocked Transmission",
                "ipa": "/ˈhet.ər.ə.daɪn/",
                "definition": "Audio interference or a high-pitched squeal caused when two transmitters key up on the same VHF radio frequency at the same time."
              },
              {
                "term": "LoA (Letter of Agreement)",
                "ipa": "/ˌel.əʊˈeɪ/",
                "definition": "A formal operational agreement between two adjacent ATC units or between an airport operator and local emergency services."
              },
              {
                "term": "NOTAM",
                "ipa": "/ˈnəʊ.tæm/",
                "definition": "Notice to Airmen / Air Missions; an urgent telecommunication notice alerting pilots and ops staff to temporary or unexpected hazards and closures."
              },
              {
                "term": "Phantom Station",
                "ipa": "/ˈfæn.təm ˈsteɪ.ʃən/",
                "definition": "An unauthorized transmitter broadcasting fake or misleading ATC instructions on an aviation radio frequency."
              }
            ],
            "speakingTask": {
              "title": "Hour 1 & Hour 2 • Ops Desk Roleplay & Real-World Incident Briefings",
              "instructions": "In Hour 1, sit back-to-back in pairs to run a live Ops Desk phone call: guide a stressed Duty Tower Supervisor through the 3-step GM action checklist without reading legal text verbatim. In Hour 2, investigate one of 4 real-world aviation incidents (Air Canada 759, Tenerife 1977, NATS UK 2023, Asiana 214), find the matching EASA AMC/GM baseline, and deliver a 4-part team briefing.",
              "document": {
                "title": "Session 4 Worksheet: Navigating AMC & GM & Real-World Incident Case Studies",
                "subtitle": "IR → AMC → GM Ops Desk Helpdesk & Historical Incident Dossiers",
                "filename": "GSEA_S3_M1_S4_Lesson_Worksheet.pdf",
                "path": "docs/GSEA_S3_M1_S4_Lesson_Worksheet.pdf",
                "moodleNote": "Also available via the Worksheet button at the top of Session 4"
              },
              "requirements": [
                "Execute the 3-step regulatory search: IR (Boundary) → AMC (Solution Blueprint) → GM (Implementation Margin).",
                "Deliver calm, plain-English operational verdicts starting with 'Yes, provided that...', 'No, because...', or 'The alternative path is...'.",
                "Present a structured 4-part incident briefing: Incident Snapshot, Operational Breakdown, EASA Rule & AMC/GM Proof, and Safety Takeaway."
              ],
              "statements": {
                "group1": "Card 1 & Case 1: Rapid Runway Repair / Air Canada 759 — Urgent NOTAMs (AIS.OR.330) vs. 28-day AIRAC cycle (AIS.OR.505).",
                "group2": "Card 2 & Case 2: Phantom Radio Transmissions / Tenerife 1977 — GM2 ATS.OR.135 unauthenticated transmission steps & SERA.14055 readbacks.",
                "group3": "Card 3 & Case 3: SDP Software Patch / NATS UK 2023 — ATM/ANS.OR.A.040 & A.045 change management for functional systems."
              },
              "usefulPhrases": [
                "Yes, provided that you issue an immediate NOTAM through the NOTAM Office...",
                "No, because a local LoA cannot override an EASA AMC without a formal AltMoC...",
                "Switch to your standby frequency immediately and mandate full readbacks with discrete callsigns.",
                "Under ATM/ANS.OR.A.045, any software update to a functional system requires a documented safety assessment."
              ]
            },
            "document": {
              "title": "Session 4 Worksheet: Navigating AMC & GM & Real-World Incident Case Studies",
              "subtitle": "IR → AMC → GM Ops Desk Helpdesk & Historical Incident Dossiers",
              "filename": "GSEA_S3_M1_S4_Lesson_Worksheet.pdf",
              "path": "docs/GSEA_S3_M1_S4_Lesson_Worksheet.pdf",
              "moodleNote": "Also available via the Worksheet button at the top of Session 4"
            }
          },
          "objectives": {
            "title": "Session 4 Objectives - Navigating AMC & GM for Operational Problem-Solving & Real-World Incident Case Studies",
            "summary": "By the end of this session, GSEA students will be able to use Acceptable Means of Compliance (AMC) and Guidance Material (GM) to solve urgent operational dilemmas, guide stressed staff calmly over the phone in plain English, and link real-world aviation incidents to their governing EASA AMC/GM baselines.",
            "items": [
              {
                "num": 1,
                "title": "Use AMC & GM as Problem-Solving Tools",
                "description": "Scroll past broad Implementing Rules (IR) into Acceptable Means of Compliance (AMC) and Guidance Material (GM) to resolve everyday airport and ATC dilemmas.",
                "part": "Part 1"
              },
              {
                "num": 2,
                "title": "Execute the 3-Step Regulatory Search (IR → AMC → GM)",
                "description": "Locate the binding IR boundary, check the prescribed AMC solution blueprint, and extract step-by-step operational margins from the GM.",
                "part": "Part 1"
              },
              {
                "num": 3,
                "title": "Deliver Calm Operational Advice Over the Phone",
                "description": "Guide a stressed Duty Tower Supervisor or operations manager through an action checklist in plain English without reading legal text verbatim.",
                "part": "Part 1"
              },
              {
                "num": 4,
                "title": "Investigate Real-World Aviation Incidents",
                "description": "Research Air Canada 759, Tenerife 1977, NATS UK 2023, or Asiana 214 and trace each operational breakdown to its governing EASA IR/AMC/GM baseline.",
                "part": "Part 2"
              },
              {
                "num": 5,
                "title": "Deliver a 4-Part Incident Team Briefing",
                "description": "Present an Incident Snapshot, Operational Breakdown, EASA Rule Proof, and Safety Takeaway plus a class check question.",
                "part": "Part 2"
              }
            ]
          },
          "lessonPlan": {
            "title": "Session 4 Lesson Plan - Navigating AMC & GM & Real-World Incident Case Studies",
            "summary": "Hour 1 moves from the Recipe vs. Cake analogy and ATS.OR.135 warm-up into 4 live Ops Desk Helpdesk dilemmas and back-to-back phone roleplays. Hour 2 shifts to 4 real-world incident case studies with live EASA PDF research and team briefings.",
            "parts": [
              {
                "num": "Part 1",
                "title": "Warm-Up Contrast & 3-Step Search Architecture",
                "description": "Compare high-level ATS.OR.135 with GM2 ATS.OR.135 in Easy Access Rules for ATM/ANS; map Step 1 (IR Boundary), Step 2 (AMC Blueprint), and Step 3 (GM Margin)."
              },
              {
                "num": "Part 2",
                "title": "Ops Desk Helpdesk Simulation & Phone Roleplay",
                "description": "Pairs investigate 4 urgent operational crises (NOTAMs, phantom radio, SDP software patch, emergency exercises) and run back-to-back live phone roleplays."
              },
              {
                "num": "Part 3",
                "title": "Real-World Incident Investigation (4 Teams)",
                "description": "Teams research Air Canada 759, Tenerife 1977, NATS UK 2023, or Asiana 214 and locate the exact governing EASA IR, AMC, and GM provisions."
              },
              {
                "num": "Part 4",
                "title": "Team Briefings, Peer Check & MTF Speaking Studio",
                "description": "Each team delivers a structured 4-part briefing without reading from notes, followed by peer Q&A and self-check wrap-up."
              }
            ]
          },
          "lessonContent": {
            "hero": {
              "title": "Ground Inspection & Audit Findings (Field to Report)",
              "subtitle": "Translating Airfield Non-Conformities into Spoken Technical Debriefs",
              "context": "Airside operations inspectors conduct daily walkarounds of aprons, taxiways, and holding positions. When physical defects or unsafe handling behaviors are discovered, inspectors must accurately classify the finding under EASA Part-ADR.AR.C.055, deduce how the failure occurred using past modals, and verbally brief airport leadership on immediate corrective actions.",
              "image": "images/s3_m1_session4_aerodrome.jpg",
              "targetLevel": "CEFR B1–B2",
              "roleContext": "Airside Safety Inspector / Aerodrome Auditor"
            },
            "openingSession": {
              "title": "Opening Warm-Up • Field Observations to Formal Reports",
              "instructions": "Discuss these three real-world inspection questions with your partner before opening the official EASA report:",
              "questions": [
                {
                  "num": "01",
                  "q": "Look at Exhibit 1 (the fuel spill). In pairs, describe the immediate physical hazards you see for nearby aircraft and the ramp. What would you say over the radio to alert ground teams?",
                  "hint": "Spoken stem: 'The primary danger is that kerosene could... so we need to stop the flow and alert...' (Stop flow, deploy absorbent booms, notify RFFS)."
                },
                {
                  "num": "02",
                  "q": "In plain words, what is the practical difference between an immediate flight hazard (Level 1) and a 30-day maintenance fix (Level 2)? Give a simple everyday airport example of each.",
                  "hint": "Spoken stem: 'A Level 1 finding poses an immediate safety hazard, such as... whereas a Level 2 finding allows 30 days to fix...'"
                },
                {
                  "num": "03",
                  "q": "In an official safety debrief, why is saying 'The driver must have been rushed' more professional and constructive than saying 'The driver was careless'? How do past modals help us explain causes politely?",
                  "hint": "Spoken stem: 'Using past modals like \"must have\" allows safety specialists to deduce root causes objectively from clues rather than blaming individuals.'"
                }
              ],
              "teacherPrompt": "Teacher facilitation tip: Encourage students to speak in complete sentences using the spoken stems. Emphasize that Level 1 = immediate safety hazard / stand closure (red), while Level 2 = 30-day corrective action plan (amber). Focus on spoken fluency and deductive reasoning."
            },
            "documentExtract": {
              "title": "Activity 1: EASA Field Audit Dossier & Inspection Exhibits",
              "badge": "Official Oversight Record • EASA/ADR-INSP/2024-012",
              "summary": "Review the three field audit exhibits documented during the comprehensive airside inspection of St. Exupéry International Aerodrome (LFSE):",
              "exhibits": [
                {
                  "id": "FIND-01",
                  "level": "Level 1 Finding",
                  "levelClass": "text-red-700 bg-red-50 border-red-200",
                  "location": "Stand 14 (Widebody Ramp)",
                  "rule": "Point ADR.OPS.B.010 & ADR.OPS.B.025",
                  "title": "Jet A-1 Fuel Hydrant Servicing Spill near Storm Drain",
                  "facts": "A 42 m² uncontained kerosene pool was expanding across Stand 14 concrete pavement, within 8.2 meters of an unsealed stormwater drain inlet. The deadman handle was mechanically jammed with wire, and refueling crew had departed without deploying absorbent booms.",
                  "enforcement": "Immediate stand closure enacted; aircraft boarding halted until RFFS washdown and boom containment confirmed."
                },
                {
                  "id": "FIND-02",
                  "level": "Level 2 Finding",
                  "levelClass": "text-amber-800 bg-amber-50 border-amber-200",
                  "location": "Taxiway Bravo 2 (Runway 08L Holding Point)",
                  "rule": "CS-ADR-DSN.M.710 & Point ADR.OPS.B.015",
                  "title": "Obscured Runway Guard Lights (Wig-Wags)",
                  "facts": "Elevated Configuration A flashing yellow guard lights were obscured by unmaintained wild grasses reaching 650 mm in height (maximum certified limit is 200 mm). Beam visibility was degraded by an estimated 60% during dusk taxiing.",
                  "enforcement": "30-day Corrective Action Plan issued; groundskeeping team dispatched for emergency grass cutting within 24 hours."
                },
                {
                  "id": "FIND-03",
                  "level": "Level 2 Finding",
                  "levelClass": "text-amber-800 bg-amber-50 border-amber-200",
                  "location": "Stand 12 Equipment Staging Area (ESA)",
                  "rule": "Point ADR.OPS.B.016 & CS-ADR-DSN.Q.850",
                  "title": "Missing Covered Magnetic FOD Receptacles",
                  "facts": "The mandatory covered magnetic FOD bin was absent from a high-traffic GSE parking staging zone. Inspectors discovered loose metallic lockwire offcuts, sheared bolt heads, and baggage tags scattered within 12 meters of active aircraft engine intake danger zones.",
                  "enforcement": "30-day CAP issued; immediate ground sweep completed; permanent magnetic bin re-installation required within 7 days."
                }
              ]
            },
            "rulesPractice": {
              "title": "Activity 2: Grammar Clinic • Past Modal Deductions for Root Cause Analysis",
              "summary": "When investigating how an airfield deficiency occurred, aviation safety specialists use past modals to deduce causes based on physical evidence:",
              "formula": "Modal Verb (must / could / should / can't) + HAVE + Past Participle (V3)",
              "rules": [
                {
                  "modal": "must have + V3",
                  "meaning": "95% certainty: Logical deduction based on strong physical proof.",
                  "example": "The bowser driver <strong>must have jammed</strong> the deadman valve with wire to avoid holding it manually."
                },
                {
                  "modal": "could have + V3",
                  "meaning": "Possibility / Alternative outcome that did not happen.",
                  "example": "The fuel spill <strong>could have entered</strong> the municipal drainage system if the inspector had arrived 10 minutes later."
                },
                {
                  "modal": "should have + V3",
                  "meaning": "Unfulfilled obligation / Best practice that was neglected.",
                  "example": "The groundskeeping crew <strong>should have mowed</strong> the grass around Taxiway Bravo 2 during their bi-weekly cycle."
                },
                {
                  "modal": "can't have + V3",
                  "meaning": "Impossibility: Logical deduction that an event was impossible.",
                  "example": "The flight crew <strong>can't have seen</strong> the yellow flasher beam through the dense 650 mm tall vegetation."
                }
              ],
              "trap": "Common Trap: Do NOT use 'must of' or 'should of'. Always use 'must HAVE' + past participle (*must have failed*, *should have cleaned*).",
              "practiceItems": [
                {
                  "prompt": "1. Evidence: Puddle of Jet A-1 is 42 m² wide and flowing towards drain. Deduce what the refueling handler failed to do.",
                  "model": "The handler <strong>must have failed to monitor</strong> the hose coupling during the fuel upload."
                },
                {
                  "prompt": "2. Evidence: 650 mm tall weeds around Runway Guard Light fixture. Deduce what the groundskeeping team neglected.",
                  "model": "The maintenance team <strong>should have inspected</strong> and mowed the unpaved taxiway strip before grass exceeded 200 mm."
                },
                {
                  "prompt": "3. Evidence: Metallic lockwire lying on apron pavement 10 m from engine intake. Deduce the potential hazard.",
                  "model": "An operating turbofan engine <strong>could have ingested</strong> the loose wire and suffered severe compressor blade damage."
                },
                {
                  "prompt": "4. Evidence: Fuel hydrant pit was unattended while active pumping was underway.",
                  "model": "The technician <strong>can't have followed</strong> standard apron safety operating procedures."
                }
              ]
            },
            "spokenActivity": {
              "title": "Activity 3: Spoken Team Challenge • The Photo-Audit Field Briefing",
              "instructions": "Divide into pairs or trios. Each group takes one finding exhibit (Group 1: Stand 14 Fuel Spill; Group 2: Holding Point B2 Guard Lights; Group 3: Stand 12 Missing FOD Bins). Complete these steps in English:",
              "steps": [
                "Step 1: Inspect the CAD schematic and physical evidence in the PDF report.",
                "Step 2: Formulate at least 3 past modal deductions explaining how the condition developed.",
                "Step 3: Agree on whether the non-compliance is Level 1 or Level 2, citing EASA Part-ADR.AR.C.055.",
                "Step 4: Role-play partner: Partner A presents the findings; Partner B acts as the Safety Manager, challenging deductions and asking clarifying questions."
              ],
              "checkingPrompts": [
                "How can you be certain that the driver must have jammed the deadman valve?",
                "What makes you classify this as a Level 1 rather than a Level 2 finding?",
                "Could the fuel spill have been prevented with automated shut-off sensors?",
                "What immediate operational restrictions are you enacting on this aircraft stand?"
              ]
            },
            "safetyCheck": {
              "title": "Activity 4: Operational Debrief • Delivering the 3-Bullet Audit Notice",
              "instructions": "Synthesize your group's findings and deliver a crisp, 2-minute oral audit debrief addressing the Airport Director. Use this professional 3-bullet template:",
              "template": [
                "Bullet 1 (Finding & Location): 'Director, our audit team has recorded a [Level 1 / Level 2] non-conformance at [Location] under Point [EASA Standard]...'",
                "Bullet 2 (Root Cause Modal Deduction): 'Based on physical evidence, the operator must have... and the condition could have resulted in...'",
                "Bullet 3 (Immediate Action & Deadline): 'We have immediately enacted [closure / restriction], and require a formal CAP submitted within [immediate / 30 calendar days].'"
              ],
              "modelResponse": "Director, our audit team has recorded a Level 1 non-conformance on Stand 14 under Point ADR.OPS.B.010 and B.025. Based on physical evidence, the refueling crew must have jammed the deadman valve with wire and failed to deploy containment booms, which could have contaminated the local water table through the nearby storm drain. We have immediately closed Stand 14 to all aircraft operations, and require a full occurrence report and hydrant recertification before the stand may reopen.",
              "peerChecklist": [
                {
                  "id": 1,
                  "label": "Did the speaker correctly classify the finding level (Level 1 immediate vs Level 2 30-day CAP) citing Point ADR.AR.C.055?"
                },
                {
                  "id": 2,
                  "label": "Were past modal deductions formulated correctly (must have, could have, should have + past participle)?"
                },
                {
                  "id": 3,
                  "label": "Was the 3-bullet executive structure maintained concisely within the 2-minute time limit?"
                },
                {
                  "id": 4,
                  "label": "Did the speaker propose decisive immediate operational restrictions or clear corrective actions?"
                }
              ],
              "rows": [
                {
                  "question": "1. What is the problem?",
                  "answer": "Stand 14 has an uncontained 42 m² fuel spill near an active drain; Taxiway B2 guard lights are obscured by 650 mm tall wild weeds; Stand 12 has loose lockwire near engine intakes."
                },
                {
                  "question": "2. What could happen?",
                  "answer": "Hydrocarbon runoff risks toxic stormwater contamination and apron fire; obscured guard lights risk a runway incursion; loose lockwire risks turbofan compressor blade ingestion."
                },
                {
                  "question": "3. How do we fix it?",
                  "answer": "Stand 14: Emergency stand closure, absorbent boom deployment, and RFFS washdown. Taxiway B2: Groundskeeping mowing within 24 hours. Stand 12: Immediate ramp sweep and permanent covered magnetic FOD bins."
                },
                {
                  "question": "4. Our Decision",
                  "answer": "Level 1 immediate operational restriction enacted for Stand 14 (closed until hydrant recertified); Level 2 formal 30-day Corrective Action Plans issued for Taxiway B2 and Stand 12 under Point ADR.AR.C.055."
                }
              ],
              "rulesToReality": {
                "title": "Rules to Reality: 60-Second Pair Spoken Wrap-Up",
                "prompt": "Pick one audit finding from today (fuel spill, obscured guard lights, or ramp FOD). In pairs, deliver an unscripted 60-second summary explaining: 1) What was the physical non-conformance? 2) Why did it happen (past modal deduction)? 3) What immediate operational restriction was required?"
              }
            }
          },
          "revision": {
            "title": "Session 4 Vocabulary • AMC & GM Problem-Solving & Incident Investigation",
            "summary": "Essential technical terms and Ops Desk phrases covering NOTAMs, AIRAC cycles, phantom radio procedures, functional system change management, and aerodrome emergency planning.",
            "terms": [
              {
                "num": "01",
                "term": "AEP (Aerodrome Emergency Plan)",
                "definition": "The master airport plan coordinating RFFS, ATC, police, medical teams, and external municipal responders during an emergency.",
                "part": "Hour 2"
              },
              {
                "num": "02",
                "term": "AIRAC Cycle",
                "definition": "Aeronautical Information Regulation and Control; the standardized 28-day international schedule for publishing planned permanent aeronautical data changes.",
                "part": "Hour 1"
              },
              {
                "num": "03",
                "term": "AltMoC",
                "definition": "Alternative Means of Compliance; an alternative way to satisfy an EU rule that requires a safety assessment and prior DSAC approval.",
                "part": "Hour 1"
              },
              {
                "num": "04",
                "term": "AMC & GM",
                "definition": "Acceptable Means of Compliance (standard approved methods) and Guidance Material (practical explanations, checklists, and examples).",
                "part": "Hour 1"
              },
              {
                "num": "05",
                "term": "ANFR",
                "definition": "Agence Nationale des Fréquences; France's national radio spectrum agency responsible for locating and stopping illegal radio interference.",
                "part": "Hour 1"
              },
              {
                "num": "06",
                "term": "Discrete Callsign",
                "definition": "The full, unambiguous aircraft identification (e.g., Air France 124B) used instead of abbreviated callsigns when confusion or interference occurs.",
                "part": "Hour 2"
              },
              {
                "num": "07",
                "term": "FDP / SDP",
                "definition": "Flight Data Processor / Surveillance Data Processor; core ATC computer systems that process flight plans and radar tracks.",
                "part": "Hour 1 & 2"
              },
              {
                "num": "08",
                "term": "Functional System",
                "definition": "Any combination of equipment, software, procedures, and human operators performing an ATM/ANS or aerodrome safety function.",
                "part": "Hour 1 & 2"
              },
              {
                "num": "09",
                "term": "Heterodyne / Blocked Transmission",
                "definition": "Audio interference or a high-pitched squeal caused when two transmitters key up on the same VHF radio frequency at the same time.",
                "part": "Hour 2"
              },
              {
                "num": "10",
                "term": "LoA (Letter of Agreement)",
                "definition": "A formal operational agreement between two adjacent ATC units or between an airport operator and local emergency services.",
                "part": "Hour 1"
              },
              {
                "num": "11",
                "term": "NOTAM",
                "definition": "Notice to Airmen / Air Missions; an urgent telecommunication notice alerting pilots and ops staff to temporary or unexpected hazards and closures.",
                "part": "Hour 1 & 2"
              },
              {
                "num": "12",
                "term": "Phantom Station",
                "definition": "An unauthorized transmitter broadcasting fake or misleading ATC instructions on an aviation radio frequency.",
                "part": "Hour 1"
              },
              {
                "num": "13",
                "term": "Useful Ops Desk Phrases",
                "definition": "\"Yes, provided that you issue an immediate NOTAM...\" | \"No, because a local LoA cannot override an EASA AMC without an AltMoC...\" | \"Switch to your standby frequency immediately and mandate full readbacks.\"",
                "part": "Hour 1"
              },
              {
                "num": "14",
                "term": "AMC (Acceptable Means of Compliance)",
                "definition": "Non-binding standards adopted by EASA that illustrate one way to establish compliance with an Implementing Rule.",
                "part": "Hour 1"
              },
              {
                "num": "15",
                "term": "GM (Guidance Material)",
                "definition": "Non-binding explanatory text that helps stakeholders understand the meaning and intent of a regulation or AMC.",
                "part": "Hour 1"
              },
              {
                "num": "16",
                "term": "Root Cause Analysis",
                "definition": "A structured investigation method used to identify the underlying systemic cause of an incident rather than just surface symptoms.",
                "part": "Hour 2"
              },
              {
                "num": "17",
                "term": "Contributing Factor",
                "definition": "An action, omission, or condition that did not cause an incident alone but increased its likelihood or severity.",
                "part": "Hour 2"
              },
              {
                "num": "18",
                "term": "Safety Recommendation",
                "definition": "A formal proposal issued by an investigation authority to prevent future occurrences without assigning blame.",
                "part": "Hour 2"
              },
              {
                "num": "19",
                "term": "Occurrence Reporting",
                "definition": "Mandatory or voluntary submission of safety-related events to the competent authority under EU Regulation 376/2014.",
                "part": "Hour 1"
              },
              {
                "num": "20",
                "term": "Human Factors",
                "definition": "The study of how human capabilities, limitations, workload, and environment affect operational safety and performance.",
                "part": "Hour 2"
              },
              {
                "num": "21",
                "term": "Runway Incursion",
                "definition": "Any occurrence at an aerodrome involving the incorrect presence of an aircraft, vehicle, or person on the protected area of a surface designated for landing and takeoff.",
                "part": "Hour 2"
              },
              {
                "num": "22",
                "term": "FOD (Foreign Object Debris)",
                "definition": "Any object located in an inappropriate place on the movement area that can damage aircraft or injure personnel.",
                "part": "Hour 1"
              },
              {
                "num": "23",
                "term": "Wildlife / Bird Strike Hazard",
                "definition": "The risk of collision between aircraft and birds or other wildlife on or near an aerodrome.",
                "part": "Hour 2"
              },
              {
                "num": "24",
                "term": "Aerodrome Manual",
                "definition": "The key operational document describing an aerodrome’s organization, facilities, procedures, and compliance with Part-ADR.",
                "part": "Hour 1"
              },
              {
                "num": "25",
                "term": "SMS (Safety Management System)",
                "definition": "A systematic, organization-wide approach to managing safety, including policy, risk management, assurance, and promotion.",
                "part": "Hour 1"
              },
              {
                "num": "26",
                "term": "Hazard Identification",
                "definition": "The process of recognizing conditions or objects that have the potential to cause injury, damage, or operational disruption.",
                "part": "Hour 1"
              },
              {
                "num": "27",
                "term": "Risk Mitigation",
                "definition": "Measures implemented to reduce the probability or severity of a potential safety hazard to an acceptable level.",
                "part": "Hour 2"
              },
              {
                "num": "28",
                "term": "Corrective Action",
                "definition": "A concrete step taken to eliminate the cause of a detected non-compliance or safety deficiency.",
                "part": "Hour 2"
              },
              {
                "num": "29",
                "term": "Investigation Report",
                "definition": "The formal document detailing factual findings, analysis, conclusions, and safety recommendations after an incident.",
                "part": "Hour 2"
              },
              {
                "num": "30",
                "term": "Just Culture",
                "definition": "A safety culture where front-line staff are not punished for honest mistakes, encouraging open reporting of hazards.",
                "part": "Hour 1"
              }
            ]
          },
          "materials": {
            "quizTitle": "Airfield Audit & Past Modal Scenarios Quiz",
            "quiz": [
              {
                "q": "An airside inspector discovers an uncontained 42 m² Jet A-1 kerosene spill expanding toward an active storm drain on Stand 14. Under Point ADR.AR.C.055, how is this finding classified?",
                "options": [
                  "Level 1 Finding: It creates an immediate fire and environmental hazard that lowers safety, requiring immediate stand closure.",
                  "Level 2 Finding: The operator is granted a standard 30-day period to mop up the fuel and submit paperwork.",
                  "Observation Notice: Fuel spills on aprons are considered normal industrial wear and require no action.",
                  "Administrative Note: The airline is billed for fuel loss but the stand remains fully operational."
                ],
                "correct": 0,
                "explanation": "Under Point ADR.AR.C.055, any non-compliance that lowers safety or seriously hazards aircraft operations or environmental safety must be classified as a Level 1 Finding, triggering immediate operational restriction."
              },
              {
                "q": "Which sentence correctly uses past modal deduction to explain why a groundskeeping team missed tall weeds around a runway guard light?",
                "options": [
                  "The maintenance crew must have skipped Taxiway Bravo 2 during their scheduled mowing cycle.",
                  "The maintenance crew must of skip Taxiway Bravo 2 during their mowing cycle.",
                  "The maintenance crew should to have skipped Taxiway Bravo 2 during their cycle.",
                  "The maintenance crew could having skipped Taxiway Bravo 2 during their mowing."
                ],
                "correct": 0,
                "explanation": "Past modal deduction uses the formula: modal + have + past participle (must have skipped). Never use 'must of'."
              },
              {
                "q": "Why is unmaintained grass exceeding 650 mm in height around Runway Guard Lights dangerous to airside operations?",
                "options": [
                  "It obscures the yellow alternating flasher beams, preventing taxiing pilots from seeing the active runway holding line at night.",
                  "It attracts birds to nest inside the electrical light fixture housing.",
                  "It increases fuel consumption for aircraft waiting at the holding point.",
                  "It interferes with VHF aeronautical radio communications between the tower and pilots."
                ],
                "correct": 0,
                "explanation": "Runway guard lights provide critical visual warning to prevent runway incursions. Obscuring the beam by 60% leaves flight crews without high-intensity visual warnings before crossing active runways."
              },
              {
                "q": "What is the primary danger of metallic lockwire offcuts and sheared bolts scattered in an Equipment Staging Area near Stand 12?",
                "options": [
                  "They can puncture aircraft tires or be ingested into high-bypass turbofan engines during ground taxi, destroying compressor blades.",
                  "They cause radio signal interference with apron GPS geofencing equipment.",
                  "They violate municipal noise abatement regulations during night turnarounds.",
                  "They reduce the braking friction coefficient of painted stand lead-in lines."
                ],
                "correct": 0,
                "explanation": "Metallic Foreign Object Debris (FOD) within the 15-meter engine hazard zone can be ingested by jet engines, causing catastrophic blade damage costing millions of euros."
              }
            ],
            "videos": [
              {
                "title": "Video 1: Who Checks a Runway Before an Aircraft Lands?",
                "channel": "The Aviation Insights",
                "duration": "7 mins",
                "videoId": "lLUqXvcs7Gg",
                "watchUrl": "https://www.youtube.com/watch?v=lLUqXvcs7Gg",
                "embedUrl": "https://www.youtube-nocookie.com/embed/lLUqXvcs7Gg",
                "caption": "Walkthrough of daily airside safety inspections, surface condition checks, and Foreign Object Debris (FOD) walkdowns.",
                "part": "Part 1"
              },
              {
                "title": "Video 2: Airport & Runway Guard Lighting Explained",
                "channel": "ATC FOR YOU",
                "duration": "8 mins",
                "videoId": "-xM-Y245kUo",
                "watchUrl": "https://www.youtube.com/watch?v=-xM-Y245kUo",
                "embedUrl": "https://www.youtube-nocookie.com/embed/-xM-Y245kUo",
                "caption": "Visual guide to airfield ground lighting, runway guard lights (wig-wags), holding points, and incursion prevention.",
                "part": "Part 2"
              },
              {
                "title": "Video 3: Fuel Spill During Aircraft Refueling — Ramp Safety in Action",
                "channel": "Aviation Gallery",
                "duration": "5 mins",
                "videoId": "iJ42seO0ZMY",
                "watchUrl": "https://www.youtube.com/watch?v=iJ42seO0ZMY",
                "embedUrl": "https://www.youtube-nocookie.com/embed/iJ42seO0ZMY",
                "caption": "Real-world ramp fuel servicing emergency highlighting hydrant safety, spill containment, and immediate stand response.",
                "part": "Part 3"
              }
            ],
            "articles": [
              {
                "topic": "EASA Oversight & Compliance",
                "sourceTag": "Part-ADR.AR.C.055 • Inspectorate Guide",
                "heading": "From Inspection to Enforcement: Understanding EASA Level 1 vs. Level 2 Findings",
                "title": "From Inspection to Enforcement: Understanding EASA Level 1 vs. Level 2 Findings",
                "snippet": "A practical operational guide for airside engineers detailing when an inspector must order an immediate stand shutdown versus when a 30-day Corrective Action Plan applies.",
                "summary": "A practical operational guide for airside engineers detailing when an inspector must order an immediate stand shutdown versus when a 30-day Corrective Action Plan applies.",
                "readTime": "Estimated read: 6 mins",
                "url": "https://www.easa.europa.eu/en/domains/aerodromes",
                "content": [
                  "Under European Commission Regulation (EU) No 139/2014 Part-ADR.AR.C.055, aerodrome safety oversight relies on clear, evidence-based categorization of audit observations into Level 1 and Level 2 findings.",
                  "A Level 1 Finding is any significant non-compliance with the aerodrome certification basis, essential requirements, or operational procedures that lowers safety or seriously hazards aircraft operations. When an inspector discovers a Level 1 condition—such as a large uncontained fuel spill spreading toward an unprotected drain, an unserviceable fire rescue vehicle, or an unlighted crane in an approach corridor—the authority must act immediately.",
                  "The inspector orders immediate restriction, suspension, or total closure of the affected stand, taxiway, or runway until corrective mitigations eliminate the immediate operational danger. No grace period is permitted under European law.",
                  "In contrast, a Level 2 Finding represents a non-compliance that could lower safety or hazard aircraft operations if uncorrected over time. Examples include unmaintained runway strip grass obscuring guard lights, missing magnetic FOD bins, or minor documentation gaps. The operator is issued a formal 30-calendar-day deadline to submit a Corrective Action Plan (CAP). If the operator fails to remediate the defect within the approved timeline, the finding is automatically escalated to Level 1."
                ],
                "takeaways": [
                  "Level 1 findings represent immediate operational threats and require instant stand or runway closure.",
                  "Level 2 findings represent systemic issues requiring a formal 30-day Corrective Action Plan (CAP).",
                  "Failure to remediate a Level 2 finding within the approved deadline triggers automatic escalation to Level 1."
                ],
                "vocab": [
                  "Level 1 Finding",
                  "Level 2 Finding",
                  "Immediate Operational Restriction",
                  "Corrective Action Plan (CAP)"
                ]
              },
              {
                "topic": "Apron Hydrant Safety",
                "sourceTag": "Point ADR.OPS.B.025 • Spill Prevention",
                "heading": "Preventing Environmental Infiltration: Fuel Hydrant Safety & Drain Traps",
                "title": "Preventing Environmental Infiltration: Fuel Hydrant Safety & Drain Traps",
                "snippet": "Analysis of apron pavement drainage systems, oil-water interceptors, and mandatory ground handler response times during Jet A-1 servicing spills.",
                "summary": "Analysis of apron pavement drainage systems, oil-water interceptors, and mandatory ground handler response times during Jet A-1 servicing spills.",
                "readTime": "Estimated read: 5 mins",
                "url": "https://skybrary.aero/articles/refuelling-safety-procedures",
                "content": [
                  "Aviation kerosene (Jet A-1) is both an extreme fire hazard on hot apron tarmac and a severe environmental toxin if allowed to reach groundwater or municipal drainage networks.",
                  "Under Point ADR.OPS.B.025, aerodromes must engineer multiple containment barriers into apron design. Apron pavement is graded with subtle 1% slopes directing runoff toward flame traps and oil-water interceptors capable of separating hundreds of liters of fuel from rainwater before discharge.",
                  "However, human procedures remain the first line of defense. The spring-loaded deadman handle on refueling bowsers and hydrant dispensers is engineered to snap shut in under two seconds if the operator loses consciousness or releases their grip. Jamming or wedging the deadman valve with wire—often done by careless operators seeking to avoid hand fatigue—is a criminal breach of safety rules.",
                  "When a spill occurs, handlers must immediately enact the 'Stop, Block, and Notify' sequence: stop fuel flow, deploy weighted absorbent booms around drains, and notify airport fire services (RFFS) via direct airside radio."
                ],
                "takeaways": [
                  "Apron pavement is engineered with slopes and oil-water interceptors to capture accidental hydrocarbon spills.",
                  "Wedging open deadman control handles defeats safety systems and represents a critical safety violation.",
                  "Frontline personnel must follow the 'Stop, Block, and Notify' protocol when fuel leaks are detected."
                ],
                "vocab": [
                  "Deadman Control Handle",
                  "Oil-Water Interceptor",
                  "Absorbent Boom",
                  "Hydrocarbon Contamination"
                ]
              }
            ],
            "grammar": {
              "title": "Grammar Clinic • Past Modal Deductions for Root Cause Analysis",
              "badge": "Language for Technical Reasoning",
              "patternTitle": "Expressing Degrees of Certainty About Past Operational Failures",
              "formula": "Modal Verb (must / could / should / can't) + HAVE + Past Participle (V3)",
              "rulesTitle": "Core Operational Meanings in Accident & Audit Analysis",
              "rules": [
                "<strong>must have + V3:</strong> Expresses strong deduction based on physical evidence (<em>'The driver must have jammed the deadman valve with wire.'</em>).",
                "<strong>could have + V3:</strong> Expresses past capability or potential risk that was avoided (<em>'The fuel could have reached the river without emergency booms.'</em>).",
                "<strong>should have + V3:</strong> Identifies an unperformed safety duty or procedure (<em>'The supervisor should have inspected the hose coupling before pumping.'</em>).",
                "<strong>can't have + V3:</strong> Expresses logical impossibility in the past (<em>'The pilot can't have seen the yellow flasher through the 650 mm tall weeds.'</em>)."
              ],
              "trap": "Pronunciation & Writing Trap: Never write 'must of' or 'could of'. In rapid spoken English, 'must have' sounds like /ˈmʌs.təv/, but is always spelled 'must have'.",
              "examplesTitle": "Authentic Spoken Audit Comparisons",
              "examples": [
                "The handler <strong>must have failed to latch</strong> the hydrant coupler properly.",
                "The spill <strong>could have ignited</strong> if an auxiliary power unit (APU) was started nearby.",
                "The aerodrome operator <strong>should have mowed</strong> Taxiway Bravo 2 before grass exceeded 200 mm.",
                "The technician <strong>can't have performed</strong> the mandatory pre-fueling walkaround."
              ]
            },
            "resources": [
              {
                "tag": "EASA Official",
                "name": "EASA Aerodrome Regulations & Standards",
                "desc": "Consolidated European rules for aerodrome certification, safety oversight, and management systems.",
                "url": "https://www.easa.europa.eu/en/domains/aerodromes"
              },
              {
                "tag": "National Authority",
                "name": "Direction Générale de l'Aviation Civile (DGAC)",
                "desc": "French civil aviation authority oversight circulars, aerodrome safety audits, and technical directives.",
                "url": "https://www.enac.fr/en"
              },
              {
                "tag": "Safety Encyclopedia",
                "name": "SKYbrary Aviation Safety Knowledgebase",
                "desc": "International operational safety articles covering apron safety, runway incursions, and human factors.",
                "url": "https://skybrary.aero"
              },
              {
                "tag": "Eurocontrol Hub",
                "name": "Eurocontrol Airport Operations & Safety",
                "desc": "European air traffic management data, apron collision alerts, and operational safety action groups.",
                "url": "https://www.eurocontrol.int"
              },
              {
                "tag": "Investigation Board",
                "name": "Bureau d'Enquêtes et d'Analyses (BEA)",
                "desc": "Official French aviation safety investigation authority reports and safety recommendations.",
                "url": "https://www.skybrary.aero/organisations/bureau-denquetes-et-danalyses-pour-la-securite-de-laviation-civile-bea"
              },
              {
                "tag": "US FAA Standards",
                "name": "FAA Airport Safety & Standards Hub",
                "desc": "Federal aviation administration advisory circulars, pavement marking standards, and FOD control guides.",
                "url": "https://www.faa.gov/airports/airport_safety"
              }
            ],
            "portals": [
              {
                "tag": "EASA Official",
                "name": "EASA Aerodrome Regulations & Standards",
                "desc": "Consolidated European rules for aerodrome certification, safety oversight, and management systems.",
                "url": "https://www.easa.europa.eu/en/domains/aerodromes"
              },
              {
                "tag": "National Authority",
                "name": "Direction Générale de l'Aviation Civile (DGAC)",
                "desc": "French civil aviation authority oversight circulars, aerodrome safety audits, and technical directives.",
                "url": "https://www.enac.fr/en"
              },
              {
                "tag": "Safety Encyclopedia",
                "name": "SKYbrary Aviation Safety Knowledgebase",
                "desc": "International operational safety articles covering apron safety, runway incursions, and human factors.",
                "url": "https://skybrary.aero"
              },
              {
                "tag": "Eurocontrol Hub",
                "name": "Eurocontrol Airport Operations & Safety",
                "desc": "European air traffic management data, apron collision alerts, and operational safety action groups.",
                "url": "https://www.eurocontrol.int"
              },
              {
                "tag": "Investigation Board",
                "name": "Bureau d'Enquêtes et d'Analyses (BEA)",
                "desc": "Official French aviation safety investigation authority reports and safety recommendations.",
                "url": "https://www.skybrary.aero/organisations/bureau-denquetes-et-danalyses-pour-la-securite-de-laviation-civile-bea"
              },
              {
                "tag": "US FAA Standards",
                "name": "FAA Airport Safety & Standards Hub",
                "desc": "Federal aviation administration advisory circulars, pavement marking standards, and FOD control guides.",
                "url": "https://www.faa.gov/airports/airport_safety"
              }
            ],
            "easaDocs": [
              {
                "title": "Easy Access Rules for ATM/ANS — Regulation (EU) 2017/373",
                "description": "Official EASA PDF covering Annex III (ATM/ANS.OR), Annex IV (Part-ATS), and Annex VI (Part-AIS) for Ops Desk lookups.",
                "url": "https://powerforcemotiondrive-pixel.github.io/ENAC_docs/EASA/EASA_EAR_ATM-ANS.pdf"
              },
              {
                "title": "Easy Access Rules for Aerodromes — Regulation (EU) No 139/2014",
                "description": "Official EASA PDF covering ADR.OPS.A.005 (Aerodrome data / NOTAM) and ADR.OPS.B.005 (Aerodrome emergency planning).",
                "url": "https://powerforcemotiondrive-pixel.github.io/ENAC_docs/EASA/EASA_EAR_Aerodromes_139-2014_Apr2022.pdf"
              },
              {
                "title": "Easy Access Rules for SERA — Regulation (EU) No 923/2012",
                "description": "Official EASA PDF covering SERA.14001 and SERA.14055 (radiotelephony procedures and readback requirements).",
                "url": "https://powerforcemotiondrive-pixel.github.io/ENAC_docs/EASA/EASA_EAR_SERA.pdf"
              }
            ],
            "tip": {
              "title": "Writing Tip • Incident Summaries",
              "content": "Separate verified facts from past-modal deductions (must have / could have) in your investigation notes."
            }
          },
          "presentation": {
            "title": "Session 4 Class Presentation • Ground Inspection & Audit Findings",
            "slides": [
              {
                "num": "01",
                "badge": "01 • Statutory Architecture",
                "title": "Airfield Ground Inspections • The Legal Framework",
                "subtitle": "Regulation (EU) No 139/2014 & Point ADR.AR.C.055 Oversight",
                "takeaway": "Airside audits verify that aerodrome physical facilities and management systems comply continuously with certified safety standards.",
                "cards": [
                  {
                    "tag": "Statutory Authority",
                    "heading": "Competent Authority Role",
                    "text": "EASA and national authorities (DSAC) conduct periodic inspections to identify physical defects, procedural gaps, and apron safety risks."
                  },
                  {
                    "tag": "Operator Duty",
                    "heading": "Point ADR.OPS.B.010",
                    "text": "Aerodrome operators must inspect paved surfaces, lighting aids, and ground servicing equipment daily to ensure uncompromised safety."
                  },
                  {
                    "tag": "Evidence Standard",
                    "heading": "Objective Observations",
                    "text": "Every audit finding must be backed by documented evidence: physical measurements, photographic exhibits, or recorded operational logs."
                  }
                ],
                "teacherPrompt": "Ask the class: What is the difference between a routine maintenance check by the airport and a formal regulatory audit by the authority?"
              },
              {
                "num": "02",
                "badge": "02 • Non-Conformance Classification",
                "title": "Level 1 vs. Level 2 Findings • Enforcing Safety",
                "subtitle": "Point ADR.AR.C.055 Statutory Classification & Action Timelines",
                "takeaway": "Level 1 findings trigger immediate stand or taxiway closure; Level 2 findings require a 30-day Corrective Action Plan (CAP).",
                "cards": [
                  {
                    "tag": "Critical Hazard",
                    "heading": "Level 1 Finding",
                    "text": "Any significant non-compliance that lowers safety or seriously hazards aircraft operations. Results in immediate operational restriction or closure."
                  },
                  {
                    "tag": "Systemic Flaw",
                    "heading": "Level 2 Finding",
                    "text": "Any non-compliance that could lower safety if uncorrected. The operator receives a formal 30-calendar-day deadline to submit a CAP."
                  },
                  {
                    "tag": "Escalation Risk",
                    "heading": "Failure to Remediate",
                    "text": "If a Level 2 finding is not resolved within the approved CAP timeframe, the authority automatically escalates it to a Level 1 restriction."
                  }
                ],
                "teacherPrompt": "Present a quick scenario: A taxiway centerline light is burned out. Is this Level 1 or Level 2? What if ALL centerline lights are out during low visibility?"
              },
              {
                "num": "03",
                "badge": "03 • Field Exhibit 01",
                "title": "Stand 14 Fuel Hydrant Spill • Fire & Environmental Hazard",
                "subtitle": "Uncontained Jet A-1 Servicing Spill & Inactive Safety Controls",
                "takeaway": "Fuel spills spreading toward unsealed drains represent an immediate hazard requiring stand shutdown and boom containment.",
                "cards": [
                  {
                    "tag": "Physical Hazard",
                    "heading": "42 m² Spill Perimeter",
                    "text": "Uncontained Jet A-1 kerosene was actively spreading across Stand 14 within 8.2 meters of an unsealed stormwater drain inlet."
                  },
                  {
                    "tag": "Defective Control",
                    "heading": "Jammed Deadman Valve",
                    "text": "Inspectors discovered the spring-loaded deadman handle wedged open with wire, defeating the automatic emergency fuel cut-off mechanism."
                  },
                  {
                    "tag": "Regulatory Finding",
                    "heading": "Level 1 Enacted",
                    "text": "Immediate stand shutdown ordered. RFFS foam/water washdown and pneumatic drain seals required before aircraft operations may resume."
                  }
                ],
                "teacherPrompt": "Ask: Use 'must have' to explain why the deadman was wedged. (e.g. 'The worker must have wanted to rest his hand during the 40-minute fuel uplift.')"
              },
              {
                "num": "04",
                "badge": "04 • Field Exhibit 02",
                "title": "Taxiway B2 Obscured Guard Lights • Incursion Risk",
                "subtitle": "Overgrown Grass Degrading Optical Conspicuity at Runway 08L",
                "takeaway": "Runway guard lights must remain fully conspicuous; overgrown vegetation creates dangerous incursion hot spots.",
                "cards": [
                  {
                    "tag": "Observed Defect",
                    "heading": "650 mm Grass Height",
                    "text": "Wild grasses exceeded the 200 mm certified limit by more than 300%, obscuring the yellow alternating flasher fixtures on Taxiway Bravo 2."
                  },
                  {
                    "tag": "Safety Consequence",
                    "heading": "60% Optical Loss",
                    "text": "Flight crews taxiing at dusk or under night operations are deprived of the high-intensity visual cue warning of an active runway crossing."
                  },
                  {
                    "tag": "Regulatory Finding",
                    "heading": "Level 2 with 24h Action",
                    "text": "CS-ADR-DSN.M.710 non-compliance logged; 30-day CAP required with emergency groundskeeping mowers dispatched within 24 hours."
                  }
                ],
                "teacherPrompt": "Prompt students: Use 'could have' to explain what might have happened if an aircraft taxied past Holding Point B2."
              },
              {
                "num": "05",
                "badge": "05 • Field Exhibit 03",
                "title": "Stand 12 GSE Staging • Foreign Object Debris (FOD)",
                "subtitle": "Missing Magnetic Receptacles & Engine Ingestion Danger",
                "takeaway": "Loose metallic debris in staging areas threatens aircraft tires and engine fan blades during turnaround taxiing.",
                "cards": [
                  {
                    "tag": "Observed Defect",
                    "heading": "Missing Magnetic Bin",
                    "text": "The mandatory covered magnetic FOD receptacle was absent from the Equipment Staging Area serving high-workload Stand 12."
                  },
                  {
                    "tag": "Debris Hazard",
                    "heading": "Lockwire & Bolts",
                    "text": "Sharp stainless lockwire offcuts and plastic film were scattered within 12 meters of operating turbofan engine ingestion danger zones."
                  },
                  {
                    "tag": "Regulatory Finding",
                    "heading": "Level 2 Non-Conformance",
                    "text": "Point ADR.OPS.B.016 non-compliance logged. Immediate ramp sweep completed and permanent bin installation ordered within 7 calendar days."
                  }
                ],
                "teacherPrompt": "Ask: Why are magnetic bins mandatory on aprons rather than standard open trash cans?"
              },
              {
                "num": "06",
                "badge": "06 • Spoken Language Clinic",
                "title": "Past Modal Deductions & The 3-Bullet Debrief",
                "subtitle": "Grammar for Technical Reasoning & Executive Spoken Briefings",
                "takeaway": "Structure oral debriefs into 3 concise bullets: Finding & Location, Root Cause Deduction, Immediate Action & Deadline.",
                "cards": [
                  {
                    "tag": "Certainty",
                    "heading": "Must have + V3",
                    "text": "'The ground crew must have abandoned the bowser without checking the hose coupling latch.'"
                  },
                  {
                    "tag": "Alternative Risk",
                    "heading": "Could have + V3",
                    "text": "'The metallic lockwire could have punctured the nosewheel tire during taxiing.'"
                  },
                  {
                    "tag": "Unmet Duty",
                    "heading": "Should have + V3",
                    "text": "'The maintenance supervisor should have mowed Taxiway B2 during the morning sweep.'"
                  }
                ],
                "teacherPrompt": "Have two students volunteer to role-play the 3-bullet debrief to the Airport Director right now!"
              }
            ]
          }
        },
        "5": {
          "session": 5,
          "title": "Analyzing Regulatory Changes (EASA NPAs) & Real-World Rulemaking Case Studies",
          "overview": {
            "intro": "In Sessions 2–4, you navigated consolidated EASA rules that are already in force. In Session 5, you examine how EASA rules change—and what happens in real operations when new technologies, cyber threats, or airspace hazards outpace existing rules.",
            "whyItMatters": "An EASA Notice of Proposed Amendment (NPA) has zero legal force today, but if technical officers fail to spot unworkable additions during the 8–12 week consultation window, they become binding EU law for a decade.",
            "keyTerms": [
              {
                "term": "CBT (Computer-Based Training)",
                "ipa": "/ˌsiː.biːˈtiː/",
                "definition": "Self-paced digital training modules used to review theoretical procedures or human factors between simulator sessions."
              },
              {
                "term": "CRD (Comment-Response Document)",
                "ipa": "/ˌsiː.ɑːrˈdiː/",
                "definition": "The official report published by EASA after an NPA consultation, answering stakeholder comments and explaining rule revisions."
              },
              {
                "term": "CRT (Comment Response Tool)",
                "ipa": "/ˌsiː.ɑːrˈtiː/",
                "definition": "EASA's online platform where aviation authorities, unions, ANSPs, and engineers submit comments on draft NPAs."
              },
              {
                "term": "ED Decision",
                "ipa": "/ˌiːˈdiː dɪˈsɪʒ.ən/",
                "definition": "Executive Director Decision; the legal instrument by which EASA adopts or amends Soft Law (AMC and GM)."
              },
              {
                "term": "EPAS",
                "ipa": "/ˈiː.pæs/",
                "definition": "European Plan for Aviation Safety; EASA's 5-year strategic safety plan identifying key hazards and future rulemaking tasks."
              },
              {
                "term": "GRF / RCR / RWYCC",
                "ipa": "/ˌdʒiː.ɑːrˈef/",
                "definition": "Global Reporting Format; standardized Runway Condition Report (RCR) assigning a Runway Condition Code (0–6) per runway third."
              },
              {
                "term": "ISMS (Part-IS)",
                "ipa": "/ˌaɪ.es.emˈes/",
                "definition": "Information Security Management System; mandatory EASA framework protecting aviation systems against cyber threats."
              },
              {
                "term": "NPA",
                "ipa": "/ˌen.piːˈeɪ/",
                "definition": "Notice of Proposed Amendment; a draft regulatory change published by EASA for public stakeholder consultation (8–12 weeks)."
              },
              {
                "term": "Opinion (EASA Opinion)",
                "ipa": "/əˈpɪn.jən/",
                "definition": "EASA's formal legislative recommendation sent to the European Commission to adopt or amend binding EU Hard Law."
              },
              {
                "term": "Proportionality",
                "ipa": "/prəˌpɔː.ʃəˈnæl.ə.ti/",
                "definition": "The regulatory principle that administrative and technical requirements should match the actual size and risk of an operation."
              },
              {
                "term": "RECAT-EU",
                "ipa": "/ˈriː.kæt iː.juː/",
                "definition": "European Wake Turbulence Re-categorisation; refined 6-category wake spacing standards improving safety and airport capacity."
              },
              {
                "term": "RIA (Regulatory Impact Assessment)",
                "ipa": "/ˌɑːr.aɪˈeɪ/",
                "definition": "The section of an NPA analyzing the safety benefits, financial costs, staffing burden, and environmental effects of a proposed rule."
              },
              {
                "term": "ToR (Terms of Reference)",
                "ipa": "/ˌtiː.əʊˈɑːr/",
                "definition": "The founding charter defining the objectives, scope, and schedule of an EASA rulemaking task before an NPA is drafted."
              },
              {
                "term": "UAS Geographical Zone",
                "ipa": "/ˌjuː.eɪˈes/",
                "definition": "A defined volume of airspace around airports or critical infrastructure where drone operations are restricted or prohibited."
              }
            ],
            "speakingTask": {
              "title": "Hour 1 & Hour 2 • 60-Second NPA Counter-Proposal & Rulemaking Case Briefings",
              "instructions": "In Hour 1, read two NPA Track-Diff tables (ATM/ANS.OR.A.045 and ATCO.D.055), verify the baseline in your EASA PDFs, and deliver a crisp 60-second spoken objection and pragmatic counter-proposal. In Hour 2, investigate one of 4 real-world rulemaking triggers (Gatwick Drone, Southwest 1248 GRF, Part-IS Cyber, Airbus A380 RECAT-EU) and present a 4-part briefing.",
              "document": {
                "title": "Session 5 Worksheet: Analyzing Regulatory Changes (EASA NPAs) & Rulemaking Case Studies",
                "subtitle": "NPA Track-Diff Tables, 60-Second CRT Pitches & Four Historical Rulemaking Dossiers",
                "filename": "GSEA_S3_M1_S5_Lesson_Worksheet.pdf",
                "path": "docs/GSEA_S3_M1_S5_Lesson_Worksheet.pdf",
                "moodleNote": "Also available via the Worksheet button at the top of Session 5"
              },
              "requirements": [
                "Identify exact strikethrough deletions and underlined additions in NPA Track-Diffs.",
                "Assess staffing, simulator, and maintenance workload impacts using the TSEEAC lens.",
                "Deliver a constructive 2-sentence CRT comment and a 4-part rulemaking case study briefing."
              ],
              "statements": {
                "group1": "Case 1 (ATM/ANS.OR.A.045): Mandating Part-IS cybersecurity risk assessments and continuous logging for all functional system changes.",
                "group2": "Case 2 (ATCO.D.055): Doubling unit refresher training from every 24 months to every 12 months exclusively on certified STDs.",
                "group3": "Hour 2 Triggers: Gatwick UAS (Reg. 2019/947), Southwest 1248 GRF (ADR.OPS.A.060), Part-IS Cyber (IS.I.OR.200), A380 RECAT-EU (ATS.TR.210)."
              },
              "usefulPhrases": [
                "While supporting enhanced cybersecurity, we request that AMC clarifies a proportionality threshold for minor hardware swaps...",
                "Doubling refresher frequency to 12 months with mandatory STD exclusivity creates acute roster and travel bottlenecks...",
                "Under Reg. (EU) 2019/947 Article 15, Member States establish protected UAS geographical zones around aerodromes.",
                "Under EASA GRF rules (ADR.OPS.A.060), trained airfield staff assess each runway third and assign a RWYCC from 6 down to 0."
              ]
            },
            "document": {
              "title": "Session 5 Worksheet: Analyzing Regulatory Changes (EASA NPAs) & Rulemaking Case Studies",
              "subtitle": "NPA Track-Diff Tables, 60-Second CRT Pitches & Four Historical Rulemaking Dossiers",
              "filename": "GSEA_S3_M1_S5_Lesson_Worksheet.pdf",
              "path": "docs/GSEA_S3_M1_S5_Lesson_Worksheet.pdf",
              "moodleNote": "Also available via the Worksheet button at the top of Session 5"
            }
          },
          "objectives": {
            "title": "Session 5 Objectives - Analyzing Regulatory Changes (EASA NPAs) & Real-World Rulemaking Case Studies",
            "summary": "By the end of this session, GSEA students will be able to explain the 6-stage EASA Rulemaking Lifecycle, analyze NPA Track-Diffs against consolidated EASA PDFs, formulate constructive CRT stakeholder comments, and link real-world incidents to modern EASA rules.",
            "items": [
              {
                "num": 1,
                "title": "Understand the 6-Stage EASA Rulemaking Lifecycle",
                "description": "Trace how an emerging hazard moves from EPAS and ToR through NPA consultation, CRD review, EASA Opinion, and ED Decision.",
                "part": "Part 1"
              },
              {
                "num": 2,
                "title": "Analyze Live NPA Track-Diffs",
                "description": "Compare consolidated IR, AMC, and GM baselines against strikethrough deletions and underlined additions in draft NPA text.",
                "part": "Part 1"
              },
              {
                "num": 3,
                "title": "Assess TSEEAC Operational Impact & Draft CRT Comments",
                "description": "Evaluate staffing, simulator, and maintenance burdens and deliver a pragmatic 60-second spoken counter-proposal.",
                "part": "Part 1"
              },
              {
                "num": 4,
                "title": "Investigate Four Real-World Rulemaking Triggers",
                "description": "Research Gatwick UAS, Southwest 1248 (GRF), Part-IS Cybersecurity, and A380 RECAT-EU in live EASA Easy Access Rules PDFs.",
                "part": "Part 2"
              },
              {
                "num": 5,
                "title": "Deliver a 4-Part Rulemaking Team Briefing",
                "description": "Present the real-world trigger, cited EASA rule, TSEEAC staff impact, and a 30-second class search challenge.",
                "part": "Part 2"
              }
            ]
          },
          "lessonPlan": {
            "title": "Session 5 Lesson Plan - Analyzing Regulatory Changes (EASA NPAs) & Real-World Rulemaking Case Studies",
            "summary": "Hour 1 introduces the 6-stage EASA Rulemaking Lifecycle, 4-point NPA triage, and paired Track-Diff objections. Hour 2 shifts to four real-world rulemaking case studies with live EASA PDF verification.",
            "parts": [
              {
                "num": "Part 1",
                "title": "6-Stage Rulemaking Lifecycle & 4-Point NPA Triage",
                "description": "Map EPAS → ToR → NPA → CRD → Opinion → ED Decision and learn how to scan a 200-page NPA in four focused steps."
              },
              {
                "num": "Part 2",
                "title": "Paired NPA Diff Analysis & 60-Second Staff Pitch",
                "description": "Compare baseline ATM/ANS.OR.A.045 and ATCO.D.055 against proposed NPA diffs, draft CRT comments, and pitch objections."
              },
              {
                "num": "Part 3",
                "title": "Real-World Rulemaking Investigation (4 Teams)",
                "description": "Teams investigate Gatwick UAS, Southwest GRF, Part-IS Cyber, and A380 RECAT-EU in live EASA PDFs."
              },
              {
                "num": "Part 4",
                "title": "Group Briefings & Live PDF Lookup Check",
                "description": "Teams deliver 4-part briefings without reading verbatim while classmates verify cited EASA codes live."
              }
            ]
          },
          "lessonContent": {
            "hero": {
              "title": "Multi-Source Incident Investigation & Root Cause Analysis",
              "subtitle": "Synthesizing ATC Transcripts, METAR Decodes, Maintenance Logs & Occurrence Reports • The Swiss Cheese Model",
              "image": "images/s3_m1_session5_investigation.jpg",
              "targetLevel": "CEFR B1–B2",
              "roleContext": "GSEA Aviation Safety & Airside Operations",
              "duration": "120 Minutes (2 Hours)"
            },
            "openingSession": {
              "tag": "Technical English • Module 1 • Session 5",
              "heading": "From Fragmented Field Evidence to Systematic Safety Findings",
              "lead": "When an aircraft suffers an airside occurrence—such as a pushback towbar failure, a low-speed runway excursion, or a ground servicing collision—the initial operational reports are almost always fragmented, stressful, and contradictory.",
              "body": "Air traffic control logs record rapid-fire radio transmissions; weather reports document gusty crosswinds and rain intensity; maintenance logbooks list deferred equipment items under the Minimum Equipment List (MEL); and frontline occurrence reports convey subjective pilot and driver perspectives. As technical officers and safety investigators, your mission is to piece together these disparate clues into an objective causal chain.\n\nKey Operational Baseline: Under European regulation (EU 376/2014), all mandatory occurrence reports (MORs) must be submitted within 72 hours of becoming aware of the event. On the ramp, towbar shear pins act as sacrificial safety devices: under excessive towing loads, the pin fractures cleanly to protect the aircraft nose gear strut from structural failure. On the runway, standing water exceeding 3 mm over more than 25% of the surface area officially classifies the asphalt as 'contaminated' under EASA CS-ADR-DSN rules. Finally, James Reason's Swiss Cheese Model separates dormant organizational flaws ('latent conditions', like maintenance deferrals or turnaround rush) from immediate human mistakes ('active failures', like delayed reverse thrust).",
              "diagnostic": {
                "title": "Incident Investigation Entry Spot-Check",
                "instructions": "Discuss these 4 essential investigation principles with your partner using the target sentence stems, then reveal the model answers.",
                "questions": [
                  {
                    "id": 1,
                    "q": "Using 'must be submitted within...', what is the statutory deadline under Regulation (EU) 376/2014 for filing an MOR?",
                    "answer": "Under Regulation (EU) 376/2014, an MOR must be submitted within 72 hours of becoming aware of the occurrence."
                  },
                  {
                    "id": 2,
                    "q": "Using 'designed to break in order to protect...', explain the sacrificial safety purpose of a towbar shear pin.",
                    "answer": "The shear pin is designed to break cleanly under abnormal towing loads in order to protect the nose gear strut from severe structural failure."
                  },
                  {
                    "id": 3,
                    "q": "Using 'exceeds' and 'classified as contaminated', state the EASA standing water threshold for asphalt runways.",
                    "answer": "When standing water depth exceeds 3 mm over more than 25% of the assessed surface, the runway is classified as contaminated."
                  },
                  {
                    "id": 4,
                    "q": "Using 'whereas' or 'on the other hand', contrast a dormant latent condition with an active failure in James Reason's model.",
                    "answer": "A latent condition is a dormant organizational or scheduling defect, whereas an active failure is an immediate frontline human slip."
                  }
                ]
              }
            },
            "photoExhibits": [
              {
                "id": "exhibit1",
                "title": "Exhibit 01 • Ramp Pushback Shear Pin Failure",
                "image": "images/s3_s5_ramp_pushback_shear.jpg",
                "badge": "Ramp Movement • Stand 14",
                "caption": "Close-up airside inspection of an airliner nose landing gear on a wet apron, showing a snapped towbar shear pin and the disconnected pushback tug stopped abruptly.",
                "details": "During pushback in torrential rain, the tug driver executed an aggressive steering angle while applying heavy braking. The calibrated shear pin broke as designed, but the sudden jolt caused the towbar head to graze the nose gear torque link.",
                "modelSpoken": "In the foreground, the broken towbar shear pin is lying on the wet concrete. The failure was triggered by an abrupt tug steering correction, resulting in immediate towbar separation. This mechanical failure stemmed from excessive torque, but the emergency disconnect prevented severe structural damage to the nose landing gear assembly."
              },
              {
                "id": "exhibit2",
                "title": "Exhibit 02 • Contaminated Runway Excursion into Turf",
                "image": "images/s3_s5_runway_excursion_turf.jpg",
                "badge": "Runway 14L • Rollout Phase",
                "caption": "Commercial airliner right main landing gear bogged down in soft grass beside the runway shoulder following rollout braking loss in heavy rain.",
                "details": "During landing rollout on Runway 14L with 4mm of standing water, the flight crew encountered sudden directional veering. The right main gear departed the paved runway shoulder, coming to rest in soft waterlogged turf.",
                "modelSpoken": "In this exhibit, the airliner right main gear is bogged down in the grass shoulder. The runway excursion was attributable to standing water on the asphalt, leading to dynamic hydroplaning and asymmetric braking. This active event was amplified by a deferred anti-skid defect noted in the technical logbook."
              },
              {
                "id": "exhibit3",
                "title": "Exhibit 03 • Engine Nacelle Strike by Ground Equipment",
                "image": "images/s3_s5_engine_cowling_strike.jpg",
                "badge": "Stand 22 • Servicing Bay",
                "caption": "Two airside safety technicians measure a 40cm composite nacelle scrape on a turbofan engine caused by an unchocked mobile belt loader.",
                "details": "While parked at Stand 22 during turnaround servicing, a mobile belt loader rolled forward during 35-knot wind gusts because the operator failed to set wheel chocks before walking away to collect baggage carts.",
                "modelSpoken": "Here we see two technicians using calipers to inspect deep gouge marks on the carbon-fiber engine nacelle. The impact stemmed from severe wind gusts acting on an unchocked belt loader, which caused the vehicle to roll forward into the engine. This active slip was driven by turnaround time pressure."
              }
            ],
            "dossier": {
              "title": "BEA/EASA Incident Dossier: Occurrence Dossier BEA/EASA-2024-089",
              "incident": "Toulouse-Blagnac Airfield Occurrence • Pushback Failure & Runway Excursion Causal Synthesis",
              "tabs": [
                {
                  "id": "atc",
                  "title": "Exhibit A: ATC Radio Transcript",
                  "badge": "Ground & Tower Frequency (121.9 / 118.1)",
                  "content": [
                    "14:22:15 [AFR182] - Blagnac Ground, Air France 182, Stand 14, request push and start, Information Echo.",
                    "14:22:20 [GND] - Air France 182, Blagnac Ground, pushback approved facing west, expect Runway 14L via Taxiway Bravo.",
                    "14:24:05 [AFR182] - Ground, Air France 182, hold push! The towbar shear pin just snapped. Towbar is disconnected.",
                    "14:24:12 [GND] - Air France 182, understood, hold position. Standby for airport operations inspection vehicle.",
                    "14:28:40 [TUG-LEAD] - Apron Operations, Tug 4, shear pin broke due to standing water slickness and sudden brake application. Aircraft nose gear visually clear.",
                    "14:52:10 [AFR182] - Blagnac Tower, Air France 182, on final approach Runway 14L, fully established.",
                    "14:52:18 [TWR] - Air France 182, cleared to land Runway 14L, wind 190 at 22 knots, gusting 34. Caution standing water on touchdown zone.",
                    "14:53:02 [AFR182] - Tower, Air France 182, we have veered right off the centerline onto the soft strip! Request immediate emergency assistance!"
                  ]
                },
                {
                  "id": "metar",
                  "title": "Exhibit B: Weather Decode (METAR/SPECI)",
                  "badge": "LFBO Weather Observation (14:30Z & 14:50Z)",
                  "content": [
                    "METAR LFBO 141430Z 19020G32KT 150V230 4500 +RA FEW008 BKN015 OVC030 14/13 Q1006 TEMPO 2500 +TSRA=",
                    "SPECI LFBO 141450Z 20024G36KT 3000 +TSRA BKN006 OVC012CB 13/13 Q1004 WS ALL RWY RWY 14L 4/5/5 100% STANDING WATER 4MM=",
                    "Operational Weather Decode:",
                    "• Wind: 200 degrees at 24 knots, gusting to 36 knots (crosswind component exceeds 20 knots on Runway 14L).",
                    "• Precipitation: Heavy thunderstorm (+TSRA) with active cumulonimbus clouds at 1,200 feet.",
                    "• Runway Condition: Runway 14L contaminated with 100% standing water depth averaging 4 mm (critical hydroplaning threshold).",
                    "• Windshear Alert: Low-level windshear warning active on all runway approach paths."
                  ]
                },
                {
                  "id": "techlog",
                  "title": "Exhibit C: Technical Maintenance Log",
                  "badge": "A320-200 F-GTAZ • Sector Defect Log Extract",
                  "content": [
                    "Item 01 [Date: 12 Oct]: Right Main Landing Gear Anti-Skid Valve #2 intermittent fault message (ECAM BRAKES ANTI-SKID).",
                    "Maintenance Action [12 Oct 22:30]: Troubleshooting performed. Part on backorder. Deferred under MEL Item 32-42-01A (Category C: 10-day rectification window).",
                    "Operational Constraint: Dispatch permitted under dry runway conditions with calculated stopping distance penalty +25%. Dispatch on contaminated runways requires explicit flight crew recalculation.",
                    "Item 02 [Date: 14 Oct 10:15]: Tire #3 (Right Outboard) tread depth measured at 2.1 mm (minimum certified limit is 2.0 mm). Signed off as serviceable for next sector.",
                    "Inspector Finding: Operating with marginal tire tread on a waterlogged runway reduces water channeling capacity by over 60%, drastically lowering the dynamic hydroplaning speed threshold."
                  ]
                },
                {
                  "id": "mor",
                  "title": "Exhibit D: Occurrence Statements (MOR)",
                  "badge": "Mandatory Occurrence Report Submissions",
                  "content": [
                    "Statement 1 • Captain (Air France 182):",
                    "'Touchdown was firm and on centerline. Upon selecting reverse thrust, the aircraft developed an uncontrollable right yaw. Brake pedal application produced zero deceleration response on the right side. The aircraft drifted sideways off the asphalt onto the grass shoulder at approximately 35 knots. Flight crew performed emergency engine shutdown.'",
                    "Statement 2 • Pushback Driver (Stand 14):",
                    "'We were operating under severe 20-minute turnaround delay pressure because the inbound flight was late. Ground frequency was jammed with traffic calls. As I began the turn on the wet taxiway, another catering truck crossed directly in front of our path. I applied emergency brakes, and the towbar shear pin snapped immediately.'",
                    "Statement 3 • Lead Line Technician:",
                    "'The replacement anti-skid valve was requested three days ago, but central logistics delayed the shipment. Under commercial scheduling pressure, the aircraft was cleared for flight despite the deteriorating weather forecast.'"
                  ]
                }
              ]
            },
            "languageClinic": {
              "title": "Language Clinic: Cause-and-Effect Connectors for Incident Investigation",
              "summary": "When presenting technical investigation findings, aviation safety specialists use precise causal markers to distinguish background origins, active sparks, direct outcomes, and logical consequences:",
              "connectorsTable": [
                {
                  "connector": "stemming from",
                  "function": "Points backward to systemic background origins",
                  "example": "The directional control failure was a systemic issue stemming from delayed maintenance.",
                  "tip": "Use for latent conditions: [Outcome] + stems from + [Latent condition]"
                },
                {
                  "connector": "triggered by",
                  "function": "Identifies the immediate active spark or frontline action",
                  "example": "The towbar shear pin fracture was triggered by sudden emergency brake application.",
                  "tip": "Use for the immediate initiator: [Failure] + was triggered by + [Active event]"
                },
                {
                  "connector": "resulting in",
                  "function": "Connects directly to the physical outcome or consequence",
                  "example": "Standing water created dynamic hydroplaning, resulting in runway excursion into soft turf.",
                  "tip": "Follow with noun or gerund (-ing): resulting in + damage / loss / excursion"
                },
                {
                  "connector": "attributable to",
                  "function": "Assigns operational responsibility or primary contributing factor",
                  "example": "The pushback communication breakdown was attributable to ground frequency congestion.",
                  "tip": "Formal passive structure: [Event] + is attributable to + [Cause]"
                },
                {
                  "connector": "consequently",
                  "function": "Introduces a logical operational sequence or enforcement effect",
                  "example": "Runway 14L was contaminated; consequently, landing distance increased by over 25%.",
                  "tip": "Use with semi-colon or at start of sentence: Consequently, ..."
                }
              ],
              "drills": [
                {
                  "id": 1,
                  "prompt": "1. The towbar shear pin fracture was __________ the tug driver's sudden application of emergency brakes on the wet apron.",
                  "options": [
                    "triggered by",
                    "stemming from",
                    "consequently"
                  ],
                  "correct": "triggered by",
                  "rationale": "Emergency braking is the immediate physical catalyst that broke the pin."
                },
                {
                  "id": 2,
                  "prompt": "2. Operating with a deferred anti-skid valve was a latent risk __________ logistics delays in delivering replacement parts.",
                  "options": [
                    "attributable to",
                    "resulting in",
                    "stemming from"
                  ],
                  "correct": "stemming from",
                  "rationale": "'Stemming from' points back to the dormant root organizational cause (logistics delay)."
                },
                {
                  "id": 3,
                  "prompt": "3. The aircraft experienced dynamic hydroplaning at 85 knots, __________ an uncontrollable veer onto the unpaved grass shoulder.",
                  "options": [
                    "resulting in",
                    "triggered by",
                    "stemming from"
                  ],
                  "correct": "resulting in",
                  "rationale": "'Resulting in' links the physical loss of friction directly to the ensuing runway excursion."
                },
                {
                  "id": 4,
                  "prompt": "4. The apron vehicle crossing incident was __________ severe radio frequency congestion on the ground control channel.",
                  "options": [
                    "consequently",
                    "attributable to",
                    "resulting in"
                  ],
                  "correct": "attributable to",
                  "rationale": "'Attributable to' correctly assigns causative responsibility to the congested radio frequency."
                },
                {
                  "id": 5,
                  "prompt": "5. The runway standing water depth reached 4 mm; __________, the aerodrome operator suspended flight operations on Runway 14L.",
                  "options": [
                    "stemming from",
                    "consequently",
                    "triggered by"
                  ],
                  "correct": "consequently",
                  "rationale": "'Consequently' introduces the logical regulatory safety decision taken as an effect."
                }
              ]
            },
            "swissCheeseMatrix": {
              "title": "The Swiss Cheese Model: Root Cause Synthesis Matrix",
              "layers": [
                {
                  "category": "Layer 1 • Latent Organizational Failures",
                  "badge": "Management & Policy Decisions",
                  "items": [
                    "Turnaround time compression policy creating unsafe operational rush on ramp teams.",
                    "Central parts logistics delay leaving the anti-skid valve deferred for three consecutive days.",
                    "Inadequate cross-wind dispatch thresholds for aircraft carrying deferred braking systems under MEL."
                  ]
                },
                {
                  "category": "Layer 2 • Local Working Conditions",
                  "badge": "Environmental & Physical Workspace",
                  "items": [
                    "Torrential rainfall producing 4mm of standing water across the touchdown zone of Runway 14L.",
                    "36-knot crosswind gusts and low-level windshear disrupting rollout directional control.",
                    "Radio frequency congestion on ground control causing coordination delays during apron maneuvers."
                  ]
                },
                {
                  "category": "Layer 3 • Active Failures & Unsafe Acts",
                  "badge": "Frontline Human Errors",
                  "items": [
                    "Pushback driver applied sudden emergency braking during a wet turn without warning flight crew.",
                    "Flight crew continued landing approach despite runway standing water exceeding MEL limitations.",
                    "Ground handling vehicle crossed active pushback lane without situational clearance."
                  ]
                },
                {
                  "category": "Layer 4 • Defenses & Mitigations",
                  "badge": "Barriers That Held or Failed",
                  "items": [
                    "Towbar shear pin fractured cleanly as designed, preventing catastrophic landing gear tear-off (Held).",
                    "Pavement grooving and friction drainage overwhelmed by extreme rainfall rate (Failed).",
                    "Airport Fire Rescue (RFFS) deployed to grass shoulder in 75 seconds without injuries (Held)."
                  ]
                }
              ]
            },
            "debriefTask": {
              "title": "Executive Debriefing to the Airport Safety Directorate",
              "leadPrompt": "Deliver a concise 2-minute oral presentation summarizing the findings of your investigation team.",
              "structureSteps": [
                "1. Occurrence Overview: State the date, location, aircraft, and the primary sequence of events.",
                "2. Causal Analysis: Use cause-and-effect connectors to link latent failures with active triggers.",
                "3. Regulatory Compliance: Cite relevant EASA rules (Regulation EU 139/2014 & EU 376/2014).",
                "4. Preventive Safety Recommendations: Propose 2 concrete operational mitigations to prevent recurrence."
              ],
              "modelDebriefScript": "Good morning members of the Safety Directorate. Our investigation team has completed the multi-source analysis of Occurrence 2024-089 involving Air France 182 at Toulouse-Blagnac. \n\nThe initial towbar shear pin fracture at Stand 14 was triggered by sudden emergency braking during pushback, resulting in temporary departure delay. While the mechanical pin fractured as designed to protect the nose landing gear, this incident was attributable to commercial turnaround pressure and vehicle congestion on the ramp.\n\nSubsequently, during landing rollout on Runway 14L, the aircraft experienced an uncontrollable runway excursion into the soft turf. This loss of directional control stemmed from heavy rain producing 4mm of standing water, which led to dynamic hydroplaning. However, this active event was heavily compounded by a latent organizational condition: the aircraft was operating with a deferred anti-skid valve and marginal tire tread under MEL, despite severe weather warnings. \n\nUnder Regulation (EU) 376/2014, our team submits two formal safety recommendations: first, mandatory cross-checks prohibiting dispatch with deferred braking components when contaminated runways are forecast; and second, enhanced ramp telematics to enforce vehicle separation during pushback operations.",
              "peerChecklist": [
                {
                  "id": 1,
                  "label": "Did the speaker clearly distinguish latent organizational conditions from active frontline errors using the Swiss Cheese model?"
                },
                {
                  "id": 2,
                  "label": "Were cause-and-effect connectors (stemming from, triggered by, resulting in, attributable to, consequently) used accurately?"
                },
                {
                  "id": 3,
                  "label": "Did the debrief cite relevant regulatory standards (Regulation EU 376/2014 and EU 139/2014)?"
                },
                {
                  "id": 4,
                  "label": "Did the speaker propose 2 concrete, realistic safety recommendations rather than merely assigning frontline blame?"
                }
              ],
              "peerCoaching": {
                "evaluator": "Student B (Safety Board Evaluator): 'Your explanation of the shear pin fracture and runway excursion was very clear and well-paced. However, you didn't emphasize the latent organizational condition regarding the deferred anti-skid valve under MEL. Remember to cite Regulation EU 376/2014 when presenting mandatory dispatch limits.'",
                "speaker": "Student A (Lead Investigator): 'Thank you for that feedback. I will make sure to link the logistics delay directly to the latent failure layer and reference EU 376/2014 in our final recommendations.'"
              }
            },
            "safetyCheck": {
              "title": "Activity 5: Safety Check: What is the Systemic Risk?",
              "summary": "Review the 4 questions in the Safety Check table to synthesize incident findings and systemic safety decisions.",
              "rows": [
                {
                  "question": "1. What is the systemic problem?",
                  "answer": "Air France 182 suffered a pushback shear pin fracture on Stand 14 and a subsequent runway excursion on Runway 14L during severe rain with 4 mm standing water, compounded by a deferred anti-skid valve and marginal tire tread."
                },
                {
                  "question": "2. What could happen if uncorrected?",
                  "answer": "Operating transport-category aircraft with deferred braking systems on contaminated runways risks catastrophic high-speed overrun, gear collapse, and multi-vehicle apron collisions during congested turnarounds."
                },
                {
                  "question": "3. How do we fix it?",
                  "answer": "Enforce strict dispatch limits prohibiting flights with deferred MEL braking items when contaminated runways are forecast, mandate aerodrome water depth friction sweeps, and install GPS apron transponders on all ground service vehicles."
                },
                {
                  "question": "4. Directorate Decision",
                  "answer": "Issue mandatory safety directives under Regulation (EU) 376/2014: restrict Category C MEL dispatch under adverse weather, require immediate 72-hour MOR filing, and audit ground handler apron driving protocols."
                }
              ]
            },
            "rulesToReality": {
              "title": "Rules to Reality: The 60-Second Investigator's Verdict",
              "prompt": "Without looking at your notes, turn to your partner and explain in 60 seconds: 'Why did AF182 end up on the grass?' You must use at least 2 cause-and-effect connectors and mention one latent failure."
            }
          },
          "revision": {
            "title": "Session 5 Vocabulary • EASA Rulemaking, NPAs & Emerging Aviation Risks",
            "summary": "14 essential acronyms and plain-English terms covering the EASA rulemaking process, NPA consultation tools, GRF, Part-IS, UAS zones, and RECAT-EU.",
            "terms": [
              {
                "num": "01",
                "term": "CBT (Computer-Based Training)",
                "definition": "Self-paced digital training modules used to review theoretical procedures or human factors between simulator sessions.",
                "part": "Hour 1"
              },
              {
                "num": "02",
                "term": "CRD (Comment-Response Document)",
                "definition": "The official report published by EASA after an NPA consultation, answering stakeholder comments and explaining rule revisions.",
                "part": "Hour 1"
              },
              {
                "num": "03",
                "term": "CRT (Comment Response Tool)",
                "definition": "EASA's online platform where aviation authorities, unions, ANSPs, and engineers submit comments on draft NPAs.",
                "part": "Hour 1"
              },
              {
                "num": "04",
                "term": "ED Decision",
                "definition": "Executive Director Decision; the legal instrument by which EASA adopts or amends Soft Law (AMC and GM).",
                "part": "Hour 1"
              },
              {
                "num": "05",
                "term": "EPAS",
                "definition": "European Plan for Aviation Safety; EASA's 5-year strategic safety plan identifying key hazards and future rulemaking tasks.",
                "part": "Hour 1"
              },
              {
                "num": "06",
                "term": "GRF / RCR / RWYCC",
                "definition": "Global Reporting Format; standardized Runway Condition Report (RCR) assigning a Runway Condition Code (0–6) per runway third.",
                "part": "Hour 2"
              },
              {
                "num": "07",
                "term": "ISMS (Part-IS)",
                "definition": "Information Security Management System; mandatory EASA framework protecting aviation systems against cyber threats.",
                "part": "Hour 2"
              },
              {
                "num": "08",
                "term": "NPA",
                "definition": "Notice of Proposed Amendment; a draft regulatory change published by EASA for public stakeholder consultation (8–12 weeks).",
                "part": "Hour 1"
              },
              {
                "num": "09",
                "term": "Opinion (EASA Opinion)",
                "definition": "EASA's formal legislative recommendation sent to the European Commission to adopt or amend binding EU Hard Law.",
                "part": "Hour 1"
              },
              {
                "num": "10",
                "term": "Proportionality",
                "definition": "The regulatory principle that administrative and technical requirements should match the actual size and risk of an operation.",
                "part": "Hour 1"
              },
              {
                "num": "11",
                "term": "RECAT-EU",
                "definition": "European Wake Turbulence Re-categorisation; refined 6-category wake spacing standards improving safety and airport capacity.",
                "part": "Hour 2"
              },
              {
                "num": "12",
                "term": "RIA (Regulatory Impact Assessment)",
                "definition": "The section of an NPA analyzing the safety benefits, financial costs, staffing burden, and environmental effects of a proposed rule.",
                "part": "Hour 1"
              },
              {
                "num": "13",
                "term": "ToR (Terms of Reference)",
                "definition": "The founding charter defining the objectives, scope, and schedule of an EASA rulemaking task before an NPA is drafted.",
                "part": "Hour 1"
              },
              {
                "num": "14",
                "term": "UAS Geographical Zone",
                "definition": "A defined volume of airspace around airports or critical infrastructure where drone operations are restricted or prohibited.",
                "part": "Hour 2"
              },
              {
                "num": "15",
                "term": "NPA (Notice of Proposed Amendment)",
                "definition": "A public consultation document issued by EASA proposing new rules or changes to existing regulations, AMC, or GM.",
                "part": "Hour 1"
              },
              {
                "num": "16",
                "term": "CRD (Comment-Response Document)",
                "definition": "An EASA publication summarizing stakeholder feedback on an NPA and explaining how comments were addressed.",
                "part": "Hour 1"
              },
              {
                "num": "17",
                "term": "RIA (Regulatory Impact Assessment)",
                "definition": "An evaluation of the safety, economic, environmental, and social effects of a proposed regulatory change.",
                "part": "Hour 1"
              },
              {
                "num": "18",
                "term": "EASA Opinion",
                "definition": "A formal legislative proposal sent by EASA to the European Commission to amend EU aviation regulations.",
                "part": "Hour 1"
              },
              {
                "num": "19",
                "term": "Implementing Rule (IR)",
                "definition": "A legally binding regulation adopted by the European Commission that must be complied with across EU Member States.",
                "part": "Hour 1"
              },
              {
                "num": "20",
                "term": "Explanatory Note",
                "definition": "The introductory section of an NPA that outlines the background, safety issue, and objectives of the proposed change.",
                "part": "Hour 1"
              },
              {
                "num": "21",
                "term": "Stakeholder Consultation",
                "definition": "The formal period during which airlines, aerodromes, ANSPs, and authorities submit comments on a draft NPA.",
                "part": "Hour 1"
              },
              {
                "num": "22",
                "term": "Transition Period",
                "definition": "The defined timeframe allowing organizations to adapt procedures and systems before a new rule becomes mandatory.",
                "part": "Hour 1"
              },
              {
                "num": "23",
                "term": "Emerging Risk",
                "definition": "A new or evolving safety threat driven by novel technologies, traffic growth, or changing operational environments.",
                "part": "Hour 2"
              },
              {
                "num": "24",
                "term": "UAS / Drone Integration",
                "definition": "The safe incorporation of unmanned aircraft systems into shared airspace and aerodrome environments.",
                "part": "Hour 2"
              },
              {
                "num": "25",
                "term": "Vertiport Operations",
                "definition": "Aerodrome infrastructure and procedures designed specifically for electric vertical takeoff and landing (eVTOL) aircraft.",
                "part": "Hour 2"
              },
              {
                "num": "26",
                "term": "Lithium-Ion Battery Fire",
                "definition": "A high-energy thermal runaway event requiring specialized firefighting and containment procedures.",
                "part": "Hour 2"
              },
              {
                "num": "27",
                "term": "Cyber Resilience",
                "definition": "The ability of aviation IT and operational systems to withstand, detect, and recover from cyberattacks.",
                "part": "Hour 2"
              },
              {
                "num": "28",
                "term": "GNSS Interference / Spoofing",
                "definition": "Intentional or unintentional disruption or falsification of satellite navigation signals affecting approach and surface ops.",
                "part": "Hour 2"
              },
              {
                "num": "29",
                "term": "SAF (Sustainable Aviation Fuel) Handling",
                "definition": "Storage, refueling, and quality-control procedures for low-carbon aviation fuels at aerodromes.",
                "part": "Hour 2"
              },
              {
                "num": "30",
                "term": "Climate Adaptation",
                "definition": "Updating aerodrome design and winter/storm procedures to cope with more frequent extreme weather events.",
                "part": "Hour 2"
              }
            ]
          },
          "materials": {
            "videos": [
              {
                "title": "Video 1: James Reason Explains the Swiss Cheese Model",
                "channel": "Cengiz Turkoglu",
                "duration": "6 mins",
                "videoId": "KND5py-z8yI",
                "watchUrl": "https://www.youtube.com/watch?v=KND5py-z8yI",
                "embedUrl": "https://www.youtube-nocookie.com/embed/KND5py-z8yI",
                "caption": "Professor James Reason explains how latent organisational conditions and active frontline slips align across defensive layers.",
                "part": "Part 1"
              },
              {
                "title": "Video 2: What Is Hydroplaning in Aviation? Wet Runway Landings",
                "channel": "Sciborg",
                "duration": "7 mins",
                "videoId": "O_sixyPWUbE",
                "watchUrl": "https://www.youtube.com/watch?v=O_sixyPWUbE",
                "embedUrl": "https://www.youtube-nocookie.com/embed/O_sixyPWUbE",
                "caption": "Clear breakdown of standing water depth, dynamic hydroplaning physics, braking friction loss, and runway excursion risk.",
                "part": "Part 2"
              },
              {
                "title": "Video 3: Why Does an Aircraft Towbar Shear During Pushback?",
                "channel": "Cockpit Effex",
                "duration": "5 mins",
                "videoId": "TCTgZq6ZQ44",
                "watchUrl": "https://www.youtube.com/watch?v=TCTgZq6ZQ44",
                "embedUrl": "https://www.youtube-nocookie.com/embed/TCTgZq6ZQ44",
                "caption": "Ramp engineering explanation of how calibrated towbar shear pins fracture under overload to protect the nose landing gear.",
                "part": "Part 3"
              }
            ],
            "articles": [
              {
                "topic": "Systemic Accident Investigation",
                "sourceTag": "Skybrary • Safety Analysis",
                "heading": "Deconstructing the Swiss Cheese Model: Latent Failures vs. Active Errors in Airside Incidents",
                "title": "Deconstructing the Swiss Cheese Model: Latent Failures vs. Active Errors in Airside Incidents",
                "snippet": "Examining how organizational pressures, deferred maintenance decisions, and environmental triggers align to penetrate airside safety defenses.",
                "summary": "Examining how organizational pressures, deferred maintenance decisions, and environmental triggers align to penetrate airside safety defenses.",
                "readTime": "5 min read",
                "url": "https://skybrary.aero/articles/swiss-cheese-model",
                "content": [
                  "In modern technical aviation investigation, searching for a single person to blame following an incident is recognized as an obsolete and counterproductive approach. Pioneered by British psychologist James Reason, the Swiss Cheese Model illustrates that commercial aviation systems are protected by multiple defensive layers: engineered physical barriers, automated computer warnings, regulatory procedures, and certified human training.",
                  "Each defensive layer is represented as a slice of Swiss cheese. The holes in each slice represent flaws or weaknesses. Under normal conditions, these holes do not align, and a hazard is successfully blocked by one of the remaining solid slices. An accident occurs only when the holes across every defensive barrier momentarily align in an unbroken trajectory, allowing a hazard to pass directly to an adverse outcome.",
                  "Crucially, the model distinguishes between active errors and latent failures. Active errors are unsafe acts—such as a pilot misreading an airspeed tape or a pushback driver applying abrupt brakes—committed by frontline personnel whose consequences are felt almost instantly. In contrast, latent failures are managerial or organizational decisions—such as trimming maintenance budgets, delaying parts supply, or establishing unrealistic turnaround schedules—that lie dormant within the system for weeks or months until triggered by operational stress.",
                  "Modern safety investigators focus their deepest scrutiny on latent conditions. By identifying and patching the organizational weaknesses that permitted the frontline error to occur, civil aviation authorities engineer robust systemic defenses that prevent future recurrence across global airline fleets."
                ],
                "takeaways": [
                  "Aviation occurrences result from the alignment of multiple systemic weaknesses across defensive layers.",
                  "Active errors represent immediate frontline slips, while latent failures represent dormant organizational decisions.",
                  "Effective investigation focuses on repairing latent organizational flaws rather than assigning individual blame."
                ],
                "vocab": [
                  "Swiss Cheese Model",
                  "Defensive Barrier",
                  "Latent Failure",
                  "Active Error",
                  "Systemic Vulnerability"
                ]
              },
              {
                "topic": "European Aviation Safety Law",
                "sourceTag": "EASA Regulation (EU) 376/2014",
                "heading": "Mandatory Occurrence Reporting (Regulation EU 376/2014): Cultivating a Just Safety Culture",
                "title": "Mandatory Occurrence Reporting (Regulation EU 376/2014): Cultivating a Just Safety Culture",
                "snippet": "How European occurrence reporting frameworks protect aviation professionals from prosecution while creating transparent safety data sharing across member states.",
                "summary": "How European occurrence reporting frameworks protect aviation professionals from prosecution while creating transparent safety data sharing across member states.",
                "readTime": "5 min read",
                "url": "https://www.easa.europa.eu/en/domains/aerodromes",
                "content": [
                  "Aviation safety relies fundamentally on the open, transparent reporting of minor operational discrepancies, near-misses, and technical anomalies before they escalate into catastrophic accidents. Under European Commission Regulation (EU) No 376/2014, all licensed aviation professionals—including pilots, air traffic controllers, ground handlers, and maintenance technicians—are legally obligated to report safety occurrences.",
                  "To ensure that professionals report incidents without fear of disciplinary retaliation or criminal prosecution, European law codifies the principles of 'Just Culture.' Under a Just Culture framework, frontline personnel who report an honest mistake or operational slip are guaranteed legal protection and anonymity. Disciplinary or judicial action is strictly reserved for cases of deliberate sabotage, willful misconduct, or gross negligence.",
                  "Reports submitted under the Mandatory Occurrence Reporting (MOR) system are funneled into the European Coordination Centre for Accident and Incident Reporting Systems (ECCAIRS). This central database pools millions of de-identified occurrence records across all EU member states, allowing safety analysts to detect subtle fleet-wide trends—such as a specific valve failure rate or a localized runway surface degradation—long before an accident occurs."
                ],
                "takeaways": [
                  "Regulation (EU) 376/2014 establishes mandatory reporting of safety-related aviation occurrences.",
                  "A Just Culture framework protects honest reporters from disciplinary action and criminal prosecution.",
                  "De-identified occurrence data is pooled across Europe in ECCAIRS to detect emerging safety trends."
                ],
                "vocab": [
                  "Occurrence Reporting (MOR)",
                  "Just Culture",
                  "Gross Negligence",
                  "De-Identified Data",
                  "Safety Trend Analysis"
                ]
              }
            ],
            "grammar": {
              "title": "Rulemaking & NPA Modals (Shall / Should / May)",
              "badge": "B2 Functional Technical Grammar Focus",
              "patternTitle": "Expressing Causal Chains & Chronological Sequence",
              "formula": "STEM FROM [LATENT CAUSE] • BE TRIGGERED BY [ACTIVE ERROR] • RESULT IN [CONSEQUENCE] • BE ATTRIBUTABLE TO [UNDERLYING FACTOR]",
              "rulesTitle": "Core Causal Prepositions & Sequence Markers",
              "rules": [
                "<strong style=\"color: #1e293b;\">1. STEM FROM + Noun / Gerund:</strong> Indicates the deep or original background cause (<span style=\"font-weight: 700; color: #c0684f;\">stemmed from maintenance delay</span>, <span style=\"font-weight: 700; color: #c0684f;\">stems from poor scheduling</span>).",
                "<strong style=\"color: #1e293b;\">2. BE TRIGGERED BY + Noun:</strong> Pinpoints the immediate catalyst or active spark (<span style=\"font-weight: 700; color: #c0684f;\">was triggered by sudden braking</span>, <span style=\"font-weight: 700; color: #c0684f;\">triggered by an abrupt turn</span>).",
                "<strong style=\"color: #1e293b;\">3. RESULT IN + Noun / Gerund:</strong> Connects a cause to its direct physical outcome (<span style=\"font-weight: 600; color: #334155;\">resulted in shear pin failure</span>, <span style=\"font-weight: 600; color: #334155;\">resulting in runway excursion</span>).",
                "<strong style=\"color: #1e293b;\">4. BE ATTRIBUTABLE TO + Noun:</strong> Formally assigns operational responsibility (<span style=\"font-weight: 600; color: #334155;\">is attributable to standing water</span>, <span style=\"font-weight: 600; color: #334155;\">attributable to cognitive fatigue</span>).",
                "<strong style=\"color: #1e293b;\">5. CHRONOLOGICAL CONNECTORS:</strong> Staging sequence clearly (<span style=\"font-weight: 600; color: #334155;\">Prior to pushback</span>, <span style=\"font-weight: 600; color: #334155;\">Simultaneously</span>, <span style=\"font-weight: 600; color: #334155;\">Subsequently</span>, <span style=\"font-weight: 600; color: #334155;\">In the final sequence</span>)."
              ],
              "trap": "<strong>⚠️ Preposition & Directionality Trap:</strong> Never say <em>result of</em> when using a verb—always say <strong>resulted in</strong> (cause → effect) or <strong>resulted from</strong> (effect ← cause). Also, remember that <em>stem from</em> points backward to an origin, whereas <em>lead to</em> points forward to a consequence.",
              "examplesTitle": "Authentic Occurrence Debrief Examples",
              "examples": [
                "The aerodrome operator shall update the Aerodrome Manual within 90 days.",
                "Operators should implement telematics monitoring; they may phase in geofencing by zone."
              ],
              "rule": "Distinguish proposed binding obligations (shall) from advisory AMC/GM (should) and optional measures (may) in EASA NPAs."
            },
            "resources": [
              {
                "url": "https://www.skybrary.aero/organisations/bureau-denquetes-et-danalyses-pour-la-securite-de-laviation-civile-bea",
                "tag": "01 • Accident Investigation Authority",
                "name": "Bureau d'Enquêtes et d'Analyses (BEA)",
                "desc": "Official French civil aviation safety investigation authority publishing comprehensive occurrence reports and safety recommendations.",
                "part": "Part 1"
              },
              {
                "url": "https://www.eurocontrol.int",
                "tag": "02 • European Safety Improvement Hub",
                "name": "Eurocontrol Safety Improvement Initiatives",
                "desc": "European air navigation safety portal detailing runway safety, incident reporting benchmarks, and operational risk mitigation.",
                "part": "Part 2"
              },
              {
                "url": "https://www.faa.gov/regulations_policies/handbooks_manuals/aviation",
                "tag": "03 • Airside Safety & Standards",
                "name": "FAA Airport Safety & Standards Hub",
                "desc": "Technical directives, runway friction benchmarks, and airport operations safety management system guidelines.",
                "part": "Part 3"
              }
            ],
            "quizTitle": "Incident Investigation & Root Cause Analysis Scenario Quiz",
            "quizSubtitle": "5 Operational Scenarios • Causal Reasoning, Swiss Cheese Layers & Regulatory Decision-Making",
            "quizQuestions": [
              {
                "question": "Under the Swiss Cheese Model, how is a delayed replacement of a critical component in central logistics classified?",
                "options": [
                  "A Latent Failure within organizational planning",
                  "An Active Error committed by the pilot",
                  "An unpreventable Act of God",
                  "A secondary physical defense barrier"
                ],
                "correct": 0,
                "explanation": "Decisions regarding parts storage, scheduling, and staffing made well in advance of flight operations represent Latent Failures that lie dormant until triggered."
              },
              {
                "question": "Which causal phrase correctly links an operational cause to its physical outcome in formal investigation reporting?",
                "options": [
                  "The sudden braking resulted in shear pin failure.",
                  "The sudden braking resulted of shear pin failure.",
                  "The sudden braking stemmed to shear pin failure.",
                  "The sudden braking was triggered to shear pin failure."
                ],
                "correct": 0,
                "explanation": "The correct grammatical formula is 'result in + consequence' (cause → consequence). 'Result of' is a noun phrase, not a verb construction."
              },
              {
                "question": "What is the primary operational purpose of a calibrated towbar shear pin?",
                "options": [
                  "To break cleanly under abnormal torque to protect the nose landing gear from structural failure",
                  "To lock the tug wheels permanently in position during heavy rain",
                  "To increase ground vehicle speed during tight turnarounds",
                  "To measure runway friction during pushback operations"
                ],
                "correct": 0,
                "explanation": "A shear pin is an engineered sacrificial safety barrier designed to fail under excessive stress, preventing catastrophic structural tearing of the aircraft nose gear."
              },
              {
                "question": "Under Regulation (EU) 376/2014 Just Culture principles, which condition is NOT protected from prosecution?",
                "options": [
                  "Deliberate sabotage or gross negligence",
                  "An honest human slip reported within 72 hours",
                  "An unintentional miscommunication between controller and flight crew",
                  "An inadvertent taxiway navigation error reported voluntarily"
                ],
                "correct": 0,
                "explanation": "Just Culture guarantees protection for honest reporting and unintentional human errors, but strictly excludes willful violations, sabotage, or gross negligence."
              },
              {
                "question": "When is an aerodrome runway officially classified as 'contaminated' by standing water?",
                "options": [
                  "When over 25% of the surface area is covered by standing water over 3 mm deep",
                  "When light rain is falling regardless of water depth",
                  "Only when runway lighting fixtures are completely submerged",
                  "Whenever crosswind velocity exceeds 15 knots"
                ],
                "correct": 0,
                "explanation": "Under international aerodrome standards, a runway is contaminated when more than 25% of its surface is covered by standing water, slush, or snow exceeding 3 mm depth."
              }
            ],
            "easaDocs": [
              {
                "title": "Easy Access Rules for ATM/ANS — Regulation (EU) 2017/373",
                "description": "ATM/ANS.OR.A.045 functional system changes & ATS.TR.210 wake turbulence separation.",
                "url": "https://powerforcemotiondrive-pixel.github.io/ENAC_docs/EASA/EASA_EAR_ATM-ANS.pdf"
              },
              {
                "title": "Easy Access Rules for ATCO Licensing — Regulation (EU) 2015/340",
                "description": "ATCO.D.055 unit refresher training & STD requirements.",
                "url": "https://powerforcemotiondrive-pixel.github.io/ENAC_docs/EASA/EASA_EAR_ATCO_Licensing_Certification_Nov2026.pdf"
              },
              {
                "title": "Easy Access Rules for Aerodromes — Regulation (EU) No 139/2014",
                "description": "ADR.OPS.A.060 / B.035 (GRF) & ADR.OPS.B.015 (UAS monitoring).",
                "url": "https://powerforcemotiondrive-pixel.github.io/ENAC_docs/EASA/EASA_EAR_Aerodromes_139-2014_Apr2022.pdf"
              },
              {
                "title": "Easy Access Rules for SERA — Regulation (EU) No 923/2012",
                "description": "Wake turbulence separation & airspace rulemaking cross-checks.",
                "url": "https://powerforcemotiondrive-pixel.github.io/ENAC_docs/EASA/EASA_EAR_SERA.pdf"
              }
            ],
            "tip": {
              "title": "Reading Tip • EASA NPAs",
              "content": "Read the Explanatory Note before the rule text to understand the safety problem the NPA is solving."
            }
          }
        },
        "6": {
          "session": 6,
          "title": "Capstone Simulation — Operational Incident & Executive Briefing",
          "overview": {
            "intro": "Session 6 brings together every regulatory and English communication skill from Sessions 1–5 into a final operational synthesis: an 08:15 UTC Crisis Room & 3-Minute Executive Briefing in Hour 1, followed by a Written CAP Memo & 6-Round Cross-Module EASA Speed-Lookup Relay in Hour 2.",
            "whyItMatters": "A senior executive in an operational crisis does not want a 20-minute lecture on EU law. They need to know what broke, what law was broken, who must be notified within 72 hours, and whether flights can land safely tonight.",
            "keyTerms": [
              {
                "term": "ADS-B",
                "ipa": "/ˌeɪ.diː.esˈbiː/",
                "definition": "Automatic Dependent Surveillance–Broadcast; satellite-based surveillance technology broadcasting aircraft position and velocity to ATC."
              },
              {
                "term": "CAT II ILS",
                "ipa": "/kæt tuː ˌaɪ.elˈes/",
                "definition": "Category II Instrument Landing System; precision approach procedure permitting landings down to a 30 m decision height and 300 m RVR."
              },
              {
                "term": "Degraded Mode",
                "ipa": "/dɪˈɡreɪ.dɪd məʊd/",
                "definition": "Operating an ATM or airport system with reduced technical capability (e.g., procedural separation after radar failure)."
              },
              {
                "term": "Firmware Rollback",
                "ipa": "/ˈfɜːm.weər ˈrəʊl.bæk/",
                "definition": "Reverting device software back to an earlier version; in ATM systems, this is a functional system change requiring formal safety control."
              },
              {
                "term": "Go-Around (Missed Approach)",
                "ipa": "/ˈɡəʊ.ə.raʊnd/",
                "definition": "A standard safety manoeuvre where a pilot aborts a landing approach and climbs away when safe landing conditions are not assured."
              },
              {
                "term": "LVP (Low Visibility Procedures)",
                "ipa": "/ˌel.viːˈpiː/",
                "definition": "Special airport and ATC safeguards (extra holding-point protection, stop-bars, reduced ground traffic) activated in fog or low RVR."
              },
              {
                "term": "Mandatory Occurrence Report",
                "ipa": "/ˈmæn.də.tər.i əˈkʌr.əns rɪˈpɔːt/",
                "definition": "A legally required safety report under Reg. (EU) No 376/2014 that shall be sent to DSAC within 72 hours of a significant safety event."
              },
              {
                "term": "Procedural Separation",
                "ipa": "/prəˈsiː.dʒər.əl ˌsep.əˈreɪ.ʃən/",
                "definition": "Non-radar air traffic separation based on time, altitude, DME distance, and position reports when surveillance displays fail."
              },
              {
                "term": "Regression Testing",
                "ipa": "/rɪˈɡreʃ.ən ˈtes.tɪŋ/",
                "definition": "Technical verification testing performed after a software or firmware patch to ensure existing safety functions still work properly."
              },
              {
                "term": "Stop-Bars",
                "ipa": "/stɒp bɑːz/",
                "definition": "Row of red in-pavement lights across a taxiway holding position that aircraft and vehicles shall not cross when illuminated."
              }
            ],
            "speakingTask": {
              "title": "Hour 1 & Hour 2 • 08:15 UTC Executive Briefing, CAP Memo & Speed-Lookup Relay",
              "instructions": "In Hour 1, interrogate four live EASA PDFs in pairs to resolve the 08:15 UTC Sector East crisis (radar blackout, CAT II vehicle incursion, unapproved firmware patch) and deliver a 3-minute plain-English briefing to the Head of Unit / DSAC Inspector. In Hour 2, draft a 120–150 word DSAC CAP Action Memo and race through the 6-round cross-module lookup relay.",
              "document": {
                "title": "Session 6 Capstone Worksheet: Operational Incident & Executive Briefing",
                "subtitle": "08:15 UTC Crisis Brief, 20-Point APC Rubric, DSAC CAP Memo & 6-Round Speed-Lookup Relay",
                "filename": "GSEA_S3_M1_S6_Lesson_Worksheet.pdf",
                "path": "docs/GSEA_S3_M1_S6_Lesson_Worksheet.pdf",
                "moodleNote": "Also available via the Worksheet button at the top of Session 6"
              },
              "requirements": [
                "Identify mandatory 72-hour occurrence reporting triggers under Reg. (EU) No 376/2014 & Reg. 2015/1018.",
                "Cite ATM/ANS.OR.A.045 against unapproved firmware patches and informal rollbacks.",
                "Deliver a 3-minute plain-English briefing without reading verbatim from the screen."
              ],
              "statements": {
                "group1": "0:00–1:00 Operational Facts & 72h Deadlines: Primary radar/ADS-B loss >4 min, A320 go-around, CAT II vehicle incursion (Reg. 376/2014).",
                "group2": "1:00–2:00 Illegal Acts: Unapproved 06:00 UTC firmware patch and Supervisor's proposed 'quiet rollback' violate Hard Law (ATM/ANS.OR.A.045).",
                "group3": "2:00–3:00 Safe Operations Tonight: Procedural non-radar separation (SERA.8015 / ATS.OR.135) and LVP suspension/restrictions (ADR.OPS.B.045)."
              },
              "usefulPhrases": [
                "At 08:15 UTC during CAT II LVP, primary radar and ADS-B data dropped for 4 minutes, triggering mandatory 72-hour reporting to DSAC.",
                "Uploading an unapproved firmware patch and rolling it back quietly violates Hard Law (shall) under ATM/ANS.OR.A.045.",
                "Until surveillance and holding-point controls are verified, LVP operations shall be suspended under ADR.OPS.B.045 and procedural separation applied under SERA.8015."
              ]
            },
            "document": {
              "title": "Session 6 Capstone Worksheet: Operational Incident & Executive Briefing",
              "subtitle": "08:15 UTC Crisis Brief, 20-Point APC Rubric, DSAC CAP Memo & 6-Round Speed-Lookup Relay",
              "filename": "GSEA_S3_M1_S6_Lesson_Worksheet.pdf",
              "path": "docs/GSEA_S3_M1_S6_Lesson_Worksheet.pdf",
              "moodleNote": "Also available via the Worksheet button at the top of Session 6"
            }
          },
          "objectives": {
            "title": "Session 6 Objectives - Capstone Simulation — Operational Incident & Executive Briefing",
            "summary": "By the end of Session 6, GSEA students will be able to synthesize regulatory requirements across four EASA Easy Access Rules PDFs under time pressure, deliver a 3-minute executive briefing scored on a 20-point APC rubric, and draft a concise DSAC CAP Action Memo.",
            "items": [
              {
                "num": 1,
                "title": "Synthesize Across Multiple EASA PDFs Under Pressure",
                "description": "Interrogate Occurrence Reporting, ATM/ANS, Aerodromes, and SERA simultaneously to resolve a multi-domain operational crisis.",
                "part": "Part 1"
              },
              {
                "num": 2,
                "title": "Assess Technical Failure, Separation Risk & 72-Hour Reporting",
                "description": "Identify mandatory reporting events under Reg. (EU) No 376/2014, change-management breaches under ATM/ANS.OR.A.045, and LVP safeguards.",
                "part": "Part 1"
              },
              {
                "num": 3,
                "title": "Deliver a 3-Minute Executive Briefing (20-Point APC Rubric)",
                "description": "Brief senior management in plain spoken English with zero verbatim reading and answer rapid cross-examination questions.",
                "part": "Part 1"
              },
              {
                "num": 4,
                "title": "Draft a DSAC Safety & CAP Action Memo",
                "description": "Write a crisp 120–150 word internal memo covering containment, root cause, and 30-day preventive audits using clear shall/should modal verbs.",
                "part": "Part 2"
              },
              {
                "num": 5,
                "title": "Complete the 6-Round Cross-Module Speed-Lookup Relay",
                "description": "Locate exact EASA citations, modal verbs, and plain-English operational answers across all six Module 1 sessions.",
                "part": "Part 2"
              }
            ]
          },
          "lessonPlan": {
            "title": "Session 6 Lesson Plan - Capstone Simulation — Operational Incident & Executive Briefing",
            "summary": "Hour 1 runs the 08:15 UTC Crisis Room and assessed 3-minute Executive Briefings. Hour 2 covers the Post-Crisis Written CAP Action Memo and the 6-Round Cross-Module EASA Speed-Lookup Relay.",
            "parts": [
              {
                "num": "Part 1",
                "title": "08:15 UTC Mission Deployment & Role Split",
                "description": "Pairs read the Incident Brief and split Lead Investigator (Reg. 376/2014 & ADR LVP) and Technical Advisor (ATM/ANS.OR.A.045 & SERA) duties."
              },
              {
                "num": "Part 2",
                "title": "Multi-PDF Interrogation & 3-Minute Executive Briefings",
                "description": "Pairs synthesize a 4-bullet cue card, deliver a strict 3-minute executive briefing, and respond to cross-examination under the 20-point APC rubric."
              },
              {
                "num": "Part 3",
                "title": "Post-Crisis Safety & CAP Action Memo",
                "description": "Pairs draft a 120–150 word internal safety and 30-day CAP memo to accompany the 72-hour DSAC occurrence report."
              },
              {
                "num": "Part 4",
                "title": "Cross-Module EASA Speed-Lookup Relay",
                "description": "Pairs race through 6 real-world lookup challenges spanning Sessions 1–6 (Findings, Coordinates, Modals, AMC/GM, Rulemaking, AltMoC)."
              }
            ]
          },
          "lessonContent": {
            "hero": {
              "title": "The Corrective Action Plan (CAP) & Lesson 7 Prep",
              "subtitle": "EASA Part-ADR.OR.D.005 Compliance, Authority Negotiation & Flipped Classroom Design Studio",
              "badge": "EASA Part-ADR.OR.D.005",
              "summary": "Bridging aerodrome audit non-conformities into legally binding Corrective Action Plans, mastering diplomatic spoken negotiation with state inspectors, and dedicating focused collaborative studio time to prepare 30-minute peer-teaching lessons for Session 7.",
              "metrics": [
                {
                  "label": "Regulatory Ref",
                  "val": "ADR.OR.D.005"
                },
                {
                  "label": "Finding Levels",
                  "val": "Level 1 & Level 2"
                },
                {
                  "label": "CAP Timeline",
                  "val": "30 Days to 3 Months"
                },
                {
                  "label": "Session 7 Pod Delivery",
                  "val": "30 Mins / Pod"
                }
              ]
            },
            "openingSession": {
              "badge": "Safety Directorate Briefing",
              "title": "Aerodrome Audit Finding Notice: The Path to Compliance",
              "desc": "Under Regulation (EU) No 139/2014 Part-ADR.OR.D.005, receiving an audit non-conformity notice initiates a strict statutory process. The aerodrome operator must not merely repair the defect—they must determine the root cause, establish immediate mitigations to protect flight operations, and submit a formal Corrective Action Plan with auditable milestones acceptable to the competent authority.",
              "callout": "Crucial distinction: Level 1 findings hazard aircraft operations immediately and require action within 24–48 hours; Level 2 findings represent systemic gaps requiring an agreed 30-day CAP submission.",
              "diagnostic": {
                "title": "Audit Finding & CAP Entry Spot-Check",
                "instructions": "Discuss these 4 essential regulatory questions with your partner, then reveal the model answers.",
                "questions": [
                  {
                    "id": 1,
                    "q": "Under EASA Part-ADR.OR.D.005, what is the critical operational difference between a Level 1 and a Level 2 audit finding?",
                    "answer": "A Level 1 finding poses an immediate hazard to flight safety requiring operational restrictions within 24–48 hours; a Level 2 finding represents a systemic or procedural gap requiring a formal CAP within 30 days."
                  },
                  {
                    "id": 2,
                    "q": "What is an 'interim risk mitigation' and why must an aerodrome operator enforce one before permanent engineering works begin?",
                    "answer": "A provisional operational safeguard (e.g., NOTAM, landing weight penalty, taxi speed limit) enforced immediately to contain safety risks while long-term permanent repairs are carried out."
                  },
                  {
                    "id": 3,
                    "q": "What continuous friction measuring equipment (CFME) coefficient threshold triggers a mandatory safety finding for runway rubber contamination?",
                    "answer": "When measured friction decays below the minimum certified planning level (mu < 0.34 under EASA CS-ADR-DSN.B.015), hydro-blasting is mandatory to restore macro-texture."
                  },
                  {
                    "id": 4,
                    "q": "What does 'authority concurrence' mean in the EASA Corrective Action Plan process?",
                    "answer": "Formal written acceptance by the state civil aviation authority (e.g., DGAC or EASA) confirming that an aerodrome operator's proposed milestones and mitigations are legally acceptable."
                  }
                ]
              }
            },
            "photoExhibits": [
              {
                "id": "exhibit1",
                "title": "Exhibit A: Fuel Farm Secondary Containment Dyke Retrofit",
                "image": "images/s3_s6_fuel_dyke_remediation.jpg",
                "location": "LFBO Fuel Depot • Storage Tank Bund 03",
                "findingRef": "Finding 2026-ADR-038 (Level 2)",
                "caption": "Civil engineers inspecting sealant depth and reinforced concrete bund walls following an uncontained drainage joint finding.",
                "prompt": "Identify why concrete joint degradation represents an environmental and fire hazard, and formulate the immediate interim mitigation.",
                "modelResponse": "The degradation of the secondary containment sealant risks uncontained kerosene migration into storm drains during severe rainfall. The immediate mitigation is a daily visual inspection protocol and portable spill-boom containment around Tank Bund 03 pending full elastomeric resealing."
              },
              {
                "id": "exhibit2",
                "title": "Exhibit B: Touchdown Zone Runway Rubber Hydro-Blasting",
                "image": "images/s3_s6_runway_rubber_removal.jpg",
                "location": "Runway 14L Touchdown Zone (0–600m)",
                "findingRef": "Finding 2026-ADR-041 (Level 1)",
                "caption": "Ultra-high-pressure hydro-blasting specialized truck removing dense vulcanized rubber build-up to restore macro-texture grooves.",
                "prompt": "Explain the friction measurement trigger for this Level 1 finding and state the operational restrictions required until hydro-blasting is complete.",
                "modelResponse": "The continuous friction survey showed friction decaying to mu = 0.31, below the 0.34 minimum safety threshold. Until hydro-blasting restores the grooves to mu >= 0.52, a mandatory NOTAM must restrict wet landings and require airlines to apply factored landing distance margins."
              },
              {
                "id": "exhibit3",
                "title": "Exhibit C: Jet Blast Deflector & Perimeter FOD Barrier Repair",
                "image": "images/s3_s6_fod_barrier_installation.jpg",
                "location": "Holding Point P1 • Taxiway Papa Perimeter",
                "findingRef": "Finding 2026-ADR-042 (Level 2)",
                "caption": "Ground maintenance personnel installing replacement curved blast deflector panels and high-tension FOD catch mesh.",
                "prompt": "Describe the operational danger of blast fence corrosion at an active holding point and outline the phased remediation milestones.",
                "modelResponse": "Corroded anchors can cause structural fence detachment under 120-knot widebody breakaway thrust, sending metal panels onto the taxiway. Milestone 1 deploys temporary jersey barriers within 48 hours; Milestone 2 bolts marine-grade epoxy anchors and installs nylon FOD catch-netting within 30 days."
              }
            ],
            "capDossier": {
              "finding41": {
                "title": "Finding 2026-ADR-041: Runway 14L Touchdown Zone Friction Decay",
                "severity": "Level 1 Finding • Significant Safety Hazard",
                "standard": "EASA CS-ADR-DSN.B.015 & Part-ADR.OPS.B.015",
                "surveyData": "Continuous Friction Measuring Equipment (CFME) recorded average friction coefficient mu = 0.31 at 65 km/h with 1.0mm water film. Transverse grooves are 85% obstructed by dense vulcanized tire deposits.",
                "interimMitigation": "Permanent NOTAM issued: 'RWY 14L FIRST 600M BRAKING ACTION POOR WHEN WET. TAILWIND LANDINGS PROHIBITED EXCEEDING 5 KT.' Airlines must calculate wet landing distance with +15% dispatch margin.",
                "definitivePlan": "Four nights of UHP hydro-blasting (2,200 bar) stripping 28,000 m2 of rubber, followed by three calibration CFME survey runs at 65 km/h and 95 km/h.",
                "targetDate": "Target Verification: 28 October 2024 (Authority on-site test)"
              },
              "finding42": {
                "title": "Finding 2026-ADR-042: Jet Blast Deflector & FOD Barrier Failure",
                "severity": "Level 2 Finding • Airside Infrastructure Non-Compliance",
                "standard": "EASA CS-ADR-DSN.D.260 & Part-ADR.OPS.B.070",
                "defectData": "Holding Point P1 curved blast fence shows severe base bolt electrochemical rust. Three panels are unseated, and top-edge FOD netting is torn over a 40-meter stretch.",
                "interimMitigation": "Service road checkpoint Delta closed to ground traffic during wide-body departures. ATC instructs all departing aircraft at P1 to maintain idle thrust until fully aligned with centerline.",
                "definitivePlan": "Installation of hot-dip galvanized Grade 316 stainless anchors rated for 150-knot jet exhaust, replacement curved corrugated panels, and high-tension nylon FOD containment mesh.",
                "targetDate": "Target Closure: 30 November 2024 (Joint pull-out torque test)"
              },
              "matrix": [
                {
                  "item": "Runway Friction Restoration",
                  "rootCause": "Annual fixed maintenance cycle failed to account for 30% increase in wide-body summer movements.",
                  "immediateAction": "Issue NOTAM; enforce landing performance dispatch buffer.",
                  "permanentFix": "Switch to dynamic condition-based monitoring with bi-monthly CFME surveys; execute UHP hydro-blasting.",
                  "deadline": "28 Oct 2024"
                },
                {
                  "item": "Blast Fence Structural Anchoring",
                  "rootCause": "Original 2012 specification lacked marine-grade epoxy coating against de-icing chemical runoff.",
                  "immediateAction": "Close adjacent service road; enforce idle thrust taxi restrictions.",
                  "permanentFix": "Bolt 45 kN pull-out rated stainless anchors; install continuous FOD barrier mesh.",
                  "deadline": "30 Nov 2024"
                },
                {
                  "item": "Fuel Farm Secondary Containment",
                  "rootCause": "Elastomeric joint compound reached end of operational lifespan without scheduled preventative re-caulking.",
                  "immediateAction": "Deploy portable absorbent booms around Tank 03; daily visual checks.",
                  "permanentFix": "Complete hydro-cleaning and application of aviation-grade chemical-resistant polyurethane sealant.",
                  "deadline": "15 Nov 2024"
                }
              ],
              "signOff": {
                "authority": "Direction Générale de l'Aviation Civile (DGAC) / EASA Aerodrome Oversight",
                "leadInspector": "Aviation Safety Inspector #FR.DSAC.2024-04",
                "conditions": "Level 1 closure is conditional upon physical verification of CFME mu >= 0.52 across all three runs. Level 2 closure requires submission of certified pull-out torque test certificates (45 kN/anchor) and photographic proof of completed mesh installation.",
                "status": "Provisional Concurrence Granted • Verification Pending"
              }
            },
            "languageClinic": {
              "title": "Language Clinic: Commitment Phrases for Regulatory Negotiation",
              "summary": "When negotiating corrective action milestones with civil aviation inspectors, aerodrome managers use precise formulaic commitment markers to balance legal compliance with operational reality:",
              "connectorsTable": [
                {
                  "phrase": "we formally undertake to",
                  "function": "Expresses a legally binding commitment to complete an action",
                  "example": "We formally undertake to complete the hydro-blasting within 14 calendar days.",
                  "tip": "Follow with base infinitive: undertake to + [verb] within [timeframe]"
                },
                {
                  "phrase": "in the interim, the operator shall",
                  "function": "Establishes an immediate temporary safeguard or operational restriction",
                  "example": "In the interim, the aerodrome operator shall enforce a mandatory NOTAM.",
                  "tip": "Use 'shall' for statutory commitment: In the interim, [subject] shall + [verb]"
                },
                {
                  "phrase": "subject to authority concurrence",
                  "function": "Conditions an operational timeline upon state regulator approval",
                  "example": "Subject to your concurrence, our engineering team will submit weekly progress photos.",
                  "tip": "Diplomatic conditional marker: Subject to [party's] concurrence, we will..."
                },
                {
                  "phrase": "conditional upon physical verification",
                  "function": "Specifies that closure depends on auditable test proof",
                  "example": "Finding closure is conditional upon physical verification of CFME friction traces.",
                  "tip": "Follow with 'of': conditional upon [noun phrase] / [test result]"
                },
                {
                  "phrase": "we respectfully submit that",
                  "function": "Introduces a polite, diplomatic pushback against excessive restrictions",
                  "example": "We respectfully submit that closing the entire runway is disproportionate.",
                  "tip": "Professional diplomacy: We respectfully submit that [clause]"
                }
              ],
              "drills": [
                {
                  "id": 1,
                  "prompt": "1. The aerodrome operator __________ complete ultra-high-pressure rubber removal across the first 600 meters within 14 nights.",
                  "options": [
                    "formally undertakes to",
                    "respectfully submits that",
                    "in the interim"
                  ],
                  "correct": "formally undertakes to",
                  "rationale": "'Formally undertakes to' expresses a legally binding commitment to perform an engineering action."
                },
                {
                  "id": 2,
                  "prompt": "2. __________, air traffic control shall restrict all aircraft at Holding Point P1 to idle breakaway thrust.",
                  "options": [
                    "Subject to concurrence",
                    "In the interim",
                    "Conditional upon"
                  ],
                  "correct": "In the interim",
                  "rationale": "'In the interim' introduces the provisional operational safeguard active before permanent repairs."
                },
                {
                  "id": 3,
                  "prompt": "3. The revised 45-day blast fence reconstruction schedule is valid only __________ from the state oversight directorate.",
                  "options": [
                    "subject to authority concurrence",
                    "we respectfully submit that",
                    "in the interim"
                  ],
                  "correct": "subject to authority concurrence",
                  "rationale": "'Subject to authority concurrence' correctly conditions timeline validity on formal DGAC/EASA approval."
                },
                {
                  "id": 4,
                  "prompt": "4. Formal Level 1 finding closure remains __________ on-site CFME calibration runs confirming mu >= 0.52.",
                  "options": [
                    "conditional upon physical verification of",
                    "we formally undertake to",
                    "in the interim"
                  ],
                  "correct": "conditional upon physical verification of",
                  "rationale": "'Conditional upon physical verification of' specifies the mandatory auditable test proof."
                },
                {
                  "id": 5,
                  "prompt": "5. __________ imposing a 30-day runway closure is commercially unviable given our verified nighttime hydro-blasting capacity.",
                  "options": [
                    "In the interim",
                    "We respectfully submit that",
                    "Subject to concurrence"
                  ],
                  "correct": "We respectfully submit that",
                  "rationale": "'We respectfully submit that' is the diplomatic opening for constructive pushback in regulatory negotiation."
                }
              ]
            },
            "negotiationRoleplay": {
              "title": "Interactive Roleplay • Aerodrome Operator vs Civil Aviation Authority Inspector",
              "operatorRole": {
                "role": "Aerodrome Safety & Compliance Manager",
                "goal": "Present the proposed CAP timeline, justify why certain civil engineering works require 30 days due to contractor availability, and convince the inspector that interim NOTAMs and speed restrictions fully contain operational risks.",
                "phrases": [
                  "We formally undertake to complete the hydro-blasting within 14 calendar days.",
                  "In the interim, the aerodrome operator has published a safety NOTAM prohibiting tailwind landings on Runway 14L.",
                  "Subject to your concurrence, our engineering team will submit weekly progress photos.",
                  "We respectfully submit that closing the entire runway is disproportionate given the effective interim speed restrictions."
                ]
              },
              "inspectorRole": {
                "role": "Civil Aviation Authority Inspector (DGAC / EASA)",
                "goal": "Scrutinize the proposed milestones, demand verifiable safety evidence, verify that Level 1 risks are mitigated within 24 hours, and grant conditional concurrence only with auditable progress checks.",
                "phrases": [
                  "The authority acknowledges receipt of your CAP, but the proposed 30-day timeline for Level 1 friction restoration is excessive.",
                  "We require physical CFME friction traces showing mu at or above 0.52 before the NOTAM can be cancelled.",
                  "Our concurrence remains strictly conditional upon receiving certified torque test reports for all 40 replacement blast fence anchors.",
                  "What specific contingency procedure is in place if the hydro-blasting vehicle experiences mechanical downtime?"
                ]
              },
              "peerChecklist": [
                {
                  "id": 1,
                  "label": "Did the operator accurately classify finding levels (Level 1 immediate vs Level 2 30-day CAP) citing Part-ADR.OR.D.005?"
                },
                {
                  "id": 2,
                  "label": "Were formal commitment phrases (undertake to, in the interim, subject to concurrence) used with grammatical precision?"
                },
                {
                  "id": 3,
                  "label": "Did the operator propose realistic, auditable milestones and enforceable interim risk mitigations (e.g., NOTAMs)?"
                },
                {
                  "id": 4,
                  "label": "Was diplomatic, assertive spoken negotiation maintained without defensive or aggressive pushback?"
                }
              ],
              "peerCoaching": {
                "inspector": "Civil Aviation Inspector: 'Your interim NOTAM strategy for Runway 14L was very thorough. However, when proposing the 30-day blast fence timeline, remember to explicitly use formulaic commitment phrases like: we formally undertake to submit weekly progress photos subject to authority concurrence.'",
                "operator": "Safety & Compliance Manager: 'Thank you for that observation, Inspector. We formally undertake to provide certified torque pull-out test reports every seven days, conditional upon your on-site verification.'"
              }
            },
            "flippedLessonStudio": {
              "title": "Flipped Classroom Design Studio • Session 7 Peer-Teaching Workshop",
              "instructions": "In Session 7, your team of 3 or 4 students will take the stage as technical instructors! Each pod will deliver a 30-minute communicative lesson to their classmates. In this studio workshop, dedicate focused preparation time to select your domain, build your 3-stage lesson architecture, assign team roles, and record your lesson outline.",
              "duration": "Dedicated Preparation Time: 30+ Minutes in Session 6",
              "domains": [
                {
                  "num": "Pod 1",
                  "title": "Runway Surface Condition Reporting & GRF",
                  "topic": "Teaching classmates how to assess runway friction decay, interpret continuous friction survey traces (CFME), and draft accurate Global Reporting Format (GRF) SNOWTAMs.",
                  "suggestedActivity": "Give classmates raw CFME survey traces of a contaminated runway and have them work in pairs to decode the Runway Condition Code (RWYCC) and draft the broadcasted SNOWTAM."
                },
                {
                  "num": "Pod 2",
                  "title": "Apron Vehicle Safety & Pushback Telematics",
                  "topic": "Facilitating a practical workshop on GSE speed control, telematics geofencing, pushback towbar shear mechanics, and interphone communication discipline.",
                  "suggestedActivity": "A simulated ground incident investigation where classmates piece together pushback driver statements and telematics GPS speed logs to identify who breached ramp speed limits."
                },
                {
                  "num": "Pod 3",
                  "title": "Wildlife Hazard Management & Habitat Auditing",
                  "topic": "Leading an interactive seminar on laser pyrotechnics, acoustic dispersal techniques, and habitat grass height regulation under EASA CS-ADR-DSN.",
                  "suggestedActivity": "A wildlife dispersal simulation where classmates act as bird patrol units prioritizing laser versus pyrotechnic intervention for a flock of lapwings near the runway threshold."
                },
                {
                  "num": "Pod 4",
                  "title": "Airfield Audit Non-Conformities & CAP Negotiation",
                  "topic": "Running an interactive roleplay negotiation where classmates simulate aerodrome operators defending corrective milestones to civil aviation inspectors.",
                  "suggestedActivity": "A high-stakes regulatory defense where student pairs represent an airport presenting a Level 1 CAP to a skeptical civil aviation authority inspection panel."
                }
              ],
              "stages": [
                {
                  "stage": "Stage 1: Opening Hook & Technical Briefing",
                  "duration": "~5 Minutes",
                  "desc": "Engage the room immediately: present a provocative photo exhibit, short case question, or high-impact operational dilemma in fluent English."
                },
                {
                  "stage": "Stage 2: Core Communicative Activity",
                  "duration": "~18 Minutes",
                  "desc": "Maximize student speaking time! Have your classmates work in pairs or trios on a problem-solving challenge, debate, or simulation while your team circulates and coaches."
                },
                {
                  "stage": "Stage 3: Class Debriefing & Feedback",
                  "duration": "~7 Minutes",
                  "desc": "Call on teams to share solutions, highlight key technical vocabulary used, and deliver constructive spoken English feedback to your peers."
                }
              ],
              "roles": [
                {
                  "title": "Lead Facilitator",
                  "role": "Introduces the topic, delivers the opening briefing, sets up the activity instructions, and manages overall classroom energy."
                },
                {
                  "title": "Activity Controller",
                  "role": "Distributes task roles, explains interactive rules, circulates during pairwork, and provides technical operational guidance."
                },
                {
                  "title": "Language & Vocab Coach",
                  "role": "Monitors spoken English during group work, notes communicative breakthroughs and pronunciation slips, and leads the vocabulary review."
                },
                {
                  "title": "Timekeeper & Debriefer",
                  "role": "Ensures strict adherence to the 30-minute delivery schedule, coordinates group sharing, and summarizes key safety takeaways."
                }
              ],
              "rubric": [
                {
                  "criterion": "1. Preparation & Lesson Structure",
                  "points": "5 Points",
                  "descriptors": "Clear communicative objectives, polished student materials, logical 3-stage progression, and equal contribution across all pod members."
                },
                {
                  "criterion": "2. Communicative Activity Design",
                  "points": "5 Points",
                  "descriptors": "High student talking time (STT), authentic technical challenge, creative exercise ideas, and active problem-solving rather than passive lecturing."
                },
                {
                  "criterion": "3. Spoken English & Technical Vocabulary",
                  "points": "5 Points",
                  "descriptors": "Fluency, accurate use of Module 1 aviation terminology, clear instructional delivery, and confident pronunciation."
                },
                {
                  "criterion": "4. Classroom Presence & Facilitation",
                  "points": "5 Points",
                  "descriptors": "Engaging interaction, dynamic question management, active circulating and coaching, and constructive peer debriefing."
                }
              ]
            },
            "safetyCheck": {
              "title": "Activity 5: Safety Check: What is the Airfield Risk?",
              "summary": "Review the 4 questions in the Safety Check table to evaluate audit findings, corrective action plans, and regulatory enforcement decisions.",
              "rows": [
                {
                  "question": "1. What is the systemic problem?",
                  "answer": "Runway 14L touchdown zone has decayed to mu = 0.31 (below the 0.34 safety threshold) due to rubber build-up; Holding Point P1 blast deflector has corroded base bolts risking fence detachment under 120-knot jet thrust."
                },
                {
                  "question": "2. What could happen if uncorrected?",
                  "answer": "Decayed friction risks hydroplaning runway excursions during wet landings; detached blast fence panels risk launching high-speed metallic FOD across Taxiway Papa and adjacent service roadways."
                },
                {
                  "question": "3. How do we fix it?",
                  "answer": "Enforce immediate NOTAMs (no tailwind landings, idle thrust taxiing); execute 4 nights of UHP hydro-blasting (28,000 m2) and install Grade 316 stainless anchors rated for 45 kN pull-out torque."
                },
                {
                  "question": "4. Directorate Decision",
                  "answer": "Grant provisional EASA/DGAC concurrence: Level 1 closure is conditional upon CFME mu >= 0.52 verification; Level 2 closure is conditional upon certified anchor pull-out test certificates."
                }
              ]
            },
            "rulesToReality": {
              "title": "Rules to Reality: The 60-Second Compliance Pitch",
              "prompt": "Without looking at your notes, turn to your partner and explain in 60 seconds: 'Why can't an aerodrome operator simply promise to fix a finding next year?' You must use at least 2 commitment phrases and distinguish a Level 1 hazard from a Level 2 non-compliance."
            }
          },
          "revision": {
            "title": "Session 6 Vocabulary • Capstone Crisis, CAP & Operational Synthesis",
            "summary": "10 essential capstone terms covering surveillance, CAT II LVP, degraded-mode operations, firmware regression testing, and mandatory 72-hour occurrence reporting.",
            "terms": [
              {
                "num": "01",
                "term": "ADS-B",
                "definition": "Automatic Dependent Surveillance–Broadcast; satellite-based surveillance technology broadcasting aircraft position and velocity to ATC.",
                "part": "Hour 1"
              },
              {
                "num": "02",
                "term": "CAT II ILS",
                "definition": "Category II Instrument Landing System; precision approach procedure permitting landings down to a 30 m decision height and 300 m RVR.",
                "part": "Hour 1"
              },
              {
                "num": "03",
                "term": "Degraded Mode",
                "definition": "Operating an ATM or airport system with reduced technical capability (e.g., procedural separation after radar failure).",
                "part": "Hour 1"
              },
              {
                "num": "04",
                "term": "Firmware Rollback",
                "definition": "Reverting device software back to an earlier version; in ATM systems, this is a functional system change requiring formal safety control.",
                "part": "Hour 1 & 2"
              },
              {
                "num": "05",
                "term": "Go-Around (Missed Approach)",
                "definition": "A standard safety manoeuvre where a pilot aborts a landing approach and climbs away when safe landing conditions are not assured.",
                "part": "Hour 1"
              },
              {
                "num": "06",
                "term": "LVP (Low Visibility Procedures)",
                "definition": "Special airport and ATC safeguards (extra holding-point protection, stop-bars, reduced ground traffic) activated in fog or low RVR.",
                "part": "Hour 1 & 2"
              },
              {
                "num": "07",
                "term": "Mandatory Occurrence Report",
                "definition": "A legally required safety report under Reg. (EU) No 376/2014 that shall be sent to DSAC within 72 hours of a significant safety event.",
                "part": "Hour 1 & 2"
              },
              {
                "num": "08",
                "term": "Procedural Separation",
                "definition": "Non-radar air traffic separation based on time, altitude, DME distance, and position reports when surveillance displays fail.",
                "part": "Hour 1"
              },
              {
                "num": "09",
                "term": "Regression Testing",
                "definition": "Technical verification testing performed after a software or firmware patch to ensure existing safety functions still work properly.",
                "part": "Hour 1"
              },
              {
                "num": "10",
                "term": "Stop-Bars",
                "definition": "Row of red in-pavement lights across a taxiway holding position that aircraft and vehicles shall not cross when illuminated.",
                "part": "Hour 1"
              },
              {
                "num": "11",
                "term": "CAP (Corrective Action Plan)",
                "definition": "A structured plan detailing actions, owners, and deadlines to resolve audit findings or operational incidents.",
                "part": "Hour 1"
              },
              {
                "num": "12",
                "term": "Executive Briefing",
                "definition": "A concise, decision-focused spoken summary delivered to senior management during or after an operational event.",
                "part": "Hour 2"
              },
              {
                "num": "13",
                "term": "Crisis Communication",
                "definition": "Coordinated internal and external messaging during an emergency to ensure accurate, timely information flow.",
                "part": "Hour 2"
              },
              {
                "num": "14",
                "term": "Stakeholder Alignment",
                "definition": "Ensuring ATC, RFFS, airport operations, and airlines share a common understanding of priorities and actions.",
                "part": "Hour 1"
              },
              {
                "num": "15",
                "term": "Escalation Protocol",
                "definition": "The predefined chain of command for notifying senior leaders or authorities when an incident exceeds normal thresholds.",
                "part": "Hour 1"
              },
              {
                "num": "16",
                "term": "Operational Continuity",
                "definition": "Maintaining essential aerodrome services safely while managing a disruption or partial closure.",
                "part": "Hour 1"
              },
              {
                "num": "17",
                "term": "Runway Closure",
                "definition": "The temporary withdrawal of a runway from service due to an incident, inspection, or emergency maintenance.",
                "part": "Hour 1"
              },
              {
                "num": "18",
                "term": "NOTAM Issuance",
                "definition": "Publishing an official Notice to Airmen alerting flight crews to hazards, closures, or procedural changes.",
                "part": "Hour 1"
              },
              {
                "num": "19",
                "term": "Temporary Operating Procedure",
                "definition": "A short-term, risk-assessed procedure used while normal infrastructure or systems are unavailable.",
                "part": "Hour 1"
              },
              {
                "num": "20",
                "term": "Safety Assurance",
                "definition": "Ongoing monitoring and auditing to verify that risk controls and corrective actions remain effective.",
                "part": "Hour 2"
              },
              {
                "num": "21",
                "term": "Audit Finding",
                "definition": "A documented observation where current practice does not meet regulatory or internal standards.",
                "part": "Hour 1"
              },
              {
                "num": "22",
                "term": "Level 1 / Level 2 Non-Compliance",
                "definition": "EASA classifications distinguishing immediate safety-critical breaches (Level 1) from less urgent compliance gaps (Level 2).",
                "part": "Hour 1"
              },
              {
                "num": "23",
                "term": "Containment Measure",
                "definition": "An immediate short-term action taken to stop a hazard from spreading while a permanent fix is developed.",
                "part": "Hour 1"
              },
              {
                "num": "24",
                "term": "Verification of Effectiveness",
                "definition": "Confirming through testing or audit that a corrective action actually solved the root cause.",
                "part": "Hour 2"
              },
              {
                "num": "25",
                "term": "Cross-Functional Team",
                "definition": "A group combining specialists from operations, safety, maintenance, and ATC to solve a complex issue.",
                "part": "Hour 2"
              },
              {
                "num": "26",
                "term": "Incident Command Post",
                "definition": "The designated coordination center where on-scene commanders manage an active aerodrome emergency.",
                "part": "Hour 1"
              },
              {
                "num": "27",
                "term": "Holding Statement",
                "definition": "A brief, factual initial statement prepared for media or passengers while facts are still being verified.",
                "part": "Hour 2"
              },
              {
                "num": "28",
                "term": "Post-Incident Debrief",
                "definition": "A structured review held after an event to capture what worked well and what needs improvement.",
                "part": "Hour 2"
              },
              {
                "num": "29",
                "term": "Lessons Learned",
                "definition": "Actionable insights documented after an incident or simulation to strengthen future training and procedures.",
                "part": "Hour 2"
              },
              {
                "num": "30",
                "term": "Regulatory Notification",
                "definition": "Formal communication to the national aviation authority (e.g., DSAC) regarding a significant safety event or CAP.",
                "part": "Hour 1"
              }
            ]
          },
          "materials": {
            "articles": [
              {
                "title": "EASA Part-ADR.OR.D.005: The Legal and Operational Framework of Corrective Action Plans",
                "subtitle": "How European aerodrome certificate holders transform authority audit non-conformities into verifiable, risk-based safety enhancements.",
                "source": "EASA Regulatory Review",
                "readTime": "Estimated read: 6-8 mins",
                "url": "https://www.easa.europa.eu/en/domains/aerodromes",
                "takeaways": [
                  "Level 1 findings demand immediate provisional risk containment within 24–48 hours, whereas Level 2 findings require formal CAP submission within 30 days.",
                  "A legally compliant CAP must isolate underlying systemic root causes rather than merely performing cosmetic repairs on surface defects.",
                  "Authority concurrence is conditional upon measurable verification milestones, transparent progress reporting, and on-site physical re-inspection."
                ],
                "vocab": [
                  "Part-ADR.OR.D.005",
                  "Level 1 Finding",
                  "Root-Cause Remediation",
                  "Authority Concurrence"
                ],
                "content": "Under Regulation (EU) No 139/2014 Part-ADR.OR.D.005, safety oversight by competent civil aviation authorities (such as the DGAC in France) enforces continuous compliance with aerodrome certification specifications. When an inspection reveals a non-conformity, the aerodrome operator is issued a formal finding notice categorized into Level 1 or Level 2 depending on the immediacy of the operational hazard.\n\nA Level 1 finding represents a significant non-compliance that lowers safety or seriously hazards aircraft operations. Typical examples include runway surface friction decaying below the statutory minimum threshold, uncontained fuel spills adjacent to active stands, or non-functioning runway guard lights. In such instances, the aerodrome operator must implement immediate interim mitigations within 24 to 48 hours—such as issuing a restrictive NOTAM, closing taxiway segments, or enforcing payload limits—to prevent immediate accidents.\n\nFor Level 2 findings, which represent systemic deficiencies that could degrade safety if uncorrected, the aerodrome certificate holder must formulate and submit a Corrective Action Plan (CAP) within 30 days. EASA standards mandate that the plan must be structured using SMART criteria: specific remedial actions, measurable verification milestones, assigned departmental accountability, and realistic completion target dates. Crucially, the plan must demonstrate how the root cause—whether inadequate maintenance budgeting, flawed procurement, or insufficient training—will be permanently rectified.\n\nFormal finding closure is not achieved upon submitting paperwork; it requires authority concurrence followed by rigorous verification. State inspectors conduct on-site physical audits, review certified testing reports, and verify that operational mitigations remained robust throughout the remediation lifecycle. By holding operators accountable to auditable benchmarks, Part-ADR.OR.D.005 ensures that European aerodromes continually elevate their physical safety margins."
              },
              {
                "title": "Restoring Runway Surface Friction: Hydro-Blasting, Micro-Texturing, and CFME Calibration",
                "subtitle": "The physics of rubber deposit removal, surface drainage restoration, and continuous friction measurement on high-density runways.",
                "source": "SKYbrary Aviation Safety",
                "readTime": "Estimated read: 5-7 mins",
                "url": "https://skybrary.aero",
                "takeaways": [
                  "Repeated aircraft landings deposit vulcanized rubber in runway touchdown zones, filling asphalt grooves and causing hydrodynamic tire aquaplaning.",
                  "Ultra-high-pressure hydro-blasting (up to 2,500 bar) removes rubber deposits and restores macro-texture without damaging underlying pavement binder.",
                  "Continuous Friction Measuring Equipment (CFME) runs at 65 km/h and 95 km/h are legally required to verify that friction coefficients exceed maintenance planning levels."
                ],
                "vocab": [
                  "CFME",
                  "Hydro-Blasting",
                  "Macro-Texture",
                  "Aquaplaning Risk"
                ],
                "content": "On international commercial runways, each wide-body touchdown deposits between 1.5 and 3.0 kilograms of vulcanized aircraft tire rubber onto the runway touchdown zone. Under the extreme friction and temperature of spin-up upon contact, molten rubber is forced into the transverse asphalt grooves and microscopic surface pores. Over months of heavy flight schedules, this progressive accretion creates a smooth, glass-like coating that prevents surface water drainage and severely compromises aircraft braking action.\n\nWhen water films exceed 1.0 millimeter during precipitation, an aircraft landing on rubber-contaminated asphalt cannot evacuate water from beneath its tires. The resulting dynamic aquaplaning hydrodynamic pressure lifts the tire completely off the pavement, depriving the flight crew of directional steering and wheel braking. To prevent runway overruns and lateral excursions, EASA CS-ADR-DSN.B.015 establishes strict friction thresholds: the Minimum Friction Level (mu = 0.34) below which operations are restricted, and the Maintenance Planning Level (mu = 0.43) which triggers mandatory corrective remediation.\n\nModern aerodromes utilize specialized ultra-high-pressure (UHP) hydro-blasting technology to de-rubberize runways. Operating during night curfews, specialized vehicles project needle-thin water jets at pressures exceeding 2,200 bar onto the pavement. The kinetic energy of the water shatters the brittle rubber deposits without chemical solvents, immediately vacuuming the residue into on-board waste tanks. This process re-opens the original grooving pattern and restores aggregate micro-texture.\n\nVerification of friction recovery requires rigorous scientific instrumentation. Technicians deploy Continuous Friction Measuring Equipment (CFME)—such as the GripTester, Mu-Meter, or surface friction trailer—conducting test runs at 65 km/h and 95 km/h under an artificial 1.0mm water film. Only when consecutive survey runs confirm that average friction values exceed mu = 0.52 across the entire touchdown zone can the aerodrome operator request formal authority closure of the safety finding."
              }
            ],
            "resources": [
              {
                "tag": "EASA Aerodromes Portal",
                "name": "EASA Aerodrome Rules & Guidance",
                "desc": "Regulation (EU) No 139/2014, Part-ADR.OR.D.005, and certification specifications.",
                "url": "https://www.easa.europa.eu/en/domains/aerodromes"
              },
              {
                "tag": "DGAC Safety Oversight",
                "name": "Direction Générale de l'Aviation Civile",
                "desc": "French national civil aviation authority safety oversight guidelines and audit protocols.",
                "url": "https://www.enac.fr/en"
              },
              {
                "tag": "SKYbrary Aviation Hub",
                "name": "SKYbrary Runway Friction Portal",
                "desc": "Global repository on runway surface friction, hydro-blasting, and contaminant mitigation.",
                "url": "https://skybrary.aero"
              }
            ],
            "quiz": [
              {
                "question": "Under EASA Part-ADR.OR.D.005, what distinguishes a Level 1 finding from a Level 2 finding?",
                "options": [
                  "A Level 1 finding seriously hazards flight operations and requires immediate mitigation within 24–48 hours, whereas Level 2 allows an agreed 30-day CAP submission.",
                  "A Level 1 finding involves paperwork errors, while Level 2 involves physical runway pavement cracks.",
                  "Level 1 findings can be ignored if the aerodrome director signs a waiver, whereas Level 2 findings cannot.",
                  "Level 1 findings only apply to commercial airliners, whereas Level 2 findings apply to general aviation."
                ],
                "correct": 0,
                "explanation": "Level 1 findings represent an immediate threat to aviation safety requiring immediate provisional mitigation (max 24–48 hours), whereas Level 2 findings allow 30 days for formal CAP submission."
              },
              {
                "question": "What is the primary operational hazard of vulcanized tire rubber accumulating on a runway touchdown zone?",
                "options": [
                  "It makes the runway surface too rough and damages aircraft tires during rotation.",
                  "It fills the transverse asphalt grooves, causing dynamic aquaplaning and severe loss of braking action in wet conditions.",
                  "It attracts migratory birds seeking warm asphalt surfaces.",
                  "It changes the magnetic alignment of the instrument landing system (ILS) localizer."
                ],
                "correct": 1,
                "explanation": "Rubber deposits fill the macro-texture grooves, preventing water drainage and inducing dynamic aquaplaning when surface water films exceed 1.0mm."
              },
              {
                "question": "Which spoken formula represents an appropriate formal commitment during an authority audit meeting?",
                "options": [
                  "'We hope our contractors might fix the fence sometime next month.'",
                  "'We undertake to complete the hydro-blasting within 14 calendar days, subject to authority concurrence.'",
                  "'The inspector should not worry because aerodrome accidents are very rare.'",
                  "'We will only fix the finding if the airlines agree to pay higher landing fees.'"
                ],
                "correct": 1,
                "explanation": "'We undertake to [action] within [timeline], subject to authority concurrence' is the standard, legally robust formula for regulatory meetings."
              },
              {
                "question": "In Session 7's flipped classroom evaluation, how much time does each student teaching pod have to deliver their lesson?",
                "options": [
                  "10 minutes per student individually.",
                  "30 minutes per team of 3 or 4 students.",
                  "45 minutes per pair of 2 students.",
                  "The entire 2-hour class period."
                ],
                "correct": 1,
                "explanation": "Each student teaching pod of 3 to 4 engineers has exactly 30 minutes to deliver their interactive lesson to their classmates."
              },
              {
                "question": "What is the primary role of the Language & Vocab Coach within a Session 7 teaching pod?",
                "options": [
                  "To grade classmates with letter grades during the lesson.",
                  "To monitor spoken English, note technical communicative breakthroughs and slips, and lead the vocabulary review.",
                  "To translate everything into French for the class.",
                  "To operate the classroom projector and light switches."
                ],
                "correct": 1,
                "explanation": "The Language & Vocab Coach monitors peer speaking, tracks technical aviation terms, and conducts constructive feedback during the debriefing stage."
              }
            ],
            "videos": [
              {
                "title": "Video 1: Why 10,000 Pounds of Rubber Are Stripped From Runways",
                "channel": "Insider",
                "duration": "6 mins",
                "videoId": "k8eXZNWVMFc",
                "watchUrl": "https://www.youtube.com/watch?v=k8eXZNWVMFc",
                "embedUrl": "https://www.youtube-nocookie.com/embed/k8eXZNWVMFc",
                "caption": "Inside look at ultra-high-pressure (UHP) hydro-blasting and why rubber build-up degrades runway braking friction.",
                "part": "Part 1"
              },
              {
                "title": "Video 2: What Is Airport Runway Friction Testing?",
                "channel": "Friction One",
                "duration": "5 mins",
                "videoId": "DZnRzFvlyCg",
                "watchUrl": "https://www.youtube.com/watch?v=DZnRzFvlyCg",
                "embedUrl": "https://www.youtube-nocookie.com/embed/DZnRzFvlyCg",
                "caption": "Technical guide to Continuous Friction Measuring Equipment (CFME) surveys and verifying runway friction restoration.",
                "part": "Part 2"
              },
              {
                "title": "Video 3: What Is a Safety Management System (SMS)?",
                "channel": "AVISAV",
                "duration": "6 mins",
                "videoId": "OyxXF0jC3gM",
                "watchUrl": "https://www.youtube.com/watch?v=OyxXF0jC3gM",
                "embedUrl": "https://www.youtube-nocookie.com/embed/OyxXF0jC3gM",
                "caption": "Overview of aviation Safety Management Systems, compliance audits, root-cause remediation, and Corrective Action Plans (CAPs).",
                "part": "Part 3"
              }
            ],
            "easaDocs": [
              {
                "title": "Easy Access Rules for Occurrence Reporting — Reg. (EU) No 376/2014",
                "description": "Art. 4(1) & 4(6) + Reg. 2015/1018 Annex II & III (72h mandatory reporting).",
                "url": "https://powerforcemotiondrive-pixel.github.io/ENAC_docs/EASA/EASA_EAR_Occurrence_Reporting_376-2014_Dec2022.pdf"
              },
              {
                "title": "Easy Access Rules for ATM/ANS — Regulation (EU) 2017/373",
                "description": "ATM/ANS.OR.A.040 / A.045 change management & ATS.OR.135 contingency rules.",
                "url": "https://powerforcemotiondrive-pixel.github.io/ENAC_docs/EASA/EASA_EAR_ATM-ANS.pdf"
              },
              {
                "title": "Easy Access Rules for Aerodromes — Regulation (EU) No 139/2014",
                "description": "ADR.OPS.B.045 (LVP), ADR.OPS.B.015 & ADR.AR.C.055.",
                "url": "https://powerforcemotiondrive-pixel.github.io/ENAC_docs/EASA/EASA_EAR_Aerodromes_139-2014_Apr2022.pdf"
              },
              {
                "title": "Easy Access Rules for SERA — Regulation (EU) No 923/2012",
                "description": "SERA.8015 procedural separation & cross-module relay rules.",
                "url": "https://powerforcemotiondrive-pixel.github.io/ENAC_docs/EASA/EASA_EAR_SERA.pdf"
              }
            ],
            "grammar": {
              "title": "Executive Briefing Modals (Must / Will / Should)",
              "rule": "Use high-clarity modals in CAPs and executive briefings to separate immediate containment (must), committed actions (will), and recommendations (should).",
              "examples": [
                "We must close Runway 14R immediately for FOD inspection.",
                "Maintenance will complete hydro-blasting by 18:00; DSAC should receive the CAP by Friday."
              ]
            },
            "tip": {
              "title": "Writing Tip • Corrective Action Plans",
              "content": "Every CAP action needs an owner, a deadline, and a verification method—avoid vague verbs."
            }
          }
        },
        "7": {
          "session": 7,
          "title": "EASA Regulatory Extract & Class Activity Evaluation",
          "overview": {
            "intro": "Welcome to Session 7 of Technical English! In this evaluation session, you and your group (up to 4 students) take the floor for 30 minutes to lead an interactive activity for your classmates based on an authentic EASA extract of your choice. You will explain what your extract means in plain English, teach your classmates 3 to 5 useful technical words, and guide them through a fun reading quiz, questions, or pair discussion. In the final minutes of class, your teacher will provide encouraging feedback and helpful spoken corrections.",
            "whyItMatters": "This session brings together everything you have practiced in Module 1: looking at a real regulatory text, understanding its main safety purpose, and explaining it clearly to others. Being able to explain technical rules in plain, friendly English is one of the most valuable professional skills you will ever use in civil aviation.",
            "keyTerms": [
              {
                "term": "Regulatory Extract",
                "ipa": "/ˈrɛɡjʊlətəri ˈɛkstrækt/",
                "pos": "noun phrase",
                "def": "A selected section from official EASA regulations, safety information bulletins (SIBs), or certification specifications used as the basis for classroom analysis and discussion."
              },
              {
                "term": "Reading Comprehension",
                "ipa": "/ˈriːdɪŋ ˌkɒmprɪˈhɛnʃən/",
                "pos": "noun phrase",
                "def": "The ability to read, interpret, and extract essential operational meaning and legal requirements from technical aviation documents."
              },
              {
                "term": "Spoken Breakdown",
                "ipa": "/ˈspoʊkən ˈbreɪkdaʊn/",
                "pos": "noun phrase",
                "def": "A clear, structured oral summary delivered in plain English that explains the core message, scope, and operational consequences of a technical document."
              },
              {
                "term": "Technical Vocabulary",
                "ipa": "/ˈtɛknɪkəl vəʊˈkæbjʊləri/",
                "pos": "noun phrase",
                "def": "Specialized aviation and aerodrome terms (such as displaced threshold, Just Culture, Level 1 non-compliance, or NOTAM) used with precision in context."
              },
              {
                "term": "Interactive Exercise",
                "ipa": "/ˌɪntərˈæktɪv ˈɛksəsaɪz/",
                "pos": "noun phrase",
                "def": "A collaborative classroom activity (such as a quiz, gap-fill, matching task, or speaking scenario) designed to actively engage classmates."
              },
              {
                "term": "Creative Facilitation",
                "ipa": "/kriˈeɪtɪv fəˌsɪlɪˈteɪʃən/",
                "pos": "noun phrase",
                "def": "Engaging, imaginative methods used to spark discussion, maintain classroom energy, and encourage active peer participation."
              },
              {
                "term": "Constructive Feedback",
                "ipa": "/kənˈstrʌktɪv ˈfiːdbæk/",
                "pos": "noun phrase",
                "def": "Positive, actionable comments highlighting communication strengths and specific practical areas for language growth."
              },
              {
                "term": "Language Correction",
                "ipa": "/ˈlæŋɡwɪdʒ kəˈrɛkʃən/",
                "pos": "noun phrase",
                "def": "Targeted feedback from the teacher on pronunciation, grammar, and word choice delivered during the final class debrief to build fluency."
              }
            ]
          },
          "objectives": {
            "title": "Session 7 Objectives - Flipped Classroom Peer-Teaching Evaluation",
            "summary": "By the end of this session, you will be able to deliver an engaging 30-minute flipped lesson in small teams, give clear spoken activity instructions in plain B2 English, facilitate dynamic pair and group interactions, deploy specialized Module 1 aerodrome vocabulary in context, and lead a constructive class debrief.",
            "items": [
              {
                "num": 1,
                "title": "Structure and Deliver an Interactive 30-Minute Aerodrome Safety Lesson",
                "description": "Coordinate as a team of 3 to 4 to lead an engaging, well-timed lesson on a core EASA aerodrome operations topic without reading from scripts.",
                "part": "Part 1"
              },
              {
                "num": 2,
                "title": "Deliver Clear, Actionable Spoken Instructions in Plain B2 English",
                "description": "Give step-by-step activity instructions and use Instruction Checking Questions (ICQs) to ensure classmates understand tasks before beginning.",
                "part": "Part 2"
              },
              {
                "num": 3,
                "title": "Facilitate Small-Group Spoken Interaction & Monitor Classmates",
                "description": "Circulate among student pairs, prompt active discussion, provide helpful hints, and maintain an inclusive, English-only communicative atmosphere.",
                "part": "Part 2"
              },
              {
                "num": 4,
                "title": "Deploy Module 1 EASA Aerodrome Phraseology Accurately in Dialogue",
                "description": "Naturally integrate at least 6 to 8 specialized technical terms from Sessions 1–6 into lesson explanations, questions, and summaries.",
                "part": "Part 3"
              },
              {
                "num": 5,
                "title": "Lead a Collaborative Plenary Debrief & Provide Constructive Peer Feedback",
                "description": "Synthesize group answers, invite peer questions, conduct honest self-evaluation, and provide actionable spoken feedback to classmates.",
                "part": "Part 4"
              }
            ]
          },
          "lessonContent": {
            "hero": {
              "badge": "Formative Evaluation 1 • Technical English (AT • LV125E)",
              "title": "Session 7: EASA Regulatory Extract & Interactive Class Activity",
              "subtitle": "Student groups of up to 4 present an official EASA extract, explain its technical meaning, teach new words, and lead creative reading and speaking exercises for their classmates.",
              "metrics": [
                {
                  "label": "Format",
                  "val": "30-Min Sessions"
                },
                {
                  "label": "Grading",
                  "val": "20 Points (FE1)"
                },
                {
                  "label": "Teams",
                  "val": "Up to 4 Students"
                },
                {
                  "label": "Standard",
                  "val": "CEFR B2 Spoken"
                }
              ]
            },
            "openingSession": {
              "badge": "Part 1: Activity Guidelines",
              "title": "EASA Extract Breakdown & Interactive Class Activity Guidelines",
              "desc": "Review the 4 core steps for leading your 30-minute interactive session with your classmates.",
              "diagnostic": [
                {
                  "num": 1,
                  "question": "Step 1: Spoken Breakdown of the EASA Extract",
                  "answer": "Present your chosen EASA extract clearly. Explain what regulatory domain it covers, what the main safety requirement is, and why it matters in real aerodrome operations. Do not read aloud from slides or notes!"
                },
                {
                  "num": 2,
                  "question": "Step 2: Teach 3 to 5 New Technical Words",
                  "answer": "Highlight 3 to 5 key specialized terms from your extract. Explain what each word means in plain English and give a clear operational example so your classmates can understand and use it."
                },
                {
                  "num": 3,
                  "question": "Step 3: Lead Interactive Classmate Exercises",
                  "answer": "Distribute or project little exercises for your classmates to complete (reading comprehension questions, a quick true/false quiz, definition matching, or pair discussion). Creativity and imagination are strongly encouraged!"
                },
                {
                  "num": 4,
                  "question": "Step 4: Classroom Wrap-Up & Final Teacher Feedback",
                  "answer": "Check answers with the class, answer questions, and summarize the key safety takeaway. In the final minutes of class, the teacher delivers constructive feedback and spoken language corrections."
                }
              ]
            },
            "presentationSimulation": {
              "title": "The 30-Minute Activity Flow (4 Steps)",
              "stages": [
                {
                  "stage": "Step 1",
                  "name": "Extract Spoken Breakdown",
                  "badge": "Step 1",
                  "desc": "Introduce your team, present your chosen EASA extract, and explain the core safety issue in plain English."
                },
                {
                  "stage": "Step 2",
                  "name": "Vocabulary Spotlight: New Words",
                  "badge": "Step 2",
                  "desc": "Teach 3 to 5 new technical words from the extract with simple explanations and clear operational examples."
                },
                {
                  "stage": "Step 3",
                  "name": "Classmate Exercises & Activity",
                  "badge": "Step 3",
                  "desc": "Classmates complete your reading comprehension questions, quiz, or speaking task in pairs or small groups."
                },
                {
                  "stage": "Step 4",
                  "name": "Wrap-Up & Solution Check",
                  "badge": "Step 4",
                  "desc": "Review answers together, ask classmates what they learned, and conclude your team presentation."
                }
              ]
            },
            "facilitationToolkit": {
              "title": "Spoken Presentation Toolkit • Phrases for Student Presenters",
              "categories": [
                {
                  "category": "Introducing the Extract & Context",
                  "icon": "📄",
                  "phrases": [
                    "Good morning everyone. Today our team is looking at an extract from EASA Part-ADR regarding...",
                    "This regulation specifically applies to aerodrome operators and deals with...",
                    "The main purpose of this statutory requirement is to ensure that...",
                    "In practical terms, this means that airfield operations must..."
                  ]
                },
                {
                  "category": "Teaching New Technical Words",
                  "icon": "💡",
                  "phrases": [
                    "The first key term we want to teach you today is...",
                    "In simple words, this term means...",
                    "For example, when an aircraft lands on a wet runway, this word describes...",
                    "Can anyone give another example using this word?"
                  ]
                },
                {
                  "category": "Setting Up Classmate Exercises",
                  "icon": "✏️",
                  "phrases": [
                    "Now we would like you to look at the short reading exercise on the screen / handout.",
                    "Please work in pairs with the person next to you to answer questions 1 to 3.",
                    "You will have a few minutes to read the paragraph and find the two safety hazards.",
                    "Take a look at the quiz questions and decide whether each statement is True or False."
                  ]
                },
                {
                  "category": "Reviewing Answers & Class Debrief",
                  "icon": "🎯",
                  "phrases": [
                    "Let us check the answers together. Table 2, what did you find for Question 1?",
                    "Does anyone have a different answer or interpretation?",
                    "That is correct, because under the EASA rule...",
                    "Thank you everyone for your active participation!"
                  ]
                }
              ]
            },
            "languageClinic": {
              "title": "Language Clinic: Natural Presentation & Instruction Drills",
              "desc": "Practice transforming stiff or hesitant presentation talk into natural, confident spoken English.",
              "drills": [
                {
                  "scenario": "Introducing your chosen EASA extract and why it matters.",
                  "hesitant": "Our paper is about rules for airports. It is a bit boring and long.",
                  "fluent": "Today our team is presenting an extract from EASA SIB 2024-09 on apron safety. This regulation is crucial because ramp vehicle speeding causes over 50 ground collisions every year.",
                  "focus": "Contextual hook + operational importance"
                },
                {
                  "scenario": "Explaining a new technical word to classmates.",
                  "hesitant": "The word is 'displaced threshold'. It is in the dictionary.",
                  "fluent": "Our first new term is 'displaced threshold'. That means a runway threshold that is not located at the physical beginning of the runway, usually because of temporary construction work.",
                  "focus": "Clear plain English definition + practical context"
                },
                {
                  "scenario": "Giving instructions for a reading comprehension exercise.",
                  "hesitant": "Read this and answer the questions if you want.",
                  "fluent": "Please look at Exhibit A on your sheet. With your partner, read the short incident notice and answer the two comprehension questions. You have four minutes.",
                  "focus": "Numbered steps + clear pair task"
                },
                {
                  "scenario": "Checking answers with the class after an activity.",
                  "hesitant": "Does someone have the answer? Anyone?",
                  "fluent": "Let us see what you found. Table 1, what did your pair conclude: is this non-compliance a Level 1 hazard or a Level 2 finding?",
                  "focus": "Direct table nomination + specific question"
                },
                {
                  "scenario": "Wrapping up your team's presentation before teacher debrief.",
                  "hesitant": "That is all. We are finished.",
                  "fluent": "To conclude, this EASA rule reminds us that clear reporting prevents repeat incidents. Thank you for your active participation, and we now hand over to our teacher.",
                  "focus": "Polite conclusion + professional handover"
                }
              ]
            },
            "evaluationRubric": {
              "title": "Official 20-Point Formative Evaluation Marking Rubric",
              "criteria": [
                {
                  "title": "1. EASA Extract Breakdown & Reading Comprehension",
                  "pts": 5,
                  "desc": "Clear, well-structured spoken breakdown explaining the regulatory extract and its practical aerodrome purpose in plain B2 English. Zero reading aloud from slides or notes!"
                },
                {
                  "title": "2. Teaching Technical Vocabulary & Definitions",
                  "pts": 5,
                  "desc": "Effective teaching of 3 to 5 new technical words from the extract with accurate plain English definitions and operational examples."
                },
                {
                  "title": "3. Classmate Exercises & Creative Engagement",
                  "pts": 5,
                  "desc": "Engaging, creative exercises (reading comprehension questions, quiz, matching, or pair discussion) that get classmates actively thinking and talking."
                },
                {
                  "title": "4. Spoken English Fluency, Pronunciation & Team Balance",
                  "pts": 5,
                  "desc": "Confident spoken English, intelligible pronunciation, natural conversational tone, and equal speaking contribution across all group members."
                }
              ],
              "performanceBands": [
                {
                  "band": "Exemplary",
                  "pts": "18–20 pts",
                  "desc": "Dynamic presentation; crystal-clear breakdown; excellent vocabulary teaching; highly engaging and creative classmate activity; equal team speaking."
                },
                {
                  "band": "Solid B2",
                  "pts": "14–17 pts",
                  "desc": "Good explanation of the extract; clear vocabulary definitions; classmates participate actively in the exercise; minor language slips; good teamwork."
                },
                {
                  "band": "Developing",
                  "pts": "10–13 pts",
                  "desc": "Overly lecture-based; exercises are rushed or unclear; unequal speaking time among group members; occasional reading from notes."
                },
                {
                  "band": "Needs Improvement",
                  "pts": "<10 pts",
                  "desc": "Direct reading aloud from notes or slides; no interactive exercise for classmates; extract not explained clearly; lack of preparation."
                }
              ]
            },
            "peerMatrix": {
              "title": "Classmate Observation Notes • Active Peer Listening",
              "desc": "While other groups present, record brief notes on what you learned from their EASA extract and activity.",
              "fields": [
                {
                  "id": "peer_extract_summary",
                  "label": "1. What was their EASA extract about?",
                  "placeholder": "e.g., Team 1 explained EASA rules on temporary displaced thresholds during runway resurfacing..."
                },
                {
                  "id": "peer_vocab_learned",
                  "label": "2. New Technical Words Learned:",
                  "placeholder": "e.g., Declared distances (TORA, TODA, ASDA, LDA), runway safety area, stopway..."
                },
                {
                  "id": "peer_exercise_feedback",
                  "label": "3. What did you enjoy about their exercise?",
                  "placeholder": "e.g., The mini-quiz was fun and made our pair discuss whether the runway was safe to land on..."
                }
              ]
            },
            "safetyCheck": {
              "title": "Activity 5: Simple Safety Check: Clear Communication in Airfield Regulations",
              "summary": "Review the 4 questions in the table below to reflect on why reading comprehension and clear spoken explanation are essential in civil aviation oversight.",
              "rows": [
                {
                  "question": "1. What is the communication challenge?",
                  "answer": "EASA regulations and technical aerodrome specifications use dense legal English that can be difficult for operational teams to interpret quickly."
                },
                {
                  "question": "2. What could happen if misunderstood?",
                  "answer": "Misinterpreting safety requirements leads to non-compliant airfield operations, inadequate risk mitigation, and heightened danger of runway or ramp incidents."
                },
                {
                  "question": "3. How do we fix it?",
                  "answer": "Civil aviation technical officers must know how to break down complex texts into plain, actionable English, teach key vocabulary, and verify team understanding."
                },
                {
                  "question": "4. Operational Takeaway",
                  "answer": "Clear spoken communication and interactive peer engagement turn regulatory rules into everyday safe operational habits."
                }
              ]
            },
            "closingDebrief": {
              "title": "Activity 6: Presentation Reflections & Teacher Feedback",
              "summary": "Record your team reflections, teacher feedback on language and pronunciation, and action points for your semester portfolio. Auto-saved in browser.",
              "fields": [
                {
                  "id": "presentation_reflections",
                  "label": "1. Team Presentation Self-Evaluation",
                  "placeholder": "Record your team thoughts: How clearly did you explain your EASA extract? How well did classmates engage with your exercises? What went best?"
                },
                {
                  "id": "teacher_feedback",
                  "label": "2. Teacher Feedback & Language Corrections",
                  "placeholder": "Record the feedback delivered by your teacher at the end of class: Spoken technical fluency highlights, pronunciation corrections, and goals for Module 2..."
                }
              ]
            }
          },
          "lessonPlan": {
            "title": "Session 7 Lesson Plan - EASA Extract & Interactive Class Activity (2 Hours)",
            "summary": "Formative Evaluation 1: Student groups of up to 4 deliver a 30-minute interactive session based on an EASA documentation extract, teach technical terms, and lead classmate exercises. The teacher concludes with constructive feedback and language corrections.",
            "structure": [
              {
                "part": "Part 1: Group 1 Presentation & Class Activity (30 Mins)",
                "focus": "EASA extract spoken breakdown, vocabulary teaching, classmate reading exercises, and discussion.",
                "activity": "Group 1 presents their chosen EASA extract, explains its technical meaning in plain English, teaches 3 to 5 new terms, and leads classmates through their interactive exercise."
              },
              {
                "part": "Part 2: Group 2 Presentation & Class Activity (30 Mins)",
                "focus": "EASA extract spoken breakdown, vocabulary teaching, classmate reading exercises, and discussion.",
                "activity": "Group 2 presents their chosen EASA extract, explains its technical meaning in plain English, teaches 3 to 5 new terms, and leads classmates through their interactive exercise."
              },
              {
                "part": "Part 3: Group 3 Presentation & Class Activity (30 Mins)",
                "focus": "EASA extract spoken breakdown, vocabulary teaching, classmate reading exercises, and discussion.",
                "activity": "Group 3 presents their chosen EASA extract, explains its technical meaning in plain English, teaches 3 to 5 new terms, and leads classmates through their interactive exercise."
              },
              {
                "part": "Part 4: Teacher Feedback & Spoken Language Corrections (Final Class Wrap-Up)",
                "focus": "Constructive feedback on group delivery, technical terminology deployed, and spoken language corrections.",
                "activity": "The teacher reviews key highlights across all 3 presentations, commends creative exercises, addresses pronunciation and grammatical points, and gives students actionable goals for their portfolios."
              }
            ]
          }
        }
      }
    },
    "2": {
      "id": 2,
      "name": "Module 2",
      "title": "MTF",
      "ddrs": {
        "title": "Développement Durable & Responsabilité Sociétale : Tags et Définitions Officielles",
        "summary": "Le Référentiel National DD&RS de l'Enseignement Supérieur et de la Recherche (Label DD&RS) structure les engagements écologiques, sociétaux et éthiques des établissements et des grands projets de transport selon 5 axes stratégiques et leurs domaines transversaux d'application.",
        "pageUrl": "ddrs2.html",
        "axes": [
          {
            "badge": "Axe 1",
            "num": "1.",
            "title": "Gouvernance et Stratégie",
            "desc": "Intégration du développement durable dans la vision, le projet d'établissement et le pilotage décisionnel. Dialogue continu avec les parties prenantes (étudiants, personnels, collectivités, partenaires), allocation de budgets dédiés et suivi d'indicateurs d'impact mesurables."
          },
          {
            "badge": "Axe 2",
            "num": "2.",
            "title": "Formation et Pédagogie",
            "desc": "Sensibilisation et formation de 100 % des apprenants aux enjeux de la transition socio-écologique (limites planétaires, climat, biodiversité). Intégration transversale des compétences DD&RS (rapport Jouzel / socle MESR) pour préparer les ingénieurs à la prise de décision éthique et responsable."
          },
          {
            "badge": "Axe 3",
            "num": "3.",
            "title": "Recherche et Innovation",
            "desc": "Orientation et valorisation de l'activité scientifique et technologique en réponse aux Objectifs de Développement Durable (ODD). Soutien aux programmes interdisciplinaires, recherche sobre et responsable, éco-conception et transfert de technologies vertes au service de la société."
          },
          {
            "badge": "Axe 4",
            "num": "4.",
            "title": "Gestion Environnementale",
            "desc": "Maîtrise et réduction continue des impacts écologiques directs : décarbonation des mobilités pendulaires et professionnelles, efficacité et sobriété énergétique du patrimoine bâti, gestion circulaire des déchets, préservation de la biodiversité sur site et achats publics responsables."
          },
          {
            "badge": "Axe 5",
            "num": "5.",
            "title": "Politique Sociale et Inclusion",
            "desc": "Engagement institutionnel pour la responsabilité sociétale : égalité professionnelle femmes-hommes, inclusion et accessibilité des personnes en situation de handicap, égalité des chances, amélioration de la qualité de vie et santé globale, et prévention de toute forme de discrimination."
          }
        ],
        "items": [
          {
            "badge": "Axe 1",
            "num": "1.",
            "title": "Gouvernance et Stratégie",
            "desc": "Intégration du développement durable dans la vision, le projet d'établissement et le pilotage décisionnel. Dialogue continu avec les parties prenantes (étudiants, personnels, collectivités, partenaires), allocation de budgets dédiés et suivi d'indicateurs d'impact mesurables.",
            "isMuted": true
          },
          {
            "badge": "Axe 2",
            "num": "2.",
            "title": "Formation et Pédagogie",
            "desc": "Sensibilisation et formation de 100 % des apprenants aux enjeux de la transition socio-écologique (limites planétaires, climat, biodiversité). Intégration transversale des compétences DD&RS (rapport Jouzel / socle MESR) pour préparer les ingénieurs à la prise de décision éthique et responsable.",
            "isMuted": false
          },
          {
            "badge": "Axe 3",
            "num": "3.",
            "title": "Recherche et Innovation",
            "desc": "Orientation et valorisation de l'activité scientifique et technologique en réponse aux Objectifs de Développement Durable (ODD). Soutien aux programmes interdisciplinaires, recherche sobre et responsable, éco-conception et transfert de technologies vertes au service de la société.",
            "isMuted": false
          },
          {
            "badge": "Axe 4",
            "num": "4.",
            "title": "Gestion Environnementale",
            "desc": "Maîtrise et réduction continue des impacts écologiques directs : décarbonation des mobilités pendulaires et professionnelles, efficacité et sobriété énergétique du patrimoine bâti, gestion circulaire des déchets, préservation de la biodiversité sur site et achats publics responsables.",
            "isMuted": false
          },
          {
            "badge": "Axe 5",
            "num": "5.",
            "title": "Politique Sociale et Inclusion",
            "desc": "Engagement institutionnel pour la responsabilité sociétale : égalité professionnelle femmes-hommes, inclusion et accessibilité des personnes en situation de handicap, égalité des chances, amélioration de la qualité de vie et santé globale, et prévention de toute forme de discrimination.",
            "isMuted": false
          },
          {
            "badge": "Tag",
            "num": "6.",
            "title": "Mobilité Durable & Report Modal (Sustainable Mobility)",
            "desc": "Stratégie d'optimisation des transports articulée autour de la hiérarchie « Éviter - Transférer - Améliorer » (ASI). Promotion active du report modal vers le ferroviaire, les transports en commun et les mobilités douces face à l'autosolisme et aux vols court-courriers.",
            "isMuted": true
          },
          {
            "badge": "Tag",
            "num": "7.",
            "title": "Bilan d'Émissions de GES (BEGES / Bilan Carbone)",
            "desc": "Comptabilisation réglementaire des gaz à effet de serre (méthode ADEME / ISO 14064) sur les trois périmètres : Scope 1 (émissions directes), Scope 2 (émissions indirectes énergétiques) et Scope 3 (émissions indirectes amont/aval : déplacements, achats, logistique et cycle de vie).",
            "isMuted": false
          },
          {
            "badge": "Tag",
            "num": "8.",
            "title": "Sobriété Énergétique & Efficacité",
            "desc": "Démarche articulant la sobriété (questionnement et réduction des consommations par la modification des comportements et des usages collectifs) et l'efficacité (optimisation technique des rendements énergétiques pour un même niveau de service).",
            "isMuted": false
          },
          {
            "badge": "Tag",
            "num": "9.",
            "title": "Préservation de la Biodiversité & Zéro Artificialisation Nette (ZAN)",
            "desc": "Protection des écosystèmes et des continuités écologiques (trames vertes et bleues). Application des exigences légales (loi Climat et Résilience) visant à stopper la disparition nette d'espaces naturels et agricoles causée par les infrastructures et l'aménagement.",
            "isMuted": false
          },
          {
            "badge": "Tag",
            "num": "10.",
            "title": "Équité Territoriale & Accessibilité (Territorial Equity)",
            "desc": "Principe de justice spatiale garantissant un accès universel, abordable et sécurisé aux réseaux de transport et aux services d'intérêt général pour l'ensemble des territoires (urbains, périurbains et ruraux), luttant contre la fracture et la précarité mobilité.",
            "isMuted": false
          },
          {
            "badge": "Tag",
            "num": "11.",
            "title": "Achats Responsables & Analyse du Cycle de Vie (ACV / LCA)",
            "desc": "Intégration systématique de critères environnementaux et sociaux dans la commande publique et privée. Évaluation globale des impacts de chaque produit, infrastructure ou service de son extraction jusqu'à son recyclage ou élimination finale.",
            "isMuted": false
          },
          {
            "badge": "Tag",
            "num": "12.",
            "title": "Objectifs de Développement Durable (ODD - Agenda 2030)",
            "desc": "Cadre universel des Nations Unies comprenant 17 objectifs interdépendants pour concilier prospérité économique, progrès social et protection de la biosphère. Les politiques de transport et d'ingénierie s'articulent principalement autour des ODD 9, 11, 12 et 13.",
            "isMuted": false
          }
        ]
      },
      "sessions": {
        "1": {
          "session": 1,
          "objectives": {
            "title": "Session 1 Objectives - Aerodynamics & Flight Principles",
            "summary": "By the end of this session, you will be able to explain the four fundamental forces of flight, describe the three aircraft axes and their corresponding control surfaces, use cause-and-effect conditionals accurately, and communicate aerodynamic flight scenarios with professional B2 fluency.",
            "items": [
              {
                "num": 1,
                "title": "Explain the Four Forces of Flight in Equilibrium",
                "description": "Describe how lift, weight, thrust, and drag interact during straight-and-level flight, climbs, descents, and turns without technical jargon.",
                "part": "Part 1"
              },
              {
                "num": 2,
                "title": "Identify the Three Aircraft Axes and Primary Flight Controls",
                "description": "Accurately name and describe the lateral (pitch / elevators), longitudinal (roll / ailerons), and vertical (yaw / rudder) axes.",
                "part": "Part 2"
              },
              {
                "num": 3,
                "title": "Deploy Cause & Effect Conditionals in Flight Physics",
                "description": "Formulate zero and first conditionals with if, when, as, and unless to explain aerodynamic consequences and speed-drag dynamics.",
                "part": "Part 3"
              },
              {
                "num": 4,
                "title": "Engage in Control Surface & Flight Simulation Role-Plays",
                "description": "Role-play flight control inputs and aerodynamic feedback between pilots and flight test engineers in interactive partner games.",
                "part": "Part 4"
              },
              {
                "num": 5,
                "title": "Analyze Stall Dynamics and Operational Recovery Briefings",
                "description": "Discuss angle of attack, boundary layer separation, stall warning systems, and recovery actions in clear, professional English.",
                "part": "Part 5"
              }
            ]
          },
          "lessonPlan": {
            "title": "Session 1 Lesson Plan (2 Hours)",
            "summary": "A 2-hour communicative session featuring an aviation news warm-up, flight forces diagnostic, cause-and-effect language clinic, the 3-axes kinesthetic simulation, an operational stall scenario, and vocabulary consolidation.",
            "items": [
              {
                "title": "Part 1: Aviation News & Course Entry Warm-Up Check",
                "description": "Weekly aviation news warm-up and diagnostic spot-check connecting Module 1 aerodrome operations to airborne flight physics.",
                "part": "Part 1"
              },
              {
                "title": "Part 2: The Four Forces & Airflow Quick Check",
                "description": "Interactive vocabulary matching: connecting lift, thrust, weight, drag, airfoil camber, and angle of attack to real flight phases.",
                "part": "Part 2"
              },
              {
                "title": "Part 3: Language Focus: Cause & Effect Linkers",
                "description": "Expressing aerodynamic consequences with conditionals and causal connectors (if, when, as a result of, leads to, unless).",
                "part": "Part 3"
              },
              {
                "title": "Part 4: The 3 Axes & Control Surfaces Game / Role-Play",
                "description": "Interactive kinesthetic 'Human Flight Simulator' game and pilot-to-flight-test-engineer debriefing role-play.",
                "part": "Part 4"
              },
              {
                "title": "Part 5: Aerodynamic Dilemma: High-Altitude Stall Recovery",
                "description": "Operational case study: analyzing stall warnings, high-altitude buffeting, and crew communication during flight envelope excursions.",
                "part": "Part 5"
              },
              {
                "title": "Part 6: Vocabulary Review, Pronunciation & Class Wrap-Up",
                "description": "Pronunciation stress practice (aero-DY-na-mics, cam-ber, sta-bi-LI-zer, ai-ler-on) and personal learning log entry.",
                "part": "Part 6"
              }
            ]
          },
          "lessonContent": {
            "hero": {
              "title": "Aerodynamics & Flight Principles",
              "subtitle": "The Four Forces of Flight, The Three Axes & Aerodynamic Control Surfaces",
              "image": "images/aas_m2card1.jpg",
              "level": "CEFR B2",
              "role": "Flight Crew / Flight Test Engineer & ATCO",
              "duration": "120 Minutes"
            },
            "openingSession": {
              "modeBadges": [
                "👥 Aerodynamic Spot-Check",
                "⏱️ 5 min pairs + 5 min plenary",
                "🎯 Flight Physics Quick Check"
              ],
              "instructions": [
                "Step 1 (Aviation Headlines - 3 mins): In pairs, discuss the opening news bullet on composite winglets and stall training advisories. Why are airlines prioritizing aerodynamics for both fuel economy and safety?",
                "Step 2 (Aerodynamics Quick Check - 4 mins): Test each other on the 4 foundational flight physics questions below without viewing the answers.",
                "Step 3 (Verify & Clarify - 3 mins): Click \"Reveal Answer\" to check explanations. Clarify the essential difference between pitch attitude (horizon reference) and angle of attack (relative wind reference)."
              ],
              "deliverable": "Accurately explain the difference between Angle of Attack and Pitch Attitude during the instructor spot-check.",
              "teacherNotes": "Use a model aircraft or your hands to demonstrate pitch attitude vs. relative wind and angle of attack. Ensure students realize AoA can exceed critical limit even in nose-low attitudes.",
              "title": "Activity 1: Aviation News & Principles Warm-Up",
              "summary": "Opening warm-up examining current aerospace headlines and testing foundational aerodynamic concepts.",
              "newsPrompts": [
                "Airlines evaluate next-generation winglet retrofits to shave 3% off cruise fuel burn on transatlantic routes.",
                "FAA issues updated training advisory for transport category pilots on high-altitude stall recognition and recovery.",
                "Manufacturers test blended-wing-body prototypes offering up to 30% drag reduction for future commercial transports."
              ],
              "diagnostic": {
                "title": "Aerodynamics Vocabulary Quick Check",
                "instructions": "Discuss each question in pairs before revealing the operational distinction:",
                "questions": [
                  {
                    "id": 1,
                    "q": "What is the critical difference between 'Angle of Attack' (AoA) and 'Pitch Attitude'?",
                    "answer": "Pitch attitude is the angle of the aircraft's longitudinal axis relative to the horizon. Angle of attack (AoA) is the angle between the wing's chord line and the oncoming relative airflow. An aircraft can be in a nose-down attitude and still exceed the critical AoA!",
                    "part": "Part 1"
                  },
                  {
                    "id": 2,
                    "q": "How does 'induced drag' differ from 'parasitic drag' as an aircraft accelerates?",
                    "answer": "Parasitic drag (friction and form drag) increases with the square of airspeed. Induced drag is the penalty for generating lift and decreases as airspeed increases. Total drag is minimized at the best glide speed (L/D max).",
                    "part": "Part 2"
                  },
                  {
                    "id": 3,
                    "q": "Which primary flight control surface produces yaw, and around which axis does it rotate?",
                    "answer": "The rudder produces yaw, rotating the aircraft around its vertical (normal) axis. It is controlled by the pilot's rudder pedals.",
                    "part": "Part 3"
                  },
                  {
                    "id": 4,
                    "q": "What occurs aerodynamically when an airfoil exceeds its critical angle of attack?",
                    "answer": "The smooth boundary layer airflow separates from the upper wing surface, creating turbulent eddies, causing an abrupt loss of lift and a severe increase in drag—a stall.",
                    "part": "Part 4"
                  }
                ]
              }
            },
            "forcesPrinciples": {
              "modeBadges": [
                "⚖️ Force Balance Analysis",
                "⏱️ 8 min study + 12 min paired explanation",
                "🎯 Technical Equilibrium B2"
              ],
              "instructions": [
                "Step 1 (Force Vector Review - 8 mins): Study the 4 forces interactive cards. Review the aerodynamic definitions, equilibrium equations, and how each vector acts on the aircraft center of gravity.",
                "Step 2 (Maneuver Vector Challenge - 8 mins): In pairs, describe what happens to the vectors in 3 specific flight regimes: (1) Steady Climb, (2) 45-degree Coordinated Turn, (3) Clean Power-Off Glide.",
                "Step 3 (Spoken Debrief - 4 mins): Volunteer or answer the teacher spot-check by explaining why total lift must increase during a banked turn to maintain altitude."
              ],
              "deliverable": "Clearly explain the force balance equations for both level flight and a banked turn in technical B2 English.",
              "teacherNotes": "Emphasize that lift acts perpendicular to the flight path / relative wind, while weight acts toward Earth's center. In a turn, vertical component of lift balances weight, requiring increased total lift (load factor / G-load).",
              "title": "Activity 2: The Four Forces in Equilibrium & Maneuvers",
              "summary": "Analyze the 4 forces acting on an aircraft and explain how pilots create unbalance to maneuver.",
              "forces": [
                {
                  "name": "Lift (L)",
                  "badge": "Upward Aerodynamic Force",
                  "formula": "L = 1/2 · ρ · V² · S · CL",
                  "description": "Generated by the pressure differential created across the cambered airfoil (lower pressure above, higher pressure below) as air flows across the wing.",
                  "operationalNote": "In straight-and-level unaccelerated flight, Lift equals Weight (L = W). In a banked turn, lift must increase to maintain altitude.",
                  "part": "Part 1"
                },
                {
                  "name": "Weight / Gravity (W)",
                  "badge": "Downward Force",
                  "formula": "W = mass · gravity",
                  "description": "The downward gravitational pull directed toward the center of the Earth, acting continuously through the aircraft Center of Gravity (CG).",
                  "operationalNote": "Weight varies continuously in flight as fuel is burned, changing the aircraft's stall speed, climb performance, and landing reference speeds (Vref).",
                  "part": "Part 2"
                },
                {
                  "name": "Thrust (T)",
                  "badge": "Forward Propulsive Force",
                  "formula": "T = mass flow · acceleration",
                  "description": "The forward force produced by the engines (turbofans, turboprops, or pistons) pushing air rearward to propel the aircraft through the air mass.",
                  "operationalNote": "In steady unaccelerated level flight, Thrust equals Drag (T = D). Excess thrust allows the aircraft to climb or accelerate.",
                  "part": "Part 3"
                },
                {
                  "name": "Drag (D)",
                  "badge": "Rearward Retarding Force",
                  "formula": "D = D(parasitic) + D(induced)",
                  "description": "The natural aerodynamic resistance force acting parallel and opposite to the direction of motion through the atmosphere.",
                  "operationalNote": "Parasitic drag comes from skin friction, antennas, and form drag; induced drag is generated by high-pressure air curling around wingtips into vortices.",
                  "part": "Part 4"
                }
              ]
            },
            "grammarClinic": {
              "modeBadges": [
                "⚡ Cause & Effect Workshop",
                "⏱️ 8 min grammar + 12 min drills",
                "🎯 Technical Precision"
              ],
              "instructions": [
                "Step 1 (Aerodynamic Conditionals - 8 mins): Review the grammatical formulas for scientific invariants (Zero Conditional: If + present $\\rightarrow$ present) and operational contingencies (First Conditional: If + present $\\rightarrow$ will + verb).",
                "Step 2 (Interactive Sentence Drills - 7 mins): Complete the 4 fill-in-the-blank causal sentences, selecting the correct connector (unless, due to, results in, provided that).",
                "Step 3 (Peer Verification - 5 mins): Compare answers with your partner. Say each sentence aloud with natural sentence stress on key aerodynamic terms before clicking \"Reveal Answer\"."
              ],
              "deliverable": "Flawlessly formulate 4 conditional aerodynamic statements with correct tense agreement and causal connectors.",
              "teacherNotes": "Warn students against common errors: using \"will\" in the if-clause (\"If airspeed will drop...\" ❌) and confusing \"due to\" (requires noun) with \"because\" (requires clause).",
              "title": "Activity 3: Language Focus: Cause & Effect in Flight Physics",
              "summary": "Mastering conditional structures and causal connectors to explain aerodynamic phenomena in plain B2 English.",
              "structures": [
                {
                  "pattern": "Zero / First Conditionals (Physical Rules & Operational Truths)",
                  "examples": [
                    "If the angle of attack exceeds 16 degrees, the wing stalls immediately.",
                    "When airspeed drops below Vapp, the flight control computers will trigger an audio stall warning."
                  ],
                  "part": "Part 1"
                },
                {
                  "pattern": "Causal Verbs & Prepositional Connectors",
                  "examples": [
                    "Deploying wingtip sharklets reduces induced drag, thereby improving cruise fuel burn.",
                    "High density altitude results in longer takeoff ground rolls due to reduced air density."
                  ],
                  "part": "Part 2"
                }
              ],
              "drills": [
                {
                  "id": 1,
                  "prompt": "Combine using 'As a result of': The airflow separates from the upper wing surface. The aircraft loses lift rapidly.",
                  "answer": "As a result of airflow separating from the upper wing surface, the aircraft loses lift rapidly.",
                  "part": "Part 1"
                },
                {
                  "id": 2,
                  "prompt": "Combine using 'Unless': The pilot increases engine thrust. The aircraft will not be able to maintain altitude in a steep turn.",
                  "answer": "Unless the pilot increases engine thrust, the aircraft will not be able to maintain altitude in a steep turn.",
                  "part": "Part 2"
                },
                {
                  "id": 3,
                  "prompt": "Combine using 'leads to': Cold air is denser than warm air. Cold weather creates shorter takeoff distances.",
                  "answer": "Cold air is denser than warm air, which leads to shorter takeoff distances.",
                  "part": "Part 3"
                }
              ]
            },
            "axesGame": {
              "modeBadges": [
                "🎮 Kinesthetic Simulator & Role-Play",
                "⏱️ 12 min game + 18 min pilot debrief",
                "🗣️ Dynamic Control Surfaces"
              ],
              "instructions": [
                "Step 1 (Kinesthetic Simulator Game - 12 mins): Partner A acts as Pilot Flying giving control commands (\"Applying left rudder to counter crosswind\"); Partner B acts as Aircraft, demonstrating the physical motion with their hands and naming the axis and surface movement. Swap roles after 6 minutes.",
                "Step 2 (Role-Play Briefing - 10 mins): Partner A takes Role Card 1 (Flight Test Captain); Partner B takes Role Card 2 (Avionics & Flight Control Engineer). Simulate a post-flight debrief analyzing flight control feedback, trimming issues, or crosswind control authority.",
                "Step 3 (Class Demo - 8 mins): One pair demonstrates an uncoordinated flight scenario (skid/slip) and explains the corrective rudder-aileron input to the class."
              ],
              "deliverable": "A 2-minute fluent pilot-to-engineer debrief detailing control surface deflections and aircraft axis reactions.",
              "teacherNotes": "This high-energy activity builds muscular and spatial memory. Ensure students use correct technical verbs: deflect, pivot, rotate, yaw, roll, pitch up/down. Check for proper preposition use (around the vertical axis).",
              "title": "Activity 4: The 3 Axes & Control Surfaces Game / Role-Play",
              "summary": "Interactive 'Human Flight Simulator' kinesthetic game and pilot-to-flight-test-engineer debrief role-play.",
              "axes": [
                {
                  "axis": "Lateral Axis (Pitch)",
                  "direction": "Runs from wingtip to wingtip through the Center of Gravity.",
                  "movement": "Pitch Up / Pitch Down (Nose rises or falls).",
                  "controlSurface": "Elevators (mounted on the horizontal stabilizer).",
                  "cockpitInput": "Pulling back or pushing forward on the control column / sidestick.",
                  "part": "Part 1"
                },
                {
                  "axis": "Longitudinal Axis (Roll)",
                  "direction": "Runs from the aircraft nose cone to the tail cone.",
                  "movement": "Roll / Bank (Wings tilt left or right).",
                  "controlSurface": "Ailerons (on the trailing edge of outer wings) + Roll Spoilers.",
                  "cockpitInput": "Turning the control yoke or deflecting the sidestick laterally.",
                  "part": "Part 2"
                },
                {
                  "axis": "Vertical / Normal Axis (Yaw)",
                  "direction": "Runs vertically through the top and bottom of the fuselage.",
                  "movement": "Yaw (Nose points left or right relative to flight path).",
                  "controlSurface": "Rudder (hinged to the vertical fin).",
                  "cockpitInput": "Pressing the left or right rudder pedals on the cockpit floor.",
                  "part": "Part 3"
                }
              ],
              "roleplayCards": [
                {
                  "role": "Test Pilot",
                  "prompt": "You are testing control sensitivity on a flight test. Report unusual flutter on the ailerons when rolling into a 30-degree bank and explain the aerodynamic feeling to your engineer.",
                  "part": "Part 1"
                },
                {
                  "role": "Flight Test Engineer",
                  "prompt": "Ask the pilot specific questions about airspeed, trim position, and elevator feedback during the maneuver. Propose a checklist verification.",
                  "part": "Part 2"
                }
              ]
            },
            "stallScenario": {
              "modeBadges": [
                "🚨 Cockpit Emergency Case Study",
                "⏱️ 8 min reading + 15 min crew response + 7 min debrief",
                "🎯 Standard Operating Procedures"
              ],
              "instructions": [
                "Step 1 (Scenario Analysis - 8 mins): Read the authentic flight deck incident transcript. Identify the dangerous aerodynamic misconception made by the First Officer (confusing altitude loss with pitch attitude).",
                "Step 2 (Cockpit Communication & Callouts - 15 mins): In pairs, role-play the cockpit crew communication. Draft the Captain's clear callouts (\"STALL, I have control, pitching down\") and the First Officer's verbal confirmations.",
                "Step 3 (Cockpit Debrief Role-Play - 7 mins): Role-play the debrief between Captain and FO after leveling off at FL330. Address crew resource management (CRM), sensor iced-over pitot tubes, and aerodynamic AoA awareness."
              ],
              "deliverable": "A clear 3-step cockpit communication script followed by an authentic 2-minute cockpit CRM debrief.",
              "teacherNotes": "Reference high-profile real-world accidents (AF447, Colgan 3407) where pulling back on the stick stalled the aircraft into the ground or ocean. Reinforce the aerodynamic invariant: The only way to recover from a stall is to reduce the angle of attack below the critical limit.",
              "title": "Activity 5: Operational Scenario: Stall Recovery & High-Altitude Turbulence",
              "summary": "Team case study analyzing stall warnings, stick-shaker activation, and crew coordination during atmospheric turbulence.",
              "scenarioText": "Cruising at FL370 in turbulent air near the equator, Flight 204 encounters severe mountain wave downdrafts. The airspeed drops rapidly toward the low-speed buffet boundary. Suddenly, the master warning chimes and the stick-shaker vibrates violently. The junior First Officer reflexively pulls back on the sidestick, increasing the angle of attack.",
              "tasks": [
                "Identify the dangerous aerodynamic error made by the First Officer and explain why pulling back worsens a stall.",
                "Practice the clear standard aviation English callouts the Captain and First Officer use to coordinate recovery (pitching down, leveling wings, advancing thrust smoothly).",
                "Role-play the cockpit debrief after recovering safe airspeed and stabilizing at FL330."
              ]
            },
            "closingReview": {
              "modeBadges": [
                "🏁 Final Technical Wrap-Up",
                "⏱️ 5 min audit + 5 min pronunciation",
                "🎯 Aerodynamic Vocabulary Mastery"
              ],
              "instructions": [
                "Step 1 (Core Checkpoints Audit - 5 mins): In pairs, run through the 3 technical checkpoints. Confirm you can explain the 4 forces, 3 axes, and stall recovery without hesitation.",
                "Step 2 (Pronunciation Rapid Fire - 3 mins): Drill the tricky multisyllabic aerodynamic terms (ae-ro-dy-NAM-ic, al-ti-tude, e-qui-LIB-ri-um, hor-i-ZON-tal, sta-bi-LI-zer).",
                "Step 3 (Self-Study Assignment - 2 mins): Review the 18 vocabulary flashcards in the Revision tab and prepare your spoken briefing for Session 2."
              ],
              "deliverable": "Verbally confirm mastery of the 3 technical checkpoints and demonstrate accurate stress placement on key aerodynamic terms.",
              "teacherNotes": "Quickly drill the class on word stress for \"aerodynamics\" (stress on NAM) and \"equilibrium\" (stress on LIB). Preview Session 2: Aircraft Anatomy (internal systems and external walkarounds).",
              "title": "Activity 6: Vocabulary Review & Class Wrap-Up",
              "summary": "Consolidate the 18 key aerodynamic terms, verify pronunciation stress, and prepare for Session 2 Aircraft Anatomy.",
              "checkpoints": [
                "Can you explain the 4 forces of flight and how they balance in level cruise?",
                "Can you name the 3 axes of rotation and their corresponding primary control surfaces without hesitating?",
                "Can you use cause-and-effect linkers (leads to, results in, unless, if) when describing aerodynamic stall conditions?"
              ]
            }
          },
          "revision": {
            "title": "Session 1 Revision - Aerodynamics & Flight Principles",
            "summary": "Master the 18 core vocabulary terms for Aerodynamics & Flight Principles to discuss the four forces, aircraft axes, and flight control surfaces.",
            "terms": [
              {
                "num": "01",
                "term": "Lift",
                "definition": "The aerodynamic upward force generated by the wings perpendicular to the relative airflow, overcoming weight.",
                "part": "Part 1"
              },
              {
                "num": "02",
                "term": "Thrust",
                "definition": "The forward force produced by the engines that overcomes aerodynamic drag.",
                "part": "Part 2"
              },
              {
                "num": "03",
                "term": "Weight",
                "definition": "The downward gravitational force pulling the aircraft toward the Earth, directly opposed by lift.",
                "part": "Part 3"
              },
              {
                "num": "04",
                "term": "Drag",
                "definition": "The retarding aerodynamic resistance force acting parallel and opposite to the direction of flight.",
                "part": "Part 4"
              },
              {
                "num": "05",
                "term": "Angle of Attack (AoA)",
                "definition": "The acute angle formed between the chord line of the airfoil and the oncoming relative wind.",
                "part": "Part 5"
              },
              {
                "num": "06",
                "term": "Airfoil",
                "definition": "A streamlined surface, such as an aircraft wing or rotor blade, designed to create lift as air flows over it.",
                "part": "Part 6"
              },
              {
                "num": "07",
                "term": "Camber",
                "definition": "The convex asymmetry or curvature between the upper and lower surfaces of an airfoil.",
                "part": "Part 7"
              },
              {
                "num": "08",
                "term": "Boundary Layer",
                "definition": "The thin layer of air immediately adjacent to the aircraft surface where viscous forces slow the airflow.",
                "part": "Part 8"
              },
              {
                "num": "09",
                "term": "Stall",
                "definition": "A sudden reduction in lift caused by exceeding the critical angle of attack, resulting in airflow separation from the upper wing.",
                "part": "Part 9"
              },
              {
                "num": "10",
                "term": "Lateral Axis",
                "definition": "The imaginary horizontal line running wingtip-to-wingtip around which the aircraft pitches up or down.",
                "part": "Part 10"
              },
              {
                "num": "11",
                "term": "Longitudinal Axis",
                "definition": "The imaginary line running from nose to tail around which the aircraft rolls or banks.",
                "part": "Part 11"
              },
              {
                "num": "12",
                "term": "Vertical Axis",
                "definition": "The imaginary vertical line running top-to-bottom through the center of gravity around which the aircraft yaws.",
                "part": "Part 12"
              },
              {
                "num": "13",
                "term": "Pitch",
                "definition": "The rotational movement around the lateral axis causing the nose of the aircraft to move up or down.",
                "part": "Part 13"
              },
              {
                "num": "14",
                "term": "Roll",
                "definition": "The rotational movement around the longitudinal axis causing the aircraft wings to bank left or right.",
                "part": "Part 14"
              },
              {
                "num": "15",
                "term": "Yaw",
                "definition": "The rotational movement around the vertical axis causing the aircraft nose to turn left or right.",
                "part": "Part 15"
              },
              {
                "num": "16",
                "term": "Elevator",
                "definition": "The movable horizontal flight control surface on the tail empennage used to control pitch.",
                "part": "Part 16"
              },
              {
                "num": "17",
                "term": "Aileron",
                "definition": "A hinged control surface on the trailing edge of each wing used to control roll and banking.",
                "part": "Part 17"
              },
              {
                "num": "18",
                "term": "Rudder",
                "definition": "The primary vertical flight control surface hinged to the fin used to control yaw.",
                "part": "Part 18"
              }
            ]
          },
          "materials": {
            "videos": [
              {
                "title": "Video 1: The Four Forces of Flight Simply Explained",
                "watchUrl": "https://www.youtube.com/watch?v=5ltjFEei3AI",
                "tag": "Flight Physics",
                "videoId": "5ltjFEei3AI",
                "embedUrl": "https://www.youtube-nocookie.com/embed/5ltjFEei3AI",
                "caption": "Focus: Watch how lift, weight, thrust, and drag achieve aerodynamic equilibrium in steady flight.",
                "part": "Part 1"
              },
              {
                "title": "Video 2: Primary Flight Controls: Ground Lesson",
                "watchUrl": "https://www.youtube.com/watch?v=LZFehDh7LxI",
                "tag": "Flight Controls",
                "videoId": "LZFehDh7LxI",
                "embedUrl": "https://www.youtube-nocookie.com/embed/LZFehDh7LxI",
                "caption": "Focus: Master the 3 axes of rotation (pitch, roll, yaw) and how elevators, ailerons, and rudder manipulate airflow.",
                "part": "Part 2"
              },
              {
                "title": "Video 3: What Causes an Airplane to Stall?",
                "watchUrl": "https://www.youtube.com/watch?v=hIv-BLf6PoE",
                "tag": "Flight Safety",
                "videoId": "hIv-BLf6PoE",
                "embedUrl": "https://www.youtube-nocookie.com/embed/hIv-BLf6PoE",
                "caption": "Focus: Examine critical angle of attack (AOA), airflow detachment from the upper camber, stick-shakers, and recovery technique.",
                "part": "Part 3"
              }
            ],
            "articles": [
              {
                "topic": "Aerodynamic Engineering",
                "sourceTag": "Aviation Today",
                "heading": "How Modern Wingtip Devices Cut Induced Drag and Fuel Burn",
                "snippet": "Examine how blended winglets and sharklets manage high-pressure wingtip vortices, reducing induced drag by up to 5% on commercial flights.",
                "url": "https://www.aviationtoday.com",
                "readTime": "Estimated read: 4-5 mins",
                "part": "Part 1"
              },
              {
                "topic": "Flight Safety Operations",
                "sourceTag": "Flight Safety Foundation",
                "heading": "Understanding Aerodynamic Stalls in Commercial Jet Operations",
                "snippet": "Review how angle of attack sensors, stick shakers, and fly-by-wire flight envelope protection prevent catastrophic boundary layer separation.",
                "url": "https://flightsafety.org",
                "readTime": "Estimated read: 5-6 mins",
                "part": "Part 2"
              }
            ],
            "resources": [
              {
                "url": "https://www.grc.nasa.gov/www/k-12/airplane/index.html",
                "tag": "01 • Flight Physics",
                "name": "NASA Glenn Beginner's Guide to Aeronautics",
                "desc": "Official educational guides on Bernoulli's principle, lift equations, and airfoil camber.",
                "part": "Part 1"
              },
              {
                "url": "https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/phak",
                "tag": "02 • Flight Manual",
                "name": "FAA Pilot's Handbook of Aeronautical Knowledge",
                "desc": "Chapter 5: Aerodynamics of flight, aircraft stability, and stall/spin recovery procedures.",
                "part": "Part 2"
              },
              {
                "url": "https://ocw.mit.edu",
                "tag": "03 • Academic Courses",
                "name": "MIT OpenCourseWare Flight Dynamics",
                "desc": "Open aerospace engineering lecture notes on boundary layer control and drag polar curves.",
                "part": "Part 3"
              },
              {
                "url": "https://aircraft.airbus.com/en/services/maintain/fast-technical-magazine",
                "tag": "04 • Airbus Engineering",
                "name": "Airbus FAST Magazine: Aerodynamic Optimization",
                "desc": "In-depth technical articles on sharklet wingtip designs and laminar flow aerodynamics.",
                "part": "Part 4"
              },
              {
                "url": "https://www.boeing.com/commercial/aeromagazine",
                "tag": "05 • Boeing Technology",
                "name": "Boeing AERO Magazine: Fuel & Drag Reduction",
                "desc": "Engineering case studies on surface finishes, drag cleanup, and flight control optimization.",
                "part": "Part 5"
              },
              {
                "url": "https://www.skybrary.aero/articles/aerodynamic-stall",
                "tag": "06 • Safety Portal",
                "name": "Skybrary: Aerodynamic Stall & Angle of Attack",
                "desc": "Operational aviation safety portal on stall warning margins, stick-shakers, and recovery.",
                "part": "Part 6"
              }
            ],
            "grammar": {
              "title": "Cause-and-Effect Structures & Conditional Relationships in Flight Physics",
              "badge": "Flight Physics",
              "patternTitle": "Aero Cause & Effect Formula",
              "formula": "Due to / As a result of + Noun Phrase, [Consequence] || If + Present, [Result]",
              "rulesTitle": "Core Communicative Guidelines",
              "rules": [
                "<strong style=\"color: #1e293b;\">1. Cause & Prepositional Linkers (Due to / Owing to / Because of):</strong> Introduces aerodynamic forces triggering an outcome (<em>'Due to increased camber, airflow accelerates over the upper surface'</em>).",
                "<strong style=\"color: #1e293b;\">2. Result Linkers (Consequently / As a result / Leading to):</strong> Links physical actions to reactions (<em>'Air pressure decreases above the wing, consequently generating lift'</em>).",
                "<strong style=\"color: #1e293b;\">3. Zero Conditional (Scientific Invariants):</strong> Expresses universal physical laws (<em>'If the angle of attack exceeds 15 degrees, the airflow separates and the wing stalls'</em>).",
                "<strong style=\"color: #1e293b;\">4. First Conditional (Operational Contingencies):</strong> Expresses flight deck actions (<em>'If airspeed drops below Vref during approach, the flight crew will advance the throttles immediately'</em>)."
              ],
              "trap": "⚠️ Technical English & Spoken Structure Alert: 'Due to' and 'because of' MUST be followed by a noun or noun phrase. 'Because' and 'since' are conjunctions followed by a subject + verb clause.",
              "examplesTitle": "Authentic Operational Examples",
              "examples": [
                "Due to boundary layer separation at high angles of attack, the aircraft experiences severe aerodynamic buffeting.",
                "If the pilot increases pitch attitude without adding thrust, airspeed will decay rapidly."
              ]
            },
            "pageUrl": "session1/admat_aas2.html"
          }
        },
        "2": {
          "session": 2,
          "objectives": {
            "title": "Session 2 Objectives - Aircraft Anatomy: Structure & Systems",
            "summary": "By the end of this session, you will be able to identify external and internal aircraft parts from diagrams, use spatial prepositions and functional descriptors accurately, conduct a simulated pre-flight exterior walkaround, and report mechanical defects in professional B2 English.",
            "items": [
              {
                "num": 1,
                "title": "Identify External & Internal Aircraft Components",
                "description": "Accurately name key airframe components including slats, flaps, ailerons, empennage, radome, landing gear, flight deck instruments, and cabin bulkheads.",
                "part": "Part 1"
              },
              {
                "num": 2,
                "title": "Deploy Spatial Prepositions & Functional Descriptors",
                "description": "Describe the physical position and operational purpose of parts using prepositions (along, behind, flush-mounted, adjacent to) and purpose clauses.",
                "part": "Part 2"
              },
              {
                "num": 3,
                "title": "Perform a 360-Degree Pre-Flight Walkaround Inspection Role-Play",
                "description": "Simulate a captain or maintenance engineer inspecting the airframe, identifying foreign object damage (FOD), leaks, and structural dents.",
                "part": "Part 3"
              },
              {
                "num": 4,
                "title": "Communicate Cockpit & Cabin Defect Handovers",
                "description": "Discuss whether unserviceable components violate the Minimum Equipment List (MEL) and agree on dispatch decisions.",
                "part": "Part 4"
              },
              {
                "num": 5,
                "title": "Master High-Frequency Structural Pronunciation",
                "description": "Correctly pronounce and stress specialized aeronautical components without hesitating during oral interactions.",
                "part": "Part 5"
              }
            ]
          },
          "lessonPlan": {
            "title": "Session 2 Lesson Plan (2 Hours)",
            "summary": "A 2-hour communicative session combining aviation news, an airframe diagram labeling challenge, spatial grammar clinic, a 360-degree walkaround inspection simulation, MEL defect handovers, and pronunciation drills.",
            "items": [
              {
                "title": "Part 1: Aviation News & Session 1 Aerodynamics Spot-Check",
                "description": "Weekly aviation news warm-up and rapid spot-check on the 4 forces, angle of attack, and the 3 aircraft axes.",
                "part": "Part 1"
              },
              {
                "title": "Part 2: Airframe Diagram Labeling Race",
                "description": "Collaborative visual diagram race: identifying and labeling external control surfaces and internal cabin/cockpit zones.",
                "part": "Part 2"
              },
              {
                "title": "Part 3: Language Focus: Spatial Prepositions & Functions",
                "description": "Describing locations and mechanical functions using relative clauses and spatial prepositions (situated along, mounted to, designed to).",
                "part": "Part 3"
              },
              {
                "title": "Part 4: Pre-Flight Walkaround Inspection Role-Play",
                "description": "Captain & Ramp Maintenance Engineer simulation: performing an exterior walkaround and reporting simulated defects.",
                "part": "Part 4"
              },
              {
                "title": "Part 5: Cockpit & Cabin Defect Handover Workshop",
                "description": "Consulting the Minimum Equipment List (MEL) to negotiate dispatch decisions for inoperative cabin or airframe items.",
                "part": "Part 5"
              },
              {
                "title": "Part 6: Vocabulary Review, Pronunciation & Class Wrap-Up",
                "description": "Pronunciation stress practice (fu-se-lage, emp-en-nage, hy-drau-lic, ra-dome) and vocabulary log consolidation.",
                "part": "Part 6"
              }
            ]
          },
          "lessonContent": {
            "hero": {
              "title": "Aircraft Anatomy: Structure & Systems",
              "subtitle": "External Airframe Components, Flight Deck Controls & Pre-Flight Walkaround Inspections",
              "image": "images/aas_m2card2.jpg",
              "level": "CEFR B2",
              "role": "Flight Crew / Line Maintenance Engineer",
              "duration": "120 Minutes"
            },
            "openingSession": {
              "modeBadges": [
                "⚡ Opening Warm-Up & News Scan",
                "⏱️ 3 min news + 4 min quick check + 3 min verification",
                "🎯 Aerodynamics to Anatomy Transition"
              ],
              "instructions": [
                "Step 1 (Maintenance Headlines - 3 mins): Read the three weekly maintenance and structural headlines. Identify the airframe component most vulnerable to composite fatigue.",
                "Step 2 (Session 1 Review Check - 4 mins): Answer the 4 review questions covering forces in equilibrium and control surfaces without consulting Session 1 notes.",
                "Step 3 (Pair Verification - 3 mins): Compare your responses with your wingman. Toggle answers to verify technical precision and aerodynamic terminology."
              ],
              "deliverable": "Verbally answer all 4 spot-check questions with technical accuracy using correct aviation vocabulary.",
              "teacherNotes": "Ensure students connect Session 1's aerodynamic concepts (pitch, roll, yaw, lift) to the physical surfaces examined today (elevators, ailerons, rudder, flaps, slats).",
              "title": "Activity 1: Aviation News & Session 1 Spot-Check",
              "summary": "Opening news debrief followed by a rapid-fire check on aerodynamics from Session 1.",
              "newsPrompts": [
                "Airbus introduces lightweight titanium-printed hydraulic brackets to save airframe weight on new deliveries.",
                "EASA mandates ultrasonic inspections of horizontal stabilizer attach pins across regional turboprop fleets.",
                "Airport ground handler in London penalized after conveyor belt loader strikes engine cowling during pushback."
              ],
              "diagnostic": {
                "title": "Session 1 Knowledge Check",
                "instructions": "Confirm these 4 points before beginning aircraft anatomy:",
                "questions": [
                  {
                    "id": 1,
                    "q": "Which control surface controls roll, and where is it located on the wing?",
                    "answer": "Ailerons control roll; they are hinged to the trailing edge of each outer wing and move in opposite directions.",
                    "part": "Part 1"
                  },
                  {
                    "id": 2,
                    "q": "What is the difference between leading-edge slats and trailing-edge flaps?",
                    "answer": "Slats extend from the leading edge to delay stall at high angles of attack; flaps extend from the trailing edge to increase both lift and drag at low speeds.",
                    "part": "Part 2"
                  },
                  {
                    "id": 3,
                    "q": "Why are pitot tubes and static ports heated electrically?",
                    "answer": "To prevent atmospheric ice accumulation from blocking dynamic and static pressure sensing, which would cause false airspeed indications.",
                    "part": "Part 3"
                  },
                  {
                    "id": 4,
                    "q": "What is the radome, and what sensitive equipment does it protect?",
                    "answer": "The radome is the fiberglass dielectric nose cone that shields the weather radar antenna from aerodynamic weather without blocking radar signals.",
                    "part": "Part 4"
                  }
                ]
              }
            },
            "diagramLabeling": {
              "modeBadges": [
                "✈️ Aircraft Components & Anatomy",
                "⏱️ 5 min diagram review + 15 min peer-teaching + 5 min plenary check",
                "🎯 External Airframe Structural Vocabulary"
              ],
              "instructions": [
                "Step 1 (Component Scan - 5 mins): Examine the 12 external aircraft components in the visual diagram. Review their English names, physical locations, and primary functions.",
                "Step 2 (Peer-Teaching Walkthrough - 15 mins): In pairs, Student A describes a component's physical location and operational purpose without naming it; Student B identifies the part and its primary failure mode. Then swap.",
                "Step 3 (Plenary Quick-Fire - 5 mins): Rapid-fire quiz on component abbreviations (APU, RAT, VOR/LOC, Pitot probes, static ports). Confirm precise technical pronunciation."
              ],
              "deliverable": "Accurately describe the location, function, and pre-flight inspection checkpoint for at least 4 airframe components to your partner.",
              "teacherNotes": "Emphasize correct stress on aviation compound nouns: PITOT probe, HORIZONTAL stabilizer, VORTEX generator, RADOME. Watch for confusion between flaps (lift augmentation) and spoilers (lift dumping).",
              "title": "Activity 2: Airframe Anatomy Labeling Challenge",
              "summary": "Identify and describe the key external parts and internal zones of a commercial transport aircraft.",
              "externalParts": [
                {
                  "id": "01",
                  "name": "Radome (Nose Cone)",
                  "location": "Forward fuselage tip",
                  "purpose": "Houses weather radar antenna; made of RF-transparent composites.",
                  "part": "Part 1"
                },
                {
                  "id": "02",
                  "name": "Pitot-Static Probes",
                  "location": "Forward side fuselage",
                  "purpose": "Measures dynamic ram air and ambient atmospheric pressure for flight instruments.",
                  "part": "Part 2"
                },
                {
                  "id": "03",
                  "name": "Fuselage",
                  "location": "Central main body",
                  "purpose": "Pressurized tube holding passengers, flight crew, and lower cargo holds.",
                  "part": "Part 3"
                },
                {
                  "id": "04",
                  "name": "Leading-Edge Slats",
                  "location": "Front edge of wings",
                  "purpose": "Extend forward and down to increase camber and delay stall during takeoff and landing.",
                  "part": "Part 4"
                },
                {
                  "id": "05",
                  "name": "Trailing-Edge Flaps",
                  "location": "Inboard rear wing",
                  "purpose": "Extend backward and down to increase wing surface area, generating high lift and drag.",
                  "part": "Part 5"
                },
                {
                  "id": "06",
                  "name": "Ailerons",
                  "location": "Outboard rear wing",
                  "purpose": "Deflect differentially (one up, one down) to roll the aircraft into a bank.",
                  "part": "Part 6"
                },
                {
                  "id": "07",
                  "name": "Roll Spoilers & Speed Brakes",
                  "location": "Upper wing surface",
                  "purpose": "Deploy upward to dump lift, assist roll, and act as airbrakes during descent and rollout.",
                  "part": "Part 7"
                },
                {
                  "id": "08",
                  "name": "Engine Nacelle & Pylon",
                  "location": "Underwing pylons",
                  "purpose": "Aerodynamic housing and structural mounting holding the turbofan engine.",
                  "part": "Part 8"
                },
                {
                  "id": "09",
                  "name": "Main & Nose Landing Gear",
                  "location": "Undercarriage bay",
                  "purpose": "Absorbs landing impact with oleo-pneumatic struts; retractable with steering nosewheel.",
                  "part": "Part 9"
                },
                {
                  "id": "10",
                  "name": "Vertical Fin & Rudder",
                  "location": "Tail empennage",
                  "purpose": "Vertical fin provides directional stability; hinged rudder controls aerodynamic yaw.",
                  "part": "Part 10"
                },
                {
                  "id": "11",
                  "name": "Horizontal Stabilizer & Elevators",
                  "location": "Tail empennage",
                  "purpose": "Stabilizer provides longitudinal stability; elevators control aircraft pitch.",
                  "part": "Part 11"
                },
                {
                  "id": "12",
                  "name": "Winglets / Sharklets",
                  "location": "Outer wingtips",
                  "purpose": "Reduces induced drag by mitigating high-pressure wingtip vortex roll-up.",
                  "part": "Part 12"
                }
              ]
            },
            "spatialClinic": {
              "modeBadges": [
                "📐 Technical Language Workshop",
                "⏱️ 7 min spatial syntax + 8 min description drills + 5 min check",
                "🎯 Spatial Prepositions & Functional Relative Clauses"
              ],
              "instructions": [
                "Step 1 (Spatial Grammar Analysis - 7 mins): Review the spatial preposition patterns and functional relative clauses ('located aft of', 'mounted flush with', 'which serves to prevent').",
                "Step 2 (Guided Description Drills - 8 mins): Using the airframe diagram, construct 3 complex sentences locating antennas, sensors, and structural panels relative to major datum lines.",
                "Step 3 (Peer Verification - 5 mins): Read your descriptions to your partner. They must identify the exact airframe zone based solely on your verbal cues."
              ],
              "deliverable": "Produce 3 grammatically sound spoken technical sentences combining spatial prepositions with functional relative clauses.",
              "teacherNotes": "Drill the prepositional phrases that often cause trouble: 'forward of', 'aft of', 'inboard of', 'outboard of', 'underneath the belly'. Insist on relative clauses: '...which is designed to relieve...', '...through which air flows...'.",
              "title": "Activity 3: Language Focus: Spatial Prepositions & Functions",
              "summary": "Formulating clear, professional technical descriptions of aircraft parts and their relative positions.",
              "patterns": [
                {
                  "title": "Precise Spatial Prepositions",
                  "examples": [
                    "The auxiliary power unit (APU) is situated inside the tail cone, aft of the rear pressure bulkhead.",
                    "The ram air turbine (RAT) is flush-mounted beneath the fuselage, ready to deploy into the relative airflow."
                  ],
                  "part": "Part 1"
                },
                {
                  "title": "Purposive Relative Clauses",
                  "examples": [
                    "Flaps are high-lift devices which extend from the trailing edge, serving to decrease landing speeds.",
                    "The oleo strut is an oleo-pneumatic shock absorber designed to cushion touchdown impacts."
                  ],
                  "part": "Part 2"
                }
              ]
            },
            "walkaroundRoleplay": {
              "modeBadges": [
                "👨‍✈️ Flight Crew & Ramp Engineer Role-Play",
                "⏱️ 5 min card study + 20 min bilateral simulation + 5 min debrief",
                "🎯 Defect Reporting & Technical Dialogue"
              ],
              "instructions": [
                "Step 1 (Defect Briefing - 5 mins): Study the 3 defect scenario cards. Student A takes the role of the Captain conducting the pre-departure walkaround; Student B takes the role of the Ramp Line Maintenance Engineer.",
                "Step 2 (Spoken Walkaround Simulation - 20 mins): Perform the bilateral spoken inspection dialogue for all defect cards. Captain describes the physical defect observed; Engineer assesses airworthiness and recommends maintenance action or deferral.",
                "Step 3 (Role Reversal & Debrief - 5 mins): Swap roles for the second scenario. Evaluate whether your dialogue maintained professional aviation decorum and clear technical phraseology."
              ],
              "deliverable": "Conduct a realistic walkaround dialogue applying standard aviation terminology for damage (gouges, delamination, hydraulic weeping, bird strike).",
              "teacherNotes": "Listen for realistic aviation communication: clear, concise, objective. Discourage vague language ('it looks broken'); require specific technical descriptors ('there is hydraulic weeping around the actuator seal', 'delamination extending 3 centimeters').",
              "title": "Activity 4: Pre-Flight Exterior Walkaround Role-Play",
              "summary": "Captain & Line Maintenance Engineer simulation: performing a 360-degree exterior walkaround and reporting simulated defects.",
              "defectCards": [
                {
                  "item": "Card 1: Radome Inspection",
                  "defect": "Circular dent (8 cm diameter) with chipped paint on the lower right radome, likely caused by a bird strike on the previous flight.",
                  "pilotDialogue": "Ramp, Captain here. I'm looking at a noticeable dent on the lower starboard radome. Could you bring the gauge to check if it's within structural limits?",
                  "engineerDialogue": "Copy that, Captain. I'll inspect the honeycomb core with a tap hammer to confirm there's no delamination or radar interference.",
                  "part": "Part 1"
                },
                {
                  "item": "Card 2: Left Main Landing Gear",
                  "defect": "Fresh reddish hydraulic fluid dripping slowly (approx. 5 drops per minute) from the brake line fitting onto the brake assembly.",
                  "pilotDialogue": "We have hydraulic seepage near the port main gear brake line. It looks fresh. Can we get maintenance to torque this fitting?",
                  "engineerDialogue": "I see it. That's Skydrol hydraulic fluid. Let me wipe it clean, verify the B-nut torque, and run a brake pressurization check.",
                  "part": "Part 2"
                },
                {
                  "item": "Card 3: Right Winglet Static Discharger",
                  "defect": "One of the three trailing static discharger wicks on the right sharklet is broken off and missing.",
                  "pilotDialogue": "I noticed one static wick missing on the starboard winglet tip. Can we dispatch with two wicks installed?",
                  "engineerDialogue": "Let me check the Configuration Deviation List (CDL). Under CDL 23-60, flight is permitted with one wick missing provided lightning risk is low.",
                  "part": "Part 3"
                }
              ]
            },
            "cockpitSystemsHandover": {
              "modeBadges": [
                "📋 Dispatch & MEL Technical Workshop",
                "⏱️ 5 min MEL review + 15 min crew deliberation + 5 min dispatch decision",
                "🎯 Minimum Equipment List & Airworthiness Assessment"
              ],
              "instructions": [
                "Step 1 (MEL Dispatch Framework - 5 mins): Review the 3 maintenance status items in the Minimum Equipment List (MEL) log (APU inoperative, lavatory door latch jammed, weather radar inoperative).",
                "Step 2 (Crew Deliberation - 15 mins): In pairs, deliberate on each defect. Determine whether the aircraft is: (A) Go / Fit to Dispatch, (B) Go with Operational Limitations, or (C) No-Go / Grounded until rectification.",
                "Step 3 (Technical Dispatch Briefing - 5 mins): Deliver your final verbal dispatch briefing to the Station Operations Control (SOC) justifying your go/no-go recommendation based on MEL conditions."
              ],
              "deliverable": "Present a structured 2-minute verbal dispatch recommendation to the class for all 3 MEL items citing operational restrictions.",
              "teacherNotes": "Ensure students know what MEL Category A, B, C, and D mean in aviation. Ask: 'Can we dispatch with an inoperative APU if ground power and air start units are available at the destination?' Require technical justification.",
              "title": "Activity 5: Minimum Equipment List (MEL) Dispatch Workshop",
              "summary": "Reviewing the Minimum Equipment List (MEL) to make safe dispatch decisions for inoperative equipment.",
              "melItems": [
                {
                  "item": "APU (Auxiliary Power Unit) Generator Inoperative",
                  "status": "Permitted for 10 days provided both engine generators and external GPU are fully operational.",
                  "part": "Part 1"
                },
                {
                  "item": "Passenger Cabin Lavatory Door Latch Jammed",
                  "status": "Permitted provided the lavatory is locked out, placarded 'INOPERATIVE', and passenger-to-lavatory ratio is respected.",
                  "part": "Part 2"
                },
                {
                  "item": "Weather Radar System Inoperative",
                  "status": "Strictly prohibited if convective storms or IMC (Instrument Meteorological Conditions) are forecast along route.",
                  "part": "Part 3"
                }
              ]
            },
            "closingReview": {
              "modeBadges": [
                "🏁 Final Technical Wrap-Up",
                "⏱️ 5 min pronunciation drill + 5 min portfolio audit",
                "🎯 Aircraft Anatomy Vocabulary & Syllable Stress"
              ],
              "instructions": [
                "Step 1 (Syllable Stress Drill - 5 mins): Drill the tricky multisyllabic aircraft components (fu-se-LAGE, emp-en-NAGE, hy-DRAU-lic, RA-dome, sta-bi-LI-zer, AI-ler-on). Focus on primary and secondary stress.",
                "Step 2 (Technical Checkpoints Audit - 3 mins): In pairs, confirm you can name 6 external parts, explain 2 walkaround defect types, and define the purpose of an MEL dispatch item.",
                "Step 3 (Study Assignment - 2 mins): Review the 18 vocabulary flashcards in the Revision tab and review the technical key terms before Session 3."
              ],
              "deliverable": "Demonstrate accurate pronunciation and primary stress placement on 6 multisyllabic aircraft parts and confirm mastery of key anatomy concepts.",
              "teacherNotes": "Conduct a choral pronunciation drill for 'fuselage' (/ˈfjuːzəlɑːʒ/) and 'empennage' (/ˌɒmpɪˈnɑːʒ/). Preview Session 3: Commercial Aircraft & Fleet Types (narrow-body, wide-body, regional).",
              "title": "Activity 6: Vocabulary Review & Class Wrap-Up",
              "summary": "Drill tricky aeronautical component pronunciation and consolidate learning logs ahead of Session 3.",
              "wordsToPronounce": [
                "fu-se-lage",
                "emp-en-nage",
                "hy-drau-lic",
                "ra-dome",
                "sta-bi-li-zer",
                "ail-er-on"
              ],
              "checkpoints": [
                "Can you accurately describe the location and function of the radome, pitot probes, APU, and static ports?",
                "Can you use spatial prepositions (forward of, aft of, mounted flush with) to direct an engineer to an airframe defect?",
                "Can you evaluate an airframe defect against the Minimum Equipment List (MEL) and justify a dispatch decision?"
              ]
            }
          },
          "revision": {
            "title": "Session 2 Revision - Aircraft Anatomy: Structure & Systems",
            "summary": "Master the 18 key vocabulary terms for Aircraft Anatomy to describe airframe structures, control devices, and pre-flight inspections.",
            "terms": [
              {
                "num": "01",
                "term": "Fuselage",
                "definition": "The central main body structure of an aircraft holding passengers, flight crew, and cargo.",
                "part": "Part 1"
              },
              {
                "num": "02",
                "term": "Empennage",
                "definition": "The tail assembly of an aircraft, consisting of the vertical fin, rudder, horizontal stabilizer, and elevators.",
                "part": "Part 2"
              },
              {
                "num": "03",
                "term": "Leading Edge",
                "definition": "The forwardmost edge of an airfoil or wing that first meets the relative airflow.",
                "part": "Part 3"
              },
              {
                "num": "04",
                "term": "Trailing Edge",
                "definition": "The aft rear edge of an airfoil or wing where airflow passing over and under meets.",
                "part": "Part 4"
              },
              {
                "num": "05",
                "term": "Slats",
                "definition": "Movable aerodynamic surfaces on the leading edge that extend to delay stall at high angles of attack.",
                "part": "Part 5"
              },
              {
                "num": "06",
                "term": "Flaps",
                "definition": "High-lift hinged surfaces on the trailing edge deployed to increase wing surface area and camber during takeoff and landing.",
                "part": "Part 6"
              },
              {
                "num": "07",
                "term": "Spoiler (Speed Brake)",
                "definition": "Hinged plates on the upper wing surface that deploy upward to spoil lift and slow the aircraft.",
                "part": "Part 7"
              },
              {
                "num": "08",
                "term": "Horizontal Stabilizer",
                "definition": "The fixed or trimmable horizontal tail surface providing longitudinal stability in pitch.",
                "part": "Part 8"
              },
              {
                "num": "09",
                "term": "Vertical Fin",
                "definition": "The vertical tail surface that provides directional stability against yaw.",
                "part": "Part 9"
              },
              {
                "num": "10",
                "term": "Landing Gear",
                "definition": "The undercarriage assembly (wheels, oleo struts, brakes) supporting the aircraft on the ground.",
                "part": "Part 10"
              },
              {
                "num": "11",
                "term": "Radome",
                "definition": "The streamlined fiberglass nose cone protecting the weather radar antenna from aerodynamic weather.",
                "part": "Part 11"
              },
              {
                "num": "12",
                "term": "Pitot Tube",
                "definition": "A forward-facing tube mounted on the airframe that measures dynamic ram air pressure for the airspeed indicator.",
                "part": "Part 12"
              },
              {
                "num": "13",
                "term": "Static Port",
                "definition": "A flush-mounted opening on the fuselage side that senses ambient atmospheric pressure for altimeters and VSI.",
                "part": "Part 13"
              },
              {
                "num": "14",
                "term": "Sidestick",
                "definition": "The cockpit hand control stick mounted on the side console used by pilots to send electronic roll and pitch inputs.",
                "part": "Part 14"
              },
              {
                "num": "15",
                "term": "Throttle Quadrant",
                "definition": "The center cockpit console containing engine thrust levers and reverse thrust triggers.",
                "part": "Part 15"
              },
              {
                "num": "16",
                "term": "Flight Deck",
                "definition": "The cockpit area at the front of the aircraft where the flight crew operates the flight controls and instruments.",
                "part": "Part 16"
              },
              {
                "num": "17",
                "term": "Galley",
                "definition": "The aircraft onboard kitchen area where flight attendants prepare passenger meals and store service carts.",
                "part": "Part 17"
              },
              {
                "num": "18",
                "term": "Bulkhead",
                "definition": "A structural vertical dividing wall separating passenger cabins, galleys, or pressurized zones.",
                "part": "Part 18"
              }
            ]
          },
          "materials": {
            "videos": [
              {
                "title": "Video 1: Airbus A320 Preflight: Technical Exterior Walkaround",
                "watchUrl": "https://www.youtube.com/watch?v=Tdf_Ac7_gwA",
                "tag": "Pre-Flight",
                "videoId": "Tdf_Ac7_gwA",
                "embedUrl": "https://www.youtube-nocookie.com/embed/Tdf_Ac7_gwA",
                "caption": "Focus: Step-by-step exterior pre-departure walkaround checking pitot-static probes, gear assemblies, tires, and control surfaces.",
                "part": "Part 1"
              },
              {
                "title": "Video 2: How Airplane Flaps and Slats Work",
                "watchUrl": "https://www.youtube.com/watch?v=fUPNN3N-oDI",
                "tag": "Airframe Systems",
                "videoId": "fUPNN3N-oDI",
                "embedUrl": "https://www.youtube-nocookie.com/embed/fUPNN3N-oDI",
                "caption": "Focus: Understand trailing-edge flaps and leading-edge slats, hydraulic actuator tracks, camber change, and stall speed reduction.",
                "part": "Part 2"
              },
              {
                "title": "Video 3: Turbofan Architecture: CFM56 Jet Engines",
                "watchUrl": "https://www.youtube.com/watch?v=S2HymZd3GEE",
                "tag": "Propulsion",
                "videoId": "S2HymZd3GEE",
                "embedUrl": "https://www.youtube-nocookie.com/embed/S2HymZd3GEE",
                "caption": "Focus: Inspect the compressor stages, combustion chamber, turbine blades, bypass ratio, and thrust generation in modern turbofans.",
                "part": "Part 3"
              }
            ],
            "articles": [
              {
                "topic": "Airframe Technology",
                "sourceTag": "Aerospace Manufacturing",
                "heading": "Composite Materials and Carbon Fiber in Modern Airframe Structures",
                "snippet": "How carbon-fiber-reinforced polymers (CFRP) in the Boeing 787 and Airbus A350 eliminate corrosion and reduce empty weight.",
                "url": "https://aerospaceamerica.aiaa.org",
                "readTime": "Estimated read: 4-5 mins",
                "part": "Part 1"
              },
              {
                "topic": "Line Maintenance",
                "sourceTag": "Aviation Maintenance Magazine",
                "heading": "Conducting Visual Pre-Flight Inspections: Detecting Cracks, Dents, and Bird Strikes",
                "snippet": "A practical guide for ramp engineers and line pilots identifying structural damage on engine cowlings, radomes, and leading edges.",
                "url": "https://www.aviationpros.com",
                "readTime": "Estimated read: 5-6 mins",
                "part": "Part 2"
              }
            ],
            "resources": [
              {
                "url": "https://www.skybrary.aero/articles/flight-control-surfaces",
                "tag": "01 • Flight Controls",
                "name": "Skybrary: Aircraft Flight Control Surfaces",
                "desc": "Comprehensive encyclopedia entries on primary and secondary flight control systems.",
                "part": "Part 1"
              },
              {
                "url": "https://www.faa.gov/regulations_policies/handbooks_manuals/aviation",
                "tag": "02 • Airframe Engineering",
                "name": "FAA AMT Airframe Handbook (FAA-H-8083-31A)",
                "desc": "Authoritative technical manual on aircraft structures, composite repairs, and hydraulics.",
                "part": "Part 2"
              },
              {
                "url": "https://aircraft.airbus.com/en/aircraft",
                "tag": "03 • Airbus Specifications",
                "name": "Airbus Aircraft Family Technical Data",
                "desc": "Official payload, dimensions, and structural specifications for the A220, A320, and A350 families.",
                "part": "Part 3"
              },
              {
                "url": "https://www.boeing.com/commercial",
                "tag": "04 • Boeing Engineering",
                "name": "Boeing Commercial Airplanes Technical Highlights",
                "desc": "Detailed structural diagrams and systems overview of the 737 MAX and 787 Dreamliner.",
                "part": "Part 4"
              },
              {
                "url": "https://www.easa.europa.eu",
                "tag": "05 • Maintenance Standards",
                "name": "EASA Part-66 Aircraft Maintenance Standards",
                "desc": "European airworthiness regulations and syllabus requirements for airframe certifications.",
                "part": "Part 5"
              },
              {
                "url": "https://www.rolls-royce.com/products-and-services/civil-aerospace.aspx",
                "tag": "06 • Engine Architecture",
                "name": "Rolls-Royce Trent Engine Cutaway & Architecture",
                "desc": "Interactive visualization and explanatory guides on high-bypass turbofan components.",
                "part": "Part 6"
              }
            ],
            "grammar": {
              "title": "Spatial Prepositions & Passive Voice for Pre-Flight Defect Reporting",
              "badge": "Line Operations",
              "patternTitle": "Aircraft Inspection Formula",
              "formula": "Subject + is/are/was/were + Past Participle (+ Prepositional Location)",
              "rulesTitle": "Core Communicative Guidelines",
              "rules": [
                "<strong style=\"color: #1e293b;\">1. Spatial Prepositions for Airframe Anatomy:</strong> Locates external parts precisely (<em>'Leading-edge slats are mounted along the forward wing skin; trailing-edge flaps are situated adjacent to the engine pylon'</em>).",
                "<strong style=\"color: #1e293b;\">2. Present Passive for Structural Functions:</strong> Explains standard operational mechanisms (<em>'Hydraulic actuators are powered by redundant engine-driven pumps'</em>).",
                "<strong style=\"color: #1e293b;\">3. Past Passive for Walkaround Defect Reports:</strong> Documents pre-departure technical anomalies (<em>'A hydraulic leak was observed near the main gear brake lines'</em>).",
                "<strong style=\"color: #1e293b;\">4. Modal Passive for Maintenance Clearance:</strong> Mandates safety release actions (<em>'All inspection panels must be securely fastened before the aircraft is cleared for pushback'</em>)."
              ],
              "trap": "⚠️ Technical English & Spoken Structure Alert: Be sure to check subject-verb agreement with collective or plural aviation nouns (e.g., 'The landing gear IS inspected' vs. 'The main gear assemblies ARE inspected').",
              "examplesTitle": "Authentic Operational Examples",
              "examples": [
                "During the exterior walkaround, minor surface abrasions were detected on the composite radome.",
                "The pitot-static probes are electrically heated to prevent ice formation during climb."
              ]
            },
            "pageUrl": "session2/admat_aas2.html"
          }
        },
        "3": {
          "session": 3,
          "objectives": {
            "title": "Session 3 Objectives - Commercial Aircraft & Airlines",
            "summary": "By the end of this session, you will be able to categorize commercial aircraft types, compare airliner specifications and manufacturer strategies (Airbus vs. Boeing), deploy comparative structures with confidence, and participate in an airline fleet selection committee simulation.",
            "items": [
              {
                "num": 1,
                "title": "Classify Commercial Aircraft Families",
                "description": "Differentiate between regional turboprops/jets, single-aisle narrowbodies, twin-aisle widebodies, and dedicated freighters.",
                "part": "Part 1"
              },
              {
                "num": 2,
                "title": "Compare Manufacturer Strategies & Fleet Data",
                "description": "Analyze the global duopoly of Airbus and Boeing alongside emerging players (ATR, Embraer, COMAC) in range, capacity, and efficiency.",
                "part": "Part 2"
              },
              {
                "num": 3,
                "title": "Deploy Comparative & Superlative Language for Data Evaluation",
                "description": "Accurately use comparative modifiers (substantially more efficient, lowest fuel burn, twice as heavy) when presenting fleet statistics.",
                "part": "Part 3"
              },
              {
                "num": 4,
                "title": "Role-Play an Airline Fleet Selection Committee",
                "description": "Simulate an executive airline fleet planning committee evaluating candidate aircraft orders for regional and long-haul routes.",
                "part": "Part 4"
              },
              {
                "num": 5,
                "title": "Examine Airline Operating Models (Legacy vs. Low-Cost)",
                "description": "Contrast hub-and-spoke vs. point-to-point network economics, fleet commonality benefits, and turnaround speed.",
                "part": "Part 5"
              }
            ]
          },
          "lessonPlan": {
            "title": "Session 3 Lesson Plan (2 Hours)",
            "summary": "A 2-hour communicative session covering commercial aviation news, commercial aircraft classification, comparative data clinic, an airline fleet selection pitch simulation, and duopoly debates.",
            "items": [
              {
                "title": "Part 1: Aviation News & Session 2 Anatomy Spot-Check",
                "description": "Weekly aviation news review and rapid spot-check on aircraft parts and pre-flight walkaround defect reporting.",
                "part": "Part 1"
              },
              {
                "title": "Part 2: Commercial Aircraft Classification Table",
                "description": "Interactive fleet categorization: classifying regional, narrowbody, widebody, and freighter models by range, capacity, and mission.",
                "part": "Part 2"
              },
              {
                "title": "Part 3: Language Focus: Comparative & Superlative Data",
                "description": "Evaluating commercial figures with comparative structures (burns 20% less fuel, substantially greater range, the most cost-effective).",
                "part": "Part 3"
              },
              {
                "title": "Part 4: Airline Fleet Selection Committee Simulation",
                "description": "Pairs act as airline fleet planning directors preparing an aircraft purchase pitch for new routes, defending their choice to classmates.",
                "part": "Part 4"
              },
              {
                "title": "Part 5: Global Manufacturer Debate & Industry Trends",
                "description": "Class debate: Hub-and-spoke vs. point-to-point routes; Airbus vs. Boeing duopoly competition; the entry of COMAC C919.",
                "part": "Part 5"
              },
              {
                "title": "Part 6: Vocabulary Review, Pronunciation & Class Wrap-Up",
                "description": "Pronunciation drill on commercial terms (ma-nu-fac-tu-rer, tur-bo-prop, ca-pa-ci-ty, ef-fi-cien-cy) and learning log consolidation.",
                "part": "Part 6"
              }
            ]
          },
          "lessonContent": {
            "hero": {
              "title": "Commercial Aircraft & Airlines",
              "subtitle": "Commercial Aircraft Types, Aerospace Manufacturers & Airline Business Models",
              "image": "images/aas_m2card3.jpg",
              "level": "CEFR B2",
              "role": "Airline Fleet Planner / Network Strategy Director",
              "duration": "120 Minutes"
            },
            "openingSession": {
              "title": "Activity 1: Aviation News & Session 2 Spot-Check",
              "summary": "News review followed by quick vocabulary check on aircraft parts.",
              "modeBadges": [
                "Pairs",
                "News & Warm-Up",
                "10 Mins"
              ],
              "instructions": [
                "Read the 3 fleet news prompts (Airbus A321XLR deliveries, Boeing 747 freighter retirement, Air France-KLM A350 fleet renewal).",
                "Test your partner on the 4 aircraft anatomy spot-check questions (narrowbody vs. widebody, LCC fleet commonality benefits, regional manufacturers, MTOW definition).",
                "Toggle each question answer to verify your technical accuracy and terminology."
              ],
              "deliverable": "Fluent oral explanations of commercial aircraft classifications and fleet economics.",
              "teacherNotes": "Verify students understand why single-aisle fleet commonality is so profitable for budget carriers (crew interchangeability, maintenance pooling, standardized quick turnarounds).",
              "newsPrompts": [
                "Transatlantic low-cost airline announces order for 20 Airbus A321XLR aircraft to pioneer point-to-point routes from secondary airports.",
                "Boeing delivers final 747 freighter, marking the end of 54 years of iconic quad-jet Queen of the Skies production.",
                "Air France-KLM outlines €1 billion investment in ultra-efficient Airbus A350-900 fleet renewal to cut emissions by 25%."
              ],
              "diagnostic": {
                "title": "Session 2 Anatomy Quick Check",
                "instructions": "Answer these 4 rapid spot-check questions:",
                "questions": [
                  {
                    "id": 1,
                    "q": "What is the primary difference between a narrowbody and a widebody aircraft?",
                    "answer": "A narrowbody (single-aisle) aircraft has one passenger aisle with up to 6 seats abreast (e.g. A320, 737). A widebody (twin-aisle) aircraft has two passenger aisles with 7 to 10 seats abreast (e.g. A350, 787).",
                    "part": "Part 1"
                  },
                  {
                    "id": 2,
                    "q": "Why do low-cost carriers (LCCs) like Ryanair and Southwest operate only one single aircraft type?",
                    "answer": "Fleet commonality dramatically lowers pilot training costs, simplifies maintenance spare parts inventory, and ensures any crew can operate any aircraft on short notice.",
                    "part": "Part 2"
                  },
                  {
                    "id": 3,
                    "q": "Name two major regional aircraft manufacturers outside the Airbus-Boeing duopoly.",
                    "answer": "ATR (Franco-Italian turboprop manufacturer) and Embraer (Brazilian regional jet manufacturer).",
                    "part": "Part 3"
                  },
                  {
                    "id": 4,
                    "q": "What is Maximum Takeoff Weight (MTOW), and why is it important for airline route planning?",
                    "answer": "MTOW is the maximum permissible total weight (airframe, fuel, passengers, cargo) at brake release. It determines runway length requirements, landing fees, and maximum payload-range capability.",
                    "part": "Part 4"
                  }
                ]
              }
            },
            "fleetTaxonomy": {
              "title": "Activity 2: Commercial Aircraft Classification Table",
              "summary": "Classify commercial passenger and freighter aircraft into operational categories.",
              "modeBadges": [
                "Pairs / Small Groups",
                "Fleet Analysis",
                "25 Mins"
              ],
              "instructions": [
                "Analyze the 4 commercial aircraft categories: Regional Turboprops & Jets, Single-Aisle Narrowbodies, Twin-Aisle Widebodies, and Dedicated Freighters.",
                "Compare seat capacities, operational ranges, and typical airline missions across models (ATR 72, A220, A320neo, 737 MAX, A350, 777F).",
                "Identify which aircraft category is optimal for 3 distinct routes: Paris-Orly to Brest, Paris-CDG to New York JFK, and Toulouse to Bastia."
              ],
              "deliverable": "Completed route-to-aircraft matching matrix with operational and financial justifications.",
              "teacherNotes": "Emphasize the transformative role of the A321XLR in allowing narrowbody single-aisle aircraft to fly thin long-haul transatlantic routes profitably without needing a 300-seat widebody.",
              "categories": [
                {
                  "category": "Regional Turboprops & Jets",
                  "examples": "ATR 72-600, Embraer E195-E2, Dash 8-Q400",
                  "capacity": "40 to 130 seats",
                  "range": "1,500 to 4,500 km",
                  "typicalMission": "Short-haul feeder flights connecting small regional communities to hub airports; short runways and rough airfields.",
                  "part": "Part 1"
                },
                {
                  "category": "Single-Aisle Narrowbodies (The Workhorses)",
                  "examples": "Airbus A320neo, Boeing 737 MAX, Airbus A220-300",
                  "capacity": "140 to 240 seats",
                  "range": "5,500 to 8,700 km (A321XLR)",
                  "typicalMission": "High-frequency domestic and regional international routes; rapid 30-minute turnarounds; expanding into thin transatlantic flights.",
                  "part": "Part 2"
                },
                {
                  "category": "Twin-Aisle Widebodies (Long-Haul Flagships)",
                  "examples": "Airbus A350-900/1000, Boeing 787-9/10, Boeing 777-300ER/777X",
                  "capacity": "250 to 450 seats",
                  "range": "13,000 to 18,000 km",
                  "typicalMission": "Intercontinental long-haul trunk routes connecting global megahubs; high belly cargo payload capacity; premium cabin configurations.",
                  "part": "Part 3"
                },
                {
                  "category": "Dedicated Freighters & Cargo Conversions",
                  "examples": "Boeing 777F, Airbus A350F, Boeing 767-300BCF, A321P2F",
                  "capacity": "25 to 110 tonnes of cargo",
                  "range": "7,000 to 10,000 km",
                  "typicalMission": "Scheduled express freight networks (FedEx, DHL, UPS) operating main-deck containerized pallets with high-value time-sensitive goods.",
                  "part": "Part 4"
                }
              ]
            },
            "comparativeClinic": {
              "title": "Activity 3: Language Focus: Comparative & Superlative Data",
              "summary": "Mastering modifiers and comparative structures to evaluate aircraft efficiency and fleet statistics.",
              "modeBadges": [
                "Pairs / Individual",
                "Data Analysis & Grammar",
                "20 Mins"
              ],
              "instructions": [
                "Study the 3 comparative structures: Quantified Comparatives (Percentage/Factor + more/less... than), Emphatic Modifiers (substantially / significantly / considerably), and Superlative Benchmarks (the longest range... in its class).",
                "Review the aircraft performance data and formulate 4 spoken sentences comparing the fuel burn, seat capacity, MTOW, and range of the A350-900 vs. Boeing 777-300ER.",
                "Share your comparative statements with your partner, verifying accurate preposition and modifier usage."
              ],
              "deliverable": "4 mathematically and grammatically accurate comparative statements benchmarking commercial airliner performance.",
              "teacherNotes": "Target common French speaker interference: 'more economical than' (not 'more economic'), '25% less fuel' (not 'fewer fuel'), and placing modifiers correctly ('considerably higher', not 'high considerably').",
              "rules": [
                {
                  "structure": "Quantified Comparatives",
                  "formula": "[Percentage / Factor] + more/less + [adjective/noun] + than",
                  "example": "The A350-900 burns 25% less fuel per seat than the previous-generation A340 quad-jet.",
                  "part": "Part 1"
                },
                {
                  "structure": "Emphatic Modifiers",
                  "formula": "substantially / significantly / considerably + [comparative]",
                  "example": "Turboprops are considerably more economical than regional jets on stage lengths under 500 kilometers.",
                  "part": "Part 2"
                },
                {
                  "structure": "Superlative Benchmarks",
                  "formula": "the + [superlative] + [noun] + in its class / on the market",
                  "example": "The A321XLR offers the longest range of any commercial single-aisle airliner on the market.",
                  "part": "Part 3"
                }
              ]
            },
            "fleetCommitteeSimulation": {
              "title": "Activity 4: Airline Fleet Selection Committee Simulation",
              "summary": "Pairs represent airline management committees pitching an aircraft purchase order for a new route network.",
              "modeBadges": [
                "Pairs",
                "Executive Simulation",
                "30 Mins"
              ],
              "instructions": [
                "Select one of the two business cases: Case 1 (Transatlantic Expansion: A321XLR vs. Boeing 787-8) or Case 2 (Regional Feeder Fleet: ATR 72-600 vs. Embraer E175).",
                "With your partner, spend 15 minutes analyzing the payload, range, trip cost, and passenger appeal trade-offs of Option A versus Option B.",
                "Structure a 3-minute executive board pitch recommending one aircraft, using comparative grammar and economic metrics.",
                "Present your pitch to a peer pair acting as the airline Board of Directors, defending your choice against a 2-minute counter-challenge."
              ],
              "deliverable": "3-minute executive board presentation recommending an aircraft procurement strategy with quantitative support.",
              "teacherNotes": "Ensure students support their choices with financial logic: widebodies generate higher belly-cargo revenue and passenger comfort, but narrowbodies feature vastly lower trip break-even factors on thin secondary routes.",
              "cases": [
                {
                  "title": "Case 1: Transatlantic Expansion for a European Airline",
                  "network": "New routes from secondary French and UK cities (Lyon, Manchester) to the US East Coast (Boston, Philadelphia).",
                  "optionA": "Airbus A321XLR (Narrowbody): 180 seats, lower total trip cost, easy to fill daily, limited belly cargo capacity.",
                  "optionB": "Boeing 787-8 (Widebody): 242 seats, higher passenger comfort, superior cargo revenue, higher landing fees and trip cost.",
                  "part": "Part 1"
                },
                {
                  "title": "Case 2: Regional Feeder Fleet Modernization",
                  "network": "High-frequency domestic island-hopping and mountainous routes (Corsica, Pyrenees, Scottish Highlands).",
                  "optionA": "ATR 72-600 (Turboprop): 70 seats, lowest fuel burn, excellent short-field performance, slower cruise speed (510 km/h).",
                  "optionB": "Embraer E175 (Regional Jet): 76 seats, faster cruise speed (870 km/h), greater passenger appeal, higher fuel burn on short hops.",
                  "part": "Part 2"
                }
              ]
            },
            "globalLandscapeDebate": {
              "title": "Activity 5: Global Manufacturer Debate & Industry Trends",
              "summary": "Class debate exploring the Airbus-Boeing duopoly, supply chain bottlenecks, and the emergence of COMAC.",
              "modeBadges": [
                "Plenary / Fishbowl",
                "Industry Debate",
                "25 Mins"
              ],
              "instructions": [
                "Review the 3 industry debate topics: point-to-point narrowbody flying vs. hub widebodies, COMAC C919 challenging the Western duopoly, and dual-sourcing vs. single-manufacturer fleet commonality.",
                "Form two debate teams (or use a fishbowl format) to debate whether airlines should risk split orders to avoid multi-year delivery backlogs.",
                "Deploy structured debate connectors: 'While the duopoly offers proven dispatch reliability, ...', 'From a supply chain resilience standpoint, ...'."
              ],
              "deliverable": "Active spoken participation in plenary debates utilizing strategic argumentation and aero-economic terms.",
              "teacherNotes": "Moderate the debate to ensure all students contribute. Challenge assumptions: Why can't COMAC easily enter Western markets? (EASA/FAA certification, global spare parts networks, Western component export controls).",
              "topics": [
                "Will point-to-point narrowbody flying permanently replace the traditional hub-and-spoke widebody model?",
                "Can COMAC's C919 realistically challenge the Airbus A320 and Boeing 737 duopoly on international routes by 2035?",
                "Should airlines prioritize fleet commonality with a single manufacturer or split orders to hedge delivery delays?"
              ]
            },
            "closingReview": {
              "title": "Activity 6: Vocabulary Review & Pronunciation Wrap-Up",
              "summary": "Consolidate the 18 commercial fleet terms and prepare for Session 4 Aviation Accidents.",
              "modeBadges": [
                "Plenary",
                "Pronunciation Drill",
                "10 Mins"
              ],
              "instructions": [
                "Complete the syllable stress drills on the 5 technical terms: ma-nu-FAC-tu-rer, du-OP-o-ly, TUR-bo-prop, ca-PA-ci-ty, con-fig-u-RA-tion.",
                "Review the 18 commercial fleet flashcard definitions in the Revision tab.",
                "Log any lingering pronunciation difficulties and prepare for Session 4 (Aviation Accidents & Safety)."
              ],
              "deliverable": "Accurate pronunciation and word stress demonstrated on all 5 polysyllabic aviation terms.",
              "teacherNotes": "Drill word stress energetically. French speakers tend to stress the final syllable; reinforce strong primary stress on the accented syllables (e.g., du-OP-o-ly, not du-op-o-LY).",
              "checkpoints": [
                "Mastered 18 commercial aircraft & fleet planning terms",
                "Practiced comparative modifiers in oral pitches",
                "Completed syllable stress drills on aeronautical vocabulary"
              ],
              "pronunciationFocus": [
                "ma-nu-fac-tu-rer",
                "du-op-o-ly",
                "tur-bo-prop",
                "ca-pa-ci-ty",
                "con-fig-u-ra-tion"
              ]
            }
          },
          "revision": {
            "title": "Session 3 Revision - Commercial Aircraft & Airlines",
            "summary": "Master the 18 key vocabulary terms for Commercial Aircraft & Airlines to analyze aircraft categories, fleet planning, and airline business models.",
            "terms": [
              {
                "num": "01",
                "term": "Narrowbody",
                "definition": "A single-aisle commercial passenger aircraft typically seating 100 to 240 passengers with 6 seats abreast.",
                "part": "Part 1"
              },
              {
                "num": "02",
                "term": "Widebody",
                "definition": "A twin-aisle commercial airliner seating 250 to 500+ passengers with 7 to 10 seats abreast used for long-haul routes.",
                "part": "Part 2"
              },
              {
                "num": "03",
                "term": "Regional Jet",
                "definition": "A short-to-medium-range jet airliner typically seating 50 to 120 passengers on feeder routes.",
                "part": "Part 3"
              },
              {
                "num": "04",
                "term": "Turboprop",
                "definition": "An aircraft powered by a gas turbine engine geared to a propeller, highly efficient at low altitudes and short distances.",
                "part": "Part 4"
              },
              {
                "num": "05",
                "term": "Freighter",
                "definition": "A dedicated cargo aircraft with main-deck loading doors designed exclusively to carry freight containers.",
                "part": "Part 5"
              },
              {
                "num": "06",
                "term": "Range",
                "definition": "The maximum distance an aircraft can fly between takeoff and landing without refueling.",
                "part": "Part 6"
              },
              {
                "num": "07",
                "term": "Payload",
                "definition": "The total revenue-generating load carrying capacity of an aircraft, including passengers, luggage, and commercial cargo.",
                "part": "Part 7"
              },
              {
                "num": "08",
                "term": "Maximum Takeoff Weight (MTOW)",
                "definition": "The maximum certified total weight at which an aircraft is legally permitted to attempt takeoff.",
                "part": "Part 8"
              },
              {
                "num": "09",
                "term": "Fuel Burn",
                "definition": "The rate of fuel consumed by an aircraft engine during flight, measured in kilograms or liters per hour.",
                "part": "Part 9"
              },
              {
                "num": "10",
                "term": "Manufacturer",
                "definition": "An aerospace corporation, such as Airbus or Boeing, that designs, certifies, and builds aircraft.",
                "part": "Part 10"
              },
              {
                "num": "11",
                "term": "Duopoly",
                "definition": "A market condition where two major suppliers dominate sales, notably Airbus and Boeing in large commercial jetliners.",
                "part": "Part 11"
              },
              {
                "num": "12",
                "term": "Flag Carrier",
                "definition": "A legacy national airline registered in a specific country, often historically state-owned (e.g. Air France, British Airways).",
                "part": "Part 12"
              },
              {
                "num": "13",
                "term": "Low-Cost Carrier (LCC)",
                "definition": "An airline operating with a lean cost structure, high fleet utilization, point-to-point routes, and unbundled fares (e.g. Ryanair, easyJet).",
                "part": "Part 13"
              },
              {
                "num": "14",
                "term": "Hub-and-Spoke",
                "definition": "A route network model where flights connect through a central hub airport to transfer passengers onto connecting flights.",
                "part": "Part 14"
              },
              {
                "num": "15",
                "term": "Point-to-Point",
                "definition": "A route network model providing direct nonstop flights between origin and destination without transiting a central hub.",
                "part": "Part 15"
              },
              {
                "num": "16",
                "term": "Fleet Renewal",
                "definition": "The phased retirement of aging aircraft and replacement with newer, quieter, and more fuel-efficient models.",
                "part": "Part 16"
              },
              {
                "num": "17",
                "term": "Cabin Configuration",
                "definition": "The physical seating arrangement inside an airliner, divided into Economy, Premium, Business, and First Class.",
                "part": "Part 17"
              },
              {
                "num": "18",
                "term": "Turnaround Efficiency",
                "definition": "The capability of an airline and ground crew to deplane, service, refuel, and reboard an aircraft in minimum gate time.",
                "part": "Part 18"
              }
            ]
          },
          "materials": {
            "videos": [
              {
                "title": "Video 1: How Airlines Pick Between The A350 & 787",
                "watchUrl": "https://www.youtube.com/watch?v=XQHMFnJ1nMw",
                "tag": "Fleet Strategy",
                "videoId": "XQHMFnJ1nMw",
                "embedUrl": "https://www.youtube-nocookie.com/embed/XQHMFnJ1nMw",
                "caption": "Focus: Contrast composite airframe design, range economics, fuel burn per seat, and route deployment between Airbus and Boeing.",
                "part": "Part 1"
              },
              {
                "title": "Video 2: How Budget Airlines Work: Fleet Commonality & Economics",
                "watchUrl": "https://www.youtube.com/watch?v=069y1MpOkQY",
                "tag": "Airline Economics",
                "videoId": "069y1MpOkQY",
                "embedUrl": "https://www.youtube-nocookie.com/embed/069y1MpOkQY",
                "caption": "Focus: Discover why single-fleet commonality (A320/B737) and 25-minute turnarounds form the financial backbone of low-cost carriers.",
                "part": "Part 2"
              },
              {
                "title": "Video 3: The Airbus A321XLR Could Change Air Travel Forever",
                "watchUrl": "https://www.youtube.com/watch?v=NeRygjT-hGM",
                "tag": "Emerging Aircraft",
                "videoId": "NeRygjT-hGM",
                "embedUrl": "https://www.youtube-nocookie.com/embed/NeRygjT-hGM",
                "caption": "Focus: Analyze how extra-long-range single-aisle airliners displace widebodies on thin transatlantic and secondary city routes.",
                "part": "Part 3"
              }
            ],
            "articles": [
              {
                "topic": "Commercial Fleet Trends",
                "sourceTag": "FlightGlobal",
                "heading": "The Rise of the Long-Range Narrowbody: How the A321XLR is Reshaping Aviation",
                "snippet": "Examine how single-aisle airliners are replacing widebodies on long-haul secondary routes across the Atlantic.",
                "url": "https://www.flightglobal.com",
                "readTime": "Estimated read: 4-5 mins",
                "part": "Part 1"
              },
              {
                "topic": "Aerospace Competition",
                "sourceTag": "Aviation Week",
                "heading": "Airbus, Boeing, and the Global Duopoly: Supply Chain Realities and Emerging Rivals",
                "snippet": "An analysis of global order backlogs, titanium shortages, and COMAC's efforts to scale C919 production in Asia.",
                "url": "https://aviationweek.com",
                "readTime": "Estimated read: 5-6 mins",
                "part": "Part 2"
              }
            ],
            "resources": [
              {
                "url": "https://www.iata.org",
                "tag": "01 • Airline Statistics",
                "name": "IATA World Air Transport Statistics (WATS)",
                "desc": "Global airline passenger numbers, cargo traffic yields, and operating fleet benchmarks.",
                "part": "Part 1"
              },
              {
                "url": "https://www.flightglobal.com",
                "tag": "02 • Fleet Intelligence",
                "name": "FlightGlobal Commercial Fleets Directory",
                "desc": "Comprehensive commercial airliner order books, lease agreements, and retirement data.",
                "part": "Part 2"
              },
              {
                "url": "https://aircraft.airbus.com/en/market-forecast",
                "tag": "03 • Market Projections",
                "name": "Airbus Global Market Forecast (GMF 2024–2043)",
                "desc": "20-year demand outlook for passenger narrowbodies, widebodies, and freighter conversions.",
                "part": "Part 3"
              },
              {
                "url": "https://www.boeing.com/commercial/market/commercial-market-outlook",
                "tag": "04 • Industry Outlook",
                "name": "Boeing Commercial Market Outlook (CMO)",
                "desc": "Global economic projections, passenger traffic expansion rates, and fleet renewal patterns.",
                "part": "Part 4"
              },
              {
                "url": "https://airlineweekly.skift.com",
                "tag": "05 • Airline Analysis",
                "name": "Airline Weekly Global Airline Business News",
                "desc": "Weekly strategic analysis of airline balance sheets, network route expansions, and fuel costs.",
                "part": "Part 5"
              },
              {
                "url": "https://www.ch-aviation.com",
                "tag": "06 • Fleet Database",
                "name": "ch-aviation Aircraft & Fleet Database",
                "desc": "Real-time fleet tracker detailing aircraft age, engine variants, and operator distributions.",
                "part": "Part 6"
              }
            ],
            "grammar": {
              "title": "Comparative, Superlative & Ratio Structures in Fleet Economics",
              "badge": "Fleet Strategy",
              "patternTitle": "Fleet Evaluation Formula",
              "formula": "[Aircraft A] + is considerably more/less + Adj + than [Aircraft B] || Twice as + Adj + as",
              "rulesTitle": "Core Communicative Guidelines",
              "rules": [
                "<strong style=\"color: #1e293b;\">1. Modified Comparatives for Operational Metrics:</strong> Accentuates fleet performance differences (<em>'The A321neo is significantly more fuel-efficient per seat-kilometer than older generation twinjets'</em>).",
                "<strong style=\"color: #1e293b;\">2. Superlatives for Market Extremes:</strong> Identifies category leaders (<em>'The Boeing 777X boasts the widest commercial passenger cabin and longest range among new twin-aisle jets'</em>).",
                "<strong style=\"color: #1e293b;\">3. Expressing Multipliers & Ratios:</strong> Compares financial and cargo yields (<em>'Widebody freighters carry nearly three times as much cargo payload as regional turboprops'</em>).",
                "<strong style=\"color: #1e293b;\">4. Proportional Statements (The more... the more...):</strong> Links variables (<em>'The lighter the composite fuselage structure, the lower the fuel burn over long-haul sectors'</em>)."
              ],
              "trap": "⚠️ Technical English & Spoken Structure Alert: Never use 'very' or 'more' with comparative adjectives (incorrect: 'very cheaper'). Always use degree modifiers: 'significantly', 'considerably', 'substantially', or 'slightly' (correct: 'significantly cheaper').",
              "examplesTitle": "Authentic Operational Examples",
              "examples": [
                "Low-cost carriers achieve considerably higher daily aircraft utilization than legacy network carriers.",
                "The new turbofan variant delivers a 15% reduction in carbon emissions compared to its predecessor."
              ]
            },
            "pageUrl": "session3/admat_aas2.html"
          }
        },
        "4": {
          "session": 4,
          "objectives": {
            "title": "Session 4 Objectives - Significant Aviation Accidents & Aircraft Types",
            "summary": "By the end of this session, you will be able to analyze landmark aviation accidents and the aircraft types involved, use past narrative tenses and sequencing linkers, conduct a 15-minute quick-fire group research sprint, and deliver a collaborative 5-minute accident briefing to classmates.",
            "items": [
              {
                "num": 1,
                "title": "Examine Landmark Historical Aviation Accidents",
                "description": "Analyze major historical accidents (e.g., Tenerife 1977, BA 38, US Airways 1549, AF 447, Aloha 243, 737 MAX) and identify the specific aircraft types involved.",
                "part": "Part 1"
              },
              {
                "num": 2,
                "title": "Master Accident Investigation Vocabulary & Causal Analysis",
                "description": "Deploy technical terms including Flight Data Recorder (FDR), Cockpit Voice Recorder (CVR), root causes, human factors, and Swiss Cheese model.",
                "part": "Part 2"
              },
              {
                "num": 3,
                "title": "Deploy Past Narrative Tenses & Chronological Sequencers",
                "description": "Accurately combine past simple, past continuous, and past perfect tenses to describe flight incident sequences and timelines.",
                "part": "Part 3"
              },
              {
                "num": 4,
                "title": "Execute a 15-Minute Group Research & Preparation Sprint",
                "description": "Collaborate in small groups (3-4 students) within a strict 15-minute timeframe to extract technical causes, timelines, and safety outcomes.",
                "part": "Part 4"
              },
              {
                "num": 5,
                "title": "Deliver a 5-Minute Spoken Safety Briefing & Peer Q&A",
                "description": "Present the accident analysis collaboratively to classmates without reading word-for-word from notes, answering spontaneous questions.",
                "part": "Part 5"
              }
            ]
          },
          "lessonPlan": {
            "title": "Session 4 Lesson Plan (2 Hours)",
            "summary": "A 2-hour interactive workshop covering aviation safety news, crash investigation vocabulary, past tenses clinic, the group research sprint, 5-minute class accident presentations, and FE2 briefing.",
            "items": [
              {
                "title": "Part 1: Aviation News & Session 3 Fleet Spot-Check",
                "description": "Weekly aviation news review and rapid spot-check on commercial aircraft categories and airline operating models.",
                "part": "Part 1"
              },
              {
                "title": "Part 2: Accident Investigation Terminology",
                "description": "Key vocabulary of air crash investigation: CVR/FDR black boxes, BEA/NTSB roles, CFIT, mechanical failure vs. human factors.",
                "part": "Part 2"
              },
              {
                "title": "Part 3: Language Focus: Narrative Past Tenses & Sequencers",
                "description": "Grammar focus: past simple, past continuous, and past perfect for accident chronology (had leveled off when, was descending because).",
                "part": "Part 3"
              },
              {
                "title": "Part 4: 15-Minute Group Research & Preparation Sprint",
                "description": "Small teams (3-4 students) select an accident case study, extract the timeline, aircraft specifications, root causes, and safety fixes.",
                "part": "Part 4"
              },
              {
                "title": "Part 5: Spoken Group Presentations & Safety Debrief",
                "description": "Each team delivers a spoken presentation to the class using whiteboard / screen bullet supports, followed by peer Q&A.",
                "part": "Part 5"
              },
              {
                "title": "Part 6: Vocabulary Review, Pronunciation & FE2 Prep",
                "description": "Pronunciation drill (in-ves-ti-GA-tion, mal-func-tion, pre-ci-pi-ta-tion, fa-tigue) and guidelines for the Session 5 Formative Evaluation.",
                "part": "Part 6"
              }
            ]
          },
          "lessonContent": {
            "hero": {
              "title": "Significant Aviation Accidents & Aircraft Types",
              "subtitle": "Landmark Air Accidents, Technical Causal Analysis & The Evolution of Flight Safety",
              "image": "images/aas_m2card4.jpg",
              "level": "CEFR B2",
              "role": "Safety Investigator / Flight Safety Officer",
              "duration": "120 Minutes"
            },
            "openingSession": {
              "title": "Activity 1: Aviation News & Session 3 Spot-Check",
              "summary": "News review followed by quick vocabulary check on commercial fleets.",
              "modeBadges": [
                "Pairs",
                "News & Warm-Up",
                "10 Mins"
              ],
              "instructions": [
                "Read the 3 aviation safety news items (BEA annual report, NTSB automation symposium, ICAO 25-hour CVR mandate).",
                "Test your partner on the 4 core accident investigation questions: Accident vs. Incident (ICAO Annex 13), FDR vs. CVR capabilities, CFIT definition, and the Swiss Cheese safety model.",
                "Toggle each answer to verify definitions against official ICAO investigation terminology."
              ],
              "deliverable": "Concise verbal explanations of core safety concepts and accident classification criteria.",
              "teacherNotes": "Stress that aviation safety investigations exist solely to determine causes and prevent recurrence, NOT to apportion blame or legal liability (ICAO Annex 13 principle).",
              "newsPrompts": [
                "French accident bureau BEA issues annual safety synthesis highlighting stable commercial airline safety records in Europe.",
                "NTSB safety symposium examines pilot-machine interface and automated flight envelope protections.",
                "ICAO mandates enhanced 25-hour Cockpit Voice Recorder (CVR) duration on newly manufactured commercial jet transports."
              ],
              "diagnostic": {
                "title": "Session 3 Knowledge Check",
                "instructions": "Answer these 4 rapid spot-check questions:",
                "questions": [
                  {
                    "id": 1,
                    "q": "What is the difference between an 'accident' and an 'incident' according to ICAO Annex 13?",
                    "answer": "An accident involves serious injury, loss of life, or substantial structural damage affecting airworthiness. An incident affects or could affect flight safety, but without catastrophic damage or serious injury.",
                    "part": "Part 1"
                  },
                  {
                    "id": 2,
                    "q": "What are the two components of the aircraft 'black box', and what does each record?",
                    "answer": "The Cockpit Voice Recorder (CVR) records cockpit sounds, pilot communications, and warnings. The Flight Data Recorder (FDR) records flight parameters like altitude, airspeed, heading, control positions, and engine settings.",
                    "part": "Part 2"
                  },
                  {
                    "id": 3,
                    "q": "What is Controlled Flight Into Terrain (CFIT)?",
                    "answer": "CFIT occurs when an airworthy aircraft under the control of the flight crew is unintentionally flown into terrain, obstacles, or water without the crew realizing the impending impact.",
                    "part": "Part 3"
                  },
                  {
                    "id": 4,
                    "q": "Explain the 'Swiss Cheese' safety model in accident investigation.",
                    "answer": "Aviation accidents rarely result from a single failure; they occur when latent organizational weaknesses and active errors line up through holes in multiple protective defensive layers.",
                    "part": "Part 4"
                  }
                ]
              }
            },
            "investigationLexis": {
              "title": "Activity 2: Accident Investigation Terminology & Causal Chains",
              "summary": "Learn and deploy specialized safety vocabulary used by investigation authorities (BEA, NTSB, AAIB).",
              "modeBadges": [
                "Pairs",
                "Vocabulary Acquisition",
                "20 Mins"
              ],
              "instructions": [
                "Review the 5 core investigation concepts: Flight Data Recorder (FDR), Cockpit Voice Recorder (CVR), Root Cause vs. Contributing Factor, Human Factors & CRM, and Airworthiness Directives (AD).",
                "Pair up to explain how a minor technical glitch can cascade into a catastrophic event when multiple contributing factors align.",
                "Match each term to its real-world investigation document (preliminary report, FDR readout, final safety recommendation)."
              ],
              "deliverable": "Precise deployment of causal terminology in simulated incident descriptions.",
              "teacherNotes": "Check understanding of the distinction between 'root cause' (the underlying trigger without which the accident would not occur) and 'contributing factors' (environmental, fatigue, organizational conditions that aggravated the event).",
              "terms": [
                {
                  "term": "Flight Data Recorder (FDR)",
                  "role": "Records hundreds of digital flight parameters (airspeed, control deflections, engine parameters) for crash investigation.",
                  "part": "Part 1"
                },
                {
                  "term": "Cockpit Voice Recorder (CVR)",
                  "role": "Captures cockpit audio, pilot communications, and acoustic warnings on an endless recording loop.",
                  "part": "Part 2"
                },
                {
                  "term": "Root Cause vs. Contributing Factor",
                  "role": "Root cause is the core failure without which the event would not have occurred; contributing factors heighten risk or accelerate the chain.",
                  "part": "Part 3"
                },
                {
                  "term": "Human Factors & Crew Resource Management (CRM)",
                  "role": "Addressing human error, stress, cognitive overload, communication breakdown, and hierarchical authority gradient in the cockpit.",
                  "part": "Part 4"
                },
                {
                  "term": "Airworthiness Directive (AD)",
                  "role": "A legally binding safety regulation issued by aviation authorities (FAA, EASA) mandating structural or systems modifications.",
                  "part": "Part 5"
                }
              ]
            },
            "pastNarrativesClinic": {
              "title": "Activity 3: Language Focus: Narrative Past Tenses & Sequencers",
              "summary": "Combining Past Simple, Past Continuous, and Past Perfect to build clear chronological incident reports.",
              "modeBadges": [
                "Pairs / Individual",
                "Narrative Grammar",
                "20 Mins"
              ],
              "instructions": [
                "Examine the narrative timeline formula combining Past Continuous (background condition: 'was cruising at FL350'), Past Perfect (prior action: 'ice crystals had blocked the probes'), and Past Simple (consecutive events: 'the autopilot disconnected, the alarm sounded, and the crew pitched up').",
                "Identify the time sequencers used in professional accident reports: 'subsequently', 'concurrently', 'prior to impact', 'thereafter'.",
                "Reconstruct a 3-sentence chronological sequence of an in-flight engine failure using all three past tenses accurately."
              ],
              "deliverable": "Written and spoken chronological narrative accurately coordinating Past Simple, Past Continuous, and Past Perfect.",
              "teacherNotes": "Non-native speakers often overuse the past simple. Insist on the past perfect for actions completed before another past event: 'The aircraft crashed because the maintenance crew had forgotten to lock the cowl latch.'",
              "rules": [
                {
                  "tense": "Past Continuous (Background Action in Progress)",
                  "formula": "was/were + [verb-ing]",
                  "example": "The aircraft was cruising at FL350 in calm air when the airspeed indicators suddenly disagreed.",
                  "part": "Part 1"
                },
                {
                  "tense": "Past Perfect (Prior Action Completed Earlier)",
                  "formula": "had + [past participle]",
                  "example": "The crew had disconnected the autopilot because ice crystals had accumulated inside the pitot probes.",
                  "part": "Part 2"
                },
                {
                  "tense": "Past Simple (Sequential Events)",
                  "formula": "[past verb] + then / subsequently",
                  "example": "The captain reduced pitch, applied rudder, and subsequently regained visual contact with the runway.",
                  "part": "Part 3"
                }
              ]
            },
            "groupResearchSprint": {
              "title": "Activity 4: 15-Minute Group Research & Preparation Sprint",
              "summary": "Small groups (3-4 students) select one landmark accident case study. Within 15 minutes, prepare a 5-minute spoken briefing for classmates.",
              "modeBadges": [
                "Small Groups (3-4)",
                "Research Sprint",
                "15 Mins"
              ],
              "instructions": [
                "Form groups of 3-4 and select one of the 6 landmark accident case studies: Tenerife (1977), AF447 (2009), US Airways 1549 (2009), BA038 (2008), Aloha 243 (1988), or Boeing 737 MAX (2018-2019).",
                "In a 15-minute timed sprint, extract the 4 mandatory briefing pillars: (1) Aircraft type & context, (2) Chronology of events, (3) Technical & human root causes, (4) Permanent safety upgrades.",
                "Assign speaking roles so that each group member presents one specific pillar without reading directly from notes."
              ],
              "deliverable": "Structured 4-part presentation outline ready for spoken delivery within the 15-minute timebox.",
              "teacherNotes": "Act as a timekeeper. Do not allow groups to spend 10 minutes choosing a topic; assign immediately if needed. Check that notes contain only bullet prompts, key acronyms, and flight numbers.",
              "caseStudies": [
                {
                  "id": 1,
                  "title": "Tenerife Airport Disaster (1977)",
                  "aircraft": "Two Boeing 747s (KLM Flight 4805 & Pan Am Flight 1736)",
                  "context": "Dense fog on the runway at Los Rodeos Airport. Non-standard radio phraseology ('at takeoff') and authority gradient led KLM to begin takeoff while Pan Am was still back-taxiing on the runway.",
                  "safetyOutcome": "Complete overhaul of international ATC phraseology; birth of Crew Resource Management (CRM); mandatory readbacks of all runway clearances.",
                  "part": "Part 1"
                },
                {
                  "id": 2,
                  "title": "Air France Flight 447 (2009)",
                  "aircraft": "Airbus A330-200",
                  "context": "En route from Rio to Paris across the ITCZ. Supercooled water ice crystals blocked all three pitot tubes, causing autopilot disconnect and unreliable airspeed. Crew pitched up, entering an unrecognized aerodynamic stall.",
                  "safetyOutcome": "Redesigned Thales pitot probes; mandatory high-altitude stall recovery training; enhanced angle of attack awareness protocols.",
                  "part": "Part 2"
                },
                {
                  "id": 3,
                  "title": "US Airways Flight 1549 'Miracle on the Hudson' (2009)",
                  "aircraft": "Airbus A320-200",
                  "context": "Shortly after departure from LaGuardia at 2,800 ft, aircraft strikes a flock of Canada geese, causing complete dual engine failure. Pilots assess landing options and execute successful ditching in Hudson River.",
                  "safetyOutcome": "Wildlife management programs at airports; revised dual engine failure checklists; improved pilot water survival training.",
                  "part": "Part 3"
                },
                {
                  "id": 4,
                  "title": "British Airways Flight 38 (2008)",
                  "aircraft": "Boeing 777-200ER",
                  "context": "On short final into London Heathrow after transpolar flight from Beijing. Uncommanded dual engine thrust rollback at 700 ft due to ice crystals clogging fuel-oil heat exchangers (FOHE).",
                  "safetyOutcome": "Redesigned Rolls-Royce Trent 800 fuel-oil heat exchangers preventing internal ice accretion; updated cold weather fuel management procedures.",
                  "part": "Part 4"
                },
                {
                  "id": 5,
                  "title": "Aloha Airlines Flight 243 (1988)",
                  "aircraft": "Boeing 737-200",
                  "context": "High-cycle inter-island flight in Hawaii at FL240. Severe multi-site fatigue cracking and corrosion caused an explosive decompression, tearing off 5.5 meters of upper cabin fuselage.",
                  "safetyOutcome": "Mandatory aging aircraft inspection programs; strict lap-joint fatigue crack testing; revised cyclic pressurization inspection intervals.",
                  "part": "Part 5"
                },
                {
                  "id": 6,
                  "title": "Boeing 737 MAX Accidents (Lion Air 610 / Ethiopian 302, 2018-2019)",
                  "aircraft": "Boeing 737 MAX 8",
                  "context": "Single angle-of-attack (AoA) sensor failure triggered repeated, uncommanded MCAS nose-down trim activation that overwhelmed flight crews unfamiliar with the system.",
                  "safetyOutcome": "Complete MCAS redesign requiring dual AoA sensor agreement; uncommanded trim override limits; mandatory simulator training for all MAX pilots.",
                  "part": "Part 6"
                }
              ]
            },
            "presentationsDebrief": {
              "title": "Activity 5: Spoken Group Presentations & Class Debrief",
              "summary": "Each group presents their 5-minute accident analysis using whiteboard or slide bullet points, followed by class Q&A.",
              "modeBadges": [
                "Small Groups",
                "Spoken Presentation",
                "45 Mins"
              ],
              "instructions": [
                "Deliver your 5-minute accident briefing to the class, using the whiteboard or bullet slides to support your narrative.",
                "Ensure talking time is distributed equally among all team members. Strictly no reading from pre-written essays!",
                "After each presentation, the audience formulates at least two technical questions regarding the investigation findings or regulatory follow-up.",
                "Summarize how the accident contributed to the modern aviation safety ecosystem."
              ],
              "deliverable": "5-minute spoken briefing delivered without word-for-word notes and active engagement in technical peer Q&A.",
              "teacherNotes": "Enforce equal speaking time strictly. If one student dominates, prompt the other team members: 'Could the second speaker explain the human factors component?' Assess pronunciation of past tense -ed endings (e.g., disconnected, pitched, descended).",
              "presentationGuidelines": [
                "Structure: (1) Aircraft type & context, (2) Chronology of events, (3) Root causes, (4) Permanent safety fixes.",
                "Speaking rules: Share talking time equally among all group members. Strictly no reading word-for-word from notes!",
                "Audience task: Classmates formulate one technical follow-up question regarding the investigation findings."
              ]
            },
            "closingReview": {
              "title": "Activity 6: Vocabulary Review & Formative Evaluation 2 Prep",
              "summary": "Review the 18 accident investigation terms and review expectations for Session 5 Formative Evaluation 2.",
              "modeBadges": [
                "Plenary",
                "FE2 Preparation",
                "10 Mins"
              ],
              "instructions": [
                "Review the 18 accident and safety terms in the Revision tab flashcards.",
                "Note the expectations for Session 5 Formative Evaluation 2: 10-12 minute paired presentation of an Aircraft or Airline Profile, followed by teacher Q&A.",
                "Verify your presentation partner, topic selection, and slide preparation plan."
              ],
              "deliverable": "Confirmed FE2 preparation roadmap and mastery of the 18 accident investigation vocabulary items.",
              "teacherNotes": "Remind students that FE2 in Session 5 is formative, providing detailed formative feedback on pronunciation, technical vocabulary, and spontaneous Q&A defense.",
              "checkpoints": [
                "Mastered 18 accident investigation & safety terms",
                "Coordinated past simple, continuous, and perfect in chronology",
                "Confirmed FE2 partner, topic, and presentation structure"
              ],
              "fe2Preview": "In Session 5, you and your partner will present an Aircraft or Airline Profile for 10-12 minutes, followed by teacher Q&A, covering technical specs, operational metrics, historical milestones, and safety records."
            }
          },
          "revision": {
            "title": "Session 4 Revision - Significant Aviation Accidents & Aircraft Types",
            "summary": "Master the 18 key vocabulary terms for Aviation Accidents & Safety to analyze investigation methodologies, causal factors, and safety upgrades.",
            "terms": [
              {
                "num": "01",
                "term": "Accident",
                "definition": "An occurrence associated with the operation of an aircraft causing serious injury, death, or major structural failure.",
                "part": "Part 1"
              },
              {
                "num": "02",
                "term": "Incident",
                "definition": "An occurrence, other than an accident, associated with aircraft operation that affects or could affect the safety of operation.",
                "part": "Part 2"
              },
              {
                "num": "03",
                "term": "Flight Data Recorder (FDR)",
                "definition": "A flight recorder device that records operating parameters (altitude, airspeed, heading, control positions) to reconstruct accidents.",
                "part": "Part 3"
              },
              {
                "num": "04",
                "term": "Cockpit Voice Recorder (CVR)",
                "definition": "A flight recorder device that records audio inside the cockpit, including pilot voices, radio communications, and alarms.",
                "part": "Part 4"
              },
              {
                "num": "05",
                "term": "Investigation Bureau",
                "definition": "An independent national safety authority (e.g. BEA in France, NTSB in the US) tasked with determining accident causes.",
                "part": "Part 5"
              },
              {
                "num": "06",
                "term": "Root Cause",
                "definition": "The fundamental underlying failure or condition that directly initiated the sequence resulting in the accident.",
                "part": "Part 6"
              },
              {
                "num": "07",
                "term": "Contributing Factor",
                "definition": "An environmental, mechanical, or human factor that increased the likelihood or severity of an accident.",
                "part": "Part 7"
              },
              {
                "num": "08",
                "term": "Metal Fatigue",
                "definition": "Progressive structural damage and cracking that occurs when metal airframe components are subjected to repeated cyclic stress.",
                "part": "Part 8"
              },
              {
                "num": "09",
                "term": "Decompression",
                "definition": "The loss of internal cabin pressure in an aircraft due to structural failure, door seal rupture, or system malfunction.",
                "part": "Part 9"
              },
              {
                "num": "10",
                "term": "Engine Failure",
                "definition": "The unexpected shutdown, flameout, or mechanical destruction of an aircraft engine during operation.",
                "part": "Part 10"
              },
              {
                "num": "11",
                "term": "Bird Strike",
                "definition": "A collision between an airborne animal (bird or bat) and an aircraft in flight or during takeoff/landing.",
                "part": "Part 11"
              },
              {
                "num": "12",
                "term": "Icing",
                "definition": "The accumulation of atmospheric ice on wings, control surfaces, or pitot probes, severely degrading aerodynamic performance.",
                "part": "Part 12"
              },
              {
                "num": "13",
                "term": "Controlled Flight Into Terrain (CFIT)",
                "definition": "An accident in which an airworthy aircraft under crew control is inadvertently flown into ground, water, or obstacles.",
                "part": "Part 13"
              },
              {
                "num": "14",
                "term": "Loss of Control In-Flight (LOC-I)",
                "definition": "A severe deviation from the intended flight path caused by aerodynamic stall, spatial disorientation, or systems failure.",
                "part": "Part 14"
              },
              {
                "num": "15",
                "term": "Human Factors",
                "definition": "The study of human capabilities, cognitive limitations, communication, and ergonomics in aviation operations.",
                "part": "Part 15"
              },
              {
                "num": "16",
                "term": "Situational Awareness",
                "definition": "An accurate mental perception of the aircraft position, flight condition, environmental threats, and systems status.",
                "part": "Part 16"
              },
              {
                "num": "17",
                "term": "Safety Recommendation",
                "definition": "A formal proposal by an accident investigation board recommending mandatory regulatory, operational, or design changes.",
                "part": "Part 17"
              },
              {
                "num": "18",
                "term": "Airworthiness Directive (AD)",
                "definition": "A legally enforceable regulation issued by a civil aviation authority mandating inspections or modifications to resolve an unsafe condition.",
                "part": "Part 18"
              }
            ]
          },
          "materials": {
            "videos": [
              {
                "title": "Video 1: Black Box, FDR & CVR Explained by Captain Joe",
                "watchUrl": "https://www.youtube.com/watch?v=lPiWlBG16Wo",
                "tag": "Flight Recorders",
                "videoId": "lPiWlBG16Wo",
                "embedUrl": "https://www.youtube-nocookie.com/embed/lPiWlBG16Wo",
                "caption": "Focus: Understand how underwater locator beacons, Flight Data Recorders, and Cockpit Voice Recorders withstand impacts to preserve telemetry.",
                "part": "Part 1"
              },
              {
                "title": "Video 2: NTSB Animation Flight 1549 Hudson River Landing US Airways",
                "watchUrl": "https://www.youtube.com/watch?v=pWpSAfF6elI",
                "tag": "Accident Reconstruction",
                "videoId": "pWpSAfF6elI",
                "embedUrl": "https://www.youtube-nocookie.com/embed/pWpSAfF6elI",
                "caption": "Focus: Analyze the official NTSB synchronized FDR data, ATC radar track, and radio transcripts during the dual-engine goose ingestion ditching.",
                "part": "Part 2"
              },
              {
                "title": "Video 3: Boeing 737 MAX and Swiss Cheese: Systemic Accident Causation",
                "watchUrl": "https://www.youtube.com/watch?v=ol0L9quUq_Y",
                "tag": "Human Factors",
                "videoId": "ol0L9quUq_Y",
                "embedUrl": "https://www.youtube-nocookie.com/embed/ol0L9quUq_Y",
                "caption": "Focus: Explore how latent engineering vulnerabilities, regulatory delegation, and flight crew alerting lined up in the Swiss Cheese model.",
                "part": "Part 3"
              }
            ],
            "articles": [
              {
                "topic": "Aviation Safety Evolution",
                "sourceTag": "Flight Safety Foundation",
                "heading": "From Tragedy to Technology: How Historical Accidents Made Modern Flying the Safest Transit Mode",
                "snippet": "An examination of how Crew Resource Management (CRM), TCAS collision avoidance, and GPWS terrain warnings originated from accident investigations.",
                "url": "https://flightsafety.org",
                "readTime": "Estimated read: 4-5 mins",
                "part": "Part 1"
              },
              {
                "topic": "Accident Investigation",
                "sourceTag": "BEA France",
                "heading": "The Role of Independent Technical Investigation in Preventing Future Accidents",
                "snippet": "How aviation accident investigators determine facts without seeking blame or liability, focusing strictly on permanent safety recommendations.",
                "url": "https://www.skybrary.aero/organisations/bureau-denquetes-et-danalyses-pour-la-securite-de-laviation-civile-bea",
                "readTime": "Estimated read: 5-6 mins",
                "part": "Part 2"
              }
            ],
            "resources": [
              {
                "url": "https://www.skybrary.aero/organisations/bureau-denquetes-et-danalyses-pour-la-securite-de-laviation-civile-bea",
                "tag": "01 • Official Reports",
                "name": "BEA (Bureau d'Enquêtes et d'Analyses)",
                "desc": "French civil aviation safety authority publishing authoritative final accident investigation reports.",
                "part": "Part 1"
              },
              {
                "url": "https://www.ntsb.gov/investigations/accidentreports/pages/aviation.aspx",
                "tag": "02 • Investigation Database",
                "name": "NTSB Aviation Accident Investigation Database",
                "desc": "US National Transportation Safety Board database with factual dockets and probable cause findings.",
                "part": "Part 2"
              },
              {
                "url": "https://skybrary.aero/articles/icao-annex-13",
                "tag": "03 • International Standards",
                "name": "ICAO Annex 13: Aircraft Accident Investigation",
                "desc": "Standardized international treaty protocols governing investigator rights and report transparency.",
                "part": "Part 3"
              },
              {
                "url": "https://skybrary.aero/articles/accident-investigation",
                "tag": "04 • Safety Knowledgebase",
                "name": "Aviation Safety Network (ASN) Database",
                "desc": "Global historical flight occurrence archive tracking hull losses, airframe types, and fatalities.",
                "part": "Part 4"
              },
              {
                "url": "https://www.skybrary.aero/articles/accident-and-incident-investigation",
                "tag": "05 • Safety Research",
                "name": "Skybrary: Aviation Accident Investigation Toolkit",
                "desc": "In-depth tutorials on black box data extraction, metallurgical analysis, and human factors.",
                "part": "Part 5"
              },
              {
                "url": "https://www.eurocontrol.int",
                "tag": "06 • European Safety",
                "name": "EUROCONTROL Safety Improvement Initiatives",
                "desc": "European air navigation safety briefings on runway incursions, level busts, and wake turbulence.",
                "part": "Part 6"
              }
            ],
            "grammar": {
              "title": "Past Narrative Tenses & Time Linkers in Accident Chronologies",
              "badge": "Flight Recorders",
              "patternTitle": "Accident Investigation Formula",
              "formula": "While + Past Continuous, Past Simple || Subject + had + Past Participle (Past Perfect)",
              "rulesTitle": "Core Communicative Guidelines",
              "rules": [
                "<strong style=\"color: #1e293b;\">1. Past Continuous for Background Conditions:</strong> Sets the atmospheric and operational scene (<em>'While the flight was cruising in severe icing conditions at FL350, the pitot probes iced over'</em>).",
                "<strong style=\"color: #1e293b;\">2. Past Simple for Sequential Chain of Events:</strong> Recounts the chronological trigger events (<em>'The autopilot disconnected, the master warning sounded, and the captain initiated recovery'</em>).",
                "<strong style=\"color: #1e293b;\">3. Past Perfect for Pre-Existing Latent Conditions:</strong> Identifies maintenance or regulatory oversights prior to departure (<em>'Investigators revealed that technicians had installed an incorrect adhesive during an overhaul six months earlier'</em>).",
                "<strong style=\"color: #1e293b;\">4. Cause-and-Effect Narrative Subordinators:</strong> Connects human factors to systemic outcomes (<em>'Because the flight crew had received insufficient simulator training on the new trim system, they failed to recognize the runaway trim'</em>)."
              ],
              "trap": "⚠️ Technical English & Spoken Structure Alert: When two actions happened in the past, the earlier event MUST use the Past Perfect ('had + verb3'), not the Past Simple (<em>'The crew realized that the controller had assigned them the wrong heading'</em>).",
              "examplesTitle": "Authentic Operational Examples",
              "examples": [
                "While the aircraft was descending on approach, the ground proximity warning system alerted the crew to rising terrain.",
                "The BEA safety board determined that sensor discrepancy had triggered inappropriate flight control law degradation."
              ]
            },
            "pageUrl": "session4/admat_aas2.html"
          }
        },
        "5": {
          "session": 5,
          "objectives": {
            "title": "Session 5 Objectives - Significant Aviation Accidents & Aircraft Types",
            "summary": "By the end of this session, you will be able to analyze landmark aviation accidents and the aircraft types involved, use past narrative tenses and sequencing linkers, conduct a 15-minute quick-fire group research sprint, and deliver a collaborative 5-minute accident briefing to classmates.",
            "items": [
              {
                "num": 1,
                "title": "Examine Landmark Historical Aviation Accidents",
                "description": "Analyze major historical accidents (e.g., Tenerife 1977, BA 38, US Airways 1549, AF 447, Aloha 243, 737 MAX) and identify the specific aircraft types involved.",
                "part": "Part 1"
              },
              {
                "num": 2,
                "title": "Master Accident Investigation Vocabulary & Causal Analysis",
                "description": "Deploy technical terms including Flight Data Recorder (FDR), Cockpit Voice Recorder (CVR), root causes, human factors, and Swiss Cheese model.",
                "part": "Part 2"
              },
              {
                "num": 3,
                "title": "Deploy Past Narrative Tenses & Chronological Sequencers",
                "description": "Accurately combine past simple, past continuous, and past perfect tenses to describe flight incident sequences and timelines.",
                "part": "Part 3"
              },
              {
                "num": 4,
                "title": "Execute a 15-Minute Group Research & Preparation Sprint",
                "description": "Collaborate in small groups (3-4 students) within a strict 15-minute timeframe to extract technical causes, timelines, and safety outcomes.",
                "part": "Part 4"
              },
              {
                "num": 5,
                "title": "Deliver a 5-Minute Spoken Safety Briefing & Peer Q&A",
                "description": "Present the accident analysis collaboratively to classmates without reading word-for-word from notes, answering spontaneous questions.",
                "part": "Part 5"
              }
            ]
          },
          "lessonPlan": {
            "title": "Session 4 Lesson Plan (2 Hours)",
            "summary": "A 2-hour interactive workshop covering aviation safety news, crash investigation vocabulary, past tenses clinic, the group research sprint, 5-minute class accident presentations, and FE2 briefing.",
            "items": [
              {
                "title": "Part 1: Aviation News & Session 3 Fleet Spot-Check",
                "description": "Weekly aviation news review and rapid spot-check on commercial aircraft categories and airline operating models.",
                "part": "Part 1"
              },
              {
                "title": "Part 2: Accident Investigation Terminology",
                "description": "Key vocabulary of air crash investigation: CVR/FDR black boxes, BEA/NTSB roles, CFIT, mechanical failure vs. human factors.",
                "part": "Part 2"
              },
              {
                "title": "Part 3: Language Focus: Narrative Past Tenses & Sequencers",
                "description": "Grammar focus: past simple, past continuous, and past perfect for accident chronology (had leveled off when, was descending because).",
                "part": "Part 3"
              },
              {
                "title": "Part 4: 15-Minute Group Research & Preparation Sprint",
                "description": "Small teams (3-4 students) select an accident case study, extract the timeline, aircraft specifications, root causes, and safety fixes.",
                "part": "Part 4"
              },
              {
                "title": "Part 5: Spoken Group Presentations & Safety Debrief",
                "description": "Each team delivers a spoken presentation to the class using whiteboard / screen bullet supports, followed by peer Q&A.",
                "part": "Part 5"
              },
              {
                "title": "Part 6: Vocabulary Review, Pronunciation & FE2 Prep",
                "description": "Pronunciation drill (in-ves-ti-GA-tion, mal-func-tion, pre-ci-pi-ta-tion, fa-tigue) and guidelines for the Session 5 Formative Evaluation.",
                "part": "Part 6"
              }
            ]
          },
          "lessonContent": {
            "hero": {
              "title": "Significant Aviation Accidents & Aircraft Types",
              "subtitle": "Landmark Air Accidents, Technical Causal Analysis & The Evolution of Flight Safety",
              "image": "images/aas_m2card4.jpg",
              "level": "CEFR B2",
              "role": "Safety Investigator / Flight Safety Officer",
              "duration": "120 Minutes"
            },
            "openingSession": {
              "title": "Activity 1: Aviation News & Session 3 Spot-Check",
              "summary": "News review followed by quick vocabulary check on commercial fleets.",
              "modeBadges": [
                "Pairs",
                "News & Warm-Up",
                "10 Mins"
              ],
              "instructions": [
                "Read the 3 aviation safety news items (BEA annual report, NTSB automation symposium, ICAO 25-hour CVR mandate).",
                "Test your partner on the 4 core accident investigation questions: Accident vs. Incident (ICAO Annex 13), FDR vs. CVR capabilities, CFIT definition, and the Swiss Cheese safety model.",
                "Toggle each answer to verify definitions against official ICAO investigation terminology."
              ],
              "deliverable": "Concise verbal explanations of core safety concepts and accident classification criteria.",
              "teacherNotes": "Stress that aviation safety investigations exist solely to determine causes and prevent recurrence, NOT to apportion blame or legal liability (ICAO Annex 13 principle).",
              "newsPrompts": [
                "French accident bureau BEA issues annual safety synthesis highlighting stable commercial airline safety records in Europe.",
                "NTSB safety symposium examines pilot-machine interface and automated flight envelope protections.",
                "ICAO mandates enhanced 25-hour Cockpit Voice Recorder (CVR) duration on newly manufactured commercial jet transports."
              ],
              "diagnostic": {
                "title": "Session 3 Knowledge Check",
                "instructions": "Answer these 4 rapid spot-check questions:",
                "questions": [
                  {
                    "id": 1,
                    "q": "What is the difference between an 'accident' and an 'incident' according to ICAO Annex 13?",
                    "answer": "An accident involves serious injury, loss of life, or substantial structural damage affecting airworthiness. An incident affects or could affect flight safety, but without catastrophic damage or serious injury.",
                    "part": "Part 1"
                  },
                  {
                    "id": 2,
                    "q": "What are the two components of the aircraft 'black box', and what does each record?",
                    "answer": "The Cockpit Voice Recorder (CVR) records cockpit sounds, pilot communications, and warnings. The Flight Data Recorder (FDR) records flight parameters like altitude, airspeed, heading, control positions, and engine settings.",
                    "part": "Part 2"
                  },
                  {
                    "id": 3,
                    "q": "What is Controlled Flight Into Terrain (CFIT)?",
                    "answer": "CFIT occurs when an airworthy aircraft under the control of the flight crew is unintentionally flown into terrain, obstacles, or water without the crew realizing the impending impact.",
                    "part": "Part 3"
                  },
                  {
                    "id": 4,
                    "q": "Explain the 'Swiss Cheese' safety model in accident investigation.",
                    "answer": "Aviation accidents rarely result from a single failure; they occur when latent organizational weaknesses and active errors line up through holes in multiple protective defensive layers.",
                    "part": "Part 4"
                  }
                ]
              }
            },
            "investigationLexis": {
              "title": "Activity 2: Accident Investigation Terminology & Causal Chains",
              "summary": "Learn and deploy specialized safety vocabulary used by investigation authorities (BEA, NTSB, AAIB).",
              "modeBadges": [
                "Pairs",
                "Vocabulary Acquisition",
                "20 Mins"
              ],
              "instructions": [
                "Review the 5 core investigation concepts: Flight Data Recorder (FDR), Cockpit Voice Recorder (CVR), Root Cause vs. Contributing Factor, Human Factors & CRM, and Airworthiness Directives (AD).",
                "Pair up to explain how a minor technical glitch can cascade into a catastrophic event when multiple contributing factors align.",
                "Match each term to its real-world investigation document (preliminary report, FDR readout, final safety recommendation)."
              ],
              "deliverable": "Precise deployment of causal terminology in simulated incident descriptions.",
              "teacherNotes": "Check understanding of the distinction between 'root cause' (the underlying trigger without which the accident would not occur) and 'contributing factors' (environmental, fatigue, organizational conditions that aggravated the event).",
              "terms": [
                {
                  "term": "Flight Data Recorder (FDR)",
                  "role": "Records hundreds of digital flight parameters (airspeed, control deflections, engine parameters) for crash investigation.",
                  "part": "Part 1"
                },
                {
                  "term": "Cockpit Voice Recorder (CVR)",
                  "role": "Captures cockpit audio, pilot communications, and acoustic warnings on an endless recording loop.",
                  "part": "Part 2"
                },
                {
                  "term": "Root Cause vs. Contributing Factor",
                  "role": "Root cause is the core failure without which the event would not have occurred; contributing factors heighten risk or accelerate the chain.",
                  "part": "Part 3"
                },
                {
                  "term": "Human Factors & Crew Resource Management (CRM)",
                  "role": "Addressing human error, stress, cognitive overload, communication breakdown, and hierarchical authority gradient in the cockpit.",
                  "part": "Part 4"
                },
                {
                  "term": "Airworthiness Directive (AD)",
                  "role": "A legally binding safety regulation issued by aviation authorities (FAA, EASA) mandating structural or systems modifications.",
                  "part": "Part 5"
                }
              ]
            },
            "pastNarrativesClinic": {
              "title": "Activity 3: Language Focus: Narrative Past Tenses & Sequencers",
              "summary": "Combining Past Simple, Past Continuous, and Past Perfect to build clear chronological incident reports.",
              "modeBadges": [
                "Pairs / Individual",
                "Narrative Grammar",
                "20 Mins"
              ],
              "instructions": [
                "Examine the narrative timeline formula combining Past Continuous (background condition: 'was cruising at FL350'), Past Perfect (prior action: 'ice crystals had blocked the probes'), and Past Simple (consecutive events: 'the autopilot disconnected, the alarm sounded, and the crew pitched up').",
                "Identify the time sequencers used in professional accident reports: 'subsequently', 'concurrently', 'prior to impact', 'thereafter'.",
                "Reconstruct a 3-sentence chronological sequence of an in-flight engine failure using all three past tenses accurately."
              ],
              "deliverable": "Written and spoken chronological narrative accurately coordinating Past Simple, Past Continuous, and Past Perfect.",
              "teacherNotes": "Non-native speakers often overuse the past simple. Insist on the past perfect for actions completed before another past event: 'The aircraft crashed because the maintenance crew had forgotten to lock the cowl latch.'",
              "rules": [
                {
                  "tense": "Past Continuous (Background Action in Progress)",
                  "formula": "was/were + [verb-ing]",
                  "example": "The aircraft was cruising at FL350 in calm air when the airspeed indicators suddenly disagreed.",
                  "part": "Part 1"
                },
                {
                  "tense": "Past Perfect (Prior Action Completed Earlier)",
                  "formula": "had + [past participle]",
                  "example": "The crew had disconnected the autopilot because ice crystals had accumulated inside the pitot probes.",
                  "part": "Part 2"
                },
                {
                  "tense": "Past Simple (Sequential Events)",
                  "formula": "[past verb] + then / subsequently",
                  "example": "The captain reduced pitch, applied rudder, and subsequently regained visual contact with the runway.",
                  "part": "Part 3"
                }
              ]
            },
            "groupResearchSprint": {
              "title": "Activity 4: 15-Minute Group Research & Preparation Sprint",
              "summary": "Small groups (3-4 students) select one landmark accident case study. Within 15 minutes, prepare a 5-minute spoken briefing for classmates.",
              "modeBadges": [
                "Small Groups (3-4)",
                "Research Sprint",
                "15 Mins"
              ],
              "instructions": [
                "Form groups of 3-4 and select one of the 6 landmark accident case studies: Tenerife (1977), AF447 (2009), US Airways 1549 (2009), BA038 (2008), Aloha 243 (1988), or Boeing 737 MAX (2018-2019).",
                "In a 15-minute timed sprint, extract the 4 mandatory briefing pillars: (1) Aircraft type & context, (2) Chronology of events, (3) Technical & human root causes, (4) Permanent safety upgrades.",
                "Assign speaking roles so that each group member presents one specific pillar without reading directly from notes."
              ],
              "deliverable": "Structured 4-part presentation outline ready for spoken delivery within the 15-minute timebox.",
              "teacherNotes": "Act as a timekeeper. Do not allow groups to spend 10 minutes choosing a topic; assign immediately if needed. Check that notes contain only bullet prompts, key acronyms, and flight numbers.",
              "caseStudies": [
                {
                  "id": 1,
                  "title": "Tenerife Airport Disaster (1977)",
                  "aircraft": "Two Boeing 747s (KLM Flight 4805 & Pan Am Flight 1736)",
                  "context": "Dense fog on the runway at Los Rodeos Airport. Non-standard radio phraseology ('at takeoff') and authority gradient led KLM to begin takeoff while Pan Am was still back-taxiing on the runway.",
                  "safetyOutcome": "Complete overhaul of international ATC phraseology; birth of Crew Resource Management (CRM); mandatory readbacks of all runway clearances.",
                  "part": "Part 1"
                },
                {
                  "id": 2,
                  "title": "Air France Flight 447 (2009)",
                  "aircraft": "Airbus A330-200",
                  "context": "En route from Rio to Paris across the ITCZ. Supercooled water ice crystals blocked all three pitot tubes, causing autopilot disconnect and unreliable airspeed. Crew pitched up, entering an unrecognized aerodynamic stall.",
                  "safetyOutcome": "Redesigned Thales pitot probes; mandatory high-altitude stall recovery training; enhanced angle of attack awareness protocols.",
                  "part": "Part 2"
                },
                {
                  "id": 3,
                  "title": "US Airways Flight 1549 'Miracle on the Hudson' (2009)",
                  "aircraft": "Airbus A320-200",
                  "context": "Shortly after departure from LaGuardia at 2,800 ft, aircraft strikes a flock of Canada geese, causing complete dual engine failure. Pilots assess landing options and execute successful ditching in Hudson River.",
                  "safetyOutcome": "Wildlife management programs at airports; revised dual engine failure checklists; improved pilot water survival training.",
                  "part": "Part 3"
                },
                {
                  "id": 4,
                  "title": "British Airways Flight 38 (2008)",
                  "aircraft": "Boeing 777-200ER",
                  "context": "On short final into London Heathrow after transpolar flight from Beijing. Uncommanded dual engine thrust rollback at 700 ft due to ice crystals clogging fuel-oil heat exchangers (FOHE).",
                  "safetyOutcome": "Redesigned Rolls-Royce Trent 800 fuel-oil heat exchangers preventing internal ice accretion; updated cold weather fuel management procedures.",
                  "part": "Part 4"
                },
                {
                  "id": 5,
                  "title": "Aloha Airlines Flight 243 (1988)",
                  "aircraft": "Boeing 737-200",
                  "context": "High-cycle inter-island flight in Hawaii at FL240. Severe multi-site fatigue cracking and corrosion caused an explosive decompression, tearing off 5.5 meters of upper cabin fuselage.",
                  "safetyOutcome": "Mandatory aging aircraft inspection programs; strict lap-joint fatigue crack testing; revised cyclic pressurization inspection intervals.",
                  "part": "Part 5"
                },
                {
                  "id": 6,
                  "title": "Boeing 737 MAX Accidents (Lion Air 610 / Ethiopian 302, 2018-2019)",
                  "aircraft": "Boeing 737 MAX 8",
                  "context": "Single angle-of-attack (AoA) sensor failure triggered repeated, uncommanded MCAS nose-down trim activation that overwhelmed flight crews unfamiliar with the system.",
                  "safetyOutcome": "Complete MCAS redesign requiring dual AoA sensor agreement; uncommanded trim override limits; mandatory simulator training for all MAX pilots.",
                  "part": "Part 6"
                }
              ]
            },
            "presentationsDebrief": {
              "title": "Activity 5: Spoken Group Presentations & Class Debrief",
              "summary": "Each group presents their 5-minute accident analysis using whiteboard or slide bullet points, followed by class Q&A.",
              "modeBadges": [
                "Small Groups",
                "Spoken Presentation",
                "45 Mins"
              ],
              "instructions": [
                "Deliver your 5-minute accident briefing to the class, using the whiteboard or bullet slides to support your narrative.",
                "Ensure talking time is distributed equally among all team members. Strictly no reading from pre-written essays!",
                "After each presentation, the audience formulates at least two technical questions regarding the investigation findings or regulatory follow-up.",
                "Summarize how the accident contributed to the modern aviation safety ecosystem."
              ],
              "deliverable": "5-minute spoken briefing delivered without word-for-word notes and active engagement in technical peer Q&A.",
              "teacherNotes": "Enforce equal speaking time strictly. If one student dominates, prompt the other team members: 'Could the second speaker explain the human factors component?' Assess pronunciation of past tense -ed endings (e.g., disconnected, pitched, descended).",
              "presentationGuidelines": [
                "Structure: (1) Aircraft type & context, (2) Chronology of events, (3) Root causes, (4) Permanent safety fixes.",
                "Speaking rules: Share talking time equally among all group members. Strictly no reading word-for-word from notes!",
                "Audience task: Classmates formulate one technical follow-up question regarding the investigation findings."
              ]
            },
            "closingReview": {
              "title": "Activity 6: Vocabulary Review & Formative Evaluation 2 Prep",
              "summary": "Review the 18 accident investigation terms and review expectations for Session 5 Formative Evaluation 2.",
              "modeBadges": [
                "Plenary",
                "FE2 Preparation",
                "10 Mins"
              ],
              "instructions": [
                "Review the 18 accident and safety terms in the Revision tab flashcards.",
                "Note the expectations for Session 5 Formative Evaluation 2: 10-12 minute paired presentation of an Aircraft or Airline Profile, followed by teacher Q&A.",
                "Verify your presentation partner, topic selection, and slide preparation plan."
              ],
              "deliverable": "Confirmed FE2 preparation roadmap and mastery of the 18 accident investigation vocabulary items.",
              "teacherNotes": "Remind students that FE2 in Session 5 is formative, providing detailed formative feedback on pronunciation, technical vocabulary, and spontaneous Q&A defense.",
              "checkpoints": [
                "Mastered 18 accident investigation & safety terms",
                "Coordinated past simple, continuous, and perfect in chronology",
                "Confirmed FE2 partner, topic, and presentation structure"
              ],
              "fe2Preview": "In Session 5, you and your partner will present an Aircraft or Airline Profile for 10-12 minutes, followed by teacher Q&A, covering technical specs, operational metrics, historical milestones, and safety records."
            }
          },
          "revision": {
            "title": "Session 4 Revision - Significant Aviation Accidents & Aircraft Types",
            "summary": "Master the 18 key vocabulary terms for Aviation Accidents & Safety to analyze investigation methodologies, causal factors, and safety upgrades.",
            "terms": [
              {
                "num": "01",
                "term": "Accident",
                "definition": "An occurrence associated with the operation of an aircraft causing serious injury, death, or major structural failure.",
                "part": "Part 1"
              },
              {
                "num": "02",
                "term": "Incident",
                "definition": "An occurrence, other than an accident, associated with aircraft operation that affects or could affect the safety of operation.",
                "part": "Part 2"
              },
              {
                "num": "03",
                "term": "Flight Data Recorder (FDR)",
                "definition": "A flight recorder device that records operating parameters (altitude, airspeed, heading, control positions) to reconstruct accidents.",
                "part": "Part 3"
              },
              {
                "num": "04",
                "term": "Cockpit Voice Recorder (CVR)",
                "definition": "A flight recorder device that records audio inside the cockpit, including pilot voices, radio communications, and alarms.",
                "part": "Part 4"
              },
              {
                "num": "05",
                "term": "Investigation Bureau",
                "definition": "An independent national safety authority (e.g. BEA in France, NTSB in the US) tasked with determining accident causes.",
                "part": "Part 5"
              },
              {
                "num": "06",
                "term": "Root Cause",
                "definition": "The fundamental underlying failure or condition that directly initiated the sequence resulting in the accident.",
                "part": "Part 6"
              },
              {
                "num": "07",
                "term": "Contributing Factor",
                "definition": "An environmental, mechanical, or human factor that increased the likelihood or severity of an accident.",
                "part": "Part 7"
              },
              {
                "num": "08",
                "term": "Metal Fatigue",
                "definition": "Progressive structural damage and cracking that occurs when metal airframe components are subjected to repeated cyclic stress.",
                "part": "Part 8"
              },
              {
                "num": "09",
                "term": "Decompression",
                "definition": "The loss of internal cabin pressure in an aircraft due to structural failure, door seal rupture, or system malfunction.",
                "part": "Part 9"
              },
              {
                "num": "10",
                "term": "Engine Failure",
                "definition": "The unexpected shutdown, flameout, or mechanical destruction of an aircraft engine during operation.",
                "part": "Part 10"
              },
              {
                "num": "11",
                "term": "Bird Strike",
                "definition": "A collision between an airborne animal (bird or bat) and an aircraft in flight or during takeoff/landing.",
                "part": "Part 11"
              },
              {
                "num": "12",
                "term": "Icing",
                "definition": "The accumulation of atmospheric ice on wings, control surfaces, or pitot probes, severely degrading aerodynamic performance.",
                "part": "Part 12"
              },
              {
                "num": "13",
                "term": "Controlled Flight Into Terrain (CFIT)",
                "definition": "An accident in which an airworthy aircraft under crew control is inadvertently flown into ground, water, or obstacles.",
                "part": "Part 13"
              },
              {
                "num": "14",
                "term": "Loss of Control In-Flight (LOC-I)",
                "definition": "A severe deviation from the intended flight path caused by aerodynamic stall, spatial disorientation, or systems failure.",
                "part": "Part 14"
              },
              {
                "num": "15",
                "term": "Human Factors",
                "definition": "The study of human capabilities, cognitive limitations, communication, and ergonomics in aviation operations.",
                "part": "Part 15"
              },
              {
                "num": "16",
                "term": "Situational Awareness",
                "definition": "An accurate mental perception of the aircraft position, flight condition, environmental threats, and systems status.",
                "part": "Part 16"
              },
              {
                "num": "17",
                "term": "Safety Recommendation",
                "definition": "A formal proposal by an accident investigation board recommending mandatory regulatory, operational, or design changes.",
                "part": "Part 17"
              },
              {
                "num": "18",
                "term": "Airworthiness Directive (AD)",
                "definition": "A legally enforceable regulation issued by a civil aviation authority mandating inspections or modifications to resolve an unsafe condition.",
                "part": "Part 18"
              }
            ]
          },
          "materials": {
            "videos": [
              {
                "title": "Video 1: Black Box, FDR & CVR Explained by Captain Joe",
                "watchUrl": "https://www.youtube.com/watch?v=lPiWlBG16Wo",
                "tag": "Flight Recorders",
                "videoId": "lPiWlBG16Wo",
                "embedUrl": "https://www.youtube-nocookie.com/embed/lPiWlBG16Wo",
                "caption": "Focus: Understand how underwater locator beacons, Flight Data Recorders, and Cockpit Voice Recorders withstand impacts to preserve telemetry.",
                "part": "Part 1"
              },
              {
                "title": "Video 2: NTSB Animation Flight 1549 Hudson River Landing US Airways",
                "watchUrl": "https://www.youtube.com/watch?v=pWpSAfF6elI",
                "tag": "Accident Reconstruction",
                "videoId": "pWpSAfF6elI",
                "embedUrl": "https://www.youtube-nocookie.com/embed/pWpSAfF6elI",
                "caption": "Focus: Analyze the official NTSB synchronized FDR data, ATC radar track, and radio transcripts during the dual-engine goose ingestion ditching.",
                "part": "Part 2"
              },
              {
                "title": "Video 3: Boeing 737 MAX and Swiss Cheese: Systemic Accident Causation",
                "watchUrl": "https://www.youtube.com/watch?v=ol0L9quUq_Y",
                "tag": "Human Factors",
                "videoId": "ol0L9quUq_Y",
                "embedUrl": "https://www.youtube-nocookie.com/embed/ol0L9quUq_Y",
                "caption": "Focus: Explore how latent engineering vulnerabilities, regulatory delegation, and flight crew alerting lined up in the Swiss Cheese model.",
                "part": "Part 3"
              }
            ],
            "articles": [
              {
                "topic": "Aviation Safety Evolution",
                "sourceTag": "Flight Safety Foundation",
                "heading": "From Tragedy to Technology: How Historical Accidents Made Modern Flying the Safest Transit Mode",
                "snippet": "An examination of how Crew Resource Management (CRM), TCAS collision avoidance, and GPWS terrain warnings originated from accident investigations.",
                "url": "https://flightsafety.org",
                "readTime": "Estimated read: 4-5 mins",
                "part": "Part 1"
              },
              {
                "topic": "Accident Investigation",
                "sourceTag": "BEA France",
                "heading": "The Role of Independent Technical Investigation in Preventing Future Accidents",
                "snippet": "How aviation accident investigators determine facts without seeking blame or liability, focusing strictly on permanent safety recommendations.",
                "url": "https://www.skybrary.aero/organisations/bureau-denquetes-et-danalyses-pour-la-securite-de-laviation-civile-bea",
                "readTime": "Estimated read: 5-6 mins",
                "part": "Part 2"
              }
            ],
            "resources": [
              {
                "url": "https://www.skybrary.aero/organisations/bureau-denquetes-et-danalyses-pour-la-securite-de-laviation-civile-bea",
                "tag": "01 • Official Reports",
                "name": "BEA (Bureau d'Enquêtes et d'Analyses)",
                "desc": "French civil aviation safety authority publishing authoritative final accident investigation reports.",
                "part": "Part 1"
              },
              {
                "url": "https://www.ntsb.gov/investigations/accidentreports/pages/aviation.aspx",
                "tag": "02 • Investigation Database",
                "name": "NTSB Aviation Accident Investigation Database",
                "desc": "US National Transportation Safety Board database with factual dockets and probable cause findings.",
                "part": "Part 2"
              },
              {
                "url": "https://skybrary.aero/articles/icao-annex-13",
                "tag": "03 • International Standards",
                "name": "ICAO Annex 13: Aircraft Accident Investigation",
                "desc": "Standardized international treaty protocols governing investigator rights and report transparency.",
                "part": "Part 3"
              },
              {
                "url": "https://skybrary.aero/articles/accident-investigation",
                "tag": "04 • Safety Knowledgebase",
                "name": "Aviation Safety Network (ASN) Database",
                "desc": "Global historical flight occurrence archive tracking hull losses, airframe types, and fatalities.",
                "part": "Part 4"
              },
              {
                "url": "https://www.skybrary.aero/articles/accident-and-incident-investigation",
                "tag": "05 • Safety Research",
                "name": "Skybrary: Aviation Accident Investigation Toolkit",
                "desc": "In-depth tutorials on black box data extraction, metallurgical analysis, and human factors.",
                "part": "Part 5"
              },
              {
                "url": "https://www.eurocontrol.int",
                "tag": "06 • European Safety",
                "name": "EUROCONTROL Safety Improvement Initiatives",
                "desc": "European air navigation safety briefings on runway incursions, level busts, and wake turbulence.",
                "part": "Part 6"
              }
            ],
            "grammar": {
              "title": "Past Narrative Tenses & Time Linkers in Accident Chronologies",
              "badge": "Flight Recorders",
              "patternTitle": "Accident Investigation Formula",
              "formula": "While + Past Continuous, Past Simple || Subject + had + Past Participle (Past Perfect)",
              "rulesTitle": "Core Communicative Guidelines",
              "rules": [
                "<strong style=\"color: #1e293b;\">1. Past Continuous for Background Conditions:</strong> Sets the atmospheric and operational scene (<em>'While the flight was cruising in severe icing conditions at FL350, the pitot probes iced over'</em>).",
                "<strong style=\"color: #1e293b;\">2. Past Simple for Sequential Chain of Events:</strong> Recounts the chronological trigger events (<em>'The autopilot disconnected, the master warning sounded, and the captain initiated recovery'</em>).",
                "<strong style=\"color: #1e293b;\">3. Past Perfect for Pre-Existing Latent Conditions:</strong> Identifies maintenance or regulatory oversights prior to departure (<em>'Investigators revealed that technicians had installed an incorrect adhesive during an overhaul six months earlier'</em>).",
                "<strong style=\"color: #1e293b;\">4. Cause-and-Effect Narrative Subordinators:</strong> Connects human factors to systemic outcomes (<em>'Because the flight crew had received insufficient simulator training on the new trim system, they failed to recognize the runaway trim'</em>)."
              ],
              "trap": "⚠️ Technical English & Spoken Structure Alert: When two actions happened in the past, the earlier event MUST use the Past Perfect ('had + verb3'), not the Past Simple (<em>'The crew realized that the controller had assigned them the wrong heading'</em>).",
              "examplesTitle": "Authentic Operational Examples",
              "examples": [
                "While the aircraft was descending on approach, the ground proximity warning system alerted the crew to rising terrain.",
                "The BEA safety board determined that sensor discrepancy had triggered inappropriate flight control law degradation."
              ]
            },
            "pageUrl": "session4/admat_aas2.html"
          }
        },
        "6": {
          "session": 6,
          "objectives": {
            "title": "Session 6 Objectives - Significant Aviation Accidents & Aircraft Types",
            "summary": "By the end of this session, you will be able to analyze landmark aviation accidents and the aircraft types involved, use past narrative tenses and sequencing linkers, conduct a 15-minute quick-fire group research sprint, and deliver a collaborative 5-minute accident briefing to classmates.",
            "items": [
              {
                "num": 1,
                "title": "Examine Landmark Historical Aviation Accidents",
                "description": "Analyze major historical accidents (e.g., Tenerife 1977, BA 38, US Airways 1549, AF 447, Aloha 243, 737 MAX) and identify the specific aircraft types involved.",
                "part": "Part 1"
              },
              {
                "num": 2,
                "title": "Master Accident Investigation Vocabulary & Causal Analysis",
                "description": "Deploy technical terms including Flight Data Recorder (FDR), Cockpit Voice Recorder (CVR), root causes, human factors, and Swiss Cheese model.",
                "part": "Part 2"
              },
              {
                "num": 3,
                "title": "Deploy Past Narrative Tenses & Chronological Sequencers",
                "description": "Accurately combine past simple, past continuous, and past perfect tenses to describe flight incident sequences and timelines.",
                "part": "Part 3"
              },
              {
                "num": 4,
                "title": "Execute a 15-Minute Group Research & Preparation Sprint",
                "description": "Collaborate in small groups (3-4 students) within a strict 15-minute timeframe to extract technical causes, timelines, and safety outcomes.",
                "part": "Part 4"
              },
              {
                "num": 5,
                "title": "Deliver a 5-Minute Spoken Safety Briefing & Peer Q&A",
                "description": "Present the accident analysis collaboratively to classmates without reading word-for-word from notes, answering spontaneous questions.",
                "part": "Part 5"
              }
            ]
          },
          "lessonPlan": {
            "title": "Session 4 Lesson Plan (2 Hours)",
            "summary": "A 2-hour interactive workshop covering aviation safety news, crash investigation vocabulary, past tenses clinic, the group research sprint, 5-minute class accident presentations, and FE2 briefing.",
            "items": [
              {
                "title": "Part 1: Aviation News & Session 3 Fleet Spot-Check",
                "description": "Weekly aviation news review and rapid spot-check on commercial aircraft categories and airline operating models.",
                "part": "Part 1"
              },
              {
                "title": "Part 2: Accident Investigation Terminology",
                "description": "Key vocabulary of air crash investigation: CVR/FDR black boxes, BEA/NTSB roles, CFIT, mechanical failure vs. human factors.",
                "part": "Part 2"
              },
              {
                "title": "Part 3: Language Focus: Narrative Past Tenses & Sequencers",
                "description": "Grammar focus: past simple, past continuous, and past perfect for accident chronology (had leveled off when, was descending because).",
                "part": "Part 3"
              },
              {
                "title": "Part 4: 15-Minute Group Research & Preparation Sprint",
                "description": "Small teams (3-4 students) select an accident case study, extract the timeline, aircraft specifications, root causes, and safety fixes.",
                "part": "Part 4"
              },
              {
                "title": "Part 5: Spoken Group Presentations & Safety Debrief",
                "description": "Each team delivers a spoken presentation to the class using whiteboard / screen bullet supports, followed by peer Q&A.",
                "part": "Part 5"
              },
              {
                "title": "Part 6: Vocabulary Review, Pronunciation & FE2 Prep",
                "description": "Pronunciation drill (in-ves-ti-GA-tion, mal-func-tion, pre-ci-pi-ta-tion, fa-tigue) and guidelines for the Session 5 Formative Evaluation.",
                "part": "Part 6"
              }
            ]
          },
          "lessonContent": {
            "hero": {
              "title": "Significant Aviation Accidents & Aircraft Types",
              "subtitle": "Landmark Air Accidents, Technical Causal Analysis & The Evolution of Flight Safety",
              "image": "images/aas_m2card4.jpg",
              "level": "CEFR B2",
              "role": "Safety Investigator / Flight Safety Officer",
              "duration": "120 Minutes"
            },
            "openingSession": {
              "title": "Activity 1: Aviation News & Session 3 Spot-Check",
              "summary": "News review followed by quick vocabulary check on commercial fleets.",
              "modeBadges": [
                "Pairs",
                "News & Warm-Up",
                "10 Mins"
              ],
              "instructions": [
                "Read the 3 aviation safety news items (BEA annual report, NTSB automation symposium, ICAO 25-hour CVR mandate).",
                "Test your partner on the 4 core accident investigation questions: Accident vs. Incident (ICAO Annex 13), FDR vs. CVR capabilities, CFIT definition, and the Swiss Cheese safety model.",
                "Toggle each answer to verify definitions against official ICAO investigation terminology."
              ],
              "deliverable": "Concise verbal explanations of core safety concepts and accident classification criteria.",
              "teacherNotes": "Stress that aviation safety investigations exist solely to determine causes and prevent recurrence, NOT to apportion blame or legal liability (ICAO Annex 13 principle).",
              "newsPrompts": [
                "French accident bureau BEA issues annual safety synthesis highlighting stable commercial airline safety records in Europe.",
                "NTSB safety symposium examines pilot-machine interface and automated flight envelope protections.",
                "ICAO mandates enhanced 25-hour Cockpit Voice Recorder (CVR) duration on newly manufactured commercial jet transports."
              ],
              "diagnostic": {
                "title": "Session 3 Knowledge Check",
                "instructions": "Answer these 4 rapid spot-check questions:",
                "questions": [
                  {
                    "id": 1,
                    "q": "What is the difference between an 'accident' and an 'incident' according to ICAO Annex 13?",
                    "answer": "An accident involves serious injury, loss of life, or substantial structural damage affecting airworthiness. An incident affects or could affect flight safety, but without catastrophic damage or serious injury.",
                    "part": "Part 1"
                  },
                  {
                    "id": 2,
                    "q": "What are the two components of the aircraft 'black box', and what does each record?",
                    "answer": "The Cockpit Voice Recorder (CVR) records cockpit sounds, pilot communications, and warnings. The Flight Data Recorder (FDR) records flight parameters like altitude, airspeed, heading, control positions, and engine settings.",
                    "part": "Part 2"
                  },
                  {
                    "id": 3,
                    "q": "What is Controlled Flight Into Terrain (CFIT)?",
                    "answer": "CFIT occurs when an airworthy aircraft under the control of the flight crew is unintentionally flown into terrain, obstacles, or water without the crew realizing the impending impact.",
                    "part": "Part 3"
                  },
                  {
                    "id": 4,
                    "q": "Explain the 'Swiss Cheese' safety model in accident investigation.",
                    "answer": "Aviation accidents rarely result from a single failure; they occur when latent organizational weaknesses and active errors line up through holes in multiple protective defensive layers.",
                    "part": "Part 4"
                  }
                ]
              }
            },
            "investigationLexis": {
              "title": "Activity 2: Accident Investigation Terminology & Causal Chains",
              "summary": "Learn and deploy specialized safety vocabulary used by investigation authorities (BEA, NTSB, AAIB).",
              "modeBadges": [
                "Pairs",
                "Vocabulary Acquisition",
                "20 Mins"
              ],
              "instructions": [
                "Review the 5 core investigation concepts: Flight Data Recorder (FDR), Cockpit Voice Recorder (CVR), Root Cause vs. Contributing Factor, Human Factors & CRM, and Airworthiness Directives (AD).",
                "Pair up to explain how a minor technical glitch can cascade into a catastrophic event when multiple contributing factors align.",
                "Match each term to its real-world investigation document (preliminary report, FDR readout, final safety recommendation)."
              ],
              "deliverable": "Precise deployment of causal terminology in simulated incident descriptions.",
              "teacherNotes": "Check understanding of the distinction between 'root cause' (the underlying trigger without which the accident would not occur) and 'contributing factors' (environmental, fatigue, organizational conditions that aggravated the event).",
              "terms": [
                {
                  "term": "Flight Data Recorder (FDR)",
                  "role": "Records hundreds of digital flight parameters (airspeed, control deflections, engine parameters) for crash investigation.",
                  "part": "Part 1"
                },
                {
                  "term": "Cockpit Voice Recorder (CVR)",
                  "role": "Captures cockpit audio, pilot communications, and acoustic warnings on an endless recording loop.",
                  "part": "Part 2"
                },
                {
                  "term": "Root Cause vs. Contributing Factor",
                  "role": "Root cause is the core failure without which the event would not have occurred; contributing factors heighten risk or accelerate the chain.",
                  "part": "Part 3"
                },
                {
                  "term": "Human Factors & Crew Resource Management (CRM)",
                  "role": "Addressing human error, stress, cognitive overload, communication breakdown, and hierarchical authority gradient in the cockpit.",
                  "part": "Part 4"
                },
                {
                  "term": "Airworthiness Directive (AD)",
                  "role": "A legally binding safety regulation issued by aviation authorities (FAA, EASA) mandating structural or systems modifications.",
                  "part": "Part 5"
                }
              ]
            },
            "pastNarrativesClinic": {
              "title": "Activity 3: Language Focus: Narrative Past Tenses & Sequencers",
              "summary": "Combining Past Simple, Past Continuous, and Past Perfect to build clear chronological incident reports.",
              "modeBadges": [
                "Pairs / Individual",
                "Narrative Grammar",
                "20 Mins"
              ],
              "instructions": [
                "Examine the narrative timeline formula combining Past Continuous (background condition: 'was cruising at FL350'), Past Perfect (prior action: 'ice crystals had blocked the probes'), and Past Simple (consecutive events: 'the autopilot disconnected, the alarm sounded, and the crew pitched up').",
                "Identify the time sequencers used in professional accident reports: 'subsequently', 'concurrently', 'prior to impact', 'thereafter'.",
                "Reconstruct a 3-sentence chronological sequence of an in-flight engine failure using all three past tenses accurately."
              ],
              "deliverable": "Written and spoken chronological narrative accurately coordinating Past Simple, Past Continuous, and Past Perfect.",
              "teacherNotes": "Non-native speakers often overuse the past simple. Insist on the past perfect for actions completed before another past event: 'The aircraft crashed because the maintenance crew had forgotten to lock the cowl latch.'",
              "rules": [
                {
                  "tense": "Past Continuous (Background Action in Progress)",
                  "formula": "was/were + [verb-ing]",
                  "example": "The aircraft was cruising at FL350 in calm air when the airspeed indicators suddenly disagreed.",
                  "part": "Part 1"
                },
                {
                  "tense": "Past Perfect (Prior Action Completed Earlier)",
                  "formula": "had + [past participle]",
                  "example": "The crew had disconnected the autopilot because ice crystals had accumulated inside the pitot probes.",
                  "part": "Part 2"
                },
                {
                  "tense": "Past Simple (Sequential Events)",
                  "formula": "[past verb] + then / subsequently",
                  "example": "The captain reduced pitch, applied rudder, and subsequently regained visual contact with the runway.",
                  "part": "Part 3"
                }
              ]
            },
            "groupResearchSprint": {
              "title": "Activity 4: 15-Minute Group Research & Preparation Sprint",
              "summary": "Small groups (3-4 students) select one landmark accident case study. Within 15 minutes, prepare a 5-minute spoken briefing for classmates.",
              "modeBadges": [
                "Small Groups (3-4)",
                "Research Sprint",
                "15 Mins"
              ],
              "instructions": [
                "Form groups of 3-4 and select one of the 6 landmark accident case studies: Tenerife (1977), AF447 (2009), US Airways 1549 (2009), BA038 (2008), Aloha 243 (1988), or Boeing 737 MAX (2018-2019).",
                "In a 15-minute timed sprint, extract the 4 mandatory briefing pillars: (1) Aircraft type & context, (2) Chronology of events, (3) Technical & human root causes, (4) Permanent safety upgrades.",
                "Assign speaking roles so that each group member presents one specific pillar without reading directly from notes."
              ],
              "deliverable": "Structured 4-part presentation outline ready for spoken delivery within the 15-minute timebox.",
              "teacherNotes": "Act as a timekeeper. Do not allow groups to spend 10 minutes choosing a topic; assign immediately if needed. Check that notes contain only bullet prompts, key acronyms, and flight numbers.",
              "caseStudies": [
                {
                  "id": 1,
                  "title": "Tenerife Airport Disaster (1977)",
                  "aircraft": "Two Boeing 747s (KLM Flight 4805 & Pan Am Flight 1736)",
                  "context": "Dense fog on the runway at Los Rodeos Airport. Non-standard radio phraseology ('at takeoff') and authority gradient led KLM to begin takeoff while Pan Am was still back-taxiing on the runway.",
                  "safetyOutcome": "Complete overhaul of international ATC phraseology; birth of Crew Resource Management (CRM); mandatory readbacks of all runway clearances.",
                  "part": "Part 1"
                },
                {
                  "id": 2,
                  "title": "Air France Flight 447 (2009)",
                  "aircraft": "Airbus A330-200",
                  "context": "En route from Rio to Paris across the ITCZ. Supercooled water ice crystals blocked all three pitot tubes, causing autopilot disconnect and unreliable airspeed. Crew pitched up, entering an unrecognized aerodynamic stall.",
                  "safetyOutcome": "Redesigned Thales pitot probes; mandatory high-altitude stall recovery training; enhanced angle of attack awareness protocols.",
                  "part": "Part 2"
                },
                {
                  "id": 3,
                  "title": "US Airways Flight 1549 'Miracle on the Hudson' (2009)",
                  "aircraft": "Airbus A320-200",
                  "context": "Shortly after departure from LaGuardia at 2,800 ft, aircraft strikes a flock of Canada geese, causing complete dual engine failure. Pilots assess landing options and execute successful ditching in Hudson River.",
                  "safetyOutcome": "Wildlife management programs at airports; revised dual engine failure checklists; improved pilot water survival training.",
                  "part": "Part 3"
                },
                {
                  "id": 4,
                  "title": "British Airways Flight 38 (2008)",
                  "aircraft": "Boeing 777-200ER",
                  "context": "On short final into London Heathrow after transpolar flight from Beijing. Uncommanded dual engine thrust rollback at 700 ft due to ice crystals clogging fuel-oil heat exchangers (FOHE).",
                  "safetyOutcome": "Redesigned Rolls-Royce Trent 800 fuel-oil heat exchangers preventing internal ice accretion; updated cold weather fuel management procedures.",
                  "part": "Part 4"
                },
                {
                  "id": 5,
                  "title": "Aloha Airlines Flight 243 (1988)",
                  "aircraft": "Boeing 737-200",
                  "context": "High-cycle inter-island flight in Hawaii at FL240. Severe multi-site fatigue cracking and corrosion caused an explosive decompression, tearing off 5.5 meters of upper cabin fuselage.",
                  "safetyOutcome": "Mandatory aging aircraft inspection programs; strict lap-joint fatigue crack testing; revised cyclic pressurization inspection intervals.",
                  "part": "Part 5"
                },
                {
                  "id": 6,
                  "title": "Boeing 737 MAX Accidents (Lion Air 610 / Ethiopian 302, 2018-2019)",
                  "aircraft": "Boeing 737 MAX 8",
                  "context": "Single angle-of-attack (AoA) sensor failure triggered repeated, uncommanded MCAS nose-down trim activation that overwhelmed flight crews unfamiliar with the system.",
                  "safetyOutcome": "Complete MCAS redesign requiring dual AoA sensor agreement; uncommanded trim override limits; mandatory simulator training for all MAX pilots.",
                  "part": "Part 6"
                }
              ]
            },
            "presentationsDebrief": {
              "title": "Activity 5: Spoken Group Presentations & Class Debrief",
              "summary": "Each group presents their 5-minute accident analysis using whiteboard or slide bullet points, followed by class Q&A.",
              "modeBadges": [
                "Small Groups",
                "Spoken Presentation",
                "45 Mins"
              ],
              "instructions": [
                "Deliver your 5-minute accident briefing to the class, using the whiteboard or bullet slides to support your narrative.",
                "Ensure talking time is distributed equally among all team members. Strictly no reading from pre-written essays!",
                "After each presentation, the audience formulates at least two technical questions regarding the investigation findings or regulatory follow-up.",
                "Summarize how the accident contributed to the modern aviation safety ecosystem."
              ],
              "deliverable": "5-minute spoken briefing delivered without word-for-word notes and active engagement in technical peer Q&A.",
              "teacherNotes": "Enforce equal speaking time strictly. If one student dominates, prompt the other team members: 'Could the second speaker explain the human factors component?' Assess pronunciation of past tense -ed endings (e.g., disconnected, pitched, descended).",
              "presentationGuidelines": [
                "Structure: (1) Aircraft type & context, (2) Chronology of events, (3) Root causes, (4) Permanent safety fixes.",
                "Speaking rules: Share talking time equally among all group members. Strictly no reading word-for-word from notes!",
                "Audience task: Classmates formulate one technical follow-up question regarding the investigation findings."
              ]
            },
            "closingReview": {
              "title": "Activity 6: Vocabulary Review & Formative Evaluation 2 Prep",
              "summary": "Review the 18 accident investigation terms and review expectations for Session 5 Formative Evaluation 2.",
              "modeBadges": [
                "Plenary",
                "FE2 Preparation",
                "10 Mins"
              ],
              "instructions": [
                "Review the 18 accident and safety terms in the Revision tab flashcards.",
                "Note the expectations for Session 5 Formative Evaluation 2: 10-12 minute paired presentation of an Aircraft or Airline Profile, followed by teacher Q&A.",
                "Verify your presentation partner, topic selection, and slide preparation plan."
              ],
              "deliverable": "Confirmed FE2 preparation roadmap and mastery of the 18 accident investigation vocabulary items.",
              "teacherNotes": "Remind students that FE2 in Session 5 is formative, providing detailed formative feedback on pronunciation, technical vocabulary, and spontaneous Q&A defense.",
              "checkpoints": [
                "Mastered 18 accident investigation & safety terms",
                "Coordinated past simple, continuous, and perfect in chronology",
                "Confirmed FE2 partner, topic, and presentation structure"
              ],
              "fe2Preview": "In Session 5, you and your partner will present an Aircraft or Airline Profile for 10-12 minutes, followed by teacher Q&A, covering technical specs, operational metrics, historical milestones, and safety records."
            }
          },
          "revision": {
            "title": "Session 4 Revision - Significant Aviation Accidents & Aircraft Types",
            "summary": "Master the 18 key vocabulary terms for Aviation Accidents & Safety to analyze investigation methodologies, causal factors, and safety upgrades.",
            "terms": [
              {
                "num": "01",
                "term": "Accident",
                "definition": "An occurrence associated with the operation of an aircraft causing serious injury, death, or major structural failure.",
                "part": "Part 1"
              },
              {
                "num": "02",
                "term": "Incident",
                "definition": "An occurrence, other than an accident, associated with aircraft operation that affects or could affect the safety of operation.",
                "part": "Part 2"
              },
              {
                "num": "03",
                "term": "Flight Data Recorder (FDR)",
                "definition": "A flight recorder device that records operating parameters (altitude, airspeed, heading, control positions) to reconstruct accidents.",
                "part": "Part 3"
              },
              {
                "num": "04",
                "term": "Cockpit Voice Recorder (CVR)",
                "definition": "A flight recorder device that records audio inside the cockpit, including pilot voices, radio communications, and alarms.",
                "part": "Part 4"
              },
              {
                "num": "05",
                "term": "Investigation Bureau",
                "definition": "An independent national safety authority (e.g. BEA in France, NTSB in the US) tasked with determining accident causes.",
                "part": "Part 5"
              },
              {
                "num": "06",
                "term": "Root Cause",
                "definition": "The fundamental underlying failure or condition that directly initiated the sequence resulting in the accident.",
                "part": "Part 6"
              },
              {
                "num": "07",
                "term": "Contributing Factor",
                "definition": "An environmental, mechanical, or human factor that increased the likelihood or severity of an accident.",
                "part": "Part 7"
              },
              {
                "num": "08",
                "term": "Metal Fatigue",
                "definition": "Progressive structural damage and cracking that occurs when metal airframe components are subjected to repeated cyclic stress.",
                "part": "Part 8"
              },
              {
                "num": "09",
                "term": "Decompression",
                "definition": "The loss of internal cabin pressure in an aircraft due to structural failure, door seal rupture, or system malfunction.",
                "part": "Part 9"
              },
              {
                "num": "10",
                "term": "Engine Failure",
                "definition": "The unexpected shutdown, flameout, or mechanical destruction of an aircraft engine during operation.",
                "part": "Part 10"
              },
              {
                "num": "11",
                "term": "Bird Strike",
                "definition": "A collision between an airborne animal (bird or bat) and an aircraft in flight or during takeoff/landing.",
                "part": "Part 11"
              },
              {
                "num": "12",
                "term": "Icing",
                "definition": "The accumulation of atmospheric ice on wings, control surfaces, or pitot probes, severely degrading aerodynamic performance.",
                "part": "Part 12"
              },
              {
                "num": "13",
                "term": "Controlled Flight Into Terrain (CFIT)",
                "definition": "An accident in which an airworthy aircraft under crew control is inadvertently flown into ground, water, or obstacles.",
                "part": "Part 13"
              },
              {
                "num": "14",
                "term": "Loss of Control In-Flight (LOC-I)",
                "definition": "A severe deviation from the intended flight path caused by aerodynamic stall, spatial disorientation, or systems failure.",
                "part": "Part 14"
              },
              {
                "num": "15",
                "term": "Human Factors",
                "definition": "The study of human capabilities, cognitive limitations, communication, and ergonomics in aviation operations.",
                "part": "Part 15"
              },
              {
                "num": "16",
                "term": "Situational Awareness",
                "definition": "An accurate mental perception of the aircraft position, flight condition, environmental threats, and systems status.",
                "part": "Part 16"
              },
              {
                "num": "17",
                "term": "Safety Recommendation",
                "definition": "A formal proposal by an accident investigation board recommending mandatory regulatory, operational, or design changes.",
                "part": "Part 17"
              },
              {
                "num": "18",
                "term": "Airworthiness Directive (AD)",
                "definition": "A legally enforceable regulation issued by a civil aviation authority mandating inspections or modifications to resolve an unsafe condition.",
                "part": "Part 18"
              }
            ]
          },
          "materials": {
            "videos": [
              {
                "title": "Video 1: Black Box, FDR & CVR Explained by Captain Joe",
                "watchUrl": "https://www.youtube.com/watch?v=lPiWlBG16Wo",
                "tag": "Flight Recorders",
                "videoId": "lPiWlBG16Wo",
                "embedUrl": "https://www.youtube-nocookie.com/embed/lPiWlBG16Wo",
                "caption": "Focus: Understand how underwater locator beacons, Flight Data Recorders, and Cockpit Voice Recorders withstand impacts to preserve telemetry.",
                "part": "Part 1"
              },
              {
                "title": "Video 2: NTSB Animation Flight 1549 Hudson River Landing US Airways",
                "watchUrl": "https://www.youtube.com/watch?v=pWpSAfF6elI",
                "tag": "Accident Reconstruction",
                "videoId": "pWpSAfF6elI",
                "embedUrl": "https://www.youtube-nocookie.com/embed/pWpSAfF6elI",
                "caption": "Focus: Analyze the official NTSB synchronized FDR data, ATC radar track, and radio transcripts during the dual-engine goose ingestion ditching.",
                "part": "Part 2"
              },
              {
                "title": "Video 3: Boeing 737 MAX and Swiss Cheese: Systemic Accident Causation",
                "watchUrl": "https://www.youtube.com/watch?v=ol0L9quUq_Y",
                "tag": "Human Factors",
                "videoId": "ol0L9quUq_Y",
                "embedUrl": "https://www.youtube-nocookie.com/embed/ol0L9quUq_Y",
                "caption": "Focus: Explore how latent engineering vulnerabilities, regulatory delegation, and flight crew alerting lined up in the Swiss Cheese model.",
                "part": "Part 3"
              }
            ],
            "articles": [
              {
                "topic": "Aviation Safety Evolution",
                "sourceTag": "Flight Safety Foundation",
                "heading": "From Tragedy to Technology: How Historical Accidents Made Modern Flying the Safest Transit Mode",
                "snippet": "An examination of how Crew Resource Management (CRM), TCAS collision avoidance, and GPWS terrain warnings originated from accident investigations.",
                "url": "https://flightsafety.org",
                "readTime": "Estimated read: 4-5 mins",
                "part": "Part 1"
              },
              {
                "topic": "Accident Investigation",
                "sourceTag": "BEA France",
                "heading": "The Role of Independent Technical Investigation in Preventing Future Accidents",
                "snippet": "How aviation accident investigators determine facts without seeking blame or liability, focusing strictly on permanent safety recommendations.",
                "url": "https://www.skybrary.aero/organisations/bureau-denquetes-et-danalyses-pour-la-securite-de-laviation-civile-bea",
                "readTime": "Estimated read: 5-6 mins",
                "part": "Part 2"
              }
            ],
            "resources": [
              {
                "url": "https://www.skybrary.aero/organisations/bureau-denquetes-et-danalyses-pour-la-securite-de-laviation-civile-bea",
                "tag": "01 • Official Reports",
                "name": "BEA (Bureau d'Enquêtes et d'Analyses)",
                "desc": "French civil aviation safety authority publishing authoritative final accident investigation reports.",
                "part": "Part 1"
              },
              {
                "url": "https://www.ntsb.gov/investigations/accidentreports/pages/aviation.aspx",
                "tag": "02 • Investigation Database",
                "name": "NTSB Aviation Accident Investigation Database",
                "desc": "US National Transportation Safety Board database with factual dockets and probable cause findings.",
                "part": "Part 2"
              },
              {
                "url": "https://skybrary.aero/articles/icao-annex-13",
                "tag": "03 • International Standards",
                "name": "ICAO Annex 13: Aircraft Accident Investigation",
                "desc": "Standardized international treaty protocols governing investigator rights and report transparency.",
                "part": "Part 3"
              },
              {
                "url": "https://skybrary.aero/articles/accident-investigation",
                "tag": "04 • Safety Knowledgebase",
                "name": "Aviation Safety Network (ASN) Database",
                "desc": "Global historical flight occurrence archive tracking hull losses, airframe types, and fatalities.",
                "part": "Part 4"
              },
              {
                "url": "https://www.skybrary.aero/articles/accident-and-incident-investigation",
                "tag": "05 • Safety Research",
                "name": "Skybrary: Aviation Accident Investigation Toolkit",
                "desc": "In-depth tutorials on black box data extraction, metallurgical analysis, and human factors.",
                "part": "Part 5"
              },
              {
                "url": "https://www.eurocontrol.int",
                "tag": "06 • European Safety",
                "name": "EUROCONTROL Safety Improvement Initiatives",
                "desc": "European air navigation safety briefings on runway incursions, level busts, and wake turbulence.",
                "part": "Part 6"
              }
            ],
            "grammar": {
              "title": "Past Narrative Tenses & Time Linkers in Accident Chronologies",
              "badge": "Flight Recorders",
              "patternTitle": "Accident Investigation Formula",
              "formula": "While + Past Continuous, Past Simple || Subject + had + Past Participle (Past Perfect)",
              "rulesTitle": "Core Communicative Guidelines",
              "rules": [
                "<strong style=\"color: #1e293b;\">1. Past Continuous for Background Conditions:</strong> Sets the atmospheric and operational scene (<em>'While the flight was cruising in severe icing conditions at FL350, the pitot probes iced over'</em>).",
                "<strong style=\"color: #1e293b;\">2. Past Simple for Sequential Chain of Events:</strong> Recounts the chronological trigger events (<em>'The autopilot disconnected, the master warning sounded, and the captain initiated recovery'</em>).",
                "<strong style=\"color: #1e293b;\">3. Past Perfect for Pre-Existing Latent Conditions:</strong> Identifies maintenance or regulatory oversights prior to departure (<em>'Investigators revealed that technicians had installed an incorrect adhesive during an overhaul six months earlier'</em>).",
                "<strong style=\"color: #1e293b;\">4. Cause-and-Effect Narrative Subordinators:</strong> Connects human factors to systemic outcomes (<em>'Because the flight crew had received insufficient simulator training on the new trim system, they failed to recognize the runaway trim'</em>)."
              ],
              "trap": "⚠️ Technical English & Spoken Structure Alert: When two actions happened in the past, the earlier event MUST use the Past Perfect ('had + verb3'), not the Past Simple (<em>'The crew realized that the controller had assigned them the wrong heading'</em>).",
              "examplesTitle": "Authentic Operational Examples",
              "examples": [
                "While the aircraft was descending on approach, the ground proximity warning system alerted the crew to rising terrain.",
                "The BEA safety board determined that sensor discrepancy had triggered inappropriate flight control law degradation."
              ]
            },
            "pageUrl": "session4/admat_aas2.html"
          }
        },
        "7": {
          "session": 7,
          "objectives": {
            "title": "Session 7 Objectives - Significant Aviation Accidents & Aircraft Types",
            "summary": "By the end of this session, you will be able to analyze landmark aviation accidents and the aircraft types involved, use past narrative tenses and sequencing linkers, conduct a 15-minute quick-fire group research sprint, and deliver a collaborative 5-minute accident briefing to classmates.",
            "items": [
              {
                "num": 1,
                "title": "Examine Landmark Historical Aviation Accidents",
                "description": "Analyze major historical accidents (e.g., Tenerife 1977, BA 38, US Airways 1549, AF 447, Aloha 243, 737 MAX) and identify the specific aircraft types involved.",
                "part": "Part 1"
              },
              {
                "num": 2,
                "title": "Master Accident Investigation Vocabulary & Causal Analysis",
                "description": "Deploy technical terms including Flight Data Recorder (FDR), Cockpit Voice Recorder (CVR), root causes, human factors, and Swiss Cheese model.",
                "part": "Part 2"
              },
              {
                "num": 3,
                "title": "Deploy Past Narrative Tenses & Chronological Sequencers",
                "description": "Accurately combine past simple, past continuous, and past perfect tenses to describe flight incident sequences and timelines.",
                "part": "Part 3"
              },
              {
                "num": 4,
                "title": "Execute a 15-Minute Group Research & Preparation Sprint",
                "description": "Collaborate in small groups (3-4 students) within a strict 15-minute timeframe to extract technical causes, timelines, and safety outcomes.",
                "part": "Part 4"
              },
              {
                "num": 5,
                "title": "Deliver a 5-Minute Spoken Safety Briefing & Peer Q&A",
                "description": "Present the accident analysis collaboratively to classmates without reading word-for-word from notes, answering spontaneous questions.",
                "part": "Part 5"
              }
            ]
          },
          "lessonPlan": {
            "title": "Session 4 Lesson Plan (2 Hours)",
            "summary": "A 2-hour interactive workshop covering aviation safety news, crash investigation vocabulary, past tenses clinic, the group research sprint, 5-minute class accident presentations, and FE2 briefing.",
            "items": [
              {
                "title": "Part 1: Aviation News & Session 3 Fleet Spot-Check",
                "description": "Weekly aviation news review and rapid spot-check on commercial aircraft categories and airline operating models.",
                "part": "Part 1"
              },
              {
                "title": "Part 2: Accident Investigation Terminology",
                "description": "Key vocabulary of air crash investigation: CVR/FDR black boxes, BEA/NTSB roles, CFIT, mechanical failure vs. human factors.",
                "part": "Part 2"
              },
              {
                "title": "Part 3: Language Focus: Narrative Past Tenses & Sequencers",
                "description": "Grammar focus: past simple, past continuous, and past perfect for accident chronology (had leveled off when, was descending because).",
                "part": "Part 3"
              },
              {
                "title": "Part 4: 15-Minute Group Research & Preparation Sprint",
                "description": "Small teams (3-4 students) select an accident case study, extract the timeline, aircraft specifications, root causes, and safety fixes.",
                "part": "Part 4"
              },
              {
                "title": "Part 5: Spoken Group Presentations & Safety Debrief",
                "description": "Each team delivers a spoken presentation to the class using whiteboard / screen bullet supports, followed by peer Q&A.",
                "part": "Part 5"
              },
              {
                "title": "Part 6: Vocabulary Review, Pronunciation & FE2 Prep",
                "description": "Pronunciation drill (in-ves-ti-GA-tion, mal-func-tion, pre-ci-pi-ta-tion, fa-tigue) and guidelines for the Session 5 Formative Evaluation.",
                "part": "Part 6"
              }
            ]
          },
          "lessonContent": {
            "hero": {
              "title": "Significant Aviation Accidents & Aircraft Types",
              "subtitle": "Landmark Air Accidents, Technical Causal Analysis & The Evolution of Flight Safety",
              "image": "images/aas_m2card4.jpg",
              "level": "CEFR B2",
              "role": "Safety Investigator / Flight Safety Officer",
              "duration": "120 Minutes"
            },
            "openingSession": {
              "title": "Activity 1: Aviation News & Session 3 Spot-Check",
              "summary": "News review followed by quick vocabulary check on commercial fleets.",
              "modeBadges": [
                "Pairs",
                "News & Warm-Up",
                "10 Mins"
              ],
              "instructions": [
                "Read the 3 aviation safety news items (BEA annual report, NTSB automation symposium, ICAO 25-hour CVR mandate).",
                "Test your partner on the 4 core accident investigation questions: Accident vs. Incident (ICAO Annex 13), FDR vs. CVR capabilities, CFIT definition, and the Swiss Cheese safety model.",
                "Toggle each answer to verify definitions against official ICAO investigation terminology."
              ],
              "deliverable": "Concise verbal explanations of core safety concepts and accident classification criteria.",
              "teacherNotes": "Stress that aviation safety investigations exist solely to determine causes and prevent recurrence, NOT to apportion blame or legal liability (ICAO Annex 13 principle).",
              "newsPrompts": [
                "French accident bureau BEA issues annual safety synthesis highlighting stable commercial airline safety records in Europe.",
                "NTSB safety symposium examines pilot-machine interface and automated flight envelope protections.",
                "ICAO mandates enhanced 25-hour Cockpit Voice Recorder (CVR) duration on newly manufactured commercial jet transports."
              ],
              "diagnostic": {
                "title": "Session 3 Knowledge Check",
                "instructions": "Answer these 4 rapid spot-check questions:",
                "questions": [
                  {
                    "id": 1,
                    "q": "What is the difference between an 'accident' and an 'incident' according to ICAO Annex 13?",
                    "answer": "An accident involves serious injury, loss of life, or substantial structural damage affecting airworthiness. An incident affects or could affect flight safety, but without catastrophic damage or serious injury.",
                    "part": "Part 1"
                  },
                  {
                    "id": 2,
                    "q": "What are the two components of the aircraft 'black box', and what does each record?",
                    "answer": "The Cockpit Voice Recorder (CVR) records cockpit sounds, pilot communications, and warnings. The Flight Data Recorder (FDR) records flight parameters like altitude, airspeed, heading, control positions, and engine settings.",
                    "part": "Part 2"
                  },
                  {
                    "id": 3,
                    "q": "What is Controlled Flight Into Terrain (CFIT)?",
                    "answer": "CFIT occurs when an airworthy aircraft under the control of the flight crew is unintentionally flown into terrain, obstacles, or water without the crew realizing the impending impact.",
                    "part": "Part 3"
                  },
                  {
                    "id": 4,
                    "q": "Explain the 'Swiss Cheese' safety model in accident investigation.",
                    "answer": "Aviation accidents rarely result from a single failure; they occur when latent organizational weaknesses and active errors line up through holes in multiple protective defensive layers.",
                    "part": "Part 4"
                  }
                ]
              }
            },
            "investigationLexis": {
              "title": "Activity 2: Accident Investigation Terminology & Causal Chains",
              "summary": "Learn and deploy specialized safety vocabulary used by investigation authorities (BEA, NTSB, AAIB).",
              "modeBadges": [
                "Pairs",
                "Vocabulary Acquisition",
                "20 Mins"
              ],
              "instructions": [
                "Review the 5 core investigation concepts: Flight Data Recorder (FDR), Cockpit Voice Recorder (CVR), Root Cause vs. Contributing Factor, Human Factors & CRM, and Airworthiness Directives (AD).",
                "Pair up to explain how a minor technical glitch can cascade into a catastrophic event when multiple contributing factors align.",
                "Match each term to its real-world investigation document (preliminary report, FDR readout, final safety recommendation)."
              ],
              "deliverable": "Precise deployment of causal terminology in simulated incident descriptions.",
              "teacherNotes": "Check understanding of the distinction between 'root cause' (the underlying trigger without which the accident would not occur) and 'contributing factors' (environmental, fatigue, organizational conditions that aggravated the event).",
              "terms": [
                {
                  "term": "Flight Data Recorder (FDR)",
                  "role": "Records hundreds of digital flight parameters (airspeed, control deflections, engine parameters) for crash investigation.",
                  "part": "Part 1"
                },
                {
                  "term": "Cockpit Voice Recorder (CVR)",
                  "role": "Captures cockpit audio, pilot communications, and acoustic warnings on an endless recording loop.",
                  "part": "Part 2"
                },
                {
                  "term": "Root Cause vs. Contributing Factor",
                  "role": "Root cause is the core failure without which the event would not have occurred; contributing factors heighten risk or accelerate the chain.",
                  "part": "Part 3"
                },
                {
                  "term": "Human Factors & Crew Resource Management (CRM)",
                  "role": "Addressing human error, stress, cognitive overload, communication breakdown, and hierarchical authority gradient in the cockpit.",
                  "part": "Part 4"
                },
                {
                  "term": "Airworthiness Directive (AD)",
                  "role": "A legally binding safety regulation issued by aviation authorities (FAA, EASA) mandating structural or systems modifications.",
                  "part": "Part 5"
                }
              ]
            },
            "pastNarrativesClinic": {
              "title": "Activity 3: Language Focus: Narrative Past Tenses & Sequencers",
              "summary": "Combining Past Simple, Past Continuous, and Past Perfect to build clear chronological incident reports.",
              "modeBadges": [
                "Pairs / Individual",
                "Narrative Grammar",
                "20 Mins"
              ],
              "instructions": [
                "Examine the narrative timeline formula combining Past Continuous (background condition: 'was cruising at FL350'), Past Perfect (prior action: 'ice crystals had blocked the probes'), and Past Simple (consecutive events: 'the autopilot disconnected, the alarm sounded, and the crew pitched up').",
                "Identify the time sequencers used in professional accident reports: 'subsequently', 'concurrently', 'prior to impact', 'thereafter'.",
                "Reconstruct a 3-sentence chronological sequence of an in-flight engine failure using all three past tenses accurately."
              ],
              "deliverable": "Written and spoken chronological narrative accurately coordinating Past Simple, Past Continuous, and Past Perfect.",
              "teacherNotes": "Non-native speakers often overuse the past simple. Insist on the past perfect for actions completed before another past event: 'The aircraft crashed because the maintenance crew had forgotten to lock the cowl latch.'",
              "rules": [
                {
                  "tense": "Past Continuous (Background Action in Progress)",
                  "formula": "was/were + [verb-ing]",
                  "example": "The aircraft was cruising at FL350 in calm air when the airspeed indicators suddenly disagreed.",
                  "part": "Part 1"
                },
                {
                  "tense": "Past Perfect (Prior Action Completed Earlier)",
                  "formula": "had + [past participle]",
                  "example": "The crew had disconnected the autopilot because ice crystals had accumulated inside the pitot probes.",
                  "part": "Part 2"
                },
                {
                  "tense": "Past Simple (Sequential Events)",
                  "formula": "[past verb] + then / subsequently",
                  "example": "The captain reduced pitch, applied rudder, and subsequently regained visual contact with the runway.",
                  "part": "Part 3"
                }
              ]
            },
            "groupResearchSprint": {
              "title": "Activity 4: 15-Minute Group Research & Preparation Sprint",
              "summary": "Small groups (3-4 students) select one landmark accident case study. Within 15 minutes, prepare a 5-minute spoken briefing for classmates.",
              "modeBadges": [
                "Small Groups (3-4)",
                "Research Sprint",
                "15 Mins"
              ],
              "instructions": [
                "Form groups of 3-4 and select one of the 6 landmark accident case studies: Tenerife (1977), AF447 (2009), US Airways 1549 (2009), BA038 (2008), Aloha 243 (1988), or Boeing 737 MAX (2018-2019).",
                "In a 15-minute timed sprint, extract the 4 mandatory briefing pillars: (1) Aircraft type & context, (2) Chronology of events, (3) Technical & human root causes, (4) Permanent safety upgrades.",
                "Assign speaking roles so that each group member presents one specific pillar without reading directly from notes."
              ],
              "deliverable": "Structured 4-part presentation outline ready for spoken delivery within the 15-minute timebox.",
              "teacherNotes": "Act as a timekeeper. Do not allow groups to spend 10 minutes choosing a topic; assign immediately if needed. Check that notes contain only bullet prompts, key acronyms, and flight numbers.",
              "caseStudies": [
                {
                  "id": 1,
                  "title": "Tenerife Airport Disaster (1977)",
                  "aircraft": "Two Boeing 747s (KLM Flight 4805 & Pan Am Flight 1736)",
                  "context": "Dense fog on the runway at Los Rodeos Airport. Non-standard radio phraseology ('at takeoff') and authority gradient led KLM to begin takeoff while Pan Am was still back-taxiing on the runway.",
                  "safetyOutcome": "Complete overhaul of international ATC phraseology; birth of Crew Resource Management (CRM); mandatory readbacks of all runway clearances.",
                  "part": "Part 1"
                },
                {
                  "id": 2,
                  "title": "Air France Flight 447 (2009)",
                  "aircraft": "Airbus A330-200",
                  "context": "En route from Rio to Paris across the ITCZ. Supercooled water ice crystals blocked all three pitot tubes, causing autopilot disconnect and unreliable airspeed. Crew pitched up, entering an unrecognized aerodynamic stall.",
                  "safetyOutcome": "Redesigned Thales pitot probes; mandatory high-altitude stall recovery training; enhanced angle of attack awareness protocols.",
                  "part": "Part 2"
                },
                {
                  "id": 3,
                  "title": "US Airways Flight 1549 'Miracle on the Hudson' (2009)",
                  "aircraft": "Airbus A320-200",
                  "context": "Shortly after departure from LaGuardia at 2,800 ft, aircraft strikes a flock of Canada geese, causing complete dual engine failure. Pilots assess landing options and execute successful ditching in Hudson River.",
                  "safetyOutcome": "Wildlife management programs at airports; revised dual engine failure checklists; improved pilot water survival training.",
                  "part": "Part 3"
                },
                {
                  "id": 4,
                  "title": "British Airways Flight 38 (2008)",
                  "aircraft": "Boeing 777-200ER",
                  "context": "On short final into London Heathrow after transpolar flight from Beijing. Uncommanded dual engine thrust rollback at 700 ft due to ice crystals clogging fuel-oil heat exchangers (FOHE).",
                  "safetyOutcome": "Redesigned Rolls-Royce Trent 800 fuel-oil heat exchangers preventing internal ice accretion; updated cold weather fuel management procedures.",
                  "part": "Part 4"
                },
                {
                  "id": 5,
                  "title": "Aloha Airlines Flight 243 (1988)",
                  "aircraft": "Boeing 737-200",
                  "context": "High-cycle inter-island flight in Hawaii at FL240. Severe multi-site fatigue cracking and corrosion caused an explosive decompression, tearing off 5.5 meters of upper cabin fuselage.",
                  "safetyOutcome": "Mandatory aging aircraft inspection programs; strict lap-joint fatigue crack testing; revised cyclic pressurization inspection intervals.",
                  "part": "Part 5"
                },
                {
                  "id": 6,
                  "title": "Boeing 737 MAX Accidents (Lion Air 610 / Ethiopian 302, 2018-2019)",
                  "aircraft": "Boeing 737 MAX 8",
                  "context": "Single angle-of-attack (AoA) sensor failure triggered repeated, uncommanded MCAS nose-down trim activation that overwhelmed flight crews unfamiliar with the system.",
                  "safetyOutcome": "Complete MCAS redesign requiring dual AoA sensor agreement; uncommanded trim override limits; mandatory simulator training for all MAX pilots.",
                  "part": "Part 6"
                }
              ]
            },
            "presentationsDebrief": {
              "title": "Activity 5: Spoken Group Presentations & Class Debrief",
              "summary": "Each group presents their 5-minute accident analysis using whiteboard or slide bullet points, followed by class Q&A.",
              "modeBadges": [
                "Small Groups",
                "Spoken Presentation",
                "45 Mins"
              ],
              "instructions": [
                "Deliver your 5-minute accident briefing to the class, using the whiteboard or bullet slides to support your narrative.",
                "Ensure talking time is distributed equally among all team members. Strictly no reading from pre-written essays!",
                "After each presentation, the audience formulates at least two technical questions regarding the investigation findings or regulatory follow-up.",
                "Summarize how the accident contributed to the modern aviation safety ecosystem."
              ],
              "deliverable": "5-minute spoken briefing delivered without word-for-word notes and active engagement in technical peer Q&A.",
              "teacherNotes": "Enforce equal speaking time strictly. If one student dominates, prompt the other team members: 'Could the second speaker explain the human factors component?' Assess pronunciation of past tense -ed endings (e.g., disconnected, pitched, descended).",
              "presentationGuidelines": [
                "Structure: (1) Aircraft type & context, (2) Chronology of events, (3) Root causes, (4) Permanent safety fixes.",
                "Speaking rules: Share talking time equally among all group members. Strictly no reading word-for-word from notes!",
                "Audience task: Classmates formulate one technical follow-up question regarding the investigation findings."
              ]
            },
            "closingReview": {
              "title": "Activity 6: Vocabulary Review & Formative Evaluation 2 Prep",
              "summary": "Review the 18 accident investigation terms and review expectations for Session 5 Formative Evaluation 2.",
              "modeBadges": [
                "Plenary",
                "FE2 Preparation",
                "10 Mins"
              ],
              "instructions": [
                "Review the 18 accident and safety terms in the Revision tab flashcards.",
                "Note the expectations for Session 5 Formative Evaluation 2: 10-12 minute paired presentation of an Aircraft or Airline Profile, followed by teacher Q&A.",
                "Verify your presentation partner, topic selection, and slide preparation plan."
              ],
              "deliverable": "Confirmed FE2 preparation roadmap and mastery of the 18 accident investigation vocabulary items.",
              "teacherNotes": "Remind students that FE2 in Session 5 is formative, providing detailed formative feedback on pronunciation, technical vocabulary, and spontaneous Q&A defense.",
              "checkpoints": [
                "Mastered 18 accident investigation & safety terms",
                "Coordinated past simple, continuous, and perfect in chronology",
                "Confirmed FE2 partner, topic, and presentation structure"
              ],
              "fe2Preview": "In Session 5, you and your partner will present an Aircraft or Airline Profile for 10-12 minutes, followed by teacher Q&A, covering technical specs, operational metrics, historical milestones, and safety records."
            }
          },
          "revision": {
            "title": "Session 4 Revision - Significant Aviation Accidents & Aircraft Types",
            "summary": "Master the 18 key vocabulary terms for Aviation Accidents & Safety to analyze investigation methodologies, causal factors, and safety upgrades.",
            "terms": [
              {
                "num": "01",
                "term": "Accident",
                "definition": "An occurrence associated with the operation of an aircraft causing serious injury, death, or major structural failure.",
                "part": "Part 1"
              },
              {
                "num": "02",
                "term": "Incident",
                "definition": "An occurrence, other than an accident, associated with aircraft operation that affects or could affect the safety of operation.",
                "part": "Part 2"
              },
              {
                "num": "03",
                "term": "Flight Data Recorder (FDR)",
                "definition": "A flight recorder device that records operating parameters (altitude, airspeed, heading, control positions) to reconstruct accidents.",
                "part": "Part 3"
              },
              {
                "num": "04",
                "term": "Cockpit Voice Recorder (CVR)",
                "definition": "A flight recorder device that records audio inside the cockpit, including pilot voices, radio communications, and alarms.",
                "part": "Part 4"
              },
              {
                "num": "05",
                "term": "Investigation Bureau",
                "definition": "An independent national safety authority (e.g. BEA in France, NTSB in the US) tasked with determining accident causes.",
                "part": "Part 5"
              },
              {
                "num": "06",
                "term": "Root Cause",
                "definition": "The fundamental underlying failure or condition that directly initiated the sequence resulting in the accident.",
                "part": "Part 6"
              },
              {
                "num": "07",
                "term": "Contributing Factor",
                "definition": "An environmental, mechanical, or human factor that increased the likelihood or severity of an accident.",
                "part": "Part 7"
              },
              {
                "num": "08",
                "term": "Metal Fatigue",
                "definition": "Progressive structural damage and cracking that occurs when metal airframe components are subjected to repeated cyclic stress.",
                "part": "Part 8"
              },
              {
                "num": "09",
                "term": "Decompression",
                "definition": "The loss of internal cabin pressure in an aircraft due to structural failure, door seal rupture, or system malfunction.",
                "part": "Part 9"
              },
              {
                "num": "10",
                "term": "Engine Failure",
                "definition": "The unexpected shutdown, flameout, or mechanical destruction of an aircraft engine during operation.",
                "part": "Part 10"
              },
              {
                "num": "11",
                "term": "Bird Strike",
                "definition": "A collision between an airborne animal (bird or bat) and an aircraft in flight or during takeoff/landing.",
                "part": "Part 11"
              },
              {
                "num": "12",
                "term": "Icing",
                "definition": "The accumulation of atmospheric ice on wings, control surfaces, or pitot probes, severely degrading aerodynamic performance.",
                "part": "Part 12"
              },
              {
                "num": "13",
                "term": "Controlled Flight Into Terrain (CFIT)",
                "definition": "An accident in which an airworthy aircraft under crew control is inadvertently flown into ground, water, or obstacles.",
                "part": "Part 13"
              },
              {
                "num": "14",
                "term": "Loss of Control In-Flight (LOC-I)",
                "definition": "A severe deviation from the intended flight path caused by aerodynamic stall, spatial disorientation, or systems failure.",
                "part": "Part 14"
              },
              {
                "num": "15",
                "term": "Human Factors",
                "definition": "The study of human capabilities, cognitive limitations, communication, and ergonomics in aviation operations.",
                "part": "Part 15"
              },
              {
                "num": "16",
                "term": "Situational Awareness",
                "definition": "An accurate mental perception of the aircraft position, flight condition, environmental threats, and systems status.",
                "part": "Part 16"
              },
              {
                "num": "17",
                "term": "Safety Recommendation",
                "definition": "A formal proposal by an accident investigation board recommending mandatory regulatory, operational, or design changes.",
                "part": "Part 17"
              },
              {
                "num": "18",
                "term": "Airworthiness Directive (AD)",
                "definition": "A legally enforceable regulation issued by a civil aviation authority mandating inspections or modifications to resolve an unsafe condition.",
                "part": "Part 18"
              }
            ]
          },
          "materials": {
            "videos": [
              {
                "title": "Video 1: Black Box, FDR & CVR Explained by Captain Joe",
                "watchUrl": "https://www.youtube.com/watch?v=lPiWlBG16Wo",
                "tag": "Flight Recorders",
                "videoId": "lPiWlBG16Wo",
                "embedUrl": "https://www.youtube-nocookie.com/embed/lPiWlBG16Wo",
                "caption": "Focus: Understand how underwater locator beacons, Flight Data Recorders, and Cockpit Voice Recorders withstand impacts to preserve telemetry.",
                "part": "Part 1"
              },
              {
                "title": "Video 2: NTSB Animation Flight 1549 Hudson River Landing US Airways",
                "watchUrl": "https://www.youtube.com/watch?v=pWpSAfF6elI",
                "tag": "Accident Reconstruction",
                "videoId": "pWpSAfF6elI",
                "embedUrl": "https://www.youtube-nocookie.com/embed/pWpSAfF6elI",
                "caption": "Focus: Analyze the official NTSB synchronized FDR data, ATC radar track, and radio transcripts during the dual-engine goose ingestion ditching.",
                "part": "Part 2"
              },
              {
                "title": "Video 3: Boeing 737 MAX and Swiss Cheese: Systemic Accident Causation",
                "watchUrl": "https://www.youtube.com/watch?v=ol0L9quUq_Y",
                "tag": "Human Factors",
                "videoId": "ol0L9quUq_Y",
                "embedUrl": "https://www.youtube-nocookie.com/embed/ol0L9quUq_Y",
                "caption": "Focus: Explore how latent engineering vulnerabilities, regulatory delegation, and flight crew alerting lined up in the Swiss Cheese model.",
                "part": "Part 3"
              }
            ],
            "articles": [
              {
                "topic": "Aviation Safety Evolution",
                "sourceTag": "Flight Safety Foundation",
                "heading": "From Tragedy to Technology: How Historical Accidents Made Modern Flying the Safest Transit Mode",
                "snippet": "An examination of how Crew Resource Management (CRM), TCAS collision avoidance, and GPWS terrain warnings originated from accident investigations.",
                "url": "https://flightsafety.org",
                "readTime": "Estimated read: 4-5 mins",
                "part": "Part 1"
              },
              {
                "topic": "Accident Investigation",
                "sourceTag": "BEA France",
                "heading": "The Role of Independent Technical Investigation in Preventing Future Accidents",
                "snippet": "How aviation accident investigators determine facts without seeking blame or liability, focusing strictly on permanent safety recommendations.",
                "url": "https://www.skybrary.aero/organisations/bureau-denquetes-et-danalyses-pour-la-securite-de-laviation-civile-bea",
                "readTime": "Estimated read: 5-6 mins",
                "part": "Part 2"
              }
            ],
            "resources": [
              {
                "url": "https://www.skybrary.aero/organisations/bureau-denquetes-et-danalyses-pour-la-securite-de-laviation-civile-bea",
                "tag": "01 • Official Reports",
                "name": "BEA (Bureau d'Enquêtes et d'Analyses)",
                "desc": "French civil aviation safety authority publishing authoritative final accident investigation reports.",
                "part": "Part 1"
              },
              {
                "url": "https://www.ntsb.gov/investigations/accidentreports/pages/aviation.aspx",
                "tag": "02 • Investigation Database",
                "name": "NTSB Aviation Accident Investigation Database",
                "desc": "US National Transportation Safety Board database with factual dockets and probable cause findings.",
                "part": "Part 2"
              },
              {
                "url": "https://skybrary.aero/articles/icao-annex-13",
                "tag": "03 • International Standards",
                "name": "ICAO Annex 13: Aircraft Accident Investigation",
                "desc": "Standardized international treaty protocols governing investigator rights and report transparency.",
                "part": "Part 3"
              },
              {
                "url": "https://skybrary.aero/articles/accident-investigation",
                "tag": "04 • Safety Knowledgebase",
                "name": "Aviation Safety Network (ASN) Database",
                "desc": "Global historical flight occurrence archive tracking hull losses, airframe types, and fatalities.",
                "part": "Part 4"
              },
              {
                "url": "https://www.skybrary.aero/articles/accident-and-incident-investigation",
                "tag": "05 • Safety Research",
                "name": "Skybrary: Aviation Accident Investigation Toolkit",
                "desc": "In-depth tutorials on black box data extraction, metallurgical analysis, and human factors.",
                "part": "Part 5"
              },
              {
                "url": "https://www.eurocontrol.int",
                "tag": "06 • European Safety",
                "name": "EUROCONTROL Safety Improvement Initiatives",
                "desc": "European air navigation safety briefings on runway incursions, level busts, and wake turbulence.",
                "part": "Part 6"
              }
            ],
            "grammar": {
              "title": "Past Narrative Tenses & Time Linkers in Accident Chronologies",
              "badge": "Flight Recorders",
              "patternTitle": "Accident Investigation Formula",
              "formula": "While + Past Continuous, Past Simple || Subject + had + Past Participle (Past Perfect)",
              "rulesTitle": "Core Communicative Guidelines",
              "rules": [
                "<strong style=\"color: #1e293b;\">1. Past Continuous for Background Conditions:</strong> Sets the atmospheric and operational scene (<em>'While the flight was cruising in severe icing conditions at FL350, the pitot probes iced over'</em>).",
                "<strong style=\"color: #1e293b;\">2. Past Simple for Sequential Chain of Events:</strong> Recounts the chronological trigger events (<em>'The autopilot disconnected, the master warning sounded, and the captain initiated recovery'</em>).",
                "<strong style=\"color: #1e293b;\">3. Past Perfect for Pre-Existing Latent Conditions:</strong> Identifies maintenance or regulatory oversights prior to departure (<em>'Investigators revealed that technicians had installed an incorrect adhesive during an overhaul six months earlier'</em>).",
                "<strong style=\"color: #1e293b;\">4. Cause-and-Effect Narrative Subordinators:</strong> Connects human factors to systemic outcomes (<em>'Because the flight crew had received insufficient simulator training on the new trim system, they failed to recognize the runaway trim'</em>)."
              ],
              "trap": "⚠️ Technical English & Spoken Structure Alert: When two actions happened in the past, the earlier event MUST use the Past Perfect ('had + verb3'), not the Past Simple (<em>'The crew realized that the controller had assigned them the wrong heading'</em>).",
              "examplesTitle": "Authentic Operational Examples",
              "examples": [
                "While the aircraft was descending on approach, the ground proximity warning system alerted the crew to rising terrain.",
                "The BEA safety board determined that sensor discrepancy had triggered inappropriate flight control law degradation."
              ]
            },
            "pageUrl": "session4/admat_aas2.html"
          }
        }
      }
    }
  }
};
  data["1"] = data.aas["1"];
  data["2"] = data.aas["2"];
  return data;
;
});
