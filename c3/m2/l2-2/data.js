/* Course 3 · Module 2 · Lecture 2.2: Outlines and Talking Points. Fictional examples. */
window.LECTURE = {
  id: "c3/m2/l2-2",
  activities: [
    {
      title: "Activity 1: Outline or talking points?",
      meta: "Optional · About 2 minutes · Sorting",
      instructions: "Both tools help you prepare, but they work differently. Sort each statement by the tool it describes.",
      steps: [{
        type: "sort",
        poolLabel: "Statements",
        categories: [{ id: "outline", label: "Presentation outline" }, { id: "points", label: "Talking points" }],
        retryFeedback: "An outline is a fixed sequence for one talk. Talking points are a few ideas you can use in any order, in any setting.",
        cards: [
          { category: "outline", text: "Introduction, main point 1, main point 2, conclusion, in that order.", feedback: "An outline is fixed. You walk through it from start to finish." },
          { category: "outline", text: "Built to guide a planned talk with slides.", feedback: "Presentations follow a planned structure, so an outline fits." },
          { category: "points", text: "Three short statements you want to get across, whatever you’re asked.", feedback: "Talking points are portable. They work in interviews, podcasts, and casual conversations." },
          { category: "points", text: "You can use them in any order, depending on the conversation.", feedback: "Talking points are flexible. The conversation decides the order." },
          { category: "points", text: "Three is ideal: easy for you to remember and easy for the audience to follow.", feedback: "A small number is easier to remember and follow." },
          { category: "outline", text: "Runs top to bottom, with no room to skip a section.", feedback: "That’s the trade-off. An outline gives structure but less flexibility." }
        ]
      }],
      completion: "<p>Use an outline for a planned talk. Use a small set of talking points, ideally three, when the conversation might go anywhere.</p>"
    },
    {
      title: "Activity 2: Bridge back",
      meta: "Optional · About 2 minutes · Scenario",
      instructions: "A fictional climate scientist is in a radio interview. She prepared three talking points about what the data show on coastal flooding. The host asks, “Will my street flood next year?”",
      steps: [{
        type: "choice",
        prompt: "Which response answers briefly and then bridges back to a talking point?",
        shuffle: true,
        retryFeedback: "A good bridge gives a short, honest response and then moves toward something she prepared.",
        options: [
          { text: "“I think it’s too soon to know that for sure, but here’s what the data do show…”", correct: true, feedback: "A short honest response, a bridge phrase, then back to a talking point." },
          { text: "“I can’t say. Next question?”", feedback: "It’s honest but it drops the conversation. A bridge lets you add something useful." },
          { text: "“Definitely yes, your street will flood.”", feedback: "She can’t know that. Don’t overreach to avoid an awkward moment." },
          { text: "“Let me tell you about everything I’ve studied in the last ten years…”", feedback: "That ignores the question and doesn’t bridge to a specific point." }
        ],
        reveal: "<h3 class='sc-step-heading'>The bridge pattern</h3><ul class='sc-c3cards'><li class='sc-c3card sc-c3card--pink'><strong>1. Question</strong><p>Listen to it.</p></li><li class='sc-c3card'><strong>2. Short response</strong><p>Answer honestly and briefly.</p></li><li class='sc-c3card sc-c3card--yellow'><strong>3. Bridge phrase</strong><p>“But here’s what the data do show…”</p></li><li class='sc-c3card sc-c3card--green'><strong>4. Talking point</strong><p>Return to one you prepared.</p></li></ul>"
      }],
      completion: "<p>Answer the question, bridge with a short phrase, and land on one of your talking points.</p>"
    }
  ]
};
