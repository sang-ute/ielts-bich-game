/* Reading practice tests, built on the Reading tips slides.
 * Three passages that get harder (17 / 20 / 23 minutes, like the slides' time plan) and 40 questions in all.
 *
 * Each test: { id, title, level, minutes, paras: [[letter, text], ...], groups: [...] }
 * Group types:
 *   headings  list[] of headings; items {para, answer: index into list, why}
 *   info      "Which paragraph contains…"; items {s, answer: letter, why}
 *   tfng      items {s, answer: "TRUE" | "FALSE" | "NOT GIVEN", why}
 *   yng       same, with YES / NO / NOT GIVEN (the writer's views)
 *   mcq       items {q, options[], answer: index, why}
 *   complete  limit text + maxWords; items {q with {gap}, accept[], why}
 *   short     limit text + maxWords; items {q, accept[], why}
 * Accepted answers are compared in lower case, ignoring punctuation and apostrophes.
 */
window.READING_TESTS = [
  {
    id: "p1",
    title: "The Hillside Library",
    level: "Passage 1 · easier",
    minutes: 17,
    paras: [
      ["A", "When the Hillside Library opened in 1962, it was hardly a grand affair. The library occupied two rooms of an old post office on the town's main street, and its 3,000 books had all been donated by local residents. The first librarian, Grace Holloway, worked alone. She opened the doors three days a week and, according to her diary, often had fewer than ten visitors a day."],
      ["B", "Things changed quickly in the 1970s. A large car factory opened nearby, and the town's population doubled within a decade. To serve the many young families who arrived, a children's section was added in 1975. By 1990, however, the shelves were full, the rooms were dark and crowded, and readers often had to stand because there were not enough chairs."],
      ["C", "The answer was a new extension. In 1998, architect Mai Tran added a glass reading room to the back of the building. Her design used huge windows to let in natural light, and the walls were built with stone from the nearby hills so that the room would match the old post office. At first, some residents complained that the project was too expensive. Today, however, the reading room is the most popular part of the library, and it has won two national design prizes."],
      ["D", "Today the library holds over 80,000 books, but lending books is only part of what it does. Visitors can use free computers, borrow e-books and attend talks by local authors. Older residents can take free courses to learn how to use smartphones, and a homework club for teenagers runs from Monday to Friday, 3 to 6 p.m. The club is closed at weekends."],
      ["E", "The future is less certain. The town council has reduced the library's budget twice in the last five years, and opening hours have already been cut. Volunteers now do many jobs that paid staff once did. Even so, the head librarian is hopeful: the library plans to open a rooftop garden for reading in the summer, if it can raise enough money."]
    ],
    groups: [
      {
        type: "headings",
        instr: "Choose the correct heading for each paragraph from the list. There are more headings than paragraphs.",
        list: ["A building full of light", "Humble beginnings", "More than just books", "Running out of space", "Hopes and worries for the years ahead", "Famous writers who visited the library", "Why people stopped reading"],
        items: [
          { para: "A", answer: 1, why: "Two rooms, donated books, one librarian, fewer than ten visitors: a small, simple start." },
          { para: "B", answer: 3, why: "The town grew, and by 1990 “the shelves were full” and readers “had to stand”." },
          { para: "C", answer: 0, why: "The glass reading room with “huge windows to let in natural light”. Cost is only one detail." },
          { para: "D", answer: 2, why: "“Lending books is only part of what it does”: computers, e-books, talks, courses, a homework club." },
          { para: "E", answer: 4, why: "Worries (budget cuts, fewer hours) and a hope (a rooftop garden)." }
        ]
      },
      {
        type: "tfng",
        instr: "Do the statements agree with the information in the passage? Choose TRUE, FALSE or NOT GIVEN.",
        items: [
          { s: "The library's first books were given by people who lived in the town.", answer: "TRUE", why: "A: “its 3,000 books had all been donated by local residents”." },
          { s: "Grace Holloway had two assistants.", answer: "FALSE", why: "A: “Grace Holloway worked alone”." },
          { s: "The glass reading room cost more than planned.", answer: "NOT GIVEN", why: "C: some residents thought it was “too expensive”, but the text never compares the cost with a plan." },
          { s: "Teenagers can go to the homework club on Saturdays.", answer: "FALSE", why: "D: it runs Monday to Friday and “is closed at weekends”." }
        ]
      },
      {
        type: "complete",
        instr: "Complete the sentences.",
        limit: "NO MORE THAN TWO WORDS",
        maxWords: 2,
        items: [
          { q: "The library first opened in part of an old {gap}.", accept: ["post office"], why: "A: “two rooms of an old post office”." },
          { q: "A {gap} was added in 1975 for young families.", accept: ["children's section", "childrens section", "children section"], why: "B: “a children's section was added in 1975”." },
          { q: "The walls of the reading room were built with {gap} from the nearby hills.", accept: ["stone"], why: "C: “built with stone from the nearby hills”. One word is enough; the rest is already in the sentence." },
          { q: "Older residents can learn how to use {gap} on free courses.", accept: ["smartphones", "smart phones"], why: "D: “free courses to learn how to use smartphones”." }
        ]
      }
    ]
  },
  {
    id: "p2",
    title: "Why are bees disappearing?",
    level: "Passage 2 · medium",
    minutes: 20,
    paras: [
      ["A", "Walk through a farmer's field in early summer and you will probably hear the busy hum of bees. These small insects do far more than make honey. As they move from flower to flower collecting food, they carry pollen with them, which allows plants to produce fruit and seeds. Bees help pollinate about a third of the food crops we eat, including apples, almonds and coffee. Without them, many supermarket shelves would look very different."],
      ["B", "In many countries, however, bee numbers have fallen in recent decades. In the United States, beekeepers now lose around 40 percent of their colonies every year, far more than the 15 percent that was once considered normal. Wild bees, which receive much less attention than honeybees, may be in even greater danger: in Europe, nearly one in ten wild bee species now faces extinction."],
      ["C", "Scientists point to three main causes: pesticides, disease and habitat loss. A group of pesticides called neonicotinoids, widely used since the 1990s, does not always kill bees directly. Instead, even small amounts can damage their memory, so that they struggle to find their way back to the hive. In 2018, the European Union banned the outdoor use of three of these chemicals."],
      ["D", "Disease is the second problem. The varroa mite, a tiny parasite about the size of a pinhead, attaches itself to honeybees and feeds on them while spreading viruses. Originally found only in Asia, it has now reached almost every continent. Australia was long the last major country free of the mite, but it was discovered there in 2022."],
      ["E", "The third cause, habitat loss, may be the most serious of all. As farms grow larger and towns spread into the countryside, the wild flowers that bees depend on disappear. A single crop such as wheat or corn may cover hundreds of hectares, offering bees nothing to eat for most of the year. Researchers describe such areas as “green deserts”."],
      ["F", "There is some good news. Ordinary people can make a real difference by planting flowers, leaving parts of their gardens wild and avoiding chemical sprays. Some cities have turned roadsides and roundabouts into meadows, and in London more than 300 green roofs now provide food for insects. “Bees are not difficult to help,” says the ecologist Dr Lena Fischer. “They simply need food and somewhere safe to live.”"]
    ],
    groups: [
      {
        type: "info",
        instr: "Which paragraph contains the following information? You may use any letter more than once.",
        items: [
          { s: "an example of a country that got a bee disease recently", answer: "D", why: "D: the mite “was discovered” in Australia in 2022." },
          { s: "a comparison between a past and a present rate of loss", answer: "B", why: "B: 40 percent a year now, compared with the 15 percent “once considered normal”." },
          { s: "one person's view of what bees need", answer: "F", why: "F: Dr Lena Fischer: “They simply need food and somewhere safe to live.”" },
          { s: "a reason why very large farms are bad for bees", answer: "E", why: "E: one crop over hundreds of hectares offers “nothing to eat for most of the year”." },
          { s: "a list of foods that depend on bees", answer: "A", why: "A: “apples, almonds and coffee”." }
        ]
      },
      {
        type: "mcq",
        instr: "Choose the correct letter, A, B, C or D.",
        items: [
          { q: "According to paragraph C, neonicotinoids harm bees mainly by", options: ["killing them instantly.", "affecting their memory.", "destroying their hives.", "making their honey poisonous."], answer: 1, why: "C: they “do not always kill bees directly… even small amounts can damage their memory”. Option A copies a word from the text but says the opposite." },
          { q: "What happened in 2018?", options: ["The EU banned all pesticides.", "The EU stopped three chemicals being used outdoors.", "Scientists discovered neonicotinoids.", "The varroa mite reached Europe."], answer: 1, why: "C: “banned the outdoor use of three of these chemicals”. Not all pesticides." },
          { q: "The varroa mite", options: ["is a kind of virus.", "is still found only in Asia.", "feeds on honeybees.", "is larger than a bee."], answer: 2, why: "D: it “feeds on them while spreading viruses”. It spreads viruses; it isn't one. It was “originally” in Asia but has spread." },
          { q: "Researchers use the phrase “green deserts” for", options: ["areas with very little rain.", "large fields with only one crop.", "city parks without flowers.", "gardens that are left wild."], answer: 1, why: "E: “A single crop… may cover hundreds of hectares… Researchers describe such areas as green deserts”." }
        ]
      },
      {
        type: "complete",
        instr: "Complete the summary.",
        limit: "ONE WORD ONLY",
        maxWords: 1,
        items: [
          { q: "People can help bees by planting {gap},", accept: ["flowers"], why: "F: “planting flowers”." },
          { q: "by leaving parts of their gardens {gap}, and by avoiding chemical sprays.", accept: ["wild"], why: "F: “leaving parts of their gardens wild”." },
          { q: "Some cities have changed roadsides and roundabouts into {gap},", accept: ["meadows"], why: "F: “turned roadsides and roundabouts into meadows”." },
          { q: "and London now has more than 300 green {gap}.", accept: ["roofs"], why: "F: “more than 300 green roofs”. Check the spelling: roofs, not rooves." }
        ]
      }
    ]
  },
  {
    id: "p3",
    title: "Sharing bikes, sharing cities",
    level: "Passage 3 · harder",
    minutes: 23,
    paras: [
      ["A", "Many cities now offer bike-sharing schemes. Riders unlock a bike with an app, cycle across town and leave it at any station. The schemes cut traffic and help people stay fit. But the idea is not new, and its history contains as many failures as successes."],
      ["B", "The first scheme appeared in Amsterdam in 1965, when a group of activists painted fifty bicycles white and left them on the streets for anyone to use. Within weeks, most had been stolen or thrown into the canals, and the police removed the rest. Similar free schemes in other European cities in the 1990s ran into the same problem: when something costs nothing, few people take care of it."],
      ["C", "The solution came with technology. In 2007, Paris launched Vélib', with 7,000 bikes locked into docking stations that could only be released with a card. Because every bike was linked to a user, theft fell sharply. In its first year the scheme recorded more than 27 million journeys, and cities around the world soon copied the model."],
      ["D", "The next stage, dockless bikes, arrived from China around 2016. These bikes have a lock built into the back wheel and can be left anywhere. Investors poured money into companies that filled cities with millions of brightly coloured bikes. The result was chaos. Pavements were blocked, and in some cities huge piles of unwanted bikes, nicknamed “bicycle graveyards”, appeared on empty land. Several of the companies went out of business within two years."],
      ["E", "In my view, the lesson is clear: bike-sharing works best when cities, not private companies, are in charge. When a city controls the number of bikes and where they can be parked, the service is reliable and pavements stay clear. Purely commercial schemes tend to chase quick profits and then disappear, leaving the public to deal with the mess."],
      ["F", "Electric bikes may change the picture again. They make hills and long distances easy, so they attract older riders and people who would otherwise arrive at work hot and tired. In several cities, e-bikes are now used three times as often as standard bikes in the same scheme. However, they are expensive to buy, and their batteries must be collected and charged, which raises costs."],
      ["G", "Bike-sharing will not replace buses or trains, nor should it. Its real value lies in short trips, such as the final kilometre from a station to an office, that are too far to walk but too short for a taxi. I believe every city with safe cycle lanes should offer such a scheme. Cities without those lanes, however, should build them first, or the bikes will simply sit unused."]
    ],
    groups: [
      {
        type: "headings",
        instr: "Choose the correct heading for paragraphs B–F from the list. There are more headings than paragraphs.",
        list: ["A technological answer to theft", "An early experiment that failed", "Too many bikes, too quickly", "Who should run the schemes?", "A new kind of bike attracts new riders", "The health benefits of cycling", "How to repair a shared bike", "Building cycle lanes in Asia"],
        items: [
          { para: "B", answer: 1, why: "B: Amsterdam's 1965 white bikes were stolen or thrown into canals within weeks." },
          { para: "C", answer: 0, why: "C: “The solution came with technology… theft fell sharply.”" },
          { para: "D", answer: 2, why: "D: “millions of brightly coloured bikes… The result was chaos.”" },
          { para: "E", answer: 3, why: "E: the writer argues “cities, not private companies” should be in charge." },
          { para: "F", answer: 4, why: "F: e-bikes “attract older riders and people who would otherwise arrive at work hot and tired”." }
        ]
      },
      {
        type: "yng",
        instr: "Do the statements agree with the views of the writer? Choose YES, NO or NOT GIVEN.",
        items: [
          { s: "Schemes run by private companies are usually more reliable.", answer: "NO", why: "E: city-run schemes are reliable; commercial ones “chase quick profits and then disappear”." },
          { s: "Cities should decide where shared bikes can be parked.", answer: "YES", why: "E: “When a city controls the number of bikes and where they can be parked, the service is reliable”." },
          { s: "Electric bikes are more popular with young people than with older people.", answer: "NOT GIVEN", why: "F says e-bikes attract older riders, but never compares them with young people." },
          { s: "Bike-sharing should eventually replace public transport.", answer: "NO", why: "G: “Bike-sharing will not replace buses or trains, nor should it.”" },
          { s: "A city with no safe cycle lanes should build them before starting a scheme.", answer: "YES", why: "G: “Cities without those lanes, however, should build them first”." }
        ]
      },
      {
        type: "short",
        instr: "Answer the questions.",
        limit: "NO MORE THAN THREE WORDS AND/OR A NUMBER",
        maxWords: 3,
        items: [
          { q: "How many bicycles did the Amsterdam activists paint white?", accept: ["fifty", "50", "fifty bicycles", "50 bicycles", "fifty bikes", "50 bikes"], why: "B: “painted fifty bicycles white”." },
          { q: "What did a Vélib' rider need to release a bike?", accept: ["a card", "card", "their card"], why: "C: bikes “could only be released with a card”." },
          { q: "What were the piles of unwanted bikes called?", accept: ["bicycle graveyards", "bicycle graveyard"], why: "D: “nicknamed bicycle graveyards”." },
          { q: "Which part of an e-bike must be collected and charged?", accept: ["batteries", "the batteries", "battery", "the battery", "its battery", "their batteries"], why: "F: “their batteries must be collected and charged”." }
        ]
      }
    ]
  }
];
