/* Course 3 · Module 4 · Lecture 4.2: Short Science Videos. Fictional examples. */
window.LECTURE = {
  id: "c3/m4/l4-2",
  activities: [
    {
      title: "Activity 1: Set up the short video",
      meta: "Optional · About 1 minute · Select all that apply",
      instructions: "A fictional graduate student is planning a 45-second video about tide pools to post on social media.",
      steps: [{
        type: "multi",
        prompt: "Select every choice that follows short-video principles.",
        retryFeedback: "Review the notes, adjust your selections and check again.",
        correctFeedback: "Know the goal and audience, hook fast, tell a story, and keep it plain, genuine, and fun.",
        options: [
          { text: "Decide one goal and the audience before filming.", correct: true, feedback: "The goal and audience shape every other choice." },
          { text: "Start with a hook in the first seconds.", correct: true, feedback: "People decide quickly whether to keep watching." },
          { text: "Use plain language and a story.", correct: true, feedback: "Short videos use the same principles as other science communication." },
          { text: "Be yourself and have fun, with humor if it suits you.", correct: true, feedback: "Authenticity and humor help people connect." },
          { text: "Start with a long introduction of herself and her lab.", feedback: "A long introduction loses viewers before the point." }
        ]
      }],
      completion: "<p>Short videos use the same principles as other science communication: a clear goal, a hook, a story, plain language, and authenticity.</p>"
    },
    {
      title: "Activity 2: Cut for speed",
      meta: "Optional · About 2 minutes · Click and cut",
      instructions: "Editing tightly keeps momentum. Here is a fictional raw transcript. Select the parts you would cut. Keep what carries the message.",
      steps: [{
        type: "highlight",
        hint: "Look for filler words and dead air, but keep words that carry the message.",
        segments: [
          { text: "[pause]", correct: true, after: " ", feedback: "Cut the dead air at the start so the video opens right away." },
          { text: "Um,", correct: true, after: " ", feedback: "Filler word. Cut it." },
          { text: "tide pools are tiny worlds.", lead: "Keep this one.", after: " ", feedback: "This is the hook. It stays." },
          { text: "Uh,", correct: true, after: " ", feedback: "Filler word. Cut it." },
          { text: "every pool holds animals that survive being underwater and then out of water, twice a day.", lead: "Keep this one.", after: " ", feedback: "This is the message. It stays." },
          { text: "[pause]", correct: true, after: " ", feedback: "Remove the silence to keep momentum." },
          { text: "Um,", correct: true, after: " ", feedback: "Filler word. Cut it." },
          { text: "that’s what makes them so tough.", lead: "Keep this one.", feedback: "This is the payoff. It stays." }
        ],
        reveal: "<h3 class='sc-step-heading'>Tight and engaging</h3><blockquote>“Tide pools are tiny worlds. Every pool holds animals that survive being underwater and then out of water, twice a day. That’s what makes them so tough.”</blockquote><p>Removing pauses and filler keeps momentum, holds attention, and delivers the message.</p>"
      }],
      completion: "<p>Edit tightly. Remove the pauses and filler words and keep what delivers the message.</p>"
    }
  ]
};
