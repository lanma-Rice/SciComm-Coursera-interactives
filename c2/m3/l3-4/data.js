/* Course 2 · Module 3 · Lecture 3.4: Jargon: To Use or Not to Use */
/* Jargon decision flowchart. blank = true hides the four outcomes. */
function jargonFlow(blank) {
  var o = blank ? ["?", "?", "?", "?"] : ["Use it", "Use plain language instead", "Define it once, then use it consistently", "Explain the idea without the jargon"];
  function out(t) { return blank ? "<span class=\"sc-flow-out is-blank\"><span aria-hidden=\"true\">?</span><span class=\"sr-only\">blank, fill in below</span></span>" : "<span class=\"sc-flow-out\">" + t + "</span>"; }
  return "<ol class=\"sc-flow\" aria-label=\"Jargon decision flowchart\">" +
    "<li><p class=\"sc-flow-q\"><b>1</b> Will my audience already know this term?</p><ul><li><span class=\"sc-flow-tag\">Yes</span> " + out(o[0]) + "</li><li><span class=\"sc-flow-tag\">No</span> Go to question 2</li></ul></li>" +
    "<li><p class=\"sc-flow-q\"><b>2</b> Is the term essential to my goal?</p><ul><li><span class=\"sc-flow-tag\">No</span> " + out(o[1]) + "</li><li><span class=\"sc-flow-tag\">Yes</span> Go to question 3</li></ul></li>" +
    "<li><p class=\"sc-flow-q\"><b>3</b> Will I use it often in this piece?</p><ul><li><span class=\"sc-flow-tag\">Yes</span> " + out(o[2]) + "</li><li><span class=\"sc-flow-tag\">No</span> " + out(o[3]) + "</li></ul></li></ol>";
}
window.LECTURE = {
  id: "c2/m3/l3-4",
  activities: [
    {
      title: "Activity 1: Jargon decisions",
      meta: "Optional · About 4 minutes · Two steps",
      instructions: "Use this flowchart to decide what to do with a technical term. First, fill in the missing outcomes. Then use the completed flowchart on three terms.",
      steps: [{
        type: "match", heading: "Step 1: Complete the flowchart",
        context: jargonFlow(true),
        selectLabel: "Outcome",
        options: ["Use it", "Use plain language instead", "Define it once, then use it consistently", "Explain the idea without the jargon"],
        retryFeedback: "Not that outcome. Read the question and the Yes or No answer again. Your correct matches are saved.",
        items: [
          { text: "Question 1, Yes: readers already know the term", answer: "Use it", feedback: "If readers already know the term, you can use it." },
          { text: "Question 2, No: the term is not essential to your goal", answer: "Use plain language instead", feedback: "If the term isn’t essential, plain language serves readers better." },
          { text: "Question 3, Yes: you will use the term often", answer: "Define it once, then use it consistently", feedback: "A term you need often is worth defining once and then using consistently." },
          { text: "Question 3, No: you will use the term only rarely", answer: "Explain the idea without the jargon", feedback: "For a term you need only once or twice, explain the idea instead of introducing the label." }
        ]
      }, {
        type: "match", heading: "Step 2: Use the flowchart",
        reveal: "<h3 class='sc-step-heading'>Define once, then use it</h3><div class='sc-ba'><div class='sc-ba-col'><p class='sc-ba-h'>Before: repeating a long phrase</p><ol><li>The International Space Station orbits Earth at about 400 km altitude.</li><li>Scientists on the International Space Station conduct experiments in microgravity.</li><li>Resupply missions keep the International Space Station stocked with food and equipment.</li></ol></div><div class='sc-ba-col sc-ba-after'><p class='sc-ba-h'>After: define once, then use it</p><ol><li>The International Space Station (ISS) orbits Earth at about 400 km altitude.</li><li>Scientists on the ISS conduct experiments in microgravity.</li><li>Resupply missions keep the ISS stocked with food and equipment.</li></ol></div></div>",
        context: "<p>You are writing a popular science article for general adult readers. Match each term to the best way to handle it.</p>" + jargonFlow(false),
        selectLabel: "Best way to handle it",
        options: ["Use it as it is", "Explain it in plain words", "Define it once, then use it consistently"],
        retryFeedback: "Not the best fit. Ask whether your readers already know the term, whether it is essential to your goal, and how often you will use it. Your correct matches are saved.",
        items: [
          { text: "DNA", answer: "Use it as it is", feedback: "The acronym is more familiar to most readers than deoxyribonucleic acid. Shorter can sometimes be clearer." },
          { text: "Pleiotropy", answer: "Explain it in plain words", feedback: "Explain it in plain words the first time: one gene affects multiple traits." },
          { text: "International Space Station, mentioned many times in a long article", answer: "Define it once, then use it consistently", feedback: "Define it once, with its acronym (ISS), then use the acronym consistently." }
        ]
      }],
      completion: "<p>Whether jargon works depends on your audience. Ask whether readers already know it, whether it is essential, and how often you will use it. If you keep it, define it once and use it consistently.</p>"
    },
    {
      title: "Activity 2: When is jargon worth it?",
      meta: "Optional · About 2 minutes · Select all that apply",
      steps: [{
        type: "multi",
        instructions: "Select every statement that describes a good reason to use a technical term. You can check your answers and adjust as often as you like.",
        prompt: "Which are good reasons?",
        retryFeedback: "At least one selection needs another look. Hint: ask whether the term helps the reader or adds an obstacle.",
        correctFeedback: "Use jargon when it helps your reader or your space, and keep new terms few.",
        options: [
          { text: "Your readers are likely to have met the term elsewhere, and you want to help them learn what it means.", correct: true, feedback: "Readers who have likely met the term elsewhere benefit from learning it." },
          { text: "You are writing a long piece about one topic, and a single term or acronym saves space compared with a lengthy phrase you would repeat.", correct: true, feedback: "In a long piece, a term used often can save space." },
          { text: "The term makes the writing sound more expert, even if most readers won’t know it.", feedback: "Jargon adds to the reader’s cognitive load, the mental effort they need to understand something, and more often than not it gets in the way." },
          { text: "You are using many new terms in one short post, and readers can look them up.", feedback: "Even when a term helps, think carefully about how many new terms you want your reader to remember." }
        ]
      }],
      completion: "<p>Use jargon when it helps your reader or your space, and keep new terms few. When in doubt, say it plainly.</p>"
    }
  ]
};
