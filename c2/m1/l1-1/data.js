/* Course 2 · Module 1 · Lecture 1.1: What Is Science Writing?
   Source: Course II Ungraded Assessments doc. */
window.LECTURE = {
  id: "c2/m1/l1-1",
  activities: [
    {
      title: "Activity 1: Scientific writing or science writing?",
      meta: "Optional · About 1 minute · Sorting",
      instructions: "Both kinds of writing are about science. Sort each example by <strong>who it is written for</strong>: Scientific Writing (for experts) or Science Writing (for non-experts).",
      figure: "<p class='sc-covers-label'>Same topic, two voices</p><div class='sc-voices'><figure><img src='img/scientific-writing.png' alt='First page of a journal article titled CRISPR-Cas9–Mediated Gene Editing Enhances Drought Tolerance in Rice, with an abstract, a bar chart and a reference list' width='684' height='613'><figcaption>Scientific writing: for specialists</figcaption></figure><figure><img src='img/science-writing.png' alt='Magazine article titled A Small Edit. A Big Impact. Helping Rice Thrive in a Drier World, with a large photo of a farmer in a rice field and a short list of key points' width='694' height='613'><figcaption>Science writing: for everyone</figcaption></figure></div>",
      steps: [{
        type: "sort",
        poolLabel: "Examples",
        categories: [{ id: "sci", label: "Scientific Writing (for experts)" }, { id: "pop", label: "Science Writing (for non-experts)" }],
        retryFeedback: "All six examples are about science. Look at who the intended readers are, not the topic.",
        cards: [
          { category: "sci", text: "A research article reporting results to other scientists in the same field", feedback: "Written for experts who share the field’s background and terminology." },
          { category: "sci", text: "A grant proposal reviewed by specialists", feedback: "Grant proposals are written for subject-matter experts, so this is scientific writing." },
          { category: "sci", text: "A technical memo describing lab methods to colleagues", feedback: "Colleagues share the technical background, so the memo doesn’t need to translate it." },
          { category: "pop", text: "A newspaper article explaining a new discovery to general readers", feedback: "It takes specialized knowledge and explains it for people who aren’t experts." },
          { category: "pop", text: "A blog post about a research project, written for curious non-specialists", feedback: "Any writing about science aimed at someone other than another scientist counts, including blogs." },
          { category: "pop", text: "A popular science book about how the brain forms memories", feedback: "Books count too, not only articles." }
        ]
      }],
      completion: "<p>The difference is the audience. Scientific writing is for experts. Science writing makes science understandable and engaging for everyone else.</p>"
    },
    {
      title: "Activity 2: Beyond translation",
      meta: "Optional · About 30 seconds · Dropdowns",
      instructions: "Choose the words that make each statement accurate.",
      steps: [
        {
          type: "fill", heading: "1. Drawing readers in",
          segments: ["To draw readers in, science writing can use ", { label: "Choose the missing words", options: [
            { text: "emotion, such as humor or drama", correct: true, feedback: "Science writing should engage readers. It can be entertaining, amusing, dramatic or even sad, which is not usually the goal when scientists write for each other." },
            { text: "only neutral, emotion-free wording", feedback: "Think about writing for a broad audience. Does it only need to be understandable, or should it also make readers want to keep reading?" }
          ]}, "."],
          reveal: "<h3 class='sc-step-heading'>Ways to bring emotion in</h3><div class='sc-emotions'><img src='img/emotions.png' alt='Four illustrated readers holding books, labeled Entertaining, Amusing, Dramatic and Sad' width='1000' height='366'></div>"
        },
        {
          type: "fill", heading: "2. Building trust",
          segments: ["Science writing can help build trust by showing ", { label: "Choose the missing words", options: [
            { text: "how we know what we know", correct: true, feedback: "Explaining the process behind a finding helps readers see how scientists reached it. That makes science more transparent and builds trust." },
            { text: "only the final conclusions", feedback: "Which choice would help readers see how a conclusion was reached, not just what it is?" }
          ]}, "."],
          reveal: "<h3 class='sc-step-heading'>How we know what we know</h3><ol class='sc-timeline sc-timeline--plain' aria-label='The process of science, in order'><li>Question</li><li>Research</li><li>Evidence</li><li>Conclusion</li></ol><p>Showing this process, not only the conclusion, makes science more transparent.</p>"
        }
      ],
      completion: "<p>Good science writing explains clearly, keeps readers interested, and shows the thinking behind the science.</p>"
    }
  ]
};
