/* Course 3 · Module 2 · Lecture 2.1: Crafting Your Message. Fictional examples. */
window.LECTURE = {
  id: "c3/m2/l2-1",
  activities: [
    {
      title: "Activity 1: Rank the message",
      meta: "Optional · About 2 minutes · Sorting",
      instructions: "A fictional urban forester is planning a talk. Her main message is <strong>“Cooler, greener cities improve health.”</strong> Sort each point by how much the talk needs it.",
      steps: [{
        type: "sort",
        poolLabel: "Points",
        categories: [
          { id: "essential", label: "Essential", hint: "The one thing to remember" },
          { id: "important", label: "Important", hint: "Directly supports it" },
          { id: "nice", label: "Nice to include", hint: "Interesting, not necessary" }
        ],
        retryFeedback: "Ask: if I cut this, does the audience still get the main message? Essential is the message itself, important points support it directly, and nice-to-have points are interesting but optional.",
        cards: [
          { category: "essential", text: "Cooler, greener cities improve health.", feedback: "This is the one thing you want your audience to remember." },
          { category: "important", text: "Trees reduce urban heat.", feedback: "It directly supports the claim that greener cities are cooler." },
          { category: "important", text: "Trees improve air quality.", feedback: "It directly supports the claim that greener cities are healthier." },
          { category: "important", text: "Trees help manage stormwater.", feedback: "It supports the case for green cities, so it stays." },
          { category: "nice", text: "Green space can increase property values.", feedback: "True and interesting, but it doesn’t support a message about health. Cut it if time is short." },
          { category: "nice", text: "Parks increase biodiversity.", feedback: "Worth a mention if there’s time, but the talk works without it." }
        ]
      }],
      completion: "<p>Rank your points like a pyramid: one essential message at the top, a few important points that support it, and optional extras at the bottom that go first when you need to cut.</p>"
    },
    {
      title: "Activity 2: Too much to cover",
      meta: "Optional · About 1 minute · Scenario",
      instructions: "The same forester has 10 minutes and a list of 12 points she loves. Her outline starts with the hook, ends with a call to action, and the middle is a pile of points.",
      steps: [{
        type: "choice",
        prompt: "What should she do?",
        shuffle: true,
        retryFeedback: "Think about what the audience can take away in 10 minutes and what to protect when time is short.",
        options: [
          { text: "Keep the hook, the main points, and the call to action. Drop the lowest-priority points first.", correct: true, feedback: "Protect the essential parts and cut from the bottom of the pyramid. Fewer points are easier to remember." },
          { text: "Keep all 12 and talk faster.", feedback: "Speed doesn’t help the audience take in more. They will remember less." },
          { text: "Cut the hook and the call to action, since they’re not “content.”", feedback: "The opening and the ending carry the message. They’re the last things to cut." },
          { text: "Open the slide software and see how many slides it takes.", feedback: "Slides come after the message. Building slides first often hides the problem until it’s too late." }
        ]
      }],
      completion: "<p>Craft your message before you build slides. When time is short, cut from the bottom of the pyramid and protect your opening and ending.</p>"
    }
  ]
};
