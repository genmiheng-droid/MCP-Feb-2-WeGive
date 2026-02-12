# WeGIVE Application Blueprint

## Overview

WeGIVE is a B2B2NGO marketplace designed to connect corporate donors with NGOs and volunteers to redistribute surplus corporate assets before disposal. The platform aims to create a significant social impact by turning surplus into valuable resources for those in need.

## Current Implementation (v3)

### Core Features

- **Landing Page:** A welcoming entry point that communicates the mission and purpose of WeGIVE.
- **Responsive Design:** The application is fully responsive, ensuring a seamless experience on both mobile and desktop devices.
- **Donation Categories:** A visually engaging section that showcases the types of items accepted.
- **Corporate Registration & Donation Listing:** A modal-based form for corporations to register and list donation items, including image uploads and quantities.
- **Latest Donations View:** Submitted donations are displayed publicly in a dedicated section.

## Development Plan: NGO Donation Browsing & Claiming

This plan outlines the steps to implement a feature allowing NGOs to browse and claim available donations.

### 1. Centralized Donation State

-   **Action:** Refactor `main.js` to manage all donation data in a single JavaScript array (the source of truth).
-   **Implementation:** When a corporation submits a donation, the item details (including category, description, quantity, image, etc.) will be stored as an object in a global `donations` array. A rendering function will be responsible for displaying the donations based on the data in this array.

### 2. Create NGO Browsing Modal (`index.html`)

-   **Action:** Add a new, hidden modal to `index.html` for the NGO browsing experience.
-   **Implementation:**
    -   This modal will contain a form and a container for donation listings.
    -   The existing "Browse Donations" button will be assigned an ID to trigger this modal.

### 3. Implement NGO Browsing Logic (`main.js`)

-   **Action:** Develop the JavaScript functionality for the NGO user flow.
-   **Implementation:**
    -   When the NGO modal is opened, it will be dynamically populated with items from the `donations` array that have a quantity greater than zero.
    -   Each item listing will include a checkbox to select the item and a number input for the quantity to claim. The quantity input will be hidden until the item is selected and its `max` attribute will be set to the available quantity.

### 4. Implement Donation Claiming Logic (`main.js`)

-   **Action:** Handle the submission of the NGO's donation request.
-   **Implementation:**
    -   On form submission, the script will identify the selected items and the requested quantities.
    -   It will update the `quantity` property of the corresponding items in the central `donations` array.
    -   After the update, the main public donation listing will be re-rendered to reflect the new, lower quantities.
    -   The modal will close, and a confirmation message will be shown.

### 5. Styling (`style.css`)

-   **Action:** Add CSS to style the new NGO modal and its components.
-   **Implementation:** Style the layout of the NGO donation cards, the selection checkboxes, the quantity inputs, and the submit button to ensure a clear and usable interface.
