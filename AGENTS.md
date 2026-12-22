# ENAC GSEA English Semester 3 — Project-Specific Rules

> **Global Rules**: All shared workflow, V2 3-colour design, Inline Workspace layout, plain B2 English, A4 PDF worksheet, SCORM 1.2, privacy, backup, and QA rules live in `~/.gemini/config/rules/01`–`06` (canonical V2 design reference: `../GSEA_Global/V2_DESIGN_SYSTEM_RULES.md`).

## 2. Active Cohort Configuration (GSEA26A • 2026–2027)

*This section defines the active variables for the current cohort. Update this section when rotating students or semesters.*

### Courses & Timetable
- **Technical English (AT • LV125E)**
  - **Schedule**: Wednesdays 13h15 – 15h15 (2 Hours)
  - **Group A Teacher**: Tracy NEILL
  - **Group B Teacher**: Ally HEWETT
  - **Evaluation Dates**:
    - FE1: Wednesday 25 November 2026 (Week 48)
    - FE2: Wednesday 20 January 2027 (Week 03)
    - FE3: Wednesday 24 February 2027 (Week 08)
- **General English (AG • LV101E)**
  - **Schedule**: Fridays 08h00 – 10h00 (2 Hours)
  - **Group A Teacher**: Geri MIDDLETON
  - **Group B Teacher**: Penny WRIGHT
  - **Evaluation Dates**:
    - FE1: Friday 27 November 2026 (Week 48)
    - FE2: Friday 22 January 2027 (Week 03)
    - FE3: Friday 26 February 2027 (Week 08)

### Evaluation Structure
- **Slot Length**: 30 minutes per evaluation slot.
- **Session Capacity**: 4 slots per 2-hour session:
  - AT Slots: `13h15–13h45`, `13h45–14h15`, `14h15–14h45`, `14h45–15h15`
  - AG Slots: `08h00–08h30`, `08h30–09h00`, `09h00–09h30`, `09h30–10h00`
- **Slot Formats**: Alternating student pairs and trios rotated dynamically across FE1, FE2, and FE3 to ensure diverse peer interactions.

---

## 3. Cohort Upgrade & Scaling Guide (e.g., April Cohort / 3 Groups)

When onboarding a new cohort or scaling up from 2 groups to 3 groups (Group A, Group B, Group C):

1. **Update `AGENTS.md`**:
   - Update Section 2 with new student names, group counts, faculty, and timetables.
2. **Update Data Structures in `index.html` & `admin.html`**:
   - Add `groupC` into `ADMIN_GROUPS_DATA` with the third teacher and student roster.
   - Add `groupC` slot schedules into `ADMIN_ROTA_SCHEDULES` for FE1, FE2, and FE3.
   - In both files, extend the rota rendering loop to include a third group row block:
     ```html
     <!-- Group C Rows -->
     <tr class="bg-slate-50/80 font-bold text-slate-800 text-[11px]">
       <td colspan="4" class="py-2 px-3 tracking-wide uppercase bg-slate-100">
         Group C (${...})
       </td>
     </tr>
     ```
3. **Validate & Build**:
   - Run `npm run package` to ensure Tailwind styles and asset manifests remain 100% verified.

---

## 4. V2 Colour Discipline & Culture Corner Exception

- **Strict Default**: All lesson cards, exercises, and UI must adhere to the V2 3-colour palette (Navy/Slate, White, Cyan `#009FE3`).
- **Single Named Exception**: `amber-*` accents are permitted **only** in the Noticeboard **Culture Corner** band (non-regulatory/cultural context) and genuine warning/alert states.
- **Automated Gate**: `scripts/audit-v2.js` enforces this rule across `src/` and `admin.html`, failing the build if `amber-*` or `yellow-*` classes appear anywhere outside the allowlisted Culture Corner block.

