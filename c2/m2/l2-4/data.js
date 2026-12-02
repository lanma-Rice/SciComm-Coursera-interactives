/* Course 2 · Module 2 · Lecture 2.4: Writing a Book */
window.LECTURE = {
  id: "c2/m2/l2-4",
  activities: [
    {
      title: "Activity 1: Choose the route",
      meta: "Optional · About 3 minutes · Matching",
      instructions: "<span class=\"sc-fictional\">Fictional authors</span> Four first-time authors each have a different goal for their book. Match each author to the route that fits best.",
      figure: "<p class='sc-covers-label'>Routes to publication</p><ul class='sc-tree'><li><strong>Self-publishing</strong> You keep control and publish on your own.</li><li><strong>Traditional publishing</strong> A publisher edits, produces and distributes your book.<ul><li><strong>Academic press</strong> Focuses on scholarly, research-based books.</li><li><strong>Trade publisher</strong> Focuses on a broader reader audience.</li></ul></li><li><strong>Literary agent</strong> Sits between you and publishers: shapes your proposal, sends it to publishers and negotiates the contract.</li></ul>",
      steps: [{
        type: "match",
        selectLabel: "Best-fit route",
        options: ["Self-publishing", "Academic press", "Trade publisher", "Literary agent"],
        retryFeedback: "Not the best fit. Think about who the book is for and who does the work, then try another pairing. Your correct matches are saved.",
        items: [
          { text: "Maya wants complete control over every part of the book, and is fine with doing it without professional help.", answer: "Self-publishing", feedback: "You control everything, but you won’t have professional help and may not make money." },
          { text: "Sam has written a research-based book for scholars and libraries.", answer: "Academic press", feedback: "Academic presses publish scholarly work for scholars and libraries." },
          { text: "Priya has written a popular science book for a broad audience.", answer: "Trade publisher", feedback: "Trade publishers publish books for a broad audience." },
          { text: "Jordan wants help shaping the proposal, sending it to several publishers, and negotiating the contract.", answer: "Literary agent", feedback: "An agent can help with the proposal, reach publishers and negotiate the contract." }
        ]
      }],
      completion: "<p>Your route depends on your goals: control, audience, and how much professional help you want. An agent can help you reach publishers.</p>"
    },
    {
      title: "Activity 2: Sort the proposal parts",
      meta: "Optional · About 3 minutes · Sorting",
      instructions: "These excerpts come from a proposal for a <span class=\"sc-fictional\">fictional</span> book, <em>Science for a Changing Planet</em>. Sort each excerpt into the proposal section where it belongs. Each section is used once.",
      steps: [{
        type: "sort",
        poolLabel: "Excerpts",
        categories: [
          { id: "ov", label: "Overview" }, { id: "cb", label: "Comparable books" }, { id: "toc", label: "Table of contents" },
          { id: "aco", label: "Annotated chapter outline" }, { id: "fmt", label: "Format" }, { id: "bio", label: "Author bio, platform and marketing" }
        ],
        retryFeedback: "That excerpt belongs in another section. Ask what the section is for, then try again. Your correct placements are saved.",
        reveal: "<h3 class='sc-step-heading'>What each section does</h3><ol class='sc-sections'><li><strong>Overview</strong> Showcases your writing in about 5,000 words, catches an editor’s attention and gets them excited.</li><li><strong>Comparable books</strong> Shows where your book fits in the market.</li><li><strong>Table of contents</strong> Lists the chapters and where they start.</li><li><strong>Annotated chapter outline</strong> Describes what each chapter does.</li><li><strong>Format</strong> Length, visuals and timeline.</li><li><strong>Author bio, platform and marketing</strong> Who you are and how you will help promote the book.</li></ol>",
        cards: [
          { category: "ov", text: "An opening of about 5,000 words that shows the author’s writing style and gets an editor excited", feedback: "Overview: show, don’t just tell." },
          { category: "cb", text: "Meridian Science House, 2022: a short description, and how my book is similar and different", feedback: "Comparable books show the editor where your book fits in the market." },
          { category: "toc", text: "Chapter 1: The Big Picture … 1; Chapter 2: Key Concepts … 15", feedback: "The table of contents lists the chapters and where they start." },
          { category: "aco", text: "Chapter 2 introduces the core ideas and terminology readers need to understand.", feedback: "The annotated chapter outline describes what each chapter does." },
          { category: "fmt", text: "About 60,000–70,000 words, 20–30 visuals, and a writing timeline", feedback: "Format covers length, visuals and timeline." },
          { category: "bio", text: "A newsletter, a blog, social accounts, and a willingness to do interviews and podcasts", feedback: "This section shows who you are and how you will help promote the book." }
        ]
      }],
      completion: "<p>A proposal is more than a short description. Each of its six parts answers a different question an editor has.</p>"
    },
    {
      title: "Activity 3: Put the book journey in order",
      meta: "Optional · About 2 minutes · Put in order",
      instructions: "Put these steps in the order they usually happen, from idea to published book.",
      steps: [{
        type: "order",
        retryFeedback: "Think about what has to exist before each step can happen. Your correct steps are saved.",
        items: [
          { text: "Idea", feedback: "Everything starts with an idea that has a reason to exist." },
          { text: "Proposal", feedback: "The proposal comes before the full draft." },
          { text: "Draft", feedback: "Write the draft once the proposal has done its job." },
          { text: "Feedback from trusted readers", feedback: "Trusted readers give feedback on your draft." },
          { text: "Editor feedback and revisions (and copy editing)", feedback: "Then the publisher’s editor suggests revisions, followed by copy editing." },
          { text: "Page proofs: the last chance to make corrections", feedback: "Page proofs are your last chance to make corrections." },
          { text: "Promote the book", feedback: "Promotion follows publication." }
        ]
      }],
      completion: "<p>Start with a good idea and a strong proposal. The later steps are largely done by the publisher, but you are still involved, right up to checking the page proofs.</p>"
    }
  ]
};
