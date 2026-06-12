// ============================================================================
// Era 11: Cold War & Space Age — 40 events
// Consolidated from the legacy base + new-events data files. Content is
// canonical here; edit/add events in this file only.
// ============================================================================
import type { HistoricalEvent } from "../types";

export const era11Events: HistoricalEvent[] = [
  {
    "date": "1950 - 1953 CE",
    "title": "The Forgotten War",
    "brief": "Korea splits in half, and the Cold War turns scorching hot for the first time.",
    "detail": "On June 25, 1950, North Korean forces crossed the 38th parallel and invaded South Korea, beginning a war that would kill nearly 3 million people -- most of them civilians. The conflict was the Cold War's first major proxy battle: the United States led a UN coalition supporting the South, while China sent over 300,000 troops to support the North, and the Soviet Union provided weapons and pilots. General Douglas MacArthur's brilliant amphibious landing at Inchon reversed the war's early course, but his push toward the Chinese border provoked massive Chinese intervention. The fighting stalemated near the original border and ground on for two more years of trench warfare and negotiation. When the armistice was signed on July 27, 1953, the border was virtually unchanged. No peace treaty was ever signed. Korea remains divided today, with the DMZ standing as the Cold War's most enduring scar. The war devastated the peninsula: North Korea lost roughly 12-15% of its entire population.",
    "facts": [
      "North Korea lost an estimated 12-15% of its total population -- a higher percentage than any country suffered in World War II.",
      "The Korean War has no peace treaty; technically, North and South Korea are still at war under a 1953 armistice agreement.",
      "President Truman fired General MacArthur for publicly advocating nuclear strikes against China -- one of the most dramatic civil-military confrontations in American history."
    ],
    "source": "Cumings, B. (2010). The Korean War: A History. Modern Library."
  },
  {
    "date": "1953 CE",
    "title": "Cracking the Code of Life",
    "brief": "Two scientists walk into a pub and announce they've found the secret of life. They're not exaggerating.",
    "detail": "On February 28, 1953, Francis Crick walked into the Eagle pub in Cambridge and announced that he and James Watson had discovered \"the secret of life.\" Their paper, published in Nature on April 25, described DNA's double helix structure in just 900 words -- one of the most consequential scientific papers ever written. But the discovery rested on crucial, often uncredited, work. Rosalind Franklin's X-ray crystallography images, particularly \"Photo 51,\" provided the essential evidence for the helical structure. Watson and Crick saw Franklin's data without her knowledge or permission -- Watson later admitted as much. Maurice Wilkins, Franklin's colleague, shared the photo. The double helix revealed how genetic information is stored, copied, and transmitted across generations: two complementary strands that zip and unzip, carrying instructions in a four-letter chemical alphabet. This single insight eventually enabled genetic engineering, DNA forensics, genome sequencing, and gene therapy. Franklin died of ovarian cancer in 1958, possibly caused by X-ray exposure, and was not eligible for the Nobel Prize awarded to Watson, Crick, and Wilkins in 1962.",
    "facts": [
      "Rosalind Franklin's \"Photo 51\" was shown to Watson without her consent by colleague Maurice Wilkins; Watson later admitted it was the key evidence.",
      "Watson and Crick's famous Nature paper was only 900 words long -- shorter than most college essays, yet it revolutionized all of biology.",
      "Franklin died of ovarian cancer at 37, likely from X-ray exposure during her research, and was ineligible for the 1962 Nobel Prize since it is not awarded posthumously."
    ],
    "source": "Watson, J. D. (1968). The Double Helix: A Personal Account of the Discovery of the Structure of DNA. Atheneum.",
    "animation": "dna"
  },
  {
    "date": "1957 CE",
    "title": "A Beep That Terrified America",
    "brief": "A Soviet satellite the size of a beach ball launches the Space Age and the greatest technological competition in history.",
    "detail": "On October 4, 1957, the Soviet Union launched Sputnik 1, a polished aluminum sphere weighing 184 pounds, into low Earth orbit. Its radio transmitter emitted a simple \"beep-beep-beep\" that amateur radio operators worldwide could hear. The sound terrorized the United States. If the Soviets could put a satellite in orbit, they could put a nuclear warhead on any American city. The Sputnik crisis triggered a seismic shift in American policy: Congress created NASA in 1958, poured billions into science education through the National Defense Education Act, and launched a space program that would consume 4% of the federal budget at its peak. A month after Sputnik, the Soviets launched Sputnik 2, carrying Laika the dog -- the first living creature in orbit. Laika died within hours from overheating, a fact the Soviets concealed for decades. The Space Race was on, and it would become the Cold War's most spectacular theater, transforming a military competition into humanity's greatest adventure.",
    "facts": [
      "Sputnik's \"beep\" was designed so that any amateur radio operator on Earth could confirm the satellite was real -- the Soviets wanted the world to hear their triumph.",
      "Laika the dog, the first animal in orbit aboard Sputnik 2, died from overheating within hours, though the Soviets claimed she survived for days.",
      "The U.S. first attempt to answer Sputnik, Vanguard TV3, exploded on the launch pad on live television -- the press dubbed it \"Flopnik\" and \"Kaputnik.\""
    ],
    "source": "Brzezinski, M. (2007). Red Moon Rising: Sputnik and the Hidden Rivalries That Ignited the Space Age. Times Books."
  },
  {
    "date": "1962 CE",
    "title": "Thirteen Days on the Brink",
    "brief": "The Cuban Missile Crisis brings humanity closer to nuclear annihilation than any moment before or since.",
    "detail": "For thirteen days in October 1962, the United States and Soviet Union stood at the brink of nuclear war. American U-2 spy planes discovered Soviet nuclear missile installations under construction in Cuba, just 90 miles from Florida. President Kennedy imposed a naval blockade; Premier Khrushchev refused to withdraw. Behind the scenes, communication was agonizingly slow -- messages between Washington and Moscow took 12 hours to deliver. The world held its breath. On October 27 -- \"Black Saturday\" -- a Soviet submarine commander, Vasili Arkhipov, refused to authorize a nuclear torpedo launch against American destroyers that were depth-charging his vessel. Two of the three officers aboard had voted to fire. Arkhipov's refusal may have prevented World War III. That same day, Kennedy and Khrushchev reached a secret deal: the Soviets would remove missiles from Cuba; the U.S. would remove missiles from Turkey and pledge not to invade Cuba. The crisis led directly to the installation of the Moscow-Washington hotline, because leaders realized that the next crisis might not allow 12 hours for diplomacy.",
    "facts": [
      "Soviet submarine officer Vasili Arkhipov single-handedly prevented a nuclear torpedo launch on October 27 -- he may have saved more lives than any person in history.",
      "The Moscow-Washington \"hotline\" installed after the crisis was not a red telephone but a teletype machine, later upgraded to a fax, and eventually a fiber-optic link.",
      "The secret U.S. agreement to remove Jupiter missiles from Turkey was not publicly revealed until the 1980s -- Kennedy's team carefully maintained the image of Soviet capitulation."
    ],
    "source": "Dobbs, M. (2008). One Minute to Midnight: Kennedy, Khrushchev, and Castro on the Brink of Nuclear War. Alfred A. Knopf."
  },
  {
    "date": "1963 CE",
    "title": "I Have a Dream",
    "brief": "A quarter million people march on Washington and hear the speech that defines a movement.",
    "detail": "On August 28, 1963, Martin Luther King Jr. stood before 250,000 people at the Lincoln Memorial and delivered one of the most powerful speeches in human history. The \"I Have a Dream\" speech was partly improvised -- gospel singer Mahalia Jackson shouted \"Tell them about the dream, Martin!\" and King departed from his prepared text. The March on Washington for Jobs and Freedom was a masterpiece of organizing by Bayard Rustin, a gay Black man who was kept behind the scenes because organizers feared his sexuality would be used to discredit the movement. The march demanded an end to racial segregation, voting rights, and economic justice. President Kennedy, initially opposed to the march, watched from the White House and told aides: \"He's damn good.\" The Civil Rights Act of 1964 and Voting Rights Act of 1965 followed, dismantling legal segregation. But King's broader vision -- economic justice, opposition to the Vietnam War, and a \"revolution of values\" -- remained unfulfilled when he was assassinated in Memphis on April 4, 1968, at the age of 39.",
    "facts": [
      "The \"I Have a Dream\" section was improvised -- King departed from his prepared text after Mahalia Jackson shouted \"Tell them about the dream, Martin!\"",
      "Bayard Rustin, who organized the entire logistics of the 250,000-person march, was deliberately kept out of the spotlight because he was openly gay.",
      "FBI Director J. Edgar Hoover called King \"the most dangerous Negro in America\" and ran an extensive surveillance campaign attempting to discredit him."
    ],
    "source": "Branch, T. (1988). Parting the Waters: America in the King Years, 1954-63. Simon & Schuster."
  },
  {
    "date": "1969 CE",
    "title": "One Giant Leap",
    "brief": "Humanity leaves Earth for the first time, and 600 million people watch it on television.",
    "detail": "At 10:56 p.m. EDT on July 20, 1969, Neil Armstrong placed his left foot on the lunar surface and spoke the most famous words of the 20th century: \"That's one small step for man, one giant leap for mankind.\" Buzz Aldrin followed 19 minutes later, while Michael Collins orbited alone above in the command module. The Apollo 11 mission was an extraordinary feat of engineering and courage. The lunar module's computer had less processing power than a modern pocket calculator, and it crashed with error codes during descent -- 26-year-old programmer Margaret Hamilton's software design allowed it to recover and continue. Armstrong had to manually fly the final approach when the planned landing site proved to be a boulder field, touching down with just 25 seconds of fuel remaining. An estimated 600 million people watched on television -- the largest audience for any event in human history at that time. The Moon landing remains the apex of the Space Race and one of humanity's most transcendent achievements: for one moment, the entire species looked up together.",
    "facts": [
      "The Apollo Guidance Computer had 74KB of memory and a 1 MHz processor -- less computing power than a modern smart doorbell.",
      "Margaret Hamilton, the lead software engineer, was 26 when she designed the error-handling system that saved the Apollo 11 landing from aborting due to computer overloads.",
      "Armstrong had just 25 seconds of fuel left when he touched down -- he had manually piloted past a boulder field that the autopilot was aiming for."
    ],
    "source": "Chaikin, A. (1994). A Man on the Moon: The Voyages of the Apollo Astronauts. Viking.",
    "image": "/images/events/era-11/moon-landing-aldrin.webp",
    "imageAlt": "Buzz Aldrin standing on the lunar surface with Neil Armstrong reflected in his visor during Apollo 11",
    "imageCredit": "Wikimedia Commons",
    "animation": "rocket"
  },
  {
    "date": "1972 CE",
    "title": "The President Is a Crook",
    "brief": "A bungled burglary unravels a presidency and proves that no one is above the law.",
    "detail": "In the early hours of June 17, 1972, five men were arrested breaking into the Democratic National Committee headquarters at the Watergate complex in Washington, D.C. What seemed like a minor burglary gradually unraveled into the worst political scandal in American history. The burglars were connected to President Richard Nixon's re-election campaign. Over the next two years, Washington Post reporters Bob Woodward and Carl Bernstein, guided by the anonymous source \"Deep Throat\" (later revealed as FBI Associate Director Mark Felt), exposed a web of wiretapping, sabotage, bribery, and obstruction of justice that reached into the Oval Office. Nixon's own secret taping system proved his undoing: recordings showed he had personally directed the cover-up. Facing certain impeachment, Nixon resigned on August 9, 1974 -- the only U.S. president to do so. The scandal produced 69 criminal indictments and 48 convictions. It shattered public trust in government, birthed a generation of investigative journalism, and established the precedent that presidential power has limits.",
    "facts": [
      "Nixon's own secret White House taping system -- installed to create a historical record -- provided the \"smoking gun\" evidence that proved his involvement in the cover-up.",
      "\"Deep Throat\" was not identified until 2005, when former FBI Associate Director Mark Felt confirmed his identity at age 91.",
      "Nixon won the 1972 election in one of the largest landslides in history -- carrying 49 of 50 states -- making the burglary entirely unnecessary."
    ],
    "source": "Woodward, B. & Bernstein, C. (1974). All the President's Men. Simon & Schuster."
  },
  {
    "date": "1975 - 1984 CE",
    "title": "The Machine That Changed Everything",
    "brief": "Personal computers escape the garage and put the power of mainframes on every desk.",
    "detail": "In 1975, the Altair 8800 appeared on the cover of Popular Electronics, and a generation of hobbyists went crazy. Two of them -- Steve Wozniak and Steve Jobs -- built the Apple I in a garage in Los Altos, California. Another -- Bill Gates -- dropped out of Harvard to write software for the Altair, founding Microsoft. The personal computer revolution was driven not by corporations but by obsessives, tinkerers, and dropouts who believed computers belonged to everyone, not just institutions. The Apple II (1977) brought color graphics to homes. The IBM PC (1981) legitimized personal computing for business. The Macintosh (1984) introduced the graphical user interface and mouse to consumers. By 1984, there were 30 million personal computers in use worldwide. The revolution was both technological and philosophical: computers shifted from centralized mainframes controlled by priests in white coats to personal tools that empowered individuals. This democratization of computing power would ultimately produce the internet, social media, and the digital world we now inhabit.",
    "facts": [
      "The Altair 8800 had no screen, no keyboard, and no software -- users programmed it by flipping switches and read output from blinking lights.",
      "Apple's first computer was hand-built by Wozniak and sold for $666.66 -- Jobs picked the price because he liked repeating digits.",
      "IBM's decision to use an open architecture and outsource the operating system to Microsoft (MS-DOS) was arguably the most consequential business mistake of the 20th century."
    ],
    "source": "Isaacson, W. (2014). The Innovators: How a Group of Hackers, Geniuses, and Geeks Created the Digital Revolution. Simon & Schuster.",
    "animation": "circuit"
  },
  {
    "date": "1986 CE",
    "title": "The Invisible Poison",
    "brief": "A Soviet reactor explodes, irradiates a continent, and exposes the lies of a dying empire.",
    "detail": "At 1:23 a.m. on April 26, 1986, Reactor Number Four at the Chernobyl Nuclear Power Plant in Soviet Ukraine exploded during a safety test, releasing 400 times more radiation than the Hiroshima bomb. The explosion and subsequent fire sent a radioactive plume across Europe, contaminating 150,000 square kilometers. The Soviet government's response revealed everything wrong with the system: local officials were not informed, residents of nearby Pripyat were not evacuated for 36 hours, and the Kremlin denied the disaster for days until Swedish monitoring stations detected the fallout. Approximately 350,000 people were eventually evacuated from the exclusion zone. The true death toll remains fiercely debated -- official Soviet figures said 31 died immediately, but long-term estimates of cancer deaths range from 4,000 to 93,000. The disaster did what no dissident movement had achieved: it cracked Soviet credibility irreparably. General Secretary Mikhail Gorbachev later said Chernobyl was the real cause of the Soviet Union's collapse, even more than his reforms. The exclusion zone remains uninhabitable by humans -- but has become an accidental wildlife sanctuary.",
    "facts": [
      "Gorbachev later stated that Chernobyl, more than any political event, was the true catalyst for the Soviet Union's collapse because it exposed the system's fundamental dishonesty.",
      "The 600,000 \"liquidators\" sent to clean up the disaster received radiation doses that significantly increased their cancer risk; many wore inadequate or no protection.",
      "The Chernobyl Exclusion Zone has become one of Europe's largest wildlife reserves, with wolves, lynx, bison, and Przewalski's horses thriving in the absence of humans."
    ],
    "source": "Plokhy, S. (2018). Chernobyl: The History of a Nuclear Catastrophe. Basic Books."
  },
  {
    "date": "1989 CE",
    "title": "The Wall Comes Down",
    "brief": "Berlin's concrete scar cracks open, and the Cold War ends not with a bang but with a party.",
    "detail": "On the evening of November 9, 1989, East German government spokesman Gunter Schabowski announced at a press conference that citizens could cross the border \"immediately, without delay.\" It was a bureaucratic blunder -- the policy was supposed to take effect the next day with restrictions. But East Berliners rushed to the checkpoints, and overwhelmed border guards, receiving no orders, opened the gates. Thousands poured through, and strangers from both sides embraced, wept, and climbed atop the wall that had divided their city for 28 years. The Berlin Wall had been erected overnight on August 13, 1961, separating families, friends, and lovers. At least 140 people died trying to cross it. Now jubilant crowds attacked it with sledgehammers and pickaxes, and the concrete that had symbolized the Cold War's iron division became souvenirs. Within a year, Germany was reunified. Within two years, the Soviet Union itself dissolved. The Cold War -- which had threatened nuclear annihilation for four decades -- ended not with missiles but with a confused press conference, a bureaucratic error, and the irresistible force of people who simply decided they'd had enough.",
    "facts": [
      "The wall fell because of a bureaucratic mistake -- spokesman Gunter Schabowski was handed a note about new travel rules and misread the effective date as \"immediately.\"",
      "At least 140 people were killed trying to cross the Berlin Wall; the last victim, Chris Gueffroy, was shot on February 6, 1989, just nine months before the wall fell.",
      "The Berlin Wall was 96 miles long in total, not just the famous city section, and included watchtowers, mine fields, and a \"death strip\" patrolled by guards with shoot-to-kill orders."
    ],
    "source": "Sarotte, M. E. (2009). 1989: The Struggle to Create Post-Cold War Europe. Princeton University Press.",
    "image": "/images/events/era-11/berlin-wall-fall.webp",
    "imageAlt": "Jubilant crowds celebrating atop the Berlin Wall near the Brandenburg Gate on November 9, 1989",
    "imageCredit": "Wikimedia Commons"
  },
  {
    "date": "1961 CE",
    "title": "A Wall Rises Overnight and a City Holds Its Breath",
    "brief": "East Germany builds a wall through the heart of Berlin while families sleep — splitting a city and a continent in two.",
    "detail": "In the early hours of August 13, 1961, East German soldiers began stringing barbed wire across the streets of Berlin. By morning, families who had gone to bed in one city woke up in two. The Berlin Wall was not a single dramatic construction but an evolving atrocity — barbed wire became cinder blocks, then reinforced concrete, then a sophisticated death strip with mines, dogs, and guards ordered to shoot on sight. The wall was the Cold War made physical: a 96-mile scar through a city that had survived Hitler's bunker and Soviet siege. Within hours of construction, desperate East Berliners began attempting escapes — jumping from apartment windows, swimming canals, tunneling under streets. One of the most iconic images of the era captured East German soldier Conrad Schumann leaping over the barbed wire on the wall's first day, choosing freedom in a single desperate stride. Over the next 28 years, at least 140 people would die trying to cross.",
    "facts": [
      "East German soldier Conrad Schumann's photograph leaping over barbed wire on August 15, 1961, became one of the Cold War's most iconic images — he lived in the West until 1998",
      "The wall was officially called the \"Anti-Fascist Protection Rampart\" by East Germany, claiming it kept Western fascists out rather than East Germans in",
      "An estimated 5,000 East Germans successfully escaped over, under, or through the Berlin Wall using tunnels, hot air balloons, zip lines, and even a converted car with a hidden compartment"
    ],
    "source": "Taylor, F. (2006). The Berlin Wall: A World Divided, 1961-1989. HarperCollins.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/5/5d/Berlinermauer.jpg",
    "imageAlt": "The Berlin Wall separating East and West Berlin, with guard tower visible",
    "imageCredit": "Wikimedia Commons"
  },
  {
    "date": "1955 – 1975 CE",
    "title": "The Quagmire: America's Longest War Before Afghanistan",
    "brief": "A superpower pours half a million troops into Southeast Asian jungles and discovers that firepower cannot defeat an idea.",
    "detail": "The Vietnam War began as Cold War containment theory applied to a former French colony and ended as the defining trauma of a generation. The United States sent military advisors in the late 1950s, combat troops in 1965, and by 1968 had over 500,000 soldiers in-country. America dropped more bombs on Vietnam, Laos, and Cambodia than all sides dropped in World War II combined — roughly 7.5 million tons. Yet the Viet Cong and North Vietnamese Army, supplied by the Ho Chi Minh Trail and motivated by nationalist fervor, proved impossible to defeat militarily. The Tet Offensive of January 1968, though a military failure for the North, shattered American public confidence when CBS anchor Walter Cronkite declared the war unwinnable. The draft provoked the largest antiwar movement in American history. The Fall of Saigon on April 30, 1975, with desperate evacuees clinging to helicopter skids, became the enduring image of American defeat. The war killed 58,220 Americans and an estimated 2-3 million Vietnamese.",
    "facts": [
      "The U.S. dropped more bombs on tiny Laos during the \"Secret War\" than it dropped on Germany and Japan combined in WWII — Laos remains the most heavily bombed country per capita in history",
      "Walter Cronkite's 1968 editorial declaring the war unwinnable prompted President Johnson to reportedly say, \"If I've lost Cronkite, I've lost Middle America\"",
      "The Vietnam Veterans Memorial in Washington, D.C., lists 58,220 names and was designed by Maya Lin, a 21-year-old Yale architecture student, in a competition entry"
    ],
    "source": "Halberstam, D. (1972). The Best and the Brightest. Random House.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/9/9b/Huey_helicopter_vietnam.jpg",
    "imageAlt": "UH-1 Huey helicopters during operations in the Vietnam War",
    "imageCredit": "Wikimedia Commons"
  },
  {
    "date": "1966 – 1976 CE",
    "title": "Mao's War on Culture: A Decade of Destruction",
    "brief": "China's aging dictator unleashes millions of teenagers against teachers, intellectuals, and history itself.",
    "detail": "In May 1966, Mao Zedong launched the Great Proletarian Cultural Revolution, ostensibly to purge capitalist and traditional elements from Chinese society, but in reality to reassert his authority after the catastrophic Great Leap Forward. Mao weaponized youth: millions of Red Guards — students as young as fourteen — rampaged through cities, destroying temples, burning books, humiliating professors, and denouncing their own parents in \"struggle sessions.\" Intellectuals were sent to labor camps. Museums were ransacked. Ancient artifacts that had survived millennia were smashed in days. The violence spiraled beyond anyone's control. Armed factions of Red Guards battled each other. Entire regional governments collapsed. Estimates of deaths range from 500,000 to 2 million, with tens of millions persecuted. When Mao died in 1976, the Cultural Revolution died with him. His successors arrested the Gang of Four and quietly declared the decade a catastrophe. China lost an entire generation of educated citizens.",
    "facts": [
      "Red Guards destroyed thousands of temples, monasteries, and historical sites — Tibet lost over 6,000 monasteries, and countless irreplaceable artifacts were smashed or burned",
      "Teachers and professors were forced to wear dunce caps, crawl on broken glass, and publicly confess imaginary crimes in \"struggle sessions\" that often turned fatal",
      "The Chinese Communist Party's own 1981 resolution acknowledged the Cultural Revolution was \"responsible for the most severe setback and the heaviest losses\" since the founding of the People's Republic"
    ],
    "source": "MacFarquhar, R. & Schoenhals, M. (2006). Mao's Last Revolution. Harvard University Press.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/e/e8/Cultural_Revolution_poster.jpg",
    "imageAlt": "Propaganda poster from China's Cultural Revolution era showing Red Guards with the Little Red Book",
    "imageCredit": "Wikimedia Commons"
  },
  {
    "date": "1967 CE",
    "title": "Six Days That Redrew the Map of the Middle East",
    "brief": "Israel fights three armies simultaneously and triumphs so completely that the consequences are still unfolding six decades later.",
    "detail": "On June 5, 1967, Israel launched a preemptive strike against Egypt, destroying most of the Egyptian Air Force on the ground within three hours. What followed was the most dramatic military campaign since World War II. In just six days, Israel captured the Sinai Peninsula and Gaza Strip from Egypt, the West Bank and East Jerusalem from Jordan, and the Golan Heights from Syria — tripling the territory under its control. Israeli paratroopers reached the Western Wall for the first time in nearly two decades, and Rabbi Shlomo Goren blew the shofar in a moment that electrified the Jewish world. But the victory contained the seeds of decades of conflict. Israel's occupation of the West Bank and Gaza created a situation that would define Middle Eastern politics for generations. The war displaced 300,000 Palestinians and deepened Arab humiliation and resentment. The euphoria of 1967 became the tragedy of a conflict that, nearly sixty years later, remains unresolved.",
    "facts": [
      "Israel destroyed 452 Arab aircraft — mostly on the ground — in the first hours of the war, achieving total air superiority in a single morning",
      "The war lasted exactly 132 hours and 30 minutes, making it one of the shortest decisive conflicts in modern history",
      "UN Resolution 242, passed after the war, called for Israeli withdrawal from occupied territories in exchange for peace — its ambiguous wording has been debated for decades"
    ],
    "source": "Oren, M. B. (2002). Six Days of War: June 1967 and the Making of the Modern Middle East. Oxford University Press.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/1/14/IDF-paratroopers-western-wall-1967.jpg",
    "imageAlt": "Israeli paratroopers at the Western Wall in Jerusalem during the Six-Day War, June 1967",
    "imageCredit": "Wikimedia Commons"
  },
  {
    "date": "1968 CE",
    "title": "Tanks in Prague: Socialism with a Human Face Meets Soviet Steel",
    "brief": "Czechoslovakia dares to imagine a kinder communism, and the Soviet Union responds with 200,000 troops.",
    "detail": "In January 1968, Alexander Dubcek became First Secretary of the Czechoslovak Communist Party and launched a program of liberalization he called \"socialism with a human face.\" Censorship was eased, political prisoners were released, and citizens tasted freedoms unheard of behind the Iron Curtain. For eight extraordinary months, Czechoslovakia experienced a cultural and political renaissance — the Prague Spring. Then, on the night of August 20, 1968, 200,000 Warsaw Pact troops and 2,000 tanks from the Soviet Union, Poland, Hungary, and Bulgaria invaded Czechoslovakia. Czechoslovaks responded with remarkable nonviolent resistance: citizens removed street signs to confuse Soviet troops, confronted soldiers with arguments rather than weapons, and broadcasted from clandestine radio stations. But the outcome was never in doubt. Dubcek was arrested, flown to Moscow, and forced to sign protocols reversing his reforms. The Brezhnev Doctrine — that the Soviet Union had the right to intervene in any socialist country — was born. The Prague Spring's crushing demoralized the European left for a generation.",
    "facts": [
      "Czechoslovak citizens removed or rearranged street signs throughout the country, causing Soviet tank columns to drive in circles for hours",
      "Student Jan Palach set himself on fire in Wenceslas Square on January 16, 1969, to protest the Soviet occupation — his funeral drew hundreds of thousands",
      "Dubcek was demoted to a forestry inspector in Slovakia after the invasion and did not return to politics until the Velvet Revolution of 1989"
    ],
    "source": "Williams, K. (1997). The Prague Spring and Its Aftermath: Czechoslovak Politics, 1968-1970. Cambridge University Press.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/5/5a/Praga_Agosto_1968_sovietica.jpg",
    "imageAlt": "Soviet tanks in the streets of Prague during the Warsaw Pact invasion of August 1968",
    "imageCredit": "Wikimedia Commons"
  },
  {
    "date": "1962 CE",
    "title": "Silent Spring: The Book That Launched a Movement",
    "brief": "A marine biologist publishes a book about pesticides and accidentally invents modern environmentalism.",
    "detail": "When Rachel Carson published Silent Spring in September 1962, the chemical industry tried to destroy her. They called her a hysterical woman, a communist, a threat to agriculture. They spent $250,000 on a campaign to discredit her. They failed spectacularly. Carson's meticulously researched book documented how DDT and other synthetic pesticides were poisoning birds, fish, and the entire food chain — including humans. The title evoked a future spring in which no birds sang. Carson did not call for banning all pesticides; she argued for responsible use and ecological awareness. But the chemical industry treated any criticism as an existential threat. President Kennedy, moved by the book, ordered his Science Advisory Committee to investigate. Their report vindicated Carson. DDT was banned in the United States in 1972. The Environmental Protection Agency was created in 1970. The modern environmental movement — from Earth Day to the Clean Air Act — traces its origin to a quiet marine biologist who dared to tell the truth about poison.",
    "facts": [
      "Carson was battling breast cancer while writing Silent Spring — she died just 18 months after its publication, never seeing the DDT ban her work inspired",
      "The chemical industry launched a $250,000 campaign against Carson, with one executive suggesting she was \"probably a Communist\" — the attacks only increased public sympathy",
      "Before DDT was banned, peregrine falcon populations in the eastern United States had dropped to zero; after the ban, they recovered to over 3,000 breeding pairs"
    ],
    "source": "Lear, L. (1997). Rachel Carson: Witness for Nature. Henry Holt and Company.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/f/f4/Rachel-Carson.jpg",
    "imageAlt": "Rachel Carson, marine biologist and author of Silent Spring",
    "imageCredit": "Wikimedia Commons"
  },
  {
    "date": "1979 CE",
    "title": "The Shah Falls, the Ayatollah Rises",
    "brief": "Iran's Islamic Revolution overthrows a Western-backed monarchy and reshapes the entire Middle East.",
    "detail": "On February 1, 1979, Ayatollah Ruhollah Khomeini stepped off an Air France plane at Tehran's Mehrabad Airport after 15 years in exile. Three million Iranians lined the streets to welcome him. Within ten days, the last vestiges of Shah Mohammad Reza Pahlavi's government collapsed, ending 2,500 years of Iranian monarchy. The revolution stunned the world. Iran had been America's closest ally in the region, armed with billions in American weapons. But the Shah's secret police (SAVAK), corruption, and forced Westernization had alienated virtually every segment of society — leftists, bazaar merchants, students, and clerics alike. Khomeini unified these groups behind Islamic governance. The November 1979 seizure of the American embassy and the 444-day hostage crisis humiliated the United States and helped elect Ronald Reagan. The revolution inspired Islamist movements worldwide, terrified secular Arab leaders, and eventually produced the Iran-Iraq War — the deadliest conflict since World War II at that point. The Middle East would never be the same.",
    "facts": [
      "The CIA and British MI6 had overthrown Iran's democratically elected Prime Minister Mosaddegh in 1953 to reinstall the Shah — a fact that fueled anti-American fury for decades",
      "Three million Iranians greeted Khomeini at the airport — approximately 10% of the country's entire population at the time",
      "The 444-day hostage crisis destroyed Jimmy Carter's presidency; the hostages were released minutes after Ronald Reagan was sworn in as president"
    ],
    "source": "Abrahamian, E. (2008). A History of Modern Iran. Cambridge University Press.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/2/27/Imam_Khomeini_in_Mehrabad.jpg",
    "imageAlt": "Ayatollah Khomeini returning to Tehran during the Iranian Revolution of 1979",
    "imageCredit": "Wikimedia Commons"
  },
  {
    "date": "1978 CE",
    "title": "Camp David: Thirteen Days That Made Peace Possible",
    "brief": "An Egyptian president, an Israeli prime minister, and a Georgia peanut farmer lock themselves in a cabin and make history.",
    "detail": "In September 1978, President Jimmy Carter invited Egyptian President Anwar Sadat and Israeli Prime Minister Menachem Begin to Camp David for peace negotiations. The two leaders despised each other so thoroughly that Carter had to shuttle between their separate cabins for most of the thirteen days. The talks nearly collapsed multiple times. Begin refused to dismantle Sinai settlements; Sadat packed his bags to leave twice. Carter saved the negotiations through sheer persistence and a final emotional appeal — showing Begin photographs of his grandchildren signed with their names, reminding him what peace meant for the next generation. The resulting Camp David Accords produced a framework for Egyptian-Israeli peace that has endured for over four decades. But the agreements cost Sadat his life: he was assassinated by Islamic extremists on October 6, 1981, during a military parade. The other Arab nations accused him of betraying the Palestinian cause. It remains the only successful peace treaty between Israel and a major Arab neighbor forged through direct negotiation.",
    "facts": [
      "Carter saved the collapsing talks by giving Begin photos signed with his grandchildren's names — Begin wept and agreed to resume negotiations",
      "Sadat was assassinated on October 6, 1981, by soldiers within his own military parade — the date was chosen to coincide with the anniversary of the 1973 Yom Kippur War",
      "Begin and Sadat shared the 1978 Nobel Peace Prize, but Begin never fully accepted Palestinian statehood, a tension that haunts the region to this day"
    ],
    "source": "Wright, L. (2014). Thirteen Days in September: Carter, Begin, and Sadat at Camp David. Alfred A. Knopf.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/d/d5/Camp_David%2C_Menachem_Begin%2C_Anwar_El_Sadat%2C_1978.jpg",
    "imageAlt": "Menachem Begin and Anwar Sadat shaking hands at Camp David with Jimmy Carter in 1978",
    "imageCredit": "Wikimedia Commons"
  },
  {
    "date": "1973 CE",
    "title": "The Oil Weapon: OPEC Shakes the World",
    "brief": "Arab oil producers turn off the taps and suddenly the West discovers that its entire civilization runs on imported petroleum.",
    "detail": "On October 17, 1973, Arab members of OPEC imposed an oil embargo against nations supporting Israel in the Yom Kippur War, including the United States and the Netherlands. The price of oil quadrupled from $3 to $12 per barrel in months. Gas stations across America ran dry. Drivers waited in lines stretching for miles. President Nixon imposed a national speed limit of 55 mph. The crisis exposed a vulnerability that no one had wanted to see: the industrialized world's complete dependence on Middle Eastern oil. The embargo lasted only five months, but its effects were transformative. Western nations created the International Energy Agency, began strategic petroleum reserves, and — for the first time — seriously considered energy efficiency and alternative sources. Japan, utterly dependent on imported oil, pivoted to nuclear power and fuel-efficient automobiles, launching the Japanese auto industry's global dominance. The 1973 oil crisis ended the postwar economic boom, ushered in an era of inflation and stagnation (\"stagflation\"), and demonstrated that economic power could be wielded as effectively as military force.",
    "facts": [
      "During the crisis, some American states implemented odd-even rationing: cars with odd-numbered license plates could buy gas on odd days, and vice versa",
      "Oil prices quadrupled from roughly $3 to $12 per barrel in just six months — adjusted for inflation, it was the most dramatic commodity price shock in modern history",
      "The crisis prompted the creation of the U.S. Strategic Petroleum Reserve, which can hold up to 714 million barrels of crude oil in underground salt caverns along the Gulf Coast"
    ],
    "source": "Yergin, D. (1991). The Prize: The Epic Quest for Oil, Money, and Power. Simon & Schuster.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/4/4a/Line_at_a_gas_station%2C_June_15%2C_1979.jpg",
    "imageAlt": "Long lines of cars waiting at a gas station during the 1970s oil crisis",
    "imageCredit": "Wikimedia Commons"
  },
  {
    "date": "1980 – 1989 CE",
    "title": "Solidarity: A Shipyard Electrician Takes on an Empire",
    "brief": "A mustachioed electrician in Gdansk starts a labor union and accidentally begins the end of communism in Europe.",
    "detail": "In August 1980, workers at the Lenin Shipyard in Gdansk, Poland, went on strike. Their leader was Lech Walesa, a 37-year-old electrician with a walrus mustache and an extraordinary gift for organizing. The strike produced something unprecedented in the communist world: Solidarity, an independent trade union that within a year had 10 million members — a quarter of Poland's population. The Communist government, terrified, imposed martial law on December 13, 1981, arresting Walesa and thousands of activists. Solidarity was banned. But it survived underground, sustained by the Catholic Church, Western support, and the stubborn conviction that workers' rights mattered even — especially — in a workers' state. When Gorbachev's reforms loosened Moscow's grip, Solidarity re-emerged. In June 1989, Poland held semi-free elections, and Solidarity swept every contested seat. Walesa became president in 1990. Poland's peaceful revolution proved that communism could be overthrown without a shot — a model the rest of Eastern Europe would follow within months.",
    "facts": [
      "At its peak, Solidarity had 10 million members — roughly one-quarter of Poland's entire population and ten times the membership of the Polish Communist Party",
      "Pope John Paul II's 1979 visit to Poland — the first papal visit to a communist country — is widely credited with emboldening the movement that became Solidarity",
      "When martial law was declared, underground Solidarity printed newspapers, ran secret schools, and broadcast pirate radio — creating a parallel civil society within a police state"
    ],
    "source": "Garton Ash, T. (1983). The Polish Revolution: Solidarity. Charles Scribner's Sons.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/b/b5/Lech_Walesa_-_Aug_1980.jpg",
    "imageAlt": "Lech Walesa speaking to striking workers at the Lenin Shipyard in Gdansk, August 1980",
    "imageCredit": "Wikimedia Commons"
  },
  {
    "date": "1948 – 1994 CE",
    "title": "Apartheid and the Long Walk to Freedom",
    "brief": "South Africa builds a system of racial tyranny so complete that dismantling it seems impossible — until one prisoner proves otherwise.",
    "detail": "In 1948, South Africa's National Party formalized a system of racial segregation that classified every citizen by race and dictated where they could live, work, eat, and love. Apartheid — Afrikaans for \"separateness\" — created one of the most systematically oppressive regimes in history. Black South Africans were confined to impoverished \"homelands,\" denied the vote, and subjected to pass laws enforced with casual brutality. Nelson Mandela, a lawyer who co-founded the ANC's armed wing after the 1960 Sharpeville massacre, was sentenced to life imprisonment in 1964. He spent 27 years in prison — 18 of them on Robben Island, breaking rocks in a lime quarry. Yet Mandela emerged in 1990 without bitterness, negotiating a peaceful transition to democracy that the world thought impossible. The 1994 elections — in which Black South Africans voted for the first time — produced lines stretching for miles. Mandela became president and chose reconciliation over revenge, establishing the Truth and Reconciliation Commission. It was the 20th century's most improbable triumph of the human spirit.",
    "facts": [
      "Mandela spent 27 years in prison — when he entered, color television did not exist; when he left, the Berlin Wall had fallen and the Cold War was over",
      "During apartheid, interracial marriage was illegal, and the \"pencil test\" was used to classify race: if a pencil placed in your hair fell out, you were classified as white",
      "On election day in 1994, some voters waited in line for over 12 hours — many elderly Black South Africans wept as they cast a ballot for the first time in their lives"
    ],
    "source": "Mandela, N. (1994). Long Walk to Freedom: The Autobiography of Nelson Mandela. Little, Brown and Company.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/1/14/Nelson_Mandela-2008_%28edit%29.jpg",
    "imageAlt": "Nelson Mandela, anti-apartheid revolutionary and first Black president of South Africa",
    "imageCredit": "Wikimedia Commons"
  },
  {
    "date": "1989 CE",
    "title": "Tank Man: One Person Against an Army",
    "brief": "An anonymous man with shopping bags stands in front of a column of tanks and creates the defining image of individual defiance.",
    "detail": "On June 5, 1989, the day after the Chinese military had massacred pro-democracy protesters in and around Tiananmen Square, a lone man stepped into the path of a column of Type 59 tanks heading down Chang'an Avenue. He carried shopping bags. The lead tank tried to go around him; he sidestepped to block it again. The extraordinary standoff — captured by photographers from the Beijing Hotel — lasted several minutes before bystanders pulled the man to safety. His identity has never been confirmed. The Tiananmen Square protests had begun in April, when hundreds of thousands of students, workers, and citizens occupied the square to demand democratic reforms following the death of reformist leader Hu Yaobang. The government declared martial law and on the night of June 3-4, sent troops and tanks into the city. Estimates of the dead range from several hundred to several thousand — the Chinese government has never released a count. The image of Tank Man became one of the most powerful photographs in history, banned within China, where the massacre itself has been erased from public memory.",
    "facts": [
      "Tank Man's identity remains unknown — various theories have identified him as Wang Weilin, but the Chinese government has never confirmed this and the man has never come forward",
      "The Chinese government's censorship of the massacre is so thorough that many young Chinese citizens have never heard of it; searches for \"June 4\" are blocked on Chinese social media",
      "The protests were the largest pro-democracy movement in Chinese history, with estimates of up to one million people occupying Tiananmen Square at the movement's peak"
    ],
    "source": "Lim, L. (2014). The People's Republic of Amnesia: Tiananmen Revisited. Oxford University Press.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/1/1f/Tianasquare.jpg",
    "imageAlt": "Protesters gathered in Tiananmen Square, Beijing, during the 1989 pro-democracy demonstrations",
    "imageCredit": "Wikimedia Commons"
  },
  {
    "date": "1981 – 1990 CE",
    "title": "The Plague Years: AIDS Rewrites Medicine and Society",
    "brief": "A mysterious disease kills thousands before the world even acknowledges it exists — and the fight for recognition changes activism forever.",
    "detail": "On June 5, 1981, the CDC reported five cases of a rare pneumonia in young gay men in Los Angeles. Within two years, the disease had a name — Acquired Immune Deficiency Syndrome — and a terrifying trajectory. AIDS killed swiftly, visibly, and without discrimination, though the political response was shaped entirely by discrimination. President Reagan did not publicly say the word \"AIDS\" until 1985, by which point over 12,000 Americans had died. The virus was identified as HIV in 1983, but effective treatment would not arrive until 1996 with protease inhibitors. In the meantime, an entire generation of gay men was decimated. ACT UP, formed in 1987, pioneered a confrontational style of activism — die-ins, FDA headquarters invasions, unfurling a giant condom over Senator Jesse Helms's house — that ultimately forced the government and pharmaceutical industry to accelerate research. The AIDS crisis transformed public health policy, gay rights activism, and the relationship between patients and the medical establishment. By 2023, AIDS had killed over 40 million people worldwide.",
    "facts": [
      "Reagan did not mention AIDS publicly until September 1985 — by then 12,088 Americans had already died, and his press secretary had joked about the disease in briefings",
      "ACT UP's slogan \"Silence = Death\" became one of the most recognizable symbols in activist history, and their tactics directly accelerated FDA drug approval processes",
      "The AIDS Memorial Quilt, first displayed on the National Mall in 1987, eventually grew to 48,000 panels covering over 1.3 million square feet — the largest community art project in the world"
    ],
    "source": "Shilts, R. (1987). And the Band Played On: Politics, People, and the AIDS Epidemic. St. Martin's Press.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/4/4d/AIDS_Quilt.jpg",
    "imageAlt": "The AIDS Memorial Quilt displayed on the National Mall in Washington, D.C.",
    "imageCredit": "Wikimedia Commons"
  },
  {
    "date": "1965 – 1985 CE",
    "title": "The Green Revolution: Feeding a Planet",
    "brief": "New crop varieties and farming techniques avert a predicted famine of billions — but at a hidden environmental cost.",
    "detail": "In the 1960s, credible scientists predicted that mass starvation would kill hundreds of millions of people by the 1980s. Norman Borlaug thought otherwise. The American agronomist had spent decades breeding high-yield, disease-resistant wheat varieties in Mexico. When India and Pakistan faced famine in the mid-1960s, Borlaug's semi-dwarf wheat was introduced along with irrigation, fertilizers, and modern farming techniques. The results were staggering: India's wheat production doubled in five years. Pakistan became self-sufficient in wheat by 1968. Similar advances in rice, led by the International Rice Research Institute in the Philippines, transformed food production across Asia. Borlaug was credited with saving over a billion lives and won the Nobel Peace Prize in 1970. But the Green Revolution had costs: it favored wealthy farmers who could afford inputs, depleted groundwater, increased chemical runoff, and reduced crop biodiversity. The revolution proved that human ingenuity could outpace Malthusian predictions — but it did not solve the political and economic roots of hunger.",
    "facts": [
      "Norman Borlaug is credited with saving more lives than any other person in history — an estimated one billion people were saved from starvation by his crop varieties",
      "India's wheat production jumped from 12 million tons in 1965 to 23 million tons in 1970 — the most dramatic increase in agricultural productivity in a single country",
      "The Green Revolution reduced global crop genetic diversity dangerously: by the 1990s, 75% of the world's food came from just twelve plant species and five animal species"
    ],
    "source": "Hesser, L. (2006). The Man Who Fed the World: Nobel Peace Prize Laureate Norman Borlaug and His Battle to End World Hunger. Durban House.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/4/41/Norman_Borlaug.jpg",
    "imageAlt": "Norman Borlaug, father of the Green Revolution, in a wheat field",
    "imageCredit": "Wikimedia Commons"
  },
  {
    "date": "1979 – 1989 CE",
    "title": "The Soviet Union's Vietnam: Afghanistan",
    "brief": "Moscow sends an army into the mountains of Afghanistan and discovers the same lesson America learned in Vietnam — some wars cannot be won.",
    "detail": "On December 24, 1979, Soviet forces invaded Afghanistan to prop up a faltering communist government. What followed was a decade-long guerrilla war that bled the Soviet military white. The mujahideen — Afghan resistance fighters supported by the United States, Pakistan, Saudi Arabia, and China — used the mountainous terrain to devastating effect against Soviet conventional forces. The CIA's Operation Cyclone funneled billions in weapons to the mujahideen, including Stinger anti-aircraft missiles that neutralized Soviet helicopter superiority. The war killed 15,000 Soviet soldiers and over a million Afghan civilians. It also created a generation of battle-hardened jihadists, including Osama bin Laden, whose Arab volunteer network would later become al-Qaeda. The Soviet withdrawal in February 1989 — broadcast on television as demoralized troops crossed the Friendship Bridge — was a humiliating defeat that accelerated the Soviet Union's collapse. Afghanistan itself descended into civil war, then Taliban rule, then another foreign occupation. The \"Graveyard of Empires\" lived up to its name once again.",
    "facts": [
      "The CIA's Operation Cyclone was one of the longest and most expensive covert operations in history, funneling an estimated $3 billion to Afghan mujahideen over a decade",
      "Stinger missiles, provided to the mujahideen starting in 1986, shot down an estimated 269 Soviet aircraft and fundamentally changed the war's dynamics",
      "Many of the mujahideen fighters armed and trained by the CIA during the 1980s later joined the Taliban or al-Qaeda — a textbook case of blowback"
    ],
    "source": "Coll, S. (2004). Ghost Wars: The Secret History of the CIA, Afghanistan, and Bin Laden, from the Soviet Invasion to September 10, 2001. Penguin Press.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/a/a8/Evstafiev-afghan-apc-702.jpg",
    "imageAlt": "Soviet armored vehicle in Afghanistan during the Soviet-Afghan War",
    "imageCredit": "Wikimedia Commons"
  },
  {
    "date": "1989 CE",
    "title": "The Velvet Revolution: Communism Falls Without a Shot",
    "brief": "Czechoslovakia overthrows 41 years of communist rule in eleven days — led by a playwright who had been in prison six months earlier.",
    "detail": "On November 17, 1989, Czech police brutally attacked a peaceful student demonstration in Prague. Rather than intimidating the public, the crackdown ignited a revolution. Within days, hundreds of thousands filled Wenceslas Square, jangling their keys — a gesture meaning \"your time is up.\" The revolution's unlikely leader was Vaclav Havel, a dissident playwright who had been imprisoned for his writings just months earlier. Havel and the Civic Forum movement negotiated with the collapsing communist government, and on December 29, Havel was elected president of Czechoslovakia by the same parliament that had banned his plays. The transition was so peaceful that it earned the name \"Velvet Revolution.\" There were no executions, no purges, no score-settling. When asked how it was possible, Havel replied that \"truth and love will prevail over lies and hatred\" — a sentiment that seemed naive until it actually happened. Czechoslovakia peacefully divided into the Czech Republic and Slovakia on January 1, 1993, in what was dubbed the \"Velvet Divorce.\"",
    "facts": [
      "Havel went from political prisoner to president in six months — perhaps the most dramatic personal transformation in modern political history",
      "Protesters jangled their keys in unison, a symbol meaning \"your time is up\" that became the sonic signature of the Velvet Revolution",
      "The \"Velvet Divorce\" — Czechoslovakia's peaceful split into the Czech Republic and Slovakia on January 1, 1993 — was conducted without a referendum and remains controversial"
    ],
    "source": "Havel, V. (1990). Disturbing the Peace: A Conversation with Karel Hvizdala. Alfred A. Knopf.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/3/38/Havlov%C3%A9_n%C3%A1m%C4%9Bst%C3%AD%2C_Praha_1%2C_Prague%2C_Czech_Republic_-_panoramio.jpg",
    "imageAlt": "Crowds gathering in Prague during the Velvet Revolution of 1989",
    "imageCredit": "Wikimedia Commons"
  },
  {
    "date": "1960 – 1970 CE",
    "title": "The Year Africa Broke Free: Decolonization Sweeps a Continent",
    "brief": "In a single generation, most of Africa throws off colonial rule — rewriting the map but inheriting borders drawn by strangers.",
    "detail": "In 1960 alone, seventeen African nations gained independence from European colonial powers. The year was so transformative it was dubbed the \"Year of Africa.\" By 1970, nearly the entire continent was independent. The decolonization movement was driven by African nationalism, the weakening of European empires after World War II, Cold War competition for influence, and the sheer unsustainability of governing millions of people against their will. Some transitions were peaceful: Ghana's independence in 1957 under Kwame Nkrumah became a model. Others were catastrophically violent: the Congo's independence from Belgium in 1960 immediately dissolved into civil war, foreign intervention, and the assassination of Prime Minister Patrice Lumumba — almost certainly orchestrated by the CIA and Belgian intelligence. The newly independent nations faced enormous challenges: artificial borders drawn at the 1884 Berlin Conference split ethnic groups and combined rival ones, economies designed to extract resources rather than develop them, and Cold War superpowers eager to install compliant dictators. Africa's liberation was real, but so was the legacy of colonialism.",
    "facts": [
      "Seventeen African nations gained independence in 1960 alone — more countries were born in that single year than in any other year in history",
      "Patrice Lumumba, the Congo's first democratically elected leader, was assassinated in January 1961 with the complicity of the CIA and Belgian intelligence — his body was dissolved in acid",
      "Most African borders were drawn at the 1884 Berlin Conference by European powers who had never visited the territories — these borders split over 177 ethnic groups across multiple countries"
    ],
    "source": "Cooper, F. (2002). Africa Since 1940: The Past of the Present. Cambridge University Press.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/2/23/Kwame_Nkrumah_%28JFKWHP-AR6409-A%29.jpg",
    "imageAlt": "Kwame Nkrumah, first president of Ghana and pan-African independence leader",
    "imageCredit": "Wikimedia Commons"
  },
  {
    "date": "1960s – 1980s CE",
    "title": "The Women's Liberation Movement: The Personal Becomes Political",
    "brief": "Women demand equality in wages, rights, and daily life — and transform every institution from the boardroom to the bedroom.",
    "detail": "In 1963, Betty Friedan published The Feminine Mystique, giving voice to the discontent of millions of women confined to domestic roles. The book sold three million copies and ignited the second-wave feminist movement. The National Organization for Women (NOW), founded in 1966, fought for workplace equality, reproductive rights, and legal protections. The movement won landmark victories: Title IX guaranteed equal access to education in 1972, Roe v. Wade established abortion rights in 1973, and the Equal Credit Opportunity Act of 1974 allowed women to obtain credit cards without a male co-signer. But the movement's most profound impact was cultural. Consciousness-raising groups — small gatherings where women shared personal experiences — revealed that individual problems like workplace harassment, unequal housework, and domestic violence were actually systemic patterns. \"The personal is political\" became the movement's defining insight. The Equal Rights Amendment passed Congress in 1972 but fell three states short of ratification, a defeat that energized both feminists and the conservative backlash for decades.",
    "facts": [
      "Before 1974, American women could not obtain a credit card, mortgage, or business loan in their own name without a male co-signer — regardless of their income",
      "Title IX, which revolutionized women's sports, was only 37 words long — its sweeping impact was largely unintended by the legislators who passed it",
      "The Equal Rights Amendment, first proposed in 1923, passed Congress in 1972 but fell three states short of ratification — it has never been added to the Constitution"
    ],
    "source": "Friedan, B. (1963). The Feminine Mystique. W. W. Norton & Company.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/5/52/Betty_Friedan_1960.jpg",
    "imageAlt": "Betty Friedan, author of The Feminine Mystique and founder of the modern feminist movement",
    "imageCredit": "Wikimedia Commons"
  },
  {
    "date": "1982 CE",
    "title": "The Falklands War: The Empire Strikes Back",
    "brief": "Argentina invades a cluster of windswept islands in the South Atlantic, and Margaret Thatcher sends the Royal Navy 8,000 miles to take them back.",
    "detail": "On April 2, 1982, Argentine military forces invaded the Falkland Islands, a British overseas territory of 1,800 inhabitants and considerably more sheep, located 300 miles off the Argentine coast. The military junta led by General Leopoldo Galtieri expected Britain to accept the fait accompli — the islands were 8,000 miles from London, and surely Margaret Thatcher wouldn't fight a war over a few sheep farmers. Thatcher proved them catastrophically wrong. Within three days, she dispatched a naval task force of 127 ships, including two aircraft carriers, on the longest naval expedition since World War II. The 74-day war that followed was a bloody anachronism — naval battles, amphibious landings, and trench warfare that felt more like 1944 than 1982. Argentina lost the cruiser General Belgrano to a British submarine, killing 323 sailors. Britain lost six ships to Argentine air attacks. When British forces accepted Argentina's surrender on June 14, 649 Argentines and 255 Britons were dead. The defeat collapsed the Argentine junta and restored Argentine democracy. Thatcher's popularity soared, securing her re-election in 1983.",
    "facts": [
      "The Argentine cruiser General Belgrano was sunk by the British submarine HMS Conqueror outside the declared exclusion zone, killing 323 sailors — it remains controversial",
      "The Falklands' population of roughly 1,800 people was vastly outnumbered by its sheep population of approximately 500,000",
      "Argentina's defeat directly led to the fall of the military junta and the return of democracy — General Galtieri was later convicted of human rights abuses"
    ],
    "source": "Hastings, M. & Jenkins, S. (1983). The Battle for the Falklands. W. W. Norton & Company.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/0/08/Falklands%2C_Jason_Islands-2.jpg",
    "imageAlt": "The Falkland Islands landscape, the remote territory at the center of the 1982 war",
    "imageCredit": "Wikimedia Commons"
  },
  {
    "date": "1970 CE",
    "title": "Earth Day: Twenty Million Americans Discover the Environment",
    "brief": "A U.S. senator, a polluted river, and a generation of angry students create the largest single-day demonstration in American history.",
    "detail": "On April 22, 1970, an estimated 20 million Americans — 10% of the U.S. population — took to the streets, parks, and auditoriums in the first Earth Day. The event was the brainchild of Senator Gaylord Nelson of Wisconsin, who was inspired by the massive antiwar teach-ins on college campuses and horrified by the 1969 Santa Barbara oil spill. But the spark that made Earth Day explode was the Cuyahoga River catching fire in Cleveland in June 1969 — a river so polluted with industrial waste that it literally burned. Earth Day unified disparate concerns — air pollution, water contamination, pesticides, wilderness destruction — into a single movement. The political impact was immediate and extraordinary: within eight months, President Nixon created the Environmental Protection Agency. Within two years, Congress passed the Clean Air Act, Clean Water Act, and Endangered Species Act — the most significant environmental legislation in history. Earth Day demonstrated that environmental protection was not a fringe concern but a mainstream demand, supported across party lines in an era when bipartisan cooperation was still possible.",
    "facts": [
      "The Cuyahoga River in Cleveland had actually caught fire thirteen times before 1969, but the Time magazine photograph that went viral was actually from a 1952 fire",
      "Earth Day 1970 drew an estimated 20 million participants — roughly 10% of the entire U.S. population at the time, making it the largest single-day protest in American history",
      "The EPA was created by Republican President Nixon eight months after the first Earth Day — environmental protection was a bipartisan issue in the 1970s"
    ],
    "source": "Rome, A. (2013). The Genius of Earth Day: How a 1970 Teach-In Unexpectedly Made the First Green Generation. Hill and Wang.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/2/21/Earth_Day_Flag.png",
    "imageAlt": "The Earth Day flag, symbol of the environmental movement launched on April 22, 1970",
    "imageCredit": "Wikimedia Commons"
  },
  {
    "date": "1961 CE",
    "title": "Gagarin Orbits Earth: \"I See No God Up Here\"",
    "brief": "A Soviet cosmonaut becomes the first human in space, orbiting the planet once in 108 minutes and terrifying the United States.",
    "detail": "On April 12, 1961, Yuri Gagarin squeezed into the tiny Vostok 1 capsule, launched from the Baikonur Cosmodrome in Kazakhstan, and became the first human being to travel into outer space. His flight lasted 108 minutes — a single orbit of Earth at an altitude of 327 kilometers. When he gazed out the window, he reportedly said, \"The Earth is blue... how wonderful. It is amazing.\" The flight was extraordinarily dangerous: the re-entry module barely separated from the service module, Gagarin experienced 8g forces during re-entry, and he ejected from the capsule at 7,000 meters altitude, parachuting to a farm field where an astonished woman and her daughter encountered a man in an orange suit and white helmet. Gagarin's achievement was a massive propaganda victory for the Soviet Union, coming just weeks before Kennedy's Bay of Pigs disaster. The humiliation directly prompted Kennedy's famous speech committing America to landing on the Moon. Gagarin became a global celebrity but was killed in a routine training flight in 1968 at age 34.",
    "facts": [
      "Gagarin had to eject from his capsule and parachute the final 7 kilometers to the ground — the Soviets concealed this for years because FAI rules required the pilot to land with the craft",
      "When he landed in a farm field, the first people he encountered were a woman and her granddaughter who were terrified by his orange spacesuit — he assured them: \"I am a friend\"",
      "Gagarin's achievement so alarmed President Kennedy that within six weeks he committed the United States to landing a man on the Moon before the end of the decade"
    ],
    "source": "Jenks, A. (2012). The Cosmonaut Who Couldn't Stop Smiling: The Life and Legend of Yuri Gagarin. Northern Illinois University Press.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/1/13/Vostok-1_patch.svg",
    "imageAlt": "Vostok 1 mission insignia commemorating Yuri Gagarin's first human spaceflight",
    "imageCredit": "Wikimedia Commons"
  },
  {
    "date": "1950s – 1970s CE",
    "title": "The Semiconductor Revolution: Sand Becomes Thought",
    "brief": "Engineers in a California valley learn to etch circuits into silicon crystals, and a region of fruit orchards becomes the capital of the future.",
    "detail": "In 1947, William Shockley, John Bardeen, and Walter Brattain invented the transistor at Bell Labs, replacing fragile vacuum tubes with solid-state devices. But it was Shockley's fateful decision to start a company in Mountain View, California, near where he grew up, that created Silicon Valley. Eight of his employees — the \"traitorous eight\" — left in 1957 to found Fairchild Semiconductor, which became the nursery of the entire industry. Robert Noyce and Gordon Moore left Fairchild to found Intel in 1968. In 1971, Intel introduced the 4004, the first commercial microprocessor — a computer on a chip. Moore had predicted in 1965 that the number of transistors on a chip would double roughly every two years, a forecast so reliable it became known as Moore's Law and governed the semiconductor industry for half a century. The implications were world-changing: computation became exponentially cheaper and more powerful, enabling everything from pocket calculators to the internet to artificial intelligence. A region of apricot orchards became the most valuable piece of real estate in human history.",
    "facts": [
      "The \"traitorous eight\" who left Shockley Semiconductor in 1957 directly or indirectly founded 65 companies, including Intel, AMD, and the entire venture capital ecosystem of Silicon Valley",
      "Moore's Law predicted transistor counts would double roughly every two years — this held true for over 50 years, the most accurate technology forecast in history",
      "Intel's 4004 microprocessor in 1971 had 2,300 transistors; by 2024, cutting-edge chips contained over 100 billion — a 40-million-fold increase in 53 years"
    ],
    "source": "Isaacson, W. (2014). The Innovators: How a Group of Hackers, Geniuses, and Geeks Created the Digital Revolution. Simon & Schuster.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/0/0b/Intel_C4004.jpg",
    "imageAlt": "Intel 4004 microprocessor, the first commercial single-chip microprocessor",
    "imageCredit": "Wikimedia Commons"
  },
  {
    "date": "1970s – 1980s CE",
    "title": "Punk, Hip-Hop, and the Sound of Rebellion",
    "brief": "Two musical revolutions — one from London's gutters, one from the Bronx's block parties — give voice to a generation that feels unheard.",
    "detail": "In 1976, the Sex Pistols played their first gig at Saint Martins School of Art in London, and punk rock exploded into British culture like a Molotov cocktail. Three chords, no pretension, and a snarling rejection of everything comfortable. \"No future,\" Johnny Rotten screamed, and a generation of working-class kids who felt abandoned by both left and right heard themselves for the first time. Meanwhile, across the Atlantic, something equally revolutionary was fermenting in the South Bronx. On August 11, 1973, DJ Kool Herc threw a back-to-school party at 1520 Sedgwick Avenue, extending the breakbeat sections of funk records and inventing what would become hip-hop. MCs rhymed over the beats. B-boys and B-girls danced. Graffiti writers tagged the subways. By the 1980s, hip-hop had evolved from block-party entertainment into a global cultural force. Both movements were born from marginalization, economic decline, and the conviction that if the mainstream won't give you a voice, you create your own.",
    "facts": [
      "DJ Kool Herc's party at 1520 Sedgwick Avenue in the Bronx on August 11, 1973, is widely considered the birthdate of hip-hop — the building is now on the National Register of Historic Places",
      "The Sex Pistols' \"God Save the Queen\" reached number two on the UK charts during Queen Elizabeth's Silver Jubilee in 1977 — many believe it actually reached number one but was suppressed",
      "Grandmaster Flash and the Furious Five's \"The Message\" (1982) was the first hip-hop track inducted into the Grammy Hall of Fame and is considered one of the most important songs in music history"
    ],
    "source": "Chang, J. (2005). Can't Stop Won't Stop: A History of the Hip-Hop Generation. St. Martin's Press.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/6/6d/Graffiti_in_Shoreditch%2C_London_-_Zabou_%2813820937345%29.jpg",
    "imageAlt": "Street art and graffiti culture, one of the pillars of the hip-hop movement",
    "imageCredit": "Wikimedia Commons"
  },
  {
    "date": "1977 CE",
    "title": "Voyager Launches: Humanity's Message in a Bottle",
    "brief": "NASA sends two spacecraft on a grand tour of the outer planets, carrying a golden record addressed to anyone who might find it in a billion years.",
    "detail": "In the summer of 1977, NASA launched Voyager 1 and Voyager 2 on what was supposed to be a four-year mission to Jupiter and Saturn. The spacecraft exploited a rare planetary alignment that occurs once every 176 years, using each planet's gravity to sling them toward the next. Voyager 1 revealed Jupiter's Great Red Spot in stunning detail and discovered active volcanoes on Io. Voyager 2 went on to visit Uranus and Neptune — the only spacecraft ever to do so. But the most poetic decision was Carl Sagan's: each spacecraft carried a Golden Record, a 12-inch gold-plated copper disc containing sounds and images from Earth — Bach, Chuck Berry, whale songs, greetings in 55 languages, a mother's first words to her newborn child. The records were designed to be playable by any civilization that found them. In 2012, Voyager 1 crossed into interstellar space, becoming the first human-made object to leave the solar system. As of 2024, both Voyagers are still transmitting from over 15 billion miles away, running on the power equivalent of a refrigerator light bulb.",
    "facts": [
      "Carl Sagan wanted to include \"Here Comes the Sun\" by the Beatles on the Golden Record, but EMI refused to grant copyright permission for interstellar distribution",
      "Voyager 1's famous \"Pale Blue Dot\" photograph, taken in 1990 at Sagan's request from 3.7 billion miles away, shows Earth as a tiny speck — \"a mote of dust suspended in a sunbeam\"",
      "Both Voyagers are still transmitting data from over 15 billion miles away, powered by plutonium-238 generators producing about 250 watts — less than a household light bulb"
    ],
    "source": "Sagan, C. (1994). Pale Blue Dot: A Vision of the Human Future in Space. Random House.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/d/d2/Voyager.jpg",
    "imageAlt": "Voyager spacecraft with its distinctive golden record and antenna dish",
    "imageCredit": "Wikimedia Commons"
  },
  {
    "date": "1955 – 1968 CE",
    "title": "Freedom Riders, Sit-Ins, and the March from Selma",
    "brief": "Beyond the famous speeches, the Civil Rights Movement was built by ordinary people who risked their lives on buses, at lunch counters, and on bridges.",
    "detail": "The Civil Rights Movement was not one march or one speech — it was thousands of acts of courage by ordinary people. In 1955, Rosa Parks refused to give up her bus seat in Montgomery, Alabama, sparking a 381-day boycott led by a 26-year-old pastor named Martin Luther King Jr. In 1960, four Black college freshmen sat down at a Woolworth's lunch counter in Greensboro, North Carolina, and refused to leave — within weeks, sit-ins had spread to 55 cities. In 1961, Freedom Riders — Black and white activists — boarded buses to test desegregation rulings, enduring beatings, firebombings, and imprisonment. In 1963, Birmingham police commissioner Bull Connor turned fire hoses and attack dogs on child demonstrators — the images broadcast worldwide horrified the nation. In 1965, state troopers attacked marchers crossing the Edmund Pettus Bridge in Selma on \"Bloody Sunday,\" beating them with clubs and tear gas. The footage forced President Johnson to push the Voting Rights Act through Congress. Each confrontation followed the same pattern: nonviolent protesters exposed the violence of segregation, the cameras recorded it, and the nation's conscience was forced to respond.",
    "facts": [
      "Rosa Parks was not simply \"tired\" — she was a trained NAACP activist who had attended the Highlander Folk School, which taught nonviolent resistance techniques",
      "The Greensboro Four who launched the sit-in movement were 17- and 18-year-old college freshmen — within two months, sit-ins had spread to 55 cities in 13 states",
      "Freedom Riders were so severely beaten in Anniston, Alabama, that their bus was firebombed — yet riders continued to board buses throughout the summer of 1961"
    ],
    "source": "Branch, T. (1988). Parting the Waters: America in the King Years, 1954-63. Simon & Schuster.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/8/8a/Greensboro_sit-in_02.jpg",
    "imageAlt": "Participants in the Greensboro sit-in at the Woolworth's lunch counter, 1960",
    "imageCredit": "Wikimedia Commons"
  },
  {
    "date": "1970s – 1980s CE",
    "title": "Fiber Optics: Light Becomes the Nervous System of Civilization",
    "brief": "Engineers discover how to send information at the speed of light through glass threads thinner than a human hair.",
    "detail": "In 1966, Chinese-British engineer Charles Kao published a paper arguing that optical fibers could carry information over long distances if impurities in the glass could be reduced. Most experts dismissed the idea — glass was opaque; everyone knew that. But Kao was right. By 1970, Corning Glass Works had produced a fiber pure enough to transmit light for kilometers. The first commercial fiber optic telephone system was installed in 1977. By the 1980s, undersea fiber optic cables were crossing oceans, replacing copper cables that could carry a few thousand simultaneous calls with glass fibers that could carry millions. The technology worked by encoding information as pulses of laser light bouncing through a glass core via total internal reflection — data traveling at the speed of light through a strand thinner than a human hair. Kao won the Nobel Prize in Physics in 2009. His invention became the physical backbone of the internet, carrying over 99% of intercontinental data traffic. Without fiber optics, the digital revolution would have been impossible.",
    "facts": [
      "A single modern fiber optic strand can carry over 100 terabits per second — enough to transmit the entire contents of the Library of Congress in less than a second",
      "Over 99% of international internet traffic travels through undersea fiber optic cables, not satellites — there are over 1.3 million kilometers of submarine cables on the ocean floor",
      "Charles Kao was diagnosed with Alzheimer's disease before receiving his 2009 Nobel Prize and was unable to deliver the traditional Nobel lecture"
    ],
    "source": "Hecht, J. (1999). City of Light: The Story of Fiber Optics. Oxford University Press.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/4/49/Fibreoptic.jpg",
    "imageAlt": "Fiber optic cables illuminated, showing the glass strands that carry the world's data",
    "imageCredit": "Wikimedia Commons"
  },
  {
    "date": "1953 – 1975 CE",
    "title": "Polio Conquered: The Vaccine That Saved a Generation",
    "brief": "Jonas Salk develops a vaccine against the disease that terrorized every American parent — and refuses to patent it.",
    "detail": "In the summer of 1952, polio paralyzed 58,000 Americans, killed 3,145, and left thousands more dependent on iron lungs — tank-like machines that breathed for patients whose chest muscles no longer worked. Parents kept children indoors, avoided swimming pools, and lived in terror of a virus that struck without warning. Jonas Salk, a researcher at the University of Pittsburgh, developed an injectable vaccine using inactivated virus. The 1954 field trial was the largest medical experiment in history: 1.8 million children — \"Polio Pioneers\" — received injections. When the results were announced on April 12, 1955, church bells rang across America. People wept in the streets. Salk became an instant hero. When Edward R. Murrow asked who owned the patent on the vaccine, Salk replied: \"Well, the people, I would say. Could you patent the sun?\" Albert Sabin later developed an oral vaccine that was even easier to distribute. Polio cases dropped 99.9% worldwide. By 2024, the virus remained endemic in only two countries.",
    "facts": [
      "When asked who owned the patent on his vaccine, Salk replied: \"Could you patent the sun?\" — by not patenting it, he forfeited an estimated $7 billion in personal earnings",
      "The 1954 polio vaccine trial involved 1.8 million children — the largest medical experiment in history, with results announced on the 10th anniversary of FDR's death",
      "At the peak of polio epidemics, some cities banned children from movie theaters, swimming pools, and public gatherings — the terror was comparable to COVID-19 for parents of the 1950s"
    ],
    "source": "Oshinsky, D. M. (2005). Polio: An American Story. Oxford University Press.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/3/36/SalijkAtPitt.jpg",
    "imageAlt": "Jonas Salk administering the polio vaccine he developed at the University of Pittsburgh",
    "imageCredit": "Wikimedia Commons"
  },
  {
    "date": "1973 CE",
    "title": "The First Genetic Engineering: Playing God with DNA",
    "brief": "Two scientists splice genes from one organism into another, and biology will never be the same.",
    "detail": "In 1973, Stanley Cohen and Herbert Boyer performed an experiment that changed the trajectory of life on Earth. They took a gene from one species of bacterium and inserted it into another using restriction enzymes — molecular scissors that could cut DNA at precise locations — and a bacterial plasmid as a vector. The recombinant bacteria reproduced, copying the foreign gene with each division. It was the first time in 3.8 billion years of evolution that genes had been deliberately moved between species by intelligence rather than natural selection. The implications were immediately apparent and deeply unsettling. At the 1975 Asilomar Conference, scientists imposed a voluntary moratorium on certain experiments, debating whether they had created something too dangerous to continue. They decided to proceed with safeguards. The technology led to synthetic insulin (replacing insulin harvested from pig pancreases), genetically modified crops, gene therapy, and eventually CRISPR. Boyer co-founded Genentech in 1976, launching the biotechnology industry. The age of genetic engineering had begun.",
    "facts": [
      "The 1975 Asilomar Conference was one of the only times in history that scientists voluntarily paused their own research to debate its ethical implications before continuing",
      "Before genetic engineering, insulin for diabetics was harvested from pig and cow pancreases — it took 8,000 pounds of animal pancreas glands to produce one pound of insulin",
      "Herbert Boyer co-founded Genentech in 1976 with a $500 investment; by its IPO in 1980, it was worth $500 million — the first biotech company to go public"
    ],
    "source": "Hughes, S. S. (2011). Genentech: The Beginnings of Biotech. University of Chicago Press.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/b/b5/Plasmid_%28english%29.svg",
    "imageAlt": "Diagram of a bacterial plasmid, the vector used in the first genetic engineering experiments",
    "imageCredit": "Wikimedia Commons"
  },
  {
    "date": "1983 CE",
    "title": "The Internet Is Born: ARPANET Adopts TCP/IP",
    "brief": "A network of military computers switches to a new protocol, and the foundation for the world's most transformative technology is quietly laid.",
    "detail": "On January 1, 1983, ARPANET — the Department of Defense's pioneering computer network — officially switched from the Network Control Protocol to TCP/IP (Transmission Control Protocol/Internet Protocol). The technical change was invisible to most of the world, but it was the moment the internet as we know it was born. TCP/IP solved a fundamental problem: how to allow completely different computer networks to communicate with each other. Designed by Vint Cerf and Bob Kahn, the protocol treated every packet of data identically, routing it through whatever path was available and reassembling it at the destination. This \"network of networks\" approach was revolutionary — it meant no central authority controlled the system. The protocol was deliberately open, non-proprietary, and resilient. If one path was destroyed (a design requirement for surviving nuclear war), packets would find another route. From a few hundred computers in 1983, the internet grew to connect billions. Cerf and Kahn's decision to make TCP/IP open and free — rather than patented and licensed — was one of the most consequential design choices in human history.",
    "facts": [
      "The switch to TCP/IP on January 1, 1983, is considered the official birthday of the internet — the engineers involved jokingly called it \"flag day\"",
      "Vint Cerf, co-designer of TCP/IP, is partially deaf and has said that his hearing impairment gave him an intuitive understanding of communication protocol problems",
      "ARPANET was designed to survive nuclear attack by routing data through multiple paths — this military requirement accidentally created the resilient, decentralized architecture that makes the internet so robust"
    ],
    "source": "Abbate, J. (1999). Inventing the Internet. MIT Press.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/b/bf/Arpanet_logical_map%2C_march_1977.png",
    "imageAlt": "Logical map of ARPANET, the precursor network that became the internet",
    "imageCredit": "Wikimedia Commons"
  },
  {
    "date": "1954 CE",
    "title": "Brown v. Board: Separate Is Inherently Unequal",
    "brief": "The Supreme Court strikes down school segregation and fires the starting gun for the Civil Rights Movement.",
    "detail": "On May 17, 1954, the United States Supreme Court unanimously ruled in Brown v. Board of Education that racial segregation in public schools was unconstitutional. Chief Justice Earl Warren, writing for a unanimous court, declared: \"In the field of public education, the doctrine of 'separate but equal' has no place. Separate educational facilities are inherently unequal.\" The ruling overturned Plessy v. Ferguson, the 1896 decision that had legalized segregation for nearly six decades. Thurgood Marshall, the NAACP's chief counsel who argued the case, would later become the first Black Supreme Court justice. But the decision contained a fatal weakness: it set no deadline for compliance. The following year's implementation decree demanded desegregation \"with all deliberate speed\" — a phrase that Southern states interpreted as \"never.\" Massive resistance followed: Virginia closed entire school systems rather than integrate. Federal troops were sent to Little Rock in 1957. Full school desegregation would take decades. Yet Brown remains the most important Supreme Court decision of the 20th century — the legal foundation upon which the entire Civil Rights Movement was built.",
    "facts": [
      "Thurgood Marshall argued the case before the Supreme Court and won — he later became the first Black Supreme Court Justice in 1967",
      "The case was actually five consolidated cases from Kansas, Delaware, South Carolina, Virginia, and Washington, D.C. — Brown was listed first alphabetically",
      "Virginia's \"Massive Resistance\" included closing public schools in several counties for up to five years rather than integrating them — some children received no education at all"
    ],
    "source": "Kluger, R. (1975). Simple Justice: The History of Brown v. Board of Education and Black America's Struggle for Equality. Alfred A. Knopf.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/5/5a/Thurgood_Marshall_-_Oyez.jpg",
    "imageAlt": "Thurgood Marshall, the attorney who argued Brown v. Board of Education before the Supreme Court",
    "imageCredit": "Wikimedia Commons"
  }
];
