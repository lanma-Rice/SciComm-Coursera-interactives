/* Course 3 · Module 3 · Lecture 3.1: Graphs and Figures
   Source: Course III Ungraded Assessments doc. Fictional data and examples.
   Charts are drawn in SVG, with alt text and a data table as the text equivalent. */

var INK = "#1c2b36";

function thumb(kind) {
  var open = '<svg viewBox="0 0 120 80" role="img" aria-label="';
  var axes = '<path d="M14 8V66H110" fill="none" stroke="' + INK + '" stroke-width="2"/>';
  if (kind === "bar") {
    return open + 'Bar chart with four bars of different heights">' + axes +
      '<rect x="24" y="36" width="14" height="30" fill="#196787"/><rect x="45" y="20" width="14" height="46" fill="#196787"/>' +
      '<rect x="66" y="42" width="14" height="24" fill="#196787"/><rect x="87" y="28" width="14" height="38" fill="#196787"/></svg>';
  }
  if (kind === "line") {
    return open + 'Line plot with a line that slopes down from left to right">' + axes +
      '<polyline points="20,16 42,28 64,42 86,54 106,60" fill="none" stroke="#196787" stroke-width="3"/>' +
      '<circle cx="20" cy="16" r="3.5" fill="#196787"/><circle cx="42" cy="28" r="3.5" fill="#196787"/><circle cx="64" cy="42" r="3.5" fill="#196787"/>' +
      '<circle cx="86" cy="54" r="3.5" fill="#196787"/><circle cx="106" cy="60" r="3.5" fill="#196787"/></svg>';
  }
  return open + 'Pie chart divided into three wedges">' +
    '<circle cx="60" cy="40" r="30" fill="#86bbdb"/><path d="M60 40 L60 10 A30 30 0 0 1 90 40 Z" fill="#196787"/>' +
    '<path d="M60 40 L90 40 A30 30 0 0 1 50 68 Z" fill="#f2c14e"/></svg>';
}
function opt(kind, label) {
  return '<span class="sc-chartopt">' + thumb(kind) + '<span>' + label + '</span></span>';
}

/* Mock line graph: top-floor temperature, green roof vs. standard roof */
var HOURS = [8, 10, 12, 14, 16, 18];
var STD = [24, 26, 29, 31, 30, 27];
var GRN = [23, 24, 26, 27, 26, 24];
function gx(h) { return 64 + (h - 8) * 49; }
function gy(t) { return 292 - (t - 22) * 24; }
function pts(arr) { return arr.map(function (t, i) { return gx(HOURS[i]) + "," + gy(t); }).join(" "); }

