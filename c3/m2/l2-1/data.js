/* Course 3 · Module 2 · Lecture 2.1: Crafting Your Message
   Source: Course III Ungraded Assessments doc. Fictional examples. */
window.LECTURE = {
  id: "c3/m2/l2-1",
  activities: [
    {
      title: "Activity 1: Build the pyramid",
      meta: "Optional · About 2 minutes · Sorting",
      instructions: "A fictional entomologist is preparing a talk about the corn borer, a crop pest. Her messages are listed below. Sort each by how much the talk needs it.",
      steps: [{
        type: "sort",
        poolLabel: "Messages",
        categories: [
          { id: "essential", label: "1. Essential", hint: "The one thing to remember" },
          { id: "important", label: "2. Important", hint: "Directly supports it" },
          { id: "nice", label: "3. Nice to have", hint: "Interesting, not necessary" }
        ],
        retryFeedback: "Ask: if I cut this, does the audience still get the main message? Essential is the message itself, important points support it directly, and nice-to-have points are optional.",
        cards: [
          { category: "essential", text: "Rotating corn with beans can cut borer damage in half.", feedback: "This is the one thing she wants the audience to remember." },
          { category: "important", text: "Borers spend the winter in leftover corn stalks.", feedback: "It directly supports the message: it explains why rotation works." },
          { category: "important", text: "Beans aren’t a food for borers, so the pest has nowhere to lay its eggs.", feedback: "It directly supports the message by showing how rotation breaks the cycle." },
          { category: "nice", text: "The borer was first recorded in this country over a century ago.", feedback: "Interesting history, but the talk works without it. Cut it first if time is short." },
          { category: "nice", text: "A close cousin of the borer attacks peppers.", feedback: "Worth a mention if there’s time, but it doesn’t support the message." },
          { category: "nice", text: "Her lab keeps a collection of preserved borer specimens.", feedback: "A fun detail, not needed for the message." }
        ],
        reveal: "<h3 class='sc-step-heading'>The message pyramid</h3><ol class='sc-pyr'><li><strong>Essential</strong><br>1 message</li><li><strong>Important</strong><br>2 messages</li><li><strong>Nice to have</strong><br>3 messages</li></ol><p>The base holds the most items. When time is short, cut from the bottom of the pyramid first.</p>"
      }],
      completion: "<p>Rank messages like a pyramid: one essential message at the top, a few important points that support it, and optional extras at the base that go first when you need to cut.</p>"
    },
    {
      title: "Activity 2: Cut to fit",
      meta: "Optional · About 3 minutes · Scenario, 2 steps",
      instructions: "The same entomologist is giving her talk at a farm-community meeting.",
      steps: [
        {
          type: "choice",
          heading: "1. Write the take-home",
          prompt: "Which is the best one-sentence take-home message?",
          shuffle: true,
          retryFeedback: "A take-home message says what you want people to know or do, in one sentence.",
          options: [
            { text: "Rotate corn with beans next season to cut corn borer damage in half.", correct: true, feedback: "A clear message with an action the audience can take." },
            { text: "Corn borers and crop rotation.", feedback: "That is a topic label. It doesn’t say what the audience should take away." },
            { text: "Borers overwinter in stalks, rotation breaks their cycle, and beans add nitrogen to the soil.", feedback: "That is a list of three findings, not one message." }
          ]
        },
        {
          type: "choice",
          heading: "2. The slot just got shorter",
          reveal: "<p>Rank your points, and when time is short, cut from the bottom.</p><figure class='sc-fig'><img class='sc-img' src='img/too-much-to-cover.webp' alt='A clock with two exclamation marks above a list titled Too much to cover. High priority, high priority, medium priority and low priority items are kept. A scissors line cuts off the lowest-priority item.' width='720' height='1407' style='max-width:360px'><figcaption>Keep the high-priority points and cut the lowest first.</figcaption></figure>",
          prompt: "Her 20-minute slot is cut to 10. Her outline is: the hook, who she is, the evidence, three extra facts about the borer’s history, and a call to action that returns to the hook. What should she cut?",
          shuffle: true,
          retryFeedback: "Cut from the bottom of the pyramid, and protect the opening and the ending.",
          options: [
            { text: "The extra facts about the borer’s history.", correct: true, feedback: "These are the lowest-priority messages. Cut them first." },
            { text: "The call to action, because it is the last section.", feedback: "The ending carries the message. It is one of the last things to cut." },
            { text: "The hook, because it isn’t “content.”", feedback: "The hook gets the audience’s attention. Protect it." },
            { text: "The evidence for rotation.", feedback: "The evidence supports the main message. It stays." }
          ]
        }
      ],
      completion: "<p>Write the take-home as one sentence before you build slides. When time is short, cut the lowest-priority messages, not the last section.</p>"
    }
  ]
};
