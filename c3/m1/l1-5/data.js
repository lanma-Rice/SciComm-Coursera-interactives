/* Course 3 · Module 1 · Lecture 1.5: Speaking with Children
   Source: Course III Ungraded Assessments doc. Scenarios and people are fictional. */
window.LECTURE = {
  id: "c3/m1/l1-5",
  activities: [
    {
      title: "Activity 1: Which audience?",
      meta: "Optional · About 2 minutes · Matching",
      instructions: "A fictional scientist is visiting three groups. Match each group to the approach most likely to work.",
      steps: [{
        type: "match",
        options: ["Run a short, hands-on activity", "Ask them questions and build on what they already know", "Treat them as young adults and connect your work to careers"],
        placeholder: "Choose an approach…",
        retryFeedback: "Think about how old they are and what they already know and care about.",
        items: [
          { text: "A second-grade class (ages 7 to 8) that gets restless after a few minutes", answer: "Run a short, hands-on activity", feedback: "Children ages 6 to 9 lose interest if you talk too long. Something hands-on holds their attention." },
          { text: "A group of 11-year-olds who already know a lot about animals", answer: "Ask them questions and build on what they already know", feedback: "Kids this age know quite a lot and respond to questions. Don’t talk down to them." },
          { text: "A high-school assembly of 16-year-olds", answer: "Treat them as young adults and connect your work to careers", feedback: "Teenagers can handle complex ideas, and they’re starting to think about careers." }
        ],
        reveal: "<h3 class='sc-step-heading'>What works at each age</h3><ul class='sc-c3cards'><li class='sc-c3card sc-c3card--pink'><strong>Ages 6–9</strong><img class='sc-img' src='img/ages-6-9.webp' alt='A girl with curly hair looks at the camera in a classroom. Next to her, a boy looks up in wonder.' width='700' height='562'><ul><li>Attention fades fast.</li><li>Don’t talk too long.</li><li>Hands-on beats sitting still.</li></ul></li><li class='sc-c3card sc-c3card--green'><strong>Ages 10–12</strong><img class='sc-img' src='img/ages-10-12.webp' alt='A teacher stands at a flip chart in a bright classroom while many children raise their hands.' width='864' height='556'><ul><li>They already know quite a lot.</li><li>Ask them questions.</li><li>Invite them to explain what they think.</li></ul></li><li class='sc-c3card'><strong>Teenagers</strong><img class='sc-img' src='img/teenagers.webp' alt='Five teenagers sit at a classroom desk, looking toward the front.' width='700' height='468'><ul><li>Treat them like young adults.</li><li>Skip old cultural references.</li><li>Humor has to land.</li><li>Connect science to careers.</li></ul></li></ul>"
      }],
      completion: "<p>Match your approach to the age: hands-on and short for the youngest, questions for 10 to 12, and respect and careers for teenagers.</p>"
    },
    {
      title: "Activity 2: The first scientist they meet",
      meta: "Optional · About 2 minutes · Scenario",
      instructions: "A fictional marine biologist, Dr. Lena Ortiz, is visiting a fifth-grade class. She may be the first scientist these children have ever met.",
      steps: [
        {
          type: "choice", heading: "1. How to introduce yourself",
          prompt: "How should she start?",
          shuffle: true,
          retryFeedback: "Think about what would make a child curious about who a scientist is.",
          options: [
            { text: "Tell them how she got interested in science and what a typical day at work is like.", correct: true, feedback: "Your personal story shows children what a scientist is like, and your enthusiasm is catching." },
            { text: "List her degrees, awards and publications so they know she is an expert.", feedback: "A list of credentials doesn’t connect with children, and it doesn’t show them what scientists do." },
            { text: "Start with a list of key vocabulary words they will need.", feedback: "Avoid technical language, especially at the start. Open with a story." }
          ]
        },
        {
          type: "choice", heading: "2. How to close",
          prompt: "How should she end?",
          shuffle: true,
          retryFeedback: "Think about what would make a child want to become a scientist.",
          options: [
            { text: "“There are still big mysteries about the ocean, and we need curious people like you to help solve them.”", correct: true, feedback: "Letting children know that we don’t know everything invites them to see themselves as scientists." },
            { text: "“Now you know everything scientists know about the ocean.”", feedback: "Presenting science as a finished list of facts gives children no reason to join in." },
            { text: "“Science has already found the big answers, so your job is to remember them.”", feedback: "That makes science sound like memorizing. Highlight the open questions instead." }
          ],
          reveal: "<h3 class='sc-step-heading'>Science is more than a list of known facts</h3><ul class='sc-c3cards sc-c3cards--two'><li class='sc-c3card'><strong>Known facts</strong><ul><li>The Earth orbits the Sun.</li><li>Water boils at 100°C at standard pressure.</li><li>Living things are made of cells.</li><li>Matter is made of atoms.</li></ul></li><li class='sc-c3card sc-c3card--green'><strong>Unanswered questions</strong><ul><li>What is dark matter?</li><li>Are we alone in the universe?</li><li>How does the brain give rise to consciousness?</li><li>How will life adapt to climate change?</li></ul></li></ul>"
        }
      ],
      completion: "<p>Share your own story, show your enthusiasm, and invite children into the open questions of science.</p>"
    }
  ]
};
