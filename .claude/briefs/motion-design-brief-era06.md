# Motion Design Brief — Era 6 · The Classical World (80 events)

Routing notes: `deriveMotionCategory(6, event)` runs keyword regexes specificity-first
over `title + brief + detail`; first match wins; ERA_DEFAULT[6] = `architecture`.
All recommendations assume each archetype derives its palette from the era accent
via `color.ts` (hsla, never solid white/black), so it must read on both
light (#F5F1ED) and dark (#06060b).

## Era 6 · "Homer and the Birth of Greek Literature" (c. 800 BCE)
- Current archetype: `cuneiform` (matches "literature", "epic", "alphabet", "book")
- Recommendation: KEEP
- The inscribing wedge/script motion reads accurately for the first written-down epics.
- Priority: low

## Era 6 · "The First Olympic Games" (776 BCE)
- Current archetype: `architecture` (ERA_DEFAULT — no keyword hits)
- Recommendation: KEEP
- No athletics archetype exists; a single one-off footrace does not justify bespoke against the global cap. The stepped-monument build is a neutral, dignified classical backdrop. Acceptable.
- Priority: low

## Era 6 · "The Traditional Founding of Rome" (753 BCE)
- Current archetype: `architecture` (ERA_DEFAULT; "boundary"/"city" do not match a keyword)
- Recommendation: KEEP
- Founding a city — the rising-courses architecture build is on-meaning.
- Priority: low

## Era 6 · "Greek Colonization of the Mediterranean" (c. 750 BCE)
- Current archetype: `compass` (matches "sailed", "sail"; compass beats migration in the routing order)
- Recommendation: KEEP
- Greeks sailing out to plant colonies across the sea — the navigation/voyage motion fits.
- Priority: low

## Era 6 · "The Nok Culture of West Africa" (c. 700 BCE)
- Current archetype: `forge` (matches "iron", "smelt")
- Recommendation: KEEP
- Iron-smelting communities; the forge/metallurgy motion reads correctly. Their terracotta sculpture is secondary and has no archetype.
- Priority: low

## Era 6 · "Zarathustra and the Rise of Zoroastrianism" (c. 660 BCE)
- Current archetype: `fire` (matches "fire" via "fire temples")
- Recommendation: KEEP
- A rare happy accident: fire temples are the literal emblem of the faith, so the flame motion is exactly right on both themes.
- Priority: low

## Era 6 · "The Fall of Nineveh and Assyria's Collapse" (612 BCE)
- Current archetype: `war` (matches "besieged", "siege", "sacked")
- Recommendation: KEEP
- A capital sacked by a coalition — war motion is accurate.
- Priority: low

## Era 6 · "Thales and the Birth of Greek Philosophy" (c. 600 BCE)
- Current archetype: `telescope` (matches "eclipse")
- Recommendation: REASSIGN
- `architecture` — Thales founding rational inquiry is not an astronomy event; the lone "predicted a solar eclipse" anecdote misroutes it to a starfield. Architecture (the era default, a building-of-structure metaphor) reads as "first foundations of thought" and is theme-neutral, while a starfield wrongly implies he was primarily an astronomer.
- Priority: medium

## Era 6 · "The Babylonian Exile of the Jews" (586 BCE)
- Current archetype: `war` (matches "besieged", "burned", "rebelled")
- Recommendation: KEEP
- The conquest and deportation of Jerusalem — war motion fits the precipitating event.
- Priority: low

## Era 6 · "Cyrus the Great: The Conqueror Who Freed the Slaves" (c. 550 BCE)
- Current archetype: `war` (matches "campaigns", "battle", "captured", "army")
- Recommendation: KEEP
- Ships a real image (Cyrus Cylinder), so the animation is fallback only; the conqueror framing makes war an acceptable backstop.
- Priority: low

## Era 6 · "Pythagoras and the Mathematics of the Cosmos" (c. 530 BCE)
- Current archetype: `architecture` (ERA_DEFAULT — no keyword hits)
- Recommendation: KEEP
- "Number governs all reality" / geometric harmony pairs naturally with the proportioned, gridded architecture build. No math archetype exists and one isn't worth a bespoke slot here.
- Priority: low

## Era 6 · "Buddha's Enlightenment: A Prince Who Chose Suffering" (c. 528 BCE)
- Current archetype: `cuneiform` (matches "texts", "written down", "recitation")
- Recommendation: BESPOKE
- New `enlightenment` archetype. The cuneiform wedge-script motion badly misreads one of history's most depicted spiritual moments as mere bookkeeping; no existing archetype evokes meditative awakening. Motion idea: a slow concentric bloom of light radiating from a single still point beneath a stylized Bodhi-leaf silhouette, with a faint ring of orbiting "thought" particles that gradually settle and go still (craving quieting). Primitives: SVG radial-gradient halo + animated `r` on concentric circles, a few bezier leaf paths, canvas-drawn drifting dots that decelerate to rest. Palette: era accent at low alpha for the leaf and rings, a brighter accent-tinted core glow. Legibility: the central glow uses mid-lightness accent hsla so it reads against #F5F1ED, while the rings get a raised-lightness stroke so they stay visible on #06060b. Reusable later for Mahavira/Jainism and other awakening/founding-faith events.
- Priority: high

## Era 6 · "The Roman Republic: How Farmers Built a Superpower" (509 BCE)
- Current archetype: `architecture` (matches "aqueducts"/"roads"/"construction" framing -> architecture)
- Recommendation: KEEP
- Roads, aqueducts, standardized building — architecture is the right metaphor for the Republic's infrastructure-driven expansion.
- Priority: low

## Era 6 · "Athenian Democracy: The Riskiest Experiment in History" (508 BCE)
- Current archetype: `architecture` (matches "Parthenon", "architecture")
- Recommendation: KEEP
- Democracy paired with the Parthenon/Acropolis imagery — architecture build reads as the civic monument of democracy. Theme-neutral.
- Priority: low

## Era 6 · "Cleisthenes' Reforms: The Actual Birth of Democracy" (508 BCE)
- Current archetype: `architecture` (ERA_DEFAULT; "tribes"/"council" no keyword)
- Recommendation: KEEP
- Same civic-foundation framing as the sibling democracy event; consistent and accurate enough.
- Priority: low

## Era 6 · "Confucius: The Teacher Nobody Would Hire" (c. 500 BCE)
- Current archetype: `architecture` (ERA_DEFAULT; no clean keyword — "Warring" does not match the war regex)
- Recommendation: KEEP
- His teachings becoming the structural foundation of Chinese governance maps acceptably to the architecture "building of institutions" motion. No teacher/philosophy archetype exists; not bespoke-worthy.
- Priority: low

## Era 6 · "Panini and the Science of Sanskrit Grammar" (c. 500 BCE)
- Current archetype: `architecture` (ERA_DEFAULT; "grammar"/"language"/"rules" do not match a keyword)
- Recommendation: REASSIGN
- `cuneiform` — Panini's near-algorithmic rule system is fundamentally about formal written/linguistic structure; the inscribing-script motion reads truer than a generic monument build. On both themes the wedge strokes use accent hsla and are already proven legible.
- Priority: low

## Era 6 · "The Olmec Legacy and Early Mesoamerica" (c. 500 BCE)
- Current archetype: `architecture` (ERA_DEFAULT; "ceremonial centers"/"colossal heads" — no keyword)
- Recommendation: KEEP
- Colossal basalt heads and ceremonial centers — monument-building motion fits the Olmec material legacy.
- Priority: low

## Era 6 · "The Battle of Marathon: The Run That Saved Democracy" (490 BCE)
- Current archetype: `war` (matches "battle", "army", "soldiers")
- Recommendation: KEEP
- Ships a real image; war is the correct fallback for the battle.
- Priority: low

## Era 6 · "Thermopylae and Salamis: Three Hundred and the Fleet That Saved Greece" (480 BCE)
- Current archetype: `war` (matches "battles", "army", "naval"/"fleet")
- Recommendation: KEEP
- Both a land last-stand and a naval battle — war is accurate. (Salamis is naval, but war beats compass in routing order and better fits the decisive battle.)
- Priority: low

## Era 6 · "Mahavira and the Founding of Jainism" (c. 480 BCE)
- Current archetype: `architecture` (ERA_DEFAULT; "soul"/"nonviolence" no keyword)
- Recommendation: REASSIGN
- `enlightenment` (the new Buddha bespoke) — a near-contemporary founding-of-faith / liberation-through-discipline event that the meditative-bloom motion captures far better than a stone monument. Reuses the same theme-tested palette (mid-lightness core for light bg, raised-lightness rings for dark bg); no new asset needed.
- Priority: medium

## Era 6 · "Herodotus and the Invention of History" (c. 450 BCE)
- Current archetype: `cuneiform` (matches "writing"/"recorded")
- Recommendation: KEEP
- The first systematic written inquiry into the past — inscribing-script motion is on-meaning.
- Priority: low

## Era 6 · "The Parthenon: Democracy's Greatest Monument" (447 BCE)
- Current archetype: `architecture` (matches "temple", "monument", "Parthenon", "columns")
- Recommendation: KEEP
- The canonical architecture event of the era; ships a real image too. Perfect fit.
- Priority: low

## Era 6 · "The Peloponnesian War Begins" (431 BCE)
- Current archetype: `war` (matches "war", "army")
- Recommendation: KEEP
- A 27-year war — war motion is exactly right.
- Priority: low

## Era 6 · "Hippocrates and the Birth of Medicine" (c. 400 BCE)
- Current archetype: `medical` (matches "medicine", "disease", "physician")
- Recommendation: KEEP
- The founding of clinical medicine — medical archetype is precisely correct.
- Priority: low

## Era 6 · "Sun Tzu and The Art of War" (c. 400 BCE)
- Current archetype: `war` (matches "war", "military", "battles")
- Recommendation: KEEP
- A military strategy treatise — war motion fits.
- Priority: low

## Era 6 · "The Trial of Socrates: Philosophy's First Martyr" (399 BCE)
- Current archetype: `architecture` (ERA_DEFAULT; "trial"/"jury"/"hemlock" no keyword)
- Recommendation: KEEP
- Ships a real image (David's Death of Socrates), so animation is fallback only; architecture is a neutral acceptable backstop. Not worth a bespoke "trial" archetype against the cap.
- Priority: low

## Era 6 · "Plato Founds the Academy" (387 BCE)
- Current archetype: `architecture` (ERA_DEFAULT; "school"/"geometry" no keyword)
- Recommendation: KEEP
- Founding an enduring institution — the architecture build doubles nicely as "the Academy raised." Theme-neutral.
- Priority: low

## Era 6 · "The Library of Alexandria: The Dream of Universal Knowledge" (331 BCE)
- Current archetype: `cuneiform` (matches "library", "scrolls")
- Recommendation: KEEP
- A library of scrolls — the script/inscription motion reads as accumulating written knowledge. Ships a real image as well.
- Priority: low

## Era 6 · "Alexander the Great: Conquest as Cultural Revolution" (334-323 BCE)
- Current archetype: `war` (matches "conquered", "army", "battle")
- Recommendation: KEEP
- A decade of conquest — war is the right fallback.
- Priority: low

## Era 6 · "Euclid's Elements and the Foundation of Geometry" (c. 300 BCE)
- Current archetype: `architecture` (ERA_DEFAULT; "geometry"/"axioms"/"theorems" no keyword)
- Recommendation: KEEP
- Geometry built from axioms maps strongly to the gridded, proportional architecture construction — arguably the single best metaphorical match in the era. Theme-neutral.
- Priority: low

## Era 6 · "Ashoka's Edicts: A Warrior King's Public Apology" (268 BCE)
- Current archetype: `war` (matches "conquest", "killed", "military")
- Recommendation: KEEP
- The Kalinga war is the precipitating event; war frames the turning point. Acceptable fallback; a sibling event (c.260 BCE) carries the edict/peace reading.
- Priority: low

## Era 6 · "The Punic Wars: When Hannibal Brought Elephants Over the Alps" (264 BCE)
- Current archetype: `war` (matches "wars", "army", "battle", "siege")
- Recommendation: KEEP
- Ships a real image; war is correct.
- Priority: low

## Era 6 · "Ashoka's Transformation: The Emperor Who Chose Peace" (c. 260 BCE)
- Current archetype: `war` (matches "war", "conquest", "conquering")
- Recommendation: REASSIGN
- `cuneiform` — unlike the sibling edict event, this one's meaning is the rejection of war and the carved moral proclamations ("rock edicts", "carved across the subcontinent"). The inscribing-script motion captures the public-message campaign; war motion actively contradicts the "chose peace" headline. Both archetypes already read on light and dark via accent hsla.
- Priority: medium

## Era 6 · "Maya Civilization: Astronomers of the Jungle" (c. 250 BCE)
- Current archetype: `telescope` (matches "astronomers", "eclipses"; "astronom")
- Recommendation: KEEP
- Maya astronomers tracking Venus and eclipses — the twinkling-starfield telescope motion is genuinely on-meaning (they observed without telescopes, but the celestial-tracking metaphor holds). Theme-neutral starfield works on both.
- Priority: low

## Era 6 · "Archimedes and the Mathematics of the Physical World" (c. 250 BCE)
- Current archetype: `war` (matches "siege", "catapults", "legions")
- Recommendation: REASSIGN
- `architecture` — Archimedes is remembered for levers, buoyancy, pi, and proto-calculus; the war-machine siege is a sidebar. The war motion misframes a mathematician as a general. Architecture (proportion/geometry build) reads as his mathematical structure and stays theme-neutral. (Not bespoke: Euclid-class math is already handled acceptably by architecture.)
- Priority: medium

## Era 6 · "The Parthian Empire Rises in Persia" (c. 250 BCE)
- Current archetype: `war` (matches "army", "cavalry"/"cataphracts", "annihilating a Roman army")
- Recommendation: KEEP
- A mounted-archer empire that fought Rome — war motion fits.
- Priority: low

## Era 6 · "Eratosthenes Measures the Earth" (c. 240 BCE)
- Current archetype: `cuneiform` (matches "library"/"librarian")
- Recommendation: REASSIGN
- `telescope` — measuring the Earth's circumference via shadow geometry is a cosmological/astronomical feat, not a writing event; the "chief librarian" mention misroutes it. The telescope starfield/celestial motion reads as cosmic measurement and is legible on both backgrounds. (Architecture/geometry is a fallback option, but the global-scale, sun-angle subject leans celestial.)
- Priority: medium

## Era 6 · "Qin Shi Huang: The Emperor Who Unified China" (221 BCE)
- Current archetype: `war` (matches "army" first, ahead of the "Great Wall" architecture keyword)
- Recommendation: KEEP
- Unification by conquest plus the terracotta army; ships a real image. War is the right fallback.
- Priority: low

## Era 6 · "The Han Dynasty: China's Classical Golden Age" (206 BCE)
- Current archetype: `compass` (the routing catches "magnetic compass" before the trade keywords)
- Recommendation: REASSIGN
- `trade` — the compass is just one listed Han invention; the event's meaning is a civilization-defining dynasty whose Silk Road commerce, paper, and examination system dominate. The trade/exchange motion reads truer than a navigation/voyage scene. Trade motion uses accent hsla and reads on both themes.
- Priority: medium

## Era 6 · "The Silk Road: Trade Routes Across the Known World" (c. 200 BCE - 200 CE)
- Current archetype: `compass` (the listed-technology "compass" is caught before the trade keywords)
- Recommendation: REASSIGN
- `trade` — the headline literally is "Trade Routes"; the meaning is networked exchange of goods, ideas, and disease, not navigation. The "compass" keyword (a traded technology) misroutes it. Trade motion is the accurate metaphor and is theme-neutral. (Network would also fit conceptually, but trade is the closest existing archetype.)
- Priority: medium

## Era 6 · "The Rosetta Stone Era: When Egypt Became Greek" (c. 200 BCE)
- Current archetype: `cuneiform` (matches "hieroglyphic", "script", "inscribed")
- Recommendation: KEEP
- A trilingual inscribed decree that unlocked hieroglyphs — the inscribing-script motion is exactly on-meaning. Ships a real image too.
- Priority: low

## Era 6 · "The Chavin Culture of the Andes" (c. 200 BCE)
- Current archetype: `architecture` (matches "temple", "stone temple", "ceremonial center")
- Recommendation: KEEP
- A stone ceremonial temple complex — architecture motion fits.
- Priority: low

## Era 6 · "The Antikythera Mechanism" (c. 150 BCE)
- Current archetype: `telescope` (matches "celestial"/"eclipses"/"planets"; "astronom")
- Recommendation: BESPOKE
- New `gears` archetype. The Antikythera mechanism is uniquely a geared analog computer; the telescope starfield captures "celestial" but not the device's defining quality — interlocking precision bronze gearwork — and no existing archetype shows machinery of this kind (industry shows factories/smoke, circuit shows electronics). Motion idea: 3-5 meshed toothed wheels rotating at coupled ratios, one large hand-crank wheel driving the train, with a faint pointer sweeping a dial. Primitives: SVG <g> gear paths (procedurally generated radial tooth shapes) with transform: rotate keyframes at gear-ratio-locked speeds; thin dial arcs. Palette: era accent hsla for gear rings (mid-lightness fill, higher-lightness tooth edges). Legibility: gear fills at ~55% lightness read on #F5F1ED, while higher-lightness tooth strokes and the dial keep contrast on #06060b. Highly reusable for clockwork/mechanism events in later eras.
- Priority: high

## Era 6 · "The Destruction of Carthage: The End of an Alternative" (146 BCE)
- Current archetype: `war` (matches "siege", "burned", "legions", "enslaved")
- Recommendation: KEEP
- A city besieged and burned; ships a real image. War fits.
- Priority: low

## Era 6 · "Emperor Wu Expands Han China" (141 BCE)
- Current archetype: `war` (matches "armies", "military", "campaigns")
- Recommendation: KEEP
- Military expansion of Han borders — war motion fits.
- Priority: low

## Era 6 · "The Nazca Lines of Peru" (c. 100 BCE)
- Current archetype: `architecture` (ERA_DEFAULT; "geoglyphs"/"lines"/"figures" no keyword)
- Recommendation: KEEP
- Earth-etched monumental figures — architecture (large-scale human construction) is an acceptable neutral fallback. A bespoke "geoglyph line-draw" would be lovely but does not clear the global cap against stronger candidates.
- Priority: low

## Era 6 · "Roman Law: The Code That Rules the Modern World" (c. 50 BCE)
- Current archetype: `architecture` (ERA_DEFAULT; "written legal code"/"tables" no exact keyword)
- Recommendation: REASSIGN
- `cuneiform` — Roman law's meaning is codified, publicly inscribed text (the Twelve Tables literally displayed for citizens; Justinian's written Corpus). The inscribing-script motion reads as "law written down for all," better than a generic building. Ships a real image (manuscript) as primary anyway; this is fallback. Legible on both themes via accent hsla wedges/strokes.
- Priority: low

## Era 6 · "The Assassination of Caesar: The Murder That Killed a Republic" (44 BCE)
- Current archetype: `war` (matches "civil war")
- Recommendation: KEEP
- The assassination triggered 17 years of civil war — war motion is an acceptable fallback for the political violence. (A "betrayal/dagger" bespoke is tempting but not cap-worthy.)
- Priority: low

## Era 6 · "Cleopatra VII: The Last Queen of an Ancient World" (44 BCE)
- Current archetype: `war` (matches "Actium" battle, "campaigns")
- Recommendation: KEEP
- Ships a real image (bust), so animation is fallback. War is a weak-but-acceptable backstop given the Actium framing; not worth bespoke.
- Priority: low

## Era 6 · "Augustus and the Pax Romana: 200 Years of Relative Peace" (27 BCE)
- Current archetype: `war` (matches "defeated", "Actium"/"battle", "civil wars", "army")
- Recommendation: KEEP
- Ships a real image. The rise of Augustus came through war (Actium); acceptable fallback. (The "peace" theme would suit architecture, but the image carries the card.)
- Priority: low

## Era 6 · "The Moche Civilization of Coastal Peru" (c. 1 CE)
- Current archetype: `agriculture` (matches "crops", "canal"/"cultivate")
- Recommendation: KEEP
- Desert canal irrigation to grow crops — agriculture motion fits the defining hydraulic-engineering achievement.
- Priority: low

## Era 6 · "The Battle of the Teutoburg Forest" (9 CE)
- Current archetype: `war` (matches "legions", "ambush", "army", "soldiers")
- Recommendation: KEEP
- A legion-destroying ambush — war motion is correct.
- Priority: low

## Era 6 · "Jesus of Nazareth: The Execution That Created a World Religion" (c. 30 CE)
- Current archetype: `architecture` (ERA_DEFAULT; "crucified"/"religion"/"preacher" no keyword)
- Recommendation: KEEP
- A neutral architecture fallback is acceptable for the founding-figure narrative; a religion-specific symbol risks both legibility and editorial issues. The `enlightenment` bloom is reserved for the meditative-awakening cluster; an execution narrative reads differently. Keep neutral.
- Priority: low

## Era 6 · "Paul's Mission: How a Tent-Maker Spread a Religion" (c. 30 CE)
- Current archetype: `architecture` (ERA_DEFAULT; "traveled"/"missions" do not match a keyword)
- Recommendation: REASSIGN
- `migration` — Paul's defining act is 16,000 km of travel establishing communities across the empire; the migration archetype's traveling/dispersal motion reads as the spread of the faith along Roman roads. Ships a real image (Saint Paul) as primary, so this is fallback. Migration motion is theme-neutral via accent hsla. (Network is conceptually close but migration is the established travel archetype.)
- Priority: low

## Era 6 · "Masada: The Fortress of Last Resort" (73 CE)
- Current archetype: `war` (matches "siege", "rebels", "legion", "besieged")
- Recommendation: KEEP
- A siege of a fortress; ships a real image. War fits.
- Priority: low

## Era 6 · "The Destruction of Pompeii: A City Frozen in Time" (79 CE)
- Current archetype: `architecture` (ERA_DEFAULT; "eruption"/"volcanic"/"ash" no keyword)
- Recommendation: BESPOKE
- New `eruption` archetype. Pompeii's destruction by a Plinian volcanic eruption has no representative archetype — architecture (building a monument) is the opposite of a city being buried, fire is a hearth flame not a volcanic column, and war does not apply. Motion idea: a rising ash-and-pumice plume billowing upward from a mountain silhouette, then settling into falling ash particles that gradually bury a faint town outline at the base. Primitives: canvas particle system (upward jet curving to lateral drift, then descent), an SVG mountain triangle, a low town-roofline silhouette. Palette: era accent hsla for the plume (denser/darker at base, dispersing toward the top) and falling particles; mountain in low-alpha accent. Legibility: plume particles use mid-to-high lightness accent hsla so the column reads against #06060b, with a slightly darkened base mass to hold form against #F5F1ED. Potentially reusable for other volcanic/catastrophe events. (One of Era 6's three bespoke slots; chosen over Nazca/athletics for being a singular, iconic, hard-to-fake catastrophe.)
- Priority: high

