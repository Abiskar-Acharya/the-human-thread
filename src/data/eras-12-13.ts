import { Era } from './eras-1-4';

export const erasGroup4: Era[] = [
  // ═══════════════════════════════════════════════════════════════════
  // ERA 12: DIGITAL AGE (1990 – 2020 CE)
  // ═══════════════════════════════════════════════════════════════════
  {
    id: 12,
    name: 'Digital Age',
    number: '12',
    color: '#5b8fd4',
    accent: '#3a70b8',
    period: '1990 – 2020 CE',
    tagline: 'Three decades that connected eight billion minds',
    narrative:
      'The World Wide Web transforms from a curiosity into the nervous system of human civilization. Social media rewires how we form relationships, consume information, and organize politically. The smartphone puts a supercomputer in every pocket. Genomics, AI, and climate science force humanity to confront both its greatest powers and gravest threats.',
    stats: [
      { label: 'Internet Users', value: '4.5B' },
      { label: 'Smartphones', value: '6.5B' },
      { label: 'Data Created', value: '40ZB/yr' },
    ],
    events: [
      {
        date: '1991 CE',
        title: 'The Web Goes Live and Nothing Will Ever Be the Same',
        brief:
          'A physicist at CERN quietly publishes the first website -- and accidentally rewires civilization.',
        detail:
          'On August 6, 1991, Tim Berners-Lee posted a short summary of the World Wide Web project on the alt.hypertext newsgroup, inviting collaborators to try his new system. The first website, hosted on a NeXT computer at CERN, explained how to create web pages and set up servers. Berners-Lee had spent two years building the foundational protocols -- HTTP, HTML, and URLs -- that would become the plumbing of modern life. What made his invention revolutionary was not just the technology but the decision to give it away for free. CERN formally released the World Wide Web into the public domain in 1993, ensuring no corporation or government could own it. Within a decade, the web had transformed commerce, communication, politics, and entertainment. Berners-Lee later reflected that the web\'s openness was its greatest feature and its greatest vulnerability.',
        facts: [
          'The first web server had a handwritten note taped to it reading "This machine is a server. DO NOT POWER IT DOWN!!"',
          'Berners-Lee originally proposed the project under the name "Mesh" before settling on "World Wide Web"',
          'The first web browser was also a web editor -- Berners-Lee envisioned the web as a two-way medium from day one',
        ],
        source:
          'Berners-Lee, T. (1999). Weaving the Web: The Original Design and Ultimate Destiny of the World Wide Web. HarperCollins.',
        image: "/images/events/era-12/first-web-server.webp",
        imageAlt: "Tim Berners-Lee's NeXT computer at CERN, the first web server, with its famous do-not-power-down label",
        imageCredit: "Wikimedia Commons",
        connections: [
          { targetEraId: 13, targetEventIndex: 2, label: "Network infrastructure enabled transformation" },
        ],
      },
      {
        date: '2003 CE',
        title: 'Reading Our Own Source Code: The Human Genome Decoded',
        brief:
          'Thirteen years and three billion base pairs later, humanity finally holds the blueprint of itself.',
        detail:
          'In April 2003, the International Human Genome Project announced it had successfully sequenced 99% of the human genome to 99.99% accuracy -- two years ahead of schedule. The $2.7 billion effort, involving twenty institutions across six countries, revealed that humans possess roughly 20,500 protein-coding genes, far fewer than the 100,000 scientists had predicted. The genome turned out to be stranger than anyone imagined: only about 1.5% of our DNA codes for proteins, while vast stretches of so-called "junk DNA" were later found to play crucial regulatory roles. The project catalyzed an entirely new approach to medicine. Diseases could now be understood at their molecular roots. The cost of sequencing a genome plummeted from billions to under a thousand dollars within two decades, democratizing access to genetic information and launching the era of personalized medicine.',
        facts: [
          'Humans share 60% of their genes with bananas and 98.7% with chimpanzees',
          'The printed genome would fill 200 volumes the size of a Manhattan phone book, each with 1,000 pages',
          'Craig Venter secretly used his own DNA as one of the primary samples in the private sequencing effort',
        ],
        source:
          'International Human Genome Sequencing Consortium (2004). Finishing the euchromatic sequence of the human genome. Nature, 431(7011), 931-945.',
      },
      {
        date: '2004 CE',
        title: 'TheFacebook: A Dorm Room Experiment That Ate the World',
        brief:
          'What started as a Harvard hot-or-not clone became the largest social experiment in human history.',
        detail:
          'When Mark Zuckerberg launched "TheFacebook" from his Harvard dorm room on February 4, 2004, he was solving a narrow problem: Harvard lacked a unified student directory. Within 24 hours, between 1,200 and 1,500 Harvard students had signed up. By June, it had spread to thirty campuses. The platform tapped into something primal -- the human need for social validation, connection, and voyeurism. By 2012, Facebook had one billion monthly active users, making it the largest voluntary gathering of humans in history. But the platform\'s engagement-driven algorithms would prove to be a double-edged sword. The same tools that reunited long-lost friends also amplified misinformation, enabled foreign election interference, and contributed to a global mental health crisis among teenagers. Facebook\'s journey from dorm-room project to civilization-scale infrastructure became the defining cautionary tale of the digital age.',
        facts: [
          'The original Facebook required a Harvard .edu email address and listed users\' class schedules so people could stalk their crushes',
          'Zuckerberg was sued by Cameron and Tyler Winklevoss, receiving a $65 million settlement that they invested into Bitcoin',
          'By 2021, Facebook had more monthly active users than any single country has citizens, including China and India',
        ],
        source:
          'Kirkpatrick, D. (2010). The Facebook Effect: The Inside Story of the Company That Is Connecting the World. Simon & Schuster.',
      },
      {
        date: '2007 CE',
        title: 'Steve Jobs Pulls a Rectangle from His Pocket and Changes Everything',
        brief:
          'The iPhone was not the first smartphone -- it was the first computer that people actually wanted to hold.',
        detail:
          'On January 9, 2007, Steve Jobs walked onto the Macworld stage and announced Apple was introducing three revolutionary products: a widescreen iPod, a mobile phone, and a breakthrough internet communicator. The audience cheered three separate times before Jobs revealed they were all the same device. The original iPhone had no app store, no copy-paste, no 3G, and a two-megapixel camera. None of that mattered. What the iPhone delivered was a capacitive touchscreen that felt like magic -- a piece of glass that responded to human fingers as if it understood intent. Within five years, the smartphone had become the most rapidly adopted consumer technology in human history, reaching one billion users faster than electricity, television, or the personal computer. The device fundamentally altered how humans navigate cities, form relationships, consume news, and experience boredom -- or rather, stopped experiencing it entirely.',
        facts: [
          'The original iPhone project was so secret within Apple that engineers worked on individual components without knowing what product they were building',
          'Nokia\'s chief strategist reportedly laughed at the iPhone\'s lack of a physical keyboard and predicted it would fail',
          'By 2020, the average American checked their smartphone 96 times per day -- once every ten waking minutes',
        ],
        source:
          'Merchant, B. (2017). The One Device: The Secret History of the iPhone. Little, Brown and Company.',
        image: "/images/events/era-12/iphone-steve-jobs.webp",
        imageAlt: "Steve Jobs on stage at Macworld 2007 introducing the original iPhone to the world",
        imageCredit: "Wikimedia Commons",
      },
      {
        date: '2011 CE',
        title: 'The Tweets That Toppled Dictators',
        brief:
          'When a Tunisian fruit vendor set himself on fire, social media carried the flames across an entire continent.',
        detail:
          'On December 17, 2010, Mohamed Bouazizi, a 26-year-old Tunisian street vendor, set himself ablaze outside a government building after police confiscated his cart and humiliated him. A cousin filmed the aftermath and posted it to Facebook. Within weeks, protests engulfed Tunisia, then Egypt, Libya, Yemen, Syria, and Bahrain. The Arab Spring became the first mass political uprising coordinated through social media. Twitter and Facebook did not cause the revolutions -- decades of corruption, unemployment, and repression did -- but they fundamentally changed their speed and shape. Protesters organized in real time, shared tactical information, and broadcast police brutality to global audiences. The Egyptian government\'s decision to shut off the internet on January 28, 2011, backfired spectacularly: it drove furious citizens into the streets. The movement demonstrated both social media\'s power to amplify dissent and its inability to build lasting democratic institutions.',
        facts: [
          'The Egyptian internet shutdown cost the country\'s economy an estimated $90 million in just five days',
          'A Google executive named Wael Ghonim administered the anonymous Facebook page that helped spark Egypt\'s revolution',
          'Tunisian president Ben Ali fled the country just 28 days after Bouazizi\'s self-immolation -- one of the fastest regime collapses in modern history',
        ],
        source:
          'Howard, P. N. & Hussain, M. M. (2013). Democracy\'s Fourth Wave? Digital Media and the Arab Spring. Oxford University Press.',
      },
      {
        date: '2012 CE',
        title: 'CRISPR: Biology Gets a Find-and-Replace Function',
        brief:
          'Two scientists discover that bacteria have been editing genes for billions of years -- and hand humanity the scissors.',
        detail:
          'In June 2012, Jennifer Doudna and Emmanuelle Charpentier published a paper in Science that would transform biology forever. They demonstrated that the CRISPR-Cas9 system -- a defense mechanism bacteria use to chop up invading viruses -- could be reprogrammed to cut any DNA sequence at any location in any organism. It was, effectively, a molecular word processor for the code of life. Previous gene-editing tools like zinc finger nucleases were expensive, slow, and required specialized expertise. CRISPR was cheap, fast, and accessible to any competent molecular biology lab. Within months, researchers worldwide were using it to edit genes in mice, flies, plants, and human cells. The implications were staggering: genetic diseases might be cured, crop yields could be revolutionized, and extinct species might be resurrected. But the technology also raised profound ethical questions about editing human embryos -- questions the scientific community is still grappling with.',
        facts: [
          'CRISPR sequences were first noticed in bacteria in 1987 by Japanese researcher Yoshizumi Ishino, but their function remained a mystery for two decades',
          'A single CRISPR experiment that once would have cost $5,000 with older tools can now be done for roughly $75',
          'In 2018, Chinese scientist He Jiankui shocked the world by using CRISPR to edit the genes of twin human embryos, resulting in criminal charges',
        ],
        source:
          'Jinek, M., Chylinski, K., Fonfara, I., Hauer, M., Doudna, J. A., & Charpentier, E. (2012). A programmable dual-RNA-guided DNA endonuclease in adaptive bacterial immunity. Science, 337(6096), 816-821.',
      },
      {
        date: '2015 CE',
        title: 'Paris: 196 Nations Agree the Planet Is on Fire',
        brief:
          'For the first time in history, virtually every country on Earth agrees on a single scientific fact -- and promises to act.',
        detail:
          'On December 12, 2015, after two weeks of grueling negotiations in the Paris suburb of Le Bourget, representatives from 196 nations adopted the most ambitious climate agreement in history. The Paris Agreement committed signatories to limiting global warming to well below 2 degrees Celsius above pre-industrial levels, with an aspirational target of 1.5 degrees. It was a diplomatic miracle built on a pragmatic compromise: instead of imposing binding emissions targets from above, each country would set its own "nationally determined contributions" and ratchet them upward every five years. The agreement was the culmination of decades of climate science, activism, and failed negotiations. Unlike the Kyoto Protocol, it included both developed and developing nations. French Foreign Minister Laurent Fabius brought down the gavel with tears in his eyes, declaring the agreement adopted. Whether the commitments would prove sufficient remained humanity\'s open question.',
        facts: [
          'The 1.5-degree target was added at the insistence of small island nations like the Marshall Islands, for whom 2 degrees means literal submersion',
          'The United States withdrew from the agreement under President Trump in 2017, then rejoined on President Biden\'s first day in office in 2021',
          'To meet Paris targets, global CO2 emissions need to drop roughly 7% per year -- a rate achieved only once, briefly, during the COVID-19 pandemic lockdowns',
        ],
        source:
          'Falkner, R. (2016). The Paris Agreement and the new logic of international climate politics. International Affairs, 92(5), 1107-1125.',
      },
      {
        date: '2017 CE',
        title: '#MeToo: Silence Breaks at Internet Scale',
        brief:
          'A hashtag becomes a reckoning, and millions of women say what they have always known.',
        detail:
          'On October 5, 2017, the New York Times published an investigation revealing decades of sexual harassment allegations against Hollywood producer Harvey Weinstein. Ten days later, actress Alyssa Milano tweeted: "If you\'ve been sexually harassed or assaulted write \'me too\' as a reply to this tweet." Within 24 hours, the hashtag had been used over 500,000 times. Within 48 hours, 4.7 million people had engaged with it on Facebook alone. The phrase itself was not new -- activist Tarana Burke had coined "Me Too" in 2006 to support survivors of sexual violence in underprivileged communities. But the viral moment transformed it into a global movement that toppled powerful men across entertainment, media, politics, and business. The movement exposed how institutions systematically protected perpetrators and silenced victims. It also sparked fierce debates about due process, power dynamics, and whether social media was the right venue for justice.',
        facts: [
          'Tarana Burke, who originated the phrase "Me Too" in 2006, was initially overlooked in media coverage until celebrities intervened to credit her',
          'Within two years, more than 200 prominent men had lost their jobs or positions due to #MeToo allegations',
          'The movement led to legislative changes in multiple countries, including France\'s ban on street harassment and new workplace protections across the EU',
        ],
        source:
          'Fileborn, B. & Loney-Howes, R. (Eds.) (2019). #MeToo and the Politics of Social Change. Palgrave Macmillan.',
      },
      {
        date: '2019 – 2020 CE',
        title: 'A Virus with No Passport Shuts Down the World',
        brief:
          'A novel coronavirus emerges in Wuhan and within months accomplishes what no army ever has -- closing every border on Earth simultaneously.',
        detail:
          'In late December 2019, doctors in Wuhan, China, noticed clusters of patients with a mysterious pneumonia. By January 2020, Chinese scientists had identified a novel coronavirus, SARS-CoV-2, and shared its genetic sequence with the world. By March, the World Health Organization declared a pandemic. What followed was unlike anything in living memory. Over 100 countries imposed lockdowns. Global air traffic dropped 60%. Schools closed for 1.6 billion children. The economic damage was staggering -- global GDP contracted 3.1% in 2020, the worst peacetime decline since the Great Depression. But COVID-19 also revealed humanity\'s capacity for rapid collective action. Scientists developed multiple effective vaccines in under a year, shattering the previous record of four years. The pandemic exposed every fault line in modern society: inequality, misinformation, political polarization, and the fragility of global supply chains.',
        facts: [
          'The genetic sequence of SARS-CoV-2 was shared publicly on January 11, 2020 -- and Moderna designed its mRNA vaccine candidate within just two days',
          'During peak lockdowns in April 2020, roughly 4.4 billion people -- more than half the world\'s population -- were under some form of movement restriction',
          'Global CO2 emissions dropped 6.4% in 2020, the largest single-year decline ever recorded, but rebounded almost entirely by 2021',
        ],
        source:
          'Horton, R. (2020). The COVID-19 Catastrophe: What\'s Gone Wrong and How to Stop It Happening Again. Polity Press.',
      },
      {
        date: '2015 – 2020 CE',
        title: 'SpaceX Lands a Rocket and Rewrites the Economics of Space',
        brief:
          'Everyone said you cannot land an orbital rocket on a barge in the ocean. Elon Musk said watch me.',
        detail:
          'On December 21, 2015, SpaceX\'s Falcon 9 rocket launched eleven satellites into orbit, then turned around and landed vertically at Cape Canaveral -- the first time an orbital-class booster had ever been recovered. It was a feat that NASA, Boeing, and Lockheed Martin had dismissed as impractical for decades. Within five years, SpaceX was routinely landing and reusing boosters, slashing the cost of reaching orbit from roughly $54,500 per kilogram on the Space Shuttle to under $2,720 on the Falcon 9. The company\'s Starlink constellation began deploying thousands of satellites to provide global broadband internet. Musk\'s larger ambition -- making humanity a multi-planetary species -- drove the development of Starship, the largest and most powerful rocket ever built. Love him or loathe him, SpaceX demonstrated that private enterprise could achieve what state space agencies had deemed impossible, fundamentally reshaping the space industry.',
        facts: [
          'SpaceX\'s first three Falcon 1 rocket launches all failed spectacularly, and the company was weeks from bankruptcy before the fourth launch succeeded in 2008',
          'A single Falcon 9 booster has been launched and landed over 20 times, something no other rocket has ever achieved',
          'By 2023, SpaceX was launching more mass to orbit than all other launch providers in the world combined',
        ],
        source:
          'Berger, E. (2021). Liftoff: Elon Musk and the Desperate Early Days That Launched SpaceX. William Morrow.',
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════════════
  // ERA 13: PRESENT DAY (2020 – 2026 CE)
  // ═══════════════════════════════════════════════════════════════════
  {
    id: 13,
    name: 'Present Day',
    number: '13',
    color: '#9b6bd4',
    accent: '#7a4ab0',
    period: '2020 – 2026 CE',
    tagline: 'The thread continues — and the needle is in our hands',
    narrative:
      'We stand at an inflection point unlike any in human history. Artificial intelligence is advancing faster than any previous technology. Climate change demands civilizational transformation. The choices made in these few years may echo for millennia -- just as the decisions of our ancestors in the Fertile Crescent still shape our world today.',
    stats: [
      { label: 'AI Parameters', value: '1T+' },
      { label: 'Global Temp', value: '+1.2\u00B0C' },
      { label: 'World Pop', value: '8B' },
    ],
    events: [
      {
        date: '2020 – 2021 CE',
        title: 'Vaccines at the Speed of Light: mRNA Rewrites Medicine',
        brief:
          'Scientists do in eleven months what used to take a decade -- and prove the doubters catastrophically wrong.',
        detail:
          'On December 11, 2020, less than a year after SARS-CoV-2 was identified, the FDA granted emergency use authorization to the Pfizer-BioNTech COVID-19 vaccine -- the fastest vaccine development in human history. The technology behind it, messenger RNA, had been considered a dead end for decades. Hungarian-born biochemist Katalin Kariko had spent her career championing mRNA therapeutics despite losing her faculty position, having grant applications rejected, and being demoted. Her breakthrough discovery with Drew Weissman -- that modifying a single nucleotide could prevent mRNA from triggering a fatal immune response -- made the vaccines possible. By mid-2021, over 3.5 billion doses had been administered worldwide. The mRNA platform proved not just a pandemic solution but a revolution: the same technology was soon being adapted for cancer vaccines, heart disease treatments, and therapies for rare genetic disorders.',
        facts: [
          'Katalin Kariko was demoted by the University of Pennsylvania in 1995 and took a pay cut rather than abandon mRNA research -- she won the Nobel Prize for it in 2023',
          'BioNTech designed its vaccine candidate in a single weekend in January 2020, before the virus had even spread outside China',
          'Operation Warp Speed invested $18 billion to manufacture vaccines before clinical trials were complete -- a gamble that saved an estimated millions of lives',
        ],
        source:
          'Polack, F. P., Thomas, S. J., Kitchin, N., et al. (2020). Safety and efficacy of the BNT162b2 mRNA Covid-19 vaccine. New England Journal of Medicine, 383(27), 2603-2615.',
      },
      {
        date: '2021 CE',
        title: 'Webb Telescope Unfolds and Looks Back to the Dawn of Time',
        brief:
          'A $10 billion origami masterpiece unfolds a million miles from Earth and immediately rewrites astronomy textbooks.',
        detail:
          'On December 25, 2021, the James Webb Space Telescope launched from French Guiana aboard an Ariane 5 rocket after 25 years of development, multiple near-cancellations, and cost overruns that ballooned from $1 billion to $10 billion. Over the next month, the telescope executed 344 single-point-of-failure deployments -- any one of which could have ended the mission -- including unfolding a tennis-court-sized sunshield just 25 micrometers thick. Every deployment succeeded. When the first full-color images were released on July 12, 2022, astronomers wept. Webb revealed galaxies that formed just 300 million years after the Big Bang, far earlier than models predicted. It detected carbon dioxide in an exoplanet atmosphere for the first time. It peered through dust clouds to reveal newborn stars in the Carina Nebula. Webb did not just see further -- it saw things that challenged fundamental assumptions about how the universe evolved.',
        facts: [
          'Webb\'s primary mirror is 6.5 meters across but had to fold to fit inside the rocket, deploying like a flower once in space',
          'The telescope operates at -233 degrees Celsius and is so sensitive it could detect the heat signature of a bumblebee on the Moon',
          'Webb discovered galaxies from just 300 million years after the Big Bang that were far more massive and mature than any theory predicted, creating a genuine crisis in cosmology',
        ],
        source:
          'Rigby, J. R., Perrin, M. D., McElwain, M. W., et al. (2023). The science performance of JWST as characterized in commissioning. Publications of the Astronomical Society of the Pacific, 135(1043), 048001.',
        image: "/images/events/era-13/webb-telescope-deep-field.webp",
        imageAlt: "Webb Space Telescope's first deep field image showing thousands of distant galaxies in unprecedented detail",
        imageCredit: "Wikimedia Commons",
      },
      {
        date: '2022 CE',
        title: 'ChatGPT: The Machine That Learned to Talk Back',
        brief:
          'An AI chatbot passes the Turing test in practice if not in theory -- and sixty million people show up in a week to see for themselves.',
        detail:
          'On November 30, 2022, OpenAI quietly released ChatGPT, a conversational AI system built on its GPT-3.5 large language model. Within five days, it had one million users. Within two months, 100 million -- making it the fastest-growing consumer application in history. The system could write essays, debug code, compose poetry, explain quantum physics to children, and pass the bar exam. It was also confidently wrong about easily verifiable facts, a tendency researchers called "hallucination." ChatGPT did not represent a single breakthrough but the culmination of decades of research in neural networks, transformer architectures, and reinforcement learning from human feedback. Its release triggered an AI arms race among tech giants, existential debates about artificial general intelligence, and immediate disruptions across education, journalism, programming, and creative industries. For the first time, millions of ordinary people had a direct, personal encounter with artificial intelligence -- and it felt like a threshold had been crossed.',
        facts: [
          'ChatGPT reached 100 million monthly active users in just two months; it took TikTok nine months and Instagram over two years to reach the same milestone',
          'GPT-4, released four months later, scored in the 90th percentile on the bar exam after GPT-3.5 scored in the 10th percentile',
          'OpenAI was originally founded as a nonprofit in 2015 with a $1 billion pledge; by 2023 it was valued at over $80 billion',
        ],
        source:
          'Bubeck, S., Chandrasekaran, V., Eldan, R., et al. (2023). Sparks of artificial general intelligence: Early experiments with GPT-4. arXiv preprint arXiv:2303.12712.',
        image: "/images/events/era-13/chatgpt-interface.webp",
        imageAlt: "The ChatGPT conversational interface that became the fastest-growing consumer application in history",
        imageCredit: "Wikimedia Commons",
      },
      {
        date: '2022 CE',
        title: 'War Returns to Europe: Russia Invades Ukraine',
        brief:
          'The largest land war in Europe since 1945 begins with a predawn missile barrage and shatters three decades of post-Cold War assumptions.',
        detail:
          'At 5:00 AM on February 24, 2022, Russian cruise missiles struck targets across Ukraine as 190,000 Russian troops crossed the border from three directions. Vladimir Putin expected Kyiv to fall within days. Instead, Ukrainian President Volodymyr Zelensky -- a former comedian with no military background -- refused a U.S. evacuation offer with the now-famous line, "I need ammunition, not a ride." Ukrainian resistance was ferocious and immediate. The Russian advance on Kyiv stalled, then reversed. What followed was a grinding war of attrition that killed tens of thousands, displaced millions, and reshaped the global order. Europe rapidly weaned itself off Russian gas. Finland and Sweden abandoned decades of neutrality to join NATO. Western nations shipped billions in advanced weaponry to Ukraine. The war demonstrated that large-scale conventional conflict had not become obsolete -- and that a democratic society could resist a nuclear superpower through sheer will.',
        facts: [
          'Zelensky\'s "I need ammunition, not a ride" response to the U.S. evacuation offer became the most quoted line of the 21st century within weeks',
          'Ukraine\'s defense was aided by commercial satellite imagery from Maxar Technologies and SpaceX\'s Starlink, marking the first war shaped by private space companies',
          'Russia\'s invasion caused global wheat prices to spike 50% within weeks, as Ukraine and Russia together produce nearly 30% of the world\'s wheat exports',
        ],
        source:
          'Plokhy, S. (2023). The Russo-Ukrainian War: The Return of History. W. W. Norton & Company.',
      },
      {
        date: '2020 CE',
        title: 'CRISPR Wins the Nobel and Gene Therapy Comes of Age',
        brief:
          'The Nobel committee honors the most consequential biological tool since PCR -- and the first patients begin to be cured.',
        detail:
          'On October 7, 2020, the Nobel Prize in Chemistry was awarded to Emmanuelle Charpentier and Jennifer Doudna for developing CRISPR-Cas9 gene editing -- just eight years after their landmark paper, an unusually fast recognition. But the real story was happening in clinics. In 2020, Victoria Gray, a Mississippi woman with sickle cell disease, became the first person in the United States to be treated with CRISPR-edited cells. Her debilitating pain crises, which had plagued her since childhood, vanished. By 2023, the FDA approved Casgevy, the first CRISPR-based therapy, for sickle cell disease and beta-thalassemia. The technology was also being tested against cancer, hereditary blindness, and high cholesterol. Gene therapy had been promised for decades and had been marred by setbacks, including a patient death in 1999 that froze the field for years. CRISPR finally delivered on the promise, turning science fiction into standard medical practice.',
        facts: [
          'Victoria Gray\'s fetal hemoglobin levels rose from less than 10% to nearly 50% after CRISPR treatment, effectively curing her sickle cell disease',
          'Doudna and Charpentier\'s Nobel was the first science Nobel awarded to two women without a male co-laureate',
          'The CRISPR-based therapy Casgevy costs approximately $2.2 million per patient, sparking fierce debates about healthcare equity',
        ],
        source:
          'Frangoul, H., Altshuler, D., Cappellini, M. D., et al. (2021). CRISPR-Cas9 gene editing for sickle cell disease and beta-thalassemia. New England Journal of Medicine, 384(3), 252-260.',
      },
      {
        date: '2020 – 2023 CE',
        title: 'The Chip Wars: Tiny Semiconductors Become Giant Weapons',
        brief:
          'The 21st century\'s most critical resource is not oil -- it is a sliver of silicon smaller than your fingernail.',
        detail:
          'When COVID-19 disrupted global supply chains in 2020, a hidden vulnerability was exposed: the world\'s most advanced semiconductors were manufactured almost exclusively by a single company, Taiwan Semiconductor Manufacturing Company, on an island claimed by China. The resulting chip shortage shut down automobile factories, delayed PlayStation shipments, and forced governments to confront an uncomfortable truth -- modern civilization runs on chips, and the supply chain was dangerously concentrated. The United States responded with the CHIPS and Science Act of 2022, committing $52.7 billion to domestic semiconductor manufacturing. The Netherlands restricted exports of ASML\'s extreme ultraviolet lithography machines, the only tools capable of making cutting-edge chips, effectively blocking China\'s advance. The chip wars reshaped geopolitics, transforming semiconductor policy from an obscure trade issue into a matter of national security as consequential as the nuclear arms race.',
        facts: [
          'TSMC manufactures over 90% of the world\'s most advanced semiconductors, making it arguably the most strategically important company on Earth',
          'ASML\'s EUV lithography machines cost $380 million each, weigh 180 tons, and require three Boeing 747s to ship',
          'A modern car contains up to 3,000 semiconductor chips; during the shortage, some automakers removed features like heated seats from vehicles to conserve chip supply',
        ],
        source:
          'Miller, C. (2022). Chip War: The Fight for the World\'s Most Critical Technology. Scribner.',
      },
      {
        date: '2023 CE',
        title: 'India Passes China: A Demographic Milestone for the Ages',
        brief:
          'For the first time in recorded history, China is no longer the world\'s most populous nation.',
        detail:
          'In April 2023, the United Nations confirmed that India had surpassed China as the world\'s most populous country, with an estimated 1.4286 billion people. The milestone was the culmination of diverging demographic trajectories decades in the making. China\'s one-child policy, enforced from 1980 to 2015, had dramatically slowed its population growth, while India\'s younger population continued to expand. The implications were enormous. India\'s median age was 28, compared to China\'s 39, giving it a potential demographic dividend of hundreds of millions of working-age adults entering the labor force over the coming decades. But this opportunity came with immense challenges: India needed to create 12 million new jobs annually, expand infrastructure, and manage urbanization on a scale no nation had ever attempted. The demographic crossing also symbolized a broader power shift in Asia -- one that would define 21st-century geopolitics.',
        facts: [
          'China\'s one-child policy prevented an estimated 400 million births and created a gender imbalance of roughly 30 million more men than women',
          'India adds the equivalent of Australia\'s entire population roughly every year',
          'Despite having the world\'s largest population, India\'s population density is still lower than Bangladesh, South Korea, and the Netherlands',
        ],
        source:
          'United Nations, Department of Economic and Social Affairs (2023). World Population Prospects 2022: Summary of Results. United Nations.',
      },
      {
        date: '2023 – 2024 CE',
        title: 'The Sun Wins: Renewable Energy Surpasses Coal',
        brief:
          'After two centuries of dominance, the dirtiest fossil fuel begins losing to sunlight and wind on pure economics.',
        detail:
          'In 2023, global renewable energy capacity additions hit a record 507 gigawatts, with solar alone accounting for three-quarters of the growth. For the first time, new solar installations were cheaper than operating existing coal plants in most of the world -- not just cheaper to build, but cheaper to run. The International Energy Agency declared that the world had entered the "age of solar" and projected renewables would surpass coal as the world\'s largest source of electricity generation by early 2025. China was the surprising engine of this transformation, installing more solar panels in 2023 than the entire world had installed in 2022. The economics had become irresistible: solar panel costs had fallen 99% since 1976, following a learning curve that showed no signs of flattening. The energy transition was no longer a matter of political will alone -- it was being driven by the relentless mathematics of declining costs.',
        facts: [
          'Solar energy costs have fallen 99% since 1976, from $106 per watt to less than $0.30 per watt',
          'China installed 217 gigawatts of solar capacity in 2023 alone -- more than the total installed solar capacity of any other country',
          'Despite record renewable growth, global CO2 emissions still hit an all-time high in 2023 because energy demand grew even faster',
        ],
        source:
          'International Energy Agency (2024). Renewables 2023: Analysis and Forecast to 2028. IEA Publications.',
      },
      {
        date: '2024 – 2025 CE',
        title: 'AI Learns to See, Hear, Reason, and Remember',
        brief:
          'Artificial intelligence leaps from clever text generator to multimodal reasoning system -- and the implications terrify and exhilarate in equal measure.',
        detail:
          'In 2024, artificial intelligence crossed a threshold that researchers had debated for years: large language models became genuinely multimodal, capable of processing and reasoning across text, images, audio, video, and code simultaneously. Google\'s Gemini, OpenAI\'s GPT-4o, and Anthropic\'s Claude demonstrated abilities that would have seemed fantastical just two years earlier -- analyzing medical images, writing and debugging complex software, tutoring students in real time, and conducting nuanced conversations that adapted to emotional tone. AI agents began performing multi-step tasks autonomously: booking travel, conducting research, writing and executing code. The technology\'s advance was so rapid that leading researchers publicly disagreed about whether artificial general intelligence was five years away or fifty. Governments scrambled to regulate systems they barely understood. Meanwhile, millions of knowledge workers began quietly incorporating AI into their daily workflows, initiating the largest shift in labor productivity since the industrial revolution.',
        facts: [
          'By 2025, an estimated 75% of knowledge workers were using AI tools at least weekly, with most adoption happening informally without employer awareness',
          'GPT-4o could process an image of a handwritten math problem, explain the solution verbally, and detect the student\'s frustration from their voice -- all simultaneously',
          'The compute required to train frontier AI models was doubling approximately every six months, outpacing Moore\'s Law by a factor of ten',
        ],
        source:
          'Anthropic (2024). The Claude Model Card and Evaluations. Anthropic Research Publications.',
      },
      {
        date: '2022 CE',
        title: 'Eight Billion and Counting: Humanity\'s Crowded Milestone',
        brief:
          'The global population hits a number so large it defies comprehension -- and the growth rate is finally slowing.',
        detail:
          'On November 15, 2022, the United Nations declared that the world\'s population had reached eight billion people. It had taken just twelve years to add the last billion -- but demographers noted that the growth rate was decelerating sharply. The global fertility rate had dropped from 5.0 children per woman in 1950 to 2.3 in 2022, approaching the 2.1 replacement level. The milestone prompted reflection on a remarkable arc: when the first humans left Africa roughly 70,000 years ago, the entire species numbered perhaps 10,000 individuals. It took until 1804 to reach one billion. The second billion arrived in 123 years. Each subsequent billion came faster, until the pace finally began to slow. The UN projected that global population would peak around 10.4 billion in the 2080s before beginning an unprecedented decline. Humanity\'s challenge was shifting from managing growth to managing aging and potential shrinkage.',
        facts: [
          'More than half of the projected growth to 10.4 billion will occur in just eight countries: Congo, Egypt, Ethiopia, India, Nigeria, Pakistan, the Philippines, and Tanzania',
          'South Korea\'s fertility rate dropped to 0.72 in 2023, the lowest ever recorded by any country -- far below the 2.1 replacement rate',
          'If the world\'s eight billion people stood shoulder to shoulder, they would fit within the city limits of Los Angeles',
        ],
        source:
          'Vollset, S. E., Goren, E., Yuan, C. W., et al. (2020). Fertility, mortality, migration, and population scenarios for 195 countries and territories from 2017 to 2100. The Lancet, 396(10258), 1285-1306.',
      },
    ],
  },
];
