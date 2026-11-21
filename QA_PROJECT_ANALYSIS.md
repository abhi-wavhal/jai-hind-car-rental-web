# QA PROJECT ANALYSIS & SYSTEM ARCHITECTURE
## Jai Hind Car Rental — Premium Self-Drive Fleet (Pune, Maharashtra)

**Document Reference:** `QA_PROJECT_ANALYSIS.md`  
**Author:** Senior QA Automation Engineer & Selenium Testing Architect  
**Project Directory:** `E:\Jai Hind Car Rental\Website\UI\jai-hind-car-rental-web`  
**Application Development Server:** `http://127.0.0.1:5176` (`npm run dev`)  
**Production Preview Server:** `http://127.0.0.1:5177` (`npm run preview`)  
**Date:** November 2026  
**Status:** COMPLETE & VERIFIED

---

## 1. Executive Summary & Project Identification

Jai Hind Car Rental is a premium, client-side self-drive car rental web application serving Pune, Maharashtra, India. The application showcases an owner-confirmed fleet of exactly eight (8) top-tier, manual-transmission vehicles with transparent 24-hour cycle pricing (12:00 PM noon to 12:00 PM next day noon), high-definition multi-angle exterior photo galleries, dual luxury themes ("Obsidian & Champagne" Dark Mode and "Porcelain & Pearl" Light Mode), and a zero-friction WhatsApp concierge reservation funnel.

### Core Testing Mission
As Senior QA Automation Engineer & Selenium Testing Architect, the directive is to establish an enterprise-grade Page Object Model (POM) Selenium automation framework under `tests/selenium/`, execute exhaustive automated test suites across multiple viewports and browsers, validate all functional, responsive, and edge-case journeys, and produce comprehensive audit deliverables (`QA_PROJECT_ANALYSIS.md`, `SELENIUM_TEST_REPORT.md`, `BUG_REPORT.md`, `TEST_CASE_INVENTORY.md`, and an interactive HTML report) without modifying or compromising the existing, verified application code.

---

## 2. Application Architecture & Technology Stack

```
+--------------------------------------------------------------------------+
|                        BROWSER RUNTIME (Client-Side)                     |
+--------------------------------------------------------------------------+
|  React 19.0.0 (DOM) | React Router DOM 7.1.1 (Client-Side Hash/Browser)  |
|  ThemeContext (LocalStorage: 'jai-hind-theme' -> 'dark' | 'light')       |
|  CSS Variables & Design Tokens (tokens.css, base.css, CSS Modules)       |
+--------------------------------------------------------------------------+
                                     |
                                     v
+--------------------------------------------------------------------------+
|                       CORE APPLICATION DATA LAYER                        |
+--------------------------------------------------------------------------+
|  src/data/vehicles.ts        -> Centralized 8-Vehicle Source of Truth   |
|  src/utils/vehicleQueries.ts -> Querying, filtering, sorting & URLs     |
|  src/components/             -> Atomic UI & Vehicle Domain Components    |
+--------------------------------------------------------------------------+
                                     |
                                     v
+--------------------------------------------------------------------------+
|                      EXTERNAL INTEGRATION LAYER                          |
+--------------------------------------------------------------------------+
|  WhatsApp Web/API (wa.me/917387614003) -> Direct Booking Concierge      |
|  Tel (tel:+917387614003)                -> Fleet Coordinator Phone       |
|  Email (mailto:jaihindcarrentals@gmail.com) -> Inquiries & Proofs        |
|  Instagram (@jai_hind_self_drive)      -> Community Social Link          |
+--------------------------------------------------------------------------+
```