## Era 6 · "Roman Engineering: Roads, Aqueducts, and Concrete" (c. 100 CE)
- Current archetype: `architecture` (matches "construction"/"dome"/"Pantheon")
- Recommendation: KEEP
- Roads, aqueducts, concrete domes — the canonical architecture/engineering event; ships a real image. Perfect fit.
- Priority: low

## Era 6 · "The Colosseum: Where 50,000 Romans Watched Death for Entertainment" (c. 100 CE)
- Current archetype: `architecture` (matches "amphitheater"/"arena"/"construction")
- Recommendation: KEEP
- The Colosseum building itself; ships a real image. Architecture is exactly right.
- Priority: low

## Era 6 · "Paper Invented in Han China" (c. 100 CE)
- Current archetype: `cuneiform` (matches "writing material" -> "writing")
- Recommendation: KEEP
- Paper as a cheap writing material that spread literacy — the cuneiform inscribing/writing motion reads as "the written word made cheap." Acceptable. (A bespoke papermaking scene is not cap-worthy.)
- Priority: low

## Era 6 · "The Silk Road at Its Peak: From China to Rome" (c. 130 CE)
- Current archetype: `trade` (matches "trade"/"merchant"/"commerce"/"goods")
- Recommendation: KEEP
- Peak Silk Road commerce; ships a real image (map). Trade motion is the accurate metaphor, consistent with reassigning the earlier Silk Road event to trade.
- Priority: low

