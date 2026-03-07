// ============================================================================
// The Human Thread — Eras 1-4: Deep Origins through the Agricultural Revolution
// ============================================================================

export interface EventFact {
  text: string;
}

export type AnimationType =
  | "fire"
  | "wheel"
  | "cuneiform"
  | "forge"
  | "medical"
  | "printing-press"
  | "compass"
  | "telescope"
  | "dna"
  | "flight"
  | "atom"
  | "circuit"
  | "rocket";

export interface Model3D {
  path: string;
  name: string;
  scale?: number;
  position?: [number, number, number];
  credit: string;
  creditUrl?: string;
}

export interface HistoricalEvent {
  date: string;
  title: string;
  brief: string;
  detail: string;
  facts: [string, string, string];
  source: string;
  connections?: Array<{
    targetEraId: number;
    targetEventIndex: number;
    label: string;
  }>;
  image?: string;
  imageAlt?: string;
  imageCredit?: string;
  animation?: AnimationType;
  model3d?: Model3D;
}

export interface EraStat {
  label: string;
  value: string;
}

export interface Era {
  id: number;
  name: string;
  number: string;
  color: string;
  accent: string;
  period: string;
  tagline: string;
  narrative: string;
  stats: [EraStat, EraStat, EraStat];
  events: HistoricalEvent[];
}

// ============================================================================
// ERA 01: Deep Origins
// ============================================================================