### Technical Stack Specifications
- **Runtime Environment:** Node.js `>= 20.0.0`, npm `>= 10.0.0`
- **Frontend Framework:** React `19.0.0` + React DOM `19.0.0`
- **Routing Engine:** React Router DOM `7.1.1` (`createBrowserRouter` / `RouterProvider`)
- **Language / Transpiler:** TypeScript `5.7.2` (Strict mode enabled)
- **Build Tool / Bundler:** Vite `6.0.5` with `@vitejs/plugin-react` `4.3.4`
- **Styling Paradigm:** Scoped CSS Modules (`*.module.css`) + Global Liquid Glass Design System (`tokens.css`, `base.css`)
- **Unit / Component Test Runner:** Vitest `3.0.0` with `@testing-library/react` `16.1.0` and JSDOM `26.0.0`
- **End-to-End Automation:** Selenium WebDriver `4.51.0` with Chromium / Edge drivers, `axe-core` `4.14.0` for accessibility audits

---

## 3. Complete Page & Route Inventory

| Route Path | Associated Page Component | Page Title / `<title>` | Access Scope | Primary Purpose & Key Features |
|---|---|---|---|---|
| `/` | `HomePage` | *Jai Hind Car Rental — Premium Self-Drive Cars in Pune* | Public | Showroom landing page; luxury hero block, 4 featured cars, 3-step rental journey, 6 Pune hubs, concierge CTA banner. |
| `/explore-cars` | `ExploreCarsPage` | *Explore Complete Self-Drive Fleet — Jai Hind Car Rental Pune* | Public | Full showroom catalogue; live text search, category pills (MPV, Hatchback, SUV — strictly NO sedans), seating filter (4, 5, 7), price sorting, 8 vehicle cards. |
| `/cars/:vehicleSlug` | `VehicleDetailPage` | `[Vehicle Name] — Jai Hind Car Rental Pune` | Public | Dedicated vehicle showroom; 4-angle exterior gallery, thumbnail strip, lightbox trigger, price breakdown, specifications grid, rental assurance, related cars, mobile sticky CTA bar. |
| `/how-it-works` | `HowItWorksPage` | *How It Works — Jai Hind Car Rental Pune* | Public | Complete 4-step rental procedure: Select Car -> WhatsApp Booking -> Document Verification -> Pune Doorstep Delivery. 12 PM cycle explanation. |
| `/about` | `AboutPage` | *About Us — Jai Hind Car Rental Pune* | Public | Brand story, company philosophy, founder vision, zero-hidden-fee commitment, Pune operational coverage. |
| `/faqs` | `FaqsPage` | *Frequently Asked Questions — Jai Hind Car Rental Pune* | Public | Categorized accordion FAQ (Vehicles, Pricing, Enquiries, Service Coverage, Rental Process). Active search & category filtering. |
| `/contact` | `ContactPage` | *Contact Concierge — Jai Hind Car Rental Pune* | Public | Direct channels (WhatsApp, Phone, Email, Instagram), Pune delivery hubs, and interactive enquiry generator form. |
| `/privacy-policy` | `PrivacyPolicyPage` | *Privacy Policy — Jai Hind Car Rental Pune* | Public | Client-side privacy statement; explicitly documents absence of tracking cookies, backend databases, and third-party ad pixels. |
| `/terms-and-conditions` | `TermsPage` | *Terms & Conditions — Jai Hind Car Rental Pune* | Public | Full self-drive rental contract terms: 24-hr clock (12 PM noon to 12 PM noon), security deposit rules, driving license & Aadhaar requirements, fuel policies. |
| `/__fleet-preview` | `FleetPreview` | *Fleet Preview (Dev Only)* | DEV Only | Internal developer and owner inspection tool for vehicle attributes and gallery verification. |
| `/__design-system` | `DesignSystemPreview` | *Design System Preview (Dev Only)* | DEV Only | Component library catalog and token verification workbench. |
| `*` | `NotFoundPage` | *Page Not Found — Jai Hind Car Rental Pune* | Public Fallback | Elegant 404 error page with navigation back to Home or Explore Cars. |

---

## 4. Centralized Fleet Data Architecture (8-Vehicle Truth)

All vehicles are strictly owner-confirmed top-model / top-trim variants featuring manual transmission and verified real multi-angle photography.

