/* Course 2 · Module 3 · Lecture 3.1: Knowing Your Audience */
window.LECTURE = {
  id: "c2/m3/l3-1",
  activities: [
    {
      title: "Activity 1: Match the topic to the outlet",
      meta: "Optional · About 2 minutes · Matching",
      instructions: "Each topic below is best aimed at one outlet. Match each topic to the outlet that would reach the right readers. You can try again as many times as you like; your correct matches stay in place.",
      figure: "<p class=\"sc-covers-label\">Three outlets you could write for</p><ul class=\"sc-covers\"><li><img src=\"img/sky-beyond.png\" alt=\"Sky &amp; Beyond website with the headline New Exoplanet Could Support Life\" width=\"487\" height=\"238\"><span>Astronomy website or general science publication</span></li><li><img src=\"img/city-journal.png\" alt=\"The City Journal newspaper with the headline Invasive Plant Spotted in Local Area\" width=\"495\" height=\"259\"><span>Local newspaper or local publication</span></li><li><img src=\"img/daily-chronicle.png\" alt=\"The Daily Chronicle op-ed page with the headline Why Science Funding Matters Now\" width=\"507\" height=\"277\"><span>Op-ed page or high-profile publication</span></li></ul>",
      steps: [{
        type: "match",
        selectLabel: "Best outlet",
        options: [
          "An astronomy website or general science publication",
          "A local newspaper or local publication where the plant has been introduced",
          "An op-ed page or other high-profile publication"
        ],
        retryFeedback: "Not the best fit. Ask who needs to read this, and where those people already look. Your correct matches are saved.",
        items: [
          { text: "A new discovery in planetary science", answer: "An astronomy website or general science publication", feedback: "You reach astronomy and science enthusiasts." },
          { text: "A new invasive plant that gardeners should watch for", answer: "A local newspaper or local publication where the plant has been introduced", feedback: "Readers in the region where the plant has arrived are the ones who need to watch for it: local residents and gardeners." },
          { text: "A policy issue you want policymakers to act on", answer: "An op-ed page or other high-profile publication", feedback: "A high-profile page reaches policymakers and concerned citizens." }
        ]
      }],
      completion: "<p>Narrowing down your audience helps you decide where to publish. Sometimes it works the other way too: if you are offered a chance to write for a publication, find out who reads it.</p>"
    },
    {
      title: "Activity 2: Same topic, different readers",
      meta: "Optional · About 3 minutes · Three short steps",
      context: "<p>You are writing a short piece about a child’s vaccination visit. Your readers differ, and so should the piece.</p><div class=\"sc-readers\"><div class=\"sc-reader\"><svg viewBox=\"0 0 24 24\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M5 12.5l4.5 4.5L19 7.5\"/></svg><div><strong>Readers A</strong><span>Already comfortable with vaccines</span></div></div><span class=\"sc-vs\" aria-hidden=\"true\">vs</span><div class=\"sc-reader\"><svg viewBox=\"0 0 24 24\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" focusable=\"false\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M9.5 9.5a2.5 2.5 0 1 1 3.6 2.2c-.7.4-1.1 1-1.1 1.8\"/><path d=\"M12 17h.01\"/></svg><div><strong>Readers B</strong><span>Have questions about safety</span></div></div></div>",
      steps: [
        {
          type: "choice", heading: "Step 1",
          prompt: "Your readers are already comfortable with vaccines. Which version fits them best?",
          retryFeedback: "Think about what these readers already know and what they want from the piece.",
          options: [
            { text: "Vaccines are safe, effective, and a normal part of growing up. Questions? Talk to your healthcare team.", correct: true, feedback: "Short and reassuring respects what they already know." },
            { text: "How was it tested? Tested in multiple places with thousands of participants. Monitored for safety and effectiveness. Tracked after approval through national safety systems. Serious side effects are very rare.", feedback: "This detail is not wrong, but for readers who are already comfortable it can feel boring and unnecessary." }
          ]
        },
        {
          type: "choice", heading: "Step 2",
          prompt: "Now your readers have questions about vaccine safety. Which version fits them best?",
          retryFeedback: "Think about what these readers want to know.",
          options: [
            { text: "Vaccines are safe, effective, and a normal part of growing up. Questions? Talk to your healthcare team.", feedback: "It is friendly, but it does not answer their questions." },
            { text: "How was it tested? Tested in multiple places with thousands of participants. Monitored for safety and effectiveness. Tracked after approval through national safety systems. Serious side effects are very rare.", correct: true, feedback: "For readers with safety concerns, the testing details are important and of real interest." }
          ]
        },
        {
          type: "multi", heading: "Step 3",
          instructions: "Your readers are general adults. You want to mention hypertension.",
          prompt: "Select every good way to handle the term.",
          retryFeedback: "Would a general reader know this term? Check each option again.",
          correctFeedback: "When in doubt, use plain language or explain a term the first time you use it. Don’t assume your readers know it. The same goes for acronyms.",
          options: [
            { text: "Use plain language: high blood pressure", correct: true, feedback: "Plain language works for general readers." },
            { text: "Define it the first time you use it: a condition in which blood pressure stays higher than normal over time", correct: true, feedback: "Defining a term on first use helps readers who haven’t met it." },
            { text: "Use hypertension on its own, because it is the medical term", feedback: "Don’t assume your readers know it." }
          ]
        }
      ],
      completion: "<p>The same topic can need different detail and different words for different readers. Think about what your audience knows and how interested they are.</p>"
    }
  ]
};
