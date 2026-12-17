import type { ResourceId } from "@/lib/resources/registry";
import { CONTENT_A } from "@/lib/resources/batch-A";
import { CONTENT_B } from "@/lib/resources/batch-B";

/**
 * Landing-page copy for each template: what's inside, how to use it, practical tips, FAQ.
 * Plain strings (also used for FAQPage JSON-LD). Practical guidance only: no invented
 * statistics, prices, or legal requirements. Any example price must be labeled as an example,
 * never as market data; sourced ranges live in the blog pricing guides.
 */
/**
 * Long-form guide blocks shown under the hero. Text may contain internal links written as
 * `[anchor](/path)`; the page renders them as links (internal paths only).
 */
export type ResourceGuideBlock =
  | { type: "p"; text: string }
  | { type: "h3"; text: string }
  | { type: "list"; items: string[]; ordered?: boolean; start?: number }
  | { type: "table"; caption: string; columns: string[]; rows: string[][]; note?: string };

export type ResourceGuideSection = { id: string; title: string; blocks: ResourceGuideBlock[] };

export type ResourceContent = {
  h1: string;
  intro: string;
  /** Optional long-form guide (H2 sections) rendered between the hero and "What's inside". */
  guide?: ResourceGuideSection[];
  inside: { title: string; body: string }[];
  steps: string[];
  tips: { title: string; body: string }[];
  faq: { q: string; a: string }[];
  /** How ShootPortal relates, phrased around verified features. */
  productBridge: { title: string; body: string };
};

