/* Course 2 · Module 4 · Lecture 4.3: How to Get Started in Science Writing */
window.LECTURE = {
  id: "c2/m4/l4-3",
  activities: [
    {
      title: "Activity 1: The idea, the fit and you",
      meta: "Optional · About 3 minutes · Sorting",
      instructions: "These sentences come from a pitch to a <span class=\"sc-fictional\">fictional</span> magazine, <em>Backyard Science</em>. Sort each under the part of the pitch it belongs to. Each part is used twice.",
      steps: [{
        type: "sort",
        poolLabel: "Sentences",
        categories: [
          { id: "idea", label: "The idea: what is the story?" },
          { id: "fit", label: "The fit: why this publication?" },
          { id: "you", label: "You: why you are the person to write it" }
        ],
        retryFeedback: "Not that part. A pitch explains the story, why it suits this publication, and why you are the right writer. Your correct placements are saved.",
        cards: [
          { category: "idea", text: "I’d like to write an 800-word piece on why fireflies are disappearing from suburban lawns.", feedback: "This explains the story itself." },
          { category: "idea", text: "I’d also propose a short profile of the volunteers who count fireflies each summer.", feedback: "This is part of the story you are offering." },
          { category: "fit", text: "Your readers love practical garden stories, and this one ends with five ways to make a yard firefly-friendly.", feedback: "This shows why the story suits this publication’s readers." },
          { category: "fit", text: "This would work well in your “Local Science” section.", feedback: "Naming a section shows you know the publication." },
          { category: "you", text: "I’m a graduate student in entomology and I write a monthly newsletter about insects.", feedback: "This shows why you are the right person to write it." },
          { category: "you", text: "My clips include two articles in my university’s magazine.", feedback: "Clips are published work that show you can write." }
        ]
      }],
      completion: "<p>A pitch answers three questions briefly: what is the story, why is it right for this publication, and why are you the one to write it.</p>"
    },
    {
      title: "Activity 2: Stuck in the catch-22",
      meta: "Optional · About 3 minutes · Two short steps",
      context: "<p>You have written a great pitch for a popular science magazine. The editor replies that they would like to see examples of your published work. You have none.</p><div class='sc-loop' role='img' aria-label='The catch-22: to get published you need published clips, and to get published clips you need to get published.'><span class='sc-loop-box'>Get published</span><span class='sc-loop-arrows' aria-hidden='true'>&#8644;</span><span class='sc-loop-box'>Need published clips</span></div><p class='sc-loop-label'>The publishing catch-22</p>",
      steps: [
        {
          type: "choice", heading: "Step 1", prompt: "What is a good next step?",
          reveal: "<h3 class='sc-step-heading'>The way out</h3><div class='sc-loop'><span class='sc-loop-box'>A first article, anywhere</span><span class='sc-loop-arrows' aria-hidden='true'>&rarr;</span><span class='sc-loop-box'>Build your portfolio</span></div>",
          retryFeedback: "You often need to be published to get published. How do you get out of that loop?",
          options: [
            { text: "Start publishing wherever you can, such as a student newspaper, a blog or a newsletter, and use those pieces as your clips.", correct: true, feedback: "It doesn’t matter if the publication is not prestigious, and even if only a few people read it. Editors mostly want to see that you write well and can structure an article. Your clips can also support a future book proposal." },
            { text: "Wait until a major publication accepts one of your pitches.", feedback: "That is the catch-22: you often need to be published to get published. The way out is to begin somewhere smaller." },
            { text: "Send the same pitch to the same editor again.", feedback: "The editor is asking for something new, not for the same pitch." }
          ]
        },
        {
          type: "choice", heading: "Step 2", prompt: "You now have three published pieces. How do you make it easy for an editor to check your work?",
          retryFeedback: "Think about what takes the editor the least effort.",
          options: [
            { text: "Build a simple website with links to your published pieces, and link to it from your social media profiles.", correct: true, feedback: "Being easy to find makes it easy for an editor to say yes. And be thoughtful about what you post: your work follows you wherever your career leads." },
            { text: "Send the editor the text of each piece in separate emails.", feedback: "This is a lot for an editor to open. A website with links is easier." }
          ]
        }
      ],
      completion: "<p>You can start anywhere. Treat everything you write as part of your portfolio, make it easy to find, and keep writing.</p>"
    }
  ]
};