function graphBefore() {
  var s = '<svg viewBox="0 0 640 380" role="img" aria-label="A line graph titled Figure 2 with a red line and a green line. It is covered in heavy gridlines, the axis text is tiny, and the legend sits in the bottom corner, far from the lines.">';
  s += '<rect width="640" height="380" fill="#fff"/>';
  s += '<text x="320" y="22" font-size="14" text-anchor="middle" fill="' + INK + '">Figure 2</text>';
  var t, h;
  for (t = 22; t <= 32; t++) s += '<line x1="64" x2="554" y1="' + gy(t) + '" y2="' + gy(t) + '" stroke="#555" stroke-width="1.3"/>';
  for (h = 8; h <= 18; h++) s += '<line x1="' + gx(h) + '" x2="' + gx(h) + '" y1="' + gy(32) + '" y2="' + gy(22) + '" stroke="#555" stroke-width="1.3"/>';
  s += '<polyline points="' + pts(STD) + '" fill="none" stroke="#d62728" stroke-width="2.5"/>';
  s += '<polyline points="' + pts(GRN) + '" fill="none" stroke="#2ca02c" stroke-width="2.5"/>';
  for (t = 22; t <= 32; t += 2) s += '<text x="58" y="' + (gy(t) + 3) + '" font-size="7" text-anchor="end" fill="' + INK + '">' + t + '</text>';
  for (h = 8; h <= 18; h += 2) s += '<text x="' + gx(h) + '" y="' + (gy(22) + 12) + '" font-size="7" text-anchor="middle" fill="' + INK + '">' + h + ':00</text>';
  s += '<text x="20" y="170" font-size="7" fill="' + INK + '" transform="rotate(-90 20 170)" text-anchor="middle">Temp (°C)</text>';
  s += '<line x1="440" x2="462" y1="356" y2="356" stroke="#d62728" stroke-width="2.5"/><text x="466" y="359" font-size="7" fill="' + INK + '">SR</text>';
  s += '<line x1="500" x2="522" y1="356" y2="356" stroke="#2ca02c" stroke-width="2.5"/><text x="526" y="359" font-size="7" fill="' + INK + '">GR</text>';
  return s + '</svg>';
}
function graphAfter() {
  var s = '<svg viewBox="0 0 640 380" role="img" aria-label="A clean line graph with one title sentence. An orange line labeled Standard roof peaks at 31 degrees at 2 p.m. A blue line labeled Green roof peaks at 27 degrees, about 4 degrees cooler. There are no gridlines and the text is large.">';
  s += '<rect width="640" height="380" fill="#fff"/>';
  s += '<text x="320" y="28" font-size="19" font-weight="700" text-anchor="middle" fill="' + INK + '">Green roofs kept the top floor about 4 °C cooler</text>';
  s += '<path d="M64 80V292H554" fill="none" stroke="' + INK + '" stroke-width="2"/>';
  s += '<polyline points="' + pts(STD) + '" fill="none" stroke="#D55E00" stroke-width="3.5"/>';
  s += '<polyline points="' + pts(GRN) + '" fill="none" stroke="#0072B2" stroke-width="3.5"/>';
  HOURS.forEach(function (h, i) {
    s += '<circle cx="' + gx(h) + '" cy="' + gy(STD[i]) + '" r="5.5" fill="#D55E00"/>';
    s += '<rect x="' + (gx(h) - 5) + '" y="' + (gy(GRN[i]) - 5) + '" width="10" height="10" fill="#0072B2"/>';
  });
  s += '<text x="' + (gx(14) - 30) + '" y="' + (gy(31) - 14) + '" font-size="17" font-weight="700" fill="#A04400" text-anchor="middle">Standard roof</text>';
  s += '<text x="' + gx(15) + '" y="' + (gy(26) + 46) + '" font-size="17" font-weight="700" fill="#005a8c" text-anchor="middle">Green roof</text>';
  [22, 26, 30].forEach(function (t) { s += '<text x="56" y="' + (gy(t) + 6) + '" font-size="16" text-anchor="end" fill="' + INK + '">' + t + '</text>'; });
  [8, 12, 16].forEach(function (h) { s += '<text x="' + gx(h) + '" y="' + (gy(22) + 24) + '" font-size="16" text-anchor="middle" fill="' + INK + '">' + h + ':00</text>'; });
  s += '<text x="20" y="190" font-size="16" fill="' + INK + '" transform="rotate(-90 20 190)" text-anchor="middle">Top-floor temperature (°C)</text>';
  return s + '</svg>';
}
function dataTable() {
  var rows = HOURS.map(function (h, i) { return "<tr><td>" + h + ":00</td><td>" + STD[i] + "</td><td>" + GRN[i] + "</td></tr>"; }).join("");
  return "<details><summary>Text version of the graph: data table</summary><table><thead><tr><th scope='col'>Time</th><th scope='col'>Standard roof (°C)</th><th scope='col'>Green roof (°C)</th></tr></thead><tbody>" + rows + "</tbody></table></details>";
}

