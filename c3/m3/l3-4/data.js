/* Course 3 · Module 3 · Lecture 3.4: Science Cartoons and Animation. Fictional examples. */
window.LECTURE = {
  id: "c3/m3/l3-4",
  activities: [
    {
      title: "Activity 1: Match the format",
      meta: "Optional · About 2 minutes · Matching",
      instructions: "Match each goal to the format that suits it best.",
      steps: [{
        type: "match",
        options: ["Comic (still sequence)", "Animation (movement and audio)", "Cartoon character", "Scientific illustration"],
        placeholder: "Choose a format…",
        retryFeedback: "Think about what each format does best: still panels, motion and sound, friendly characters, or precise detail.",
        items: [
          { text: "Tell a short story in a few still panels that people can read at their own pace", answer: "Comic (still sequence)", feedback: "A comic is a still sequence." },
          { text: "Show a process unfolding step by step, with a narrator", answer: "Animation (movement and audio)", feedback: "Animation adds movement and audio." },
          { text: "Make a gross or scary topic, like parasites, less intimidating", answer: "Cartoon character", feedback: "Cartoons lower the barrier and invite viewers in." },
          { text: "Show exact anatomical detail for a textbook", answer: "Scientific illustration", feedback: "When precise detail matters, use a detailed scientific illustration." }
        ]
      }],
      completion: "<p>Comics are still sequences. Animation adds movement and audio. Cartoons are approachable. Scientific illustration keeps the detail.</p>"
    },
    {
      title: "Activity 2: Strength or watch-out?",
      meta: "Optional · About 2 minutes · Sorting",
      instructions: "Cartoons can do a lot, and they have limits. Sort each point.",
      steps: [{
        type: "sort",
        poolLabel: "Points",
        categories: [{ id: "strength", label: "Strength" }, { id: "watch", label: "Watch out" }],
        retryFeedback: "Does this point describe what cartoons do well, or a risk to manage?",
        cards: [
          { category: "strength", text: "Makes intimidating topics feel less scary", feedback: "Cartoons lower the barrier." },
          { category: "strength", text: "Humor lightens the mood", feedback: "A light touch can ease tension around a heavy topic." },
          { category: "strength", text: "Characters build connection and empathy", feedback: "Relatable characters help people connect." },
          { category: "watch", text: "Oversimplifying can remove important information", feedback: "Check what got lost between the detailed version and the cartoon." },
          { category: "watch", text: "A playful tone can feel wrong for a serious subject", feedback: "Match the tone to the topic." },
          { category: "watch", text: "A character that is too cute can distract from the science", feedback: "The cartoon should serve the message, not compete with it." }
        ]
      }],
      completion: "<p>Cartoons lower barriers and build connection. Check that nothing important got lost and that the tone fits.</p>"
    },
    {
      title: "Activity 3: Cartoon, right here?",
      meta: "Optional · About 1 minute · Scenario",
      instructions: "A fictional health team is making materials about a newly diagnosed chronic illness. One designer proposes a goofy cartoon mascot who cracks jokes throughout.",
      steps: [{
        type: "choice",
        prompt: "What’s the best response?",
        shuffle: true,
        retryFeedback: "Think about who is reading and how they might feel.",
        options: [
          { text: "Keep a gentle, warm cartoon style, with a calm tone and no jokes about the illness.", correct: true, feedback: "A friendly style can still make the topic approachable. Match the tone to the subject and the audience’s situation." },
          { text: "Go with the goofy mascot. Humor always helps.", feedback: "Humor lightens some topics but it can feel dismissive when readers are worried." },
          { text: "Drop the visuals entirely. Cartoons are never appropriate for health.", feedback: "Cartoons can make health information easier to approach. Tone is the issue, not the format." }
        ]
      }],
      completion: "<p>Cartoons are a tool, not a default. Match the tone to the topic and to how your audience feels.</p>"
    }
  ]
};
