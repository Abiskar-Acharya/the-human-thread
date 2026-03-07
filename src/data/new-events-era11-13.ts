// ═══════════════════════════════════════════════════════════════════════════
// NEW EVENTS FOR ERAS 11, 12, AND 13
// These events supplement the existing 10 events per era
// ═══════════════════════════════════════════════════════════════════════════

import { HistoricalEvent } from './eras-1-4';

// ═══════════════════════════════════════════════════════════════════════════
// ERA 11: COLD WAR & SPACE AGE (1950 – 1990 CE) — NEW EVENTS
// ═══════════════════════════════════════════════════════════════════════════

export const newEventsEra11: HistoricalEvent[] = [
  {
    date: '1961 CE',
    title: 'A Wall Rises Overnight and a City Holds Its Breath',
    brief:
      'East Germany builds a wall through the heart of Berlin while families sleep — splitting a city and a continent in two.',
    detail:
      'In the early hours of August 13, 1961, East German soldiers began stringing barbed wire across the streets of Berlin. By morning, families who had gone to bed in one city woke up in two. The Berlin Wall was not a single dramatic construction but an evolving atrocity — barbed wire became cinder blocks, then reinforced concrete, then a sophisticated death strip with mines, dogs, and guards ordered to shoot on sight. The wall was the Cold War made physical: a 96-mile scar through a city that had survived Hitler\'s bunker and Soviet siege. Within hours of construction, desperate East Berliners began attempting escapes — jumping from apartment windows, swimming canals, tunneling under streets. One of the most iconic images of the era captured East German soldier Conrad Schumann leaping over the barbed wire on the wall\'s first day, choosing freedom in a single desperate stride. Over the next 28 years, at least 140 people would die trying to cross.',
    facts: [
      'East German soldier Conrad Schumann\'s photograph leaping over barbed wire on August 15, 1961, became one of the Cold War\'s most iconic images — he lived in the West until 1998',
      'The wall was officially called the "Anti-Fascist Protection Rampart" by East Germany, claiming it kept Western fascists out rather than East Germans in',
      'An estimated 5,000 East Germans successfully escaped over, under, or through the Berlin Wall using tunnels, hot air balloons, zip lines, and even a converted car with a hidden compartment',
    ],
    source:
      'Taylor, F. (2006). The Berlin Wall: A World Divided, 1961-1989. HarperCollins.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/5/5d/Berlinermauer.jpg',
    imageAlt: 'The Berlin Wall separating East and West Berlin, with guard tower visible',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '1955 – 1975 CE',
    title: 'The Quagmire: America\'s Longest War Before Afghanistan',
    brief:
      'A superpower pours half a million troops into Southeast Asian jungles and discovers that firepower cannot defeat an idea.',
    detail:
      'The Vietnam War began as Cold War containment theory applied to a former French colony and ended as the defining trauma of a generation. The United States sent military advisors in the late 1950s, combat troops in 1965, and by 1968 had over 500,000 soldiers in-country. America dropped more bombs on Vietnam, Laos, and Cambodia than all sides dropped in World War II combined — roughly 7.5 million tons. Yet the Viet Cong and North Vietnamese Army, supplied by the Ho Chi Minh Trail and motivated by nationalist fervor, proved impossible to defeat militarily. The Tet Offensive of January 1968, though a military failure for the North, shattered American public confidence when CBS anchor Walter Cronkite declared the war unwinnable. The draft provoked the largest antiwar movement in American history. The Fall of Saigon on April 30, 1975, with desperate evacuees clinging to helicopter skids, became the enduring image of American defeat. The war killed 58,220 Americans and an estimated 2-3 million Vietnamese.',
    facts: [
      'The U.S. dropped more bombs on tiny Laos during the "Secret War" than it dropped on Germany and Japan combined in WWII — Laos remains the most heavily bombed country per capita in history',
      'Walter Cronkite\'s 1968 editorial declaring the war unwinnable prompted President Johnson to reportedly say, "If I\'ve lost Cronkite, I\'ve lost Middle America"',
      'The Vietnam Veterans Memorial in Washington, D.C., lists 58,220 names and was designed by Maya Lin, a 21-year-old Yale architecture student, in a competition entry',
    ],
    source:
      'Halberstam, D. (1972). The Best and the Brightest. Random House.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/9/9b/Huey_helicopter_vietnam.jpg',
    imageAlt: 'UH-1 Huey helicopters during operations in the Vietnam War',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '1966 – 1976 CE',
    title: 'Mao\'s War on Culture: A Decade of Destruction',
    brief:
      'China\'s aging dictator unleashes millions of teenagers against teachers, intellectuals, and history itself.',
    detail:
      'In May 1966, Mao Zedong launched the Great Proletarian Cultural Revolution, ostensibly to purge capitalist and traditional elements from Chinese society, but in reality to reassert his authority after the catastrophic Great Leap Forward. Mao weaponized youth: millions of Red Guards — students as young as fourteen — rampaged through cities, destroying temples, burning books, humiliating professors, and denouncing their own parents in "struggle sessions." Intellectuals were sent to labor camps. Museums were ransacked. Ancient artifacts that had survived millennia were smashed in days. The violence spiraled beyond anyone\'s control. Armed factions of Red Guards battled each other. Entire regional governments collapsed. Estimates of deaths range from 500,000 to 2 million, with tens of millions persecuted. When Mao died in 1976, the Cultural Revolution died with him. His successors arrested the Gang of Four and quietly declared the decade a catastrophe. China lost an entire generation of educated citizens.',
    facts: [
      'Red Guards destroyed thousands of temples, monasteries, and historical sites — Tibet lost over 6,000 monasteries, and countless irreplaceable artifacts were smashed or burned',
      'Teachers and professors were forced to wear dunce caps, crawl on broken glass, and publicly confess imaginary crimes in "struggle sessions" that often turned fatal',
      'The Chinese Communist Party\'s own 1981 resolution acknowledged the Cultural Revolution was "responsible for the most severe setback and the heaviest losses" since the founding of the People\'s Republic',
    ],
    source:
      'MacFarquhar, R. & Schoenhals, M. (2006). Mao\'s Last Revolution. Harvard University Press.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/e/e8/Cultural_Revolution_poster.jpg',
    imageAlt: 'Propaganda poster from China\'s Cultural Revolution era showing Red Guards with the Little Red Book',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '1967 CE',
    title: 'Six Days That Redrew the Map of the Middle East',
    brief:
      'Israel fights three armies simultaneously and triumphs so completely that the consequences are still unfolding six decades later.',
    detail:
      'On June 5, 1967, Israel launched a preemptive strike against Egypt, destroying most of the Egyptian Air Force on the ground within three hours. What followed was the most dramatic military campaign since World War II. In just six days, Israel captured the Sinai Peninsula and Gaza Strip from Egypt, the West Bank and East Jerusalem from Jordan, and the Golan Heights from Syria — tripling the territory under its control. Israeli paratroopers reached the Western Wall for the first time in nearly two decades, and Rabbi Shlomo Goren blew the shofar in a moment that electrified the Jewish world. But the victory contained the seeds of decades of conflict. Israel\'s occupation of the West Bank and Gaza created a situation that would define Middle Eastern politics for generations. The war displaced 300,000 Palestinians and deepened Arab humiliation and resentment. The euphoria of 1967 became the tragedy of a conflict that, nearly sixty years later, remains unresolved.',
    facts: [
      'Israel destroyed 452 Arab aircraft — mostly on the ground — in the first hours of the war, achieving total air superiority in a single morning',
      'The war lasted exactly 132 hours and 30 minutes, making it one of the shortest decisive conflicts in modern history',
      'UN Resolution 242, passed after the war, called for Israeli withdrawal from occupied territories in exchange for peace — its ambiguous wording has been debated for decades',
    ],
    source:
      'Oren, M. B. (2002). Six Days of War: June 1967 and the Making of the Modern Middle East. Oxford University Press.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/1/14/IDF-paratroopers-western-wall-1967.jpg',
    imageAlt: 'Israeli paratroopers at the Western Wall in Jerusalem during the Six-Day War, June 1967',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '1968 CE',
    title: 'Tanks in Prague: Socialism with a Human Face Meets Soviet Steel',
    brief:
      'Czechoslovakia dares to imagine a kinder communism, and the Soviet Union responds with 200,000 troops.',
    detail:
      'In January 1968, Alexander Dubcek became First Secretary of the Czechoslovak Communist Party and launched a program of liberalization he called "socialism with a human face." Censorship was eased, political prisoners were released, and citizens tasted freedoms unheard of behind the Iron Curtain. For eight extraordinary months, Czechoslovakia experienced a cultural and political renaissance — the Prague Spring. Then, on the night of August 20, 1968, 200,000 Warsaw Pact troops and 2,000 tanks from the Soviet Union, Poland, Hungary, and Bulgaria invaded Czechoslovakia. Czechoslovaks responded with remarkable nonviolent resistance: citizens removed street signs to confuse Soviet troops, confronted soldiers with arguments rather than weapons, and broadcasted from clandestine radio stations. But the outcome was never in doubt. Dubcek was arrested, flown to Moscow, and forced to sign protocols reversing his reforms. The Brezhnev Doctrine — that the Soviet Union had the right to intervene in any socialist country — was born. The Prague Spring\'s crushing demoralized the European left for a generation.',
    facts: [
      'Czechoslovak citizens removed or rearranged street signs throughout the country, causing Soviet tank columns to drive in circles for hours',
      'Student Jan Palach set himself on fire in Wenceslas Square on January 16, 1969, to protest the Soviet occupation — his funeral drew hundreds of thousands',
      'Dubcek was demoted to a forestry inspector in Slovakia after the invasion and did not return to politics until the Velvet Revolution of 1989',
    ],
    source:
      'Williams, K. (1997). The Prague Spring and Its Aftermath: Czechoslovak Politics, 1968-1970. Cambridge University Press.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/5/5a/Praga_Agosto_1968_sovietica.jpg',
    imageAlt: 'Soviet tanks in the streets of Prague during the Warsaw Pact invasion of August 1968',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '1962 CE',
    title: 'Silent Spring: The Book That Launched a Movement',
    brief:
      'A marine biologist publishes a book about pesticides and accidentally invents modern environmentalism.',
    detail:
      'When Rachel Carson published Silent Spring in September 1962, the chemical industry tried to destroy her. They called her a hysterical woman, a communist, a threat to agriculture. They spent $250,000 on a campaign to discredit her. They failed spectacularly. Carson\'s meticulously researched book documented how DDT and other synthetic pesticides were poisoning birds, fish, and the entire food chain — including humans. The title evoked a future spring in which no birds sang. Carson did not call for banning all pesticides; she argued for responsible use and ecological awareness. But the chemical industry treated any criticism as an existential threat. President Kennedy, moved by the book, ordered his Science Advisory Committee to investigate. Their report vindicated Carson. DDT was banned in the United States in 1972. The Environmental Protection Agency was created in 1970. The modern environmental movement — from Earth Day to the Clean Air Act — traces its origin to a quiet marine biologist who dared to tell the truth about poison.',
    facts: [
      'Carson was battling breast cancer while writing Silent Spring — she died just 18 months after its publication, never seeing the DDT ban her work inspired',
      'The chemical industry launched a $250,000 campaign against Carson, with one executive suggesting she was "probably a Communist" — the attacks only increased public sympathy',
      'Before DDT was banned, peregrine falcon populations in the eastern United States had dropped to zero; after the ban, they recovered to over 3,000 breeding pairs',
    ],
    source:
      'Lear, L. (1997). Rachel Carson: Witness for Nature. Henry Holt and Company.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/f/f4/Rachel-Carson.jpg',
    imageAlt: 'Rachel Carson, marine biologist and author of Silent Spring',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '1979 CE',
    title: 'The Shah Falls, the Ayatollah Rises',
    brief:
      'Iran\'s Islamic Revolution overthrows a Western-backed monarchy and reshapes the entire Middle East.',
    detail:
      'On February 1, 1979, Ayatollah Ruhollah Khomeini stepped off an Air France plane at Tehran\'s Mehrabad Airport after 15 years in exile. Three million Iranians lined the streets to welcome him. Within ten days, the last vestiges of Shah Mohammad Reza Pahlavi\'s government collapsed, ending 2,500 years of Iranian monarchy. The revolution stunned the world. Iran had been America\'s closest ally in the region, armed with billions in American weapons. But the Shah\'s secret police (SAVAK), corruption, and forced Westernization had alienated virtually every segment of society — leftists, bazaar merchants, students, and clerics alike. Khomeini unified these groups behind Islamic governance. The November 1979 seizure of the American embassy and the 444-day hostage crisis humiliated the United States and helped elect Ronald Reagan. The revolution inspired Islamist movements worldwide, terrified secular Arab leaders, and eventually produced the Iran-Iraq War — the deadliest conflict since World War II at that point. The Middle East would never be the same.',
    facts: [
      'The CIA and British MI6 had overthrown Iran\'s democratically elected Prime Minister Mosaddegh in 1953 to reinstall the Shah — a fact that fueled anti-American fury for decades',
      'Three million Iranians greeted Khomeini at the airport — approximately 10% of the country\'s entire population at the time',
      'The 444-day hostage crisis destroyed Jimmy Carter\'s presidency; the hostages were released minutes after Ronald Reagan was sworn in as president',
    ],
    source:
      'Abrahamian, E. (2008). A History of Modern Iran. Cambridge University Press.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/2/27/Imam_Khomeini_in_Mehrabad.jpg',
    imageAlt: 'Ayatollah Khomeini returning to Tehran during the Iranian Revolution of 1979',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '1978 CE',
    title: 'Camp David: Thirteen Days That Made Peace Possible',
    brief:
      'An Egyptian president, an Israeli prime minister, and a Georgia peanut farmer lock themselves in a cabin and make history.',
    detail:
      'In September 1978, President Jimmy Carter invited Egyptian President Anwar Sadat and Israeli Prime Minister Menachem Begin to Camp David for peace negotiations. The two leaders despised each other so thoroughly that Carter had to shuttle between their separate cabins for most of the thirteen days. The talks nearly collapsed multiple times. Begin refused to dismantle Sinai settlements; Sadat packed his bags to leave twice. Carter saved the negotiations through sheer persistence and a final emotional appeal — showing Begin photographs of his grandchildren signed with their names, reminding him what peace meant for the next generation. The resulting Camp David Accords produced a framework for Egyptian-Israeli peace that has endured for over four decades. But the agreements cost Sadat his life: he was assassinated by Islamic extremists on October 6, 1981, during a military parade. The other Arab nations accused him of betraying the Palestinian cause. It remains the only successful peace treaty between Israel and a major Arab neighbor forged through direct negotiation.',
    facts: [
      'Carter saved the collapsing talks by giving Begin photos signed with his grandchildren\'s names — Begin wept and agreed to resume negotiations',
      'Sadat was assassinated on October 6, 1981, by soldiers within his own military parade — the date was chosen to coincide with the anniversary of the 1973 Yom Kippur War',
      'Begin and Sadat shared the 1978 Nobel Peace Prize, but Begin never fully accepted Palestinian statehood, a tension that haunts the region to this day',
    ],
    source:
      'Wright, L. (2014). Thirteen Days in September: Carter, Begin, and Sadat at Camp David. Alfred A. Knopf.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/d/d5/Camp_David%2C_Menachem_Begin%2C_Anwar_El_Sadat%2C_1978.jpg',
    imageAlt: 'Menachem Begin and Anwar Sadat shaking hands at Camp David with Jimmy Carter in 1978',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '1973 CE',
    title: 'The Oil Weapon: OPEC Shakes the World',
    brief:
      'Arab oil producers turn off the taps and suddenly the West discovers that its entire civilization runs on imported petroleum.',
    detail:
      'On October 17, 1973, Arab members of OPEC imposed an oil embargo against nations supporting Israel in the Yom Kippur War, including the United States and the Netherlands. The price of oil quadrupled from $3 to $12 per barrel in months. Gas stations across America ran dry. Drivers waited in lines stretching for miles. President Nixon imposed a national speed limit of 55 mph. The crisis exposed a vulnerability that no one had wanted to see: the industrialized world\'s complete dependence on Middle Eastern oil. The embargo lasted only five months, but its effects were transformative. Western nations created the International Energy Agency, began strategic petroleum reserves, and — for the first time — seriously considered energy efficiency and alternative sources. Japan, utterly dependent on imported oil, pivoted to nuclear power and fuel-efficient automobiles, launching the Japanese auto industry\'s global dominance. The 1973 oil crisis ended the postwar economic boom, ushered in an era of inflation and stagnation ("stagflation"), and demonstrated that economic power could be wielded as effectively as military force.',
    facts: [
      'During the crisis, some American states implemented odd-even rationing: cars with odd-numbered license plates could buy gas on odd days, and vice versa',
      'Oil prices quadrupled from roughly $3 to $12 per barrel in just six months — adjusted for inflation, it was the most dramatic commodity price shock in modern history',
      'The crisis prompted the creation of the U.S. Strategic Petroleum Reserve, which can hold up to 714 million barrels of crude oil in underground salt caverns along the Gulf Coast',
    ],
    source:
      'Yergin, D. (1991). The Prize: The Epic Quest for Oil, Money, and Power. Simon & Schuster.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/4/4a/Line_at_a_gas_station%2C_June_15%2C_1979.jpg',
    imageAlt: 'Long lines of cars waiting at a gas station during the 1970s oil crisis',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '1980 – 1989 CE',
    title: 'Solidarity: A Shipyard Electrician Takes on an Empire',
    brief:
      'A mustachioed electrician in Gdansk starts a labor union and accidentally begins the end of communism in Europe.',
    detail:
      'In August 1980, workers at the Lenin Shipyard in Gdansk, Poland, went on strike. Their leader was Lech Walesa, a 37-year-old electrician with a walrus mustache and an extraordinary gift for organizing. The strike produced something unprecedented in the communist world: Solidarity, an independent trade union that within a year had 10 million members — a quarter of Poland\'s population. The Communist government, terrified, imposed martial law on December 13, 1981, arresting Walesa and thousands of activists. Solidarity was banned. But it survived underground, sustained by the Catholic Church, Western support, and the stubborn conviction that workers\' rights mattered even — especially — in a workers\' state. When Gorbachev\'s reforms loosened Moscow\'s grip, Solidarity re-emerged. In June 1989, Poland held semi-free elections, and Solidarity swept every contested seat. Walesa became president in 1990. Poland\'s peaceful revolution proved that communism could be overthrown without a shot — a model the rest of Eastern Europe would follow within months.',
    facts: [
      'At its peak, Solidarity had 10 million members — roughly one-quarter of Poland\'s entire population and ten times the membership of the Polish Communist Party',
      'Pope John Paul II\'s 1979 visit to Poland — the first papal visit to a communist country — is widely credited with emboldening the movement that became Solidarity',
      'When martial law was declared, underground Solidarity printed newspapers, ran secret schools, and broadcast pirate radio — creating a parallel civil society within a police state',
    ],
    source:
      'Garton Ash, T. (1983). The Polish Revolution: Solidarity. Charles Scribner\'s Sons.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/b/b5/Lech_Walesa_-_Aug_1980.jpg',
    imageAlt: 'Lech Walesa speaking to striking workers at the Lenin Shipyard in Gdansk, August 1980',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '1948 – 1994 CE',
    title: 'Apartheid and the Long Walk to Freedom',
    brief:
      'South Africa builds a system of racial tyranny so complete that dismantling it seems impossible — until one prisoner proves otherwise.',
    detail:
      'In 1948, South Africa\'s National Party formalized a system of racial segregation that classified every citizen by race and dictated where they could live, work, eat, and love. Apartheid — Afrikaans for "separateness" — created one of the most systematically oppressive regimes in history. Black South Africans were confined to impoverished "homelands," denied the vote, and subjected to pass laws enforced with casual brutality. Nelson Mandela, a lawyer who co-founded the ANC\'s armed wing after the 1960 Sharpeville massacre, was sentenced to life imprisonment in 1964. He spent 27 years in prison — 18 of them on Robben Island, breaking rocks in a lime quarry. Yet Mandela emerged in 1990 without bitterness, negotiating a peaceful transition to democracy that the world thought impossible. The 1994 elections — in which Black South Africans voted for the first time — produced lines stretching for miles. Mandela became president and chose reconciliation over revenge, establishing the Truth and Reconciliation Commission. It was the 20th century\'s most improbable triumph of the human spirit.',
    facts: [
      'Mandela spent 27 years in prison — when he entered, color television did not exist; when he left, the Berlin Wall had fallen and the Cold War was over',
      'During apartheid, interracial marriage was illegal, and the "pencil test" was used to classify race: if a pencil placed in your hair fell out, you were classified as white',
      'On election day in 1994, some voters waited in line for over 12 hours — many elderly Black South Africans wept as they cast a ballot for the first time in their lives',
    ],
    source:
      'Mandela, N. (1994). Long Walk to Freedom: The Autobiography of Nelson Mandela. Little, Brown and Company.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/1/14/Nelson_Mandela-2008_%28edit%29.jpg',
    imageAlt: 'Nelson Mandela, anti-apartheid revolutionary and first Black president of South Africa',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '1989 CE',
    title: 'Tank Man: One Person Against an Army',
    brief:
      'An anonymous man with shopping bags stands in front of a column of tanks and creates the defining image of individual defiance.',
    detail:
      'On June 5, 1989, the day after the Chinese military had massacred pro-democracy protesters in and around Tiananmen Square, a lone man stepped into the path of a column of Type 59 tanks heading down Chang\'an Avenue. He carried shopping bags. The lead tank tried to go around him; he sidestepped to block it again. The extraordinary standoff — captured by photographers from the Beijing Hotel — lasted several minutes before bystanders pulled the man to safety. His identity has never been confirmed. The Tiananmen Square protests had begun in April, when hundreds of thousands of students, workers, and citizens occupied the square to demand democratic reforms following the death of reformist leader Hu Yaobang. The government declared martial law and on the night of June 3-4, sent troops and tanks into the city. Estimates of the dead range from several hundred to several thousand — the Chinese government has never released a count. The image of Tank Man became one of the most powerful photographs in history, banned within China, where the massacre itself has been erased from public memory.',
    facts: [
      'Tank Man\'s identity remains unknown — various theories have identified him as Wang Weilin, but the Chinese government has never confirmed this and the man has never come forward',
      'The Chinese government\'s censorship of the massacre is so thorough that many young Chinese citizens have never heard of it; searches for "June 4" are blocked on Chinese social media',
      'The protests were the largest pro-democracy movement in Chinese history, with estimates of up to one million people occupying Tiananmen Square at the movement\'s peak',
    ],
    source:
      'Lim, L. (2014). The People\'s Republic of Amnesia: Tiananmen Revisited. Oxford University Press.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/1/1f/Tianasquare.jpg',
    imageAlt: 'Protesters gathered in Tiananmen Square, Beijing, during the 1989 pro-democracy demonstrations',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '1981 – 1990 CE',
    title: 'The Plague Years: AIDS Rewrites Medicine and Society',
    brief:
      'A mysterious disease kills thousands before the world even acknowledges it exists — and the fight for recognition changes activism forever.',
    detail:
      'On June 5, 1981, the CDC reported five cases of a rare pneumonia in young gay men in Los Angeles. Within two years, the disease had a name — Acquired Immune Deficiency Syndrome — and a terrifying trajectory. AIDS killed swiftly, visibly, and without discrimination, though the political response was shaped entirely by discrimination. President Reagan did not publicly say the word "AIDS" until 1985, by which point over 12,000 Americans had died. The virus was identified as HIV in 1983, but effective treatment would not arrive until 1996 with protease inhibitors. In the meantime, an entire generation of gay men was decimated. ACT UP, formed in 1987, pioneered a confrontational style of activism — die-ins, FDA headquarters invasions, unfurling a giant condom over Senator Jesse Helms\'s house — that ultimately forced the government and pharmaceutical industry to accelerate research. The AIDS crisis transformed public health policy, gay rights activism, and the relationship between patients and the medical establishment. By 2023, AIDS had killed over 40 million people worldwide.',
    facts: [
      'Reagan did not mention AIDS publicly until September 1985 — by then 12,088 Americans had already died, and his press secretary had joked about the disease in briefings',
      'ACT UP\'s slogan "Silence = Death" became one of the most recognizable symbols in activist history, and their tactics directly accelerated FDA drug approval processes',
      'The AIDS Memorial Quilt, first displayed on the National Mall in 1987, eventually grew to 48,000 panels covering over 1.3 million square feet — the largest community art project in the world',
    ],
    source:
      'Shilts, R. (1987). And the Band Played On: Politics, People, and the AIDS Epidemic. St. Martin\'s Press.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/4/4d/AIDS_Quilt.jpg',
    imageAlt: 'The AIDS Memorial Quilt displayed on the National Mall in Washington, D.C.',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '1965 – 1985 CE',
    title: 'The Green Revolution: Feeding a Planet',
    brief:
      'New crop varieties and farming techniques avert a predicted famine of billions — but at a hidden environmental cost.',
    detail:
      'In the 1960s, credible scientists predicted that mass starvation would kill hundreds of millions of people by the 1980s. Norman Borlaug thought otherwise. The American agronomist had spent decades breeding high-yield, disease-resistant wheat varieties in Mexico. When India and Pakistan faced famine in the mid-1960s, Borlaug\'s semi-dwarf wheat was introduced along with irrigation, fertilizers, and modern farming techniques. The results were staggering: India\'s wheat production doubled in five years. Pakistan became self-sufficient in wheat by 1968. Similar advances in rice, led by the International Rice Research Institute in the Philippines, transformed food production across Asia. Borlaug was credited with saving over a billion lives and won the Nobel Peace Prize in 1970. But the Green Revolution had costs: it favored wealthy farmers who could afford inputs, depleted groundwater, increased chemical runoff, and reduced crop biodiversity. The revolution proved that human ingenuity could outpace Malthusian predictions — but it did not solve the political and economic roots of hunger.',
    facts: [
      'Norman Borlaug is credited with saving more lives than any other person in history — an estimated one billion people were saved from starvation by his crop varieties',
      'India\'s wheat production jumped from 12 million tons in 1965 to 23 million tons in 1970 — the most dramatic increase in agricultural productivity in a single country',
      'The Green Revolution reduced global crop genetic diversity dangerously: by the 1990s, 75% of the world\'s food came from just twelve plant species and five animal species',
    ],
    source:
      'Hesser, L. (2006). The Man Who Fed the World: Nobel Peace Prize Laureate Norman Borlaug and His Battle to End World Hunger. Durban House.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/4/41/Norman_Borlaug.jpg',
    imageAlt: 'Norman Borlaug, father of the Green Revolution, in a wheat field',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '1979 – 1989 CE',
    title: 'The Soviet Union\'s Vietnam: Afghanistan',
    brief:
      'Moscow sends an army into the mountains of Afghanistan and discovers the same lesson America learned in Vietnam — some wars cannot be won.',
    detail:
      'On December 24, 1979, Soviet forces invaded Afghanistan to prop up a faltering communist government. What followed was a decade-long guerrilla war that bled the Soviet military white. The mujahideen — Afghan resistance fighters supported by the United States, Pakistan, Saudi Arabia, and China — used the mountainous terrain to devastating effect against Soviet conventional forces. The CIA\'s Operation Cyclone funneled billions in weapons to the mujahideen, including Stinger anti-aircraft missiles that neutralized Soviet helicopter superiority. The war killed 15,000 Soviet soldiers and over a million Afghan civilians. It also created a generation of battle-hardened jihadists, including Osama bin Laden, whose Arab volunteer network would later become al-Qaeda. The Soviet withdrawal in February 1989 — broadcast on television as demoralized troops crossed the Friendship Bridge — was a humiliating defeat that accelerated the Soviet Union\'s collapse. Afghanistan itself descended into civil war, then Taliban rule, then another foreign occupation. The "Graveyard of Empires" lived up to its name once again.',
    facts: [
      'The CIA\'s Operation Cyclone was one of the longest and most expensive covert operations in history, funneling an estimated $3 billion to Afghan mujahideen over a decade',
      'Stinger missiles, provided to the mujahideen starting in 1986, shot down an estimated 269 Soviet aircraft and fundamentally changed the war\'s dynamics',
      'Many of the mujahideen fighters armed and trained by the CIA during the 1980s later joined the Taliban or al-Qaeda — a textbook case of blowback',
    ],
    source:
      'Coll, S. (2004). Ghost Wars: The Secret History of the CIA, Afghanistan, and Bin Laden, from the Soviet Invasion to September 10, 2001. Penguin Press.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/a/a8/Evstafiev-afghan-apc-702.jpg',
    imageAlt: 'Soviet armored vehicle in Afghanistan during the Soviet-Afghan War',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '1989 CE',
    title: 'The Velvet Revolution: Communism Falls Without a Shot',
    brief:
      'Czechoslovakia overthrows 41 years of communist rule in eleven days — led by a playwright who had been in prison six months earlier.',
    detail:
      'On November 17, 1989, Czech police brutally attacked a peaceful student demonstration in Prague. Rather than intimidating the public, the crackdown ignited a revolution. Within days, hundreds of thousands filled Wenceslas Square, jangling their keys — a gesture meaning "your time is up." The revolution\'s unlikely leader was Vaclav Havel, a dissident playwright who had been imprisoned for his writings just months earlier. Havel and the Civic Forum movement negotiated with the collapsing communist government, and on December 29, Havel was elected president of Czechoslovakia by the same parliament that had banned his plays. The transition was so peaceful that it earned the name "Velvet Revolution." There were no executions, no purges, no score-settling. When asked how it was possible, Havel replied that "truth and love will prevail over lies and hatred" — a sentiment that seemed naive until it actually happened. Czechoslovakia peacefully divided into the Czech Republic and Slovakia on January 1, 1993, in what was dubbed the "Velvet Divorce."',
    facts: [
      'Havel went from political prisoner to president in six months — perhaps the most dramatic personal transformation in modern political history',
      'Protesters jangled their keys in unison, a symbol meaning "your time is up" that became the sonic signature of the Velvet Revolution',
      'The "Velvet Divorce" — Czechoslovakia\'s peaceful split into the Czech Republic and Slovakia on January 1, 1993 — was conducted without a referendum and remains controversial',
    ],
    source:
      'Havel, V. (1990). Disturbing the Peace: A Conversation with Karel Hvizdala. Alfred A. Knopf.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/3/38/Havlov%C3%A9_n%C3%A1m%C4%9Bst%C3%AD%2C_Praha_1%2C_Prague%2C_Czech_Republic_-_panoramio.jpg',
    imageAlt: 'Crowds gathering in Prague during the Velvet Revolution of 1989',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '1960 – 1970 CE',
    title: 'The Year Africa Broke Free: Decolonization Sweeps a Continent',
    brief:
      'In a single generation, most of Africa throws off colonial rule — rewriting the map but inheriting borders drawn by strangers.',
    detail:
      'In 1960 alone, seventeen African nations gained independence from European colonial powers. The year was so transformative it was dubbed the "Year of Africa." By 1970, nearly the entire continent was independent. The decolonization movement was driven by African nationalism, the weakening of European empires after World War II, Cold War competition for influence, and the sheer unsustainability of governing millions of people against their will. Some transitions were peaceful: Ghana\'s independence in 1957 under Kwame Nkrumah became a model. Others were catastrophically violent: the Congo\'s independence from Belgium in 1960 immediately dissolved into civil war, foreign intervention, and the assassination of Prime Minister Patrice Lumumba — almost certainly orchestrated by the CIA and Belgian intelligence. The newly independent nations faced enormous challenges: artificial borders drawn at the 1884 Berlin Conference split ethnic groups and combined rival ones, economies designed to extract resources rather than develop them, and Cold War superpowers eager to install compliant dictators. Africa\'s liberation was real, but so was the legacy of colonialism.',
    facts: [
      'Seventeen African nations gained independence in 1960 alone — more countries were born in that single year than in any other year in history',
      'Patrice Lumumba, the Congo\'s first democratically elected leader, was assassinated in January 1961 with the complicity of the CIA and Belgian intelligence — his body was dissolved in acid',
      'Most African borders were drawn at the 1884 Berlin Conference by European powers who had never visited the territories — these borders split over 177 ethnic groups across multiple countries',
    ],
    source:
      'Cooper, F. (2002). Africa Since 1940: The Past of the Present. Cambridge University Press.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/2/23/Kwame_Nkrumah_%28JFKWHP-AR6409-A%29.jpg',
    imageAlt: 'Kwame Nkrumah, first president of Ghana and pan-African independence leader',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '1960s – 1980s CE',
    title: 'The Women\'s Liberation Movement: The Personal Becomes Political',
    brief:
      'Women demand equality in wages, rights, and daily life — and transform every institution from the boardroom to the bedroom.',
    detail:
      'In 1963, Betty Friedan published The Feminine Mystique, giving voice to the discontent of millions of women confined to domestic roles. The book sold three million copies and ignited the second-wave feminist movement. The National Organization for Women (NOW), founded in 1966, fought for workplace equality, reproductive rights, and legal protections. The movement won landmark victories: Title IX guaranteed equal access to education in 1972, Roe v. Wade established abortion rights in 1973, and the Equal Credit Opportunity Act of 1974 allowed women to obtain credit cards without a male co-signer. But the movement\'s most profound impact was cultural. Consciousness-raising groups — small gatherings where women shared personal experiences — revealed that individual problems like workplace harassment, unequal housework, and domestic violence were actually systemic patterns. "The personal is political" became the movement\'s defining insight. The Equal Rights Amendment passed Congress in 1972 but fell three states short of ratification, a defeat that energized both feminists and the conservative backlash for decades.',
    facts: [
      'Before 1974, American women could not obtain a credit card, mortgage, or business loan in their own name without a male co-signer — regardless of their income',
      'Title IX, which revolutionized women\'s sports, was only 37 words long — its sweeping impact was largely unintended by the legislators who passed it',
      'The Equal Rights Amendment, first proposed in 1923, passed Congress in 1972 but fell three states short of ratification — it has never been added to the Constitution',
    ],
    source:
      'Friedan, B. (1963). The Feminine Mystique. W. W. Norton & Company.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/5/52/Betty_Friedan_1960.jpg',
    imageAlt: 'Betty Friedan, author of The Feminine Mystique and founder of the modern feminist movement',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '1982 CE',
    title: 'The Falklands War: The Empire Strikes Back',
    brief:
      'Argentina invades a cluster of windswept islands in the South Atlantic, and Margaret Thatcher sends the Royal Navy 8,000 miles to take them back.',
    detail:
      'On April 2, 1982, Argentine military forces invaded the Falkland Islands, a British overseas territory of 1,800 inhabitants and considerably more sheep, located 300 miles off the Argentine coast. The military junta led by General Leopoldo Galtieri expected Britain to accept the fait accompli — the islands were 8,000 miles from London, and surely Margaret Thatcher wouldn\'t fight a war over a few sheep farmers. Thatcher proved them catastrophically wrong. Within three days, she dispatched a naval task force of 127 ships, including two aircraft carriers, on the longest naval expedition since World War II. The 74-day war that followed was a bloody anachronism — naval battles, amphibious landings, and trench warfare that felt more like 1944 than 1982. Argentina lost the cruiser General Belgrano to a British submarine, killing 323 sailors. Britain lost six ships to Argentine air attacks. When British forces accepted Argentina\'s surrender on June 14, 649 Argentines and 255 Britons were dead. The defeat collapsed the Argentine junta and restored Argentine democracy. Thatcher\'s popularity soared, securing her re-election in 1983.',
    facts: [
      'The Argentine cruiser General Belgrano was sunk by the British submarine HMS Conqueror outside the declared exclusion zone, killing 323 sailors — it remains controversial',
      'The Falklands\' population of roughly 1,800 people was vastly outnumbered by its sheep population of approximately 500,000',
      'Argentina\'s defeat directly led to the fall of the military junta and the return of democracy — General Galtieri was later convicted of human rights abuses',
    ],
    source:
      'Hastings, M. & Jenkins, S. (1983). The Battle for the Falklands. W. W. Norton & Company.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/0/08/Falklands%2C_Jason_Islands-2.jpg',
    imageAlt: 'The Falkland Islands landscape, the remote territory at the center of the 1982 war',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '1970 CE',
    title: 'Earth Day: Twenty Million Americans Discover the Environment',
    brief:
      'A U.S. senator, a polluted river, and a generation of angry students create the largest single-day demonstration in American history.',
    detail:
      'On April 22, 1970, an estimated 20 million Americans — 10% of the U.S. population — took to the streets, parks, and auditoriums in the first Earth Day. The event was the brainchild of Senator Gaylord Nelson of Wisconsin, who was inspired by the massive antiwar teach-ins on college campuses and horrified by the 1969 Santa Barbara oil spill. But the spark that made Earth Day explode was the Cuyahoga River catching fire in Cleveland in June 1969 — a river so polluted with industrial waste that it literally burned. Earth Day unified disparate concerns — air pollution, water contamination, pesticides, wilderness destruction — into a single movement. The political impact was immediate and extraordinary: within eight months, President Nixon created the Environmental Protection Agency. Within two years, Congress passed the Clean Air Act, Clean Water Act, and Endangered Species Act — the most significant environmental legislation in history. Earth Day demonstrated that environmental protection was not a fringe concern but a mainstream demand, supported across party lines in an era when bipartisan cooperation was still possible.',
    facts: [
      'The Cuyahoga River in Cleveland had actually caught fire thirteen times before 1969, but the Time magazine photograph that went viral was actually from a 1952 fire',
      'Earth Day 1970 drew an estimated 20 million participants — roughly 10% of the entire U.S. population at the time, making it the largest single-day protest in American history',
      'The EPA was created by Republican President Nixon eight months after the first Earth Day — environmental protection was a bipartisan issue in the 1970s',
    ],
    source:
      'Rome, A. (2013). The Genius of Earth Day: How a 1970 Teach-In Unexpectedly Made the First Green Generation. Hill and Wang.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/2/21/Earth_Day_Flag.png',
    imageAlt: 'The Earth Day flag, symbol of the environmental movement launched on April 22, 1970',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '1961 CE',
    title: 'Gagarin Orbits Earth: "I See No God Up Here"',
    brief:
      'A Soviet cosmonaut becomes the first human in space, orbiting the planet once in 108 minutes and terrifying the United States.',
    detail:
      'On April 12, 1961, Yuri Gagarin squeezed into the tiny Vostok 1 capsule, launched from the Baikonur Cosmodrome in Kazakhstan, and became the first human being to travel into outer space. His flight lasted 108 minutes — a single orbit of Earth at an altitude of 327 kilometers. When he gazed out the window, he reportedly said, "The Earth is blue... how wonderful. It is amazing." The flight was extraordinarily dangerous: the re-entry module barely separated from the service module, Gagarin experienced 8g forces during re-entry, and he ejected from the capsule at 7,000 meters altitude, parachuting to a farm field where an astonished woman and her daughter encountered a man in an orange suit and white helmet. Gagarin\'s achievement was a massive propaganda victory for the Soviet Union, coming just weeks before Kennedy\'s Bay of Pigs disaster. The humiliation directly prompted Kennedy\'s famous speech committing America to landing on the Moon. Gagarin became a global celebrity but was killed in a routine training flight in 1968 at age 34.',
    facts: [
      'Gagarin had to eject from his capsule and parachute the final 7 kilometers to the ground — the Soviets concealed this for years because FAI rules required the pilot to land with the craft',
      'When he landed in a farm field, the first people he encountered were a woman and her granddaughter who were terrified by his orange spacesuit — he assured them: "I am a friend"',
      'Gagarin\'s achievement so alarmed President Kennedy that within six weeks he committed the United States to landing a man on the Moon before the end of the decade',
    ],
    source:
      'Jenks, A. (2012). The Cosmonaut Who Couldn\'t Stop Smiling: The Life and Legend of Yuri Gagarin. Northern Illinois University Press.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/1/13/Vostok-1_patch.svg',
    imageAlt: 'Vostok 1 mission insignia commemorating Yuri Gagarin\'s first human spaceflight',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '1950s – 1970s CE',
    title: 'The Semiconductor Revolution: Sand Becomes Thought',
    brief:
      'Engineers in a California valley learn to etch circuits into silicon crystals, and a region of fruit orchards becomes the capital of the future.',
    detail:
      'In 1947, William Shockley, John Bardeen, and Walter Brattain invented the transistor at Bell Labs, replacing fragile vacuum tubes with solid-state devices. But it was Shockley\'s fateful decision to start a company in Mountain View, California, near where he grew up, that created Silicon Valley. Eight of his employees — the "traitorous eight" — left in 1957 to found Fairchild Semiconductor, which became the nursery of the entire industry. Robert Noyce and Gordon Moore left Fairchild to found Intel in 1968. In 1971, Intel introduced the 4004, the first commercial microprocessor — a computer on a chip. Moore had predicted in 1965 that the number of transistors on a chip would double roughly every two years, a forecast so reliable it became known as Moore\'s Law and governed the semiconductor industry for half a century. The implications were world-changing: computation became exponentially cheaper and more powerful, enabling everything from pocket calculators to the internet to artificial intelligence. A region of apricot orchards became the most valuable piece of real estate in human history.',
    facts: [
      'The "traitorous eight" who left Shockley Semiconductor in 1957 directly or indirectly founded 65 companies, including Intel, AMD, and the entire venture capital ecosystem of Silicon Valley',
      'Moore\'s Law predicted transistor counts would double roughly every two years — this held true for over 50 years, the most accurate technology forecast in history',
      'Intel\'s 4004 microprocessor in 1971 had 2,300 transistors; by 2024, cutting-edge chips contained over 100 billion — a 40-million-fold increase in 53 years',
    ],
    source:
      'Isaacson, W. (2014). The Innovators: How a Group of Hackers, Geniuses, and Geeks Created the Digital Revolution. Simon & Schuster.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/0/0b/Intel_C4004.jpg',
    imageAlt: 'Intel 4004 microprocessor, the first commercial single-chip microprocessor',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '1970s – 1980s CE',
    title: 'Punk, Hip-Hop, and the Sound of Rebellion',
    brief:
      'Two musical revolutions — one from London\'s gutters, one from the Bronx\'s block parties — give voice to a generation that feels unheard.',
    detail:
      'In 1976, the Sex Pistols played their first gig at Saint Martins School of Art in London, and punk rock exploded into British culture like a Molotov cocktail. Three chords, no pretension, and a snarling rejection of everything comfortable. "No future," Johnny Rotten screamed, and a generation of working-class kids who felt abandoned by both left and right heard themselves for the first time. Meanwhile, across the Atlantic, something equally revolutionary was fermenting in the South Bronx. On August 11, 1973, DJ Kool Herc threw a back-to-school party at 1520 Sedgwick Avenue, extending the breakbeat sections of funk records and inventing what would become hip-hop. MCs rhymed over the beats. B-boys and B-girls danced. Graffiti writers tagged the subways. By the 1980s, hip-hop had evolved from block-party entertainment into a global cultural force. Both movements were born from marginalization, economic decline, and the conviction that if the mainstream won\'t give you a voice, you create your own.',
    facts: [
      'DJ Kool Herc\'s party at 1520 Sedgwick Avenue in the Bronx on August 11, 1973, is widely considered the birthdate of hip-hop — the building is now on the National Register of Historic Places',
      'The Sex Pistols\' "God Save the Queen" reached number two on the UK charts during Queen Elizabeth\'s Silver Jubilee in 1977 — many believe it actually reached number one but was suppressed',
      'Grandmaster Flash and the Furious Five\'s "The Message" (1982) was the first hip-hop track inducted into the Grammy Hall of Fame and is considered one of the most important songs in music history',
    ],
    source:
      'Chang, J. (2005). Can\'t Stop Won\'t Stop: A History of the Hip-Hop Generation. St. Martin\'s Press.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/6/6d/Graffiti_in_Shoreditch%2C_London_-_Zabou_%2813820937345%29.jpg',
    imageAlt: 'Street art and graffiti culture, one of the pillars of the hip-hop movement',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '1977 CE',
    title: 'Voyager Launches: Humanity\'s Message in a Bottle',
    brief:
      'NASA sends two spacecraft on a grand tour of the outer planets, carrying a golden record addressed to anyone who might find it in a billion years.',
    detail:
      'In the summer of 1977, NASA launched Voyager 1 and Voyager 2 on what was supposed to be a four-year mission to Jupiter and Saturn. The spacecraft exploited a rare planetary alignment that occurs once every 176 years, using each planet\'s gravity to sling them toward the next. Voyager 1 revealed Jupiter\'s Great Red Spot in stunning detail and discovered active volcanoes on Io. Voyager 2 went on to visit Uranus and Neptune — the only spacecraft ever to do so. But the most poetic decision was Carl Sagan\'s: each spacecraft carried a Golden Record, a 12-inch gold-plated copper disc containing sounds and images from Earth — Bach, Chuck Berry, whale songs, greetings in 55 languages, a mother\'s first words to her newborn child. The records were designed to be playable by any civilization that found them. In 2012, Voyager 1 crossed into interstellar space, becoming the first human-made object to leave the solar system. As of 2024, both Voyagers are still transmitting from over 15 billion miles away, running on the power equivalent of a refrigerator light bulb.',
    facts: [
      'Carl Sagan wanted to include "Here Comes the Sun" by the Beatles on the Golden Record, but EMI refused to grant copyright permission for interstellar distribution',
      'Voyager 1\'s famous "Pale Blue Dot" photograph, taken in 1990 at Sagan\'s request from 3.7 billion miles away, shows Earth as a tiny speck — "a mote of dust suspended in a sunbeam"',
      'Both Voyagers are still transmitting data from over 15 billion miles away, powered by plutonium-238 generators producing about 250 watts — less than a household light bulb',
    ],
    source:
      'Sagan, C. (1994). Pale Blue Dot: A Vision of the Human Future in Space. Random House.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/d/d2/Voyager.jpg',
    imageAlt: 'Voyager spacecraft with its distinctive golden record and antenna dish',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '1955 – 1968 CE',
    title: 'Freedom Riders, Sit-Ins, and the March from Selma',
    brief:
      'Beyond the famous speeches, the Civil Rights Movement was built by ordinary people who risked their lives on buses, at lunch counters, and on bridges.',
    detail:
      'The Civil Rights Movement was not one march or one speech — it was thousands of acts of courage by ordinary people. In 1955, Rosa Parks refused to give up her bus seat in Montgomery, Alabama, sparking a 381-day boycott led by a 26-year-old pastor named Martin Luther King Jr. In 1960, four Black college freshmen sat down at a Woolworth\'s lunch counter in Greensboro, North Carolina, and refused to leave — within weeks, sit-ins had spread to 55 cities. In 1961, Freedom Riders — Black and white activists — boarded buses to test desegregation rulings, enduring beatings, firebombings, and imprisonment. In 1963, Birmingham police commissioner Bull Connor turned fire hoses and attack dogs on child demonstrators — the images broadcast worldwide horrified the nation. In 1965, state troopers attacked marchers crossing the Edmund Pettus Bridge in Selma on "Bloody Sunday," beating them with clubs and tear gas. The footage forced President Johnson to push the Voting Rights Act through Congress. Each confrontation followed the same pattern: nonviolent protesters exposed the violence of segregation, the cameras recorded it, and the nation\'s conscience was forced to respond.',
    facts: [
      'Rosa Parks was not simply "tired" — she was a trained NAACP activist who had attended the Highlander Folk School, which taught nonviolent resistance techniques',
      'The Greensboro Four who launched the sit-in movement were 17- and 18-year-old college freshmen — within two months, sit-ins had spread to 55 cities in 13 states',
      'Freedom Riders were so severely beaten in Anniston, Alabama, that their bus was firebombed — yet riders continued to board buses throughout the summer of 1961',
    ],
    source:
      'Branch, T. (1988). Parting the Waters: America in the King Years, 1954-63. Simon & Schuster.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/8/8a/Greensboro_sit-in_02.jpg',
    imageAlt: 'Participants in the Greensboro sit-in at the Woolworth\'s lunch counter, 1960',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '1970s – 1980s CE',
    title: 'Fiber Optics: Light Becomes the Nervous System of Civilization',
    brief:
      'Engineers discover how to send information at the speed of light through glass threads thinner than a human hair.',
    detail:
      'In 1966, Chinese-British engineer Charles Kao published a paper arguing that optical fibers could carry information over long distances if impurities in the glass could be reduced. Most experts dismissed the idea — glass was opaque; everyone knew that. But Kao was right. By 1970, Corning Glass Works had produced a fiber pure enough to transmit light for kilometers. The first commercial fiber optic telephone system was installed in 1977. By the 1980s, undersea fiber optic cables were crossing oceans, replacing copper cables that could carry a few thousand simultaneous calls with glass fibers that could carry millions. The technology worked by encoding information as pulses of laser light bouncing through a glass core via total internal reflection — data traveling at the speed of light through a strand thinner than a human hair. Kao won the Nobel Prize in Physics in 2009. His invention became the physical backbone of the internet, carrying over 99% of intercontinental data traffic. Without fiber optics, the digital revolution would have been impossible.',
    facts: [
      'A single modern fiber optic strand can carry over 100 terabits per second — enough to transmit the entire contents of the Library of Congress in less than a second',
      'Over 99% of international internet traffic travels through undersea fiber optic cables, not satellites — there are over 1.3 million kilometers of submarine cables on the ocean floor',
      'Charles Kao was diagnosed with Alzheimer\'s disease before receiving his 2009 Nobel Prize and was unable to deliver the traditional Nobel lecture',
    ],
    source:
      'Hecht, J. (1999). City of Light: The Story of Fiber Optics. Oxford University Press.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/4/49/Fibreoptic.jpg',
    imageAlt: 'Fiber optic cables illuminated, showing the glass strands that carry the world\'s data',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '1953 – 1975 CE',
    title: 'Polio Conquered: The Vaccine That Saved a Generation',
    brief:
      'Jonas Salk develops a vaccine against the disease that terrorized every American parent — and refuses to patent it.',
    detail:
      'In the summer of 1952, polio paralyzed 58,000 Americans, killed 3,145, and left thousands more dependent on iron lungs — tank-like machines that breathed for patients whose chest muscles no longer worked. Parents kept children indoors, avoided swimming pools, and lived in terror of a virus that struck without warning. Jonas Salk, a researcher at the University of Pittsburgh, developed an injectable vaccine using inactivated virus. The 1954 field trial was the largest medical experiment in history: 1.8 million children — "Polio Pioneers" — received injections. When the results were announced on April 12, 1955, church bells rang across America. People wept in the streets. Salk became an instant hero. When Edward R. Murrow asked who owned the patent on the vaccine, Salk replied: "Well, the people, I would say. Could you patent the sun?" Albert Sabin later developed an oral vaccine that was even easier to distribute. Polio cases dropped 99.9% worldwide. By 2024, the virus remained endemic in only two countries.',
    facts: [
      'When asked who owned the patent on his vaccine, Salk replied: "Could you patent the sun?" — by not patenting it, he forfeited an estimated $7 billion in personal earnings',
      'The 1954 polio vaccine trial involved 1.8 million children — the largest medical experiment in history, with results announced on the 10th anniversary of FDR\'s death',
      'At the peak of polio epidemics, some cities banned children from movie theaters, swimming pools, and public gatherings — the terror was comparable to COVID-19 for parents of the 1950s',
    ],
    source:
      'Oshinsky, D. M. (2005). Polio: An American Story. Oxford University Press.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/3/36/SalijkAtPitt.jpg',
    imageAlt: 'Jonas Salk administering the polio vaccine he developed at the University of Pittsburgh',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '1973 CE',
    title: 'The First Genetic Engineering: Playing God with DNA',
    brief:
      'Two scientists splice genes from one organism into another, and biology will never be the same.',
    detail:
      'In 1973, Stanley Cohen and Herbert Boyer performed an experiment that changed the trajectory of life on Earth. They took a gene from one species of bacterium and inserted it into another using restriction enzymes — molecular scissors that could cut DNA at precise locations — and a bacterial plasmid as a vector. The recombinant bacteria reproduced, copying the foreign gene with each division. It was the first time in 3.8 billion years of evolution that genes had been deliberately moved between species by intelligence rather than natural selection. The implications were immediately apparent and deeply unsettling. At the 1975 Asilomar Conference, scientists imposed a voluntary moratorium on certain experiments, debating whether they had created something too dangerous to continue. They decided to proceed with safeguards. The technology led to synthetic insulin (replacing insulin harvested from pig pancreases), genetically modified crops, gene therapy, and eventually CRISPR. Boyer co-founded Genentech in 1976, launching the biotechnology industry. The age of genetic engineering had begun.',
    facts: [
      'The 1975 Asilomar Conference was one of the only times in history that scientists voluntarily paused their own research to debate its ethical implications before continuing',
      'Before genetic engineering, insulin for diabetics was harvested from pig and cow pancreases — it took 8,000 pounds of animal pancreas glands to produce one pound of insulin',
      'Herbert Boyer co-founded Genentech in 1976 with a $500 investment; by its IPO in 1980, it was worth $500 million — the first biotech company to go public',
    ],
    source:
      'Hughes, S. S. (2011). Genentech: The Beginnings of Biotech. University of Chicago Press.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/b/b5/Plasmid_%28english%29.svg',
    imageAlt: 'Diagram of a bacterial plasmid, the vector used in the first genetic engineering experiments',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '1983 CE',
    title: 'The Internet Is Born: ARPANET Adopts TCP/IP',
    brief:
      'A network of military computers switches to a new protocol, and the foundation for the world\'s most transformative technology is quietly laid.',
    detail:
      'On January 1, 1983, ARPANET — the Department of Defense\'s pioneering computer network — officially switched from the Network Control Protocol to TCP/IP (Transmission Control Protocol/Internet Protocol). The technical change was invisible to most of the world, but it was the moment the internet as we know it was born. TCP/IP solved a fundamental problem: how to allow completely different computer networks to communicate with each other. Designed by Vint Cerf and Bob Kahn, the protocol treated every packet of data identically, routing it through whatever path was available and reassembling it at the destination. This "network of networks" approach was revolutionary — it meant no central authority controlled the system. The protocol was deliberately open, non-proprietary, and resilient. If one path was destroyed (a design requirement for surviving nuclear war), packets would find another route. From a few hundred computers in 1983, the internet grew to connect billions. Cerf and Kahn\'s decision to make TCP/IP open and free — rather than patented and licensed — was one of the most consequential design choices in human history.',
    facts: [
      'The switch to TCP/IP on January 1, 1983, is considered the official birthday of the internet — the engineers involved jokingly called it "flag day"',
      'Vint Cerf, co-designer of TCP/IP, is partially deaf and has said that his hearing impairment gave him an intuitive understanding of communication protocol problems',
      'ARPANET was designed to survive nuclear attack by routing data through multiple paths — this military requirement accidentally created the resilient, decentralized architecture that makes the internet so robust',
    ],
    source:
      'Abbate, J. (1999). Inventing the Internet. MIT Press.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/b/bf/Arpanet_logical_map%2C_march_1977.png',
    imageAlt: 'Logical map of ARPANET, the precursor network that became the internet',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '1954 CE',
    title: 'Brown v. Board: Separate Is Inherently Unequal',
    brief:
      'The Supreme Court strikes down school segregation and fires the starting gun for the Civil Rights Movement.',
    detail:
      'On May 17, 1954, the United States Supreme Court unanimously ruled in Brown v. Board of Education that racial segregation in public schools was unconstitutional. Chief Justice Earl Warren, writing for a unanimous court, declared: "In the field of public education, the doctrine of \'separate but equal\' has no place. Separate educational facilities are inherently unequal." The ruling overturned Plessy v. Ferguson, the 1896 decision that had legalized segregation for nearly six decades. Thurgood Marshall, the NAACP\'s chief counsel who argued the case, would later become the first Black Supreme Court justice. But the decision contained a fatal weakness: it set no deadline for compliance. The following year\'s implementation decree demanded desegregation "with all deliberate speed" — a phrase that Southern states interpreted as "never." Massive resistance followed: Virginia closed entire school systems rather than integrate. Federal troops were sent to Little Rock in 1957. Full school desegregation would take decades. Yet Brown remains the most important Supreme Court decision of the 20th century — the legal foundation upon which the entire Civil Rights Movement was built.',
    facts: [
      'Thurgood Marshall argued the case before the Supreme Court and won — he later became the first Black Supreme Court Justice in 1967',
      'The case was actually five consolidated cases from Kansas, Delaware, South Carolina, Virginia, and Washington, D.C. — Brown was listed first alphabetically',
      'Virginia\'s "Massive Resistance" included closing public schools in several counties for up to five years rather than integrating them — some children received no education at all',
    ],
    source:
      'Kluger, R. (1975). Simple Justice: The History of Brown v. Board of Education and Black America\'s Struggle for Equality. Alfred A. Knopf.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/5/5a/Thurgood_Marshall_-_Oyez.jpg',
    imageAlt: 'Thurgood Marshall, the attorney who argued Brown v. Board of Education before the Supreme Court',
    imageCredit: 'Wikimedia Commons',
  },
];

