/* Course 3 · Module 3 · Lecture 3.4: Science Cartoons and Animation
   Source: Course III Ungraded Assessments doc. Fictional examples. */
window.LECTURE = {
  id: "c3/m3/l3-4",
  activities: [
    {
      title: "Activity 1: Match the format",
      meta: "Optional · About 2 minutes · Matching",
      instructions: "Match each description to the format it describes.",
      steps: [{
        type: "match",
        options: ["Comic", "Animation", "Storyboard"],
        placeholder: "Choose a format…",
        retryFeedback: "Think about stills versus movement and sound, and which one is a plan for the other.",
        reveal: "<p>One frog idea in each format, and a storyboard that plans a video.</p><h3 class='sc-step-heading'>Comic: a still sequence</h3><figure class='sc-fig'><img class='sc-img' src='img/comic.webp' alt='Four panels of cartoon frogs: one meditating on a lily pad, one humming with music notes, one in a sun hat, and two frogs sitting together on a rock in a pond.' width='900' height='726' style='max-width:520px'><figcaption>A comic is a set of stills, read at the reader’s pace.</figcaption></figure><h3 class='sc-step-heading'>Animation: movement and audio</h3><figure class='sc-fig'><video controls muted playsinline preload='metadata' poster='img/animation-poster.jpg' width='480' style='max-width:100%%;height:auto' aria-label='A 10-second animation of a green cartoon frog. A fly flies across the screen and the frog watches it and reacts.'><source src='img/animation.mp4' type='video/mp4'></video><figcaption>A 10-second animation. A fly crosses the screen and the frog watches it. This clip has no sound.</figcaption></figure><h3 class='sc-step-heading'>Storyboard: the plan</h3><figure class='sc-fig'><img class='sc-img' src='img/storyboard.webp' alt='A storyboard of eight numbered panels with a caption under each. Darwin sees an iguana, notices that it swims, throws it into the sea, and watches it swim back. He tries again, the iguana returns again, and he wonders why it is so well adapted to the ocean and whether it shares an ancestor with mainland iguanas.' width='1600' height='696'><figcaption>A storyboard lays out each shot and its audio text before anyone animates anything. Images created with AI.</figcaption></figure>",
        items: [
          { text: "Cartoons in a sequence that tells a story, read at the reader’s own pace.", answer: "Comic", feedback: "A comic is a still sequence." },
          { text: "A moving cartoon that can include audio.", answer: "Animation", feedback: "Animation adds movement and audio to a cartoon." },
          { text: "Drawings plus the audio text, used to plan an animation before making it.", answer: "Storyboard", feedback: "A storyboard plans the animation, frame by frame, with the audio text." }
        ]
      }],
      completion: "<p>A comic is a still sequence, an animation is a moving cartoon with audio, and a storyboard plans the animation.</p>"
    },
    {
      title: "Activity 2: Strength or watch-out?",
      meta: "Optional · About 2 minutes · Sorting",
      instructions: "Cartoons can do a lot, and they have limits. Sort each point.",
      steps: [{
        type: "sort",
        poolLabel: "Points",
        categories: [{ id: "why", label: "Why use a cartoon" }, { id: "watch", label: "Watch out for" }],
        retryFeedback: "Does this point describe what a cartoon does well, or a risk to manage?",
        cards: [
          { category: "why", text: "It lowers the barrier to engage with a topic.", feedback: "Cartoons make intimidating or gross topics approachable." },
          { category: "why", text: "Personifying a cell builds empathy.", feedback: "Giving a cell a personality helps viewers connect." },
          { category: "why", text: "A narrative creates a hook.", feedback: "A story gives viewers a reason to keep watching." },
          { category: "watch", text: "Oversimplifying can remove important information.", feedback: "Check what was lost between the detailed version and the cartoon." },
          { category: "watch", text: "Readers may assume cells think like people.", feedback: "Personification can leave the wrong impression about how living things work." },
          { category: "watch", text: "A playful tone can trivialize a serious topic.", feedback: "Match the tone to the subject." }
        ]
      }],
      completion: "<p>Cartoons lower barriers, build empathy, and create hooks. Watch for lost information, mistaken assumptions, and a tone that doesn’t fit.</p>"
    },
    {
      title: "Activity 3: Is a cartoon right here?",
      meta: "Optional · About 1 minute · Scenario",
      instructions: "A fictional health agency wants to explain a serious infectious disease to the public.",
      steps: [{
        type: "choice",
        prompt: "Which approach fits best?",
        shuffle: true,
        retryFeedback: "Think about the topic, the audience, and the benefit of a clear visual.",
        options: [
          { text: "An accurate, respectful animated explainer.", correct: true, feedback: "Animation can make a serious topic clear and approachable while keeping a respectful tone." },
          { text: "A joking germ mascot who laughs through the symptoms.", feedback: "Jokes trivialize a serious illness. Match the tone to the topic." },
          { text: "No visuals, only text, because the topic is too serious.", feedback: "That gives up a clear benefit. Visuals can help, as long as the tone is right." }
        ]
      }],
      completion: "<p>A cartoon is a tool, not a default. Choose it when it helps, and match the tone to the topic.</p>"
    }
  ]
};