## Era 6 · "Ptolemy's Almagest and the Geocentric Universe" (c. 150 CE)
- Current archetype: `telescope` (matches "astronomical"/"celestial"/"planets"; "astronom")
- Recommendation: KEEP
- A geocentric model of the heavens — the celestial-tracking telescope starfield reads correctly on both themes. Epicycle circles would be a nice touch, but the existing starfield is accurate enough; not cap-worthy.
- Priority: low

## Era 6 · "Marcus Aurelius and the Stoic Emperor" (c. 180 CE)
- Current archetype: `war` (matches "invasions" -> "invasion")
- Recommendation: REASSIGN
- `cuneiform` — the event's meaning is the Meditations, a private written work of Stoic philosophy; the frontier campaigns are backdrop. The war motion misframes a contemplative writer-emperor as a warlord. The inscribing-script motion reads as "private notes written by night." Legible on both themes via accent hsla. (Architecture is an acceptable alternative; cuneiform is closer to "writing.")
- Priority: medium

## Era 6 · "Teotihuacan: The City of the Gods" (c. 200 CE)
- Current archetype: `architecture` (matches "Pyramid", "city", "temples")
- Recommendation: KEEP
- A monumental pyramid city; ships a real image. Architecture is exactly right.
- Priority: low

## Era 6 · "The Fall of the Han Dynasty" (220 CE)
- Current archetype: `war` (matches "civil war", "revolt", "Three Kingdoms")
- Recommendation: KEEP
- Collapse into civil war and the Yellow Turban revolt — war motion fits.
- Priority: low