const era01: Era = {
  id: 1,
  name: "Deep Origins",
  number: "01",
  color: "#2c1810",
  accent: "#b8864f",
  period: "7,000,000 – 300,000 years ago",
  tagline: "From the trees to the savanna, the long walk begins",
  narrative:
    "Somewhere in the forests of late Miocene Africa, a lineage of apes began walking upright — and nothing would ever be the same. Over nearly seven million years, our ancestors traded the safety of the canopy for the open savanna, developing bigger brains, nimbler hands, and the audacity to reshape stone into tools. They tamed fire, crossed continents, and slowly evolved the cognitive architecture that would one day build civilizations. This is the longest chapter in our story — a grinding, patient epic of adaptation measured not in centuries but in millions of years.",
  stats: [
    { label: "Population Peak", value: "~1M" },
    { label: "Duration", value: "6.7M Years" },
    { label: "Key Species", value: "15+" },
  ],
  events: [
    {
      date: "c. 7 MYA",
      title: "The Face That Launched a Species",
      brief:
        "A battered skull from Chad rewrites the story of where — and when — we began.",
      detail:
        "In 2001, a research team led by Michel Brunet unearthed a crushed, distorted cranium in the Djurab Desert of northern Chad — two thousand miles west of East Africa's so-called 'Cradle of Humankind.' They named it Sahelanthropus tchadensis, nicknamed Touma\u00ef, meaning 'hope of life' in the local Goran language. The skull's forward-positioned foramen magnum hinted at upright posture, while its small braincase and massive brow ridges placed it near the very base of the hominin family tree. The discovery shattered the long-held assumption that human evolution played out exclusively in East Africa's Rift Valley. At roughly seven million years old, Touma\u00ef sits tantalizingly close to the estimated divergence point between the human and chimpanzee lineages, making it one of the most important — and most debated — fossils ever found.",
      facts: [
        "Touma\u00ef was found in Chad, over 2,500 km from any previous early hominin discovery site in East Africa.",
        "The skull was so crushed that researchers used CT scanning and digital reconstruction to reveal its original shape.",
        "Sahelanthropus had a brain roughly the size of a modern chimpanzee's — about 350 cubic centimeters.",
      ],
      source:
        "Brunet, M. et al. (2002). A new hominid from the Upper Miocene of Chad, Central Africa. Nature, 418(6894), 145-151.",
    },
    {
      date: "c. 4.4 MYA",
      title: "Walking in the Woods",
      brief:
        "Ardipithecus reveals that our ancestors walked upright long before they left the forest.",
      detail:
        "For decades, scientists assumed bipedalism evolved as a response to open grasslands — our ancestors stood up to see over tall savanna grass. Then came Ardi. Discovered in Ethiopia's Afar region in 1994 but not fully described until 2009 after fifteen painstaking years of analysis, Ardipithecus ramidus demolished the savanna hypothesis. Ardi's pelvis showed clear adaptations for upright walking, yet her feet retained a grasping big toe perfect for tree climbing, and isotopic evidence from surrounding fossils placed her in a woodland environment rich with fig trees, palms, and forest-dwelling animals. She walked upright among the trees, not across open plains. At 4.4 million years old, Ardi proved that bipedalism preceded the savanna by millions of years and likely evolved for reasons we still don't fully understand — perhaps for carrying food, freeing hands for tool use, or more efficient travel between scattered forest patches.",
      facts: [
        "It took a team of 47 scientists 15 years to fully analyze and publish the Ardipithecus ramidus findings.",
        "Ardi's foot had an opposable big toe — she could grasp branches like an ape while also walking upright on the ground.",
        "Ardipithecus weighed roughly 50 kilograms and stood about 120 centimeters tall, similar in size to a modern chimpanzee.",
      ],
      source:
        "White, T.D. et al. (2009). Ardipithecus ramidus and the paleobiology of early hominids. Science, 326(5949), 64-86.",
    },
    {
      date: "c. 3.2 MYA",
      title: "Lucy in the Sky with Diamonds",
      brief:
        "A 40% complete skeleton named after a Beatles song becomes the most famous fossil in history.",
      detail:
        "On November 24, 1974, paleoanthropologist Donald Johanson and graduate student Tom Gray were surveying the eroded badlands near Hadar, Ethiopia, when Johanson spotted a fragment of arm bone protruding from a slope. What followed was one of the most extraordinary fossil recoveries ever made — over several weeks, the team collected hundreds of bone fragments representing roughly 40 percent of a single individual's skeleton. That night at camp, with the Beatles' 'Lucy in the Sky with Diamonds' playing on a tape deck, the team named their find Lucy. Formally classified as Australopithecus afarensis, Lucy stood just over a meter tall and weighed about 29 kilograms, yet her knee and pelvis confirmed she walked fully upright 3.2 million years ago. Her small brain — barely larger than a chimpanzee's — paired with her human-like gait proved definitively that walking came long before thinking, overturning a century of assumptions about what made us human.",
      facts: [
        "Lucy's skeleton was named after the Beatles song 'Lucy in the Sky with Diamonds,' which was playing at the excavation camp the night of her discovery.",
        "In Ethiopia, Lucy is known as 'Dinkinesh,' which means 'you are marvelous' in Amharic.",
        "A 2016 study in Nature suggested Lucy may have died from injuries sustained in a fall from a tall tree, suggesting her species still climbed.",
      ],
      source:
        "Johanson, D.C. & White, T.D. (1979). A systematic assessment of early African hominids. Science, 203(4378), 321-330.",
      image: "/images/events/era-01/lucy-skeleton.webp",
      imageAlt: "Reconstructed skeleton of Lucy (Australopithecus afarensis) displayed in a museum",
      imageCredit: "Wikimedia Commons",
    },
    {
      date: "c. 3.3 MYA",
      title: "The First Toolmakers Were Not Who We Expected",
      brief:
        "Stone tools from Kenya push tool use back 700,000 years before our own genus even existed.",
      detail:
        "Everything we thought we knew about the origins of technology had to be rewritten in 2015 when Sonia Harmand and her team announced the discovery of stone tools at Lomekwi 3, west of Lake Turkana in Kenya. Dated to 3.3 million years ago, these crude but unmistakable artifacts predated the oldest known member of the genus Homo by nearly 700,000 years. The tools were large, heavy flakes struck from volcanic cobbles, showing a technique more primitive than the Oldowan industry long considered humanity's earliest technology. Their makers were almost certainly australopithecines — perhaps a species like Kenyanthropus platyops, whose fossils were found nearby. The discovery demolished the idea that tool-making was uniquely 'human' and suggested that the cognitive leap required to deliberately shape stone occurred far earlier and possibly independently in multiple hominin lineages. Technology, it turned out, was not our invention alone.",
      facts: [
        "The Lomekwi 3 tools are 700,000 years older than the previously oldest known tools from Gona, Ethiopia.",
        "Some Lomekwi tools weigh up to 15 kilograms, far heavier than later Oldowan tools, suggesting a very different technique.",
        "The discovery was partly accidental — the team took a wrong turn while looking for a different fossil site.",
      ],
      source:
        "Harmand, S. et al. (2015). 3.3-million-year-old stone tools from Lomekwi 3, West Turkana, Kenya. Nature, 521(7552), 310-315.",
    },
    {
      date: "c. 2.8 MYA",
      title: "The Birth of Genus Homo",
      brief:
        "A jawbone fragment from Ethiopia marks the murky, contested origin of our own genus.",
      detail:
        "In 2013, Chalachew Seyoum, an Ethiopian graduate student at Arizona State University, spotted a small jawbone fragment eroding from a hillside in the Ledi-Geraru research area of Ethiopia's Afar region. The fossil — designated LD 350-1 — was dated to approximately 2.8 million years ago, placing it in a critical gap in the fossil record between the last australopithecines and the earliest confirmed members of the genus Homo. The jaw combined primitive features, like a receding chin line shared with Australopithecus, with more modern characteristics including smaller, more evenly proportioned teeth that foreshadowed Homo habilis. Announced in 2015, the discovery pushed back the origin of our genus by roughly 400,000 years and placed it squarely in a period of dramatic climate change, when East African forests were giving way to open grasslands. The environmental pressure of a drying, cooling world may have been the crucible in which our lineage was forged.",
      facts: [
        "The fossil was found by an Ethiopian student, Chalachew Seyoum, during his very first field season at Ledi-Geraru.",
        "The 2.8-million-year date falls during a period of rapid climate change in East Africa, when forests shrank and grasslands expanded.",
        "LD 350-1 consists of just the left side of a lower jaw with five teeth — yet it reshaped our understanding of human origins.",
      ],
      source:
        "Villmoare, B. et al. (2015). Early Homo at 2.8 Ma from Ledi-Geraru, Afar, Ethiopia. Science, 347(6228), 1352-1355.",
    },
    {
      date: "c. 1.9 MYA",
      title: "The Runner Who Changed Everything",
      brief:
        "Homo erectus arrives with longer legs, a bigger brain, and an appetite for the horizon.",
      detail:
        "Homo erectus was the first hominin that you might, at a distance, mistake for a modern human. Appearing in the fossil record around 1.9 million years ago, this species represented a radical departure from everything that came before. Gone was the small, ape-proportioned body — erectus stood up to 1.8 meters tall with long legs, a narrow pelvis, and a barrel-shaped chest built for endurance running. Its brain, at 600 to 1,100 cubic centimeters, was dramatically larger than any predecessor. The famous Turkana Boy skeleton, discovered by Kamoya Kimeu in 1984 near Lake Turkana in Kenya, revealed an adolescent who would have grown to nearly six feet tall. Homo erectus was the first hominin to leave Africa, the first to use sophisticated Acheulean tools, and possibly the first to control fire. This species persisted for nearly two million years — the longest run of any hominin — a testament to its extraordinary adaptability.",
      facts: [
        "Homo erectus survived for nearly 2 million years, making it the longest-lived hominin species — modern humans have existed for only about 300,000 years.",
        "The Turkana Boy (Nariokotome Boy) was about 8-10 years old at death but already stood 160 cm tall.",
        "Homo erectus fossils have been found from Africa to Georgia, China, and Indonesia — the first truly global hominin.",
      ],
      source:
        "Ant\u00f3n, S.C. (2003). Natural history of Homo erectus. American Journal of Physical Anthropology, 122(S37), 126-170.",
    },
    {
      date: "c. 1 MYA",
      title: "Taming the Red Flower",
      brief:
        "Fire transforms from terrifying force of nature into humanity's greatest tool.",
      detail:
        "The control of fire was arguably the most consequential technological achievement in all of human history — more transformative than the wheel, the printing press, or the microchip. Evidence from Wonderwerk Cave in South Africa, studied by Francesco Berna and colleagues, shows traces of controlled burning dating to roughly one million years ago: ash deposits, burned bone fragments, and charred plant remains found deep inside the cave where natural wildfires could not have reached. Fire changed everything simultaneously. It extended the day, allowing social interaction after dark. It provided warmth, opening colder climates to colonization. Most profoundly, cooking food externally pre-digested it, dramatically increasing caloric yield from both meat and tubers. Richard Wrangham has argued persuasively that cooking literally fueled the expansion of the human brain, which consumes 20 percent of our calories despite being only 2 percent of our body mass. Fire did not just warm us — it made us who we are.",
      facts: [
        "Cooking food can increase its caloric yield by 30-50%, which may have provided the energy surplus needed for larger brain evolution.",
        "Evidence from Wonderwerk Cave includes burned bone and ash found 30 meters inside the cave — too deep for natural wildfire.",
        "The human brain uses about 20% of the body's energy despite being only 2% of its mass — cooked food may have been essential to sustain it.",
      ],
      source:
        "Berna, F. et al. (2012). Microstratigraphic evidence of in situ fire in the Acheulean strata of Wonderwerk Cave, Northern Cape province, South Africa. Proceedings of the National Academy of Sciences, 109(20), E1215-E1220.",
      image: "/images/events/era-01/taming-fire.webp",
      imageAlt: "Ancient campfire burning in a cave, illuminating cave walls",
      imageCredit: "Wikimedia Commons",
      animation: "fire",
      connections: [
        { targetEraId: 2, targetEventIndex: 0, label: "Enabled cooking, grew brains" },
        { targetEraId: 4, targetEventIndex: 0, label: "Foundation for agriculture" },
      ],
    },
    {
      date: "c. 1.8 MYA",
      title: "Out of Africa: The First Great Migration",
      brief:
        "Homo erectus becomes the first human ancestor bold enough to leave the home continent.",
      detail:
        "In 1991, a team led by David Lordkipanidze began excavating beneath the medieval fortress of Dmanisi in the Republic of Georgia and found something no one expected — hominin fossils nearly 1.8 million years old, making them the oldest known human ancestors outside of Africa. The Dmanisi hominins, initially controversial because of their small brains (about 600 cubic centimeters) and primitive features, challenged the assumption that only large-brained, technologically sophisticated humans could have made the journey out of Africa. These individuals carried simple Oldowan-type tools, not the more advanced Acheulean hand axes. They were small, perhaps standing only 1.5 meters tall, yet they had crossed thousands of kilometers of varied terrain from sub-Saharan Africa to the Caucasus. One elderly individual, D3444, had lost all but one tooth long before death, suggesting that others in the group may have helped process food for him — possible evidence of compassion nearly two million years ago.",
      facts: [
        "One Dmanisi skull (D3444) belonged to an elderly individual who had lost nearly all teeth years before death, suggesting social care from the group.",
        "The Dmanisi site sits beneath a medieval castle — researchers found 1.8-million-year-old hominin fossils while excavating medieval ruins.",
        "The five Dmanisi skulls are so varied in appearance that they have prompted debate about whether multiple early Homo species are actually one.",
      ],
      source:
        "Lordkipanidze, D. et al. (2013). A complete skull from Dmanisi, Georgia, and the evolutionary biology of early Homo. Science, 342(6156), 326-331.",
    },
    {
      date: "c. 1.76 MYA",
      title: "The Swiss Army Knife of the Stone Age",
      brief:
        "Acheulean hand axes represent the first standardized technology — and they lasted over a million years.",
      detail:
        "Imagine a technology so well-designed that it remained essentially unchanged for over a million years. The Acheulean hand axe is exactly that — a teardrop-shaped, bifacially flaked stone tool that first appeared in East Africa around 1.76 million years ago and persisted in various forms until roughly 200,000 years ago. First identified at Saint-Acheul in northern France in the nineteenth century, these tools required a sophisticated understanding of stone fracture mechanics. The knapper had to visualize the finished form inside the raw cobble, then systematically remove flakes from both sides to create a symmetrical, sharp-edged implement. This demands what cognitive scientists call 'theory of mind' — the ability to hold an abstract concept and work toward it. Hand axes were likely multi-purpose tools used for butchering animals, processing plant foods, and digging, though some researchers have suggested that the most elegant examples served social or even aesthetic purposes. Their remarkable symmetry exceeds what pure function requires, hinting at an emerging sense of beauty.",
      facts: [
        "Some Acheulean hand axes remained virtually unchanged in design for over 1.5 million years — the longest-lasting technology in human history.",
        "A single Acheulean hand axe requires removing 50-70 individual flakes in a precise sequence, demanding significant planning ability.",
        "Some hand axes were made from visually striking materials like obsidian or colorful quartzite, even when plainer stone was more readily available.",
      ],
      source:
        "Lepre, C.J. et al. (2011). An earlier origin for the Acheulian. Nature, 477(7362), 82-85.",
    },
    {
      date: "c. 500,000 YA",
      title: "The Dawn of the Symbolic Mind",
      brief:
        "A zigzag engraving on a shell from Java may be the oldest known abstract marking made by human hands.",
      detail:
        "In 2014, Josephine Joordens and her colleagues published a finding that stunned the paleoanthropology world. Reexamining a collection of freshwater mussel shells originally excavated in the 1890s from Trinil, Java — the same site where Eug\u00e8ne Dubois had discovered the original Homo erectus fossils — they found something everyone had overlooked for over a century. One shell bore a deliberate zigzag engraving, made by scratching the surface with a shark tooth roughly 500,000 years ago. Under magnification, the groove showed clear signs of intentional production: consistent depth, controlled direction, and no evidence of natural weathering patterns. This was not decoration in any modern sense — the marks would have been barely visible on the dark shell surface and would have faded as the shell dried. But they represent something profound: a mind that could conceive of making a mark for its own sake. The earliest glimmer of abstract thought, half a million years before cave painting, produced not by our species but by Homo erectus.",
      facts: [
        "The engraved shell had been sitting in a museum collection in Leiden, Netherlands, for over 100 years before anyone noticed the markings.",
        "The zigzag pattern was made using a shark tooth — traces of the tooth's serrations are visible in the groove.",
        "This engraving predates the next-oldest known abstract markings by at least 300,000 years.",
      ],
      source:
        "Joordens, J.C.A. et al. (2015). Homo erectus at Trinil on Java used shells for tool production and engraving. Nature, 518(7538), 228-231.",
    },
  ],
};

// ============================================================================
// ERA 02: Neanderthals & Early Humans
// ============================================================================

