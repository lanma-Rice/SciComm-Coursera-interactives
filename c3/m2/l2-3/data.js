/* Course 3 · Module 2 · Lecture 2.3: Practicing Your Presentation
   Source: Course III Ungraded Assessments doc. Fictional examples. */
window.LECTURE = {
  id: "c3/m2/l2-3",
  activities: [
    {
      title: "Activity 1: Practice like the real thing",
      meta: "Optional · About 2 minutes · Select all that apply",
      instructions: "A fictional scientist will stand and present with slides to 40 people next week.",
      steps: [{
        type: "multi",
        prompt: "Select the four practice steps that match the real presentation.",
        retryFeedback: "Review the notes, adjust your selections and check again.",
        correctFeedback: "Practice the way you will present: with an audience, standing, with the slides, and with real gestures.",
        options: [
          { text: "Recruit a small mock audience.", correct: true, feedback: "Speaking to real people is different from speaking to an empty room." },
          { text: "Stand while you practice.", correct: true, feedback: "She will be standing, so practice standing." },
          { text: "Run through the slides as you speak.", correct: true, feedback: "Practice with the slides, so the timing and clicks are familiar." },
          { text: "Use the gestures you plan to use.", correct: true, feedback: "Real gestures should feel natural before you’re in front of people." },
          { text: "Read the script aloud while seated.", feedback: "That doesn’t match standing, presenting with slides, and speaking naturally." },
          { text: "Rehearse only in your head.", feedback: "Practicing silently skips the speaking, the timing, and the gestures." }
        ]
      }],
      completion: "<p>Practice the way you will present: with an audience, standing, with your slides, and with your gestures. Record yourself, too.</p>"
    },
    {
      title: "Activity 2: How much is enough?",
      meta: "Optional · About 1 minute · Scenario",
      instructions: "A fictional speaker has rehearsed her talk 20 times. Now it sounds flat and stiff, as though she were reciting.",
      steps: [{
        type: "choice",
        prompt: "What should she do?",
        shuffle: true,
        retryFeedback: "Too much practice can sound stiff. What would loosen her up?",
        options: [
          { text: "Loosen up: talk it through in her own words, then record herself once and listen.", correct: true, feedback: "That keeps the talk natural and gives her one useful check." },
          { text: "Rehearse 10 more times to be safe.", feedback: "More rehearsal makes the talk stiffer, not better." },
          { text: "Memorize it word for word.", feedback: "A memorized talk sounds recited. Practice the ideas, not the exact words." },
          { text: "Stop practicing and don’t look at it again.", feedback: "Some practice is useful. The goal is polished but natural." }
        ]
      }],
      completion: "<p>Too little practice means filler words and nerves, and too much sounds stiff. Aim for natural, and record yourself once.</p>"
    }
  ]
};
