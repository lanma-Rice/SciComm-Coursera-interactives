/* Course 3 · Module 4 · Lecture 4.4: Visual SciComm Using AI
   Source: Course III Ungraded Assessments doc. Fictional examples. */
window.LECTURE = {
  id: "c3/m4/l4-4",
  activities: [
    {
      title: "Activity 1: What do you do next?",
      meta: "Optional · About 2 minutes · Matching",
      instructions: "A fictional museum educator is using an AI image tool to make pictures for a poster about the ocean’s deep zones. Match each situation to the best next step.",
      steps: [{
        type: "match",
        options: [
          "Refine the prompt and iterate",
          "Disclose that AI was used",
          "Check it against a trusted source that isn’t AI",
          "Notice the bias, adjust the prompt, or try another platform"
        ],
        placeholder: "Choose the next step…",
        retryFeedback: "Think about what each situation calls for: a better request, honesty, a fact-check, or a fix for a skewed result.",
        items: [
          { text: "The first image has the wrong style and unreadable labels.", answer: "Refine the prompt and iterate", feedback: "Be more specific about style, parts, and layout, then improve it step by step." },
          { text: "She isn’t sure whether the poster needs to say AI helped.", answer: "Disclose that AI was used", feedback: "When in doubt, disclose. Trust depends on transparency." },
          { text: "The anglerfish picture has a fin in a spot she can’t confirm.", answer: "Check it against a trusted source that isn’t AI", feedback: "Polished isn’t the same as accurate. Check a textbook, journal, or authoritative database." },
          { text: "She asks for “a marine biologist” five times and all five look alike.", answer: "Notice the bias, adjust the prompt, or try another platform", feedback: "AI can repeat stereotypes. Notice it, then change the prompt or the tool." }
        ]
      }],
      completion: "<p>Prompt specifically and iterate, disclose AI use, verify with a trusted source, and watch for bias.</p>"
    },
    {
      title: "Activity 2: Responsible use",
      meta: "Optional · About 2 minutes · Select all that apply",
      instructions: "A fictional lab is about to publish AI-assisted images on its website. Which of these statements are true?",
      steps: [{
        type: "multi",
        prompt: "Select every true statement.",
        retryFeedback: "Review the notes, adjust your selections and check again.",
        correctFeedback: "Accuracy, accountability, and transparency are what keep an audience’s trust.",
        options: [
          { text: "You are responsible for what you publish, even if AI made the image.", correct: true, feedback: "Accountability stays with you." },
          { text: "When in doubt, say that AI was used.", correct: true, feedback: "Disclosure builds trust." },
          { text: "Check images against trusted sources before you share them.", correct: true, feedback: "Verification is how you keep images accurate." },
          { text: "Specific prompts give better results than vague ones.", correct: true, feedback: "Name the style, the parts, and the layout." },
          { text: "If an image looks professional, it is probably accurate.", feedback: "Polished doesn’t mean accurate." },
          { text: "The AI platform is responsible for errors in what you publish.", feedback: "You are accountable for what you share, not the tool." }
        ]
      }],
      completion: "<p>Trust is the foundation of science communication. Own what you publish, be transparent about AI, check accuracy, and prompt with care.</p>"
    }
  ]
};