## Era 6 · "Sassanid Persia: Rome's Greatest Rival" (c. 224 CE)
- Current archetype: `war` (matches "battle"/"captured the Roman Emperor"/"army")
- Recommendation: KEEP
- A rival empire defined here by its wars with Rome (capturing Valerian) — war is an acceptable fallback.
- Priority: low

## Era 6 · "Mani and the Spread of Manichaeism" (c. 240 CE)
- Current archetype: `trade` (matches "trade routes")
- Recommendation: KEEP
- A dualist religion that spread along trade routes from Rome to China — the trade/exchange motion reads as the faith propagating along commercial corridors. Acceptable fallback. (enlightenment is reserved for the meditative-awakening cluster; Manichaean cosmic-dualism is a different register.)
- Priority: low

## Era 6 · "Roman Citizenship: Who Gets to Be Roman?" (c. 250 CE)
- Current archetype: `war` (matches "military"/"soldiers"/"auxiliary")
- Recommendation: REASSIGN
- `cuneiform` — the Constitutio Antoniniana is a legal decree (inscribed on bronze tablets); its meaning is law/citizenship-as-status, not warfare. The "soldiers" mention misroutes it. The inscribing-script motion reads as a proclaimed edict, consistent with the Roman Law and Ashoka-edict reassignments. Legible on both themes.
- Priority: low

