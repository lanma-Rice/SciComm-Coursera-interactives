/* Course 2 · Module 3 · Lecture 3.3: Telling a Story */
/* Narrative arc figure: numbered points on a rising-and-falling line. */
function arcFigure(named) {
  var names = ["Exposition", "Action begins", "Conflict", "Climax", "Resolution"];
  var pts = [[34,138],[112,104],[188,66],[252,24],[386,124]];
  var label = "Narrative arc. A line rises from point 1 on the left, through points 2 and 3, to a peak at point 4, then falls to point 5 on the right.";
  var svg = "<svg class=\"sc-arc-svg\" viewBox=\"0 0 420 170\" role=\"img\" aria-label=\"" + label + "\" focusable=\"false\"><polyline points=\"" +
    pts.map(function (p) { return p.join(","); }).join(" ") + "\" fill=\"none\" stroke=\"#1a6677\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>" +
    pts.map(function (p, i) { return "<circle cx=\"" + p[0] + "\" cy=\"" + p[1] + "\" r=\"16\" fill=\"#0e2841\"/><text x=\"" + p[0] + "\" y=\"" + (p[1] + 6) + "\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#ffffff\" font-family=\"Montserrat, sans-serif\">" + (i + 1) + "</text>"; }).join("") + "</svg>";
  var legend = named ? "<ol class=\"sc-arc-legend\">" + names.map(function (n) { return "<li>" + n + "</li>"; }).join("") + "</ol>" : "";
  return "<div class=\"sc-arc\">" + svg + legend + "</div>";
}
window.LECTURE = {
  id: "c2/m3/l3-3",
  intro: "<span class=\"sc-fictional\">Fictional examples</span> The stories and facts in these activities are written for practice.",
  activities: [
    {
      title: "Activity 1: Find the narrative arc",
      meta: "Optional · About 4 minutes · Two steps",
      instructions: "Every story follows an arc. First, complete the arc. Then use it to label five moments from a short story. You can try again as often as you like.",
      steps: [{
        type: "match", heading: "Step 1: Complete the arc",
        context: arcFigure(false),
        selectLabel: "Stage",
        options: ["Exposition", "Action begins", "Conflict", "Climax", "Resolution"],
        retryFeedback: "Not that stage. Follow the arc from left to right: set the scene, start the action, build tension, reach the peak, then wrap up. Your correct matches are saved.",
        items: [
          { text: "Point 1: meet the characters and the premise", answer: "Exposition", feedback: "Exposition sets the scene." },
          { text: "Point 2: something sets the story in motion", answer: "Action begins", feedback: "The action begins when something sets the story in motion." },
          { text: "Point 3: tension builds", answer: "Conflict", feedback: "Conflict is where tension builds as obstacles appear." },
          { text: "Point 4: the pivotal moment", answer: "Climax", feedback: "The climax is the peak of the arc." },
          { text: "Point 5: what happens in the end", answer: "Resolution", feedback: "The resolution is what happens in the end." }
        ]
      }, {
        type: "label", heading: "Step 2: Label the story",
        context: "<p>Here are five moments from a short story about a researcher, in jumbled order. Label each one with its stage of the arc.</p>" + arcFigure(true),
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
          reveal: "<h3 class='sc-step-heading'>The mitochondria ABT</h3><div class='sc-abt'><figure><img src='img/abt-and.png' alt='AND: Mitochondria produce energy and have their own DNA. Illustration of a mitochondrion releasing ATP.' width='520' height='569'></figure><span aria-hidden='true'>&rarr;</span><figure><img src='img/abt-but.png' alt='BUT: They can no longer live independently. Illustration of a mitochondrion with a prohibited sign over it.' width='520' height='575'></figure><span aria-hidden='true'>&rarr;</span><figure><img src='img/abt-therefore.png' alt='THEREFORE: Our energy comes from an ancient microbial partnership. Illustration of an ancient bacterium plus a future mitochondrion becoming a human cell.' width='520' height='569'></figure></div><p>Something AND something, BUT something else, THEREFORE…</p>",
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
