/* Course 3 · Module 4 · Lecture 4.4: Visual Science Communication Using AI. Fictional examples. */
window.LECTURE = {
  id: "c3/m4/l4-4",
  activities: [
    {
      title: "Activity 1: What next?",
      meta: "Optional · About 2 minutes · Matching",
      instructions: "A fictional teacher is using an AI image tool to make a labeled diagram of a plant cell. For each situation, match what to do next.",
      steps: [{
        type: "match",
        options: [
          "Write a more specific prompt",
          "Ask the tool to modify the image",
          "Check it against a trusted source, then fix it",
          "Label it as AI-generated when you share it"
        ],
        placeholder: "Choose what to do next…",
        retryFeedback: "Think about what each situation needs: a clearer request, an edit, a fact-check, or disclosure.",
        items: [
          { text: "The first result is generic and unclear. The prompt was “Create a diagram of a cell.”", answer: "Write a more specific prompt", feedback: "A vague prompt gives a vague result. Name the cell type, style, parts, and background." },
          { text: "The draft is good but it’s missing the nucleolus and one label is crowded.", answer: "Ask the tool to modify the image", feedback: "Iterate: ask for specific changes, one step at a time." },
          { text: "The diagram looks polished, but you’re not sure every organelle is in the right place.", answer: "Check it against a trusted source, then fix it", feedback: "Looking polished isn’t the same as being accurate. Check a textbook, journal, or authoritative database." },
          { text: "The final, checked image is going on a slide and a social post.", answer: "Label it as AI-generated when you share it", feedback: "Be transparent, because trust depends on it." }
        ]
      }],
      completion: "<p>Prompt specifically, improve it step by step, verify accuracy against a trusted source, and be open that AI helped.</p>"
    },
    {
      title: "Activity 2: Use AI responsibly",
      meta: "Optional · About 1 minute · Select all that apply",
      instructions: "A fictional lab is about to publish AI-assisted images on its website.",
      steps: [{
        type: "multi",
        prompt: "Select every practice that supports trust.",
        retryFeedback: "Review the notes, adjust your selections and check again.",
        correctFeedback: "Accuracy, accountability, and transparency are what keep an audience’s trust.",
        options: [
          { text: "Verify each image’s scientific accuracy against a trusted source.", correct: true, feedback: "Accuracy is the main way to cultivate trust." },
          { text: "Take responsibility for what you publish, even when AI made it.", correct: true, feedback: "You are accountable for what you share." },
          { text: "Say when an image was created with AI.", correct: true, feedback: "Transparency helps audiences know what they’re looking at." },
          { text: "Check whether the output reflects stereotypes, such as who a “scientist” looks like.", correct: true, feedback: "AI can be biased, and it can repeat stereotypes." },
          { text: "Trust it if it looks professional.", feedback: "Polished doesn’t mean accurate." }
        ]
      }],
      completion: "<p>Trust is the foundation of science communication. Check accuracy, own what you publish, be transparent about AI, and watch for bias.</p>"
    }
  ]
};