## Era 6 · "Constantine and Christianity: An Empire Changes Faith" (312 CE)
- Current archetype: `war` (matches "Battle of the Milvian Bridge", "conquer", "rival")
- Recommendation: KEEP
- The conversion turned on a battle (Milvian Bridge); war is an acceptable fallback for this pivot. Not bespoke-worthy.
- Priority: low

## Era 6 · "The Gupta Empire: India's Golden Age of Discovery" (c. 320 CE)
- Current archetype: `telescope` (matches "astronomical"/"Earth rotated"/"axis"; "astronom")
- Recommendation: REASSIGN
- `architecture` — the Gupta event's core is the decimal system, zero, and a golden age of discovery (math + art), not principally astronomy; the eclipse/axis mention misroutes it to a starfield. Architecture (the gridded, generative build) better suits "golden age of structured knowledge" and ships alongside a real image (Ajanta painting) as fallback. Theme-neutral, consistent with Euclid/Pythagoras handling.
- Priority: low

## Era 6 · "The Council of Nicaea Defines Christianity" (325 CE)
- Current archetype: `architecture` (ERA_DEFAULT; "creed"/"council"/"bishops" no keyword)
- Recommendation: KEEP
- The Nicene Creed as a defined institutional structure pairs acceptably with the architecture build (or cuneiform-script if read as written doctrine) — both neutral and theme-safe. Not bespoke-worthy.
- Priority: low

