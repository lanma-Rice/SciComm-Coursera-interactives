/* Course 3 · Module 4 · Lecture 4.2: Short Science Videos
   Source: Course III Ungraded Assessments doc. Fictional examples. */
window.LECTURE = {
  id: "c3/m4/l4-2",
  activities: [
    {
      title: "Activity 1: Set up the shot",
      meta: "Optional · About 2 minutes · Select all that apply",
      instructions: "A fictional researcher is planning a vertical clip about bees, to be watched on a phone.",
      steps: [{
        type: "multi",
        prompt: "Select every choice that helps.",
        retryFeedback: "Review the notes, adjust your selections and check again.",
        correctFeedback: "Shoot vertical, light the face, set the camera a bit away and above eye level, and add captions.",
        options: [
          { text: "Hold the phone upright, in 9:16.", correct: true, feedback: "Short videos are watched on phones, so shoot vertical." },
          { text: "Put the light in front of her face.", correct: true, feedback: "Light the subject from the front so the face is clear." },
          { text: "Place the camera a bit above eye level and a bit farther than arm’s length.", correct: true, feedback: "Holding the camera at arm’s length can exaggerate facial features. A bit more distance, and a slightly higher camera, looks more natural." },
          { text: "Add captions.", correct: true, feedback: "Many people watch with the sound off, and captions make the video accessible." },
          { text: "Sit with a bright window behind her.", feedback: "A bright window behind the subject leaves the face dark." },
          { text: "Rely on the phone’s built-in microphone in a loud hall.", feedback: "In a noisy place, use a separate microphone close to the speaker." }
        ]
      }],
      completion: "<p>A good short video starts with a good setup: vertical, front light, a flattering camera position, clear sound, and captions.</p>"
    },
    {
      title: "Activity 2: Cut for speed",
      meta: "Optional · About 2 minutes · Click and cut",
      instructions: "Editing tightly keeps momentum. Here is a fictional 20-second raw transcript. Select the parts you would cut, and keep the hook and the closing message.",
      steps: [{
        type: "highlight",
        hint: "Look for filler words, dead air, and a tangent, but keep the words that carry the message.",
        segments: [
          { text: "[pause]", correct: true, after: " ", feedback: "Cut the dead air at the start so the video opens right away." },
          { text: "Um,", correct: true, after: " ", feedback: "Filler word. Cut it." },
          { text: "a honeybee visits about 2,000 flowers in a day.", lead: "Keep this one.", after: " ", feedback: "This is the hook. It stays." },
          { text: "Uh,", correct: true, after: " ", feedback: "Filler word. Cut it." },
          { text: "she carries pollen on her legs, and that pollen feeds the whole hive.", lead: "Keep this one.", after: " ", feedback: "This is the message. It stays." },
          { text: "[long pause]", correct: true, after: " ", feedback: "Remove the silence to keep momentum." },
          { text: "Oh, that reminds me, my neighbor keeps a hive, and last summer his cat got stuck in the fence, which was a whole thing.", correct: true, after: " ", feedback: "A tangent. It pulls viewers away from the message. Cut it." },
          { text: "Anyway,", correct: true, after: " ", feedback: "A filler transition. With the tangent gone, you don’t need it." },
          { text: "next time you see a bee, remember she’s working hard.", lead: "Keep this one.", feedback: "This is the closing message. It stays." }
        ],
        reveal: "<h3 class='sc-step-heading'>Tight and engaging</h3><blockquote>“A honeybee visits about 2,000 flowers in a day. She carries pollen on her legs, and that pollen feeds the whole hive. Next time you see a bee, remember she’s working hard.”</blockquote><p>Removing pauses, filler and the tangent keeps the momentum, and the hook and the closing message are untouched.</p><figure class='sc-fig'><img class='sc-img' src='img/raw-vs-edited.webp' alt='Top row, Raw footage: a speaker in a brown jacket in several clips, with the clips marked Pause, um and um between them, each marked for a cut with scissors. Bottom row, Edited, tight and engaging: the same four speaker clips run back to back with no pauses or fillers.' width='1600' height='668' style='max-width:1000px'><figcaption>Cut the pause and the ums, and what is left is tight and engaging.</figcaption></figure>"
      }],
      completion: "<p>Edit tightly. Cut the pauses, filler words and tangents, and keep what delivers the message.</p>"
    }
  ]
};
