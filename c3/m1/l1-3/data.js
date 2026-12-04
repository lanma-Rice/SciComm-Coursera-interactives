/* Course 3 · Module 1 · Lecture 1.3: Being Interviewed
   Source: Course III Ungraded Assessments doc. Scenarios and people are fictional. */
/* Photos: Envato Elements stock (models, not real scientists). See img/ and LICENSES in repo notes. */
function pic(file, alt) {
  return '<img class="sc-setup-img" src="img/' + file + '" alt="' + alt + '" width="900" height="600" loading="lazy">';
}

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
      instructions: "A fictional scientist is about to join a recorded video interview from home. The four pictures show people on video calls. Judge the light and what is behind each person. The people are stock-photo models.",
      steps: [
        {
          type: "choice", heading: "1. Which setup would you want on camera?",
          prompt: "Choose the setup that will look best to the journalist’s viewers.",
          shuffle: true,
          retryFeedback: "Look at two things in each picture: where the light comes from, and what is behind the person.",
          options: [
            { html: pic("setup-window.jpg", "A woman stands in profile in front of a curtained window, holding up a phone. She is a dark silhouette against the bright window, and her face cannot be seen."), feedback: "A bright window behind you leaves your face in shadow, and viewers can’t see you clearly. Move so the window is in front of you or to the side." },
            { html: pic("setup-good.jpg", "A woman in a brown blazer waves at her laptop in front of tidy white bookshelves. Her face is evenly lit."), correct: true, feedback: "Light in front lights the face fully, the background is simple, and the clothing is professional." },
            { html: pic("setup-busy.jpg", "A bearded man in a backward cap sits on a sofa with a laptop. Behind him is a wall covered with papers, formulas, a lightbulb drawing and a note that says Get it done."), feedback: "A busy wall pulls attention away from you. Keep the background fairly simple, like a plain wall or a tidy bookshelf, and make sure nothing behind you is something you wouldn’t want other people to see." },
            { html: pic("setup-dim.jpg", "A smiling woman in a white shirt gestures toward her laptop in a completely dark room. Only the glow of the screen lights her face and hands, and the rest of the room is black."), feedback: "Only the screen lights her, so the picture is dark and uneven. A lamp or, better, a ring light in front of you lights your face fully." }
          ],
          reveal: "<h3 class='sc-step-heading'>Light in front of you</h3><figure class='sc-fig'><img class='sc-setup-img' src='img/ringlight.jpg' alt='A smiling man in a yellow sweater sits in front of a ring light with a phone mounted in its center, in a tidy living room.' width='1000' height='562'><figcaption>A lamp or, better, a ring light placed in front of you lights your face fully.</figcaption></figure>"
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
