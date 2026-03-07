import { Era } from './eras-1-4';

export const erasGroup2: Era[] = [
  // ═══════════════════════════════════════════════════════════════════════════
  // ERA 05: ANCIENT CIVILIZATIONS (3,000 – 800 BCE)
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: 5,
    number: '05',
    name: 'Ancient Civilizations',
    color: '#d4a843',
    period: '3,000 – 800 BCE',
    accent: '#b89030',
    tagline: 'Writing, law, and the birth of empires',
    narrative:
      'Humanity crossed its most consequential threshold when symbols pressed into wet clay became permanent thought. The first writing systems in Sumer unlocked everything that followed — tax records became literature, oral laws became codified justice, and fleeting memory became enduring history. Great bronze age civilizations rose along rivers in Mesopotamia, Egypt, the Indus Valley, and China, each independently inventing monumental architecture, long-distance trade, and social hierarchies that would echo for millennia. Then, around 1177 BCE, it all came crashing down in one of history\'s most mysterious systemic collapses.',
    stats: [
      { label: 'Writing Systems', value: '5+' },
      { label: 'Major Empires', value: '8' },
      { label: 'Bronze Age Span', value: '2,000 yrs' },
    ],
    events: [
      {
        date: 'c. 3400 BCE',
        title: 'Cuneiform: When Humanity Learned to Remember',
        brief:
          'Mesopotamian accountants accidentally invented the most powerful technology in human history.',
        detail:
          'In the mud-brick cities of southern Mesopotamia, temple administrators faced a mundane problem: how to track grain shipments and livestock inventories across a growing bureaucracy. Their solution — pressing reed styluses into soft clay tablets — accidentally created the most transformative technology our species has ever produced. What began as simple pictographs for barley and sheep evolved over centuries into cuneiform, a flexible writing system capable of recording poetry, law, medicine, and mathematics. The oldest known literary works, administrative archives spanning thousands of years, and the first dictionaries all emerged from this tradition. Writing didn\'t just record civilization — it made civilization possible, enabling complex governance, intergenerational knowledge transfer, and the accumulation of intellectual capital that no oral tradition could match.',
        facts: [
          'The earliest cuneiform tablets are beer and barley ration lists — accounting, not literature, drove the invention of writing.',
          'Over half a million cuneiform tablets have been excavated, and most remain untranslated due to a global shortage of specialists.',
          'Cuneiform was used continuously for over 3,000 years, making it the longest-used writing system in human history.',
        ],
        source:
          'Schmandt-Besserat, D. (1996). How Writing Came About. University of Texas Press.',
        image: "/images/events/era-05/cuneiform-tablet.webp",
        imageAlt: "Ancient Sumerian clay tablet inscribed with cuneiform writing",
        imageCredit: "Wikimedia Commons",
        animation: "cuneiform",
        connections: [
          { targetEraId: 8, targetEventIndex: 0, label: "Written word awaited mass reproduction" },
        ],
      },
      {
        date: 'c. 2560 BCE',
        title: 'The Great Pyramid: Engineering the Impossible',
        brief:
          'Built with breathtaking precision by a well-fed workforce, not by the slaves of popular imagination.',
        detail:
          'For over 3,800 years, the Great Pyramid of Giza held the title of tallest human-made structure on Earth. Constructed during the reign of Pharaoh Khufu, this 146-meter monument required an estimated 2.3 million limestone blocks, each averaging 2.5 tons, assembled with joints so precise you cannot slip a razor blade between them. Contrary to Hollywood mythology, the builders were not slaves but skilled laborers organized into competitive work gangs with names like "Friends of Khufu" and "Drunkards of Menkaure." Archaeological excavations of the workers\' village at Giza reveal a population that ate beef regularly — a luxury food — received medical care for broken bones, and took pride in their monumental work. The pyramid\'s base is level to within 2.1 centimeters across 230 meters, a feat that challenges modern surveying equipment.',
        facts: [
          'The mortar used in the Great Pyramid has been analyzed but never successfully replicated — its exact formula remains unknown.',
          'The pyramid was originally encased in polished white Tura limestone that would have blazed like a mirror in the desert sun.',
          'Workers\' graffiti found inside the pyramid includes the gang name "Friends of Khufu," revealing organized labor teams, not slave crews.',
        ],
        source:
          'Lehner, M. (1997). The Complete Pyramids: Solving the Ancient Mysteries. Thames & Hudson.',
        image: "/images/events/era-05/great-pyramid-giza.webp",
        imageAlt: "The Great Pyramid of Giza against a clear sky, the last surviving Wonder of the Ancient World",
        imageCredit: "Wikimedia Commons",
      },
      {
        date: 'c. 2500 BCE',
        title: 'Indus Valley: The Civilization That Chose Equality',
        brief:
          'A massive urban society with flush toilets and no palaces — and we still cannot read their writing.',
        detail:
          'At its peak, the Indus Valley civilization encompassed over five million people across an area larger than ancient Egypt and Mesopotamia combined. The cities of Harappa and Mohenjo-daro featured the world\'s first known urban sanitation systems — virtually every house connected to covered drains running beneath standardized grid-pattern streets. Yet this civilization presents a stunning puzzle: despite its sophistication, archaeologists have found no palaces, no monumental temples, no royal tombs, and no evidence of a warrior class. The Indus people used standardized weights and measures across hundreds of kilometers, suggesting centralized coordination without apparent autocracy. Their undeciphered script, found on thousands of small seals, remains one of archaeology\'s greatest unsolved mysteries. When the civilization declined around 1900 BCE, it left behind questions that still challenge our assumptions about power and progress.',
        facts: [
          'Indus Valley cities had a higher percentage of homes with private toilets and baths than modern-day Pakistan or India.',
          'Their standardized brick ratio of 4:2:1 was used uniformly across settlements separated by over 1,000 kilometers.',
          'The Indus script has resisted all decipherment attempts — with only about 400 known symbols and no bilingual texts, it may never be read.',
        ],
        source:
          'Kenoyer, J. M. (1998). Ancient Cities of the Indus Valley Civilization. Oxford University Press.',
      },
      {
        date: 'c. 1754 BCE',
        title: 'Hammurabi\'s Code: Justice Carved in Stone',
        brief:
          'The world\'s most famous law code wasn\'t the first — but it was the one that changed everything.',
        detail:
          'When King Hammurabi of Babylon commissioned his famous law code, he wasn\'t inventing legal codification — earlier Sumerian codes predated his by three centuries. What made Hammurabi\'s 282 laws revolutionary was their public accessibility, carved onto a massive black diorite stele placed where any citizen could read them. The code reveals a society of startling complexity: it regulated medical malpractice fees, construction liability, divorce proceedings, and minimum wages for ox drivers. Its famous "eye for an eye" provisions applied only between social equals — injuries to lower classes required monetary compensation instead. The stele\'s prologue declares that the gods appointed Hammurabi "to make justice visible in the land, to destroy the wicked and the evil, so that the strong should not harm the weak." This radical idea — that rulers govern by enforcing publicly known laws rather than arbitrary decree — planted seeds that would eventually grow into constitutional government.',
        facts: [
          'The stele was stolen from Babylon by Elamite raiders around 1155 BCE and rediscovered in Susa, Iran, in 1901 CE.',
          'One law mandated that if a house collapsed and killed the owner, the builder would be executed — possibly history\'s first building code.',
          'Female tavern keepers who overcharged customers could be sentenced to death by drowning, revealing both regulation and gender roles.',
        ],
        source:
          'Roth, M. T. (1997). Law Collections from Mesopotamia and Asia Minor. Scholars Press.',
      },
      {
        date: 'c. 1200 BCE',
        title: 'Oracle Bones: China\'s First Written Questions',
        brief:
          'Shang Dynasty kings asked turtle shells about the future — and accidentally preserved the past.',
        detail:
          'In the royal courts of Anyang, Shang Dynasty diviners practiced a ritual that would preserve China\'s earliest written records. They inscribed questions onto turtle plastrons and ox scapulae — "Will the king\'s toothache improve?" "Should we attack the Qiang people?" "Will the harvest be good?" — then applied intense heat until the bones cracked. The patterns of cracks were interpreted as answers from ancestral spirits. These oracle bone inscriptions, dating to roughly 1200 BCE, represent the oldest verified form of Chinese writing and the direct ancestor of modern Chinese characters. Over 150,000 fragments have been recovered since their accidental discovery in 1899, when a Qing Dynasty scholar noticed inscriptions on "dragon bones" being sold as traditional medicine. The inscriptions reveal a world of constant warfare, elaborate ancestor worship, human sacrifice, and a king who was simultaneously political leader, military commander, and chief priest.',
        facts: [
          'Oracle bones were ground into powder and sold as traditional medicine for centuries before scholars recognized they bore ancient writing in 1899.',
          'About 4,500 distinct characters appear on oracle bones, of which only roughly 1,500 have been definitively deciphered.',
          'One inscription records a Shang queen, Fu Hao, commanding an army of 13,000 soldiers — the earliest record of a female military leader in Chinese history.',
        ],
        source:
          'Keightley, D. N. (2000). The Ancestral Landscape: Time, Space, and Community in Late Shang China. University of California Press.',
      },
      {
        date: 'c. 1500 BCE',
        title: 'Hittite Iron: The Metal That Ended an Age',
        brief:
          'A small Anatolian kingdom discovered how to smelt iron and accidentally obsoleted an entire civilization model.',
        detail:
          'For centuries, iron was rarer than gold — occasional pieces fell from the sky as meteorites, and the metal was fashioned into ceremonial daggers for kings. Then Hittite metalworkers in central Anatolia cracked the secret of smelting iron from terrestrial ore, a process requiring temperatures and techniques far beyond bronze production. The Hittites guarded this knowledge jealously, and iron objects appear in their diplomatic correspondence as prestige gifts more valuable than gold. A famous letter from a Hittite king to an Assyrian ruler apologizes that "good iron is not available in my seal house" and promises delivery later — treating refined iron as a strategic state secret. When the Hittite Empire collapsed around 1180 BCE, ironworking knowledge dispersed across the Mediterranean and Near East, triggering the transition from the Bronze Age to the Iron Age. Suddenly, any society with iron ore could arm itself — and the old bronze-dependent power structures crumbled.',
        facts: [
          'The earliest known iron artifacts predate smelting — they were hammered from meteorites, which ancient Egyptians called "iron from the sky."',
          'A Hittite iron dagger found in Tutankhamun\'s tomb was made from meteoric iron, confirmed by its nickel content, making it a royal diplomatic gift.',
          'Iron ore is hundreds of times more abundant than copper and tin combined, which meant iron democratized weapon-making and broke bronze-age monopolies.',
        ],
        source:
          'Waldbaum, J. C. (1978). From Bronze to Iron: The Transition from the Bronze Age to the Iron Age in the Eastern Mediterranean. Studies in Mediterranean Archaeology.',
        animation: "forge",
      },
      {
        date: 'c. 1250 BCE',
        title: 'The Trojan War Era: Where Myth Meets Archaeology',
        brief:
          'Heinrich Schliemann was a con artist and a genius — and Troy was real after all.',
        detail:
          'For centuries, scholars dismissed the Trojan War as pure mythology until Heinrich Schliemann — a self-made millionaire, pathological liar, and brilliant amateur archaeologist — excavated a mound called Hisarlik in northwestern Turkey in the 1870s. He found not one Troy but nine cities built on top of each other, spanning millennia. The layer known as Troy VIIa, dating to around 1250 BCE, shows signs of violent destruction: arrowheads embedded in walls, hastily buried human remains, and evidence of intense fire. Whether this destruction corresponds to Homer\'s epic siege remains debated, but the archaeological evidence confirms that a prosperous Bronze Age city at this strategic location was indeed destroyed by warfare during the period tradition assigns to the Trojan War. The site controlled access to the Dardanelles strait, making it a prize worth fighting over regardless of any Helen.',
        facts: [
          'Schliemann illegally smuggled "Priam\'s Treasure" out of Ottoman Turkey — the gold artifacts were seized by the Soviet Union in 1945 and remain in Moscow.',
          'Troy VIIa contained buried storage jars set into house floors, suggesting residents were stockpiling food during a siege.',
          'Hittite diplomatic texts reference a troublesome western vassal state called "Wilusa," which linguists believe is the Hittite name for Ilion (Troy).',
        ],
        source:
          'Bryce, T. (2006). The Trojans and Their Neighbours. Routledge.',
      },
      {
        date: 'c. 1177 BCE',
        title: 'The Bronze Age Collapse: History\'s First Systems Failure',
        brief:
          'In fifty years, every major civilization in the Eastern Mediterranean fell — and nobody knows exactly why.',
        detail:
          'Around 1177 BCE, the interconnected Bronze Age world experienced a catastrophic systems failure that destroyed or severely damaged every major civilization in the Eastern Mediterranean within a single generation. The Hittite Empire vanished entirely. Mycenaean Greece descended into a dark age that erased literacy. Egypt survived but never recovered its former power. The great trading cities of Ugarit and Alalakh were burned and abandoned forever. Egyptian records blame mysterious "Sea Peoples," but modern scholarship points to a cascading combination of factors: climate change triggered drought and famine, earthquakes damaged key cities, trade networks that had made bronze-age economies interdependent became vectors of collapse when any link failed, and internal rebellions exploited the chaos. The Bronze Age Collapse stands as a sobering reminder that highly interconnected, complex civilizations can disintegrate with terrifying speed when multiple stressors align.',
        facts: [
          'A clay tablet found at Ugarit, baked hard by the fire that destroyed the city, is a desperate plea for military aid — it was never sent.',
          'DNA analysis of Sea Peoples remains from Ashkelon shows they likely originated from southern Europe, confirming Egyptian artistic depictions.',
          'The collapse caused such thorough cultural disruption that the Greeks lost the ability to write for roughly 400 years.',
        ],
        source:
          'Cline, E. H. (2014). 1177 B.C.: The Year Civilization Collapsed. Princeton University Press.',
      },
      {
        date: 'c. 1050 BCE',
        title: 'The Phoenician Alphabet: Twenty-Two Letters That Changed Everything',
        brief:
          'A trading people who couldn\'t be bothered with hieroglyphs invented the ancestor of nearly every alphabet on Earth.',
        detail:
          'The Phoenicians were merchants, not scholars, and their greatest invention reflected pure commercial pragmatism. Egyptian hieroglyphs required years of specialized training. Mesopotamian cuneiform demanded mastery of hundreds of signs. The Phoenicians stripped all of that away, creating an alphabet of just twenty-two consonant letters that any trader could learn in weeks. This wasn\'t entirely original — they adapted earlier Proto-Sinaitic scripts — but the Phoenicians\' maritime trade network spread their alphabet across the entire Mediterranean world. The Greeks adopted it and added vowels, creating the alphabet that would birth Latin, Cyrillic, and eventually the script you are reading right now. The Aramaic branch of the Phoenician alphabet gave rise to Hebrew, Arabic, and scripts used across Central and South Asia. One small trading nation\'s practical shortcut became the foundation of literacy for most of the human race.',
        facts: [
          'The word "alphabet" itself comes from the first two Phoenician letters: aleph (ox) and bet (house).',
          'Phoenician was written right-to-left — the Greeks initially copied this, then experimented with alternating directions before settling on left-to-right.',
          'The Phoenicians never called themselves Phoenicians — that was a Greek name meaning "purple people," after their famous Tyrian purple dye.',
        ],
        source:
          'Markoe, G. E. (2000). Phoenicians. University of California Press.',
      },
      {
        date: 'c. 1500 BCE',
        title: 'The Olmec: America\'s Mysterious Mother Civilization',
        brief:
          'Colossal stone heads weighing up to 50 tons, carved in the jungle — and we still don\'t know how they moved them.',
        detail:
          'In the swampy lowlands of Mexico\'s Gulf Coast, the Olmec civilization emerged as the earliest complex society in Mesoamerica, predating the Maya by over a thousand years. Their most iconic legacy is a series of colossal basalt heads, some standing nearly three meters tall and weighing up to 50 tons, each carved with distinct individualized features that likely represent specific rulers. The basalt was quarried from the Tuxtla Mountains, over 80 kilometers away, and transported through dense tropical jungle and swampland without wheeled vehicles or draft animals — a logistical feat that still puzzles engineers. The Olmec developed what may be the earliest writing system in the Americas, created sophisticated astronomical calendars, built the first Mesoamerican ball courts, and established trade networks stretching hundreds of kilometers. Their artistic and religious traditions — including the feathered serpent, ritual bloodletting, and the sacred ballgame — would permeate every subsequent Mesoamerican civilization.',
        facts: [
          'Seventeen colossal Olmec heads have been found, and each wears a distinctive helmet, possibly representing protective gear for the ritual ballgame.',
          'The Olmec practiced deliberate cranial modification on infants and elaborate dental work including jade inlays in teeth.',
          'A 2006 discovery of an Olmec writing block called the Cascajal Block, dating to about 900 BCE, may represent the oldest writing in the Western Hemisphere.',
        ],
        source:
          'Pool, C. A. (2007). Olmec Archaeology and Early Mesoamerica. Cambridge University Press.',
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // ERA 06: CLASSICAL WORLD (800 BCE – 500 CE)
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: 6,
    number: '06',
    name: 'Classical World',
    color: '#a89bcc',
    period: '800 BCE – 500 CE',
    accent: '#8878b0',
    tagline: 'Philosophy, democracy, and empires that shaped the world',
    narrative:
      'The Classical era witnessed humanity\'s most extraordinary intellectual flowering. In Greece, ordinary citizens invented democracy and philosophers asked questions we still cannot answer. In India, a prince who abandoned his throne sparked a religion that would reshape Asia. In China, a wandering teacher laid down ethical principles that would govern the world\'s largest civilization for two millennia. Alexander the Great smashed the boundaries between East and West, the Roman Republic demonstrated that citizens could govern themselves before demonstrating that they couldn\'t, and the Silk Road wove the first threads of a truly global economy. By the time Rome fell in 476 CE, the classical world had invented the intellectual and political vocabulary that humanity still uses today.',
    stats: [
      { label: 'Population', value: '300M' },
      { label: 'Major Religions', value: '5' },
      { label: 'Silk Road Length', value: '4,000 mi' },
    ],
    events: [
      {
        date: '508 BCE',
        title: 'Athenian Democracy: The Riskiest Experiment in History',
        brief:
          'A radical aristocrat handed power to ordinary citizens — and they used it to build the greatest city of the ancient world.',
        detail:
          'When Cleisthenes reformed Athenian governance in 508 BCE, he created something the world had never seen: a system where major decisions — war, taxation, public works, criminal trials — were made directly by an assembly of ordinary male citizens. This was not representative democracy as we know it; this was radical direct democracy where any citizen could speak, propose laws, and vote. Key officials were chosen by lottery, not election, on the theory that elections favored the wealthy and well-connected. The system was deeply imperfect — women, slaves, and foreigners were excluded, meaning perhaps only 30,000 of Athens\' 300,000 residents could participate. Yet this flawed experiment produced the most extraordinary cultural flowering in human history: Athenian democracy sustained the tragedies of Sophocles, the philosophy of Socrates, the histories of Thucydides, and the architecture of the Parthenon, all within a single remarkable century.',
        facts: [
          'Athenians could vote to exile any citizen for ten years through "ostracism" — writing the name of their target on a pottery shard called an ostrakon.',
          'Jurors in Athenian courts were selected by a machine called a kleroterion that used bronze tokens and a random-ball mechanism to prevent bribery.',
          'Athens\' democracy lasted about 180 years — longer than the United States has existed under its current constitution to date.',
        ],
        source:
          'Ober, J. (2008). Democracy and Knowledge: Innovation and Learning in Classical Athens. Princeton University Press.',
        image: "/images/events/era-06/parthenon-athens.webp",
        imageAlt: "The Parthenon atop the Acropolis in Athens, symbol of classical Greek democracy and culture",
        imageCredit: "Wikimedia Commons",
        connections: [
          { targetEraId: 9, targetEventIndex: 0, label: "Inspired modern democratic revolutions" },
        ],
      },
      {
        date: 'c. 528 BCE',
        title: 'Buddha\'s Enlightenment: A Prince Who Chose Suffering',
        brief:
          'Siddhartha Gautama sat under a tree and refused to move until he understood why humans suffer.',
        detail:
          'The story begins with a sheltered prince. Siddhartha Gautama grew up in a palace where his father, the king of the Shakya clan in what is now Nepal, reportedly shielded him from all evidence of human suffering — old age, sickness, death. When Siddhartha finally encountered these realities, the shock drove him to abandon his wife, newborn son, and kingdom to wander as a homeless ascetic seeking the root cause of suffering. After six years of extreme practices that nearly killed him, he sat beneath a Bodhi tree in Bodh Gaya, India, and resolved not to rise until he achieved enlightenment. The insights he reached that night — that suffering arises from attachment, that liberation is possible through disciplined practice — became the foundation of Buddhism. Within centuries, his teachings had spread across Asia, fundamentally reshaping the philosophical and spiritual landscape from Sri Lanka to Japan.',
        facts: [
          'The oldest surviving Buddhist texts were not written down until about 400 years after Buddha\'s death — they were preserved entirely through oral recitation.',
          'Buddha explicitly rejected the Hindu caste system, accepting followers from all social classes including former criminals and courtesans.',
          'The Bodhi tree under which Buddha reportedly achieved enlightenment still exists in Bodh Gaya — or rather, a descendant of the original tree, replanted multiple times over millennia.',
        ],
        source:
          'Gethin, R. (1998). The Foundations of Buddhism. Oxford University Press.',
      },
      {
        date: 'c. 500 BCE',
        title: 'Confucius: The Teacher Nobody Would Hire',
        brief:
          'Rejected by every ruler he approached, a wandering teacher accidentally became the most influential thinker in Asian history.',
        detail:
          'Kong Qiu — known to the West as Confucius — spent most of his adult life as a political failure. Born into minor nobility in the state of Lu during China\'s chaotic Warring States period, he believed that good governance required cultivated, ethical leaders who ruled through moral example rather than coercion. He spent fourteen years wandering from state to state, offering his services as an advisor, and was rejected or ignored at every turn. Rulers wanted military strategists, not ethics professors. Yet Confucius\' students recorded his teachings in the Analerta, and within centuries his philosophy of hierarchical social harmony, filial piety, ritual propriety, and self-cultivation through education became the official ideology of the Chinese imperial state. For over two thousand years, Confucian principles shaped governance, education, family structure, and social ethics across China, Korea, Japan, and Vietnam — arguably influencing more human lives than any other philosophical tradition.',
        facts: [
          'Confucius never wrote down his teachings — the Analects were compiled by his students after his death, much like the Gospels recording Jesus\' words.',
          'The Chinese civil service exam system, based on Confucian texts, ran continuously for over 1,300 years until it was abolished in 1905.',
          'Confucius\' family tree is the longest recorded in human history, spanning over 80 generations and including over 2 million registered descendants.',
        ],
        source:
          'Nylan, M. & Wilson, T. (2010). Lives of Confucius: Civilization\'s Greatest Sage Through the Ages. Doubleday.',
      },
      {
        date: '334–323 BCE',
        title: 'Alexander the Great: Conquest as Cultural Revolution',
        brief:
          'Dead at 32, he had conquered the known world and blended civilizations in ways that would outlast every empire he built.',
        detail:
          'Alexander III of Macedon inherited his father Philip\'s superb army at age 20 and immediately launched the most audacious military campaign in ancient history. In eleven years, he defeated the Persian Empire — the largest the world had ever seen — conquered Egypt, marched through Central Asia, and pushed into India before his exhausted army finally refused to go further. But Alexander\'s true legacy was not conquest; it was fusion. He founded over twenty cities (most named Alexandria), actively encouraged intermarriage between Greeks and local populations, adopted Persian court customs, and spread Greek language and culture from the Nile to the Indus. The "Hellenistic" civilization that resulted from this cultural collision produced extraordinary hybrid achievements: Greek-Buddhist art in Afghanistan, Egyptian-Greek science in Alexandria, and philosophical traditions that blended Stoic, Zoroastrian, and Indian thought.',
        facts: [
          'Alexander\'s body was preserved in a honey-filled coffin and displayed in Alexandria for centuries — its current location is one of archaeology\'s great mysteries.',
          'The Library of Alexandria, founded by Alexander\'s successor Ptolemy, may have held up to 400,000 scrolls, representing the ancient world\'s greatest concentration of knowledge.',
          'Alexander named a city after his horse Bucephalus (Bucephala, in modern Pakistan) after the animal died in battle — it is the only city in history named for a horse.',
        ],
        source:
          'Green, P. (1991). Alexander of Macedon, 356-323 B.C.: A Historical Biography. University of California Press.',
      },
      {
        date: 'c. 260 BCE',
        title: 'Ashoka\'s Transformation: The Emperor Who Chose Peace',
        brief:
          'After conquering Kalinga in a war that killed 100,000 people, India\'s mightiest emperor renounced violence forever.',
        detail:
          'Emperor Ashoka of the Maurya dynasty ruled the largest empire in Indian history, stretching from Afghanistan to Bangladesh. In 260 BCE, he completed his territorial expansion by conquering Kalinga (modern Odisha) in a devastating war that killed an estimated 100,000 soldiers and displaced 150,000 civilians. But unlike every other ancient conqueror, Ashoka was horrified by what he had done. He publicly expressed remorse through rock edicts carved across his empire, converted to Buddhism, and devoted the remaining decades of his reign to promoting nonviolence, religious tolerance, animal welfare, and social welfare programs. He built hospitals, planted roadside trees, dug wells, and sent Buddhist missionaries as far as Greece and Sri Lanka. His edicts, rediscovered and deciphered in the 19th century, reveal a ruler genuinely struggling with the moral weight of power — a philosophical sophistication unmatched by any ancient monarch.',
        facts: [
          'Ashoka\'s rock edicts, carved in multiple languages across the subcontinent, constituted the world\'s first known public mass-communication campaign.',
          'The lion capital from Ashoka\'s pillar at Sarnath is now the national emblem of modern India, and his dharma wheel appears on the Indian flag.',
          'Ashoka established what may be the world\'s first animal hospitals and banned recreational hunting — revolutionary animal welfare legislation over 2,200 years ago.',
        ],
        source:
          'Thapar, R. (2012). Asoka and the Decline of the Mauryas. Oxford University Press.',
      },
      {
        date: '509 BCE',
        title: 'The Roman Republic: How Farmers Built a Superpower',
        brief:
          'Rome\'s citizen-soldiers conquered the Mediterranean by building roads, not just swinging swords.',
        detail:
          'When Roman aristocrats expelled their last king in 509 BCE and established a republic governed by elected senators and magistrates, they created a political system that would prove astonishingly durable. For nearly five centuries, the Republic expanded through a combination of military excellence, engineering genius, and a remarkable ability to absorb conquered peoples into the Roman system. The secret weapon was not the legions — it was infrastructure. Roman roads, aqueducts, and standardized laws transformed conquered territories into integrated provinces whose inhabitants often preferred Roman governance to whatever came before. The Republic\'s internal politics were ferociously competitive: aristocratic families fought for prestige through military commands and public building projects, channeling ambition into state service. This competitive energy drove expansion but also planted the seeds of destruction — when generals like Marius, Sulla, and eventually Caesar turned their armies against the state itself.',
        facts: [
          'The Roman road network eventually exceeded 400,000 kilometers — roughly ten times the length of Earth\'s circumference.',
          'Roman concrete (opus caementicium) used volcanic ash and is actually stronger than modern Portland cement — the Pantheon\'s dome still stands after 1,900 years.',
          'Roman engineers built aqueducts with a gradient as precise as 1 centimeter per 30 meters, delivering millions of liters of fresh water daily to cities.',
        ],
        source:
          'Beard, M. (2015). SPQR: A History of Ancient Rome. Liveright Publishing.',
      },
      {
        date: '44 BCE',
        title: 'The Assassination of Caesar: The Murder That Killed a Republic',
        brief:
          'Twenty-three stab wounds meant to save Roman democracy instead destroyed it forever.',
        detail:
          'On the Ides of March, 44 BCE, a group of Roman senators stabbed Julius Caesar twenty-three times on the floor of the Senate, convinced they were saving the Republic from a would-be king. They could not have been more wrong. Caesar\'s assassination triggered seventeen years of civil war that killed hundreds of thousands and ended with Caesar\'s adopted heir Octavian — renamed Augustus — establishing the very monarchy the assassins had tried to prevent. The conspirators fatally misread the political moment: the Republic\'s institutions had been hollowed out by decades of civil strife, and the urban poor and military veterans who formed Caesar\'s base wanted a strong leader, not a restoration of senatorial privilege. Brutus and Cassius, celebrated by later generations as noble tyrannicides, were in their own time seen by most Romans as ungrateful murderers who had betrayed their patron and plunged the world into chaos.',
        facts: [
          'Caesar was stabbed 23 times, but a physician named Antistius determined that only one wound — the second stab to the chest — was actually fatal.',
          'Caesar\'s last words were probably not "Et tu, Brute?" — ancient sources suggest he said nothing, or possibly spoke in Greek: "Kai su, teknon?" (You too, child?).',
          'Caesar\'s funeral pyre in the Roman Forum was so massive that it threatened nearby buildings, and the crowd used furniture from surrounding shops as fuel.',
        ],
        source:
          'Strauss, B. (2015). The Death of Caesar: The Story of History\'s Most Famous Assassination. Simon & Schuster.',
      },
      {
        date: 'c. 30 CE',
        title: 'Jesus of Nazareth: The Execution That Created a World Religion',
        brief:
          'A Jewish preacher from a backwater province was executed by Rome — and his followers changed everything.',
        detail:
          'In the Roman province of Judaea, a Jewish itinerant preacher gathered followers with a message of radical compassion, the coming Kingdom of God, and sharp criticism of both religious authorities and social inequality. Jesus of Nazareth\'s public ministry lasted perhaps three years before Roman authorities, likely viewing him as a potential source of political unrest, executed him by crucifixion around 30 CE. For Rome, this was a routine disposal of a provincial troublemaker. But Jesus\' followers, claiming he had risen from the dead, began spreading his teachings with extraordinary energy. Within a generation, the apostle Paul had transformed a Jewish messianic movement into a universal religion accessible to non-Jews across the Roman world. Within three centuries, Christianity had grown from a handful of Galilean fishermen to the official religion of the Roman Empire itself — the most dramatic religious transformation in human history.',
        facts: [
          'The earliest Christian writings are Paul\'s letters, not the Gospels — Paul wrote in the 50s CE, while the earliest Gospel (Mark) dates to around 70 CE.',
          'Crucifixion was so shameful that no Roman citizen could be subjected to it — it was reserved exclusively for slaves, pirates, and provincial rebels.',
          'The fish symbol used by early Christians (ichthys) served as a secret identification sign during periods of persecution — each letter stood for "Jesus Christ, God\'s Son, Savior" in Greek.',
        ],
        source:
          'Ehrman, B. D. (2014). How Jesus Became God: The Exaltation of a Jewish Preacher from Galilee. HarperOne.',
      },
      {
        date: 'c. 200 BCE – 200 CE',
        title: 'The Silk Road: The Internet of the Ancient World',
        brief:
          'More than trade routes — these were civilization\'s first information superhighways, carrying ideas that changed everything.',
        detail:
          'The Silk Road was never a single road, and silk was never its most important cargo. This sprawling network of overland and maritime trade routes connecting China to the Mediterranean carried something far more transformative than luxury goods: it carried ideas. Buddhism traveled from India to China along these routes. Christianity and Islam spread eastward. Papermaking, gunpowder, and the compass moved west. Musical instruments, artistic styles, medical knowledge, and mathematical concepts crossed civilizational boundaries in ways that no empire\'s conquests could achieve. Merchants, monks, diplomats, and refugees all used these routes, creating multicultural oasis cities like Samarkand, Kashgar, and Dunhuang where Chinese, Indian, Persian, Greek, and Turkic cultures blended into extraordinary hybrid civilizations. The Silk Road demonstrated that human progress accelerates most dramatically not through isolation and purity, but through contact, exchange, and the creative collision of different ways of understanding the world.',
        facts: [
          'A Roman glass bowl was found in a Chinese tomb dating to 100 CE, and Chinese silk has been identified in the hair of an Egyptian mummy from the same period.',
          'The Black Death likely traveled the Silk Road from Central Asia to Europe, carried by fleas on marmots traded for their fur.',
          'Ancient DNA from skeletons found along the Silk Road shows that cities like Samarkand had populations with mixed European and East Asian ancestry as early as 200 BCE.',
        ],
        source:
          'Hansen, V. (2012). The Silk Road: A New History. Oxford University Press.',
        image: "/images/events/era-06/silk-road-caravan.webp",
        imageAlt: "Camel caravan traversing desert dunes along the ancient Silk Road trade route",
        imageCredit: "Wikimedia Commons",
      },
      {
        date: '476 CE',
        title: 'The Fall of Rome: Not with a Bang but a Whimper',
        brief:
          'The "fall" of the Roman Empire was less dramatic than Hollywood suggests — and half of it survived for another thousand years.',
        detail:
          'On September 4, 476 CE, a Germanic chieftain named Odoacer deposed Romulus Augustulus, a teenager who was Western Roman Emperor in name only. There was no great battle, no dramatic last stand. The event barely registered with contemporaries because the Western Empire had been functionally dead for decades — real power had long since passed to Germanic generals who maintained a fiction of Roman authority. The Eastern Roman Empire, based in Constantinople, continued to thrive for another thousand years as the Byzantine Empire. The "fall of Rome" is really a story of gradual transformation rather than sudden collapse: Roman institutions, law, language, and religion persisted throughout the so-called Dark Ages, embedded in the very fabric of the successor kingdoms. Latin remained the language of law, scholarship, and religion. Roman roads still carried traffic. The Catholic Church preserved Roman administrative structures. Rome never truly fell — it evolved.',
        facts: [
          'Romulus Augustulus, the "last" Western Roman Emperor, was given a pension and a villa in Campania by his deposer Odoacer, and apparently lived comfortably.',
          'The Eastern Roman Empire (Byzantines) outlasted the Western by 977 years, falling to the Ottoman Turks only in 1453 CE.',
          'More than 60% of English legal terminology derives from Latin, a direct inheritance from Roman law that survived the "fall" of the empire itself.',
        ],
        source:
          'Heather, P. (2006). The Fall of the Roman Empire: A New History of Rome and the Barbarians. Oxford University Press.',
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // ERA 07: MEDIEVAL ERA (500 – 1400 CE)
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: 7,
    number: '07',
    name: 'Medieval Era',
    color: '#8b7d6b',
    period: '500 – 1400 CE',
    accent: '#6b5d4b',
    tagline: 'A world of faith, plague, and reinvention',
    narrative:
      'The so-called Dark Ages were anything but dark. While Western Europe fragmented into feudal kingdoms, the Islamic world experienced a golden age of science, mathematics, and philosophy that preserved and advanced classical knowledge. Tang Dynasty China became the most sophisticated civilization on Earth. Vikings reached North America five centuries before Columbus. The Mongol Empire created the largest contiguous land empire in history and — paradoxically — enabled an era of unprecedented cultural exchange. Universities were founded, cathedrals were built with engineering that still astounds, and the Black Death killed a third of Europe\'s population, paradoxically creating conditions for the Renaissance that followed.',
    stats: [
      { label: 'Universities Founded', value: '30+' },
      { label: 'Plague Deaths', value: '~75M' },
      { label: 'Mongol Empire', value: '24M km\u00B2' },
    ],
    events: [
      {
        date: '622 CE',
        title: 'The Rise of Islam: A Migration That Made a Civilization',
        brief:
          'Muhammad\'s journey from Mecca to Medina launched not just a religion but a scientific and cultural revolution.',
        detail:
          'In 622 CE, the Prophet Muhammad and his followers made the Hijra — the migration from Mecca to Medina — fleeing persecution and establishing the first Islamic community. This event, which marks Year One of the Islamic calendar, set in motion one of history\'s most rapid and consequential transformations. Within a century of Muhammad\'s death in 632 CE, Arab armies had conquered territory stretching from Spain to Central Asia, not merely through military force but through a civilization that offered sophisticated governance, religious tolerance (by medieval standards), and extraordinary intellectual ambition. Islam\'s requirement that believers read the Quran drove mass literacy. Its emphasis on knowledge as religious duty fueled scientific inquiry. Its trade networks connected the Atlantic to the Pacific. The civilization that emerged would preserve Greek philosophy, advance mathematics with algebra and algorithms, pioneer chemistry and optics, and create architectural masterpieces from the Alhambra to the Taj Mahal.',
        facts: [
          'The word "algorithm" comes from the name of the Persian mathematician al-Khwarizmi, and "algebra" from the title of his book "al-Kitab al-Mukhtasar fi Hisab al-Jabr."',
          'Medieval Islamic hospitals (bimaristans) were the first to separate patients by disease, maintain medical records, and employ licensed pharmacists.',
          'The Quran was standardized into a single written text within 20 years of Muhammad\'s death — far faster than the standardization of any other major religious scripture.',
        ],
        source:
          'Hodgson, M. G. S. (1974). The Venture of Islam: Conscience and History in a World Civilization, Vol. 1. University of Chicago Press.',
      },
      {
        date: '618–907 CE',
        title: 'Tang Dynasty: The Golden Age Nobody in the West Knows About',
        brief:
          'While Europe stumbled through its Dark Ages, China built the most cosmopolitan civilization the world had ever seen.',
        detail:
          'Tang Dynasty China was the most advanced, cosmopolitan, and culturally creative civilization on Earth. Its capital, Chang\'an (modern Xi\'an), was the world\'s largest city with over one million residents — a polyglot metropolis where Chinese, Korean, Japanese, Persian, Arab, and Central Asian merchants, monks, and diplomats mingled freely. The Tang pioneered block printing, produced the world\'s first known printed book (the Diamond Sutra, 868 CE), perfected porcelain manufacturing, and created poetry considered the pinnacle of Chinese literary achievement. Tang women enjoyed more social freedom than their counterparts in any subsequent dynasty: they rode horses, played polo, held property, and participated in public life. The Tang civil service examination system — the world\'s first meritocratic hiring process — selected government officials based on literary and philosophical knowledge rather than birth, creating a model of governance that would influence East Asia for a millennium.',
        facts: [
          'Tang Dynasty poets wrote an estimated 48,900 poems that survive today — Li Bai and Du Fu are still considered among the greatest poets in any language.',
          'The Diamond Sutra, printed in Tang China in 868 CE, predates Gutenberg\'s Bible by nearly 600 years and is the world\'s oldest dated printed book.',
          'Chang\'an had a population larger than Rome at its peak, with dedicated districts for foreign merchants and over a hundred Buddhist and Daoist temples.',
        ],
        source:
          'Lewis, M. E. (2009). China\'s Cosmopolitan Empire: The Tang Dynasty. Harvard University Press.',
      },
      {
        date: 'c. 1000 CE',
        title: 'Vikings in America: Columbus Was 500 Years Late',
        brief:
          'Norse sagas told of a land called Vinland — and then archaeologists found the proof in Newfoundland.',
        detail:
          'Around 1000 CE, Leif Erikson sailed west from Greenland and reached the coast of North America, establishing a settlement at a place the Norse called Vinland. For centuries, this story was dismissed as medieval legend until 1960, when a Norwegian husband-and-wife team, Helge and Anne Stine Ingstad, discovered the ruins of a Norse settlement at L\'Anse aux Meadows on the northern tip of Newfoundland. Excavations revealed turf-walled buildings identical to those in Norse Greenland and Iceland, along with a bronze cloak pin, iron rivets, and evidence of iron smelting — technologies unknown to indigenous North Americans. The settlement was small and short-lived, probably a base camp for further exploration, and was abandoned within a decade, likely due to hostile encounters with indigenous peoples the Norse called Skraelings. Five hundred years before Columbus, Europeans had reached the Americas — and decided it wasn\'t worth the trouble.',
        facts: [
          'In 2021, scientists used a solar storm recorded in tree rings to precisely date the L\'Anse aux Meadows settlement to exactly 1021 CE.',
          'Norse sagas describe attempts to trade with indigenous peoples that collapsed when a bull escaped and terrified the locals, triggering a battle.',
          'Butternuts found at L\'Anse aux Meadows don\'t grow in Newfoundland, proving the Norse explored much further south, likely reaching New Brunswick or beyond.',
        ],
        source:
          'Wallace, B. L. (2006). Westward Vikings: The Saga of L\'Anse aux Meadows. Historic Sites Association of Newfoundland and Labrador.',
      },
      {
        date: 'c. 830 CE',
        title: 'The House of Wisdom: Baghdad\'s Temple of Knowledge',
        brief:
          'A library in Baghdad became the engine of human scientific progress for 400 years straight.',
        detail:
          'In the early 9th century, the Abbasid Caliph al-Ma\'mun established the Bayt al-Hikma — the House of Wisdom — in Baghdad, transforming it into the world\'s most important center of learning. Scholars from across the Islamic world and beyond were paid handsomely to translate the entire corpus of Greek, Persian, and Indian knowledge into Arabic. But translation was only the beginning. Islamic scholars didn\'t just preserve ancient knowledge — they advanced it dramatically. Al-Khwarizmi invented algebra. Ibn al-Haytham pioneered the scientific method and modern optics. Al-Razi wrote medical encyclopedias that remained standard texts in European universities for centuries. Ibn Sina\'s Canon of Medicine was used as a textbook from Samarkand to Salamanca. The Islamic Golden Age demonstrated that civilizational greatness comes not from military conquest alone but from the deliberate cultivation of knowledge — a lesson that the scholars of the House of Wisdom embodied with extraordinary brilliance.',
        facts: [
          'Al-Ma\'mun reportedly paid translators the weight of their finished manuscripts in gold, making translation one of the most lucrative professions in the medieval world.',
          'Ibn al-Haytham\'s Book of Optics (1011 CE) disproved the ancient Greek theory that eyes emit light rays, correctly establishing that vision works by light entering the eye.',
          'When the Mongols sacked Baghdad in 1258, the Tigris River reportedly ran black with ink from the manuscripts thrown into it from the House of Wisdom.',
        ],
        source:
          'Al-Khalili, J. (2011). The House of Wisdom: How Arabic Science Saved Ancient Knowledge and Gave Us the Renaissance. Penguin.',
      },
      {
        date: '1215 CE',
        title: 'Magna Carta: The Document That Almost Didn\'t Matter',
        brief:
          'A peace treaty between a bankrupt king and his angry barons became — centuries later — the foundation of constitutional liberty.',
        detail:
          'King John of England was not a sympathetic figure. He had lost most of England\'s French territories, imposed crushing taxes to fund failed military campaigns, and alienated his barons through arbitrary seizures of property and imprisonment without trial. In June 1215, a coalition of rebel barons forced him to seal the Magna Carta at Runnymede, a meadow by the Thames. The document was essentially a feudal peace treaty — most of its 63 clauses addressed specific baronial grievances that are meaningless today. But buried among provisions about fish weirs and inheritance fees were revolutionary principles: no free man could be imprisoned except by lawful judgment of his peers; justice could not be sold, denied, or delayed; the king himself was subject to law. John repudiated the charter within weeks, and civil war followed. Yet the Magna Carta was reissued repeatedly by subsequent kings, and its principles gradually expanded from protecting barons to protecting all citizens.',
        facts: [
          'Only four original copies of the 1215 Magna Carta survive — two are held by the British Library, one by Lincoln Cathedral, and one by Salisbury Cathedral.',
          'The Magna Carta was written in Latin, not English, and the term "Magna Carta" (Great Charter) wasn\'t used until 1217 to distinguish it from a smaller companion charter.',
          'Clause 39 — "No free man shall be seized or imprisoned except by the lawful judgment of his equals" — directly inspired the Fifth Amendment to the US Constitution.',
        ],
        source:
          'Vincent, N. (2012). Magna Carta: A Very Short Introduction. Oxford University Press.',
      },
      {
        date: '1206–1227 CE',
        title: 'Genghis Khan: The Nomad Who Conquered the World',
        brief:
          'Born with the name Temujin and nothing else, he built the largest contiguous land empire in human history.',
        detail:
          'The man who would become Genghis Khan was born around 1162 as Temujin, the son of a minor Mongol chieftain who was poisoned by rivals when Temujin was nine. Cast out by his clan, the boy survived near-starvation on the steppe and spent years in captivity. From this unpromising beginning, he united the fractious Mongol tribes through a combination of military brilliance, meritocratic leadership, and calculated ruthlessness, adopting the title Genghis Khan ("Universal Ruler") in 1206. His armies — never numbering more than about 100,000 — conquered more territory in 25 years than Rome managed in 400, using superior tactics, psychological warfare, and an intelligence network that would impress modern spymasters. But Genghis Khan was more than a destroyer. He established religious freedom across his empire, created a postal system spanning continents, abolished torture, instituted a written legal code, and opened trade routes that enabled the first direct contact between Europe and East Asia.',
        facts: [
          'Genetic studies suggest that roughly 0.5% of the world\'s male population — about 16 million men — carry a Y-chromosome lineage likely traceable to Genghis Khan.',
          'Mongol warriors could travel 100 miles per day by rotating between multiple horses and eating dried meat and fermented mare\'s milk without stopping.',
          'Genghis Khan\'s tomb has never been found — legend says his funeral escort killed every living thing they encountered to preserve the secret of its location.',
        ],
        source:
          'Weatherford, J. (2004). Genghis Khan and the Making of the Modern World. Crown Publishers.',
        image: "/images/events/era-07/genghis-khan-portrait.webp",
        imageAlt: "Historical portrait of Genghis Khan from a medieval Chinese manuscript",
        imageCredit: "Wikimedia Commons",
      },
      {
        date: '1088 CE',
        title: 'University of Bologna: Where Academic Freedom Was Born',
        brief:
          'Students — not professors — ran Europe\'s first university, hiring and firing their own teachers.',
        detail:
          'The University of Bologna, founded in 1088, is recognized as the oldest continuously operating university in the Western world. What makes its origin remarkable is that it was organized not by the Church or the state but by students themselves. Foreign law students in Bologna formed self-governing associations (universitates) to collectively bargain with the city for housing rates and with professors for teaching quality. Students hired their lecturers, set the curriculum, fined professors for starting late or running over time, and could dismiss them for poor teaching. This radical model — later called the "student university" — spread across southern Europe. The rival "masters\' university" model, where professors held power, developed at Paris and spread through northern Europe. Between these two models, the medieval university created something unprecedented: an autonomous institution dedicated to knowledge production, governed by its own rules, and largely independent of church and crown — the direct ancestor of every modern university.',
        facts: [
          'Bologna professors were fined if they attracted fewer than five students to a lecture, skipped difficult passages in texts, or failed to finish the syllabus on time.',
          'The University of Bologna\'s charter predates Oxford (c. 1096-1167), Paris (c. 1150), and Cambridge (1209) — all medieval foundations still operating today.',
          'Medieval university students could be as young as 14, attended lectures starting at 5 or 6 AM, and were exempt from local taxation and military service.',
        ],
        source:
          'Ridder-Symoens, H. de (Ed.). (1992). A History of the University in Europe, Vol. 1: Universities in the Middle Ages. Cambridge University Press.',
      },
      {
        date: 'c. 1324 CE',
        title: 'Mansa Musa\'s Hajj: The Richest Man Who Ever Lived',
        brief:
          'A West African emperor\'s pilgrimage to Mecca was so lavish that he accidentally crashed the gold market for a decade.',
        detail:
          'In 1324, Mansa Musa, emperor of the Mali Empire, set out on a pilgrimage to Mecca that became the most extravagant display of wealth in recorded history. His caravan reportedly included 60,000 people, 12,000 slaves each carrying four pounds of gold bars, and 80 camels carrying between 50 and 300 pounds of gold dust each. When the procession passed through Cairo, Musa distributed so much gold in gifts and charity that he single-handedly devalued the metal across the entire Mediterranean economy — gold prices didn\'t recover for over a decade. The Mali Empire, built on West Africa\'s gold and salt trade, was at that time one of the wealthiest and most sophisticated states on Earth. Its city of Timbuktu housed the University of Sankore, which attracted scholars from across the Islamic world. Musa\'s hajj placed West Africa on European maps for the first time, depicted in the famous 1375 Catalan Atlas as a crowned king holding a golden scepter.',
        facts: [
          'Modern economists have estimated Mansa Musa\'s wealth at approximately $400 billion in today\'s dollars, making him arguably the richest person who has ever lived.',
          'Musa was so embarrassed by the economic damage his generosity caused in Cairo that on his return journey he borrowed gold at high interest to buy it back.',
          'The University of Sankore in Timbuktu had a larger collection of manuscripts than most European libraries of the period, with estimates of 400,000 to 700,000 texts.',
        ],
        source:
          'Levtzion, N. (1973). Ancient Ghana and Mali. Methuen.',
      },
      {
        date: '1347 CE',
        title: 'The Black Death: The Pandemic That Remade Europe',
        brief:
          'A bacterium from Central Asian marmots killed a third of Europe\'s population and accidentally created the modern world.',
        detail:
          'In October 1347, Genoese trading ships docked at the Sicilian port of Messina carrying rats infested with fleas carrying Yersinia pestis — the bacterium responsible for bubonic plague. Within five years, the Black Death had killed an estimated 25 to 50 million Europeans, roughly one-third to one-half of the continent\'s population. The demographic catastrophe was almost beyond comprehension: entire villages were emptied, mass graves overflowed, and the living could not bury the dead fast enough. But the aftermath was paradoxically transformative. The massive labor shortage gave surviving peasants unprecedented bargaining power, effectively ending serfdom in Western Europe. Wages rose dramatically. The Church\'s authority was shattered by its inability to explain or prevent the plague. And the psychological trauma of mass death contributed to a cultural shift toward individualism and worldly engagement that would eventually fuel the Renaissance.',
        facts: [
          'In 2011, scientists extracted Yersinia pestis DNA from the teeth of Black Death victims buried in London, confirming the pathogen and sequencing its genome.',
          'Some European towns lost over 80% of their population — the Italian city of Florence dropped from 120,000 to fewer than 50,000 in just two years.',
          'The plague struck so fast that the Italian writer Boccaccio reported victims "ate lunch with their friends and dinner with their ancestors in paradise."',
        ],
        source:
          'Benedictow, O. J. (2004). The Black Death 1346-1353: The Complete History. Boydell Press.',
        image: "/images/events/era-07/black-death-manuscript.webp",
        imageAlt: "Medieval manuscript illustration depicting scenes from the Black Death plague in Europe",
        imageCredit: "Wikimedia Commons",
        connections: [
          { targetEraId: 8, targetEventIndex: 3, label: "Labor shortage ended feudalism, sparked renewal" },
        ],
      },
      {
        date: 'c. 1340 CE',
        title: 'Chinese Naval Innovation: The Ships That Could Have Changed Everything',
        brief:
          'China built the world\'s most advanced navy decades before Europe\'s Age of Exploration — then chose to stay home.',
        detail:
          'By the early 14th century, Chinese shipbuilding technology was centuries ahead of anything in Europe. Chinese vessels featured watertight compartments (not adopted in Europe until the 18th century), sternpost rudders, magnetic compasses, and multi-masted designs that dwarfed European ships. The great treasure ships built for Admiral Zheng He\'s later voyages (1405-1433) were reportedly over 120 meters long — more than four times the length of Columbus\'s Santa Maria. But the foundations of this naval supremacy were laid during the Yuan and early Ming dynasties, when Chinese maritime technology enabled trade networks stretching from Japan to East Africa. Chinese merchants and diplomats maintained a vast oceanic commercial network that exchanged silk, porcelain, and tea for spices, ivory, and precious metals. This pre-Zheng He maritime tradition demonstrated that China had the technological capability to dominate global exploration — the decision not to was political, not technological, and it changed the course of world history.',
        facts: [
          'Chinese ships used watertight bulkhead compartments as early as the 2nd century CE — a technology that European shipbuilders didn\'t adopt until after 1795.',
          'The magnetic compass was invented in China during the Han Dynasty for feng shui purposes and was adapted for maritime navigation by the 11th century.',
          'Chinese porcelain fragments have been found at archaeological sites along the entire East African coast, from Somalia to Mozambique, predating European contact by centuries.',
        ],
        source:
          'Lo, J. (2012). China as a Sea Power, 1127-1368. National University of Singapore Press.',
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // ERA 08: EARLY MODERN PERIOD (1400 – 1750 CE)
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: 8,
    number: '08',
    name: 'Early Modern Period',
    color: '#9b6b7d',
    period: '1400 – 1750 CE',
    accent: '#8a5068',
    tagline: 'Gunpowder, gold, and the remaking of the world',
    narrative:
      'The printing press shattered the Church\'s monopoly on knowledge and put books into the hands of ordinary people. European navigators stumbled onto continents they didn\'t know existed and promptly claimed them. The Renaissance reimagined what human beings could achieve in art and science, while the Reformation split Western Christianity in two and plunged Europe into centuries of religious warfare. Copernicus and Galileo displaced Earth from the center of the universe, Newton revealed the mathematical laws governing all motion, and the Atlantic slave trade inflicted suffering on a scale that still shapes our world. This was the era when the modern world — for better and for worse — was forged.',
    stats: [
      { label: 'Books Printed', value: '200M+' },
      { label: 'Colonies Established', value: '100+' },
      { label: 'World Pop', value: '700M' },
    ],
    events: [
      {
        date: 'c. 1440 CE',
        title: 'Gutenberg\'s Press: The Machine That Broke the World Open',
        brief:
          'A bankrupt goldsmith invented a printing press and accidentally made the Reformation, the Scientific Revolution, and democracy possible.',
        detail:
          'Johannes Gutenberg was a failed businessman haunted by creditors when he perfected his movable-type printing press around 1440 in Mainz, Germany. His innovation wasn\'t the concept of printing — the Chinese had been doing that for centuries — but the engineering of a complete system: oil-based ink that adhered to metal type, a hand mold for casting uniform letters, and a press adapted from wine and olive presses. The results were staggering. Before Gutenberg, a monk might spend a year copying a single Bible. By 1500, an estimated 20 million volumes had been printed across Europe. The price of books plummeted, literacy rates climbed, and the Church\'s monopoly on knowledge crumbled. Martin Luther\'s 95 Theses went viral through print. Scientific discoveries could be shared across borders in weeks rather than decades. The printing press didn\'t just spread information — it created the modern concept of public opinion, making censorship ultimately impossible and democracy ultimately inevitable.',
        facts: [
          'Only 49 copies of the Gutenberg Bible survive today, and a complete copy sold at auction in 1987 for $5.4 million — making it one of the most valuable books ever.',
          'Gutenberg went bankrupt before his Bible was finished — his investor Johann Fust sued him, won the lawsuit, and took possession of the entire printing operation.',
          'By 1500, just 60 years after Gutenberg\'s invention, over 1,000 print shops operated across Europe, having produced an estimated 20 million volumes.',
        ],
        source:
          'Eisenstein, E. L. (1979). The Printing Press as an Agent of Change. Cambridge University Press.',
        image: "/images/events/era-08/gutenberg-press.webp",
        imageAlt: "Replica of Gutenberg's movable-type printing press with wooden frame and metal type",
        imageCredit: "Wikimedia Commons",
        animation: "printing-press",
        connections: [
          { targetEraId: 8, targetEventIndex: 4, label: "Made mass religious dissent possible" },
          { targetEraId: 9, targetEventIndex: 5, label: "Democratized knowledge" },
        ],
      },
      {
        date: '1453 CE',
        title: 'Fall of Constantinople: The End of the Roman Empire (For Real This Time)',
        brief:
          'A 21-year-old Ottoman sultan used the largest cannon ever built to end an empire that had lasted 1,500 years.',
        detail:
          'On May 29, 1453, Sultan Mehmed II — just 21 years old — breached the walls of Constantinople that had stood inviolate for over a thousand years. The Ottoman siege deployed a Hungarian-built cannon called the Basilica that was 27 feet long, required 60 oxen to move, and fired stone balls weighing over 600 pounds. The city\'s 7,000 defenders faced an Ottoman army of perhaps 80,000. When the walls finally crumbled, the last Byzantine Emperor, Constantine XI, reportedly threw off his imperial regalia and charged into the Ottoman ranks, dying as a common soldier. The fall of Constantinople ended the Eastern Roman Empire — the last direct continuation of ancient Rome — and sent Greek scholars fleeing westward carrying manuscripts that would fuel the Italian Renaissance. Mehmed transformed the city into Istanbul, capital of the Ottoman Empire, and the great church of Hagia Sophia into a mosque, demonstrating the seismic shift in power from Christendom to Islam.',
        facts: [
          'The Basilica cannon was so enormous that it could only fire seven times per day — each shot required three hours for the barrel to cool before reloading.',
          'Greek scholars fleeing Constantinople brought manuscripts to Italy that reintroduced Western Europe to Plato, Archimedes, and other classical authors, directly sparking Renaissance humanism.',
          'Constantinople\'s triple walls had withstood over 20 sieges across a millennium, including attacks by Arabs, Bulgars, Vikings, and Crusaders before the Ottomans broke through.',
        ],
        source:
          'Crowley, R. (2005). 1453: The Holy War for Constantinople and the Clash of Islam and the West. Hyperion.',
      },
      {
        date: '1492 CE',
        title: 'Columbus Reaches the Americas: The Mistake That Changed Everything',
        brief:
          'He died believing he\'d reached Asia. He was wrong about the geography but right that the world would never be the same.',
        detail:
          'Christopher Columbus was wrong about nearly everything. He dramatically underestimated Earth\'s circumference, believed Japan was roughly where Mexico actually is, and went to his grave insisting he had reached the outskirts of Asia. His four voyages (1492-1504) were financial disasters that failed to find the gold-rich kingdoms he had promised his Spanish sponsors. And yet this series of miscalculations triggered the most consequential event since the invention of agriculture: the reconnection of hemispheres that had been separated for over 10,000 years. The "Columbian Exchange" that followed brought potatoes, tomatoes, and maize to Europe (eventually feeding population explosions) while introducing horses, wheat, and devastating diseases to the Americas. Within a century of 1492, European diseases had killed an estimated 90% of the indigenous American population — the largest demographic catastrophe in human history, and the precondition for European colonization of two continents.',
        facts: [
          'Columbus enslaved over 1,500 Taino people and shipped them to Spain — Queen Isabella was so appalled that she ordered them freed and returned.',
          'The potato, brought from the Americas, eventually became so important to European agriculture that Ireland\'s population tripled between 1700 and 1840 before the potato famine struck.',
          'Columbus\'s crews mutinied repeatedly, and on his third voyage he was arrested by a Spanish royal commissioner and sent back to Spain in chains.',
        ],
        source:
          'Mann, C. C. (2011). 1493: Uncovering the New World Columbus Created. Knopf.',
      },
      {
        date: 'c. 1482–1519 CE',
        title: 'Leonardo da Vinci: The Mind That Couldn\'t Stop Inventing',
        brief:
          'He designed helicopters and tanks 400 years before they existed — and considered painting a side project.',
        detail:
          'Leonardo da Vinci\'s notebooks — over 7,000 surviving pages written in his characteristic mirror script — reveal a mind so restless it seems almost pathological. He designed flying machines, armored vehicles, concentrated solar power systems, and a self-propelled cart (essentially a robot) centuries before any could be built. He performed over 30 human dissections, producing anatomical drawings so precise they weren\'t surpassed until the age of photography. He studied fluid dynamics, optics, geology, and botany with equal intensity. And yet Leonardo considered himself primarily an engineer and scientist — painting was something he did reluctantly, often leaving works unfinished. The Mona Lisa took him roughly sixteen years of intermittent work, and he was still retouching it on his deathbed. His relentless curiosity, systematic observation, and insistence on empirical evidence over received authority made him a forerunner of the Scientific Revolution — a method that wouldn\'t be formally articulated for another century.',
        facts: [
          'Leonardo wrote backwards (mirror script) in all his notebooks — likely because he was left-handed and wanted to avoid smudging ink, not to encrypt his work.',
          'He designed a functional parachute, and in 2000, skydiver Adrian Nicholas tested Leonardo\'s design and confirmed it works perfectly.',
          'Leonardo completed fewer than 20 paintings in his entire life — his perfectionism and constant distraction by other projects left most works unfinished.',
        ],
        source:
          'Isaacson, W. (2017). Leonardo da Vinci. Simon & Schuster.',
      },
      {
        date: '1517 CE',
        title: 'Luther\'s 95 Theses: The Blog Post That Split a Civilization',
        brief:
          'A German monk\'s complaint about corruption went viral thanks to the printing press and tore Western Christianity in half.',
        detail:
          'On October 31, 1517, Martin Luther — an Augustinian monk and theology professor at the University of Wittenberg — posted 95 propositions for academic debate challenging the Catholic Church\'s sale of indulgences, documents that purported to reduce time in purgatory in exchange for cash. Luther intended a scholarly argument, not a revolution. But the printing press transformed his Latin theses into a mass-media event: within two weeks, copies had spread across Germany, and within two months, across Europe. Luther\'s core argument — that salvation came through faith alone, that the Bible was the sole authority in Christian life, and that every believer could interpret scripture without priestly intermediaries — struck at the foundations of Catholic institutional power. The resulting Reformation split Western Christianity permanently, triggered the devastating Wars of Religion that killed millions across Europe, and ultimately contributed to the emergence of individualism, religious pluralism, and the separation of church and state that characterize the modern West.',
        facts: [
          'Luther probably never nailed his theses to the Wittenberg church door — that story first appeared 30 years later and may be legend.',
          'Luther translated the Bible into German, creating a linguistic standard that helped unify the German language — similar to the King James Bible\'s impact on English.',
          'Luther\'s writings were so widely printed that they accounted for roughly one-third of all German-language publications between 1518 and 1525.',
        ],
        source:
          'MacCulloch, D. (2003). The Reformation: A History. Viking.',
      },
      {
        date: '1543 CE',
        title: 'Copernicus: The Revolution He Was Too Afraid to Publish',
        brief:
          'He waited until he was literally on his deathbed to publish the book that moved Earth from the center of the universe.',
        detail:
          'Nicolaus Copernicus spent over thirty years developing his heliocentric model — the radical idea that Earth orbited the Sun rather than the reverse — and delayed publishing his masterwork, De Revolutionibus Orbium Coelestium, until 1543, the year of his death. Legend holds that the first printed copy was placed in his hands on his deathbed. His caution was understandable: heliocentrism contradicted not only the Catholic Church\'s cosmology but also common sense and over a millennium of Aristotelian physics. Yet the Copernican Revolution was about far more than astronomy. By displacing Earth from the cosmic center, Copernicus implicitly displaced humanity from its privileged position in creation, opening a philosophical chasm that would widen through Galileo, Darwin, and Freud. The book\'s initial impact was modest — only about 400 copies of the first edition were printed — but within a century, it had transformed humanity\'s understanding of its place in the cosmos.',
        facts: [
          'Copernicus\'s model was actually less accurate than the existing Ptolemaic system for predicting planetary positions — it took Kepler\'s elliptical orbits to fix the math.',
          'A Lutheran minister named Andreas Osiander secretly added an unauthorized preface to De Revolutionibus calling it "merely a hypothesis" to shield it from Church criticism.',
          'The Catholic Church didn\'t ban De Revolutionibus until 1616 — 73 years after publication — when Galileo\'s advocacy made heliocentrism a political controversy.',
        ],
        source:
          'Kuhn, T. S. (1957). The Copernican Revolution: Planetary Astronomy in the Development of Western Thought. Harvard University Press.',
      },
      {
        date: '1519–1522 CE',
        title: 'Magellan\'s Circumnavigation: The Voyage That Proved the World',
        brief:
          'Magellan didn\'t actually make it around the world — he was killed halfway — but his crew finished the job.',
        detail:
          'When Ferdinand Magellan\'s fleet of five ships departed Seville in September 1519, the Portuguese explorer sailing under the Spanish flag intended to find a western route to the Spice Islands. What followed was the most harrowing voyage in maritime history. Magellan navigated the treacherous strait at South America\'s tip that now bears his name, then crossed the vast Pacific Ocean — which he optimistically named the "peaceful sea" — in a three-month ordeal that saw his crew reduced to eating sawdust, leather strips, and rats. Magellan himself was killed in a skirmish with warriors on Mactan Island in the Philippines on April 27, 1521. His remaining crew, led by Juan Sebastian Elcano, struggled onward, and on September 6, 1522, one battered ship — the Victoria — limped into Seville with just 18 survivors from the original 270 men. They had sailed around the entire world, proving once and for all that Earth was a sphere and that all oceans were connected.',
        facts: [
          'Of the 270 men who departed on five ships, only 18 completed the circumnavigation on one surviving vessel — a mortality rate of over 93%.',
          'The crew of the Victoria discovered they had "lost" a day during the voyage — the first practical demonstration of what would later require the International Date Line.',
          'The spices carried home by the Victoria\'s 18 survivors were valuable enough to pay for the entire five-ship expedition and still turn a profit.',
        ],
        source:
          'Bergreen, L. (2003). Over the Edge of the World: Magellan\'s Terrifying Circumnavigation of the Globe. William Morrow.',
        animation: "compass",
      },
      {
        date: '1610 CE',
        title: 'Galileo\'s Telescope: Seeing What Nobody Was Supposed to See',
        brief:
          'He pointed a new invention at the sky and found evidence that the entire cosmological establishment was wrong.',
        detail:
          'In 1609, Galileo Galilei heard about a Dutch invention called a spyglass, built a vastly improved version, and pointed it at the night sky. What he saw shattered the Aristotelian cosmos that had dominated Western thought for nearly two millennia. The Moon was not a perfect celestial sphere but a rugged world of mountains and craters. Jupiter had four moons orbiting it — objects that clearly did not orbit Earth. Venus showed phases like the Moon, which could only be explained if it orbited the Sun. The Milky Way dissolved into countless individual stars. Galileo published these observations in Sidereus Nuncius (The Starry Messenger) in 1610, and the book became an immediate sensation. But his aggressive advocacy for Copernicanism eventually brought him before the Roman Inquisition in 1633, where he was forced to recant and spent the remainder of his life under house arrest — a punishment that made him a martyr for scientific freedom and a symbol of the conflict between evidence and authority.',
        facts: [
          'Galileo\'s telescope had a magnification of only about 20x — less powerful than most modern binoculars — yet it was enough to overturn ancient cosmology.',
          'The Catholic Church did not formally admit that Galileo was right until 1992, when Pope John Paul II issued an official apology 359 years after the trial.',
          'Under house arrest, Galileo wrote his greatest scientific work, Two New Sciences, which laid the foundations for modern physics — he had it smuggled to a Dutch publisher.',
        ],
        source:
          'Wootton, D. (2015). The Invention of Science: A New History of the Scientific Revolution. Harper.',
        image: "/images/events/era-08/galileo-telescope.webp",
        imageAlt: "Galileo's original refracting telescope displayed in the Museo Galileo in Florence",
        imageCredit: "Wikimedia Commons",
        animation: "telescope",
      },
      {
        date: '1687 CE',
        title: 'Newton\'s Principia: The Book That Decoded the Universe',
        brief:
          'A reclusive, vindictive genius wrote the most important scientific work ever published — and almost didn\'t bother.',
        detail:
          'Isaac Newton\'s Philosophiae Naturalis Principia Mathematica, published in 1687, is arguably the most important scientific work ever written. In it, Newton demonstrated that the same mathematical laws governing a falling apple also governed the orbit of the Moon, the tides, the trajectories of comets, and the motion of every object in the universe. He invented calculus to make the math work (though he published it in the archaic language of geometry to be taken seriously). The Principia unified terrestrial and celestial physics for the first time, replacing two thousand years of Aristotelian natural philosophy with a mechanical universe governed by precise, testable laws. Yet Newton almost never wrote it. He was notoriously secretive, publishing reluctantly, and the Principia only existed because Edmund Halley — of Halley\'s Comet fame — personally financed the publication after the Royal Society ran out of money from printing a book about fish.',
        facts: [
          'The Royal Society couldn\'t fund the Principia\'s publication because it had spent its budget on a lavishly illustrated History of Fishes that sold poorly.',
          'Newton inserted deliberately complex mathematical passages into the Principia specifically to prevent "little smatterers in mathematics" from understanding and criticizing it.',
          'Newton spent more of his life on alchemy and biblical chronology than on physics — his unpublished alchemical manuscripts exceed one million words.',
        ],
        source:
          'Westfall, R. S. (1980). Never at Rest: A Biography of Isaac Newton. Cambridge University Press.',
      },
      {
        date: 'c. 1500–1750 CE',
        title: 'The Atlantic Slave Trade: Humanity\'s Greatest Crime',
        brief:
          'Over 12 million Africans were forcibly shipped across the Atlantic — the largest forced migration in human history.',
        detail:
          'The Atlantic slave trade, spanning roughly from the early 16th to the mid-19th century, forcibly transported an estimated 12.5 million Africans across the Atlantic Ocean under conditions of almost unimaginable cruelty. Packed into ships with an average of less than six square feet per person, mortality rates during the Middle Passage averaged 15% but could exceed 30% on individual voyages. Those who survived faced lives of brutal forced labor on sugar, tobacco, and cotton plantations in the Americas. The economic consequences were staggering: slave labor generated wealth that fueled Europe\'s industrialization and created the economic foundations of the Americas, while depopulating and destabilizing large regions of Africa for centuries. The cultural consequences were equally profound — enslaved Africans created new hybrid cultures, religions, and musical traditions that fundamentally shaped the Americas. The slave trade\'s legacy of racial hierarchy and structural inequality continues to shape politics, economics, and social relations across the Atlantic world today.',
        facts: [
          'For every 100 enslaved Africans who reached the Americas alive, an estimated 40 additional people died during capture, forced marches to the coast, or the Middle Passage.',
          'Brazil received roughly 40% of all enslaved Africans — far more than North America, which received approximately 4% of the total.',
          'The Slave Voyages database (slavevoyages.org) has documented over 36,000 individual slave ship voyages with detailed records of routes, cargo, and mortality.',
        ],
        source:
          'Rediker, M. (2007). The Slave Ship: A Human History. Viking.',
      },
    ],
  },
];
