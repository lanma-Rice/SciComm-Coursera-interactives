/* Course 2 · Module 4 · Lecture 4.1: Using Metaphors, Anecdotes, and Examples */
window.LECTURE = {
  id: "c2/m4/l4-1",
  activities: [
    {
      title: "Activity 1: Anecdote, example or metaphor?",
      meta: "Optional · About 3 minutes · Sorting",
      instructions: "<span class=\"sc-fictional\">Fictional excerpts</span> Each excerpt comes from a piece of science writing. Sort each one under the tool it uses. Every tool is used twice. You can try again as often as you like.",
      steps: [{
        type: "sort",
        poolLabel: "Excerpts",
        categories: [{ id: "an", label: "Anecdote" }, { id: "ex", label: "Example" }, { id: "me", label: "Metaphor" }],
        retryFeedback: "Not that one. Ask: is it a short story about a person’s experience, a specific case that illustrates an idea, or a comparison with something familiar? Your correct placements are saved.",
        reveal: "<h3 class='sc-step-heading'>Three tools in action</h3><div class='sc-tool'><p><strong>Anecdote.</strong> A short story: Darwin, startled by the marine iguana, tossed one into the sea to test what he saw. To his surprise, it swam right back to shore.</p><img src='img/anecdote-darwin.png' alt='Comic strip in eight panels. Darwin spots an iguana on a rocky shore and wonders if it can swim, tosses it into the water, is amazed when it swims, tries again, sees it swim again, and finally sits and wonders how it adapted.' width='1200' height='457'></div><div class='sc-tool-pair'><div class='sc-tool'><p><strong>Example.</strong> Flying squirrels in North America and sugar gliders in Australia evolved similar gliding bodies independently. This one case makes convergent evolution concrete.</p><img src='img/example-glider.png' alt='A flying squirrel in a tree, labeled North America, and a sugar glider with its limbs spread, labeled Australia, with arrows linking the two' width='900' height='292'></div><div class='sc-tool'><p><strong>Metaphor.</strong> Pyramids in Egypt and in Mexico were built by different civilizations, yet look alike. Familiar, and it makes the idea click.</p><img src='img/metaphor-pyramids.png' alt='The pyramids of Egypt and a stepped pyramid in Mexico, side by side' width='900' height='290'></div></div>",
        cards: [
          { category: "an", text: "While I was setting up a camera trap, a curious raccoon grabbed it and ran off. We found it the next morning under a pile of leaves, with 200 selfies on it.", feedback: "An anecdote is a short personal story." },
          { category: "an", text: "After class, a student told me she had kept a sourdough starter alive for years and had never wondered why it bubbles. That day I started teaching fermentation with bread.", feedback: "An anecdote is a short personal story." },
          { category: "ex", text: "During the Industrial Revolution, dark peppered moths became more common near sooty cities, because they were harder for birds to see on dark tree trunks.", feedback: "An example is a concrete case of an abstract idea, here natural selection." },
          { category: "ex", text: "Many sea creatures, such as clownfish, shelter among a sea anemone’s stinging tentacles, and the anemone gets cleaned and defended in return.", feedback: "An example is a concrete case of an abstract idea, here mutual benefit between species." },
          { category: "me", text: "DNA is a recipe book, and each gene is a recipe for building one protein.", feedback: "A metaphor compares something unfamiliar with something familiar." },
          { category: "me", text: "A cell’s outer membrane is a security gate: it decides what gets in and what stays out.", feedback: "A metaphor compares something unfamiliar with something familiar." }
        ]
      }],
      completion: "<p>Anecdotes bring people in, examples make ideas concrete, and metaphors make unfamiliar ideas familiar.</p>"
    },
    {
      title: "Activity 2: Make the idea vivid",
      meta: "Optional · About 2 minutes · Select all that apply",
      steps: [{
        type: "multi",
        context: "<p>You are writing for general adult readers. Your draft says: “Herd immunity occurs when enough people in a population are immune that a disease cannot spread easily.” It is accurate but abstract.</p>",
        prompt: "Select every addition that would help readers picture it.",
        retryFeedback: "At least one selection needs another look. Ask which options help a reader picture the idea.",
        correctFeedback: "One abstract idea, three ways in: an example, a metaphor and an anecdote. They work well together.",
        options: [
          { text: "In a school where 95 of every 100 students are vaccinated against measles, an infected student has very few unprotected classmates to infect, so an outbreak fizzles out.", correct: true, feedback: "An example. It makes the idea concrete." },
          { text: "Think of vaccinated people as firebreaks in a forest: a spark has fewer trees to jump to.", correct: true, feedback: "A metaphor. It makes the idea familiar." },
          { text: "When my daughter’s class had a measles scare, a nurse told me that every vaccinated child in the room was protecting the baby sibling of a classmate.", correct: true, feedback: "An anecdote. It adds a personal story." },
          { text: "Herd immunity is a population-level epidemiological threshold at which the effective reproduction number falls below one.", feedback: "This is more precise, but it adds jargon and is no more vivid. Good science writing does more than translate or restate; it brings the idea to life." }
        ]
      }],
      completion: "<p>One abstract idea, three ways in: an example, a metaphor and an anecdote. Use them separately or together.</p>"
    }
  ]
};
