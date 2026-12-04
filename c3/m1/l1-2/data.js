/* Course 3 · Module 1 · Lecture 1.2: Oral Presentations
   Source: Course III Ungraded Assessments doc. Scenarios and people are fictional. */
window.LECTURE = {
  id: "c3/m1/l1-2",
  activities: [
    {
      title: "Activity 1: Too many slides",
      meta: "Optional · About 1 minute · Scenario",
      instructions: "A fictional river ecologist has a 25-minute slot at a community science night. Her deck has 34 slides. What should she do?",
      steps: [{
        type: "choice",
        prompt: "Which plan fits the talk?",
        shuffle: true,
        retryFeedback: "Think about how many slides a talk this long needs, and what the person in the back row can read.",
        options: [
          { text: "Cut the deck to about 20 slides or fewer and keep each slide simple.", correct: true, feedback: "For a talk of 15 to 30 minutes, about 20 slides is the most to aim for. Fewer is better." },
          { text: "Keep all 34 slides and speak faster.", feedback: "Speeding up makes the talk harder to follow. The deck is the problem, not the pace." },
          { text: "Keep all 34 slides but shrink the text so each one holds more.", feedback: "Small text is the opposite of what you want. The person in the back of the room should be able to read everything." },
          { text: "Cut to 25 slides, one per minute.", feedback: "One slide per minute is the ceiling, not the goal, and the lecture usually recommends fewer. For this talk, about 20 is the most." }
        ],
        reveal: "<h3 class='sc-step-heading'>Slides to expect, at most</h3><table class='sc-c3table'><caption>Recommended number of slides</caption><thead><tr><th scope='col'>Length of talk</th><th scope='col'>Most slides</th></tr></thead><tbody><tr><td>Up to 10 minutes</td><td>6 to 8</td></tr><tr><td>15 to 30 minutes</td><td>20</td></tr><tr><td>30 to 60 minutes</td><td>40 to 45</td></tr></tbody></table><p>Fewer is better.</p><figure class='sc-fig'><img class='sc-img' src='img/back-row-test.webp' alt='A diagram titled The Back-Row Test. A lecture hall full of seated people faces a screen with three icons labeled Bigger Text, Clear Visuals and Simple Message. A green callout shows how the screen looks from the front row, and a pink callout shows the same screen small and hard to read from the back row.' width='1200' height='673'><figcaption>The back-row test: bigger text, clear visuals and a simple message, so the people in the back row can follow.</figcaption></figure>"
      }],
      completion: "<p>Match the deck to the time you have, keep slides simple, and aim for fewer than the maximum.</p>"
    },
    {
      title: "Activity 2: Habits at the podium",
      meta: "Optional · About 2 minutes · Sorting",
      instructions: "Sort each speaking habit by what it does for the audience.",
      steps: [{
        type: "sort",
        poolLabel: "Habits",
        categories: [{ id: "build", label: "Builds connection" }, { id: "block", label: "Gets in the way" }],
        retryFeedback: "Picture the audience. Does this habit help them stay engaged with you, or does it distract or distance them?",
        cards: [
          { category: "build", text: "Facing the audience while you speak", feedback: "Facing your audience keeps you connected and makes you easier to hear." },
          { category: "block", text: "Turning your back to point at your slide", feedback: "Use a laser pointer, a stick or the cursor so you can keep facing the audience." },
          { category: "block", text: "Keeping your hands in your pockets", feedback: "Hands in pockets or arms folded close you off. Hold something or gesture a little instead." },
          { category: "build", text: "Practicing your first sentence or two until it’s smooth", feedback: "A strong start makes a good first impression and calms nerves. Memorizing the whole talk usually sounds flat." },
          { category: "block", text: "Reading your talk from your notes", feedback: "Reading keeps your eyes down. Use notes to organize your thoughts beforehand and glance at them only now and then." },
          { category: "build", text: "Making eye contact and noticing who looks lost", feedback: "Eye contact builds a connection and tells you how your talk is going, so you can adjust." }
        ]
      }],
      completion: "<p>Face your audience, keep your hands and eyes free, and use notes sparingly. Rehearse only your opening lines.</p>"
    },
    {
      title: "Activity 3: Land the ending",
      meta: "Optional · About 1 minute · Scenario",
      instructions: "A fictional ecologist opened her general-audience talk with a story about an angler who hadn’t caught a trout in his home river for 20 years. She has just finished her last main point. How should she end?",
      steps: [{
        type: "choice",
        prompt: "Which ending fits?",
        shuffle: true,
        retryFeedback: "Think about how to give the talk a satisfying finish for a general audience.",
        options: [
          { text: "“Well, that’s my last slide. Thanks.”", feedback: "Running out of slides isn’t an ending. Plan how you want to finish." },
          { text: "“Remember the angler from the start? Last spring he caught his first trout in 20 years. That’s what cleaner rivers make possible. Thank you, and I’m happy to take questions.”", correct: true, feedback: "It returns to the opening story, repeats the take-home and thanks the audience. That’s called a bookend." },
          { text: "“There’s still so much we don’t know about sediment, temperature, invasive species and funding, and many questions remain.”", feedback: "Ending on a long list of open questions can leave a general audience unsatisfied. Save future directions for specialists." }
        ],
        reveal: "<h3 class='sc-step-heading'>Bookends</h3><figure class='sc-fig'><img class='sc-img' src='img/abrupt-ending.webp' alt='A presenter points to a row of slides labeled Introduction, Background and Key Findings. After a gap, a tilted slide 12 reads Well, that's my last slide, with a sweating face.' width='1200' height='475'><figcaption>What to avoid: running out of slides and stopping with “Well, that’s my last slide.”</figcaption></figure><ul class='sc-c3cards'><li class='sc-c3card'><strong>Open</strong><p>A story or question that grabs attention.</p></li><li class='sc-c3card sc-c3card--yellow'><strong>Middle</strong><p>Your main points, with evidence.</p></li><li class='sc-c3card sc-c3card--green'><strong>Close</strong><p>Return to the opening, repeat the take-home, thank the audience and invite questions.</p></li></ul>"
      }],
      completion: "<p>End on purpose: bring back your opening, remind them of the main point, and thank your audience.</p>"
    }
  ]
};
