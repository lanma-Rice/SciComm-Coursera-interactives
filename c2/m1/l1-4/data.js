/* Course 2 · Module 1 · Lecture 1.4: Writing Science News
   Source: Course II Ungraded Assessments doc. */
window.LECTURE = {
  id: "c2/m1/l1-4",
  intro: "<span class=\"sc-fictional\">Fictional examples</span> The people, study and numbers in these activities are made up for practice.",
  activities: [
    {
      title: "Activity 1: Fix the pitch",
      meta: "Optional · About 2–3 minutes · Click and replace",
      instructions: "A freelance writer learned from an embargoed press release that a study of wild bees on rooftop gardens will be published on April 9. She is pitching it to Jordan Lee, the news editor named on the publication’s pitch page. Select each highlighted part and choose the wording that makes the pitch stronger.",
      steps: [{
        type: "revise",
        retryFeedback: "Ask who will read this and what would make them stop. Is the pitch addressed to a person, and does it say what is new?",
        segments: [
          { text: "To whom it may concern,", prompt: "1. Address the pitch. Replace the greeting with:", options: [
            { text: "Dear Jordan Lee,", correct: true, feedback: "Address a pitch to a particular person when you can, usually an editor. The pitch page names Jordan Lee." },
            { text: "Dear Editor,", feedback: "This is still general. When you can find a specific person, address your pitch to them." },
            { text: "Hello, newsroom team,", feedback: "A general greeting doesn’t reach a particular person. The pitch page names the editor, so use the name." }
          ]},
          "\n",
          { text: "I’d like to pitch a story about bees.", prompt: "2. Lead with a hook. Replace the opening with:", options: [
            { text: "Do rooftop gardens help wild bees? A new study answers that just before the city votes on a green-roof rule.", correct: true, feedback: "This opens with a hook and shows why the story matters now: the study is about to be published, and a council vote is coming." },
            { text: "I’ve always loved writing about nature, and I think your readers would enjoy a story about bees.", feedback: "Your enthusiasm is fine, but a pitch should lead with what is newsworthy and why readers would care now." },
            { text: "This is an important topic that deserves more attention.", feedback: "It doesn’t say what is new. Lead with the hook and the newsworthy development, in clear language." }
          ]},
          " The first city-wide survey of wild bees on rooftop gardens will be published on April 9. I would explain the findings in plain language and include comments from the study’s authors.\nI’m a freelance writer, and my articles on urban ecology have appeared in my university’s newspaper (links below). Thank you for considering it."
        ],
        reveal: "<h3 class=\"sc-step-heading\">The stronger pitch</h3><blockquote><p>Dear Jordan Lee,</p><p>Do rooftop gardens help wild bees? A new study answers that just before the city votes on a green-roof rule. The first city-wide survey of wild bees on rooftop gardens will be published on April 9. I would explain the findings in plain language and include comments from the study’s authors.</p><p>I’m a freelance writer, and my articles on urban ecology have appeared in my university’s newspaper (links below). Thank you for considering it.</p></blockquote><ul class=\"sc-checklist\"><li>Address a specific editor.</li><li>Lead with the hook and why it matters now.</li><li>Keep it brief.</li><li>Explain why you’re the right person to write it.</li></ul><p>This pitch is three short paragraphs and already explains why she can write the story. Send it at least a week before the study is published.</p>"
      }],
      completion: "<p>A strong pitch goes to a named person, opens with a hook, says why the story matters now, and says why you can write it.</p>"
    },
    {
      title: "Activity 2: Cut the story",
      meta: "Optional · About 1–2 minutes",
      steps: [{
        type: "multi",
        context: "<p>News stories follow the inverted pyramid: the most important information comes first and the least important comes last.</p><div class=\"sc-pyramid\" role=\"img\" aria-label=\"Inverted pyramid, from top to bottom: most important information, supporting details, background.\"><div class=\"l1\"><strong>Most important information</strong>Who, what, when, where, why it matters</div><div class=\"l2\"><strong>Supporting details</strong>Data, examples, quotes</div><div class=\"l3\"><strong>Background</strong>Context readers can do without</div></div>",
        instructions: "The editor says this story is two paragraphs too long for the page. Choose the two paragraphs to cut so readers still get the story.",
        prompt: "Select the two paragraphs to cut",
        retryFeedback: "Which two paragraphs would readers miss least? Think about where background goes in a news story.",
        correctFeedback: "The story still works without the last two paragraphs.",
        options: [
          { text: "1. Rooftop gardens with more kinds of flowers host more kinds of wild bees, according to a city-wide survey published today by Riverbend University researchers.", feedback: "This is the lead. It covers the who, what, when and where. Keep it." },
          { text: "2. The findings arrive as the city council prepares to vote on a green-roof rule later this month.", feedback: "This explains why the story matters now. Keep it near the top." },
          { text: "3. The team counted bees on 40 rooftop gardens over one summer.", feedback: "Data and examples support the main news. Cut background before cutting these." },
          { text: "4. “Even small rooftops can be a refuge for pollinators,” said lead author Dr. Ana Ruiz.", feedback: "Quotes from the people involved add voice and credibility, and anyone you quote should agree to be quoted by name. Cut background first." },
          { text: "5. Rooftop gardens have become more common in the city over the past decade.", correct: true, feedback: "Background is the least essential information and belongs last." },
          { text: "6. Wild bees pollinate many native plants.", correct: true, feedback: "The story still makes sense without it." }
        ],
        reveal: "<h3 class=\"sc-step-heading\">How this story fits the pyramid</h3><p>Paragraphs 1 and 2 are the most important information, 3 and 4 are supporting details, and 5 and 6 are background. An editor can cut from the end without losing the story.</p>"
      }],
      completion: "<p>Put the most important information first. Background goes last, where it can be cut without losing the story.</p>"
    },
    {
      title: "Activity 3: Is it news?",
      meta: "Optional · About 1 minute",
      steps: [{
        type: "choice",
        context: "<p>News is about what’s new. You are a freelance science writer choosing which idea to pitch this week.</p>",
        prompt: "Which idea has the strongest reason to run now?",
        retryFeedback: "Ask yourself: why would a reader care about this story now? Would they be just as interested next month?",
        options: [
          { text: "A study of wild bees that will be published next week, just before the city votes on a green-roof rule", correct: true, feedback: "There is a clear reason to run this story now: a publication date and a vote. News is about what’s new." },
          { text: "An explainer on how wild bees pollinate plants, which would be just as interesting next month or next year", feedback: "Interesting, but nothing makes it news today. Ask whether readers would be just as interested a day, a week, a month or a year later." },
          { text: "A profile of a beekeeper with no connection to any upcoming event", feedback: "A news publication needs a reason to run a story on a particular day. This idea doesn’t have one yet." }
        ]
      }],
      completion: "<p>News is what’s new. Before you pitch, name the reason the story matters now.</p>"
    }
  ]
};