// ═══════════════════════════════════════════════════════════════════════════
// ERA 12: DIGITAL AGE (1990 – 2020 CE) — NEW EVENTS
// ═══════════════════════════════════════════════════════════════════════════

export const newEventsEra12: HistoricalEvent[] = [
  {
    date: '1991 CE',
    title: 'The Soviet Union Dissolves: An Empire Vanishes Overnight',
    brief:
      'The largest country on Earth ceases to exist on Christmas Day, and 15 new nations wake up on Boxing Day.',
    detail:
      'On December 25, 1991, Mikhail Gorbachev resigned as President of the Soviet Union and the hammer-and-sickle flag was lowered over the Kremlin for the last time. The next day, the Soviet Union formally dissolved into 15 independent states. It was the most peaceful collapse of a superpower in history — no revolution, no invasion, just a system that had run out of reasons to continue. The dissolution was the culmination of six extraordinary years. Gorbachev\'s reforms — glasnost (openness) and perestroika (restructuring) — had been intended to save the Soviet system. Instead, they revealed its rottenness. The Baltic states declared independence. The Berlin Wall fell. The 1991 coup attempt by hardliners failed when Boris Yeltsin climbed atop a tank and declared it illegitimate. Within months, the Cold War superpower that had threatened nuclear Armageddon for four decades simply stopped existing. Russia inherited the nuclear arsenal and the UN Security Council seat. The other fourteen republics became independent states overnight, some democratic, some authoritarian, all struggling with the ruins of a planned economy.',
    facts: [
      'The Soviet flag was lowered over the Kremlin for the last time at 7:32 PM on December 25, 1991 — the Russian tricolor was raised in its place',
      'Boris Yeltsin\'s defiant stand on a tank outside the Russian parliament during the August 1991 coup attempt became the defining image of the Soviet collapse',
      'When the Soviet Union dissolved, Kazakhstan briefly became the world\'s fourth-largest nuclear power by default, possessing 1,410 nuclear warheads — it voluntarily gave them all up by 1995',
    ],
    source:
      'Plokhy, S. (2014). The Last Empire: The Final Days of the Soviet Union. Basic Books.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/a/a9/Soviet_Union_GDP_per_capita.gif',
    imageAlt: 'The Soviet Union\'s economic trajectory leading to its 1991 dissolution',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '1994 CE',
    title: 'One Hundred Days of Darkness: The Rwandan Genocide',
    brief:
      'In 100 days, 800,000 people are murdered with machetes while the world watches and does nothing.',
    detail:
      'On April 6, 1994, a plane carrying Rwandan President Juvenal Habyarimana was shot down over Kigali. Within hours, Hutu extremists began systematically massacring Tutsis and moderate Hutus. The killing was organized with bureaucratic precision: roadblocks were erected, identity cards checked, and neighbors murdered neighbors they had known for decades. The killers used machetes, clubs, and small arms. In 100 days, an estimated 800,000 to 1,000,000 people were murdered — roughly 75% of Rwanda\'s Tutsi population. The genocide\'s speed was staggering: more people were killed per day than at the height of the Nazi Holocaust. The international community\'s response was a catastrophic failure. The United Nations had peacekeepers in Rwanda under Canadian General Romeo Dallaire, who had warned of the planned genocide months earlier. His warnings were ignored. The Security Council voted to reduce the peacekeeping force. The United States, scarred by Somalia, refused to use the word "genocide" because it would have obligated action. France actively supported the Hutu government. The Rwandan genocide remains the defining failure of international humanitarian intervention.',
    facts: [
      'General Romeo Dallaire, the UN peacekeeping commander, sent a fax to UN headquarters three months before the genocide warning of plans for "extermination" — he was told to take no action',
      'The killing rate during the Rwandan genocide was five times faster than the Nazi Holocaust — an average of 8,000 murders per day for 100 consecutive days',
      'RTLM radio, known as "Radio Machete," broadcast names and addresses of Tutsis to be killed, effectively weaponizing media as a tool of genocide',
    ],
    source:
      'Dallaire, R. (2003). Shake Hands with the Devil: The Failure of Humanity in Rwanda. Random House Canada.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/e/e5/Kigali_Genocide_Memorial_-_Pair_of_Skulls.jpg',
    imageAlt: 'The Kigali Genocide Memorial in Rwanda, honoring victims of the 1994 genocide',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '1993 CE',
    title: 'The European Union Is Born: A Continent Chooses Unity',
    brief:
      'Nations that spent centuries fighting each other create a union with shared laws, open borders, and eventually a common currency.',
    detail:
      'On November 1, 1993, the Maastricht Treaty entered into force, transforming the European Economic Community into the European Union. It was the culmination of a dream born from the ashes of World War II: that nations which had slaughtered each other for centuries could bind themselves so tightly together that war between them would become not just unthinkable but structurally impossible. The treaty established European citizenship, laid the groundwork for the euro currency, and created common foreign and security policies. The Schengen Area eliminated border controls, allowing 400 million people to move freely across national boundaries. The EU expanded from 12 to 28 members, incorporating former communist states and stretching from Portugal to the Baltics. Critics called it a bureaucratic superstate; supporters called it the most successful peace project in history. Both were partly right. The EU\'s achievements were extraordinary: no member state has fought another since its creation. But the strains of monetary union without fiscal union, immigration tensions, and democratic deficits would eventually produce Brexit — the first departure from the European project.',
    facts: [
      'The EU was originally the brainchild of Jean Monnet, who believed that making French and German steel industries interdependent would make war "not merely unthinkable, but materially impossible"',
      'The Schengen Area allows over 400 million people to cross borders between 27 countries without passport checks — the world\'s largest free-movement zone',
      'The euro, adopted in 1999 and circulated from 2002, is now the second most widely held reserve currency in the world after the U.S. dollar',
    ],
    source:
      'Judt, T. (2005). Postwar: A History of Europe Since 1945. Penguin Press.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/b/b7/Flag_of_Europe.svg',
    imageAlt: 'The flag of Europe, symbol of the European Union and European unity',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '1996 CE',
    title: 'Hello, Dolly: The Clone That Changed Everything',
    brief:
      'Scottish scientists create a genetic copy of a sheep and force humanity to confront the possibility of copying itself.',
    detail:
      'On July 5, 1996, a Finn Dorset lamb was born at the Roslin Institute in Edinburgh, Scotland. She looked like any other lamb, but Dolly — named after Dolly Parton — was the first mammal ever cloned from an adult somatic cell. Ian Wilmut and Keith Campbell had taken a cell from a six-year-old ewe\'s mammary gland, removed its nucleus, and inserted it into an enucleated egg cell. The resulting embryo developed into a genetic replica of the original sheep. It took 277 attempts to produce one viable clone, but the implications of that single success were seismic. If a sheep could be cloned, so could a human. Governments rushed to ban human cloning. Ethicists debated whether cloning was a medical miracle or a moral catastrophe. Religious leaders condemned it as "playing God." Scientists pointed out that therapeutic cloning — creating cells, not people — could revolutionize medicine. Dolly lived six years before being euthanized due to progressive lung disease, but the debate she triggered about the boundaries of biological manipulation continues to this day.',
    facts: [
      'Dolly was named after Dolly Parton because she was cloned from a mammary gland cell — Ian Wilmut said he couldn\'t think of a more impressive pair of mammary glands',
      'It took 277 attempts to produce Dolly — the success rate of somatic cell nuclear transfer remains low even today',
      'Dolly developed arthritis at age five and progressive lung disease at age six, raising questions about whether cloned animals age prematurely — she was euthanized in 2003',
    ],
    source:
      'Wilmut, I., Campbell, K., & Tudge, C. (2000). The Second Creation: Dolly and the Age of Biological Control. Farrar, Straus and Giroux.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/f/fb/Dolly_the_sheep_2016.JPG',
    imageAlt: 'Dolly the sheep, the first mammal cloned from an adult cell, preserved at the National Museum of Scotland',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '2001 CE',
    title: '9/11: The Day the World Changed',
    brief:
      'Nineteen hijackers turn commercial airliners into missiles, kill 2,977 people, and reshape global politics for a generation.',
    detail:
      'On the morning of September 11, 2001, nineteen al-Qaeda hijackers commandeered four commercial aircraft. Two were flown into the twin towers of the World Trade Center in New York City. One struck the Pentagon. The fourth, United Airlines Flight 93, crashed into a Pennsylvania field after passengers fought the hijackers. The twin towers collapsed within hours, killing 2,753 people in New York alone. Total deaths reached 2,977 — the deadliest terrorist attack in history. The attacks were masterminded by Osama bin Laden from Afghanistan, where the Taliban regime gave al-Qaeda sanctuary. The U.S. response reshaped the world: the invasion of Afghanistan within weeks, the creation of the Department of Homeland Security, the PATRIOT Act\'s expansion of surveillance powers, and the 2003 invasion of Iraq justified by claims of weapons of mass destruction that proved false. The "War on Terror" became the defining framework of 21st-century geopolitics, leading to two decades of conflict, trillions in spending, and a fundamental debate about the balance between security and liberty that remains unresolved.',
    facts: [
      'Passengers on Flight 93 learned about the other attacks via phone calls and voted to storm the cockpit — their rebellion likely prevented the plane from reaching the U.S. Capitol building',
      'The 9/11 attacks cost al-Qaeda an estimated $400,000-$500,000 to execute; the United States spent over $8 trillion on the subsequent War on Terror',
      'The Tribute in Light — 88 searchlights arranged as two columns near Ground Zero — is visible from over 60 miles away and has been illuminated every September 11 since 2002',
    ],
    source:
      'National Commission on Terrorist Attacks Upon the United States (2004). The 9/11 Commission Report. W. W. Norton & Company.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/2/21/UA_Flight_175_hits_WTC_south_tower_9-11_edit.jpeg',
    imageAlt: 'United Airlines Flight 175 approaching the South Tower of the World Trade Center on September 11, 2001',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '2013 CE',
    title: 'Snowden Blows the Whistle: Big Brother Is Real',
    brief:
      'A 29-year-old NSA contractor reveals that the U.S. government is collecting the phone records and internet data of millions of ordinary citizens.',
    detail:
      'In June 2013, Edward Snowden, a 29-year-old contractor for the National Security Agency, flew to Hong Kong and handed classified documents to journalists Glenn Greenwald and Laura Poitras. The revelations were staggering: the NSA\'s PRISM program collected data directly from Google, Facebook, Apple, and other tech giants. The agency tapped the phone calls of 35 world leaders, including German Chancellor Angela Merkel. The bulk metadata collection program logged every phone call made in America — not the content, but who called whom, when, and for how long. Snowden fled to Russia, where he remains. The U.S. government charged him with espionage. Supporters called him a whistleblower who exposed unconstitutional surveillance; critics called him a traitor who endangered national security. The debate he ignited about the balance between security and privacy in the digital age transformed public consciousness about data. Tech companies began encrypting communications by default. Congress passed the USA Freedom Act in 2015, curtailing some surveillance programs. The era of naive trust in digital privacy was over.',
    facts: [
      'Snowden smuggled classified documents out of the NSA on a micro SD card hidden inside a Rubik\'s Cube — he had access because the NSA outsourced much of its IT work to contractors',
      'The NSA collected metadata on every phone call made in America — not the content, but the numbers, times, and durations, creating a comprehensive map of social connections',
      'Snowden\'s revelations showed that the NSA had tapped the personal cellphone of German Chancellor Angela Merkel — she reportedly told Obama: "Spying among friends is never acceptable"',
    ],
    source:
      'Greenwald, G. (2014). No Place to Hide: Edward Snowden, the NSA, and the U.S. Surveillance State. Metropolitan Books.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/6/60/Edward_Snowden-2.jpg',
    imageAlt: 'Edward Snowden, the NSA contractor who revealed mass surveillance programs in 2013',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '2008 – 2009 CE',
    title: 'Bitcoin: Money Without Masters',
    brief:
      'An anonymous programmer publishes a nine-page paper describing a currency that needs no banks, no governments, and no trust.',
    detail:
      'On October 31, 2008, an entity calling itself Satoshi Nakamoto published a nine-page whitepaper titled "Bitcoin: A Peer-to-Peer Electronic Cash System." On January 3, 2009, Nakamoto mined the first Bitcoin block — the "genesis block" — embedding a headline from that day\'s Times of London: "Chancellor on brink of second bailout for banks." It was a deliberate statement: Bitcoin was born from the 2008 financial crisis and the rage at banks that crashed the economy yet received taxpayer bailouts. The technology was revolutionary: a decentralized ledger (blockchain) maintained by thousands of computers, secured by cryptographic proof rather than institutional trust. No central bank could inflate the supply; no government could freeze accounts. Bitcoin was worth fractions of a cent for its first year. In 2010, someone paid 10,000 Bitcoin for two pizzas — worth $100 million at 2021 prices. By November 2021, a single Bitcoin traded above $68,000. The cryptocurrency spawned an entire ecosystem of thousands of digital currencies and ignited fierce debates about the future of money itself.',
    facts: [
      'Satoshi Nakamoto\'s identity remains unknown — candidates include computer scientists, cryptographers, and even Elon Musk, but no one has been confirmed',
      'The genesis block embedded the Times headline "Chancellor on brink of second bailout for banks" — a deliberate commentary on the financial crisis that inspired Bitcoin',
      'Laszlo Hanyecz\'s 2010 purchase of two pizzas for 10,000 Bitcoin is celebrated annually as "Bitcoin Pizza Day" — those coins would be worth hundreds of millions today',
    ],
    source:
      'Vigna, P. & Casey, M. J. (2015). The Age of Cryptocurrency: How Bitcoin and the Blockchain Are Challenging the Global Economic Order. St. Martin\'s Press.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/4/46/Bitcoin.svg',
    imageAlt: 'The Bitcoin logo, symbol of the first decentralized cryptocurrency',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '1990 CE',
    title: 'Hubble Opens Its Eyes and Changes How We See the Universe',
    brief:
      'A space telescope with a flawed mirror becomes astronomy\'s greatest instrument after astronauts give it corrective lenses.',
    detail:
      'When the Hubble Space Telescope was launched aboard the Space Shuttle Discovery on April 24, 1990, it was supposed to revolutionize astronomy immediately. Instead, the first images were embarrassingly blurry. A catastrophic error during mirror manufacturing had left the primary mirror with a flaw just 2.2 micrometers thick — 1/50th the width of a human hair. NASA became a punchline. Late-night comedians mocked the $1.5 billion "nearsighted" telescope. But in December 1993, astronauts aboard Space Shuttle Endeavour performed one of the most complex spacewalk missions ever, installing corrective optics that compensated for the flaw — essentially giving Hubble glasses. The results were breathtaking. Hubble\'s Deep Field images revealed thousands of galaxies in a patch of sky the size of a grain of sand held at arm\'s length. It helped determine the age of the universe (13.8 billion years), confirmed the existence of supermassive black holes, and provided the first evidence that the expansion of the universe is accelerating. Hubble transformed astronomy from a ground-based science to a space-based one and made the universe accessible to the public imagination.',
    facts: [
      'Hubble\'s mirror flaw was just 2.2 micrometers — 1/50th the width of a human hair — but it was enough to render the telescope nearly useless until corrective optics were installed',
      'The Hubble Deep Field, a 10-day exposure of a seemingly empty patch of sky, revealed over 3,000 galaxies — fundamentally changing our understanding of the universe\'s size and age',
      'Hubble was serviced by astronauts five times between 1993 and 2009 — no other space telescope has ever been repaired in orbit',
    ],
    source:
      'Zimmerman, R. (2008). The Universe in a Mirror: The Saga of the Hubble Space Telescope and the Visionaries Who Built It. Princeton University Press.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/3/3f/HST-SM4.jpeg',
    imageAlt: 'The Hubble Space Telescope in orbit, photographed during a servicing mission',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '1997 CE',
    title: 'Deep Blue Beats Kasparov: The Machine Wins',
    brief:
      'A chess computer defeats the greatest player in history, and humanity begins to reckon with machines that think.',
    detail:
      'On May 11, 1997, IBM\'s Deep Blue defeated world chess champion Garry Kasparov in a six-game match — the first time a computer had beaten a reigning world champion under standard tournament conditions. Kasparov won the first game easily. Deep Blue won the second and drew the next three. In the decisive sixth game, Kasparov — visibly rattled — made a catastrophic blunder and resigned after just 19 moves. He accused IBM of cheating, claiming human chess players had intervened. IBM denied the allegations and then, controversially, dismantled Deep Blue and declined a rematch. The match was a cultural watershed. Deep Blue evaluated 200 million positions per second through brute-force calculation — it did not "understand" chess, yet it played better than the greatest human mind. The philosophical implications were profound: if a machine could master the game that had defined human intelligence for centuries, what else might machines eventually master? Twenty years later, DeepMind\'s AlphaZero would teach itself chess from scratch in four hours and play at a level that made Deep Blue look primitive.',
    facts: [
      'Deep Blue evaluated 200 million chess positions per second but had no "understanding" of strategy — it overwhelmed Kasparov through sheer computational brute force',
      'After losing, Kasparov accused IBM of cheating and demanded a rematch — IBM refused and dismantled Deep Blue, fueling conspiracy theories for decades',
      'In 2017, DeepMind\'s AlphaZero taught itself chess from scratch with no human knowledge, played 44 million games against itself in 4 hours, then crushed the world\'s best chess engine',
    ],
    source:
      'Newborn, M. (1997). Kasparov versus Deep Blue: Computer Chess Comes of Age. Springer.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/b/be/Kasparov-29.jpg',
    imageAlt: 'Garry Kasparov, the world chess champion who was defeated by IBM\'s Deep Blue in 1997',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '2016 CE',
    title: 'LIGO Hears the Universe: Gravitational Waves Detected',
    brief:
      'A century after Einstein predicted them, scientists detect ripples in spacetime from two black holes colliding 1.3 billion years ago.',
    detail:
      'On September 14, 2015, at 5:51 AM Eastern Time, the two detectors of the Laser Interferometer Gravitational-Wave Observatory — one in Hanford, Washington, and one in Livingston, Louisiana — simultaneously recorded a chirp lasting less than a second. It was the gravitational wave signal from two black holes, each roughly 30 times the mass of our Sun, merging 1.3 billion light-years away. The event, detected in real time by the LIGO algorithm, confirmed Einstein\'s 1915 prediction with exquisite precision. The discovery was announced on February 11, 2016, and sent shockwaves through the physics community. The detectors\' sensitivity was almost inconceivable: they measured distortions in spacetime smaller than 1/10,000th the width of a proton. The project had taken over 40 years and more than $1 billion. LIGO\'s founders — Rainer Weiss, Kip Thorne, and Barry Barish — won the 2017 Nobel Prize in Physics. The detection opened an entirely new window on the universe: for the first time, humanity could not only see the cosmos but hear it.',
    facts: [
      'LIGO\'s detectors can measure distortions in spacetime of 10^-19 meters — one ten-thousandth the diameter of a proton, making them the most precise instruments ever built',
      'The gravitational wave signal from the black hole merger released more energy in a fraction of a second than all the stars in the observable universe combined',
      'Einstein predicted gravitational waves in 1916 but believed they would never be detected — it took exactly 100 years to prove him both right about their existence and wrong about their detectability',
    ],
    source:
      'Abbott, B. P., et al. (LIGO Scientific Collaboration and Virgo Collaboration) (2016). Observation of gravitational waves from a binary black hole merger. Physical Review Letters, 116(6), 061102.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/d/db/LIGO_measurement_of_gravitational_waves.svg',
    imageAlt: 'LIGO\'s measurement of gravitational waves from the merger of two black holes',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '2010 – 2019 CE',
    title: 'The Smartphone Decade: A Computer in Every Pocket',
    brief:
      'Smartphones go from luxury gadgets to essential infrastructure, and 3.5 billion humans carry a supercomputer in their pocket.',
    detail:
      'In 2010, roughly 300 million smartphones were sold worldwide. By 2019, that number exceeded 1.5 billion per year, and there were more smartphones on Earth than toothbrushes. The smartphone was not just a phone — it was a camera, map, wallet, library, television, alarm clock, calculator, compass, flashlight, and communication device compressed into a pocket-sized slab of glass and aluminum. In developing nations, the smartphone leapfrogged decades of infrastructure development: people who had never had a landline, a bank account, or a desktop computer suddenly had access to the entire internet. Kenya\'s M-Pesa mobile money system allowed millions of unbanked citizens to transfer money via text message. India\'s Aadhaar system linked biometric identity to mobile phones, enabling digital governance at unprecedented scale. But the smartphone also rewired human behavior in ways that troubled researchers: average screen time exceeded four hours per day, attention spans shortened, and social media platforms optimized for addiction. The device that connected the world also, paradoxically, made many people feel more isolated than ever.',
    facts: [
      'By 2019, there were approximately 3.5 billion smartphone users worldwide — more than half the world\'s population had a supercomputer in their pocket',
      'Kenya\'s M-Pesa mobile money service processed more transactions per year than PayPal, transforming financial inclusion in Africa without traditional banking infrastructure',
      'The average smartphone in 2019 had more computing power than NASA\'s entire mission control system used during the Apollo 11 Moon landing',
    ],
    source:
      'Wu, T. (2016). The Attention Merchants: The Epic Scramble to Get Inside Our Heads. Alfred A. Knopf.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/4/44/IPhone_6s_Rose_Gold.png',
    imageAlt: 'A modern smartphone, the device that transformed global communication and computing',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '2016 CE',
    title: 'Brexit: Britain Votes to Leave and Shocks the World',
    brief:
      'By a margin of 3.8%, British voters choose to leave the European Union — and nobody, including the winners, seems to have a plan.',
    detail:
      'On June 23, 2016, the United Kingdom held a referendum on its membership in the European Union. The result — 51.9% to 48.1% in favor of leaving — stunned markets, politicians, and even many of the Leave campaign\'s own leaders. The British pound suffered its largest single-day drop in history. Prime Minister David Cameron, who had called the referendum confident Remain would win, resigned the following morning. The Brexit vote was driven by a volatile mix of immigration concerns, economic anxiety, sovereignty arguments, and nostalgia for a pre-EU Britain. But the campaign was also marked by misinformation — most notoriously, the claim that the UK sent £350 million per week to the EU that could instead fund the National Health Service. The actual departure took four years of bitter negotiations, three prime ministers, and multiple parliamentary crises. The UK formally left on January 31, 2020. Brexit reshaped not just British politics but the European project itself, demonstrating that the trajectory of integration was not inevitable and that populist movements could reverse decades of institutional progress.',
    facts: [
      'The Leave campaign\'s famous red bus claimed the UK sent £350 million per week to the EU — the actual figure was roughly half that after the UK\'s rebate and EU spending in Britain',
      'Google Trends showed that the most searched question in the UK the morning after the vote was "What is the EU?" — suggesting many voters did not fully understand what they had voted on',
      'Scotland and Northern Ireland voted to Remain, while England and Wales voted to Leave — reviving debates about Scottish independence and Irish reunification',
    ],
    source:
      'Shipman, T. (2016). All Out War: The Full Story of How Brexit Sank Britain\'s Political Class. William Collins.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/0/0f/Brexit_Protestors.jpg',
    imageAlt: 'Protesters demonstrating outside the Houses of Parliament during the Brexit debate',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '2011 – 2020 CE',
    title: 'Syria\'s Agony: The War That Broke the World\'s Conscience',
    brief:
      'A peaceful protest against a dictator spirals into a civil war that kills 500,000 people, displaces 12 million, and reshapes global politics.',
    detail:
      'In March 2011, teenagers in the Syrian city of Daraa spray-painted anti-government graffiti inspired by the Arab Spring. They were arrested and tortured. When their families protested, security forces opened fire. What began as a demand for basic dignity escalated into the most destructive conflict of the 21st century. President Bashar al-Assad\'s regime used barrel bombs, chemical weapons, and siege warfare against its own citizens. Opposition groups fragmented into hundreds of factions. ISIS exploited the chaos to seize territory. Russia intervened militarily in 2015 to save Assad. Turkey, Iran, Saudi Arabia, and the United States all pursued conflicting agendas on Syrian soil. The human cost was catastrophic: over 500,000 killed, 6.8 million internally displaced, and 5.6 million refugees — the largest displacement crisis since World War II. The 2015 European migration crisis, fueled largely by Syrian refugees, reshaped European politics and contributed to the rise of far-right movements across the continent. Syria demonstrated that the "Responsibility to Protect" doctrine adopted after Rwanda was, in practice, unenforceable.',
    facts: [
      'The Syrian conflict began when security forces arrested and tortured teenagers for spray-painting anti-government graffiti — the oldest was 15 years old',
      'Assad\'s regime used chemical weapons against civilians multiple times, including a sarin gas attack on Ghouta in 2013 that killed over 1,400 people, including hundreds of children',
      'Syria produced more refugees than any other country in the 21st century — by 2020, over 5.6 million Syrians had fled to neighboring countries and Europe',
    ],
    source:
      'Yassin-Kassab, R. & Al-Shami, L. (2016). Burning Country: Syrians in Revolution and War. Pluto Press.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/e/e5/Azaz_Syria_during_the_Syrian_Civil_War.jpg',
    imageAlt: 'Destruction in Azaz, Syria, during the Syrian Civil War',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '2000 – 2020 CE',
    title: 'China\'s Rise: The Workshop of the World Becomes a Superpower',
    brief:
      'In two decades, China lifts 800 million people out of poverty, becomes the world\'s second-largest economy, and challenges American dominance.',
    detail:
      'China\'s admission to the World Trade Organization in 2001 accelerated a transformation without precedent in human history. Between 2000 and 2020, China\'s GDP grew from $1.2 trillion to $14.7 trillion — a twelve-fold increase. More than 800 million people were lifted out of poverty. China poured more concrete in three years (2011-2013) than the United States used in the entire 20th century. It built the world\'s largest high-speed rail network, the world\'s longest sea-crossing bridge, and cities of 10 million people that barely existed two decades earlier. But China\'s rise also brought tensions. Its Belt and Road Initiative extended influence across Asia, Africa, and Europe. Its military buildup, including artificial islands in the South China Sea, alarmed its neighbors. Its treatment of Uyghur Muslims in Xinjiang drew international condemnation. The "Made in China 2025" industrial policy explicitly targeted technological dominance in AI, robotics, and semiconductors. By 2020, the question was no longer whether China would challenge American supremacy, but how — and whether the transition would be peaceful.',
    facts: [
      'China poured more concrete in three years (2011-2013) than the United States used in the entire 20th century — approximately 6.6 gigatons versus 4.5 gigatons',
      'Over 800 million Chinese citizens were lifted out of extreme poverty between 1980 and 2020 — the largest poverty reduction in human history',
      'China\'s high-speed rail network grew from zero in 2007 to over 42,000 kilometers by 2023 — longer than the rest of the world\'s high-speed rail combined',
    ],
    source:
      'Economy, E. C. (2018). The Third Revolution: Xi Jinping and the New Chinese State. Oxford University Press.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/e/ef/Shanghai_skyline_from_the_bund.jpg',
    imageAlt: 'Shanghai\'s skyline, symbol of China\'s rapid economic transformation and modernization',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '1998 CE',
    title: 'Google: The Library of Everything',
    brief:
      'Two Stanford PhD students build a search engine in a garage and create the most powerful gateway to human knowledge ever conceived.',
    detail:
      'In September 1998, Larry Page and Sergey Brin incorporated Google in a garage in Menlo Park, California. Their breakthrough was PageRank, an algorithm that ranked web pages based on how many other pages linked to them — treating the web\'s hyperlink structure as a vast popularity contest. The idea was elegantly simple and devastatingly effective. Within a few years, Google had become a verb. "To google" meant to search for information, and the company processed over 3.5 billion searches per day by 2019. Google\'s ambition — "to organize the world\'s information and make it universally accessible" — was breathtaking in scope. Google Maps replaced paper atlases. Google Scholar democratized academic research. Gmail offered a gigabyte of free email when competitors offered megabytes. YouTube, acquired in 2006, became the world\'s second-largest search engine. But Google\'s dominance also raised profound questions about power: a single company controlled what billions of people found when they searched for information, creating filter bubbles and concentrating unprecedented influence over human knowledge.',
    facts: [
      'Google\'s first server was housed in a case made of Lego bricks at Stanford University — it is now on display at the Computer History Museum',
      'The name "Google" is a misspelling of "googol" (10^100) — chosen to represent the massive amount of information the search engine aimed to organize',
      'By 2020, Google processed over 8.5 billion searches per day — more queries in a single day than the total number of searches conducted in all of 1998',
    ],
    source:
      'Levy, S. (2011). In the Plex: How Google Thinks, Works, and Shapes Our Lives. Simon & Schuster.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg',
    imageAlt: 'The Google logo, representing the world\'s dominant search engine and information gateway',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '2006 CE',
    title: 'Twitter: The World\'s Town Square (For Better and Worse)',
    brief:
      'A 140-character messaging service becomes the nerve center of global news, activism, and political chaos.',
    detail:
      'When Jack Dorsey sent the first tweet on March 21, 2006 — "just setting up my twttr" — nobody imagined the platform would help topple dictators, elect presidents, and accelerate global information warfare. Twitter\'s radical simplicity — 140 characters, chronological timeline, open by default — made it fundamentally different from Facebook\'s walled garden. Anyone could address anyone. A protester in Cairo could reach a journalist in New York instantly. Presidents could bypass media entirely and speak directly to millions. The platform became indispensable during breaking news: the 2009 Iranian Green Movement, the 2011 Arab Spring, and the 2013 Boston Marathon bombing all played out on Twitter in real time. But the same features that amplified democratic voices also amplified disinformation, harassment, and extremism. Bot networks weaponized the platform for political manipulation. The distinction between news, opinion, and propaganda blurred beyond recognition. Twitter demonstrated a profound truth about communication technology: tools that democratize speech also democratize lies.',
    facts: [
      'The first tweet, sent by Jack Dorsey on March 21, 2006, read "just setting up my twttr" — it was sold as an NFT in 2021 for $2.9 million',
      'Twitter\'s original 140-character limit was imposed by SMS text message constraints — it was doubled to 280 characters in 2017',
      'During the 2009 Iranian protests, the U.S. State Department asked Twitter to delay scheduled maintenance so that Iranian protesters could continue using the platform',
    ],
    source:
      'Bilton, N. (2013). Hatching Twitter: A True Story of Money, Power, Friendship, and Betrayal. Portfolio.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/6/6f/Logo_of_Twitter.svg',
    imageAlt: 'The Twitter bird logo, symbol of the microblogging platform that reshaped global communication',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '2019 CE',
    title: 'Greta Thunberg: A Teenager Shames the World',
    brief:
      'A 15-year-old with Asperger\'s sits alone outside the Swedish parliament with a hand-painted sign — and ignites a global climate movement.',
    detail:
      'On August 20, 2018, Greta Thunberg, a 15-year-old Swedish student, sat outside the Riksdag in Stockholm with a sign reading "Skolstrejk for klimatet" — School Strike for Climate. She would sit there every Friday, alone at first, then joined by others. By September 2019, an estimated 7.6 million people across 185 countries had joined the Global Climate Strike, making it the largest climate demonstration in history. Thunberg\'s power came from her bluntness. "How dare you," she told world leaders at the United Nations, her voice trembling with fury. "You have stolen my dreams and my childhood with your empty words." Her Asperger\'s syndrome, which she called her "superpower," gave her an uncompromising directness that cut through political rhetoric. She crossed the Atlantic in a zero-emissions sailboat rather than fly. She was named Time\'s Person of the Year at 16 — the youngest ever. Critics dismissed her as naive; supporters saw her as the moral conscience of a generation watching its future burn.',
    facts: [
      'Thunberg was diagnosed with Asperger\'s syndrome, OCD, and selective mutism — she has called Asperger\'s her "superpower" because it makes her see the world in black and white on moral issues',
      'The September 2019 Global Climate Strike involved an estimated 7.6 million participants across 185 countries — the largest climate protest in history',
      'Thunberg sailed across the Atlantic on a zero-emissions racing yacht to attend the UN Climate Action Summit, refusing to fly due to aviation\'s carbon emissions',
    ],
    source:
      'Thunberg, G. (2019). No One Is Too Small to Make a Difference. Penguin.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/0/09/Greta_Thunberg_7.jpg',
    imageAlt: 'Greta Thunberg, the Swedish climate activist who inspired a global youth movement',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '2020 CE',
    title: 'Black Lives Matter: Eight Minutes and Forty-Six Seconds',
    brief:
      'The murder of George Floyd under a police officer\'s knee ignites the largest protest movement in American history.',
    detail:
      'On May 25, 2020, Minneapolis police officer Derek Chauvin knelt on George Floyd\'s neck for nine minutes and 29 seconds during an arrest for allegedly using a counterfeit $20 bill. Floyd repeatedly said, "I can\'t breathe." Bystander Darnella Frazier, then 17 years old, filmed the entire encounter on her phone. Floyd died. The video went viral. What followed was the largest protest movement in American history. Between 15 and 26 million Americans participated in demonstrations across all 50 states and over 60 countries. The protests occurred during the COVID-19 pandemic, with masked demonstrators filling streets that had been empty for months. The Black Lives Matter movement, founded in 2013 after the acquittal of Trayvon Martin\'s killer, became a global phenomenon. Statues of slave traders and colonists were toppled in the U.S. and Europe. Chauvin was convicted of murder in April 2021. But the movement\'s broader goals — systemic police reform, addressing structural racism — produced fierce political backlash. Floyd\'s murder became a Rorschach test for American society, revealing the depth of its racial divisions.',
    facts: [
      'Darnella Frazier was 17 when she filmed George Floyd\'s murder on her phone — she was awarded a special Pulitzer Prize citation for her courage in documenting the killing',
      'Between 15 and 26 million Americans participated in BLM protests in June 2020, making it the largest protest movement in U.S. history — exceeding the 1960s civil rights marches',
      'During the protests, statues were toppled worldwide — including those of Confederate generals, slave trader Edward Colston in Bristol, and King Leopold II in Belgium',
    ],
    source:
      'Lebron, C. J. (2017). The Making of Black Lives Matter: A Brief History of an Idea. Oxford University Press.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/0/08/George_Floyd_Memorial_June_21_2020.jpg',
    imageAlt: 'The George Floyd memorial in Minneapolis, site of his murder on May 25, 2020',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '2011 CE',
    title: 'Fukushima: The Disaster That Killed Nuclear\'s Future',
    brief:
      'An earthquake, a tsunami, and three reactor meltdowns convince a generation that nuclear power is too dangerous to trust.',
    detail:
      'On March 11, 2011, a magnitude 9.0 earthquake off the coast of Japan triggered a massive tsunami that struck the Fukushima Daiichi Nuclear Power Plant. The waves — up to 14 meters high — overwhelmed the plant\'s sea walls and knocked out the emergency cooling systems. Without cooling, three of the plant\'s six reactors melted down. Hydrogen explosions blew the roofs off reactor buildings. It was the worst nuclear accident since Chernobyl. Over 150,000 people were evacuated from the surrounding area. Radioactive water leaked into the Pacific Ocean. The economic cost exceeded $200 billion. Remarkably, no one died from radiation exposure — the deaths came from the evacuation itself, particularly among elderly residents. But the psychological and political impact was enormous. Japan shut down all 54 of its nuclear reactors. Germany announced it would phase out nuclear power entirely. The Fukushima disaster set back nuclear energy at precisely the moment when climate change made carbon-free electricity sources most urgently needed.',
    facts: [
      'No one died from direct radiation exposure at Fukushima — but the hasty evacuation itself killed approximately 2,000 people, mostly elderly residents who died from stress and inadequate medical care',
      'Germany\'s decision to phase out all nuclear power after Fukushima led to increased reliance on coal and Russian natural gas — a decision that proved catastrophic after Russia invaded Ukraine',
      'Japan shut down all 54 of its nuclear reactors after Fukushima; by 2023, only 10 had been restarted, despite Japan having limited alternative energy sources',
    ],
    source:
      'Lochbaum, D., Lyman, E., & Stranahan, S. Q. (2014). Fukushima: The Story of a Nuclear Disaster. The New Press.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/d/db/Fukushima_I_by_Digital_Globe_crop.jpg',
    imageAlt: 'Aerial view of the Fukushima Daiichi Nuclear Power Plant after the 2011 disaster',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '2000 – 2020 CE',
    title: 'Mars Rovers: Geology on Another World',
    brief:
      'NASA sends robotic geologists to Mars, and they discover that the Red Planet was once wet, warm, and possibly alive.',
    detail:
      'In 2004, NASA\'s twin rovers Spirit and Opportunity bounced onto the Martian surface in airbag-cushioned landers, beginning what was supposed to be a 90-day mission. Spirit lasted six years. Opportunity lasted fourteen — driving over 28 miles across the Martian landscape, the longest distance traveled by any off-Earth wheeled vehicle. Together, they found unambiguous evidence that liquid water had once flowed on Mars. In 2012, Curiosity — the size of a car, equipped with a laser and a chemistry lab — landed in Gale Crater and discovered organic molecules and seasonal methane fluctuations that could potentially indicate biological processes. In 2021, Perseverance landed with a helicopter named Ingenuity that achieved the first powered flight on another planet. Perseverance\'s primary mission was to collect rock samples for eventual return to Earth — samples that might contain evidence of ancient Martian life. The rovers transformed Mars from an abstract dot in the sky into a real place with weather, seasons, sunsets, and a geological history that increasingly resembled early Earth.',
    facts: [
      'Opportunity\'s 90-day mission lasted 14 years and covered over 28 miles — its final transmission before a global dust storm ended its mission was poetically interpreted as "My battery is low and it\'s getting dark"',
      'Ingenuity, the Mars helicopter, was designed for five flights over 30 days — it completed 72 flights over three years before a rotor blade was damaged',
      'Perseverance carries a small piece of Martian meteorite that fell to Earth thousands of years ago — it is the first Mars sample to make a round trip',
    ],
    source:
      'Squyres, S. (2005). Roving Mars: Spirit, Opportunity, and the Exploration of the Red Planet. Hyperion.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/f/f3/Curiosity_Self-Portrait_at_%27Big_Sky%27_Drilling_Site.jpg',
    imageAlt: 'NASA\'s Curiosity rover self-portrait on the surface of Mars',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '2005 – 2020 CE',
    title: 'Streaming Kills the Video Store: Netflix Rewrites Entertainment',
    brief:
      'A DVD-by-mail service pivots to streaming and destroys the entire television industry\'s business model overnight.',
    detail:
      'In 2005, Netflix was a DVD-by-mail service competing with Blockbuster, which had 9,000 stores worldwide. By 2020, Netflix had 200 million subscribers in 190 countries, and Blockbuster had been reduced to a single store in Bend, Oregon. The pivot came in 2007, when Netflix launched its streaming service. Initially offering a modest library of older content, the platform invested heavily in original programming starting with House of Cards in 2013. The model was simple and revolutionary: pay a flat monthly fee and watch whatever you want, whenever you want, with no commercials. Binge-watching became a cultural phenomenon. Netflix\'s recommendation algorithm, fed by viewing data from millions of users, knew what viewers wanted before they did. The streaming wars that followed drew Apple, Disney, Amazon, and HBO into a content spending arms race that exceeded $50 billion annually. The era of appointment television — when 80 million Americans watched the MASH finale on the same night in 1983 — was over. Entertainment had been atomized into billions of individual choices.',
    facts: [
      'Blockbuster passed on the opportunity to buy Netflix for $50 million in 2000; by 2023, Netflix was worth over $150 billion and Blockbuster had one remaining store',
      'Netflix\'s first original series, House of Cards, was greenlit based on data showing that users who liked the British original also liked Kevin Spacey and David Fincher',
      'The word "binge-watching" was added to dictionaries in 2015, and Netflix reported that 61% of its users regularly watched 2-6 episodes of a show in one sitting',
    ],
    source:
      'Keating, G. (2012). Netflixed: The Epic Battle for America\'s Eyeballs. Portfolio.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/0/0c/Netflix_2015_N_logo.svg',
    imageAlt: 'The Netflix logo, representing the streaming revolution that transformed entertainment',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '2010 – 2020 CE',
    title: 'The Renewable Energy Revolution Begins',
    brief:
      'Solar panel costs plummet 89% in a decade, and the economics of energy production are permanently upended.',
    detail:
      'In 2010, solar panels cost roughly $2.00 per watt and provided less than 1% of global electricity. By 2020, prices had plummeted to $0.20 per watt — an 89% decline that defied every mainstream energy forecast. The transformation was driven by manufacturing scale in China, technological improvements in silicon cell efficiency, and government subsidies that created markets large enough to drive costs down the learning curve. Wind power followed a similar trajectory, with offshore wind costs dropping 60% between 2012 and 2020. For the first time, building new renewable capacity became cheaper than running existing fossil fuel plants in much of the world. The International Energy Agency, which had systematically underestimated solar growth for two decades, finally acknowledged in 2020 that solar was the cheapest electricity in history. Battery storage costs fell 97% between 1991 and 2020, making intermittent renewables viable for baseload power. The energy transition was no longer a question of technology or economics — it was a question of political will and the speed at which entrenched interests could be overcome.',
    facts: [
      'Solar panel costs fell 89% between 2010 and 2020 — the fastest cost decline for any energy technology in history',
      'The IEA consistently underestimated solar growth: its 2002 forecast predicted 2020 solar capacity would be 15 GW — actual capacity was over 700 GW, a 46-fold underestimate',
      'Battery costs fell from over $1,100 per kWh in 2010 to $137 per kWh in 2020 — making electric vehicles and grid storage economically viable for the first time',
    ],
    source:
      'Sivaram, V. (2018). Taming the Sun: Innovations to Harness Solar Energy and Power the Planet. MIT Press.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/b/b8/Photovoltaik_Dachanlage_Hannover_-_Schwarze_Heide_-_1_MW.jpg',
    imageAlt: 'Large-scale solar panel installation, representing the renewable energy revolution',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '2014 CE',
    title: 'ISIS Declares a Caliphate and Terrorizes the World',
    brief:
      'A jihadist group seizes territory the size of Great Britain, declares a medieval caliphate, and weaponizes social media for recruitment.',
    detail:
      'In June 2014, fighters from the Islamic State of Iraq and Syria (ISIS) captured Mosul, Iraq\'s second-largest city, sending the Iraqi army — trained and equipped by the United States at a cost of $25 billion — fleeing in disarray. Days later, ISIS leader Abu Bakr al-Baghdadi declared a caliphate from Mosul\'s Great Mosque, claiming religious authority over all Muslims worldwide. At its peak, ISIS controlled territory the size of Great Britain, governing approximately 8 million people with medieval brutality — beheadings, slavery, the destruction of ancient archaeological sites, and the genocide of the Yazidi people. But ISIS was also terrifyingly modern: it recruited fighters through slickly produced social media content, inspiring lone-wolf attacks from Paris to San Bernardino to Nice. An international coalition including the U.S., Russia, Kurdish forces, and the Iraqi military gradually recaptured ISIS territory. By 2019, the caliphate had collapsed and Baghdadi was dead. But the ideology persisted, and the conditions that created ISIS — sectarian governance, economic desperation, and power vacuums — remained unresolved.',
    facts: [
      'ISIS recruited over 40,000 foreign fighters from more than 110 countries, making it the largest transnational jihadist mobilization in modern history',
      'The group systematically destroyed irreplaceable archaeological sites, including parts of Palmyra and the ancient Assyrian city of Nimrud — cultural heritage dating back 3,000 years',
      'The Yazidi genocide by ISIS involved the murder of 5,000 Yazidi men and the enslavement of 7,000 Yazidi women and girls — recognized as genocide by multiple countries and the United Nations',
    ],
    source:
      'Warrick, J. (2015). Black Flags: The Rise of ISIS. Doubleday.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/3/3b/Destroyed_neighborhood_in_Raqqa.png',
    imageAlt: 'Destroyed buildings in Raqqa, Syria, following the battle to liberate the city from ISIS',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '2017 CE',
    title: 'AlphaGo: The Machine That Mastered the Most Complex Game',
    brief:
      'An AI defeats the world champion at Go — a game with more possible positions than atoms in the universe — and does it with moves no human had ever imagined.',
    detail:
      'In May 2017, AlphaGo, created by Google\'s DeepMind, defeated Ke Jie, the world\'s top-ranked Go player, three games to zero. Go, a 2,500-year-old Chinese board game, has more possible positions (10^170) than there are atoms in the observable universe (10^80). Brute-force computation, which had conquered chess, was impossible for Go. AlphaGo used deep neural networks trained on millions of human games, combined with reinforcement learning — playing itself millions of times and discovering strategies humans had never considered. In Game 2 of its earlier match against Korean champion Lee Sedol, AlphaGo played Move 37 — a placement so unusual that commentators initially thought it was a mistake. It turned out to be brilliant. Lee Sedol left the room for 15 minutes to compose himself. A machine had demonstrated something that felt disturbingly like creativity. Later, AlphaGo Zero surpassed AlphaGo after training entirely through self-play, with no human data at all — discovering three thousand years of human Go knowledge in three days and then going beyond it.',
    facts: [
      'AlphaGo\'s "Move 37" in Game 2 against Lee Sedol was estimated to have a 1-in-10,000 probability of being played by a human — yet it proved decisive',
      'AlphaGo Zero, trained with no human data through pure self-play, defeated the original AlphaGo 100 games to zero — it rediscovered and surpassed all human knowledge of Go in three days',
      'After losing, Lee Sedol retired from professional Go, saying, "Even if I become the number one, there is an entity that cannot be defeated" — he was the only human to beat AlphaGo in a competitive game',
    ],
    source:
      'Silver, D., Schrittwieser, J., Simonyan, K., et al. (2017). Mastering the game of Go without human knowledge. Nature, 550(7676), 354-359.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/2/2a/FloorGoban.JPG',
    imageAlt: 'A Go board, the ancient game mastered by DeepMind\'s AlphaGo artificial intelligence',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '2003 – 2011 CE',
    title: 'The Iraq War: Weapons That Weren\'t There',
    brief:
      'The United States invades Iraq to destroy weapons of mass destruction that do not exist — and unleashes chaos that reshapes the Middle East.',
    detail:
      'On March 20, 2003, the United States invaded Iraq based on claims that Saddam Hussein possessed weapons of mass destruction and had links to al-Qaeda. Both claims proved false. The initial invasion was swift — Baghdad fell within three weeks. President Bush declared "Mission Accomplished" on May 1, 2003. The real war was just beginning. The decision to disband the Iraqi army put 400,000 armed, trained men out of work overnight, fueling an insurgency that killed thousands. Sectarian violence between Sunnis and Shias tore the country apart. Abu Ghraib prison abuse photographs horrified the world. By the time the last U.S. combat troops left in 2011, over 4,400 Americans and an estimated 200,000-600,000 Iraqis had been killed. The war cost over $2 trillion. No weapons of mass destruction were ever found. The intelligence failure was later acknowledged by agencies themselves. The Iraq War destroyed American credibility, destabilized the Middle East, and created the conditions from which ISIS would later emerge.',
    facts: [
      'Secretary of State Colin Powell\'s 2003 UN presentation about Iraqi WMDs, which he later called "a blot on my record," was based on intelligence from a source codenamed "Curveball" who was later confirmed to be lying',
      'The decision to disband the Iraqi army under Paul Bremer\'s Order Number 2 put 400,000 armed men on the streets — many joined the insurgency and later ISIS',
      'The Iraq War cost the United States over $2 trillion and resulted in the deaths of over 4,400 American service members and an estimated 200,000+ Iraqi civilians',
    ],
    source:
      'Ricks, T. E. (2006). Fiasco: The American Military Adventure in Iraq. Penguin Press.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/5/5b/Iraq_War_montage.png',
    imageAlt: 'Montage of images from the Iraq War showing military operations and their aftermath',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '2007 – 2009 CE',
    title: 'The Great Recession: Wall Street Breaks the World',
    brief:
      'Banks build a house of cards from subprime mortgages, and when it collapses, it takes the global economy down with it.',
    detail:
      'In September 2008, the investment bank Lehman Brothers filed for the largest bankruptcy in American history — $639 billion in assets, gone. The collapse was the climax of a financial crisis that had been building for years. Banks had created complex financial instruments — mortgage-backed securities and collateralized debt obligations — that spread the risk of bad American mortgages throughout the global financial system. When housing prices stopped rising, the entire edifice collapsed. The contagion was instant: banks stopped lending, credit markets froze, and the global economy plunged into the worst recession since the 1930s. The U.S. government bailed out banks with $700 billion in taxpayer money. The Federal Reserve cut interest rates to zero. Globally, the crisis wiped out $2 trillion in economic growth and cost an estimated 30 million jobs. The political fallout was equally devastating: the perception that banks were bailed out while ordinary people lost their homes fueled populist rage that would reshape politics for the next decade, from Occupy Wall Street to Brexit to the election of Donald Trump.',
    facts: [
      'Lehman Brothers\' $639 billion bankruptcy was the largest in American history — the firm had survived the Civil War, two World Wars, and the Great Depression before being destroyed by subprime mortgages',
      'The financial crisis cost the global economy an estimated $22 trillion in lost economic output and wiped out approximately 30 million jobs worldwide',
      'Not a single senior Wall Street executive went to prison for the crisis — a fact that fueled the Occupy Wall Street movement and widespread public rage at financial institutions',
    ],
    source:
      'Tooze, A. (2018). Crashed: How a Decade of Financial Crises Changed the World. Viking.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/7/75/Lehman_Brothers_Times_Square_by_David_Shankbone.jpg',
    imageAlt: 'The Lehman Brothers headquarters in New York City, whose collapse triggered the 2008 financial crisis',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '2010 CE',
    title: 'The Deepwater Horizon: The Gulf Bleeds Oil',
    brief:
      'An offshore drilling rig explodes, kills eleven workers, and produces the worst environmental disaster in American history.',
    detail:
      'On April 20, 2010, the Deepwater Horizon drilling rig, operated by BP in the Gulf of Mexico, suffered a blowout that killed eleven workers and triggered the largest marine oil spill in history. For 87 days, oil gushed from the wellhead a mile beneath the surface at a rate of roughly 62,000 barrels per day. An estimated 4.9 million barrels of crude oil contaminated the Gulf before the well was finally capped on July 15, 2010. The spill devastated marine ecosystems, killed thousands of birds and marine animals, and crippled the Gulf fishing and tourism industries. The cleanup cost BP over $65 billion in penalties, cleanup costs, and legal settlements — the largest corporate environmental fine in history. Investigations revealed a pattern of cost-cutting and ignored safety warnings. The blowout preventer, the device of last resort designed to seal the well in an emergency, failed catastrophically. The Deepwater Horizon disaster became a symbol of the environmental costs of deep-sea oil extraction and intensified debates about offshore drilling regulation.',
    facts: [
      'The well leaked for 87 consecutive days, releasing an estimated 4.9 million barrels of oil into the Gulf of Mexico — visible from space as a slick covering 57,500 square miles',
      'BP\'s total costs from the disaster exceeded $65 billion — the largest environmental penalty in corporate history',
      'Despite the disaster, the number of deepwater drilling permits in the Gulf of Mexico has returned to pre-spill levels, raising concerns about whether lessons were truly learned',
    ],
    source:
      'National Commission on the BP Deepwater Horizon Oil Spill and Offshore Drilling (2011). Deep Water: The Gulf Oil Disaster and the Future of Offshore Drilling. Government Printing Office.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/8/8b/Deepwater_Horizon_offshore_drilling_unit_on_fire_2010.jpg',
    imageAlt: 'The Deepwater Horizon oil rig on fire in the Gulf of Mexico, April 2010',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '1994 – 2020 CE',
    title: 'Mapping the Ocean Floor: Earth\'s Last Frontier',
    brief:
      'Scientists discover that we know more about the surface of Mars than the bottom of our own oceans — and begin to change that.',
    detail:
      'In the early 2000s, a startling fact became widely known: humans had mapped the surface of Mars in greater detail than the ocean floors of Earth. Less than 5% of the ocean floor had been surveyed with modern sonar technology. The rest — covering over 60% of Earth\'s surface — was essentially unknown. The Nippon Foundation-GEBCO Seabed 2030 project, launched in 2017, set an ambitious goal: to map the entire ocean floor by 2030. Multibeam sonar systems mounted on research vessels, autonomous underwater vehicles, and even commercial ships began filling in the blank spaces on the map. The discoveries were remarkable: underwater mountain ranges longer than the Andes, volcanic hotspots, deep-sea ecosystems thriving in complete darkness around hydrothermal vents, and vast plains of manganese nodules. Ocean mapping also proved essential for climate science, submarine cable routing, tsunami prediction, and understanding ocean currents that regulate global temperature. By 2023, approximately 25% of the ocean floor had been mapped to modern standards — a dramatic improvement, but a reminder of how much of our own planet remains unexplored.',
    facts: [
      'As of 2023, approximately 25% of the ocean floor has been mapped to modern standards — meaning 75% of Earth\'s underwater surface remains less well-known than the surface of Mars',
      'The deepest point on Earth, the Challenger Deep in the Mariana Trench at 36,070 feet, has been visited by fewer humans (22 as of 2024) than have walked on the Moon (12)',
      'Hydrothermal vents discovered on the ocean floor support entire ecosystems based on chemosynthesis rather than sunlight — challenging fundamental assumptions about where life can exist',
    ],
    source:
      'Broad, W. J. (1997). The Universe Below: Discovering the Secrets of the Deep Sea. Simon & Schuster.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/d/d4/Elevation.jpg',
    imageAlt: 'Bathymetric map showing the ocean floor topography and underwater mountain ranges',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '2010 – 2020 CE',
    title: 'Quantum Computing: The Impossible Machine Inches Closer',
    brief:
      'Scientists begin building computers that harness quantum mechanics — machines that could crack every code on Earth or solve problems classical computers never will.',
    detail:
      'In October 2019, Google announced that its 53-qubit quantum processor, Sycamore, had achieved "quantum supremacy" — performing a specific calculation in 200 seconds that would take the world\'s fastest classical supercomputer 10,000 years. IBM disputed the claim, arguing a classical computer could do it in 2.5 days. The debate illustrated both the promise and the hype surrounding quantum computing. Unlike classical computers, which process information as bits (0 or 1), quantum computers use qubits that can exist in superposition — simultaneously 0 and 1 — and can be entangled with each other, enabling certain calculations at speeds that scale exponentially. The potential applications were extraordinary: simulating molecular interactions for drug discovery, optimizing complex logistics, cracking current encryption schemes, and modeling climate systems with unprecedented accuracy. But quantum computers were also extraordinarily fragile, requiring temperatures colder than outer space and isolation from any electromagnetic interference. By 2020, practical quantum computers remained years away, but the race between Google, IBM, Microsoft, and Chinese competitors was intensifying.',
    facts: [
      'Google\'s Sycamore processor performed a calculation in 200 seconds that Google claimed would take a classical supercomputer 10,000 years — IBM disputed this, saying 2.5 days',
      'Quantum computers must operate at temperatures near absolute zero (-273C) — colder than outer space — because any thermal noise destroys the delicate quantum states',
      'A sufficiently powerful quantum computer could break RSA encryption, which secures most internet transactions — spurring a race to develop "quantum-safe" cryptography before it\'s too late',
    ],
    source:
      'Aaronson, S. (2013). Quantum Computing Since Democritus. Cambridge University Press.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/6/6e/Google_Sycamore.jpg',
    imageAlt: 'Google\'s Sycamore quantum processor, the chip that achieved quantum supremacy in 2019',
    imageCredit: 'Wikimedia Commons',
  },
];

