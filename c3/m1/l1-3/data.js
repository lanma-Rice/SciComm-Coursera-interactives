/* Course 3 · Module 1 · Lecture 1.3: Being Interviewed
   Source: Course III Ungraded Assessments doc. Scenarios and people are fictional. */
/* Flat illustrations of four video setups (fictional, drawn for this activity). */
const SETUP = (function () {
  function person(face, shirt, extra) {
    return '<g>' + (extra || '') +
      '<rect x="78" y="106" width="84" height="48" rx="22" fill="' + shirt + '"/>' +
      '<rect x="112" y="92" width="16" height="18" fill="' + face + '"/>' +
      '<circle cx="120" cy="72" r="24" fill="' + face + '"/>' +
      '<path d="M96 70c0-18 10-28 24-28s24 10 24 28c-6-10-14-14-24-14s-18 4-24 14z" fill="#3b2f2a"/></g>';
  }
  function wrap(label, caption, body) {
    return '<span class="sc-setup"><svg viewBox="0 0 240 150" role="img" aria-label="' + label + '" xmlns="http://www.w3.org/2000/svg" focusable="false">' +
      '<rect width="240" height="150" fill="#dfe7ec"/>' + body + '</svg><span class="sc-setup-cap">' + caption + '</span></span>';
  }
  var books = '<rect x="168" y="20" width="60" height="112" fill="#8a6a4a"/><rect x="172" y="26" width="52" height="4" fill="#6d5238"/>' +
    '<rect x="172" y="52" width="52" height="4" fill="#6d5238"/><rect x="172" y="78" width="52" height="4" fill="#6d5238"/>' +
    '<rect x="175" y="32" width="6" height="20" fill="#0a6b82"/><rect x="183" y="36" width="6" height="16" fill="#ffc000"/><rect x="191" y="30" width="6" height="22" fill="#002060"/><rect x="199" y="34" width="6" height="18" fill="#55d8d2"/><rect x="207" y="32" width="6" height="20" fill="#0a6b82"/>' +
    '<rect x="175" y="58" width="6" height="20" fill="#002060"/><rect x="183" y="62" width="6" height="16" fill="#0a6b82"/><rect x="191" y="58" width="6" height="20" fill="#ffc000"/><rect x="199" y="60" width="6" height="18" fill="#002060"/>';
  return {
    window: wrap('Setup A: a person sits in front of a very bright window; their face is dark and in shadow.', 'Setup A',
      '<rect x="40" y="10" width="160" height="96" fill="#fdfdf2" stroke="#ffffff" stroke-width="6"/>' +
      '<line x1="120" y1="10" x2="120" y2="106" stroke="#ffffff" stroke-width="4"/><line x1="40" y1="58" x2="200" y2="58" stroke="#ffffff" stroke-width="4"/>' +
      person('#6b5646', '#3a4750')),
    good: wrap('Setup B: a person with a lit face sits in front of a plain wall and a tidy bookshelf, wearing a blazer, with a ring light in front.', 'Setup B',
      books + '<circle cx="30" cy="124" r="14" fill="none" stroke="#ffc000" stroke-width="5"/><circle cx="30" cy="124" r="6" fill="#fff7d6"/>' +
      person('#d9a982', '#002060')),
    clutter: wrap('Setup C: a person sits in front of a messy shelf with piles of papers, a mug, a pile of clothes and crooked pictures.', 'Setup C',
      '<rect x="150" y="20" width="80" height="120" fill="#9a7b5a"/><rect x="154" y="62" width="72" height="4" fill="#6d5238"/>' +
      '<rect x="156" y="30" width="30" height="28" fill="#e8e1d2" transform="rotate(-8 170 44)"/><rect x="190" y="38" width="28" height="22" fill="#c9d6dd" transform="rotate(6 204 49)"/>' +
      '<rect x="158" y="44" width="22" height="18" fill="#e8c4c4" transform="rotate(14 169 53)"/><rect x="196" y="48" width="12" height="14" rx="2" fill="#f2f2f2"/>' +
      '<ellipse cx="190" cy="108" rx="30" ry="16" fill="#7a9bb8"/><ellipse cx="168" cy="102" rx="18" ry="12" fill="#c9a0b0"/>' +
      '<rect x="20" y="22" width="34" height="26" fill="#f5f5f5" stroke="#8a8a8a" stroke-width="3" transform="rotate(-12 37 35)"/>' +
      '<rect x="60" y="14" width="26" height="30" fill="#f5f5f5" stroke="#8a8a8a" stroke-width="3" transform="rotate(10 73 29)"/>' +
      person('#d9a982', '#6b7b4a')),
    dim: wrap('Setup D: a person sits in a dark room; only a faint blue glow from the screen lights their face.', 'Setup D',
      '<rect width="240" height="150" fill="#1d2430"/>' + person('#7f95a8', '#2c3644') +
      '<ellipse cx="120" cy="150" rx="70" ry="22" fill="#4a90c0" opacity=".25"/>')
  };
})();

