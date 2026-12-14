/* IELTS Academic mock test 1: content only (mock.js runs it).
 * Listening 40 · Reading 40 · Writing 2 tasks · Speaking run live by the teacher.
 * Text answers: each entry lists every accepted spelling (compared without case, spaces or punctuation). */
window.MOCK_TEST = {
  id: "mock-1",
  lesson: "Mock test 1",
  title: "IELTS Academic Mock Test 1",

  /* ------------------------------------------------------------ LISTENING */
  listening: {
    checkMinutes: 2,
    parts: [
      {
        title: "Part 1", audio: "audio/part1.mp3", seconds: 261,
        groups: [{
          type: "notes", head: "Questions 1–10",
          instr: "Complete the form below. Write ONE WORD AND/OR A NUMBER for each answer.",
          title: "Hillcrest Adult Learning Centre: Enrolment form",
          lines: [
            "Course: {1}",
            "Group: {2} evenings (for students who know the basics)",
            "Class starts at: {3} pm",
            "Name: Daniel {4}",
            "Address: 27 {5} Road",
            "Postcode: {6}",
            "Found the course details in: the local {7}",
            "Fee: £{8} (local resident price)",
            "From week 3, bring a camera and a {9}",
            "Parking: behind the {10}"
          ],
          answers: {
            1: ["photography"], 2: ["wednesday"], 3: ["7.15", "7:15", "715", "seven fifteen", "quarter past seven"],
            4: ["prescott"], 5: ["marlow"], 6: ["ht6 2pl", "ht62pl"], 7: ["newspaper", "paper"],
            8: ["85", "85.00", "eighty five"], 9: ["tripod"], 10: ["library"]
          }
        }]
      },
      {
        title: "Part 2", audio: "audio/part2.mp3", seconds: 277,
        groups: [
          {
            type: "mcq", head: "Questions 11–15", instr: "Choose the correct letter, A, B or C.",
            items: [
              { n: 11, q: "Before it became a nature reserve, the site was used for", opts: ["farming.", "digging gravel.", "a factory."], a: 1 },
              { n: 12, q: "What is new at the reserve this year?", opts: ["a second car park", "guided night walks", "an electric boat"], a: 2 },
              { n: 13, q: "Visitors should avoid the reedbeds in spring because", opts: ["the paths are often flooded.", "birds are nesting there.", "the reeds are being cut."], a: 1 },
              { n: 14, q: "According to the ranger, the best time to see otters is", opts: ["early in the morning.", "around midday.", "late in the evening."], a: 0 },
              { n: 15, q: "Children's activity packs can now be", opts: ["downloaded from the website.", "collected from the café.", "bought in the visitor centre."], a: 0 }
            ]
          },
          {
            type: "match", head: "Questions 16–20", map: "ashby",
            instr: "Label the map below. Choose the correct letter, A–H.",
            options: [["A"], ["B"], ["C"], ["D"], ["E"], ["F"], ["G"], ["H"]],
            items: [
              { n: 16, q: "Bird hide", a: "D" },
              { n: 17, q: "Picnic area", a: "A" },
              { n: 18, q: "Toilets", a: "G" },
              { n: 19, q: "Pond-dipping platform", a: "H" },
              { n: 20, q: "Café", a: "E" }
            ]
          }
        ]
      },
      {
        title: "Part 3", audio: "audio/part3.mp3", seconds: 296,
        groups: [
          {
            type: "mcq", head: "Questions 21–25", instr: "Choose the correct letter, A, B or C.",
            items: [
              { n: 21, q: "Why did Maya and Tom choose this topic?", opts: ["Their tutor suggested it.", "They lived through a heatwave.", "It is linked to their dissertations."], a: 1 },
              { n: 22, q: "What is the problem with the city council's temperature maps?", opts: ["They are incomplete.", "They are out of date.", "They are difficult to get."], a: 1 },
              { n: 23, q: "Tom thinks the Singapore case study is useful because it", opts: ["shows cheap solutions.", "has a climate like their city's.", "includes long-term results."], a: 2 },
              { n: 24, q: "The students agree that the best way to cool streets is", opts: ["planting trees.", "painting roofs white.", "building fountains."], a: 0 },
              { n: 25, q: "To make the presentation more interesting, they will", opts: ["show a short video.", "use a thermal camera image.", "give the audience a quiz."], a: 1 }
            ]
          },
          {
            type: "match", head: "Questions 26–30",
            instr: "What do the students say about each source? Choose FIVE answers from the box and write the correct letter, A–G, next to questions 26–30.",
            boxTitle: "Comments",
            options: [["A", "It contains errors."], ["B", "It is too general."], ["C", "It gives useful figures."], ["D", "It is difficult to understand."], ["E", "It supports their main argument."], ["F", "It is out of date."], ["G", "It is too long to use."]],
            items: [
              { n: 26, q: "the government report", a: "D" },
              { n: 27, q: "the newspaper article", a: "B" },
              { n: 28, q: "the university website", a: "C" },
              { n: 29, q: "the textbook chapter", a: "A" },
              { n: 30, q: "the documentary", a: "E" }
            ]
          }
        ]
      },
      {
        title: "Part 4", audio: "audio/part4.mp3", seconds: 223,
        groups: [{
          type: "notes", head: "Questions 31–40",
          instr: "Complete the notes below. Write ONE WORD AND/OR A NUMBER for each answer.",
          title: "Bees in cities",
          lines: [
            "## Background",
            "In Paris, bees are kept on the roof of the {31} house.",
            "City honey often wins prizes because of the {32} of flowers.",
            "## Benefits",
            "Bees pollinate fruit trees in community {33}.",
            "Companies use beekeeping on training courses to develop {34}.",
            "## Problems",
            "Too many honeybee hives leave less {35} for wild bees.",
            "Bumblebees keep working in cold and {36} weather.",
            "In London, the number of hives doubled in {37} years.",
            "## Solutions",
            "Plant flowers that bloom in {38}.",
            "Leave some areas of bare {39} for bees that nest in the ground.",
            "Cities should collect {40} on bee populations."
          ],
          answers: {
            31: ["opera"], 32: ["variety"], 33: ["orchards", "orchard"], 34: ["teamwork", "team work"],
            35: ["food"], 36: ["wet"], 37: ["5", "five"], 38: ["autumn", "fall"], 39: ["soil"], 40: ["data"]
          }
        }]
      }
    ]
  },

  /* ------------------------------------------------------------ READING */
  reading: {
    minutes: 60,
    passages: [
      {
        title: "The Return of the Night Train",
        intro: "You should spend about 20 minutes on Questions 1–13, which are based on Reading Passage 1 below.",
        paras: [
          ["", "For much of the twentieth century, sleeper trains were a normal way to cross Europe. Business travellers boarded in the evening in one capital city and woke up in another, having saved the cost of a hotel room. Families heading south for their summer holidays treated the journey as part of the adventure. By the early 2000s, however, many of these services had quietly disappeared. Low-cost airlines were selling tickets for less than the price of a bed on a train, and new high-speed lines cut daytime journey times so sharply that travelling overnight no longer seemed necessary. Between 2000 and 2015, the number of international night trains in Europe fell by more than half. The old carriages were expensive to maintain, and because each one carried only around thirty passengers, the profits were small."],
          ["", "A turning point came in December 2016, when the German national railway, Deutsche Bahn, ended its own sleeper services. Rather than letting the routes disappear, the Austrian operator ÖBB bought some of the German carriages and took over several of the routes under a new name, Nightjet. Critics predicted that the plan would fail, but within a few years the network was carrying more than a million passengers a year, and on popular routes, beds were often fully booked weeks in advance."],
          ["", "Several factors explain this revival. The most widely discussed is concern about climate change. A passenger travelling from Vienna to Paris by train is responsible for only a small fraction of the carbon emissions produced by the same journey by air. In Sweden, the word flygskam, or 'flight shame', became popular around 2018 to describe the guilt some people feel about flying. Surveys suggest, however, that the environment is not the only reason. Many travellers say that the night train saves them time: instead of getting up before dawn, queuing at airport security and then travelling into the city from an airport far outside it, they arrive in the city centre, ready for a full day. Others simply enjoy the experience of falling asleep in one country and waking up in another."],
          ["", "Governments have also begun to take an interest. France, which had cut almost all of its sleeper routes, reopened the night train between Paris and Nice in 2021, and several other countries have announced plans for new connections. For politicians, night trains offer a visible way of showing that they are taking action on transport emissions, without asking people to give up travel altogether."],
          ["", "Yet serious challenges remain. Each country charges its own fees for the use of its tracks, and on a long international journey these fees can make up a large part of the cost of a ticket. Night trains also need carriages that can cope with the different electrical systems and safety rules of every country they pass through, and very few manufacturers make them. ÖBB ordered a new generation of carriages, including 'mini cabins', small private capsules designed for solo travellers, but deliveries were delayed by several years, and for a long time the company had to keep running its old carriages."],
          ["", "For many passengers, price is the biggest obstacle. A bed in a private compartment can cost more than a flight on the same day. Supporters argue that this comparison is unfair, because the price of a night train includes a night's accommodation, and the traveller saves the cost of a hotel. Even so, for families travelling together, the total can be high. Most operators therefore also offer couchettes: simple compartments with six beds, usually shared with strangers, which are considerably cheaper."],
          ["", "Whether the revival lasts will depend on how these problems are solved. Railway experts agree that night trains will never replace flying completely; for journeys of more than about fifteen hours, they simply take too long. But on routes of between 600 and 1,500 kilometres, the night train has found a new place in European travel, and for many passengers, it is once again the most natural way to go."]
        ],
        groups: [
          {
            type: "tfng", head: "Questions 1–7",
            instr: "Do the following statements agree with the information given in Reading Passage 1? Choose TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, or NOT GIVEN if there is no information on this.",
            items: [
              { n: 1, q: "In the past, business travellers used sleeper trains partly to avoid paying for a hotel.", a: "TRUE" },
              { n: 2, q: "Between 2000 and 2015, the number of international night trains in Europe doubled.", a: "FALSE" },
              { n: 3, q: "ÖBB bought all of Deutsche Bahn's sleeper carriages.", a: "FALSE" },
              { n: 4, q: "Some people expected ÖBB's night train plan to be unsuccessful.", a: "TRUE" },
              { n: 5, q: "The word 'flygskam' was first used by a Swedish politician.", a: "NOT GIVEN" },
              { n: 6, q: "Saving time is one reason that travellers give for choosing night trains.", a: "TRUE" },
              { n: 7, q: "The Paris–Nice night train carries more passengers than any other French route.", a: "NOT GIVEN" }
            ]
          },
          {
            type: "notes", head: "Questions 8–13",
            instr: "Complete the notes below. Choose ONE WORD ONLY from the passage for each answer.",
            title: "Problems facing night trains",
            lines: [
              "Each country charges fees for the use of its {8}.",
              "Carriages must suit different electrical systems and {9} rules.",
              "Very few {10} make suitable carriages.",
              "New 'mini cabins' are designed for {11} travellers.",
              "Deliveries of the new carriages were {12}.",
              "Couchettes are cheaper compartments with {13} beds."
            ],
            answers: { 8: ["tracks", "track"], 9: ["safety"], 10: ["manufacturers"], 11: ["solo"], 12: ["delayed"], 13: ["six", "6"] }
          }
        ]
      },
      {
        title: "Mangroves: Guardians of the Coast",
        intro: "You should spend about 20 minutes on Questions 14–26, which are based on Reading Passage 2 below.",
        paras: [
          ["A", "Mangroves are trees and shrubs that grow where almost no other tree can survive: in the salty, muddy water between the land and the sea along tropical coasts. They are found in more than a hundred countries. To live in this harsh environment, mangroves have developed remarkable features. Some species filter salt out of seawater through their roots, while others push excess salt out through their leaves. Because the mud they grow in contains very little oxygen, many mangroves send up special roots that stick out of the mud like pencils and take in air directly. Others stand on curved 'stilt' roots that keep them steady as the tide rises and falls twice a day."],
          ["B", "These tangled roots make mangrove forests a powerful defence for coastal communities. When waves enter a mangrove forest, they lose energy as they pass through the dense network of roots and trunks. Studies have found that even a narrow belt of mangroves can significantly reduce the height of waves during storms. After the Indian Ocean tsunami of 2004, researchers visiting the worst-affected coasts reported that villages sheltered behind healthy mangrove forests often suffered less damage than those where the trees had been cleared, although the forests could not stop the largest waves completely."],
          ["C", "Mangroves also matter for the food that coastal people depend on. The calm, shaded water among the roots is an ideal place for young fish, crabs and shrimp to hide from predators and grow. Many of the fish later caught at sea, sometimes far from the coast, spent the first weeks of their lives in a mangrove forest. In some regions, scientists estimate that a large share of the local fish catch depends, directly or indirectly, on mangroves."],
          ["D", "Less visible, but increasingly important, is what lies beneath the trees. Mangroves take in carbon dioxide from the air as they grow, like all plants, but much of the carbon ends up stored in the waterlogged mud around their roots. Because the mud contains so little oxygen, dead leaves and roots break down extremely slowly, and carbon can stay locked away there for centuries. Per hectare, mangrove forests can store several times as much carbon as many tropical rainforests on land."],
          ["E", "Despite their value, mangroves have been disappearing at an alarming rate. Over recent decades, large areas have been cleared to make way for shrimp farms, rice fields, ports and hotels. In many places, the forest was seen simply as useless swamp, and clearing it was considered a form of progress. Once the trees are removed, the stored carbon in the mud is released, and the coast loses its natural protection, sometimes leading to serious erosion within a few years."],
          ["F", "In response, governments and charities have launched planting projects, some involving millions of seedlings. The results have often been disappointing. In many projects, seedlings were planted on open mudflats or sandy beaches where mangroves had never grown naturally, because the land was easy to reach and nobody owned it. Often only one fast-growing species was used. In such conditions, most of the young trees died within a year or two. Some projects that were celebrated for the number of trees planted ended with almost nothing left alive."],
          ["G", "More successful projects have taken a different approach. In one project in South-East Asia, workers did not begin by planting at all. Instead, they repaired old channels and removed the walls of abandoned fish ponds, so that seawater could once again flow in and out with the tides. Seeds from nearby trees, carried in by the water, took root on their own, and within five years a young forest covered the site. Local families were paid to guard the area during the early years, and they were allowed to collect crabs and shellfish there, which gave them a good reason to look after it. The project cost far less than planting schemes of a similar size."]
        ],
        groups: [
          {
            type: "match", head: "Questions 14–20", headings: true,
            instr: "Reading Passage 2 has seven paragraphs, A–G. Choose the correct heading for each paragraph from the list of headings below.",
            boxTitle: "List of Headings",
            options: [["i", "The economic value of mangrove timber"], ["ii", "A natural barrier against the sea"], ["iii", "Hidden carbon beneath the mud"], ["iv", "Plants built for a difficult environment"], ["v", "Where young fish grow up"], ["vi", "Tourism as a threat to coastlines"], ["vii", "The causes of a decline"], ["viii", "Why good intentions are not enough"], ["ix", "Working with nature and local people"], ["x", "Rising sea temperatures"]],
            items: [
              { n: 14, q: "Paragraph A", a: "iv" },
              { n: 15, q: "Paragraph B", a: "ii" },
              { n: 16, q: "Paragraph C", a: "v" },
              { n: 17, q: "Paragraph D", a: "iii" },
              { n: 18, q: "Paragraph E", a: "vii" },
              { n: 19, q: "Paragraph F", a: "viii" },
              { n: 20, q: "Paragraph G", a: "ix" }
            ]
          },
          {
            type: "mcq", head: "Questions 21–23", instr: "Choose the correct letter, A, B, C or D.",
            items: [
              { n: 21, q: "What does the writer say about the 2004 tsunami?", opts: ["Mangroves stopped the waves completely.", "Villages behind mangroves often suffered less damage.", "Scientists had predicted where the waves would hit.", "Most mangrove forests in the region were destroyed."], a: 1 },
              { n: 22, q: "Why can mangrove mud store carbon for so long?", opts: ["Mangroves grow faster than other trees.", "The mud is regularly washed away by the tide.", "Mangrove leaves contain more carbon than other leaves.", "Plant material breaks down very slowly without oxygen."], a: 3 },
              { n: 23, q: "What was the main problem with many planting projects?", opts: ["Seedlings were planted where mangroves do not naturally grow.", "The seedlings were too expensive to buy.", "Local people cut down the young trees.", "Too many different species were planted together."], a: 0 }
            ]
          },
          {
            type: "summary", head: "Questions 24–26",
            instr: "Complete the summary using the list of words, A–H, below.",
            title: "A different approach",
            text: "A successful project in South-East Asia did not start by planting trees. First, workers repaired channels so that {24} could move in and out with the tides. Seeds carried by the water then produced a forest naturally. Local families were paid to {25} the area, and they could collect crabs and shellfish there. The cost of the project was much {26} than that of traditional planting schemes.",
            box: [["A", "seawater"], ["B", "fishermen"], ["C", "protect"], ["D", "higher"], ["E", "lower"], ["F", "cut"], ["G", "rainwater"], ["H", "visit"]],
            answers: { 24: "A", 25: "C", 26: "E" }
          }
        ]
      },
      {
        title: "Is Boredom Good for Us?",
        intro: "You should spend about 20 minutes on Questions 27–40, which are based on Reading Passage 3 below.",
        paras: [
          ["", "Boredom has a bad reputation. It has been linked to careless mistakes at work, overeating, dangerous driving and gambling, and teachers and parents have long treated it as something to be avoided at all costs. For most of history, though, people had little choice but to live with it: long winter evenings, slow journeys and repetitive work were simply part of life. Today, that has changed. With a smartphone in every pocket, few people need to experience boredom for more than a few seconds. Whether this is a good thing is less obvious than it might seem."],
          ["", "Psychologists define boredom as the uncomfortable feeling of wanting to be engaged in something satisfying, but being unable to find it. Researchers distinguish between state boredom, the temporary feeling everyone has while waiting in a queue, and boredom proneness, a personal trait: the tendency to feel bored often and intensely. People who score high on boredom proneness are more likely to report depression and anxiety, and much of the alarming research on boredom concerns this trait. In my view, these findings have too often been misread as showing that the ordinary, passing experience of boredom is itself harmful, which is a very different claim."],
          ["", "Still, there is no doubt that most of us find boredom unpleasant, perhaps more than we realise. In a widely reported experiment published in 2014, participants were asked to sit alone in a room with nothing to do for between six and fifteen minutes. Earlier, they had been given a mild electric shock and most had said that they would pay money to avoid feeling it again. Yet when they were left alone with a button that would give them the same shock, two-thirds of the men and a quarter of the women pressed it at least once, apparently preferring pain to their own thoughts."],
          ["", "Other studies suggest that boredom may have a positive side. In one, participants first spent fifteen minutes on a deliberately dull task, copying numbers out of a telephone directory. They were then asked to think of as many uses as possible for a pair of plastic cups. Compared with a group who had skipped the boring task, they produced more ideas, and more original ones. The researchers concluded that boredom may encourage the mind to wander, and that daydreaming can lead to creative thinking. These results are intriguing, but the studies have been small, and it would be unwise to build educational policy on them just yet."],
          ["", "A more convincing account, to my mind, is that boredom is a signal. Philosophers and psychologists who take this view compare it to pain or hunger. Hunger is unpleasant, but it is useful: it tells us that our body needs something and pushes us to find food. In the same way, boredom tells us that what we are doing is not worth our attention, and pushes us to look for a goal that is more meaningful. On this view, boredom is not a fault in the mind; it is part of the system that keeps us moving towards things that matter."],
          ["", "If this is right, the real problem with modern life is not that we are bored too often, but that we never let boredom finish its job. When we reach for a phone at the first moment of boredom, we remove the uncomfortable feeling without acting on its message. Instead of asking why we are bored and changing something, we simply numb the feeling until it returns. For this reason, I would argue that schools should not try to remove every dull moment from the school day; learning to notice boredom, and to respond to it thoughtfully, may be a valuable skill in itself."],
          ["", "This is not to say that boredom should be romanticised. Chronic boredom in a repetitive job with no prospect of change is a genuine source of misery, and telling workers to find meaning in routine misses the point. If boredom is a signal, the sensible response is to change the situation: to redesign the work, or to give people more control over it. Boredom, in short, is neither an enemy to be defeated nor a gift to be celebrated. It is information, and like all information, it is only useful if we pay attention to it."]
        ],
        groups: [
          {
            type: "mcq", head: "Questions 27–31", instr: "Choose the correct letter, A, B, C or D.",
            items: [
              { n: 27, q: "In the first paragraph, the writer suggests that smartphones have", opts: ["made boredom more intense.", "made it rare for people to feel bored for long.", "increased the number of careless mistakes at work.", "replaced long journeys and repetitive work."], a: 1 },
              { n: 28, q: "According to the second paragraph, 'boredom proneness' is", opts: ["the feeling of waiting in a queue.", "a direct cause of depression.", "a type of boring task.", "a characteristic of a person."], a: 3 },
              { n: 29, q: "What was surprising about the 2014 experiment?", opts: ["Many participants chose pain rather than sitting with nothing to do.", "Participants found the room uncomfortable.", "Women pressed the button more often than men.", "Participants refused to sit alone for fifteen minutes."], a: 0 },
              { n: 30, q: "What is the writer's attitude to the studies on boredom and creativity?", opts: ["enthusiastic", "dismissive", "cautious", "confused"], a: 2 },
              { n: 31, q: "The writer compares boredom to hunger in order to show that boredom", opts: ["is a physical need.", "gives us useful information.", "can safely be ignored.", "becomes worse over time."], a: 1 }
            ]
          },
          {
            type: "ynng", head: "Questions 32–36",
            instr: "Do the following statements agree with the claims of the writer in Reading Passage 3? Choose YES if the statement agrees with the claims of the writer, NO if the statement contradicts the claims of the writer, or NOT GIVEN if it is impossible to say what the writer thinks about this.",
            items: [
              { n: 32, q: "Research on boredom proneness has often been misunderstood.", a: "YES" },
              { n: 33, q: "The 2014 experiment should be repeated with a larger group of people.", a: "NOT GIVEN" },
              { n: 34, q: "The idea that boredom is a signal is the most convincing explanation.", a: "YES" },
              { n: 35, q: "Schools should try to make every part of the school day interesting.", a: "NO" },
              { n: 36, q: "People in repetitive jobs should learn to find meaning in their routine.", a: "NO" }
            ]
          },
          {
            type: "match", head: "Questions 37–40",
            instr: "Complete each sentence with the correct ending, A–F, below.",
            boxTitle: "Endings",
            options: [["A", "produced more creative ideas in a later task."], ["B", "were offered a small payment."], ["C", "is best dealt with by changing the situation."], ["D", "are more likely to report depression and anxiety."], ["E", "makes people more patient with others."], ["F", "stops us from responding to an important signal."]],
            items: [
              { n: 37, q: "People who often feel bored", a: "D" },
              { n: 38, q: "Participants who copied numbers from a directory", a: "A" },
              { n: 39, q: "Reaching for a phone at the first sign of boredom", a: "F" },
              { n: 40, q: "Chronic boredom at work", a: "C" }
            ]
          }
        ]
      }
    ]
  },

  /* ------------------------------------------------------------ WRITING */
  writing: {
    minutes: 60,
    tasks: [
      {
        title: "Writing Task 1", minWords: 150, advice: "You should spend about 20 minutes on this task.",
        prompt: [
          "The graph below shows the percentage of homes in one European country heated by three different methods between 2000 and 2020, with projections to 2030.",
          "Summarise the information by selecting and reporting the main features, and make comparisons where relevant."
        ],
        chart: {
          title: "Main heating method in homes (% of homes)",
          years: [2000, 2005, 2010, 2015, 2020, 2025, 2030],
          projectedFrom: 2020,
          max: 70,
          series: [
            { name: "Gas boiler", color: "#e4572e", values: [62, 64, 60, 55, 48, 38, 28] },
            { name: "Oil boiler", color: "#7a6c5d", values: [25, 21, 18, 14, 10, 7, 5] },
            { name: "Heat pump", color: "#2e86ab", values: [2, 3, 6, 12, 20, 33, 47] }
          ]
        }
      },
      {
        title: "Writing Task 2", minWords: 250, advice: "You should spend about 40 minutes on this task.",
        prompt: [
          "Write about the following topic:",
          "Some people think that children should start learning a foreign language at primary school, while others believe it is better to start at secondary school.",
          "Discuss both these views and give your own opinion.",
          "Give reasons for your answer and include any relevant examples from your own knowledge or experience."
        ]
      }
    ]
  },

  /* ------------------------------------------------------------ SPEAKING (run live by the teacher) */
  speaking: {
    parts: [
      { title: "Part 1", info: "Introduction and interview. Your teacher asks questions about you and familiar topics.", minutes: "4–5 minutes" },
      { title: "Part 2", info: "Long turn. Your teacher gives you a topic. You have 1 minute to make notes, then speak for up to 2 minutes.", minutes: "3–4 minutes", prep: 60, talk: 120 },
      { title: "Part 3", info: "Discussion. Your teacher asks more general questions linked to the Part 2 topic.", minutes: "4–5 minutes" }
    ]
  }
};
