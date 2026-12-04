/* Course 3 · Module 4 · Lecture 4.3: Long Science Videos. Fictional examples. */
window.LECTURE = {
  id: "c3/m4/l4-3",
  activities: [
    {
      title: "Activity 1: Audio or visual column?",
      meta: "Optional · About 2 minutes · Sorting",
      instructions: "A dual-column script has an audio column and a visual column. Here are pieces of a fictional script about coral reefs. Sort each into the column where it belongs.",
      steps: [{
        type: "sort",
        poolLabel: "Script pieces",
        categories: [{ id: "audio", label: "Audio column" }, { id: "visual", label: "Visual column" }],
        retryFeedback: "If you could hear it, it goes in audio. If you would see it, it goes in visual.",
        cards: [
          { category: "audio", text: "Narrator (voice-over): “Coral reefs are home to an extraordinary variety of life.”", feedback: "Voice-over is audio." },
          { category: "audio", text: "Gentle, hopeful music for the next section", feedback: "Music is audio." },
          { category: "audio", text: "Sound of waves", feedback: "Sound effects are audio." },
          { category: "visual", text: "Slow aerial shot of a reef", feedback: "Footage is visual." },
          { category: "visual", text: "Close-up of a clownfish among anemone tentacles", feedback: "B-roll is visual." },
          { category: "visual", text: "On-screen label: “Great Barrier Reef”", feedback: "On-screen text is visual." }
        ]
      }],
      completion: "<p>A dual-column script keeps what viewers hear and what they see side by side, so the two work together.</p>"
    },
    {
      title: "Activity 2: Short or long?",
      meta: "Optional · About 2 minutes · Sorting",
      instructions: "Short and long-form videos have different needs. Sort each statement.",
      steps: [{
        type: "sort",
        poolLabel: "Statements",
        categories: [{ id: "short", label: "Short video" }, { id: "long", label: "Long-form video" }],
        retryFeedback: "Think about the screen, the length, and how much structure the story needs.",
        cards: [
          { category: "short", text: "9:16 vertical", feedback: "Short videos are typically vertical." },
          { category: "short", text: "Mostly watched on phones", feedback: "Short videos are mostly watched on phones." },
          { category: "short", text: "Needs a hook in the first moments", feedback: "Viewers decide fast whether to keep watching." },
          { category: "long", text: "16:9 horizontal", feedback: "Long-form video is typically horizontal." },
          { category: "long", text: "Often watched on larger screens", feedback: "Long-form video is often watched on larger screens." },
          { category: "long", text: "Needs stronger narrative structure and a storyboard", feedback: "The longer the video, the stronger the story needs to be." }
        ]
      }],
      completion: "<p>Short videos are vertical, phone-first, and hook-driven. Long-form videos are horizontal and need a stronger story, so plan with a storyboard.</p>"
    }
  ]
};
