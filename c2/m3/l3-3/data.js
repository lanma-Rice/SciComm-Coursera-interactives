/* Course 2 · Module 3 · Lecture 3.3: Telling a Story */
window.LECTURE = {
  id: "c2/m3/l3-3",
  intro: "<span class=\"sc-fictional\">Fictional examples</span> The stories and facts in these activities are written for practice.",
  activities: [
    {
      title: "Activity 1: Find the narrative arc",
      meta: "Optional · About 3 minutes · Labeling",
      instructions: "Here are five moments from a short story about a researcher, in jumbled order. Label each moment with the stage of the narrative arc it belongs to. You can try again as often as you like.",
      steps: [{
        type: "label",
        labels: ["Exposition", "Action begins", "Conflict", "Climax", "Resolution"],
        retryFeedback: "Not quite. Ask what this moment does for the story: does it set the scene, start the action, build tension, deliver the pivotal moment, or wrap things up? Your correct labels are saved.",
        items: [
          { text: "Dr. Lena Ortiz is a graduate student who has loved frogs since she was a child.", answer: "Exposition", feedback: "Exposition meets the characters and sets the premise." },
          { text: "She learns that the frog chorus in her local park has gone quiet, and she decides to find out why.", answer: "Action begins", feedback: "Something sets the story in motion." },
          { text: "Two field seasons turn up nothing, and her funding is about to run out.", answer: "Conflict", feedback: "Tension builds as obstacles appear." },
          { text: "On the last night of the season, she finds a pond where a fungus is spreading.", answer: "Climax", feedback: "The climax is the pivotal moment." },
          { text: "Her findings help the park protect the remaining ponds.", answer: "Resolution", feedback: "The resolution is what happens in the end." }
        ]
      }],
      completion: "<p>Every story has an arc: set the scene, start the action, build tension, reach a pivotal moment, and resolve it. You can use it to tell the story of your own research.</p>"
    },
    {
      title: "Activity 2: Build an ABT",
      meta: "Optional · About 3 minutes · Sorting, two rounds",
      instructions: "The ABT template turns almost anything into a story: Something AND something, BUT something else, THEREFORE… Sort each sentence into the AND, BUT or THEREFORE slot.",
      steps: [
        {
          type: "sort", heading: "Round 1: Mitochondria", poolLabel: "Sentences",
          categories: [{ id: "and", label: "AND (establish the situation)" }, { id: "but", label: "BUT (introduce the tension)" }, { id: "so", label: "THEREFORE (show the result)" }],
          retryFeedback: "Not that slot. AND sets the scene, BUT introduces a complication, and THEREFORE tells us what follows. Your correct placements are saved.",
          cards: [
            { category: "and", text: "Mitochondria are structures in each of your cells that produce energy and have their own DNA.", feedback: "AND sets up the situation." },
            { category: "but", text: "They gave up the ability to live independently millions of years ago.", feedback: "BUT brings the tension." },
            { category: "so", text: "The energy we use to survive comes from an ancient microbial partnership.", feedback: "THEREFORE shows the result." }
          ]
        },
        {
          type: "sort", heading: "Round 2: Coral", poolLabel: "Sentences",
          categories: [{ id: "and", label: "AND (establish the situation)" }, { id: "but", label: "BUT (introduce the tension)" }, { id: "so", label: "THEREFORE (show the result)" }],
          retryFeedback: "Not that slot. AND sets the scene, BUT introduces a complication, and THEREFORE tells us what follows. Your correct placements are saved.",
          cards: [
            { category: "and", text: "Corals get food from algae that live in their tissues.", feedback: "AND sets up the situation." },
            { category: "but", text: "When the water gets too warm, corals expel the algae and turn white.", feedback: "BUT brings the tension." },
            { category: "so", text: "Rising ocean temperatures can leave reefs short of food.", feedback: "THEREFORE shows the result." }
          ]
        }
      ],
      completion: "<p>When you have a set of facts, ask what is the situation, what is the tension, and what follows. That is the ABT.</p>"
    },
    {
      title: "Activity 3: Which explanation tells a story?",
      meta: "Optional · About 1 minute",
      steps: [{
        type: "choice",
        context: "<p>You are explaining the giraffe’s recurrent laryngeal nerve to a general audience.</p>",
        prompt: "Which version would make a better story?",
        retryFeedback: "Which version explains why, not just what?",
        options: [
          { text: "Giraffes have a nerve in their necks that goes from the brain down to the heart and then back up to the larynx.", feedback: "It is accurate, but it only says what the nerve does. It doesn’t explain how it got that way." },
          { text: "The nerve takes this long detour because it evolved from a similar structure in giraffe ancestors that were fish without necks. As giraffes evolved long necks, the nerve kept the same path and just kept getting longer.", correct: true, feedback: "It explains why the nerve is the way it is, through a sequence of cause and effect." }
        ]
      }],
      completion: "<p>Stories help people see why something happened, not just what happened.</p>"
    }
  ]
};
