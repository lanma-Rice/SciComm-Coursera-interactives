/* Course 2 · Module 1 · Lecture 1.3: Press Releases
   Source: Course II Ungraded Assessments doc. */
window.LECTURE = {
  id: "c2/m1/l1-3",
  activities: [
    {
      title: "Activity 1: Complete the embargo timeline",
      meta: "Optional · About 1–2 minutes",
      instructions: "A study will be published in one week, and its press release is embargoed. Complete the timeline by choosing what happens at each point. Use each choice once.",
      figure: "<ol class=\"sc-timeline\" aria-label=\"Timeline points, in order\"><li>1 week before</li><li>Journalists prepare</li><li>Embargo lifts</li><li>Publication day</li></ol>",
      steps: [{
        type: "match",
        selectLabel: "What happens",
        shuffleOptions: false,
        options: ["Embargoed press release sent", "Research, interviews, writing", "Info can be shared publicly", "News story released"],
        retryFeedback: "Follow the timeline from first to last. What has to happen first so that stories are ready on publication day?",
        items: [
          { text: "Point 1: 1 week before", answer: "Embargoed press release sent", feedback: "An embargoed release usually goes out about a week early. That gives journalists time to decide whether to cover the story." },
          { text: "Point 2: Journalists prepare", answer: "Research, interviews, writing", feedback: "Journalists use the week to research, interview sources and write, so their stories are ready." },
          { text: "Point 3: Embargo lifts", answer: "Info can be shared publicly", feedback: "Once the embargo lifts, the information can be shared publicly. Until then, it stays private." },
          { text: "Point 4: Publication day", answer: "News story released", feedback: "News stories go live on publication day, usually as the research is published." }
        ]
      }],
      completion: "<p>Press releases go out ahead of time so a news story can appear the day the research is published. Embargoed information stays private until the embargo lifts.</p>"
    },
    {
      title: "Activity 2: Handling an embargoed release",
      meta: "Optional · About 1 minute",
      steps: [{
        type: "choice",
        context: "<p>You are a science writer on a journal’s media list. Today you receive an embargoed press release about a study that will be published in one week. You find the study exciting.</p>",
        prompt: "What should you do?",
        retryFeedback: "An embargo restricts publishing. Think about what you are allowed to do before the embargo lifts, and what you are not.",
        options: [
          { text: "Post a short teaser about the findings now, so your readers hear it first.", feedback: "Embargoed information can’t be shared publicly until the embargo lifts. Breaking an embargo risks not being sent embargoed releases again." },
          { text: "Use the week to research and write your story, and publish it when the embargo lifts.", correct: true, feedback: "This is what the week is for. Advance notice lets journalists decide whether to cover the story and prepare a piece that goes live when the embargo lifts." },
          { text: "Wait until the embargo lifts before you start working, to be safe.", feedback: "An embargo limits when you can share the information, not when you can prepare. Using the advance notice is the point." }
        ]
      }],
      completion: "<p>Prepare during the embargo, publish after it lifts.</p>"
    }
  ]
};
