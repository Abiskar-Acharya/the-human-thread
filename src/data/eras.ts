// Unified eras data — era metadata assembled with per-era event files.
// Types live in ./types; events live in ./events/eraNN.ts (one file per era).
export type { Era, HistoricalEvent, EraStat, EventFact, AnimationType, Model3D } from "./types";

import type { Era } from "./types";
import { era01Events } from "./events/era01";
import { era02Events } from "./events/era02";
import { era03Events } from "./events/era03";
import { era04Events } from "./events/era04";
import { era05Events } from "./events/era05";
import { era06Events } from "./events/era06";
import { era07Events } from "./events/era07";
import { era08Events } from "./events/era08";
import { era09Events } from "./events/era09";
import { era10Events } from "./events/era10";
import { era11Events } from "./events/era11";
import { era12Events } from "./events/era12";
import { era13Events } from "./events/era13";

export const eras: Era[] = [
  {
    "id": 1,
    "name": "Deep Origins",
    "number": "01",
    "color": "#2c1810",
    "accent": "#b8864f",
    "period": "7,000,000 – 300,000 years ago",
    "tagline": "From the trees to the savanna, the long walk begins",
    "narrative": "Somewhere in the forests of late Miocene Africa, a lineage of apes began walking upright — and nothing would ever be the same. Over nearly seven million years, our ancestors traded the safety of the canopy for the open savanna, developing bigger brains, nimbler hands, and the audacity to reshape stone into tools. They tamed fire, crossed continents, and slowly evolved the cognitive architecture that would one day build civilizations. This is the longest chapter in our story — a grinding, patient epic of adaptation measured not in centuries but in millions of years.",
    "stats": [
      {
        "label": "Population Peak",
        "value": "~1M"
      },
      {
        "label": "Duration",
        "value": "6.7M Years"
      },
      {
        "label": "Key Species",
        "value": "15+"
      }
    ],
    "events": era01Events,
  },
  {
    "id": 2,
    "name": "Neanderthals & Early Humans",
    "number": "02",
    "color": "#1e1510",
    "accent": "#a87a4a",
    "period": "300,000 – 50,000 years ago",
    "tagline": "We were never the only humans on Earth",
    "narrative": "For most of our existence as a species, we shared the planet with other kinds of humans — Neanderthals in Europe and western Asia, Denisovans across eastern Asia, Homo naledi in southern Africa, and perhaps others still unknown. These were not brutish cavemen but sophisticated beings who buried their dead, crafted jewelry, created art, and cared for their sick and elderly. When Homo sapiens finally expanded out of Africa, the encounter between these lineages was not simply a story of replacement. We interbred with them, carrying their DNA in our genomes to this day. Their disappearance remains one of the deepest mysteries in human history.",
    "stats": [
      {
        "label": "Human Species",
        "value": "4+"
      },
      {
        "label": "Brain Size",
        "value": "1,500cc"
      },
      {
        "label": "Shared DNA",
        "value": "1-4%"
      }
    ],
    "events": era02Events,
  },
  {
    "id": 3,
    "name": "Hunter-Gatherers",
    "number": "03",
    "color": "#1a1508",
    "accent": "#9a7040",
    "period": "50,000 – 10,000 BCE",
    "tagline": "Art, language, and the colonization of every continent",
    "narrative": "In a burst of creativity and daring that archaeologists call the Upper Paleolithic revolution, our species exploded across the globe and reshaped the world in its image. Within 40,000 years, humans colonized every continent except Antarctica, painted cathedral-scale masterpieces deep in limestone caves, carved voluptuous figurines from mammoth ivory, domesticated the wolf, and drove dozens of megafauna species to extinction. Language, fully modern and infinitely generative, knit together bands of hunter-gatherers into networks of trade and culture spanning thousands of kilometers. By the end of this era, on a hilltop in southern Turkey, they began building something that looked suspiciously like a temple — ten thousand years before they invented farming.",
    "stats": [
      {
        "label": "Continents Settled",
        "value": "6"
      },
      {
        "label": "Cave Art Sites",
        "value": "400+"
      },
      {
        "label": "Population",
        "value": "~5M"
      }
    ],
    "events": era03Events,
  },
  {
    "id": 4,
    "name": "Agricultural Revolution",
    "number": "04",
    "color": "#0f1a08",
    "accent": "#6b7a4b",
    "period": "10,000 – 3,000 BCE",
    "tagline": "The decision that changed everything — and not all for the better",
    "narrative": "Around twelve thousand years ago, in the hills of the Fertile Crescent, someone planted a seed on purpose — and accidentally detonated the most consequential revolution in human history. The shift from foraging to farming was not an invention but a trap: agriculture demanded more labor, produced less varied nutrition, and tethered people to land that needed constant tending. Yet it also enabled population growth on a scale that mobile foragers could never match, and sheer numbers made the transition irreversible. Within a few millennia, farming had spread across the globe, giving rise to permanent villages, then towns, then cities. With surplus came specialization; with specialization came hierarchy; with hierarchy came kings, priests, armies, and slaves. The world we live in — with all its wonders and all its cruelties — was born in those first tentative fields of wild wheat.",
    "stats": [
      {
        "label": "Crop Species",
        "value": "8+"
      },
      {
        "label": "First Cities",
        "value": "10+"
      },
      {
        "label": "Population Growth",
        "value": "10x"
      }
    ],
    "events": era04Events,
  },
  {
    "id": 5,
    "number": "05",
    "name": "Ancient Civilizations",
    "color": "#d4a843",
    "period": "3,000 – 800 BCE",
    "accent": "#b89030",
    "tagline": "Writing, law, and the birth of empires",
    "narrative": "Humanity crossed its most consequential threshold when symbols pressed into wet clay became permanent thought. The first writing systems in Sumer unlocked everything that followed — tax records became literature, oral laws became codified justice, and fleeting memory became enduring history. Great bronze age civilizations rose along rivers in Mesopotamia, Egypt, the Indus Valley, and China, each independently inventing monumental architecture, long-distance trade, and social hierarchies that would echo for millennia. Then, around 1177 BCE, it all came crashing down in one of history's most mysterious systemic collapses.",
    "stats": [
      {
        "label": "Writing Systems",
        "value": "5+"
      },
      {
        "label": "Major Empires",
        "value": "8"
      },
      {
        "label": "Bronze Age Span",
        "value": "2,000 yrs"
      }
    ],
    "events": era05Events,
  },
  {
    "id": 6,
    "number": "06",
    "name": "Classical World",
    "color": "#a89bcc",
    "period": "800 BCE – 500 CE",
    "accent": "#8878b0",
    "tagline": "Philosophy, democracy, and empires that shaped the world",
    "narrative": "The Classical era witnessed humanity's most extraordinary intellectual flowering. In Greece, ordinary citizens invented democracy and philosophers asked questions we still cannot answer. In India, a prince who abandoned his throne sparked a religion that would reshape Asia. In China, a wandering teacher laid down ethical principles that would govern the world's largest civilization for two millennia. Alexander the Great smashed the boundaries between East and West, the Roman Republic demonstrated that citizens could govern themselves before demonstrating that they couldn't, and the Silk Road wove the first threads of a truly global economy. By the time Rome fell in 476 CE, the classical world had invented the intellectual and political vocabulary that humanity still uses today.",
    "stats": [
      {
        "label": "Population",
        "value": "300M"
      },
      {
        "label": "Major Religions",
        "value": "5"
      },
      {
        "label": "Silk Road Length",
        "value": "4,000 mi"
      }
    ],
    "events": era06Events,
  },
  {
    "id": 7,
    "number": "07",
    "name": "Medieval Era",
    "color": "#8b7d6b",
    "period": "500 – 1400 CE",
    "accent": "#6b5d4b",
    "tagline": "A world of faith, plague, and reinvention",
    "narrative": "The so-called Dark Ages were anything but dark. While Western Europe fragmented into feudal kingdoms, the Islamic world experienced a golden age of science, mathematics, and philosophy that preserved and advanced classical knowledge. Tang Dynasty China became the most sophisticated civilization on Earth. Vikings reached North America five centuries before Columbus. The Mongol Empire created the largest contiguous land empire in history and — paradoxically — enabled an era of unprecedented cultural exchange. Universities were founded, cathedrals were built with engineering that still astounds, and the Black Death killed a third of Europe's population, paradoxically creating conditions for the Renaissance that followed.",
    "stats": [
      {
        "label": "Universities Founded",
        "value": "30+"
      },
      {
        "label": "Plague Deaths",
        "value": "~75M"
      },
      {
        "label": "Mongol Empire",
        "value": "24M km²"
      }
    ],
    "events": era07Events,
  },
  {
    "id": 8,
    "number": "08",
    "name": "Early Modern Period",
    "color": "#9b6b7d",
    "period": "1400 – 1750 CE",
    "accent": "#8a5068",
    "tagline": "Gunpowder, gold, and the remaking of the world",
    "narrative": "The printing press shattered the Church's monopoly on knowledge and put books into the hands of ordinary people. European navigators stumbled onto continents they didn't know existed and promptly claimed them. The Renaissance reimagined what human beings could achieve in art and science, while the Reformation split Western Christianity in two and plunged Europe into centuries of religious warfare. Copernicus and Galileo displaced Earth from the center of the universe, Newton revealed the mathematical laws governing all motion, and the Atlantic slave trade inflicted suffering on a scale that still shapes our world. This was the era when the modern world — for better and for worse — was forged.",
    "stats": [
      {
        "label": "Books Printed",
        "value": "200M+"
      },
      {
        "label": "Colonies Established",
        "value": "100+"
      },
      {
        "label": "World Pop",
        "value": "700M"
      }
    ],
    "events": era08Events,
  },
  {
    "id": 9,
    "name": "Age of Revolutions",
    "number": "09",
    "color": "#c46b5a",
    "accent": "#b04a3a",
    "period": "1750 - 1900 CE",
    "tagline": "Liberty, industry, and the world remade in a century",
    "narrative": "The American and French revolutions ignite a century of political upheaval. The Industrial Revolution transforms human labor, cities, and the environment forever. Abolition movements challenge centuries of enslavement. Darwin rewrites humanity's origin story. By 1900, the world is unrecognizable from 1750.",
    "stats": [
      {
        "label": "Revolutions",
        "value": "20+"
      },
      {
        "label": "Steam Engines",
        "value": "100K+"
      },
      {
        "label": "Population",
        "value": "1.6B"
      }
    ],
    "events": era09Events,
  },
  {
    "id": 10,
    "name": "World Wars",
    "number": "10",
    "color": "#7d8b6b",
    "accent": "#5d7040",
    "period": "1900 - 1950 CE",
    "tagline": "Fifty years that nearly destroyed civilization",
    "narrative": "Two world wars kill over 100 million people and reshape every border on Earth. The atomic bomb introduces the possibility of human extinction. Women win the right to vote. The Holocaust reveals the depths of human cruelty. Out of the ashes, the United Nations promises \"never again.\"",
    "stats": [
      {
        "label": "Lives Lost",
        "value": "100M+"
      },
      {
        "label": "Nations Formed",
        "value": "40+"
      },
      {
        "label": "Nuclear Weapons",
        "value": "2 used"
      }
    ],
    "events": era10Events,
  },
  {
    "id": 11,
    "name": "Cold War & Space Age",
    "number": "11",
    "color": "#6ba3b8",
    "accent": "#4a8898",
    "period": "1950 - 1990 CE",
    "tagline": "Two superpowers, one small step, and the fight for civil rights",
    "narrative": "The world splits into two ideological camps armed with enough nuclear weapons to destroy civilization several times over. Yet this era also sends humans to the Moon, launches the civil rights movement, sparks decolonization across Africa and Asia, and plants the seeds of the digital revolution.",
    "stats": [
      {
        "label": "Nuclear Warheads",
        "value": "70,000"
      },
      {
        "label": "Moon Landings",
        "value": "6"
      },
      {
        "label": "Nations Decolonized",
        "value": "80+"
      }
    ],
    "events": era11Events,
  },
  {
    "id": 12,
    "name": "Digital Age",
    "number": "12",
    "color": "#5b8fd4",
    "accent": "#3a70b8",
    "period": "1990 – 2020 CE",
    "tagline": "Three decades that connected eight billion minds",
    "narrative": "The World Wide Web transforms from a curiosity into the nervous system of human civilization. Social media rewires how we form relationships, consume information, and organize politically. The smartphone puts a supercomputer in every pocket. Genomics, AI, and climate science force humanity to confront both its greatest powers and gravest threats.",
    "stats": [
      {
        "label": "Internet Users",
        "value": "4.5B"
      },
      {
        "label": "Smartphones",
        "value": "6.5B"
      },
      {
        "label": "Data Created",
        "value": "40ZB/yr"
      }
    ],
    "events": era12Events,
  },
  {
    "id": 13,
    "name": "Present Day",
    "number": "13",
    "color": "#9b6bd4",
    "accent": "#7a4ab0",
    "period": "2020 – 2026 CE",
    "tagline": "The thread continues — and the needle is in our hands",
    "narrative": "We stand at an inflection point unlike any in human history. Artificial intelligence is advancing faster than any previous technology. Climate change demands civilizational transformation. The choices made in these few years may echo for millennia -- just as the decisions of our ancestors in the Fertile Crescent still shape our world today.",
    "stats": [
      {
        "label": "AI Parameters",
        "value": "1T+"
      },
      {
        "label": "Global Temp",
        "value": "+1.2°C"
      },
      {
        "label": "World Pop",
        "value": "8B"
      }
    ],
    "events": era13Events,
  },
];
