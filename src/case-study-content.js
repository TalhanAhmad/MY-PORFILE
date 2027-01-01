// Case-study copy for each project, keyed by project title.
// Draft copy: written from each project's summary. Replace with real details
// (client context, constraints, measured results) where you have them.

export const filters = [
  { key: 'all', label: 'All work' },
  { key: 'saas', label: 'SaaS & platforms' },
  { key: 'ai', label: 'AI products' },
  { key: 'commerce', label: 'E-commerce' },
  { key: 'edtech', label: 'EdTech' },
  { key: 'web', label: 'Websites & 3D' },
]

export const caseStudies = {
  OrderFront: {
    cats: ['saas', 'commerce'],
    problem: 'Restaurants lose margin to marketplace commissions and juggle separate tools for online orders, table service and kiosks, with no single view of how the business is doing.',
    solution: 'One platform for direct online ordering, QR table service and self-order kiosks, all fed by a shared menu and order stream, with analytics built on the same data.',
    process: [
      ['Map every journey', 'Guest, kitchen and owner flows mapped end to end before designing a single screen.'],
      ['One menu, every channel', 'A single menu and order model powers web, QR and kiosk, so a change lands everywhere at once.'],
      ['Analytics on live data', 'Dashboards read from the same orders, so reports match what the kitchen actually saw.'],
    ],
    outcome: 'Restaurants take orders directly across every channel and run the day from one place instead of stitching tools together.',
  },
  Funnelstudio: {
    cats: ['saas', 'ai', 'commerce'],
    problem: 'Landing pages need designers, copywriters and developers, so most brands launch only a few variants and guess at what converts.',
    solution: 'An AI workspace that writes pages in the brand’s own voice, runs A/B tests and publishes the winners without a developer hand-off.',
    process: [
      ['Capture the voice', 'Brand inputs turned into reusable guidance the AI writes from.'],
      ['Generate, then refine', 'AI drafts complete pages that teams polish in a visual editor.'],
      ['Test and launch', 'Variants go live side by side, so results decide what stays.'],
    ],
    outcome: 'Teams go from idea to a tested, live page without waiting on a design and development cycle, in copy that still sounds like them.',
  },
  ClearProfit: {
    cats: ['saas', 'commerce'],
    problem: 'Shopify shows revenue, but true profit hides across ad spend, product costs, shipping and fees, so merchants end up reconciling spreadsheets.',
    solution: 'A focused Shopify dashboard that brings revenue and every cost together and calculates profit automatically.',
    process: [
      ['Connect the data', 'Store, cost and performance data brought into one model.'],
      ['Calculate true profit', 'Fees, product costs and spend subtracted automatically, order by order.'],
      ['Keep it clear', 'One view that answers “am I making money?” at a glance.'],
    ],
    outcome: 'Merchants see real profit without manual spreadsheets and can act on it the same day.',
  },
  StudyStudio: {
    cats: ['ai', 'edtech', 'saas'],
    problem: 'Students need help outside class hours, and one-size-fits-all content doesn’t adapt to how each of them learns.',
    solution: 'A 24/7 AI study companion with guided coursework and tutoring that adapts to each student’s level and pace.',
    process: [
      ['Design the learning loop', 'Lessons, practice and feedback structured as one guided flow.'],
      ['Customisable tutoring', 'Students choose the subject, depth and style of help they want.'],
      ['Always available', 'Built to respond any time, on any device.'],
    ],
    outcome: 'Students get structured help whenever they study, not only when a tutor is free.',
  },
  'Veyah Studio': {
    cats: ['ai'],
    problem: 'People collect inspiration but struggle to turn it into a room plan they trust, and full interior design services are out of reach for many.',
    solution: 'A guided platform that pairs AI visualisation with designer-backed direction, moving from inspiration to a practical room plan.',
    process: [
      ['Guided intake', 'Style, room and budget captured through a simple step-by-step flow.'],
      ['AI visualisation', 'Concepts rendered so clients see the room before committing.'],
      ['Designer direction', 'Human expertise turns the concept into a plan that works in real life.'],
    ],
    outcome: 'Clients leave with a room plan they can act on, not just a mood board.',
  },
  'Spartan MMA Academy': {
    cats: ['web'],
    problem: 'Prospective members need to compare programmes, check schedules and understand memberships quickly, or interest fades before the first class.',
    solution: 'A high-impact website built around one journey: discover a programme, check the timetable and book a free trial.',
    process: [
      ['Lead with energy', 'Bold visuals and motion set the tone of the academy.'],
      ['Make schedules obvious', 'Programmes, times and memberships structured for fast scanning.'],
      ['One clear action', 'Every page points to the free-trial booking.'],
    ],
    outcome: 'Visitors go from curious to a booked trial in a few clicks.',
  },
  'JKD Pakistan': {
    cats: ['saas'],
    problem: 'An international sports organisation needs to manage students, memberships and administration in a way that keeps up with its growth.',
    solution: 'A complete digital platform with dedicated student and admin experiences on one shared backend.',
    process: [
      ['Two audiences, one system', 'Separate student and admin journeys built on shared data.'],
      ['Admin workflows', 'Records and operations moved into structured dashboards.'],
      ['Built to grow', 'A full-stack Next.js and TypeScript foundation ready for more members and regions.'],
    ],
    outcome: 'The organisation runs its members and operations from one platform it can keep growing.',
  },
  'Gym Management': {
    cats: ['saas'],
    problem: 'Gyms track memberships, attendance and daily operations across paper, spreadsheets and chats, which leads to missed renewals and unclear numbers.',
    solution: 'One workspace for members, attendance and daily operations, backed by a reliable PostgreSQL database.',
    process: [
      ['Model the gym', 'Members, plans, payments and check-ins designed as one data model.'],
      ['Daily tasks first', 'Fast screens for the work staff repeat every day.'],
      ['Reliable backend', 'A Node.js API and PostgreSQL keep every record consistent.'],
    ],
    outcome: 'Staff manage the whole gym from one clear, reliable workspace.',
  },
  'School Management': {
    cats: ['saas', 'edtech'],
    problem: 'Schools handle records, attendance and certificates by hand and reach parents through scattered messages.',
    solution: 'A connected academic suite for records, attendance and certificates, with automatic WhatsApp notifications to parents.',
    process: [
      ['Core records', 'Students, classes and staff structured in one place.'],
      ['Attendance & certificates', 'Daily attendance and certificate generation built into the workflow.'],
      ['Parent notifications', 'WhatsApp messages sent automatically from school events.'],
    ],
    outcome: 'Administration runs from one system, and parents stay informed without extra effort.',
  },
  'Apex App': {
    cats: ['saas'],
    problem: 'Investors need transactions, holdings and returns in one trustworthy place, and financial data demands strong security.',
    solution: 'A secure investment platform for tracking transactions, managing portfolios and monitoring returns.',
    process: [
      ['Security first', 'Authentication and data access designed before features.'],
      ['Portfolio clarity', 'Holdings and returns presented so they read at a glance.'],
      ['Clean API layer', 'A REST API keeps financial data consistent across the app.'],
    ],
    outcome: 'Investors follow their money in one secure, clear product.',
  },
  Planto: {
    cats: ['web'],
    problem: 'Sign-up and login are the first screens users see, yet they are often the most generic part of a product.',
    solution: 'A polished, responsive authentication experience with a dreamy, plant-inspired visual identity.',
    process: [
      ['Visual identity', 'A soft botanical art direction defined for the brand.'],
      ['Complete auth flows', 'Sign-up, login and every state designed as one system.'],
      ['Responsive detail', 'Layouts tuned for every screen size.'],
    ],
    outcome: 'A first impression that feels like the brand instead of a template.',
  },
  'Tomato Food Delivery': {
    cats: ['commerce', 'web'],
    problem: 'Hungry users want to find a dish and order fast; cluttered menus and long checkouts lose them.',
    solution: 'A responsive food-ordering experience with menu discovery, dish browsing and a streamlined cart.',
    process: [
      ['Browse by craving', 'Menu categories built for fast discovery.'],
      ['Frictionless cart', 'Adding, adjusting and reviewing items kept to a few taps.'],
      ['Mobile first', 'Designed for ordering on a phone.'],
    ],
    outcome: 'A short, clear path from menu to order.',
  },
  'Spylt 3D Experience': {
    cats: ['web'],
    problem: 'A product site has to stand out in a crowded market where flat pages all look the same.',
    solution: 'An immersive website that tells the product story through bold art direction, motion and interactive 3D.',
    process: [
      ['Art direction', 'A bold visual language defined for the brand.'],
      ['3D storytelling', 'Three.js scenes and GSAP scroll animation guide visitors through the product.'],
      ['Performance', 'Heavy visuals tuned to stay smooth.'],
    ],
    outcome: 'A memorable, interactive product story instead of a static page.',
  },
  'BASICS UK Academy': {
    cats: ['edtech'],
    problem: 'International doctors preparing for PLAB, UKMLA and GMC registration face a confusing path, with resources spread everywhere.',
    solution: 'An expert-led learning platform that brings exam preparation, registration guidance and NHS career support together.',
    process: [
      ['Map the journey', 'The route from exam to NHS role laid out step by step.'],
      ['Structured courses', 'Content organised by exam and stage.'],
      ['Easy to manage', 'A CMS lets the academy update courses without a developer.'],
    ],
    outcome: 'Doctors follow one clear path from exam prep to an NHS career.',
  },
  'Luxe Realty': {
    cats: ['web'],
    problem: 'High-end buyers expect a property experience as refined as the homes themselves.',
    solution: 'A refined discovery experience showcasing exceptional residences in sought-after locations.',
    process: [
      ['Editorial presentation', 'Listings shown with large imagery and restrained typography.'],
      ['Search that fits', 'Filters designed around how buyers actually look for homes.'],
      ['Responsive detail', 'A premium feel on every device.'],
    ],
    outcome: 'Residences presented with the polish buyers expect at this level.',
  },
  'Food Allergy Certified': {
    cats: ['edtech'],
    problem: 'Childcare centres need a trusted, practical way to train staff and prove they handle food allergies safely.',
    solution: 'A certification platform that helps centres build allergy-aware environments and show families they can be trusted.',
    process: [
      ['Clear certification path', 'The steps a centre must complete, laid out simply.'],
      ['Accessible by default', 'Content designed to be readable and usable for every staff member.'],
      ['Visible trust', 'Certification made easy for families to see.'],
    ],
    outcome: 'Centres can demonstrate allergy safety, and families gain confidence.',
  },
  'Dr. Izza Khan': {
    cats: ['web'],
    problem: 'People seeking therapy need to feel safe before they reach out; cold, complicated sites add friction at a sensitive moment.',
    solution: 'A calm, approachable digital practice for exploring therapy services and booking confidential consultations.',
    process: [
      ['Calm tone', 'Soft visuals and gentle copy that lower anxiety.'],
      ['Clear services', 'Therapy options explained in plain language.'],
      ['Simple booking', 'A short, confidential path to a consultation.'],
    ],
    outcome: 'Clients learn about the practice and book with confidence.',
  },
  'Social Circle': {
    cats: ['saas'],
    problem: 'Professionals who want meaningful work struggle to find social-sector roles on general job boards.',
    solution: 'A purpose-led careers platform connecting professionals with roles across the social sector.',
    process: [
      ['Mission-led listings', 'Roles presented with the purpose behind them.'],
      ['Search & discovery', 'Filters built around cause, role and location.'],
      ['Full-stack foundation', 'Next.js and TypeScript keep the platform fast and maintainable.'],
    ],
    outcome: 'Purpose-driven talent and social organisations find each other in one place.',
  },
  'CashFlow Innovator': {
    cats: ['saas', 'ai'],
    problem: 'Property teams juggle residents, payments, staff and investment work across many disconnected tools.',
    solution: 'An AI-enabled operations workspace that brings residents, payments, teams and investment workflows together.',
    process: [
      ['Unify operations', 'Residents, payments and teams in one data model.'],
      ['AI where it helps', 'AI assists with repetitive operational work.'],
      ['Investment workflows', 'Deal and portfolio tasks tracked alongside daily operations.'],
    ],
    outcome: 'Property operators run the whole business from one workspace.',
  },
  'Maison of Visuals': {
    cats: ['web'],
    problem: 'An agency working with global personal brands needs a site that proves its creative standard the moment it loads.',
    solution: 'A cinematic website presenting content strategy, production and social storytelling.',
    process: [
      ['Cinematic direction', 'Motion and film-like pacing set the tone.'],
      ['Services as stories', 'Strategy, production and social told through the work, not lists.'],
      ['Motion with restraint', 'Animation that supports the content without slowing it down.'],
    ],
    outcome: 'The site itself shows the quality clients can expect.',
  },
  Prospector: {
    cats: ['saas'],
    problem: 'Sales teams find leads in one tool, track them in another and follow up from memory.',
    solution: 'A focused prospecting product to discover, organise and act on sales opportunities.',
    process: [
      ['Discover', 'Finding new prospects made fast.'],
      ['Organise', 'Leads grouped and prioritised in one place.'],
      ['Act', 'Clear next steps, so no opportunity goes cold.'],
    ],
    outcome: 'Teams spend less time managing lists and more time selling.',
  },
  'Bath Reno': {
    cats: ['ai', 'web'],
    problem: 'Homeowners find it hard to picture a renovated bathroom, or know what it will cost, before talking to a contractor.',
    solution: 'An AI-powered platform to visualise designs, compare before-and-after transformations and get real-time pricing.',
    process: [
      ['Visualise', 'AI renders the new bathroom from the homeowner’s choices.'],
      ['Compare', 'Before and after, side by side.'],
      ['Price in real time', 'Costs update as options change.'],
    ],
    outcome: 'Homeowners reach a quote already knowing what they want and what it will cost.',
  },
}
