# LPS LAW - Mental Health Act 2025 Reference App

A professional reference tool for mental health professionals, advocates, and families to understand the Mental Health Act 2025 amendments and how they change the Mental Health Act 1983.

## Features

### Home Screen
- LPS Law branding with gold key logo
- **Introduction video** with play/pause and mute controls explaining the MHA 2025 changes
- Implementation status banner (showing Royal Assent date and upcoming changes)
- Quick access cards to key topics (with direct navigation)
- Preview of key changes
- Four statutory principles overview
- Tools section: Timeline, Flowcharts, Bookmarks, External Links
- Global search button

### Global Search
- Search across all sections, changes, definitions, and topics
- Real-time filtering with result count
- Type indicators (Section, Change, Definition, Topic)
- Direct navigation to results

### Changes Tab
- Comprehensive list of all MHA 2025 amendments
- Side-by-side comparison: 1983 position vs 2025 amendment
- Implementation status badges (In Force / Coming Soon / Not Yet In Force)
- Practical impact notes for each change
- **Role-based filtering** - filter changes by profession
- **Jurisdiction flags** - England, Wales, or both
- **Cross-references** to related legislation (MCA 2005, Care Act, HRA, etc.)
- Organized by category:
  - Code of Practice
  - Detention
  - Autism & Learning Disability
  - Nominated Person
  - Community Treatment Orders
  - Tribunals
  - Patient Rights
  - Other

### By Role Tab (NEW)
- Filter content by professional role:
  - AMHP (Approved Mental Health Professional)
  - Responsible Clinician
  - Mental Health Nurse
  - Hospital Manager
  - Tribunal Member
  - IMHA (Independent Mental Health Advocate)
  - Social Worker
  - Family/Carer
- See only changes and topics relevant to your role
- Role-specific summaries explaining practical implications

### Sections Tab
- Browse all MHA 1983 sections (as amended by 2025)
- Organized by Part (I-IX + new Part 8A)
- Search functionality
- "AMENDED" badges for sections changed by 2025 Act
- Expandable cards showing:
  - Section summary
  - 2025 amendment details

### Topics Tab
- Key topics with detailed explanations:
  - Nominated Person (replaces Nearest Relative)
  - Autism & Learning Disability protections
  - Detention Grounds (new "serious harm" test)
  - Detention Periods (shorter initial periods)
  - Statutory Principles
  - Community Treatment Orders
  - Tribunals
  - Care & Treatment Plans
  - IMHA & Patient Rights

### Glossary Tab
- A-Z definitions (flat list when searching)
- Source indicators (1983 only / 2025 new / Both Acts)
- Searchable
- Related section references

### Implementation Timeline (NEW)
- Visual timeline showing commencement dates
- Filter by status: In Force, Coming Soon, Not Yet In Force
- Royal Assent provisions
- Phased implementation schedule
- Affected provisions for each phase

### Interactive Flowcharts (NEW)
- Visual guides for key MHA processes:
  - Section 2 Admission
  - Section 3 Admission
  - Nominated Person Appointment
  - Community Treatment Orders
  - Treatment & Consent
  - Tribunal Applications
  - Autism & Learning Disability rules
  - Part 3 Patients

### Bookmarks (NEW)
- Save frequently accessed changes, topics, or terms
- Persisted to local storage
- Quick access from home screen
- Remove individual bookmarks or clear all

### External Links (NEW)
- Curated links to official resources:
  - Legislation (MHA 2025, MHA 1983, MCA 2005, Care Act, HRA)
  - Guidance (Code of Practice England/Wales, Explanatory Notes)
  - Organizations (CQC, MHLA)
  - Case Law (BAILII)

## Important Note

**Implementation Status**: The Mental Health Act 2025 received Royal Assent on 18 December 2025. However, the amendments come into force at different times as appointed by the Secretary of State through regulations. The app clearly indicates which provisions are:
- **In Force** - already effective
- **Coming Soon** - date announced
- **Not Yet In Force** - awaiting commencement order

## Design

