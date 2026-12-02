/* Course 2 · Module 1 · Lecture 1.2: How to Write an Op-Ed
   Source: Course II Ungraded Assessments doc. */
window.LECTURE = {
  id: "c2/m1/l1-2",
  intro: "<span class=\"sc-fictional\">Fictional example</span> Dr. Rivera is an urban ecologist who wants to write an op-ed about city trees and heat.",
  activities: [
    {
      title: "Activity 1: Put the op-ed in order",
      meta: "Optional · About 2 minutes · Put in order",
      instructions: "Dr. Rivera’s seven paragraphs got shuffled. Put them in an order that works for readers, then check your answer.",
      steps: [{
        type: "order",
        retryFeedback: "Ask what each paragraph is doing for the reader. Does it grab attention, state the point, show credibility, give evidence, answer a likely objection, or ask for action?",
        items: [
          { text: "“When temperatures topped 110°F in Phoenix last month, emergency rooms reported a sharp rise in heat exhaustion cases.”", feedback: "Timely hook. It connects the op-ed to something timely and makes readers want to keep reading." },
          { text: "“Cities need more trees. Expanding urban tree cover is one of the most effective, practical, and affordable ways to reduce heat-related illness and build healthier, more resilient communities.”", feedback: "Main point. State the central argument early. Readers should know your point right away." },
          { text: "“As an urban ecologist and public health researcher, I study how green infrastructure affects human health in cities.”", feedback: "Credibility. This shows readers why you know what you’re talking about. The point isn’t to boast." },
          { text: "“A growing body of research shows that urban trees can lower neighborhood temperatures by up to 9°F and significantly reduce heat-related illness and mortality during extreme heat events.”", feedback: "Supporting claims. Back up your main point with facts and examples, and link to sources a general audience can open." },
          { text: "“To be fair, planting and maintaining trees requires upfront funding, long-term care, and careful planning.”", feedback: "Objection. Acknowledging likely pushback makes the op-ed sound more thoughtful and credible." },
          { text: "“City leaders should set ambitious tree-canopy goals, invest in equitable tree planting and maintenance, and prioritize shade in the neighborhoods that need it most.”", feedback: "Call to action. Tell readers what you want them to do with the information." },
          { text: "“As this summer’s dangerous heat has made clear, our cities cannot afford to ignore the power of trees.”", feedback: "Return to the hook. Echoing your opening gives the piece a satisfying finish." }
        ],
        reveal: "<h3 class=\"sc-step-heading\">The general pattern</h3><ol class=\"sc-checklist\"><li>Hook</li><li>Main point</li><li>Credibility</li><li>Supporting claims</li><li>Objection</li><li>Call to action</li><li>Return to the hook</li></ol><p>This is the general pattern the lecture describes. An op-ed is also short, no more than 750 to 900 words, so keep every part tight.</p>"
      }],
      completion: "<p>An op-ed makes one main point, supports it, answers an objection, asks for action, and circles back to its hook.</p>"
    },
    {
      title: "Activity 2: Plan your pitch",
      meta: "Optional · About 1 minute",
      steps: [{
        type: "choice",
        context: "<p>A city heat-safety summit is happening in three weeks. Dr. Rivera wants to place an op-ed that connects to it.</p>",
        prompt: "Which plan best fits what you learned?",
        retryFeedback: "There are two things to get right: what you send, and when you send it.",
        reveal: "<h3 class='sc-step-heading'>What to send, and when</h3><div class='sc-email' role='group' aria-label='Sample submission email to an opinion editor'><dl class='sc-email-head'><div><dt>To:</dt><dd>Daniel Brooks, Opinion Editor</dd></div><div><dt>Subject:</dt><dd>Submission: Op-Ed on Urban Heat and Public Health</dd></div></dl><div class='sc-email-body'><p>Dear Mr. Brooks,</p><p>I’m an urban ecologist, and I’d like to submit my op-ed, “Shade Is Public Health: Why Cities Need More Trees,” for your consideration. I’ve attached the full manuscript and a brief author bio.</p><p>Best regards,<br>Alex Rivera</p></div></div><p><strong>Send the finished op-ed, not just an idea.</strong> Then time it to the news. Example: for an op-ed tied to Earth Day:</p><ol class='sc-timeline sc-timeline--plain' aria-label='Example timeline'><li>Pitch: send it to the editor</li><li>April 15: one week earlier</li><li>April 22: Earth Day</li></ol>",
        options: [
          { text: "Write the full op-ed now and send it to an editor who handles opinion pieces before the summit.", correct: true, feedback: "Op-eds are usually timed to the news. Writing ahead and pitching in advance is welcome, and an editor can still ask for changes." },
          { text: "Send an editor a one-line idea now and write the piece if they are interested.", feedback: "Have the op-ed fully written when you reach out. The editor may ask for changes, but you should arrive with the finished piece." },
          { text: "Write the full op-ed, then send it after the summit is over.", feedback: "Op-eds are usually timed to coincide with the news, so waiting until the event has passed risks losing the timely hook." }
        ]
      }],
      completion: "<p>A clear structure and good timing both help an op-ed land. Finish it first, then pitch it ahead of the news.</p>"
    },
    {
      title: "Activity 3: Choose a source to link",
      meta: "Optional · About 1 minute",
      steps: [{
        type: "choice",
        context: "<p><span class=\"sc-fictional\">Fictional source descriptions</span> Dr. Rivera wants to support her claim that urban trees lower neighborhood temperatures. All three sources below are about that topic.</p>",
        prompt: "Which should she link in her op-ed for a general audience?",
        retryFeedback: "Two things matter for a link: Is the source credible, and can your readers open and understand it?",
        options: [
          { text: "A peer-reviewed journal article that only subscribers can open", feedback: "Journal articles can be credible, but a link behind a paywall isn’t accessible to a general audience." },
          { text: "A free article from a university research office that explains the findings in everyday language and names the original study", correct: true, feedback: "This is credible, free to read and written for a general audience, so readers can follow your evidence." },
          { text: "A popular blog post with no author or sources listed", feedback: "Easy to read isn’t enough. Link to credible sources that readers can check." }
        ]
      }],
      completion: "<p>Back up your claims with credible sources your readers can access.</p>"
    }
  ]
};
