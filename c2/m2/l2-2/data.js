/* Course 2 · Module 2 · Lecture 2.2: Social Media */
window.LECTURE = {
  id: "c2/m2/l2-2",
  activities: [
    {
      title: "Activity 1: Where does the link go?",
      meta: "Optional · About 3 minutes · Matching",
      instructions: "Your research group has published a new article, and you want to share the link on social media. Each platform handles links differently. Match each platform with the best way to include your link.",
      steps: [{
        type: "match",
        selectLabel: "Best way to include the link",
        options: [
          "Put it in your bio, because links in posts do not work",
          "Post it in the comments, which works best with the algorithm",
          "Include it in the post, knowing it may be less visible without a premium subscription",
          "Include it in the post; links are not penalized and no premium is needed"
        ],
        retryFeedback: "Not the best fit for that platform. Think about how each one treats links, then try another pairing. Your correct matches are saved.",
        items: [
          { text: "Instagram", answer: "Put it in your bio, because links in posts do not work", feedback: "Links in Instagram posts aren’t clickable, so the link belongs in your bio." },
          { text: "Facebook", answer: "Post it in the comments, which works best with the algorithm", feedback: "On Facebook, the link works best in the comments rather than in the post." },
          { text: "X", answer: "Include it in the post, knowing it may be less visible without a premium subscription", feedback: "On X you can put the link in the post, but it may be less visible without a premium subscription." },
          { text: "Bluesky", answer: "Include it in the post; links are not penalized and no premium is needed", feedback: "Bluesky doesn’t penalize links, and no premium is needed." }
        ]
      }],
      completion: "<p>Before you post a link, check how the platform treats it. The same link can work well on one platform and be hidden on another.</p>"
    },
    {
      title: "Activity 2: Platform facts",
      meta: "Optional · About 2 minutes · Select all that apply",
      steps: [{
        type: "multi",
        instructions: "Select every statement that is true. You can check your answers and adjust as often as you like.",
        prompt: "Which statements are true?",
        retryFeedback: "At least one selection needs another look. Hint: check the statements about LinkedIn and TikTok. Review the platform tour and try again.",
        correctFeedback: "You picked all four true statements.",
        options: [
          { text: "Anything you post can be seen by anyone and can stay online indefinitely, so think before you post.", correct: true, feedback: "Think before you post." },
          { text: "Adding captions to Facebook reels can increase engagement, because many people watch with the sound off.", correct: true, feedback: "Captions help the many people who watch without sound." },
          { text: "On Reddit, posts with more up-votes rise higher and become more visible.", correct: true, feedback: "Votes decide what rises on Reddit." },
          { text: "A Reddit AMA is usually scheduled in advance with the moderators of a sub-Reddit.", correct: true, feedback: "AMAs are arranged ahead of time with the moderators." },
          { text: "On LinkedIn, the more hashtags you use, the more visible your post becomes.", feedback: "Too many hashtags can cause the algorithm to reduce a post’s visibility." },
          { text: "TikTok videos are typically horizontal, to fit a TV screen.", feedback: "TikTok videos are typically vertical, so they are easy to record on a phone and upload." }
        ]
      }],
      completion: "<p>Think before you post, and fit your post to the platform: format, captions, hashtags and community norms all differ.</p>"
    }
  ]
};