## Era 6 · "Constantinople: The City That Guarded Civilization" (330 CE)
- Current archetype: `architecture` (matches "walls"/"fortifications"/"Hagia Sophia"/"dome")
- Recommendation: KEEP
- A fortified capital city with the Hagia Sophia dome; ships a real image. Architecture is exactly right.
- Priority: low

## Era 6 · "The Kingdom of Aksum: Africa's Forgotten Empire" (c. 350 CE)
- Current archetype: `architecture` (matches "stelae"/"monolithic"/"monuments"; "monument")
- Recommendation: KEEP
- Giant monolithic stelae; ships a real image. Architecture (monument-raising) is exactly right.
- Priority: low

## Era 6 · "The Germanic Migrations: Rome's Slow-Motion Invasion" (c. 375 CE)
- Current archetype: `war` (matches "invasion"/"sacked Rome"/"legions"; war is checked before migration)
- Recommendation: REASSIGN
- `migration` — the headline and thesis are explicitly that these were refugee migrations (peoples pushed west by the Huns), not a conventional invasion; the "invasion"/"sacked" keywords misroute it to war. The migration archetype's dispersal/crossing motion matches the actual argument. Ships a real image (migration-route map) reinforcing this. Theme-neutral via accent hsla.
- Priority: medium

## Era 6 · "The Decline of Rome: Death by a Thousand Cuts" (c. 400 CE)
- Current archetype: `war` (matches "civil war"/"invasion"/"army")
- Recommendation: KEEP
- Decline through civil war, invasion, and instability; ships a real image (migration map). War is an acceptable fallback for the military-collapse framing.
- Priority: low

