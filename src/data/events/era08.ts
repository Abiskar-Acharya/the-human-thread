// ============================================================================
// Era 08: Early Modern Period — 40 events
// Consolidated from the legacy base + new-events data files. Content is
// canonical here; edit/add events in this file only.
// ============================================================================
import type { HistoricalEvent } from "../types";

export const era08Events: HistoricalEvent[] = [
  {
    "date": "c. 1440 CE",
    "title": "Gutenberg's Press: The Machine That Broke the World Open",
    "brief": "A bankrupt goldsmith invented a printing press and accidentally made the Reformation, the Scientific Revolution, and democracy possible.",
    "detail": "Johannes Gutenberg was a failed businessman haunted by creditors when he perfected his movable-type printing press around 1440 in Mainz, Germany. His innovation wasn't the concept of printing — the Chinese had been doing that for centuries — but the engineering of a complete system: oil-based ink that adhered to metal type, a hand mold for casting uniform letters, and a press adapted from wine and olive presses. The results were staggering. Before Gutenberg, a monk might spend a year copying a single Bible. By 1500, an estimated 20 million volumes had been printed across Europe. The price of books plummeted, literacy rates climbed, and the Church's monopoly on knowledge crumbled. Martin Luther's 95 Theses went viral through print. Scientific discoveries could be shared across borders in weeks rather than decades. The printing press didn't just spread information — it created the modern concept of public opinion, making censorship ultimately impossible and democracy ultimately inevitable.",
    "facts": [
      "Only 49 copies of the Gutenberg Bible survive today, and a complete copy sold at auction in 1987 for $5.4 million — making it one of the most valuable books ever.",
      "Gutenberg went bankrupt before his Bible was finished — his investor Johann Fust sued him, won the lawsuit, and took possession of the entire printing operation.",
      "By 1500, just 60 years after Gutenberg's invention, over 1,000 print shops operated across Europe, having produced an estimated 20 million volumes."
    ],
    "source": "Eisenstein, E. L. (1979). The Printing Press as an Agent of Change. Cambridge University Press.",
    "image": "/images/events/era-08/gutenberg-press.webp",
    "imageAlt": "Replica of Gutenberg's movable-type printing press with wooden frame and metal type",
    "imageCredit": "Wikimedia Commons",
    "animation": "printing-press",
    "connections": [
      {
        "targetEraId": 8,
        "targetEventIndex": 4,
        "label": "Made mass religious dissent possible"
      },
      {
        "targetEraId": 9,
        "targetEventIndex": 5,
        "label": "Democratized knowledge"
      }
    ]
  },
  {
    "date": "1453 CE",
    "title": "Fall of Constantinople: The End of the Roman Empire (For Real This Time)",
    "brief": "A 21-year-old Ottoman sultan used the largest cannon ever built to end an empire that had lasted 1,500 years.",
    "detail": "On May 29, 1453, Sultan Mehmed II — just 21 years old — breached the walls of Constantinople that had stood inviolate for over a thousand years. The Ottoman siege deployed a Hungarian-built cannon called the Basilica that was 27 feet long, required 60 oxen to move, and fired stone balls weighing over 600 pounds. The city's 7,000 defenders faced an Ottoman army of perhaps 80,000. When the walls finally crumbled, the last Byzantine Emperor, Constantine XI, reportedly threw off his imperial regalia and charged into the Ottoman ranks, dying as a common soldier. The fall of Constantinople ended the Eastern Roman Empire — the last direct continuation of ancient Rome — and sent Greek scholars fleeing westward carrying manuscripts that would fuel the Italian Renaissance. Mehmed transformed the city into Istanbul, capital of the Ottoman Empire, and the great church of Hagia Sophia into a mosque, demonstrating the seismic shift in power from Christendom to Islam.",
    "facts": [
      "The Basilica cannon was so enormous that it could only fire seven times per day — each shot required three hours for the barrel to cool before reloading.",
      "Greek scholars fleeing Constantinople brought manuscripts to Italy that reintroduced Western Europe to Plato, Archimedes, and other classical authors, directly sparking Renaissance humanism.",
      "Constantinople's triple walls had withstood over 20 sieges across a millennium, including attacks by Arabs, Bulgars, Vikings, and Crusaders before the Ottomans broke through."
    ],
    "source": "Crowley, R. (2005). 1453: The Holy War for Constantinople and the Clash of Islam and the West. Hyperion."
  },
  {
    "date": "1492 CE",
    "title": "Columbus Reaches the Americas: The Mistake That Changed Everything",
    "brief": "He died believing he'd reached Asia. He was wrong about the geography but right that the world would never be the same.",
    "detail": "Christopher Columbus was wrong about nearly everything. He dramatically underestimated Earth's circumference, believed Japan was roughly where Mexico actually is, and went to his grave insisting he had reached the outskirts of Asia. His four voyages (1492-1504) were financial disasters that failed to find the gold-rich kingdoms he had promised his Spanish sponsors. And yet this series of miscalculations triggered the most consequential event since the invention of agriculture: the reconnection of hemispheres that had been separated for over 10,000 years. The \"Columbian Exchange\" that followed brought potatoes, tomatoes, and maize to Europe (eventually feeding population explosions) while introducing horses, wheat, and devastating diseases to the Americas. Within a century of 1492, European diseases had killed an estimated 90% of the indigenous American population — the largest demographic catastrophe in human history, and the precondition for European colonization of two continents.",
    "facts": [
      "Columbus enslaved over 1,500 Taino people and shipped them to Spain — Queen Isabella was so appalled that she ordered them freed and returned.",
      "The potato, brought from the Americas, eventually became so important to European agriculture that Ireland's population tripled between 1700 and 1840 before the potato famine struck.",
      "Columbus's crews mutinied repeatedly, and on his third voyage he was arrested by a Spanish royal commissioner and sent back to Spain in chains."
    ],
    "source": "Mann, C. C. (2011). 1493: Uncovering the New World Columbus Created. Knopf."
  },
  {
    "date": "c. 1482–1519 CE",
    "title": "Leonardo da Vinci: The Mind That Couldn't Stop Inventing",
    "brief": "He designed helicopters and tanks 400 years before they existed — and considered painting a side project.",
    "detail": "Leonardo da Vinci's notebooks — over 7,000 surviving pages written in his characteristic mirror script — reveal a mind so restless it seems almost pathological. He designed flying machines, armored vehicles, concentrated solar power systems, and a self-propelled cart (essentially a robot) centuries before any could be built. He performed over 30 human dissections, producing anatomical drawings so precise they weren't surpassed until the age of photography. He studied fluid dynamics, optics, geology, and botany with equal intensity. And yet Leonardo considered himself primarily an engineer and scientist — painting was something he did reluctantly, often leaving works unfinished. The Mona Lisa took him roughly sixteen years of intermittent work, and he was still retouching it on his deathbed. His relentless curiosity, systematic observation, and insistence on empirical evidence over received authority made him a forerunner of the Scientific Revolution — a method that wouldn't be formally articulated for another century.",
    "facts": [
      "Leonardo wrote backwards (mirror script) in all his notebooks — likely because he was left-handed and wanted to avoid smudging ink, not to encrypt his work.",
      "He designed a functional parachute, and in 2000, skydiver Adrian Nicholas tested Leonardo's design and confirmed it works perfectly.",
      "Leonardo completed fewer than 20 paintings in his entire life — his perfectionism and constant distraction by other projects left most works unfinished."
    ],
    "source": "Isaacson, W. (2017). Leonardo da Vinci. Simon & Schuster."
  },
  {
    "date": "1517 CE",
    "title": "Luther's 95 Theses: The Blog Post That Split a Civilization",
    "brief": "A German monk's complaint about corruption went viral thanks to the printing press and tore Western Christianity in half.",
    "detail": "On October 31, 1517, Martin Luther — an Augustinian monk and theology professor at the University of Wittenberg — posted 95 propositions for academic debate challenging the Catholic Church's sale of indulgences, documents that purported to reduce time in purgatory in exchange for cash. Luther intended a scholarly argument, not a revolution. But the printing press transformed his Latin theses into a mass-media event: within two weeks, copies had spread across Germany, and within two months, across Europe. Luther's core argument — that salvation came through faith alone, that the Bible was the sole authority in Christian life, and that every believer could interpret scripture without priestly intermediaries — struck at the foundations of Catholic institutional power. The resulting Reformation split Western Christianity permanently, triggered the devastating Wars of Religion that killed millions across Europe, and ultimately contributed to the emergence of individualism, religious pluralism, and the separation of church and state that characterize the modern West.",
    "facts": [
      "Luther probably never nailed his theses to the Wittenberg church door — that story first appeared 30 years later and may be legend.",
      "Luther translated the Bible into German, creating a linguistic standard that helped unify the German language — similar to the King James Bible's impact on English.",
      "Luther's writings were so widely printed that they accounted for roughly one-third of all German-language publications between 1518 and 1525."
    ],
    "source": "MacCulloch, D. (2003). The Reformation: A History. Viking."
  },
  {
    "date": "1543 CE",
    "title": "Copernicus: The Revolution He Was Too Afraid to Publish",
    "brief": "He waited until he was literally on his deathbed to publish the book that moved Earth from the center of the universe.",
    "detail": "Nicolaus Copernicus spent over thirty years developing his heliocentric model — the radical idea that Earth orbited the Sun rather than the reverse — and delayed publishing his masterwork, De Revolutionibus Orbium Coelestium, until 1543, the year of his death. Legend holds that the first printed copy was placed in his hands on his deathbed. His caution was understandable: heliocentrism contradicted not only the Catholic Church's cosmology but also common sense and over a millennium of Aristotelian physics. Yet the Copernican Revolution was about far more than astronomy. By displacing Earth from the cosmic center, Copernicus implicitly displaced humanity from its privileged position in creation, opening a philosophical chasm that would widen through Galileo, Darwin, and Freud. The book's initial impact was modest — only about 400 copies of the first edition were printed — but within a century, it had transformed humanity's understanding of its place in the cosmos.",
    "facts": [
      "Copernicus's model was actually less accurate than the existing Ptolemaic system for predicting planetary positions — it took Kepler's elliptical orbits to fix the math.",
      "A Lutheran minister named Andreas Osiander secretly added an unauthorized preface to De Revolutionibus calling it \"merely a hypothesis\" to shield it from Church criticism.",
      "The Catholic Church didn't ban De Revolutionibus until 1616 — 73 years after publication — when Galileo's advocacy made heliocentrism a political controversy."
    ],
    "source": "Kuhn, T. S. (1957). The Copernican Revolution: Planetary Astronomy in the Development of Western Thought. Harvard University Press."
  },
  {
    "date": "1519–1522 CE",
    "title": "Magellan's Circumnavigation: The Voyage That Proved the World",
    "brief": "Magellan didn't actually make it around the world — he was killed halfway — but his crew finished the job.",
    "detail": "When Ferdinand Magellan's fleet of five ships departed Seville in September 1519, the Portuguese explorer sailing under the Spanish flag intended to find a western route to the Spice Islands. What followed was the most harrowing voyage in maritime history. Magellan navigated the treacherous strait at South America's tip that now bears his name, then crossed the vast Pacific Ocean — which he optimistically named the \"peaceful sea\" — in a three-month ordeal that saw his crew reduced to eating sawdust, leather strips, and rats. Magellan himself was killed in a skirmish with warriors on Mactan Island in the Philippines on April 27, 1521. His remaining crew, led by Juan Sebastian Elcano, struggled onward, and on September 6, 1522, one battered ship — the Victoria — limped into Seville with just 18 survivors from the original 270 men. They had sailed around the entire world, proving once and for all that Earth was a sphere and that all oceans were connected.",
    "facts": [
      "Of the 270 men who departed on five ships, only 18 completed the circumnavigation on one surviving vessel — a mortality rate of over 93%.",
      "The crew of the Victoria discovered they had \"lost\" a day during the voyage — the first practical demonstration of what would later require the International Date Line.",
      "The spices carried home by the Victoria's 18 survivors were valuable enough to pay for the entire five-ship expedition and still turn a profit."
    ],
    "source": "Bergreen, L. (2003). Over the Edge of the World: Magellan's Terrifying Circumnavigation of the Globe. William Morrow.",
    "animation": "compass"
  },
  {
    "date": "1610 CE",
    "title": "Galileo's Telescope: Seeing What Nobody Was Supposed to See",
    "brief": "He pointed a new invention at the sky and found evidence that the entire cosmological establishment was wrong.",
    "detail": "In 1609, Galileo Galilei heard about a Dutch invention called a spyglass, built a vastly improved version, and pointed it at the night sky. What he saw shattered the Aristotelian cosmos that had dominated Western thought for nearly two millennia. The Moon was not a perfect celestial sphere but a rugged world of mountains and craters. Jupiter had four moons orbiting it — objects that clearly did not orbit Earth. Venus showed phases like the Moon, which could only be explained if it orbited the Sun. The Milky Way dissolved into countless individual stars. Galileo published these observations in Sidereus Nuncius (The Starry Messenger) in 1610, and the book became an immediate sensation. But his aggressive advocacy for Copernicanism eventually brought him before the Roman Inquisition in 1633, where he was forced to recant and spent the remainder of his life under house arrest — a punishment that made him a martyr for scientific freedom and a symbol of the conflict between evidence and authority.",
    "facts": [
      "Galileo's telescope had a magnification of only about 20x — less powerful than most modern binoculars — yet it was enough to overturn ancient cosmology.",
      "The Catholic Church did not formally admit that Galileo was right until 1992, when Pope John Paul II issued an official apology 359 years after the trial.",
      "Under house arrest, Galileo wrote his greatest scientific work, Two New Sciences, which laid the foundations for modern physics — he had it smuggled to a Dutch publisher."
    ],
    "source": "Wootton, D. (2015). The Invention of Science: A New History of the Scientific Revolution. Harper.",
    "image": "/images/events/era-08/galileo-telescope.webp",
    "imageAlt": "Galileo's original refracting telescope displayed in the Museo Galileo in Florence",
    "imageCredit": "Wikimedia Commons",
    "animation": "telescope"
  },
  {
    "date": "1687 CE",
    "title": "Newton's Principia: The Book That Decoded the Universe",
    "brief": "A reclusive, vindictive genius wrote the most important scientific work ever published — and almost didn't bother.",
    "detail": "Isaac Newton's Philosophiae Naturalis Principia Mathematica, published in 1687, is arguably the most important scientific work ever written. In it, Newton demonstrated that the same mathematical laws governing a falling apple also governed the orbit of the Moon, the tides, the trajectories of comets, and the motion of every object in the universe. He invented calculus to make the math work (though he published it in the archaic language of geometry to be taken seriously). The Principia unified terrestrial and celestial physics for the first time, replacing two thousand years of Aristotelian natural philosophy with a mechanical universe governed by precise, testable laws. Yet Newton almost never wrote it. He was notoriously secretive, publishing reluctantly, and the Principia only existed because Edmund Halley — of Halley's Comet fame — personally financed the publication after the Royal Society ran out of money from printing a book about fish.",
    "facts": [
      "The Royal Society couldn't fund the Principia's publication because it had spent its budget on a lavishly illustrated History of Fishes that sold poorly.",
      "Newton inserted deliberately complex mathematical passages into the Principia specifically to prevent \"little smatterers in mathematics\" from understanding and criticizing it.",
      "Newton spent more of his life on alchemy and biblical chronology than on physics — his unpublished alchemical manuscripts exceed one million words."
    ],
    "source": "Westfall, R. S. (1980). Never at Rest: A Biography of Isaac Newton. Cambridge University Press."
  },
  {
    "date": "c. 1500–1750 CE",
    "title": "The Atlantic Slave Trade: Humanity's Greatest Crime",
    "brief": "Over 12 million Africans were forcibly shipped across the Atlantic — the largest forced migration in human history.",
    "detail": "The Atlantic slave trade, spanning roughly from the early 16th to the mid-19th century, forcibly transported an estimated 12.5 million Africans across the Atlantic Ocean under conditions of almost unimaginable cruelty. Packed into ships with an average of less than six square feet per person, mortality rates during the Middle Passage averaged 15% but could exceed 30% on individual voyages. Those who survived faced lives of brutal forced labor on sugar, tobacco, and cotton plantations in the Americas. The economic consequences were staggering: slave labor generated wealth that fueled Europe's industrialization and created the economic foundations of the Americas, while depopulating and destabilizing large regions of Africa for centuries. The cultural consequences were equally profound — enslaved Africans created new hybrid cultures, religions, and musical traditions that fundamentally shaped the Americas. The slave trade's legacy of racial hierarchy and structural inequality continues to shape politics, economics, and social relations across the Atlantic world today.",
    "facts": [
      "For every 100 enslaved Africans who reached the Americas alive, an estimated 40 additional people died during capture, forced marches to the coast, or the Middle Passage.",
      "Brazil received roughly 40% of all enslaved Africans — far more than North America, which received approximately 4% of the total.",
      "The Slave Voyages database (slavevoyages.org) has documented over 36,000 individual slave ship voyages with detailed records of routes, cargo, and mortality."
    ],
    "source": "Rediker, M. (2007). The Slave Ship: A Human History. Viking."
  },
  {
    "date": "1405–1433 CE",
    "title": "Zheng He: The Admiral Who Could Have Colonized the World",
    "brief": "China's treasure fleet dwarfed anything Europe could build — then the emperor burned the ships.",
    "detail": "Between 1405 and 1433, the Ming Dynasty admiral Zheng He commanded seven massive naval expeditions across the Indian Ocean with fleets of up to 300 ships and 28,000 men. His flagship, a nine-masted \"treasure ship,\" may have been over 120 meters long — five times the length of Columbus's Santa Maria, which wouldn't sail for another sixty years. Zheng He's fleet reached East Africa, the Persian Gulf, and Southeast Asia, establishing diplomatic relations and trade networks. Yet after the final voyage, the Xuande Emperor and his successors reversed course. Confucian officials, who resented the expeditions' enormous cost and the power of court eunuchs like Zheng He, successfully argued for isolationism. The ships were dismantled or left to rot. Records were destroyed. China voluntarily abandoned the seas, leaving the Age of Exploration to the tiny, hungry nations of Western Europe. It remains one of history's great \"what ifs.\"",
    "facts": [
      "Zheng He's treasure ships may have displaced 1,500 tons — Columbus's Santa Maria displaced only 100 tons, making the Chinese vessels roughly 15 times larger.",
      "Zheng He was a Muslim eunuch captured in war at age ten and castrated — he rose to become the most powerful admiral in Chinese history.",
      "After the voyages ended, a court official reportedly burned the navigation records to prevent future expeditions — erasing decades of maritime knowledge."
    ],
    "source": "Levathes, L. (1994). When China Ruled the Seas: The Treasure Fleet of the Dragon Throne, 1405-1433. Simon & Schuster.",
    "image": "https://commons.wikimedia.org/wiki/File:ZhengHeShips.png",
    "imageAlt": "Comparison diagram showing the massive size of Zheng He's treasure ships versus European vessels",
    "imageCredit": "Wikimedia Commons"
  },
  {
    "date": "1453 CE",
    "title": "Mehmed the Conqueror: A 21-Year-Old Takes an Empire",
    "brief": "The Ottoman sultan was told Constantinople was impregnable. He dragged his ships overland to prove them wrong.",
    "detail": "When 21-year-old Sultan Mehmed II besieged Constantinople in April 1453, the city's defenders relied on the massive Theodosian Walls that had repelled attackers for a thousand years and on a great iron chain blocking the Golden Horn harbor. Mehmed rendered both defenses obsolete. He commissioned the largest cannon ever built — a 27-foot bronze monster called the Basilica that required 60 oxen to transport. When the chain blocked his navy, he ordered his sailors to drag 70 ships overland on greased logs across a mile of hilly terrain, bypassing the barrier entirely. On May 29, after 53 days of bombardment, Ottoman forces poured through a breach. The last Byzantine emperor, Constantine XI, died fighting at the walls. Mehmed entered the Hagia Sophia, ordered it converted to a mosque, and renamed the city Istanbul. The 1,123-year-old Byzantine Empire was erased in a single day.",
    "facts": [
      "Mehmed's giant cannon, the Basilica, could fire 600-pound stone balls over a mile but took three hours to reload between shots.",
      "Mehmed spoke seven languages fluently, including Greek and Latin, and kept a copy of Homer's Iliad by his bedside.",
      "The conquest triggered an exodus of Greek scholars to Italy, carrying ancient manuscripts that helped fuel the Italian Renaissance."
    ],
    "source": "Crowley, R. (2005). 1453: The Holy War for Constantinople and the Clash of Islam and the West. Hyperion.",
    "image": "https://commons.wikimedia.org/wiki/File:Gentile_Bellini_003.jpg",
    "imageAlt": "Portrait of Mehmed the Conqueror by Gentile Bellini, showing the young sultan in profile",
    "imageCredit": "Wikimedia Commons"
  },
  {
    "date": "c. 1494–1512 CE",
    "title": "Michelangelo: Sculpting God from Marble and Ceiling",
    "brief": "He carved David from a block everyone said was ruined, then painted a ceiling that redefined art — while complaining the whole time.",
    "detail": "Michelangelo Buonarroti was the most reluctant genius in the history of art. When Pope Julius II ordered him to paint the Sistine Chapel ceiling in 1508, Michelangelo protested that he was a sculptor, not a painter, and suspected the commission was a plot by rivals to humiliate him. He then spent four years on scaffolding, painting 343 figures across 5,800 square feet, lying on his back until paint dripped into his eyes and his neck permanently curved upward. The result — the Creation of Adam, the Last Judgment, nine scenes from Genesis — remains the supreme achievement of Western figurative art. Earlier, in 1504, he had carved the David from a 17-foot marble block that two previous sculptors had abandoned as defective. The block had a flaw running through it; Michelangelo positioned David's pose to work around the defect. He was 29 years old. He would live to 88, working until six days before his death, leaving behind a body of work that has never been surpassed.",
    "facts": [
      "Michelangelo painted the Sistine Chapel ceiling standing up with his arms above his head, not lying on his back — the popular image comes from a misreading of his own poem about the suffering.",
      "The marble block for David had been abandoned for 25 years because of a hole drilled by a previous sculptor — Michelangelo designed the pose to hide the defect.",
      "Michelangelo was so secretive he burned most of his preparatory drawings before his death, not wanting anyone to see his working process."
    ],
    "source": "King, R. (2003). Michelangelo and the Pope's Ceiling. Walker & Company.",
    "image": "https://commons.wikimedia.org/wiki/File:Creaci%C3%B3n_de_Ad%C3%A1n.jpg",
    "imageAlt": "The Creation of Adam by Michelangelo, a fresco on the Sistine Chapel ceiling showing God reaching toward Adam",
    "imageCredit": "Wikimedia Commons"
  },
  {
    "date": "1519–1521 CE",
    "title": "The Fall of Tenochtitlan: An Empire Destroyed by Disease and Betrayal",
    "brief": "Hernan Cortes didn't conquer the Aztecs — smallpox did, with 200,000 indigenous allies providing the muscle.",
    "detail": "When Hernan Cortes and 500 Spanish soldiers marched into the Aztec capital Tenochtitlan in November 1519, they entered a city of 200,000 people — larger than any city in Spain. Built on an island in Lake Texcoco with causeways, aqueducts, and floating gardens, Tenochtitlan was an engineering marvel. The Spanish were vastly outnumbered, but Cortes exploited Aztec political fractures brilliantly, recruiting 200,000 indigenous warriors from peoples the Aztecs had subjugated and terrorized. When the Aztec emperor Moctezuma II was killed — possibly by his own people for cooperating with the Spanish — the Aztecs drove Cortes from the city in the \"Noche Triste.\" But the Spanish had unwittingly deployed a weapon more devastating than any cannon: smallpox. The epidemic killed an estimated 40% of the Aztec population, including the new emperor Cuitlahuac. When Cortes returned with reinforcements, he besieged a city already dying. Tenochtitlan fell on August 13, 1521. Mexico City was built on its ruins.",
    "facts": [
      "The smallpox epidemic of 1520 killed an estimated 5-8 million people in central Mexico — roughly 40% of the indigenous population — before Cortes even returned to siege Tenochtitlan.",
      "Tenochtitlan's population of 200,000 made it one of the five largest cities in the world in 1519 — larger than London, Paris, or Seville.",
      "Cortes's indigenous allies, particularly the Tlaxcalans, provided the vast majority of fighting forces — the conquest was largely indigenous peoples overthrowing Aztec domination."
    ],
    "source": "Restall, M. (2003). Seven Myths of the Spanish Conquest. Oxford University Press.",
    "image": "https://commons.wikimedia.org/wiki/File:Conquista-de-M%C3%A9xico-por-Cort%C3%A9s-Tenochtitlan-Painting.png",
    "imageAlt": "Historical painting depicting the Spanish conquest of Tenochtitlan",
    "imageCredit": "Wikimedia Commons"
  },
  {
    "date": "1532 CE",
    "title": "Pizarro's Trap: How 168 Men Captured an Empire",
    "brief": "Francisco Pizarro lured the Inca emperor to a meeting and ambushed him — the most audacious kidnapping in history.",
    "detail": "On November 16, 1532, Spanish conquistador Francisco Pizarro and 168 soldiers faced Atahualpa, emperor of the Inca Empire, which stretched 2,500 miles along the Andes and governed 12 million people. At the town of Cajamarca, Pizarro set a trap. When Atahualpa arrived with an unarmed retinue of thousands, a Spanish friar offered him a Bible. Atahualpa, who had never seen a book, held it to his ear, heard nothing, and threw it to the ground. At a signal, Spanish cavalry and cannon erupted from hidden positions. In two hours, an estimated 2,000 unarmed Inca were killed; not a single Spaniard died. Atahualpa was captured and offered to fill a room with gold and two rooms with silver for his release. The Inca delivered — an estimated 13,000 pounds of gold and 26,000 pounds of silver. Pizarro took the ransom, then executed Atahualpa anyway. Within a decade, the largest empire in pre-Columbian America was dismantled.",
    "facts": [
      "Atahualpa's ransom filled a room 22 feet long, 17 feet wide, and 8 feet high with gold — worth roughly $8 billion in modern currency.",
      "The Inca Empire had no writing system, iron tools, or wheeled vehicles, yet administered 12 million people across 2,500 miles using knotted strings called quipu.",
      "A civil war between Atahualpa and his half-brother Huascar had just ended, leaving the empire weakened — Pizarro's timing was catastrophically fortunate."
    ],
    "source": "Hemming, J. (1970). The Conquest of the Incas. Harcourt Brace Jovanovich.",
    "image": "https://commons.wikimedia.org/wiki/File:Inca-Spanish_confrontation.jpg",
    "imageAlt": "Historical illustration of the confrontation between Spanish conquistadors and the Inca emperor Atahualpa",
    "imageCredit": "Wikimedia Commons"
  },
  {
    "date": "1520–1566 CE",
    "title": "Suleiman the Magnificent: The Ottoman Golden Age",
    "brief": "Under one sultan, the Ottoman Empire became the world's most powerful state — and its most cultured.",
    "detail": "Suleiman I ruled the Ottoman Empire for 46 years, the longest reign in Ottoman history, and under his leadership the empire reached its zenith. His domains stretched from Hungary to Yemen, from Algeria to Iraq, encompassing 25 million people and controlling the crossroads of three continents. Europeans called him \"the Magnificent\"; his own subjects called him \"Kanuni\" — the Lawgiver. Suleiman personally oversaw a comprehensive legal reform that codified criminal law, land tenure, and taxation, creating a system so effective it governed the empire for centuries after his death. His court architect Mimar Sinan designed over 300 structures, including the Suleymaniye Mosque, which rivaled the Hagia Sophia. Suleiman was also a gifted poet who wrote under the pen name \"Muhibbi\" (Lover) — his love poems to his wife Hurrem Sultan remain celebrated in Turkish literature. He died in 1566 during a military campaign in Hungary, still leading from the front at age 71.",
    "facts": [
      "Suleiman's legal code was so comprehensive and fair that it remained the basis of Ottoman law for over 300 years after his death.",
      "His chief architect Mimar Sinan designed 374 buildings, including 92 mosques — more structures than most nations build in a century.",
      "Suleiman's wife Hurrem Sultan (Roxelana) was a former Ukrainian slave who became the most powerful woman in Ottoman history, fundamentally changing the sultan's harem from concubinage to legal marriage."
    ],
    "source": "Imber, C. (2002). The Ottoman Empire, 1300-1650: The Structure of Power. Palgrave Macmillan.",
    "image": "https://commons.wikimedia.org/wiki/File:Suleiman_the_Magnificent_of_the_Ottoman_Empire.jpg",
    "imageAlt": "Portrait of Suleiman the Magnificent wearing his distinctive jeweled turban",
    "imageCredit": "Wikimedia Commons"
  },
  {
    "date": "1526 CE",
    "title": "Babur's Gamble: A Prince Builds the Mughal Empire",
    "brief": "A descendant of Genghis Khan and Tamerlane defeated an army ten times his size — with cannons nobody had seen before.",
    "detail": "Zahir ud-din Muhammad Babur was a prince without a kingdom — a descendant of both Genghis Khan and Tamerlane who had spent decades trying and failing to reclaim his ancestral lands in Central Asia. In 1526, at age 43, he turned south toward India with a force of just 12,000 men and gambled everything at the Battle of Panipat. Sultan Ibrahim Lodi of Delhi commanded roughly 100,000 troops and 1,000 war elephants. Babur had something Lodi had never encountered: field artillery. Using matchlock guns and cannons arranged behind a barrier of carts, Babur's gunners decimated the charging elephants and cavalry. Ibrahim Lodi died on the field, and Babur claimed Delhi. He founded the Mughal dynasty that would rule most of the Indian subcontinent for over three centuries, producing architectural marvels like the Taj Mahal, creating one of the wealthiest empires in world history, and governing a quarter of the world's population at its peak.",
    "facts": [
      "Babur's autobiography, the Baburnama, is one of the greatest memoirs ever written — it records his battles, opinions on fruit, and frank discussion of his bisexuality.",
      "The Mughal Empire at its peak under Aurangzeb in 1700 had a GDP representing roughly 25% of the world economy — larger than all of Europe combined.",
      "Babur so disliked the Indian heat that he spent much of his reign building elaborate gardens modeled on Central Asian landscapes."
    ],
    "source": "Dale, S. F. (2004). The Garden of the Eight Paradises: Babur and the Culture of Empire in Central Asia, Afghanistan and India. Brill.",
    "image": "https://commons.wikimedia.org/wiki/File:Babur_crossing_the_river_Son.jpg",
    "imageAlt": "Mughal miniature painting showing Emperor Babur crossing a river with his army",
    "imageCredit": "Wikimedia Commons"
  },
  {
    "date": "c. 1556 CE",
    "title": "Akbar the Great: The Emperor Who Tried to Invent Tolerance",
    "brief": "A dyslexic warrior-king who couldn't read built India's most inclusive empire and invented interfaith dialogue.",
    "detail": "Akbar became Mughal emperor at age 13 after his father died falling down library stairs. Despite being illiterate — likely due to dyslexia — he became the greatest ruler in Indian history. Akbar abolished the jizya tax on non-Muslims, married Hindu princesses as equals rather than subordinates, appointed Hindus to the highest government positions, and established the \"House of Worship\" (Ibadat Khana) where scholars from every religion — Muslim, Hindu, Jain, Zoroastrian, Christian, and Jewish — debated theology in the emperor's presence. Fascinated by what he heard, Akbar attempted to create a new syncretic religion called Din-i-Ilahi (Religion of God) that drew from all traditions. It attracted few followers and died with him, but his policy of sulh-i-kul (universal peace) created a framework for governing India's staggering diversity that lasted generations. His empire covered most of the subcontinent and commanded roughly a quarter of global GDP.",
    "facts": [
      "Akbar was almost certainly dyslexic — he never learned to read despite having scholars read to him daily, yet he could quote lengthy passages from memory after hearing them once.",
      "His revenue minister Todar Mal created a land taxation system so sophisticated that the British used it as the foundation for their own revenue system 200 years later.",
      "Akbar's \"House of Worship\" debates included Jesuit priests from Portugal, marking one of the earliest sustained interfaith dialogues in world history."
    ],
    "source": "Streusand, D. E. (1989). The Formation of the Mughal Empire. Oxford University Press.",
    "image": "https://commons.wikimedia.org/wiki/File:Akbar_Shah_I.jpg",
    "imageAlt": "Mughal miniature portrait of Emperor Akbar the Great",
    "imageCredit": "Wikimedia Commons"
  },
  {
    "date": "1588 CE",
    "title": "The Spanish Armada: When Weather Beat an Empire",
    "brief": "Spain sent 130 ships to crush England. The English sent fire ships, and God apparently sent a hurricane.",
    "detail": "In 1588, King Philip II of Spain assembled the largest naval invasion force Europe had ever seen — 130 ships carrying 30,000 men — to overthrow Protestant Queen Elizabeth I and return England to Catholicism. The \"Invincible Armada\" was met in the English Channel by a smaller, faster English fleet commanded by Lord Howard of Effingham, with Sir Francis Drake as vice-admiral. The English used a revolutionary tactic: at midnight off Calais, they sent eight fire ships — vessels packed with gunpowder and set ablaze — into the anchored Spanish fleet. Panicked captains cut their anchor cables and scattered. The Battle of Gravelines followed, with English guns inflicting heavy damage. But the Armada's real destroyer was the weather. Forced to sail north around Scotland and Ireland to return home, the fleet encountered storms that wrecked dozens of ships on rocky coasts. Of the 130 ships that sailed, only 67 returned to Spain. The defeat shifted the balance of naval power forever and ensured the survival of Protestant England.",
    "facts": [
      "Only 67 of the 130 Armada ships returned to Spain — more were lost to storms on the return voyage than to English gunfire during the battle.",
      "Drake was allegedly playing bowls when told the Armada had been sighted and reportedly said he had time to finish his game — the story is likely apocryphal but perfectly captures Elizabethan bravado.",
      "Spain's Armada carried enough supplies for a six-month campaign, including 11 million pounds of ship's biscuit and 14,000 barrels of wine."
    ],
    "source": "Hanson, N. (2003). The Confident Hope of a Miracle: The True Story of the Spanish Armada. Alfred A. Knopf.",
    "image": "https://commons.wikimedia.org/wiki/File:Hendrik_Frans_Schaefels_-_The_Defeat_of_the_Spanish_Armada,_1588.jpg",
    "imageAlt": "Painting depicting the defeat of the Spanish Armada in 1588 by Hendrik Frans Schaefels",
    "imageCredit": "Wikimedia Commons"
  },
  {
    "date": "1600–1603 CE",
    "title": "Tokugawa Japan: The Shogun Who Chose Isolation",
    "brief": "After a century of civil war, Tokugawa Ieyasu unified Japan — then sealed it from the outside world for 250 years.",
    "detail": "The Battle of Sekigahara on October 21, 1600, was the largest samurai battle in history — roughly 160,000 warriors clashed in a single day. The victor, Tokugawa Ieyasu, became shogun in 1603 and established a dynasty that would rule Japan for over 250 years. The Tokugawa achievement was extraordinary: they ended a century of devastating civil war (the Sengoku period) and imposed a peace so complete that the samurai warrior class gradually became bureaucrats. To prevent future threats, the Tokugawa imposed sakoku — \"closed country\" — restricting virtually all foreign contact. Japanese citizens were forbidden to leave; foreigners were forbidden to enter, on pain of death. Only a tiny Dutch trading post on the artificial island of Dejima in Nagasaki harbor maintained Japan's thread of connection to the outside world. The isolation preserved Japanese culture but also froze technological development, leaving Japan dramatically behind when American warships arrived in 1853.",
    "facts": [
      "The Battle of Sekigahara in 1600 involved 160,000 samurai and was decided by betrayal — several lords switched sides during the battle itself.",
      "Under sakoku, any Japanese person who left the country and returned was executed — the policy was so strict that shipwrecked sailors were killed upon returning home.",
      "The Tokugawa peace lasted so long that samurai swords became decorative status symbols, and many samurai had never seen actual combat."
    ],
    "source": "Totman, C. (1993). Early Modern Japan. University of California Press.",
    "image": "https://commons.wikimedia.org/wiki/File:Tokugawa_Ieyasu2.JPG",
    "imageAlt": "Portrait painting of Tokugawa Ieyasu, founder of the Tokugawa shogunate",
    "imageCredit": "Wikimedia Commons"
  },
  {
    "date": "1618–1648 CE",
    "title": "The Thirty Years' War: Europe's Suicide Attempt",
    "brief": "A war about religion killed a third of Germany's population and taught Europe that tolerance was cheaper than extinction.",
    "detail": "The Thirty Years' War began as a religious conflict between Catholic and Protestant states in the Holy Roman Empire and escalated into the most destructive European war before the 20th century. It started dramatically in 1618 when Protestant nobles in Prague threw two Catholic imperial governors out of a window — the \"Defenestration of Prague.\" What followed was three decades of atrocity. Armies — often unpaid mercenaries — ravaged the countryside, and the civilian population bore the worst of it. Some regions of Germany lost 50-60% of their population. The city of Magdeburg was sacked in 1631 with an estimated 20,000 civilians massacred in a single day. By the time exhaustion brought peace in 1648, the Holy Roman Empire was a shattered patchwork of over 300 autonomous territories. The Peace of Westphalia that ended the war established revolutionary principles: state sovereignty, non-interference in domestic affairs, and the right of rulers to determine their states' religion. Modern international relations effectively begins here.",
    "facts": [
      "The Defenestration of Prague that started the war involved throwing Catholic officials from a 70-foot window — they survived by landing in a pile of manure, which Catholics claimed was divine intervention.",
      "Germany's population dropped from roughly 21 million to 13 million during the war — proportionally worse than either World War.",
      "The Peace of Westphalia created the modern concept of national sovereignty — the idea that states are equal and should not interfere in each other's internal affairs."
    ],
    "source": "Wilson, P. H. (2009). The Thirty Years War: Europe's Tragedy. Harvard University Press.",
    "image": "https://commons.wikimedia.org/wiki/File:The_Hanging_by_Jacques_Callot.jpg",
    "imageAlt": "Etching \"The Hanging\" by Jacques Callot from Les Grandes Miseres de la guerre, depicting the horrors of the Thirty Years War",
    "imageCredit": "Wikimedia Commons"
  },
  {
    "date": "1642–1651 CE",
    "title": "The English Civil War: Parliament vs. King",
    "brief": "The English cut off their king's head, tried a republic, hated it, and invited another king — but with rules this time.",
    "detail": "The English Civil War was the most dramatic confrontation between royal absolutism and parliamentary governance in European history. When King Charles I tried to arrest five members of Parliament in January 1642, he triggered a war between Royalist \"Cavaliers\" and Parliamentary \"Roundheads\" that would kill roughly 200,000 people — a higher percentage of the English population than World War I. Oliver Cromwell, a minor country gentleman turned military genius, built the New Model Army, a professional force based on merit rather than aristocratic rank, and defeated the Royalists decisively. Charles I was tried for treason — an unprecedented act of regicide — and beheaded on January 30, 1649, before a stunned crowd at Whitehall. Cromwell ruled as Lord Protector until his death in 1658. The republic collapsed quickly after; the monarchy was restored in 1660. But the principle was established: kings ruled with Parliament's consent. The Glorious Revolution of 1688 cemented this, producing a constitutional monarchy that became the model for democratic government worldwide.",
    "facts": [
      "The execution of Charles I was so shocking that many spectators reportedly groaned and fainted — even Cromwell's hand allegedly trembled as he signed the death warrant.",
      "Roughly 200,000 people died in the English Civil Wars — proportionally, about 4% of the English population, a higher rate than Britain suffered in World War I.",
      "After the monarchy was restored, Cromwell's body was exhumed, \"executed\" by hanging, and his head displayed on a pole outside Westminster Hall for over 20 years."
    ],
    "source": "Purkiss, D. (2006). The English Civil War: Papists, Gentlewomen, Soldiers, and Witchfinders in the Birth of Modern Britain. Basic Books.",
    "image": "https://commons.wikimedia.org/wiki/File:Cromwell_at_Dunbar_Andrew_Carrick_Gow.jpg",
    "imageAlt": "Painting of Oliver Cromwell at the Battle of Dunbar by Andrew Carrick Gow",
    "imageCredit": "Wikimedia Commons"
  },
  {
    "date": "c. 1596–1650 CE",
    "title": "Descartes: I Think, Therefore the Modern World Begins",
    "brief": "A French soldier-philosopher stayed in bed until noon and invented modern philosophy from under the covers.",
    "detail": "Rene Descartes was a peculiar revolutionary. A former soldier who fought in the Thirty Years' War, he settled in the Netherlands for its intellectual freedom and developed the habit of lying in bed thinking until noon — a practice he credited for his philosophical breakthroughs. In his Meditations on First Philosophy (1641) and Discourse on the Method (1637), Descartes attempted to doubt everything — the existence of the physical world, the reliability of his senses, even mathematics. The one thing he could not doubt was the act of doubting itself: \"Cogito, ergo sum\" — I think, therefore I am. From this single certainty, he rebuilt philosophy from the ground up, establishing the framework for rationalist thought that would dominate European intellectual life for centuries. He also invented analytic geometry (the x-y coordinate system), contributed to optics and physics, and proposed that animals were essentially machines — a view that horrified his contemporaries. He died of pneumonia in Stockholm, where Queen Christina had insisted he give her philosophy lessons at 5 a.m.",
    "facts": [
      "Descartes died because Queen Christina of Sweden demanded philosophy tutoring at 5 a.m. — forced to abandon his lifelong habit of sleeping until noon, he caught pneumonia and died within months.",
      "The Cartesian coordinate system (x-y axes) that every student uses in math class was supposedly inspired by Descartes watching a fly on his ceiling and wondering how to describe its position.",
      "Descartes kept a mechanical doll resembling his dead daughter Francine — when discovered on a ship, the captain reportedly threw it overboard in superstitious horror."
    ],
    "source": "Grayling, A. C. (2005). Descartes: The Life and Times of a Genius. Walker & Company.",
    "image": "https://commons.wikimedia.org/wiki/File:Frans_Hals_-_Portret_van_Ren%C3%A9_Descartes.jpg",
    "imageAlt": "Portrait of Rene Descartes by Frans Hals, showing the philosopher in dark clothing with a white collar",
    "imageCredit": "Wikimedia Commons"
  },
  {
    "date": "1632–1653 CE",
    "title": "The Taj Mahal: Love Carved in White Marble",
    "brief": "A grieving emperor built the most beautiful building on Earth as a tomb for his wife — then may have been imprisoned within sight of it.",
    "detail": "When Mughal empress Mumtaz Mahal died in childbirth in 1631 — delivering her fourteenth child — Emperor Shah Jahan was reportedly inconsolable, his hair turning white overnight. He channeled his grief into architecture. Over the next 22 years, 20,000 workers and 1,000 elephants constructed the Taj Mahal, a mausoleum of white Makrana marble inlaid with 28 types of precious and semi-precious stones from across Asia: turquoise from Tibet, lapis lazuli from Afghanistan, sapphires from Sri Lanka. The building's proportions are mathematically perfect — its dome, minarets, and reflecting pool create an illusion of weightlessness that has captivated visitors for four centuries. The calligraphy inscriptions increase in size as they rise, so they appear uniform from ground level — a subtle optical correction. Legend holds that Shah Jahan planned an identical black marble tomb for himself across the river, but his son Aurangzeb deposed and imprisoned him before he could build it. Shah Jahan spent his final years gazing at the Taj Mahal from a window in Agra Fort.",
    "facts": [
      "The Taj Mahal's white marble was transported 200 miles from Rajasthan by a team of 1,000 elephants, and 28 types of gemstones were sourced from across Asia.",
      "The four minarets are slightly tilted outward so that if an earthquake toppled them, they would fall away from the main tomb rather than onto it.",
      "Shah Jahan was imprisoned by his own son Aurangzeb and spent his last eight years as a prisoner, reportedly with a view of the Taj Mahal from his cell window."
    ],
    "source": "Koch, E. (2006). The Complete Taj Mahal and the Riverfront Gardens of Agra. Thames & Hudson.",
    "image": "https://commons.wikimedia.org/wiki/File:Taj_Mahal_Front.JPG",
    "imageAlt": "Front view of the Taj Mahal in Agra, India, with its reflecting pool and symmetrical gardens",
    "imageCredit": "Wikimedia Commons"
  },
  {
    "date": "1637 CE",
    "title": "Tulip Mania: History's First Financial Bubble",
    "brief": "The Dutch went so crazy for tulip bulbs that a single flower cost more than a house — then the market collapsed overnight.",
    "detail": "In the winter of 1637, the Dutch Republic experienced history's first recorded speculative bubble. Tulips, introduced from the Ottoman Empire in the 1590s, had become status symbols among the Dutch elite. Rare varieties with multicolored \"broken\" patterns (actually caused by a virus) commanded astronomical prices. At the peak of the mania, a single Semper Augustus bulb sold for 10,000 guilders — more than the value of a grand house on Amsterdam's most fashionable canal. Futures contracts allowed speculators to trade bulbs they didn't own for delivery months ahead. When buyers began defaulting in February 1637, prices collapsed within days. Some investors lost fortunes; others had never actually exchanged money, only promises. The tulip crash has become the enduring metaphor for financial speculation, though modern historians debate its severity — recent scholarship suggests the impact was more limited than legend claims, affecting mostly small-time speculators rather than the broader economy. Regardless, tulip mania remains history's most poetic warning about the gap between value and price.",
    "facts": [
      "The most expensive tulip ever sold during the mania, a Semper Augustus, went for 10,000 guilders — equivalent to the price of a luxury Amsterdam canal house.",
      "The spectacular color patterns that made \"broken\" tulips so valuable were actually caused by a tulip-breaking virus transmitted by aphids.",
      "Recent scholarship by Anne Goldgar suggests the traditional narrative exaggerates the crash — fewer than 40 people can be documented as losing significant sums."
    ],
    "source": "Goldgar, A. (2007). Tulipmania: Money, Honor, and Knowledge in the Dutch Golden Age. University of Chicago Press.",
    "image": "https://commons.wikimedia.org/wiki/File:Semper_Augustus_Tulip_17th_century.jpg",
    "imageAlt": "Watercolor of the Semper Augustus tulip, the most expensive flower during the Dutch tulip mania",
    "imageCredit": "Wikimedia Commons"
  },
  {
    "date": "1642–1727 CE",
    "title": "The Dutch Golden Age: How a Swamp Became a Superpower",
    "brief": "A tiny nation of merchants, painters, and heretics became the richest country per capita on Earth.",
    "detail": "In the 17th century, the Dutch Republic — a small, swampy nation of barely two million people — became the world's dominant economic power. The Dutch East India Company (VOC), founded in 1602, was history's first publicly traded corporation and at its peak was worth roughly $7.9 trillion in modern currency — more than Apple, Microsoft, and Amazon combined. Dutch merchants controlled the global spice trade, dominated shipping lanes, and established colonies from Manhattan to Jakarta. But the Golden Age was more than money. Rembrandt, Vermeer, and Frans Hals created a revolution in painting. Dutch tolerance attracted persecuted thinkers from across Europe — Descartes, Spinoza, and John Locke all found refuge there. Amsterdam's publishing houses printed books banned elsewhere, making the Netherlands the information superhighway of early modern Europe. The microscope, the telescope, the stock exchange, the central bank — Dutch innovations remade how humanity sees, trades, and finances. All from a country smaller than Maryland.",
    "facts": [
      "The Dutch East India Company (VOC) at its peak had a market capitalization equivalent to roughly $7.9 trillion — making it the most valuable company in recorded history.",
      "Vermeer's entire surviving output is just 34 paintings — yet he is considered one of the greatest painters who ever lived, with individual works now valued at hundreds of millions.",
      "The Netherlands invented the stock exchange (Amsterdam, 1602), the central bank (Bank of Amsterdam, 1609), and the publicly traded corporation — three pillars of modern capitalism."
    ],
    "source": "Israel, J. (1995). The Dutch Republic: Its Rise, Greatness, and Fall, 1477-1806. Clarendon Press.",
    "image": "https://commons.wikimedia.org/wiki/File:The_Nightwatch_by_Rembrandt_-_Rijksmuseum.jpg",
    "imageAlt": "The Night Watch by Rembrandt van Rijn, the iconic painting of the Dutch Golden Age",
    "imageCredit": "Wikimedia Commons"
  },
  {
    "date": "1598–1629 CE",
    "title": "Safavid Persia: The Empire That Made Iran Shia",
    "brief": "Shah Abbas the Great transformed Persia into a cultural powerhouse and made Shia Islam the state religion — a decision that shapes the Middle East to this day.",
    "detail": "When Shah Abbas I came to power in 1588, the Safavid Empire was crumbling under Ottoman and Uzbek attacks. By the time he died in 1629, Persia was a major world power with one of the most beautiful capitals on Earth. Abbas moved his capital to Isfahan, which he transformed into a showcase of Islamic architecture — the Imam Mosque, Ali Qapu Palace, and the vast Naqsh-e Jahan Square (half a kilometer long) made Isfahan a city that awed European visitors, who called it \"half the world.\" Abbas was also a ruthless modernizer who reorganized the military, established diplomatic relations with European powers against the Ottomans, and promoted trade. But his most consequential act had occurred decades before his reign. The Safavid dynasty had forcibly converted Iran from Sunni to Shia Islam beginning in 1501, creating the sectarian divide that defines Middle Eastern geopolitics to this day. Under Abbas, this Shia identity was consolidated and became inseparable from Persian national identity.",
    "facts": [
      "The Safavid conversion of Iran from Sunni to Shia Islam in the 1500s created the sectarian fault line that still divides the Muslim world today.",
      "Isfahan's Naqsh-e Jahan Square is one of the largest public squares in the world at 89,600 square meters — second only to Tiananmen Square in Beijing.",
      "Shah Abbas was so paranoid about succession that he blinded or killed most of his own sons, leaving the empire weakened after his death."
    ],
    "source": "Matthee, R. (2012). Persia in Crisis: Safavid Decline and the Fall of Isfahan. I.B. Tauris.",
    "image": "https://commons.wikimedia.org/wiki/File:Shah_Abbas_I.jpg",
    "imageAlt": "Miniature portrait of Shah Abbas I of Persia from the Safavid period",
    "imageCredit": "Wikimedia Commons"
  },
  {
    "date": "1498 CE",
    "title": "Vasco da Gama: The Voyage That Built an Empire",
    "brief": "A Portuguese navigator found the sea route to India — and unleashed centuries of European colonialism on Asia.",
    "detail": "On May 20, 1498, Vasco da Gama's fleet reached Calicut on India's Malabar Coast, completing a journey of over 24,000 kilometers from Lisbon around the southern tip of Africa. It was the longest ocean voyage in history to that point and it shattered the Arab monopoly on the spice trade that had enriched Middle Eastern merchants for centuries. The spice trade was no luxury market — pepper, cloves, cinnamon, and nutmeg were worth more by weight than gold in European markets. Da Gama's voyage meant Europeans could bypass Arab middlemen entirely. The Calicut ruler was distinctly unimpressed by the gifts da Gama brought — cloth and trinkets that were laughable compared to the silks and jewels of Indian commerce. But what the Portuguese lacked in trade goods, they made up for with cannon. Within a decade, Portuguese warships had established fortified trading posts from Mozambique to Macau, creating the first global maritime empire and beginning four centuries of European dominance in Asian trade.",
    "facts": [
      "Da Gama lost two of his four ships and over half his crew to scurvy on the voyage — the disease killed more sailors than all naval battles combined during the Age of Exploration.",
      "The price markup on spices was staggering: pepper that cost 1-2 ducats per quintal in India sold for 20-30 ducats in Lisbon — a 1,500% profit margin.",
      "Da Gama's second voyage in 1502 was far less diplomatic — he bombarded Calicut and burned a ship full of Muslim pilgrims, including women and children."
    ],
    "source": "Subrahmanyam, S. (1997). The Career and Legend of Vasco da Gama. Cambridge University Press.",
    "image": "https://commons.wikimedia.org/wiki/File:Vasco_da_Gama_(without_samples).png",
    "imageAlt": "Portrait of Vasco da Gama, the Portuguese navigator who found the sea route to India",
    "imageCredit": "Wikimedia Commons"
  },
  {
    "date": "1648 CE",
    "title": "The Peace of Westphalia: Inventing International Relations",
    "brief": "Exhausted diplomats in two German cities accidentally created the modern state system — and the idea that nations are sovereign.",
    "detail": "The Peace of Westphalia was not a single treaty but a pair of agreements signed in Munster and Osnabruck in October 1648, ending both the Thirty Years' War and the Eighty Years' War of Dutch independence from Spain. The negotiations took five years and involved 109 delegations — the largest diplomatic congress in European history to that point. The resulting treaties established principles so fundamental that international relations scholars still call the current world order the \"Westphalian system.\" States were declared sovereign within their borders; no external power could intervene in domestic affairs; rulers had the right to determine their states' official religion. The Holy Roman Empire was effectively shattered into over 300 autonomous territories. The Pope denounced the treaties as \"null, void, invalid, iniquitous, unjust, damnable, reprobate, inane, empty of meaning and effect for all time.\" The diplomats ignored him. For the first time, secular political arrangements trumped religious authority in European affairs.",
    "facts": [
      "Pope Innocent X issued a papal bull condemning the Peace of Westphalia as \"null, void, invalid\" — it was the last time a pope's opinion on international politics mattered.",
      "The negotiations lasted five years partly because the French and Spanish ambassadors refused to be in the same city, requiring separate treaty venues 30 miles apart.",
      "The concept of \"Westphalian sovereignty\" — that states are equal and shouldn't interfere in each other's affairs — remains the foundation of international law today."
    ],
    "source": "Croxton, D. (2013). Westphalia: The Last Christian Peace. Palgrave Macmillan.",
    "image": "https://commons.wikimedia.org/wiki/File:Westfaelischer_Friede_in_Muenster_(Gerard_Terborch_1648).jpg",
    "imageAlt": "Gerard ter Borch's painting of the ratification of the Treaty of Munster in 1648",
    "imageCredit": "Wikimedia Commons"
  },
  {
    "date": "1661–1715 CE",
    "title": "Versailles: The Palace That Bankrupted France",
    "brief": "Louis XIV built the most extravagant palace in history to keep his nobles so busy with etiquette they forgot to rebel.",
    "detail": "Louis XIV transformed his father's hunting lodge at Versailles into the largest and most opulent palace in European history — a building with 700 rooms, 2,153 windows, 67 staircases, and gardens stretching over 800 hectares. The Hall of Mirrors alone contained 357 mirrors, each a technological marvel in an era when large mirrors were more expensive per square foot than gold. But Versailles was more than architectural vanity — it was a political machine. Louis forced France's powerful nobles to spend months at court, where elaborate rituals consumed their days. Who held the king's shirt in the morning? Who stood closest at dinner? These questions of etiquette kept aristocrats so busy competing for the king's favor that they had no time to plot rebellion. The Sun King ruled for 72 years — the longest reign of any European monarch — and turned France into the continent's dominant power. But Versailles' astronomical cost, combined with Louis's endless wars, left France financially crippled. The bill would come due in 1789.",
    "facts": [
      "The Hall of Mirrors' 357 mirrors were a deliberate power move — Venice held a monopoly on mirror-making, and Louis lured Venetian craftsmen to France, prompting Venice to send assassins after them.",
      "Louis XIV's daily routine was a public spectacle — courtiers competed for the honor of handing him his shirt, a ritual called the \"levee\" that could involve over 100 people.",
      "Versailles had no modern plumbing for most of its early history — the smell was so bad that courtiers used heavy perfume to mask the stench."
    ],
    "source": "Spawforth, T. (2008). Versailles: A Biography of a Palace. St. Martin's Press.",
    "image": "https://commons.wikimedia.org/wiki/File:Chateau_de_Versailles_1668_Pierre_Patel.jpg",
    "imageAlt": "Pierre Patel's 1668 painting of the Palace of Versailles showing the vast gardens and facade",
    "imageCredit": "Wikimedia Commons"
  },
  {
    "date": "c. 1450–1750 CE",
    "title": "The Witch Trials: When Fear Burned",
    "brief": "Europe and America executed 40,000-60,000 people for witchcraft — most of them women, most of them poor.",
    "detail": "Between the 15th and 18th centuries, a wave of witch persecution swept through Europe and colonial America, resulting in the execution of an estimated 40,000 to 60,000 people. The witch trials were not a medieval phenomenon — they peaked during the Renaissance and Reformation, an era of scientific revolution and religious upheaval. The typical accused witch was a woman, elderly, poor, and socially marginal. Witch panics were amplified by the Malleus Maleficarum (1487), a misogynistic manual that provided theological justification for persecution and detailed methods for extracting confessions through torture. Germany executed the most — roughly 26,000 — while the famous Salem trials of 1692 killed only 20 people. The witch hunts weren't random hysteria; they followed patterns: economic stress, religious conflict, plague outbreaks, and crop failures all correlated with intensified persecution. Communities under pressure externalized their fears onto the most vulnerable members. The trials declined in the 18th century as Enlightenment thinkers challenged the intellectual framework that made witchcraft believable.",
    "facts": [
      "The Salem witch trials of 1692 are famous but tiny — Salem executed 20 people, while the German city of Wurzburg alone burned 900 suspected witches between 1626 and 1631.",
      "The Malleus Maleficarum (1487) was the second-bestselling book in Europe for 200 years after the Bible — it essentially created the template for witch persecution.",
      "Iceland was the only European country where the majority of accused witches were men — roughly 90% of those executed for witchcraft in Iceland were male."
    ],
    "source": "Levack, B. P. (2006). The Witch-Hunt in Early Modern Europe (Third Edition). Pearson Longman.",
    "image": "https://commons.wikimedia.org/wiki/File:Hexenverbrennung.jpg",
    "imageAlt": "Historical woodcut depicting a witch burning in early modern Europe",
    "imageCredit": "Wikimedia Commons"
  },
  {
    "date": "1689 CE",
    "title": "John Locke: The Philosopher Who Invented Liberalism",
    "brief": "A doctor-philosopher argued that humans have natural rights, governments need consent, and kings can be overthrown. The world hasn't been the same since.",
    "detail": "John Locke's Two Treatises of Government, published in 1689 in the wake of England's Glorious Revolution, laid the intellectual foundation for modern liberal democracy. Locke argued that humans in a \"state of nature\" possess natural rights to life, liberty, and property; that governments exist only to protect these rights; and that when governments fail in this duty, citizens have the right to overthrow them. These ideas were revolutionary in an age of divine-right monarchy. Thomas Jefferson drew directly on Locke when writing the Declaration of Independence — changing \"life, liberty, and property\" to \"life, liberty, and the pursuit of happiness.\" Locke also championed religious tolerance (though not for Catholics or atheists — he was a man of his time), argued for the separation of church and state, and proposed that the human mind begins as a \"blank slate\" (tabula rasa) shaped entirely by experience. His ideas became the philosophical DNA of the Enlightenment and the blueprint for constitutional government.",
    "facts": [
      "Jefferson's Declaration of Independence borrows directly from Locke — changing his trinity of natural rights from \"life, liberty, and property\" to \"life, liberty, and the pursuit of happiness.\"",
      "Locke published the Two Treatises anonymously and never publicly acknowledged authorship during his lifetime — he feared persecution despite writing in defense of the reigning government.",
      "Locke's advocacy of tolerance had limits — he explicitly excluded Catholics (as agents of a foreign power) and atheists (whom he believed couldn't be trusted to keep oaths)."
    ],
    "source": "Woolhouse, R. (2007). Locke: A Biography. Cambridge University Press.",
    "image": "https://commons.wikimedia.org/wiki/File:John_Locke.jpg",
    "imageAlt": "Portrait of John Locke by Sir Godfrey Kneller, showing the philosopher in scholarly dress",
    "imageCredit": "Wikimedia Commons"
  },
  {
    "date": "1660 CE",
    "title": "The Royal Society: When Science Got Organized",
    "brief": "A group of curious gentlemen decided to stop arguing about nature and start measuring it — the scientific method went institutional.",
    "detail": "On November 28, 1660, twelve men met at Gresham College in London after a lecture by Christopher Wren and decided to form a \"Colledge for the Promoting of Physico-Mathematicall Experimentall Learning.\" The Royal Society of London, chartered by King Charles II in 1662, became the world's most influential scientific institution. Its motto — \"Nullius in verba\" (Take nobody's word for it) — encapsulated the revolutionary idea that knowledge should be based on experimental evidence, not authority. The Society's journal, Philosophical Transactions (first published 1665), became the world's first scientific journal and established the practice of peer review. Members included Robert Boyle, Robert Hooke, Isaac Newton, and eventually Charles Darwin, Michael Faraday, and Stephen Hawking. The Royal Society didn't just organize science — it professionalized it, transforming natural philosophy from a hobby of wealthy gentlemen into a systematic, collaborative enterprise that could accumulate and verify knowledge across generations.",
    "facts": [
      "The Royal Society's Philosophical Transactions, first published in 1665, is the world's oldest scientific journal still in continuous publication.",
      "Robert Hooke and Isaac Newton were both members and despised each other — Newton allegedly delayed publishing his work on optics until after Hooke's death.",
      "The Society's early experiments included transfusing sheep blood into a human (the patient survived), dissecting a live dog (to observe breathing), and weighing air."
    ],
    "source": "Hunter, M. (2009). The Royal Society and the Origins of British Science. Continuum.",
    "image": "https://commons.wikimedia.org/wiki/File:Royal_Society_-_Crane_Court.jpg",
    "imageAlt": "Historical engraving of the Royal Society meeting house at Crane Court in London",
    "imageCredit": "Wikimedia Commons"
  },
  {
    "date": "c. 1665 CE",
    "title": "The Microscope Reveals a Hidden Universe",
    "brief": "Robert Hooke looked through a lens and discovered that everything is made of cells — then Leeuwenhoek found creatures nobody knew existed.",
    "detail": "In 1665, Robert Hooke published Micrographia, a book of drawings made through his compound microscope that stunned the English-speaking world. His detailed illustrations of a flea, a louse, and the texture of cork revealed a universe invisible to the naked eye. It was while examining cork that Hooke coined the word \"cell\" — the tiny compartments reminded him of monks' cells in a monastery. But Hooke was outmatched by an unlikely rival. Anton van Leeuwenhoek, a Dutch fabric merchant with no scientific training, hand-ground lenses of astonishing quality and peered at everything: pond water, blood, semen, scrapings from his own teeth. In 1676, he reported seeing \"animalcules\" — single-celled organisms invisible to everyone else. The scientific establishment was skeptical until the Royal Society sent a delegation to verify his findings. Leeuwenhoek had discovered bacteria, protists, and spermatozoa — an entire kingdom of life that humanity had been coexisting with, unknowingly, since the beginning.",
    "facts": [
      "Leeuwenhoek's best lenses could magnify up to 500x — better than any compound microscope of his era, and he refused to share his lens-grinding technique with anyone.",
      "Hooke's Micrographia was the first scientific bestseller — Samuel Pepys called it \"the most ingenious book that I ever read in my life.\"",
      "Leeuwenhoek was the first person to observe bacteria (1676), red blood cells (1674), and spermatozoa (1677) — he made over 500 microscopes in his lifetime."
    ],
    "source": "Ruestow, E. G. (1996). The Microscope in the Dutch Republic: The Shaping of Discovery. Cambridge University Press.",
    "image": "https://commons.wikimedia.org/wiki/File:Micrographia_title_page.gif",
    "imageAlt": "Title page of Robert Hooke's Micrographia, published in 1665",
    "imageCredit": "Wikimedia Commons"
  },
  {
    "date": "1644–1722 CE",
    "title": "The Qing Conquest: Manchuria Takes China",
    "brief": "A rebel opened the gates of Beijing, the Ming emperor hanged himself, and invaders from the north seized the world's richest empire.",
    "detail": "The fall of the Ming dynasty and rise of the Qing is one of history's most dramatic regime changes. In April 1644, a rebel army led by Li Zicheng captured Beijing. The last Ming emperor, Chongzhen, climbed Coal Hill behind the Forbidden City and hanged himself from a tree, allegedly writing in his own blood that his officials had failed him. But Li Zicheng's triumph was short-lived. Ming general Wu Sangui, guarding the Great Wall against Manchurian invasion, made a fateful choice: rather than submit to the rebels, he opened the gates to the Manchu army. The Manchu Qing dynasty swept into Beijing, defeated the rebels, and spent the next four decades conquering the rest of China. The Qing proved remarkable rulers. Under the Kangxi Emperor (r. 1661-1722), who ruled for 61 years, the empire doubled in size, the population boomed, and China entered one of its greatest golden ages. The Kangxi Emperor personally mastered mathematics, astronomy, and cartography, and commissioned a definitive Chinese dictionary containing 47,035 characters.",
    "facts": [
      "The last Ming emperor reportedly wrote his suicide note in his own blood: \"I am ashamed to face my ancestors. Remove my crown and cover my face with my hair. Let the rebels tear my body apart, but harm not a single citizen.\"",
      "The Kangxi Emperor's reign of 61 years is the longest of any Chinese emperor — he ascended the throne at age seven.",
      "The Qing forced all Chinese men to adopt the Manchu hairstyle (shaved forehead, long braid) on pain of death — the slogan was \"lose your hair or lose your head.\""
    ],
    "source": "Wakeman, F. (1985). The Great Enterprise: The Manchu Reconstruction of Imperial Order in Seventeenth-Century China. University of California Press.",
    "image": "https://commons.wikimedia.org/wiki/File:Portrait_of_the_Kangxi_Emperor_in_Court_Dress.jpg",
    "imageAlt": "Official court portrait of the Kangxi Emperor of the Qing dynasty",
    "imageCredit": "Wikimedia Commons"
  },
  {
    "date": "c. 1650–1700 CE",
    "title": "Coffeehouses: Where the Modern World Was Invented",
    "brief": "A new drink from Ethiopia created gathering places where strangers debated ideas — and accidentally invented insurance, journalism, and revolution.",
    "detail": "Coffee arrived in Europe from the Ottoman Empire in the early 1600s and immediately transformed public life. By 1700, London alone had over 500 coffeehouses. Unlike taverns, where alcohol dulled minds, coffeehouses sharpened them. For a penny — the price of a cup — any person could enter, regardless of social class, sit alongside strangers, and participate in debates about politics, science, commerce, and philosophy. Lloyd's of London began as Edward Lloyd's coffeehouse, where ship captains and merchants gathered to share maritime intelligence and eventually created the insurance industry. The London Stock Exchange started in Jonathan's Coffee House in Exchange Alley. Scientific discoveries were debated at the Grecian Coffee House, where fellows of the Royal Society gathered. In France, coffeehouses became hotbeds of political discussion — the French Revolution was arguably planned in Parisian cafes. The coffeehouse was the 17th century's version of the internet: a platform for information exchange that no authority could fully control.",
    "facts": [
      "Lloyd's of London, one of the world's largest insurance markets, began as a coffeehouse in 1686 where ship owners gathered to discuss maritime risks.",
      "Women were banned from English coffeehouses, prompting \"The Women's Petition Against Coffee\" (1674), which complained that coffee made their husbands impotent.",
      "Charles II tried to ban coffeehouses in 1675 as \"seminaries of sedition\" — the ban was reversed within 11 days after public outcry."
    ],
    "source": "Cowan, B. (2005). The Social Life of Coffee: The Emergence of the British Coffeehouse. Yale University Press.",
    "image": "https://commons.wikimedia.org/wiki/File:Interior_of_a_London_Coffee-house,_17th_century.JPG",
    "imageAlt": "Interior of a London coffeehouse in the 17th century, showing men gathered in discussion",
    "imageCredit": "Wikimedia Commons"
  },
  {
    "date": "c. 1500–1600 CE",
    "title": "Raphael and the School of Athens: The Renaissance Meets Itself",
    "brief": "A 25-year-old painter placed every great thinker in history in one room — and hid Michelangelo's face among them.",
    "detail": "Raphael Sanzio painted The School of Athens in 1509-1511 for the papal apartments in Rome, creating what many consider the single greatest painting of the Italian Renaissance. The fresco depicts an imaginary gathering of every major Greek philosopher — Plato points upward toward ideals, Aristotle gestures forward toward empirical reality — within a grand architectural space inspired by Bramante's designs for the new St. Peter's Basilica. Raphael populated the scene with portraits of his contemporaries: Plato bears Leonardo da Vinci's face, Heraclitus broods with Michelangelo's features (added after Raphael secretly viewed the Sistine Chapel ceiling), and Euclid resembles the architect Bramante. Raphael even painted himself in the corner, peeking out at the viewer. The painting captures the Renaissance's central belief: that the wisdom of the ancient world could be recovered, synthesized, and surpassed. Raphael died at 37, probably of fever, leaving behind a body of work so harmonious and balanced that it defined Western art for centuries.",
    "facts": [
      "Raphael secretly added Michelangelo's portrait to the painting as the brooding philosopher Heraclitus after sneaking a look at the unfinished Sistine Chapel ceiling.",
      "Raphael died on his 37th birthday — April 6, 1520 — and his funeral at the Vatican was attended by the entire papal court.",
      "The School of Athens is so revered that when Napoleon conquered Italy, he considered cutting it from the wall and shipping it to Paris."
    ],
    "source": "Hall, M. B. (2005). Raphael's School of Athens. Cambridge University Press.",
    "image": "https://commons.wikimedia.org/wiki/File:%22The_School_of_Athens%22_by_Raffaello_Sanzio_da_Urbino.jpg",
    "imageAlt": "The School of Athens fresco by Raphael, showing an assembly of ancient Greek philosophers",
    "imageCredit": "Wikimedia Commons"
  },
  {
    "date": "1545–1563 CE",
    "title": "The Counter-Reformation: Rome Strikes Back",
    "brief": "The Catholic Church looked at Protestantism, panicked, and launched the most successful institutional makeover in history.",
    "detail": "The Protestant Reformation threatened to destroy the Catholic Church. By the 1540s, half of Europe had abandoned Rome. The Catholic response — the Counter-Reformation — was a masterclass in institutional adaptation. The Council of Trent (1545-1563) addressed the abuses that had triggered the Reformation: selling indulgences was banned, seminary education for priests was mandated, and doctrine was clarified and standardized. The Jesuits, founded by Ignatius of Loyola in 1540, became the Church's special forces — brilliant, disciplined, and fanatically loyal to the Pope. They established the world's finest schools, sent missionaries to Asia and the Americas, and served as advisors to kings. The Inquisition intensified, enforcing doctrinal conformity through censorship and persecution. Baroque art — emotional, dramatic, designed to overwhelm the senses — became the Counter-Reformation's propaganda tool. Grand churches, soaring music, and theatrical painting were deployed to win hearts that theology alone could not reach. By 1600, Catholicism had stopped the Protestant advance and reconverted significant territories.",
    "facts": [
      "The Jesuits established over 700 schools and universities worldwide by 1750, creating the largest educational network in the world and training many of Europe's elite.",
      "The Index of Forbidden Books, which banned works by Copernicus, Galileo, and Descartes, was not formally abolished until 1966.",
      "The Council of Trent took 18 years to complete and was interrupted twice by plagues and wars — it produced more lasting reforms than any church council in history."
    ],
    "source": "O'Malley, J. W. (2013). Trent: What Happened at the Council. Harvard University Press.",
    "image": "https://commons.wikimedia.org/wiki/File:Council_of_Trent.jpg",
    "imageAlt": "Historical painting depicting a session of the Council of Trent",
    "imageCredit": "Wikimedia Commons"
  },
  {
    "date": "1620 CE",
    "title": "The Mayflower Compact: Democracy on a Boat",
    "brief": "A group of religious exiles wrote a self-governing agreement in a ship's cabin — and planted the seed of American democracy.",
    "detail": "On November 11, 1620, the Mayflower anchored off Cape Cod, Massachusetts — far north of its intended destination in Virginia. The 102 passengers faced a crisis: landing outside Virginia meant their patent from the Virginia Company was legally useless. Without a governing framework, some passengers threatened to go their own way. In the ship's cramped cabin, 41 men signed the Mayflower Compact, a brief document agreeing to form a \"civil Body Politick\" and to create \"just and equal Laws\" for the general good of the colony. It was history's first governing document based on the consent of the governed in the New World. The first winter killed roughly half the colonists. The survivors were saved by Tisquantum (Squanto), a Patuxet man who had been previously kidnapped and enslaved in Europe and spoke English. He taught them to plant corn, catch fish, and negotiate with the Wampanoag. The colony survived, and the Compact's principle of self-governance embedded itself in American political culture.",
    "facts": [
      "Only 41 of the 102 passengers signed the Compact — women, servants, and children were excluded, but the principle of government by consent was revolutionary.",
      "Squanto spoke English because he had been kidnapped by English sailors in 1614, enslaved in Spain, escaped to England, and eventually returned to find his entire village wiped out by plague.",
      "Roughly half the Mayflower passengers died during the first winter — the survivors planted corn over the graves to hide the true death toll from potentially hostile indigenous peoples."
    ],
    "source": "Philbrick, N. (2006). Mayflower: A Story of Courage, Community, and War. Viking.",
    "image": "https://commons.wikimedia.org/wiki/File:MayflowerCompact.jpg",
    "imageAlt": "Painting depicting the signing of the Mayflower Compact aboard the ship in 1620",
    "imageCredit": "Wikimedia Commons"
  },
  {
    "date": "1580–1680 CE",
    "title": "The Scientific Revolution: When Humanity Stopped Guessing",
    "brief": "In one century, Francis Bacon, Kepler, and Boyle built the experimental method — and changed how humans know things forever.",
    "detail": "The Scientific Revolution was not a single moment but a century-long transformation in how humans acquire knowledge. Francis Bacon's Novum Organum (1620) argued that knowledge should be built from systematic observation and experiment, not deduced from ancient authorities. Johannes Kepler discovered that planets orbit in ellipses, not perfect circles, demolishing 2,000 years of astronomical dogma. William Harvey proved that blood circulates through the body, overturning Galen's 1,500-year-old model. Robert Boyle established chemistry as a science separate from alchemy and insisted that experiments must be reproducible. Together, these thinkers established the scientific method: observe, hypothesize, experiment, and publish for others to verify or refute. The revolution was gradual — Newton himself spent more time on alchemy and biblical chronology than physics — but by 1700, the intellectual framework that would produce the Industrial Revolution, modern medicine, and the atomic bomb was firmly in place. Humanity had learned how to learn.",
    "facts": [
      "Newton wrote more about alchemy and biblical prophecy than he did about physics and mathematics — he believed finding the philosopher's stone was as important as discovering calculus.",
      "Kepler's discovery that planetary orbits are elliptical came from eight minutes of discrepancy in observations of Mars — his honesty about tiny errors led to a cosmic breakthrough.",
      "Robert Boyle's insistence that experiments be reproducible — that anyone should be able to replicate results — remains the gold standard of scientific methodology today."
    ],
    "source": "Shapin, S. (1996). The Scientific Revolution. University of Chicago Press.",
    "image": "https://commons.wikimedia.org/wiki/File:Francis_Bacon,_Viscount_St_Alban_from_NPG_(2).jpg",
    "imageAlt": "Portrait of Francis Bacon, who argued for the experimental method as the foundation of scientific knowledge",
    "imageCredit": "Wikimedia Commons"
  }
];
