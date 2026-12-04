/* Course 3 · Module 3 · Lecture 3.1: Graphs and Figures. Fictional data and examples. */
window.LECTURE = {
  id: "c3/m3/l3-1",
  activities: [
    {
      title: "Activity 1: Pick the chart",
      meta: "Optional · About 2 minutes · Matching",
      instructions: "Match each question your audience cares about to the chart that answers it most clearly.",
      steps: [{
        type: "match",
        options: ["Bar or column chart", "Scatter plot", "Line graph", "Box plot"],
        placeholder: "Choose a chart…",
        retryFeedback: "Think about what the audience needs to compare or see: categories, a relationship, a trend over time, or how values spread out.",
        items: [
          { text: "Which of four neighborhoods has the most tree cover?", answer: "Bar or column chart", feedback: "Bars make it easy to compare amounts across categories." },
          { text: "Do taller trees go with cooler pavement beneath them?", answer: "Scatter plot", feedback: "A scatter plot shows the relationship between two measurements, one dot per observation." },
          { text: "How did average summer temperature change from 2000 to 2024?", answer: "Line graph", feedback: "A line follows a measurement over time and makes the trend easy to see." },
          { text: "How much do treated and untreated plots vary in growth?", answer: "Box plot", feedback: "A box plot shows the spread of values in each group, not just the average." }
        ]
      }],
      completion: "<p>Start with the question your audience should be able to answer from the chart, then choose the chart that makes the answer visible.</p>"
    },
    {
      title: "Activity 2: Clean up the graph",
      meta: "Optional · About 2 minutes · Select all that apply",
      instructions: "A fictional journal figure compares an inflammation marker in treated and placebo groups over 12 weeks. It has 8 colors, a legend far from the lines, gridlines everywhere, statistical test labels on every point, and the technical title “IL-6 concentration (pg/mL) by Tx arm.” You’re adapting it for a general audience.",
      steps: [{
        type: "multi",
        prompt: "Select every change that makes it easier for a general audience.",
        retryFeedback: "Review the notes, adjust your selections and check again.",
        correctFeedback: "One graph, one main message, with the clutter removed.",
        options: [
          { text: "Show only the two groups that matter and use one color for each.", correct: true, feedback: "Reduce clutter. Too many colors make the pattern harder to see." },
          { text: "Label the lines directly instead of using a separate legend.", correct: true, feedback: "Direct labels save the viewer a trip back and forth." },
          { text: "Add symbols as well as color, so it works for people who can’t tell the colors apart.", correct: true, feedback: "Color plus symbol is accessible and prints well in grayscale." },
          { text: "Replace the technical wording with plain language, such as “Inflammation marker.”", correct: true, feedback: "Plain labels are readable without expertise." },
          { text: "Keep every statistical annotation, since someone might ask.", feedback: "Include only what your audience needs. Put the extra detail in a backup slide." }
        ],
        reveal: "<h3 class='sc-step-heading'>Say the takeaway</h3><p>Finish with a clear sentence a viewer could repeat:</p><blockquote>Treatment reduced symptoms within 4 weeks.</blockquote>"
      }],
      completion: "<p>One graph, one main message. Cut clutter, use accessible colors and symbols, label directly, use plain language, and state the takeaway.</p>"
    }
  ]
};
