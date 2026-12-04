/* Course 3 · Module 2 · Lecture 2.4: Honing Your Delivery
   Source: Course III Ungraded Assessments doc. Fictional examples. Text only: the stressed word is in capitals. */
window.LECTURE = {
  id: "c3/m2/l2-4",
  activities: [
    {
      title: "Activity 1: Stress the right word",
      meta: "Optional · About 2 minutes · Matching",
      instructions: "A fictional scientist says: <strong>“We tested the new filter in three rivers, not one.”</strong> Where she puts the stress changes what listeners hear. Three listeners each have a question. Match each to the version with the stress that answers it. The stressed word is in capitals.",
      steps: [{
        type: "match",
        options: [
          "We tested the new filter in THREE rivers, not one.",
          "We tested the NEW filter in three rivers, not one.",
          "We tested the new filter in three RIVERS, not one."
        ],
        placeholder: "Choose the stress…",
        retryFeedback: "Find the word the listener is wondering about. That is the word to stress.",
        items: [
          { text: "A listener wonders: “Wasn’t one river enough to prove it?”", answer: "We tested the new filter in THREE rivers, not one.", feedback: "Stressing “three” answers the doubt about the number of tests." },
          { text: "A listener asks: “Did you test the old filter?”", answer: "We tested the NEW filter in three rivers, not one.", feedback: "Stressing “new” says which filter was tested." },
          { text: "A listener asks: “Was that in lakes, too?”", answer: "We tested the new filter in three RIVERS, not one.", feedback: "Stressing “rivers” says what kind of water was tested." }
        ]
      }],
      completion: "<p>Emphasis changes meaning. Stress the word that carries the point your listener is wondering about.</p>"
    },
    {
      title: "Activity 2: Streamed talk check",
      meta: "Optional · About 2 minutes · Select all that apply",
      instructions: "A fictional scientist is giving a livestreamed talk. The room has two screens, and a remote audience is watching.",
      steps: [{
        type: "multi",
        prompt: "Select the four things that help.",
        retryFeedback: "Review the notes, adjust your selections and check again.",
        correctFeedback: "Use the cursor, listen to how your voice comes through, keep your notes to a page, and face the audience.",
        options: [
          { text: "Point with the cursor.", correct: true, feedback: "A cursor shows up for the remote audience, and you can keep facing the room." },
          { text: "Listen to how your voice comes through the speakers.", correct: true, feedback: "Check your volume and the microphone so you’re heard, in the room and online." },
          { text: "Keep your notes to one page.", correct: true, feedback: "A single page lets you glance down and look back up." },
          { text: "Face the audience.", correct: true, feedback: "Facing the audience keeps you connected and makes you easier to hear." },
          { text: "Use a laser pointer.", feedback: "A laser dot doesn’t show up for the remote audience." },
          { text: "Turn to look at the screen while you talk.", feedback: "Turning to the screen points you away from the audience and the microphone, so you’re harder to hear." }
        ]
      }],
      completion: "<p>For a streamed talk, point with the cursor, check your sound, keep your notes brief, and face your audience.</p>"
    }
  ]
};
