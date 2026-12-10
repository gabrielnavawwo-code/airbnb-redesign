# Spec: airbnb

## User stories

### Story 1 — Search and browse stays (Priority: P1)

As a guest, I want to search a destination and dates and browse listing cards so that I can find a place to stay.

Why P1: It is the entry point of the whole flow shown in the pictures (Home hero search and the "Stay in Seoul" grid).

Acceptance scenarios:

1. Given Home, When I fill Where / Check-in / Check-out / Who and press the search button, Then I see listing cards for my search.
2. Given Home, When I look at the "Stay in Seoul" grid, Then each card shows a photo, location, subtitle, dates, rating and price per night.

### Story 2 — Read a listing's details (Priority: P1)

As a guest, I want to open a listing to see its photos, highlights, description, rooms and price so that I can decide whether to book it.

Why P1: The Detail picture is a full page of the flow between browsing and paying.

Acceptance scenarios:

1. Given a listing card, When I open it, Then I see the photo gallery, the title, the guest/bedroom/bed/bathroom counts, the highlights, the description and the booking card.
2. Given the Detail page, When I read the booking card, Then I see the night price, the check-in and check-out dates, the guests and the total before taxes.

### Story 3 — Reserve and confirm payment (Priority: P1)

As a guest, I want to choose when to pay and review my reservation so that I can confirm and pay.

Why P1: The Booking picture ("Confirm and pay") is the end of the flow.

Acceptance scenarios:

1. Given the Detail booking card, When I press Reserve, Then I go to Confirm and pay and I am not charged yet.
2. Given Confirm and pay, When I pick a payment option in step 1 and continue, Then I can add a payment method and review my reservation in steps 2 and 3.
3. Given Confirm and pay, When I look at the summary, Then I see the stay, the dates, the guests, the price details and the total.

### Story 4 — See my reservations, including canceled ones (Priority: P2)

As a guest, I want to see my reservations with their status and code so that I can keep track of them.

Acceptance scenarios:

1. Given Home, When I look at the "Your reservation" row, Then each card shows the status, the stay name, the dates and the reservation code.

## Edge cases

- A reservation can be canceled: its card shows "CANCELED" and its reservation code (from Home "Your reservation").
- Before the guest confirms, nothing is charged: "You won't be charged yet" (from Detail).
- A listing description can be auto-translated: "Some info has been automatically translated." with a "Show original" link (from Detail).

## Functional requirements

- FR-001: The site MUST show a Home page with a search bar (Where, Check-in, Check-out, Who) and a grid of listing cards.
- FR-002: Users MUST be able to open a listing detail page with photos, highlights, description, rooms and a booking card.
- FR-003: Users MUST be able to reach a Confirm and pay page with payment options and a reservation summary.
- FR-004: The site MUST show canceled reservations with their reservation code on Home.

## Key entities

- Listing: title, location, subtitle, dates, rating, price per night, photo.
- Reservation: status (e.g. CANCELED), stay name, dates, reservation code.
- Booking summary: stay, rating, dates, guests, price details, total.

## Success criteria

- SC-001: A guest can search, open a listing and reach Confirm and pay.

## Clarifications

### Session 2026-12-10

- Q: What is the project/site name? → A: airbnb (the logo in the pictures) (chosen in chat)
- Q: What mood words describe the look? → A: Leave it out for now (chosen in chat)
- Q: How will you know the website works? → A: A guest can search, open a listing and reach Confirm and pay (chosen in chat)
- Q: page-1-home.md.txt, page-2-listing-detail.md.txt and page-3-bookig.md.txt are empty — use only the pictures, or will you paste their text? → A: Use only the pictures (chosen in chat)
- Q: Is the listing and price data demo (sample) data or real data? → A: Demo data (chosen in chat)
