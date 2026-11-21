# AUTOMATED SELENIUM TEST EXECUTION REPORT
## Jai Hind Car Rental — Premium Self-Drive Web Platform

**Execution Date:** 21/11/2026, 5:30:38 pm (IST)  
**Environment:** Local Dev Server (http://127.0.0.1:5176)  
**Test Architecture:** Selenium WebDriver (POM Architecture)  
**Total Tests:** 45 | **Passed:** 44 | **Failed:** 0 | **Blocked/Skipped:** 1  
**Overall Pass Rate:** **97.8%**  
**Execution Duration:** 26.84 seconds  

---

## 1. Executive Summary

A comprehensive automated End-to-End (E2E) testing cycle was performed on the Jai Hind Car Rental web application across all core customer journeys, navigation flows, fleet filtering, multi-angle vehicle galleries, interactive forms, responsive viewport matrix, and negative edge cases.

| Metric | Value |
|---|---|
| **Total Test Cases Executed** | **45** |
| **Passed Test Cases** | **44** |
| **Failed Test Cases** | **0** |
| **Blocked / Non-Applicable** | **1** |
| **Pass Percentage** | **97.8%** |
| **Total Suite Run Time** | **26.84s** |

---

## 2. Test Execution Breakdown by Suite

### 01 - Navigation & Routing
- **Tests:** 10 | **Passed:** 10 | **Failed:** 0 | **Blocked:** 0

| ID | Test Scenario | Viewport | Status | Duration | Screenshot / Notes |
|---|---|---|---|---|---|
| `TC-001` | Homepage Title & Initial Load Verification | Default | **PASSED** | 1360ms | [`01_home_loaded.png`](../screenshots/01_home_loaded.png) |
| `TC-002` | Header Link -> Explore Cars | Default | **PASSED** | 246ms | [`01_nav_explore_cars.png`](../screenshots/01_nav_explore_cars.png) |
| `TC-003` | Header Link -> How It Works | Default | **PASSED** | 199ms | N/A |
| `TC-004` | Header Link -> About Us | Default | **PASSED** | 129ms | N/A |
| `TC-005` | Header Link -> FAQs | Default | **PASSED** | 135ms | N/A |
| `TC-006` | Header Link -> Contact | Default | **PASSED** | 210ms | N/A |
| `TC-007` | Brand Wordmark Click Returns to Home | Default | **PASSED** | 166ms | N/A |
| `TC-008` | Non-Existent Route Graceful 404 Handling | Default | **PASSED** | 378ms | [`01_404_not_found.png`](../screenshots/01_404_not_found.png) |
| `TC-009` | Browser History Navigation (Back / Forward) | Default | **PASSED** | 432ms | N/A |
| `TC-010` | Footer Legal Links (Privacy Policy & Terms) | Default | **PASSED** | 318ms | N/A |

### 02 - Homepage Showroom
- **Tests:** 7 | **Passed:** 7 | **Failed:** 0 | **Blocked:** 0

| ID | Test Scenario | Viewport | Status | Duration | Screenshot / Notes |
|---|---|---|---|---|---|
| `TC-011` | Hero Section Typography & Badges | Default | **PASSED** | 383ms | [`02_hero_verified.png`](../screenshots/02_hero_verified.png) |
| `TC-012` | Hero Primary CTA Button -> Explore Cars Navigation | Default | **PASSED** | 133ms | N/A |
| `TC-013` | Hero Secondary WhatsApp Concierge CTA Link | Default | **PASSED** | 21ms | N/A |
| `TC-014` | 3 Value Proposition Feature Cards Present | Default | **PASSED** | 7ms | N/A |
| `TC-015` | Curated 4-Vehicle Featured Fleet Showcase | Default | **PASSED** | 148ms | [`02_featured_fleet_4.png`](../screenshots/02_featured_fleet_4.png) |
| `TC-016` | 3-Step Self-Drive Rental Journey Flow | Default | **PASSED** | 8ms | N/A |
| `TC-017` | 6 Pune Service Delivery Hubs Displayed | Default | **PASSED** | 7ms | N/A |

### 03 - Car Rental & Fleet Catalogue
- **Tests:** 9 | **Passed:** 9 | **Failed:** 0 | **Blocked:** 0

| ID | Test Scenario | Viewport | Status | Duration | Screenshot / Notes |
|---|---|---|---|---|---|
| `TC-018` | Full Showroom 8-Vehicle Fleet Catalogue Verification | Default | **PASSED** | 424ms | [`03_all_8_cars_loaded.png`](../screenshots/03_all_8_cars_loaded.png) |
| `TC-019` | Category Filter: 7-Seater MPVs (Exactly 2 Ertigas) | Default | **PASSED** | 321ms | N/A |
| `TC-020` | Category Filter: Hatchbacks (3 Vehicles: 2 Balenos, 1 Swift) | Default | **PASSED** | 290ms | N/A |
| `TC-021` | Category Filter: SUVs (3 Vehicles: 2 Fronx, 1 Thar) | Default | **PASSED** | 297ms | N/A |
| `TC-022` | Strict Fleet Rule Verification: Zero Sedans In Inventory | Default | **PASSED** | 961ms | N/A |
| `TC-023` | Seating Capacity Filter (4 Seats & 7 Seats) | Default | **PASSED** | 1075ms | N/A |
| `TC-024` | Price Sorting: Ascending (Swift First) & Descending (Thar First) | Default | **PASSED** | 1199ms | N/A |
| `TC-025` | Live Search Query by Model & Color Term | Default | **PASSED** | 1134ms | N/A |
| `TC-026` | Vehicle Detail Page, Multi-Angle Gallery & WhatsApp Booking CTA | Default | **PASSED** | 753ms | [`03_thar_detail_gallery.png`](../screenshots/03_thar_detail_gallery.png) |

### 04 - Interactive Forms & Contact Validation
- **Tests:** 4 | **Passed:** 4 | **Failed:** 0 | **Blocked:** 0

| ID | Test Scenario | Viewport | Status | Duration | Screenshot / Notes |
|---|---|---|---|---|---|
| `TC-027` | Direct Contact Channels (Phone, WhatsApp, Email, Instagram) & 6 Hubs | Default | **PASSED** | 237ms | N/A |
| `TC-028` | Required Field Validation Errors for Empty Submission | Default | **PASSED** | 660ms | [`04_empty_form_errors.png`](../screenshots/04_empty_form_errors.png) |
| `TC-029` | Mobile Phone Number Format Regex Validation | Default | **PASSED** | 729ms | N/A |
| `TC-030` | Valid Enquiry Form Formats Pre-filled WhatsApp Concierge URL | Default | **PASSED** | 1291ms | [`04_valid_form_submission.png`](../screenshots/04_valid_form_submission.png) |

### 05 - Authentication & Access Verification
- **Tests:** 3 | **Passed:** 2 | **Failed:** 0 | **Blocked:** 1

| ID | Test Scenario | Viewport | Status | Duration | Screenshot / Notes |
|---|---|---|---|---|---|
| `TC-031` | Zero Exposed Password Input Fields on Public Pages | Default | **PASSED** | 187ms | N/A |
| `TC-032` | Conventional Auth URLs (/login, /admin, /register) Route to 404 Page | Default | **PASSED** | 670ms | N/A |
| `TC-033` | Customer Account Creation & User Authentication | Default | **BLOCKED** | 0ms | N/A |

### 06 - UI Interactions & Dynamic Components
- **Tests:** 3 | **Passed:** 3 | **Failed:** 0 | **Blocked:** 0

| ID | Test Scenario | Viewport | Status | Duration | Screenshot / Notes |
|---|---|---|---|---|---|
| `TC-034` | Dual Theme Toggle & LocalStorage Persistence Across Reloads | Default | **PASSED** | 1601ms | [`06_theme_toggle_persistence.png`](../screenshots/06_theme_toggle_persistence.png) |
| `TC-035` | FAQ Accordions Expand, Collapse & Category Filtering | Default | **PASSED** | 961ms | N/A |
| `TC-036` | Full-Screen Lightbox Modal Trigger, Close Button & ESC Key Dismissal | Default | **PASSED** | 1613ms | [`06_lightbox_dismissal.png`](../screenshots/06_lightbox_dismissal.png) |

### 07 - Responsiveness & Viewport Matrix
- **Tests:** 5 | **Passed:** 5 | **Failed:** 0 | **Blocked:** 0

| ID | Test Scenario | Viewport | Status | Duration | Screenshot / Notes |
|---|---|---|---|---|---|
| `TC-037` | Responsive Fluid Layout & Zero Horizontal Overflow (Desktop Ultra (1920x1080)) | 1920x1080 | **PASSED** | 673ms | [`07_viewport_1920x1080.png`](../screenshots/07_viewport_1920x1080.png) |
| `TC-038` | Responsive Fluid Layout & Zero Horizontal Overflow (Desktop Standard (1366x768)) | 1366x768 | **PASSED** | 616ms | [`07_viewport_1366x768.png`](../screenshots/07_viewport_1366x768.png) |
| `TC-039` | Responsive Fluid Layout & Zero Horizontal Overflow (Tablet Portrait (768x1024)) | 768x1024 | **PASSED** | 627ms | [`07_viewport_768x1024.png`](../screenshots/07_viewport_768x1024.png) |
| `TC-040` | Responsive Fluid Layout & Zero Horizontal Overflow (Mobile Standard (390x844)) | 390x844 | **PASSED** | 1426ms | [`07_viewport_390x844.png`](../screenshots/07_viewport_390x844.png) |
| `TC-041` | Responsive Fluid Layout & Zero Horizontal Overflow (Mobile Compact (360x800)) | 360x800 | **PASSED** | 1209ms | [`07_viewport_360x800.png`](../screenshots/07_viewport_360x800.png) |

### 08 - Negative Scenarios & Edge Cases
- **Tests:** 4 | **Passed:** 4 | **Failed:** 0 | **Blocked:** 0

| ID | Test Scenario | Viewport | Status | Duration | Screenshot / Notes |
|---|---|---|---|---|---|
| `TC-042` | Graceful Empty State & Recovery for Non-Existent Search Query | Default | **PASSED** | 1074ms | [`08_empty_search_recovery.png`](../screenshots/08_empty_search_recovery.png) |
| `TC-043` | Rapid Category Filter Switching Stress & State Consistency | Default | **PASSED** | 2286ms | N/A |
| `TC-044` | Invalid Vehicle Slug Deep Link Displays Custom 404 View | Default | **PASSED** | 245ms | [`08_invalid_slug_handled.png`](../screenshots/08_invalid_slug_handled.png) |
| `TC-045` | Zero Uncaught Runtime Exceptions in Browser Console | Default | **PASSED** | 2ms | N/A |


---

## 3. Failure Logs & Diagnostics

> [!NOTE]
> **Zero Failures Encountered.** All executed functional, responsive, and edge-case tests passed with high stability.

---
*Report auto-generated by Jai Hind Car Rental QA Selenium Automation Suite.*
