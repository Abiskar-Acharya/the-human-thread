// ============================================================================
// NEW EVENTS for Eras 08, 09, and 10
// These events supplement the existing 10 events per era to reach ~38-39 each
// ============================================================================

import { HistoricalEvent } from './eras-1-4';

// ═══════════════════════════════════════════════════════════════════════════════
// ERA 08: EARLY MODERN PERIOD (1400 – 1750 CE) — 29 NEW EVENTS
// Existing events: Gutenberg, Constantinople, Columbus, Da Vinci, Luther,
//   Copernicus, Magellan, Galileo, Newton, Atlantic Slave Trade
// ═══════════════════════════════════════════════════════════════════════════════

export const newEventsEra08: HistoricalEvent[] = [
  {
    date: '1405–1433 CE',
    title: 'Zheng He: The Admiral Who Could Have Colonized the World',
    brief:
      'China\'s treasure fleet dwarfed anything Europe could build — then the emperor burned the ships.',
    detail:
      'Between 1405 and 1433, the Ming Dynasty admiral Zheng He commanded seven massive naval expeditions across the Indian Ocean with fleets of up to 300 ships and 28,000 men. His flagship, a nine-masted "treasure ship," may have been over 120 meters long — five times the length of Columbus\'s Santa Maria, which wouldn\'t sail for another sixty years. Zheng He\'s fleet reached East Africa, the Persian Gulf, and Southeast Asia, establishing diplomatic relations and trade networks. Yet after the final voyage, the Xuande Emperor and his successors reversed course. Confucian officials, who resented the expeditions\' enormous cost and the power of court eunuchs like Zheng He, successfully argued for isolationism. The ships were dismantled or left to rot. Records were destroyed. China voluntarily abandoned the seas, leaving the Age of Exploration to the tiny, hungry nations of Western Europe. It remains one of history\'s great "what ifs."',
    facts: [
      'Zheng He\'s treasure ships may have displaced 1,500 tons — Columbus\'s Santa Maria displaced only 100 tons, making the Chinese vessels roughly 15 times larger.',
      'Zheng He was a Muslim eunuch captured in war at age ten and castrated — he rose to become the most powerful admiral in Chinese history.',
      'After the voyages ended, a court official reportedly burned the navigation records to prevent future expeditions — erasing decades of maritime knowledge.',
    ],
    source:
      'Levathes, L. (1994). When China Ruled the Seas: The Treasure Fleet of the Dragon Throne, 1405-1433. Simon & Schuster.',
    image: 'https://commons.wikimedia.org/wiki/File:ZhengHeShips.png',
    imageAlt: 'Comparison diagram showing the massive size of Zheng He\'s treasure ships versus European vessels',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '1453 CE',
    title: 'Mehmed the Conqueror: A 21-Year-Old Takes an Empire',
    brief:
      'The Ottoman sultan was told Constantinople was impregnable. He dragged his ships overland to prove them wrong.',
    detail:
      'When 21-year-old Sultan Mehmed II besieged Constantinople in April 1453, the city\'s defenders relied on the massive Theodosian Walls that had repelled attackers for a thousand years and on a great iron chain blocking the Golden Horn harbor. Mehmed rendered both defenses obsolete. He commissioned the largest cannon ever built — a 27-foot bronze monster called the Basilica that required 60 oxen to transport. When the chain blocked his navy, he ordered his sailors to drag 70 ships overland on greased logs across a mile of hilly terrain, bypassing the barrier entirely. On May 29, after 53 days of bombardment, Ottoman forces poured through a breach. The last Byzantine emperor, Constantine XI, died fighting at the walls. Mehmed entered the Hagia Sophia, ordered it converted to a mosque, and renamed the city Istanbul. The 1,123-year-old Byzantine Empire was erased in a single day.',
    facts: [
      'Mehmed\'s giant cannon, the Basilica, could fire 600-pound stone balls over a mile but took three hours to reload between shots.',
      'Mehmed spoke seven languages fluently, including Greek and Latin, and kept a copy of Homer\'s Iliad by his bedside.',
      'The conquest triggered an exodus of Greek scholars to Italy, carrying ancient manuscripts that helped fuel the Italian Renaissance.',
    ],
    source:
      'Crowley, R. (2005). 1453: The Holy War for Constantinople and the Clash of Islam and the West. Hyperion.',
    image: 'https://commons.wikimedia.org/wiki/File:Gentile_Bellini_003.jpg',
    imageAlt: 'Portrait of Mehmed the Conqueror by Gentile Bellini, showing the young sultan in profile',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: 'c. 1494–1512 CE',
    title: 'Michelangelo: Sculpting God from Marble and Ceiling',
    brief:
      'He carved David from a block everyone said was ruined, then painted a ceiling that redefined art — while complaining the whole time.',
    detail:
      'Michelangelo Buonarroti was the most reluctant genius in the history of art. When Pope Julius II ordered him to paint the Sistine Chapel ceiling in 1508, Michelangelo protested that he was a sculptor, not a painter, and suspected the commission was a plot by rivals to humiliate him. He then spent four years on scaffolding, painting 343 figures across 5,800 square feet, lying on his back until paint dripped into his eyes and his neck permanently curved upward. The result — the Creation of Adam, the Last Judgment, nine scenes from Genesis — remains the supreme achievement of Western figurative art. Earlier, in 1504, he had carved the David from a 17-foot marble block that two previous sculptors had abandoned as defective. The block had a flaw running through it; Michelangelo positioned David\'s pose to work around the defect. He was 29 years old. He would live to 88, working until six days before his death, leaving behind a body of work that has never been surpassed.',
    facts: [
      'Michelangelo painted the Sistine Chapel ceiling standing up with his arms above his head, not lying on his back — the popular image comes from a misreading of his own poem about the suffering.',
      'The marble block for David had been abandoned for 25 years because of a hole drilled by a previous sculptor — Michelangelo designed the pose to hide the defect.',
      'Michelangelo was so secretive he burned most of his preparatory drawings before his death, not wanting anyone to see his working process.',
    ],
    source:
      'King, R. (2003). Michelangelo and the Pope\'s Ceiling. Walker & Company.',
    image: 'https://commons.wikimedia.org/wiki/File:Creaci%C3%B3n_de_Ad%C3%A1n.jpg',
    imageAlt: 'The Creation of Adam by Michelangelo, a fresco on the Sistine Chapel ceiling showing God reaching toward Adam',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '1519–1521 CE',
    title: 'The Fall of Tenochtitlan: An Empire Destroyed by Disease and Betrayal',
    brief:
      'Hernan Cortes didn\'t conquer the Aztecs — smallpox did, with 200,000 indigenous allies providing the muscle.',
    detail:
      'When Hernan Cortes and 500 Spanish soldiers marched into the Aztec capital Tenochtitlan in November 1519, they entered a city of 200,000 people — larger than any city in Spain. Built on an island in Lake Texcoco with causeways, aqueducts, and floating gardens, Tenochtitlan was an engineering marvel. The Spanish were vastly outnumbered, but Cortes exploited Aztec political fractures brilliantly, recruiting 200,000 indigenous warriors from peoples the Aztecs had subjugated and terrorized. When the Aztec emperor Moctezuma II was killed — possibly by his own people for cooperating with the Spanish — the Aztecs drove Cortes from the city in the "Noche Triste." But the Spanish had unwittingly deployed a weapon more devastating than any cannon: smallpox. The epidemic killed an estimated 40% of the Aztec population, including the new emperor Cuitlahuac. When Cortes returned with reinforcements, he besieged a city already dying. Tenochtitlan fell on August 13, 1521. Mexico City was built on its ruins.',
    facts: [
      'The smallpox epidemic of 1520 killed an estimated 5-8 million people in central Mexico — roughly 40% of the indigenous population — before Cortes even returned to siege Tenochtitlan.',
      'Tenochtitlan\'s population of 200,000 made it one of the five largest cities in the world in 1519 — larger than London, Paris, or Seville.',
      'Cortes\'s indigenous allies, particularly the Tlaxcalans, provided the vast majority of fighting forces — the conquest was largely indigenous peoples overthrowing Aztec domination.',
    ],
    source:
      'Restall, M. (2003). Seven Myths of the Spanish Conquest. Oxford University Press.',
    image: 'https://commons.wikimedia.org/wiki/File:Conquista-de-M%C3%A9xico-por-Cort%C3%A9s-Tenochtitlan-Painting.png',
    imageAlt: 'Historical painting depicting the Spanish conquest of Tenochtitlan',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '1532 CE',
    title: 'Pizarro\'s Trap: How 168 Men Captured an Empire',
    brief:
      'Francisco Pizarro lured the Inca emperor to a meeting and ambushed him — the most audacious kidnapping in history.',
    detail:
      'On November 16, 1532, Spanish conquistador Francisco Pizarro and 168 soldiers faced Atahualpa, emperor of the Inca Empire, which stretched 2,500 miles along the Andes and governed 12 million people. At the town of Cajamarca, Pizarro set a trap. When Atahualpa arrived with an unarmed retinue of thousands, a Spanish friar offered him a Bible. Atahualpa, who had never seen a book, held it to his ear, heard nothing, and threw it to the ground. At a signal, Spanish cavalry and cannon erupted from hidden positions. In two hours, an estimated 2,000 unarmed Inca were killed; not a single Spaniard died. Atahualpa was captured and offered to fill a room with gold and two rooms with silver for his release. The Inca delivered — an estimated 13,000 pounds of gold and 26,000 pounds of silver. Pizarro took the ransom, then executed Atahualpa anyway. Within a decade, the largest empire in pre-Columbian America was dismantled.',
    facts: [
      'Atahualpa\'s ransom filled a room 22 feet long, 17 feet wide, and 8 feet high with gold — worth roughly $8 billion in modern currency.',
      'The Inca Empire had no writing system, iron tools, or wheeled vehicles, yet administered 12 million people across 2,500 miles using knotted strings called quipu.',
      'A civil war between Atahualpa and his half-brother Huascar had just ended, leaving the empire weakened — Pizarro\'s timing was catastrophically fortunate.',
    ],
    source:
      'Hemming, J. (1970). The Conquest of the Incas. Harcourt Brace Jovanovich.',
    image: 'https://commons.wikimedia.org/wiki/File:Inca-Spanish_confrontation.jpg',
    imageAlt: 'Historical illustration of the confrontation between Spanish conquistadors and the Inca emperor Atahualpa',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '1520–1566 CE',
    title: 'Suleiman the Magnificent: The Ottoman Golden Age',
    brief:
      'Under one sultan, the Ottoman Empire became the world\'s most powerful state — and its most cultured.',
    detail:
      'Suleiman I ruled the Ottoman Empire for 46 years, the longest reign in Ottoman history, and under his leadership the empire reached its zenith. His domains stretched from Hungary to Yemen, from Algeria to Iraq, encompassing 25 million people and controlling the crossroads of three continents. Europeans called him "the Magnificent"; his own subjects called him "Kanuni" — the Lawgiver. Suleiman personally oversaw a comprehensive legal reform that codified criminal law, land tenure, and taxation, creating a system so effective it governed the empire for centuries after his death. His court architect Mimar Sinan designed over 300 structures, including the Suleymaniye Mosque, which rivaled the Hagia Sophia. Suleiman was also a gifted poet who wrote under the pen name "Muhibbi" (Lover) — his love poems to his wife Hurrem Sultan remain celebrated in Turkish literature. He died in 1566 during a military campaign in Hungary, still leading from the front at age 71.',
    facts: [
      'Suleiman\'s legal code was so comprehensive and fair that it remained the basis of Ottoman law for over 300 years after his death.',
      'His chief architect Mimar Sinan designed 374 buildings, including 92 mosques — more structures than most nations build in a century.',
      'Suleiman\'s wife Hurrem Sultan (Roxelana) was a former Ukrainian slave who became the most powerful woman in Ottoman history, fundamentally changing the sultan\'s harem from concubinage to legal marriage.',
    ],
    source:
      'Imber, C. (2002). The Ottoman Empire, 1300-1650: The Structure of Power. Palgrave Macmillan.',
    image: 'https://commons.wikimedia.org/wiki/File:Suleiman_the_Magnificent_of_the_Ottoman_Empire.jpg',
    imageAlt: 'Portrait of Suleiman the Magnificent wearing his distinctive jeweled turban',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '1526 CE',
    title: 'Babur\'s Gamble: A Prince Builds the Mughal Empire',
    brief:
      'A descendant of Genghis Khan and Tamerlane defeated an army ten times his size — with cannons nobody had seen before.',
    detail:
      'Zahir ud-din Muhammad Babur was a prince without a kingdom — a descendant of both Genghis Khan and Tamerlane who had spent decades trying and failing to reclaim his ancestral lands in Central Asia. In 1526, at age 43, he turned south toward India with a force of just 12,000 men and gambled everything at the Battle of Panipat. Sultan Ibrahim Lodi of Delhi commanded roughly 100,000 troops and 1,000 war elephants. Babur had something Lodi had never encountered: field artillery. Using matchlock guns and cannons arranged behind a barrier of carts, Babur\'s gunners decimated the charging elephants and cavalry. Ibrahim Lodi died on the field, and Babur claimed Delhi. He founded the Mughal dynasty that would rule most of the Indian subcontinent for over three centuries, producing architectural marvels like the Taj Mahal, creating one of the wealthiest empires in world history, and governing a quarter of the world\'s population at its peak.',
    facts: [
      'Babur\'s autobiography, the Baburnama, is one of the greatest memoirs ever written — it records his battles, opinions on fruit, and frank discussion of his bisexuality.',
      'The Mughal Empire at its peak under Aurangzeb in 1700 had a GDP representing roughly 25% of the world economy — larger than all of Europe combined.',
      'Babur so disliked the Indian heat that he spent much of his reign building elaborate gardens modeled on Central Asian landscapes.',
    ],
    source:
      'Dale, S. F. (2004). The Garden of the Eight Paradises: Babur and the Culture of Empire in Central Asia, Afghanistan and India. Brill.',
    image: 'https://commons.wikimedia.org/wiki/File:Babur_crossing_the_river_Son.jpg',
    imageAlt: 'Mughal miniature painting showing Emperor Babur crossing a river with his army',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: 'c. 1556 CE',
    title: 'Akbar the Great: The Emperor Who Tried to Invent Tolerance',
    brief:
      'A dyslexic warrior-king who couldn\'t read built India\'s most inclusive empire and invented interfaith dialogue.',
    detail:
      'Akbar became Mughal emperor at age 13 after his father died falling down library stairs. Despite being illiterate — likely due to dyslexia — he became the greatest ruler in Indian history. Akbar abolished the jizya tax on non-Muslims, married Hindu princesses as equals rather than subordinates, appointed Hindus to the highest government positions, and established the "House of Worship" (Ibadat Khana) where scholars from every religion — Muslim, Hindu, Jain, Zoroastrian, Christian, and Jewish — debated theology in the emperor\'s presence. Fascinated by what he heard, Akbar attempted to create a new syncretic religion called Din-i-Ilahi (Religion of God) that drew from all traditions. It attracted few followers and died with him, but his policy of sulh-i-kul (universal peace) created a framework for governing India\'s staggering diversity that lasted generations. His empire covered most of the subcontinent and commanded roughly a quarter of global GDP.',
    facts: [
      'Akbar was almost certainly dyslexic — he never learned to read despite having scholars read to him daily, yet he could quote lengthy passages from memory after hearing them once.',
      'His revenue minister Todar Mal created a land taxation system so sophisticated that the British used it as the foundation for their own revenue system 200 years later.',
      'Akbar\'s "House of Worship" debates included Jesuit priests from Portugal, marking one of the earliest sustained interfaith dialogues in world history.',
    ],
    source:
      'Streusand, D. E. (1989). The Formation of the Mughal Empire. Oxford University Press.',
    image: 'https://commons.wikimedia.org/wiki/File:Akbar_Shah_I.jpg',
    imageAlt: 'Mughal miniature portrait of Emperor Akbar the Great',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '1588 CE',
    title: 'The Spanish Armada: When Weather Beat an Empire',
    brief:
      'Spain sent 130 ships to crush England. The English sent fire ships, and God apparently sent a hurricane.',
    detail:
      'In 1588, King Philip II of Spain assembled the largest naval invasion force Europe had ever seen — 130 ships carrying 30,000 men — to overthrow Protestant Queen Elizabeth I and return England to Catholicism. The "Invincible Armada" was met in the English Channel by a smaller, faster English fleet commanded by Lord Howard of Effingham, with Sir Francis Drake as vice-admiral. The English used a revolutionary tactic: at midnight off Calais, they sent eight fire ships — vessels packed with gunpowder and set ablaze — into the anchored Spanish fleet. Panicked captains cut their anchor cables and scattered. The Battle of Gravelines followed, with English guns inflicting heavy damage. But the Armada\'s real destroyer was the weather. Forced to sail north around Scotland and Ireland to return home, the fleet encountered storms that wrecked dozens of ships on rocky coasts. Of the 130 ships that sailed, only 67 returned to Spain. The defeat shifted the balance of naval power forever and ensured the survival of Protestant England.',
    facts: [
      'Only 67 of the 130 Armada ships returned to Spain — more were lost to storms on the return voyage than to English gunfire during the battle.',
      'Drake was allegedly playing bowls when told the Armada had been sighted and reportedly said he had time to finish his game — the story is likely apocryphal but perfectly captures Elizabethan bravado.',
      'Spain\'s Armada carried enough supplies for a six-month campaign, including 11 million pounds of ship\'s biscuit and 14,000 barrels of wine.',
    ],
    source:
      'Hanson, N. (2003). The Confident Hope of a Miracle: The True Story of the Spanish Armada. Alfred A. Knopf.',
    image: 'https://commons.wikimedia.org/wiki/File:Hendrik_Frans_Schaefels_-_The_Defeat_of_the_Spanish_Armada,_1588.jpg',
    imageAlt: 'Painting depicting the defeat of the Spanish Armada in 1588 by Hendrik Frans Schaefels',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '1600–1603 CE',
    title: 'Tokugawa Japan: The Shogun Who Chose Isolation',
    brief:
      'After a century of civil war, Tokugawa Ieyasu unified Japan — then sealed it from the outside world for 250 years.',
    detail:
      'The Battle of Sekigahara on October 21, 1600, was the largest samurai battle in history — roughly 160,000 warriors clashed in a single day. The victor, Tokugawa Ieyasu, became shogun in 1603 and established a dynasty that would rule Japan for over 250 years. The Tokugawa achievement was extraordinary: they ended a century of devastating civil war (the Sengoku period) and imposed a peace so complete that the samurai warrior class gradually became bureaucrats. To prevent future threats, the Tokugawa imposed sakoku — "closed country" — restricting virtually all foreign contact. Japanese citizens were forbidden to leave; foreigners were forbidden to enter, on pain of death. Only a tiny Dutch trading post on the artificial island of Dejima in Nagasaki harbor maintained Japan\'s thread of connection to the outside world. The isolation preserved Japanese culture but also froze technological development, leaving Japan dramatically behind when American warships arrived in 1853.',
    facts: [
      'The Battle of Sekigahara in 1600 involved 160,000 samurai and was decided by betrayal — several lords switched sides during the battle itself.',
      'Under sakoku, any Japanese person who left the country and returned was executed — the policy was so strict that shipwrecked sailors were killed upon returning home.',
      'The Tokugawa peace lasted so long that samurai swords became decorative status symbols, and many samurai had never seen actual combat.',
    ],
    source:
      'Totman, C. (1993). Early Modern Japan. University of California Press.',
    image: 'https://commons.wikimedia.org/wiki/File:Tokugawa_Ieyasu2.JPG',
    imageAlt: 'Portrait painting of Tokugawa Ieyasu, founder of the Tokugawa shogunate',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '1618–1648 CE',
    title: 'The Thirty Years\' War: Europe\'s Suicide Attempt',
    brief:
      'A war about religion killed a third of Germany\'s population and taught Europe that tolerance was cheaper than extinction.',
    detail:
      'The Thirty Years\' War began as a religious conflict between Catholic and Protestant states in the Holy Roman Empire and escalated into the most destructive European war before the 20th century. It started dramatically in 1618 when Protestant nobles in Prague threw two Catholic imperial governors out of a window — the "Defenestration of Prague." What followed was three decades of atrocity. Armies — often unpaid mercenaries — ravaged the countryside, and the civilian population bore the worst of it. Some regions of Germany lost 50-60% of their population. The city of Magdeburg was sacked in 1631 with an estimated 20,000 civilians massacred in a single day. By the time exhaustion brought peace in 1648, the Holy Roman Empire was a shattered patchwork of over 300 autonomous territories. The Peace of Westphalia that ended the war established revolutionary principles: state sovereignty, non-interference in domestic affairs, and the right of rulers to determine their states\' religion. Modern international relations effectively begins here.',
    facts: [
      'The Defenestration of Prague that started the war involved throwing Catholic officials from a 70-foot window — they survived by landing in a pile of manure, which Catholics claimed was divine intervention.',
      'Germany\'s population dropped from roughly 21 million to 13 million during the war — proportionally worse than either World War.',
      'The Peace of Westphalia created the modern concept of national sovereignty — the idea that states are equal and should not interfere in each other\'s internal affairs.',
    ],
    source:
      'Wilson, P. H. (2009). The Thirty Years War: Europe\'s Tragedy. Harvard University Press.',
    image: 'https://commons.wikimedia.org/wiki/File:The_Hanging_by_Jacques_Callot.jpg',
    imageAlt: 'Etching "The Hanging" by Jacques Callot from Les Grandes Miseres de la guerre, depicting the horrors of the Thirty Years War',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '1642–1651 CE',
    title: 'The English Civil War: Parliament vs. King',
    brief:
      'The English cut off their king\'s head, tried a republic, hated it, and invited another king — but with rules this time.',
    detail:
      'The English Civil War was the most dramatic confrontation between royal absolutism and parliamentary governance in European history. When King Charles I tried to arrest five members of Parliament in January 1642, he triggered a war between Royalist "Cavaliers" and Parliamentary "Roundheads" that would kill roughly 200,000 people — a higher percentage of the English population than World War I. Oliver Cromwell, a minor country gentleman turned military genius, built the New Model Army, a professional force based on merit rather than aristocratic rank, and defeated the Royalists decisively. Charles I was tried for treason — an unprecedented act of regicide — and beheaded on January 30, 1649, before a stunned crowd at Whitehall. Cromwell ruled as Lord Protector until his death in 1658. The republic collapsed quickly after; the monarchy was restored in 1660. But the principle was established: kings ruled with Parliament\'s consent. The Glorious Revolution of 1688 cemented this, producing a constitutional monarchy that became the model for democratic government worldwide.',
    facts: [
      'The execution of Charles I was so shocking that many spectators reportedly groaned and fainted — even Cromwell\'s hand allegedly trembled as he signed the death warrant.',
      'Roughly 200,000 people died in the English Civil Wars — proportionally, about 4% of the English population, a higher rate than Britain suffered in World War I.',
      'After the monarchy was restored, Cromwell\'s body was exhumed, "executed" by hanging, and his head displayed on a pole outside Westminster Hall for over 20 years.',
    ],
    source:
      'Purkiss, D. (2006). The English Civil War: Papists, Gentlewomen, Soldiers, and Witchfinders in the Birth of Modern Britain. Basic Books.',
    image: 'https://commons.wikimedia.org/wiki/File:Cromwell_at_Dunbar_Andrew_Carrick_Gow.jpg',
    imageAlt: 'Painting of Oliver Cromwell at the Battle of Dunbar by Andrew Carrick Gow',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: 'c. 1596–1650 CE',
    title: 'Descartes: I Think, Therefore the Modern World Begins',
    brief:
      'A French soldier-philosopher stayed in bed until noon and invented modern philosophy from under the covers.',
    detail:
      'Rene Descartes was a peculiar revolutionary. A former soldier who fought in the Thirty Years\' War, he settled in the Netherlands for its intellectual freedom and developed the habit of lying in bed thinking until noon — a practice he credited for his philosophical breakthroughs. In his Meditations on First Philosophy (1641) and Discourse on the Method (1637), Descartes attempted to doubt everything — the existence of the physical world, the reliability of his senses, even mathematics. The one thing he could not doubt was the act of doubting itself: "Cogito, ergo sum" — I think, therefore I am. From this single certainty, he rebuilt philosophy from the ground up, establishing the framework for rationalist thought that would dominate European intellectual life for centuries. He also invented analytic geometry (the x-y coordinate system), contributed to optics and physics, and proposed that animals were essentially machines — a view that horrified his contemporaries. He died of pneumonia in Stockholm, where Queen Christina had insisted he give her philosophy lessons at 5 a.m.',
    facts: [
      'Descartes died because Queen Christina of Sweden demanded philosophy tutoring at 5 a.m. — forced to abandon his lifelong habit of sleeping until noon, he caught pneumonia and died within months.',
      'The Cartesian coordinate system (x-y axes) that every student uses in math class was supposedly inspired by Descartes watching a fly on his ceiling and wondering how to describe its position.',
      'Descartes kept a mechanical doll resembling his dead daughter Francine — when discovered on a ship, the captain reportedly threw it overboard in superstitious horror.',
    ],
    source:
      'Grayling, A. C. (2005). Descartes: The Life and Times of a Genius. Walker & Company.',
    image: 'https://commons.wikimedia.org/wiki/File:Frans_Hals_-_Portret_van_Ren%C3%A9_Descartes.jpg',
    imageAlt: 'Portrait of Rene Descartes by Frans Hals, showing the philosopher in dark clothing with a white collar',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '1632–1653 CE',
    title: 'The Taj Mahal: Love Carved in White Marble',
    brief:
      'A grieving emperor built the most beautiful building on Earth as a tomb for his wife — then may have been imprisoned within sight of it.',
    detail:
      'When Mughal empress Mumtaz Mahal died in childbirth in 1631 — delivering her fourteenth child — Emperor Shah Jahan was reportedly inconsolable, his hair turning white overnight. He channeled his grief into architecture. Over the next 22 years, 20,000 workers and 1,000 elephants constructed the Taj Mahal, a mausoleum of white Makrana marble inlaid with 28 types of precious and semi-precious stones from across Asia: turquoise from Tibet, lapis lazuli from Afghanistan, sapphires from Sri Lanka. The building\'s proportions are mathematically perfect — its dome, minarets, and reflecting pool create an illusion of weightlessness that has captivated visitors for four centuries. The calligraphy inscriptions increase in size as they rise, so they appear uniform from ground level — a subtle optical correction. Legend holds that Shah Jahan planned an identical black marble tomb for himself across the river, but his son Aurangzeb deposed and imprisoned him before he could build it. Shah Jahan spent his final years gazing at the Taj Mahal from a window in Agra Fort.',
    facts: [
      'The Taj Mahal\'s white marble was transported 200 miles from Rajasthan by a team of 1,000 elephants, and 28 types of gemstones were sourced from across Asia.',
      'The four minarets are slightly tilted outward so that if an earthquake toppled them, they would fall away from the main tomb rather than onto it.',
      'Shah Jahan was imprisoned by his own son Aurangzeb and spent his last eight years as a prisoner, reportedly with a view of the Taj Mahal from his cell window.',
    ],
    source:
      'Koch, E. (2006). The Complete Taj Mahal and the Riverfront Gardens of Agra. Thames & Hudson.',
    image: 'https://commons.wikimedia.org/wiki/File:Taj_Mahal_Front.JPG',
    imageAlt: 'Front view of the Taj Mahal in Agra, India, with its reflecting pool and symmetrical gardens',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '1637 CE',
    title: 'Tulip Mania: History\'s First Financial Bubble',
    brief:
      'The Dutch went so crazy for tulip bulbs that a single flower cost more than a house — then the market collapsed overnight.',
    detail:
      'In the winter of 1637, the Dutch Republic experienced history\'s first recorded speculative bubble. Tulips, introduced from the Ottoman Empire in the 1590s, had become status symbols among the Dutch elite. Rare varieties with multicolored "broken" patterns (actually caused by a virus) commanded astronomical prices. At the peak of the mania, a single Semper Augustus bulb sold for 10,000 guilders — more than the value of a grand house on Amsterdam\'s most fashionable canal. Futures contracts allowed speculators to trade bulbs they didn\'t own for delivery months ahead. When buyers began defaulting in February 1637, prices collapsed within days. Some investors lost fortunes; others had never actually exchanged money, only promises. The tulip crash has become the enduring metaphor for financial speculation, though modern historians debate its severity — recent scholarship suggests the impact was more limited than legend claims, affecting mostly small-time speculators rather than the broader economy. Regardless, tulip mania remains history\'s most poetic warning about the gap between value and price.',
    facts: [
      'The most expensive tulip ever sold during the mania, a Semper Augustus, went for 10,000 guilders — equivalent to the price of a luxury Amsterdam canal house.',
      'The spectacular color patterns that made "broken" tulips so valuable were actually caused by a tulip-breaking virus transmitted by aphids.',
      'Recent scholarship by Anne Goldgar suggests the traditional narrative exaggerates the crash — fewer than 40 people can be documented as losing significant sums.',
    ],
    source:
      'Goldgar, A. (2007). Tulipmania: Money, Honor, and Knowledge in the Dutch Golden Age. University of Chicago Press.',
    image: 'https://commons.wikimedia.org/wiki/File:Semper_Augustus_Tulip_17th_century.jpg',
    imageAlt: 'Watercolor of the Semper Augustus tulip, the most expensive flower during the Dutch tulip mania',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '1642–1727 CE',
    title: 'The Dutch Golden Age: How a Swamp Became a Superpower',
    brief:
      'A tiny nation of merchants, painters, and heretics became the richest country per capita on Earth.',
    detail:
      'In the 17th century, the Dutch Republic — a small, swampy nation of barely two million people — became the world\'s dominant economic power. The Dutch East India Company (VOC), founded in 1602, was history\'s first publicly traded corporation and at its peak was worth roughly $7.9 trillion in modern currency — more than Apple, Microsoft, and Amazon combined. Dutch merchants controlled the global spice trade, dominated shipping lanes, and established colonies from Manhattan to Jakarta. But the Golden Age was more than money. Rembrandt, Vermeer, and Frans Hals created a revolution in painting. Dutch tolerance attracted persecuted thinkers from across Europe — Descartes, Spinoza, and John Locke all found refuge there. Amsterdam\'s publishing houses printed books banned elsewhere, making the Netherlands the information superhighway of early modern Europe. The microscope, the telescope, the stock exchange, the central bank — Dutch innovations remade how humanity sees, trades, and finances. All from a country smaller than Maryland.',
    facts: [
      'The Dutch East India Company (VOC) at its peak had a market capitalization equivalent to roughly $7.9 trillion — making it the most valuable company in recorded history.',
      'Vermeer\'s entire surviving output is just 34 paintings — yet he is considered one of the greatest painters who ever lived, with individual works now valued at hundreds of millions.',
      'The Netherlands invented the stock exchange (Amsterdam, 1602), the central bank (Bank of Amsterdam, 1609), and the publicly traded corporation — three pillars of modern capitalism.',
    ],
    source:
      'Israel, J. (1995). The Dutch Republic: Its Rise, Greatness, and Fall, 1477-1806. Clarendon Press.',
    image: 'https://commons.wikimedia.org/wiki/File:The_Nightwatch_by_Rembrandt_-_Rijksmuseum.jpg',
    imageAlt: 'The Night Watch by Rembrandt van Rijn, the iconic painting of the Dutch Golden Age',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '1598–1629 CE',
    title: 'Safavid Persia: The Empire That Made Iran Shia',
    brief:
      'Shah Abbas the Great transformed Persia into a cultural powerhouse and made Shia Islam the state religion — a decision that shapes the Middle East to this day.',
    detail:
      'When Shah Abbas I came to power in 1588, the Safavid Empire was crumbling under Ottoman and Uzbek attacks. By the time he died in 1629, Persia was a major world power with one of the most beautiful capitals on Earth. Abbas moved his capital to Isfahan, which he transformed into a showcase of Islamic architecture — the Imam Mosque, Ali Qapu Palace, and the vast Naqsh-e Jahan Square (half a kilometer long) made Isfahan a city that awed European visitors, who called it "half the world." Abbas was also a ruthless modernizer who reorganized the military, established diplomatic relations with European powers against the Ottomans, and promoted trade. But his most consequential act had occurred decades before his reign. The Safavid dynasty had forcibly converted Iran from Sunni to Shia Islam beginning in 1501, creating the sectarian divide that defines Middle Eastern geopolitics to this day. Under Abbas, this Shia identity was consolidated and became inseparable from Persian national identity.',
    facts: [
      'The Safavid conversion of Iran from Sunni to Shia Islam in the 1500s created the sectarian fault line that still divides the Muslim world today.',
      'Isfahan\'s Naqsh-e Jahan Square is one of the largest public squares in the world at 89,600 square meters — second only to Tiananmen Square in Beijing.',
      'Shah Abbas was so paranoid about succession that he blinded or killed most of his own sons, leaving the empire weakened after his death.',
    ],
    source:
      'Matthee, R. (2012). Persia in Crisis: Safavid Decline and the Fall of Isfahan. I.B. Tauris.',
    image: 'https://commons.wikimedia.org/wiki/File:Shah_Abbas_I.jpg',
    imageAlt: 'Miniature portrait of Shah Abbas I of Persia from the Safavid period',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '1498 CE',
    title: 'Vasco da Gama: The Voyage That Built an Empire',
    brief:
      'A Portuguese navigator found the sea route to India — and unleashed centuries of European colonialism on Asia.',
    detail:
      'On May 20, 1498, Vasco da Gama\'s fleet reached Calicut on India\'s Malabar Coast, completing a journey of over 24,000 kilometers from Lisbon around the southern tip of Africa. It was the longest ocean voyage in history to that point and it shattered the Arab monopoly on the spice trade that had enriched Middle Eastern merchants for centuries. The spice trade was no luxury market — pepper, cloves, cinnamon, and nutmeg were worth more by weight than gold in European markets. Da Gama\'s voyage meant Europeans could bypass Arab middlemen entirely. The Calicut ruler was distinctly unimpressed by the gifts da Gama brought — cloth and trinkets that were laughable compared to the silks and jewels of Indian commerce. But what the Portuguese lacked in trade goods, they made up for with cannon. Within a decade, Portuguese warships had established fortified trading posts from Mozambique to Macau, creating the first global maritime empire and beginning four centuries of European dominance in Asian trade.',
    facts: [
      'Da Gama lost two of his four ships and over half his crew to scurvy on the voyage — the disease killed more sailors than all naval battles combined during the Age of Exploration.',
      'The price markup on spices was staggering: pepper that cost 1-2 ducats per quintal in India sold for 20-30 ducats in Lisbon — a 1,500% profit margin.',
      'Da Gama\'s second voyage in 1502 was far less diplomatic — he bombarded Calicut and burned a ship full of Muslim pilgrims, including women and children.',
    ],
    source:
      'Subrahmanyam, S. (1997). The Career and Legend of Vasco da Gama. Cambridge University Press.',
    image: 'https://commons.wikimedia.org/wiki/File:Vasco_da_Gama_(without_samples).png',
    imageAlt: 'Portrait of Vasco da Gama, the Portuguese navigator who found the sea route to India',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '1648 CE',
    title: 'The Peace of Westphalia: Inventing International Relations',
    brief:
      'Exhausted diplomats in two German cities accidentally created the modern state system — and the idea that nations are sovereign.',
    detail:
      'The Peace of Westphalia was not a single treaty but a pair of agreements signed in Munster and Osnabruck in October 1648, ending both the Thirty Years\' War and the Eighty Years\' War of Dutch independence from Spain. The negotiations took five years and involved 109 delegations — the largest diplomatic congress in European history to that point. The resulting treaties established principles so fundamental that international relations scholars still call the current world order the "Westphalian system." States were declared sovereign within their borders; no external power could intervene in domestic affairs; rulers had the right to determine their states\' official religion. The Holy Roman Empire was effectively shattered into over 300 autonomous territories. The Pope denounced the treaties as "null, void, invalid, iniquitous, unjust, damnable, reprobate, inane, empty of meaning and effect for all time." The diplomats ignored him. For the first time, secular political arrangements trumped religious authority in European affairs.',
    facts: [
      'Pope Innocent X issued a papal bull condemning the Peace of Westphalia as "null, void, invalid" — it was the last time a pope\'s opinion on international politics mattered.',
      'The negotiations lasted five years partly because the French and Spanish ambassadors refused to be in the same city, requiring separate treaty venues 30 miles apart.',
      'The concept of "Westphalian sovereignty" — that states are equal and shouldn\'t interfere in each other\'s affairs — remains the foundation of international law today.',
    ],
    source:
      'Croxton, D. (2013). Westphalia: The Last Christian Peace. Palgrave Macmillan.',
    image: 'https://commons.wikimedia.org/wiki/File:Westfaelischer_Friede_in_Muenster_(Gerard_Terborch_1648).jpg',
    imageAlt: 'Gerard ter Borch\'s painting of the ratification of the Treaty of Munster in 1648',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '1661–1715 CE',
    title: 'Versailles: The Palace That Bankrupted France',
    brief:
      'Louis XIV built the most extravagant palace in history to keep his nobles so busy with etiquette they forgot to rebel.',
    detail:
      'Louis XIV transformed his father\'s hunting lodge at Versailles into the largest and most opulent palace in European history — a building with 700 rooms, 2,153 windows, 67 staircases, and gardens stretching over 800 hectares. The Hall of Mirrors alone contained 357 mirrors, each a technological marvel in an era when large mirrors were more expensive per square foot than gold. But Versailles was more than architectural vanity — it was a political machine. Louis forced France\'s powerful nobles to spend months at court, where elaborate rituals consumed their days. Who held the king\'s shirt in the morning? Who stood closest at dinner? These questions of etiquette kept aristocrats so busy competing for the king\'s favor that they had no time to plot rebellion. The Sun King ruled for 72 years — the longest reign of any European monarch — and turned France into the continent\'s dominant power. But Versailles\' astronomical cost, combined with Louis\'s endless wars, left France financially crippled. The bill would come due in 1789.',
    facts: [
      'The Hall of Mirrors\' 357 mirrors were a deliberate power move — Venice held a monopoly on mirror-making, and Louis lured Venetian craftsmen to France, prompting Venice to send assassins after them.',
      'Louis XIV\'s daily routine was a public spectacle — courtiers competed for the honor of handing him his shirt, a ritual called the "levee" that could involve over 100 people.',
      'Versailles had no modern plumbing for most of its early history — the smell was so bad that courtiers used heavy perfume to mask the stench.',
    ],
    source:
      'Spawforth, T. (2008). Versailles: A Biography of a Palace. St. Martin\'s Press.',
    image: 'https://commons.wikimedia.org/wiki/File:Chateau_de_Versailles_1668_Pierre_Patel.jpg',
    imageAlt: 'Pierre Patel\'s 1668 painting of the Palace of Versailles showing the vast gardens and facade',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: 'c. 1450–1750 CE',
    title: 'The Witch Trials: When Fear Burned',
    brief:
      'Europe and America executed 40,000-60,000 people for witchcraft — most of them women, most of them poor.',
    detail:
      'Between the 15th and 18th centuries, a wave of witch persecution swept through Europe and colonial America, resulting in the execution of an estimated 40,000 to 60,000 people. The witch trials were not a medieval phenomenon — they peaked during the Renaissance and Reformation, an era of scientific revolution and religious upheaval. The typical accused witch was a woman, elderly, poor, and socially marginal. Witch panics were amplified by the Malleus Maleficarum (1487), a misogynistic manual that provided theological justification for persecution and detailed methods for extracting confessions through torture. Germany executed the most — roughly 26,000 — while the famous Salem trials of 1692 killed only 20 people. The witch hunts weren\'t random hysteria; they followed patterns: economic stress, religious conflict, plague outbreaks, and crop failures all correlated with intensified persecution. Communities under pressure externalized their fears onto the most vulnerable members. The trials declined in the 18th century as Enlightenment thinkers challenged the intellectual framework that made witchcraft believable.',
    facts: [
      'The Salem witch trials of 1692 are famous but tiny — Salem executed 20 people, while the German city of Wurzburg alone burned 900 suspected witches between 1626 and 1631.',
      'The Malleus Maleficarum (1487) was the second-bestselling book in Europe for 200 years after the Bible — it essentially created the template for witch persecution.',
      'Iceland was the only European country where the majority of accused witches were men — roughly 90% of those executed for witchcraft in Iceland were male.',
    ],
    source:
      'Levack, B. P. (2006). The Witch-Hunt in Early Modern Europe (Third Edition). Pearson Longman.',
    image: 'https://commons.wikimedia.org/wiki/File:Hexenverbrennung.jpg',
    imageAlt: 'Historical woodcut depicting a witch burning in early modern Europe',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '1689 CE',
    title: 'John Locke: The Philosopher Who Invented Liberalism',
    brief:
      'A doctor-philosopher argued that humans have natural rights, governments need consent, and kings can be overthrown. The world hasn\'t been the same since.',
    detail:
      'John Locke\'s Two Treatises of Government, published in 1689 in the wake of England\'s Glorious Revolution, laid the intellectual foundation for modern liberal democracy. Locke argued that humans in a "state of nature" possess natural rights to life, liberty, and property; that governments exist only to protect these rights; and that when governments fail in this duty, citizens have the right to overthrow them. These ideas were revolutionary in an age of divine-right monarchy. Thomas Jefferson drew directly on Locke when writing the Declaration of Independence — changing "life, liberty, and property" to "life, liberty, and the pursuit of happiness." Locke also championed religious tolerance (though not for Catholics or atheists — he was a man of his time), argued for the separation of church and state, and proposed that the human mind begins as a "blank slate" (tabula rasa) shaped entirely by experience. His ideas became the philosophical DNA of the Enlightenment and the blueprint for constitutional government.',
    facts: [
      'Jefferson\'s Declaration of Independence borrows directly from Locke — changing his trinity of natural rights from "life, liberty, and property" to "life, liberty, and the pursuit of happiness."',
      'Locke published the Two Treatises anonymously and never publicly acknowledged authorship during his lifetime — he feared persecution despite writing in defense of the reigning government.',
      'Locke\'s advocacy of tolerance had limits — he explicitly excluded Catholics (as agents of a foreign power) and atheists (whom he believed couldn\'t be trusted to keep oaths).',
    ],
    source:
      'Woolhouse, R. (2007). Locke: A Biography. Cambridge University Press.',
    image: 'https://commons.wikimedia.org/wiki/File:John_Locke.jpg',
    imageAlt: 'Portrait of John Locke by Sir Godfrey Kneller, showing the philosopher in scholarly dress',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '1660 CE',
    title: 'The Royal Society: When Science Got Organized',
    brief:
      'A group of curious gentlemen decided to stop arguing about nature and start measuring it — the scientific method went institutional.',
    detail:
      'On November 28, 1660, twelve men met at Gresham College in London after a lecture by Christopher Wren and decided to form a "Colledge for the Promoting of Physico-Mathematicall Experimentall Learning." The Royal Society of London, chartered by King Charles II in 1662, became the world\'s most influential scientific institution. Its motto — "Nullius in verba" (Take nobody\'s word for it) — encapsulated the revolutionary idea that knowledge should be based on experimental evidence, not authority. The Society\'s journal, Philosophical Transactions (first published 1665), became the world\'s first scientific journal and established the practice of peer review. Members included Robert Boyle, Robert Hooke, Isaac Newton, and eventually Charles Darwin, Michael Faraday, and Stephen Hawking. The Royal Society didn\'t just organize science — it professionalized it, transforming natural philosophy from a hobby of wealthy gentlemen into a systematic, collaborative enterprise that could accumulate and verify knowledge across generations.',
    facts: [
      'The Royal Society\'s Philosophical Transactions, first published in 1665, is the world\'s oldest scientific journal still in continuous publication.',
      'Robert Hooke and Isaac Newton were both members and despised each other — Newton allegedly delayed publishing his work on optics until after Hooke\'s death.',
      'The Society\'s early experiments included transfusing sheep blood into a human (the patient survived), dissecting a live dog (to observe breathing), and weighing air.',
    ],
    source:
      'Hunter, M. (2009). The Royal Society and the Origins of British Science. Continuum.',
    image: 'https://commons.wikimedia.org/wiki/File:Royal_Society_-_Crane_Court.jpg',
    imageAlt: 'Historical engraving of the Royal Society meeting house at Crane Court in London',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: 'c. 1665 CE',
    title: 'The Microscope Reveals a Hidden Universe',
    brief:
      'Robert Hooke looked through a lens and discovered that everything is made of cells — then Leeuwenhoek found creatures nobody knew existed.',
    detail:
      'In 1665, Robert Hooke published Micrographia, a book of drawings made through his compound microscope that stunned the English-speaking world. His detailed illustrations of a flea, a louse, and the texture of cork revealed a universe invisible to the naked eye. It was while examining cork that Hooke coined the word "cell" — the tiny compartments reminded him of monks\' cells in a monastery. But Hooke was outmatched by an unlikely rival. Anton van Leeuwenhoek, a Dutch fabric merchant with no scientific training, hand-ground lenses of astonishing quality and peered at everything: pond water, blood, semen, scrapings from his own teeth. In 1676, he reported seeing "animalcules" — single-celled organisms invisible to everyone else. The scientific establishment was skeptical until the Royal Society sent a delegation to verify his findings. Leeuwenhoek had discovered bacteria, protists, and spermatozoa — an entire kingdom of life that humanity had been coexisting with, unknowingly, since the beginning.',
    facts: [
      'Leeuwenhoek\'s best lenses could magnify up to 500x — better than any compound microscope of his era, and he refused to share his lens-grinding technique with anyone.',
      'Hooke\'s Micrographia was the first scientific bestseller — Samuel Pepys called it "the most ingenious book that I ever read in my life."',
      'Leeuwenhoek was the first person to observe bacteria (1676), red blood cells (1674), and spermatozoa (1677) — he made over 500 microscopes in his lifetime.',
    ],
    source:
      'Ruestow, E. G. (1996). The Microscope in the Dutch Republic: The Shaping of Discovery. Cambridge University Press.',
    image: 'https://commons.wikimedia.org/wiki/File:Micrographia_title_page.gif',
    imageAlt: 'Title page of Robert Hooke\'s Micrographia, published in 1665',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '1644–1722 CE',
    title: 'The Qing Conquest: Manchuria Takes China',
    brief:
      'A rebel opened the gates of Beijing, the Ming emperor hanged himself, and invaders from the north seized the world\'s richest empire.',
    detail:
      'The fall of the Ming dynasty and rise of the Qing is one of history\'s most dramatic regime changes. In April 1644, a rebel army led by Li Zicheng captured Beijing. The last Ming emperor, Chongzhen, climbed Coal Hill behind the Forbidden City and hanged himself from a tree, allegedly writing in his own blood that his officials had failed him. But Li Zicheng\'s triumph was short-lived. Ming general Wu Sangui, guarding the Great Wall against Manchurian invasion, made a fateful choice: rather than submit to the rebels, he opened the gates to the Manchu army. The Manchu Qing dynasty swept into Beijing, defeated the rebels, and spent the next four decades conquering the rest of China. The Qing proved remarkable rulers. Under the Kangxi Emperor (r. 1661-1722), who ruled for 61 years, the empire doubled in size, the population boomed, and China entered one of its greatest golden ages. The Kangxi Emperor personally mastered mathematics, astronomy, and cartography, and commissioned a definitive Chinese dictionary containing 47,035 characters.',
    facts: [
      'The last Ming emperor reportedly wrote his suicide note in his own blood: "I am ashamed to face my ancestors. Remove my crown and cover my face with my hair. Let the rebels tear my body apart, but harm not a single citizen."',
      'The Kangxi Emperor\'s reign of 61 years is the longest of any Chinese emperor — he ascended the throne at age seven.',
      'The Qing forced all Chinese men to adopt the Manchu hairstyle (shaved forehead, long braid) on pain of death — the slogan was "lose your hair or lose your head."',
    ],
    source:
      'Wakeman, F. (1985). The Great Enterprise: The Manchu Reconstruction of Imperial Order in Seventeenth-Century China. University of California Press.',
    image: 'https://commons.wikimedia.org/wiki/File:Portrait_of_the_Kangxi_Emperor_in_Court_Dress.jpg',
    imageAlt: 'Official court portrait of the Kangxi Emperor of the Qing dynasty',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: 'c. 1650–1700 CE',
    title: 'Coffeehouses: Where the Modern World Was Invented',
    brief:
      'A new drink from Ethiopia created gathering places where strangers debated ideas — and accidentally invented insurance, journalism, and revolution.',
    detail:
      'Coffee arrived in Europe from the Ottoman Empire in the early 1600s and immediately transformed public life. By 1700, London alone had over 500 coffeehouses. Unlike taverns, where alcohol dulled minds, coffeehouses sharpened them. For a penny — the price of a cup — any person could enter, regardless of social class, sit alongside strangers, and participate in debates about politics, science, commerce, and philosophy. Lloyd\'s of London began as Edward Lloyd\'s coffeehouse, where ship captains and merchants gathered to share maritime intelligence and eventually created the insurance industry. The London Stock Exchange started in Jonathan\'s Coffee House in Exchange Alley. Scientific discoveries were debated at the Grecian Coffee House, where fellows of the Royal Society gathered. In France, coffeehouses became hotbeds of political discussion — the French Revolution was arguably planned in Parisian cafes. The coffeehouse was the 17th century\'s version of the internet: a platform for information exchange that no authority could fully control.',
    facts: [
      'Lloyd\'s of London, one of the world\'s largest insurance markets, began as a coffeehouse in 1686 where ship owners gathered to discuss maritime risks.',
      'Women were banned from English coffeehouses, prompting "The Women\'s Petition Against Coffee" (1674), which complained that coffee made their husbands impotent.',
      'Charles II tried to ban coffeehouses in 1675 as "seminaries of sedition" — the ban was reversed within 11 days after public outcry.',
    ],
    source:
      'Cowan, B. (2005). The Social Life of Coffee: The Emergence of the British Coffeehouse. Yale University Press.',
    image: 'https://commons.wikimedia.org/wiki/File:Interior_of_a_London_Coffee-house,_17th_century.JPG',
    imageAlt: 'Interior of a London coffeehouse in the 17th century, showing men gathered in discussion',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: 'c. 1500–1600 CE',
    title: 'Raphael and the School of Athens: The Renaissance Meets Itself',
    brief:
      'A 25-year-old painter placed every great thinker in history in one room — and hid Michelangelo\'s face among them.',
    detail:
      'Raphael Sanzio painted The School of Athens in 1509-1511 for the papal apartments in Rome, creating what many consider the single greatest painting of the Italian Renaissance. The fresco depicts an imaginary gathering of every major Greek philosopher — Plato points upward toward ideals, Aristotle gestures forward toward empirical reality — within a grand architectural space inspired by Bramante\'s designs for the new St. Peter\'s Basilica. Raphael populated the scene with portraits of his contemporaries: Plato bears Leonardo da Vinci\'s face, Heraclitus broods with Michelangelo\'s features (added after Raphael secretly viewed the Sistine Chapel ceiling), and Euclid resembles the architect Bramante. Raphael even painted himself in the corner, peeking out at the viewer. The painting captures the Renaissance\'s central belief: that the wisdom of the ancient world could be recovered, synthesized, and surpassed. Raphael died at 37, probably of fever, leaving behind a body of work so harmonious and balanced that it defined Western art for centuries.',
    facts: [
      'Raphael secretly added Michelangelo\'s portrait to the painting as the brooding philosopher Heraclitus after sneaking a look at the unfinished Sistine Chapel ceiling.',
      'Raphael died on his 37th birthday — April 6, 1520 — and his funeral at the Vatican was attended by the entire papal court.',
      'The School of Athens is so revered that when Napoleon conquered Italy, he considered cutting it from the wall and shipping it to Paris.',
    ],
    source:
      'Hall, M. B. (2005). Raphael\'s School of Athens. Cambridge University Press.',
    image: 'https://commons.wikimedia.org/wiki/File:%22The_School_of_Athens%22_by_Raffaello_Sanzio_da_Urbino.jpg',
    imageAlt: 'The School of Athens fresco by Raphael, showing an assembly of ancient Greek philosophers',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '1545–1563 CE',
    title: 'The Counter-Reformation: Rome Strikes Back',
    brief:
      'The Catholic Church looked at Protestantism, panicked, and launched the most successful institutional makeover in history.',
    detail:
      'The Protestant Reformation threatened to destroy the Catholic Church. By the 1540s, half of Europe had abandoned Rome. The Catholic response — the Counter-Reformation — was a masterclass in institutional adaptation. The Council of Trent (1545-1563) addressed the abuses that had triggered the Reformation: selling indulgences was banned, seminary education for priests was mandated, and doctrine was clarified and standardized. The Jesuits, founded by Ignatius of Loyola in 1540, became the Church\'s special forces — brilliant, disciplined, and fanatically loyal to the Pope. They established the world\'s finest schools, sent missionaries to Asia and the Americas, and served as advisors to kings. The Inquisition intensified, enforcing doctrinal conformity through censorship and persecution. Baroque art — emotional, dramatic, designed to overwhelm the senses — became the Counter-Reformation\'s propaganda tool. Grand churches, soaring music, and theatrical painting were deployed to win hearts that theology alone could not reach. By 1600, Catholicism had stopped the Protestant advance and reconverted significant territories.',
    facts: [
      'The Jesuits established over 700 schools and universities worldwide by 1750, creating the largest educational network in the world and training many of Europe\'s elite.',
      'The Index of Forbidden Books, which banned works by Copernicus, Galileo, and Descartes, was not formally abolished until 1966.',
      'The Council of Trent took 18 years to complete and was interrupted twice by plagues and wars — it produced more lasting reforms than any church council in history.',
    ],
    source:
      'O\'Malley, J. W. (2013). Trent: What Happened at the Council. Harvard University Press.',
    image: 'https://commons.wikimedia.org/wiki/File:Council_of_Trent.jpg',
    imageAlt: 'Historical painting depicting a session of the Council of Trent',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '1620 CE',
    title: 'The Mayflower Compact: Democracy on a Boat',
    brief:
      'A group of religious exiles wrote a self-governing agreement in a ship\'s cabin — and planted the seed of American democracy.',
    detail:
      'On November 11, 1620, the Mayflower anchored off Cape Cod, Massachusetts — far north of its intended destination in Virginia. The 102 passengers faced a crisis: landing outside Virginia meant their patent from the Virginia Company was legally useless. Without a governing framework, some passengers threatened to go their own way. In the ship\'s cramped cabin, 41 men signed the Mayflower Compact, a brief document agreeing to form a "civil Body Politick" and to create "just and equal Laws" for the general good of the colony. It was history\'s first governing document based on the consent of the governed in the New World. The first winter killed roughly half the colonists. The survivors were saved by Tisquantum (Squanto), a Patuxet man who had been previously kidnapped and enslaved in Europe and spoke English. He taught them to plant corn, catch fish, and negotiate with the Wampanoag. The colony survived, and the Compact\'s principle of self-governance embedded itself in American political culture.',
    facts: [
      'Only 41 of the 102 passengers signed the Compact — women, servants, and children were excluded, but the principle of government by consent was revolutionary.',
      'Squanto spoke English because he had been kidnapped by English sailors in 1614, enslaved in Spain, escaped to England, and eventually returned to find his entire village wiped out by plague.',
      'Roughly half the Mayflower passengers died during the first winter — the survivors planted corn over the graves to hide the true death toll from potentially hostile indigenous peoples.',
    ],
    source:
      'Philbrick, N. (2006). Mayflower: A Story of Courage, Community, and War. Viking.',
    image: 'https://commons.wikimedia.org/wiki/File:MayflowerCompact.jpg',
    imageAlt: 'Painting depicting the signing of the Mayflower Compact aboard the ship in 1620',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '1580–1680 CE',
    title: 'The Scientific Revolution: When Humanity Stopped Guessing',
    brief:
      'In one century, Francis Bacon, Kepler, and Boyle built the experimental method — and changed how humans know things forever.',
    detail:
      'The Scientific Revolution was not a single moment but a century-long transformation in how humans acquire knowledge. Francis Bacon\'s Novum Organum (1620) argued that knowledge should be built from systematic observation and experiment, not deduced from ancient authorities. Johannes Kepler discovered that planets orbit in ellipses, not perfect circles, demolishing 2,000 years of astronomical dogma. William Harvey proved that blood circulates through the body, overturning Galen\'s 1,500-year-old model. Robert Boyle established chemistry as a science separate from alchemy and insisted that experiments must be reproducible. Together, these thinkers established the scientific method: observe, hypothesize, experiment, and publish for others to verify or refute. The revolution was gradual — Newton himself spent more time on alchemy and biblical chronology than physics — but by 1700, the intellectual framework that would produce the Industrial Revolution, modern medicine, and the atomic bomb was firmly in place. Humanity had learned how to learn.',
    facts: [
      'Newton wrote more about alchemy and biblical prophecy than he did about physics and mathematics — he believed finding the philosopher\'s stone was as important as discovering calculus.',
      'Kepler\'s discovery that planetary orbits are elliptical came from eight minutes of discrepancy in observations of Mars — his honesty about tiny errors led to a cosmic breakthrough.',
      'Robert Boyle\'s insistence that experiments be reproducible — that anyone should be able to replicate results — remains the gold standard of scientific methodology today.',
    ],
    source:
      'Shapin, S. (1996). The Scientific Revolution. University of Chicago Press.',
    image: 'https://commons.wikimedia.org/wiki/File:Francis_Bacon,_Viscount_St_Alban_from_NPG_(2).jpg',
    imageAlt: 'Portrait of Francis Bacon, who argued for the experimental method as the foundation of scientific knowledge',
    imageCredit: 'Wikimedia Commons',
  },
];