- Dark mode by default (black background)
- Brand colors: Black, White, Silver (#C0C0C0), Gold (#A89673)
- Visual hierarchy for nested accordions:
  - **Parent folders**: Glass effect with blur, gold left accent bar, folder icon
  - **Child items**: Subtle background, gold left border when expanded, smaller indicator dot
- Reusable GlassCard component with BlurView and gradient overlays
- Subtle top-edge highlights for depth
- Gold accents for highlights and expanded states
- Smooth chevron animations for accordions
- Haptic feedback on interactions (medium for parents, light for children)
- Full accessibility labels for screen readers
- Error boundary for graceful error handling
- Professional, authoritative aesthetic

## Tech Stack

- Expo SDK 53
- React Native 0.76.7
- NativeWind (TailwindCSS)
- React Navigation with custom dark theme
- Lucide React Native icons
- React Native Reanimated for animations
- expo-blur for glass effects
- expo-haptics for tactile feedback
- Zustand for state management (role filter, bookmarks)
- AsyncStorage for persistence

## Architecture

- Centralized colors in `src/lib/colors.ts`
- Reusable `GlassCard` and `GlassAccordion` components
- `ErrorBoundary` component for crash recovery
- Memoized data processing for performance
- Type-safe navigation with Expo Router
- State management:
  - `src/lib/state/role-filter-store.ts` - Role filtering
  - `src/lib/state/bookmarks-store.ts` - Saved items persistence
- Data models:
  - `src/data/mha-changes.ts` - All MHA 2025 amendments with jurisdiction flags
  - `src/data/roles.ts` - Professional roles and relevant content mapping
  - `src/data/glossary.ts` - Legal terminology definitions
  - `src/data/mha-sections.ts` - MHA 1983 sections by Part

## Data Sources

Content derived from:
- Jones Manual (26th Edition, May 2025) - Mental Health Act 1983
- Mental Health Act 2025 (enacted legislation from legislation.gov.uk)
- Explanatory Notes to Mental Health Act 2025

## Recent Updates (January 2026)

Legal accuracy amendments based on enacted MHA 2025 legislation:

### Consent to Treatment (Part IV)
- **Section 56A**: Added new statutory treatment decision-making requirements
- **Section 57**: Updated to reflect s.56A certification requirements
- **Section 57A**: Added new "compelling reason" framework for conflicting decisions
- **Section 58**: Corrected SOAD period from 3 months to 2 months
- **Sections 62ZA-62ZC**: Added new urgent ECT framework

### Holding Powers & Detention
- **Section 5**: Marked as amended - S5(4) now requires "serious harm" test
- **Tribunal discharge grounds (s.72)**: Updated framing to reflect affirmative burden

### Glossary Additions
- Corrected autism statutory definition (removed non-statutory text)
- Added "Capacity/Competence" distinction for under-16s
- Added "Compelling Reason" definition
- Added "Second Opinion Appointed Doctor (SOAD)" terminology

### Other Updates
- Care and Treatment Plans (s.130ZA): Added statutory review triggers
- CTO renewal criteria (s.20A): Clarified consistency with s.17A(5)
- Part 8A sections: Split into CTR provisions (125A-C) and register provisions (125D-E)
- Added RC nomination change (s.10)
- Added remote assessment provisions (s.19)
- Updated Wales Code of Practice reference

### Legal Accuracy Corrections (Latest)

**Nominated Person (Schedule 2 / Schedule A1)**
- Corrected section references: s.24 and Schedule 2 (not ss.4-6, Sch.1)
- Detailed rules now correctly attributed to Schedule A1 to the 1983 Act
- Clarified witness requirements (health/care professional or IMHA)
- Added reference to s.29 MHA 1983 (current county court displacement route)
- Corrected AMHP appointment provisions (paras 7-17 of Schedule A1)

**Autism & Learning Disability (s.3, s.4, Schedule 1)**
- Corrected CTR provisions: new ss.125A-125G inserted by s.4 (not ss.21-22)
- Clarified Schedule 1 role in amending Part 2 provisions
- Corrected definitions location: inserted into s.1(2) by s.3(2)(a)
- Risk register provisions correctly cited as s.125D-125E

**Implementation Status**
- Moved "Not Yet In Force" warning to top of topic detail screens
- Added reference to s.56 MHA 2025 (commencement provisions)

**Implementation Status Corrections (January 2026)**
- **NONE** of the MHA 2025 amendments are currently in force
- The **ONLY** provision coming soon is supervised conditional discharge (s.35 MHA 2025, amending ss.42 and 73 MHA 1983) - comes into force **18 February 2026**
- Removed incorrect "in force" status from s.135 and s.136 - the police station prohibition was enacted by the Policing and Crime Act 2017, not MHA 2025
- Added status filtering to MHA Sections tab (matching Changes tab)
- All other MHA 2025 amendments remain "Not Yet In Force" awaiting commencement orders under s.56 MHA 2025

