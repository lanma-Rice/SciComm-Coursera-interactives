/* Course 2 · Module 3 · Lecture 3.4: Jargon: To Use or Not to Use */
window.LECTURE = {
  id: "c2/m3/l3-4",
  activities: [
    {
      title: "Activity 1: Jargon decisions",
      meta: "Optional · About 3 minutes · Matching",
      instructions: "You are writing a popular science article for general adult readers. Match each term to the best way to handle it. Each choice is used once.",
      steps: [{
        type: "match",
        selectLabel: "Best way to handle it",
        options: ["Use it as it is", "Explain it in plain words", "Define it once, then use it consistently"],
        retryFeedback: "Not the best fit. Ask whether your readers already know the term, whether it is essential to your goal, and how often you will use it. Your correct matches are saved.",
        items: [
          { text: "DNA", answer: "Use it as it is", feedback: "The acronym is more familiar to most readers than deoxyribonucleic acid. Shorter can sometimes be clearer." },
          { text: "Pleiotropy", answer: "Explain it in plain words", feedback: "Explain it in plain words the first time: one gene affects multiple traits." },
          { text: "International Space Station, mentioned many times in a long article", answer: "Define it once, then use it consistently", feedback: "Define it once, with its acronym (ISS), then use the acronym consistently." }
        ]
      }],
      completion: "<p>Whether jargon works depends on your audience. Ask whether readers already know it, whether it is essential, and how often you will use it. If you keep it, define it once and use it consistently.</p>"
    },
    {
      title: "Activity 2: When is jargon worth it?",
      meta: "Optional · About 2 minutes · Select all that apply",
      steps: [{
        type: "multi",
        instructions: "Select every statement that describes a good reason to use a technical term. You can check your answers and adjust as often as you like.",
        prompt: "Which are good reasons?",
        retryFeedback: "At least one selection needs another look. Hint: ask whether the term helps the reader or adds an obstacle.",
        correctFeedback: "Use jargon when it helps your reader or your space, and keep new terms few.",
        options: [
          { text: "Your readers are likely to have met the term elsewhere, and you want to help them learn what it means.", correct: true, feedback: "Readers who have likely met the term elsewhere benefit from learning it." },
          { text: "You are writing a long piece about one topic, and a single term or acronym saves space compared with a lengthy phrase you would repeat.", correct: true, feedback: "In a long piece, a term used often can save space." },
          { text: "The term makes the writing sound more expert, even if most readers won’t know it.", feedback: "Jargon adds to the reader’s cognitive load, the mental effort they need to understand something, and more often than not it gets in the way." },
          { text: "You are using many new terms in one short post, and readers can look them up.", feedback: "Even when a term helps, think carefully about how many new terms you want your reader to remember." }
        ]
      }],
      completion: "<p>Use jargon when it helps your reader or your space, and keep new terms few. When in doubt, say it plainly.</p>"
    }
  ]
};
