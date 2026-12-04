/* Course 3 · Module 2 · Lecture 2.5: Engaging Your Audience. Fictional examples. */
window.LECTURE = {
  id: "c3/m2/l2-5",
  activities: [
    {
      title: "Activity 1: Why should they care?",
      meta: "Optional · About 2 minutes · Matching",
      instructions: "A fictional scientist is giving a talk about pollinators and wants to answer the audience’s silent question: <em>Why should I care?</em> Match each audience to the angle most likely to work.",
      steps: [{
        type: "match",
        options: ["It’s in the news", "It affects me", "I’m curious", "Shared interest"],
        placeholder: "Choose an angle…",
        retryFeedback: "Think about why this audience came and what they already care about.",
        items: [
          { text: "A town hall right after local news about bee decline", answer: "It’s in the news", feedback: "Connect to something the audience has just heard about." },
          { text: "A farmers’ market crowd that buys local produce", answer: "It affects me", feedback: "Show how pollinators affect the food on their tables." },
          { text: "A science-festival crowd who came to wander and explore", answer: "I’m curious", feedback: "Start from a puzzle or surprising fact to invite them in." },
          { text: "A community garden club", answer: "Shared interest", feedback: "Build on something they already love and share with you." }
        ]
      }],
      completion: "<p>Find the reason your specific audience cares: it’s in the news, it affects them, it’s curious, or it connects to a shared interest.</p>"
    },
    {
      title: "Activity 2: Read the room",
      meta: "Optional · About 2 minutes · Scenario",
      instructions: "Ten minutes into a talk, a fictional speaker looks up. A few people have their eyes closed, several are on their phones, and one is scowling at the screen.",
      steps: [
        {
          type: "choice", heading: "1. What is the room saying?",
          prompt: "What do these signals most likely mean?",
          shuffle: true,
          retryFeedback: "Compare the cues: eye contact and nodding on one end, phones and closed eyes on the other.",
          options: [
            { text: "She’s losing part of the audience. Some are bored and at least one is confused.", correct: true, feedback: "Eyes closed and phones suggest people are drifting. A scowl can mean confusion." },
            { text: "The audience is deeply engaged.", feedback: "Engaged audiences make eye contact and nod." },
            { text: "Nothing. Audience behavior says nothing about the talk.", feedback: "It’s feedback. Reading the room lets you adjust." }
          ]
        },
        {
          type: "choice", heading: "2. What should she do next?",
          prompt: "Which adjustment is most likely to bring them back?",
          shuffle: true,
          retryFeedback: "Think about moving people from passive listening to active participation.",
          options: [
            { text: "Pause and ask them a question, or invite a quick vote or discussion.", correct: true, feedback: "Interaction turns passive listeners into participants." },
            { text: "Speak louder and keep going exactly as planned.", feedback: "Volume alone doesn’t change what’s happening in the room." },
            { text: "Stop and ask people to put their phones away.", feedback: "Scolding adds tension. Giving them something to do works better." }
          ]
        }
      ],
      completion: "<p>Watch eye contact, posture, and phones. When you’re losing them, invite participation: a question, a vote, or a short discussion.</p>"
    }
  ]
};
