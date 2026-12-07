/* Lesson content for IELTS Practice Quest.
 * Built from the class materials: Homework 11 Nov, Lecture 2 (Advertising) 12 Nov,
 * Speaking tips slides + Part 1 "Tidiness" recording 18 Nov, Writing tips slides 19 Nov,
 * "A memorable trip" lesson slides 7 Dec, Reading tips slides.
 *
 * Activity kinds:
 *   mcq   items: {q, options[], answer: index | [indexes], explain}; optional text (a short extract shown above q)
 *   fill  items: {q (with ___), answers[], explain}; optional bank[] of tap-to-insert words
 *   sort  rounds: {prompt, buckets[], items: [[text, bucket], ...]}
 *   match rounds: {prompt, left, right, pairs: [[left, right, [also accepted rights]?], ...]}
 *   order rounds: {prompt, slots?[], items[] in the correct order}
 *   speak tasks:  {id, part, question, method, time, prep?, cue?[], targetWords?[], minTarget?}
 *   write tasks:  {id, title, prompt, method, minWords, maxWords, targetWords?[], minTarget?, table?}
 */
window.QUEST = {
  title: "IELTS Practice Quest",
  dates: "Lessons 11 Nov – 7 Dec",
  units: [
    // ------------------------------------------------------------------ 1
    {
      id: "prep",
      title: "In, on, at",
      subtitle: "Prepositions of time and place",
      source: "Homework · 11 Nov",
      color: "mint",
      activities: [
        {
          id: "prep-homework",
          kind: "mcq",
          title: "Homework check",
          intro: "The 20 homework questions. Choose the right preposition.",
          items: [
            { q: "The meeting starts ___ 9 o'clock.", options: ["in", "on", "at", "by"], answer: 2, explain: "AT + clock times: at 9 o'clock." },
            { q: "We usually go swimming ___ the weekend.", options: ["at", "in", "on", "from"], answer: [0, 2], explain: "British English says at the weekend; American English says on the weekend. Both are correct." },
            { q: "My brother was born ___ 1998.", options: ["on", "at", "in", "by"], answer: 2, explain: "IN + years: in 1998." },
            { q: "She always has breakfast ___ the morning.", options: ["at", "on", "in", "from"], answer: 2, explain: "IN + parts of the day: in the morning, in the evening." },
            { q: "The books are ___ the table.", options: ["in", "on", "at", "by"], answer: 1, explain: "ON + a surface: on the table." },
            { q: "I live ___ Ho Chi Minh City.", options: ["on", "at", "in", "by"], answer: 2, explain: "IN + cities and countries: in Ho Chi Minh City." },
            { q: "He arrived ___ the airport very late.", options: ["in", "on", "at", "by"], answer: 2, explain: "Arrive AT a building or point (at the airport). Arrive IN a city or country." },
            { q: "They got married ___ 15th May.", options: ["in", "on", "at", "from"], answer: 1, explain: "ON + dates: on 15th May." },
            { q: "Please wait for me ___ the bus stop.", options: ["in", "on", "at", "by"], answer: 2, explain: "AT + a point: at the bus stop." },
            { q: "We often watch movies ___ night.", options: ["in", "on", "at", "from"], answer: 2, explain: "AT night is a fixed phrase (but in the evening)." },
            { q: "The children are playing ___ the garden.", options: ["on", "at", "in", "by"], answer: 2, explain: "IN + an area with edges: in the garden." },
            { q: "She put the letter ___ the envelope.", options: ["on", "at", "in", "by"], answer: 2, explain: "IN + inside something: in the envelope." },
            { q: "The train leaves ___ half past seven.", options: ["in", "on", "at", "by"], answer: 2, explain: "AT + clock times: at half past seven." },
            { q: "I saw him ___ the party last night.", options: ["in", "on", "at", "by"], answer: 2, explain: "AT + events: at the party, at a wedding, at a concert." },
            { q: "My parents live ___ a small village.", options: ["on", "at", "in", "by"], answer: 2, explain: "IN + towns and villages: in a small village." },
            { q: "I usually wake up ___ 6 AM.", options: ["in", "on", "at", "by"], answer: 2, explain: "AT + clock times: at 6 AM." },
            { q: "My birthday is ___ October.", options: ["at", "in", "on", "from"], answer: 1, explain: "IN + months: in October." },
            { q: "She was born ___ October 7th.", options: ["at", "in", "on", "by"], answer: 2, explain: "ON + dates: on October 7th. Month alone is IN; a date is ON." },
            { q: "I usually study English ___ the evening.", options: ["at", "on", "in", "from"], answer: 2, explain: "IN + parts of the day: in the evening." },
            { q: "He gets ___ the bus at the next stop.", options: ["in", "on", "at", "by"], answer: 1, explain: "Get ON a bus, train or plane. Get IN a car or taxi." }
          ]
        },
        {
          id: "prep-sort",
          kind: "sort",
          title: "IN, ON or AT?",
          intro: "Drag each phrase into the right box.",
          rounds: [
            {
              prompt: "Time",
              buckets: ["IN", "ON", "AT"],
              items: [["2026", "IN"], ["July", "IN"], ["the afternoon", "IN"], ["Friday", "ON"], ["my birthday", "ON"], ["1st June", "ON"], ["midnight", "AT"], ["lunchtime", "AT"], ["7:30", "AT"]]
            },
            {
              prompt: "Place",
              buckets: ["IN", "ON", "AT"],
              items: [["Hanoi", "IN"], ["a taxi", "IN"], ["the kitchen", "IN"], ["the wall", "ON"], ["the train", "ON"], ["the sofa", "ON"], ["the station", "AT"], ["home", "AT"], ["the door", "AT"]]
            }
          ]
        },
        {
          id: "prep-fill",
          kind: "fill",
          title: "Fill the gap",
          intro: "Type in, on or at. Tap a word to fill it in.",
          bank: ["in", "on", "at"],
          items: [
            { q: "I'll call you ___ Monday.", answers: ["on"], explain: "ON + days of the week." },
            { q: "Let's meet ___ noon.", answers: ["at"], explain: "AT + exact times: at noon, at midnight." },
            { q: "We have a big test ___ December.", answers: ["in"], explain: "IN + months." },
            { q: "She lives ___ Da Nang.", answers: ["in"], explain: "IN + cities." },
            { q: "The cat is sleeping ___ the sofa.", answers: ["on"], explain: "ON + a surface." },
            { q: "Someone is ___ the door.", answers: ["at"], explain: "AT + a point: at the door." },
            { q: "There's some milk ___ the fridge.", answers: ["in"], explain: "IN + inside something." },
            { q: "I was born ___ a Sunday.", answers: ["on"], explain: "ON + days." },
            { q: "Our class finishes ___ 8:15.", answers: ["at"], explain: "AT + clock times." },
            { q: "They moved here ___ 2019.", answers: ["in"], explain: "IN + years." },
            { q: "Hurry up and get ___ the train!", answers: ["on"], explain: "Get ON public transport." },
            { q: "Sorry, I'm still ___ work.", answers: ["at"], explain: "Fixed phrases: at work, at school, at home." }
          ]
        },
        {
          id: "prep-mistakes",
          kind: "mcq",
          title: "Spot the mistake",
          intro: "These are the most common slips. Pick the correct sentence.",
          items: [
            { q: "Which sentence is correct?", options: ["I wake up on 6 AM.", "I wake up at 6 AM.", "I wake up in 6 AM."], answer: 1, explain: "Clock times always take AT." },
            { q: "Which sentence is correct?", options: ["I live at Ho Chi Minh City.", "I live on Ho Chi Minh City.", "I live in Ho Chi Minh City."], answer: 2, explain: "Cities take IN." },
            { q: "Which sentence is correct?", options: ["He arrived in the airport late.", "He arrived at the airport late.", "He arrived on the airport late."], answer: 1, explain: "Arrive AT a building; arrive IN a city." },
            { q: "Which sentence is correct?", options: ["We go swimming in the weekend.", "We go swimming at the weekend.", "We go swimming by the weekend."], answer: 1, explain: "At the weekend (UK) or on the weekend (US). Never in." },
            { q: "Which sentence is correct?", options: ["My parents live at a small village.", "My parents live in a small village.", "My parents live on a small village."], answer: 1, explain: "Villages and towns take IN." },
            { q: "Which sentence is correct?", options: ["I study English at the evening.", "I study English on the evening.", "I study English in the evening."], answer: 2, explain: "In the morning, in the afternoon, in the evening. Only night takes AT." }
          ]
        }
      ]
    },

    // ------------------------------------------------------------------ 2
    {
      id: "food",
      title: "Describing food",
      subtitle: "Taste, smell, texture and how it's grown",
      source: "Homework · 11 Nov",
      color: "coral",
      activities: [
        {
          id: "food-match",
          kind: "match",
          title: "Word meanings",
          intro: "Drag each meaning next to its word.",
          rounds: [
            {
              prompt: "Taste and smell",
              left: "Word", right: "Meaning",
              pairs: [
                ["succulent", "tender and full of juice, in a delicious way"],
                ["juicy", "full of juice"],
                ["bitter", "a sharp taste, like coffee with no sugar"],
                ["fragrant", "has a pleasant smell"],
                ["smelly", "has a bad smell (an odour)"],
                ["flavour", "the whole taste of a food"]
              ]
            },
            {
              prompt: "Texture and ripeness",
              left: "Word", right: "Meaning",
              pairs: [
                ["rigid", "stiff; it does not bend"],
                ["smooth", "flat and even, with no bumps"],
                ["texture", "how food feels in your mouth or hand"],
                ["ripe", "ready to eat"],
                ["unripe", "not ready to eat yet"]
              ]
            },
            {
              prompt: "How it's grown",
              left: "Word", right: "Meaning",
              pairs: [
                ["organic", "grown without chemical pesticides or fertilisers"],
                ["GMO", "its genes were changed in a lab"],
                ["in-season", "grown and sold at its natural time of year"]
              ]
            }
          ]
        },
        {
          id: "food-sort",
          kind: "sort",
          title: "Sort the senses",
          intro: "Is each word about taste, smell, feel, or how food is grown?",
          rounds: [
            {
              prompt: "Sort the words",
              buckets: ["Taste", "Smell", "Feel", "Growing"],
              items: [["bitter", "Taste"], ["sweet", "Taste"], ["sour", "Taste"], ["fragrant", "Smell"], ["smelly", "Smell"], ["smooth", "Feel"], ["rigid", "Feel"], ["soft", "Feel"], ["organic", "Growing"], ["GMO", "Growing"], ["in-season", "Growing"]]
            }
          ]
        },
        {
          id: "food-fill",
          kind: "fill",
          title: "Complete the description",
          intro: "Type the missing word, or tap one from the box.",
          bank: ["juicy", "unripe", "bitter", "fragrant", "in-season", "smelly", "organic", "smooth", "succulent"],
          items: [
            { q: "This mango is so ___ that juice runs down my hand.", answers: ["juicy", "succulent"], explain: "Juicy: full of juice." },
            { q: "Don't eat that banana yet. It's still green and ___.", answers: ["unripe"], explain: "Unripe: not ready to eat yet." },
            { q: "Black coffee tastes ___ without sugar.", answers: ["bitter"], explain: "Bitter: a sharp, strong taste." },
            { q: "Fresh basil is very ___: the whole kitchen smells lovely.", answers: ["fragrant"], explain: "Fragrant: a pleasant smell." },
            { q: "Strawberries are cheap when they are ___.", answers: ["in-season", "in season"], explain: "In-season fruit is grown at its natural time, so there is more of it." },
            { q: "The old potato was soft, crooked and ___. Nobody wanted to touch it.", answers: ["smelly"], explain: "Smelly: it has a bad odour." },
            { q: "I buy ___ vegetables because they're grown without chemicals.", answers: ["organic"], explain: "Organic: no chemical pesticides or fertilisers." },
            { q: "A good apple has ___ skin, with no bumps.", answers: ["smooth"], explain: "Smooth: even, with no bumps." },
            { q: "The grilled pork was tender and ___.", answers: ["succulent", "juicy"], explain: "Succulent: tender and juicy in a delicious way." }
          ]
        },
        {
          id: "food-describe",
          kind: "speak",
          title: "Describe it",
          intro: "The homework task, spoken or typed. The judge checks your target words.",
          tasks: [
            {
              id: "food-potato",
              part: "Describe",
              title: "The crooked potato",
              question: "Describe a crooked potato that was left in the fridge for 2 months.",
              method: "DESCRIBE",
              time: 45,
              targetWords: ["smelly", "soft", "hard", "rigid", "texture", "taste", "bitter", "flavour", "smooth"],
              minTarget: 4
            },
            {
              id: "food-guava",
              part: "Describe",
              title: "The hand-picked guava",
              question: "Describe a hand-picked guava that was carefully grown and looked after.",
              method: "DESCRIBE",
              time: 45,
              targetWords: ["fragrant", "ripe", "juicy", "succulent", "smooth", "organic", "in-season", "flavour", "taste", "texture"],
              minTarget: 4
            }
          ]
        }
      ]
    },

    // ------------------------------------------------------------------ 3
    {
      id: "ads",
      title: "Advertising",
      subtitle: "Vocabulary, collocations and grammar",
      source: "Lecture 2 · 12 Nov",
      color: "grape",
      activities: [
        {
          id: "ads-vocab",
          kind: "match",
          title: "Key words",
          intro: "Match each word to its Vietnamese meaning from the lecture.",
          rounds: [
            {
              prompt: "Round 1",
              left: "English", right: "Tiếng Việt",
              pairs: [
                ["advertisement", "mẩu quảng cáo"],
                ["advertising", "hoạt động quảng cáo"],
                ["brand", "thương hiệu"],
                ["campaign", "chiến dịch quảng cáo"],
                ["target audience", "đối tượng mục tiêu"],
                ["slogan", "khẩu hiệu"]
              ]
            },
            {
              prompt: "Round 2",
              left: "English", right: "Tiếng Việt",
              pairs: [
                ["billboard", "biển quảng cáo ngoài trời"],
                ["commercial", "quảng cáo trên TV hoặc radio"],
                ["sponsor", "nhà tài trợ"],
                ["promotion", "khuyến mãi"],
                ["influencer", "người có ảnh hưởng trên mạng xã hội"],
                ["engagement", "sự tương tác (like, comment, share)"]
              ]
            }
          ]
        },
        {
          id: "ads-colloc",
          kind: "match",
          title: "Collocations",
          intro: "Which words go together? Drag each phrase next to its verb.",
          rounds: [
            {
              prompt: "Verb + noun",
              left: "Verb", right: "Goes with",
              pairs: [
                ["run", "an advertisement", ["a campaign"]],
                ["launch", "a campaign", ["a product"]],
                ["target", "an audience"],
                ["build", "a brand"],
                ["increase", "engagement"],
                ["promote", "a product", ["a brand", "a campaign"]],
                ["catch", "someone's attention"]
              ]
            }
          ]
        },
        {
          id: "ads-fill",
          kind: "fill",
          title: "Use the vocabulary",
          intro: "Complete each sentence from the lecture.",
          bank: ["brands", "campaign", "target audience", "advertising", "influencer", "billboard", "commercial", "engagement", "slogan"],
          items: [
            { q: "Apple is one of the most valuable ___ in the world.", answers: ["brands"], explain: "Brand: the name and image people remember." },
            { q: "The new marketing ___ increased sales by 30%.", answers: ["campaign"], explain: "Campaign: planned ads for one goal over a period of time." },
            { q: "The ___ of this product is young professionals aged 25–35.", answers: ["target audience"], explain: "Target audience: the group the ad is aimed at." },
            { q: "Digital ___ has become more popular than traditional TV ads.", answers: ["advertising"], explain: "Advertising: the activity or industry. An advertisement is one ad." },
            { q: "The brand hired a famous ___ to promote its new product.", answers: ["influencer"], explain: "Influencer: a person with many followers on social media." },
            { q: "A huge ___ next to the highway shows the new phone.", answers: ["billboard"], explain: "Billboard: a big outdoor sign." },
            { q: "We saw a funny ___ for pizza during the football match on TV.", answers: ["commercial", "advert", "ad", "advertisement"], explain: "Commercial: an ad on TV or radio." },
            { q: "Likes, comments and shares are signs of ___.", answers: ["engagement"], explain: "Engagement: how much people interact with a post." },
            { q: "\"Just Do It\" is Nike's famous ___.", answers: ["slogan"], explain: "Slogan: a short, memorable phrase." }
          ]
        },
        {
          id: "ads-grammar",
          kind: "mcq",
          title: "Grammar: purpose, comparison, result",
          intro: "The three structures from the lecture.",
          items: [
            { q: "Companies use advertisements ___ attract more customers.", options: ["in order to", "so", "because", "for"], answer: 0, explain: "Purpose: in order to / to + verb." },
            { q: "They hired influencers ___ reach a younger audience.", options: ["for", "to", "so", "because of"], answer: 1, explain: "Purpose: to + verb." },
            { q: "Online advertising is often more effective ___ traditional billboards.", options: ["that", "as", "than", "then"], answer: 2, explain: "Comparison: more + adjective + than." },
            { q: "TV commercials are ___ expensive than online ads.", options: ["most", "more", "much", "very"], answer: 1, explain: "Comparison: more expensive than." },
            { q: "The campaign went viral. ___, the brand gained millions of new followers.", options: ["However", "Although", "As a result", "Unless"], answer: 2, explain: "Result: As a result, ... / Consequently, ..." },
            { q: "Sales doubled. ___, the company launched a second campaign.", options: ["Consequently", "Despite", "Whereas", "Unless"], answer: 0, explain: "Consequently = as a result." }
          ]
        },
        {
          id: "ads-fix",
          kind: "mcq",
          title: "Fix the sentence",
          intro: "Sentences like the ones written in class. Choose the correct form.",
          items: [
            { q: "The company ___ an advertisement to build a brand.", options: ["run", "runs", "running", "to run"], answer: 1, explain: "The company is singular: the company runs (or past: ran)." },
            { q: "Last month, the brand ___ an advertisement to catch teenagers' attention.", options: ["run", "runned", "ran", "running"], answer: 2, explain: "Past simple of run is ran." },
            { q: "The new product ___ on social media to increase engagement.", options: ["has promoted", "has been promoted", "has promoting", "promote"], answer: 1, explain: "The product does not promote itself, so use the passive: has been promoted." },
            { q: "Is this sentence correct? \"Cosmetic brands are often promoted by influencers.\"", options: ["Yes, it is correct", "No: use 'promote'", "No: use 'is'"], answer: 0, explain: "Correct passive: brands are promoted by influencers." }
          ]
        },
        {
          id: "ads-order",
          kind: "order",
          title: "Build the paragraph",
          intro: "Put the sentences in a logical order.",
          rounds: [
            {
              prompt: "The lecture's model paragraph",
              items: [
                "A fashion brand launched a new advertising campaign on social media last month.",
                "They hired several popular influencers to promote their products and target a younger audience.",
                "The campaign used short videos and catchy slogans to catch people's attention.",
                "As a result, engagement increased dramatically and the brand sold more products than expected."
              ]
            },
            {
              prompt: "Plan for the discussion essay",
              slots: ["Paragraph 1", "Paragraph 2", "Paragraph 3", "Conclusion"],
              items: [
                "Introduce the topic and give your opinion",
                "View 1: advertising is useful and gives information",
                "View 2: advertising makes people buy things they don't need",
                "Repeat your opinion and sum up your reasons"
              ]
            }
          ]
        },
        {
          id: "ads-essay",
          kind: "write",
          title: "Write the essay",
          intro: "The lecture's writing task, with feedback.",
          tasks: [
            {
              id: "ads-essay-task",
              title: "Advertising: discuss both views",
              prompt: "Some people believe that advertising is useful and helps people make better choices. Others think that advertising only encourages people to buy things they do not need. Discuss both views and give your own opinion.",
              method: "ESSAY",
              minWords: 130,
              maxWords: 220,
              targetWords: ["advertisement", "advertising", "brand", "campaign", "target audience", "promote", "engagement"],
              minTarget: 5,
              notes: "About 150 words. Use at least 5 key words, 2 structures (to + verb, comparison, as a result) and 1–2 collocations."
            }
          ]
        },
        {
          id: "ads-speak",
          kind: "speak",
          title: "Part 3: advertising",
          intro: "Give your opinion with OREO.",
          tasks: [
            { id: "ads-p3-choices", part: 3, title: "Better choices?", question: "Do you think advertising helps people make better choices?", method: "OREO", time: 60, targetWords: ["advertising", "brand", "promote", "campaign", "target audience"], minTarget: 2 },
            { id: "ads-p3-influencers", part: 3, title: "Influencers", question: "Why do companies pay influencers to promote their products?", method: "OREO", time: 60, targetWords: ["influencer", "engagement", "target audience", "brand", "promote"], minTarget: 2 },
            { id: "ads-p3-online", part: 3, title: "Online vs billboards", question: "Is online advertising more effective than billboards? Why?", method: "OREO", time: 60, targetWords: ["billboard", "advertising", "engagement", "campaign"], minTarget: 2 }
          ]
        }
      ]
    },

    // ------------------------------------------------------------------ 4
    {
      id: "speaking",
      title: "Speaking skills",
      subtitle: "Parts 1, 2 and 3 · Topic: tidiness",
      source: "Slides + recording · 18 Nov",
      color: "sun",
      activities: [
        {
          id: "speaking-test",
          kind: "mcq",
          title: "Know the test",
          intro: "Quick questions on how the Speaking test works.",
          items: [
            { q: "How long is Part 1?", options: ["1–2 minutes", "4–5 minutes", "10 minutes", "20 minutes"], answer: 1, explain: "Part 1 is 4–5 minutes of questions about you." },
            { q: "In Part 2, how long do you get to plan?", options: ["No time", "30 seconds", "1 minute", "5 minutes"], answer: 2, explain: "One minute to make notes, then up to 2 minutes to talk." },
            { q: "Which part is a deeper discussion of ideas?", options: ["Part 1", "Part 2", "Part 3"], answer: 2, explain: "Part 3 asks about people and society, linked to the Part 2 topic." },
            { q: "Which of these is NOT scored?", options: ["Fluency", "Your accent", "Grammar", "Vocabulary"], answer: 1, explain: "Any accent is fine. Pronunciation is about being easy to understand." },
            { q: "A strong Part 1 answer is usually…", options: ["One word", "2–3 sentences", "A 2-minute speech"], answer: 1, explain: "Answer, give a reason, add an example: about 2–3 sentences." },
            { q: "You didn't understand the question. What can you do?", options: ["Stay silent", "Guess the topic", "Ask: \"Could you repeat that?\""], answer: 2, explain: "Asking for repetition is allowed and does not lower your score." },
            { q: "In Part 2, when should you stop talking?", options: ["After 30 seconds", "When the examiner stops you", "After the first cue point"], answer: 1, explain: "Keep going until the examiner says \"Thank you\"." }
          ]
        },
        {
          id: "speaking-order",
          kind: "order",
          title: "Build strong answers",
          intro: "Drag the sentences into the method's order.",
          rounds: [
            {
              prompt: "Part 1 · A-R-E · \"Do you like reading?\"",
              slots: ["Answer", "Reason", "Example"],
              items: ["Yes, quite a lot.", "It helps me relax after work.", "Right now, I'm reading a mystery novel."]
            },
            {
              prompt: "Part 3 · OREO · \"Why do people like travelling?\"",
              slots: ["Opinion", "Reason", "Example", "Opinion"],
              items: ["I'd say it's mainly to relax.", "Work and study are stressful.", "For example, my parents visit Da Lat every summer.", "So, travel helps people escape their routine."]
            },
            {
              prompt: "Part 2 · your 2 minutes",
              slots: ["~10 sec", "~30 sec", "~50 sec", "~30 sec"],
              items: ["Introduce: \"I'd like to describe…\"", "Describe: where, when, what", "Tell a story: \"What I remember most is…\"", "Explain why: \"It matters because…\""]
            }
          ]
        },
        {
          id: "speaking-phrases",
          kind: "sort",
          title: "Useful phrases",
          intro: "What does each phrase help you do?",
          rounds: [
            {
              prompt: "Sort the phrases",
              buckets: ["Give an opinion", "Compare", "Buy time"],
              items: [["I'd say that…", "Give an opinion"], ["In my view…", "Give an opinion"], ["From my point of view…", "Give an opinion"], ["Compared to the past…", "Compare"], ["Whereas…", "Compare"], ["Unlike in my parents' time…", "Compare"], ["That's an interesting question…", "Buy time"], ["Let me think…", "Buy time"], ["Another thing is…", "Buy time"]]
            }
          ]
        },
        {
          id: "speaking-better",
          kind: "mcq",
          title: "Which answer is better?",
          intro: "Choose the answer an examiner would like most.",
          items: [
            { q: "\"Do you like reading?\"", options: ["Yes, I do.", "Yes, quite a lot. It helps me relax after work, and right now I'm reading a mystery novel.", "Reading is an activity that many people around the world enjoy for many reasons, and there are many types of books…"], answer: 1, explain: "Answer + reason + example, in 2–3 natural sentences." },
            { q: "\"Are you a tidy person?\"", options: ["Not really, to be honest. I'm so busy that my desk gets messy, but I tidy everything at the weekend.", "No.", "Tidiness is very important in modern society."], answer: 0, explain: "A direct answer, an honest reason and a real detail. The third one doesn't answer about you." },
            { q: "Part 2 planning: what should your notes look like?", options: ["Full sentences for the whole talk", "5–8 keywords, one per cue point", "Nothing: just start talking"], answer: 1, explain: "Keywords are fast to write and easy to read while you talk." },
            { q: "\"Why do people travel more today?\" (Part 3)", options: ["I like travelling.", "I'd say flights are much cheaper now. For example, budget airlines fly to Bangkok for very little. So travel is easier for everyone.", "Because."], answer: 1, explain: "Part 3 is about people in general: opinion, reason, example, then sum up." },
            { q: "Which is a good way to keep talking in Part 2?", options: ["\"Another thing is…\"", "Stopping after 40 seconds", "Repeating the question"], answer: 0, explain: "Phrases like \"Another thing is…\" or \"What I mean is…\" keep you going." }
          ]
        },
        {
          id: "speaking-judge-p1",
          kind: "speak",
          title: "Part 1: tidiness",
          intro: "The topic from the 18 Nov recording. Answer with A-R-E.",
          tasks: [
            { id: "tidy-person", part: 1, title: "Are you tidy?", question: "Are you a tidy person?", method: "ARE", time: 30, targetWords: ["tidy", "messy", "organised", "clean up", "put away"], minTarget: 1 },
            { id: "tidy-room", part: 1, title: "Your room", question: "How do you keep your room tidy?", method: "ARE", time: 30, targetWords: ["tidy", "messy", "organised", "clean up", "put away"], minTarget: 1 },
            { id: "tidy-child", part: 1, title: "As a child", question: "Were you tidy when you were a child?", method: "ARE", time: 30, targetWords: ["tidy", "messy", "toys", "parents"], minTarget: 1 },
            { id: "tidy-work", part: 1, title: "Tidy at work", question: "Is it important to keep your desk tidy at work or school?", method: "ARE", time: 30, targetWords: ["tidy", "organised", "focus", "messy"], minTarget: 1 }
          ]
        },
        {
          id: "speaking-judge-p23",
          kind: "speak",
          title: "Parts 2 and 3",
          intro: "The cue card from the slides, plus two Part 3 questions.",
          tasks: [
            { id: "p2-place", part: 2, title: "A place you like to visit", question: "Describe a place you like to visit.", cue: ["where it is", "how often you go", "what you do there", "and explain why you like it"], method: "P2", prep: 60, time: 120 },
            { id: "p3-travel", part: 3, title: "Why people travel", question: "Why do people like travelling?", method: "OREO", time: 60 },
            { id: "p3-tidy-school", part: 3, title: "Tidiness at school", question: "Should schools teach children to be tidy?", method: "OREO", time: 60, targetWords: ["tidy", "responsible", "habit", "organised"], minTarget: 1 }
          ]
        }
      ]
    },

    // ------------------------------------------------------------------ 5
    {
      id: "writing",
      title: "Writing skills",
      subtitle: "Task 1 reports and Task 2 essays",
      source: "Slides · 19 Nov",
      color: "sky",
      activities: [
        {
          id: "writing-tf",
          kind: "mcq",
          title: "True or false?",
          intro: "The warm-up quiz from the slides, plus two more.",
          items: [
            { q: "Task 1 needs your opinion.", options: ["True", "False"], answer: 1, explain: "Task 1 only describes the data. No opinions." },
            { q: "Task 2 is worth more marks than Task 1.", options: ["True", "False"], answer: 0, explain: "Task 2 counts twice as much." },
            { q: "140 words is fine for Task 1.", options: ["True", "False"], answer: 1, explain: "Under 150 words loses marks." },
            { q: "Bullet points are fine in essays.", options: ["True", "False"], answer: 1, explain: "Write full paragraphs." },
            { q: "Every Task 1 needs an overview.", options: ["True", "False"], answer: 0, explain: "No clear overview usually means Band 5 or lower for Task Achievement." },
            { q: "You should spend about 40 minutes on Task 2.", options: ["True", "False"], answer: 0, explain: "20 minutes for Task 1, 40 for Task 2." }
          ]
        },
        {
          id: "writing-types",
          kind: "mcq",
          title: "Name the essay type",
          intro: "Read the last line of each question.",
          items: [
            { q: "University should be free. Do you agree or disagree?", options: ["Opinion", "Discussion", "Problem–solution", "Advantages", "Two-part"], answer: 0, explain: "Clue: \"agree or disagree\"." },
            { q: "Cities are overcrowded. What problems does this cause, and how can they be solved?", options: ["Opinion", "Discussion", "Problem–solution", "Advantages", "Two-part"], answer: 2, explain: "Clue: \"problems … solved\"." },
            { q: "Some prefer home-schooling; others prefer school. Discuss both views and give your opinion.", options: ["Opinion", "Discussion", "Problem–solution", "Advantages", "Two-part"], answer: 1, explain: "Clue: \"Discuss both views\"." },
            { q: "More people work from home. Do the advantages outweigh the disadvantages?", options: ["Opinion", "Discussion", "Problem–solution", "Advantages", "Two-part"], answer: 3, explain: "Clue: \"advantages outweigh the disadvantages\"." },
            { q: "Many young people move to big cities. Why is this? Is it a positive or negative development?", options: ["Opinion", "Discussion", "Problem–solution", "Advantages", "Two-part"], answer: 4, explain: "Two separate direct questions." },
            { q: "Some people believe advertising helps people make better choices. Others think it makes people buy things they don't need. Discuss both views and give your opinion.", options: ["Opinion", "Discussion", "Problem–solution", "Advantages", "Two-part"], answer: 1, explain: "The advertising essay from Lecture 2 is a discussion essay." }
          ]
        },
        {
          id: "writing-order",
          kind: "order",
          title: "PEEL and paragraph plans",
          intro: "Put each plan in order.",
          rounds: [
            {
              prompt: "Body paragraph · PEEL",
              slots: ["Point", "Explain", "Example", "Link"],
              items: ["Firstly, free university gives everyone an equal chance.", "Poorer students would no longer be held back by cost.", "For example, Germany has free tuition and many skilled workers.", "Therefore, free education helps society as a whole."]
            },
            {
              prompt: "Task 1 · four paragraphs",
              slots: ["1", "2", "3", "4"],
              items: ["Introduction: paraphrase the question", "Overview: main trends, no numbers", "Details 1: key numbers and comparisons", "Details 2: more key numbers"]
            }
          ]
        },
        {
          id: "writing-fill",
          kind: "fill",
          title: "Change words and linkers",
          intro: "From the café chart and the linker exercise.",
          bank: ["rose", "fell", "steadily", "overtook", "However", "Furthermore", "As a result"],
          items: [
            { q: "Coffee sales ___ from 120 to 300 cups a day.", answers: ["rose", "increased", "grew", "went up"], explain: "Upward change: rose / increased / grew." },
            { q: "Tea sales ___ slightly each year.", answers: ["fell", "decreased", "dropped", "declined"], explain: "Downward change: fell / decreased / dropped." },
            { q: "Coffee sales rose ___ from 2019 to 2024.", answers: ["steadily", "gradually"], explain: "The adverb goes after the verb: rose steadily." },
            { q: "In 2021, coffee ___ tea for the first time.", answers: ["overtook", "passed", "overtaken"], explain: "Overtook = became higher than." },
            { q: "Online learning is cheap. ___, it can feel lonely.", answers: ["However", "On the other hand", "Nevertheless"], explain: "Contrast: However, ..." },
            { q: "Cars pollute the air. ___, they cause traffic jams.", answers: ["Furthermore", "In addition", "Moreover", "Also"], explain: "Adding: Furthermore, ..." },
            { q: "Fuel prices rose sharply. ___, fewer people drove.", answers: ["As a result", "Therefore", "Consequently", "So"], explain: "Result: As a result, ..." }
          ]
        },
        {
          id: "writing-formal",
          kind: "match",
          title: "Keep it formal",
          intro: "Match each informal word to its formal version.",
          rounds: [
            {
              prompt: "Informal → formal",
              left: "Informal", right: "Formal",
              pairs: [["kids", "children"], ["a lot of", "many"], ["don't", "do not"], ["get better", "improve"], ["really big", "significant"], ["it's", "it is"]]
            }
          ]
        },
        {
          id: "writing-linkers",
          kind: "sort",
          title: "Sort the linkers",
          intro: "What job does each linker do?",
          rounds: [
            {
              prompt: "Sort the linkers",
              buckets: ["Adding", "Contrast", "Result", "Example"],
              items: [["Furthermore", "Adding"], ["In addition", "Adding"], ["However", "Contrast"], ["On the other hand", "Contrast"], ["Therefore", "Result"], ["As a result", "Result"], ["For instance", "Example"], ["such as", "Example"]]
            }
          ]
        },
        {
          id: "writing-best",
          kind: "mcq",
          title: "Pick the best sentence",
          intro: "Overview, thesis and conclusion.",
          items: [
            { q: "Which is the best Task 1 overview for the café chart?", options: ["Coffee sales were 120 in 2019, 150 in 2020 and 180 in 2021.", "Overall, coffee sales rose steadily while tea sales declined, and coffee overtook tea by 2021.", "I think coffee is better than tea.", "The chart shows cups sold at a café."], answer: 1, explain: "An overview starts with Overall, gives the main trends and uses no numbers." },
            { q: "Which is the strongest thesis? (University should be free. Do you agree?)", options: ["This essay will talk about free university.", "University is a thing that many people discuss.", "I strongly agree that university should be free, as it creates equal chances and a skilled workforce."], answer: 2, explain: "Clear view plus two reasons, which become your two body paragraphs." },
            { q: "Which is the best conclusion sentence?", options: ["In conclusion, I believe university should be free because it creates equal chances and a skilled workforce.", "In conclusion, another reason is that students can travel more.", "That's all I want to say about the topic."], answer: 0, explain: "Restate your view and sum up. No new ideas in the conclusion." }
          ]
        },
        {
          id: "writing-ai",
          kind: "write",
          title: "Short writing",
          intro: "Two short tasks with instant feedback.",
          tasks: [
            {
              id: "write-overview",
              title: "Write the café overview",
              prompt: "The table shows cups of coffee and tea sold per day at a café from 2019 to 2024. Write the OVERVIEW paragraph only (1–2 sentences).",
              table: { head: ["Year", "2019", "2020", "2021", "2022", "2023", "2024"], rows: [["Coffee", "120", "150", "180", "210", "260", "300"], ["Tea", "200", "190", "170", "160", "150", "140"]] },
              method: "OVERVIEW",
              minWords: 15,
              maxWords: 60
            },
            {
              id: "write-intro",
              title: "Write an introduction",
              prompt: "University should be free. Do you agree or disagree? Write the INTRODUCTION only: paraphrase the question and give a clear thesis with two reasons.",
              method: "INTRO",
              minWords: 30,
              maxWords: 80
            }
          ]
        }
      ]
    },
    // ------------------------------------------------------------------ 6
    {
      id: "trip",
      title: "A memorable trip",
      subtitle: "Travel words · past tenses · telling a story",
      source: "Lesson slides · 7 Dec",
      color: "coral",
      activities: [
        {
          id: "trip-match",
          kind: "match",
          title: "Travel words",
          intro: "Drag each meaning next to its word.",
          rounds: [
            {
              prompt: "Words from the lesson",
              left: "Word", right: "Meaning",
              pairs: [
                ["breathtaking", "so beautiful that you stop and look"],
                ["exhausting", "very, very tiring"],
                ["set off", "start a journey"],
                ["packed", "full of people"],
                ["affordable", "not expensive"],
                ["go sightseeing", "visit famous places as a tourist"]
              ]
            }
          ]
        },
        {
          id: "trip-gaps",
          kind: "fill",
          title: "Fill the gaps",
          intro: "Type the missing word, or tap one from the box.",
          bank: ["set off", "breathtaking", "sightseeing", "packed", "affordable", "exhausted"],
          items: [
            { q: "We ___ at 5 a.m. to avoid the traffic.", answers: ["set off"], explain: "Set off = start a journey." },
            { q: "The view from the top was ___.", answers: ["breathtaking"], explain: "Breathtaking = extremely beautiful. Much stronger than 'nice'." },
            { q: "On the first day, we went ___ in the old town.", answers: ["sightseeing"], explain: "Go sightseeing: visit the famous places." },
            { q: "The night market was ___ with tourists.", answers: ["packed"], explain: "Packed (with people) = very crowded." },
            { q: "The hotel was clean and ___, only $20 a night.", answers: ["affordable"], explain: "Affordable = not expensive." },
            { q: "After a 10-hour bus ride, we were ___.", answers: ["exhausted"], explain: "People feel exhausted (-ed). The bus ride is exhausting (-ing)." }
          ]
        },
        {
          id: "trip-edsounds",
          kind: "sort",
          title: "-ed sounds on holiday",
          intro: "Last week's rules: Tiền Đô → /ɪd/, Khi Sang Sông Phải Chờ Thu Phí → /t/, the rest → /d/.",
          rounds: [
            {
              prompt: "Sort the travel verbs by their -ed sound",
              buckets: ["/t/", "/d/", "/ɪd/"],
              items: [["booked", "/t/"], ["packed", "/t/"], ["walked", "/t/"], ["arrived", "/d/"], ["stayed", "/d/"], ["travelled", "/d/"], ["visited", "/ɪd/"], ["rented", "/ɪd/"], ["landed", "/ɪd/"]]
            }
          ]
        },
        {
          id: "trip-tenses",
          kind: "mcq",
          title: "Past simple or past continuous?",
          intro: "Choose the right form to tell the story.",
          items: [
            { q: "Last summer we ___ to Phu Quoc.", options: ["go", "went", "were going"], answer: 1, explain: "A finished trip in the past: past simple." },
            { q: "The sun ___ when we arrived.", options: ["shone", "was shining", "shines"], answer: 1, explain: "Background to the story: past continuous." },
            { q: "We were swimming when it ___ to rain.", options: ["started", "was starting", "starts"], answer: 0, explain: "The short action that interrupts the longer one: past simple." },
            { q: "While we ___ up the mountain, the fog came in.", options: ["drove", "were driving", "drive"], answer: 1, explain: "While + the longer action in progress: past continuous." },
            { q: "___, we missed the last ferry.", options: ["Unfortunately", "First", "In the end of"], answer: 0, explain: "Unfortunately introduces a bad surprise. 'In the end of' is wrong: say 'In the end' or 'At the end of the trip'." },
            { q: "I ___ the trip very much.", options: ["enjoy", "was enjoying", "enjoyed"], answer: 2, explain: "Your feeling about the whole finished trip: past simple. Enjoyed ends in /d/." }
          ]
        },
        {
          id: "trip-story",
          kind: "order",
          title: "Put the story in order",
          intro: "Drag the sentences into order. The linkers are the clues.",
          rounds: [
            {
              prompt: "A morning in the mountains",
              items: ["We set off from Hanoi at 6 a.m.", "While we were driving up the mountain, the fog came in.", "Suddenly, the sky cleared.", "Finally, we reached the top and the view was breathtaking."]
            },
            {
              prompt: "Part 2 · your 2 minutes",
              slots: ["Introduce", "Set off", "What happened", "Why you remember it"],
              items: ["I'd like to talk about a trip to Sa Pa last winter.", "We set off on a night bus, and the ride was exhausting.", "While we were walking through the rice terraces, the fog suddenly cleared.", "In the end, it was unforgettable because it was my first time seeing mountains."]
            }
          ]
        },
        {
          id: "trip-p1",
          kind: "speak",
          title: "Part 1: travelling",
          intro: "Answer with A-R-E. Watch the tense in the past questions.",
          tasks: [
            { id: "trip-like", part: 1, title: "Do you like travelling?", question: "Do you like travelling?", method: "ARE", time: 30, targetWords: ["relaxing", "explore", "local food", "sightseeing"], minTarget: 1 },
            { id: "trip-last", part: 1, title: "Your last holiday", question: "Where did you go on your last holiday?", method: "ARE", time: 30, targetWords: ["went", "visited", "stayed", "set off"], minTarget: 1 },
            { id: "trip-alone", part: 1, title: "Alone or with others?", question: "Do you prefer travelling alone or with others?", method: "ARE", time: 30, targetWords: ["prefer", "friends", "family", "alone"], minTarget: 1 },
            { id: "trip-future", part: 1, title: "A future trip", question: "Is there a place you'd like to visit in the future?", method: "ARE", time: 30, targetWords: ["I'd like to", "I'd love to", "visit"], minTarget: 1 }
          ]
        },
        {
          id: "trip-p23",
          kind: "speak",
          title: "Parts 2 and 3",
          intro: "The cue card from the slides, plus two Part 3 questions.",
          tasks: [
            { id: "p2-trip", part: 2, title: "A trip you remember", question: "Describe a trip you remember well.", cue: ["where you went", "who you went with", "what you did there", "and explain why you remember it"], method: "P2", prep: 60, time: 120, targetWords: ["set off", "while", "suddenly", "in the end", "breathtaking", "unforgettable"], minTarget: 2 },
            { id: "p3-tourism", part: 3, title: "Tourism", question: "Is tourism good or bad for a local area?", method: "OREO", time: 60, targetWords: ["jobs", "packed", "polluted", "however"], minTarget: 1 },
            { id: "p3-future-travel", part: 3, title: "Travel in the future", question: "Will people travel more or less in the future?", method: "OREO", time: 60 }
          ]
        }
      ]
    },
    // ------------------------------------------------------------------ 7
    {
      id: "reading",
      title: "Reading skills",
      subtitle: "Skim, scan, paraphrase · T/F/NG · headings · word limits",
      source: "Reading slides",
      color: "gold",
      activities: [
        {
          id: "read-facts",
          kind: "mcq",
          title: "The Reading test",
          intro: "How the test works. Answer from memory.",
          items: [
            { q: "How long is the Reading test?", options: ["40 minutes", "60 minutes", "90 minutes", "2 hours"], answer: 1, explain: "60 minutes for 3 passages and 40 questions." },
            { q: "How many questions are there?", options: ["30", "36", "40", "50"], answer: 2, explain: "40 questions, 1 mark each." },
            { q: "Do you get extra time to copy answers to the answer sheet?", options: ["Yes, 10 minutes", "Yes, 5 minutes", "No"], answer: 2, explain: "No extra time in Reading. Write answers on the sheet as you go." },
            { q: "Do wrong answers lose marks?", options: ["Yes, half a mark", "Yes, one mark", "No, so never leave a blank"], answer: 2, explain: "There is no penalty. If you don't know, guess." },
            { q: "Does spelling matter?", options: ["Yes, a misspelt answer is wrong", "No, only meaning counts", "Only for names"], answer: 0, explain: "A misspelt answer is marked wrong. Copy carefully from the text." },
            { q: "About 30 / 40 correct is roughly band…", options: ["5.5", "6", "7", "8"], answer: 2, explain: "Academic Reading, approximately: 23/40 ≈ band 6, 30/40 ≈ band 7, 35/40 ≈ band 8." },
            { q: "Which passage is usually the hardest?", options: ["Passage 1", "Passage 2", "Passage 3", "They are the same"], answer: 2, explain: "Each passage is harder than the last. Save the most time for Passage 3." },
            { q: "A good time plan for the three passages is…", options: ["20 · 20 · 20 minutes", "17 · 20 · 23 minutes", "25 · 20 · 15 minutes", "10 · 20 · 30 minutes"], answer: 1, explain: "Passage 1 · 17 min, Passage 2 · 20 min, Passage 3 · 23 min. Stuck for 2 minutes? Guess and move on." }
          ]
        },
        {
          id: "read-skimscan",
          kind: "sort",
          title: "Skim or scan?",
          intro: "Skim = read fast for the main idea. Scan = hunt for one detail. Drag each task into the right box.",
          rounds: [
            {
              prompt: "Which skill do you need?",
              buckets: ["Skim", "Scan"],
              items: [
                ["Decide what the whole passage is about", "Skim"],
                ["Choose a heading for a paragraph", "Skim"],
                ["Read the first sentence of each paragraph", "Skim"],
                ["Get the main idea in 2–3 minutes", "Skim"],
                ["Find the year the library opened", "Scan"],
                ["Find an architect's name", "Scan"],
                ["Look for numbers and capital letters", "Scan"],
                ["Find how many books the library holds", "Scan"]
              ]
            }
          ]
        },
        {
          id: "read-paraphrase",
          kind: "match",
          title: "Spot the paraphrase",
          intro: "Questions almost never copy the text's words. Match each word in the text to its paraphrase in the question.",
          rounds: [
            {
              prompt: "From the slides",
              left: "In the text", right: "In the question",
              pairs: [
                ["a large number of", "many"],
                ["decline", "fall"],
                ["worldwide", "global"],
                ["children", "young people"]
              ]
            },
            {
              prompt: "More paraphrases",
              left: "In the text", right: "In the question",
              pairs: [
                ["rose sharply", "increased dramatically"],
                ["elderly people", "senior citizens"],
                ["not cheap", "expensive"],
                ["began", "started"],
                ["at the moment", "currently"],
                ["the majority of", "most"]
              ]
            }
          ]
        },
        {
          id: "read-tfng",
          kind: "mcq",
          title: "True, False or Not Given?",
          intro: "TRUE: the text says the same thing. FALSE: it says the opposite. NOT GIVEN: it doesn't say.",
          items: [
            { text: "The Hillside Library opened in 1962 with 3,000 books. In 1998, architect Mai Tran added a glass reading room. Today it holds over 80,000 books.", q: "The library opened in the 1960s.", options: ["TRUE", "FALSE", "NOT GIVEN"], answer: 0, explain: "1962 is in the 1960s." },
            { text: "The Hillside Library opened in 1962 with 3,000 books. In 1998, architect Mai Tran added a glass reading room. Today it holds over 80,000 books.", q: "It started with 30,000 books.", options: ["TRUE", "FALSE", "NOT GIVEN"], answer: 1, explain: "It started with 3,000, so the statement contradicts the text." },
            { text: "The Hillside Library opened in 1962 with 3,000 books. In 1998, architect Mai Tran added a glass reading room. Today it holds over 80,000 books.", q: "It was popular when it opened.", options: ["TRUE", "FALSE", "NOT GIVEN"], answer: 2, explain: "The text says nothing about how popular it was." },
            { text: "Most visitors are students.", q: "All visitors are students.", options: ["TRUE", "FALSE", "NOT GIVEN"], answer: 1, explain: "“Most” is not “all”, so this is a clear contradiction." },
            { text: "Bees help pollinate about a third of the food crops we eat.", q: "Bees are important for some of our food.", options: ["TRUE", "FALSE", "NOT GIVEN"], answer: 0, explain: "“About a third of the food crops” = some of our food. Same meaning, different words." },
            { text: "In many countries, bee numbers have fallen in recent decades.", q: "Bee numbers have risen in many countries.", options: ["TRUE", "FALSE", "NOT GIVEN"], answer: 1, explain: "Fallen is the opposite of risen." },
            { text: "Scientists point to pesticides, disease and habitat loss.", q: "Pesticides are the main cause of the problem.", options: ["TRUE", "FALSE", "NOT GIVEN"], answer: 2, explain: "Pesticides are one of three causes. The text never says which is the main one. Don't use your own knowledge." },
            { text: "Riders unlock a bike with an app, cycle across town and leave it at any station.", q: "Riders need a smartphone app to unlock a bike.", options: ["TRUE", "FALSE", "NOT GIVEN"], answer: 0, explain: "“Unlock a bike with an app” matches." },
            { text: "Riders unlock a bike with an app, cycle across town and leave it at any station.", q: "Riders must return the bike to the station where they took it.", options: ["TRUE", "FALSE", "NOT GIVEN"], answer: 1, explain: "They can leave it at any station, so this contradicts the text." },
            { text: "The schemes cut traffic and help people stay fit.", q: "Bike-sharing is cheaper than taking the bus.", options: ["TRUE", "FALSE", "NOT GIVEN"], answer: 2, explain: "Prices are never mentioned." }
          ]
        },
        {
          id: "read-headings",
          kind: "mcq",
          title: "Choose the heading",
          intro: "Read the whole paragraph, then pick the heading for its main idea, not one small detail.",
          items: [
            { text: "Many cities now offer bike-sharing schemes. Riders unlock a bike with an app, cycle across town and leave it at any station. The schemes cut traffic and help people stay fit.", q: "Best heading?", options: ["The history of the bicycle", "A new way to get around cities", "Why traffic is getting worse"], answer: 1, explain: "History is never mentioned. Traffic is one detail, and the text says it falls." },
            { text: "Bees help pollinate about a third of the food crops we eat. In many countries, bee numbers have fallen in recent decades. Scientists point to pesticides, disease and habitat loss.", q: "Best heading?", options: ["How bees make honey", "Why bees are in decline", "Types of food crops"], answer: 1, explain: "The paragraph moves from the topic (bees) to the problem (numbers falling) to the causes. Crops are only a detail; honey is never mentioned." },
            { text: "Night markets have become a big attraction for tourists. Visitors can try street food, buy cheap clothes and listen to live music. Some markets now stay open until 2 a.m. at weekends.", q: "Best heading?", options: ["The dangers of street food", "Why night markets attract visitors", "Shopping for clothes online"], answer: 1, explain: "Food, clothes and music are all reasons visitors come. “Street food” is one detail, and danger is never mentioned." },
            { text: "Working from home has clear benefits. Employees save time and money on travel. However, many say they feel lonely and find it hard to stop working in the evening.", q: "Best heading?", options: ["The cost of travel to work", "The good and bad sides of working from home", "How to find a new job"], answer: 1, explain: "The paragraph gives benefits, then problems (“However”). Travel costs are one detail." },
            { text: "Learning a second language changes the brain. Studies show that bilingual children are often better at focusing and switching between tasks. Some researchers believe it may even delay memory loss in old age.", q: "Best heading?", options: ["Benefits of speaking two languages", "Memory problems in old age", "The best age to start school"], answer: 0, explain: "Every sentence is about what bilingualism does for the brain. Memory loss is a detail in the last sentence." }
          ]
        },
        {
          id: "read-wordlimit",
          kind: "mcq",
          title: "Check the word limit",
          intro: "Read the limit first, every time. Copy words exactly from the text.",
          items: [
            { text: "In 1998, architect Mai Tran added a glass reading room.", q: "NO MORE THAN TWO WORDS · In 1998, Mai Tran added a ___.", options: ["glass reading room", "reading room", "glass room"], answer: 1, explain: "“Glass reading room” is three words, over the limit. “Glass room” isn't in the text." },
            { text: "The Hillside Library opened in 1962 with 3,000 books.", q: "ONE WORD AND/OR A NUMBER · The library opened with ___ books.", options: ["3,000", "three thousand books", "about 3,000"], answer: 0, explain: "Just the number. “Three thousand books” repeats the word after the gap, and “about” isn't in the text." },
            { text: "Riders unlock a bike with an app, cycle across town and leave it at any station.", q: "NO MORE THAN TWO WORDS · Riders can leave the bike at ___.", options: ["any station", "a station near home", "the station"], answer: 0, explain: "“Any station” is two words copied from the text. The other answers change the meaning." },
            { text: "Scientists point to pesticides, disease and habitat loss.", q: "ONE WORD ONLY · Pesticides, disease and the loss of ___ harm bees.", options: ["habitat", "habitats loss", "their habitat"], answer: 0, explain: "One word, copied exactly. The sentence must still be grammatical: the loss of habitat." },
            { text: "The museum is open from 9 a.m. to 5 p.m., but closes at noon on Sundays.", q: "NO MORE THAN TWO WORDS · On Sundays the museum closes at ___.", options: ["noon", "12 o'clock midday", "noon on Sundays"], answer: 0, explain: "“Noon” is in the text and within the limit. Don't repeat words that are already in the question." }
          ]
        },
        {
          id: "read-steps",
          kind: "order",
          title: "Step by step",
          intro: "Put each method's steps in order.",
          rounds: [
            { prompt: "How to skim", slots: ["1", "2", "3"], items: ["Read the title and any headings", "Read the first sentence of each paragraph", "Note one key word per paragraph"] },
            { prompt: "How to scan", slots: ["1", "2", "3"], items: ["Decide: a name, a number or a date?", "Let your eyes jump down the text", "Found it? Read that sentence carefully"] },
            { prompt: "Matching headings", slots: ["1", "2", "3"], items: ["Read the paragraph first", "Choose the main idea, not one detail", "Cross out the heading you used"] },
            { prompt: "Completion questions", slots: ["1", "2", "3", "4"], items: ["Read the word limit", "Predict the word type: noun, verb, number?", "Copy the words exactly from the text", "Check spelling and grammar"] }
          ]
        }
      ]
    }
  ]
};
