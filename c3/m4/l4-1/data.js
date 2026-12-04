/* Course 3 · Module 4 · Lecture 4.1: Science Photography. Fictional examples. */
window.LECTURE = {
  id: "c3/m4/l4-1",
  activities: [
    {
      title: "Activity 1: What is the photo doing?",
      meta: "Optional · About 2 minutes · Matching",
      instructions: "Science photographs do different jobs. Match each description to the job the photo does.",
      steps: [{
        type: "match",
        options: ["Reveals what’s too small or too far to see", "Shifts perspective", "Shows the human side of science", "Documents an event or change"],
        placeholder: "Choose a job…",
        retryFeedback: "Think about what the viewer gains from seeing it.",
        items: [
          { text: "A close-up of a mosquito’s mouthparts", answer: "Reveals what’s too small or too far to see", feedback: "Photography can show details the eye can’t see." },
          { text: "The Earth seen rising over the Moon’s horizon", answer: "Shifts perspective", feedback: "A new viewpoint can change how people see familiar things." },
          { text: "A portrait of a researcher at work in the field", answer: "Shows the human side of science", feedback: "Photos of people show that science is done by people." },
          { text: "Aerial photos of a forest before and after clearing", answer: "Documents an event or change", feedback: "A photo can document change over time." }
        ]
      }],
      completion: "<p>A science photograph can reveal the unseen, shift perspective, show the people behind science, or document change.</p>"
    },
    {
      title: "Activity 2: Share it right",
      meta: "Optional · About 2 minutes · Scenario",
      instructions: "A fictional researcher finds a perfect photo online for a public talk. The page says it’s licensed Creative Commons Attribution-ShareAlike with a credit line, and the credit is the photographer’s name.",
      steps: [{
        type: "choice",
        prompt: "What should she do?",
        shuffle: true,
        retryFeedback: "Think about what a license permits and what it asks of you.",
        options: [
          { text: "Use it as the license allows, and credit the photographer and the license.", correct: true, feedback: "A Creative Commons license lets you reuse the photo when you follow its terms, including credit." },
          { text: "Use it without credit. It’s online, so it’s free.", feedback: "Being online doesn’t mean it’s free to use. Check the license." },
          { text: "Crop and edit it heavily, whatever the license says.", feedback: "Some licenses say not to alter the image. Read the terms first." },
          { text: "Skip the photo. Public use is never allowed.", feedback: "Public-domain and Creative Commons images are made for reuse, within their terms." }
        ]
      }],
      completion: "<p>Public-domain and Creative Commons photos can be reused, but check the license, give credit, and don’t alter an image marked “do not alter.”</p>"
    },
    {
      title: "Activity 3: Fix the shot",
      meta: "Optional · About 2 minutes · Select all that apply",
      instructions: "A fictional ecologist took a photo of a heron for a public talk. The bird is dead center, the shot was taken at harsh midday, and the camera was held at standing height, looking down on the bird.",
      steps: [{
        type: "multi",
        prompt: "Select every change that would improve the photo.",
        retryFeedback: "Review the notes, adjust your selections and check again.",
        correctFeedback: "Composition, light, and angle all change the story.",
        options: [
          { text: "Place the heron on one of the rule-of-thirds intersections.", correct: true, feedback: "The focal point sits on the lines’ intersections." },
          { text: "Shoot in softer light, such as golden hour.", correct: true, feedback: "Lighting changes the story. Soft light is kinder than harsh midday." },
          { text: "Get lower, to the bird’s eye level.", correct: true, feedback: "Angle and perspective change how the viewer feels about the subject." },
          { text: "Put a large caption in the middle of the photo.", feedback: "That covers the subject. Put captions beside or below the image." }
        ]
      }],
      completion: "<p>Check composition, light, and angle before you shoot. Small changes make a photo clearer and more compelling.</p>"
    }
  ]
};
