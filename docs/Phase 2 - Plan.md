Smart choice. That's the path with the best learning-to-output ratio — you build real skills while shipping something impressive, and AI handles the syntax gaps. Let me map out exactly how this would work.

---

## The Claude Code + Cursor Workflow

Here's the reality of how this combo works in practice:

**Cursor** is your IDE — you write code in it, and it has Claude/GPT built in. You highlight code, ask "make this animate on scroll," and it rewrites the block. You describe a component in plain English, it scaffolds it. You paste an error, it fixes it. It's like pair programming with someone who never gets tired.

**Claude Code** (the terminal tool) is your architect — it can scaffold entire project structures, refactor across multiple files, set up build systems, debug complex issues, and reason about your codebase holistically. It's better for "set up my entire React project with these routes and this folder structure" type tasks.

**You** are the product owner, content creator, and creative director. You decide what gets built, write the historical content, make design decisions, and QA everything. The AI writes the code, you steer the ship.

---

## Concrete Tech Stack Decision

For this specific project with AI-assisted development, I'd recommend:

**Next.js + React** — Cursor and Claude Code are both exceptionally good at React. Next.js gives you routing, image optimization, and static site generation out of the box. It deploys to Vercel in one click.

**Tailwind CSS** — AI coding tools generate Tailwind faster and more accurately than custom CSS. It's also easier for you to read and tweak — `text-2xl font-bold text-white` is almost plain English.

**Framer Motion** — For animations. Better React integration than GSAP, and Claude/Cursor generate excellent Framer Motion code because it's declarative (you describe _what_ you want, not _how_).

**Three.js via React Three Fiber (R3F)** — This is the key one. R3F lets you write 3D scenes as React components. Instead of imperative Three.js code (which is hard to learn), you write JSX like `<mesh><sphereGeometry /><meshStandardMaterial color="gold" /></mesh>`. AI tools are remarkably good at generating R3F code.

**MDX for content** — Your historical events live as markdown files with optional React components embedded. This means you can write content like a blog post but include interactive 3D viewers, charts, or maps inline. No CMS needed initially.

**Vercel for hosting** — Free tier is generous. Push to GitHub, it auto-deploys. Done.

---

## The 12-Week Roadmap

Here's a realistic schedule assuming 8–12 hours per week:

### Weeks 1–2: Foundation

What you do with Claude Code:

- "Set up a Next.js project with TypeScript, Tailwind, Framer Motion, and React Three Fiber. Create a folder structure for a timeline app with 13 eras, each containing multiple events stored as MDX files. Include a shared layout with sticky navigation."

Claude Code scaffolds your entire project in minutes. You'd get a working skeleton with routing, a data model for eras and events, and placeholder content.

What you do in Cursor:

- Start porting our existing 120+ events into MDX files, one per event, with frontmatter for metadata (date, era, tier, sources, tags)
- Build the homepage hero section — describe the design you want, Cursor generates it

What you learn:

- How Next.js file routing works
- How Tailwind classes map to CSS properties
- How to run a dev server and see changes live

### Weeks 3–4: Core Timeline Experience

This is where you build the main scroll-through-history experience. No 3D yet — just beautiful 2D with sophisticated animations.

Prompt Cursor with things like:

- "Create a vertical timeline component that renders era sections. Each era has a header with an animated accent color, a narrative paragraph, stat cards, and a list of expandable event cards. Use Framer Motion for staggered reveal animations as each section enters the viewport."
- "Add a sticky era navigation bar that highlights the current era based on scroll position, with a progress bar showing how far through the full timeline the user has scrolled."
- "Make the event cards expand smoothly when clicked, revealing detailed text, fact chips, and source citations. Add a subtle parallax effect to era headers."

What you learn:

- React component patterns (props, state, mapping data to UI)
- Framer Motion's `whileInView`, `AnimatePresence`, and layout animations
- Intersection Observer for scroll-triggered effects

### Weeks 5–6: Visual Polish & The "Wow" Layer

Now you start layering in what makes this _feel_ like Bruno Simon / Year of Greta territory:

**Era transitions** — Ask Cursor: "Between each era section, create a full-width visual transition. For the transition from Hunter-Gatherer to Agricultural Revolution, animate a landscape that shifts from wild terrain to cultivated fields using CSS gradients and SVG shapes."

**The Deep Time Scale Visualizer** — "Create a component that shows a 24-hour clock. As the user scrolls, the clock fills up, with labels showing where each era falls. All of recorded human history should occupy the last 27 seconds. Animate this with Framer Motion."