export const RESOURCE_CONTENT: Record<ResourceId, ResourceContent> = {
  ...(CONTENT_A as Record<ResourceId, ResourceContent>),
  ...(CONTENT_B as Record<ResourceId, ResourceContent>),
  "real-estate-photography-pricing-sheet": {
    h1: "Real estate photography pricing template and price sheet",
    intro:
      "A real estate photography pricing template is a price sheet that lists your packages by home size, your add-ons, and your travel fee rules, so every agent gets the same answer. This free Excel template does that and adds a calculator that shows your cost and margin for every package. Below are three example price sheets (solo, team, and drone add-ons) to show how the finished menu can look.",
    guide: [
      {
        id: "what-goes-in",
        title: "What goes in a real estate photography pricing template",
        blocks: [
          {
            type: "p",
            text: "Agents want a number before they book, so a good price sheet answers four questions at a glance: which package fits this home, what's included, what the extras cost, and what travel adds. Everything else (your cost math, your margin, your notes) stays on your side of the spreadsheet.",
          },
          {
            type: "list",
            items: [
              "Packages by home size. Three or four square-footage bands, each with a photo count and what's included. Size is easier for agents to predict than hours.",
              "An add-on menu. Drone, video, twilight, floor plans, 3D or 360 tours, virtual staging, extra photos, and rush delivery, each with a unit (per shoot, per image, per clip).",
              "Travel fee rules. A free radius and a per-mile fee beyond it, or distance tiers, stated so clients can work out the fee themselves.",
              "Terms that affect price. Turnaround time, reschedule and cancellation rules, and when payment is due.",
              "Your cost and margin. The template's calculator tab works out what each package costs you in time, travel, and running costs, then suggests a price from your target margin.",
            ],
          },
          {
            type: "p",
            text: "The numbers in the examples below show the layout only. They are not market rates or recommendations. For published averages and how to set your own numbers, read the [real estate photography pricing guide](/blog/real-estate-photography-pricing-guide) or run your costs through the free [real estate photography pricing calculator](/tools/real-estate-photography-pricing-calculator).",
          },
        ],
      },
      {
        id: "example-solo",
        title: "Example price sheet 1: solo photographer",
        blocks: [
          {
            type: "p",
            text: "One photographer, photos first, a few add-ons. Three bands cover most homes, and anything larger is quoted individually so a 7,000 sq ft estate doesn't get the same price as a condo.",
          },
          {
            type: "table",
            caption: "Example only: solo photographer price sheet",
            columns: ["Package", "Home size", "Includes", "Example price"],
            rows: [
              ["Essentials", "Up to 2,000 sq ft", "25 edited interior and exterior photos, online gallery, next-day delivery", "$175"],
              ["Standard", "2,001 to 3,500 sq ft", "35 edited photos, online gallery, next-day delivery", "$235"],
              ["Large home", "3,501 to 5,000 sq ft", "45 edited photos, online gallery, next-day delivery", "$295"],
              ["Estate", "Over 5,000 sq ft", "Photo count and scope agreed per property", "Quoted"],
              ["Add-on: drone stills", "Any size", "5 to 10 aerial photos, where flight is permitted", "$95"],
              ["Add-on: twilight", "Any size", "On-site dusk exterior shoot", "$195"],
              ["Travel", "Any size", "Free within 25 miles, then $1.00 per mile", "Varies"],
            ],
            note: "Illustrative numbers to show the layout. Replace every price with your own.",
          },
          {
            type: "p",
            text: "Why it works: one package per size band keeps the decision easy for the agent, and the estate row protects you on homes that take twice as long to shoot and edit.",
          },
        ],
      },
      {
        id: "example-team",
        title: "Example price sheet 2: team with several photographers",
        blocks: [
          {
            type: "p",
            text: "A team sells bundles, because several shooters can cover photos, video, and drone on the same visit. The price sheet leads with bundles, then lists the services that can be booked on their own.",
          },
          {
            type: "table",
            caption: "Example only: team price sheet",
            columns: ["Bundle or service", "Includes", "Up to 3,000 sq ft", "Over 3,000 sq ft"],
            rows: [
              ["Photo", "Edited interior and exterior photos, online gallery", "$225", "$295"],
              ["Photo + drone", "Photos plus aerial stills", "$315", "$395"],
              ["Photo + video", "Photos plus a 60 to 90 second walkthrough video", "$495", "$595"],
              ["Marketing bundle", "Photos, aerial stills, walkthrough video, floor plan", "$650", "$775"],
              ["Floor plan only", "2D plan with room labels", "$95", "$125"],
              ["Rush delivery", "Same-day delivery when booked before noon", "$75", "$75"],
              ["Weekend shoot", "Saturday or Sunday appointment", "$50", "$50"],
            ],
            note: "Illustrative numbers to show the layout. Replace every price with your own.",
          },
          {
            type: "p",
            text: "Teams also need the price sheet to match what each photographer is paid. Work out each bundle's cost from the time every person spends on it, including editing, before you set the bundle price.",
          },
        ],
      },
      {
        id: "example-drone",
        title: "Example price sheet 3: drone add-on menu",
        blocks: [
          {
            type: "p",
            text: "Many photographers sell aerials as an add-on to a ground shoot, and a few take drone-only bookings. A separate drone menu makes the difference clear, because a drone-only visit carries its own travel and setup.",
          },
          {
            type: "table",
            caption: "Example only: drone add-on menu",
            columns: ["Service", "Unit", "With a photo package", "Drone only"],
            rows: [
              ["Aerial stills", "5 to 10 edited photos", "$95", "$195"],
              ["Aerial video clip", "30 to 60 seconds, edited", "$150", "$250"],
              ["Aerial stills + video", "Both of the above", "$225", "$350"],
              ["Lot line or boundary graphic", "Per image", "$25", "$25"],
              ["Weather reschedule", "Per visit", "No charge", "No charge"],
            ],
            note: "Illustrative numbers to show the layout. In the US, paid drone flights fall under the FAA's Part 107 rules; check the airspace before you confirm.",
          },
          {
            type: "p",
            text: "To price aerial work from your own hours and costs, use the free [drone photography pricing calculator](/tools/drone-photography-pricing-calculator). It also shows published drone rate ranges with their sources.",
          },
        ],
      },
      {
        id: "fill-in",
        title: "How to fill in your real estate photography price sheet",
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "Start with cost, not competitors. Enter your time on site, editing time, travel, and running costs in the calculator tab, and note the break-even price for each package.",
              "Add your margin. The template uses margin (profit as a share of the price), so a 30% margin means you keep 30% of what the client pays.",
              "Check the market. Compare your suggested prices with the published ranges in the pricing guide and with what agents in your area are used to paying.",
              "Set your size bands and photo counts to match how long homes in each band actually take you. The [real estate photography shot list](/resources/real-estate-photography-shot-list) has common photo counts by home size.",
              "Write the travel rule and terms in plain words, then print the client menu and keep the spreadsheet as your master price list.",
            ],
          },
          {
            type: "p",
            text: "Once your prices are set, the same numbers go on your quotes and invoices. If you're choosing a tool for that step, our comparison shows which [invoicing app for photographers](/blog/best-photography-invoicing-software) fits which kind of business.",
          },
        ],
      },
    ],
    inside: [
      { title: "Package tiers by home size", body: "Three or more packages by square-footage band, each with photo count and what's included, ready for your prices." },
      { title: "Add-on menu", body: "Rows for drone, video, twilight, floor plans, 360° tours, and rush delivery, so agents can see extras at a glance." },
      { title: "Travel fee rules", body: "A place to set your free radius and how you charge beyond it, so every quote handles distance the same way." },
      { title: "Cost and margin calculator", body: "Enter your hours, rate, and costs, and the sheet calculates cost and a suggested price from your target margin." },
      { title: "Printable client menu (PDF)", body: "A clean price menu layout you can send to agents or attach to your website." },
    ],
    steps: [
      "Download the spreadsheet and open it in Excel, Google Sheets, or Numbers.",
      "In the cost calculator tab, enter your time on site, editing time, travel, hourly rate, and target margin.",
      "Use the suggested prices to fill in your package and add-on tiers on the price sheet tab.",
      "Set your travel fee rule and any notes agents need to know, such as turnaround time.",
      "Send agents the printable menu, and keep the spreadsheet as your master price list.",
    ],
    tips: [
      { title: "Price by size, not by hours", body: "Agents want a number before they book. Size bands keep it simple while protecting your time on large homes." },
      { title: "Make add-ons pay for themselves", body: "Video and twilight add far more editing than shooting time. Price them from their full time, not just the minutes on site." },
      { title: "Review prices on a schedule", body: "Revisit your sheet when costs change or your calendar fills, rather than adjusting one quote at a time." },
    ],
    faq: [
      { q: "Does the template include recommended prices?", a: "No. Prices are blank or marked as examples, because the right price depends on your costs and your market. Use the built-in calculator or the free real estate photography pricing calculator to set them." },
      { q: "Can I use it in Google Sheets?", a: "Yes. Upload the .xlsx file to Google Drive and open it with Google Sheets. The formulas carry over." },
      { q: "What's the difference between margin and markup in the calculator?", a: "Margin is profit as a share of the price; markup is profit as a share of cost. The calculator uses margin, so a 30% margin means you keep 30% of what the client pays." },
      { q: "What should a real estate photography price sheet include?", a: "Packages by home size with a photo count and what's included, an add-on menu with units, your travel fee rule, and the terms that affect price, such as turnaround, rescheduling, and when payment is due." },
      { q: "Are the prices in the example price sheets real market rates?", a: "No. They are illustrative numbers that show the layout. Published averages, with sources and dates, are in the real estate photography pricing guide, and your own costs should set the floor." },
      { q: "Should I price by square footage or by photo count?", a: "Most agents find square-footage bands easier, because they know the home size before they book. Photo counts still belong in each package so the agent knows what they'll receive." },
      { q: "Should I publish my price sheet on my website?", a: "Many photographers do, because agents can book without waiting for a quote. If you prefer to quote every job, publish starting prices and the add-on menu so agents can still judge the cost." },
      { q: "How often should I update my price sheet?", a: "Review it on a schedule, for example once or twice a year, or when your costs change or your calendar is consistently full. Give regular clients notice before new prices start." },
    ],
    productBridge: {
      title: "Turn your price sheet into a menu agents order from",
      body: "In ShootPortal, your packages become a service catalog on your branded request form. Agents pick a service, get an automatic preliminary estimate with your travel fee, and the request lands as a project you can schedule, bill, and deliver.",
    },
  },
  "drone-photography-quote": {
    h1: "Drone photography quote template",
    intro:
      "Download a blank drone photography quote as a Word file to edit or a PDF to print. Prefer to fill it in online? The free quote builder adds your logo, business and client details, and prices, updates as you type, and downloads a polished PDF.",
    inside: [
      { title: "Business and client details", body: "Your logo area, contact information, and the client's details in a clean header." },
      { title: "Project and location", body: "Job address, date, and a notes field for airspace, access, and site contacts." },
      { title: "Line items and totals", body: "Quantity, rate, and amount columns with subtotal, discount, tax, total, and deposit rows." },
      { title: "Deliverables and timeline", body: "What the client receives and when, so expectations are set before the flight." },
      { title: "Weather and reschedule terms", body: "A prompt for how you handle unsafe conditions and rescheduling." },
      { title: "Acceptance", body: "A signature and date line so a quote becomes an agreement." },
    ],
    steps: [
      "Download the Word version to edit on your computer, or the PDF to print and fill in by hand.",
      "Add your logo and business details, then the client, the job location, and the shoot date.",
      "List each service with its price: planning, flying, editing, and travel.",
      "Set the deposit and your weather and reschedule terms.",
      "Send it to your client. To do all of this online instead, open the free quote builder and tap Drone aerials.",
    ],
    tips: [
      { title: "Separate planning from flying", body: "Listing flight planning and any authorizations as their own line shows the client the work behind a short flight." },
      { title: "Put weather in writing", body: "A clear reschedule policy avoids awkward conversations when conditions aren't safe to fly." },
      { title: "Check what applies where you fly", body: "Requirements differ by location and operation. The template is a starting point, not legal advice." },
    ],
    faq: [
      { q: "Is this template free to use commercially?", a: "Yes. Use it for your own business and edit anything you like." },
      { q: "Should I charge a deposit for drone work?", a: "Many pilots take a deposit to confirm the date. The template includes deposit and balance rows; set the amount to match your policy." },
      { q: "How do I work out the prices to put in?", a: "Use the free drone photography pricing calculator. It works out a price from your hours, hourly rate, and travel, and can make the quote for you too." },
      { q: "Is my information uploaded anywhere?", a: "No. The downloads are ordinary files you edit on your own computer. If you use the online quote builder, everything you type, including your logo, stays in your browser on this device, and the PDF is created on your device too." },
    ],
    productBridge: {
      title: "Send quotes clients approve online",
      body: "In ShootPortal, proposals are built from your service catalog with travel fees, and clients approve or request changes in your branded portal. Approval can create the deposit payment link, and the same project carries scheduling, video review, and delivery.",
    },
  },
  "photography-invoice": {
    h1: "Photography invoice template",
    intro:
      "Make your invoice right on this page: add your logo and details, list what you're billing for, and the totals and balance due work themselves out as you type. Download a polished PDF in one click. Prefer a spreadsheet? The Excel version is below.",
    inside: [
      { title: "Invoice details", body: "Invoice number, invoice date, and due date fields." },
      { title: "Bill-to and project", body: "Client details and the project or property the invoice covers." },
      { title: "Line items with formulas", body: "Quantity times rate for every line, totals calculated for you." },
      { title: "Discount, tax, and deposit", body: "Optional discount and tax rate cells, plus deposit paid and balance due." },
      { title: "Payment instructions", body: "A block for how and where the client can pay." },
    ],
    steps: [
      "Add your logo and business details once. They're saved on this device for your next invoice.",
      "Enter who you're billing and the project.",
      "List each service with its price. Totals add up on their own.",
      "Enter any deposit already paid and how the client can pay you.",
      "Click Download PDF and send the file to your client.",
    ],
    tips: [
      { title: "Number invoices consistently", body: "A simple pattern, like the year plus a sequence, makes payments easy to match later." },
      { title: "Show the deposit you've received", body: "Clients pay faster when the remaining balance is unmistakable." },
      { title: "Tax depends on where you work", body: "Whether sales tax applies to photography varies by location. Leave the rate at zero unless it applies to you." },
    ],
    faq: [
      { q: "Is my information uploaded anywhere?", a: "No. Everything you type, including your logo, stays in your browser on this device, and the PDF is created on your device." },
      { q: "Does the spreadsheet version work in Google Sheets?", a: "Yes. Upload the .xlsx file to Google Drive and open it in Google Sheets; the formulas work there too." },
      { q: "Is this template tax or legal advice?", a: "No. It's a practical layout. Check your local requirements for tax and invoicing." },
      { q: "What should my payment terms be?", a: "Choose terms that match how you work, such as a deposit to book and the balance before final files. State them on the quote and repeat them on the invoice." },
    ],
    productBridge: {
      title: "Get paid from the project, not a separate spreadsheet",
      body: "In ShootPortal, you request payment from the project and clients pay by card through Stripe Checkout, straight to your own Stripe account. Take a deposit on approval, request the balance later, record cash or checks, and let downloads wait until the project is delivered.",
    },
  },
  "real-estate-photography-shot-list": {
    h1: "Real estate photography shot list: room-by-room checklist",
    intro:
      "A real estate photography shot list is the set of exterior, room-by-room interior, detail, twilight, and drone shots you take at every listing, in the order you take them. A typical listing shoot covers two wide angles of each main room, one of each secondary room, and the front of the home from straight on and both corners. This guide covers every space, common photo counts by home size, and a prep list to send agents and sellers, and the free PDF checklist puts it all on paper for shoot day.",
    guide: [
      {
        id: "room-by-room",
        title: "Real estate photography shot list, room by room",
        blocks: [
          {
            type: "p",
            text: "Shoot each space from the angle that shows its size and how it connects to the rooms around it. This table is the core of the shot list; the PDF has the same rooms with tick boxes.",
          },
          {
            type: "table",
            caption: "Interior shot list by room",
            columns: ["Space", "Must-have shots", "Add when it's worth showing"],
            rows: [
              ["Entry and foyer", "Wide from the front door looking in", "Staircase, view into the main living space"],
              ["Living and family rooms", "Wide from two corners", "Fireplace or feature wall, flow into the kitchen or dining room"],
              ["Kitchen", "Wide from the main entry point, plus the opposite angle", "Island or peninsula, appliances and finishes, view to the outdoors"],
              ["Dining room", "Wide showing the table and light fixture", "Connection to the kitchen or living area"],
              ["Primary suite", "Bedroom from two angles, bath vanity, shower or tub", "Walk-in closet, sitting area, the view from the windows"],
              ["Other bedrooms", "One wide each, from the doorway or a corner", "A second angle for large or staged rooms"],
              ["Other bathrooms", "Vanity and mirror", "Shower or tub when it's updated"],
              ["Office, den, and bonus rooms", "One wide each", "Built-ins, media room, gym"],
              ["Laundry, mudroom, and garage", "One wide each, if the agent wants them", "Storage, workshop, EV charger"],
              ["Details", "Only what the agent asked for", "Finishes, fixtures, hardware, smart-home features"],
            ],
          },
          {
            type: "p",
            text: "Keep the camera at a consistent height, keep vertical lines straight, and check mirrors, windows, and glossy appliances for your own reflection before every frame. Moving through the home in the same order every time (for example front to back, top floor to bottom) is the simplest way to never miss a room.",
          },
        ],
      },
      {
        id: "shot-counts",
        title: "How many photos per listing? Shot counts by home size",
        blocks: [
          {
            type: "p",
            text: "There's no standard number. The ranges below are common practice for a standard listing package, not survey data. The package the agent ordered, the home itself, and your MLS photo limit decide the final count.",
          },
          {
            type: "table",
            caption: "Common photo counts by home size (practice ranges, not survey data)",
            columns: ["Home size", "Delivered photos", "Where the shots go"],
            rows: [
              ["Condo or under 1,500 sq ft", "15 to 25", "4 to 6 exterior and view shots, 1 to 2 per room, a few details"],
              ["1,500 to 2,500 sq ft", "25 to 35", "5 to 8 exterior shots, 2 per main room, 1 per secondary room, 3 to 5 details"],
              ["2,500 to 4,000 sq ft", "35 to 50", "8 to 10 exterior shots, 2 to 3 per main room, more details and amenities"],
              ["Over 4,000 sq ft or luxury", "50 or more", "Grounds, amenities, and lifestyle details; quote these individually"],
            ],
            note: "Starting points to adapt to your packages and market.",
          },
          {
            type: "p",
            text: "Check your MLS before you promise a number: each MLS sets its own photo limit, and agents want their best shots to fit within it. Extra photos are still useful for property websites and social posts. If you price by home size, match these bands to your [real estate photography pricing template](/resources/real-estate-photography-pricing-template) so the photo count and the price come from the same sheet.",
          },
        ],
      },
      {
        id: "exterior",
        title: "Exterior shot list",
        blocks: [
          {
            type: "list",
            items: [
              "Front elevation straight on, then from each front corner at about 45 degrees.",
              "Front entry and door, with the door closed and the mat straight.",
              "Street view and curb appeal, plus the garage and driveway once cars are moved.",
              "Rear elevation, and the backyard wide from each corner.",
              "Patio, deck, porch, pool, spa, or outdoor kitchen.",
              "Landscaping, views, and community amenities the agent wants featured.",
            ],
          },
          {
            type: "p",
            text: "The front usually looks best with the sun on it or behind you. Check which way the house faces on a map before you choose the time slot, and shoot the front first if the light is right when you arrive.",
          },
        ],
      },
      {
        id: "drone",
        title: "Drone shot list",
        blocks: [
          {
            type: "p",
            text: "Aerials show what ground photos can't: the lot, the roofline, and what's nearby, such as water, parks, or downtown. In the US, paid drone flights fall under the FAA's Part 107 rules, so check the airspace and any authorization you need before you confirm the time.",
          },
          {
            type: "list",
            items: [
              "High front angle of the home, from about roof height and from higher up.",
              "Overhead (top-down) view of the lot.",
              "Rear and side angles that show yard size and privacy.",
              "Neighborhood context: the home in relation to water, parks, or main roads.",
              "Nearby amenities the agent wants to point out.",
              "A short aerial video clip, if it's part of the order.",
            ],
          },
          {
            type: "p",
            text: "To price aerials as an add-on from your own time and costs, try the free [drone photography pricing calculator](/tools/drone-photography-pricing-calculator).",
          },
        ],
      },
      {
        id: "twilight",
        title: "Twilight shot list",
        blocks: [
          {
            type: "p",
            text: "Twilight photos are taken just after sunset, while the sky still has color and the lights inside glow. The window is short, so be set up outside before the light starts to fade.",
          },
          {
            type: "list",
            items: [
              "Front elevation at dusk with every interior and exterior light on.",
              "Front from a corner angle as the sky darkens a little more.",
              "Backyard, patio, or pool at dusk, with pool and landscape lights on.",
              "Exterior lighting details: entry lights, path lights, outdoor kitchen.",
            ],
          },
          {
            type: "p",
            text: "Ask the seller to leave every light on and the blinds open in rooms that face the camera. Some photographers also sell virtual twilight, an edited daytime photo, at a lower price; make sure the order says which one the agent wants.",
          },
        ],
      },
      {
        id: "shoot-day-checklist",
        title: "Real estate photography checklist for shoot day",
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "The day before, confirm the address, access (lockbox, gate code, parking), and who will be on site.",
              "On arrival, walk the property and note rooms that need lights, blinds, or a quick tidy.",
              "Shoot the exterior while the light is right, then work through the interior in your fixed order.",
              "Shoot details and agent requests as you pass each room, not at the end.",
              "Fly the drone shots when weather and airspace allow.",
              "Compare your frames with the shot list, check focus and exposure, and back up your cards.",
              "Put furniture, blinds, and lights back as you found them, lock up, and confirm the delivery time with the agent.",
            ],
          },
          {
            type: "p",
            text: "After the shoot, the agent needs a fast way to get the files. Our guide to [real estate photo delivery software](/blog/best-real-estate-photography-delivery-software) compares the options, and [real estate photography booking software](/blog/best-real-estate-photography-booking-software) covers collecting the address and access details when the agent books.",
          },
        ],
      },
      {
        id: "prep-list",
        title: "Prep list to send agents and sellers",
        blocks: [
          {
            type: "p",
            text: "Send this a day or two before the shoot. A prepared home saves you time on site and in editing, and it's the one part of the shoot only the seller controls. The PDF has it as its own section, ready to forward.",
          },
          { type: "h3", text: "Inside the home" },
          {
            type: "list",
            items: [
              "Turn on every light, including lamps, and replace burnt-out bulbs with matching colors.",
              "Open blinds and curtains evenly.",
              "Clear kitchen counters, and hide dish soap, sponges, and towels.",
              "Clear magnets and papers off the fridge.",
              "Clear bathroom counters, close toilet lids, and tidy showers and tubs.",
              "Make the beds and straighten pillows.",
              "Put away personal photos, mail, and valuables.",
              "Hide pet bowls, beds, toys, and litter boxes.",
              "Turn off ceiling fans and TVs.",
            ],
          },
          { type: "h3", text: "Outside the home" },
          {
            type: "list",
            items: [
              "Move cars off the driveway and away from the front of the house.",
              "Put trash and recycling bins out of sight.",
              "Mow, sweep walkways, and tidy the yard.",
              "If twilight photos are booked, turn on pool, fountain, and landscape lights.",
            ],
          },
          { type: "h3", text: "On the day" },
          {
            type: "list",
            items: [
              "Plan for pets and occupants to be out during the shoot.",
              "Leave access details (lockbox, gate code, parking) with the agent.",
            ],
          },
        ],
      },
    ],
    inside: [
      { title: "Pre-shoot prep for the agent", body: "Lights on, blinds open, counters cleared, cars moved, pets and people out of frame." },
      { title: "Exterior shots", body: "Front elevation angles, back of the house, yard, outdoor living, and street context." },
      { title: "Interior, room by room", body: "Kitchen, living areas, bedrooms, bathrooms, and other spaces with the angles listings usually need." },
      { title: "Details and features", body: "Finishes, fixtures, and features worth highlighting." },
      { title: "Twilight and drone add-ons", body: "Dusk exteriors and aerial views when they're part of the order." },
      { title: "Final on-site check", body: "A last pass before you leave so nothing needs a return trip." },
    ],
    steps: [
      "Send the prep checklist to the agent a day or two before the shoot.",
      "Print the shot list or open the editable version on your phone.",
      "Work through exteriors first if the light is right, then interiors room by room.",
      "Add any agent requests to the notes section before you start.",
      "Do the final check before you pack up.",
    ],
    tips: [
      { title: "Make the agent your partner", body: "A prepared home saves you time on site and in editing. Sending the prep list early is the easiest win." },
      { title: "Shoot in a consistent order", body: "Moving through the property the same way every time makes it much harder to miss a room." },
      { title: "Keep it editable", body: "Adjust the list for your packages, and keep separate versions for photo-only and photo-plus-video orders." },
    ],
    faq: [
      { q: "What is a real estate photography shot list?", a: "It's the list of exterior, interior, detail, twilight, and drone shots you take at a listing, in the order you take them. Working from the same list at every shoot means no room or angle gets missed." },
      { q: "What should a real estate photography checklist include?", a: "A prep list for the seller, the exterior shots, every room with its must-have angles, details, any twilight or drone shots in the order, and a final check before you leave: focus, backups, lights, and locking up." },
      { q: "How many photos should a listing have?", a: "It depends on the home, the package the agent ordered, and your MLS photo limit. As a common practice range, not a rule, many photographers deliver 15 to 25 photos for a condo, 25 to 35 for a mid-size home, and 35 to 50 or more for large homes." },
      { q: "Can I customize the shot list?", a: "Yes. Download the Word version and add or remove rooms, angles, or notes." },
      { q: "Is drone photography included?", a: "There's a section for aerial shots when they're part of the order. Check what applies to flying at each property." },
    ],
    productBridge: {
      title: "Keep the shoot details with the listing",
      body: "In ShootPortal, the agent's request (address, services, preferred date, and project notes) lands as a project with the shoot time and delivery on the same record, and your messages with that agent stay in their portal, so shoot-day details aren't buried in a text thread.",
    },
  },
  "drone-photography-business-plan": {
    h1: "Drone photography business plan template",
    intro:
      "A guided business plan for commercial drone pilots. Each section has prompts that help you decide what you'll offer, who you'll serve, how you'll price, what it costs to run, and what you want the business to earn, in a document you can edit and share.",
    inside: [
      { title: "Executive summary", body: "A one-page snapshot of the business, written last." },
      { title: "Services", body: "The types of aerial work you'll offer and what's included." },
      { title: "Target customers and markets", body: "Prompts for real estate, construction, inspections, events, and other segments." },
      { title: "Pricing approach", body: "How you'll price jobs, packages, travel, and add-ons." },
      { title: "Equipment list", body: "A table for aircraft, batteries, cameras, and accessories." },
      { title: "Operations and compliance", body: "Prompts for certification, insurance, and safety procedures." },
      { title: "Marketing plan", body: "How customers will find you and why they'll choose you." },
      { title: "Costs and revenue goals", body: "Startup and monthly cost tables and a revenue goals worksheet." },
      { title: "Milestones", body: "What you want done in the first 30, 90, and 365 days." },
    ],
    steps: [
      "Download the document and work through the sections in order, skipping the executive summary.",
      "Fill in your equipment and cost tables with real numbers from quotes and receipts.",
      "Use your monthly costs and target income to set a revenue goal and a minimum job price.",
      "Write the executive summary last, once the rest is clear.",
      "Revisit the plan every few months as you learn which work is most profitable.",
    ],
    tips: [
      { title: "Pick a focus", body: "A clear primary market makes marketing, pricing, and equipment decisions much easier." },
      { title: "Count every recurring cost", body: "Insurance, software, and equipment replacement add up. They belong in every job's price." },
      { title: "Plan for weather", body: "Build reschedules into your calendar and terms from day one." },
    ],
    faq: [
      { q: "Do I need a business plan to start a drone business?", a: "Not always, but writing one forces the decisions that matter: who you serve, what you charge, and what it costs to operate." },
      { q: "Does the template cover FAA requirements?", a: "It includes prompts for certification, insurance, and safety, but it isn't legal advice. Check the requirements that apply to your operations and location." },
      { q: "How do I estimate my prices for the plan?", a: "Use the free drone photography pricing calculator with your planned costs and hours to see what each type of job needs to cost." },
    ],
    productBridge: {
      title: "Run the business side from day one",
      body: "ShootPortal handles the client side of drone work: request forms, estimates with travel fees, booking with open or offered flight times, video review, deposits and card payments, and delivery in a portal branded to your business.",
    },
  },
  "photography-client-questionnaire": {
    h1: "Photography client questionnaire: 40 questions by shoot type",
    intro:
      "A photography client questionnaire is a short form a client fills in before you quote, so you know the goals, deliverables, usage, schedule, access, budget, and who approves the work. Below are 40 questions grouped by shoot type (every client, real estate listings, drone and aerial, commercial and brand video, and events), plus a free Word and PDF form you can send as it is or edit.",
    guide: [
      {
        id: "every-client",
        title: "Photography client questionnaire: 10 questions for every client",
        blocks: [
          {
            type: "p",
            text: "Start every questionnaire with these. They cover the details you need to quote any job, and the free form below asks most of them already.",
          },
          {
            type: "list",
            ordered: true,
            items: [
              "What's your name, company or brokerage, and the best way to reach you?",
              "Who else should we copy on messages, and who pays the invoice?",
              "What is the project for, and what does a great result look like to you?",
              "Where will the photos or video be used: listing sites, your website, social media, print, or ads?",
              "What do you need delivered: number of photos, video length, formats, and aspect ratios?",
              "When do you need the final files, and is that date fixed?",
              "Which dates and times work for the shoot, and what's your backup date?",
              "Who will be on site, and how do we get in (keys, gate code, lockbox, parking)?",
              "Do you have examples of photos or video you like, or anything you don't want?",
              "What budget range are you working with, and who approves the final work?",
            ],
          },
        ],
      },
      {
        id: "real-estate",
        title: "Real estate listing questions",
        blocks: [
          {
            type: "p",
            text: "Agents order often, so keep these short. Many photographers ask them once per agent and then only ask about the property for repeat orders.",
          },
          {
            type: "list",
            ordered: true,
            start: 11,
            items: [
              "What's the property address, and is the home occupied, vacant, or staged?",
              "How big is the home (square feet, beds, baths), and are there outbuildings or acreage?",
              "When does the listing go live, and when do you need the photos for it?",
              "Which features must we show: views, kitchen upgrades, a pool, the lot?",
              "Is anything off limits, such as certain rooms, personal items, security systems, or neighboring homes?",
              "Will the seller prep the home using our prep list, or should we plan extra time?",
              "Do you want drone, video, twilight, a floor plan, or a 3D tour with the photos?",
              "Will pets or people be home during the shoot?",
              "Does your MLS or brokerage have photo limits, branding rules, or a rule about unbranded media?",
              "Who should receive the delivery link, and does anyone else need the files (a co-listing agent, stager, or builder)?",
            ],
          },
          {
            type: "p",
            text: "The answers feed straight into your [real estate photography shot list](/resources/real-estate-photography-shot-list), which also has the prep list to forward to the seller.",
          },
        ],
      },
      {
        id: "drone",
        title: "Drone and aerial questions",
        blocks: [
          {
            type: "p",
            text: "Drone jobs depend on the site and the airspace, so ask about the location in more detail than for ground photos. You still check the airspace yourself; the client's answers just tell you where to look.",
          },
          {
            type: "list",
            ordered: true,
            start: 21,
            items: [
              "What's the exact location, and what are the boundaries of the area to fly?",
              "What do you want to see from the air: the property, the lot lines, nearby amenities, or progress over time?",
              "Is this a one-time flight or a recurring one (weekly, monthly)?",
              "Do you know of any nearby airports, stadiums, or restricted areas?",
              "Who can give permission to take off and land on the property?",
              "Will people, vehicles, or an event be on site during the flight?",
              "Do you need photos, video, or both, and do you want the raw footage?",
              "If weather delays the flight, how flexible is your deadline?",
            ],
          },
          {
            type: "p",
            text: "Once you know the scope, the free [drone photography pricing calculator](/tools/drone-photography-pricing-calculator) turns your hours and travel into a price and a quote.",
          },
        ],
      },
      {
        id: "brand-video",
        title: "Commercial and brand video questions",
        blocks: [
          {
            type: "p",
            text: "Brand and commercial video has more people involved and more ways to go over budget, so pin down the message, the versions, and the review process before you quote.",
          },
          {
            type: "list",
            ordered: true,
            start: 29,
            items: [
              "What's the main message, and who is the audience?",
              "How long should the finished video be, and in which versions (16:9, 9:16 for social, shorter cut-downs)?",
              "Will there be people on camera, interviews, or voiceover, and who arranges releases?",
              "Do you have brand guidelines, logos, fonts, or music we need to use?",
              "Where and for how long will the video run: your website, paid ads, broadcast, or trade shows?",
              "How many rounds of changes do you expect, and who gives the feedback?",
              "Do any locations need a permit or permission to film?",
            ],
          },
          {
            type: "p",
            text: "Question 34 matters most for your margin. Agree on the number of revision rounds in writing, and collect feedback in one place: [video review and approval software](/video-review-approval-software) lets clients comment at the exact moment in the video instead of in a long email.",
          },
        ],
      },
      {
        id: "events",
        title: "Event questions",
        blocks: [
          {
            type: "list",
            ordered: true,
            start: 36,
            items: [
              "What's the event schedule, and which moments must be covered?",
              "Who are the key people we need photos of, and who can point them out?",
              "Does the venue have rules about flash, drones, or where we can stand?",
              "How fast do you need images: a few the same day for social, or the full gallery later?",
              "Who is our contact on the day, and where should we check in?",
            ],
          },
        ],
      },
      {
        id: "shootportal",
        title: "What ShootPortal collects (and what it doesn't)",
        blocks: [
          {
            type: "p",
            text: "To be clear: client questionnaires are not a ShootPortal feature. You can't build or send a custom questionnaire from it. What it has is a request form (the Book a Shoot page on your ShootPortal website), which collects the basics: the client's name, email, phone, and company, the property address with address lookup, the services they want from your catalog, a preferred date, and project notes.",
          },
          {
            type: "p",
            text: "The request becomes a project and a client record, so you can ask the follow-up questions from this list in a message to that client (messages are text only), or email them the free form below. ShootPortal's [client portal for photographers](/photography-client-portal) keeps your messages with the client, the project files, and the delivery in one place.",
          },
        ],
      },
    ],
    inside: [
      { title: "Contact details", body: "Who you're working with and the best way to reach them." },
      { title: "Project goals", body: "What the photos or video need to achieve and where they'll be used." },
      { title: "Deliverables and usage", body: "Formats, quantities, and how the client plans to use the images." },
      { title: "Schedule and access", body: "Dates, time windows, keys or codes, parking, and on-site contacts." },
      { title: "Location details", body: "Address, rooms or areas to include, and anything to avoid." },
      { title: "Style references", body: "Links or examples the client likes." },
      { title: "Budget and approvals", body: "A budget range and who signs off on the final work." },
    ],
    steps: [
      "Download the editable version and add your business name.",
      "Remove any sections that don't apply to the type of work you do.",
      "Send it to new clients after the first conversation and before you quote.",
      "Use the answers to build an accurate quote and a shot list.",
      "Keep the completed questionnaire with the project for reference.",
    ],
    tips: [
      { title: "Ask about usage early", body: "Knowing where images will appear shapes deliverables, formats, and sometimes price." },
      { title: "Find the decision maker", body: "Knowing who approves the work prevents late surprises in review." },
      { title: "Keep it short for repeat clients", body: "Trim the questionnaire for clients you work with often." },
    ],
    faq: [
      { q: "When should I send a client questionnaire?", a: "After the first conversation and before you send a quote, so the quote reflects what the client actually needs." },
      { q: "Can clients fill it in digitally?", a: "Yes. Send the Word version to fill in, or share it as a Google Doc. A printable PDF is included too." },
      { q: "Does it work for video and drone projects?", a: "Yes. The deliverables, schedule, and location sections apply to video and aerial work as well, and the drone and brand video questions on this page add the details those jobs need." },
      { q: "What questions should I ask a photography client?", a: "Start with the goal, where the images will be used, what needs to be delivered and by when, the shoot date and access, style references, budget, and who approves the work. Then add the questions for the type of shoot." },
      { q: "Is the downloadable form the same as the 40 questions?", a: "The Word and PDF form covers the core questions in a general layout. Copy the shoot-type questions from this page into the Word version to make a form for the work you do." },
      { q: "Does ShootPortal have a client questionnaire feature?", a: "No. ShootPortal's request form collects the client's contact details, address, chosen services, preferred date, and notes, and creates the project. For anything more, send your own questionnaire, such as this free template." },
    ],
    productBridge: {
      title: "Collect project details as the request comes in",
      body: "ShootPortal's branded request form captures the client's contact details, address, chosen service, preferred date, and notes, and creates the project and client record automatically, so the project's files and your messages with that client stay in one portal.",
    },
  },
  "photography-project-workflow-checklist": {
    h1: "Photography project workflow checklist",
    intro:
      "A checklist for every stage of a photography job, from first inquiry through estimate, booking, shoot day, editing, review, payment, delivery, and follow-up, plus an editable spreadsheet tracker so you can see where every project stands.",
    inside: [
      { title: "Inquiry and estimate", body: "Respond, qualify, gather details, and send a clear estimate." },
      { title: "Booking and pre-shoot", body: "Confirm the date, take a deposit, and prepare the client and location." },
      { title: "Shoot day", body: "Gear, shot list, and on-site checks." },
      { title: "Editing and review", body: "Cull, edit, send for review, and handle revisions." },
      { title: "Payment and delivery", body: "Collect the balance, deliver final files, and confirm receipt." },
      { title: "Follow-up", body: "Thank the client and ask for feedback or referrals." },
      { title: "Project tracker spreadsheet", body: "One row per project with a status for each stage." },
    ],
    steps: [
      "Print the checklist, or keep it open while you set up your own process.",
      "Download the tracker spreadsheet and add one row per active project.",
      "Update each project's status as it moves through the stages.",
      "Review the tracker weekly to spot jobs waiting on you or on the client.",
      "Adjust the steps to match how your business works.",
    ],
    tips: [
      { title: "Write the process down once", body: "A written workflow is the first step to delegating, automating, or simply not forgetting." },
      { title: "Watch the handoffs", body: "Jobs stall between stages, like after the shoot or after delivery, so check those first." },
      { title: "Separate automatic from manual", body: "Know which steps a tool can handle and which need your judgment." },
    ],
    faq: [
      { q: "What are the stages of a photography workflow?", a: "Inquiry, estimate, booking, pre-shoot preparation, the shoot, editing, client review, payment, delivery, and follow-up. The checklist covers each one." },
      { q: "Can I edit the tracker?", a: "Yes. The spreadsheet opens in Excel, Google Sheets, and Numbers, and you can add columns or stages." },
      { q: "How is this different from workflow software?", a: "The checklist and tracker help you organize the work by hand. Workflow software connects the stages so information carries from one step to the next." },
    ],
    productBridge: {
      title: "Run every stage on one project",
      body: "ShootPortal follows the same workflow: request, estimate, schedule, shoot, review, pay, deliver. Some hand-offs run on their own, like creating the project from a request or moving it to Delivered when the final payment clears, and every step stays on one record.",
    },
  },
};
