// ============================================================================
// Era 12: Digital Age — 39 events
// Consolidated from the legacy base + new-events data files. Content is
// canonical here; edit/add events in this file only.
// ============================================================================
import type { HistoricalEvent } from "../types";

export const era12Events: HistoricalEvent[] = [
  {
    "date": "1991 CE",
    "title": "The Web Goes Live and Nothing Will Ever Be the Same",
    "brief": "A physicist at CERN quietly publishes the first website -- and accidentally rewires civilization.",
    "detail": "On August 6, 1991, Tim Berners-Lee posted a short summary of the World Wide Web project on the alt.hypertext newsgroup, inviting collaborators to try his new system. The first website, hosted on a NeXT computer at CERN, explained how to create web pages and set up servers. Berners-Lee had spent two years building the foundational protocols -- HTTP, HTML, and URLs -- that would become the plumbing of modern life. What made his invention revolutionary was not just the technology but the decision to give it away for free. CERN formally released the World Wide Web into the public domain in 1993, ensuring no corporation or government could own it. Within a decade, the web had transformed commerce, communication, politics, and entertainment. Berners-Lee later reflected that the web's openness was its greatest feature and its greatest vulnerability.",
    "facts": [
      "The first web server had a handwritten note taped to it reading \"This machine is a server. DO NOT POWER IT DOWN!!\"",
      "Berners-Lee originally proposed the project under the name \"Mesh\" before settling on \"World Wide Web\"",
      "The first web browser was also a web editor -- Berners-Lee envisioned the web as a two-way medium from day one"
    ],
    "source": "Berners-Lee, T. (1999). Weaving the Web: The Original Design and Ultimate Destiny of the World Wide Web. HarperCollins.",
    "image": "/images/events/era-12/first-web-server.webp",
    "imageAlt": "Tim Berners-Lee's NeXT computer at CERN, the first web server, with its famous do-not-power-down label",
    "imageCredit": "Wikimedia Commons",
    "connections": [
      {
        "targetEraId": 13,
        "targetEventIndex": 2,
        "label": "Network infrastructure enabled transformation"
      }
    ]
  },
  {
    "date": "2003 CE",
    "title": "Reading Our Own Source Code: The Human Genome Decoded",
    "brief": "Thirteen years and three billion base pairs later, humanity finally holds the blueprint of itself.",
    "detail": "In April 2003, the International Human Genome Project announced it had successfully sequenced 99% of the human genome to 99.99% accuracy -- two years ahead of schedule. The $2.7 billion effort, involving twenty institutions across six countries, revealed that humans possess roughly 20,500 protein-coding genes, far fewer than the 100,000 scientists had predicted. The genome turned out to be stranger than anyone imagined: only about 1.5% of our DNA codes for proteins, while vast stretches of so-called \"junk DNA\" were later found to play crucial regulatory roles. The project catalyzed an entirely new approach to medicine. Diseases could now be understood at their molecular roots. The cost of sequencing a genome plummeted from billions to under a thousand dollars within two decades, democratizing access to genetic information and launching the era of personalized medicine.",
    "facts": [
      "Humans share 60% of their genes with bananas and 98.7% with chimpanzees",
      "The printed genome would fill 200 volumes the size of a Manhattan phone book, each with 1,000 pages",
      "Craig Venter secretly used his own DNA as one of the primary samples in the private sequencing effort"
    ],
    "source": "International Human Genome Sequencing Consortium (2004). Finishing the euchromatic sequence of the human genome. Nature, 431(7011), 931-945."
  },
  {
    "date": "2004 CE",
    "title": "TheFacebook: A Dorm Room Experiment That Ate the World",
    "brief": "What started as a Harvard hot-or-not clone became the largest social experiment in human history.",
    "detail": "When Mark Zuckerberg launched \"TheFacebook\" from his Harvard dorm room on February 4, 2004, he was solving a narrow problem: Harvard lacked a unified student directory. Within 24 hours, between 1,200 and 1,500 Harvard students had signed up. By June, it had spread to thirty campuses. The platform tapped into something primal -- the human need for social validation, connection, and voyeurism. By 2012, Facebook had one billion monthly active users, making it the largest voluntary gathering of humans in history. But the platform's engagement-driven algorithms would prove to be a double-edged sword. The same tools that reunited long-lost friends also amplified misinformation, enabled foreign election interference, and contributed to a global mental health crisis among teenagers. Facebook's journey from dorm-room project to civilization-scale infrastructure became the defining cautionary tale of the digital age.",
    "facts": [
      "The original Facebook required a Harvard .edu email address and listed users' class schedules so people could stalk their crushes",
      "Zuckerberg was sued by Cameron and Tyler Winklevoss, receiving a $65 million settlement that they invested into Bitcoin",
      "By 2021, Facebook had more monthly active users than any single country has citizens, including China and India"
    ],
    "source": "Kirkpatrick, D. (2010). The Facebook Effect: The Inside Story of the Company That Is Connecting the World. Simon & Schuster."
  },
  {
    "date": "2007 CE",
    "title": "Steve Jobs Pulls a Rectangle from His Pocket and Changes Everything",
    "brief": "The iPhone was not the first smartphone -- it was the first computer that people actually wanted to hold.",
    "detail": "On January 9, 2007, Steve Jobs walked onto the Macworld stage and announced Apple was introducing three revolutionary products: a widescreen iPod, a mobile phone, and a breakthrough internet communicator. The audience cheered three separate times before Jobs revealed they were all the same device. The original iPhone had no app store, no copy-paste, no 3G, and a two-megapixel camera. None of that mattered. What the iPhone delivered was a capacitive touchscreen that felt like magic -- a piece of glass that responded to human fingers as if it understood intent. Within five years, the smartphone had become the most rapidly adopted consumer technology in human history, reaching one billion users faster than electricity, television, or the personal computer. The device fundamentally altered how humans navigate cities, form relationships, consume news, and experience boredom -- or rather, stopped experiencing it entirely.",
    "facts": [
      "The original iPhone project was so secret within Apple that engineers worked on individual components without knowing what product they were building",
      "Nokia's chief strategist reportedly laughed at the iPhone's lack of a physical keyboard and predicted it would fail",
      "By 2020, the average American checked their smartphone 96 times per day -- once every ten waking minutes"
    ],
    "source": "Merchant, B. (2017). The One Device: The Secret History of the iPhone. Little, Brown and Company.",
    "image": "/images/events/era-12/iphone-steve-jobs.webp",
    "imageAlt": "Steve Jobs on stage at Macworld 2007 introducing the original iPhone to the world",
    "imageCredit": "Wikimedia Commons"
  },
  {
    "date": "2011 CE",
    "title": "The Tweets That Toppled Dictators",
    "brief": "When a Tunisian fruit vendor set himself on fire, social media carried the flames across an entire continent.",
    "detail": "On December 17, 2010, Mohamed Bouazizi, a 26-year-old Tunisian street vendor, set himself ablaze outside a government building after police confiscated his cart and humiliated him. A cousin filmed the aftermath and posted it to Facebook. Within weeks, protests engulfed Tunisia, then Egypt, Libya, Yemen, Syria, and Bahrain. The Arab Spring became the first mass political uprising coordinated through social media. Twitter and Facebook did not cause the revolutions -- decades of corruption, unemployment, and repression did -- but they fundamentally changed their speed and shape. Protesters organized in real time, shared tactical information, and broadcast police brutality to global audiences. The Egyptian government's decision to shut off the internet on January 28, 2011, backfired spectacularly: it drove furious citizens into the streets. The movement demonstrated both social media's power to amplify dissent and its inability to build lasting democratic institutions.",
    "facts": [
      "The Egyptian internet shutdown cost the country's economy an estimated $90 million in just five days",
      "A Google executive named Wael Ghonim administered the anonymous Facebook page that helped spark Egypt's revolution",
      "Tunisian president Ben Ali fled the country just 28 days after Bouazizi's self-immolation -- one of the fastest regime collapses in modern history"
    ],
    "source": "Howard, P. N. & Hussain, M. M. (2013). Democracy's Fourth Wave? Digital Media and the Arab Spring. Oxford University Press."
  },
  {
    "date": "2012 CE",
    "title": "CRISPR: Biology Gets a Find-and-Replace Function",
    "brief": "Two scientists discover that bacteria have been editing genes for billions of years -- and hand humanity the scissors.",
    "detail": "In June 2012, Jennifer Doudna and Emmanuelle Charpentier published a paper in Science that would transform biology forever. They demonstrated that the CRISPR-Cas9 system -- a defense mechanism bacteria use to chop up invading viruses -- could be reprogrammed to cut any DNA sequence at any location in any organism. It was, effectively, a molecular word processor for the code of life. Previous gene-editing tools like zinc finger nucleases were expensive, slow, and required specialized expertise. CRISPR was cheap, fast, and accessible to any competent molecular biology lab. Within months, researchers worldwide were using it to edit genes in mice, flies, plants, and human cells. The implications were staggering: genetic diseases might be cured, crop yields could be revolutionized, and extinct species might be resurrected. But the technology also raised profound ethical questions about editing human embryos -- questions the scientific community is still grappling with.",
    "facts": [
      "CRISPR sequences were first noticed in bacteria in 1987 by Japanese researcher Yoshizumi Ishino, but their function remained a mystery for two decades",
      "A single CRISPR experiment that once would have cost $5,000 with older tools can now be done for roughly $75",
      "In 2018, Chinese scientist He Jiankui shocked the world by using CRISPR to edit the genes of twin human embryos, resulting in criminal charges"
    ],
    "source": "Jinek, M., Chylinski, K., Fonfara, I., Hauer, M., Doudna, J. A., & Charpentier, E. (2012). A programmable dual-RNA-guided DNA endonuclease in adaptive bacterial immunity. Science, 337(6096), 816-821."
  },
  {
    "date": "2015 CE",
    "title": "Paris: 196 Nations Agree the Planet Is on Fire",
    "brief": "For the first time in history, virtually every country on Earth agrees on a single scientific fact -- and promises to act.",
    "detail": "On December 12, 2015, after two weeks of grueling negotiations in the Paris suburb of Le Bourget, representatives from 196 nations adopted the most ambitious climate agreement in history. The Paris Agreement committed signatories to limiting global warming to well below 2 degrees Celsius above pre-industrial levels, with an aspirational target of 1.5 degrees. It was a diplomatic miracle built on a pragmatic compromise: instead of imposing binding emissions targets from above, each country would set its own \"nationally determined contributions\" and ratchet them upward every five years. The agreement was the culmination of decades of climate science, activism, and failed negotiations. Unlike the Kyoto Protocol, it included both developed and developing nations. French Foreign Minister Laurent Fabius brought down the gavel with tears in his eyes, declaring the agreement adopted. Whether the commitments would prove sufficient remained humanity's open question.",
    "facts": [
      "The 1.5-degree target was added at the insistence of small island nations like the Marshall Islands, for whom 2 degrees means literal submersion",
      "The United States withdrew from the agreement under President Trump in 2017, then rejoined on President Biden's first day in office in 2021",
      "To meet Paris targets, global CO2 emissions need to drop roughly 7% per year -- a rate achieved only once, briefly, during the COVID-19 pandemic lockdowns"
    ],
    "source": "Falkner, R. (2016). The Paris Agreement and the new logic of international climate politics. International Affairs, 92(5), 1107-1125."
  },
  {
    "date": "2017 CE",
    "title": "#MeToo: Silence Breaks at Internet Scale",
    "brief": "A hashtag becomes a reckoning, and millions of women say what they have always known.",
    "detail": "On October 5, 2017, the New York Times published an investigation revealing decades of sexual harassment allegations against Hollywood producer Harvey Weinstein. Ten days later, actress Alyssa Milano tweeted: \"If you've been sexually harassed or assaulted write 'me too' as a reply to this tweet.\" Within 24 hours, the hashtag had been used over 500,000 times. Within 48 hours, 4.7 million people had engaged with it on Facebook alone. The phrase itself was not new -- activist Tarana Burke had coined \"Me Too\" in 2006 to support survivors of sexual violence in underprivileged communities. But the viral moment transformed it into a global movement that toppled powerful men across entertainment, media, politics, and business. The movement exposed how institutions systematically protected perpetrators and silenced victims. It also sparked fierce debates about due process, power dynamics, and whether social media was the right venue for justice.",
    "facts": [
      "Tarana Burke, who originated the phrase \"Me Too\" in 2006, was initially overlooked in media coverage until celebrities intervened to credit her",
      "Within two years, more than 200 prominent men had lost their jobs or positions due to #MeToo allegations",
      "The movement led to legislative changes in multiple countries, including France's ban on street harassment and new workplace protections across the EU"
    ],
    "source": "Fileborn, B. & Loney-Howes, R. (Eds.) (2019). #MeToo and the Politics of Social Change. Palgrave Macmillan."
  },
  {
    "date": "2019 – 2020 CE",
    "title": "A Virus with No Passport Shuts Down the World",
    "brief": "A novel coronavirus emerges in Wuhan and within months accomplishes what no army ever has -- closing every border on Earth simultaneously.",
    "detail": "In late December 2019, doctors in Wuhan, China, noticed clusters of patients with a mysterious pneumonia. By January 2020, Chinese scientists had identified a novel coronavirus, SARS-CoV-2, and shared its genetic sequence with the world. By March, the World Health Organization declared a pandemic. What followed was unlike anything in living memory. Over 100 countries imposed lockdowns. Global air traffic dropped 60%. Schools closed for 1.6 billion children. The economic damage was staggering -- global GDP contracted 3.1% in 2020, the worst peacetime decline since the Great Depression. But COVID-19 also revealed humanity's capacity for rapid collective action. Scientists developed multiple effective vaccines in under a year, shattering the previous record of four years. The pandemic exposed every fault line in modern society: inequality, misinformation, political polarization, and the fragility of global supply chains.",
    "facts": [
      "The genetic sequence of SARS-CoV-2 was shared publicly on January 11, 2020 -- and Moderna designed its mRNA vaccine candidate within just two days",
      "During peak lockdowns in April 2020, roughly 4.4 billion people -- more than half the world's population -- were under some form of movement restriction",
      "Global CO2 emissions dropped 6.4% in 2020, the largest single-year decline ever recorded, but rebounded almost entirely by 2021"
    ],
    "source": "Horton, R. (2020). The COVID-19 Catastrophe: What's Gone Wrong and How to Stop It Happening Again. Polity Press."
  },
  {
    "date": "2015 – 2020 CE",
    "title": "SpaceX Lands a Rocket and Rewrites the Economics of Space",
    "brief": "Everyone said you cannot land an orbital rocket on a barge in the ocean. Elon Musk said watch me.",
    "detail": "On December 21, 2015, SpaceX's Falcon 9 rocket launched eleven satellites into orbit, then turned around and landed vertically at Cape Canaveral -- the first time an orbital-class booster had ever been recovered. It was a feat that NASA, Boeing, and Lockheed Martin had dismissed as impractical for decades. Within five years, SpaceX was routinely landing and reusing boosters, slashing the cost of reaching orbit from roughly $54,500 per kilogram on the Space Shuttle to under $2,720 on the Falcon 9. The company's Starlink constellation began deploying thousands of satellites to provide global broadband internet. Musk's larger ambition -- making humanity a multi-planetary species -- drove the development of Starship, the largest and most powerful rocket ever built. Love him or loathe him, SpaceX demonstrated that private enterprise could achieve what state space agencies had deemed impossible, fundamentally reshaping the space industry.",
    "facts": [
      "SpaceX's first three Falcon 1 rocket launches all failed spectacularly, and the company was weeks from bankruptcy before the fourth launch succeeded in 2008",
      "A single Falcon 9 booster has been launched and landed over 20 times, something no other rocket has ever achieved",
      "By 2023, SpaceX was launching more mass to orbit than all other launch providers in the world combined"
    ],
    "source": "Berger, E. (2021). Liftoff: Elon Musk and the Desperate Early Days That Launched SpaceX. William Morrow."
  },
  {
    "date": "1991 CE",
    "title": "The Soviet Union Dissolves: An Empire Vanishes Overnight",
    "brief": "The largest country on Earth ceases to exist on Christmas Day, and 15 new nations wake up on Boxing Day.",
    "detail": "On December 25, 1991, Mikhail Gorbachev resigned as President of the Soviet Union and the hammer-and-sickle flag was lowered over the Kremlin for the last time. The next day, the Soviet Union formally dissolved into 15 independent states. It was the most peaceful collapse of a superpower in history — no revolution, no invasion, just a system that had run out of reasons to continue. The dissolution was the culmination of six extraordinary years. Gorbachev's reforms — glasnost (openness) and perestroika (restructuring) — had been intended to save the Soviet system. Instead, they revealed its rottenness. The Baltic states declared independence. The Berlin Wall fell. The 1991 coup attempt by hardliners failed when Boris Yeltsin climbed atop a tank and declared it illegitimate. Within months, the Cold War superpower that had threatened nuclear Armageddon for four decades simply stopped existing. Russia inherited the nuclear arsenal and the UN Security Council seat. The other fourteen republics became independent states overnight, some democratic, some authoritarian, all struggling with the ruins of a planned economy.",
    "facts": [
      "The Soviet flag was lowered over the Kremlin for the last time at 7:32 PM on December 25, 1991 — the Russian tricolor was raised in its place",
      "Boris Yeltsin's defiant stand on a tank outside the Russian parliament during the August 1991 coup attempt became the defining image of the Soviet collapse",
      "When the Soviet Union dissolved, Kazakhstan briefly became the world's fourth-largest nuclear power by default, possessing 1,410 nuclear warheads — it voluntarily gave them all up by 1995"
    ],
    "source": "Plokhy, S. (2014). The Last Empire: The Final Days of the Soviet Union. Basic Books.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/a/a9/Soviet_Union_GDP_per_capita.gif",
    "imageAlt": "The Soviet Union's economic trajectory leading to its 1991 dissolution",
    "imageCredit": "Wikimedia Commons"
  },
  {
    "date": "1994 CE",
    "title": "One Hundred Days of Darkness: The Rwandan Genocide",
    "brief": "In 100 days, 800,000 people are murdered with machetes while the world watches and does nothing.",
    "detail": "On April 6, 1994, a plane carrying Rwandan President Juvenal Habyarimana was shot down over Kigali. Within hours, Hutu extremists began systematically massacring Tutsis and moderate Hutus. The killing was organized with bureaucratic precision: roadblocks were erected, identity cards checked, and neighbors murdered neighbors they had known for decades. The killers used machetes, clubs, and small arms. In 100 days, an estimated 800,000 to 1,000,000 people were murdered — roughly 75% of Rwanda's Tutsi population. The genocide's speed was staggering: more people were killed per day than at the height of the Nazi Holocaust. The international community's response was a catastrophic failure. The United Nations had peacekeepers in Rwanda under Canadian General Romeo Dallaire, who had warned of the planned genocide months earlier. His warnings were ignored. The Security Council voted to reduce the peacekeeping force. The United States, scarred by Somalia, refused to use the word \"genocide\" because it would have obligated action. France actively supported the Hutu government. The Rwandan genocide remains the defining failure of international humanitarian intervention.",
    "facts": [
      "General Romeo Dallaire, the UN peacekeeping commander, sent a fax to UN headquarters three months before the genocide warning of plans for \"extermination\" — he was told to take no action",
      "The killing rate during the Rwandan genocide was five times faster than the Nazi Holocaust — an average of 8,000 murders per day for 100 consecutive days",
      "RTLM radio, known as \"Radio Machete,\" broadcast names and addresses of Tutsis to be killed, effectively weaponizing media as a tool of genocide"
    ],
    "source": "Dallaire, R. (2003). Shake Hands with the Devil: The Failure of Humanity in Rwanda. Random House Canada.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/e/e5/Kigali_Genocide_Memorial_-_Pair_of_Skulls.jpg",
    "imageAlt": "The Kigali Genocide Memorial in Rwanda, honoring victims of the 1994 genocide",
    "imageCredit": "Wikimedia Commons"
  },
  {
    "date": "1993 CE",
    "title": "The European Union Is Born: A Continent Chooses Unity",
    "brief": "Nations that spent centuries fighting each other create a union with shared laws, open borders, and eventually a common currency.",
    "detail": "On November 1, 1993, the Maastricht Treaty entered into force, transforming the European Economic Community into the European Union. It was the culmination of a dream born from the ashes of World War II: that nations which had slaughtered each other for centuries could bind themselves so tightly together that war between them would become not just unthinkable but structurally impossible. The treaty established European citizenship, laid the groundwork for the euro currency, and created common foreign and security policies. The Schengen Area eliminated border controls, allowing 400 million people to move freely across national boundaries. The EU expanded from 12 to 28 members, incorporating former communist states and stretching from Portugal to the Baltics. Critics called it a bureaucratic superstate; supporters called it the most successful peace project in history. Both were partly right. The EU's achievements were extraordinary: no member state has fought another since its creation. But the strains of monetary union without fiscal union, immigration tensions, and democratic deficits would eventually produce Brexit — the first departure from the European project.",
    "facts": [
      "The EU was originally the brainchild of Jean Monnet, who believed that making French and German steel industries interdependent would make war \"not merely unthinkable, but materially impossible\"",
      "The Schengen Area allows over 400 million people to cross borders between 27 countries without passport checks — the world's largest free-movement zone",
      "The euro, adopted in 1999 and circulated from 2002, is now the second most widely held reserve currency in the world after the U.S. dollar"
    ],
    "source": "Judt, T. (2005). Postwar: A History of Europe Since 1945. Penguin Press.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/b/b7/Flag_of_Europe.svg",
    "imageAlt": "The flag of Europe, symbol of the European Union and European unity",
    "imageCredit": "Wikimedia Commons"
  },
  {
    "date": "1996 CE",
    "title": "Hello, Dolly: The Clone That Changed Everything",
    "brief": "Scottish scientists create a genetic copy of a sheep and force humanity to confront the possibility of copying itself.",
    "detail": "On July 5, 1996, a Finn Dorset lamb was born at the Roslin Institute in Edinburgh, Scotland. She looked like any other lamb, but Dolly — named after Dolly Parton — was the first mammal ever cloned from an adult somatic cell. Ian Wilmut and Keith Campbell had taken a cell from a six-year-old ewe's mammary gland, removed its nucleus, and inserted it into an enucleated egg cell. The resulting embryo developed into a genetic replica of the original sheep. It took 277 attempts to produce one viable clone, but the implications of that single success were seismic. If a sheep could be cloned, so could a human. Governments rushed to ban human cloning. Ethicists debated whether cloning was a medical miracle or a moral catastrophe. Religious leaders condemned it as \"playing God.\" Scientists pointed out that therapeutic cloning — creating cells, not people — could revolutionize medicine. Dolly lived six years before being euthanized due to progressive lung disease, but the debate she triggered about the boundaries of biological manipulation continues to this day.",
    "facts": [
      "Dolly was named after Dolly Parton because she was cloned from a mammary gland cell — Ian Wilmut said he couldn't think of a more impressive pair of mammary glands",
      "It took 277 attempts to produce Dolly — the success rate of somatic cell nuclear transfer remains low even today",
      "Dolly developed arthritis at age five and progressive lung disease at age six, raising questions about whether cloned animals age prematurely — she was euthanized in 2003"
    ],
    "source": "Wilmut, I., Campbell, K., & Tudge, C. (2000). The Second Creation: Dolly and the Age of Biological Control. Farrar, Straus and Giroux.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/f/fb/Dolly_the_sheep_2016.JPG",
    "imageAlt": "Dolly the sheep, the first mammal cloned from an adult cell, preserved at the National Museum of Scotland",
    "imageCredit": "Wikimedia Commons"
  },
  {
    "date": "2001 CE",
    "title": "9/11: The Day the World Changed",
    "brief": "Nineteen hijackers turn commercial airliners into missiles, kill 2,977 people, and reshape global politics for a generation.",
    "detail": "On the morning of September 11, 2001, nineteen al-Qaeda hijackers commandeered four commercial aircraft. Two were flown into the twin towers of the World Trade Center in New York City. One struck the Pentagon. The fourth, United Airlines Flight 93, crashed into a Pennsylvania field after passengers fought the hijackers. The twin towers collapsed within hours, killing 2,753 people in New York alone. Total deaths reached 2,977 — the deadliest terrorist attack in history. The attacks were masterminded by Osama bin Laden from Afghanistan, where the Taliban regime gave al-Qaeda sanctuary. The U.S. response reshaped the world: the invasion of Afghanistan within weeks, the creation of the Department of Homeland Security, the PATRIOT Act's expansion of surveillance powers, and the 2003 invasion of Iraq justified by claims of weapons of mass destruction that proved false. The \"War on Terror\" became the defining framework of 21st-century geopolitics, leading to two decades of conflict, trillions in spending, and a fundamental debate about the balance between security and liberty that remains unresolved.",
    "facts": [
      "Passengers on Flight 93 learned about the other attacks via phone calls and voted to storm the cockpit — their rebellion likely prevented the plane from reaching the U.S. Capitol building",
      "The 9/11 attacks cost al-Qaeda an estimated $400,000-$500,000 to execute; the United States spent over $8 trillion on the subsequent War on Terror",
      "The Tribute in Light — 88 searchlights arranged as two columns near Ground Zero — is visible from over 60 miles away and has been illuminated every September 11 since 2002"
    ],
    "source": "National Commission on Terrorist Attacks Upon the United States (2004). The 9/11 Commission Report. W. W. Norton & Company.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/2/21/UA_Flight_175_hits_WTC_south_tower_9-11_edit.jpeg",
    "imageAlt": "United Airlines Flight 175 approaching the South Tower of the World Trade Center on September 11, 2001",
    "imageCredit": "Wikimedia Commons"
  },
  {
    "date": "2013 CE",
    "title": "Snowden Blows the Whistle: Big Brother Is Real",
    "brief": "A 29-year-old NSA contractor reveals that the U.S. government is collecting the phone records and internet data of millions of ordinary citizens.",
    "detail": "In June 2013, Edward Snowden, a 29-year-old contractor for the National Security Agency, flew to Hong Kong and handed classified documents to journalists Glenn Greenwald and Laura Poitras. The revelations were staggering: the NSA's PRISM program collected data directly from Google, Facebook, Apple, and other tech giants. The agency tapped the phone calls of 35 world leaders, including German Chancellor Angela Merkel. The bulk metadata collection program logged every phone call made in America — not the content, but who called whom, when, and for how long. Snowden fled to Russia, where he remains. The U.S. government charged him with espionage. Supporters called him a whistleblower who exposed unconstitutional surveillance; critics called him a traitor who endangered national security. The debate he ignited about the balance between security and privacy in the digital age transformed public consciousness about data. Tech companies began encrypting communications by default. Congress passed the USA Freedom Act in 2015, curtailing some surveillance programs. The era of naive trust in digital privacy was over.",
    "facts": [
      "Snowden smuggled classified documents out of the NSA on a micro SD card hidden inside a Rubik's Cube — he had access because the NSA outsourced much of its IT work to contractors",
      "The NSA collected metadata on every phone call made in America — not the content, but the numbers, times, and durations, creating a comprehensive map of social connections",
      "Snowden's revelations showed that the NSA had tapped the personal cellphone of German Chancellor Angela Merkel — she reportedly told Obama: \"Spying among friends is never acceptable\""
    ],
    "source": "Greenwald, G. (2014). No Place to Hide: Edward Snowden, the NSA, and the U.S. Surveillance State. Metropolitan Books.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/6/60/Edward_Snowden-2.jpg",
    "imageAlt": "Edward Snowden, the NSA contractor who revealed mass surveillance programs in 2013",
    "imageCredit": "Wikimedia Commons"
  },
  {
    "date": "2008 – 2009 CE",
    "title": "Bitcoin: Money Without Masters",
    "brief": "An anonymous programmer publishes a nine-page paper describing a currency that needs no banks, no governments, and no trust.",
    "detail": "On October 31, 2008, an entity calling itself Satoshi Nakamoto published a nine-page whitepaper titled \"Bitcoin: A Peer-to-Peer Electronic Cash System.\" On January 3, 2009, Nakamoto mined the first Bitcoin block — the \"genesis block\" — embedding a headline from that day's Times of London: \"Chancellor on brink of second bailout for banks.\" It was a deliberate statement: Bitcoin was born from the 2008 financial crisis and the rage at banks that crashed the economy yet received taxpayer bailouts. The technology was revolutionary: a decentralized ledger (blockchain) maintained by thousands of computers, secured by cryptographic proof rather than institutional trust. No central bank could inflate the supply; no government could freeze accounts. Bitcoin was worth fractions of a cent for its first year. In 2010, someone paid 10,000 Bitcoin for two pizzas — worth $100 million at 2021 prices. By November 2021, a single Bitcoin traded above $68,000. The cryptocurrency spawned an entire ecosystem of thousands of digital currencies and ignited fierce debates about the future of money itself.",
    "facts": [
      "Satoshi Nakamoto's identity remains unknown — candidates include computer scientists, cryptographers, and even Elon Musk, but no one has been confirmed",
      "The genesis block embedded the Times headline \"Chancellor on brink of second bailout for banks\" — a deliberate commentary on the financial crisis that inspired Bitcoin",
      "Laszlo Hanyecz's 2010 purchase of two pizzas for 10,000 Bitcoin is celebrated annually as \"Bitcoin Pizza Day\" — those coins would be worth hundreds of millions today"
    ],
    "source": "Vigna, P. & Casey, M. J. (2015). The Age of Cryptocurrency: How Bitcoin and the Blockchain Are Challenging the Global Economic Order. St. Martin's Press.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/4/46/Bitcoin.svg",
    "imageAlt": "The Bitcoin logo, symbol of the first decentralized cryptocurrency",
    "imageCredit": "Wikimedia Commons"
  },
  {
    "date": "1990 CE",
    "title": "Hubble Opens Its Eyes and Changes How We See the Universe",
    "brief": "A space telescope with a flawed mirror becomes astronomy's greatest instrument after astronauts give it corrective lenses.",
    "detail": "When the Hubble Space Telescope was launched aboard the Space Shuttle Discovery on April 24, 1990, it was supposed to revolutionize astronomy immediately. Instead, the first images were embarrassingly blurry. A catastrophic error during mirror manufacturing had left the primary mirror with a flaw just 2.2 micrometers thick — 1/50th the width of a human hair. NASA became a punchline. Late-night comedians mocked the $1.5 billion \"nearsighted\" telescope. But in December 1993, astronauts aboard Space Shuttle Endeavour performed one of the most complex spacewalk missions ever, installing corrective optics that compensated for the flaw — essentially giving Hubble glasses. The results were breathtaking. Hubble's Deep Field images revealed thousands of galaxies in a patch of sky the size of a grain of sand held at arm's length. It helped determine the age of the universe (13.8 billion years), confirmed the existence of supermassive black holes, and provided the first evidence that the expansion of the universe is accelerating. Hubble transformed astronomy from a ground-based science to a space-based one and made the universe accessible to the public imagination.",
    "facts": [
      "Hubble's mirror flaw was just 2.2 micrometers — 1/50th the width of a human hair — but it was enough to render the telescope nearly useless until corrective optics were installed",
      "The Hubble Deep Field, a 10-day exposure of a seemingly empty patch of sky, revealed over 3,000 galaxies — fundamentally changing our understanding of the universe's size and age",
      "Hubble was serviced by astronauts five times between 1993 and 2009 — no other space telescope has ever been repaired in orbit"
    ],
    "source": "Zimmerman, R. (2008). The Universe in a Mirror: The Saga of the Hubble Space Telescope and the Visionaries Who Built It. Princeton University Press.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/3/3f/HST-SM4.jpeg",
    "imageAlt": "The Hubble Space Telescope in orbit, photographed during a servicing mission",
    "imageCredit": "Wikimedia Commons"
  },
  {
    "date": "1997 CE",
    "title": "Deep Blue Beats Kasparov: The Machine Wins",
    "brief": "A chess computer defeats the greatest player in history, and humanity begins to reckon with machines that think.",
    "detail": "On May 11, 1997, IBM's Deep Blue defeated world chess champion Garry Kasparov in a six-game match — the first time a computer had beaten a reigning world champion under standard tournament conditions. Kasparov won the first game easily. Deep Blue won the second and drew the next three. In the decisive sixth game, Kasparov — visibly rattled — made a catastrophic blunder and resigned after just 19 moves. He accused IBM of cheating, claiming human chess players had intervened. IBM denied the allegations and then, controversially, dismantled Deep Blue and declined a rematch. The match was a cultural watershed. Deep Blue evaluated 200 million positions per second through brute-force calculation — it did not \"understand\" chess, yet it played better than the greatest human mind. The philosophical implications were profound: if a machine could master the game that had defined human intelligence for centuries, what else might machines eventually master? Twenty years later, DeepMind's AlphaZero would teach itself chess from scratch in four hours and play at a level that made Deep Blue look primitive.",
    "facts": [
      "Deep Blue evaluated 200 million chess positions per second but had no \"understanding\" of strategy — it overwhelmed Kasparov through sheer computational brute force",
      "After losing, Kasparov accused IBM of cheating and demanded a rematch — IBM refused and dismantled Deep Blue, fueling conspiracy theories for decades",
      "In 2017, DeepMind's AlphaZero taught itself chess from scratch with no human knowledge, played 44 million games against itself in 4 hours, then crushed the world's best chess engine"
    ],
    "source": "Newborn, M. (1997). Kasparov versus Deep Blue: Computer Chess Comes of Age. Springer.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/b/be/Kasparov-29.jpg",
    "imageAlt": "Garry Kasparov, the world chess champion who was defeated by IBM's Deep Blue in 1997",
    "imageCredit": "Wikimedia Commons"
  },
  {
    "date": "2016 CE",
    "title": "LIGO Hears the Universe: Gravitational Waves Detected",
    "brief": "A century after Einstein predicted them, scientists detect ripples in spacetime from two black holes colliding 1.3 billion years ago.",
    "detail": "On September 14, 2015, at 5:51 AM Eastern Time, the two detectors of the Laser Interferometer Gravitational-Wave Observatory — one in Hanford, Washington, and one in Livingston, Louisiana — simultaneously recorded a chirp lasting less than a second. It was the gravitational wave signal from two black holes, each roughly 30 times the mass of our Sun, merging 1.3 billion light-years away. The event, detected in real time by the LIGO algorithm, confirmed Einstein's 1915 prediction with exquisite precision. The discovery was announced on February 11, 2016, and sent shockwaves through the physics community. The detectors' sensitivity was almost inconceivable: they measured distortions in spacetime smaller than 1/10,000th the width of a proton. The project had taken over 40 years and more than $1 billion. LIGO's founders — Rainer Weiss, Kip Thorne, and Barry Barish — won the 2017 Nobel Prize in Physics. The detection opened an entirely new window on the universe: for the first time, humanity could not only see the cosmos but hear it.",
    "facts": [
      "LIGO's detectors can measure distortions in spacetime of 10^-19 meters — one ten-thousandth the diameter of a proton, making them the most precise instruments ever built",
      "The gravitational wave signal from the black hole merger released more energy in a fraction of a second than all the stars in the observable universe combined",
      "Einstein predicted gravitational waves in 1916 but believed they would never be detected — it took exactly 100 years to prove him both right about their existence and wrong about their detectability"
    ],
    "source": "Abbott, B. P., et al. (LIGO Scientific Collaboration and Virgo Collaboration) (2016). Observation of gravitational waves from a binary black hole merger. Physical Review Letters, 116(6), 061102.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/d/db/LIGO_measurement_of_gravitational_waves.svg",
    "imageAlt": "LIGO's measurement of gravitational waves from the merger of two black holes",
    "imageCredit": "Wikimedia Commons"
  },
  {
    "date": "2010 – 2019 CE",
    "title": "The Smartphone Decade: A Computer in Every Pocket",
    "brief": "Smartphones go from luxury gadgets to essential infrastructure, and 3.5 billion humans carry a supercomputer in their pocket.",
    "detail": "In 2010, roughly 300 million smartphones were sold worldwide. By 2019, that number exceeded 1.5 billion per year, and there were more smartphones on Earth than toothbrushes. The smartphone was not just a phone — it was a camera, map, wallet, library, television, alarm clock, calculator, compass, flashlight, and communication device compressed into a pocket-sized slab of glass and aluminum. In developing nations, the smartphone leapfrogged decades of infrastructure development: people who had never had a landline, a bank account, or a desktop computer suddenly had access to the entire internet. Kenya's M-Pesa mobile money system allowed millions of unbanked citizens to transfer money via text message. India's Aadhaar system linked biometric identity to mobile phones, enabling digital governance at unprecedented scale. But the smartphone also rewired human behavior in ways that troubled researchers: average screen time exceeded four hours per day, attention spans shortened, and social media platforms optimized for addiction. The device that connected the world also, paradoxically, made many people feel more isolated than ever.",
    "facts": [
      "By 2019, there were approximately 3.5 billion smartphone users worldwide — more than half the world's population had a supercomputer in their pocket",
      "Kenya's M-Pesa mobile money service processed more transactions per year than PayPal, transforming financial inclusion in Africa without traditional banking infrastructure",
      "The average smartphone in 2019 had more computing power than NASA's entire mission control system used during the Apollo 11 Moon landing"
    ],
    "source": "Wu, T. (2016). The Attention Merchants: The Epic Scramble to Get Inside Our Heads. Alfred A. Knopf.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/4/44/IPhone_6s_Rose_Gold.png",
    "imageAlt": "A modern smartphone, the device that transformed global communication and computing",
    "imageCredit": "Wikimedia Commons"
  },
  {
    "date": "2016 CE",
    "title": "Brexit: Britain Votes to Leave and Shocks the World",
    "brief": "By a margin of 3.8%, British voters choose to leave the European Union — and nobody, including the winners, seems to have a plan.",
    "detail": "On June 23, 2016, the United Kingdom held a referendum on its membership in the European Union. The result — 51.9% to 48.1% in favor of leaving — stunned markets, politicians, and even many of the Leave campaign's own leaders. The British pound suffered its largest single-day drop in history. Prime Minister David Cameron, who had called the referendum confident Remain would win, resigned the following morning. The Brexit vote was driven by a volatile mix of immigration concerns, economic anxiety, sovereignty arguments, and nostalgia for a pre-EU Britain. But the campaign was also marked by misinformation — most notoriously, the claim that the UK sent £350 million per week to the EU that could instead fund the National Health Service. The actual departure took four years of bitter negotiations, three prime ministers, and multiple parliamentary crises. The UK formally left on January 31, 2020. Brexit reshaped not just British politics but the European project itself, demonstrating that the trajectory of integration was not inevitable and that populist movements could reverse decades of institutional progress.",
    "facts": [
      "The Leave campaign's famous red bus claimed the UK sent £350 million per week to the EU — the actual figure was roughly half that after the UK's rebate and EU spending in Britain",
      "Google Trends showed that the most searched question in the UK the morning after the vote was \"What is the EU?\" — suggesting many voters did not fully understand what they had voted on",
      "Scotland and Northern Ireland voted to Remain, while England and Wales voted to Leave — reviving debates about Scottish independence and Irish reunification"
    ],
    "source": "Shipman, T. (2016). All Out War: The Full Story of How Brexit Sank Britain's Political Class. William Collins.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/0/0f/Brexit_Protestors.jpg",
    "imageAlt": "Protesters demonstrating outside the Houses of Parliament during the Brexit debate",
    "imageCredit": "Wikimedia Commons"
  },
  {
    "date": "2011 – 2020 CE",
    "title": "Syria's Agony: The War That Broke the World's Conscience",
    "brief": "A peaceful protest against a dictator spirals into a civil war that kills 500,000 people, displaces 12 million, and reshapes global politics.",
    "detail": "In March 2011, teenagers in the Syrian city of Daraa spray-painted anti-government graffiti inspired by the Arab Spring. They were arrested and tortured. When their families protested, security forces opened fire. What began as a demand for basic dignity escalated into the most destructive conflict of the 21st century. President Bashar al-Assad's regime used barrel bombs, chemical weapons, and siege warfare against its own citizens. Opposition groups fragmented into hundreds of factions. ISIS exploited the chaos to seize territory. Russia intervened militarily in 2015 to save Assad. Turkey, Iran, Saudi Arabia, and the United States all pursued conflicting agendas on Syrian soil. The human cost was catastrophic: over 500,000 killed, 6.8 million internally displaced, and 5.6 million refugees — the largest displacement crisis since World War II. The 2015 European migration crisis, fueled largely by Syrian refugees, reshaped European politics and contributed to the rise of far-right movements across the continent. Syria demonstrated that the \"Responsibility to Protect\" doctrine adopted after Rwanda was, in practice, unenforceable.",
    "facts": [
      "The Syrian conflict began when security forces arrested and tortured teenagers for spray-painting anti-government graffiti — the oldest was 15 years old",
      "Assad's regime used chemical weapons against civilians multiple times, including a sarin gas attack on Ghouta in 2013 that killed over 1,400 people, including hundreds of children",
      "Syria produced more refugees than any other country in the 21st century — by 2020, over 5.6 million Syrians had fled to neighboring countries and Europe"
    ],
    "source": "Yassin-Kassab, R. & Al-Shami, L. (2016). Burning Country: Syrians in Revolution and War. Pluto Press.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/e/e5/Azaz_Syria_during_the_Syrian_Civil_War.jpg",
    "imageAlt": "Destruction in Azaz, Syria, during the Syrian Civil War",
    "imageCredit": "Wikimedia Commons"
  },
  {
    "date": "2000 – 2020 CE",
    "title": "China's Rise: The Workshop of the World Becomes a Superpower",
    "brief": "In two decades, China lifts 800 million people out of poverty, becomes the world's second-largest economy, and challenges American dominance.",
    "detail": "China's admission to the World Trade Organization in 2001 accelerated a transformation without precedent in human history. Between 2000 and 2020, China's GDP grew from $1.2 trillion to $14.7 trillion — a twelve-fold increase. More than 800 million people were lifted out of poverty. China poured more concrete in three years (2011-2013) than the United States used in the entire 20th century. It built the world's largest high-speed rail network, the world's longest sea-crossing bridge, and cities of 10 million people that barely existed two decades earlier. But China's rise also brought tensions. Its Belt and Road Initiative extended influence across Asia, Africa, and Europe. Its military buildup, including artificial islands in the South China Sea, alarmed its neighbors. Its treatment of Uyghur Muslims in Xinjiang drew international condemnation. The \"Made in China 2025\" industrial policy explicitly targeted technological dominance in AI, robotics, and semiconductors. By 2020, the question was no longer whether China would challenge American supremacy, but how — and whether the transition would be peaceful.",
    "facts": [
      "China poured more concrete in three years (2011-2013) than the United States used in the entire 20th century — approximately 6.6 gigatons versus 4.5 gigatons",
      "Over 800 million Chinese citizens were lifted out of extreme poverty between 1980 and 2020 — the largest poverty reduction in human history",
      "China's high-speed rail network grew from zero in 2007 to over 42,000 kilometers by 2023 — longer than the rest of the world's high-speed rail combined"
    ],
    "source": "Economy, E. C. (2018). The Third Revolution: Xi Jinping and the New Chinese State. Oxford University Press.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/e/ef/Shanghai_skyline_from_the_bund.jpg",
    "imageAlt": "Shanghai's skyline, symbol of China's rapid economic transformation and modernization",
    "imageCredit": "Wikimedia Commons"
  },
  {
    "date": "1998 CE",
    "title": "Google: The Library of Everything",
    "brief": "Two Stanford PhD students build a search engine in a garage and create the most powerful gateway to human knowledge ever conceived.",
    "detail": "In September 1998, Larry Page and Sergey Brin incorporated Google in a garage in Menlo Park, California. Their breakthrough was PageRank, an algorithm that ranked web pages based on how many other pages linked to them — treating the web's hyperlink structure as a vast popularity contest. The idea was elegantly simple and devastatingly effective. Within a few years, Google had become a verb. \"To google\" meant to search for information, and the company processed over 3.5 billion searches per day by 2019. Google's ambition — \"to organize the world's information and make it universally accessible\" — was breathtaking in scope. Google Maps replaced paper atlases. Google Scholar democratized academic research. Gmail offered a gigabyte of free email when competitors offered megabytes. YouTube, acquired in 2006, became the world's second-largest search engine. But Google's dominance also raised profound questions about power: a single company controlled what billions of people found when they searched for information, creating filter bubbles and concentrating unprecedented influence over human knowledge.",
    "facts": [
      "Google's first server was housed in a case made of Lego bricks at Stanford University — it is now on display at the Computer History Museum",
      "The name \"Google\" is a misspelling of \"googol\" (10^100) — chosen to represent the massive amount of information the search engine aimed to organize",
      "By 2020, Google processed over 8.5 billion searches per day — more queries in a single day than the total number of searches conducted in all of 1998"
    ],
    "source": "Levy, S. (2011). In the Plex: How Google Thinks, Works, and Shapes Our Lives. Simon & Schuster.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg",
    "imageAlt": "The Google logo, representing the world's dominant search engine and information gateway",
    "imageCredit": "Wikimedia Commons"
  },
  {
    "date": "2006 CE",
    "title": "Twitter: The World's Town Square (For Better and Worse)",
    "brief": "A 140-character messaging service becomes the nerve center of global news, activism, and political chaos.",
    "detail": "When Jack Dorsey sent the first tweet on March 21, 2006 — \"just setting up my twttr\" — nobody imagined the platform would help topple dictators, elect presidents, and accelerate global information warfare. Twitter's radical simplicity — 140 characters, chronological timeline, open by default — made it fundamentally different from Facebook's walled garden. Anyone could address anyone. A protester in Cairo could reach a journalist in New York instantly. Presidents could bypass media entirely and speak directly to millions. The platform became indispensable during breaking news: the 2009 Iranian Green Movement, the 2011 Arab Spring, and the 2013 Boston Marathon bombing all played out on Twitter in real time. But the same features that amplified democratic voices also amplified disinformation, harassment, and extremism. Bot networks weaponized the platform for political manipulation. The distinction between news, opinion, and propaganda blurred beyond recognition. Twitter demonstrated a profound truth about communication technology: tools that democratize speech also democratize lies.",
    "facts": [
      "The first tweet, sent by Jack Dorsey on March 21, 2006, read \"just setting up my twttr\" — it was sold as an NFT in 2021 for $2.9 million",
      "Twitter's original 140-character limit was imposed by SMS text message constraints — it was doubled to 280 characters in 2017",
      "During the 2009 Iranian protests, the U.S. State Department asked Twitter to delay scheduled maintenance so that Iranian protesters could continue using the platform"
    ],
    "source": "Bilton, N. (2013). Hatching Twitter: A True Story of Money, Power, Friendship, and Betrayal. Portfolio.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/6/6f/Logo_of_Twitter.svg",
    "imageAlt": "The Twitter bird logo, symbol of the microblogging platform that reshaped global communication",
    "imageCredit": "Wikimedia Commons"
  },
  {
    "date": "2019 CE",
    "title": "Greta Thunberg: A Teenager Shames the World",
    "brief": "A 15-year-old with Asperger's sits alone outside the Swedish parliament with a hand-painted sign — and ignites a global climate movement.",
    "detail": "On August 20, 2018, Greta Thunberg, a 15-year-old Swedish student, sat outside the Riksdag in Stockholm with a sign reading \"Skolstrejk for klimatet\" — School Strike for Climate. She would sit there every Friday, alone at first, then joined by others. By September 2019, an estimated 7.6 million people across 185 countries had joined the Global Climate Strike, making it the largest climate demonstration in history. Thunberg's power came from her bluntness. \"How dare you,\" she told world leaders at the United Nations, her voice trembling with fury. \"You have stolen my dreams and my childhood with your empty words.\" Her Asperger's syndrome, which she called her \"superpower,\" gave her an uncompromising directness that cut through political rhetoric. She crossed the Atlantic in a zero-emissions sailboat rather than fly. She was named Time's Person of the Year at 16 — the youngest ever. Critics dismissed her as naive; supporters saw her as the moral conscience of a generation watching its future burn.",
    "facts": [
      "Thunberg was diagnosed with Asperger's syndrome, OCD, and selective mutism — she has called Asperger's her \"superpower\" because it makes her see the world in black and white on moral issues",
      "The September 2019 Global Climate Strike involved an estimated 7.6 million participants across 185 countries — the largest climate protest in history",
      "Thunberg sailed across the Atlantic on a zero-emissions racing yacht to attend the UN Climate Action Summit, refusing to fly due to aviation's carbon emissions"
    ],
    "source": "Thunberg, G. (2019). No One Is Too Small to Make a Difference. Penguin.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/0/09/Greta_Thunberg_7.jpg",
    "imageAlt": "Greta Thunberg, the Swedish climate activist who inspired a global youth movement",
    "imageCredit": "Wikimedia Commons"
  },
  {
    "date": "2020 CE",
    "title": "Black Lives Matter: Eight Minutes and Forty-Six Seconds",
    "brief": "The murder of George Floyd under a police officer's knee ignites the largest protest movement in American history.",
    "detail": "On May 25, 2020, Minneapolis police officer Derek Chauvin knelt on George Floyd's neck for nine minutes and 29 seconds during an arrest for allegedly using a counterfeit $20 bill. Floyd repeatedly said, \"I can't breathe.\" Bystander Darnella Frazier, then 17 years old, filmed the entire encounter on her phone. Floyd died. The video went viral. What followed was the largest protest movement in American history. Between 15 and 26 million Americans participated in demonstrations across all 50 states and over 60 countries. The protests occurred during the COVID-19 pandemic, with masked demonstrators filling streets that had been empty for months. The Black Lives Matter movement, founded in 2013 after the acquittal of Trayvon Martin's killer, became a global phenomenon. Statues of slave traders and colonists were toppled in the U.S. and Europe. Chauvin was convicted of murder in April 2021. But the movement's broader goals — systemic police reform, addressing structural racism — produced fierce political backlash. Floyd's murder became a Rorschach test for American society, revealing the depth of its racial divisions.",
    "facts": [
      "Darnella Frazier was 17 when she filmed George Floyd's murder on her phone — she was awarded a special Pulitzer Prize citation for her courage in documenting the killing",
      "Between 15 and 26 million Americans participated in BLM protests in June 2020, making it the largest protest movement in U.S. history — exceeding the 1960s civil rights marches",
      "During the protests, statues were toppled worldwide — including those of Confederate generals, slave trader Edward Colston in Bristol, and King Leopold II in Belgium"
    ],
    "source": "Lebron, C. J. (2017). The Making of Black Lives Matter: A Brief History of an Idea. Oxford University Press.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/0/08/George_Floyd_Memorial_June_21_2020.jpg",
    "imageAlt": "The George Floyd memorial in Minneapolis, site of his murder on May 25, 2020",
    "imageCredit": "Wikimedia Commons"
  },
  {
    "date": "2011 CE",
    "title": "Fukushima: The Disaster That Killed Nuclear's Future",
    "brief": "An earthquake, a tsunami, and three reactor meltdowns convince a generation that nuclear power is too dangerous to trust.",
    "detail": "On March 11, 2011, a magnitude 9.0 earthquake off the coast of Japan triggered a massive tsunami that struck the Fukushima Daiichi Nuclear Power Plant. The waves — up to 14 meters high — overwhelmed the plant's sea walls and knocked out the emergency cooling systems. Without cooling, three of the plant's six reactors melted down. Hydrogen explosions blew the roofs off reactor buildings. It was the worst nuclear accident since Chernobyl. Over 150,000 people were evacuated from the surrounding area. Radioactive water leaked into the Pacific Ocean. The economic cost exceeded $200 billion. Remarkably, no one died from radiation exposure — the deaths came from the evacuation itself, particularly among elderly residents. But the psychological and political impact was enormous. Japan shut down all 54 of its nuclear reactors. Germany announced it would phase out nuclear power entirely. The Fukushima disaster set back nuclear energy at precisely the moment when climate change made carbon-free electricity sources most urgently needed.",
    "facts": [
      "No one died from direct radiation exposure at Fukushima — but the hasty evacuation itself killed approximately 2,000 people, mostly elderly residents who died from stress and inadequate medical care",
      "Germany's decision to phase out all nuclear power after Fukushima led to increased reliance on coal and Russian natural gas — a decision that proved catastrophic after Russia invaded Ukraine",
      "Japan shut down all 54 of its nuclear reactors after Fukushima; by 2023, only 10 had been restarted, despite Japan having limited alternative energy sources"
    ],
    "source": "Lochbaum, D., Lyman, E., & Stranahan, S. Q. (2014). Fukushima: The Story of a Nuclear Disaster. The New Press.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/d/db/Fukushima_I_by_Digital_Globe_crop.jpg",
    "imageAlt": "Aerial view of the Fukushima Daiichi Nuclear Power Plant after the 2011 disaster",
    "imageCredit": "Wikimedia Commons"
  },
  {
    "date": "2000 – 2020 CE",
    "title": "Mars Rovers: Geology on Another World",
    "brief": "NASA sends robotic geologists to Mars, and they discover that the Red Planet was once wet, warm, and possibly alive.",
    "detail": "In 2004, NASA's twin rovers Spirit and Opportunity bounced onto the Martian surface in airbag-cushioned landers, beginning what was supposed to be a 90-day mission. Spirit lasted six years. Opportunity lasted fourteen — driving over 28 miles across the Martian landscape, the longest distance traveled by any off-Earth wheeled vehicle. Together, they found unambiguous evidence that liquid water had once flowed on Mars. In 2012, Curiosity — the size of a car, equipped with a laser and a chemistry lab — landed in Gale Crater and discovered organic molecules and seasonal methane fluctuations that could potentially indicate biological processes. In 2021, Perseverance landed with a helicopter named Ingenuity that achieved the first powered flight on another planet. Perseverance's primary mission was to collect rock samples for eventual return to Earth — samples that might contain evidence of ancient Martian life. The rovers transformed Mars from an abstract dot in the sky into a real place with weather, seasons, sunsets, and a geological history that increasingly resembled early Earth.",
    "facts": [
      "Opportunity's 90-day mission lasted 14 years and covered over 28 miles — its final transmission before a global dust storm ended its mission was poetically interpreted as \"My battery is low and it's getting dark\"",
      "Ingenuity, the Mars helicopter, was designed for five flights over 30 days — it completed 72 flights over three years before a rotor blade was damaged",
      "Perseverance carries a small piece of Martian meteorite that fell to Earth thousands of years ago — it is the first Mars sample to make a round trip"
    ],
    "source": "Squyres, S. (2005). Roving Mars: Spirit, Opportunity, and the Exploration of the Red Planet. Hyperion.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/f/f3/Curiosity_Self-Portrait_at_%27Big_Sky%27_Drilling_Site.jpg",
    "imageAlt": "NASA's Curiosity rover self-portrait on the surface of Mars",
    "imageCredit": "Wikimedia Commons"
  },
  {
    "date": "2005 – 2020 CE",
    "title": "Streaming Kills the Video Store: Netflix Rewrites Entertainment",
    "brief": "A DVD-by-mail service pivots to streaming and destroys the entire television industry's business model overnight.",
    "detail": "In 2005, Netflix was a DVD-by-mail service competing with Blockbuster, which had 9,000 stores worldwide. By 2020, Netflix had 200 million subscribers in 190 countries, and Blockbuster had been reduced to a single store in Bend, Oregon. The pivot came in 2007, when Netflix launched its streaming service. Initially offering a modest library of older content, the platform invested heavily in original programming starting with House of Cards in 2013. The model was simple and revolutionary: pay a flat monthly fee and watch whatever you want, whenever you want, with no commercials. Binge-watching became a cultural phenomenon. Netflix's recommendation algorithm, fed by viewing data from millions of users, knew what viewers wanted before they did. The streaming wars that followed drew Apple, Disney, Amazon, and HBO into a content spending arms race that exceeded $50 billion annually. The era of appointment television — when 80 million Americans watched the MASH finale on the same night in 1983 — was over. Entertainment had been atomized into billions of individual choices.",
    "facts": [
      "Blockbuster passed on the opportunity to buy Netflix for $50 million in 2000; by 2023, Netflix was worth over $150 billion and Blockbuster had one remaining store",
      "Netflix's first original series, House of Cards, was greenlit based on data showing that users who liked the British original also liked Kevin Spacey and David Fincher",
      "The word \"binge-watching\" was added to dictionaries in 2015, and Netflix reported that 61% of its users regularly watched 2-6 episodes of a show in one sitting"
    ],
    "source": "Keating, G. (2012). Netflixed: The Epic Battle for America's Eyeballs. Portfolio.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/0/0c/Netflix_2015_N_logo.svg",
    "imageAlt": "The Netflix logo, representing the streaming revolution that transformed entertainment",
    "imageCredit": "Wikimedia Commons"
  },
  {
    "date": "2010 – 2020 CE",
    "title": "The Renewable Energy Revolution Begins",
    "brief": "Solar panel costs plummet 89% in a decade, and the economics of energy production are permanently upended.",
    "detail": "In 2010, solar panels cost roughly $2.00 per watt and provided less than 1% of global electricity. By 2020, prices had plummeted to $0.20 per watt — an 89% decline that defied every mainstream energy forecast. The transformation was driven by manufacturing scale in China, technological improvements in silicon cell efficiency, and government subsidies that created markets large enough to drive costs down the learning curve. Wind power followed a similar trajectory, with offshore wind costs dropping 60% between 2012 and 2020. For the first time, building new renewable capacity became cheaper than running existing fossil fuel plants in much of the world. The International Energy Agency, which had systematically underestimated solar growth for two decades, finally acknowledged in 2020 that solar was the cheapest electricity in history. Battery storage costs fell 97% between 1991 and 2020, making intermittent renewables viable for baseload power. The energy transition was no longer a question of technology or economics — it was a question of political will and the speed at which entrenched interests could be overcome.",
    "facts": [
      "Solar panel costs fell 89% between 2010 and 2020 — the fastest cost decline for any energy technology in history",
      "The IEA consistently underestimated solar growth: its 2002 forecast predicted 2020 solar capacity would be 15 GW — actual capacity was over 700 GW, a 46-fold underestimate",
      "Battery costs fell from over $1,100 per kWh in 2010 to $137 per kWh in 2020 — making electric vehicles and grid storage economically viable for the first time"
    ],
    "source": "Sivaram, V. (2018). Taming the Sun: Innovations to Harness Solar Energy and Power the Planet. MIT Press.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/b/b8/Photovoltaik_Dachanlage_Hannover_-_Schwarze_Heide_-_1_MW.jpg",
    "imageAlt": "Large-scale solar panel installation, representing the renewable energy revolution",
    "imageCredit": "Wikimedia Commons"
  },
  {
    "date": "2014 CE",
    "title": "ISIS Declares a Caliphate and Terrorizes the World",
    "brief": "A jihadist group seizes territory the size of Great Britain, declares a medieval caliphate, and weaponizes social media for recruitment.",
    "detail": "In June 2014, fighters from the Islamic State of Iraq and Syria (ISIS) captured Mosul, Iraq's second-largest city, sending the Iraqi army — trained and equipped by the United States at a cost of $25 billion — fleeing in disarray. Days later, ISIS leader Abu Bakr al-Baghdadi declared a caliphate from Mosul's Great Mosque, claiming religious authority over all Muslims worldwide. At its peak, ISIS controlled territory the size of Great Britain, governing approximately 8 million people with medieval brutality — beheadings, slavery, the destruction of ancient archaeological sites, and the genocide of the Yazidi people. But ISIS was also terrifyingly modern: it recruited fighters through slickly produced social media content, inspiring lone-wolf attacks from Paris to San Bernardino to Nice. An international coalition including the U.S., Russia, Kurdish forces, and the Iraqi military gradually recaptured ISIS territory. By 2019, the caliphate had collapsed and Baghdadi was dead. But the ideology persisted, and the conditions that created ISIS — sectarian governance, economic desperation, and power vacuums — remained unresolved.",
    "facts": [
      "ISIS recruited over 40,000 foreign fighters from more than 110 countries, making it the largest transnational jihadist mobilization in modern history",
      "The group systematically destroyed irreplaceable archaeological sites, including parts of Palmyra and the ancient Assyrian city of Nimrud — cultural heritage dating back 3,000 years",
      "The Yazidi genocide by ISIS involved the murder of 5,000 Yazidi men and the enslavement of 7,000 Yazidi women and girls — recognized as genocide by multiple countries and the United Nations"
    ],
    "source": "Warrick, J. (2015). Black Flags: The Rise of ISIS. Doubleday.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/3/3b/Destroyed_neighborhood_in_Raqqa.png",
    "imageAlt": "Destroyed buildings in Raqqa, Syria, following the battle to liberate the city from ISIS",
    "imageCredit": "Wikimedia Commons"
  },
  {
    "date": "2017 CE",
    "title": "AlphaGo: The Machine That Mastered the Most Complex Game",
    "brief": "An AI defeats the world champion at Go — a game with more possible positions than atoms in the universe — and does it with moves no human had ever imagined.",
    "detail": "In May 2017, AlphaGo, created by Google's DeepMind, defeated Ke Jie, the world's top-ranked Go player, three games to zero. Go, a 2,500-year-old Chinese board game, has more possible positions (10^170) than there are atoms in the observable universe (10^80). Brute-force computation, which had conquered chess, was impossible for Go. AlphaGo used deep neural networks trained on millions of human games, combined with reinforcement learning — playing itself millions of times and discovering strategies humans had never considered. In Game 2 of its earlier match against Korean champion Lee Sedol, AlphaGo played Move 37 — a placement so unusual that commentators initially thought it was a mistake. It turned out to be brilliant. Lee Sedol left the room for 15 minutes to compose himself. A machine had demonstrated something that felt disturbingly like creativity. Later, AlphaGo Zero surpassed AlphaGo after training entirely through self-play, with no human data at all — discovering three thousand years of human Go knowledge in three days and then going beyond it.",
    "facts": [
      "AlphaGo's \"Move 37\" in Game 2 against Lee Sedol was estimated to have a 1-in-10,000 probability of being played by a human — yet it proved decisive",
      "AlphaGo Zero, trained with no human data through pure self-play, defeated the original AlphaGo 100 games to zero — it rediscovered and surpassed all human knowledge of Go in three days",
      "After losing, Lee Sedol retired from professional Go, saying, \"Even if I become the number one, there is an entity that cannot be defeated\" — he was the only human to beat AlphaGo in a competitive game"
    ],
    "source": "Silver, D., Schrittwieser, J., Simonyan, K., et al. (2017). Mastering the game of Go without human knowledge. Nature, 550(7676), 354-359.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/2/2a/FloorGoban.JPG",
    "imageAlt": "A Go board, the ancient game mastered by DeepMind's AlphaGo artificial intelligence",
    "imageCredit": "Wikimedia Commons"
  },
  {
    "date": "2003 – 2011 CE",
    "title": "The Iraq War: Weapons That Weren't There",
    "brief": "The United States invades Iraq to destroy weapons of mass destruction that do not exist — and unleashes chaos that reshapes the Middle East.",
    "detail": "On March 20, 2003, the United States invaded Iraq based on claims that Saddam Hussein possessed weapons of mass destruction and had links to al-Qaeda. Both claims proved false. The initial invasion was swift — Baghdad fell within three weeks. President Bush declared \"Mission Accomplished\" on May 1, 2003. The real war was just beginning. The decision to disband the Iraqi army put 400,000 armed, trained men out of work overnight, fueling an insurgency that killed thousands. Sectarian violence between Sunnis and Shias tore the country apart. Abu Ghraib prison abuse photographs horrified the world. By the time the last U.S. combat troops left in 2011, over 4,400 Americans and an estimated 200,000-600,000 Iraqis had been killed. The war cost over $2 trillion. No weapons of mass destruction were ever found. The intelligence failure was later acknowledged by agencies themselves. The Iraq War destroyed American credibility, destabilized the Middle East, and created the conditions from which ISIS would later emerge.",
    "facts": [
      "Secretary of State Colin Powell's 2003 UN presentation about Iraqi WMDs, which he later called \"a blot on my record,\" was based on intelligence from a source codenamed \"Curveball\" who was later confirmed to be lying",
      "The decision to disband the Iraqi army under Paul Bremer's Order Number 2 put 400,000 armed men on the streets — many joined the insurgency and later ISIS",
      "The Iraq War cost the United States over $2 trillion and resulted in the deaths of over 4,400 American service members and an estimated 200,000+ Iraqi civilians"
    ],
    "source": "Ricks, T. E. (2006). Fiasco: The American Military Adventure in Iraq. Penguin Press.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/5/5b/Iraq_War_montage.png",
    "imageAlt": "Montage of images from the Iraq War showing military operations and their aftermath",
    "imageCredit": "Wikimedia Commons"
  },
  {
    "date": "2007 – 2009 CE",
    "title": "The Great Recession: Wall Street Breaks the World",
    "brief": "Banks build a house of cards from subprime mortgages, and when it collapses, it takes the global economy down with it.",
    "detail": "In September 2008, the investment bank Lehman Brothers filed for the largest bankruptcy in American history — $639 billion in assets, gone. The collapse was the climax of a financial crisis that had been building for years. Banks had created complex financial instruments — mortgage-backed securities and collateralized debt obligations — that spread the risk of bad American mortgages throughout the global financial system. When housing prices stopped rising, the entire edifice collapsed. The contagion was instant: banks stopped lending, credit markets froze, and the global economy plunged into the worst recession since the 1930s. The U.S. government bailed out banks with $700 billion in taxpayer money. The Federal Reserve cut interest rates to zero. Globally, the crisis wiped out $2 trillion in economic growth and cost an estimated 30 million jobs. The political fallout was equally devastating: the perception that banks were bailed out while ordinary people lost their homes fueled populist rage that would reshape politics for the next decade, from Occupy Wall Street to Brexit to the election of Donald Trump.",
    "facts": [
      "Lehman Brothers' $639 billion bankruptcy was the largest in American history — the firm had survived the Civil War, two World Wars, and the Great Depression before being destroyed by subprime mortgages",
      "The financial crisis cost the global economy an estimated $22 trillion in lost economic output and wiped out approximately 30 million jobs worldwide",
      "Not a single senior Wall Street executive went to prison for the crisis — a fact that fueled the Occupy Wall Street movement and widespread public rage at financial institutions"
    ],
    "source": "Tooze, A. (2018). Crashed: How a Decade of Financial Crises Changed the World. Viking.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/7/75/Lehman_Brothers_Times_Square_by_David_Shankbone.jpg",
    "imageAlt": "The Lehman Brothers headquarters in New York City, whose collapse triggered the 2008 financial crisis",
    "imageCredit": "Wikimedia Commons"
  },
  {
    "date": "2010 CE",
    "title": "The Deepwater Horizon: The Gulf Bleeds Oil",
    "brief": "An offshore drilling rig explodes, kills eleven workers, and produces the worst environmental disaster in American history.",
    "detail": "On April 20, 2010, the Deepwater Horizon drilling rig, operated by BP in the Gulf of Mexico, suffered a blowout that killed eleven workers and triggered the largest marine oil spill in history. For 87 days, oil gushed from the wellhead a mile beneath the surface at a rate of roughly 62,000 barrels per day. An estimated 4.9 million barrels of crude oil contaminated the Gulf before the well was finally capped on July 15, 2010. The spill devastated marine ecosystems, killed thousands of birds and marine animals, and crippled the Gulf fishing and tourism industries. The cleanup cost BP over $65 billion in penalties, cleanup costs, and legal settlements — the largest corporate environmental fine in history. Investigations revealed a pattern of cost-cutting and ignored safety warnings. The blowout preventer, the device of last resort designed to seal the well in an emergency, failed catastrophically. The Deepwater Horizon disaster became a symbol of the environmental costs of deep-sea oil extraction and intensified debates about offshore drilling regulation.",
    "facts": [
      "The well leaked for 87 consecutive days, releasing an estimated 4.9 million barrels of oil into the Gulf of Mexico — visible from space as a slick covering 57,500 square miles",
      "BP's total costs from the disaster exceeded $65 billion — the largest environmental penalty in corporate history",
      "Despite the disaster, the number of deepwater drilling permits in the Gulf of Mexico has returned to pre-spill levels, raising concerns about whether lessons were truly learned"
    ],
    "source": "National Commission on the BP Deepwater Horizon Oil Spill and Offshore Drilling (2011). Deep Water: The Gulf Oil Disaster and the Future of Offshore Drilling. Government Printing Office.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/8/8b/Deepwater_Horizon_offshore_drilling_unit_on_fire_2010.jpg",
    "imageAlt": "The Deepwater Horizon oil rig on fire in the Gulf of Mexico, April 2010",
    "imageCredit": "Wikimedia Commons"
  },
  {
    "date": "1994 – 2020 CE",
    "title": "Mapping the Ocean Floor: Earth's Last Frontier",
    "brief": "Scientists discover that we know more about the surface of Mars than the bottom of our own oceans — and begin to change that.",
    "detail": "In the early 2000s, a startling fact became widely known: humans had mapped the surface of Mars in greater detail than the ocean floors of Earth. Less than 5% of the ocean floor had been surveyed with modern sonar technology. The rest — covering over 60% of Earth's surface — was essentially unknown. The Nippon Foundation-GEBCO Seabed 2030 project, launched in 2017, set an ambitious goal: to map the entire ocean floor by 2030. Multibeam sonar systems mounted on research vessels, autonomous underwater vehicles, and even commercial ships began filling in the blank spaces on the map. The discoveries were remarkable: underwater mountain ranges longer than the Andes, volcanic hotspots, deep-sea ecosystems thriving in complete darkness around hydrothermal vents, and vast plains of manganese nodules. Ocean mapping also proved essential for climate science, submarine cable routing, tsunami prediction, and understanding ocean currents that regulate global temperature. By 2023, approximately 25% of the ocean floor had been mapped to modern standards — a dramatic improvement, but a reminder of how much of our own planet remains unexplored.",
    "facts": [
      "As of 2023, approximately 25% of the ocean floor has been mapped to modern standards — meaning 75% of Earth's underwater surface remains less well-known than the surface of Mars",
      "The deepest point on Earth, the Challenger Deep in the Mariana Trench at 36,070 feet, has been visited by fewer humans (22 as of 2024) than have walked on the Moon (12)",
      "Hydrothermal vents discovered on the ocean floor support entire ecosystems based on chemosynthesis rather than sunlight — challenging fundamental assumptions about where life can exist"
    ],
    "source": "Broad, W. J. (1997). The Universe Below: Discovering the Secrets of the Deep Sea. Simon & Schuster.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/d/d4/Elevation.jpg",
    "imageAlt": "Bathymetric map showing the ocean floor topography and underwater mountain ranges",
    "imageCredit": "Wikimedia Commons"
  },
  {
    "date": "2010 – 2020 CE",
    "title": "Quantum Computing: The Impossible Machine Inches Closer",
    "brief": "Scientists begin building computers that harness quantum mechanics — machines that could crack every code on Earth or solve problems classical computers never will.",
    "detail": "In October 2019, Google announced that its 53-qubit quantum processor, Sycamore, had achieved \"quantum supremacy\" — performing a specific calculation in 200 seconds that would take the world's fastest classical supercomputer 10,000 years. IBM disputed the claim, arguing a classical computer could do it in 2.5 days. The debate illustrated both the promise and the hype surrounding quantum computing. Unlike classical computers, which process information as bits (0 or 1), quantum computers use qubits that can exist in superposition — simultaneously 0 and 1 — and can be entangled with each other, enabling certain calculations at speeds that scale exponentially. The potential applications were extraordinary: simulating molecular interactions for drug discovery, optimizing complex logistics, cracking current encryption schemes, and modeling climate systems with unprecedented accuracy. But quantum computers were also extraordinarily fragile, requiring temperatures colder than outer space and isolation from any electromagnetic interference. By 2020, practical quantum computers remained years away, but the race between Google, IBM, Microsoft, and Chinese competitors was intensifying.",
    "facts": [
      "Google's Sycamore processor performed a calculation in 200 seconds that Google claimed would take a classical supercomputer 10,000 years — IBM disputed this, saying 2.5 days",
      "Quantum computers must operate at temperatures near absolute zero (-273C) — colder than outer space — because any thermal noise destroys the delicate quantum states",
      "A sufficiently powerful quantum computer could break RSA encryption, which secures most internet transactions — spurring a race to develop \"quantum-safe\" cryptography before it's too late"
    ],
    "source": "Aaronson, S. (2013). Quantum Computing Since Democritus. Cambridge University Press.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/6/6e/Google_Sycamore.jpg",
    "imageAlt": "Google's Sycamore quantum processor, the chip that achieved quantum supremacy in 2019",
    "imageCredit": "Wikimedia Commons"
  }
];
