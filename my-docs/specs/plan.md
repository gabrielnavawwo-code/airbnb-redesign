# Plan

## Design system (Storybook)

### Brand

- Figma file:
- Mood words: (left out for now)

### Token intent

- Main action: The pink/magenta used by the search and Reserve buttons; it marks the single primary action on a screen.
- Text: Dark near-black for headings and body; grey for secondary lines and placeholders.
- Notes from the documents: Exact color and font values come from the Figma file. The pictures show white surfaces, grey image placeholders and a pink accent.

### Parts

| Part | Used for | Stories / FR |
|---|---|---|
| Navigation | Top bar on every page (brand mark, search pill, host link, language, account) | Story 1-3 / FR-001..003 |
| Search | Home hero search bar and Detail search pill | Story 1 / FR-001 |
| Text | Headings and static copy on every page | Story 1-4 / FR-001..004 |
| Button | Reserve, search, Show more, Change, payment continue | Story 1-3 / FR-001..003 |
| Link | Footer links, destination links, More info, Show original, Full policy, Price breakdown | Story 1-3 / FR-001..003 |
| Card | Listing grid on Home | Story 1 / FR-001 |
| Tile | "Your reservation" cards, booking summary, sleep rooms, photo gallery | Story 2-4 / FR-001..004 |
| ContentSwitcher | Hero category icon row | Story 1 / FR-001 |
| Tabs | "Inspiration for future getaways" categories | Story 1 / FR-001 |
| Icon | Highlight and feature icons on Detail | Story 2 / FR-002 |
| IconButton | Heart, share, save, back arrow | Story 2-3 / FR-002..003 |
| DatePicker | Check-in and check-out on the Detail booking card | Story 2 / FR-002 |
| NumberInput | Guests on the Detail booking card | Story 2 / FR-002 |
| Accordion | Confirm-and-pay steps 1-3 | Story 3 / FR-003 |
| RadioButton | Payment options in step 1 | Story 3 / FR-003 |
| Notification | "Rare find!" banner on Confirm and pay | Story 3 / FR-003 |

## Website

### Pages

| Page | Route | Title | What it's for | Stories / FR |
|---|---|---|---|---|
| Home | / | Start Your Trip with Airbnb | Search stays and browse listing cards and my reservations | Story 1, 4 / FR-001, FR-004 |
| ListingDetail | /listing-detail | Kalani's guesthouse TAHAA | Read one listing's photos, highlights, description and price | Story 2 / FR-002 |
| Booking | /booking | Confirm and pay | Choose when to pay and review the reservation | Story 3 / FR-003 |

### Sections and copy

<!-- Copy below is taken only from the pictures, as chosen in chat. -->

#### Home (/)

| Section | Parts | Copy (exact words) |
|---|---|---|
| Top bar | Navigation | Become a Host |
| Hero | Text, ContentSwitcher, Search | Start Your Trip with Airbnb; category label "All"; Where / Search destinations; Check-in / Add dates; Check-out / Add dates; Who / Add guests |
| Your reservation | Tile, Text | Your reservation; CANCELED; tiny house, tiny farm; Oct 23 - 26; Reservation code: XMPGKAF26D |
| Stay in Seoul | Card, Text | Stay in Seoul; Groveland, California; Yosemite National Park; Oct 23 - 26; 4.91; $289 night |
| Inspiration | Tabs, Link, Text | Inspiration for future getaways; Popular; Arts & culture; Beach; Mountains; Outdoors; Things to do; Travel tips & inspiration; Airbnb-friendly apartments; Washington / Apartment rentals; Amsterdam / Cabin rentals; Sacramento / Apartment rentals; West Palm Beach / Cottage rentals; St. Petersburg / Vacation rentals; Jersey City / House rentals; Savannah / Villa rentals; Las Vegas / House rentals; Broken Bow / Cottage rentals; Manhattan / Vacation rentals; Cartagena / Villa rentals; Osaka / House rentals; Kansas City / Apartment rentals; Milan / Condo rentals; Sarasota / House rentals; Destin / House rentals; Pocono Mountains / Monthly Rentals; Show more |
| Footer | Link, Text | Support; Hosting; Airbnb; Help Center; Get help with a safety issue; AirCover; Travel insurance; Anti-discrimination; Disability support; Cancellation options; Report neighborhood concern; Airbnb your home; Airbnb your hotel; Airbnb your experience; Airbnb your service; AirCover for Hosts; Earnings Protection; Hosting resources; Community Center; Hosting responsibly; Join a free hosting class; Find a co-host; Refer a host; 2026 Summer Release; Newsroom; Careers; Investors; Gift cards; Airbnb.org emergency stays; © 2026 Airbnb, Inc. · Privacy · Terms · Your Privacy Choices; English (US); KRW |

