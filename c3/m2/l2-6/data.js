/* Course 3 · Module 2 · Lecture 2.6: Visual Aids. Fictional examples. */
window.LECTURE = {
  id: "c3/m2/l2-6",
  activities: [
    {
      title: "Activity 1: Slide or no slide?",
      meta: "Optional · About 2 minutes · Sorting",
      instructions: "Visual aids should support what you say, not replace it. For each moment in a talk, decide whether a visual would help.",
      steps: [{
        type: "sort",
        poolLabel: "Moments",
        categories: [{ id: "visual", label: "A visual helps" }, { id: "words", label: "Words are fine" }],
        retryFeedback: "Ask whether the idea is easier to understand, remember, or feel when you see it.",
        cards: [
          { category: "visual", text: "Explaining how skin layers fit together", feedback: "A labeled diagram simplifies a complicated structure." },
          { category: "visual", text: "Showing how an antibody’s shape lets it grab a virus", feedback: "A clear picture helps with a complex idea." },
          { category: "visual", text: "Conveying how a community felt after a flood", feedback: "A single strong photo can convey emotion that words struggle to." },
          { category: "visual", text: "Showing that temperatures are 28℃ on shaded streets and 34℃ in the open", feedback: "A graph or two big numbers makes the contrast clear." },
          { category: "words", text: "Saying thank you to the organizers", feedback: "No slide needed. It’s a human moment." },
          { category: "words", text: "Telling a short story about how you got into your field", feedback: "Your voice carries it. A slide would pull attention away from you." }
        ]
      }],
      completion: "<p>Use a visual when it simplifies, clarifies, makes the abstract visible, or conveys emotion. When it doesn’t, let your voice carry the moment.</p>"
    },
    {
      title: "Activity 2: Fix the slide",
      meta: "Optional · About 2 minutes · Select all that apply",
      instructions: "A fictional slide titled “The Benefits of Trees in Cities” holds a dense paragraph covering shade, air quality, wildlife, mental health, and property values. The audience is reading instead of listening.",
      steps: [{
        type: "multi",
        prompt: "Select every change that would improve it.",
        retryFeedback: "Review the notes, adjust your selections and check again.",
        correctFeedback: "Cut the text, split the ideas, and let one strong image carry the point.",
        options: [
          { text: "Cut the paragraph to one short, clear statement.", correct: true, feedback: "A slide should support you, not replace you." },
          { text: "Split the ideas across several slides or a simple three-part layout.", correct: true, feedback: "One idea per slide is easier to follow." },
          { text: "Add one strong image that carries the message.", correct: true, feedback: "A strong visual does more than a block of text." },
          { text: "Make the font smaller so everything fits.", feedback: "Smaller text makes it harder to read from the back row." },
          { text: "Keep the paragraph and read it aloud.", feedback: "The audience reads faster than you speak, so they stop listening." }
        ]
      }],
      completion: "<p>Support, don’t replace: cut text, split ideas, and use one strong image. The same goes for figures: one graph, one message.</p>"
    }
  ]
};
