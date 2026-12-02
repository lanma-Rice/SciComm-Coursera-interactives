/* Course 2 · Module 4 · Lecture 4.2: AI and Science Writing */
window.LECTURE = {
  id: "c2/m4/l4-2",
  activities: [
    {
      title: "Activity 1: Before you upload",
      meta: "Optional · About 3 minutes · Matching",
      instructions: "You are writing a feature about a local clinic and want AI to help. Match each situation to the best course of action.",
      steps: [{
        type: "match",
        selectLabel: "Best course of action",
        options: [
          "Don’t share them with a public AI platform.",
          "Check with your institution’s IT department before uploading anything.",
          "Don’t upload it; you don’t own the copyright."
        ],
        retryFeedback: "Not the best fit. Ask what could be exposed and who owns it. Your correct matches are saved.",
        items: [
          { text: "You have typed-up notes from a patient interview, including the patient’s name and medical records.", answer: "Don’t share them with a public AI platform.", feedback: "Personal or sensitive information shouldn’t go on a public AI platform." },
          { text: "You have unpublished survey data, and your university offers a secure institutional AI account.", answer: "Check with your institution’s IT department before uploading anything.", feedback: "Unpublished data is sensitive, and institutional accounts have their own rules, so check with IT." },
          { text: "You have the full text of a journal article behind a paywall.", answer: "Don’t upload it; you don’t own the copyright.", feedback: "Don’t upload copyrighted text you don’t own." }
        ]
      }],
      completion: "<p>Before you upload, ask whether the content is personal or sensitive, unpublished, or copyrighted. When in doubt, check with your institution.</p>"
    },
    {
      title: "Activity 2: What can go wrong?",
      meta: "Optional · About 4 minutes · Two steps",
      instructions: "<span class=\"sc-fictional\">Fictional situations</span> First, look at an AI answer. Then match each situation to the AI limitation it shows.",
      steps: [{
        type: "choice", heading: "Step 1: Look at an AI answer",
        context: "<div class=\"sc-ai\" role=\"group\" aria-label=\"Mock AI chat\"><p class=\"sc-ai-q\"><span>You</span>Find research on how highway noise affects bird behavior.</p><div class=\"sc-ai-a\"><span>AI</span><div><p>Here are some results:</p><ol><li>Smith &amp; Lee, 2021</li><li>Johnson &amp; Lee, 2020</li><li>Green et al., 2019</li><li>Brown &amp; Lee, 1965</li></ol></div></div></div><p>One of these four results is made up. Each one is formatted like a real citation.</p>",
        prompt: "What is the best way to find out which result is made up?",
        retryFeedback: "Think about how convincing a made-up result can look. What would you check it against?",
        options: [
          { text: "Trust the first results on the list and check only the last one.", feedback: "Position in a list says nothing about whether a result is real. Made-up results can appear anywhere." },
          { text: "Look for the one that sounds least familiar.", feedback: "Real studies can sound unfamiliar to you, and made-up ones are written to sound plausible. Familiarity isn’t a test." },
          { text: "Look up each result in a library database or on the journal’s website.", correct: true, feedback: "Made-up results look just as convincing as real ones, so each one has to be checked against the original source." }
        ]
      }, {
        type: "match", heading: "Step 2: Match the limitation",
        selectLabel: "Limitation",
        options: [
          "Hallucination: it can make up things that aren’t true",
          "Bias: it reflects the human biases of the information it was trained on",
          "It can miss things: obscure, offline and very recent sources"
        ],
        retryFeedback: "Not that one. Ask what went wrong: something invented, something skewed, or something absent? Your correct matches are saved.",
        items: [
          { text: "You ask AI for studies on bats and wind turbines. One of the five it lists cannot be found anywhere.", answer: "Hallucination: it can make up things that aren’t true", feedback: "AI can make things up, so always check the accuracy of any AI-generated result." },
          { text: "An AI description of “a typical scientist” repeats stereotypes found online.", answer: "Bias: it reflects the human biases of the information it was trained on", feedback: "AI learns from information created by people, so it reflects their biases." },
          { text: "The AI literature summary leaves out a recent paper from last month and an older study that was only ever printed in a regional journal.", answer: "It can miss things: obscure, offline and very recent sources", feedback: "AI can miss obscure, older and very recent sources." }
        ]
      }],
      completion: "<p>AI can make things up, reflect bias and miss sources. Double-check everything.</p>"
    },
    {
      title: "Activity 3: Smart uses and honest disclosure",
      meta: "Optional · About 2 minutes · Select all that apply",
      steps: [{
        type: "multi",
        instructions: "Select every statement that is true.",
        prompt: "Which statements are true?",
        retryFeedback: "At least one selection needs another look. Hint: two statements contradict the cautions in the lecture.",
        correctFeedback: "AI is a helpful assistant for outlines, wording, audience checks and feedback. Check its work, protect private information, and tell readers how you used it.",
        options: [
          { text: "AI can suggest an outline to help you structure a long piece of writing.", correct: true, feedback: "Outline suggestions are one of AI’s helpful uses." },
          { text: "AI can help you replace technical terms with simpler synonyms.", correct: true, feedback: "Word choice, including swapping jargon, is a good use." },
          { text: "You can upload a draft and ask whether it suits a particular audience, such as 5th graders.", correct: true, feedback: "Checking a draft against an audience is a good use (mind privacy rules)." },
          { text: "Many publications require a statement about whether and how AI was used, and it is a good practice to disclose it.", correct: true, feedback: "Transparency builds trust." },
          { text: "An AI summary of a research paper is reliable enough that you don’t need to check it against the paper.", feedback: "Summaries can leave out or distort findings, and AI can hallucinate, so check the original." },
          { text: "Because AI is trained on online information, its output is free of human bias.", feedback: "Because AI learns from information created by people, it reflects their biases." }
        ]
      }],
      completion: "<p>AI is a helpful assistant for outlines, wording, audience checks and feedback. Check its work, protect private information, and tell readers how you used it. Transparency builds trust.</p>"
    }
  ]
};