const era02: Era = {
  id: 2,
  name: "Neanderthals & Early Humans",
  number: "02",
  color: "#1e1510",
  accent: "#a87a4a",
  period: "300,000 – 50,000 years ago",
  tagline: "We were never the only humans on Earth",
  narrative:
    "For most of our existence as a species, we shared the planet with other kinds of humans — Neanderthals in Europe and western Asia, Denisovans across eastern Asia, Homo naledi in southern Africa, and perhaps others still unknown. These were not brutish cavemen but sophisticated beings who buried their dead, crafted jewelry, created art, and cared for their sick and elderly. When Homo sapiens finally expanded out of Africa, the encounter between these lineages was not simply a story of replacement. We interbred with them, carrying their DNA in our genomes to this day. Their disappearance remains one of the deepest mysteries in human history.",
  stats: [
    { label: "Human Species", value: "4+" },
    { label: "Brain Size", value: "1,500cc" },
    { label: "Shared DNA", value: "1-4%" },
  ],
  events: [
    {
      date: "c. 300,000 YA",
      title: "We Are Older Than We Thought",
      brief:
        "Fossils from Morocco push the origin of Homo sapiens back by 100,000 years — and out of East Africa.",
      detail:
        "For decades, the textbook answer to 'When did our species appear?' was straightforward: around 200,000 years ago, in East Africa. Then came Jebel Irhoud. In 2017, Jean-Jacques Hublin and his team announced redating of hominin fossils from this Moroccan cave site, originally excavated in the 1960s. Using thermoluminescence dating on heated flint tools found alongside the bones, they arrived at a startling age: approximately 300,000 years. The skulls had distinctly modern faces — flat, with small brow ridges and retracted cheekbones — but elongated braincases more similar to archaic humans. They looked like us from the front but not from the side. Combined with Middle Stone Age tools and evidence of fire use, Jebel Irhoud didn't just push back the origin of our species by a hundred millennia — it displaced it geographically from East Africa to North Africa, supporting the emerging 'pan-African' model of human origins in which our species crystallized across the entire continent through interconnected populations.",
      facts: [
        "The Jebel Irhoud fossils pushed back the origin of Homo sapiens by 100,000 years — from ~200,000 to ~300,000 years ago.",
        "The site was first discovered by miners quarrying for barite in 1960, who initially thought the skulls were recent burials.",
        "The fossils support a 'pan-African' model of human origins rather than a single East African birthplace.",
      ],
      source:
        "Hublin, J.-J. et al. (2017). New fossils from Jebel Irhoud, Morocco and the pan-African origin of Homo sapiens. Nature, 546(7657), 289-292.",
      image: "/images/events/era-02/jebel-irhoud-skull.webp",
      imageAlt: "Reconstructed skull from Jebel Irhoud, Morocco, one of the oldest Homo sapiens fossils",
      imageCredit: "Wikimedia Commons",
    },
    {
      date: "c. 130,000 YA",
      title: "The Neanderthal Who Was Laid to Rest",
      brief:
        "Deliberate burial at Shanidar Cave suggests Neanderthals grieved for their dead.",
      detail:
        "In the late 1950s, archaeologist Ralph Solecki excavated Shanidar Cave in the Zagros Mountains of Iraqi Kurdistan and made a discovery that would challenge every stereotype about Neanderthals. Among the remains of ten Neanderthal individuals, one burial — Shanidar IV — was surrounded by clusters of ancient pollen from flowers including yarrow, cornflowers, and hollyhocks. Solecki proposed that the body had been deliberately buried with flowers, an act implying grief, ritual, and perhaps even belief in an afterlife. The 'flower burial' became iconic, though later researchers debated whether burrowing rodents might have introduced the pollen. But Shanidar told a deeper story regardless. Shanidar I was an elderly male who had survived crushing injuries to his skull, a withered right arm, and damage to both legs — injuries so severe he could not have survived without sustained care from others over years. The Neanderthals of Shanidar were not brutes. They nursed their wounded, buried their dead, and may have adorned their graves with wildflowers.",
      facts: [
        "Shanidar I survived a crushed eye socket, a withered arm, and leg injuries — evidence that Neanderthals cared for their disabled.",
        "The 'flower burial' hypothesis is debated, but Shanidar IV remains one of the most discussed archaeological finds in history.",
        "Recent re-excavation of Shanidar Cave by Graeme Barker's team since 2015 has found additional Neanderthal remains in articulated position.",
      ],
      source:
        "Solecki, R.S. (1971). Shanidar: The First Flower People. Alfred A. Knopf.",
    },
    {
      date: "2010",
      title: "The Ghost Species in Our Genes",
      brief:
        "A finger bone from a Siberian cave reveals a previously unknown human species: the Denisovans.",
      detail:
        "In 2008, Russian archaeologists exploring Denisova Cave in the Altai Mountains of Siberia found a tiny finger bone fragment — so small it was initially catalogued as possibly belonging to a cave bear. When Svante P\u00e4\u00e4bo's ancient DNA laboratory at the Max Planck Institute extracted and sequenced its mitochondrial DNA in 2010, the results were electrifying. This was not a Neanderthal. It was not a modern human. It was something entirely new — a previously unknown hominin lineage that had diverged from the common ancestor of modern humans and Neanderthals roughly 800,000 years ago. Named the Denisovans after the cave, this 'ghost species' was identified almost entirely through genetics rather than anatomy, an unprecedented approach in paleoanthropology. Subsequent research revealed that Denisovan DNA lives on in modern populations: up to 6 percent of the genome of some Melanesian and Aboriginal Australian populations is Denisovan. One inherited gene, EPAS1, helps Tibetans survive at high altitude — a gift from a species that vanished tens of thousands of years ago but left its mark on the living.",
      facts: [
        "The Denisovans were identified primarily through DNA analysis of a single finger bone — one of the smallest fossils ever to reshape human evolutionary understanding.",
        "Modern Tibetans carry a Denisovan gene (EPAS1) that helps them survive at high altitude by regulating hemoglobin levels.",
        "Denisovan DNA makes up 4-6% of the genome of some modern Melanesian and Aboriginal Australian populations.",
      ],
      source:
        "Reich, D. et al. (2010). Genetic history of an archaic hominin group from Denisova Cave in Siberia. Nature, 468(7327), 1053-1060.",
      image: "/images/events/era-02/denisova-cave.webp",
      imageAlt: "Entrance to Denisova Cave in the Altai Mountains of Siberia where the Denisovan finger bone was found",
      imageCredit: "Wikimedia Commons",
    },
    {
      date: "c. 100,000 YA",
      title: "Adorned in Shell and Ochre",
      brief:
        "The oldest known jewelry tells us that symbolism — and vanity — are deeply ancient.",
      detail:
        "Inside the caves of Skhul in Israel and Oued Djebbana in Algeria, archaeologists found something that doesn't seem like much at first glance: perforated sea snail shells, pierced through with small holes, some still bearing traces of red ochre pigment. Dated to roughly 100,000-135,000 years ago, these are among the oldest known examples of personal ornamentation in the world. But their simplicity belies their revolutionary significance. A bead is not just a bead. To make one, you must first conceive of yourself as an entity that others perceive — you need a theory of mind. Then you must understand that objects can carry symbolic meaning beyond their material function. You must grasp that wearing something communicates identity, status, or group membership. These tiny shells represent an entire cognitive revolution compressed into an object you can hold between two fingers. Marian Vanhaeren and Francesco d'Errico's meticulous analysis showed that the perforations were deliberately made, the shells carefully selected for size and shape, and the ochre staining intentional — not random pigmentation from the soil.",
      facts: [
        "The shells were selected by species and size — the makers chose specific snail shells and rejected others, showing clear aesthetic preferences.",
        "Red ochre traces on the shells suggest they were painted or strung on ochre-stained cord, making them composite symbolic objects.",
        "Similar shell beads appear across sites separated by thousands of kilometers, suggesting widespread symbolic behavior or long-distance exchange networks.",
      ],
      source:
        "Vanhaeren, M. et al. (2006). Middle Paleolithic shell beads in Israel and Algeria. Science, 312(5781), 1785-1788.",
    },
    {
      date: "c. 77,000 YA",
      title: "The First Artists of Blombos",
      brief:
        "Geometric engravings on ochre blocks from a South African cave reveal minds capable of abstract thought.",
      detail:
        "Blombos Cave sits in a cliff face overlooking the Indian Ocean on South Africa's southern coast, and within its layered sediments, Christopher Henshilwood and his team discovered evidence that would redefine what it means to be human. Among the most striking finds were two pieces of ochre, each carefully engraved with crosshatch geometric patterns — deliberate, repeated diamond shapes scored into the iron-rich stone approximately 77,000 years ago. These are not random scratches. The patterns show planning, symmetry, and an aesthetic sensibility that implies the capacity for abstract symbolic thought. The cave also yielded a complete ochre-processing workshop dated to 100,000 years ago, with abalone shells used as mixing containers for a complex paint recipe involving ochre, bone, charcoal, and fat. The Blombos findings demolished the 'European revolution' hypothesis that had located the birth of symbolic culture in Upper Paleolithic Europe around 40,000 years ago. The symbolic mind was born in Africa, and it was far older than anyone had imagined.",
      facts: [
        "Blombos Cave contained the oldest known drawing — a crosshatch pattern made with an ochre crayon on stone, dated to 73,000 years ago.",
        "A 100,000-year-old paint workshop at Blombos used abalone shells as mixing bowls for ochre-based pigments.",
        "The cave also yielded bone tools and shell beads, showing that symbolic behavior at this site was not a one-off event but a sustained tradition.",
      ],
      source:
        "Henshilwood, C.S. et al. (2002). Emergence of modern human behavior: Middle Stone Age engravings from South Africa. Science, 295(5558), 1278-1280.",
    },
    {
      date: "c. 65,000 YA",
      title: "Crossing the Sea to the Unknown",
      brief:
        "Someone built a boat and sailed into the open ocean — and we still don't know exactly how.",
      detail:
        "To reach Australia, the first human settlers had to do something no hominin had ever done before: deliberately cross open ocean. Even at the lowest sea levels of the last ice age, the journey from Sunda (the connected landmass of Southeast Asia) to Sahul (the combined Australia-New Guinea continent) required crossing at least 90 kilometers of open water — far beyond the sight of land. This was not a matter of stumbling across a land bridge. It required watercraft, navigation, planning, and the collective will to sail into the complete unknown. Recent archaeological work, including the 65,000-year-old deposits at Madjedbebe rock shelter in northern Australia studied by Chris Clarkson's team, pushed back the date of this crossing significantly. The colonizers brought with them sophisticated stone tool technology, edge-ground axes, and ochre processing — a complete cultural toolkit. This was not a desperate flight but a planned expansion by cognitively modern people who could look at the ocean and decide to see what lay beyond it.",
      facts: [
        "Reaching Australia required crossing at least 90 km of open ocean — the earliest known deliberate sea voyage in history.",
        "The Madjedbebe rock shelter in Australia contains artifacts dated to 65,000 years ago, including the world's oldest known edge-ground hatchets.",
        "At least 100-400 founding individuals would have been needed to establish a viable population, implying organized migration, not accidental drift.",
      ],
      source:
        "Clarkson, C. et al. (2017). Human occupation of northern Australia by 65,000 years ago. Nature, 547(7663), 306-310.",
    },
    {
      date: "c. 60,000 YA",
      title: "When Two Kinds of Human Met",
      brief:
        "Neanderthal DNA in your genome is proof that our species' encounters were sometimes intimate.",
      detail:
        "When Svante P\u00e4\u00e4bo and his team at the Max Planck Institute published the first draft Neanderthal genome in 2010, the headline finding was not about Neanderthals at all — it was about us. Between 1 and 4 percent of the DNA of all non-African modern humans is Neanderthal in origin. The interbreeding likely occurred around 60,000 years ago in the Near East, when expanding Homo sapiens populations encountered resident Neanderthal groups. Far from being a single event, subsequent research has revealed multiple waves of interbreeding at different times and places. Some inherited Neanderthal genes proved advantageous: variants affecting skin and hair helped sapiens adapt to northern climates, while immune-related genes from Neanderthals bolstered resistance to local pathogens. Other Neanderthal variants appear harmful and have been gradually purged by natural selection. The genome tells a story more nuanced than simple replacement or conquest — it is a story of encounter, intimacy, and the blurring of species boundaries that continues to echo in our cells today.",
      facts: [
        "All non-African modern humans carry 1-4% Neanderthal DNA, meaning billions of people alive today have Neanderthal ancestors.",
        "Some Neanderthal gene variants helped modern humans adapt to cold climates by influencing skin pigmentation and fat metabolism.",
        "Neanderthal DNA has been linked to both beneficial traits (immune response) and harmful ones (increased risk for certain autoimmune conditions).",
      ],
      source:
        "Green, R.E. et al. (2010). A draft sequence of the Neandertal genome. Science, 328(5979), 710-722.",
    },
    {
      date: "c. 335,000 – 236,000 YA",
      title: "The Underground Astronauts",
      brief:
        "A small-brained hominin deep inside a South African cave defies everything we thought about burial and brain size.",
      detail:
        "In 2013, two slender recreational cavers named Steven Tucker and Rick Hunter squeezed through a gap just 18 centimeters wide deep inside South Africa's Rising Star cave system and found themselves in a chamber littered with hominin bones. The discovery launched one of the most dramatic excavation campaigns in paleoanthropological history. Lee Berger assembled a team of six small-statured women scientists — dubbed the 'Underground Astronauts' — who could navigate the impossibly tight passages. What they recovered was staggering: over 1,500 fossil fragments from at least 15 individuals of a previously unknown species, named Homo naledi. The species was bewildering. Its brain was tiny — roughly 500 cubic centimeters, barely a third the size of a modern human brain — yet the bodies appeared to have been deliberately placed in this nearly inaccessible chamber, implying some form of mortuary behavior. If confirmed, this would mean that disposing of the dead — an act long considered a hallmark of advanced cognition — does not require a large brain. Homo naledi challenges our most basic assumptions about the relationship between brain size and behavioral complexity.",
      facts: [
        "Over 1,550 fossil specimens from at least 15 individuals were recovered, making it the largest single hominin fossil find in Africa.",
        "The excavation team was selected for their small body size — they had to fit through a passage only 18 cm wide.",
        "Homo naledi had a brain only one-third the size of modern humans yet may have practiced deliberate body disposal in deep caves.",
      ],
      source:
        "Berger, L.R. et al. (2015). Homo naledi, a new species of the genus Homo from the Dinaledi Chamber, South Africa. eLife, 4, e09560.",
    },
    {
      date: "c. 71,000 YA",
      title: "The Toolkit Revolution",
      brief:
        "Middle Stone Age Africans were making compound tools and heat-treating stone 30,000 years before Europeans.",
      detail:
        "The Middle Stone Age of southern Africa has emerged as one of the most technologically innovative periods in all of human prehistory. At sites like Pinnacle Point, Sibudu Cave, and Blombos, researchers have documented a suite of advanced technologies that would not reappear in Europe for tens of thousands of years. Kyle Brown and colleagues demonstrated that people at Pinnacle Point were deliberately heat-treating silcrete stone 72,000 years ago — carefully controlling fires to alter the stone's crystalline structure, making it easier to flake into fine blades. At Sibudu Cave, Lyn Wadley's team found evidence of compound adhesives made by mixing plant gum with ochre and fat to haft stone points onto wooden shafts, creating sophisticated composite weapons. These were not simple spears — they were engineered projectiles with glued, multi-component construction. The cognitive demands of this technology are staggering: heat-treating stone requires understanding an invisible transformation, while compound adhesives require a mental recipe combining ingredients in precise proportions. This was engineering in every meaningful sense of the word.",
      facts: [
        "Heat-treating silcrete at Pinnacle Point required maintaining fires at precisely 350\u00b0C — too hot and the stone shatters, too cool and it doesn't transform.",
        "Compound adhesives at Sibudu Cave combined at least three ingredients (plant gum, ochre, fat) and required specific preparation sequences.",
        "These technologies appeared in Africa 30,000-40,000 years before comparable innovations emerged in Europe.",
      ],
      source:
        "Brown, K.S. et al. (2009). Fire as an engineering tool of early modern humans. Science, 325(5942), 859-862.",
    },
    {
      date: "c. 60,000 – 40,000 YA",
      title: "The Bone Flute Players",
      brief:
        "The oldest musical instruments reveal that Neanderthals and early humans both sought beauty in sound.",
      detail:
        "Music is so universal among human cultures that its origins must be ancient, but just how ancient became clear when Nicholas Conard and his colleagues recovered a series of bone and ivory flutes from caves in the Swabian Jura region of southwestern Germany. The most complete, carved from the radius bone of a griffon vulture and found at Hohle Fels cave, dates to approximately 40,000 years ago and features five finger holes carefully carved to produce a pentatonic scale. Even older, though more controversial, is a pierced cave bear femur from Divje Babe in Slovenia, dated to roughly 60,000 years ago and potentially fashioned by Neanderthals. If genuine, it would mean music predates the arrival of modern humans in Europe. The Swabian Jura flutes are beyond dispute, however — they are precisely engineered instruments that required hours of careful carving. Music, these artifacts tell us, was not a late development or a luxury. It was among the first things humans created when they had the technology to do so, suggesting it serves a deep evolutionary function — social bonding, emotional expression, or something we have yet to fully understand.",
      facts: [
        "The Hohle Fels flute was made from a griffon vulture wing bone — the bird's wingspan exceeds 2.5 meters, providing a large, hollow bone.",
        "The flute has five finger holes and can produce a range of notes roughly corresponding to a pentatonic scale.",
        "If the Divje Babe bone flute from Slovenia is genuine, Neanderthals independently invented musical instruments — though this remains hotly debated.",
      ],
      source:
        "Conard, N.J., Malina, M. & M\u00fcnzel, S.C. (2009). New flutes document the earliest musical tradition in southwestern Germany. Nature, 460(7256), 737-740.",
    },
  ],
};

