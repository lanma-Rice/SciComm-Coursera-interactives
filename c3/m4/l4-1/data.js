/* Course 3 · Module 4 · Lecture 4.1: Science Photography
   Source: Course III Ungraded Assessments doc. Fictional examples; photos are described, not shown. */
window.LECTURE = {
  id: "c3/m4/l4-1",
  activities: [
    {
      title: "Activity 1: What is the photo doing?",
      meta: "Optional · About 2 minutes · Matching",
      instructions: "Science photographs do different jobs. Here are four fictional photos from a field-science project. Match each description to what the photo does.",
      steps: [{
        type: "match",
        options: ["Gives a new point of view", "Reveals the invisible", "Changes our sense of time", "Shows the human side of science"],
        placeholder: "Choose what the photo does…",
        retryFeedback: "Ask what the viewer gains from seeing it: a new angle, something too small to see, time stretched or squeezed, or the person doing the work.",
        reveal: "<p>Real examples of these jobs:</p><h3 class='sc-step-heading'>Gives a new point of view</h3><figure class='sc-fig'><img class='sc-img' src='img/ant.webp' alt='A close-up of a red-and-black ant raised on its legs on a rock, photographed at the ant’s own level against a soft blurred background.' width='900' height='610' style='max-width:480px'><figcaption>An ant photographed up close, at its own level, shows the world from the ant’s point of view.</figcaption></figure><h3 class='sc-step-heading'>Reveals the invisible</h3><figure class='sc-fig'><img class='sc-img' src='img/cell.webp' alt='A microscope image of pink and purple cells, each with a darker nucleus. A caption reads Microscopic view of cells.' width='900' height='691' style='max-width:480px'><figcaption>A microscope shows cells too small to see.</figcaption></figure><figure class='sc-fig'><img class='sc-img' src='img/stephans-quintet.webp' alt='A telescope image of four galaxies of different shapes and colors against black space with scattered stars. A caption reads Stephan’s Quintet taken with NASA’s Hubble Space Telescope.' width='800' height='891' style='max-width:480px'><figcaption>A telescope shows galaxies too far away to see.</figcaption></figure><h3 class='sc-step-heading'>Changes our sense of time</h3><figure class='sc-fig'><img class='sc-img' src='img/time-lapse.webp' alt='A night photo of a busy multi-lane road. The cars in the foreground are streaks of orange and white light, while the cars waiting in the distance are sharp.' width='900' height='600' style='max-width:480px'><figcaption>A long exposure turns moving traffic into streaks of light, so motion over time shows up in a single photo.</figcaption></figure><h3 class='sc-step-heading'>Shows the human side of science</h3><figure class='sc-fig'><img class='sc-img' src='img/human-side.webp' alt='A smiling woman in a white spacesuit and helmet, standing inside a spacecraft-style room.' width='900' height='865' style='max-width:480px'><figcaption>A face and a person at work show that science is done by people.</figcaption></figure>",
        items: [
          { text: "A beetle photographed from ground level, so the grass looks like a forest.", answer: "Gives a new point of view", feedback: "Shooting from the beetle’s level changes how viewers see something familiar." },
          { text: "A microscope image of pollen grains, each one a different shape.", answer: "Reveals the invisible", feedback: "Photography can show details too small for the eye." },
          { text: "A time-lapse of a tide pool as the tide comes in and goes out.", answer: "Changes our sense of time", feedback: "Time-lapse compresses hours into seconds, so slow change becomes visible." },
          { text: "A researcher knee-deep in a marsh, holding a water sampler and smiling.", answer: "Shows the human side of science", feedback: "Photos of people show that science is done by people." }
        ]
      }],
      completion: "<p>A science photograph can give a new point of view, reveal the invisible, change our sense of time, or show the people behind the science.</p>"
    },
    {
      title: "Activity 2: Share it right",
      meta: "Optional · About 3 minutes · Scenario, 2 steps",
      instructions: "A fictional graduate student finds a striking photo of a mangrove seedling online. The page says it is licensed Creative Commons Attribution-NoDerivatives. She wants to use it in a public post.",
      steps: [
        {
          type: "choice",
          heading: "1. What the license allows",
          prompt: "Which use is allowed?",
          shuffle: true,
          retryFeedback: "This license asks for credit and does not allow changes. Which option does both?",
          options: [
            { text: "Post the photo unchanged and credit the photographer and the license.", correct: true, feedback: "That follows both terms: credit is given and nothing is altered." },
            { text: "Post it with no credit. It’s online, so it’s free.", feedback: "Being online doesn’t make it free to use. This license requires credit." },
            { text: "Recolor it to match her post’s colors, and credit the photographer.", feedback: "The license forbids changes, and recoloring is a change." },
            { text: "Don’t use it. Photos found online can never be shared.", feedback: "Creative Commons photos are made for sharing, as long as you follow the terms." }
          ]
        },
        {
          type: "choice",
          heading: "2. Alt text for the post",
          prompt: "Which alt text is best?",
          shuffle: true,
          retryFeedback: "Alt text should tell someone who can’t see the photo what it shows and why it matters.",
          options: [
            { text: "A young mangrove seedling grows out of gray mud at low tide, showing how a new forest starts at the water’s edge.", correct: true, feedback: "It says what is shown and carries the takeaway." },
            { text: "IMG_4471.jpg", feedback: "A file name tells a screen-reader user nothing." },
            { text: "Photo of a shoreline", feedback: "Too vague. It doesn’t say what matters in the photo." },
            { text: "A beautiful picture you have to see!", feedback: "It praises the photo without describing it." }
          ]
        }
      ],
      completion: "<p>Check the license, give credit, don’t change an image marked “no derivatives,” and write alt text that says what the photo shows and why it matters.</p>"
    },
    {
      title: "Activity 3: Fix the shot",
      meta: "Optional · About 1 minute · Scenario, 2 steps",
      instructions: "A fictional ecologist took a phone photo of a lichen on a rock at noon. The sun was behind the rock and she placed the lichen in the exact center of the frame.",
      steps: [
        {
          type: "choice",
          heading: "1. Improve the light",
          prompt: "Which change improves the light?",
          shuffle: true,
          retryFeedback: "Think about when and where the light falls.",
          reveal: "<p>The same scene can look flat, glowing, or dark depending on the light.</p><figure class='sc-fig'><img class='sc-img' src='img/lighting.webp' alt='Three versions of the same photo of a monarch butterfly on a purple flower in a mountain meadow. Midday: bright, flat light with a blue sky. Golden hour: warm low sun lighting the flower from the side, with glowing texture. Low light: dark and muted, with little detail. The images were created with AI.' width='1600' height='748'><figcaption>Same scene, three kinds of light. Golden hour, with the sun low and to the side, shows the most texture.</figcaption></figure>",
          options: [
            { text: "Shoot at golden hour, or move so the light falls on the lichen from the side.", correct: true, feedback: "Soft, angled light shows texture. Lighting changes the story." },
            { text: "Wait for the middle of the day, when the sun is highest.", feedback: "The midday sun is high overhead. Golden hour, when the sun is low and lights the subject from the side, is better." },
            { text: "Keep the sun behind the rock, but zoom in.", feedback: "Zooming doesn’t fix the light. A backlit subject stays dark." }
          ]
        },
        {
          type: "choice",
          heading: "2. Improve the composition",
          prompt: "Which change improves the composition?",
          shuffle: true,
          retryFeedback: "Think about where the eye likes to land in a photo.",
          reveal: "<p>The rule of thirds splits the frame into a 3-by-3 grid. Put the subject near a crossing.</p><figure class='sc-fig'><img class='sc-img' src='img/rule-of-thirds.webp' alt='Two photos with a rule-of-thirds grid. On the left, an ant on a rock with its head at the upper-left intersection. On the right, the Earth rising over the Moon’s horizon, with the Earth at the upper-right intersection.' width='1600' height='510'><figcaption>In both photos the subject sits near an intersection of the thirds, not in the center.</figcaption></figure>",
          options: [
            { text: "Place the lichen near a rule-of-thirds intersection.", correct: true, feedback: "Putting the subject where the lines of thirds cross is more engaging than the dead center." },
            { text: "Keep it dead center. It’s the subject, so it belongs in the middle.", feedback: "A centered subject can feel static. The rule of thirds adds interest." },
            { text: "Put a large caption across the middle of the photo.", feedback: "That covers the subject. Put captions beside or below the photo." }
          ]
        }
      ],
      completion: "<p>Check the light and the composition before you shoot: soft, angled light, and the subject off-center on a rule-of-thirds intersection.</p>"
    }
  ]
};
