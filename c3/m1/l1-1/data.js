/* Course 3 · Module 1 · Lecture 1.1: The Elevator Pitch
   Source: Course III Ungraded Assessments doc. Scenarios and people are fictional. */
window.LECTURE = {
  id: "c3/m1/l1-1",
  activities: [
    {
      title: "Activity 1: Name the ingredient",
      meta: "Optional · About 2 minutes · Labeling",
      instructions: "Dr. Mei Tanaka is a fictional soil scientist. She is giving her pitch to a county official she meets in an elevator. A good pitch has four ingredients: the <strong>main message</strong>, <strong>why it matters</strong> to the listener, <strong>why it’s timely</strong>, and <strong>her connection</strong> to the work. Label what each sentence does. One sentence doesn’t belong in an elevator pitch at all.",
      steps: [{
        type: "label",
        labels: ["Main message", "Why it matters", "Why it’s timely", "My connection", "Leave it out"],
        retryFeedback: "Ask what job this sentence does for the listener. Is it the one point, a reason to care, a reason to care now, or who she is?",
        items: [
          { text: "“Adding a certain kind of compost helps soil hold water through dry weeks.”", answer: "Main message", feedback: "This is the single point she wants the listener to remember, in one plain sentence." },
          { text: "“That means farmers could keep their yields up and spend less on irrigation.”", answer: "Why it matters", feedback: "It tells the listener what is in it for farmers, a problem the official cares about, not why the research excites her." },
          { text: "“With the county planning drought restrictions next month, the timing couldn’t be better.”", answer: "Why it’s timely", feedback: "It ties the work to something the listener already knows is happening right now." },
          { text: "“I’ve spent six years testing compost mixes on working farms in this valley.”", answer: "My connection", feedback: "This says why she is the right person to talk about it, and it is short." },
          { text: "“We used a randomized block design with 48 plots and a mixed-effects model to analyze soil moisture.”", answer: "Leave it out", feedback: "There’s no time for methods in an elevator ride. Save the detail for the follow-up conversation if the listener asks." }
        ],
        reveal: "<h3 class='sc-step-heading'>The four ingredients</h3><ul class='sc-c3cards'><li class='sc-c3card sc-c3card--pink'><strong>1. Main message</strong><p>One sentence about your work or idea.</p></li><li class='sc-c3card'><strong>2. Why it matters</strong><p>What problem do you solve, or what is the value, for the person you are speaking to?</p></li><li class='sc-c3card sc-c3card--yellow'><strong>3. Why now?</strong><p>Why is it timely or relevant today?</p></li><li class='sc-c3card sc-c3card--green'><strong>4. Your connection</strong><p>Your experience and background, and why you are the right person.</p></li></ul>"
      }],
      completion: "<p>An elevator pitch has one main message, shows why it matters to the listener, ties it to something timely, and says how you’re connected to it. Everything else waits for the next conversation.</p>"
    },
    {
      title: "Activity 2: Matters to them, not to me",
      meta: "Optional · About 2 minutes · Scenario",
      instructions: "Dr. Priya Raman is a fictional urban ecologist. At a conference dinner she ends up next to the manager of her city’s water utility. The manager says, “Rough summer, huh?” This is her chance. Everything here is made up for practice.",
      steps: [
        {
          type: "choice", heading: "1. Say why it matters",
          prompt: "Which line tells the manager why her research matters <em>to the manager</em>?",
          shuffle: true,
          retryFeedback: "Whose problem is each line about? Look for the one that speaks to what the manager worries about.",
          options: [
            { text: "“I’m really excited, because it’s the most thorough field trial of its kind.”", feedback: "That’s why it matters to her. The manager needs to hear why it matters to the utility." },
            { text: "“It could cut the utility’s peak water demand without asking residents to change anything.”", correct: true, feedback: "It speaks to a problem the manager has and gives a reason to keep listening. Why it matters has to be about the listener." },
            { text: "“We measured soil moisture at fifteen sites using three kinds of sensors.”", feedback: "That’s a method detail. It doesn’t tell the manager why to care." }
          ]
        },
        {
          type: "choice", heading: "2. Keep it to one message",
          prompt: "The manager says, “Tell me more.” Which short pitch should she give?",
          shuffle: true,
          retryFeedback: "An elevator pitch gets one message across. Which option is the one clear point?",
          options: [
            { text: "“Mulching street trees keeps their soil moist, so the city needs less water to keep them alive. I’ve studied this on city streets for five years.”", correct: true, feedback: "One message, a reason it matters to the city, and her connection, all in a few sentences." },
            { text: "“We found three things: the mulch helps, the sensors work, and the trees grow. There are also two other findings I’d love to tell you about.”", feedback: "Too many messages. The listener won’t remember any of them." },
            { text: "“It started when a student asked a question in my class, and that led to a grant, and then to a pilot project…”", feedback: "A backstory uses up the time before the point arrives. Lead with the point." }
          ]
        }
      ],
      completion: "<p>Say why it matters to the person you’re talking to, not to you, and stick to one message. If they want more, they’ll ask.</p>"
    }
  ]
};
