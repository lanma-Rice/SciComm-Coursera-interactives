/* Course 3 · Module 2 · Lecture 2.4: Honing Your Delivery
   Source: Course III Ungraded Assessments doc. Fictional examples. Text only: the stressed word is in capitals. */
window.LECTURE = {
  id: "c3/m2/l2-4",
  activities: [
    {
      title: "Activity 1: Tighten the delivery",
      meta: "Optional · About 3 minutes · Click and replace",
      instructions: "A fictional scientist, Dr. Rosa Vega, is opening a talk on a coral reef survey. Her first minute has three delivery problems. Select each highlighted phrase and choose the replacement that fixes it. Square brackets show what she does, not what she says.",
      steps: [{
        type: "revise",
        retryFeedback: "Ask what each habit does to the audience. Then pick the version that gives them room to listen.",
        segments: [
          "[Rosa walks to the lectern with three pages of notes.]\n",
          { text: "“Um, so, like, uh, today I’m going to talk about our reef survey.", prompt: "1. Replace the opening with:", options: [
            { text: "[Pause. Look at the back row.] Today I’m going to talk about our reef survey.", correct: true, feedback: "A pause replaces the fillers. It gives her a moment to collect her thoughts and starts the talk with only the words she wants." },
            { text: "Uh, so, today I’m going to talk about our reef survey.", feedback: "Still full of fillers. Pausing instead of saying “uh” or “um” is the fix." },
            { text: "Like, today I’m going to talk about, um, our reef survey.", feedback: "The fillers just moved around. Try pausing instead of filling the silence." }
          ]},
          "”\n[Her voice is quiet. The people in the back row lean forward.]\n“Over two summers we surveyed forty reefs and found that ",
          { text: "sixty percent of the coral was bleached and that means the whole region is at risk so we recommend monitoring every site", prompt: "2. Replace the rushed sentence with:", options: [
            { text: "sixty percent of the coral was bleached. [Pause.] That puts the whole region at risk. [Pause.] So we recommend monitoring every site.", correct: true, feedback: "Pauses after the key number and between ideas slow her down, emphasize the point, and give the audience time to think about it." },
            { text: "sixty percent of the coral was bleached and that means the whole region is at risk so we recommend monitoring every site, and we’d like to explain why.", feedback: "Adding more words makes it faster, not slower. Break it up with pauses." },
            { text: "sixty percent of the coral was bleached, which is a lot, and the whole region is at risk, so monitoring every site is what we recommend.", feedback: "It’s still one breathless sentence. Pauses are what slow the pace." }
          ]},
          ".”\n",
          { text: "[She turns to the page and reads the next paragraph word for word.]", prompt: "3. Replace the notes habit with:", options: [
            { text: "[She glances at one line of her notes, then looks up and tells the audience what she found.]", correct: true, feedback: "Notes are a reference to glance at, not a script to read. Looking up keeps her delivery natural and connected to the audience." },
            { text: "[She flips to page two and keeps reading.]", feedback: "Flipping between pages distracts her and the audience, and can be noisy near a sensitive microphone. Minimize notes, and don’t read from them." },
            { text: "[She reads faster to get through the page.]", feedback: "Reading faster makes the pacing problem worse and sounds like a script." }
          ]}
        ],
        reveal: "<h3 class='sc-step-heading'>The improved delivery</h3><ul><li><strong>Pause instead of “um” and “uh.”</strong> Everyone uses fillers. Practice swaps them for silence.</li><li><strong>Pause after key points.</strong> Slowing down emphasizes what matters and lets the audience reflect.</li><li><strong>Glance at notes, don’t read them.</strong> Keep them to one page at most.</li></ul>"
      }],
      completion: "<p>Pause instead of filling the silence, slow down after key points, and treat notes as a glance, not a script.</p>"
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