window.LECTURE = {
  id: "c3/m3/l3-1",
  activities: [
    {
      title: "Activity 1: Pick the chart",
      meta: "Optional · About 2 minutes · Scenario, 2 steps",
      instructions: "Two fictional organizations each have a message to get across. Pick the chart that shows it most clearly.",
      steps: [
        {
          type: "choice",
          heading: "1. A difference between two things",
          prompt: "A school wants to show that two bus routes have different average ride times: Route 12 takes 18 minutes and Route 40 takes 31 minutes. Which chart fits?",
          shuffle: true,
          retryFeedback: "Ask what the message is: a difference between groups, or how one thing changes as another changes?",
          options: [
            { html: opt("bar", "Bar chart"), text: "Bar chart", correct: true, feedback: "Bars make a difference between groups easy to see at a glance." },
            { html: opt("line", "Line plot"), text: "Line plot", feedback: "A line plot shows how one thing changes as another changes. Two routes are two separate groups, not a trend." },
            { html: opt("pie", "Pie chart"), text: "Pie chart", feedback: "A pie chart shows parts of a whole. Ride times are not parts of a whole." }
          ]
        },
        {
          type: "choice",
          heading: "2. How one thing affects another",
          prompt: "A clinic wants to show how patient wait time changes as more nurses are on duty: 2 nurses, 45 minutes; 4 nurses, 28 minutes; 6 nurses, 17 minutes; 8 nurses, 12 minutes. Which chart fits?",
          shuffle: true,
          retryFeedback: "Here one thing is changing as the other changes. Which chart shows that relationship?",
          options: [
            { html: opt("line", "Line plot"), text: "Line plot", correct: true, feedback: "A line plot shows how wait time responds as staffing rises." },
            { html: opt("bar", "Bar chart"), text: "Bar chart", feedback: "Bars compare separate groups. They hide the connected trend as staffing rises." },
            { html: opt("pie", "Pie chart"), text: "Pie chart", feedback: "A pie chart shows parts of a whole, not how one measure affects another." }
          ]
        }
      ],
      completion: "<p>Pick the chart from the message. Bars or box plots show differences between groups, and line plots show how one thing affects another.</p>"
    },
    {
      title: "Activity 2: Clean up the graph",
      meta: "Optional · About 3 minutes · Visual critique, 2 steps",
      instructions: "A fictional building team made this graph of top-floor temperatures on a hot day, for a green roof and a standard roof. They want to show it to a public audience.",
      steps: [
        {
          type: "multi",
          heading: "1. Fix the graph",
          figure: "<figure class='sc-chartfig'>" + graphBefore() + "<figcaption>The draft: red and green lines, heavy gridlines, tiny text, a legend in the corner (SR is standard roof, GR is green roof) and the title “Figure 2”.</figcaption>" + dataTable() + "</figure>",
          prompt: "Select every change that would make it easier for a general audience.",
          retryFeedback: "Review the notes, adjust your selections and check again.",
          correctFeedback: "Fewer marks, direct labels, colors and symbols anyone can tell apart, and text big enough to read.",
          options: [
            { text: "Remove the heavy gridlines.", correct: true, feedback: "Gridlines everywhere compete with the data. Reduce clutter." },
            { text: "Label the lines directly instead of using a legend in the corner.", correct: true, feedback: "Direct labels save the viewer a trip back and forth." },
            { text: "Replace red and green with colors that are easy to tell apart, and add symbols.", correct: true, feedback: "Red and green look alike to many viewers. Color plus symbol also prints well in grayscale." },
            { text: "Make the axis text larger.", correct: true, feedback: "Large text can be read from the back of the room." },
            { text: "Add a regression equation above the lines.", feedback: "An equation is more detail than this audience needs. Leave it out, or put it on a backup slide." }
          ]
        },
        {
          type: "choice",
          heading: "2. Choose the title",
          prompt: "The title “Figure 2” tells viewers nothing. Which title is best?",
          shuffle: true,
          retryFeedback: "Which title tells viewers what to see before they look at the lines?",
          options: [
            { text: "Green roofs kept the top floor about 4 °C cooler in the afternoon.", correct: true, feedback: "A sentence that states the takeaway lets viewers see the point right away." },
            { text: "Top-floor temperature (°C) by roof type and time of day", feedback: "This describes the axes. It is a topic label, not a message." },
            { text: "GR vs. SR T(°C), 8:00–18:00, n = 12 days", feedback: "Abbreviations and sample sizes are for specialists. A general audience needs plain language." }
          ],
          reveal: "<h3 class='sc-step-heading'>The cleaned-up graph</h3><figure class='sc-chartfig'>" + graphAfter() + "<figcaption>One graph, one message: the title is the takeaway, the lines are labeled directly, and the colors differ in symbol as well as hue.</figcaption>" + dataTable() + "</figure>"
        }
      ],
      completion: "<p>One graph, one main message. Cut clutter, use colors and symbols anyone can tell apart, label directly, use big text, and make the title the takeaway.</p>"
    }
  ]
};
