/* Course 3 · Module 3 · Lecture 3.3: Scientific Illustration. Fictional examples. */
window.LECTURE = {
  id: "c3/m3/l3-3",
  activities: [
    {
      title: "Activity 1: Photograph or illustration?",
      meta: "Optional · About 2 minutes · Sorting",
      instructions: "Photographs show what is there. Illustrations can show what can’t be photographed, and they can be realistic, symbolic, or stylized. Sort each need by the better choice.",
      steps: [{
        type: "sort",
        poolLabel: "Needs",
        categories: [{ id: "photo", label: "Photograph" }, { id: "illus", label: "Illustration" }],
        retryFeedback: "Ask whether the thing can be photographed, and whether you need to show only the parts that matter.",
        cards: [
          { category: "photo", text: "Showing what a field site really looked like on the day of the survey", feedback: "A photo documents a real place at a real time." },
          { category: "photo", text: "Showing a real specimen exactly as you found it", feedback: "A photo shows the real specimen, with all its details." },
          { category: "illus", text: "Labeling the parts of a plant cell", feedback: "An illustration can simplify and label the parts that matter, without the clutter of a micrograph." },
          { category: "illus", text: "Showing how something works inside a living body", feedback: "You can’t photograph it, but you can illustrate it." },
          { category: "illus", text: "Picturing an extinct animal", feedback: "Illustration can show what no camera ever could." },
          { category: "illus", text: "Giving a technical topic a friendly, consistent look across a handout", feedback: "Illustration is flexible: realistic, symbolic, or stylized as needed." }
        ]
      }],
      completion: "<p>Use a photograph to document what’s real. Use an illustration to explain, simplify, or show what can’t be photographed.</p>"
    },
    {
      title: "Activity 2: Choose the tool",
      meta: "Optional · About 2 minutes · Matching",
      instructions: "There are scientific illustration tools and general image tools. Match each job to the tool that fits best.",
      steps: [{
        type: "match",
        options: ["ChemDraw", "BioRender", "Canva"],
        placeholder: "Choose a tool…",
        retryFeedback: "Think about what each tool is made for: chemical structures, life-science figures, or general design.",
        items: [
          { text: "Drawing the structure of a molecule for a chemistry handout", answer: "ChemDraw", feedback: "ChemDraw is built for chemical structures." },
          { text: "Putting together a signaling-pathway figure from ready-made life-science icons", answer: "BioRender", feedback: "BioRender is a scientific illustration tool with libraries of biology icons." },
          { text: "Making a flyer for an open-house event with photos and text", answer: "Canva", feedback: "Canva is a general design tool with templates for flyers and posts." }
        ]
      }],
      completion: "<p>Scientific illustration tools (such as SciDraw, BioRender, and ChemDraw) are built for science. General tools (such as Canva, Illustrator, and Photoshop) are flexible for everything else. Pick the one that fits the job.</p>"
    }
  ]
};
