/* Course 3 · Module 2 · Lecture 2.5: Engaging Your Audience
   Source: Course III Ungraded Assessments doc. Fictional examples. */
window.LECTURE = {
  id: "c3/m2/l2-5",
  activities: [
    {
      title: "Activity 1: Why should they care?",
      meta: "Optional · About 2 minutes · Matching",
      instructions: "A fictional ecologist will give a talk on a wetland restoration project to three different audiences. Match each audience to the angle most likely to make them care.",
      steps: [{
        type: "match",
        options: ["They have a stake in it", "They share an interest in it", "It’s in the news"],
        placeholder: "Choose an angle…",
        retryFeedback: "Think about what connects each audience to the topic: money or property, a hobby, or something they’re hearing about right now.",
        items: [
          { text: "A county council that decides how to spend flood-control money.", answer: "They have a stake in it", feedback: "The council’s decisions and budget are affected, so open with what’s at stake for them." },
          { text: "A club of amateur birders.", answer: "They share an interest in it", feedback: "Wetlands are where many of the birds they love live. Start from their shared interest." },
          { text: "Readers of a local news site, after a week of flooding headlines.", answer: "It’s in the news", feedback: "The flooding is already in front of them. Connect your talk to what’s in the news." }
        ]
      }],
      completion: "<p>Hook first, then relevance. Find what connects your audience to the topic: a stake, an interest, or the news.</p>"
    },
    {
      title: "Activity 2: Read the room",
      meta: "Optional · About 3 minutes · Scenario, 2 steps",
      instructions: "The same ecologist is twelve minutes into a talk. Her main message: <strong>restored wetlands soak up floodwater.</strong>",
      steps: [
        {
          type: "choice",
          heading: "1. People are checking phones",
          reveal: "<p>Watch the room. Eye contact and nodding mean you have them. Phones, glazed looks, sleepy eyes or frowns mean change something.</p><figure class='sc-fig'><img class='sc-img' src='img/read-the-room.webp' alt='Six audience members, labeled eye contact, nodding, distracted, sleepy or eyes closed, confused or scowling, and on phone.' width='1400' height='588'><figcaption>Audience cues. Eye contact and nodding are good signs. The rest mean adjust.</figcaption></figure>",
          prompt: "Several people are checking their phones. What should she do?",
          shuffle: true,
          retryFeedback: "Think about what brings an audience back, and what doesn’t.",
          options: [
            { text: "Tell a short story about a flooded street, or ask them to do something.", correct: true, feedback: "An anecdote or an activity re-engages people. Watch the room and adjust." },
            { text: "Speed up to finish sooner.", feedback: "Speeding up loses more of the audience. It doesn’t fix why they’re bored." },
            { text: "Keep going exactly as planned.", feedback: "The room is telling you something. Watch and adjust." }
          ]
        },
        {
          type: "choice",
          heading: "2. Use a prop",
          prompt: "She wants to add a prop or demonstration. Which one supports her main message?",
          shuffle: true,
          retryFeedback: "A prop should help prove or explain the message, not just entertain.",
          options: [
            { text: "Pour water into a tray with a sponge and one without, to show how a wetland soaks it up.", correct: true, feedback: "The demo shows her message in action." },
            { text: "Juggle three balls and then give a talk about wetlands.", feedback: "That is a gimmick. It doesn’t connect to the message." },
            { text: "Hand out a prop that is passed around while she keeps talking.", feedback: "A distraction. People will look at the object, not at her." }
          ]
        }
      ],
      completion: "<p>Watch the room and adjust. Questions, stories, and demonstrations keep people engaged, as long as they serve your message.</p>"
    }
  ]
};
