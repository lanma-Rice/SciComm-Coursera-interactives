/* Course 3 · Module 3 · Lecture 3.3: Scientific Illustration
   Source: Course III Ungraded Assessments doc. Fictional examples. */
window.LECTURE = {
  id: "c3/m3/l3-3",
  activities: [
    {
      title: "Activity 1: Photo or illustration?",
      meta: "Optional · About 2 minutes · Select all that apply",
      instructions: "Photographs show what is there. Illustrations can show what a camera can’t, from any angle. A fictional museum is planning images for an exhibit.",
      steps: [{
        type: "multi",
        prompt: "Select every need that calls for an illustration.",
        retryFeedback: "Ask whether a camera could capture it, and whether you need to show only the parts that matter.",
        correctFeedback: "Illustration shows what no camera can: the extinct, the unseen, the not-yet-existing, and the one part that matters.",
        options: [
          { text: "A scene of an animal that went extinct long ago.", correct: true, feedback: "No camera ever saw it. An illustration can show it." },
          { text: "One structure highlighted inside a crowded specimen.", correct: true, feedback: "An illustration can emphasize the part that matters and leave out the clutter." },
          { text: "A process that happens at the scale of molecules.", correct: true, feedback: "It is too small to photograph, but you can illustrate it." },
          { text: "A hypothetical future species the exhibit imagines.", correct: true, feedback: "It doesn’t exist yet, so only an illustration can show it." },
          { text: "A crowd at the exhibit’s opening day.", feedback: "A photograph documents a real event." },
          { text: "A real instrument as it looks in the lab today.", feedback: "A photograph shows the real thing exactly as it is." }
        ]
      }],
      completion: "<p>Use a photograph to document what is real. Use an illustration when you need to show what can’t be photographed, from realistic to symbolic.</p>"
    },
    {
      title: "Activity 2: Choose your tool",
      meta: "Optional · About 2 minutes · Matching",
      instructions: "Illustration tools range from pencil and tablet to science-specific programs and AI. Match each fictional job to the approach that fits.",
      steps: [{
        type: "match",
        options: [
          "A tablet or sketching app with easy undo",
          "A scientific illustration program with a library of ready-made parts",
          "AI image generation, with careful prompting, an accuracy check, and disclosure"
        ],
        placeholder: "Choose an approach…",
        retryFeedback: "Think about the job: a quick sketch you will redo, a figure built from standard parts, or a first-draft image.",
        items: [
          { text: "A concept sketch for a poster. You expect to redo it many times.", answer: "A tablet or sketching app with easy undo", feedback: "Easy undo and quick redraws suit a sketch you will keep changing." },
          { text: "A cell diagram that needs ready-made parts, such as a nucleus and mitochondria.", answer: "A scientific illustration program with a library of ready-made parts", feedback: "Programs such as BioRender or SciDraw come with science icons and parts." },
          { text: "A first-draft background image for a slide.", answer: "AI image generation, with careful prompting, an accuracy check, and disclosure", feedback: "AI can draft a background, but it needs a careful prompt, an accuracy check, and a note that AI was used." }
        ]
      }],
      completion: "<p>Match the tool to the job. Sketch tools are quick, science programs give you ready-made parts, and AI needs careful prompts, an accuracy check, and disclosure.</p>"
    }
  ]
};
