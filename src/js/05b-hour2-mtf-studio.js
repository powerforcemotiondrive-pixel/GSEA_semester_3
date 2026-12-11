// Shared Hour 2 MTF Speaking Studio (Available across Sessions 1-6)
(function () {
  window.HOUR2_MTF_STUDIO_DATA = {
    pictures: {
      sets: [
        {
          id: 'ramp',
          label: 'Set A: Ramp & Ground Inspection',
          photos: [
            {
              title: 'Airside FOD Walkaround & Apron Check',
              image: 'images/s3_s4_ramp_fod_inspection.jpg',
              prompts: [
                'Describe the scene: where are the personnel, vehicles, and aircraft stands positioned?',
                'Spot the hazard: what FOD or surface risks could affect taxiing aircraft?',
                'Operational action: what should the ground inspector report to the apron manager?'
              ],
              phrases: ['In the foreground...', 'To the left of the stand...', 'FOD / loose debris', 'Safety clearance line']
            },
            {
              title: 'Apron Fuel Spill & Containment Response',
              image: 'images/s3_s4_ramp_fuel_spill.jpg',
              prompts: [
                'Describe the scene: what equipment and emergency signs can you see on the apron?',
                'Explain the cause and risk: why must refuelling stop and vehicles stay clear?',
                'Operational action: what immediate steps protect passengers, crew, and drains?'
              ],
              phrases: ['Beneath the wing...', 'Hazardous liquid / fuel sheen', 'Cordoned off', 'Firefighting standby']
            },
            {
              title: 'Ground Support Equipment (GSE) Congestion',
              image: 'images/s3_s4_ramp_gse_congestion.jpg',
              prompts: [
                'Describe the layout: how are tugs, loaders, and stairs parked around the aircraft?',
                'Identify the risk: which vehicles are blocking emergency exit routes or wingtip clearance?',
                'Operational action: how should the ramp coordinator reorganize the stand?'
              ],
              phrases: ['Crowded around the fuselage...', 'Equipment staging box', 'Wingtip clearance', 'Blocked access lane']
            }
          ]
        },
        {
          id: 'incidents',
          label: 'Set B: Aviation Incidents',
          photos: [
            {
              title: 'Engine Cowling Ground Strike',
              image: 'images/s3_s5_engine_cowling_strike.jpg',
              prompts: [
                'Describe the visible damage on the engine cowling and surrounding ramp area.',
                'Deduce the likely cause: what type of vehicle contact or marshalling error occurred?',
                'Operational action: can this aircraft depart, and who must be notified?'
              ],
              phrases: ['Dented / punctured cowling', 'Impact marks at...', 'Must be grounded', 'Mandatory occurrence report']
            },
            {
              title: 'Pushback Towbar Shear Pin Failure',
              image: 'images/s3_s5_ramp_pushback_shear.jpg',
              prompts: [
                'Describe the position of the nose gear, towbar, and pushback tug.',
                'Explain what went wrong: why do shear pins break during pushback?',
                'Operational action: how do the tug driver and flight crew secure the aircraft?'
              ],
              phrases: ['Nose landing gear', 'Disconnected towbar', 'Parking brake set', 'Clear the taxiway']
            },
            {
              title: 'Runway Excursion onto Grass Verge',
              image: 'images/s3_s5_runway_excursion_turf.jpg',
              prompts: [
                'Describe where the aircraft came to rest relative to the runway edge lights.',
                'Discuss possible factors: braking action, crosswind, or directional control.',
                'Operational action: what happens to runway availability and NOTAM status?'
              ],
              phrases: ['Veered off the paved surface', 'Main gear bogged in turf', 'Runway closed via NOTAM', 'Emergency evacuation']
            }
          ]
        },
        {
          id: 'remediation',
          label: 'Set C: Airfield Remediation',
          photos: [
            {
              title: 'Apron FOD Barrier Installation',
              image: 'images/s3_s6_fod_barrier_installation.jpg',
              prompts: [
                'Describe the works taking place and the protective barriers being installed.',
                'Explain why this barrier prevents wind-blown debris from reaching active taxiways.',
                'Operational action: how must works vehicles coordinate with ATC?'
              ],
              phrases: ['Perimeter netting / barrier', 'Active movement area', 'Marked work zone', 'Two-way radio contact']
            },
            {
              title: 'Fuel Containment Dyke Remediation',
              image: 'images/s3_s6_fuel_dyke_remediation.jpg',
              prompts: [
                'Describe the drainage and containment structures visible around the fuel bay.',
                'Explain how this repair prevents groundwater contamination during a leak.',
                'Operational action: what inspection checks verify the fix is compliant?'
              ],
              phrases: ['Bunded containment wall', 'Oil-water separator', 'Environmental compliance', 'Follow-up audit']
            },
            {
              title: 'Runway Rubber Removal Works',
              image: 'images/s3_s6_runway_rubber_removal.jpg',
              prompts: [
                'Describe the vehicle and surface difference on the touchdown zone.',
                'Explain why rubber build-up reduces runway friction in wet weather.',
                'Operational action: what friction tests and NOTAMs are needed before reopening?'
              ],
              phrases: ['Touchdown zone markings', 'High-pressure water blasting', 'Braking action / Mu-meter', 'Surface inspection']
            }
          ]
        }
      ],
      games: [
        {
          title: 'Spot the Hazard Sprint (60s)',
          mode: 'Pairs • 60 Seconds',
          rules: 'Partner A looks at one photo for 60 seconds and names as many safety hazards, equipment items, and spatial positions as possible without pausing. Partner B tallies clear operational terms.'
        },
        {
          title: 'Back-to-Back Describe & Draw',
          mode: 'Pairs • No Screen Peeking',
          rules: 'Partner A describes a photo using clear spatial phrases ("top left", "behind the nose gear", "parallel to the line") while Partner B sketches a quick layout on scrap paper, then compare.'
        },
        {
          title: 'Aviation Taboo (5 Forbidden Words)',
          mode: 'Pairs • Plain-English Challenge',
          rules: 'Describe the photo without saying 5 obvious words: "plane", "wing", "wheel", "ground", or "danger". Forces accurate aviation vocabulary (fuselage, cowling, landing gear, apron, FOD hazard).'
        }
      ]
    },
    news: {
      articles: [
        {
          id: 'lvp-incursion',
          tag: 'AERODROME SAFETY',
          title: 'Low-Visibility Taxiway Alerts Cut Runway Incursions at European Hubs',
          source: 'European Aviation Safety Digest • 155 words',
          text: 'Several major European airports have upgraded their surface movement radar and stop-bar lighting after a winter rise in low-visibility taxiway errors. During fog operations, when visibility drops below 550 metres, pilots and maintenance drivers rely heavily on clear stop-bar lights and precise tower clearances rather than visual landmarks. Recent safety reviews showed that most minor incursions happened when service vehicles crossed hold lines while controllers were busy managing departing traffic. Under updated procedures, red stop-bar lights remain illuminated even after a verbal clearance is suspected, and drivers must read back exact holding point designators before moving. Early figures from three regional hubs show a 40 percent drop in runway holding-point breaches over six months. Airfield safety teams say regular joint briefings between tower controllers and ground drivers made the biggest difference.',
          summaryChecklist: [
            'What happened: Airports upgraded stop-bar lights and radar after winter LVP errors.',
            'Key problem: Ground drivers and crews crossed hold lines during busy fog operations.',
            'Result/Action: Mandatory read-backs + joint tower/driver briefings cut breaches by 40%.'
          ],
          qaPrompts: [
            'Why are visual landmarks unreliable below 550 metres visibility?',
            'What must a vehicle driver do before crossing a lit stop-bar?',
            'Why did joint briefings between tower and drivers help?'
          ],
          vocab: [
            { term: 'Surface movement radar', def: 'Ground radar tracking aircraft and vehicles on runways and taxiways.' },
            { term: 'Stop-bar lighting', def: 'Red lights across a taxiway that must not be crossed when lit.' },
            { term: 'Holding point', def: 'Marked line where traffic waits before entering a runway.' },
            { term: 'Read-back', def: 'Repeating a clearance word-for-word to confirm understanding.' }
          ]
        },
        {
          id: 'night-fatigue',
          tag: 'ATM / HUMAN FACTORS',
          title: 'Regulators Review Night-Shift Rostering to Curb Controller Fatigue',
          source: 'ATM Operations Bulletin • 150 words',
          text: 'National aviation authorities across Europe have launched targeted audits of night-shift rostering at area control centres following a series of voluntary fatigue reports. Under EU rules, air navigation service providers must run a formal fatigue management policy that limits consecutive night duties and guarantees adequate rest between shifts. Inspectors noted that while traffic volume is lower between midnight and 05:30, sudden weather diversions and reduced alertness create high workload spikes near dawn. Some centres tested shorter split shifts and structured 20-minute break rotations, allowing controllers to step away from radar screens before early-morning departure waves begin. Initial staff feedback indicates improved concentration during the 05:00 to 07:00 handover window. Regulators reminded providers that any local change to approved rest limits requires a formal safety risk assessment before implementation.',
          summaryChecklist: [
            'What happened: Regulators audited ATC night-shift rosters after fatigue reports.',
            'Key problem: Dawn traffic waves and weather diversions hit when alertness is lowest.',
            'Result/Action: Shorter split shifts and break rotations improved morning handovers.'
          ],
          qaPrompts: [
            'Why is the 05:00–07:00 window challenging even after a quiet night?',
            'What must an ANSP do before changing approved rest rules?',
            'How do structured breaks support safe radar monitoring?'
          ],
          vocab: [
            { term: 'Rostering', def: 'Planning work shifts and rest periods for operational staff.' },
            { term: 'Consecutive night duties', def: 'Working several night shifts in a row without a rest day.' },
            { term: 'Workload spike', def: 'A sudden jump in task difficulty or traffic volume.' },
            { term: 'Handover window', def: 'The briefing period when one shift passes control to the next.' }
          ]
        },
        {
          id: 'notam-delay',
          tag: 'AIS & AERODROME OPS',
          title: 'Late Taxiway Closure NOTAM Prompts Tighter Works Coordination',
          source: 'Airfield Compliance Weekly • 148 words',
          text: 'An internal safety investigation at a medium-sized commercial airport has highlighted the risks of delayed Aeronautical Information Service (AIS) notifications during overnight resurfacing works. On Tuesday morning, an early cargo flight was cleared to taxi via Taxiway Delta, unaware that asphalt curing barriers were still in place 40 minutes past the scheduled reopening time. Although tower controllers spotted the barriers on ground radar and issued an immediate stop instruction, the incident triggered a mandatory occurrence report. Investigators found that the airfield works supervisor had informed airport operations by phone, but no urgent NOTAM extension was transmitted to AIS. As a corrective measure, the airport now requires a joint radio check 30 minutes before any work permit expires. If the surface is not clear, AIS immediately issues an updated NOTAM.',
          summaryChecklist: [
            'What happened: A cargo flight taxied toward a closed taxiway after overnight works overran.',
            'Key problem: Works ran 40 minutes late and AIS was not notified to extend the NOTAM.',
            'Result/Action: Mandatory 30-minute pre-reopening check now triggers instant NOTAM updates.'
          ],
          qaPrompts: [
            'How did tower controllers prevent a collision in this incident?',
            'Where did the communication chain break down?',
            'Why is a phone call to airport operations not enough when works overrun?'
          ],
          vocab: [
            { term: 'NOTAM', def: 'Urgent notice alerting flight crews and controllers to temporary changes.' },
            { term: 'Resurfacing works', def: 'Repairing or repaving asphalt on runways or taxiways.' },
            { term: 'Work permit expiry', def: 'The scheduled time when maintenance teams must clear the area.' },
            { term: 'Mandatory report', def: 'Safety event that must be reported to authorities by law.' }
          ]
        },
        {
          id: 'sdp-software-patch',
          tag: 'CNS / SYSTEMS',
          title: 'Unannounced Radar Display Patch Triggers Safety Oversight Finding',
          source: 'Technical Systems Review • 152 words',
          text: 'A regional air navigation provider received a Level 2 oversight finding after technical staff installed a routine software patch on a standby surveillance data processor without completing formal change-management paperwork. Engineers argued the update only fixed a minor colour-contrast bug on maintenance screens and did not touch live controller displays. However, national inspectors explained that any modification to hardware, software, procedures, or staffing within a functional system requires prior safety evaluation and notification when safety margins could be affected. Even a standby processor can become active within seconds during a main-system switchover. Following the audit, the engineering team updated its release checklist so no software patch can be deployed until a technician logs the change impact and obtains supervisor sign-off. The provider also scheduled short refresher briefings for all CNS maintenance teams.',
          summaryChecklist: [
            'What happened: An ANSP received an audit finding for patching a standby radar processor.',
            'Key problem: Staff skipped change-management paperwork because it was a standby unit.',
            'Result/Action: A new release checklist now requires impact logging and sign-off.'
          ],
          qaPrompts: [
            'Why do changes on standby equipment still matter for flight safety?',
            'What four elements make up a "functional system"?',
            'How did the engineering team fix its deployment process?'
          ],
          vocab: [
            { term: 'Oversight finding', def: 'A formal non-compliance recorded by an aviation inspector.' },
            { term: 'Standby processor', def: 'Backup computer ready to take over if the main unit fails.' },
            { term: 'Functional system', def: 'Combined hardware, software, procedures, and people delivering ATM.' },
            { term: 'Sign-off', def: 'Formal supervisor approval before a technical change goes live.' }
          ]
        }
      ],
      games: [
        {
          title: '5-Word Operational Brief',
          mode: 'Pairs • 90 Seconds',
          rules: 'Read an article silently for 90 seconds, close the screen, and give your partner the core message in one 5-to-8 word operational sentence, followed by a 60-second plain-English summary.'
        },
        {
          title: 'Key-Term Synonym Sprint',
          mode: 'Pairs • Plain English',
          rules: 'Partner A calls out a technical term from the article (e.g. "rostering", "NOTAM", "standby processor"). Partner B has 10 seconds to explain it in simple everyday English without looking at the definition.'
        },
        {
          title: 'Examiner Q&A Switch',
          mode: 'Pairs • MTF Exam Style',
          rules: 'Partner A summarises the article in 2 minutes; Partner B acts as the MTF examiner and asks 2 unscripted "Why?" or "What if?" follow-up questions. Then switch roles with a different article.'
        }
      ]
    },
    cases: {
      sets: [
        {
          id: 'runway',
          label: 'Set 1: Runway & Aerodrome Ops',
          items: [
            { team: 'Case 1', title: 'Singapore Airlines Flight 006 (SIA006)', summary: 'Night typhoon departure at Taipei: crew mistakenly lined up on closed Runway 05R (under construction) instead of 05L, striking concrete barriers.', lesson: 'Closed-runway lighting, clear NOTAMs, and surface-radar verification.' },
            { team: 'Case 2', title: 'Comair Flight 5191 (COM5191)', summary: 'Pre-dawn departure at Lexington: crew taxied onto shorter Runway 26 instead of 22 during tower workload and ambiguous taxiway markings.', lesson: 'Hold-short awareness, runway-heading cross-checks, and clear signage.' },
            { team: 'Case 3', title: 'Southwest Airlines Flight 1248 (SWA1248)', summary: 'Snowstorm landing at Chicago Midway: delayed braking action reports and tailwind contributed to a runway overrun onto a city street.', lesson: 'Timely runway condition reporting (RCR) and conservative braking margins.' },
            { team: 'Case 4', title: 'Air Canada Flight 759 (ACA759)', summary: 'Night visual approach at San Francisco: crew aligned with parallel Taxiway C occupied by four aircraft instead of Runway 28R (28L was closed).', lesson: 'High-visibility closed-runway cues and ATC surface monitoring.' }
          ]
        },
        {
          id: 'fuel',
          label: 'Set 2: Fuel, Weight & Balance',
          items: [
            { team: 'Case 1', title: 'Air Canada Flight 143 ("Gimli Glider")', summary: 'Metric-to-imperial fuel calculation error left a Boeing 767 with half the required fuel; both engines flamed out at FL410 before a dead-stick landing.', lesson: 'Unit standardization checks and cross-verification of fuel uplifts.' },
            { team: 'Case 2', title: 'Air Transat Flight 236 ("Azores Glider")', summary: 'An improper hydraulic line installation rubbed against a fuel pipe over the Atlantic, causing a severe fuel leak and a 19-minute glide to Lajes.', lesson: 'Maintenance part-compatibility checks and abnormal fuel-flow monitoring.' },
            { team: 'Case 3', title: 'Air Midwest Flight 5481', summary: 'Outdated passenger weight averages and an incorrectly rigged elevator cable caused loss of pitch control immediately after takeoff.', lesson: 'Accurate weight-and-balance data and independent maintenance sign-off.' },
            { team: 'Case 4', title: 'Emirates Flight 407', summary: 'An incorrect takeoff weight entry in the flight computer led to underpowered thrust and a tailstrike off the end of the runway in Melbourne.', lesson: 'Independent dual-entry checks for performance calculations.' }
          ]
        },
        {
          id: 'maintenance',
          label: 'Set 3: Maintenance & Automation',
          items: [
            { team: 'Case 1', title: 'British Airways Flight 5390', summary: 'Overnight technician fitted slightly undersized bolts to a cockpit windscreen without checking official parts data; the windscreen blew out at FL173.', lesson: 'Strict adherence to approved maintenance data and torque verification.' },
            { team: 'Case 2', title: 'Qantas Flight 32', summary: 'An uncontained engine failure damaged hydraulic, electrical, and flight-control systems, flooding the cockpit with over 50 ECAM alerts.', lesson: 'Structured crew workload sharing and prioritizing immediate flight control.' },
            { team: 'Case 3', title: 'Turkish Airlines Flight 1951', summary: 'A faulty radio altimeter triggered premature autothrottle retard during final approach near Amsterdam, causing a low-airspeed stall.', lesson: 'Monitoring raw airspeed data and understanding single-sensor automation failures.' },
            { team: 'Case 4', title: 'Hapag-Lloyd Flight 3378', summary: 'Incomplete landing-gear retraction increased drag dramatically; crew continued toward Vienna instead of diverting early and ran out of fuel short of the runway.', lesson: 'Realistic fuel recalculation and timely diversion decisions.' }
          ]
        },
        {
          id: 'atc',
          label: 'Set 4: Incursions, Weather & ATC',
          items: [
            { team: 'Case 1', title: 'Milan Linate Disaster (SAS 686 & D-IEVX)', summary: 'Dense fog, inoperative ground radar, and confusing taxiway markings led a business jet onto the active runway during an airliner takeoff roll.', lesson: 'LVP safeguards, functional surface radar, and unambiguous taxiway markings.' },
            { team: 'Case 2', title: 'Tenerife Airport Disaster (KLM 4805 & Pan Am 1736)', summary: 'Diversion congestion, fog, blocked radio transmissions, and non-standard phraseology resulted in a fatal runway collision.', lesson: 'Standard ICAO phraseology and positive visual/radar confirmation before takeoff.' },
            { team: 'Case 3', title: 'Air France Flight 358', summary: 'Heavy thunderstorm landing at Toronto: late touchdown on a waterlogged runway led to an overrun into a ravine with successful evacuation.', lesson: 'Go-around discipline in convective weather and rapid cabin evacuation.' },
            { team: 'Case 4', title: 'Aeroflot Flight 593', summary: 'Non-essential personnel on the flight deck disengaged part of the autopilot unnoticed, leading to an unrecoverable steep bank.', lesson: 'Strict sterile-cockpit rules and clear automation mode awareness.' }
          ]
        }
      ]
    }
  };

  window.hour2MtfState = window.hour2MtfState || {};

  function renderPicturesOption(sNum, state) {
    const data = window.HOUR2_MTF_STUDIO_DATA.pictures;
    const activeSetId = state.picSet || data.sets[0].id;
    const activeSet = data.sets.find(s => s.id === activeSetId) || data.sets[0];

    return `
      <div class="space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-2 bg-slate-50 border border-slate-200 p-3 rounded-none">
          <div class="text-xs text-slate-700">
            <strong class="text-slate-900">MTF Task:</strong> Work in pairs. Describe layout, spot hazards, explain causes, and state the operational action (60–90 sec each).
          </div>
          <div class="flex flex-wrap gap-1.5">
            ${data.sets.map(s => `
              <button type="button" onclick="window.switchHour2SubTab(${sNum}, 'picSet', '${s.id}')" class="px-2.5 py-1 text-[11px] font-semibold border rounded-none cursor-pointer transition-colors ${s.id === activeSet.id ? 'bg-[#009FE3] text-white border-[#0284c7]' : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'}">${s.label}</button>
            `).join('')}
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-3.5">
          ${activeSet.photos.map((p, idx) => `
            <div class="bg-white border border-slate-200 rounded-none overflow-hidden flex flex-col justify-between">
              <div>
                <div class="relative bg-slate-900 aspect-[4/3] overflow-hidden border-b border-slate-200">
                  <img src="${p.image}" alt="${p.title}" class="w-full h-full object-cover cursor-pointer hover:opacity-95 transition-opacity" onclick="if(window.openImageLightbox){window.openImageLightbox('${p.image}', '${p.title.replace(/'/g, "\\'")}')}" />
                  <span class="absolute top-2 left-2 px-2 py-0.5 bg-slate-900/85 text-white font-mono text-[10px] font-semibold">PHOTO 0${idx + 1}</span>
                </div>
                <div class="p-3.5 space-y-2.5">
                  <h5 class="text-xs sm:text-sm font-bold text-slate-900 leading-snug">${p.title}</h5>
                  <ol class="space-y-1 text-[11.5px] text-slate-700 leading-snug">
                    ${p.prompts.map((pr, pi) => `<li class="flex items-start gap-1.5"><span class="font-mono text-[10px] font-bold text-[#0284c7] mt-0.5">${pi + 1}.</span><span>${pr}</span></li>`).join('')}
                  </ol>
                </div>
              </div>
              <div class="px-3.5 py-2.5 bg-slate-50 border-t border-slate-200 flex flex-wrap gap-1">
                ${p.phrases.map(ph => `<span class="px-1.5 py-0.5 bg-white border border-slate-200 text-[10px] font-mono text-slate-700">${ph}</span>`).join('')}
              </div>
            </div>
          `).join('')}
        </div>

        <div class="bg-sky-50/70 border border-sky-200 rounded-none p-3.5 space-y-2.5">
          <div class="flex items-center justify-between">
            <span class="font-mono text-[10.5px] font-semibold uppercase tracking-wider text-[#0284c7]">Pair Vocabulary Games (Optional 10-Min Booster)</span>
            <span class="text-[10.5px] font-mono text-slate-500">Pick 1 game per pair</span>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-2.5">
            ${data.games.map(g => `
              <div class="bg-white border border-sky-200 p-3 rounded-none space-y-1">
                <div class="font-mono text-[10px] font-semibold text-[#0284c7] uppercase">${g.mode}</div>
                <div class="text-xs font-bold text-slate-900">${g.title}</div>
                <p class="text-[11px] text-slate-600 leading-relaxed">${g.rules}</p>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  }

  function renderNewsOption(sNum, state) {
    const data = window.HOUR2_MTF_STUDIO_DATA.news;
    const activeArtId = state.newsId || data.articles[0].id;
    const art = data.articles.find(a => a.id === activeArtId) || data.articles[0];

    return `
      <div class="space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-2 bg-slate-50 border border-slate-200 p-3 rounded-none">
          <div class="text-xs text-slate-700">
            <strong class="text-slate-900">MTF Task:</strong> Scan the text in 2 min, hide/scroll away, deliver a 2-min spoken summary, then answer your partner's 2 follow-up questions.
          </div>
          <div class="flex flex-wrap gap-1.5">
            ${data.articles.map((a, idx) => `
              <button type="button" onclick="window.switchHour2SubTab(${sNum}, 'newsId', '${a.id}')" class="px-2.5 py-1 text-[11px] font-semibold border rounded-none cursor-pointer transition-colors ${a.id === art.id ? 'bg-[#009FE3] text-white border-[#0284c7]' : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'}">Text ${idx + 1}: ${a.tag}</button>
            `).join('')}
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div class="lg:col-span-7 bg-white border border-slate-200 rounded-none p-4 space-y-3">
            <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2">
              <span class="font-mono text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 bg-sky-50 text-[#0284c7] border border-sky-200">${art.tag}</span>
              <span class="font-mono text-[10.5px] text-slate-500">${art.source}</span>
            </div>
            <h5 class="text-sm sm:text-base font-bold text-slate-900 leading-snug">${art.title}</h5>
            <p class="text-xs sm:text-[13px] text-slate-700 leading-relaxed">${art.text}</p>
            <div class="pt-2 border-t border-slate-200 space-y-1.5">
              <div class="font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-500">Key Vocabulary</div>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                ${art.vocab.map(v => `
                  <div class="p-2 bg-slate-50 border border-slate-200 text-[11px]">
                    <strong class="text-slate-900">${v.term}:</strong> <span class="text-slate-600">${v.def}</span>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>

          <div class="lg:col-span-5 space-y-3">
            <div class="bg-slate-50 border border-slate-200 rounded-none p-4 space-y-2">
              <div class="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#0284c7]">2-Min Spoken Summary Structure</div>
              <ul class="space-y-1.5 text-xs text-slate-700">
                ${art.summaryChecklist.map(c => `<li class="flex items-start gap-2"><span class="w-1.5 h-1.5 bg-[#009FE3] mt-1.5 shrink-0"></span><span>${c}</span></li>`).join('')}
              </ul>
            </div>
            <div class="bg-white border border-slate-200 rounded-none p-4 space-y-2">
              <div class="font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-500">Examiner-Style Follow-Up Questions</div>
              <ol class="space-y-1.5 text-xs text-slate-700">
                ${art.qaPrompts.map((q, qi) => `<li class="flex items-start gap-2"><span class="font-mono text-[10px] font-bold text-[#0284c7] mt-0.5">Q${qi + 1}.</span><span>${q}</span></li>`).join('')}
              </ol>
            </div>
          </div>
        </div>

        <div class="bg-sky-50/70 border border-sky-200 rounded-none p-3.5 space-y-2.5">
          <div class="flex items-center justify-between">
            <span class="font-mono text-[10.5px] font-semibold uppercase tracking-wider text-[#0284c7]">Pair Vocabulary &amp; Summary Games</span>
            <span class="text-[10.5px] font-mono text-slate-500">No reading aloud</span>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-2.5">
            ${data.games.map(g => `
              <div class="bg-white border border-sky-200 p-3 rounded-none space-y-1">
                <div class="font-mono text-[10px] font-semibold text-[#0284c7] uppercase">${g.mode}</div>
                <div class="text-xs font-bold text-slate-900">${g.title}</div>
                <p class="text-[11px] text-slate-600 leading-relaxed">${g.rules}</p>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  }

  function renderCasesOption(sNum, state) {
    const data = window.HOUR2_MTF_STUDIO_DATA.cases;
    const activeSetId = state.caseSet || data.sets[0].id;
    const activeSet = data.sets.find(s => s.id === activeSetId) || data.sets[0];

    return `
      <div class="space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-2 bg-slate-50 border border-slate-200 p-3 rounded-none">
          <div class="text-xs text-slate-700">
            <strong class="text-slate-900">Case Briefing Task:</strong> Assign 1 case per team/pair. Prepare a 3-min briefing: <em>1. What Happened &rarr; 2. Root Causes &rarr; 3. Safety Action</em> + Q&amp;A.
          </div>
          <div class="flex flex-wrap gap-1.5">
            ${data.sets.map(s => `
              <button type="button" onclick="window.switchHour2SubTab(${sNum}, 'caseSet', '${s.id}')" class="px-2.5 py-1 text-[11px] font-semibold border rounded-none cursor-pointer transition-colors ${s.id === activeSet.id ? 'bg-[#009FE3] text-white border-[#0284c7]' : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'}">${s.label}</button>
            `).join('')}
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          ${activeSet.items.map(c => `
            <div class="bg-white border border-slate-200 rounded-none p-4 flex flex-col justify-between gap-2.5">
              <div class="space-y-1.5">
                <div class="flex items-center justify-between gap-2">
                  <span class="font-mono text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 bg-sky-50 text-[#0284c7] border border-sky-200">${c.team}</span>
                  <span class="font-mono text-[10px] text-slate-400">3-MIN BRIEFING</span>
                </div>
                <h5 class="text-sm font-bold text-slate-900">${c.title}</h5>
                <p class="text-xs text-slate-700 leading-relaxed">${c.summary}</p>
              </div>
              <div class="pt-2 border-t border-slate-200 text-[11px] text-slate-700 bg-slate-50 p-2.5">
                <strong class="text-slate-900">Key Safety Focus:</strong> ${c.lesson}
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  window.renderHour2MtfStudio = function (sessionNum, theme) {
    const sNum = Number(sessionNum) || 1;
    const state = window.hour2MtfState[sNum] || { option: 'pictures' };
    window.hour2MtfState[sNum] = state;
    const opt = state.option || 'pictures';

    const tabs = [
      { id: 'pictures', label: '1. Picture Description & Vocab Games' },
      { id: 'news', label: '2. Aviation News Summary & Vocab Games' },
      { id: 'cases', label: '3. Case Study Presentations' }
    ];

    let bodyHtml = '';
    if (opt === 'news') bodyHtml = renderNewsOption(sNum, state);
    else if (opt === 'cases') bodyHtml = renderCasesOption(sNum, state);
    else bodyHtml = renderPicturesOption(sNum, state);

    return `
      <div id="hour2-mtf-studio-s${sNum}" class="p-4 sm:p-5 bg-white border border-slate-200 rounded-none space-y-4">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 pb-3">
          <div class="flex items-center gap-2.5">
            <span class="text-white text-xs font-bold px-2.5 py-1 rounded-none shrink-0" style="background-color: ${theme && theme.primary ? theme.primary : '#009FE3'};">Hour 2</span>
            <div>
              <h4 class="text-sm sm:text-base font-bold text-slate-900">MTF Spoken Practice Studio</h4>
              <p class="text-[11px] text-slate-500">Choose any of the 3 MTF preparation activities below — all options are available in every session.</p>
            </div>
          </div>
          <span class="font-mono text-[10.5px] font-semibold text-[#0284c7] uppercase tracking-wider shrink-0">Module 2 MTF Bridge</span>
        </div>

        <div class="flex flex-wrap gap-1.5 border-b border-slate-200 pb-3">
          ${tabs.map(t => `
            <button type="button" onclick="window.switchHour2MtfOption(${sNum}, '${t.id}')" class="px-3 py-1.5 text-xs font-semibold border rounded-none cursor-pointer transition-colors ${opt === t.id ? 'bg-slate-900 text-white border-slate-900' : 'bg-slate-50 text-slate-700 border-slate-300 hover:bg-slate-100'}">${t.label}</button>
          `).join('')}
        </div>

        ${bodyHtml}
      </div>
    `;
  };

  window.switchHour2MtfOption = function (sessionNum, optId) {
    const sNum = Number(sessionNum) || 1;
    window.hour2MtfState[sNum] = window.hour2MtfState[sNum] || {};
    window.hour2MtfState[sNum].option = optId;
    const container = document.getElementById('hour2-mtf-studio-s' + sNum);
    if (container) {
      container.outerHTML = window.renderHour2MtfStudio(sNum, { primary: '#009FE3' });
    }
  };

  window.switchHour2SubTab = function (sessionNum, key, val) {
    const sNum = Number(sessionNum) || 1;
    window.hour2MtfState[sNum] = window.hour2MtfState[sNum] || {};
    window.hour2MtfState[sNum][key] = val;
    const container = document.getElementById('hour2-mtf-studio-s' + sNum);
    if (container) {
      container.outerHTML = window.renderHour2MtfStudio(sNum, { primary: '#009FE3' });
    }
  };

  window.renderPairVocabGamesCard = function () {
    const picGames = (window.HOUR2_MTF_STUDIO_DATA && window.HOUR2_MTF_STUDIO_DATA.pictures && window.HOUR2_MTF_STUDIO_DATA.pictures.games) || [];
    const newsGames = (window.HOUR2_MTF_STUDIO_DATA && window.HOUR2_MTF_STUDIO_DATA.news && window.HOUR2_MTF_STUDIO_DATA.news.games) || [];
    const allGames = picGames.concat(newsGames);
    return `
      <div class="no-print p-4 sm:p-5 bg-white border border-slate-200 border-l-4 border-l-[#009FE3] rounded-none space-y-3.5">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 pb-3">
          <div>
            <span class="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#0284c7] block">Vocabulary &amp; Speaking</span>
            <h4 class="text-sm sm:text-base font-bold text-slate-900">Pair Vocabulary Games (Optional Booster)</h4>
          </div>
          <button type="button" onclick="if(window.openVocabActivitiesModal){window.openVocabActivitiesModal();}" class="inline-flex items-center justify-center gap-2 px-4 py-2 bg-[#009FE3] hover:bg-[#0284c7] text-white text-xs font-bold tracking-wide transition-colors cursor-pointer shrink-0 rounded-none">
            <span>Open Vocabulary Activities</span>
            <span>&rarr;</span>
          </button>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
          ${allGames.map(g => `
            <div class="p-3 bg-slate-50 border border-slate-200 border-l-2 border-l-[#009FE3] space-y-1">
              <div class="font-bold text-slate-900">${g.title}</div>
              <span class="font-mono text-[10px] font-semibold uppercase text-[#0284c7] block">${g.mode}</span>
              <p class="text-slate-600 leading-relaxed">${g.rules}</p>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  };

  window.closeMtfStudioModal = function () {
    const backdrop = document.getElementById('mtf-studio-modal-backdrop');
    if (backdrop) {
      backdrop.classList.add('hidden');
      backdrop.classList.remove('flex');
    }
  };

  window.openMtfStudioModal = function (sessionNum) {
    const sNum = Number(sessionNum) || 1;
    let backdrop = document.getElementById('mtf-studio-modal-backdrop');
    if (!backdrop) {
      backdrop = document.createElement('div');
      backdrop.id = 'mtf-studio-modal-backdrop';
      backdrop.className = 'fixed inset-0 z-[9999] bg-black/50 hidden items-center justify-center p-3 sm:p-6';
      backdrop.onclick = function (e) {
        if (e.target === backdrop) window.closeMtfStudioModal();
      };
      backdrop.innerHTML = `
        <div class="bg-white border border-slate-300 w-full max-w-5xl max-h-[90vh] flex flex-col shadow-2xl rounded-none" onclick="event.stopPropagation()">
          <div class="bg-white border-b border-slate-200 px-5 py-3.5 flex items-center justify-between gap-3 shrink-0">
            <div>
              <span class="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#009FE3] block">Hour 2 &bull; Interactive Practice</span>
              <h3 id="mtf-studio-modal-title" class="text-sm sm:text-base font-bold text-slate-900">MTF Spoken Practice Studio</h3>
            </div>
            <button type="button" onclick="window.closeMtfStudioModal()" class="px-3 py-1.5 text-xs font-semibold border border-slate-300 bg-slate-50 text-slate-700 hover:bg-slate-100 cursor-pointer rounded-none">Close &times;</button>
          </div>
          <div id="mtf-studio-modal-body" class="p-4 sm:p-5 overflow-y-auto flex-1 bg-slate-50"></div>
        </div>
      `;
      document.body.appendChild(backdrop);
      if (!window.__mtfModalEscBound) {
        window.__mtfModalEscBound = true;
        document.addEventListener('keydown', function (e) {
          if (e.key === 'Escape') window.closeMtfStudioModal();
        });
      }
    }
    const titleEl = document.getElementById('mtf-studio-modal-title');
    if (titleEl) titleEl.textContent = 'MTF Spoken Practice Studio — Module 1 • Session ' + sNum;
    const bodyEl = document.getElementById('mtf-studio-modal-body');
    if (bodyEl) bodyEl.innerHTML = window.renderHour2MtfStudio(sNum, { primary: '#009FE3' });
    backdrop.classList.remove('hidden');
    backdrop.classList.add('flex');
  };
})();