| Vehicle ID & Slug | Confirmed Model & Trim | Category | Seats | Fuel Powertrain | Offer Rate (24h) | List Rate (24h) | Confirmed Color | Images Count |
|---|---|---|---|---|---|---|---|---|
| `jh-ertiga-white-2026` | 2026 Maruti Suzuki Ertiga (ZXi+) | Premium MPV | 7 | Petrol/CNG (Verify on enquiry) | ₹3,499 | ₹3,999 | Pearl Arctic White | 4 WebP |
| `jh-ertiga-black-2026` | 2026 Maruti Suzuki Ertiga (ZXi+) | Premium MPV | 7 | Petrol/CNG (Verify on enquiry) | ₹3,499 | ₹3,999 | Prime Oxford Black | 4 WebP |
| `jh-baleno-black-2026` | 2026 Maruti Suzuki Baleno (Alpha) | Premium Hatchback | 5 | Petrol (Verify on enquiry) | ₹2,499 | ₹2,799 | Midnight Black | 4 WebP |
| `jh-baleno-white-2026` | 2026 Maruti Suzuki Baleno (Alpha) | Premium Hatchback | 5 | Petrol (Verify on enquiry) | ₹2,499 | ₹2,799 | Arctic White | 4 WebP |
| `jh-fronx-white-2026` | 2026 Maruti Suzuki Fronx (Alpha Turbo) | Compact Urban SUV | 5 | Petrol (Verify on enquiry) | ₹2,499 | ₹2,799 | Arctic White | 4 WebP |
| `jh-fronx-black-2026` | 2026 Maruti Suzuki Fronx (Alpha Turbo) | Compact Urban SUV | 5 | Petrol (Verify on enquiry) | ₹2,499 | ₹2,799 | Midnight Black | 4 WebP |
| `jh-thar-black-2023` | 2023 Mahindra Thar 4x4 (LX Hard Top) | Rugged SUV | 4 | **Diesel (Confirmed)** | ₹4,999 | ₹5,499 | Napoli Black | 4 WebP |
| `jh-swift-red-2022` | 2022 Maruti Suzuki Swift (ZXi+) | Compact Hatchback | 5 | Petrol (Verify on enquiry) | ₹2,199 | ₹2,499 | Solid Fire Red | 4 WebP |

### Critical Fleet Rules Enforced
1. **Zero Sedans:** The fleet strictly excludes sedans. Any search or category filter for sedans yields no results.
2. **100% Manual Transmission:** Every vehicle record explicitly possesses `transmission: 'Manual'` and `trim: 'Top Model / Top Trim (Manual)'`.
3. **Powertrain Integrity:** Only the Mahindra Thar has `fuelConfirmationStatus: 'confirmed'` (Diesel). The remaining 7 vehicles carry `fuelConfirmationStatus: 'pending'` and transparently guide the user to confirm exact fuel specification (Petrol vs CNG) with the concierge during enquiry.
4. **Multi-Angle Visuals:** Each vehicle carries 4 distinct exterior perspective shots:
   - Front 3/4 View (`front-three-quarter`)
   - Left Side Profile (`side-left`)
   - Rear 3/4 View (`rear-three-quarter`)
   - Right Side Profile (`side-right`)

---

## 5. User Workflows & Interaction Journeys

```mermaid
flowchart TD
    A[Visitor Lands on Homepage] --> B{Discovery Method}
    B -->|Click 'Explore Cars'| C[Explore Cars Catalogue]
    B -->|Featured Fleet Click| D[Vehicle Detail Page]
    B -->|Click 'Contact'| E[Contact & Enquiry Page]
    
    C --> F[Filter by Category: MPV/Hatchback/SUV]
    C --> G[Filter by Seating: 4/5/7 Seats]
    C --> H[Sort by Price: Low-to-High / High-to-Low]
    C --> I[Search: Query brand/model/color]
    C --> J[Select Vehicle Card]
    
    J --> D
    
    D --> K[Browse 4-Angle Photo Gallery]
    D --> L[Open Full-Screen Photo Lightbox]
    D --> M[Inspect Specifications Matrix]
    D --> N[Review 24h Pricing & Terms]
    D --> O[Click 'Enquire on WhatsApp' CTA]
    
    E --> P[Fill Contact Form: Name, Phone, Car, Date, Notes]
    P --> Q[Client-Side Form Validation]
    Q -->|Pass| R[Generate Structured WhatsApp URL & Open Concierge]
    Q -->|Fail| S[Display In-Line Field Error Messages]
    
    O --> T[Direct Booking Concierge Handoff on WhatsApp]
    R --> T
```

