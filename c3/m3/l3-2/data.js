/* Course 3 · Module 3 · Lecture 3.2: Infographics
   Source: Course III Ungraded Assessments doc. Fictional data and examples.
   The wireframe is built from HTML boxes, with a text description. */

var chips = ["#222", "#555", "#777", "#999", "#bbb", "#ddd", "#f2f2f2"].map(function (c) {
  return '<span class="sc-wire-chip" style="background:' + c + '"></span>';
}).join("");

var WIRE_DESC = "<p><strong>Description of the draft:</strong> a title bar, “Solar for Schools,” sits above three panels. Each panel holds a long paragraph. The draft uses seven different colors, shown as seven swatches. There are no arrows between panels. The key statistic, “12,400 kWh saved,” is in small type in the bottom corner.</p>";

function wireDraft() {
  var panel = function (n) { return '<div class="sc-wire-panel"><strong>Panel ' + n + '</strong><span class="sc-wire-lines"></span></div>'; };
  return '<figure class="sc-fig"><div class="sc-wire" aria-hidden="true">' +
    '<div class="sc-wire-title">Solar for Schools</div>' +
    '<div class="sc-wire-row">' + panel(1) + panel(2) + panel(3) + '</div>' +
    '<div class="sc-wire-chips">Colors used: ' + chips + '</div>' +
    '<div class="sc-wire-stat">12,400 kWh saved</div></div>' +
    '<figcaption>A grayscale wireframe of the draft infographic.</figcaption>' + WIRE_DESC + '</figure>';
}
function wireFixed() {
  return '<figure class="sc-fig"><div class="sc-wire" aria-hidden="true">' +
    '<div class="sc-wire-title">Solar for Schools</div>' +
    '<div class="sc-wire-big">12,400 kWh saved</div>' +
    '<div class="sc-wire-row sc-wire-row--arrows"><div class="sc-wire-panel"><strong>1. Panels go up</strong></div><div class="sc-wire-arrow">→</div><div class="sc-wire-panel"><strong>2. Sun makes power</strong></div><div class="sc-wire-arrow">→</div><div class="sc-wire-panel"><strong>3. School saves</strong></div></div>' +
    '<div class="sc-wire-chips">Colors used: ' + chips.split("</span>").slice(0, 3).join("</span>") + '</span></div></div>' +
    '<figcaption>The revised layout.</figcaption>' +
    '<p><strong>Description of the revision:</strong> the key statistic, “12,400 kWh saved,” is large at the top, right under the title. Three short panels follow with arrows between them: Panels go up, Sun makes power, School saves. Only three colors are used.</p></figure>';
}

window.LECTURE = {
  id: "c3/m3/l3-2",
  activities: [
    {
      title: "Activity 1: Show the number",
      meta: "Optional · About 2 minutes · Matching",
      instructions: "A fictional county’s waste program has one headline statistic: <strong>“Households now reuse 40,000 tons of waste a year, up from 12,000 ten years ago, after four collection steps were added.”</strong> Match each goal to the best way to show it.",
      steps: [{
        type: "match",
        options: [
          "A number line or a familiar comparison",
          "A plot over time",
          "A flowchart",
          "A visual metaphor, such as a staircase"
        ],
        placeholder: "Choose a visual approach…",
        retryFeedback: "Ask what the viewer needs: a sense of size, the change, the steps, or the feeling of progress.",
        items: [
          { text: "Viewers can’t picture how big 40,000 tons is. Give them a sense of scale.", answer: "A number line or a familiar comparison", feedback: "A number alone can’t be pictured. Place it on a number line or compare it to something people know." },
          { text: "Viewers should see that reuse has more than tripled in ten years.", answer: "A plot over time", feedback: "The story is growth, so show the change over time." },
          { text: "Viewers want to know how a household’s waste ends up reused.", answer: "A flowchart", feedback: "A sequence of steps is clearer as boxes and arrows than as a paragraph." },
          { text: "Viewers should feel what it took to climb from 12,000 to 40,000 tons.", answer: "A visual metaphor, such as a staircase", feedback: "A staircase makes progress something you can picture, one step at a time." }
        ]
      }],
      completion: "<p>Rethink how to show a number: show its size, show its change, show the steps, or use a visual metaphor.</p>"
    },
    {
      title: "Activity 2: Fix the draft",
      meta: "Optional · About 3 minutes · Select all that apply, with a wireframe",
      instructions: "A fictional school district drafted an infographic about its solar program. This wireframe shows the layout, not the final art.",
      steps: [{
        type: "multi",
        figure: wireDraft(),
        prompt: "Select every change that would improve the draft.",
        retryFeedback: "Review the notes, adjust your selections and check again.",
        correctFeedback: "Fewer colors, a big key statistic, arrows for the path, and less text.",
        options: [
          { text: "Use three or four colors.", correct: true, feedback: "Seven colors are distracting. A small, coordinated palette looks consistent." },
          { text: "Make the key statistic big, where the eye lands first.", correct: true, feedback: "Size signals importance. Put the most important thing where viewers look first." },
          { text: "Add arrows to show the path through the panels.", correct: true, feedback: "Arrows guide the eye from start to finish." },
          { text: "Cut the paragraphs down to short phrases.", correct: true, feedback: "More image than text. Let visuals lead." },
          { text: "Add more data so nothing is left out.", feedback: "More data buries the message. Keep only what the audience needs." },
          { text: "Use technical labels so experts will trust it.", feedback: "The audience is the public. Plain language is easier to trust and to follow." }
        ],
        reveal: "<h3 class='sc-step-heading'>A revised layout</h3>" + wireFixed()
      }],
      completion: "<p>Keep it simple and consistent: few colors, a big key number, arrows to guide the eye, and less text.</p>"
    }
  ]
};
