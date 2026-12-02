/* Course 2 · Module 3 · Lecture 3.2: Hooking Your Audience */
window.LECTURE = {
  id: "c2/m3/l3-2",
  activities: [
    {
      title: "Activity 1: Choose the hook",
      meta: "Optional · About 3 minutes · Two short steps",
      context: "<p>You are writing about science and want to start with a strong hook.</p>",
      steps: [
        {
          type: "choice", heading: "Step 1",
          prompt: "Your article is about rising sea temperatures threatening coral reefs. Which opening is the better hook?",
          retryFeedback: "A hook should prepare readers for your subject.",
          options: [
            { text: "Rising sea temperatures are pushing coral reefs toward extinction.", correct: true, feedback: "It is surprising and it is on topic, so it prepares readers for the rest of the article." },
            { text: "Organic produce may be more nutritious than you think.", feedback: "It might grab attention, but it has nothing to do with your article. The hook should prepare readers to think about your subject, not just catch their eye." }
          ]
        },
        {
          type: "choice", heading: "Step 2",
          prompt: "Your next piece is a light-hearted piece about the physics of your morning coffee. Which opening shows the tone?",
          reveal: "<h3 class='sc-step-heading'>Three tones for a hook</h3><ul class='sc-tones'><li><img src='img/tone-serious.png' alt='' width='266' height='147'><strong>Serious</strong><span>“As the planet warms, the rules of life on Earth are being rewritten.”</span></li><li><img src='img/tone-light.png' alt='' width='263' height='147'><strong>Light-hearted</strong><span>“Your coffee cup contains more physics than you might think.”</span></li><li><img src='img/tone-vivid.png' alt='' width='671' height='438'><strong>Vivid</strong><span>“A single drop of seawater teems with a hidden universe.”</span></li></ul><p>Match the tone of your hook to the tone of your piece.</p>",
          retryFeedback: "Read each opening for its tone as well as its subject.",
          options: [
            { text: "As the planet warms, the rules of life on Earth are being rewritten.", feedback: "A good hook, but it sets a different tone and subject. Readers start forming an impression of you and your writing from the first sentence." },
            { text: "Your coffee cup contains more physics than you might think.", correct: true, feedback: "It is playful and on topic, so the tone matches the piece." },
            { text: "A single drop of seawater teems with a hidden universe.", feedback: "A good hook, but it sets a different tone and subject. Readers start forming an impression of you and your writing from the first sentence." }
          ]
        }
      ],
      completion: "<p>A hook should be relevant and match the tone of your piece. Readers form their impression from the first sentence.</p>"
    },
    {
      title: "Activity 2: Name that hook",
      meta: "Optional · About 3 minutes · Sorting",
      instructions: "Each line below is the first sentence of a piece of writing. Sort each line under the kind of hook it uses. Each hook type is used once.",
      steps: [{
        type: "sort",
        poolLabel: "Hook lines",
        categories: [
          { id: "sur", label: "Surprise" }, { id: "que", label: "Question" }, { id: "time", label: "Timely connection" },
          { id: "wif", label: "What if…?" }, { id: "viv", label: "Vivid description" }, { id: "fam", label: "Familiar and relatable" }
        ],
        retryFeedback: "Not that one. Look at what the sentence does: does it surprise, ask, connect to the news, imagine, describe, or point to something familiar? Your correct placements are saved.",
        cards: [
          { category: "sur", text: "She never expected that email to change her life.", feedback: "A surprising statement makes readers want to know what happened." },
          { category: "que", text: "Why do we yawn when someone else yawns?", feedback: "A question invites readers to look for the answer." },
          { category: "time", text: "As the new year begins, many of us are asking…", feedback: "It connects to a moment readers are already in." },
          { category: "wif", text: "What if you could learn twice as fast?", feedback: "A what-if taps into curiosity or awe." },
          { category: "viv", text: "The air was thick with the smell of rain and pine.", feedback: "Vivid description pulls readers into a scene." },
          { category: "fam", text: "You know that feeling when a leg falls asleep after sitting too long?", feedback: "Something familiar and relatable makes readers feel included." }
        ]
      }],
      completion: "<p>There are many ways to hook a reader. Pick the one that fits your purpose, your space and your style.</p>"
    }
  ]
};