### Detailed Primary Workflows
1. **Showroom Exploration & Multi-Filter Workflow:**
   - User navigates to `/explore-cars`.
   - All 8 vehicles are displayed with count `Showing: 8 of 8 Vehicles`.
   - User types "Ertiga" in `#carSearchInput` -> grid dynamically updates to 2 Ertiga vehicles.
   - User clicks category pill `Hatchbacks` -> grid displays 3 hatchbacks (2 Balenos, 1 Swift).
   - User selects `Capacity: 4 Seats` -> grid displays 1 vehicle (Mahindra Thar).
   - User sorts by `Price: High to Low` -> Thar (₹4,999) ranks #1, Ertiga (₹3,499) ranks #2/3, Swift (₹2,199) ranks last.
   - User clicks `#resetFiltersBtn` -> search and dropdowns reset to default (8 vehicles shown).

2. **Vehicle Detail & Gallery Exploration Workflow:**
   - User clicks a vehicle card or directly loads `/cars/jh-thar-black-2023`.
   - Gallery loads primary image with gold category badge and photo count `4 Photos`.
   - User clicks Next Arrow (`data-testid="gallery-next-btn"`) -> switches to left profile image; thumbnail indicator updates.
   - User clicks Lightbox button (`data-testid="view-all-photos-btn"`) -> modal opens with high-res viewport and keyboard ESC / backdrop dismissal.
   - User reviews transparent price breakdown: ₹4,999 offer vs ₹5,499 list, saving ₹500/day.
   - User clicks "Book via WhatsApp" -> preformatted WhatsApp URL opens with vehicle slug, name, and pricing details.

3. **Contact & Enquiry Generation Workflow:**
   - User navigates to `/contact`.
   - Contact channels (Phone `+91 7387614003`, WhatsApp, Email, Instagram) and Pune service hubs are verified.
   - User fills Name, Phone Number, selects vehicle from dropdown, picks future date, adds custom notes.
   - User clicks "Open Enquiry in WhatsApp →".
   - Client-side validation checks input validity. Upon success, constructs encoded message and executes `window.open(whatsappUrl, '_blank')`.

4. **Theme Customization & Persistence Workflow:**
   - User clicks Theme Toggle button (`data-testid="theme-toggle-btn"`).
   - Theme switches instantaneously from Obsidian Dark (`data-theme="dark"`) to Porcelain Light (`data-theme="light"`).
   - Theme preference is stored in `localStorage` under `jai-hind-theme`.
   - Page reload or navigation retains user's preferred theme.

---

## 6. Form Specifications & Validation Engine

The primary interactive form resides on `/contact` (`data-testid="contact-form"`).

| Field Name | DOM Element ID | Type | Required | Validation Constraints | Failure Behavior & Error Message |
|---|---|---|---|---|---|
| **Full Name** | `#fullName` | `text` | Yes | Non-empty string after `.trim()`. | Displays: `Please enter your name.` in `.fieldError` |
| **Phone Number** | `#phoneNumber` | `tel` | Yes | Cleaned number (`[\s-]` stripped) must match regex `/^[+]?[0-9]{10,13}$/`. | Empty: `Please enter your phone number.`<br>Invalid format: `Please enter a valid 10-digit mobile number.` |
| **Selected Vehicle** | `#vehicleSelect` | `select` | Optional | Dropdown prefilled with `Any Available Car` + 8 specific fleet records. | Always valid (defaults to 'Any Available Car'). |
| **Preferred Date** | `#preferredDate` | `date` | Optional | Standard ISO date string (`YYYY-MM-DD`). | Optional field; included in WhatsApp message when present. |
| **Message Notes** | `#messageNotes` | `textarea`| Optional | Free text string. | Optional field; appended to WhatsApp message notes when present. |