// ============================================================================
// ERA 03: Hunter-Gatherers
// ============================================================================

const era03: Era = {
  id: 3,
  name: "Hunter-Gatherers",
  number: "03",
  color: "#1a1508",
  accent: "#9a7040",
  period: "50,000 – 10,000 BCE",
  tagline: "Art, language, and the colonization of every continent",
  narrative:
    "In a burst of creativity and daring that archaeologists call the Upper Paleolithic revolution, our species exploded across the globe and reshaped the world in its image. Within 40,000 years, humans colonized every continent except Antarctica, painted cathedral-scale masterpieces deep in limestone caves, carved voluptuous figurines from mammoth ivory, domesticated the wolf, and drove dozens of megafauna species to extinction. Language, fully modern and infinitely generative, knit together bands of hunter-gatherers into networks of trade and culture spanning thousands of kilometers. By the end of this era, on a hilltop in southern Turkey, they began building something that looked suspiciously like a temple — ten thousand years before they invented farming.",
  stats: [
    { label: "Continents Settled", value: "6" },
    { label: "Cave Art Sites", value: "400+" },
    { label: "Population", value: "~5M" },
  ],
  events: [
    {
      date: "c. 50,000 – 40,000 BCE",
      title: "The Great Leap Forward",
      brief:
        "Something clicks in the human mind, and suddenly we start acting like modern people.",
      detail:
        "Archaeologists call it the Upper Paleolithic revolution, the Great Leap Forward, or simply behavioral modernity — and whatever caused it remains one of the most debated questions in the study of human origins. Sometime around 50,000 to 40,000 years ago, the archaeological record transforms. Where before there were simple, slowly changing stone tools, suddenly there are bone needles, fishing hooks, spear-throwers, elaborate burial practices, long-distance trade networks spanning hundreds of kilometers, and — most dramatically — art. The change appears across multiple continents nearly simultaneously, suggesting either rapid migration of a cognitively enhanced population or the crossing of some threshold in cultural accumulation. Sally McBrearty and Alison Brooks famously challenged the 'revolution' narrative, arguing that these behaviors emerged gradually in Africa over hundreds of thousands of years and simply became archaeologically visible when populations grew large enough to sustain them. Whether sudden rupture or slow burn, the result was the same: by 40,000 years ago, humans were behaving in ways no other species ever had.",
      facts: [
        "The Upper Paleolithic revolution saw the appearance of over 100 distinct tool types, compared to fewer than 20 in the preceding Middle Paleolithic.",
        "Long-distance trade networks moved materials like obsidian and marine shells over 300 km from their sources.",
        "Some researchers argue there was no 'revolution' at all — just the gradual accumulation of African innovations becoming visible when population density increased.",
      ],
      source:
        "McBrearty, S. & Brooks, A.S. (2000). The revolution that wasn't: A new interpretation of the origin of modern human behavior. Journal of Human Evolution, 39(5), 453-563.",
    },
    {
      date: "c. 65,000 – 50,000 BCE",
      title: "The First Australians",
      brief:
        "The greatest sea voyage in ancient history delivers humans to a continent full of giants.",
      detail:
        "They arrived on a coast they had never seen, in a land populated by animals beyond imagination — wombats the size of rhinoceroses, lizards seven meters long, and birds that stood two meters tall and could not fly. The first Australians represent humanity's greatest early feat of exploration and navigation. Genetic and archaeological evidence suggests they arrived between 65,000 and 50,000 years ago, crossing from island Southeast Asia in what must have been deliberately constructed watercraft. Once there, they adapted with breathtaking speed, colonizing rainforests, deserts, alpine highlands, and coastlines within a few thousand years. They developed fire-stick farming — deliberate burning of landscape to promote new growth and attract game — transforming Australia's ecology so profoundly that the continent's plant communities still bear the mark. Aboriginal Australians created the world's oldest continuous artistic tradition, with rock art at sites like Nawarla Gabarnmang dating back at least 28,000 years and likely much older. Their arrival story is also an extinction story: within millennia, most of Australia's giant megafauna had vanished, though the relative roles of human hunting, climate change, and fire remain fiercely debated.",
      facts: [
        "Aboriginal Australians represent the oldest continuous culture on Earth, with an unbroken heritage spanning at least 50,000 years.",
        "Fire-stick farming by Aboriginal Australians transformed the Australian landscape so profoundly it may have shifted the continent's dominant vegetation.",
        "Australia's megafauna extinction removed every land animal over 100 kg within roughly 10,000 years of human arrival.",
      ],
      source:
        "O'Connell, J.F. & Allen, J. (2004). Dating the colonization of Sahul (Pleistocene Australia-New Guinea): A review of recent research. Journal of Archaeological Science, 31(6), 835-853.",
    },
    {
      date: "c. 36,000 BCE",
      title: "The Cathedral Beneath the Earth",
      brief:
        "Chauvet Cave's paintings are so sophisticated they were initially suspected of being forgeries.",
      detail:
        "On December 18, 1994, three French speleologists — Jean-Marie Chauvet, Eliette Brunel, and Christian Hillaire — squeezed through a narrow opening in a cliff face above the Ard\u00e8che River in southeastern France and stumbled into what may be the most astonishing art gallery on Earth. The walls of Chauvet Cave blazed with hundreds of paintings: lions in hunting packs, rhinoceroses charging, horses galloping, bears prowling — rendered with a dynamism and sophistication that defied everything known about Ice Age art. Some figures used shading, perspective, and techniques to suggest motion that would not be seen again until the Renaissance. The paintings were so accomplished that some experts initially suspected they were modern forgeries. Radiocarbon dating silenced the skeptics: the oldest images were approximately 36,000 years old, making them nearly twice as ancient as the famous paintings at Lascaux. The artists of Chauvet were not primitive daubers taking their first uncertain steps into visual expression. They were masters of a fully mature artistic tradition, implying that the roots of visual art extend far deeper into the past than the cave itself reveals.",
      facts: [
        "Chauvet's oldest paintings are approximately 36,000 years old — roughly twice the age of Lascaux's famous cave art.",
        "The cave contains the only known Ice Age depictions of hunting lions and was sealed by a rockfall roughly 20,000 years ago, preserving it perfectly.",
        "Some Chauvet paintings show sophisticated techniques like shading, perspective, and deliberate smudging to suggest movement.",
      ],
      source:
        "Clottes, J. (2003). Chauvet Cave: The Art of Earliest Times. University of Utah Press.",
      image: "/images/events/era-03/chauvet-cave-paintings.webp",
      imageAlt: "Prehistoric cave paintings of horses and lions on the walls of Chauvet Cave in France",
      imageCredit: "Wikimedia Commons",
    },
    {
      date: "c. 30,000 – 25,000 BCE",
      title: "Goddesses, Fertility, or Something Else Entirely",
      brief:
        "Voluptuous figurines carved from mammoth ivory spark a debate about prehistoric belief that rages to this day.",
      detail:
        "They are small enough to fit in your palm, but they have generated enough academic debate to fill entire libraries. The Venus figurines — carved from mammoth ivory, soft stone, and occasionally fired clay — appear across Europe between roughly 30,000 and 25,000 years ago, from the Pyrenees to Siberia. The most famous, the Venus of Willendorf discovered in Austria in 1908, is a rotund female figure with enormous breasts, wide hips, and a featureless face, carved from oolitic limestone and originally painted with red ochre. Interpretations have varied wildly over the past century: fertility goddesses, self-portraits by pregnant women, pornography, teaching aids for childbirth, or representations of a beauty ideal. What is undeniable is their geographic range — similar figurines spanning thousands of kilometers suggest either widespread cultural contact or independent convergence on a shared symbolic vocabulary. The Venus of Hohle Fels, at roughly 40,000 years old, is the oldest known figurative sculpture of any kind, predating the more famous examples by ten thousand years. Whatever they meant, they mattered enough to be carved, carried, and cherished across a continent and across millennia.",
      facts: [
        "The Venus of Willendorf was originally painted with red ochre — traces of pigment are still visible in the figurine's crevices.",
        "Venus figurines have been found from France to Siberia, spanning over 5,000 kilometers, suggesting far-reaching cultural networks.",
        "The Venus of Hohle Fels, at ~40,000 years old, is the oldest known figurative sculpture in the world.",
      ],
      source:
        "Conard, N.J. (2009). A female figurine from the basal Aurignacian of Hohle Fels Cave in southwestern Germany. Nature, 459(7244), 248-252.",
    },
    {
      date: "c. 16,000 – 14,000 BCE",
      title: "Walking to a New World",
      brief:
        "During the Ice Age, humans cross a land bridge from Siberia into the Americas — or maybe they paddled.",
      detail:
        "For most of the last Ice Age, so much water was locked in continental glaciers that global sea levels dropped by over 120 meters, exposing a vast land bridge — Beringia — connecting Siberia to Alaska across what is now the Bering Strait. Humans crossed this bridge and entered the Americas, but almost everything else about this migration is contested. The traditional 'Clovis First' model held that big-game hunters crossed through an ice-free corridor between the Laurentide and Cordilleran ice sheets around 13,500 years ago. This model has crumbled under the weight of pre-Clovis sites like Monte Verde in Chile, dated to at least 14,500 years ago and located 16,000 kilometers south of the Bering land bridge. The emerging consensus, supported by genetic and archaeological evidence analyzed by researchers like Jennifer Raff, favors an earlier coastal migration route — people moving south along the Pacific coast by boat, exploiting kelp forest ecosystems rich in fish, shellfish, and marine mammals. The irony is that the evidence for this coastal route lies beneath 120 meters of water on now-submerged shorelines, making it extraordinarily difficult to test.",
      facts: [
        "Beringia was not a narrow bridge but a vast landmass up to 1,600 km wide, with its own ecosystem of grassland, tundra, and megafauna.",
        "Monte Verde in Chile, dated to 14,500 years ago, is located 16,000 km from Beringia — implying humans reached South America astonishingly quickly.",
        "The coastal migration theory is hard to test because Ice Age shorelines are now 120 meters underwater due to post-glacial sea level rise.",
      ],
      source:
        "Raff, J.A. & Bolnick, D.A. (2015). Does mitochondrial haplogroup X indicate ancient Trans-Atlantic migration to the Americas? A critical re-evaluation. PaleoAmerica, 1(4), 297-304.",
    },
    {
      date: "c. 17,000 BCE",
      title: "The Sistine Chapel of Prehistory",
      brief:
        "Lascaux Cave's paintings are so vivid they seem to move in the flickering lamplight.",
      detail:
        "On September 12, 1940, four teenage boys and a dog named Robot stumbled into a cavern near the village of Montignac in the Dordogne region of France that would become the most famous archaeological site in the world. The walls and ceiling of Lascaux Cave were covered with nearly 600 paintings and 1,500 engravings: massive aurochs bulls, galloping horses, leaping deer, and mysterious geometric symbols, all rendered in mineral pigments — iron oxides for reds and yellows, manganese dioxide for black — that had remained vivid for seventeen thousand years. The Great Hall of the Bulls features aurochs painted at five meters long, requiring scaffolding to reach the ceiling. The artists used the natural contours of the rock surface to give their figures three-dimensionality, and some scholars believe the placement of figures was designed to create the illusion of movement when viewed by the flickering light of stone oil lamps. Lascaux was opened to the public in 1948 but had to be sealed in 1963 because the carbon dioxide from 1,200 daily visitors was fostering algae and calcite deposits that threatened the paintings. Today, only a handful of researchers are allowed inside.",
      facts: [
        "Lascaux was discovered by four teenagers and a dog named Robot who fell into a hole while exploring the woods.",
        "The cave had to be closed to the public in 1963 — just 15 years after opening — because visitor breath was destroying the paintings.",
        "Some Lascaux figures were painted on the ceiling 5 meters high, meaning the artists built scaffolding from logs found in the cave deposits.",
      ],
      source:
        "Leroi-Gourhan, A. (1982). The Dawn of European Art: An Introduction to Palaeolithic Cave Painting. Cambridge University Press.",
    },
    {
      date: "c. 50,000 – 10,000 BCE",
      title: "The Sixth Extinction Begins",
      brief:
        "Everywhere humans arrived, the largest animals vanished — and we are still arguing about why.",
      detail:
        "It is one of the most disturbing patterns in all of natural history. As modern humans spread across the globe during the late Pleistocene, the world's megafauna — animals weighing more than 44 kilograms — began disappearing at rates far exceeding anything in the preceding millions of years. Australia lost its giant wombats, marsupial lions, and thunderbirds within millennia of human arrival. The Americas lost mammoths, mastodons, ground sloths the size of elephants, saber-toothed cats, and giant armadillos. Europe lost its woolly mammoths, cave bears, and woolly rhinoceroses. In total, roughly 178 species of megafauna vanished between 50,000 and 10,000 years ago. The debate over causation has raged for decades. Paul Martin's 'overkill hypothesis' blames human hunting directly. Others point to climate change at the end of the Ice Age. The most likely answer, as explored by Anthony Barnosky and others, is a lethal synergy: climate stress weakened populations, and human hunting delivered the final blow. The extinctions were not uniform — Africa and southern Asia, where megafauna had co-evolved with hominins for millions of years, lost fewer species than the Americas and Australia, where animals encountered human predators for the first time.",
      facts: [
        "North America lost 35 of 45 genera of large mammals, including horses (which were later reintroduced by Europeans in the 1500s).",
        "Africa retained most of its megafauna because animals there co-evolved with hominins and learned to fear them over millions of years.",
        "The American ground sloth Megatherium weighed up to 4,000 kg — as heavy as an elephant — and vanished within a few thousand years of human arrival.",
      ],
      source:
        "Barnosky, A.D. et al. (2004). Assessing the causes of late Pleistocene extinctions on the continents. Science, 306(5693), 70-75.",
    },
    {
      date: "c. 9600 BCE",
      title: "The Temple Before the Farm",
      brief:
        "Hunter-gatherers built the world's first monumental architecture — and they hadn't even invented agriculture yet.",
      detail:
        "G\u00f6bekli Tepe broke archaeology. Sitting on a hilltop in southeastern Turkey, this site consists of massive stone circles with T-shaped pillars weighing up to 20 tons, elaborately carved with reliefs of lions, foxes, scorpions, vultures, and abstract symbols. Excavated by Klaus Schmidt beginning in 1995, it was dated to approximately 9600 BCE — over 6,000 years before Stonehenge, 7,000 years before the Great Pyramid. The problem was that this was supposed to be impossible. Monumental architecture requires organized labor, which requires surplus food, which requires agriculture. But G\u00f6bekli Tepe was built by hunter-gatherers who had not yet domesticated a single crop. Schmidt proposed a revolutionary inversion: religion came first, and agriculture followed. The need to feed the workers who built the temple may have driven the domestication of wild wheat, which grows naturally in the surrounding hills. If Schmidt was right, we didn't settle down and then build temples — we built temples and then had to settle down to keep building them. The conventional sequence of civilization was backwards.",
      facts: [
        "G\u00f6bekli Tepe's T-shaped pillars weigh up to 20 tons and stand 5.5 meters tall — yet were erected without metal tools, wheels, or draft animals.",
        "The site was deliberately buried around 8000 BCE — someone filled in the stone circles with rubble on purpose, preserving them for 10,000 years.",
        "Wild einkorn wheat genetically closest to the first domesticated variety grows on the hills within sight of G\u00f6bekli Tepe.",
      ],
      source:
        "Schmidt, K. (2010). G\u00f6bekli Tepe \u2013 the Stone Age sanctuaries: New results of ongoing excavations with a special focus on sculptures and high reliefs. Documenta Praehistorica, 37, 239-256.",
      image: "/images/events/era-03/gobekli-tepe.webp",
      imageAlt: "Massive T-shaped stone pillars with animal carvings at Gobekli Tepe archaeological site in Turkey",
      imageCredit: "Wikimedia Commons",
    },
    {
      date: "c. 15,000 BCE",
      title: "The Wolf Who Came in from the Cold",
      brief:
        "Humans didn't domesticate dogs — dogs may have domesticated themselves by hanging around our campfires.",
      detail:
        "The partnership between humans and dogs is the oldest interspecies alliance in history, and it may not have been our idea. Genetic evidence places the divergence of dogs from wolves at roughly 15,000 to 40,000 years ago, though the exact date and location remain intensely debated. The most compelling scenario, supported by research from Greger Larson and others, suggests that wolves essentially domesticated themselves. Bolder, less aggressive wolves began scavenging around human campsites, eating scraps and refuse. Those wolves that tolerated human proximity gained a reliable food source; the humans gained an early warning system against predators and rival bands. Over generations, natural selection favored the tamest wolves — those with lower stress hormones, flatter faces, and more expressive eyebrows (the better to communicate with humans). The relationship deepened: dogs helped with hunting, guarding, hauling, and warmth. A 14,000-year-old burial at Bonn-Oberkassel in Germany contains an elderly man, a younger woman, and two dogs — one of them a puppy that had survived canine distemper for weeks, meaning someone nursed a sick puppy back to health. We have loved dogs for a very long time.",
      facts: [
        "A 14,000-year-old burial in Germany includes a puppy that survived weeks of canine distemper — meaning someone nursed it through illness.",
        "Dogs evolved more expressive eyebrow muscles than wolves, specifically enabling the 'puppy dog eyes' expression that triggers nurturing in humans.",
        "Dogs are the only large carnivore ever domesticated — a remarkable feat given that carnivore domestication is otherwise extraordinarily rare.",
      ],
      source:
        "Larson, G. et al. (2012). Rethinking dog domestication by integrating genetics, archeology, and biogeography. Proceedings of the National Academy of Sciences, 109(23), 8878-8883.",
    },
    {
      date: "c. 14,500 BCE",
      title: "Fired Earth: The World's Oldest Pots",
      brief:
        "Japanese hunter-gatherers invented pottery thousands of years before anyone farmed.",
      detail:
        "The conventional story of pottery is simple: farming led to settled life, settled life led to storage needs, and storage needs led to pottery. The J\u014dmon people of Japan ignored this script entirely. At Odai Yamamoto I and other sites, researchers have found ceramic vessels dated to roughly 16,500 years ago — the oldest securely dated pottery in the world. These early J\u014dmon pots, with their distinctive cord-marked surfaces (j\u014dmon literally means 'cord-marked'), were made by people who were emphatically not farmers. They were hunter-gatherers and fishers exploiting the rich marine and forest resources of late Pleistocene Japan. The pots show traces of fish oils and plant residues, suggesting they were used for cooking — perhaps to process nuts, render fish oil, or make soups and stews. This fundamentally challenges the assumption that pottery requires agriculture. The J\u014dmon people remained hunter-gatherers for over 10,000 years after inventing pottery, developing increasingly elaborate ceramics including some of the most spectacular prehistoric art objects ever made — the so-called 'flame vessels' of the Middle J\u014dmon period with their wild, exuberant rims spiraling upward like frozen fire.",
      facts: [
        "J\u014dmon pottery from Japan is the oldest in the world at roughly 16,500 years old — predating agriculture anywhere by thousands of years.",
        "The word 'J\u014dmon' means 'cord-marked,' describing the decorative technique of pressing twisted cord into wet clay before firing.",
        "J\u014dmon people remained hunter-gatherers for over 10,000 years after inventing pottery, disproving the idea that ceramics require farming.",
      ],
      source:
        "Craig, O.E. et al. (2013). Earliest evidence for the use of pottery. Nature, 496(7445), 351-354.",
    },
  ],
};

