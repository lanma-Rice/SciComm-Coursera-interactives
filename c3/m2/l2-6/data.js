/* Course 3 · Module 2 · Lecture 2.6: Presentation Essentials: Visual Aids
   Source: Course III Ungraded Assessments doc. Fictional examples.
   Mock slides are built in HTML with a text description, so nothing relies on color. */

var BAD_SLIDE = '<figure class="sc-fig"><div class="sc-slide sc-slide--bad" aria-hidden="true">' +
  '<div class="sc-slide-title sc-slide-title--bad" data-text="Pollinators in Our Region"></div>' +
  '<ul><li>Bees pollinate crops, wildflowers, and garden plants</li><li>Moths and butterflies visit flowers at night and by day</li><li>Bats pollinate some desert plants</li><li>Many pollinators are declining because of habitat loss</li><li>Pesticides can harm pollinators directly and indirectly</li><li>Native plantings support many different kinds of pollinators</li></ul>' +
  '<div class="sc-slide-imgs"><span class="sc-slide-img">small photo</span><span class="sc-slide-img">small photo</span><span class="sc-slide-img">small photo</span></div>' +
  '<div class="sc-slide-cap">Figure 1. Three of the many pollinators found in the region, shown here at about one-quarter of their real size, with the plants they most often visit.</div></div>' +
  '<figcaption>A mock slide, not a real one.</figcaption>' +
  '<p><strong>Description of the slide:</strong> the title, “Pollinators in Our Region,” is red text on a green background. Below it are six long bullet points in small type, three small photos in a row, and a long caption under the photos.</p></figure>';
var GOOD_SLIDE = '<figure class="sc-fig"><div class="sc-slide sc-slide--good" aria-hidden="true">' +
  '<div class="sc-slide-title">Native flowers feed city bees</div>' +
  '<div class="sc-slide-imgs"><span class="sc-slide-img sc-slide-img--big">one large photo of a bee on a flower</span></div>' +
  '<div class="sc-slide-cap">A bee visits a native aster. Photo credit: a fictional photographer.</div></div>' +
  '<figcaption>The clean version.</figcaption>' +
  '<p><strong>Description of the revision:</strong> dark text on a light background. A short title states the message, one large photo fills most of the slide, and the caption is short and credits the photographer.</p></figure>';

window.LECTURE = {
  id: "c3/m2/l2-6",
  activities: [
    {
      title: "Activity 1: Slides or no slides?",
      meta: "Optional · About 2 minutes · Sorting",
      instructions: "Not every talk needs slides. Sort each fictional situation by whether slides would likely help.",
      steps: [{
        type: "sort",
        poolLabel: "Situations",
        categories: [{ id: "help", label: "Slides likely help" }, { id: "skip", label: "Skip the slides" }],
        retryFeedback: "Ask whether a visual would make the idea easier to understand, and whether slides would get in the way of the conversation.",
        cards: [
          { category: "help", text: "A conference talk that explains a protein’s 3D structure.", feedback: "A 3D shape is hard to describe in words. A visual makes it clear." },
          { category: "help", text: "A research talk to colleagues, with graphs of the results.", feedback: "Colleagues expect the data, and graphs show it better than words." },
          { category: "skip", text: "A relaxed chat at a science cafe.", feedback: "A close, conversational setting works better without a screen between you and the audience." },
          { category: "skip", text: "A panel discussion with four speakers.", feedback: "The back-and-forth is the point. Slides would pull attention away from it." },
          { category: "skip", text: "A visit to a kindergarten class.", feedback: "Young children respond to props and hands-on activity better than slides." },
          { category: "skip", text: "A fireside chat with an interviewer asking the questions.", feedback: "Your conversation carries it. Slides would interrupt the flow." }
        ]
      }],
      completion: "<p>Ask whether you need slides. Use them when a visual makes an idea clearer, and skip them when the conversation or the room works better without.</p>"
    },
    {
      title: "Activity 2: Fix the slide",
      meta: "Optional · About 3 minutes · Visual critique, 2 steps",
      instructions: "A fictional presenter made this slide for a public talk. The audience is reading instead of listening.",
      steps: [
        {
          type: "multi",
          heading: "1. Find the problems",
          figure: BAD_SLIDE,
          prompt: "Select every problem with this slide.",
          retryFeedback: "Review the notes, adjust your selections and check again.",
          correctFeedback: "Too much text, tiny images, a hard-to-read color pair, and a caption that is too long.",
          options: [
            { text: "Too many bullet points in small type.", correct: true, feedback: "A slide should support you, not replace you. Use little text." },
            { text: "Three small images instead of one large one.", correct: true, feedback: "One large image is easier to see than three small ones." },
            { text: "Red text on a green background.", correct: true, feedback: "Red and green are hard to tell apart for many viewers, and the contrast is poor." },
            { text: "A long caption under the photos.", correct: true, feedback: "A long caption is more reading. Keep it short, such as the photo credit." },
            { text: "The slide has a title.", feedback: "A title is fine. It tells viewers the message." }
          ]
        },
        {
          type: "choice",
          heading: "2. Choose the redesign",
          prompt: "Which redesign fits the rules?",
          shuffle: true,
          retryFeedback: "Think about one message per slide, little text, one large image, and readable contrast.",
          options: [
            { text: "A short title that states one message, one large photo, a short caption with the photo credit, and dark text on a light background.", correct: true, feedback: "One message, one large image, readable contrast, and room to breathe." },
            { text: "Keep the six bullets but shrink the font so they all fit, and make the photos bigger.", feedback: "Smaller text is harder to read from the back row." },
            { text: "Split the bullets into two columns and keep the red-on-green title.", feedback: "That is still too much text, and the color pair is still hard to read." }
          ],
          reveal: "<h3 class='sc-step-heading'>The clean slide</h3>" + GOOD_SLIDE
        }
      ],
      completion: "<p>Support, don’t replace: cut the text, use one large image, keep captions short, and choose colors that are easy to read.</p>"
    }
  ]
};
