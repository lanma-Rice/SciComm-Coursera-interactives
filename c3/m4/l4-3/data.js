/* Course 3 · Module 4 · Lecture 4.3: Long Science Videos
   Source: Course III Ungraded Assessments doc. Fictional examples. */
window.LECTURE = {
  id: "c3/m4/l4-3",
  activities: [
    {
      title: "Activity 1: Audio or visuals?",
      meta: "Optional · About 2 minutes · Sorting",
      instructions: "A dual-column script keeps what viewers hear next to what they see. Here are pieces of a fictional script about a water-testing lab. Sort each into the column where it belongs.",
      steps: [{
        type: "sort",
        poolLabel: "Script pieces",
        categories: [{ id: "audio", label: "Audio" }, { id: "visual", label: "Visuals" }],
        retryFeedback: "If viewers hear it, it goes in Audio. If they see it, it goes in Visuals.",
        cards: [
          { category: "audio", text: "Narration: “Every drop tells a story.”", feedback: "Narration is audio." },
          { category: "audio", text: "Soft, curious music", feedback: "Music is audio." },
          { category: "audio", text: "The sound of water being poured", feedback: "A sound effect is audio." },
          { category: "visual", text: "A graph of nitrate levels on screen", feedback: "Anything on screen is visual." },
          { category: "visual", text: "B-roll of the lab bench and its glassware", feedback: "B-roll is footage, so it’s visual." },
          { category: "visual", text: "A close-up camera angle on a sample tube", feedback: "A camera angle is part of what viewers see." }
        ],
        reveal: "<h3 class='sc-step-heading'>A two-column script</h3><table class='sc-c3table'><caption>Excerpt from a fictional dual-column script</caption><thead><tr><th scope='col'>Audio</th><th scope='col'>Visuals</th></tr></thead><tbody>" +
          "<tr><td>Sound of water being poured. Narration: “Every drop tells a story.”</td><td>Close-up of a sample tube</td></tr>" +
          "<tr><td>Soft, curious music</td><td>B-roll of the lab bench and glassware</td></tr>" +
          "<tr><td>Narration: “This one has doubled in a year.”</td><td>Graph of nitrate levels on screen</td></tr></tbody></table><figure class='sc-fig'><img class='sc-img' src='img/dual-column-script.webp' alt='A two-column script with Audio on the left and Visual on the right. Rows pair narration, on-camera lines, music and a sound effect with a wide reef shot, presenters on a beach, a map, B-roll of a scientist at a microscope, and a coral close-up.' width='1400' height='650'><figcaption>Another example: audio on the left, the matching visual on the right.</figcaption></figure>"
      }],
      completion: "<p>A dual-column script lists the audio on the left and the visuals on the right, so the two work together.</p>"
    },
    {
      title: "Activity 2: Short, long, or both?",
      meta: "Optional · About 2 minutes · Sorting",
      instructions: "Short and long-form science videos share some needs and differ in others. Sort each statement.",
      steps: [{
        type: "sort",
        poolLabel: "Statements",
        categories: [
          { id: "short", label: "Short-form" },
          { id: "long", label: "Long-form" },
          { id: "both", label: "Both" }
        ],
        retryFeedback: "Think about the screen, the length, and which needs apply to every science video.",
        cards: [
          { category: "short", text: "Mostly watched on phones.", feedback: "Short videos are mostly watched on phones." },
          { category: "short", text: "Jump cuts are standard.", feedback: "Quick cuts keep a short video moving." },
          { category: "long", text: "A storyboard helps plan the chapters.", feedback: "A longer video needs more structure, so plan it with a storyboard." },
          { category: "long", text: "A proofread transcript makes it accessible.", feedback: "Long-form videos need a proofread transcript for accessibility." },
          { category: "both", text: "Good lighting and clear audio.", feedback: "Viewers leave when they can’t see or hear well, whatever the length." },
          { category: "both", text: "A clear goal and audience.", feedback: "Every science video starts with a goal and an audience." }
        ]
      }],
      completion: "<p>Short videos are phone-first with quick cuts. Long-form videos need a storyboard and a proofread transcript. Both need clear goals, good light, and good audio.</p>"
    }
  ]
};
