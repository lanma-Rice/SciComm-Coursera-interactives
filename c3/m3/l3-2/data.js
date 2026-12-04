/* Course 3 · Module 3 · Lecture 3.2: Infographics. Fictional data and examples. */
window.LECTURE = {
  id: "c3/m3/l3-2",
  activities: [
    {
      title: "Activity 1: Show the number",
      meta: "Optional · About 2 minutes · Matching",
      instructions: "An infographic works best when each fact is shown the way that helps the viewer understand it. Match each fact to the best visual approach.",
      steps: [{
        type: "match",
        options: [
          "Compare it to something familiar to show its size",
          "Show it changing over time",
          "Turn it into a process diagram"
        ],
        placeholder: "Choose an approach…",
        retryFeedback: "Ask what the viewer needs to grasp: how big it is, how it’s changing, or how it happens.",
        items: [
          { text: "“1,200 tons of plastic enter the river each year.” Is that a lot?", answer: "Compare it to something familiar to show its size", feedback: "A number alone can seem large or small. Compare it to something people know." },
          { text: "“Recycling in our county grew from 1,200 to 2,000 tons in five years.”", answer: "Show it changing over time", feedback: "The story is growth, so show the trend." },
          { text: "“Rain runs over the ground, picks up fertilizer and oil, flows into streams, and ends up in the river.”", answer: "Turn it into a process diagram", feedback: "A sequence of steps is clearer as a diagram of arrows and icons than as a paragraph." }
        ]
      }],
      completion: "<p>Visualize data to tell a story: show magnitude, show change, or show a process, depending on the point.</p>"
    },
    {
      title: "Activity 2: Fix the draft",
      meta: "Optional · About 2 minutes · Select all that apply",
      instructions: "A fictional draft infographic about a clean-energy program has long paragraphs, seven bright colors, the same topic shown in blue on one panel and orange on another, and the key statistic in small type at the bottom.",
      steps: [{
        type: "multi",
        prompt: "Select every change that would improve it.",
        retryFeedback: "Review the notes, adjust your selections and check again.",
        correctFeedback: "Less text, a coordinated palette, consistent colors, and a clear path for the eye.",
        options: [
          { text: "Cut the text so visuals lead and each block says one thing.", correct: true, feedback: "Don’t include too much information." },
          { text: "Use one coordinated palette of a few colors.", correct: true, feedback: "Too many colors are distracting and inconsistent." },
          { text: "Use the same color every time the same topic appears.", correct: true, feedback: "Consistent color tells viewers they’re looking at the same thing." },
          { text: "Make the key statistic big and put it where the eye lands first.", correct: true, feedback: "Guide the eye with flow and hierarchy: start, middle, end." },
          { text: "Add more icons so no area is empty.", feedback: "Empty space helps the eye rest and see the hierarchy." }
        ]
      }],
      completion: "<p>Keep it simple and consistent, and guide the eye along a clear path from the most to the least important.</p>"
    }
  ]
};