### WhatsApp URL Generation Logic:
```javascript
const fullText = [
  `Hello Jai Hind Car Rental, my name is ${fullName.trim()} (${phoneNumber.trim()}).`,
  `I am interested in renting the ${selectedVehicle}.`,
  preferredDate ? `Preferred rental date: ${preferredDate}.` : '',
  message.trim() ? `Notes: ${message.trim()}` : ''
].filter(Boolean).join(' ');

const whatsappUrl = `https://wa.me/917387614003?text=${encodeURIComponent(fullText)}`;
```

---

## 7. API Integrations & Backend Status

### Comprehensive Backend & Authentication Audit
1. **Zero Backend Database:** The application is architected as an ultra-fast, zero-latency static single-page application (SPA). There are no backend database servers (MySQL, PostgreSQL, MongoDB, etc.) attached.
2. **Zero Server-Side REST / GraphQL Endpoints:** All routing, state management, search, and filtering are performed entirely client-side inside the browser.
3. **Zero User Accounts & Authentication System:**
   - There are **no customer registration, login, logout, password reset, or token verification forms**.
   - As documented in the official `/privacy-policy`: *Client-Side Concierge Architecture — We do not operate customer login databases or track user profiles.*
   - In automated testing, authentication test suites are strictly verified as **Not Applicable / Blocked by Architectural Design**, confirming the absence of exposed authentication attack surfaces or broken auth endpoints.
4. **External Messaging Gateways:**
   - WhatsApp Direct API (`https://wa.me/917387614003`)
   - Direct Dial URI (`tel:+917387614003`)
   - Direct Mail URI (`mailto:jaihindcarrentals@gmail.com`)

---

## 8. Key UI Components & Design System Inventory

| Component Name | Module Path | Purpose & Responsibilities |
|---|---|---|
| `Header` | `src/components/layout/Header/` | Liquid Glass floating header, brand wordmark, desktop navigation links, theme toggle, WhatsApp enquiry CTA, mobile animated hamburger. |
| `MobileDrawer` | `src/components/layout/MobileDrawer/` | Accessible sliding drawer with focus trapping, ESC key dismissal, active route highlighting, and quick contact buttons. |
| `Footer` | `src/components/layout/Footer/` | Comprehensive showroom footer; quick navigation, contact details, Pune hubs list, operational hours, copyright and legal links. |
| `VehicleCard` | `src/components/vehicle/VehicleCard/` | Premium fleet showroom card; primary image, hover zoom, category badge, 24h price badge, key specs (seats, transmission, fuel), direct detail link & WhatsApp button. |
| `VehicleGallery` | `src/components/vehicle/VehicleGallery/` | Interactive multi-angle image viewer; previous/next buttons, angle badge indicator, touch swipe gestures, error fallback placeholder. |
| `VehicleLightbox` | `src/components/vehicle/VehicleLightbox/` | Accessible modal dialog for full-screen photo viewing; backdrop blur, close button, image counter. |
| `GlassPanel` | `src/components/ui/GlassPanel/` | Multi-tiered Apple-inspired liquid glass surface (`level={1}`, `level={2}`, `level={3}`) with frosted backdrop filter and adaptive borders. |
| `Button` | `src/components/ui/Button/` | Reusable design system button supporting `primary`, `secondary`, `glass`, and `outline` variants with touch target guarantees. |
| `Badge` | `src/components/ui/Badge/` | Micro-indicator badge supporting `gold`, `glass`, and `outline` colorways. |

---

## 9. Responsiveness & Viewport Matrix

The application must be verified across five (5) critical responsive breakpoints representing all customer device classes:

| Breakpoint Class | Target Resolution | Representative Devices | Crucial Testing Criteria |
|---|---|---|---|
| **Desktop Ultra / HD** | `1920 x 1080` | High-res monitors, iMac, large laptops | 3-column vehicle grid, wide luxury header, generous negative space, no stretched images. |
| **Desktop Standard** | `1366 x 768` | Mainstream business & personal laptops | Balanced 3-column grid, persistent liquid glass header dock, full visibility of filters. |
| **Tablet Portrait** | `768 x 1024` | iPad 10th Gen, iPad Air, Galaxy Tab | 2-column vehicle grid, responsive filter controls, legible typography, touch navigation. |
| **Mobile Standard** | `390 x 844` | iPhone 12/13/14/15 Pro | Single-column layout, hamburger menu activation, zero horizontal overflow (`scrollWidth === clientWidth`), sticky bottom WhatsApp CTA. |
| **Mobile Compact** | `360 x 800` | Samsung Galaxy A/S series, budget Android | Minimalist single-column, touch targets $\ge 44 \times 44\text{px}$, button padding prevention against word wrapping/overflow. |

---

## 10. Automated Selenium Testing Architecture & Strategy

To guarantee long-term maintainability, the test architecture strictly adheres to the **Page Object Model (POM)** pattern.

### Directory Structure:
```
tests/selenium/
├── config/
│   └── config.js              # Environment URLs, timeouts, viewports, browser settings
├── pages/
│   ├── BasePage.js            # Foundation class: explicit waits, clicking, typing, CDP emulation
│   ├── HomePage.js            # Home page interactions & locators
│   ├── ExploreCarsPage.js     # Showroom filters, search, sorting, and vehicle cards
│   ├── VehicleDetailPage.js   # Vehicle details, specs, multi-angle gallery, and lightbox
│   ├── ContactPage.js         # Contact channels and interactive enquiry form
│   ├── FaqsPage.js            # Accordion categories and expansion states
│   ├── HeaderComponent.js     # Header navigation, theme toggle, and mobile drawer
│   └── FooterComponent.js     # Footer links, contact info, and legal links
├── specs/
│   ├── 01_navigation.spec.js  # Direct routing, header/footer links, history, 404 handling
│   ├── 02_homepage.spec.js    # Hero, badges, featured cards, process steps, hubs
│   ├── 03_car_rental.spec.js  # Explore cars, 8 vehicles, search, category filters, sorting
│   ├── 04_forms.spec.js       # Contact form validation, error states, WhatsApp URL generation
│   ├── 05_authentication.spec.js # Architectural verification: no user auth/passwords
│   ├── 06_ui_interactions.spec.js # Theme toggling, FAQ accordions, gallery photos, lightbox
│   ├── 07_responsiveness.spec.js # Multi-viewport validation, zero horizontal overflow
│   └── 08_edge_cases.spec.js  # Invalid searches, rapid clicks, network resilience
├── utils/
│   ├── driverManager.js       # Multi-browser builder (Edge & Chrome) with CDP emulation
│   └── reporter.js            # JSON & HTML report generator with screenshot embedding
├── reports/                   # Automated HTML & Markdown test reports
├── screenshots/               # Automated capture repository
└── runner.js                  # Master test execution orchestrator
```

### Key Engineering Guardrails
1. **Zero Thread Sleep / Arbitrary Sleeps:** Tests strictly utilize Selenium `WebDriverWait` and `until.elementLocated()` / `until.elementIsVisible()`.
2. **CDP Mobile Emulation:** Windows desktop OS limits minimum window width to ~496px; for `390x844` and `360x800` mobile viewports, the runner leverages Chrome DevTools Protocol (`Emulation.setDeviceMetricsOverride`) to ensure exact pixel-perfect rendering and viewport reflow.
3. **Isolated Test Execution:** Custom user-data temporary directories prevent Chrome/Edge profile locking or interference with active user browser instances.
4. **Complete Evidence Collection:** Every test step registers status, duration, and captures full-page base64 screenshots on failure or milestone verification.

---
*End of QA Project Analysis Specification.*