#### ListingDetail (/listing-detail)

| Section | Parts | Copy (exact words) |
|---|---|---|
| Top bar | Navigation, Search | Anywhere; Any week; Add guests; Become a Host |
| Title row | Text, IconButton | Kalani's guesthouse TAHAA; 공유하기; 저장 |
| Photo gallery | Tile | 사진 모두 보기 |
| Summary | Text | Entire home in Gangneung-si, South Korea; 4 guests · 2 bedrooms · 2 beds · 2 bathrooms; Guest favourite; One of the most loved homes on Airbnb, according to guests; 4.98; 487 Reviews |
| Highlights | Icon, Text | Top 10% of homes; This home is highly ranked based on ratings, reviews and reliability.; Near Anmok Beach; Anmok Beach is about a 8-min walk away, with the coast close by for a seaside outing.; Roomy home with a full kitchen; A roomy private home with a full kitchen gives your group space to cook and settle in.; Guests praise the cleanliness; Guests repeatedly praise the spotless rooms and thoughtful upkeep throughout the home.; Hosted by 유; Superhost · 6 years hosting; Learn more about summaries |
| Translation banner | Text, Link | Some info has been automatically translated.; Show original |
| Description | Text, Button | Inbyugram \| @stay_2572; This is' stay 2572 ', located on the way to Anmoxk Coffee Street.; We will try to provide a complete 'rest' for our guests.; Stay 2572 provides a 40-pyeong space used by the host as a private house.; (This is for 4 people); Show more |
| Where you'll sleep | Tile, Text | Where you'll sleep; Bedroom 1 / 1 queen bed; Bedroom 2 / 1 queen bed |
| Booking card | Text, DatePicker, NumberInput, Button | $500 $440 night; 4.99 · 337 reviews; CHECK-IN 5/6/2023; CHECKOUT 5/10/2023; GUESTS 1 guest; Reserve; You won't be charged yet; $00 x 5 nights $2,500; Long stay discount -$300; Cleaning fee $200; Service fee $0; Total before taxes $2,400 |
| Inspiration + Footer | Tabs, Link, Text | Same as Home |

#### Booking (/booking)

| Section | Parts | Copy (exact words) |
|---|---|---|
| Top bar | Navigation | Become a Host |
| Header | IconButton, Text | Confirm and pay |
| Steps | Accordion, RadioButton, Button, Link | 1. Choose when to pay; Pay £340.91 now; Pay £0 now; £340.91 charged on 13 Jan 2027. No extra fees; More info; Pay in 3 payments with Klarna; 3 payments of £113.63 each (0% APR). 18+, T&C apply. Credit subject to status.; Button; 2. Add a payment method; 3. Review your reservation |
| Summary | Tile, Text, Button, Link | STAY 2572; 4.98 (487); Guest favourite; Free cancellation; Cancel before 21 January for a full refund.; Full policy; Dates; 22–24 Jan 2027; Change; Guests; 1 adult; Price details; 2 nights x £170.46; £340.91; Total GBP; Price breakdown |
| Banner | Notification | Rare find! This place is usually booked |
| Inspiration + Footer | Tabs, Link, Text | Same as Home |

### Data and actions

- Search button (Home): shows listing results for the entered destination and dates.
- Reserve (Detail): goes to Confirm and pay; the guest is not charged yet.
- Change (Booking summary): edits the dates or the guests.
- Payment radio (Booking step 1): selects one payment option.
- Page copy comes only from the pictures (Home.png, Detail.png, Booking.png), because the three page text files are empty (chosen in chat).
- Listings, dates and prices are demo (sample) data (chosen in chat).