## Era 6 · "Kalidasa and the Golden Age of Sanskrit Poetry" (c. 400 CE)
- Current archetype: `cuneiform` (matches "poetry"/"poems"/"literature")
- Recommendation: KEEP
- Sanskrit poetry and drama — the inscribing-script/writing motion is on-meaning.
- Priority: low

## Era 6 · "Attila the Hun Invades the West" (451 CE)
- Current archetype: `war` (matches "invaded"/"battle"/"army"/"sacking")
- Recommendation: KEEP
- Hunnic invasions and the Catalaunian Plains battle — war motion fits.
- Priority: low

## Era 6 · "The Fall of Rome: Not with a Bang but a Whimper" (476 CE)
- Current archetype: `architecture` (ERA_DEFAULT; "deposed"/"general" no clean keyword)
- Recommendation: KEEP
- The understated fall of the Western Empire reads acceptably as architecture (an edifice ending) — theme-neutral. Not bespoke-worthy.
- Priority: low

## Era 6 · "Aryabhata and Indian Astronomy" (c. 480 CE)
- Current archetype: `telescope` (matches "astronomy"/"Earth rotates"/"eclipses"/"stars"; "astronom")
- Recommendation: KEEP
- An astronomer proposing a rotating Earth and predicting eclipses — the celestial starfield telescope motion is genuinely on-meaning and theme-neutral.
- Priority: low

## Era 6 · "Indian Mathematics: The Invention of Zero" (c. 500 CE)
- Current archetype: `architecture` (ERA_DEFAULT; "zero"/"decimal"/"numerals" no keyword)
- Recommendation: KEEP
- Ships a real image (Bakhshali manuscript), so animation is fallback. Architecture (the gridded, generative build) is a defensible neutral metaphor for a mathematical system, consistent with Euclid/Pythagoras handling. A bespoke "numerals/zero" scene would be elegant but does not clear the global cap over the eruption/gears/enlightenment trio.
- Priority: low
