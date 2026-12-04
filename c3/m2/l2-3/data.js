/* Course 3 · Module 2 · Lecture 2.3: Practice. Fictional examples. */
window.LECTURE = {
  id: "c3/m2/l2-3",
  activities: [
    {
      title: "Activity 1: Practice like the real thing",
      meta: "Optional · About 1 minute · Select all that apply",
      instructions: "A fictional postdoc will give a 15-minute talk in a lecture hall next week, standing at a lectern with a clicker and slides.",
      steps: [{
        type: "multi",
        prompt: "Select every practice choice that matches the real presentation.",
        retryFeedback: "Review the notes, adjust your selections and check again.",
        correctFeedback: "Practice should look like the real thing: your slides, your setup, your body, and an audience.",
        options: [
          { text: "Stand up and use the clicker, if she’ll do that on the day", correct: true, feedback: "Stand if you’ll stand. It changes how you move and breathe." },
          { text: "Practice with her real slides", correct: true, feedback: "You need to know what each slide looks like and when it comes." },
          { text: "Practice her gestures", correct: true, feedback: "Gestures feel different when you actually do them." },
          { text: "Run the talk for a friendly mock audience", correct: true, feedback: "A mock audience makes it feel real and gives you feedback." },
          { text: "Read the script silently at her desk, several times", feedback: "Silent reading doesn’t test timing, voice, or movement." }
        ]
      }],
      completion: "<p>Use your real slides, stand if you’ll stand, practice your gestures, and try it on a mock audience.</p>"
    },
    {
      title: "Activity 2: How much is enough?",
      meta: "Optional · About 2 minutes · Sorting",
      instructions: "There’s a sweet spot between too little and too much practice. Sort each effect.",
      steps: [{
        type: "sort",
        poolLabel: "Effects",
        categories: [
          { id: "little", label: "Too little practice" },
          { id: "sweet", label: "Sweet spot" },
          { id: "much", label: "Too much practice" }
        ],
        retryFeedback: "Think about how the talk sounds and feels to the audience.",
        cards: [
          { category: "little", text: "Lots of filler words and lost places", feedback: "Without practice you search for words and the audience notices." },
          { category: "little", text: "Rough pacing, and you run out of time", feedback: "Practice is how you learn how long the talk really takes." },
          { category: "sweet", text: "Smoother delivery and more confidence", feedback: "Enough practice lets you relax and engage your audience." },
          { category: "sweet", text: "Keeps the audience engaged and builds trust", feedback: "A prepared speaker is easier to trust and follow." },
          { category: "much", text: "Sounds rehearsed and stiff", feedback: "Over-practicing can flatten a talk." },
          { category: "much", text: "Feels less authentic", feedback: "A talk that sounds memorized feels less genuine." }
        ]
      }],
      completion: "<p>How much to practice depends on the stakes and your experience: more for early talks and high stakes, less as you gain experience. Aim for the sweet spot.</p>"
    }
  ]
};