window.LECTURE = {
  id: "c3/m1/l1-3",
  activities: [
    {
      title: "Activity 1: Before you say yes",
      meta: "Optional · About 2 minutes · Putting steps in order",
      instructions: "A reporter has emailed a scientist asking for an interview. Put the preparation steps in an order that works. Use Move up and Move down to rearrange the cards, then check your answer.",
      steps: [{
        type: "order",
        items: [
          { text: "Check that the request is legitimate: look up the journalist and the outlet, or ask your public affairs team.", feedback: "Start by making sure the interview is worth doing." },
          { text: "Ask what type of interview it is: written, audio or video, live or recorded, how long, and whether you’ll get questions in advance.", feedback: "The answers shape everything else you prepare." },
          { text: "Look at the outlet’s style and tone, and how it treats its guests.", feedback: "Knowing whether it’s serious or light, and whether it quotes or paraphrases, helps you decide how to answer." },
          { text: "Write your talking points and rank them, with three essential ones.", feedback: "Have more points than you’ll have time for, and be ready to say the most important ones early." },
          { text: "If it’s a video interview, set up your space: a simple background and light in front of you.", feedback: "Check lighting and what’s behind you so nothing distracts from you." }
        ],
        retryFeedback: "Think about what you need to know first and what depends on it.",
        reveal: "<h3 class='sc-step-heading'>Before saying yes, find out</h3><ul class='sc-c3cards'><li class='sc-c3card'><strong>Format?</strong><p>Written, audio or video</p></li><li class='sc-c3card sc-c3card--green'><strong>Live or recorded?</strong></li><li class='sc-c3card sc-c3card--yellow'><strong>How long?</strong></li><li class='sc-c3card sc-c3card--pink'><strong>Questions in advance?</strong></li></ul><p>This is one sensible order. Checking the format before you look up the outlet works too.</p>"
      }],
      completion: "<p>Verify the request, learn the format, study the outlet, and prepare ranked talking points before you say yes to an interview.</p>"
    },
    {
      title: "Activity 2: On the record",
      meta: "Optional · About 2 minutes · Scenario",
      instructions: "A fictional geneticist, Dr. Sam Okoye, is in a recorded radio interview.",
      steps: [
        {
          type: "choice", heading: "1. A question you’d rather not answer",
          prompt: "The host asks Dr. Okoye what he thinks about a colleague’s unpublished results at another university. He hasn’t seen them. What should he say?",
          shuffle: true,
          retryFeedback: "Remember that anything you say to a journalist is on the record. Which answer is honest and stays within what he knows?",
          options: [
            { text: "“I haven’t seen that work, so I don’t feel comfortable commenting on it.”", correct: true, feedback: "It’s fine to say you don’t know or aren’t comfortable answering. A reputable journalist won’t push if you’re clear about your boundaries." },
            { text: "“Off the record, I’ve heard there are problems with it.”", feedback: "Nothing is off the record unless you say so explicitly and the journalist agrees first, and he shouldn’t speculate about work he hasn’t seen." },
            { text: "“I’d guess they’re probably right, given what I know.”", feedback: "Guessing about work you haven’t seen could end up quoted. It’s better to say you don’t know." }
          ]
        },
        {
          type: "choice", heading: "2. The closing question",
          prompt: "At the end the host asks, “Is there anything else I should have asked?” Dr. Okoye never got to his third talking point. What should he do?",
          shuffle: true,
          retryFeedback: "This question is an invitation. What would help the host tell the story the way you’d like it told?",
          options: [
            { text: "“Yes. One more thing worth knowing is…” and then make his third point.", correct: true, feedback: "This is your chance to hit any talking point you missed, or anything else that helps the story." },
            { text: "“No, I think we covered it. Goodbye.”", feedback: "He’d be giving up the chance to add the point he missed." },
            { text: "“Let me start over and explain my whole study again.”", feedback: "Keep it short. Add the one point that matters most." }
          ]
        }
      ],
      completion: "<p>Everything is on the record. It’s fine to say “I don’t know” or “I’m not comfortable answering that,” and the closing question is a good time to add what you missed.</p>"
    },
    {
      title: "Activity 3: Video setup check",
      meta: "Optional · About 2 minutes · Picture choice, then select all that apply",
      instructions: "A fictional scientist is about to join a recorded video interview from home. The pictures below show what the journalist would see through the camera. Each picture shows the same kind of shot, with a different setup.",
      steps: [
        {
          type: "choice", heading: "1. Which setup would you want on camera?",
          prompt: "Choose the setup that will look best to the journalist’s viewers.",
          shuffle: false,
          retryFeedback: "Look at two things in each picture: where the light comes from, and what is behind the person.",
          options: [
            { html: SETUP.window, feedback: "A bright window behind you leaves your face in shadow, and viewers can’t see you clearly. Move so the window is in front of you or to the side." },
            { html: SETUP.good, correct: true, feedback: "Light in front lights the face fully, the background is simple, and the clothing is professional." },
            { html: SETUP.clutter, feedback: "Don’t leave anything behind you that you wouldn’t want other people to see. A tidy wall or bookshelf keeps the focus on you." },
            { html: SETUP.dim, feedback: "A dim room with only the screen lighting your face is hard to see. Add a lamp or, better, a ring light in front of you." }
          ]
        },
        {
          type: "multi", heading: "2. Check the details",
          prompt: "Select every choice that helps the interview.",
          retryFeedback: "Review the notes under each option, adjust your selections and check again.",
          correctFeedback: "Good: front light, a simple background and professional dress help, while a window behind you and a cluttered background hurt.",
          options: [
            { text: "A ring light or lamp placed in front of her", correct: true, feedback: "Light in front lights your face fully." },
            { text: "A bright window directly behind her chair", feedback: "A window behind you leaves you backlit and hard to see." },
            { text: "A plain wall or a tidy bookshelf behind her", correct: true, feedback: "A fairly simple background keeps attention on you." },
            { text: "A shelf behind her with a messy desk and family photos", feedback: "Don’t leave anything behind you that you wouldn’t want others to see." },
            { text: "Professional clothing", correct: true, feedback: "For video, dress professionally." }
          ]
        }
      ],
      completion: "<p>For video: light your face from the front, keep the background simple and tidy, and dress professionally.</p>"
    }
  ]
};
