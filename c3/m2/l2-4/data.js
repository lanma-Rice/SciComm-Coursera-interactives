/* Course 3 · Module 2 · Lecture 2.4: Delivery. Fictional examples. */
window.LECTURE = {
  id: "c3/m2/l2-4",
  activities: [
    {
      title: "Activity 1: Match the problem to the fix",
      meta: "Optional · About 2 minutes · Matching",
      instructions: "Match each delivery problem to the most useful fix.",
      steps: [{
        type: "match",
        options: [
          "Slow down and give each idea room",
          "Use short pauses instead",
          "Glance at your notes, then reconnect with the audience",
          "Face the audience and refer to the slide naturally"
        ],
        placeholder: "Choose a fix…",
        retryFeedback: "Think about what the audience experiences in each case.",
        items: [
          { text: "Speaking so fast the audience can’t follow", answer: "Slow down and give each idea room", feedback: "A clear pace makes it easier to follow your ideas." },
          { text: "Filling gaps with “um” and “uh”", answer: "Use short pauses instead", feedback: "Silence feels longer to you than to the audience, and it sounds more confident than filler." },
          { text: "Reading your notes word for word", answer: "Glance at your notes, then reconnect with the audience", feedback: "Notes are a reference, not a script. Glance, then look up." },
          { text: "Turning your back to point at the slide", answer: "Face the audience and refer to the slide naturally", feedback: "Facing your audience keeps the connection." }
        ]
      }],
      completion: "<p>Pace, pauses, notes, and posture all shape how people listen. Small fixes add up.</p>"
    },
    {
      title: "Activity 2: Review your recording",
      meta: "Optional · About 1 minute · Select all that apply",
      instructions: "A fictional speaker has recorded herself rehearsing and is about to watch the playback.",
      steps: [{
        type: "multi",
        prompt: "Select every item worth checking on the playback.",
        retryFeedback: "Think about what a recording can show about delivery, and about what it can’t.",
        correctFeedback: "A recording shows how your delivery actually comes across, not how it felt.",
        options: [
          { text: "Volume and tone", correct: true, feedback: "Can people hear you, and does your voice sound engaged?" },
          { text: "Pacing and filler words", correct: true, feedback: "You may be faster, or fill more gaps, than you think." },
          { text: "Body language and facial expression", correct: true, feedback: "The recording shows what the audience will see." },
          { text: "Whether she sounds confident and enthusiastic", correct: true, feedback: "Energy is part of delivery." },
          { text: "Only whether she remembered every sentence of her script", feedback: "Perfect recall isn’t the goal. A talk can be word-perfect and still flat." }
        ]
      }],
      completion: "<p>Record yourself and review volume, tone, pacing, filler words, body language, and energy. The recording often differs from how it felt.</p>"
    }
  ]
};