// ═══════════════════════════════════════════════════════════════════════════════
// ERA 09: AGE OF REVOLUTIONS (1750 – 1900 CE) — 29 NEW EVENTS
// Existing events: American Revolution, French Revolution, Haitian Revolution,
//   Steam Engine, Abolition, Darwin, US Civil War, Meiji Japan, Edison, Telephone
// ═══════════════════════════════════════════════════════════════════════════════

export const newEventsEra09: HistoricalEvent[] = [
  {
    date: '1799–1815 CE',
    title: 'Napoleon: The Revolution on Horseback',
    brief:
      'A Corsican artillery officer conquered Europe, spread revolutionary ideals, then lost everything because he couldn\'t leave Russia alone.',
    detail:
      'Napoleon Bonaparte rose from minor Corsican nobility to become the master of Europe in barely a decade. His military genius was undeniable — he won over 50 major battles using speed, concentration of force, and an intuitive grasp of terrain that left opposing generals perpetually one step behind. But Napoleon\'s lasting impact was legal, not military. The Napoleonic Code, introduced in 1804, abolished feudal privileges, established equality before the law, and created the legal framework that still governs France and over 40 other countries today. He reorganized education, established the metric system across Europe, and emancipated Jews in territories he conquered. Yet his ambition was insatiable. The invasion of Russia in 1812 — with 600,000 soldiers, the largest army ever assembled — ended in catastrophe. Only 100,000 returned. Defeated at Waterloo in 1815 and exiled to Saint Helena, Napoleon died in 1821, possibly of arsenic poisoning. He was 51. His impact on European institutions, borders, and legal systems remains incalculable.',
    facts: [
      'Napoleon\'s invasion of Russia started with 600,000 soldiers and ended with fewer than 100,000 — the rest died from cold, starvation, disease, and Russian attacks.',
      'The Napoleonic Code abolished feudal privileges and established civil equality — it still forms the basis of legal systems in over 40 countries today.',
      'Napoleon was not actually short — at 5\'7", he was average height for his era. The myth came from British propaganda and confusion between French and English measurement systems.',
    ],
    source:
      'Roberts, A. (2014). Napoleon: A Life. Viking.',
    image: 'https://commons.wikimedia.org/wiki/File:David_-_Napoleon_crossing_the_Alps_-_Malmaison1.jpg',
    imageAlt: 'Napoleon Crossing the Alps by Jacques-Louis David, showing Napoleon on a rearing horse',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '1810–1825 CE',
    title: 'Latin America Breaks Free',
    brief:
      'Simon Bolivar and Jose de San Martin liberate a continent — then watch their dream of unity shatter.',
    detail:
      'Between 1810 and 1825, virtually every Spanish colony in the Americas won independence, ending three centuries of colonial rule. Simon Bolivar, the "Liberator," freed Venezuela, Colombia, Ecuador, Peru, and Bolivia through a series of campaigns that crossed the Andes in conditions that killed thousands. Jose de San Martin liberated Argentina, Chile, and Peru from the south. Together, they accomplished what the Spanish Empire could not prevent: the creation of a dozen new nations spanning an entire continent. But the aftermath was heartbreaking. Bolivar dreamed of a united South American federation — a United States of the South — but regional rivalries, personal ambitions, and the vast distances involved made unity impossible. By the time Bolivar died of tuberculosis in 1830 at age 47, his dream was in ruins. He reportedly said on his deathbed: "All who served the revolution have plowed the sea." The new nations fractured into countries whose borders, drawn along colonial administrative lines, often made little geographic or ethnic sense.',
    facts: [
      'Bolivar\'s army crossed the Andes at over 13,000 feet elevation — roughly 2,000 of his soldiers died from cold and altitude sickness during the crossing alone.',
      'Bolivar freed his own slaves and recruited formerly enslaved people into his army, but slavery persisted in many Latin American countries for decades after independence.',
      'On his deathbed, Bolivar reportedly declared: "All who served the revolution have plowed the sea" — expressing despair at the fragmentation of his continental vision.',
    ],
    source:
      'Lynch, J. (2006). Simon Bolivar: A Life. Yale University Press.',
    image: 'https://commons.wikimedia.org/wiki/File:Sim%C3%B3n_Bol%C3%ADvar_-_Arturo_Michelena.jpg',
    imageAlt: 'Portrait painting of Simon Bolivar, the Liberator of South America',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '1848 CE',
    title: 'Marx and the Communist Manifesto: History\'s Most Dangerous Pamphlet',
    brief:
      'Two young Germans in a London pub wrote a 23-page pamphlet that would inspire revolutions, topple empires, and kill millions.',
    detail:
      'In February 1848, Karl Marx and Friedrich Engels published The Communist Manifesto, a 23-page pamphlet that opens with one of the most famous sentences in political literature: "A spectre is haunting Europe — the spectre of communism." Marx argued that all history was class struggle, that capitalism would inevitably produce a working-class revolution, and that private property would be abolished in favor of collective ownership. The pamphlet appeared at the exact moment revolution erupted across Europe — the "Springtime of Peoples" saw uprisings in France, Germany, Austria, Italy, and Hungary. But these revolutions failed, and Marx spent the rest of his life in London, often in poverty, researching his masterwork Das Kapital in the British Museum reading room. His wife Jenny pawned her family silverware to feed their children; three of their six children died in childhood. Marx died in 1883 with barely a dozen mourners at his funeral. His ideas would go on to reshape the politics of the 20th century, for better and for worse, inspiring both liberation movements and totalitarian nightmares.',
    facts: [
      'Only 11 people attended Marx\'s funeral in London in 1883 — within a century, nearly half the world\'s population lived under governments claiming to follow his ideas.',
      'Marx was so poor that his family was repeatedly evicted from apartments in London, and three of his children died in infancy partly due to the family\'s poverty.',
      'Engels, Marx\'s co-author and lifelong financial supporter, was a wealthy factory owner — the ultimate irony for the authors of a manifesto against capitalism.',
    ],
    source:
      'Sperber, J. (2013). Karl Marx: A Nineteenth-Century Life. Liveright.',
    image: 'https://commons.wikimedia.org/wiki/File:Karl_Marx.jpg',
    imageAlt: 'Photograph portrait of Karl Marx with his distinctive beard, taken by John Jabez Edwin Mayall',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '1830–1860 CE',
    title: 'Railroads: The Iron Arteries of Modernity',
    brief:
      'The steam locomotive compressed geography, connected economies, and made humans faster than horses for the first time in history.',
    detail:
      'The Liverpool and Manchester Railway, opened in 1830, was the world\'s first intercity passenger railroad — and on its opening day, it ran over and killed a member of Parliament, William Huskisson, who stepped in front of Stephenson\'s Rocket while trying to shake the Duke of Wellington\'s hand. Despite this inauspicious start, railroads transformed civilization with a speed no previous technology had matched. By 1850, Britain had 6,000 miles of track; by 1860, the United States had 30,000 miles. Railroads didn\'t just move people and goods faster — they restructured how humans experienced time and space. Before railroads, every town kept its own local time based on the sun\'s position. Railroad schedules demanded standardized time zones, which Britain adopted in 1847 and the United States in 1883. Railroads created suburbs, enabled daily commuting, made fresh food available far from farms, and allowed armies to mobilize with unprecedented speed. They also demanded massive capital investment, giving birth to modern corporate finance.',
    facts: [
      'The first person killed by a locomotive was MP William Huskisson, struck by Stephenson\'s Rocket on opening day of the Liverpool and Manchester Railway in 1830.',
      'Before railroads, every town set clocks to local solar time — railroad schedules forced the adoption of standardized time zones, fundamentally changing how humans relate to time.',
      'The U.S. transcontinental railroad (completed 1869) reduced coast-to-coast travel from six months to six days and was built largely by Chinese and Irish immigrant laborers.',
    ],
    source:
      'Wolmar, C. (2009). Blood, Iron, and Gold: How the Railroads Transformed the World. PublicAffairs.',
    image: 'https://commons.wikimedia.org/wiki/File:Stephenson%27s_Rocket_drawing.jpg',
    imageAlt: 'Technical drawing of Stephenson\'s Rocket, the pioneering steam locomotive',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '1839 CE',
    title: 'Photography: Freezing Time Forever',
    brief:
      'Louis Daguerre figured out how to capture light on a metal plate — and humanity could finally see what it actually looked like.',
    detail:
      'On January 7, 1839, the French Academy of Sciences announced Louis Daguerre\'s invention of a practical photographic process. The daguerreotype captured images with stunning clarity on silvered copper plates — for the first time, reality could be recorded exactly as it appeared, without the subjective interpretation of an artist. The impact was seismic. Portrait painters lost their livelihoods almost overnight. Journalists could document events with evidence. Scientists could record specimens. War photography, beginning with the Crimean War (1855) and the American Civil War (1861-1865), showed civilians the true face of battle for the first time. The earliest surviving photograph, by Nicephore Niepce in 1826, required an eight-hour exposure. Daguerre reduced this to minutes. By the 1850s, millions of daguerreotypes were being produced annually. Photography didn\'t just record history — it changed it. Images of slavery, child labor, and warfare galvanized reform movements in ways that words alone never could.',
    facts: [
      'The oldest surviving photograph, Niepce\'s "View from the Window at Le Gras" (1826), required an exposure time of roughly eight hours.',
      'The painter Paul Delaroche reportedly saw a daguerreotype and declared: "From today, painting is dead!" — painting survived, but portrait painters largely didn\'t.',
      'Mathew Brady\'s Civil War photographs brought images of dead soldiers directly to the American public for the first time, changing public perception of war permanently.',
    ],
    source:
      'Batchen, G. (1997). Burning with Desire: The Conception of Photography. MIT Press.',
    image: 'https://commons.wikimedia.org/wiki/File:Boulevard_du_Temple_by_Daguerre.jpg',
    imageAlt: 'Boulevard du Temple by Daguerre, one of the earliest daguerreotype photographs showing a Paris street',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '1839–1842 CE',
    title: 'The Opium Wars: When Britain Dealt Drugs to an Empire',
    brief:
      'China tried to ban opium. Britain went to war to keep selling it. The century of humiliation began.',
    detail:
      'By the 1830s, Britain was importing vast quantities of tea from China but had nothing China wanted to buy in return — except opium, grown in British India. The drug devastated Chinese society: an estimated 10 million Chinese were addicted by 1838. When the Qing Emperor sent commissioner Lin Zexu to Canton to destroy 1,400 tons of confiscated opium and halt the trade, Britain responded with its navy. The technological mismatch was annihilating. British iron-hulled steamships with modern artillery destroyed Chinese junks with contemptuous ease. The Treaty of Nanking (1842), the first of what the Chinese call the "unequal treaties," forced China to cede Hong Kong, open five ports to British trade, pay massive indemnities, and grant extraterritorial legal rights to British citizens. The Second Opium War (1856-1860) was worse — British and French troops looted and burned the Old Summer Palace in Beijing. These humiliations launched China\'s "Century of Humiliation," a period of weakness that shapes Chinese nationalism to this day.',
    facts: [
      'Britain went to war twice to force China to accept opium imports — the drug\'s devastation was so severe that an estimated 10 million Chinese were addicted by the late 1830s.',
      'The Treaty of Nanking ceded Hong Kong to Britain and opened five "treaty ports" — China didn\'t regain Hong Kong until 1997, 155 years later.',
      'British and French soldiers looted and burned the Old Summer Palace in Beijing in 1860, destroying priceless art and architecture that Chinese scholars still mourn.',
    ],
    source:
      'Lovell, J. (2011). The Opium War: Drugs, Dreams, and the Making of Modern China. Picador.',
    image: 'https://commons.wikimedia.org/wiki/File:Destroying_Chinese_war_junks,_by_E._Duncan_(1843).jpg',
    imageAlt: 'Painting showing British warships destroying Chinese war junks during the First Opium War',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '1845–1852 CE',
    title: 'The Great Famine: Ireland\'s Catastrophe',
    brief:
      'A potato blight killed one million Irish people and drove another million to emigrate — while British ships exported food from Irish ports.',
    detail:
      'In September 1845, a water mold called Phytophthora infestans reached Ireland and destroyed the potato crop that eight million Irish people depended on for survival. Over the next seven years, roughly one million died of starvation and disease, and another million emigrated. Ireland\'s population dropped by 25% — and would continue falling for a century through emigration. The famine was a natural disaster amplified into a catastrophe by political ideology. The British government, guided by laissez-faire economics, refused to halt food exports from Ireland even as people starved. Grain, cattle, and butter continued shipping from Irish ports under military escort while the population ate grass, tree bark, and shoe leather. Prime Minister Lord John Russell and his Treasury chief Charles Trevelyan feared that large-scale relief would create "dependency." Trevelyan wrote privately that the famine was "a direct stroke of an all-wise and all-merciful Providence." The famine created an Irish diaspora that shaped the politics, culture, and identity of the United States, Australia, Canada, and Britain for generations.',
    facts: [
      'During the famine, Ireland was a net exporter of food — enough grain was exported from Ireland to Britain to feed the starving population, under armed escort.',
      'Ireland\'s pre-famine population of 8.2 million had dropped to 6.5 million by 1851 and continued declining for over a century — it didn\'t recover until the 2020s.',
      'The Ottoman Sultan Abdulmecid wanted to send 10,000 pounds to famine relief but was asked to reduce it to 1,000 because Queen Victoria had only sent 2,000 and the sultan couldn\'t be seen to outdo her.',
    ],
    source:
      'Donnelly, J. S. (2001). The Great Irish Potato Famine. Sutton Publishing.',
    image: 'https://commons.wikimedia.org/wiki/File:Irish_potato_famine_Bridget_O%27Donnel.jpg',
    imageAlt: 'Illustration from The Illustrated London News showing Bridget O\'Donnel during the Irish potato famine',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '1848 CE',
    title: 'The Spring of Peoples: Europe Erupts',
    brief:
      'In 1848, revolution swept across Europe like a virus — and every single uprising failed. But the ideas didn\'t.',
    detail:
      'In early 1848, revolution erupted simultaneously across Europe in the most widespread revolutionary wave in history. It began in Sicily in January, reached Paris in February (toppling King Louis-Philippe), and by March had spread to Vienna, Berlin, Milan, Venice, Budapest, Prague, and dozens of other cities. The causes were everywhere the same: economic hardship from crop failures, political repression by autocratic governments, and demands for national self-determination by peoples trapped in multi-ethnic empires. Within months, Metternich had fled Vienna, the Pope had fled Rome, and liberal constitutions were being drafted across the continent. Then, one by one, every revolution failed. Conservative forces regrouped, armies remained loyal to the old order, and revolutionaries were divided by class, nationality, and ideology. By 1849, reaction had triumphed everywhere. But 1848 planted seeds. Its demands — constitutional government, national unification, workers\' rights — would all be achieved within two generations. The revolutions failed in the short term and triumphed in the long term.',
    facts: [
      'In 1848, revolutions erupted in over 50 countries across Europe — the most widespread simultaneous political upheaval in history until 1989.',
      'Metternich, the architect of conservative European order since 1815, was forced to flee Vienna disguised as a woman — he ended up in exile in London.',
      'The 1848 revolutions produced the first national assemblies in Germany and Austria, the first declarations of workers\' rights, and inspired Marx\'s Communist Manifesto.',
    ],
    source:
      'Rapport, M. (2008). 1848: Year of Revolution. Basic Books.',
    image: 'https://commons.wikimedia.org/wiki/File:Barricade_18_March_1848_Berlin.jpg',
    imageAlt: 'Revolutionary barricade on the streets of Berlin during the March 1848 revolution',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '1848–1855 CE',
    title: 'The Gold Rush: When California Went Mad',
    brief:
      'A carpenter found gold at a sawmill, and 300,000 people dropped everything and sprinted west.',
    detail:
      'On January 24, 1848, James Marshall spotted gold flakes in the tailrace of a sawmill he was building for John Sutter in the Sacramento Valley. Sutter tried to keep the discovery secret — he feared a gold rush would destroy his farming empire. He was right. Within a year, 300,000 people from around the world converged on California — the "Forty-Niners" — transforming a remote Mexican territory (which the United States had just conquered in the Mexican-American War) into a booming, lawless frontier. San Francisco grew from 200 residents to 36,000 in two years. The environmental and human toll was staggering. Hydraulic mining devastated landscapes. Indigenous Californian populations, already ravaged by Spanish missions, were nearly exterminated — California\'s Native population fell from roughly 150,000 in 1848 to 30,000 by 1870, victims of murder, disease, and state-sponsored genocide. Ironically, Sutter himself was ruined, and Marshall, the man who found the gold, died penniless.',
    facts: [
      'Both the man who discovered gold (James Marshall) and the man who owned the land (John Sutter) died impoverished — the rush destroyed both of them.',
      'California\'s Native American population dropped from 150,000 to 30,000 between 1848 and 1870 due to violence, disease, and what historians now classify as genocide.',
      'The gold rush made Levi Strauss rich — not by mining, but by selling durable denim pants to miners. The "Levi\'s" brand still exists today.',
    ],
    source:
      'Brands, H. W. (2002). The Age of Gold: The California Gold Rush and the New American Dream. Doubleday.',
    image: 'https://commons.wikimedia.org/wiki/File:California_Clipper_500.jpg',
    imageAlt: 'Advertisement poster for clipper ships heading to California during the Gold Rush',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '1854 CE',
    title: 'John Snow and the Cholera Map: Data Saves Lives',
    brief:
      'A London doctor plotted deaths on a map, traced a deadly epidemic to a single water pump, and invented epidemiology.',
    detail:
      'In August 1854, a devastating cholera outbreak hit the Soho district of London, killing 616 people in weeks. The prevailing medical theory blamed "miasma" — bad air. Dr. John Snow disagreed. He meticulously mapped every cholera death in the neighborhood and noticed they clustered around a single water pump on Broad Street. He discovered that a cesspool near the pump was leaking sewage into the water supply. When Snow convinced the parish to remove the pump handle, the outbreak stopped. Snow\'s investigation was revolutionary: he used data visualization, statistical analysis, and on-the-ground detective work to trace a disease to its environmental cause — decades before germ theory was established. He couldn\'t explain why contaminated water caused cholera (the bacterium wouldn\'t be identified until 1884), but he proved the connection through evidence alone. Snow is now considered the father of epidemiology, and his ghost map technique — plotting cases geographically to find patterns — is still the foundation of disease investigation today.',
    facts: [
      'Snow\'s famous cholera map, plotting deaths around the Broad Street pump, is considered the founding document of modern epidemiology and data visualization.',
      'The medical establishment largely rejected Snow\'s water theory during his lifetime — the "miasma" (bad air) theory remained dominant for another decade.',
      'Snow was also a pioneer of anesthesia — he administered chloroform to Queen Victoria during childbirth, helping make pain relief during labor socially acceptable.',
    ],
    source:
      'Johnson, S. (2006). The Ghost Map: The Story of London\'s Most Terrifying Epidemic — and How It Changed Science, Cities, and the Modern World. Riverhead Books.',
    image: 'https://commons.wikimedia.org/wiki/File:Snow-cholera-map-1.jpg',
    imageAlt: 'John Snow\'s famous cholera map of the Broad Street outbreak in London, 1854',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '1858–1866 CE',
    title: 'Germ Theory: The Invisible Killers Revealed',
    brief:
      'Louis Pasteur and Robert Koch proved that microscopic organisms cause disease — ending thousands of years of medical guesswork.',
    detail:
      'For millennia, physicians believed disease was caused by imbalanced humors, bad air, divine punishment, or spontaneous generation. Louis Pasteur shattered this consensus. Through meticulous experiments in the 1850s and 1860s, he proved that fermentation, spoilage, and disease were caused by specific microorganisms — not by "spontaneous" processes. His elegant swan-neck flask experiments definitively disproved spontaneous generation. Robert Koch in Germany went further, developing techniques to isolate, culture, and identify specific bacteria. Koch\'s postulates — rules for proving that a specific microbe causes a specific disease — provided the scientific framework that identified the causes of tuberculosis (1882), cholera (1884), and dozens of other diseases. The practical implications were staggering. Pasteurization saved countless lives by killing dangerous microbes in food and drink. Joseph Lister applied germ theory to surgery, introducing antiseptic techniques that reduced post-operative mortality from 50% to 15%. Medicine was transformed from guesswork to science.',
    facts: [
      'Before germ theory, surgeons operated in street clothes and considered bloody aprons a sign of experience — Lister\'s antiseptic spray reduced surgical mortality from 50% to 15%.',
      'Pasteur\'s public experiment disproving spontaneous generation involved swan-neck flasks that remained sterile for years — they are still on display at the Pasteur Institute.',
      'Koch identified the specific bacteria causing tuberculosis, cholera, and anthrax, winning the Nobel Prize in 1905 and saving an incalculable number of lives.',
    ],
    source:
      'Debré, P. (1998). Louis Pasteur. Johns Hopkins University Press.',
    image: 'https://commons.wikimedia.org/wiki/File:Louis_Pasteur.jpg',
    imageAlt: 'Photograph of Louis Pasteur, the French microbiologist who established germ theory',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '1869 CE',
    title: 'The Suez Canal: Cutting a Continent in Two',
    brief:
      'A 100-mile ditch through Egypt cut the journey to India by 4,000 miles — and made the Middle East a permanent chessboard of great power rivalry.',
    detail:
      'The Suez Canal, opened on November 17, 1869, was the most ambitious engineering project of the 19th century — a 100-mile waterway cutting through the Isthmus of Suez to connect the Mediterranean Sea to the Red Sea. The project consumed ten years, cost twice its budget, and required the labor of over 1.5 million workers, many of them Egyptian corvée laborers working under brutal conditions — an estimated 120,000 died during construction. The canal eliminated the need to sail around Africa to reach Asia, reducing the London-to-Bombay voyage from 12,000 to 7,250 miles. Its strategic significance was immediately apparent: whoever controlled the canal controlled the fastest route to India, the jewel of the British Empire. Britain seized its opportunity in 1875, purchasing Egypt\'s shares in the canal company when the khedive faced bankruptcy. By 1882, Britain had effectively occupied Egypt — an occupation that lasted until 1956, when Egyptian President Gamal Abdel Nasser nationalized the canal and triggered an international crisis.',
    facts: [
      'An estimated 120,000 Egyptian workers died during the canal\'s construction — many were forced laborers conscripted through the corvée system.',
      'Britain bought Egypt\'s canal shares in 1875 with a loan from the Rothschild banking family — Prime Minister Disraeli sent a single-sentence note: "It is settled. You have it."',
      'The Suez Canal reduced the sea voyage from London to Bombay from 12,000 miles to 7,250 miles — a 40% reduction that revolutionized global trade.',
    ],
    source:
      'Karabell, Z. (2003). Parting the Desert: The Creation of the Suez Canal. Alfred A. Knopf.',
    image: 'https://commons.wikimedia.org/wiki/File:Suez_Canal_drawing_1881.jpg',
    imageAlt: 'Historical illustration of the Suez Canal showing ships passing through the waterway',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '1861–1871 CE',
    title: 'Blood and Iron: Germany Unifies',
    brief:
      'Otto von Bismarck welded 39 German states into a single nation through three calculated wars — and created the dominant power in Europe.',
    detail:
      'In 1861, Germany didn\'t exist. The German-speaking world was fragmented into 39 separate states, kingdoms, and principalities loosely organized in the German Confederation. Otto von Bismarck, appointed Minister President of Prussia in 1862, changed that through a strategy of deliberate provocation and ruthless war-making. "The great questions of the time are not settled by speeches and majority decisions," he declared, "but by blood and iron." He engineered three wars — against Denmark (1864), Austria (1866), and France (1870-1871) — each designed to unite German states under Prussian leadership. The Franco-Prussian War was Bismarck\'s masterpiece: he edited a telegram to make it appear that the French ambassador had insulted the Prussian king, provoking France into declaring war. Prussia\'s stunning victory led to the proclamation of the German Empire in the Hall of Mirrors at Versailles on January 18, 1871 — a deliberate humiliation of France. The new Germany instantly became Europe\'s strongest power, fundamentally altering the continental balance and setting the stage for both World Wars.',
    facts: [
      'Bismarck deliberately provoked France into declaring war by editing the "Ems Dispatch" — making a diplomatic exchange sound like an insult, guaranteeing French aggression.',
      'The German Empire was proclaimed in the Hall of Mirrors at Versailles — a calculated humiliation of France that the French never forgot.',
      'Bismarck invented the modern welfare state, creating health insurance (1883), accident insurance (1884), and old-age pensions (1889) — not from compassion but to undercut socialist appeal.',
    ],
    source:
      'Steinberg, J. (2011). Bismarck: A Life. Oxford University Press.',
    image: 'https://commons.wikimedia.org/wiki/File:Wernerprokla.jpg',
    imageAlt: 'Anton von Werner\'s painting of the proclamation of the German Empire at Versailles in 1871',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '1861–1870 CE',
    title: 'Italian Unification: Garibaldi\'s Thousand',
    brief:
      'A red-shirted guerrilla fighter conquered half of Italy with barely 1,000 volunteers — then handed it all to a king he didn\'t particularly like.',
    detail:
      'Giuseppe Garibaldi was the most romantic revolutionary of the 19th century. In May 1860, he sailed from Genoa with just 1,089 poorly armed volunteers — the "Redshirts" — and landed in Sicily, where he defeated a professional army of 25,000 Neapolitan soldiers through sheer audacity, guerrilla tactics, and the support of local populations sick of Bourbon misrule. He conquered all of southern Italy in five months, then performed the most stunning act of selflessness in modern political history: he met King Victor Emmanuel II of Sardinia and handed over the conquered territories, surrendering personal power for the dream of a unified Italy. The Kingdom of Italy was proclaimed in March 1861, though Rome (held by the Pope with French military support) and Venice (held by Austria) remained outside. Venice was annexed in 1866 after the Austro-Prussian War, and Rome finally fell in 1870 when French troops were withdrawn for the Franco-Prussian War. Italy was unified at last — but Garibaldi, the man who made it possible, retired to a farm.',
    facts: [
      'Garibaldi\'s Thousand landed in Sicily with barely 1,000 volunteers and defeated a professional Neapolitan army of 25,000 — one of history\'s most improbable military victories.',
      'Garibaldi was so famous that Abraham Lincoln offered him a command in the Union Army during the American Civil War — Garibaldi declined, demanding the authority to abolish slavery.',
      'When Garibaldi met Victor Emmanuel II, he reportedly greeted the king simply with "I salute the first King of Italy" — then returned to his farm on the island of Caprera.',
    ],
    source:
      'Riall, L. (2007). Garibaldi: Invention of a Hero. Yale University Press.',
    image: 'https://commons.wikimedia.org/wiki/File:Garibaldi_1861.jpg',
    imageAlt: 'Photograph of Giuseppe Garibaldi in his signature red shirt, taken around 1861',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '1837–1901 CE',
    title: 'The Victorian Era: When Britain Ruled Everything',
    brief:
      'One tiny island controlled a quarter of the Earth\'s surface, invented modern culture, and couldn\'t talk about sex.',
    detail:
      'Queen Victoria\'s reign (1837-1901) coincided with Britain\'s zenith as a global power. The British Empire at its peak governed 412 million people across 13 million square miles — roughly a quarter of the world\'s population and land surface. British factories produced half the world\'s manufactured goods. The Royal Navy controlled every ocean. London was the world\'s largest city and its financial capital. Victorian culture was a study in contradictions: an era of rigid moral propriety that also produced the world\'s most extensive commercial sex industry, a society obsessed with progress that relied on child labor, a civilization celebrating liberty that practiced the most extensive colonial domination in history. The Victorians gave us the novel as the dominant literary form (Dickens, Eliot, the Brontes), the modern police force, the public museum, organized sport, Christmas as we know it, and the photograph. They also gave us scientific racism, concentration camps (in the Boer War), and a confidence in civilizational superiority that colonized peoples are still struggling with.',
    facts: [
      'At its peak, the British Empire covered 13 million square miles — so vast that "the sun never sets on the British Empire" was literally true across time zones.',
      'Victoria was the first monarch to have her photograph taken, the first to use a train, and the first to use anesthesia during childbirth — she embraced modernity.',
      'Victorian London had an estimated 80,000 sex workers in a city of 2.5 million people — one woman in sixteen, despite the era\'s reputation for prudishness.',
    ],
    source:
      'Wilson, A. N. (2002). The Victorians. W. W. Norton.',
    image: 'https://commons.wikimedia.org/wiki/File:Queen_Victoria_1887.jpg',
    imageAlt: 'Photograph of Queen Victoria during her Golden Jubilee in 1887',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '1837 CE',
    title: 'The Telegraph: Lightning Tames Language',
    brief:
      'Samuel Morse sent "WHAT HATH GOD WROUGHT" over a wire and collapsed distance forever.',
    detail:
      'On May 24, 1844, Samuel Morse sent the message "WHAT HATH GOD WROUGHT" from Washington, D.C., to Baltimore via electrical telegraph. It was the first long-distance electronic communication in history, and it obliterated the relationship between distance and communication speed that had constrained human society since the invention of language. Before the telegraph, a message from New York to London took two weeks by ship. After the transatlantic cable was completed in 1866, it took minutes. The telegraph restructured global finance (price information could travel faster than goods), journalism (the wire service was born), warfare (generals could coordinate armies in real time), and diplomacy (governments could respond to crises without weeks of delay). Morse Code, the dot-dash language invented for the device, became the first universal digital communication protocol. The telegraph was the Victorian internet — it created a global network of instantaneous communication that shrank the world, standardized time, and made modern economies possible.',
    facts: [
      'The first transatlantic telegraph cable (1858) failed after three weeks — the second successful cable (1866) carried messages between New York and London in minutes instead of weeks.',
      'Reuters, AP, and other wire services were created specifically for the telegraph — the pressure to transmit news quickly created the "inverted pyramid" style of journalistic writing.',
      'Morse was actually a professional portrait painter who turned to inventing after his wife died while he was away — he didn\'t learn of her death until days later, inspiring his obsession with fast communication.',
    ],
    source:
      'Standage, T. (1998). The Victorian Internet: The Remarkable Story of the Telegraph and the Nineteenth Century\'s On-line Pioneers. Walker & Company.',
    image: 'https://commons.wikimedia.org/wiki/File:Morse_telegraph.jpg',
    imageAlt: 'Samuel Morse\'s original telegraph machine used for long-distance communication',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '1869 CE',
    title: 'Mendeleev\'s Periodic Table: Ordering the Universe',
    brief:
      'A Russian chemist organized all known elements into a table, left gaps for elements not yet discovered — and was right every time.',
    detail:
      'On March 6, 1869, Dmitri Mendeleev presented his Periodic Table of Elements to the Russian Chemical Society. Legend says the arrangement came to him in a dream after three days without sleep, though Mendeleev himself was characteristically vague about the story. What made his table revolutionary wasn\'t just organizing the 63 known elements by atomic weight and chemical properties — it was the gaps. Mendeleev predicted the existence and properties of elements not yet discovered, leaving blank spaces and describing what the missing elements should weigh and how they should behave. When gallium (1875), scandium (1879), and germanium (1886) were discovered, matching his predictions almost exactly, the scientific world was stunned. The periodic table is arguably the most elegant organizational achievement in science — a single page that captures the fundamental relationships between every type of matter in the universe. Mendeleev died in 1907, one year before he was nominated for the Nobel Prize — he lost by a single vote.',
    facts: [
      'Mendeleev predicted three undiscovered elements — gallium, scandium, and germanium — describing their properties years before they were found, and his predictions were eerily accurate.',
      'Mendeleev missed the Nobel Prize by one vote in 1906 — his periodic table, which organized all matter in the universe, was not enough to win.',
      'Mendeleev had such wild hair and beard that he only cut them once a year, regardless of any social occasion — including meetings with the Tsar.',
    ],
    source:
      'Gordin, M. D. (2004). A Well-Ordered Thing: Dmitrii Mendeleev and the Shadow of the Periodic Table. Basic Books.',
    image: 'https://commons.wikimedia.org/wiki/File:Mendelejevs_periodiska_system_1871.png',
    imageAlt: 'Mendeleev\'s original 1871 periodic table with predicted elements marked by question marks',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '1880–1914 CE',
    title: 'The Scramble for Africa: A Continent Carved Up',
    brief:
      'European powers drew lines on maps of Africa over dinner, dividing a continent of millions without asking a single African.',
    detail:
      'In 1870, Europeans controlled roughly 10% of Africa. By 1914, they controlled 90%. The Berlin Conference of 1884-1885, organized by Otto von Bismarck, formalized the partition — European diplomats drew borders across a map of Africa with rulers and pencils, dividing the continent among themselves without a single African representative present. The borders ignored ethnic, linguistic, and cultural boundaries, splitting communities and grouping hostile peoples together — a legacy that generates conflict to this day. The conquest was enabled by three technologies: the Maxim gun (the first fully automatic weapon), quinine (which reduced European mortality from malaria), and steamships (which penetrated African rivers). African resistance was fierce but technologically outmatched. The Battle of Omdurman (1898) killed 10,000 Sudanese warriors while British forces suffered 47 dead. The human cost was immense. King Leopold II\'s Congo Free State killed an estimated 10 million Congolese through forced labor, starvation, and mutilation. The scramble for Africa was not ancient history — it happened within living memory of people alive in the 20th century.',
    facts: [
      'At the Berlin Conference of 1884-1885, European powers partitioned Africa without a single African being present — borders were drawn with rulers on inaccurate maps.',
      'King Leopold II\'s personal colony in the Congo killed an estimated 10 million people — soldiers cut off hands to prove they hadn\'t wasted bullets.',
      'Only Ethiopia and Liberia remained independent throughout the scramble — Ethiopia defeated Italy at the Battle of Adwa (1896), one of the few African military victories against a European army.',
    ],
    source:
      'Pakenham, T. (1991). The Scramble for Africa: White Man\'s Conquest of the Dark Continent from 1876 to 1912. Random House.',
    image: 'https://commons.wikimedia.org/wiki/File:Scramble-for-Africa-1880-1913.png',
    imageAlt: 'Map showing the European partition of Africa between 1880 and 1913',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '1886 CE',
    title: 'The Internal Combustion Engine: Oil Eats the World',
    brief:
      'Karl Benz patented a horseless carriage and accidentally created the automobile, the suburb, the oil industry, and climate change.',
    detail:
      'On January 29, 1886, Karl Benz patented the Benz Patent-Motorwagen, a three-wheeled vehicle powered by a gasoline internal combustion engine. It was the first true automobile. Gottlieb Daimler independently developed a four-wheeled motorcar the same year. Within two decades, the automobile had gone from curiosity to necessity. Henry Ford\'s assembly line made cars affordable for ordinary people — the Model T, introduced in 1908, dropped from $825 to $260 by 1925. The automobile reshaped civilization more profoundly than any invention since the steam engine. It created the oil industry, suburban sprawl, highway systems, drive-in culture, and the commuter economy. It generated immense wealth and millions of jobs. It also generated air pollution, urban decay, geopolitical conflicts over oil, and greenhouse gas emissions that are now destabilizing the global climate. The internal combustion engine was the 19th century\'s most consequential invention — its benefits and costs are still being tallied.',
    facts: [
      'Bertha Benz, Karl\'s wife, made the first long-distance automobile journey in 1888 — 65 miles to prove the car\'s reliability, buying fuel at pharmacies along the way.',
      'Ford\'s assembly line reduced the time to build a car from 12 hours to 93 minutes, dropping the price of a Model T from $825 to $260 and making cars affordable for average workers.',
      'The word "automobile" was coined in 1897 by combining Greek "auto" (self) and French "mobile" (moving) — the hybrid etymology mirrors the technology\'s international origins.',
    ],
    source:
      'Eckermann, E. (2001). World History of the Automobile. SAE International.',
    image: 'https://commons.wikimedia.org/wiki/File:1885Benz.jpg',
    imageAlt: 'The Benz Patent-Motorwagen, the first automobile powered by an internal combustion engine, built in 1885',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '1863 CE',
    title: 'The Red Cross: Civilizing War',
    brief:
      'A Swiss businessman watched 40,000 wounded soldiers die at Solferino and decided war needed rules.',
    detail:
      'On June 24, 1859, Henry Dunant, a Swiss businessman, happened to witness the Battle of Solferino in northern Italy. The aftermath left 40,000 wounded soldiers lying on the battlefield with virtually no medical care. Horrified, Dunant organized local civilians to help the wounded — regardless of which side they fought for — and wrote A Memory of Solferino (1862), a book that shocked Europe. His proposal was radical: create permanent, neutral organizations in every country to care for wounded soldiers, and establish international laws protecting medical personnel and facilities. The Geneva Convention of 1864 and the founding of the International Committee of the Red Cross in 1863 fulfilled his vision. The Red Cross emblem — a reversed Swiss flag — was chosen as a symbol of neutrality. Dunant\'s principles were revolutionary: that there are limits to what combatants may do to each other, that the wounded have rights, and that neutrality in wartime is possible. Dunant himself went bankrupt from neglecting his business and spent decades in poverty before sharing the first Nobel Peace Prize in 1901.',
    facts: [
      'Dunant went bankrupt because he spent his business fortune on Red Cross advocacy — he lived in a poorhouse before being rediscovered and awarded the first Nobel Peace Prize in 1901.',
      'The Red Cross symbol — a reversed Swiss flag — was designed to be instantly recognizable and universally neutral, though Muslim countries later adopted the Red Crescent.',
      'The original Geneva Convention of 1864 was signed by 12 nations and contained just 10 articles — it has since expanded to four conventions with 196 state parties.',
    ],
    source:
      'Moorehead, C. (1998). Dunant\'s Dream: War, Switzerland, and the History of the Red Cross. Carroll & Graf.',
    image: 'https://commons.wikimedia.org/wiki/File:Henry_Dunant-young.jpg',
    imageAlt: 'Portrait photograph of Henry Dunant, founder of the Red Cross',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '1865 CE',
    title: 'Antiseptic Surgery: Lister Cleans Up',
    brief:
      'Joseph Lister started washing his hands and spraying carbolic acid in operating rooms — and cut surgical deaths by two-thirds.',
    detail:
      'In the 1860s, surgery was a death sentence almost as often as a cure. Roughly half of all amputation patients died from post-operative infection — "hospital gangrene" was considered an inevitable consequence of surgery. Operating rooms reeked of pus and putrefaction. Surgeons wore the same blood-stiffened coats for years, considering filth a badge of experience. Joseph Lister, a surgeon in Glasgow, read Pasteur\'s work on germ theory and made a revolutionary connection: if microorganisms caused fermentation and disease, perhaps they also caused surgical infections. In 1865, he began treating wounds and surgical instruments with carbolic acid. His results were immediate and dramatic — surgical mortality in his ward dropped from 46% to 15%. The medical establishment was skeptical; many surgeons considered Lister\'s precautions an insult to their professional cleanliness. But the evidence was overwhelming. By the 1880s, antiseptic (and later aseptic) surgery had become standard practice, transforming surgery from a last resort into a reliable medical intervention.',
    facts: [
      'Before Lister, surgeons operated in street clothes and considered blood-stained coats a mark of experience — "the stiffness of the old surgical coat was a matter of pride."',
      'Lister\'s antiseptic carbolic acid spray was so unpleasant that surgeons\' hands became raw and red from exposure — but patients stopped dying, so the complaints were ignored.',
      'The mouthwash brand Listerine was named after Joseph Lister in 1879 — originally marketed as a surgical antiseptic, then a floor cleaner, before becoming a mouthwash.',
    ],
    source:
      'Fitzharris, L. (2017). The Butchering Art: Joseph Lister\'s Quest to Transform the Grisly World of Victorian Medicine. Scientific American/Farrar, Straus and Giroux.',
    image: 'https://commons.wikimedia.org/wiki/File:Joseph_Lister_1902.jpg',
    imageAlt: 'Photograph of Joseph Lister, the pioneer of antiseptic surgery',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '1874–1886 CE',
    title: 'Impressionism: Painting Light Itself',
    brief:
      'A group of rejected painters abandoned the studio, went outdoors, and reinvented art by painting what the eye actually sees.',
    detail:
      'On April 15, 1874, a group of painters rejected by the official Paris Salon opened their own exhibition in a photographer\'s studio. The critics were savage. One reviewer coined the term "Impressionism" as an insult, mocking Claude Monet\'s painting Impression, Sunrise as an unfinished sketch. The Impressionists — Monet, Renoir, Degas, Pissarro, Berthe Morisot, and others — were attempting something revolutionary: to capture the immediate visual impression of a scene rather than an idealized representation. They painted outdoors (en plein air), used visible brushstrokes, emphasized changing light, and chose everyday subjects — cafes, gardens, railway stations — over classical mythology. The establishment hated it. The public was puzzled. But within two decades, Impressionism had transformed Western art forever, liberating painters from photographic realism and opening the door to Expressionism, Cubism, and every modern art movement that followed. Paintings that sold for pittances during the artists\' lifetimes now sell for hundreds of millions of dollars.',
    facts: [
      'Monet\'s "Impression, Sunrise" — the painting that accidentally named the movement — sold for 800 francs in 1874; a similar Monet sold for $110.7 million in 2019.',
      'Berthe Morisot was one of the founding Impressionists but was consistently marginalized — as a woman, she couldn\'t enter cafes alone or paint male nudes in art school.',
      'Tube paint (invented in 1841) made outdoor painting possible — before this, artists mixed pigments in the studio and couldn\'t easily transport them.',
    ],
    source:
      'Rewald, J. (1973). The History of Impressionism (Fourth Edition). Museum of Modern Art.',
    image: 'https://commons.wikimedia.org/wiki/File:Claude_Monet,_Impression,_soleil_levant.jpg',
    imageAlt: 'Impression, Sunrise by Claude Monet, the painting that named the Impressionist movement',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '1880–1900 CE',
    title: 'The Labor Movement: Workers Fight Back',
    brief:
      'Millions of workers decided that 16-hour days, child labor, and dying in factories were actually bad — and organized to stop it.',
    detail:
      'The Industrial Revolution created unprecedented wealth — and unprecedented misery. By the 1880s, factory workers across Europe and America labored 12-16 hours a day, six or seven days a week, in conditions that routinely killed and maimed them. Children as young as five worked in mines and mills. The labor movement arose from this suffering. Trade unions, previously illegal in most countries, gained legal recognition in Britain (1871), France (1884), and gradually elsewhere. The Haymarket affair in Chicago (1886), where a bomb killed seven policemen during a labor rally, became a flashpoint — four anarchists were hanged, and May 1 became International Workers\' Day everywhere except the United States, which chose a different date to avoid the radical association. Strikes, some involving hundreds of thousands of workers, forced concessions: shorter hours, minimum ages for child workers, workplace safety regulations, and eventually the eight-hour day. The labor movement didn\'t just improve working conditions — it created the modern middle class and demonstrated that organized collective action could shift the balance of power between capital and labor.',
    facts: [
      'The Haymarket bombing of 1886 in Chicago led to the creation of May Day (International Workers\' Day) — celebrated worldwide except in the U.S., which chose Labor Day in September instead.',
      'The match girls\' strike of 1888 in London, led by women and girls who developed "phossy jaw" from toxic phosphorus, is considered a turning point in British labor history.',
      'The eight-hour workday, first proposed by Robert Owen in 1817 with the slogan "Eight hours labour, eight hours recreation, eight hours rest," took over a century to become law.',
    ],
    source:
      'Thompson, E. P. (1963). The Making of the English Working Class. Victor Gollancz.',
    image: 'https://commons.wikimedia.org/wiki/File:Haymarket_affair.jpg',
    imageAlt: 'Illustration of the Haymarket affair in Chicago, 1886, a pivotal moment in labor movement history',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '1884 CE',
    title: 'The Berlin Conference: Carving Up Africa Over Dinner',
    brief:
      'European diplomats sat around a table in Berlin and divided an entire continent — without inviting a single African.',
    detail:
      'From November 1884 to February 1885, representatives of fourteen European nations gathered in Otto von Bismarck\'s Berlin chancellery to formalize the rules for colonizing Africa. No African was invited. The conference didn\'t actually divide Africa — that had been happening through bilateral deals and military conquest for years — but it established the ground rules. Any European nation could claim African territory simply by notifying the others and establishing "effective occupation." Existing treaties with African leaders were ignored. Rivers were declared open to international trade and navigation. The conference\'s most lasting damage was cartographic: borders drawn along lines of longitude and latitude, following rivers and mountain ranges but ignoring ethnic, linguistic, and cultural realities, divided over 190 cultural groups. These arbitrary boundaries, designed for European administrative convenience, became the borders of independent African nations in the 1960s and remain the source of ethnic conflicts, civil wars, and political instability to this day.',
    facts: [
      'The 14 nations at the Berlin Conference divided Africa among themselves — no African leaders, rulers, or representatives were invited or consulted.',
      'Over 30% of African borders today are straight lines — drawn by European diplomats with rulers, cutting through communities that had existed together for centuries.',
      'The conference gave King Leopold II personal ownership of the Congo — an area 76 times the size of Belgium — as his private property, not a Belgian colony.',
    ],
    source:
      'Wesseling, H. L. (1996). Divide and Rule: The Partition of Africa, 1880-1914. Praeger.',
    image: 'https://commons.wikimedia.org/wiki/File:Kongokonferenz.jpg',
    imageAlt: 'Painting depicting the Berlin Conference of 1884-1885, where European powers partitioned Africa',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '1892 CE',
    title: 'Ellis Island Opens: The Gateway to America',
    brief:
      'Over 12 million immigrants entered America through a single island — transforming the nation forever in 62 years.',
    detail:
      'On January 1, 1892, 15-year-old Annie Moore from County Cork, Ireland, became the first immigrant processed at the Ellis Island Federal Immigration Station in New York Harbor. Over the next 62 years, more than 12 million people would pass through its doors — Italians, Jews, Poles, Greeks, Irish, and dozens of other groups fleeing poverty, persecution, and war. The processing was brisk: most immigrants passed through in three to five hours, subjected to medical examinations (the dreaded eye exam for trachoma used a buttonhook to flip eyelids) and legal inspections. About 2% were denied entry and sent back — earning Ellis Island the nickname "The Island of Tears." The immigrants who passed through transformed America. They built the cities, manned the factories, created cultural institutions, and eventually produced children and grandchildren who would become presidents, artists, scientists, and titans of industry. Over 100 million Americans — roughly a third of the population — can trace their ancestry through Ellis Island.',
    facts: [
      'Over 100 million living Americans — roughly one-third of the U.S. population — can trace their ancestry to someone who passed through Ellis Island.',
      'The dreaded medical inspection used a buttonhook to flip immigrants\' eyelids to check for trachoma — those who failed were marked with chalk and faced deportation.',
      'The myth that names were changed at Ellis Island is largely false — immigration inspectors worked from ship manifests and rarely altered names; changes usually happened at embarkation.',
    ],
    source:
      'Cannato, V. J. (2009). American Passage: The History of Ellis Island. Harper.',
    image: 'https://commons.wikimedia.org/wiki/File:Ellis_island_1902.jpg',
    imageAlt: 'Photograph of the Ellis Island immigration station in New York Harbor, circa 1902',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '1895 CE',
    title: 'X-Rays: Seeing Through Flesh',
    brief:
      'Wilhelm Rontgen accidentally photographed his wife\'s skeleton — and she thought she was looking at her own death.',
    detail:
      'On November 8, 1895, German physicist Wilhelm Rontgen was experimenting with cathode rays in a darkened laboratory when he noticed a fluorescent screen across the room glowing despite being shielded from the tube. Something was passing through solid matter. Over the next weeks, Rontgen systematically investigated this new form of radiation, which he named "X-rays" because their nature was unknown. On December 22, he took the most famous medical image in history: a photograph of his wife Anna\'s left hand, showing her bones and wedding ring with startling clarity. Anna reportedly exclaimed, "I have seen my death!" The discovery electrified the world. Within months, doctors were using X-rays to find bullets, diagnose fractures, and detect tumors. The speed of adoption was unprecedented — no medical technology in history moved from laboratory discovery to clinical use as rapidly. Rontgen won the first Nobel Prize in Physics in 1901 and refused to patent his discovery, believing that medical advances should belong to humanity.',
    facts: [
      'Rontgen refused to patent X-ray technology, believing it should be freely available — he donated his Nobel Prize money to his university and died in near-poverty during postwar inflation.',
      'Within months of the discovery, "X-ray proof" underwear was marketed to Victorian women terrified that the new rays could see through clothing.',
      'The dangers of X-ray exposure weren\'t immediately understood — early researchers developed radiation burns, cancers, and amputations from unshielded experimentation.',
    ],
    source:
      'Glasser, O. (1993). Wilhelm Conrad Rontgen and the Early History of the Roentgen Rays. Norman Publishing.',
    image: 'https://commons.wikimedia.org/wiki/File:First_medical_X-ray_by_Wilhelm_R%C3%B6ntgen_of_his_wife_Anna_Bertha_Ludwig%27s_hand_-_18951222.gif',
    imageAlt: 'The first medical X-ray photograph, showing the bones of Anna Rontgen\'s hand with her wedding ring visible',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '1848 CE',
    title: 'Seneca Falls: The Beginning of Women\'s Rights',
    brief:
      'Three hundred people in a small New York town declared that women are people too — and the world has been arguing about it ever since.',
    detail:
      'On July 19-20, 1848, roughly 300 people gathered at the Wesleyan Chapel in Seneca Falls, New York, for the first women\'s rights convention in American history. Elizabeth Cady Stanton, the primary organizer, presented the "Declaration of Sentiments," deliberately modeled on the Declaration of Independence: "We hold these truths to be self-evident: that all men and women are created equal." The document listed eighteen grievances, from women\'s inability to vote to their exclusion from higher education and most professions. Of the twelve resolutions proposed, only the demand for women\'s suffrage was controversial — even some supporters thought it went too far. It passed by a narrow margin, largely thanks to the support of Frederick Douglass, the only African American at the convention. Sixty-eight women and thirty-two men signed the declaration. It took another 72 years — until the 19th Amendment in 1920 — for American women to gain the right to vote. Stanton died in 1902, eighteen years before seeing her life\'s work achieved.',
    facts: [
      'Elizabeth Cady Stanton deliberately modeled the Declaration of Sentiments on the Declaration of Independence, adding "and women" to Jefferson\'s language about equality.',
      'Frederick Douglass was the most prominent male supporter of women\'s suffrage at Seneca Falls — his newspaper editorial supporting the convention helped legitimize the movement.',
      'It took 72 years from Seneca Falls (1848) to the 19th Amendment (1920) — of the signers of the Declaration of Sentiments, only Charlotte Woodward lived to vote.',
    ],
    source:
      'Wellman, J. (2004). The Road to Seneca Falls: Elizabeth Cady Stanton and the First Woman\'s Rights Convention. University of Illinois Press.',
    image: 'https://commons.wikimedia.org/wiki/File:Elizabeth_Cady_Stanton.jpg',
    imageAlt: 'Photograph of Elizabeth Cady Stanton, organizer of the Seneca Falls Convention and pioneer of women\'s rights',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '1853–1856 CE',
    title: 'The Crimean War: Florence Nightingale and Modern Nursing',
    brief:
      'A war that killed 600,000 soldiers is remembered mostly for one nurse who proved that sanitation saves more lives than surgery.',
    detail:
      'The Crimean War (1853-1856) pitted Britain, France, and the Ottoman Empire against Russia in a conflict over influence in the declining Ottoman territories. The war itself was a catalogue of military incompetence — the Charge of the Light Brigade became the enduring symbol of brave soldiers sacrificed through stupid orders. But the war\'s most lasting legacy came from Florence Nightingale, who arrived at the British military hospital in Scutari, Turkey, with 38 nurses in November 1854. She found soldiers dying not from wounds but from infection, cholera, and typhus caused by filthy conditions. Nightingale imposed sanitary reforms — clean water, fresh air, proper nutrition, laundry — and mortality rates dropped from 42% to 2%. She used statistical analysis (including innovative polar area diagrams) to prove that sanitation, not medicine, was the key to survival. Her work founded modern professional nursing, transformed military and civilian hospital care, and demonstrated that data-driven reform could save lives on an industrial scale.',
    facts: [
      'Nightingale reduced hospital mortality from 42% to 2% primarily through sanitation — clean water and fresh air saved more soldiers than any medical treatment available.',
      'She invented the "polar area diagram" (a type of pie chart) to convince politicians that sanitary reform mattered — making her a pioneer of statistical visualization.',
      'Mary Seacole, a Jamaican-born nurse, also served in the Crimea at her own expense and ran a "British Hotel" near the front lines — she was largely forgotten until recently.',
    ],
    source:
      'Bostridge, M. (2008). Florence Nightingale: The Making of an Icon. Farrar, Straus and Giroux.',
    image: 'https://commons.wikimedia.org/wiki/File:Florence_Nightingale_(H_Hering_NPG_x82368).jpg',
    imageAlt: 'Photograph of Florence Nightingale, founder of modern nursing',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '1871 CE',
    title: 'The Paris Commune: 72 Days of Revolution',
    brief:
      'Parisian workers seized control of their city and created a radical democratic government — the French army crushed it in a week of slaughter.',
    detail:
      'On March 18, 1871, the citizens of Paris rose against the French national government in the aftermath of France\'s humiliating defeat in the Franco-Prussian War. For 72 days, the Paris Commune governed the city as a radical democratic experiment. The Commune separated church and state, remitted rents, gave workers the right to take over businesses abandoned by their owners, and began planning secular, universal education. Women played prominent roles — the "petroleuses" (women fighters) became both icons and bogeymen. But the experiment was brutally short-lived. The French army besieged Paris, and during "Bloody Week" (May 21-28), government troops fought their way through the city street by street. An estimated 10,000-20,000 Communards were killed — many summarily executed after surrender. The Commune became a foundational event for the socialist and communist movements. Marx called it the first example of a working-class government. Its memory haunted French politics for generations and inspired revolutionaries from Lenin to Mao.',
    facts: [
      'During "Bloody Week," the French army killed an estimated 10,000-20,000 Communards — more Parisians died in one week than in the entire Franco-Prussian War.',
      'The Commune separated church and state, cancelled rents accumulated during the siege, and mandated equal pay for male and female teachers — revolutionary measures for 1871.',
      'Karl Marx\'s "The Civil War in France" analyzed the Commune as the first dictatorship of the proletariat — Lenin read it obsessively before the Russian Revolution.',
    ],
    source:
      'Merriman, J. (2014). Massacre: The Life and Death of the Paris Commune. Basic Books.',
    image: 'https://commons.wikimedia.org/wiki/File:Barricade_Paris_1871_by_Pierre-Ambrose_Richebourg.jpg',
    imageAlt: 'Photograph of a barricade during the Paris Commune of 1871',
    imageCredit: 'Wikimedia Commons',
  },
];

