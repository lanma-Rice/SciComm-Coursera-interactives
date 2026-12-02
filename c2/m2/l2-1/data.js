/* Course 2 · Module 2 · Lecture 2.1: Short Form Writing: Blogs, Newsletters, and Social Media Posts */
window.LECTURE = {
  id: "c2/m2/l2-1",
  activities: [
    {
      title: "Activity 1: Match the guideline",
      meta: "Optional · About 2 minutes · Matching",
      instructions: "Every guideline below has one practical way to follow it. Match each guideline to its partner. You can try again as many times as you like; your correct matches stay in place.",
      steps: [{
        type: "match",
        selectLabel: "Practical way to follow it",
        options: [
          "Share a short anecdote about why you care",
          "Use casual, conversational language",
          "Add photos or simple images that invite readers in",
          "Link to evidence in the text; keep formal citations at the end, in a footnote, or leave them out",
          "Publish on a regular schedule, such as a weekly newsletter or a daily short post"
        ],
        retryFeedback: "Not quite a match. Think about what this guideline is meant to do for the reader, then try another pairing. Your correct matches are saved.",
        items: [
          { text: "Make it clear who is writing", answer: "Share a short anecdote about why you care", feedback: "A short story shows readers who you are and why the topic matters to you, more warmly than a list of credentials." },
          { text: "Let your voice shine through", answer: "Use casual, conversational language", feedback: "Blogs and newsletters work best in a casual, authentic voice that sounds like you." },
          { text: "Use images", answer: "Add photos or simple images that invite readers in", feedback: "A big block of text is intimidating. A simple image invites readers to settle in." },
          { text: "Support your claims", answer: "Link to evidence in the text; keep formal citations at the end, in a footnote, or leave them out", feedback: "Links back up your claims without interrupting the reading flow." },
          { text: "Be consistent", answer: "Publish on a regular schedule, such as a weekly newsletter or a daily short post", feedback: "A regular schedule tells readers when to expect more." }
        ]
      }],
      completion: "<p>Blogs and newsletters are flexible, but readers still need to know who is writing, hear a real voice, see an inviting page, find the evidence, and know when to expect more.</p>"
    },
    {
      title: "Activity 2: Pick the opening",
      meta: "Optional · About 2 minutes",
      steps: [{
        type: "choice",
        context: "<p><span class=\"sc-fictional\">Fictional scenario</span> Dr. Alex Rivera is an ecologist starting a blog about an invasive plant that is spreading in her region. She wants her first post to show readers who is writing and why she cares.</p>",
        prompt: "Which opening would you choose?",
        retryFeedback: "Look for the opening that tells readers who is writing and why she cares, in a voice that sounds like a person.",
        options: [
          { text: "Alex Rivera, Ph.D. in Ecology. 15 years of research. 32 publications. Associate Professor.", feedback: "Her background matters, and readers should know it. But a list of credentials tells them what she has done, not why she cares. Try weaving it into a short story." },
          { text: "The first time I saw this invasive plant, it was growing along the trail behind my own house…", correct: true, feedback: "A short personal story makes clear who is writing and why the topic matters to her. Her expertise can follow naturally, so readers also see why they should trust her." },
          { text: "The present findings demonstrate the considerable ecological consequences associated with anthropogenic disturbance in this region.", feedback: "This sounds like a research paper. Blogs and newsletters work best in a casual voice that feels authentic." }
        ]
      }],
      completion: "<p>Show readers who you are through a short story, then back it up with your credibility, in a voice that sounds like you.</p>"
    }
  ]
};