// ============================================================================
// ERA 04: Agricultural Revolution
// ============================================================================

const era04: Era = {
  id: 4,
  name: "Agricultural Revolution",
  number: "04",
  color: "#0f1a08",
  accent: "#6b7a4b",
  period: "10,000 – 3,000 BCE",
  tagline: "The decision that changed everything — and not all for the better",
  narrative:
    "Around twelve thousand years ago, in the hills of the Fertile Crescent, someone planted a seed on purpose — and accidentally detonated the most consequential revolution in human history. The shift from foraging to farming was not an invention but a trap: agriculture demanded more labor, produced less varied nutrition, and tethered people to land that needed constant tending. Yet it also enabled population growth on a scale that mobile foragers could never match, and sheer numbers made the transition irreversible. Within a few millennia, farming had spread across the globe, giving rise to permanent villages, then towns, then cities. With surplus came specialization; with specialization came hierarchy; with hierarchy came kings, priests, armies, and slaves. The world we live in — with all its wonders and all its cruelties — was born in those first tentative fields of wild wheat.",
  stats: [
    { label: "Crop Species", value: "8+" },
    { label: "First Cities", value: "10+" },
    { label: "Population Growth", value: "10x" },
  ],
  events: [
    {
      date: "c. 9500 BCE",
      title: "The Trap That Fed the World",
      brief:
        "Wild wheat becomes domesticated wheat in the Fertile Crescent — and nothing is ever the same.",
      detail:
        "The domestication of wheat was not a eureka moment but a slow, inadvertent process that unfolded over centuries in the foothills of the Fertile Crescent — the arc of relatively well-watered land stretching from modern-day Israel through Lebanon, Syria, and into southeastern Turkey and Iraq. Wild emmer and einkorn wheat grew abundantly in these hills, and foragers had been harvesting it for millennia. But a subtle selection pressure was at work. When gatherers harvested wild wheat, the seeds that shattered easily from the stalk fell to the ground and were lost; those with tougher rachises — the connective tissue holding seeds to the stalk — were disproportionately collected and carried back to camp. When some of those seeds were accidentally spilled near settlements, the tougher-rachis variants were overrepresented. Generation by generation, unconscious selection transformed wild wheat into a plant that could not reproduce without human help — its seeds clung to the stalk, waiting to be harvested. As George Willcox and others have documented, this process took roughly 1,000 to 2,000 years. By the time anyone realized what was happening, they were farmers, and there was no going back.",
      facts: [
        "The key genetic change in wheat domestication involved just a few mutations affecting the rachis — the tissue connecting seed to stalk.",
        "Domestication was so gradual that early farming sites contain mixtures of wild and domesticated grain for centuries.",
        "Domesticated wheat cannot reproduce without humans — its seeds do not shatter from the stalk, meaning they would rot in place without harvesting.",
      ],
      source:
        "Willcox, G., Fornite, S. & Herveux, L. (2008). Early Holocene cultivation before domestication in northern Syria. Vegetation History and Archaeobotany, 17(3), 313-325.",
      image: "/images/events/era-04/fertile-crescent-wheat.webp",
      imageAlt: "Golden wild emmer wheat growing in the hills of the Fertile Crescent",
      imageCredit: "Wikimedia Commons",
      connections: [
        { targetEraId: 5, targetEventIndex: 0, label: "Surplus led to record-keeping" },
      ],
    },
    {
      date: "c. 7500 – 5700 BCE",
      title: "The City Before Cities Were Invented",
      brief:
        "\u00c7atalh\u00f6y\u00fck housed 10,000 people with no streets, no central authority, and doors on the roof.",
      detail:
        "\u00c7atalh\u00f6y\u00fck, located on the Konya Plain of central Turkey, is one of the strangest and most important archaeological sites on Earth. At its peak around 7000 BCE, it housed up to 10,000 people in a honeycomb of mud-brick houses built wall-to-wall with no streets or ground-floor doors — residents entered their homes through holes in the roof and climbed down ladders inside. Excavated first by James Mellaart in the 1960s and later by Ian Hodder's team beginning in 1993, the site challenges every assumption about early urban life. There is no evidence of central authority, no palace, no temple precinct, no obvious social hierarchy. The dead were buried beneath the floors of living rooms — people literally lived on top of their ancestors. Walls were plastered and replastered dozens of times, some adorned with paintings of hunting scenes, geometric patterns, or — most famously — what appears to be the earliest known landscape painting, possibly depicting the eruption of the nearby Hasan Da\u011f volcano. \u00c7atalh\u00f6y\u00fck was an egalitarian experiment that lasted nearly two thousand years, suggesting that hierarchy and inequality were not inevitable consequences of settled life but choices — and early communities sometimes chose differently.",
      facts: [
        "Residents entered their homes through roof hatches and climbed down ladders — there were no streets or ground-level doors in the settlement.",
        "The dead were buried under the floors of homes, and skulls were sometimes removed, plastered over to recreate facial features, and displayed.",
        "A wall painting at \u00c7atalh\u00f6y\u00fck may depict the eruption of nearby Hasan Da\u011f volcano — potentially the oldest landscape painting in the world.",
      ],
      source:
        "Hodder, I. (2006). The Leopard's Tale: Revealing the Mysteries of \u00c7atalh\u00f6y\u00fck. Thames & Hudson.",
    },
    {
      date: "c. 7000 BCE",
      title: "Rice: The Other Revolution",
      brief:
        "In the wetlands of the Yangtze River, a completely independent agricultural revolution unfolds.",
      detail:
        "While wheat and barley were transforming the Fertile Crescent, a parallel agricultural revolution was quietly underway eight thousand kilometers to the east. In the middle and lower Yangtze River valley of China, communities were beginning to cultivate rice — a transformation that would eventually feed more people than any other crop in human history. The process, documented at sites like Shangshan, Kuahuqiao, and Hemudu, was as gradual as wheat domestication: wild rice was gathered, managed, and slowly selected over thousands of years. Dorian Fuller and colleagues have shown that the key morphological changes — non-shattering grains, thinner husks, and increased grain size — accumulated incrementally between roughly 8000 and 4000 BCE. What makes rice domestication particularly significant is its complete independence from Near Eastern agriculture. Nobody brought the idea from Mesopotamia to China. Two separate human populations, facing different ecological challenges on opposite sides of the globe, independently invented the same world-changing technology. Rice would eventually become the staple food for half the world's population, its paddy fields reshaping Asian landscapes, water systems, and social structures for ten thousand years and counting.",
      facts: [
        "Rice domestication was completely independent of Near Eastern agriculture — it was invented from scratch by Yangtze River communities.",
        "The transition from wild to fully domesticated rice took roughly 4,000 years — even longer than wheat domestication.",
        "Today, rice feeds more than 3.5 billion people — half the world's population depends on a crop first cultivated in China's Yangtze wetlands.",
      ],
      source:
        "Fuller, D.Q. et al. (2009). The domestication process and domestication rate in rice: Spikelet bases from the Lower Yangtze. Science, 323(5921), 1607-1610.",
    },
    {
      date: "c. 8500 BCE",
      title: "The Animals That Made Civilization Possible",
      brief:
        "Sheep, goats, and cattle voluntarily walked into our lives — and into history's first feedlots.",
      detail:
        "The domestication of animals was, if anything, even more transformative than the domestication of plants. Beginning with sheep and goats in the Zagros Mountains of western Iran around 8500 BCE, then cattle in the Fertile Crescent and separately in the Indus Valley, humans forged alliances with other species that would reshape civilization. The early stages of animal domestication, meticulously reconstructed by Melinda Zeder through analysis of age and sex profiles in animal bone assemblages, looked less like deliberate husbandry and more like mutual opportunism. Wild sheep may have been attracted to the disturbed habitats around human settlements, where grain spillage and garbage provided easy food. Humans tolerated and then encouraged their presence, gradually gaining control over breeding. The consequences cascaded. Domesticated animals provided not just meat but milk (a renewable protein source), wool (enabling textile production), leather, bone tools, dung fuel, and eventually draft power. Cattle in particular transformed farming — a single ox could plow in a day what took a human family a week. But animal domestication also created the conditions for epidemic disease, as pathogens jumped from livestock to humans in the crowded conditions of early farming villages.",
      facts: [
        "Sheep were among the first animals domesticated — their bone profiles in the Zagros Mountains show human management by 8500 BCE.",
        "Domesticated cattle eventually provided draft power, milk, leather, dung fuel, and bone tools — not just meat.",
        "Many major human diseases (measles, smallpox, influenza) evolved from pathogens that jumped from domestic animals to humans.",
      ],
      source:
        "Zeder, M.A. (2008). Domestication and early agriculture in the Mediterranean Basin: Origins, diffusion, and impact. Proceedings of the National Academy of Sciences, 105(33), 11597-11604.",
    },
    {
      date: "c. 6500 BCE",
      title: "Cooking in Clay",
      brief:
        "Pottery transforms from J\u014dmon curiosity to essential farming technology across the Near East.",
      detail:
        "Pottery arrived in the Fertile Crescent roughly 6500 BCE, thousands of years after its independent invention by J\u014dmon hunter-gatherers in Japan, and its impact on agricultural life was immediate and profound. Ceramic vessels solved problems that farming communities desperately needed solving: how to store surplus grain for months without losing it to moisture, insects, and rodents; how to cook tough, indigestible grains like wheat and barley into soft, nutritious porridge; and how to ferment beverages (some of the earliest ceramic residues show evidence of beer brewing). The technology spread with remarkable speed across the Near East and into Europe, evolving rapidly as potters experimented with clay composition, firing temperatures, and surface treatments. Olivier Nieuwenhuyse and others have documented how pottery styles became markers of cultural identity — communities developed distinctive decorative traditions that can be tracked across landscapes and centuries. Pottery also transformed social life in subtler ways. Stored grain created surplus; surplus created wealth differences; wealth differences created inequality. The humble pot, shaped by hand and fired in an open bonfire, was one of the unsung engines driving the emergence of complex society.",
      facts: [
        "Some of the earliest Near Eastern pottery residues contain traces of fermented beverages — beer may be nearly as old as farming itself.",
        "Pottery decoration became so regionally distinctive that archaeologists can identify specific communities by their ceramic styles alone.",
        "Before pottery, grain was stored in woven baskets lined with bitumen or plaster — a far less effective method against moisture and pests.",
      ],
      source:
        "Nieuwenhuyse, O.P. et al. (2010). Late Neolithic ceramics and ceramic technology in the Balikh Valley. In Interpreting the Late Neolithic of Upper Mesopotamia. Brepols Publishers, 305-320.",
    },
    {
      date: "c. 6000 BCE",
      title: "Making the Desert Bloom",
      brief:
        "Mesopotamian farmers dig the first irrigation canals and accidentally invent bureaucracy.",
      detail:
        "Southern Mesopotamia was a paradox: blessed with rich alluvial soil deposited by the Tigris and Euphrates rivers, it received too little rainfall for rain-fed agriculture. The solution — diverting river water through hand-dug canals to irrigate fields — was one of the most consequential engineering achievements in human history. The earliest irrigation systems, dating to roughly 6000 BCE at sites like Choga Mami in eastern Iraq studied by Joan Oates, were modest affairs: small channels diverting seasonal floodwaters to nearby fields. But irrigation systems have an inherent tendency toward complexity. Canals must be maintained, which requires coordinated labor. Water must be allocated fairly, which requires rules and authority. Upstream users can deprive downstream users, which requires adjudication. Within a few millennia, the logic of irrigation had produced the first complex administrative systems — and eventually the first states. There was also a hidden cost. Irrigation in arid climates causes salinization: water evaporates, leaving dissolved salts behind in the soil. Over centuries, productive farmland became toxic wasteland. Some scholars believe salinization contributed to the decline of Sumerian civilization — an early warning about the environmental consequences of agricultural intensification that we are still failing to heed.",
      facts: [
        "Irrigation in arid climates causes salinization — evaporating water deposits salts that can render soil infertile within centuries.",
        "The organizational demands of canal maintenance may have directly led to the emergence of the first bureaucracies and states.",
        "Ancient Sumerian texts document disputes over irrigation water allocation — some of humanity's oldest legal disputes concerned water rights.",
      ],
      source:
        "Oates, J. & Oates, D. (1976). The Rise of Civilization. Elsevier-Phaidon.",
    },
    {
      date: "c. 5500 BCE",
      title: "The Gleam of the First Metal",
      brief:
        "Someone drops a green stone into a fire and discovers that rocks can melt into something entirely new.",
      detail:
        "The discovery that certain colorful stones, when heated to extreme temperatures, would yield a shiny, malleable substance that could be hammered into shapes was one of those accidental revelations that partitioned human history into before and after. Copper smelting — the extraction of metal from ore through heat — appears to have been independently discovered in multiple locations: Anatolia, the Balkans, and Iran, between roughly 5500 and 5000 BCE. The site of Belovode in Serbia, studied by Miljana Radivojevi\u0107 and colleagues, provides some of the earliest evidence of smelting as a deliberate, repeated activity rather than a lucky accident. Copper ore was heated to over 1,000 degrees Celsius in purpose-built furnaces, and the resulting metal was cast into beads, hooks, and small tools. Early copper was too soft for heavy-duty use — stone tools remained superior for many purposes — but copper had properties no stone possessed: it could be melted and recast, repaired rather than replaced, and shaped into forms impossible to achieve by knapping. The Chalcolithic period, the Copper Age, was a transitional era that laid the metallurgical foundations for the Bronze Age revolution to come.",
      facts: [
        "Copper smelting requires temperatures above 1,083\u00b0C — achievable in charcoal-fueled furnaces but far beyond any ordinary campfire.",
        "The earliest smelted copper objects were beads and small ornaments, not tools — aesthetics may have driven metallurgy before utility.",
        "Copper smelting was independently invented in at least three regions: Anatolia, the Balkans, and the Iranian plateau.",
      ],
      source:
        "Radivojevi\u0107, M. et al. (2010). On the origins of extractive metallurgy: New evidence from Europe. Journal of Archaeological Science, 37(11), 2775-2787.",
    },
    {
      date: "c. 7000 – 5500 BCE",
      title: "Foundations on the Indus",
      brief:
        "Millennia before Mohenjo-daro, early settlers in the Indus Valley are building something remarkable.",
      detail:
        "Long before the great cities of Mohenjo-daro and Harappa rose to prominence around 2600 BCE, the roots of Indus Valley civilization were being planted at modest Neolithic sites like Mehrgarh, nestled at the foot of the Bolan Pass in what is now Balochistan, Pakistan. Excavated by Jean-Fran\u00e7ois Jarrige and his French archaeological team beginning in 1974, Mehrgarh revealed an unbroken sequence of occupation from roughly 7000 BCE onward — one of the longest continuous settlement records anywhere in South Asia. The earliest inhabitants lived in simple mud-brick houses, grew barley and wheat, and herded sheep and goats. Over the following millennia, Mehrgarh's residents developed increasingly sophisticated technologies: cotton cultivation (the earliest known anywhere), advanced dentistry (tiny holes drilled in teeth with flint-tipped bow drills), elaborate female figurines, and a ceramic tradition that would eventually feed into the distinctive pottery of the mature Indus civilization. Mehrgarh demonstrated that the Indus Valley civilization did not appear from nowhere — it grew from thousands of years of indigenous development, a continuous cultural trajectory from Neolithic village to Bronze Age metropolis.",
      facts: [
        "Mehrgarh contains the earliest known evidence of cotton cultivation, dated to approximately 5000 BCE.",
        "Residents practiced proto-dentistry — teeth with drilled holes have been found, some showing evidence of bitumen fillings.",
        "The site shows continuous occupation from 7000 BCE through 2600 BCE — a roughly 4,400-year unbroken sequence of cultural development.",
      ],
      source:
        "Jarrige, J.-F. (2008). Mehrgarh Neolithic. Pragdhara, 18, 135-154.",
    },
    {
      date: "c. 3500 BCE",
      title: "The Invention That Got Everything Rolling",
      brief:
        "The wheel wasn't invented for transportation — it was invented for making pottery.",
      detail:
        "The wheel is so fundamental to our concept of technology that we use 'reinventing the wheel' as a metaphor for wasted effort. Yet for most of human history, nobody had one. The oldest known wheels appear not as parts of vehicles but as potter's wheels — horizontal turntables used to shape clay vessels — in Mesopotamia and the Pontic steppe region around 3500 BCE. The use of wheels for transportation came slightly later, with the oldest known wheeled vehicles appearing around 3400-3100 BCE in multiple locations: Mesopotamia, the northern Caucasus, and central Europe, in what appears to have been a rapid, near-simultaneous adoption across a wide area. Richard Bulliet and others have explored why the wheel took so long to appear. The answer lies in its surprising complexity: a functional wheel-and-axle requires precisely fitted components (the axle must be round and smooth, the hole in the wheel must match exactly), making it far more technically demanding than it appears. The Americas, Australia, and sub-Saharan Africa never independently developed the wheel, partly because their large domesticated animals (in the case of the Americas, llamas) were unsuited to pulling wheeled vehicles, and partly because the wheel is genuinely one of the harder things to invent from scratch.",
      facts: [
        "The oldest known wheels were potter's wheels, not vehicle wheels — pottery, not transportation, drove the invention.",
        "The wheel-and-axle system requires such precise fitting that it is considered one of the most technically demanding simple machines to invent.",
        "The Americas never independently invented the wheel for transportation — though small wheeled toys have been found in Mesoamerican sites.",
      ],
      source:
        "Anthony, D.W. (2007). The Horse, the Wheel, and Language: How Bronze-Age Riders from the Eurasian Steppes Shaped the Modern World. Princeton University Press.",
      image: "/images/events/era-04/ancient-wheel.webp",
      imageAlt: "Ancient Mesopotamian stone wheel artifact from the Bronze Age",
      imageCredit: "Wikimedia Commons",
      animation: "wheel",
    },
    {
      date: "c. 3100 BCE",
      title: "The Stones That Stand for Eternity",
      brief:
        "On Salisbury Plain, Neolithic Britons begin building a monument so ambitious it will take 1,500 years to complete.",
      detail:
        "Stonehenge is arguably the most iconic prehistoric monument on Earth, yet it is deeply misunderstood. It was not built all at once but in phases spanning roughly 1,500 years, from about 3100 to 1600 BCE. The earliest phase was a simple circular earthwork — a ditch and bank enclosure with a ring of 56 pits (the Aubrey Holes) that may have held wooden posts or small standing stones. The massive sarsen stones and bluestones that define the monument's famous silhouette were erected later, around 2500 BCE. The sarsens, weighing up to 25 tons each, were dragged from the Marlborough Downs 25 miles to the north. The smaller bluestones, each weighing 2-5 tons, were transported an astonishing 150 miles from the Preseli Hills in southwestern Wales — a feat of logistics and determination that still defies easy explanation. Mike Parker Pearson's research has reframed Stonehenge as part of a larger ritual landscape, connected to the nearby settlement of Durrington Walls by processional avenues along the River Avon. In his interpretation, Durrington Walls was a place of the living and feasting, while Stonehenge was a domain of the dead — the two connected by water, the universal symbol of transition between worlds.",
      facts: [
        "Stonehenge's bluestones were transported approximately 150 miles from Wales — how Neolithic people moved multi-ton stones this far remains debated.",
        "The monument took roughly 1,500 years to build, with major construction phases around 3100, 2500, and 2000 BCE.",
        "Chemical analysis of animal bones at nearby Durrington Walls shows that people traveled from Scotland, Wales, and across England for feasting gatherings.",
      ],
      source:
        "Parker Pearson, M. (2012). Stonehenge: Exploring the Greatest Stone Age Mystery. Simon & Schuster.",
    },
  ],
};

// ============================================================================
// Export
// ============================================================================

export const erasGroup1: Era[] = [era01, era02, era03, era04];
