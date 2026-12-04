/* Course 3 · Module 1 · Lecture 1.4: Podcasts
   Source: Course III Ungraded Assessments doc. Scenarios and people are fictional. */
window.LECTURE = {
  id: "c3/m1/l1-4",
  activities: [
    {
      title: "Activity 1: News interview or podcast?",
      meta: "Optional · About 2 minutes · Sorting",
      instructions: "You’ve been invited to be interviewed by a journalist for a news story, and also to be a guest on a podcast. Sort each statement by the situation it fits best, or choose Both if it applies to either.",
      steps: [{
        type: "sort",
        figure: "<figure class='sc-fig'><img class='sc-img' src='img/podcast-covers.webp' alt='Four fictional podcast cover images: The Daily, Story Bound, A Curious Conversation and The Science Daily.' width='1200' height='276'></figure>",
        poolLabel: "Statements",
        categories: [{ id: "news", label: "News interview" }, { id: "pod", label: "Podcast" }, { id: "both", label: "Both" }],
        retryFeedback: "Think about who is listening, how your words will be used afterward, and what applies to every interview.",
        cards: [
          { category: "news", text: "Keep answers short so your exact words can be used as quotes or clips.", feedback: "Short, complete sentences become soundbites and quotes in a news story." },
          { category: "news", text: "Ask whether you’ll see a draft and when the story will be published.", feedback: "Journalists sometimes share a draft, but often don’t. Ask if it matters to you." },
          { category: "pod", text: "Let your personality come through. Relax and have fun.", feedback: "Podcasts are informal, so a good guest sounds like themselves." },
          { category: "pod", text: "The conversation may run an hour or more, with room to go where it leads.", feedback: "Episodes vary a lot in length and aren’t tied to a short news slot." },
          { category: "both", text: "Prepare a few talking points beforehand.", feedback: "Talking points help in any interview, whatever the format." },
          { category: "both", text: "Ask what the format will be before you agree.", feedback: "Whether it’s a news story or a podcast, find out what kind of conversation it will be and how long it will last." }
        ]
      }],
      completion: "<p>Both are interviews and both call for talking points. A news interview rewards short, quotable answers. A podcast rewards personality, flexibility and clear spoken descriptions.</p>"
    },
    {
      title: "Activity 2: Describe it, don’t show it",
      meta: "Optional · About 2 minutes · Click and replace",
      instructions: "A fictional guest, Dr. Nia Brooks, is describing her lab’s water sensor on an audio-only podcast. Listeners are driving or exercising, so they can’t see anything. Select each highlighted phrase and choose the wording that works for someone who can only hear her.",
      steps: [{
        type: "revise",
        retryFeedback: "Ask what a listener who can’t see anything would need to picture it. Which wording paints a picture with words?",
        segments: [
          "My favorite gadget is the water sensor. ",
          { text: "As you can see here,", prompt: "1. Replace the first phrase with:", options: [
            { text: "picture a thin arm reaching out over the tank, like a desk lamp,", correct: true, feedback: "It describes the shape with a familiar comparison, so listeners can imagine it without seeing it." },
            { text: "as you can see on the screen,", feedback: "Audio-only listeners have no screen. Anything you point to has to be described." },
            { text: "look at this part,", feedback: "Listeners can’t look at anything. Describe what it is and what it looks like." }
          ]},
          " it sits on a small arm over the tank, and ",
          { text: "this part right here", prompt: "2. Replace the second phrase with:", options: [
            { text: "the glass tip at the end, about the size of your thumb,", correct: true, feedback: "It names the part and gives a familiar size, so listeners can picture it without pointing." },
            { text: "the part I’m pointing to,", feedback: "Listeners can’t see you point. Name the part and describe it." },
            { text: "this part, which I’m holding up to the camera,", feedback: "There is no camera on an audio-only podcast. Describe it in words." }
          ]},
          " measures how cloudy the water is every few seconds."
        ],
        reveal: "<h3 class='sc-step-heading'>The audio-friendly version</h3><blockquote><p>My favorite gadget is the water sensor. Picture a thin arm reaching out over the tank, like a desk lamp. It sits on a small arm over the tank, and the glass tip at the end, about the size of your thumb, measures how cloudy the water is every few seconds.</p></blockquote><ul><li>Describe shapes with familiar comparisons.</li><li>Name each part instead of pointing to it.</li><li>Put sizes into words.</li></ul><figure class='sc-fig'><img class='sc-img' src='img/comparison.webp' alt='Two panels. On the left, In a presentation (visual): a presenter gestures at a line graph and says As you can see in this graph. On the right, In a podcast (audio): a man with headphones at a microphone says the treatment group reduced symptoms significantly within 4 weeks while the control group barely changed.' width='1200' height='445'><figcaption>In a presentation you can point at the graph. In a podcast, say what it shows.</figcaption></figure>"
      }],
      completion: "<p>If listeners can’t see it, describe it. Use comparisons and clear descriptions instead of pointing.</p>"
    }
  ]
};