// ═══════════════════════════════════════════════════════════════════════════
// ERA 13: PRESENT DAY (2020 – 2026 CE) — NEW EVENTS
// ═══════════════════════════════════════════════════════════════════════════

export const newEventsEra13: HistoricalEvent[] = [
  {
    date: '2021 CE',
    title: 'Commercial Space Tourism: Billionaires Break the Atmosphere',
    brief:
      'Three separate billionaire-funded spaceflights in a single year make space tourism real — and ignite a debate about inequality among the stars.',
    detail:
      'In 2021, space tourism went from science fiction to reality three times over. On July 11, Richard Branson flew to the edge of space aboard Virgin Galactic\'s VSS Unity. Nine days later, Jeff Bezos followed on Blue Origin\'s New Shepard, bringing along 82-year-old aviation pioneer Wally Funk, who had been denied the chance to go to space in the 1960s because she was a woman. In September, SpaceX launched Inspiration4, the first all-civilian orbital mission, sending four private citizens on a three-day orbit of Earth. The flights demonstrated that space was no longer the exclusive domain of government astronauts. But they also crystallized public unease: while billionaires launched themselves into space, the planet below was battling a pandemic, a climate crisis, and deepening inequality. The juxtaposition was hard to ignore. Nevertheless, the flights proved that commercial space infrastructure could work, and companies began booking paying customers for future flights. The democratization of space — or at least its opening to wealthy tourists — had begun.',
    facts: [
      'Wally Funk, who flew with Bezos at age 82, had passed NASA\'s astronaut tests in 1961 but was denied a spaceflight because NASA did not accept women — she waited 60 years for her flight',
      'SpaceX\'s Inspiration4 raised over $200 million for St. Jude Children\'s Research Hospital and sent the first person with a prosthetic limb to space',
      'A seat on Blue Origin\'s first crewed flight was auctioned for $28 million, though the winning bidder deferred their seat due to "scheduling conflicts"',
    ],
    source:
      'Davenport, C. (2018). The Space Barons: Elon Musk, Jeff Bezos, and the Quest to Colonize the Cosmos. PublicAffairs.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/a/a7/Inspiration4_crew_portrait.jpg',
    imageAlt: 'The Inspiration4 crew, the first all-civilian orbital spaceflight in 2021',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '2020 – 2022 CE',
    title: 'The Great Supply Chain Crisis: When Everything Stopped Arriving',
    brief:
      'A pandemic, a stuck ship, and just-in-time manufacturing reveal that the global economy is one disruption away from chaos.',
    detail:
      'In 2020, the COVID-19 pandemic exposed a vulnerability that decades of globalization had hidden: the world\'s supply chains were optimized for efficiency, not resilience. When factories in China shut down, the ripple effects cascaded worldwide. Semiconductor shortages idled automobile factories. Lumber prices tripled. Shipping containers piled up in the wrong ports. Then, in March 2021, the container ship Ever Given — one of the largest in the world — became wedged sideways in the Suez Canal, blocking 12% of global trade for six days. The image of a single stuck ship paralyzing world commerce became a metaphor for systemic fragility. The crisis revealed that "just-in-time" manufacturing, which minimized inventory costs by ordering parts only when needed, had no buffer for disruption. Grocery shelves emptied. Wait times for appliances stretched to months. Inflation surged as demand outstripped supply. Companies began rethinking global supply chains, exploring "nearshoring" and "just-in-case" inventory strategies. The era of assuming that anything could be shipped anywhere cheaply and reliably was over.',
    facts: [
      'The Ever Given, wedged in the Suez Canal for six days in March 2021, blocked an estimated $9.6 billion worth of goods per day — roughly $400 million per hour',
      'The global semiconductor shortage forced automakers to cut production by an estimated 7.7 million vehicles in 2021 — some removed features like heated seats to conserve chip supply',
      'Shipping container costs surged from roughly $1,500 to over $20,000 for a standard 40-foot container between 2020 and 2021 — a 13-fold increase',
    ],
    source:
      'Shih, W. C. (2020). Global supply chains in a post-pandemic world. Harvard Business Review, 98(5), 82-89.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/c/c3/Container_ship_Ever_Given_stuck_in_Suez_Canal%2C_Egypt_-_March_2021.jpg',
    imageAlt: 'The Ever Given container ship blocking the Suez Canal in March 2021',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '2021 – 2023 CE',
    title: 'The Inflation Storm: The Cost of Everything Goes Up',
    brief:
      'After decades of low inflation, prices surge worldwide as pandemic stimulus, supply shocks, and war collide.',
    detail:
      'For three decades, inflation in developed economies had been so low that many economists considered it a solved problem. Then everything changed. The combination of massive pandemic stimulus spending, supply chain disruptions, labor shortages, and Russia\'s invasion of Ukraine — which spiked energy and food prices — created the worst inflationary episode since the 1980s. In the United States, inflation peaked at 9.1% in June 2022, the highest in 40 years. The UK hit 11.1%. Turkey exceeded 85%. The Federal Reserve responded with the most aggressive interest rate hikes in decades, raising rates from near-zero to over 5% in 18 months. Central banks worldwide followed. The medicine worked but was painful: mortgage rates doubled, tech companies laid off hundreds of thousands of workers, and several banks collapsed under the pressure of rising rates. The inflation crisis reshaped political landscapes — incumbent governments lost elections worldwide as voters punished leaders for the cost of groceries. The era of cheap money, which had defined the post-2008 economy, was decisively over.',
    facts: [
      'U.S. inflation peaked at 9.1% in June 2022 — the highest since 1981 — driven by a combination of pandemic stimulus, supply chain disruptions, and the energy shock from Russia\'s war',
      'The Federal Reserve raised interest rates from near-zero to over 5.25% in just 16 months — the fastest tightening cycle in 40 years',
      'The price of eggs in the United States rose over 70% in 2022 due to a bird flu epidemic that killed 43 million poultry — egg prices became a symbol of the inflation crisis',
    ],
    source:
      'Blanchard, O. (2023). Fiscal Policy Under Low Interest Rates. MIT Press.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/3/3e/US_Consumer_Price_Index_Graph.svg',
    imageAlt: 'Graph showing the surge in U.S. consumer prices during the 2021-2023 inflation crisis',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '2023 CE',
    title: 'Chandrayaan-3: India Lands on the Moon\'s South Pole',
    brief:
      'India becomes the fourth country — and the first — to land a spacecraft near the Moon\'s unexplored south pole.',
    detail:
      'On August 23, 2023, India\'s Chandrayaan-3 lander touched down near the Moon\'s south pole, making India the fourth country to achieve a soft lunar landing — after the Soviet Union, the United States, and China. The landing was particularly remarkable because it targeted the lunar south pole, a region no spacecraft had successfully reached before. Russia\'s Luna 25, launched days earlier with the same goal, had crashed into the Moon. The south pole matters because its permanently shadowed craters may contain water ice — a potential resource for future human bases. Chandrayaan-3\'s Pragyan rover deployed and analyzed the lunar soil, confirming the presence of sulfur and other elements. The mission cost approximately $75 million — less than the budget of many Hollywood films and a fraction of what other space agencies spend. India\'s space program, ISRO, demonstrated that cutting-edge space exploration did not require American or European budgets. The success was celebrated across India as a moment of national pride, watched by an estimated 80 million viewers.',
    facts: [
      'Chandrayaan-3 cost approximately $75 million — less than the budget of the movie "Gravity" ($100 million) and a fraction of NASA\'s Artemis program costs',
      'Russia\'s Luna 25, launched just days before Chandrayaan-3 with the same south pole target, crashed into the Moon — making India\'s success even more impressive by comparison',
      'An estimated 80 million Indians watched the Chandrayaan-3 landing live, making it one of the most-watched events in Indian broadcasting history',
    ],
    source:
      'Indian Space Research Organisation (2023). Chandrayaan-3: Mission Overview and Scientific Results. ISRO Technical Report.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/1/12/Chandrayaan-3_Mission_Soft-landing_LIVE_Telecast.webm.jpg',
    imageAlt: 'Celebration at ISRO mission control after the successful Chandrayaan-3 Moon landing',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '2022 CE',
    title: 'Fusion Ignition: The Sun in a Laboratory',
    brief:
      'For the first time in history, a fusion reaction produces more energy than was used to trigger it — proving that artificial stars are possible.',
    detail:
      'On December 5, 2022, scientists at the National Ignition Facility at Lawrence Livermore National Laboratory achieved something physicists had pursued for seventy years: fusion ignition. By firing 192 of the world\'s most powerful lasers at a tiny capsule of deuterium and tritium — isotopes of hydrogen — they triggered a fusion reaction that produced 3.15 megajoules of energy from 2.05 megajoules of laser input. For the first time, a controlled fusion reaction had produced more energy than was used to initiate it. The achievement was a scientific milestone, not an engineering one — the lasers themselves consumed far more energy than they delivered to the target. Commercial fusion power remained decades away. But the experiment proved that the fundamental physics worked: hydrogen atoms could be forced to fuse into helium, releasing enormous energy, just as they do in the Sun. If engineers could make the process efficient and repeatable, fusion would provide virtually limitless, carbon-free energy with minimal radioactive waste. The announcement was hailed as one of the most significant scientific achievements of the 21st century.',
    facts: [
      'The 192 lasers at NIF focused 2.05 megajoules of energy onto a fuel capsule the size of a peppercorn, producing 3.15 megajoules — a net energy gain of roughly 50%',
      'While the reaction produced more energy than the lasers delivered, the lasers themselves consumed approximately 300 megajoules of electricity — highlighting the enormous engineering challenges remaining',
      'The fusion reaction lasted less than 100 trillionths of a second, briefly creating conditions hotter than the center of the Sun — over 100 million degrees Celsius',
    ],
    source:
      'Abu-Shawareb, H., et al. (2024). Achievement of target gain larger than unity in an inertial fusion experiment. Physical Review Letters, 132, 065102.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/e/e8/NIF_Preamplifiers.jpg',
    imageAlt: 'Laser preamplifiers at the National Ignition Facility, where fusion ignition was first achieved',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '2022 – 2024 CE',
    title: 'AI Art: The Machines Learn to Dream',
    brief:
      'AI systems like DALL-E, Midjourney, and Stable Diffusion generate photorealistic images from text descriptions — and artists are furious.',
    detail:
      'In 2022, text-to-image AI systems erupted into public consciousness. DALL-E 2, Midjourney, and Stable Diffusion could generate stunningly detailed images from text prompts — "a cat in a spacesuit painted by Vermeer" produced exactly that in seconds. The technology, based on diffusion models trained on billions of images scraped from the internet, democratized visual creation: anyone could generate professional-quality illustrations, concept art, or photorealistic images without artistic training. The backlash from human artists was immediate and fierce. The AI systems had been trained on their work without consent or compensation. Artists filed lawsuits. Art platforms banned AI-generated submissions. The debate exposed a fundamental tension: was AI art a creative tool that expanded human expression, or was it a sophisticated plagiarism machine that threatened to destroy creative professions? In September 2022, an AI-generated image won first prize at the Colorado State Fair art competition, outraging artists and delighting technologists. The incident crystallized a broader question that would define the decade: when machines can create, what is the value of human creativity?',
    facts: [
      'Jason Allen\'s AI-generated "Theatre D\'opera Spatial" won first prize at the Colorado State Fair in September 2022 — he had used Midjourney and disclosed this, but judges selected it anyway',
      'Stable Diffusion was trained on approximately 5.85 billion image-text pairs scraped from the internet, including millions of copyrighted artworks used without artist consent',
      'By 2024, AI image generators could produce photorealistic images of nonexistent people so convincing that detection tools struggled to distinguish them from real photographs',
    ],
    source:
      'Ramesh, A., Dhariwal, P., Nichol, A., et al. (2022). Hierarchical text-conditional image generation with CLIP latents. arXiv preprint arXiv:2204.06125.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/4/4d/Th%C3%A9%C3%A2tre_D%27op%C3%A9ra_Spatial.png',
    imageAlt: 'Theatre D\'opera Spatial, the AI-generated artwork that won a state fair art competition',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '2023 – 2025 CE',
    title: 'AI Regulation: The World Tries to Govern Intelligence',
    brief:
      'Governments race to regulate artificial intelligence before it becomes too powerful to control — and disagree on virtually everything.',
    detail:
      'As AI capabilities accelerated at a pace that surprised even its creators, governments worldwide scrambled to establish regulatory frameworks. The European Union led with the AI Act, passed in 2024, which created a risk-based classification system — banning certain uses like social scoring while imposing strict requirements on "high-risk" AI systems in healthcare, law enforcement, and critical infrastructure. China took a different approach, requiring algorithm registration and AI-generated content labeling while maintaining state control over AI development. The United States, torn between innovation and safety, relied largely on executive orders and voluntary industry commitments. In October 2023, President Biden signed a sweeping executive order on AI safety, but the lack of comprehensive legislation left significant gaps. Meanwhile, leading AI researchers signed open letters warning of existential risks, while others dismissed such concerns as premature fearmongering. The fundamental challenge was unprecedented: how do you regulate a technology that is advancing faster than legislators can understand it, developed by companies more powerful than many governments?',
    facts: [
      'The EU AI Act, the world\'s most comprehensive AI regulation, classifies AI systems into risk categories and bans certain uses entirely, including real-time biometric surveillance in public spaces',
      'Over 1,000 AI researchers and tech leaders, including Elon Musk and Steve Wozniak, signed an open letter in March 2023 calling for a six-month pause on training AI systems more powerful than GPT-4',
      'China requires companies to register their AI algorithms with the government and label all AI-generated content — a regulatory approach that reflects state control priorities',
    ],
    source:
      'Floridi, L. (2023). The Ethics of Artificial Intelligence: Principles, Challenges, and Opportunities. Oxford University Press.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/0/0d/European_Parliament_Strasbourg_Hemicycle_-_Diliff.jpg',
    imageAlt: 'The European Parliament, which passed the world\'s first comprehensive AI regulation in 2024',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '2023 – 2024 CE',
    title: 'The Deepfake Crisis: Seeing Is No Longer Believing',
    brief:
      'AI-generated fake videos become so convincing that the boundary between real and fabricated collapses — threatening elections, trust, and truth itself.',
    detail:
      'By 2024, AI-generated deepfakes had become so sophisticated that even experts struggled to distinguish them from real footage. Deepfake videos of political leaders making statements they never made circulated on social media. AI-generated voice clones of CEOs were used in fraud schemes worth millions. During election campaigns worldwide, fabricated videos of candidates went viral before fact-checkers could respond. The technology that had started as an academic curiosity and a pornography tool had become a weapon against truth. In January 2024, AI-generated robocalls imitating President Biden\'s voice urged New Hampshire voters to stay home during the primary — a crude early attempt at AI-powered election interference. More sophisticated attacks followed in elections across India, Indonesia, and Europe. The deepfake crisis represented a fundamental challenge to the information ecosystem: for centuries, photographs and videos had served as evidence of reality. When any image could be fabricated in seconds, the very concept of visual evidence was undermined. Paradoxically, deepfakes also provided a perfect defense for the guilty — any incriminating video could now be dismissed as AI-generated.',
    facts: [
      'AI-generated robocalls imitating President Biden\'s voice were used in the January 2024 New Hampshire primary to discourage voter turnout — the operative behind them was fined $6 million',
      'A deepfake audio clip of a school principal making racist comments went viral in 2024, nearly destroying his career before it was identified as AI-generated by a disgruntled employee',
      'Deepfake detection tools achieved accuracy rates of only 65-85% by 2024, and each improvement in detection was quickly countered by improvements in generation technology',
    ],
    source:
      'Chesney, R. & Citron, D. K. (2019). Deep fakes: A looming challenge for privacy, democracy, and national security. California Law Review, 107, 1753-1820.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/3/3d/Deepfake_example.gif',
    imageAlt: 'Example of deepfake technology showing AI-generated facial manipulation',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '2022 – 2024 CE',
    title: 'Artemis: Humanity Returns to the Moon',
    brief:
      'NASA launches its most powerful rocket ever built, sending an uncrewed capsule around the Moon — the first step toward returning astronauts.',
    detail:
      'On November 16, 2022, NASA\'s Space Launch System — the most powerful rocket ever built — thundered off Launch Complex 39B at Kennedy Space Center, sending the uncrewed Orion capsule on a 25-day journey around the Moon and back. The Artemis I mission was the first step in NASA\'s plan to return humans to the lunar surface for the first time since Apollo 17 in 1972. The mission was flawless: Orion flew within 80 miles of the Moon\'s surface, traveled 1.4 million miles, and splashed down in the Pacific to within 2 miles of its target point. The Artemis program was fundamentally different from Apollo: it aimed to establish a sustainable human presence on the Moon, with a lunar space station called Gateway and surface habitats. The program also committed to landing the first woman and first person of color on the Moon. But cost overruns and delays plagued the program — each SLS launch cost over $4 billion, and the crewed Artemis II mission was repeatedly delayed. The tension between inspiration and budget would define the program\'s future.',
    facts: [
      'The SLS rocket generates 8.8 million pounds of thrust at liftoff — 15% more than the Saturn V that sent Apollo astronauts to the Moon',
      'Each SLS launch costs approximately $4.1 billion, compared to roughly $2 billion per launch for SpaceX\'s Starship — sparking fierce debate about the program\'s sustainability',
      'The Artemis program\'s Orion capsule traveled 1.4 million miles during its 25-day mission, the farthest any spacecraft designed to carry humans has ever traveled',
    ],
    source:
      'Smith, M. L., et al. (2023). Artemis I: A mission overview. Space Science Reviews, 219, 10.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/b/ba/Artemis_I_Launch_%28NHQ202211160002%29.jpg',
    imageAlt: 'The Artemis I Space Launch System rocket lifting off from Kennedy Space Center',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '2023 – 2025 CE',
    title: 'Heat Records Shattered: The Hottest Years in Human History',
    brief:
      'Global temperature records fall like dominos, and scientists confirm that 2023 and 2024 are the hottest years in at least 125,000 years.',
    detail:
      'In 2023, the planet shattered temperature records with alarming regularity. July 2023 was the hottest month ever recorded. Global average temperatures exceeded 1.5 degrees Celsius above pre-industrial levels for the first time. Sea surface temperatures hit unprecedented highs. Antarctic sea ice reached record lows. Then 2024 broke 2023\'s records. The Copernicus Climate Change Service confirmed that 2024 was the hottest year on record, with global average temperature exceeding 1.5C above pre-industrial levels for an entire calendar year — a threshold the Paris Agreement had set as an aspirational limit. The consequences were visceral: lethal heat waves killed thousands across Southern Europe and South Asia. Canadian wildfires blanketed New York City in orange smoke. Mediterranean hurricanes (medicanes) struck regions unprepared for them. Ocean temperatures were so high that coral bleaching events affected every major reef system simultaneously. Climate scientists, who had predicted these trends for decades, expressed a mixture of vindication and despair. The question shifted from "Is climate change happening?" to "Can we still prevent catastrophic outcomes?"',
    facts: [
      '2024 was confirmed as the hottest year ever recorded, with global temperatures exceeding 1.5C above pre-industrial levels — the threshold the Paris Agreement aimed to prevent',
      'Canadian wildfires in June 2023 burned over 18 million hectares and sent smoke plumes that turned New York City\'s skies orange, giving the city the worst air quality of any major city on Earth',
      'The 2023-2024 El Nino event, combined with long-term warming trends, caused sea surface temperatures to reach levels not seen in at least 125,000 years according to paleoclimate data',
    ],
    source:
      'Copernicus Climate Change Service (2024). Global Climate Highlights 2024. European Centre for Medium-Range Weather Forecasts.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/7/7e/Global_Temperature_Anomaly.svg',
    imageAlt: 'Graph showing global temperature anomalies rising sharply in recent decades',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '2024 CE',
    title: 'The Year the World Voted: Democracy\'s Biggest Test',
    brief:
      'More than 4 billion people in over 70 countries go to the polls in the largest single year of elections in human history.',
    detail:
      '2024 was dubbed the "Super Election Year" — over 70 countries representing more than half the world\'s population held national elections. The results reshaped the global political landscape. India\'s Narendra Modi won a third term but lost his parliamentary supermajority, forced into coalition politics. The UK\'s Labour Party won a historic landslide, ending 14 years of Conservative rule. Indonesia elected Prabowo Subianto, a former general with a controversial human rights record. Mexico elected Claudia Sheinbaum, its first female president. In the United States, the presidential election dominated global attention. The elections collectively revealed deepening patterns: populist movements gaining strength, incumbents struggling with post-pandemic economic discontent, and AI-generated disinformation emerging as a new threat to democratic processes. The year tested whether democratic institutions could withstand simultaneous pressures from economic inequality, cultural polarization, and technological disruption. Some passed the test; others showed worrying cracks.',
    facts: [
      'Over 4 billion people — more than half the world\'s population — were eligible to vote in 2024 elections, making it the largest election year in human history',
      'Mexico elected Claudia Sheinbaum as its first female president, and she is also the first Jewish person to lead the country',
      'AI-generated campaign content appeared in elections across India, Indonesia, and the United States, marking the first "AI election cycle" in democratic history',
    ],
    source:
      'International IDEA (2024). The Global State of Democracy 2024: Strengthening the Authenticity of Democracy in a Digital Age. International IDEA.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/2/2f/Voting_United_States.jpg',
    imageAlt: 'Voters at a polling station, representing the historic wave of global elections in 2024',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '2023 – 2025 CE',
    title: 'Gene Therapy Comes of Age: Curing the Incurable',
    brief:
      'After decades of broken promises, gene therapies begin curing diseases that were once considered permanently untreatable.',
    detail:
      'In December 2023, the FDA approved Casgevy, the first CRISPR-based gene therapy, for sickle cell disease — a condition that afflicts millions worldwide and had been considered incurable. The therapy worked by editing patients\' own stem cells to produce fetal hemoglobin, bypassing the genetic mutation that causes the disease. But Casgevy was just one of a wave of gene therapy breakthroughs. Luxturna restored sight to people with a rare inherited blindness. Zolgensma treated spinal muscular atrophy in infants with a single injection. Hemgenix, approved in 2022 at $3.5 million per dose, treated hemophilia B. These therapies shared a revolutionary promise: instead of managing chronic diseases with lifelong medication, they aimed to fix the underlying genetic cause in a single treatment. But they also shared a devastating problem — cost. At $2-3 million per treatment, gene therapies were among the most expensive medical interventions ever created, raising urgent questions about access and equity. A cure that only the wealthy or well-insured could afford was a cure that deepened inequality.',
    facts: [
      'Casgevy, the first CRISPR-based therapy, costs approximately $2.2 million per patient — raising profound questions about who can afford to be cured',
      'Hemgenix, approved for hemophilia B in 2022, costs $3.5 million per dose — making it the most expensive single drug treatment in history',
      'Luxturna, which treats inherited retinal dystrophy, costs $850,000 for both eyes — some patients who were legally blind can now see well enough to drive',
    ],
    source:
      'High, K. A. & Roncarolo, M. G. (2019). Gene therapy. New England Journal of Medicine, 381(5), 455-464.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/6/6d/CRISPR-Cas9-biologist.jpg',
    imageAlt: 'A scientist working with CRISPR gene editing technology in a laboratory',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '2024 – 2025 CE',
    title: 'Humanoid Robots Walk Among Us',
    brief:
      'Companies from Boston Dynamics to Tesla unveil robots that walk, talk, and work — and the question of robot labor becomes urgent.',
    detail:
      'By 2024, humanoid robots had evolved from awkward research projects into functional machines that could navigate real-world environments. Boston Dynamics\' Atlas performed parkour and handled objects with dexterity that seemed almost biological. Tesla\'s Optimus (formerly Tesla Bot) demonstrated folding laundry, sorting objects, and walking on uneven terrain. Figure AI\'s Figure 01 robot partnered with BMW to work in automotive factories. Chinese companies like Unitree launched mass-market humanoid robots priced under $100,000. The convergence of advances in AI, computer vision, and actuator technology had made bipedal robots practical for the first time. Amazon began testing humanoid robots in its warehouses. Japanese companies deployed them in elder care facilities. The implications for labor markets were staggering: if robots could perform physical tasks previously reserved for humans, entire categories of employment could be disrupted within a decade. Economists debated whether humanoid robots would create a leisure utopia or a mass unemployment crisis. The robots themselves, of course, had no opinion on the matter.',
    facts: [
      'Tesla\'s Optimus robot could fold laundry, sort objects, and navigate autonomously by 2024 — Elon Musk predicted it would eventually be Tesla\'s most valuable product',
      'Figure AI raised over $675 million in funding in early 2024, with investments from Amazon, Microsoft, and NVIDIA — valuing the humanoid robot startup at $2.6 billion',
      'China\'s Unitree H1 humanoid robot, priced at $90,000, could run at nearly 8 mph, making it one of the fastest and most affordable humanoid robots available',
    ],
    source:
      'Ford, M. (2015). Rise of the Robots: Technology and the Threat of a Jobless Future. Basic Books.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/4/4c/Atlas_from_Boston_Dynamics.jpg',
    imageAlt: 'Boston Dynamics\' Atlas humanoid robot demonstrating advanced mobility and balance',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '2020 – 2025 CE',
    title: 'The Biodiversity Crisis: Earth\'s Sixth Mass Extinction Accelerates',
    brief:
      'Species are disappearing 1,000 times faster than the natural rate, and scientists warn that we are living through Earth\'s sixth mass extinction.',
    detail:
      'While climate change dominated headlines, an equally existential crisis was unfolding: the collapse of global biodiversity. The 2020 Living Planet Report documented an average 69% decline in monitored wildlife populations since 1970. One million plant and animal species faced extinction. Insect populations — the foundation of most terrestrial food webs — had declined by over 75% in some regions. Coral reefs, which support 25% of all marine species, experienced unprecedented back-to-back bleaching events. The Amazon rainforest approached a tipping point beyond which it could convert to savanna, releasing carbon instead of absorbing it. In December 2022, the Kunming-Montreal Global Biodiversity Framework was adopted at COP15, committing nations to protect 30% of Earth\'s land and oceans by 2030 — the "30 by 30" target. But enforcement mechanisms were weak, funding was insufficient, and the drivers of biodiversity loss — habitat destruction, pollution, overexploitation, invasive species, and climate change — showed no signs of abating. Scientists called it the "Sixth Extinction" — and unlike the previous five, this one was caused by a single species.',
    facts: [
      'Monitored wildlife populations have declined by an average of 69% since 1970 — the fastest rate of biodiversity loss in at least 10 million years',
      'The current extinction rate is estimated at 1,000 times the natural background rate — comparable to the asteroid impact that killed the dinosaurs 66 million years ago',
      'Insect populations have declined by over 75% in some studied regions over the past 30 years — a phenomenon called the "insect apocalypse" that threatens pollination and food production',
    ],
    source:
      'Kolbert, E. (2014). The Sixth Extinction: An Unnatural History. Henry Holt and Company.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/a/ab/Coral_reef_at_palmyra.jpg',
    imageAlt: 'A coral reef ecosystem, one of Earth\'s most biodiverse habitats now threatened by climate change',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '2020 – 2025 CE',
    title: 'Antarctic Ice: The Frozen Continent Starts to Crack',
    brief:
      'Antarctica\'s ice sheets are losing mass faster than models predicted, and scientists detect signs that could raise sea levels by meters.',
    detail:
      'Antarctica holds enough ice to raise global sea levels by 58 meters if it all melted. For decades, scientists assumed the massive ice sheets would remain stable for centuries. They were wrong. By the 2020s, satellite measurements revealed that Antarctica was losing ice at an accelerating rate — approximately 150 billion tons per year, up from 40 billion tons per year in the 1990s. The Thwaites Glacier — nicknamed the "Doomsday Glacier" — was of particular concern. This Florida-sized glacier was being undermined by warming ocean water that was melting it from below. If Thwaites collapsed, it could destabilize the entire West Antarctic Ice Sheet, potentially raising sea levels by over 3 meters. Research expeditions discovered that warm water was reaching the glacier\'s grounding line — the critical zone where ice meets bedrock — and that the glacier was retreating faster than any model had predicted. Meanwhile, Antarctic sea ice hit record lows in 2023, dropping to levels not seen in the satellite era. The frozen continent that seemed eternal was sending unmistakable distress signals.',
    facts: [
      'The Thwaites Glacier, nicknamed the "Doomsday Glacier," holds enough ice to raise sea levels by over 60 centimeters on its own — but its collapse could destabilize enough surrounding ice to cause 3+ meters of rise',
      'Antarctica is losing approximately 150 billion tons of ice per year — roughly equivalent to a trillion-gallon swimming pool of water being added to the ocean annually',
      'Antarctic sea ice reached its lowest extent ever recorded in February 2023 — losing an area of ice the size of Argentina compared to the average',
    ],
    source:
      'Rignot, E., et al. (2019). Four decades of Antarctic Ice Sheet mass balance from 1979-2017. Proceedings of the National Academy of Sciences, 116(4), 1095-1103.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/5/5b/Thwaites_Glacier.jpg',
    imageAlt: 'The Thwaites "Doomsday" Glacier in Antarctica, showing massive ice cliffs',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '2024 – 2025 CE',
    title: 'Nuclear Fusion Gets Serious: Billions Pour Into the Promise of Unlimited Energy',
    brief:
      'After the NIF breakthrough, private companies raise billions to make fusion power a commercial reality — but skeptics remain.',
    detail:
      'Following the National Ignition Facility\'s 2022 demonstration of fusion ignition, investment in fusion energy exploded. Over $6 billion in private capital flowed into fusion startups between 2022 and 2025. Commonwealth Fusion Systems, backed by Bill Gates and Google, advanced its compact tokamak design using high-temperature superconducting magnets. TAE Technologies pursued a different approach using particle beam-driven field-reversed configurations. Helion Energy signed a power purchase agreement with Microsoft, promising to deliver fusion electricity by 2028. The UK\'s JET tokamak set new fusion energy records before its retirement. The International Thermonuclear Experimental Reactor (ITER) in France, despite years of delays and cost overruns, continued construction. The optimism was real but tempered: the joke that "fusion is always 30 years away" had been true for seven decades. The engineering challenges remained formidable: containing plasma at 150 million degrees Celsius, developing materials that could withstand neutron bombardment, and achieving energy gain at a scale that was commercially viable. But for the first time, the timeline for commercial fusion felt like it was measured in years, not generations.',
    facts: [
      'Private investment in fusion energy exceeded $6 billion between 2022 and 2025, compared to less than $1 billion in the entire decade prior',
      'Commonwealth Fusion Systems\' high-temperature superconducting magnets achieved a field strength of 20 tesla in 2021 — a breakthrough that could make compact fusion reactors practical',
      'Helion Energy signed a power purchase agreement with Microsoft to provide fusion-generated electricity by 2028 — the first commercial fusion energy contract in history',
    ],
    source:
      'Clery, D. (2013). A Piece of the Sun: The Quest for Fusion Energy. Overlook Press.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/b/b0/ITER_Tokamak_and_Plant_Systems_%282016%29_%2841783636452%29.jpg',
    imageAlt: 'The ITER tokamak fusion reactor under construction in France',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '2023 – 2025 CE',
    title: 'Quantum Computing Breaks New Ground',
    brief:
      'Quantum computers achieve error correction milestones, edging closer to machines that could transform drug discovery, cryptography, and materials science.',
    detail:
      'By 2024, quantum computing had moved beyond the "quantum supremacy" demonstrations into territory that mattered for practical applications: error correction. Quantum computers are inherently noisy — qubits lose their quantum state within microseconds due to environmental interference. The field\'s central challenge was building "logical qubits" from many physical qubits, using error correction to create reliable computation. In 2023, Google demonstrated that its error-corrected logical qubit outperformed its component physical qubits — proving that adding more qubits could reduce errors rather than increase them. IBM unveiled its 1,121-qubit Condor processor and outlined a roadmap to 100,000 qubits by 2033. Microsoft achieved a breakthrough in topological qubits, a fundamentally different architecture that was inherently more stable. Meanwhile, "quantum-safe" cryptography standards were finalized, as governments recognized that future quantum computers could break the encryption protecting financial transactions, military communications, and personal data. The quantum computing race had become a matter of national security.',
    facts: [
      'IBM\'s Condor processor contained 1,121 qubits in 2023, but the number of qubits alone doesn\'t determine capability — error rates and connectivity matter equally',
      'The U.S. National Institute of Standards and Technology (NIST) finalized post-quantum cryptography standards in 2024, anticipating that quantum computers could break current encryption within 10-15 years',
      'China invested over $15 billion in quantum technology research between 2020 and 2025, more than any other country, and launched the world\'s first quantum communication satellite',
    ],
    source:
      'Preskill, J. (2018). Quantum Computing in the NISQ era and beyond. Quantum, 2, 79.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/6/6b/IBM_Q_System_One.jpg',
    imageAlt: 'IBM Q System One quantum computer, a commercially available quantum computing system',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '2025 CE',
    title: 'Mars Mission Planning: The Red Planet Gets Closer',
    brief:
      'NASA, SpaceX, and China all advance concrete plans to send humans to Mars — transforming science fiction into engineering reality.',
    detail:
      'By 2025, sending humans to Mars had progressed from aspiration to active engineering programs. SpaceX\'s Starship, the largest and most powerful rocket ever built, completed multiple orbital test flights and demonstrated in-space refueling capability — a prerequisite for the months-long journey to Mars. NASA\'s Mars mission architecture called for using Starship as a lander, with the first crewed mission targeted for the late 2030s. China announced plans for a crewed Mars mission by 2033, backed by a track record of increasingly ambitious space achievements. The challenges remained staggering: the six-to-nine-month journey each way, cosmic radiation exposure, the psychological toll of extreme isolation, and the need to produce fuel and supplies on Mars using local resources. Perseverance\'s MOXIE experiment had already demonstrated oxygen production from Martian atmospheric CO2. But the most profound challenge was philosophical: should humanity invest hundreds of billions in Mars colonization while Earth faces climate crisis, biodiversity collapse, and persistent poverty? The answer, increasingly, was "both" — though agreement on the balance remained elusive.',
    facts: [
      'SpaceX\'s Starship, at 121 meters tall, is the largest rocket ever built — taller than the Statue of Liberty and capable of carrying 100 metric tons to Mars',
      'The MOXIE experiment on Perseverance successfully extracted oxygen from Mars\'s CO2 atmosphere — producing enough oxygen in testing to sustain an astronaut for about 10 minutes',
      'Radiation exposure during a round trip to Mars would exceed NASA\'s lifetime astronaut limits, making radiation shielding one of the most critical unsolved engineering challenges',
    ],
    source:
      'Zubrin, R. (2021). The Case for Mars: The Plan to Settle the Red Planet and Why We Must (Updated Edition). Free Press.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/0/02/OSIRIS_Mars_true_color.jpg',
    imageAlt: 'Mars as photographed from orbit, showing the planet\'s distinctive red surface features',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '2020 – 2025 CE',
    title: 'Ocean Exploration: Discovering Earth\'s Last Wilderness',
    brief:
      'New deep-sea technology reveals extraordinary ecosystems in the abyss, just as deep-sea mining threatens to destroy them.',
    detail:
      'The 2020s saw an unprecedented surge in ocean exploration driven by advances in autonomous underwater vehicles, deep-sea submersibles, and environmental DNA sampling. The Five Deeps Expedition, completed in 2019, had visited the deepest point in every ocean. By 2023, expeditions were routinely reaching depths of 6,000-11,000 meters, discovering hundreds of new species per year. The discoveries were extraordinary: transparent fish that lived under crushing pressures, bioluminescent creatures that created their own light in permanent darkness, and microbial ecosystems around hydrothermal vents that challenged assumptions about the requirements for life. But the deep sea was also increasingly threatened. The International Seabed Authority was developing regulations for deep-sea mining of polymetallic nodules — fist-sized mineral deposits containing cobalt, manganese, and nickel needed for electric vehicle batteries. Environmental scientists warned that mining the deep sea could destroy ecosystems that had developed over millions of years before they were even studied. The tension between resource extraction and conservation in Earth\'s last unexplored frontier became one of the decade\'s defining environmental debates.',
    facts: [
      'Scientists estimate that over 90% of deep-sea species remain undiscovered — each expedition to the abyss typically discovers dozens of species new to science',
      'Deep-sea polymetallic nodules take millions of years to form and contain minerals critical for battery technology — mining them would destroy ecosystems that have been undisturbed since before humans existed',
      'Environmental DNA sampling can now detect hundreds of species from a single liter of seawater, revolutionizing how scientists survey ocean biodiversity',
    ],
    source:
      'Earle, S. A. (2009). The World Is Blue: How Our Fate and the Ocean\'s Are One. National Geographic.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/5/5e/Champagne_vent_white_smokers.jpg',
    imageAlt: 'Deep-sea hydrothermal vent with mineral-rich fluid creating "white smokers" on the ocean floor',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '2024 – 2025 CE',
    title: 'Social Media Regulation: The Platform Reckoning Begins',
    brief:
      'Governments worldwide begin treating social media platforms as they once treated tobacco and pharmaceuticals — as products that can harm.',
    detail:
      'After years of congressional hearings, public outrage, and mounting evidence of harm to mental health, 2024 marked a turning point for social media regulation. The U.S. Surgeon General called social media a "profound risk to children\'s mental health." Australia passed legislation banning social media for children under 16. The EU\'s Digital Services Act imposed significant content moderation requirements on large platforms, with billions in potential fines. In the U.S., a landmark federal court ruling held that platforms could be held liable for algorithmic amplification of harmful content to minors — distinguishing between hosting speech (protected) and algorithmically targeting it at children (potentially not). Meta, facing a wave of state attorney general lawsuits, redesigned Instagram\'s teen experience. The debate exposed a fundamental tension: social media platforms were private companies exercising editorial judgment through algorithms, but they had become so integral to public life that traditional First Amendment frameworks seemed inadequate. The platforms that had disrupted every industry were finally facing disruption of their own — by regulators who had spent a decade catching up.',
    facts: [
      'Australia banned social media for children under 16 in 2024, the most aggressive age-based social media restriction by any democratic country',
      'A 2023 Surgeon General advisory stated that adolescents spending more than three hours per day on social media faced double the risk of depression and anxiety symptoms',
      'The EU\'s Digital Services Act allows fines of up to 6% of global annual revenue for platforms that fail to address illegal content — potentially billions for companies like Meta and Google',
    ],
    source:
      'Haidt, J. (2024). The Anxious Generation: How the Great Rewiring of Childhood Is Causing an Epidemic of Mental Illness. Penguin Press.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/a/a5/Instagram_icon.png',
    imageAlt: 'The Instagram logo, one of the social media platforms facing increased regulatory scrutiny',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '2021 – 2025 CE',
    title: 'The Metaverse Bet: Virtual Reality\'s Second Chance',
    brief:
      'Meta bets $46 billion that humanity\'s future is virtual — but users aren\'t convinced they want to live in a digital world.',
    detail:
      'In October 2021, Facebook rebranded itself as Meta, signaling a $46 billion bet on the metaverse — a persistent, shared virtual world where people would work, play, and socialize through VR headsets. Mark Zuckerberg\'s vision was ambitious: virtual offices, social spaces, concerts, and commerce in immersive 3D environments. Apple entered the market in 2024 with the Vision Pro, a $3,499 mixed-reality headset that blended virtual objects with the real world. The technology was impressive. The adoption was not. Meta\'s Horizon Worlds struggled to attract users — internal documents revealed that most visitors didn\'t return after the first month. The Vision Pro, while praised for its technology, was too expensive and isolating for mass adoption. The metaverse suffered from a fundamental problem: most people preferred physical reality. VR found genuine traction in specific niches — gaming, architectural visualization, medical training, and therapy for PTSD and phobias — but the vision of billions of people living in a virtual world remained, as of 2025, closer to science fiction than reality.',
    facts: [
      'Meta spent over $46 billion on its Reality Labs metaverse division between 2019 and 2024, making it one of the largest corporate bets in technology history',
      'Apple\'s Vision Pro, launched at $3,499 in 2024, sold an estimated 500,000 units in its first year — impressive for a new product category but far from mass adoption',
      'Meta\'s Horizon Worlds had fewer than 200,000 monthly active users at its peak in 2022, despite Meta having over 3 billion users across its other platforms',
    ],
    source:
      'Ball, M. (2022). The Metaverse: And How It Will Revolutionize Everything. Liveright.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/7/7b/Meta_Platforms_Inc._logo.svg',
    imageAlt: 'The Meta logo, representing Facebook\'s bet on the metaverse and virtual reality',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '2020 – 2025 CE',
    title: 'Renewable Energy Reaches Escape Velocity',
    brief:
      'Solar and wind installations break every record, and for the first time, the clean energy transition looks genuinely irreversible.',
    detail:
      'By 2024, the renewable energy transition had reached a tipping point that even skeptics struggled to deny. Global solar capacity additions exceeded 400 gigawatts in a single year — more than the total installed solar capacity of any country just five years earlier. Wind power crossed 1,000 gigawatts of global installed capacity. Battery storage costs continued their relentless decline, making renewable plus storage cheaper than new natural gas plants in most markets. China was the dominant force, manufacturing 80% of the world\'s solar panels and installing more renewable capacity than the rest of the world combined. The International Energy Agency declared in 2024 that renewables were on track to provide 50% of global electricity by 2030 — up from 30% in 2023. Electric vehicle sales exceeded 17 million units in 2024, capturing 20% of the global car market. The fossil fuel industry, while still enormously profitable, faced an existential trajectory: not collapse, but gradual, irreversible decline. The energy transition was no longer a prediction — it was a fact on the ground, measured in gigawatts installed and carbon not emitted.',
    facts: [
      'Global solar capacity additions exceeded 400 GW in 2024 — more new solar capacity was installed in a single year than the total solar capacity of any country had been in 2019',
      'Electric vehicle sales reached 17 million units in 2024, with China accounting for over 60% of global EV sales — more EVs were sold in China than gas cars in several months',
      'Solar electricity is now the cheapest source of electricity ever produced in human history — cheaper than coal, gas, nuclear, and even historical hydropower in most locations',
    ],
    source:
      'International Energy Agency (2024). World Energy Outlook 2024. IEA Publications.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/3/3e/SolarPowerPlantSerpa.jpg',
    imageAlt: 'Large-scale solar power installation representing the global renewable energy transition',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '2023 – 2025 CE',
    title: 'The Semiconductor Arms Race: Chips as Geopolitical Weapons',
    brief:
      'The U.S. and China wage an escalating technology war over the chips that power everything from smartphones to missile guidance systems.',
    detail:
      'Following the CHIPS Act of 2022, the semiconductor conflict between the United States and China intensified into a full-scale technology cold war. The U.S. imposed increasingly stringent export controls, blocking China\'s access to advanced chip-making equipment, high-end AI chips, and even the talent to design them. The Netherlands and Japan aligned with American restrictions, cutting off China from ASML\'s extreme ultraviolet lithography machines — the only tools capable of fabricating chips below 7 nanometers. China responded with massive investment in domestic semiconductor capabilities, pouring over $150 billion into its chip industry. Huawei stunned the West in 2023 by producing a 7nm chip using older equipment, demonstrating that export controls could be circumvented with enough determination and resources. The chip war expanded beyond manufacturing: the U.S. restricted American citizens from working at Chinese chip companies, and both countries hoarded critical minerals. TSMC, caught between its largest customer (Apple) and its geographic vulnerability (Taiwan), began building factories in Arizona, Japan, and Germany. The semiconductor had become the 21st century\'s most strategically important commodity — a title previously held by oil.',
    facts: [
      'The U.S. CHIPS Act committed $52.7 billion to domestic semiconductor manufacturing, while China invested over $150 billion in its chip industry — the largest industrial subsidies in peacetime history',
      'Huawei\'s Mate 60 Pro smartphone, released in 2023, contained a 7nm chip manufactured by SMIC using older DUV lithography — surprising analysts who thought export controls had blocked this capability',
      'TSMC\'s factories in Taiwan produce over 90% of the world\'s most advanced chips — making the island arguably the most strategically important piece of real estate on Earth',
    ],
    source:
      'Miller, C. (2022). Chip War: The Fight for the World\'s Most Critical Technology. Scribner.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/6/68/TSMC_Fab_12.jpg',
    imageAlt: 'A TSMC semiconductor fabrication facility, the type of advanced factory at the center of the global chip war',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '2020 – 2024 CE',
    title: 'The Pandemic Mental Health Crisis: A Generation Struggles',
    brief:
      'COVID lockdowns, social media, and economic uncertainty converge to create the worst youth mental health crisis in recorded history.',
    detail:
      'Even before COVID-19, teen mental health was deteriorating. The pandemic made it catastrophic. Lockdowns isolated adolescents from peers during the most socially critical years of their development. Screen time surged as schooling moved online. Social media usage intensified, with algorithms serving content that amplified anxiety, depression, and body image disorders. The numbers were alarming: between 2019 and 2023, teen depression rates increased by 30-40% across developed nations. Suicide attempts among teenage girls in the United States increased 51%. Eating disorder hospitalizations doubled. Emergency departments reported being overwhelmed by children in psychiatric crisis. The U.S. Surgeon General declared a youth mental health emergency in 2021. Psychologist Jonathan Haidt\'s research argued that the combination of smartphone-based childhood and overprotective parenting had created an "anxious generation" — the first cohort raised primarily on social media. Schools scrambled to implement mental health programs. Therapist wait lists stretched to months. The crisis revealed that physical health and mental health were inseparable, and that a pandemic\'s psychological toll could outlast the virus itself.',
    facts: [
      'Teen depression rates increased 30-40% across developed nations between 2019 and 2023 — the sharpest deterioration in youth mental health ever recorded',
      'Suicide attempts among teenage girls in the U.S. increased 51% between 2019 and 2021, according to CDC data — and emergency visits for self-harm doubled',
      'The average American teenager spent over 7 hours per day on screens (excluding schoolwork) in 2023 — more time than they spent sleeping',
    ],
    source:
      'Haidt, J. (2024). The Anxious Generation: How the Great Rewiring of Childhood Is Causing an Epidemic of Mental Illness. Penguin Press.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/8/8a/Teenage_girl_looking_at_her_phone.jpg',
    imageAlt: 'A teenager looking at a smartphone, representing the digital generation facing a mental health crisis',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '2022 – 2025 CE',
    title: 'Electric Vehicles Go Mainstream: The End of the Gasoline Era Begins',
    brief:
      'EV sales explode worldwide, and for the first time, the internal combustion engine faces a credible existential threat.',
    detail:
      'The electric vehicle revolution reached an inflection point in the early 2020s. Global EV sales surged from 3 million in 2020 to over 17 million in 2024, crossing the 20% market share threshold that technology analysts consider the tipping point for mass adoption. China dominated the transition: BYD surpassed Tesla as the world\'s largest EV maker, and Chinese manufacturers began exporting affordable electric cars that undercut Western competitors by 30-50%. In Norway, EVs accounted for over 90% of new car sales. The EU banned the sale of new internal combustion engine cars from 2035. Battery technology advanced rapidly: lithium iron phosphate (LFP) batteries reduced costs and eliminated the need for cobalt, while solid-state batteries promised to double energy density. Charging infrastructure expanded exponentially, with fast-charging stations proliferating along highways worldwide. But the transition also created new dependencies — on lithium, rare earth minerals, and Chinese battery manufacturing — raising questions about whether the world was trading one resource vulnerability for another.',
    facts: [
      'BYD, a Chinese company that started as a battery manufacturer, surpassed Tesla in total vehicle sales in 2024, selling over 3 million EVs and plug-in hybrids',
      'Norway reached over 90% EV market share for new car sales in 2024 — the first country to effectively end gasoline car purchases through a combination of incentives and taxes',
      'The average EV battery pack cost fell from $1,200 per kWh in 2010 to under $140 per kWh in 2024 — a decline that made EVs cost-competitive with gasoline cars without subsidies',
    ],
    source:
      'International Energy Agency (2024). Global EV Outlook 2024. IEA Publications.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/1/15/Tesla_Model_3_parked%2C_front_driver_side.jpg',
    imageAlt: 'A Tesla Model 3, one of the best-selling electric vehicles driving the EV revolution',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '2024 – 2025 CE',
    title: 'AI Agents: Software That Acts on Its Own',
    brief:
      'AI systems evolve from answering questions to taking actions — booking flights, writing code, and managing workflows with minimal human oversight.',
    detail:
      'By 2025, AI had crossed a qualitative threshold: from systems that responded to prompts into agents that could autonomously plan and execute multi-step tasks. Anthropic\'s Claude, OpenAI\'s GPT models, and Google\'s Gemini could now browse the web, write and execute code, manage files, conduct research, and chain together dozens of actions to accomplish complex goals. Software engineering was transformed: AI coding assistants evolved from suggesting lines of code to building entire applications from natural-language descriptions. Customer service was automated at scale. Legal document review, financial analysis, and medical record processing were increasingly handled by AI agents that worked 24/7 without fatigue. The implications for employment were profound and contested. Optimists pointed to historical precedent: every major technology had ultimately created more jobs than it destroyed. Pessimists noted that AI\'s capability curve was steeper and broader than any previous technology — it could automate cognitive work, not just physical labor. The truth was that nobody knew, and the uncertainty itself was unsettling. For the first time, white-collar workers faced the same automation anxiety that factory workers had experienced for decades.',
    facts: [
      'By 2025, an estimated 50% of professional software code at major tech companies was being written or substantially assisted by AI coding tools — up from near zero in 2021',
      'AI agents could autonomously complete multi-step research tasks that would take a human analyst hours, including gathering data, synthesizing findings, and producing formatted reports',
      'McKinsey estimated that generative AI could automate 60-70% of current worker activities across the economy — the broadest potential labor disruption since the Industrial Revolution',
    ],
    source:
      'Brynjolfsson, E. & McAfee, A. (2014). The Second Machine Age: Work, Progress, and Prosperity in a Time of Brilliant Technologies. W. W. Norton & Company.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/0/04/ChatGPT_logo.svg',
    imageAlt: 'The ChatGPT logo, representing the AI systems increasingly capable of autonomous action',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '2023 CE',
    title: 'The Wagner Mutiny: Russia\'s War Turns Inward',
    brief:
      'A mercenary army marches on Moscow in the most dramatic challenge to the Kremlin since the Soviet collapse — and then stops.',
    detail:
      'On June 23, 2023, Yevgeny Prigozhin, the head of the Wagner Group private military company, launched an armed rebellion against Russia\'s military leadership. Wagner forces — hardened fighters who had played a key role in Russia\'s Ukraine campaign — seized the military headquarters in Rostov-on-Don and began marching toward Moscow, encountering minimal resistance. For 36 hours, the world watched in astonishment as a mercenary army advanced on the Russian capital. The march was the most serious challenge to Kremlin authority since the 1991 coup attempt. Then, as abruptly as it began, the mutiny ended. Belarusian President Lukashenko brokered a deal: Prigozhin would halt the advance, charges would be dropped, and Wagner fighters would relocate to Belarus. Two months later, Prigozhin died when his private jet fell from the sky over Russia. The Kremlin denied involvement. Nobody believed them. The mutiny exposed fractures in Russia\'s war machine and raised questions about whether Putin\'s grip on power was as absolute as it appeared. For one weekend, the impossible had seemed possible.',
    facts: [
      'Wagner forces advanced to within 200 kilometers of Moscow before halting — the closest an armed force had come to the Russian capital since World War II',
      'Prigozhin\'s plane crashed exactly two months after the mutiny, on August 23, 2023 — all ten people aboard died, in what Western intelligence agencies widely attribute to assassination',
      'The mutiny revealed that Wagner Group had approximately 25,000 fighters in Russia at the time — a private army larger than the militaries of many European countries',
    ],
    source:
      'Galeotti, M. (2022). Putin\'s Wars: From Chechnya to Ukraine. Osprey Publishing.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/4/44/Rostov-on-Don%2C_Wagner_Rebellion%2C_June_24%2C_2023.jpg',
    imageAlt: 'Wagner Group military vehicles in Rostov-on-Don during the June 2023 mutiny against Russian military leadership',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '2020 – 2025 CE',
    title: 'Long COVID: The Pandemic\'s Invisible Aftermath',
    brief:
      'Millions of COVID survivors discover that recovery from the virus is only the beginning — as chronic symptoms reshape their lives.',
    detail:
      'As the acute phase of the COVID-19 pandemic receded, a new crisis emerged: Long COVID. An estimated 65 million people worldwide experienced persistent symptoms months or years after their initial infection — fatigue so crushing that climbing stairs felt impossible, brain fog that destroyed careers, cardiac inflammation, and over 200 other documented symptoms. Long COVID affected people of all ages, including those whose initial infections were mild. The condition was difficult to diagnose, had no reliable treatment, and was poorly understood by many physicians. Patients formed online communities to share experiences and advocate for research funding. The economic impact was staggering: an estimated 4 million Americans were unable to work due to Long COVID by 2024, representing roughly $230 billion in lost earnings annually. The condition forced medicine to confront a broader phenomenon — post-viral syndromes — that had been understudied for decades. Patients with myalgic encephalomyelitis (ME/CFS), who had been dismissed for years, found unexpected allies in Long COVID sufferers who finally understood what chronic post-viral illness felt like.',
    facts: [
      'An estimated 65 million people worldwide experienced Long COVID symptoms persisting more than three months after infection — roughly 10-20% of all COVID cases',
      'Approximately 4 million Americans were unable to work due to Long COVID by 2024, representing an estimated $230 billion in annual lost earnings',
      'Long COVID research has identified over 200 distinct symptoms affecting nearly every organ system — from cardiac inflammation to neurological damage to hair loss',
    ],
    source:
      'Davis, H. E., McCorkell, L., Vogel, J. M., & Topol, E. J. (2023). Long COVID: major findings, mechanisms and recommendations. Nature Reviews Microbiology, 21(3), 133-146.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/b/b1/SARS-CoV-2_without_background.png',
    imageAlt: 'SARS-CoV-2 virus particle, the cause of COVID-19 and Long COVID affecting millions worldwide',
    imageCredit: 'Wikimedia Commons',
  },
  {
    date: '2024 – 2025 CE',
    title: 'The AI Safety Debate: Existential Risk or Overhyped Fear?',
    brief:
      'As AI systems grow more powerful, scientists fiercely disagree about whether humanity faces an existential threat or merely another manageable technology transition.',
    detail:
      'By 2024, the AI safety debate had split the technology world into opposing camps with the ferocity of a religious schism. On one side, researchers like Geoffrey Hinton — who left Google specifically to speak freely — warned that superintelligent AI could pose an existential risk to humanity within decades. The argument was straightforward: if AI systems became more intelligent than humans in all domains, there was no guarantee they would remain aligned with human values. On the other side, critics like Yann LeCun argued that current AI systems were nowhere near general intelligence, that the risks were speculative, and that regulatory overreaction could stifle beneficial innovation and cede technological leadership to authoritarian regimes. The debate was complicated by the difficulty of empirically testing existential risk claims. AI companies faced a tension between racing to deploy increasingly powerful systems and pausing to ensure safety. Several leading labs signed commitments to responsible development, but enforcement mechanisms were weak. The fundamental question — should humanity slow down its most powerful technology or accelerate to capture its benefits? — had no consensus answer. The stakes, everyone agreed, could not be higher.',
    facts: [
      'Geoffrey Hinton, often called the "Godfather of AI," left Google in 2023 specifically so he could warn publicly about existential AI risks without corporate constraints',
      'A 2023 survey of AI researchers found that roughly 50% believed there was at least a 10% chance that advanced AI could lead to human extinction — an extraordinary level of concern from the field\'s own practitioners',
      'The Bletchley Declaration, signed by 28 countries in November 2023, was the first international agreement acknowledging the potential for "catastrophic" risks from frontier AI systems',
    ],
    source:
      'Russell, S. (2019). Human Compatible: Artificial Intelligence and the Problem of Control. Viking.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/1/10/Artificial_intelligence_prompt_completion_by_GPT-3.png',
    imageAlt: 'AI language model text generation, representing the artificial intelligence systems at the center of the safety debate',
    imageCredit: 'Wikimedia Commons',
  },
];
