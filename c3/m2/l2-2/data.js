/* Course 3 · Module 2 · Lecture 2.2: Sticking to Your Talking Points
   Source: Course III Ungraded Assessments doc. Fictional examples. */
window.LECTURE = {
  id: "c3/m2/l2-2",
  activities: [
    {
      title: "Activity 1: Outline or talking points?",
      meta: "Optional · About 2 minutes · Sorting",
      instructions: "An outline and a set of talking points are not the same thing. Sort each statement by what it describes.",
      steps: [{
        type: "sort",
        poolLabel: "Statements",
        categories: [{ id: "outline", label: "Outline" }, { id: "points", label: "Talking points" }],
        retryFeedback: "An outline is a planned order for a talk you control. Talking points are a few ideas you want to make when you don’t control the flow.",
        cards: [
          { category: "outline", text: "Delivered in a set order.", feedback: "An outline runs from start to finish in a planned sequence." },
          { category: "outline", text: "Fits a planned talk.", feedback: "You control the flow of a planned talk, so an outline works." },
          { category: "outline", text: "Starts with a hook and ends with a call to action.", feedback: "That structure belongs to an outline for a planned talk." },
          { category: "points", text: "Can be raised in any order.", feedback: "Talking points fit wherever the conversation goes." },
          { category: "points", text: "Held to about three.", feedback: "Keep the list short so you can remember it." },
          { category: "points", text: "Used when you don’t control the flow.", feedback: "Interviews and videos are led by someone else, so you bring points, not an outline." }
        ]
      }],
      completion: "<p>Use an outline for a talk you control. Use about three talking points when you don’t, such as an interview or a video.</p>"
    },
    {
      title: "Activity 2: Bridge back",
      meta: "Optional · About 3 minutes · Scenario, 3 short steps",
      instructions: "A fictional ecologist, Dr. Ana Reyes, is being interviewed about her city bee project. Her three talking points: <strong>native flowers feed city bees</strong>; <strong>even a balcony pot helps</strong>; <strong>results so far come from three parks</strong>. For each question, choose the response that gives a short, honest answer and then bridges to a talking point.",
      steps: [
        {
          type: "choice",
          heading: "1. Too early to say",
          prompt: "The reporter asks: “Will your project save the city’s bees?”",
          shuffle: true,
          retryFeedback: "Answer honestly in a sentence, then bridge to something you can say.",
          options: [
            { text: "“It’s too early to say. What I can tell you is that in the three parks we studied, native flowers drew far more bees.”", correct: true, feedback: "Short, honest, and it bridges to a talking point." },
            { text: "“I’d rather not get into that. Let’s talk about something else.”", feedback: "Dodging the question loses the reporter’s trust." },
            { text: "“Well, there are so many factors, including weather, pesticides, habitat, climate, disease, and funding, and each of them…”", feedback: "Rambling buries your message. Answer briefly and bridge." }
          ]
        },
        {
          type: "choice",
          heading: "2. A different project",
          prompt: "The reporter asks: “What about the pesticide study at the university?”",
          shuffle: true,
          retryFeedback: "You can say honestly that it’s outside your work, then bridge back.",
          options: [
            { text: "“I’m not involved in that one, so I can’t speak to it. In my project, even a balcony pot of native flowers helps.”", correct: true, feedback: "Honest about what she doesn’t know, then she bridges back to her point." },
            { text: "“No comment.”", feedback: "A flat refusal ends the answer and gives you nothing to bridge to." },
            { text: "“I’ve heard a little about it, and it might say something like this, and honestly I think it could be…”", feedback: "Guessing about someone else’s work is risky, and it rambles." }
          ]
        },
        {
          type: "choice",
          heading: "3. A good fit",
          prompt: "The reporter asks: “What can a homeowner do?”",
          shuffle: true,
          retryFeedback: "This question is already close to one of your points. Answer it directly.",
          options: [
            { text: "“Even a balcony pot of native flowers helps. It gives bees food in the middle of the city.”", correct: true, feedback: "A direct answer that is also one of her talking points." },
            { text: "“That’s a great question, but first I want to tell you about my results.”", feedback: "The question was a gift. Don’t dodge a question that fits your point." },
            { text: "“Many things. Plant, water, avoid sprays, learn about bees, join a group, tell your neighbors…”", feedback: "A long list rambles. Pick the one thing you most want them to remember." }
          ]
        }
      ],
      completion: "<p>Answer briefly and honestly, then bridge to a talking point. Don’t dodge, and don’t ramble.</p>"
    }
  ]
};
