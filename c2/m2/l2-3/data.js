/* Course 2 · Module 2 · Lecture 2.3: Writing for Magazines */
window.LECTURE = {
  id: "c2/m2/l2-3",
  intro: "<span class=\"sc-fictional\">Fictional examples</span> The pitches and scenarios here are made up for practice.",
  activities: [
    {
      title: "Activity 1: Label the pitch",
      meta: "Optional · About 3 minutes · Labeling",
      instructions: "Read this pitch email to a features editor. Then choose the label that describes what each part does. You can try again as often as you like.",
      context: "<div class=\"sc-email\" role=\"group\" aria-label=\"Sample pitch email\"><dl class=\"sc-email-head\"><div><dt>To:</dt><dd>Dana Alvarez, Features Editor</dd></div><div><dt>Subject:</dt><dd>Pitch: How urban trees cool our cities</dd></div></dl><div class=\"sc-email-body\"><p>Dear Ms. Alvarez,</p><p>Urban trees can be a powerful, low-cost defense against extreme heat—and new research shows their cooling effect may be even greater than we thought.</p><p>I’d like to write a 1,800-word feature on how urban trees reduce city temperatures, with a focus on new findings about which tree types and designs are most effective.</p><p>I’ve already been in contact with two researchers and a city urban-forestry planner. I plan to interview them and visit a recent planting site.</p><p>I’m a science writer with a background in environmental science, and I’ve written for National Geographic and The Atlantic (links below).</p><p>Thank you for considering it.</p><p>Best,<br>Maya Chen</p></div></div>",
      steps: [{
        type: "label",
        labels: ["Hook", "Explains the story and approach", "Reporting plan and contacts", "Why I’m the right writer"],
        retryFeedback: "Not quite. Ask what this sentence is telling the editor, then try another label. Your correct labels are saved.",
        items: [
          { text: "Urban trees can be a powerful, low-cost defense against extreme heat—and new research shows their cooling effect may be even greater than we thought.", answer: "Hook", feedback: "It grabs the editor’s attention and could become the article’s opening sentence." },
          { text: "I’d like to write a 1,800-word feature on how urban trees reduce city temperatures, with a focus on new findings about which tree types and designs are most effective.", answer: "Explains the story and approach", feedback: "It tells the editor what the story is and how you would approach it." },
          { text: "I’ve already been in contact with two researchers and a city urban-forestry planner. I plan to interview them and visit a recent planting site.", answer: "Reporting plan and contacts", feedback: "It shows the editor you have already started lining up sources." },
          { text: "I’m a science writer with a background in environmental science, and I’ve written for National Geographic and The Atlantic (links below).", answer: "Why I’m the right writer", feedback: "It tells the editor why you are the right person to write this story." }
        ]
      }],
      completion: "<p>A good pitch is short and gives the editor what they need to decide: a hook, the story and approach, who you will talk to, and why you are the right writer. It does not include a draft of the article.</p>"
    },
    {
      title: "Activity 2: Before you pitch",
      meta: "Optional · About 2 minutes · Two short steps",
      context: "<p>You want to pitch a longer, in-depth feature on how urban trees affect heat in cities to a science magazine. You have read the magazine and found that it published “How Urban Trees Cool City Streets” recently.</p>",
      steps: [
        {
          type: "choice", heading: "Step 1",
          context: "<div class='sc-compare'><figure><img src='img/recent-story.png' alt='Recent story card: How Urban Trees Cool City Streets, over a photo of a tree-lined city street' width='760' height='629'></figure><span class='sc-compare-arrow' aria-hidden='true'>&rarr;</span><figure><img src='img/fresh-angle.png' alt='Fresh angle card: Who Gets the Shade? Urban Trees and Heat Inequality, over a heat map of a city where some blocks are hotter and some cooler' width='760' height='576'></figure></div>",
          prompt: "What should you do about the recent story?",
          retryFeedback: "Think about what the editor already knows, and what you can offer that is new.",
          options: [
            { text: "Pitch your idea and say in the pitch that you know about the recent story and why your angle is a fresh take (for example, who gets shade and who does not).", correct: true, feedback: "Acknowledging the recent story shows you know the magazine, and a fresh angle gives the editor a reason to say yes." },
            { text: "Pitch your idea without mentioning the recent story.", feedback: "Magazines don’t like to publish on the same topic too often, even with a somewhat different angle. If you pitch it, acknowledge the recent piece and explain what is new." }
          ]
        },
        {
          type: "choice", heading: "Step 2", prompt: "Whom do you email your pitch?",
          retryFeedback: "Magazines divide the editing by section and by subject. Which editor handles longer, in-depth pieces?",
          options: [
            { text: "The features editor", correct: true, feedback: "Features are the longer, more in-depth pieces, so that editor is the right person." },
            { text: "The health editor", feedback: "Magazines divide the editing by section and by subject. A longer, in-depth piece goes to the features editor." },
            { text: "The technology editor", feedback: "Magazines divide the editing by section and by subject. A longer, in-depth piece goes to the features editor." }
          ]
        }
      ],
      completion: "<p>Know what the magazine has published, offer a fresh angle, and send your pitch to the editor who handles that kind of piece.</p>"
    },
    {
      title: "Activity 3: After the editor says yes",
      meta: "Optional · About 3 minutes · Three short steps",
      context: "<p>The editor likes your pitch and tells you how long the article should be, when it is due, and how much they will pay. A contract is on its way.</p>",
      steps: [
        {
          type: "choice", heading: "Step 1", prompt: "What should you do about the contract?",
          retryFeedback: "Think about what protects you before you invest time.",
          options: [
            { text: "Review the contract carefully and wait to start working until you have a signed contract.", correct: true, feedback: "It is a good idea not to begin working until you have a signed contract." },
            { text: "Start reporting right away so you can meet the deadline.", feedback: "Starting early feels efficient, but it is a good idea not to begin working until you have a signed contract." }
          ]
        },
        {
          type: "choice", heading: "Step 2", prompt: "Your best sources are in another city, and the contract does not mention travel costs. What is a sensible plan?",
          retryFeedback: "Who pays for travel if the contract doesn’t say?",
          options: [
            { text: "Weigh the cost of travel against your payment, and consider whether virtual conversations are good enough.", correct: true, feedback: "Unless travel costs are in your contract, your payment is the only compensation you get, so check the budget first." },
            { text: "Book the trips and assume the editor will cover them.", feedback: "Unless travel costs are in your contract, the payment is the only compensation you get. Check the budget before you book." }
          ]
        },
        {
          type: "choice", heading: "Step 3",
          context: "<p>Your transcription tool wrote “The mighty country produce A.T.P.” The person you interviewed said “The mitochondria produce ATP.”</p>",
          prompt: "What do you do?",
          retryFeedback: "How can you tell what the person really said?",
          options: [
            { text: "Replay the recording and correct the technical terms in the transcript.", correct: true, feedback: "Check the transcript against the recording. And remember to ask permission before you record anyone." },
            { text: "Use the transcript as it is, because the tool is usually accurate.", feedback: "Transcription tools are helpful, but technical terminology isn’t always transcribed correctly. Check the accuracy against the recording." }
          ]
        }
      ],
      completion: "<p>Get the contract signed first, know your budget, record interviews with permission, and check transcripts for technical terms.</p>"
    }
  ]
};
