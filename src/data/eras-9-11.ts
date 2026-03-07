import { Era } from './eras-1-4';

export const erasGroup3: Era[] = [
  // ═══════════════════════════════════════════════════════════════════════════
  // ERA 09: AGE OF REVOLUTIONS (1750 - 1900 CE)
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: 9,
    name: 'Age of Revolutions',
    number: '09',
    color: '#c46b5a',
    accent: '#b04a3a',
    period: '1750 - 1900 CE',
    tagline: 'Liberty, industry, and the world remade in a century',
    narrative:
      'The American and French revolutions ignite a century of political upheaval. The Industrial Revolution transforms human labor, cities, and the environment forever. Abolition movements challenge centuries of enslavement. Darwin rewrites humanity\'s origin story. By 1900, the world is unrecognizable from 1750.',
    stats: [
      { label: 'Revolutions', value: '20+' },
      { label: 'Steam Engines', value: '100K+' },
      { label: 'Population', value: '1.6B' },
    ],
    events: [
      {
        date: '1776 CE',
        title: 'The Shot Heard Round the World',
        brief:
          'Thirteen colonies tell the most powerful empire on Earth to get lost.',
        detail:
          'On July 4, 1776, the Second Continental Congress adopted the Declaration of Independence, a document that would become the most influential political statement in modern history. Thomas Jefferson, just 33 years old, penned words that would echo across centuries: "We hold these truths to be self-evident, that all men are created equal." The irony was staggering -- Jefferson himself enslaved over 600 people in his lifetime. Yet the declaration unleashed an idea more powerful than any army. Within decades, revolutions erupted in France, Haiti, and across Latin America, each citing the American experiment as inspiration. The war itself was a near-run thing; Washington\'s army nearly dissolved multiple times from desertion and starvation. Only French intervention tipped the scales. The British weren\'t just defeated -- a new political species was born.',
        facts: [
          'Only 2 of the 56 signers were actually born in England -- the rest were colonials fighting their own mother country.',
          'The original Declaration contained a passage condemning slavery, which was removed to secure Southern support.',
          'John Adams and Thomas Jefferson both died on July 4, 1826 -- exactly 50 years after the Declaration was adopted.',
        ],
        source:
          'Wood, G. S. (1992). The Radicalism of the American Revolution. Alfred A. Knopf.',
        image: "/images/events/era-09/declaration-of-independence.webp",
        imageAlt: "John Trumbull's painting of the presentation of the Declaration of Independence to Congress",
        imageCredit: "Wikimedia Commons",
      },
      {
        date: '1789 CE',
        title: 'Bastille Falls, Monarchy Crumbles',
        brief:
          'Parisian mobs storm a fortress-prison and accidentally launch modern democracy.',
        detail:
          'On July 14, 1789, a crowd of roughly 1,000 Parisians stormed the Bastille, a medieval fortress-prison that had become a symbol of royal tyranny. They found only seven prisoners inside -- four forgers, two lunatics, and a nobleman jailed at his family\'s request. It hardly mattered. The act of storming the king\'s fortress shattered the mystique of absolute monarchy in Europe\'s most powerful nation. Within weeks, the National Assembly abolished feudalism and issued the Declaration of the Rights of Man and of the Citizen. What followed was a decade of radical transformation: the execution of Louis XVI, the Reign of Terror that devoured its own architects, and ultimately Napoleon\'s rise. The revolution consumed an estimated 40,000 lives during the Terror alone. Yet it embedded concepts of citizenship, secular government, and human rights into the Western political vocabulary permanently.',
        facts: [
          'The Bastille held only 7 prisoners when it was stormed -- it was more symbol than actual site of oppression.',
          'The guillotine was introduced as a "humane" execution method; its inventor, Dr. Joseph-Ignace Guillotin, opposed the death penalty.',
          'Marie Antoinette never said "Let them eat cake" -- the phrase was attributed to an unnamed princess by Rousseau years before Marie arrived in France.',
        ],
        source:
          'Schama, S. (1989). Citizens: A Chronicle of the French Revolution. Alfred A. Knopf.',
      },
      {
        date: '1791 CE',
        title: 'The Revolution They Tried to Erase',
        brief:
          'Enslaved Haitians defeat Napoleon and create the first Black republic in history.',
        detail:
          'In August 1791, enslaved people in the French colony of Saint-Domingue launched the largest and most successful slave revolt in history. Led by Toussaint Louverture, a formerly enslaved man who taught himself to read military strategy, the rebels fought for 13 years against French, Spanish, and British armies. Napoleon sent his brother-in-law with 20,000 troops to re-establish slavery; yellow fever and Haitian resistance destroyed the expedition. On January 1, 1804, Jean-Jacques Dessalines declared independence, renaming the nation Haiti -- the indigenous Taino word for "mountainous land." It was the first nation founded by formerly enslaved people and the second independent country in the Western Hemisphere. France retaliated by demanding 150 million francs in "reparations" to slaveholders, a debt Haiti didn\'t finish paying until 1947, crippling the nation\'s development for over a century.',
        facts: [
          'Haiti was forced to pay France 150 million francs (later reduced to 90 million) for the "loss" of enslaved people -- a debt not fully repaid until 1947.',
          'Toussaint Louverture was captured through treachery and died in a freezing French prison cell in 1803, never seeing Haitian independence.',
          'The Haitian Revolution terrified slaveholding nations so thoroughly that the U.S. didn\'t recognize Haiti until 1862 -- during its own Civil War over slavery.',
        ],
        source:
          'Dubois, L. (2004). Avengers of the New World: The Story of the Haitian Revolution. Harvard University Press.',
      },
      {
        date: '1769 CE',
        title: 'The Engine That Ate the World',
        brief:
          'James Watt perfects the steam engine and accidentally triggers climate change.',
        detail:
          'When James Watt patented his improved steam engine in 1769, he solved an engineering problem: how to pump water out of coal mines more efficiently. He could not have imagined that his invention would reshape every aspect of human civilization. Within decades, steam power escaped the mines. It drove textile mills that turned Manchester from a market town into the world\'s first industrial city. It powered locomotives that compressed geography and steamships that shrank oceans. By 1800, Britain\'s factories were producing more goods than all of continental Europe combined. But the costs were staggering. Child laborers as young as five worked 16-hour shifts. Rivers ran black with industrial waste. London\'s air became so toxic that the term "pea-souper" entered the language. For the first time in human history, economic growth decoupled from agricultural land -- and coupled instead to fossil fuels, setting in motion the carbon emissions that now threaten the planet.',
        facts: [
          'Watt did not invent the steam engine -- Thomas Newcomen built one in 1712, but it wasted 99% of its energy. Watt\'s separate condenser tripled efficiency.',
          'The unit of power "watt" is named after James Watt; he coined the term "horsepower" to help sell his engines to mine owners who used horses.',
          'Britain\'s canal network, built to transport coal, was the largest infrastructure project since the Roman roads -- over 4,000 miles by 1850.',
        ],
        source:
          'Mokyr, J. (2009). The Enlightened Economy: An Economic History of Britain 1700-1850. Yale University Press.',
      },
      {
        date: '1807 CE',
        title: 'Breaking the Chains of Empire',
        brief:
          'Britain bans the slave trade, then spends decades pretending it invented morality.',
        detail:
          'On March 25, 1807, the British Parliament passed the Abolition of the Slave Trade Act, making it illegal to buy or sell enslaved people throughout the British Empire. The campaign behind it was one of history\'s first mass political movements -- 300,000 Britons boycotted slave-grown sugar, and Parliament received petitions bearing hundreds of thousands of signatures. William Wilberforce, the parliamentary champion, had fought for abolition for 20 years. Yet the act only banned the trade, not slavery itself; full emancipation wouldn\'t come until 1833. And when it did, the British government compensated not the enslaved but the enslavers -- paying 20 million pounds (40% of the national budget) to slave owners. The formerly enslaved received nothing. Britain then deployed the Royal Navy to intercept slave ships from other nations, liberating roughly 150,000 people at sea -- a remarkable humanitarian effort shadowed by the empire\'s own complicity.',
        facts: [
          'When Britain abolished slavery in 1833, the government paid 20 million pounds to compensate slave owners -- a debt British taxpayers were still paying off until 2015.',
          'Olaudah Equiano, a formerly enslaved man, wrote an autobiography in 1789 that became a bestseller and galvanized British abolition sentiment.',
          'After abolition, Britain\'s Royal Navy West Africa Squadron intercepted over 1,600 slave ships and freed approximately 150,000 enslaved Africans.',
        ],
        source:
          'Hochschild, A. (2005). Bury the Chains: Prophets and Rebels in the Fight to Free an Empire\'s Slaves. Houghton Mifflin.',
      },
      {
        date: '1859 CE',
        title: 'Darwin Drops a Bomb on Creation',
        brief:
          'A seasick naturalist quietly destroys the idea that humans are special.',
        detail:
          'When Charles Darwin published On the Origin of Species on November 24, 1859, the entire first printing of 1,250 copies sold out on the first day. The book\'s central argument -- that species evolve through natural selection over vast stretches of time -- was not entirely new. Alfred Russel Wallace had independently arrived at the same theory, and the two presented jointly to the Linnean Society in 1858. But Darwin\'s meticulous 20 years of evidence-gathering made the case overwhelming. He had delayed publication for decades, terrified of the implications. His wife Emma was devoutly religious, and Darwin himself wrote that admitting humans descended from animals felt "like confessing a murder." The backlash was ferocious. Bishop Samuel Wilberforce famously asked Thomas Huxley whether he was descended from an ape on his grandmother\'s or grandfather\'s side. But within a generation, evolution was scientific consensus. Darwin had given life a history -- billions of years of branching, adapting, and dying -- that made every creation myth look like a children\'s story.',
        facts: [
          'Darwin waited 20 years to publish his theory, partly out of fear of religious backlash and partly because his wife Emma was deeply devout.',
          'The first edition of On the Origin of Species never once uses the word "evolution" -- Darwin preferred "descent with modification."',
          'Darwin and Wallace agreed to present their theories jointly in 1858, one of the most gentlemanly priority disputes in scientific history.',
        ],
        source:
          'Browne, J. (2002). Charles Darwin: The Power of Place. Alfred A. Knopf.',
        image: "/images/events/era-09/darwin-origin-of-species.webp",
        imageAlt: "Title page of the first edition of Charles Darwin's On the Origin of Species, published 1859",
        imageCredit: "Wikimedia Commons",
      },
      {
        date: '1861 - 1865 CE',
        title: 'America Tears Itself Apart',
        brief:
          'The bloodiest war in American history settles (mostly) whether people can own people.',
        detail:
          'The American Civil War killed approximately 750,000 soldiers -- more Americans than died in every other U.S. war combined until Vietnam. The conflict began when eleven Southern states seceded to preserve slavery, despite later mythology about "states\' rights." Confederate Vice President Alexander Stephens himself declared that the Confederacy\'s "cornerstone" was "the great truth that the negro is not equal to the white man." The war introduced industrial-scale killing: rifled muskets, trench warfare, ironclad warships, and the Gatling gun all debuted. Sherman\'s March to the Sea pioneered total war against civilian infrastructure. When it ended, four million enslaved people were freed, and the 13th Amendment abolished slavery constitutionally. But Reconstruction\'s promise of Black citizenship was dismantled within a decade by white supremacist terrorism and political compromise. The war ended slavery but left its ideology intact, embedding racial injustice into American institutions for another century and beyond.',
        facts: [
          'Recent scholarship estimates 750,000 soldiers died -- 20% higher than the traditional figure of 620,000 -- making it far deadlier than previously thought.',
          'Two-thirds of Civil War deaths were from disease, not combat; dysentery and typhoid killed more soldiers than bullets.',
          'The Confederacy offered freedom to enslaved men who would fight for the South in March 1865 -- just weeks before surrender -- revealing the absurdity of fighting to preserve slavery.',
        ],
        source:
          'McPherson, J. M. (1988). Battle Cry of Freedom: The Civil War Era. Oxford University Press.',
      },
      {
        date: '1868 CE',
        title: 'Japan Reinvents Itself Overnight',
        brief:
          'A feudal island nation transforms into an industrial power in one generation.',
        detail:
          'In 1853, American Commodore Matthew Perry sailed four warships into Tokyo Bay and forced Japan to open its ports to Western trade. The humiliation triggered a political earthquake. Fifteen years later, young samurai from rival domains overthrew the 265-year-old Tokugawa shogunate and "restored" the Emperor Meiji to power. What followed was the most rapid modernization in history. Japan abolished the samurai class, adopted a Western-style constitution, built a railroad network, created a modern army and navy, and established universal education -- all within 30 years. By 1905, Japan stunned the world by defeating Russia in war, the first Asian nation to defeat a European power in modern times. The Meiji leaders accomplished this by sending delegations to study every major Western nation and cherry-picking the best systems: British navy, German army, French legal code, American education. They proved that modernization and Westernization were not the same thing.',
        facts: [
          'The Iwakura Mission (1871-1873) sent 48 government leaders on a 22-month world tour to study Western institutions -- half the new government left the country at once.',
          'Japan went from having no railroads to operating 4,500 miles of track in just 30 years after the Meiji Restoration.',
          'The samurai class, roughly 7% of the population, was formally abolished and given government bonds as compensation -- many went bankrupt.',
        ],
        source:
          'Jansen, M. B. (2000). The Making of Modern Japan. Harvard University Press.',
      },
      {
        date: '1879 CE',
        title: 'Let There Be (Electric) Light',
        brief:
          'Thomas Edison flips the switch on the modern world -- and the 24-hour economy.',
        detail:
          'On October 21, 1879, Thomas Edison\'s laboratory in Menlo Park produced a carbonized bamboo filament that burned for over 1,200 hours -- the first commercially practical incandescent light bulb. But Edison\'s genius wasn\'t really the bulb; it was the system. He designed the entire electrical infrastructure: generators, wiring, switches, meters, and even the financial model for selling electricity. In September 1882, he switched on the Pearl Street Station in lower Manhattan, illuminating 85 customers and 400 lamps. Within a decade, electric light had transformed cities. Streets became safer. Factories could run 24-hour shifts. Entertainment shifted to evenings. The "War of Currents" pitted Edison\'s direct current against Nikola Tesla and George Westinghouse\'s alternating current. AC won -- it could travel farther -- but Edison\'s brand endured. The light bulb did something no previous invention had: it severed the ancient link between human activity and sunlight, fundamentally rewriting the rhythms of civilization.',
        facts: [
          'Edison did not invent the light bulb -- at least 22 inventors had created incandescent lamps before him. His breakthrough was making one that lasted and building the system to power it.',
          'To discredit Tesla\'s alternating current, Edison publicly electrocuted dogs, horses, and an elephant named Topsy -- a campaign of animal cruelty dressed up as science.',
          'Edison\'s Pearl Street Station served just one square mile of Manhattan but consumed six 27-ton generators, known as "Jumbos" after the famous circus elephant.',
        ],
        source:
          'Jonnes, J. (2003). Empires of Light: Edison, Tesla, Westinghouse, and the Race to Electrify the World. Random House.',
      },
      {
        date: '1876 - 1895 CE',
        title: 'Voices Across the Void',
        brief:
          'The telephone and radio annihilate distance, and humanity never shuts up again.',
        detail:
          'On March 10, 1876, Alexander Graham Bell spoke the first words ever transmitted by telephone: "Mr. Watson, come here -- I want to see you." It was a mundane sentence that launched a communication revolution. Within four years, there were 50,000 telephones in the United States. By 1900, there were 600,000. But Bell was just the beginning. In 1895, Guglielmo Marconi transmitted radio signals over a distance of one mile in Bologna, Italy. By 1901, he sent a signal across the Atlantic Ocean -- proving that electromagnetic waves could bend around the Earth\'s curvature, which physicists had said was impossible. These inventions didn\'t just speed up communication; they changed its nature. For the first time, people could have real-time conversations without being in the same room, the same building, or even the same continent. The telephone privatized communication; the radio democratized it. Together, they shrank the world in ways the telegraph had only hinted at.',
        facts: [
          'Elisha Gray filed a patent for a telephone design on the same day as Bell -- February 14, 1876 -- arriving at the patent office just hours later.',
          'Bell considered the telephone an intrusion on privacy and refused to have one in his study.',
          'Marconi\'s 1901 transatlantic transmission may have been a fluke -- scientists later showed his signal should have been too weak, and ionospheric conditions that day were unusually favorable.',
        ],
        source:
          'Standage, T. (1998). The Victorian Internet: The Remarkable Story of the Telegraph and the Nineteenth Century\'s On-line Pioneers. Walker & Company.',
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // ERA 10: WORLD WARS (1900 - 1950 CE)
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: 10,
    name: 'World Wars',
    number: '10',
    color: '#7d8b6b',
    accent: '#5d7040',
    period: '1900 - 1950 CE',
    tagline: 'Fifty years that nearly destroyed civilization',
    narrative:
      'Two world wars kill over 100 million people and reshape every border on Earth. The atomic bomb introduces the possibility of human extinction. Women win the right to vote. The Holocaust reveals the depths of human cruelty. Out of the ashes, the United Nations promises "never again."',
    stats: [
      { label: 'Lives Lost', value: '100M+' },
      { label: 'Nations Formed', value: '40+' },
      { label: 'Nuclear Weapons', value: '2 used' },
    ],
    events: [
      {
        date: '1903 CE',
        title: 'Twelve Seconds That Changed Everything',
        brief:
          'Two bicycle mechanics from Ohio do what every engineer said was impossible.',
        detail:
          'At 10:35 a.m. on December 17, 1903, Orville Wright lay prone on the lower wing of a flimsy wooden biplane at Kill Devil Hills, North Carolina, and flew for 12 seconds, covering 120 feet. The flight was shorter than the wingspan of a modern Boeing 747. Wilbur and Orville Wright had no college degrees, no government funding, and no engineering credentials. They owned a bicycle shop. What they had was an obsessive, methodical approach to aerodynamics. They built their own wind tunnel, tested over 200 wing shapes, and solved the critical problem of controlled flight through "wing warping" -- twisting the wings to steer. The Smithsonian Institution had backed Samuel Langley\'s competing project with $50,000 in government funds; Langley\'s aircraft plunged into the Potomac River nine days before the Wright\'s success. Total cost of the Wright Flyer: under $1,000. Within 66 years of that 12-second flight, humans would walk on the Moon.',
        facts: [
          'The Wright Brothers\' total development cost was under $1,000, while their government-funded competitor Samuel Langley spent $50,000 and failed.',
          'Only five people witnessed the first flight -- local lifesaving station crew who had been invited but mostly came out of pity.',
          'The Wright Flyer was damaged beyond repair by a gust of wind after its fourth flight that same day and never flew again.',
        ],
        source:
          'McCullough, D. (2015). The Wright Brothers. Simon & Schuster.',
        image: "/images/events/era-10/wright-brothers-first-flight.webp",
        imageAlt: "The Wright Flyer lifting off at Kill Devil Hills with Orville piloting and Wilbur running alongside",
        imageCredit: "Wikimedia Commons",
        animation: "flight",
      },
      {
        date: '1914 CE',
        title: 'The War to End All Wars (It Didn\'t)',
        brief:
          'A teenager\'s bullet in Sarajevo triggers the death of 20 million people.',
        detail:
          'On June 28, 1914, nineteen-year-old Gavrilo Princip assassinated Archduke Franz Ferdinand of Austria-Hungary in Sarajevo. The archduke\'s driver had taken a wrong turn. Princip happened to be standing outside a sandwich shop on the new route. This absurd chain of coincidence triggered a cascade of alliances that dragged 30 nations into the most destructive war the world had ever seen. The "Great War" introduced machine guns, poison gas, tanks, aerial bombing, and submarine warfare. Trench lines stretched 440 miles from the English Channel to Switzerland, and soldiers lived in mud alongside rats and corpses for years. The Battle of the Somme alone killed over one million men in five months for six miles of territorial gain. When it ended on November 11, 1918, roughly 20 million people were dead and four empires -- Ottoman, Austro-Hungarian, Russian, and German -- had collapsed. The peace settlement at Versailles, designed to prevent future wars, instead created the conditions for an even worse one.',
        facts: [
          'Princip only got his shot because the archduke\'s driver took a wrong turn and stalled the car directly in front of the cafe where Princip was standing.',
          'British soldiers in the trenches consumed up to 6 million sandbags per month; the army employed entire battalions just to fill them.',
          'On Christmas Day 1914, British and German soldiers emerged from trenches to play football, exchange gifts, and bury their dead together -- then resumed killing the next day.',
        ],
        source:
          'Clark, C. (2012). The Sleepwalkers: How Europe Went to War in 1914. Harper.',
        connections: [
          { targetEraId: 10, targetEventIndex: 6, label: "Unresolved tensions erupted again" },
        ],
      },
      {
        date: '1917 CE',
        title: 'The Revolution That Shook the World',
        brief:
          'Marxist revolutionaries seize Russia and create a superpower from the wreckage.',
        detail:
          'In October 1917, Vladimir Lenin and the Bolsheviks seized power in Petrograd with surprising ease -- the "storming" of the Winter Palace involved more bluffing than bloodshed. But what followed was anything but easy. Russia descended into a brutal civil war that killed an estimated 7-12 million people, far more than the world war that preceded it. Lenin\'s Bolsheviks fought White Russian loyalists, foreign interventionists, anarchists, and separatist movements simultaneously. They won through ruthless organization and a willingness to use terror as state policy. By 1922, the Union of Soviet Socialist Republics controlled one-sixth of the Earth\'s land surface. The revolution\'s impact was global: it terrified Western capitalists, inspired colonial liberation movements, and created an ideological rivalry that would define the entire 20th century. Every Cold War crisis, every proxy war, every arms race traces back to ten days in Petrograd when a small band of radicals proved that the impossible was possible.',
        facts: [
          'The Bolsheviks had only about 10,000 active members in February 1917 -- they grew to 200,000 by October through promising "Peace, Land, and Bread."',
          'The famous "storming" of the Winter Palace was largely mythologized -- Eisenstein\'s 1928 film recreation caused more casualties (through accidents) than the actual event.',
          'The Russian Civil War\'s death toll of 7-12 million exceeded Russia\'s WWI casualties, mostly from famine and disease rather than combat.',
        ],
        source:
          'Figes, O. (1996). A People\'s Tragedy: The Russian Revolution 1891-1924. Viking.',
      },
      {
        date: '1893 - 1920 CE',
        title: 'Half the World Demands a Voice',
        brief:
          'Women fight for decades to win the right that men assumed was theirs alone.',
        detail:
          'New Zealand became the first self-governing nation to grant women the right to vote in 1893, after years of organizing by suffragist Kate Sheppard. But most of the world\'s women would wait decades longer. In Britain, the suffragette movement escalated from petitions to property destruction to hunger strikes. Emily Davison threw herself in front of the king\'s horse at the 1913 Epsom Derby and died of her injuries. During World War I, women flooded into factories, offices, and hospitals, performing every job men had insisted they couldn\'t do. Britain granted women over 30 the right to vote in 1918; equal suffrage came in 1928. In the United States, the 19th Amendment was ratified on August 18, 1920, after activist Alice Paul organized pickets outside the White House for 18 months. Women who picketed were arrested, beaten, and force-fed in prison. The amendment passed the Tennessee legislature by a single vote -- a young legislator changed his mind after receiving a letter from his mother.',
        facts: [
          'The 19th Amendment passed Tennessee\'s legislature by one vote -- 24-year-old Harry Burn changed his vote after his mother wrote: "Be a good boy and vote for ratification."',
          'British suffragette hunger strikers were force-fed through nasal tubes, a process so brutal that the government passed the "Cat and Mouse Act" to release and re-arrest them instead.',
          'New Zealand granted women suffrage in 1893, but Saudi Arabia did not allow women to vote until 2015 -- a gap of 122 years.',
        ],
        source:
          'Dubois, E. C. (1998). Woman Suffrage and Women\'s Rights. New York University Press.',
      },
      {
        date: '1929 CE',
        title: 'The Bottom Falls Out',
        brief:
          'Wall Street crashes, breadlines stretch for miles, and capitalism nearly dies.',
        detail:
          'On October 29, 1929 -- "Black Tuesday" -- the New York Stock Exchange lost $14 billion in a single day (roughly $220 billion in today\'s dollars). The crash wiped out millions of investors and triggered a cascading collapse of banks, businesses, and international trade. By 1933, U.S. unemployment reached 25%. Industrial production fell by nearly half. Global trade collapsed by 65%. The human cost was devastating: families lost homes, children went hungry, and suicide rates spiked. In the Dust Bowl of the American Midwest, drought and poor farming practices turned millions of acres into wasteland, displacing 2.5 million people. President Franklin Roosevelt\'s New Deal programs -- Social Security, unemployment insurance, banking regulations -- fundamentally redefined the relationship between government and citizens. But the Depression\'s most dangerous legacy was political: economic desperation fueled the rise of fascism in Germany, Italy, and Japan, setting the stage for an even greater catastrophe.',
        facts: [
          'At the Depression\'s worst, 11,000 of America\'s 25,000 banks had failed, and people who had savings accounts simply lost everything.',
          'The Dust Bowl displaced 2.5 million people from the Plains states -- the largest migration in American history, mostly to California.',
          'Germany\'s unemployment rate hit 30% in 1932, directly enabling Hitler\'s rise; the Nazi party went from 2.6% of the vote in 1928 to 37% in 1932.',
        ],
        source:
          'Galbraith, J. K. (1954). The Great Crash 1929. Houghton Mifflin.',
      },
      {
        date: '1933 - 1939 CE',
        title: 'The Monsters Take Power',
        brief:
          'Fascism rises in the ruins of democracy, and the world watches it happen.',
        detail:
          'Adolf Hitler became Chancellor of Germany on January 30, 1933, appointed through legal means by a democratic government. Within 18 months, he had dismantled the Weimar Republic, banned all other political parties, established concentration camps, and begun persecuting Jews. The speed was breathtaking. Mussolini had already held power in Italy since 1922, and militarists controlled Japan. The Western democracies responded with appeasement -- a strategy born of World War I exhaustion and the desperate hope that dictators could be satisfied. British Prime Minister Neville Chamberlain returned from Munich in 1938 waving a piece of paper and declaring "peace for our time." Hitler invaded Czechoslovakia six months later. The lesson of the 1930s remains one of history\'s most painful: democratic institutions can be destroyed from within by leaders who exploit economic despair, racial hatred, and nationalist mythology. Every dictator rose to power with popular support.',
        facts: [
          'Hitler never won a majority in a free election -- his best result was 37% in July 1932. He was appointed chancellor through backroom political deals.',
          'The Nazi book burnings of May 1933 destroyed over 25,000 volumes, including works by Einstein, Freud, Hemingway, and Helen Keller, who responded: "You can burn my books, but you cannot burn ideas."',
          'Mussolini\'s fascist government made the trains run on time largely through propaganda -- Italian railways actually remained unreliable throughout his rule.',
        ],
        source:
          'Evans, R. J. (2003). The Coming of the Third Reich. The Penguin Press.',
      },
      {
        date: '1939 CE',
        title: 'The World Catches Fire',
        brief:
          'The deadliest conflict in human history begins with tanks rolling into Poland.',
        detail:
          'At 4:45 a.m. on September 1, 1939, the German battleship Schleswig-Holstein opened fire on a Polish military depot at Westerplatte, beginning the Second World War. Over the next six years, the conflict would engulf every inhabited continent and kill between 70 and 85 million people -- roughly 3% of the world\'s population. The scale defies comprehension. The Eastern Front alone saw more casualties than every other theater combined. The Soviet Union lost 27 million citizens. China lost 15-20 million. The war was fought not just with armies but with entire economies: American factories produced 300,000 aircraft and 86,000 tanks. Women entered the workforce in unprecedented numbers. Technology advanced at wartime speed: radar, jet engines, rockets, penicillin, and nuclear fission all emerged from the conflict. Entire cities were reduced to rubble -- Warsaw, Dresden, Tokyo, Manila. When it ended in 1945, the European colonial empires were fatally weakened, and two new superpowers -- the United States and Soviet Union -- faced each other across the wreckage.',
        facts: [
          'The Soviet Union suffered 27 million dead -- more than every other Allied nation combined, yet this sacrifice is often underrepresented in Western histories.',
          'American factories produced so much war material that by 1944, the U.S. was manufacturing more weapons than Germany, Japan, and Italy combined.',
          'Poland lost approximately 17% of its entire pre-war population -- the highest percentage loss of any nation in the conflict.',
        ],
        source:
          'Hastings, M. (2011). Inferno: The World at War, 1939-1945. Alfred A. Knopf.',
      },
      {
        date: '1941 - 1945 CE',
        title: 'The Abyss: Industrial Murder',
        brief:
          'The Holocaust systematically murders six million Jews and reveals the capacity for organized evil.',
        detail:
          'The Holocaust was not a chaotic pogrom but a meticulously organized industrial operation. Nazi Germany built a network of over 44,000 camps and ghettos to imprison, exploit, and murder millions. Six million Jews -- two-thirds of Europe\'s Jewish population -- were killed, along with Roma, disabled people, political prisoners, and others deemed "undesirable." Auschwitz-Birkenau, the largest death camp, could gas and cremate 6,000 people per day. The perpetrators were not monsters from another species; they were bureaucrats, engineers, doctors, and ordinary soldiers who participated in genocide through a combination of ideology, obedience, and moral disengagement. Trains ran on schedule to deliver victims. IBM machines tabulated the dead. Companies bid for contracts to build crematoria. The Holocaust shattered the Enlightenment faith that education and civilization would inevitably produce moral progress. It proved that modernity\'s tools -- bureaucracy, technology, industrial efficiency -- could be turned toward absolute evil.',
        facts: [
          'IBM\'s German subsidiary provided the punch card technology used to organize deportation logistics -- mechanized census systems helped identify Jewish populations across Europe.',
          'At Auschwitz-Birkenau alone, approximately 1.1 million people were murdered, 90% of them Jewish, in a facility designed with industrial efficiency.',
          'Roughly 1.5 million of the six million Jewish victims were children under the age of 15.',
        ],
        source:
          'Hilberg, R. (2003). The Destruction of the European Jews (Third Edition). Yale University Press.',
      },
      {
        date: '1945 CE',
        title: 'The Sun Rises Twice',
        brief:
          'Two atomic bombs end World War II and open a terrifying new chapter for humanity.',
        detail:
          'At 8:15 a.m. on August 6, 1945, the B-29 bomber Enola Gay dropped "Little Boy" on Hiroshima, Japan. The bomb detonated 1,900 feet above the city with a force equivalent to 15,000 tons of TNT. Roughly 80,000 people died instantly; by the end of the year, radiation sickness and injuries brought the death toll to an estimated 140,000. Three days later, "Fat Man" killed approximately 70,000 in Nagasaki. Japan surrendered on August 15. The Manhattan Project that produced these weapons had employed 125,000 people and cost $2 billion (roughly $30 billion today). Most workers had no idea what they were building. J. Robert Oppenheimer, the project\'s scientific director, recalled a line from Hindu scripture: "Now I am become Death, the destroyer of worlds." The bombings remain the only wartime use of nuclear weapons. They inaugurated the atomic age -- a world where human extinction became not just possible but a policy option, held in check only by the terrifying logic of mutually assured destruction.',
        facts: [
          'The Hiroshima bomb\'s uranium was so inefficient that only 1.7% of its fissile material actually detonated -- a more efficient design would have been far more devastating.',
          'Tsutomu Yamaguchi survived both bombings -- he was in Hiroshima on business August 6, returned home to Nagasaki, and survived the second bomb three days later.',
          'Nagasaki was not the primary target on August 9 -- the city of Kokura was, but cloud cover forced the crew to divert to their secondary target.',
        ],
        source:
          'Rhodes, R. (1986). The Making of the Atomic Bomb. Simon & Schuster.',
        image: "/images/events/era-10/atomic-bomb-mushroom-cloud.webp",
        imageAlt: "Mushroom cloud rising over Hiroshima after the detonation of the atomic bomb on August 6, 1945",
        imageCredit: "Wikimedia Commons",
        animation: "atom",
      },
      {
        date: '1945 CE',
        title: 'Never Again (The Promise)',
        brief:
          'Fifty-one nations found the United Nations, betting that diplomacy can prevent World War III.',
        detail:
          'On June 26, 1945, delegates from 51 nations gathered in San Francisco to sign the United Nations Charter, establishing an organization dedicated to preventing another world war. The idea was born from failure -- the League of Nations, founded after World War I with the same goal, had collapsed spectacularly in the 1930s. President Franklin Roosevelt, who coined the name "United Nations," died two weeks before the San Francisco conference opened. The Charter\'s preamble, written largely by South African statesman Jan Smuts, begins: "We the peoples of the United Nations, determined to save succeeding generations from the scourge of war." The Security Council gave veto power to five permanent members -- the U.S., U.K., France, China, and the Soviet Union -- a pragmatic compromise that has paralyzed the body on countless occasions since. The Universal Declaration of Human Rights, adopted in 1948, articulated rights that no nation fully honors. Yet the UN has helped prevent great-power war for eight decades, facilitated decolonization, and created frameworks for international cooperation that, despite their flaws, remain irreplaceable.',
        facts: [
          'The UN Charter was signed by 51 nations in 1945; today the organization has 193 member states -- nearly four times the original membership.',
          'Eleanor Roosevelt chaired the committee that drafted the Universal Declaration of Human Rights (1948), calling it "the international Magna Carta of all mankind."',
          'The five permanent Security Council members have used their veto over 300 times since 1945, with Russia/USSR casting the most vetoes.',
        ],
        source:
          'Mazower, M. (2012). Governing the World: The History of an Idea, 1815 to the Present. The Penguin Press.',
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // ERA 11: COLD WAR & SPACE AGE (1950 - 1990 CE)
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: 11,
    name: 'Cold War & Space Age',
    number: '11',
    color: '#6ba3b8',
    accent: '#4a8898',
    period: '1950 - 1990 CE',
    tagline: 'Two superpowers, one small step, and the fight for civil rights',
    narrative:
      'The world splits into two ideological camps armed with enough nuclear weapons to destroy civilization several times over. Yet this era also sends humans to the Moon, launches the civil rights movement, sparks decolonization across Africa and Asia, and plants the seeds of the digital revolution.',
    stats: [
      { label: 'Nuclear Warheads', value: '70,000' },
      { label: 'Moon Landings', value: '6' },
      { label: 'Nations Decolonized', value: '80+' },
    ],
    events: [
      {
        date: '1950 - 1953 CE',
        title: 'The Forgotten War',
        brief:
          'Korea splits in half, and the Cold War turns scorching hot for the first time.',
        detail:
          'On June 25, 1950, North Korean forces crossed the 38th parallel and invaded South Korea, beginning a war that would kill nearly 3 million people -- most of them civilians. The conflict was the Cold War\'s first major proxy battle: the United States led a UN coalition supporting the South, while China sent over 300,000 troops to support the North, and the Soviet Union provided weapons and pilots. General Douglas MacArthur\'s brilliant amphibious landing at Inchon reversed the war\'s early course, but his push toward the Chinese border provoked massive Chinese intervention. The fighting stalemated near the original border and ground on for two more years of trench warfare and negotiation. When the armistice was signed on July 27, 1953, the border was virtually unchanged. No peace treaty was ever signed. Korea remains divided today, with the DMZ standing as the Cold War\'s most enduring scar. The war devastated the peninsula: North Korea lost roughly 12-15% of its entire population.',
        facts: [
          'North Korea lost an estimated 12-15% of its total population -- a higher percentage than any country suffered in World War II.',
          'The Korean War has no peace treaty; technically, North and South Korea are still at war under a 1953 armistice agreement.',
          'President Truman fired General MacArthur for publicly advocating nuclear strikes against China -- one of the most dramatic civil-military confrontations in American history.',
        ],
        source:
          'Cumings, B. (2010). The Korean War: A History. Modern Library.',
      },
      {
        date: '1953 CE',
        title: 'Cracking the Code of Life',
        brief:
          'Two scientists walk into a pub and announce they\'ve found the secret of life. They\'re not exaggerating.',
        detail:
          'On February 28, 1953, Francis Crick walked into the Eagle pub in Cambridge and announced that he and James Watson had discovered "the secret of life." Their paper, published in Nature on April 25, described DNA\'s double helix structure in just 900 words -- one of the most consequential scientific papers ever written. But the discovery rested on crucial, often uncredited, work. Rosalind Franklin\'s X-ray crystallography images, particularly "Photo 51," provided the essential evidence for the helical structure. Watson and Crick saw Franklin\'s data without her knowledge or permission -- Watson later admitted as much. Maurice Wilkins, Franklin\'s colleague, shared the photo. The double helix revealed how genetic information is stored, copied, and transmitted across generations: two complementary strands that zip and unzip, carrying instructions in a four-letter chemical alphabet. This single insight eventually enabled genetic engineering, DNA forensics, genome sequencing, and gene therapy. Franklin died of ovarian cancer in 1958, possibly caused by X-ray exposure, and was not eligible for the Nobel Prize awarded to Watson, Crick, and Wilkins in 1962.',
        facts: [
          'Rosalind Franklin\'s "Photo 51" was shown to Watson without her consent by colleague Maurice Wilkins; Watson later admitted it was the key evidence.',
          'Watson and Crick\'s famous Nature paper was only 900 words long -- shorter than most college essays, yet it revolutionized all of biology.',
          'Franklin died of ovarian cancer at 37, likely from X-ray exposure during her research, and was ineligible for the 1962 Nobel Prize since it is not awarded posthumously.',
        ],
        source:
          'Watson, J. D. (1968). The Double Helix: A Personal Account of the Discovery of the Structure of DNA. Atheneum.',
        animation: "dna",
      },
      {
        date: '1957 CE',
        title: 'A Beep That Terrified America',
        brief:
          'A Soviet satellite the size of a beach ball launches the Space Age and the greatest technological competition in history.',
        detail:
          'On October 4, 1957, the Soviet Union launched Sputnik 1, a polished aluminum sphere weighing 184 pounds, into low Earth orbit. Its radio transmitter emitted a simple "beep-beep-beep" that amateur radio operators worldwide could hear. The sound terrorized the United States. If the Soviets could put a satellite in orbit, they could put a nuclear warhead on any American city. The Sputnik crisis triggered a seismic shift in American policy: Congress created NASA in 1958, poured billions into science education through the National Defense Education Act, and launched a space program that would consume 4% of the federal budget at its peak. A month after Sputnik, the Soviets launched Sputnik 2, carrying Laika the dog -- the first living creature in orbit. Laika died within hours from overheating, a fact the Soviets concealed for decades. The Space Race was on, and it would become the Cold War\'s most spectacular theater, transforming a military competition into humanity\'s greatest adventure.',
        facts: [
          'Sputnik\'s "beep" was designed so that any amateur radio operator on Earth could confirm the satellite was real -- the Soviets wanted the world to hear their triumph.',
          'Laika the dog, the first animal in orbit aboard Sputnik 2, died from overheating within hours, though the Soviets claimed she survived for days.',
          'The U.S. first attempt to answer Sputnik, Vanguard TV3, exploded on the launch pad on live television -- the press dubbed it "Flopnik" and "Kaputnik."',
        ],
        source:
          'Brzezinski, M. (2007). Red Moon Rising: Sputnik and the Hidden Rivalries That Ignited the Space Age. Times Books.',
      },
      {
        date: '1962 CE',
        title: 'Thirteen Days on the Brink',
        brief:
          'The Cuban Missile Crisis brings humanity closer to nuclear annihilation than any moment before or since.',
        detail:
          'For thirteen days in October 1962, the United States and Soviet Union stood at the brink of nuclear war. American U-2 spy planes discovered Soviet nuclear missile installations under construction in Cuba, just 90 miles from Florida. President Kennedy imposed a naval blockade; Premier Khrushchev refused to withdraw. Behind the scenes, communication was agonizingly slow -- messages between Washington and Moscow took 12 hours to deliver. The world held its breath. On October 27 -- "Black Saturday" -- a Soviet submarine commander, Vasili Arkhipov, refused to authorize a nuclear torpedo launch against American destroyers that were depth-charging his vessel. Two of the three officers aboard had voted to fire. Arkhipov\'s refusal may have prevented World War III. That same day, Kennedy and Khrushchev reached a secret deal: the Soviets would remove missiles from Cuba; the U.S. would remove missiles from Turkey and pledge not to invade Cuba. The crisis led directly to the installation of the Moscow-Washington hotline, because leaders realized that the next crisis might not allow 12 hours for diplomacy.',
        facts: [
          'Soviet submarine officer Vasili Arkhipov single-handedly prevented a nuclear torpedo launch on October 27 -- he may have saved more lives than any person in history.',
          'The Moscow-Washington "hotline" installed after the crisis was not a red telephone but a teletype machine, later upgraded to a fax, and eventually a fiber-optic link.',
          'The secret U.S. agreement to remove Jupiter missiles from Turkey was not publicly revealed until the 1980s -- Kennedy\'s team carefully maintained the image of Soviet capitulation.',
        ],
        source:
          'Dobbs, M. (2008). One Minute to Midnight: Kennedy, Khrushchev, and Castro on the Brink of Nuclear War. Alfred A. Knopf.',
      },
      {
        date: '1963 CE',
        title: 'I Have a Dream',
        brief:
          'A quarter million people march on Washington and hear the speech that defines a movement.',
        detail:
          'On August 28, 1963, Martin Luther King Jr. stood before 250,000 people at the Lincoln Memorial and delivered one of the most powerful speeches in human history. The "I Have a Dream" speech was partly improvised -- gospel singer Mahalia Jackson shouted "Tell them about the dream, Martin!" and King departed from his prepared text. The March on Washington for Jobs and Freedom was a masterpiece of organizing by Bayard Rustin, a gay Black man who was kept behind the scenes because organizers feared his sexuality would be used to discredit the movement. The march demanded an end to racial segregation, voting rights, and economic justice. President Kennedy, initially opposed to the march, watched from the White House and told aides: "He\'s damn good." The Civil Rights Act of 1964 and Voting Rights Act of 1965 followed, dismantling legal segregation. But King\'s broader vision -- economic justice, opposition to the Vietnam War, and a "revolution of values" -- remained unfulfilled when he was assassinated in Memphis on April 4, 1968, at the age of 39.',
        facts: [
          'The "I Have a Dream" section was improvised -- King departed from his prepared text after Mahalia Jackson shouted "Tell them about the dream, Martin!"',
          'Bayard Rustin, who organized the entire logistics of the 250,000-person march, was deliberately kept out of the spotlight because he was openly gay.',
          'FBI Director J. Edgar Hoover called King "the most dangerous Negro in America" and ran an extensive surveillance campaign attempting to discredit him.',
        ],
        source:
          'Branch, T. (1988). Parting the Waters: America in the King Years, 1954-63. Simon & Schuster.',
      },
      {
        date: '1969 CE',
        title: 'One Giant Leap',
        brief:
          'Humanity leaves Earth for the first time, and 600 million people watch it on television.',
        detail:
          'At 10:56 p.m. EDT on July 20, 1969, Neil Armstrong placed his left foot on the lunar surface and spoke the most famous words of the 20th century: "That\'s one small step for man, one giant leap for mankind." Buzz Aldrin followed 19 minutes later, while Michael Collins orbited alone above in the command module. The Apollo 11 mission was an extraordinary feat of engineering and courage. The lunar module\'s computer had less processing power than a modern pocket calculator, and it crashed with error codes during descent -- 26-year-old programmer Margaret Hamilton\'s software design allowed it to recover and continue. Armstrong had to manually fly the final approach when the planned landing site proved to be a boulder field, touching down with just 25 seconds of fuel remaining. An estimated 600 million people watched on television -- the largest audience for any event in human history at that time. The Moon landing remains the apex of the Space Race and one of humanity\'s most transcendent achievements: for one moment, the entire species looked up together.',
        facts: [
          'The Apollo Guidance Computer had 74KB of memory and a 1 MHz processor -- less computing power than a modern smart doorbell.',
          'Margaret Hamilton, the lead software engineer, was 26 when she designed the error-handling system that saved the Apollo 11 landing from aborting due to computer overloads.',
          'Armstrong had just 25 seconds of fuel left when he touched down -- he had manually piloted past a boulder field that the autopilot was aiming for.',
        ],
        source:
          'Chaikin, A. (1994). A Man on the Moon: The Voyages of the Apollo Astronauts. Viking.',
        image: "/images/events/era-11/moon-landing-aldrin.webp",
        imageAlt: "Buzz Aldrin standing on the lunar surface with Neil Armstrong reflected in his visor during Apollo 11",
        imageCredit: "Wikimedia Commons",
        animation: "rocket",
      },
      {
        date: '1972 CE',
        title: 'The President Is a Crook',
        brief:
          'A bungled burglary unravels a presidency and proves that no one is above the law.',
        detail:
          'In the early hours of June 17, 1972, five men were arrested breaking into the Democratic National Committee headquarters at the Watergate complex in Washington, D.C. What seemed like a minor burglary gradually unraveled into the worst political scandal in American history. The burglars were connected to President Richard Nixon\'s re-election campaign. Over the next two years, Washington Post reporters Bob Woodward and Carl Bernstein, guided by the anonymous source "Deep Throat" (later revealed as FBI Associate Director Mark Felt), exposed a web of wiretapping, sabotage, bribery, and obstruction of justice that reached into the Oval Office. Nixon\'s own secret taping system proved his undoing: recordings showed he had personally directed the cover-up. Facing certain impeachment, Nixon resigned on August 9, 1974 -- the only U.S. president to do so. The scandal produced 69 criminal indictments and 48 convictions. It shattered public trust in government, birthed a generation of investigative journalism, and established the precedent that presidential power has limits.',
        facts: [
          'Nixon\'s own secret White House taping system -- installed to create a historical record -- provided the "smoking gun" evidence that proved his involvement in the cover-up.',
          '"Deep Throat" was not identified until 2005, when former FBI Associate Director Mark Felt confirmed his identity at age 91.',
          'Nixon won the 1972 election in one of the largest landslides in history -- carrying 49 of 50 states -- making the burglary entirely unnecessary.',
        ],
        source:
          'Woodward, B. & Bernstein, C. (1974). All the President\'s Men. Simon & Schuster.',
      },
      {
        date: '1975 - 1984 CE',
        title: 'The Machine That Changed Everything',
        brief:
          'Personal computers escape the garage and put the power of mainframes on every desk.',
        detail:
          'In 1975, the Altair 8800 appeared on the cover of Popular Electronics, and a generation of hobbyists went crazy. Two of them -- Steve Wozniak and Steve Jobs -- built the Apple I in a garage in Los Altos, California. Another -- Bill Gates -- dropped out of Harvard to write software for the Altair, founding Microsoft. The personal computer revolution was driven not by corporations but by obsessives, tinkerers, and dropouts who believed computers belonged to everyone, not just institutions. The Apple II (1977) brought color graphics to homes. The IBM PC (1981) legitimized personal computing for business. The Macintosh (1984) introduced the graphical user interface and mouse to consumers. By 1984, there were 30 million personal computers in use worldwide. The revolution was both technological and philosophical: computers shifted from centralized mainframes controlled by priests in white coats to personal tools that empowered individuals. This democratization of computing power would ultimately produce the internet, social media, and the digital world we now inhabit.',
        facts: [
          'The Altair 8800 had no screen, no keyboard, and no software -- users programmed it by flipping switches and read output from blinking lights.',
          'Apple\'s first computer was hand-built by Wozniak and sold for $666.66 -- Jobs picked the price because he liked repeating digits.',
          'IBM\'s decision to use an open architecture and outsource the operating system to Microsoft (MS-DOS) was arguably the most consequential business mistake of the 20th century.',
        ],
        source:
          'Isaacson, W. (2014). The Innovators: How a Group of Hackers, Geniuses, and Geeks Created the Digital Revolution. Simon & Schuster.',
        animation: "circuit",
      },
      {
        date: '1986 CE',
        title: 'The Invisible Poison',
        brief:
          'A Soviet reactor explodes, irradiates a continent, and exposes the lies of a dying empire.',
        detail:
          'At 1:23 a.m. on April 26, 1986, Reactor Number Four at the Chernobyl Nuclear Power Plant in Soviet Ukraine exploded during a safety test, releasing 400 times more radiation than the Hiroshima bomb. The explosion and subsequent fire sent a radioactive plume across Europe, contaminating 150,000 square kilometers. The Soviet government\'s response revealed everything wrong with the system: local officials were not informed, residents of nearby Pripyat were not evacuated for 36 hours, and the Kremlin denied the disaster for days until Swedish monitoring stations detected the fallout. Approximately 350,000 people were eventually evacuated from the exclusion zone. The true death toll remains fiercely debated -- official Soviet figures said 31 died immediately, but long-term estimates of cancer deaths range from 4,000 to 93,000. The disaster did what no dissident movement had achieved: it cracked Soviet credibility irreparably. General Secretary Mikhail Gorbachev later said Chernobyl was the real cause of the Soviet Union\'s collapse, even more than his reforms. The exclusion zone remains uninhabitable by humans -- but has become an accidental wildlife sanctuary.',
        facts: [
          'Gorbachev later stated that Chernobyl, more than any political event, was the true catalyst for the Soviet Union\'s collapse because it exposed the system\'s fundamental dishonesty.',
          'The 600,000 "liquidators" sent to clean up the disaster received radiation doses that significantly increased their cancer risk; many wore inadequate or no protection.',
          'The Chernobyl Exclusion Zone has become one of Europe\'s largest wildlife reserves, with wolves, lynx, bison, and Przewalski\'s horses thriving in the absence of humans.',
        ],
        source:
          'Plokhy, S. (2018). Chernobyl: The History of a Nuclear Catastrophe. Basic Books.',
      },
      {
        date: '1989 CE',
        title: 'The Wall Comes Down',
        brief:
          'Berlin\'s concrete scar cracks open, and the Cold War ends not with a bang but with a party.',
        detail:
          'On the evening of November 9, 1989, East German government spokesman Gunter Schabowski announced at a press conference that citizens could cross the border "immediately, without delay." It was a bureaucratic blunder -- the policy was supposed to take effect the next day with restrictions. But East Berliners rushed to the checkpoints, and overwhelmed border guards, receiving no orders, opened the gates. Thousands poured through, and strangers from both sides embraced, wept, and climbed atop the wall that had divided their city for 28 years. The Berlin Wall had been erected overnight on August 13, 1961, separating families, friends, and lovers. At least 140 people died trying to cross it. Now jubilant crowds attacked it with sledgehammers and pickaxes, and the concrete that had symbolized the Cold War\'s iron division became souvenirs. Within a year, Germany was reunified. Within two years, the Soviet Union itself dissolved. The Cold War -- which had threatened nuclear annihilation for four decades -- ended not with missiles but with a confused press conference, a bureaucratic error, and the irresistible force of people who simply decided they\'d had enough.',
        facts: [
          'The wall fell because of a bureaucratic mistake -- spokesman Gunter Schabowski was handed a note about new travel rules and misread the effective date as "immediately."',
          'At least 140 people were killed trying to cross the Berlin Wall; the last victim, Chris Gueffroy, was shot on February 6, 1989, just nine months before the wall fell.',
          'The Berlin Wall was 96 miles long in total, not just the famous city section, and included watchtowers, mine fields, and a "death strip" patrolled by guards with shoot-to-kill orders.',
        ],
        source:
          'Sarotte, M. E. (2009). 1989: The Struggle to Create Post-Cold War Europe. Princeton University Press.',
        image: "/images/events/era-11/berlin-wall-fall.webp",
        imageAlt: "Jubilant crowds celebrating atop the Berlin Wall near the Brandenburg Gate on November 9, 1989",
        imageCredit: "Wikimedia Commons",
      },
    ],
  },
];