// ═══════════════════════════════════════════════════════════════════════════════
// ERA 10: WORLD WARS (1900 – 1950 CE) — 29 NEW EVENTS
// Existing events: Wright Brothers, WWI, Russian Revolution, Women's Suffrage,
//   Great Depression, Rise of Fascism, WWII, Holocaust, Atomic Bombs, UN
// ═══════════════════════════════════════════════════════════════════════════════

export const newEventsEra10: HistoricalEvent[] = [
  {
    date: '1905 CE',
    title: 'Einstein\'s Miracle Year: Four Papers That Rewrote Physics',
    brief:
      'A 26-year-old patent clerk published four papers that destroyed classical physics — while processing other people\'s inventions.',
    detail:
      'In 1905, Albert Einstein was a 26-year-old patent examiner in Bern, Switzerland, who had been rejected for academic positions. He had no laboratory, no research assistants, and no institutional affiliation. In that single year, he published four papers that fundamentally rewrote the laws of physics. The first explained the photoelectric effect using quantum theory (winning him the Nobel Prize in 1921). The second proved the existence of atoms through Brownian motion. The third introduced special relativity, showing that time and space are relative and that nothing can exceed the speed of light. The fourth derived E=mc2, the most famous equation in history, revealing that mass and energy are interchangeable — the insight that would eventually make nuclear weapons possible. Any one of these papers would have secured Einstein\'s reputation. Together, they constituted the most productive year in the history of science. He changed everything, and he did it during his lunch breaks.',
    facts: [
      'Einstein published all four revolutionary papers while working full-time as a patent clerk — he called his job at the patent office "that worldly cloister where I hatched my most beautiful ideas."',
      'Einstein\'s Nobel Prize was for the photoelectric effect, not relativity — the Nobel committee considered relativity too controversial at the time.',
      'Einstein\'s first wife, Mileva Maric, was a gifted physicist herself — the extent of her contribution to the 1905 papers remains debated among historians.',
    ],
    source:
      'Isaacson, W. (2007). Einstein: His Life and Universe. Simon & Schuster.',
    image: 'https://commons.wikimedia.org/wiki/File:Einstein_patentoffice.jpg',
    imageAlt: 'Photograph of Albert Einstein as a young patent clerk in Bern, Switzerland, circa 1905',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '1910–1920 CE',
    title: 'The Mexican Revolution: When the Farmers Fought Back',
    brief:
      'Mexico\'s peasants and workers rose against a 30-year dictatorship — and the revolution devoured its own leaders for a decade.',
    detail:
      'The Mexican Revolution began in 1910 as an uprising against Porfirio Diaz, who had ruled Mexico as a dictator for 30 years while foreign companies owned most of the country\'s resources and landless peasants starved. What started as a political revolt became a full-scale social revolution when Emiliano Zapata in the south and Pancho Villa in the north mobilized armies of peasants demanding land reform. Zapata\'s slogan — "Tierra y Libertad" (Land and Liberty) — became the revolution\'s rallying cry. The violence was staggering: an estimated 1-2 million Mexicans died in a decade of civil war, from a population of 15 million. The revolution consumed its leaders: Zapata was assassinated in 1919, Villa in 1923, President Madero in 1913, and President Carranza in 1920. The 1917 Constitution that emerged was one of the world\'s most progressive — mandating land reform, workers\' rights, and secular education — though its promises took decades to fulfill.',
    facts: [
      'The Mexican Revolution killed roughly 1-2 million people from a population of 15 million — proportionally one of the deadliest conflicts of the 20th century.',
      'Mexico\'s 1917 Constitution was the first in the world to guarantee social rights — including labor rights, land reform, and secular education — predating the Soviet constitution.',
      'Pancho Villa was so famous that he signed a contract with a Hollywood film company to film his battles — the first time a war was staged partly for the cameras.',
    ],
    source:
      'Knight, A. (1986). The Mexican Revolution (2 vols.). Cambridge University Press.',
    image: 'https://commons.wikimedia.org/wiki/File:Emiliano_Zapata4.jpg',
    imageAlt: 'Photograph of Emiliano Zapata, revolutionary leader and champion of agrarian reform in Mexico',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '1915 CE',
    title: 'The Armenian Genocide: The Crime That Named a Crime',
    brief:
      'The Ottoman Empire systematically murdered 1.5 million Armenians — then the world forgot, inspiring Hitler to ask, "Who remembers the Armenians?"',
    detail:
      'Beginning on April 24, 1915, the Ottoman government systematically deported and murdered the Armenian population of Anatolia. Armenian intellectuals, community leaders, and professionals were rounded up and killed first, decapitating the community\'s leadership. Then entire populations were forced on death marches into the Syrian desert, where they perished from exhaustion, starvation, dehydration, and mass shootings. An estimated 1.5 million Armenians were killed — roughly 75% of the Ottoman Armenian population. The genocide was meticulously organized by the Committee of Union and Progress (Young Turks), using telegraph networks to coordinate deportations across the empire. International observers, including the American ambassador Henry Morgenthau, documented the atrocities and pleaded with the Ottoman government to stop. The world expressed horror — and did nothing. Raphael Lemkin, the Polish-Jewish lawyer who later coined the word "genocide," was partly inspired by the Armenian case. Turkey officially denies that the killings constituted genocide to this day.',
    facts: [
      'Hitler reportedly said before invading Poland in 1939: "Who, after all, speaks today of the annihilation of the Armenians?" — using the forgotten genocide as justification.',
      'Raphael Lemkin coined the word "genocide" in 1944 partly inspired by the Armenian case — he combined Greek "genos" (race) with Latin "cide" (killing).',
      'Turkey officially denies the Armenian Genocide to this day, making it one of the most contentious questions in modern diplomatic relations.',
    ],
    source:
      'Akçam, T. (2006). A Shameful Act: The Armenian Genocide and the Question of Turkish Responsibility. Metropolitan Books.',
    image: 'https://commons.wikimedia.org/wiki/File:Morgenthau336.jpg',
    imageAlt: 'Photograph of Armenian deportees during the genocide, documented by Ambassador Henry Morgenthau',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '1916 CE',
    title: 'The Battle of Verdun: Hell on Earth',
    brief:
      'Germany tried to "bleed France white" at Verdun. Both sides bled — 700,000 casualties for zero territorial gain.',
    detail:
      'The Battle of Verdun (February-December 1916) was the longest single battle in World War I and one of the most devastating in human history. German Chief of Staff Erich von Falkenhayn conceived it as a strategy of attrition: attack a fortified position that the French could not afford to abandon and "bleed France white" through relentless bombardment. It worked — on both sides. Over 10 months, the two armies fired approximately 60 million artillery shells at each other in an area barely 10 miles wide. The landscape was pulverized beyond recognition. Soldiers described the terrain as a moonscape of craters, mud, and decomposing bodies. An estimated 700,000 men were killed or wounded — roughly 350,000 on each side. At the end, the front lines were virtually unchanged. Verdun became a symbol of the futility and horror of industrialized warfare. The ossuary at Douaumont contains the bones of approximately 130,000 unidentified soldiers — French and German mixed together, indistinguishable in death.',
    facts: [
      'Approximately 60 million artillery shells were fired at Verdun — the bombardment was so intense that 100 years later, unexploded ordnance still makes parts of the battlefield uninhabitable.',
      'The ossuary at Douaumont contains the remains of roughly 130,000 unidentified soldiers — French and German bones mixed together, impossible to separate.',
      'The "Sacred Way" — the only road supplying French forces at Verdun — carried 3,500 trucks per day, one every 14 seconds, for 10 months straight.',
    ],
    source:
      'Ousby, I. (2002). The Road to Verdun: World War I\'s Most Momentous Battle and the Folly of Nationalism. Doubleday.',
    image: 'https://commons.wikimedia.org/wiki/File:French_87th_Regiment_Cote_34_Verdun_1916.jpg',
    imageAlt: 'French soldiers of the 87th Regiment in a trench at Verdun, 1916',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '1918–1920 CE',
    title: 'The Spanish Flu: The Pandemic That Killed More Than War',
    brief:
      'A mysterious influenza killed 50-100 million people worldwide — more than both World Wars combined — and then vanished from public memory.',
    detail:
      'The 1918 influenza pandemic infected an estimated one-third of the world\'s population and killed between 50 and 100 million people — at least three times more than World War I, which was still raging when the first wave hit. The virus was unusual in targeting healthy young adults rather than the elderly and children, producing a distinctive "W-shaped" mortality curve. Its origins remain debated — despite its name, Spain was not the source but simply the first country to report it honestly, since wartime censorship suppressed news in belligerent nations. The second wave in autumn 1918 was the deadliest, killing people within hours of symptom onset. In Philadelphia, 4,597 people died in a single week. Bodies piled in streets because there weren\'t enough coffins or gravediggers. Cities that imposed early quarantines and banned public gatherings (like St. Louis) had significantly lower death rates than those that didn\'t (like Philadelphia). Despite killing more people than any event in modern history, the pandemic was largely forgotten for decades — overshadowed by the war.',
    facts: [
      'The Spanish flu killed an estimated 50-100 million people worldwide — more than both World Wars combined and roughly 3-5% of the global population.',
      'The virus was called "Spanish flu" not because it originated in Spain, but because neutral Spain reported it honestly while warring nations censored their press.',
      'The 1918 pandemic killed healthy young adults disproportionately — a medical mystery explained decades later as a "cytokine storm" where strong immune systems overreacted.',
    ],
    source:
      'Barry, J. M. (2004). The Great Influenza: The Story of the Deadliest Pandemic in History. Viking.',
    image: 'https://commons.wikimedia.org/wiki/File:Emergency_hospital_during_Influenza_epidemic,_Camp_Funston,_Kansas_-_NCP_1603.jpg',
    imageAlt: 'Emergency hospital ward at Camp Funston, Kansas during the 1918 Spanish flu pandemic',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '1919 CE',
    title: 'The Treaty of Versailles: The Peace That Failed',
    brief:
      'The victors of World War I imposed a peace so punitive it guaranteed another war — exactly as the economists predicted.',
    detail:
      'The Treaty of Versailles, signed on June 28, 1919, was supposed to end the Great War and create lasting peace. Instead, it planted the seeds of an even greater catastrophe. Germany was forced to accept sole responsibility for the war (the "war guilt clause"), pay 132 billion gold marks in reparations (roughly $442 billion in today\'s currency), surrender 13% of its territory and 10% of its population, and reduce its military to 100,000 men with no air force or submarines. John Maynard Keynes, the British economist who attended the conference, resigned in protest and published The Economic Consequences of the Peace, warning that the treaty would destabilize Germany and lead to another war. He was prophetically right. The reparations crippled the German economy, fueled hyperinflation and mass unemployment, and created the perfect conditions for Hitler\'s rise. French Marshal Ferdinand Foch looked at the treaty and declared: "This is not a peace. It is an armistice for twenty years." Germany invaded Poland almost exactly twenty years later.',
    facts: [
      'French Marshal Foch looked at the Treaty of Versailles and predicted: "This is not a peace. It is an armistice for twenty years." Germany invaded Poland 20 years and 65 days later.',
      'Germany\'s reparations were so enormous that the final payment wasn\'t made until October 3, 2010 — 92 years after the war ended.',
      'John Maynard Keynes predicted in 1919 that the treaty would destabilize Germany and lead to another war — his bestselling book made him the most famous economist in the world.',
    ],
    source:
      'MacMillan, M. (2001). Paris 1919: Six Months That Changed the World. Random House.',
    image: 'https://commons.wikimedia.org/wiki/File:Treaty_of_Versailles_Signing,_Hall_of_Mirrors.jpg',
    imageAlt: 'The signing of the Treaty of Versailles in the Hall of Mirrors, June 28, 1919',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '1920–1933 CE',
    title: 'The Roaring Twenties: Dancing on the Volcano',
    brief:
      'The world partied like there was no tomorrow — then the stock market crashed and proved them right.',
    detail:
      'The 1920s were a decade of intoxicating contradictions. The trauma of World War I and the Spanish Flu gave way to a frantic pursuit of pleasure, modernity, and excess. In America, Prohibition banned alcohol and accidentally created organized crime. Jazz, born in African American communities, conquered the world and gave the era its soundtrack. Women bobbed their hair, shortened their skirts, and demanded social freedom — the "flappers" scandalized their parents exactly as they intended. The Harlem Renaissance produced an explosion of Black art, literature, and music. F. Scott Fitzgerald captured the era\'s glamour and emptiness in The Great Gatsby. Meanwhile, new consumer technologies — radio, cinema, automobiles — created a mass culture that unified (and homogenized) national identities. But beneath the glitter, the economy was building on sand. Stock market speculation, easy credit, and agricultural overproduction created a bubble of unprecedented fragility. When the music stopped on Black Tuesday, October 29, 1929, the entire system collapsed.',
    facts: [
      'Prohibition (1920-1933) was such a disaster that alcohol consumption barely decreased while organized crime exploded — Al Capone earned $60 million annually from bootlegging alone.',
      'The Harlem Renaissance was arguably the most concentrated creative explosion in American history — Langston Hughes, Zora Neale Hurston, Duke Ellington, and Louis Armstrong all rose to prominence in the same neighborhood.',
      'Radio went from a hobbyist curiosity to a mass medium in five years — by 1930, 40% of American homes had a radio, creating the first truly national audience.',
    ],
    source:
      'Dumenil, L. (1995). The Modern Temper: American Culture and Society in the 1920s. Hill and Wang.',
    image: 'https://commons.wikimedia.org/wiki/File:LouisArmstrong-restored.jpg',
    imageAlt: 'Portrait photograph of Louis Armstrong, the iconic jazz musician who defined the sound of the 1920s',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '1919–1948 CE',
    title: 'Gandhi and the Salt March: An Empire Defeated by Walking',
    brief:
      'A thin man in a loincloth walked 240 miles to pick up salt — and brought the British Empire to its knees.',
    detail:
      'Mohandas Karamchand Gandhi transformed the Indian independence movement through a radical idea: nonviolent resistance (satyagraha) could defeat armed imperial power. On March 12, 1930, Gandhi and 78 followers began a 240-mile march from Sabarmati Ashram to the coastal village of Dandi, where Gandhi would make salt from seawater in deliberate violation of British law. The Salt Act, which gave Britain a monopoly on salt production and taxation, affected every Indian. By the time Gandhi reached Dandi on April 5, thousands had joined him. His simple act of picking up salt crystals ignited a nationwide campaign of civil disobedience. Over 60,000 Indians were arrested. International press coverage of British police brutally beating peaceful protesters generated worldwide sympathy. Gandhi was arrested, released, arrested again, negotiated, fasted, and organized — for nearly two more decades. India won independence on August 15, 1947. Gandhi was assassinated on January 30, 1948, by a Hindu extremist who opposed his advocacy for Muslim-Hindu unity.',
    facts: [
      'Gandhi\'s Salt March covered 240 miles over 24 days — by the time he reached Dandi, the march had grown from 78 followers to thousands.',
      'Gandhi was assassinated on January 30, 1948, by Nathuram Godse, a Hindu extremist who shot him three times at point-blank range during an evening prayer meeting.',
      'Martin Luther King Jr. directly credited Gandhi as his primary inspiration — he visited India in 1959 and called the trip "one of the most rewarding experiences of my life."',
    ],
    source:
      'Guha, R. (2018). Gandhi: The Years That Changed the World, 1914-1948. Alfred A. Knopf.',
    image: 'https://commons.wikimedia.org/wiki/File:Salt_March.jpg',
    imageAlt: 'Mahatma Gandhi leading the Salt March to Dandi in 1930',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '1928 CE',
    title: 'Penicillin: The Mold That Saved Millions',
    brief:
      'Alexander Fleming forgot to clean a petri dish, noticed mold killing bacteria, shrugged, and accidentally discovered the most important medicine in history.',
    detail:
      'In September 1928, Scottish bacteriologist Alexander Fleming returned from vacation to his messy laboratory at St. Mary\'s Hospital in London and noticed something strange: a petri dish of Staphylococcus bacteria had been contaminated by a mold, and the bacteria around the mold were dead. Instead of throwing it out, Fleming investigated. The mold — Penicillium notatum — was producing a substance that killed bacteria. Fleming published his findings but couldn\'t purify the compound and largely abandoned the research. It took another decade before Howard Florey and Ernst Boris Chain at Oxford University figured out how to produce penicillin in quantities large enough for clinical use. By D-Day in 1944, the Allies had enough penicillin to treat every wounded soldier. The antibiotic revolution that followed has saved an estimated 200 million lives. Fleming, Florey, and Chain shared the 1945 Nobel Prize. Fleming, characteristically self-deprecating, said: "One sometimes finds what one is not looking for."',
    facts: [
      'Penicillin has saved an estimated 200 million lives since its development — making it arguably the single most consequential medicine in human history.',
      'Fleming didn\'t actually develop penicillin into a usable drug — Florey and Chain at Oxford did the crucial work of purification, but Fleming got most of the public credit.',
      'By D-Day in June 1944, U.S. pharmaceutical companies were producing 2.3 million doses of penicillin per month — enough to treat every wounded Allied soldier.',
    ],
    source:
      'Lax, E. (2004). The Mold in Dr. Florey\'s Coat: The Story of the Penicillin Miracle. Henry Holt.',
    image: 'https://commons.wikimedia.org/wiki/File:Grubb_alexander_fleming.jpg',
    imageAlt: 'Alexander Fleming in his laboratory at St. Mary\'s Hospital where he discovered penicillin',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '1928–1932 CE',
    title: 'Stalin\'s Five-Year Plans: Industrialization by Terror',
    brief:
      'The Soviet Union industrialized in a decade — at the cost of millions of lives lost to famine, forced labor, and execution.',
    detail:
      'In 1928, Joseph Stalin launched the first Five-Year Plan, an audacious attempt to transform the Soviet Union from an agricultural backwater into an industrial superpower. The results were paradoxically both spectacular and catastrophic. Steel production quadrupled. Entire cities were built from nothing — Magnitogorsk, modeled on Gary, Indiana, rose from empty steppe to major industrial center in three years. The Dnieper Dam became the largest hydroelectric facility in the world. But the human cost was unfathomable. To fund industrialization, Stalin forcibly collectivized agriculture, seizing land from peasant farmers and creating state-run collective farms. Peasants who resisted — especially the "kulaks," or prosperous farmers — were deported, imprisoned, or executed. When Ukraine resisted collectivization, Stalin engineered a famine (the Holodomor) that killed an estimated 3.5-7.5 million Ukrainians in 1932-1933. The Gulag prison camp system provided slave labor for mines, canals, and construction projects. The Soviet Union industrialized — but the foundation was built on bones.',
    facts: [
      'The Holodomor (1932-1933) killed an estimated 3.5-7.5 million Ukrainians through engineered famine — grain was confiscated while people starved, and borders were sealed to prevent escape.',
      'Magnitogorsk was built from nothing in three years — American engineers helped design it, modeling the city on Gary, Indiana, as the Soviets lacked industrial expertise.',
      'The Gulag system held an estimated 18 million prisoners between 1929 and 1953 — an average of 1.5 million at any given time, providing slave labor for industrialization.',
    ],
    source:
      'Applebaum, A. (2003). Gulag: A History. Doubleday.',
    image: 'https://commons.wikimedia.org/wiki/File:DneproGES.jpg',
    imageAlt: 'The Dnieper Hydroelectric Station (DneproGES), a showpiece of Soviet industrialization',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '1936–1939 CE',
    title: 'The Spanish Civil War: Democracy\'s Dress Rehearsal for Disaster',
    brief:
      'Spain became the testing ground for World War II — and the world watched democracy lose.',
    detail:
      'On July 17, 1936, Spanish military officers led by General Francisco Franco launched a coup against Spain\'s elected Republican government. The resulting civil war lasted three years, killed an estimated 500,000 people, and became a proxy war for the coming global conflict. Hitler and Mussolini sent troops, tanks, and aircraft to support Franco\'s Nationalists. Stalin sent advisors and weapons to the Republicans. The Western democracies — Britain, France, and the United States — maintained official neutrality, effectively abandoning Spanish democracy. The war attracted international volunteers: the International Brigades brought roughly 35,000 idealists from 50 countries to fight for the Republic. The war previewed World War II\'s horrors: the German Luftwaffe\'s bombing of Guernica on April 26, 1937, killed hundreds of civilians and inspired Picasso\'s most famous painting. Franco won in April 1939 and ruled as dictator until his death in 1975. The war\'s lesson was clear: the democracies\' failure to confront fascism in Spain only emboldened Hitler and Mussolini.',
    facts: [
      'The bombing of Guernica in 1937 — which killed hundreds of civilians — was the first large-scale aerial bombardment of a civilian population in history.',
      'George Orwell fought in Spain and wrote Homage to Catalonia about his experience — he was shot through the throat by a sniper and barely survived.',
      'Picasso painted Guernica in response to the bombing — the 25-foot mural became the 20th century\'s most powerful anti-war statement.',
    ],
    source:
      'Beevor, A. (2006). The Battle for Spain: The Spanish Civil War, 1936-1939. Penguin.',
    image: 'https://commons.wikimedia.org/wiki/File:Guernica_Ruins.jpg',
    imageAlt: 'Ruins of Guernica after the German Luftwaffe bombing in April 1937',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '1941 CE',
    title: 'Pearl Harbor: The Attack That United America',
    brief:
      'Japan launched a surprise attack on the U.S. Pacific fleet — and woke up a sleeping giant that would crush them.',
    detail:
      'At 7:48 a.m. on December 7, 1941, 353 Japanese aircraft attacked the American naval base at Pearl Harbor, Hawaii, in a devastating surprise assault. The attack lasted roughly two hours and sank or damaged 19 ships — including eight battleships — destroyed 188 aircraft, and killed 2,403 Americans. Japan\'s strategic goal was to cripple the Pacific Fleet long enough to conquer Southeast Asia\'s oil and rubber resources without American interference. Tactically, it was a stunning success. Strategically, it was catastrophic. The attack unified a deeply divided American public overnight. Isolationism, which had kept the United States out of the war for two years despite President Roosevelt\'s sympathies, evaporated in hours. Congress declared war with only one dissenting vote — Representative Jeannette Rankin of Montana, a pacifist who had also voted against entering World War I. Admiral Isoroku Yamamoto, who had planned the attack, reportedly said: "I fear all we have done is to awaken a sleeping giant and fill him with a terrible resolve." He was right.',
    facts: [
      'Yamamoto\'s famous quote about "awakening a sleeping giant" may be apocryphal — it appears in the 1970 film Tora! Tora! Tora! but has no verified historical source.',
      'The only member of Congress to vote against declaring war was Jeannette Rankin, who said: "As a woman I can\'t go to war, and I refuse to send anyone else."',
      'Three aircraft carriers that would have been prime targets were fortuitously absent from Pearl Harbor — their survival proved decisive in the Pacific War.',
    ],
    source:
      'Prange, G. W. (1981). At Dawn We Slept: The Untold Story of Pearl Harbor. McGraw-Hill.',
    image: 'https://commons.wikimedia.org/wiki/File:USSArizona_PearlHarbor.jpg',
    imageAlt: 'The USS Arizona burning after the Japanese attack on Pearl Harbor, December 7, 1941',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '1942–1943 CE',
    title: 'Stalingrad: The Battle That Broke the Wehrmacht',
    brief:
      'Two million soldiers fought over a city, house by house, room by room — and the German army never recovered.',
    detail:
      'The Battle of Stalingrad (August 1942-February 1943) was the bloodiest battle in human history. An estimated 2 million soldiers fought over a ruined city on the Volga River, and roughly 1.8 million were killed, wounded, or captured on both sides combined. The fighting was medieval in its intimacy — soldiers fought room to room, floor to floor, sometimes hearing the enemy breathing through walls. Soviet snipers became legends; Vasily Zaitsev reportedly killed over 200 Germans. Hitler refused to allow the 6th Army to retreat, and on November 19, 1942, the Soviets launched Operation Uranus, encircling 300,000 German and Axis soldiers. Field Marshal Friedrich Paulus surrendered on February 2, 1943, the first German field marshal to do so. The psychological impact was shattering. Stalingrad proved that the Wehrmacht could be beaten, and it shifted the war\'s momentum irreversibly to the East. Germany would never again launch a major offensive. The road to Berlin began in the frozen rubble of Stalingrad.',
    facts: [
      'Total casualties at Stalingrad exceeded 1.8 million — making it the deadliest battle in human history, with more killed in five months than in many entire wars.',
      'The average life expectancy of a Soviet soldier newly arrived at Stalingrad was less than 24 hours.',
      'Friedrich Paulus was the first German field marshal in history to surrender — Hitler had promoted him partly hoping he would commit suicide rather than be captured.',
    ],
    source:
      'Beevor, A. (1998). Stalingrad: The Fateful Siege, 1942-1943. Viking.',
    image: 'https://commons.wikimedia.org/wiki/File:RIAN_archive_44732_Soviet_soldiers_attack_house.jpg',
    imageAlt: 'Soviet soldiers storming a building during the Battle of Stalingrad, 1942',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '1944 CE',
    title: 'D-Day: The Longest Day',
    brief:
      'The largest amphibious invasion in history landed 156,000 troops on five beaches in Normandy — the beginning of the end for Hitler.',
    detail:
      'On June 6, 1944, Allied forces launched Operation Overlord, the largest amphibious assault in history. Over 156,000 troops from the United States, Britain, Canada, and other nations crossed the English Channel and landed on five beaches along a 50-mile stretch of the Normandy coast. The operation involved 5,000 ships, 11,000 aircraft, and years of meticulous planning, including an elaborate deception operation (Operation Fortitude) that convinced the Germans the real invasion would target Calais. The fighting was brutal. At Omaha Beach, American soldiers faced withering German fire from fortified cliffs — casualties exceeded 2,000 in the first hours. Airborne divisions dropped behind enemy lines in darkness, scattered by wind and antiaircraft fire, fighting in isolated groups. Supreme Commander Dwight Eisenhower had drafted two announcements: one for success, one for failure. In his pocket he carried a note accepting full responsibility if the invasion failed. By day\'s end, the Allies had established a beachhead. Within a month, over a million troops had landed. Paris was liberated on August 25.',
    facts: [
      'Eisenhower drafted a message accepting blame for D-Day\'s failure: "If any blame attaches to the attempt, it is mine alone" — he kept it in his pocket throughout the invasion.',
      'The tide at Omaha Beach was so strong that soldiers who fell off landing craft drowned under the weight of their 60-pound packs.',
      'The deception operation was so effective that even after D-Day, Hitler held two armored divisions in reserve at Calais for weeks, expecting the "real" invasion there.',
    ],
    source:
      'Ambrose, S. E. (1994). D-Day: June 6, 1944: The Climactic Battle of World War II. Simon & Schuster.',
    image: 'https://commons.wikimedia.org/wiki/File:Into_the_Jaws_of_Death_23-0455M_edit.jpg',
    imageAlt: 'American troops wading through water toward Omaha Beach on D-Day, June 6, 1944',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '1920s–1940s CE',
    title: 'The Bauhaus: Design That Changed Everything You Touch',
    brief:
      'A German art school lasted only 14 years before the Nazis shut it down — and it redesigned the modern world.',
    detail:
      'The Bauhaus school, founded by architect Walter Gropius in Weimar in 1919, existed for only 14 years before the Nazis closed it in 1933. In that brief span, it revolutionized architecture, furniture, typography, and industrial design — essentially inventing the concept of modern design. The Bauhaus rejected decorative ornamentation in favor of functionalism: form follows function. Its faculty included some of the 20th century\'s greatest artists and designers — Paul Klee, Wassily Kandinsky, Marcel Breuer, Ludwig Mies van der Rohe, and Laszlo Moholy-Nagy. The school pioneered ideas that are now ubiquitous: that good design should be affordable and mass-producible, that form and function are inseparable, and that art and industry need not be enemies. When the Nazis forced the school\'s closure (they considered modern design "degenerate"), its faculty scattered across the world, spreading Bauhaus principles to Chicago, London, Tel Aviv, and beyond. Every clean-lined building, minimalist chair, and sans-serif font owes a debt to 14 years of teaching in three German cities.',
    facts: [
      'The Bauhaus existed for only 14 years (1919-1933) in three cities — Weimar, Dessau, and Berlin — yet it defined the visual language of modernity.',
      'Marcel Breuer\'s Wassily Chair (1925), made from bent steel tubing, was inspired by the handlebars of a bicycle and is still manufactured today.',
      'The Nazis closed the Bauhaus, calling its aesthetic "un-German" — ironically, Bauhaus design principles became the global standard for architecture and product design.',
    ],
    source:
      'Droste, M. (2002). Bauhaus 1919-1933. Taschen.',
    image: 'https://commons.wikimedia.org/wiki/File:Bauhaus-Dessau_main_building.jpg',
    imageAlt: 'The Bauhaus school building in Dessau, designed by Walter Gropius, an icon of modernist architecture',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '1920s CE',
    title: 'Radio Broadcasting: Voices in Every Home',
    brief:
      'Radio put the entire world into your living room — and gave dictators and democrats the same megaphone.',
    detail:
      'The first regular radio broadcasts began in the early 1920s — KDKA in Pittsburgh, 2LO in London — and within a decade, radio had become the most powerful mass communication tool ever created. By 1930, 12 million American households owned a radio; by 1940, it was 30 million. For the first time, millions of people could hear the same voice at the same moment — a president\'s speech, a baseball game, a symphony, a comedy show. Franklin Roosevelt\'s "fireside chats" demonstrated radio\'s power to create intimacy between leaders and citizens; his calm voice in living rooms during the Depression gave Americans the feeling that their president was speaking directly to them. But radio was value-neutral: Hitler and Goebbels used it with equal effectiveness. The Nazis distributed cheap "People\'s Receivers" (Volksempfanger) to ensure every German household could receive propaganda. Radio created the first mass audience, homogenized national cultures, standardized language, and proved that whoever controls the airwaves controls the narrative.',
    facts: [
      'The Nazi "People\'s Receiver" was deliberately designed to receive only German stations — Goebbels called it "the eighth great power" and distributed 16 million units.',
      'Orson Welles\'s 1938 "War of the Worlds" broadcast caused genuine panic — listeners who tuned in late believed Martians were actually invading New Jersey.',
      'FDR\'s 30 "fireside chats" over 12 years were so effective that after his first one in 1933, banks that had been hemorrhaging deposits saw deposits flow back in.',
    ],
    source:
      'Douglas, S. J. (1999). Listening In: Radio and the American Imagination. Times Books.',
    image: 'https://commons.wikimedia.org/wiki/File:Family_listening_to_radio.jpg',
    imageAlt: 'An American family gathered around a radio in their living room during the 1930s',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '1935–1938 CE',
    title: 'Radar: The Invisible Shield That Won the War',
    brief:
      'British scientists bounced radio waves off aircraft and built an early warning system that saved Britain from invasion.',
    detail:
      'In February 1935, Scottish physicist Robert Watson-Watt demonstrated that radio waves could detect aircraft at a distance, confirming a principle that would transform warfare. By 1940, Britain had built a chain of radar stations along its coastline — the Chain Home system — that could detect incoming German aircraft at distances up to 120 miles. This invisible shield proved decisive during the Battle of Britain (July-October 1940). Without radar, RAF Fighter Command would have been forced to maintain constant airborne patrols, exhausting pilots and fuel. With radar, controllers could identify incoming Luftwaffe formations and scramble fighters to intercept them with maximum efficiency. The system gave Britain the equivalent of a 20-minute warning — enough time to get Spitfires and Hurricanes airborne. Churchill said of the Battle of Britain: "Never in the field of human conflict was so much owed by so many to so few." Those few owed their effectiveness to radar. The technology later revolutionized aviation, weather forecasting, and astronomy.',
    facts: [
      'The Chain Home radar system gave RAF Fighter Command roughly 20 minutes\' warning of incoming Luftwaffe raids — enough time to scramble fighters and position them for interception.',
      'The Germans had their own radar but failed to develop an integrated air defense system — the British advantage was organizational, not just technological.',
      'The cavity magnetron, a British radar component small enough for aircraft, was described as "the most valuable cargo ever brought to American shores" when shared with the U.S. in 1940.',
    ],
    source:
      'Buderi, R. (1996). The Invention That Changed the World: How a Small Group of Radar Pioneers Won the Second World War and Launched a Technological Revolution. Simon & Schuster.',
    image: 'https://commons.wikimedia.org/wiki/File:Chain_Home_radar_installation_at_Poling,_Sussex,_1945._CH15173.jpg',
    imageAlt: 'Chain Home radar towers on the British coast, the early warning system that helped win the Battle of Britain',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '1943 CE',
    title: 'Colossus: The First Computer Fights the Nazis',
    brief:
      'British codebreakers built the world\'s first programmable electronic computer to crack Nazi codes — then kept it secret for 30 years.',
    detail:
      'In December 1943, a machine called Colossus began operating at Bletchley Park, Britain\'s top-secret codebreaking center. Built by engineer Tommy Flowers, Colossus used 1,500 vacuum tubes to decrypt the Lorenz cipher — the encryption system used by the German High Command for its most sensitive communications. It was the world\'s first programmable electronic digital computer. By war\'s end, ten Colossus machines were operating, reading 5,000 characters per second and providing intelligence that shortened the war by an estimated two years. Colossus worked alongside the more famous effort to crack the Enigma cipher, led by Alan Turing, whose theoretical work on computation had laid the intellectual groundwork. After the war, Winston Churchill ordered the Colossus machines destroyed and the records sealed — the achievement remained classified until the 1970s. The American ENIAC (1945) claimed the title of "first computer" for decades because nobody knew Colossus existed. Flowers received neither recognition nor compensation for his invention during his lifetime.',
    facts: [
      'Colossus remained classified for over 30 years — the American ENIAC (1945) was wrongly credited as the first electronic computer because nobody knew Colossus existed.',
      'Tommy Flowers, who built Colossus, used his own savings to fund part of the construction — the Post Office, his employer, refused to reimburse him after the war.',
      'Alan Turing, whose theoretical work underpinned Colossus, was later prosecuted for homosexuality and forced to undergo chemical castration — he died of cyanide poisoning in 1954.',
    ],
    source:
      'Copeland, B. J. (2006). Colossus: The Secrets of Bletchley Park\'s Code-breaking Computers. Oxford University Press.',
    image: 'https://commons.wikimedia.org/wiki/File:Colossus.jpg',
    imageAlt: 'A Colossus computer at Bletchley Park, the world\'s first programmable electronic computer',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '1940–1945 CE',
    title: 'Women at War: Rosie the Riveter and Beyond',
    brief:
      'With men at the front, women ran the factories, flew aircraft, cracked codes, and proved they could do everything — then were told to go home.',
    detail:
      'World War II dragged women into the workforce on an unprecedented scale. In the United States, 6 million women entered the labor force during the war — building ships, assembling aircraft, welding, riveting, and manufacturing ammunition. "Rosie the Riveter" became the iconic image of female wartime contribution. In Britain, women served in the military in noncombat roles — and some flew combat aircraft as Air Transport Auxiliary pilots, delivering Spitfires and Lancasters from factories to air bases. Soviet women went further: roughly 800,000 served in the Red Army, including fighter pilots (the "Night Witches" of the 588th Night Bomber Regiment flew 23,000 combat missions in plywood biplanes), snipers, and tank commanders. At Bletchley Park, 75% of the codebreaking staff were women. When the war ended, women were pressured to leave their jobs for returning men. But the genie couldn\'t be put back in the bottle — having proven their capabilities, women increasingly demanded equal rights, planting seeds that would bloom into the feminist movement of the 1960s.',
    facts: [
      'The Soviet "Night Witches" flew 23,000 combat missions in plywood Po-2 biplanes so slow that German fighters stalled trying to match their speed.',
      'Six million American women entered the workforce during WWII — at war\'s end, surveys showed 75% wanted to keep working, but most were pushed out to make room for returning men.',
      'At Bletchley Park, 75% of the 10,000 staff were women — they operated the machines, analyzed intercepts, and managed logistics, but received little postwar recognition.',
    ],
    source:
      'Yellin, E. (2004). Our Mothers\' War: American Women at Home and at the Front During World War II. Free Press.',
    image: 'https://commons.wikimedia.org/wiki/File:We_Can_Do_It!.jpg',
    imageAlt: 'The iconic "We Can Do It!" poster featuring Rosie the Riveter, symbol of women\'s wartime contribution',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '1945–1946 CE',
    title: 'The Nuremberg Trials: Justice After Atrocity',
    brief:
      'For the first time in history, the winners didn\'t just execute the losers — they put them on trial and established that "following orders" is no defense.',
    detail:
      'From November 1945 to October 1946, the International Military Tribunal at Nuremberg tried 22 major Nazi leaders for crimes against peace, war crimes, and a new legal category — crimes against humanity. The trials were unprecedented. Never before had the leaders of a defeated nation been subjected to judicial proceedings rather than summary execution. The chief American prosecutor, Robert H. Jackson, opened with words that defined the tribunal\'s mission: "That four great nations, flushed with victory and stung with injury, stay the hand of vengeance and voluntarily submit their captive enemies to the judgment of the law is one of the most significant tributes that Power has ever paid to Reason." Twelve defendants were sentenced to death, seven received prison sentences, and three were acquitted. Hermann Goring cheated the hangman by swallowing a cyanide capsule hours before his scheduled execution. The "Nuremberg defense" — the claim that one was merely following orders — was explicitly rejected, establishing the principle that individuals bear moral and legal responsibility for their actions even under orders from superiors.',
    facts: [
      'The "Nuremberg defense" — "I was just following orders" — was explicitly rejected, establishing that individual moral responsibility survives obedience to authority.',
      'Hermann Goring committed suicide with a cyanide capsule two hours before his scheduled hanging — how he obtained the poison in his heavily guarded cell remains a mystery.',
      'The trials introduced simultaneous interpretation for the first time in legal history — four languages (English, Russian, French, and German) were translated in real time.',
    ],
    source:
      'Tusa, A. & Tusa, J. (1983). The Nuremberg Trial. Atheneum.',
    image: 'https://commons.wikimedia.org/wiki/File:Nuremberg_Trials_retouched.jpg',
    imageAlt: 'The defendants\' dock at the Nuremberg Trials, where Nazi leaders faced justice for war crimes',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '1947 CE',
    title: 'The Partition of India: The Bloodiest Line on a Map',
    brief:
      'A British lawyer who had never been to India drew a line that divided the subcontinent — and 15 million people fled across it in terror.',
    detail:
      'On August 15, 1947, British India became two independent nations — India and Pakistan — divided along religious lines. The boundary was drawn by Sir Cyril Radcliffe, a British lawyer who had never visited India, in just five weeks. The result was catastrophe. The partition triggered the largest mass migration in human history: an estimated 15 million people crossed the new borders — Hindus and Sikhs moving to India, Muslims moving to Pakistan — in an exodus accompanied by horrific violence. Communal massacres, mass rapes, and forced conversions killed an estimated 200,000 to 2 million people. Trains arrived at stations full of corpses. Entire villages were annihilated. The Punjab, split between the two nations, suffered the worst violence. Gandhi, who had fought for an undivided India, fasted and walked through riot-torn areas pleading for peace. The partition created a geopolitical wound that has never healed — India and Pakistan have fought four wars and remain nuclear-armed rivals. Kashmir, claimed by both nations, remains the world\'s most militarized zone.',
    facts: [
      'Sir Cyril Radcliffe, who drew the partition boundary, had never been to India before — he was given five weeks to divide a subcontinent of 400 million people.',
      'The partition triggered history\'s largest mass migration — 15 million people crossed the new borders, many on foot, in a journey marked by slaughter and terror.',
      'Radcliffe was so disturbed by the consequences of his work that he burned his papers, refused his fee of 40,000 rupees, and never returned to India.',
    ],
    source:
      'Khan, Y. (2007). The Great Partition: The Making of India and Pakistan. Yale University Press.',
    image: 'https://commons.wikimedia.org/wiki/File:Oxcart_train1947.jpg',
    imageAlt: 'Refugees during the Partition of India in 1947, one of the largest mass migrations in history',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '1948 CE',
    title: 'The Creation of Israel: A State Born in Conflict',
    brief:
      'Survivors of the Holocaust declared a Jewish state in Palestine — and five Arab armies attacked the next day.',
    detail:
      'On May 14, 1948, David Ben-Gurion proclaimed the establishment of the State of Israel, fulfilling the Zionist dream of a Jewish homeland. The next day, five Arab nations — Egypt, Jordan, Syria, Iraq, and Lebanon — invaded. The new state, home to 650,000 Jews (many of them Holocaust survivors with nowhere else to go), fought for its existence with improvised weapons and Czech-supplied rifles. Against expectations, Israel survived and expanded its territory beyond the boundaries proposed by the UN partition plan. But victory came at immense cost for both sides. An estimated 700,000 Palestinian Arabs fled or were expelled from their homes during the conflict — the "Nakba" (Catastrophe) that remains the central trauma of Palestinian national identity. Many were settled in refugee camps where their descendants still live. Israel\'s founding was simultaneously a triumph of survival for a persecuted people and a displacement of another. The unresolved tension between these two narratives has fueled seven decades of conflict with no resolution in sight.',
    facts: [
      'The 1948 war resulted in roughly 700,000 Palestinian refugees — the "Nakba" — many of whom settled in refugee camps where their descendants still live, numbering over 5 million today.',
      'Israel was recognized by the United States just 11 minutes after Ben-Gurion declared independence — President Truman acted over the objections of his own State Department.',
      'The UN partition plan of 1947 was accepted by Jewish leaders but rejected by Arab leaders — the resulting war gave Israel more territory than the plan had allocated.',
    ],
    source:
      'Morris, B. (2008). 1948: A History of the First Arab-Israeli War. Yale University Press.',
    image: 'https://commons.wikimedia.org/wiki/File:Declaration_of_State_of_Israel_1948.jpg',
    imageAlt: 'David Ben-Gurion proclaiming the establishment of the State of Israel beneath a portrait of Theodor Herzl',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '1949 CE',
    title: 'The Chinese Revolution: Mao Takes the Throne',
    brief:
      'After decades of war, Mao Zedong proclaimed the People\'s Republic — transforming a quarter of humanity overnight.',
    detail:
      'On October 1, 1949, Mao Zedong stood at the Gate of Heavenly Peace in Beijing and declared: "The Chinese people have stood up!" The Chinese Communist Party had won a civil war that had raged intermittently since 1927, defeating Chiang Kai-shek\'s Nationalists despite being outgunned, outmanned, and outspent. Mao\'s victory was built on peasant support — his army, largely composed of farmers, won by offering land reform and national dignity after a century of foreign humiliation. The Nationalists retreated to Taiwan, taking China\'s gold reserves and much of its cultural heritage with them. The People\'s Republic immediately began transforming China: land reform distributed property from landlords to peasants (killing an estimated 1-2 million landlords in the process), women were granted legal equality, literacy campaigns reached hundreds of millions, and opium addiction was eliminated. But the darker aspects of Mao\'s rule — the Anti-Rightist Campaign, the Great Leap Forward, the Cultural Revolution — would kill tens of millions and traumatize China for generations.',
    facts: [
      'The Chinese Civil War killed an estimated 8 million people — the Communist victory was achieved despite the Nationalists receiving massive American military aid.',
      'Mao\'s land reform distributed land to 300 million peasants but killed an estimated 1-2 million landlords in "struggle sessions" and executions.',
      'Chiang Kai-shek retreated to Taiwan with 2 million followers and China\'s gold reserves — Taiwan and the PRC have considered themselves the legitimate government of China ever since.',
    ],
    source:
      'Westad, O. A. (2003). Decisive Encounters: The Chinese Civil War, 1946-1950. Stanford University Press.',
    image: 'https://commons.wikimedia.org/wiki/File:Mao_Zedong_proclaiming_the_establishment_of_the_PRC_in_1949.jpg',
    imageAlt: 'Mao Zedong proclaiming the establishment of the People\'s Republic of China on October 1, 1949',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '1920s–1940s CE',
    title: 'The Jazz Age: America\'s Original Art Form',
    brief:
      'African Americans created the most influential music of the 20th century — from a culture that tried to silence them.',
    detail:
      'Jazz was born in the African American communities of New Orleans, where West African rhythms, blues, gospel, and ragtime fused into something entirely new — an improvisational, syncopated art form that would conquer the world. Louis Armstrong\'s Hot Five and Hot Seven recordings (1925-1928) demonstrated that jazz could be both virtuosic and emotionally devastating. Duke Ellington elevated jazz to orchestral sophistication at the Cotton Club in Harlem. Billie Holiday sang "Strange Fruit" (1939), a song about lynching so powerful that club audiences sat in stunned silence after every performance. Jazz spread globally — Josephine Baker became the biggest star in France, Django Reinhardt invented gypsy jazz in Paris, and the form influenced everything from classical music (Gershwin, Stravinsky) to literature (the Beat Generation). The irony was bitter: Black musicians who created America\'s most celebrated art form faced Jim Crow segregation, performing for white audiences in clubs where they couldn\'t eat, drink, or sit in the audience.',
    facts: [
      'Billie Holiday\'s "Strange Fruit" was so controversial that her label, Columbia, refused to record it — she recorded it with a small independent label instead.',
      'Duke Ellington performed at the Cotton Club in Harlem for years, but as a Black man was not allowed to sit in the audience — he could only enter through the back door.',
      'Jazz was condemned by both the Nazis (who called it "degenerate music") and the Soviets (who called it "bourgeois decadence") — making it accidentally the soundtrack of freedom.',
    ],
    source:
      'Ward, G. C. & Burns, K. (2000). Jazz: A History of America\'s Music. Alfred A. Knopf.',
    image: 'https://commons.wikimedia.org/wiki/File:Louis_Armstrong_restored.jpg',
    imageAlt: 'Portrait of Louis Armstrong with his trumpet, the musician who defined the Jazz Age',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '1945 CE',
    title: 'ENIAC: The Machine That Started the Computer Age',
    brief:
      'A 30-ton machine that filled an entire room could calculate in seconds what took humans weeks — and six women programmed it, uncredited.',
    detail:
      'On February 14, 1946, the University of Pennsylvania unveiled ENIAC (Electronic Numerical Integrator and Computer) — publicly declared the first general-purpose electronic computer. It weighed 30 tons, occupied 1,800 square feet, used 18,000 vacuum tubes, and consumed 150 kilowatts of power. When switched on, it dimmed the lights in an entire section of Philadelphia. ENIAC could perform 5,000 additions per second — a speed that amazed a world accustomed to human computers working with pencils and adding machines. Its original purpose was calculating artillery firing tables for the U.S. Army, but its capabilities were immediately recognized as revolutionary. Six women — Kay McNulty, Betty Jennings, Betty Snyder, Marlyn Meltzer, Fran Bilas, and Ruth Lichterman — programmed ENIAC by physically rewiring its panels and switches. Their contributions went largely unrecognized for decades. ENIAC proved that electronic computation was practical, launching the computer revolution that would transform every aspect of human civilization within a generation.',
    facts: [
      'Six women programmed ENIAC by physically rewiring its panels — their contributions were largely forgotten until historian Kathy Kleiman rediscovered their story in the 1980s.',
      'ENIAC used 18,000 vacuum tubes — one burned out roughly every two days, requiring constant maintenance and replacement.',
      'Colossus at Bletchley Park predated ENIAC by two years but remained classified — ENIAC received the public glory while the true first computer stayed secret for decades.',
    ],
    source:
      'Haigh, T., Priestley, M. & Rope, C. (2016). ENIAC in Action: Making and Remaking the Modern Computer. MIT Press.',
    image: 'https://commons.wikimedia.org/wiki/File:Eniac.jpg',
    imageAlt: 'ENIAC, one of the first general-purpose electronic computers, showing its massive wall of vacuum tubes',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '1919 CE',
    title: 'The League of Nations: The First Try at World Government',
    brief:
      'Woodrow Wilson convinced the world to create an international peace organization — then America refused to join.',
    detail:
      'The League of Nations was born from the slaughter of World War I and the idealism of U.S. President Woodrow Wilson, who placed it at the center of his Fourteen Points peace plan. Established in January 1920, the League aimed to prevent future wars through collective security, disarmament, and diplomatic negotiation. It represented humanity\'s first attempt at a permanent international organization for peace. But the League was crippled from birth. The U.S. Senate, led by Henry Cabot Lodge, refused to ratify the Treaty of Versailles, keeping America — the world\'s most powerful nation — out of its own president\'s creation. Wilson, who had exhausted himself campaigning for ratification, suffered a debilitating stroke and spent his last years as a broken man. Without American participation, the League lacked the military and economic muscle to enforce its decisions. It failed spectacularly when Japan invaded Manchuria (1931), Italy invaded Ethiopia (1935), and Germany remilitarized the Rhineland (1936) — all without meaningful consequences. The League dissolved in 1946, replaced by the United Nations, which learned from its predecessor\'s failures.',
    facts: [
      'The United States never joined the League of Nations despite President Wilson creating it — the Senate rejected the treaty, and Wilson suffered a stroke campaigning for ratification.',
      'The League successfully resolved several minor disputes in its early years, including a border conflict between Finland and Sweden over the Aland Islands.',
      'When Italy invaded Ethiopia in 1935, Ethiopian Emperor Haile Selassie personally addressed the League to plead for help — the League imposed sanctions but they were too weak to matter.',
    ],
    source:
      'Pedersen, S. (2015). The Guardians: The League of Nations and the Crisis of Empire. Oxford University Press.',
    image: 'https://commons.wikimedia.org/wiki/File:League_of_Nations_Commission.jpg',
    imageAlt: 'Delegates at a League of Nations session in Geneva',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '1915–1918 CE',
    title: 'Tanks, Gas, and Total War: The Weapons That Changed Battle Forever',
    brief:
      'World War I invented modern warfare — poison gas, tanks, and aerial combat turned soldiers into industrial inputs.',
    detail:
      'World War I was history\'s most horrific laboratory of military innovation. On April 22, 1915, German forces released 168 tons of chlorine gas at Ypres, Belgium, creating a six-kilometer-wide yellow-green cloud that killed 5,000 Allied soldiers and left 10,000 more choking, blinded, and gasping. It was the first large-scale use of chemical weapons, and both sides quickly escalated — phosgene and mustard gas followed. The tank, invented by the British to break trench stalemate, first appeared at the Battle of the Somme in September 1916. Early tanks were slow, unreliable, and terrifying — their crews endured temperatures over 120 degrees Fahrenheit inside. Aerial combat evolved from pilots shooting pistols at each other to organized fighter squadrons and strategic bombing. Submarines introduced unrestricted warfare beneath the waves. By 1918, the character of war had changed permanently: individual courage mattered less than industrial output, and the distinction between combatants and civilians had begun to dissolve. The weapons of World War I would define the destructive power of every conflict that followed.',
    facts: [
      'The first chlorine gas attack at Ypres killed 5,000 soldiers in 10 minutes — survivors described the cloud as a wall of greenish-yellow mist that smelled like pineapple and pepper.',
      'Early British tanks were classified as "water tanks" for secrecy during transport — the name "tank" stuck as a permanent cover story that became the official designation.',
      'The Red Baron (Manfred von Richthofen) shot down 80 Allied aircraft — when he was killed in April 1918, Allied forces gave him a funeral with full military honors.',
    ],
    source:
      'Stevenson, D. (2004). Cataclysm: The First World War as Political Tragedy. Basic Books.',
    image: 'https://commons.wikimedia.org/wiki/File:British_Mark_I_male_tank_Somme_25_September_1916.jpg',
    imageAlt: 'A British Mark I tank during the Battle of the Somme, 1916, the first combat use of tanks',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '1900–1920 CE',
    title: 'Art Deco and Modernism: Designing the Future',
    brief:
      'Artists and architects rejected everything old and created the visual language of the 20th century — sleek, geometric, and radiating confidence.',
    detail:
      'In the early 20th century, a generation of artists, architects, and designers decisively broke with the ornamental traditions of the 19th century. The Arts and Crafts movement had already challenged industrial mass production. Art Nouveau had introduced organic, flowing forms. But it was the convergence of Cubism (Picasso and Braque shattering visual perspective after 1907), Futurism (Marinetti celebrating speed and machines), and the Bauhaus (Gropius uniting art and industry) that created the modernist aesthetic. The 1925 Exposition Internationale des Arts Decoratifs in Paris crystallized these trends into Art Deco — a style combining geometric shapes, bold colors, luxurious materials, and machine-age optimism. Art Deco transformed everything it touched: the Chrysler Building, the Empire State Building, ocean liners, trains, furniture, fashion, and film sets. It was simultaneously democratic (mass-produced goods could be beautiful) and elitist (the finest examples used ivory, lacquer, and exotic woods). Art Deco was the visual expression of an age that believed the future would be better than the past.',
    facts: [
      'The Chrysler Building (1930), often considered the finest Art Deco structure, was the world\'s tallest building for just 11 months before the Empire State Building surpassed it.',
      'Picasso\'s Les Demoiselles d\'Avignon (1907), which shattered traditional perspective, was so shocking that even his friends were disturbed — Matisse thought it was a deliberate joke.',
      'The term "Art Deco" wasn\'t actually used until the 1960s — during its heyday, the style was simply called "moderne" or "modernistic."',
    ],
    source:
      'Hillier, B. & Escritt, S. (1997). Art Deco Style. Phaidon.',
    image: 'https://commons.wikimedia.org/wiki/File:Chrysler_Building_by_David_Shankbone_Retouched.jpg',
    imageAlt: 'The Chrysler Building in New York City, one of the finest examples of Art Deco architecture',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '1927 CE',
    title: 'Lindbergh Crosses the Atlantic: The Flight That Made Aviation Real',
    brief:
      'A 25-year-old airmail pilot flew alone across the Atlantic Ocean in 33 hours — and the entire world went aviation-crazy overnight.',
    detail:
      'At 7:52 a.m. on May 20, 1927, Charles Lindbergh lifted off from Roosevelt Field on Long Island in the Spirit of St. Louis, a single-engine monoplane with no forward windshield, no radio, and no parachute. Thirty-three and a half hours later, he landed at Le Bourget airfield in Paris before a crowd of 150,000 delirious spectators. Lindbergh had completed the first solo nonstop transatlantic flight, covering 3,610 miles while fighting sleep deprivation so severe he hallucinated. He had no copilot and navigated by dead reckoning, stars, and instinct. The reaction was explosive — Lindbergh became the most famous person on Earth overnight. An estimated four million people lined the streets of New York for his ticker-tape parade. His flight didn\'t just prove that transatlantic air travel was possible; it triggered an aviation boom. Investment in airlines and aircraft companies surged. Within a decade, Pan American Airways was operating scheduled transatlantic passenger service. Lindbergh had compressed the world, making Europe a day\'s journey from America instead of a week\'s.',
    facts: [
      'Lindbergh\'s biggest danger wasn\'t the ocean — it was staying awake. He had been awake for 55 hours by the time he landed in Paris and hallucinated during the flight.',
      'The Spirit of St. Louis was designed without a forward windshield to make room for extra fuel tanks — Lindbergh navigated using a periscope and side windows.',
      'Six people died attempting the Orteig Prize crossing before Lindbergh succeeded — the $25,000 prize had been offered in 1919, and attempts had been failing for eight years.',
    ],
    source:
      'Berg, A. S. (1998). Lindbergh. G. P. Putnam\'s Sons.',
    image: 'https://commons.wikimedia.org/wiki/File:Spirit_of_St._Louis.jpg',
    imageAlt: 'The Spirit of St. Louis, the aircraft Charles Lindbergh flew solo across the Atlantic in 1927',
    imageCredit: 'Wikimedia Commons',
  },
];