**Custom cursor and hover effects** — "Add a subtle custom cursor that changes based on which era the user is hovering over. In the Deep Origins, it's a small bone tool icon. In the Digital Age, it's a pixel cursor."

**Typography and color theming** — Each era shifts the page's color palette and typography weight. The prehistoric eras feel raw and earthy. Classical eras feel carved and architectural. Modern eras feel sharp and digital.

### Weeks 7–8: First 3D Elements

Here's where R3F comes in. You don't need to make the _whole site_ 3D — you add 3D _moments_ that punctuate the 2D experience:

**A rotating globe** showing human migration routes. Ask Cursor: "Create an R3F component showing a slowly rotating Earth with glowing dots marking key locations from the Deep Origins era (Chad, Ethiopia, Kenya). Draw animated arcs showing migration paths from Africa to Europe, Asia, and the Americas. Use a dark globe with subtle country outlines."

**3D artifact viewer** — "Build an R3F component that displays a 3D model (GLTF format) with orbit controls, letting the user rotate and examine it. Add ambient lighting and a subtle environment map." You can find free 3D scans of ancient artifacts from the British Museum, Smithsonian, and Sketchfab.

**Particle system for the Big Bang / Deep Time intro** — "Create a full-screen R3F scene with 10,000 particles that start compressed into a point and expand outward as the user scrolls, forming a galaxy-like spiral. This plays as the opening animation before the timeline begins."

What you learn:

- R3F basics (Canvas, mesh, geometry, materials, lights)
- Loading 3D models
- Connecting scroll position to 3D animation

### Weeks 9–10: Content Depth & Sources

This is content week. You already write well — now you're expanding from 120 events to 300+.

Use Claude (in conversation, not code) to help research and draft Tier 2 events:

- "Give me 10 significant events between 1200 BCE and 800 BCE that fill in the gap between the Bronze Age Collapse and the Axial Age. For each, provide the date, a one-line summary, a 150-word detailed description, 3 key facts, and the best academic source."

Then structure each as an MDX file and Cursor auto-formats them into your component system.

Add the **parallel tracks** — tag each event as Political, Science, Culture, Daily Life, or Environment. Build a filter UI.

Add the **source panel** — each event's citation links to the actual paper, book, or database where possible. Google Scholar links, JSTOR, museum collection pages.

### Weeks 11–12: Mobile, Performance, Launch

**Mobile optimization** — "Make the timeline fully responsive. On mobile, collapse the era navigation into a dropdown. Stack event cards vertically. Disable 3D elements on low-power devices and show static images instead."

**Performance** — "Add lazy loading for era sections so only the current and adjacent eras render their full content. Use Next.js Image component for optimized image loading. Add loading skeletons."

**SEO and sharing** — "Add Open Graph meta tags for each era so that sharing a link to the Ancient Civilizations section shows a preview card with the era's title, period, and a representative image."

**Launch** — Push to Vercel, connect your domain, share it.

---

## What You'd Have After 12 Weeks

A live website with:

- 300+ historical events across 13 eras
- Smooth scroll-driven animations and era transitions
- Expandable event cards with detailed descriptions, facts, and academic sources
- 2–3 3D interactive moments (globe, artifact viewer, particle intro)
- Era-based color theming and atmospheric design
- Search and filter by era, track, and keyword
- Fully responsive on mobile
- Proper academic sourcing throughout
- A custom domain and professional deployment

That's not Bruno Simon level — but it's genuinely portfolio-worthy, impressive, educational, and _shipped_. And it's a foundation you can keep building on for years.

---

## The First Session

If you wanted to start tonight, here's literally what you'd do:

1. Install Cursor (cursor.com) and Node.js if you haven't
2. Open terminal: `npx create-next-app@latest chronicle --typescript --tailwind --app`
3. Open the project in Cursor
4. Install dependencies: `npm install framer-motion @react-three/fiber @react-three/drei three`
5. Tell Cursor: "I'm building an interactive timeline of human history. Create a data file with 13 eras, each containing events with date, title, brief, detail, facts, and source fields. Use the following data..." — paste our existing dataset
6. Then: "Create the homepage with a hero section and a scrollable timeline rendering all eras and events"

Within an hour you'd have a working Next.js version of what we built today, ready to enhance.

---

Want me to create the actual project scaffolding — the folder structure, data files, and core components — so you can open it in Cursor and start building immediately? Or do you want to think about the domain name and branding direction first?