// ============================================================================
// PCIBex Token Allocation Experiment: Conditional Perfection
// Inducements vs. Epistemics
// ============================================================================
// This script implements a psycholinguistic experiment investigating
// conditional perfection inferences across different speech act types.

// Add custom CSS stylesheet
PennController.AddHost("https://raw.githubusercontent.com/");
PennController.ResetPrefix(null); // Use PennController commands without prefix
PennController.DebugOff(); // Turn off debugger for production

// ============================================================================
// HELPER FUNCTIONS
// ============================================================================

// Generate random subject ID (8 lowercase letters)
function getRandomStr() {
  const LENGTH = 8;
  const SOURCE = "abcdefghijklmnopqrstuvwxyz";
  let result = "";
  for (let i = 0; i < LENGTH; i++) {
    result += SOURCE[Math.floor(Math.random() * SOURCE.length)];
  }
  return result;
}

// Generate unique participant ID
const participantID = getRandomStr();

// ============================================================================
// MOBILE DEVICE DETECTION
// ============================================================================
// Block mobile devices to ensure optimal token allocation interface usability
const isMobile = /iPhone|iPad|iPod|Android|webOS|BlackBerry|Windows Phone/i.test(navigator.userAgent);

// ============================================================================
// GLOBAL VARIABLES
// ============================================================================
var hideProgressBar = true;
var headerFontSize = "36px";
var bodyFontSize = "20px";
var proceedFontSize = "24px";

// CSS Styles for various elements
var pageCss = {
  overflow: "auto",
  padding: "2em",
  "box-shadow": "4px 4px 8px #cacfd2",
  border: "1px solid #cacfd2",
  "border-radius": "1em",
  "max-width": "900px",
  margin: "20px auto",
  "background-color": "#ffffff"
};

var textCss = {
  "text-align": "left",
  "line-height": "1.6",
  "font-size": bodyFontSize
};

var buttonCss = {
  "background-color": "#4CAF50",
  color: "white",
  "font-size": "1.25em",
  padding: "12px 30px",
  "border-radius": "5px",
  margin: "20px auto",
  "text-align": "center",
  border: "none",
  display: "block",
  cursor: "pointer"
};

// ============================================================================
// DATA LOGGING HEADER
// ============================================================================
// Define all variables to be logged in the results file
Header(
  newVar("participant_id").global(),
  newVar("item_id").global(),
  newVar("condition").global(),
  newVar("speech_act").global(),
  newVar("qud").global(),
  newVar("conditional").global(),
  newVar("outcome").global(),
  newVar("tokens_A").global(),
  newVar("tokens_B").global(),
  newVar("rt_qud").global(),
  newVar("rt_conditional").global(),
  newVar("rt_outcome").global(),
  newVar("rt_final").global(),
  newVar("trialNum").global()
)
  .log("participant_id", participantID)
  .log("item_id", getVar("item_id"))
  .log("condition", getVar("condition"))
  .log("speech_act", getVar("speech_act"))
  .log("qud", getVar("qud"))
  .log("conditional", getVar("conditional"))
  .log("outcome", getVar("outcome"))
  .log("tokens_A", getVar("tokens_A"))
  .log("tokens_B", getVar("tokens_B"))
  .log("rt_qud", getVar("rt_qud"))
  .log("rt_conditional", getVar("rt_conditional"))
  .log("rt_outcome", getVar("rt_outcome"))
  .log("rt_final", getVar("rt_final"))
  .log("trialNum", getVar("trialNum"));

// ============================================================================
// EXPERIMENT SEQUENCE
// ============================================================================
// Define the order of trials in the experiment
Sequence(
  "deviceCheck",      // Check if device is compatible
  "intro",            // Welcome screen
  "consent",          // Consent form
  "inst-1",           // Instructions part 1
  "inst-2",           // Instructions part 2 (token explanation)
  "inst-3",           // Instructions part 3 (example)
  "practice",         // Practice trial
  "inst-ready",       // Ready to begin
  randomize("trial"), // Randomized experimental trials + attention checks
  "send_results",     // Send data to server
  "final"             // Thank you screen
);

// ============================================================================
// DEVICE CHECK
// ============================================================================
// Block mobile users with a warning message
newTrial("deviceCheck",
  newText("device-warning",
    isMobile ?
    "<div style='color: red; font-size: 24px; text-align: center; padding: 50px;'>" +
    "<b>⚠ Mobile Device Detected</b><br><br>" +
    "This experiment requires a desktop or laptop computer.<br>" +
    "Please access this study from a computer with a mouse/trackpad and keyboard.<br><br>" +
    "Thank you for your understanding!" +
    "</div>"
    : ""
  ).print(),

  // If mobile, stop here
  (isMobile ? newButton("wait").wait() : null)
).setOption("hideProgressBar", true);

// ============================================================================
// INTRODUCTION
// ============================================================================
newTrial("intro",
  newText("welcome-body",
    "<center><b>Welcome to our study!</b></center>" +
    "<p>Thank you for your interest in participating in this experiment.</p>" +
    "<p>In this study, you will read short conversations between people and answer questions " +
    "about what you think will happen in different situations.</p>" +
    "<p>This experiment requires your <b>full attention</b>. " +
    "Most people complete this study in approximately <b>10-15 minutes</b>.</p>" +
    "<p>Before proceeding, please ensure:</p>" +
    "<ul>" +
    "<li>You are using a <b>desktop or laptop computer</b> (not a phone or tablet)</li>" +
    "<li>You are using <b>Google Chrome, Firefox, or Safari</b></li>" +
    "<li>You have a <b>working mouse/trackpad and keyboard</b></li>" +
    "<li>You are a <b>native speaker of American English</b></li>" +
    "<li>You are <b>18 years or older</b></li>" +
    "<li>This is your <b>first time doing this experiment</b></li>" +
    "<li>You are in a <b>quiet environment</b> with minimal distractions</li>" +
    "</ul>" +
    "<p>If you meet all these requirements, please click Continue below.</p>"
  ).css(textCss),

  newCanvas("welcome-page", "100%", "auto")
    .add(0, 0, getText("welcome-body"))
    .cssContainer(pageCss)
    .print(),

  newText("<p>").print(),
  newButton("CONTINUE").css(buttonCss).print().wait()
).setOption("hideProgressBar", true);

// ============================================================================
// CONSENT FORM
// ============================================================================
newTrial("consent",
  newText("consent-body",
    "<center><b>Consent Form</b></center>" +
    "<p>This research is being conducted by the Department of Linguistics at the University of Maryland.</p>" +
    "<p><b>Purpose:</b> We are investigating how people interpret conditional statements in conversation.</p>" +
    "<p><b>Procedures:</b> You will read short conversations and allocate tokens to indicate your beliefs " +
    "about what will happen in different situations. The experiment takes approximately 10-15 minutes.</p>" +
    "<p><b>Risks:</b> There are no anticipated risks beyond those encountered in everyday life.</p>" +
    "<p><b>Benefits:</b> You will contribute to scientific understanding of language comprehension.</p>" +
    "<p><b>Confidentiality:</b> Your data will be anonymized and stored securely. " +
    "Only researchers will have access to the data.</p>" +
    "<p><b>Voluntary Participation:</b> Your participation is completely voluntary. " +
    "You may withdraw at any time by closing your browser, though you will only be compensated if you complete the study.</p>" +
    "<p><b>Contact:</b> If you have questions, please contact the research team at [your-email@umd.edu]</p>" +
    "<p><b>Consent:</b> By clicking 'I AGREE' below, you confirm that:</p>" +
    "<ul>" +
    "<li>You have read and understood the information above</li>" +
    "<li>You are 18 years or older</li>" +
    "<li>You agree to participate in this research</li>" +
    "</ul>"
  ).css(textCss),

  newCanvas("consent-page", "100%", "auto")
    .add(0, 0, getText("consent-body"))
    .cssContainer(pageCss)
    .print(),

  newText("<p>").print(),
  newButton("agree", "I AGREE").css(buttonCss).print().wait()
).setOption("hideProgressBar", true);

// ============================================================================
// INSTRUCTIONS - PART 1
// ============================================================================
newTrial("inst-1",
  newText("inst-1-body",
    "<center><b>Instructions - Part 1</b></center>" +
    "<p>In this experiment, you will read short conversations between people.</p>" +
    "<p>After reading each conversation, you will use <b>6 tokens</b> to indicate what you think " +
    "will happen in the situation described.</p>" +
    "<p>You will allocate your tokens between two possible outcomes. " +
    "The more tokens you give to an outcome, the more likely you think it is to happen.</p>" +
    "<p>For example:</p>" +
    "<ul>" +
    "<li>If you're certain outcome A will happen: give 6 tokens to A, 0 to B</li>" +
    "<li>If you think both are equally likely: give 3 tokens to A, 3 to B</li>" +
    "<li>If you think A is more likely but not certain: give 4 tokens to A, 2 to B</li>" +
    "</ul>" +
    "<p>There are no right or wrong answers. We want to know your honest intuitions.</p>"
  ).css(textCss),

  newCanvas("inst-1-page", "100%", "auto")
    .add(0, 0, getText("inst-1-body"))
    .cssContainer(pageCss)
    .print(),

  newText("<p>").print(),
  newButton("CONTINUE").css(buttonCss).print().wait()
);

// ============================================================================
// INSTRUCTIONS - PART 2 (Token Interface Explanation)
// ============================================================================
newTrial("inst-2",
  newText("inst-2-body",
    "<center><b>Instructions - Part 2: Using the Token Interface</b></center>" +
    "<p>On each trial, you will see a conversation develop across four screens. " +
    "Each screen will show you more information, building on what you saw before.</p>" +
    "<p><b>Screen 1:</b> A question is raised<br>" +
    "<b>Screen 2:</b> Someone makes a statement<br>" +
    "<b>Screen 3:</b> You learn what happened<br>" +
    "<b>Screen 4:</b> You allocate tokens to show what you think will happen next</p>" +
    "<p>On the final screen, you'll see:</p>" +
    "<ul>" +
    "<li>Two possible outcomes (labeled A and B)</li>" +
    "<li>Plus (+) and minus (−) buttons to allocate tokens</li>" +
    "<li>A counter showing how many tokens you've allocated to each outcome</li>" +
    "<li>A display of remaining tokens</li>" +
    "</ul>" +
    "<p><b>Important:</b> You must allocate all 6 tokens before you can continue. " +
    "If you try to continue without allocating all tokens, you'll see an error message.</p>"
  ).css(textCss),

  newCanvas("inst-2-page", "100%", "auto")
    .add(0, 0, getText("inst-2-body"))
    .cssContainer(pageCss)
    .print(),

  newText("<p>").print(),
  newButton("CONTINUE").css(buttonCss).print().wait()
);

// ============================================================================
// INSTRUCTIONS - PART 3 (Example Scenario)
// ============================================================================
newTrial("inst-3",
  newText("inst-3-body",
    "<center><b>Instructions - Part 3: Example</b></center>" +
    "<p>Here's an example of the type of conversation you might see:</p>" +
    "<div style='background-color: #f5f5f5; padding: 15px; margin: 15px 0; border-left: 4px solid #4CAF50;'>" +
    "<p><b>Question raised:</b> Will Emma help with the project?</p>" +
    "<p><b>Statement:</b> John says: \"If you work on the report, I'll help you with the presentation.\"</p>" +
    "<p><b>What happened:</b> Emma did work on the report.</p>" +
    "<p><b>Your task:</b> Allocate 6 tokens between:<br>" +
    "&nbsp;&nbsp;A) John will help with the presentation<br>" +
    "&nbsp;&nbsp;B) John will not help with the presentation</p>" +
    "</div>" +
    "<p>In this case, you might give more tokens to option A (John will help) because he promised to help if Emma worked on the report, and she did.</p>" +
    "<p>But you're free to allocate the tokens however you think is appropriate!</p>" +
    "<p>Click Continue to try a practice trial.</p>"
  ).css(textCss),

  newCanvas("inst-3-page", "100%", "auto")
    .add(0, 0, getText("inst-3-body"))
    .cssContainer(pageCss)
    .print(),

  newText("<p>").print(),
  newButton("CONTINUE").css(buttonCss).print().wait()
);

// ============================================================================
// PRACTICE TRIAL
// ============================================================================
newTrial("practice",
  newVar("tokensA", 0),
  newVar("tokensB", 0),

  // Screen 1: QUD
  newText("practice-qud", "<b>Practice Trial</b><br><br>" +
    "Will Sarah go to the party tonight?")
    .css("font-size", "20px")
    .print("center at 50vw", "top at 20vh"),

  newButton("next1", "Next")
    .css(buttonCss)
    .print("center at 50vw", "top at 50vh")
    .wait(),

  // Screen 2: Speech Act + Conditional
  newText("practice-speech", "<br><br>Maria says: \"If you finish your homework, I'll give you a ride to the party.\"")
    .css("font-size", "20px")
    .print("center at 50vw", "top at 35vh"),

  getButton("next1").remove(),

  newButton("next2", "Next")
    .css(buttonCss)
    .print("center at 50vw", "top at 60vh")
    .wait(),

  // Screen 3: Outcome
  newText("practice-outcome", "<br><br>Sarah finished her homework.")
    .css("font-size", "20px")
    .print("center at 50vw", "top at 50vh"),

  getButton("next2").remove(),

  newButton("next3", "Next")
    .css(buttonCss)
    .print("center at 50vw", "top at 70vh")
    .wait(),

  // Screen 4: Token Allocation
  newText("practice-instruction", "<br><br><b>What do you think will happen?</b><br>" +
    "Allocate your 6 tokens between these two outcomes:")
    .css("font-size", "20px")
    .print("center at 50vw", "top at 65vh"),

  getButton("next3").remove(),

  newText("optionA-label", "A) Maria will give Sarah a ride to the party")
    .css("font-size", "18px")
    .print("center at 50vw", "top at 80vh"),

  newText("optionB-label", "B) Maria will not give Sarah a ride to the party")
    .css("font-size", "18px")
    .print("center at 50vw", "top at 85vh"),

  // Token controls for option A
  newButton("minusA", "−")
    .css("font-size", "24px")
    .css("margin", "5px")
    .print("center at 35vw", "top at 80vh")
    .callback(
      getVar("tokensA").set(v => Math.max(0, v - 1)),
      getVar("tokensB").set(v => Math.min(6, v + 1))
    ),

  newText("countA", "0")
    .css("font-size", "20px")
    .css("margin", "0 10px")
    .print("center at 40vw", "top at 80vh"),

  newButton("plusA", "+")
    .css("font-size", "24px")
    .css("margin", "5px")
    .print("center at 45vw", "top at 80vh")
    .callback(
      getVar("tokensA").set(v => Math.min(6, v + 1)),
      getVar("tokensB").set(v => Math.max(0, v - 1))
    ),

  // Token controls for option B
  newButton("minusB", "−")
    .css("font-size", "24px")
    .css("margin", "5px")
    .print("center at 35vw", "top at 85vh")
    .callback(
      getVar("tokensB").set(v => Math.max(0, v - 1)),
      getVar("tokensA").set(v => Math.min(6, v + 1))
    ),

  newText("countB", "0")
    .css("font-size", "20px")
    .css("margin", "0 10px")
    .print("center at 40vw", "top at 85vh"),

  newButton("plusB", "+")
    .css("font-size", "24px")
    .css("margin", "5px")
    .print("center at 45vw", "top at 85vh")
    .callback(
      getVar("tokensB").set(v => Math.min(6, v + 1)),
      getVar("tokensA").set(v => Math.max(0, v - 1))
    ),

  // Live update of token counts
  newTimer("update", 100)
    .start()
    .callback(
      getText("countA").text(getVar("tokensA")),
      getText("countB").text(getVar("tokensB"))
    ),

  newText("remaining", "Tokens allocated: 0 / 6")
    .css("font-size", "18px")
    .css("color", "#666")
    .print("center at 50vw", "top at 92vh"),

  newTimer("updateRemaining", 100)
    .start()
    .callback(
      getText("remaining").text(
        getVar("tokensA").value + getVar("tokensB").value + " / 6 tokens allocated"
      )
    ),

  newText("error", "")
    .css("font-size", "16px")
    .css("color", "red")
    .print("center at 50vw", "top at 95vh"),

  newButton("continue-practice", "Continue")
    .css(buttonCss)
    .print("center at 50vw", "top at 100vh")
    .callback(
      getVar("tokensA"),
      getVar("tokensB"),
      (tokensA, tokensB) => {
        const sum = tokensA._value + tokensB._value;
        if (sum !== 6) {
          getText("error").text("⚠ Please allocate all 6 tokens before continuing.");
        }
      }
    )
    .wait(
      getVar("tokensA").test.is(v => {
        const sum = v + getVar("tokensB")._value;
        return sum === 6;
      })
    ),

  clear()
).setOption("hideProgressBar", true);

// ============================================================================
// READY TO BEGIN
// ============================================================================
newTrial("inst-ready",
  newText("ready-title", "Great job!")
    .css("font-size", headerFontSize)
    .css("text-align", "center")
    .print("center at 50vw", "top at 30vh"),

  newText("ready-body",
    "<br><br>You've completed the practice trial.<br><br>" +
    "Now you'll complete the main experiment.<br>" +
    "Remember to allocate all 6 tokens on each trial.<br><br>" +
    "Click Continue when you're ready to begin.")
    .css("font-size", bodyFontSize)
    .css("text-align", "center")
    .print("center at 50vw", "top at 40vh"),

  newButton("CONTINUE")
    .css(buttonCss)
    .print("center at 50vw", "top at 60vh")
    .wait(),

  clear()
);

// ============================================================================
// EXPERIMENTAL TRIAL TEMPLATE
// ============================================================================
// This template is used for all experimental trials (critical items + attention checks)
Template("items.csv", row =>
  newTrial("trial",
    // Initialize trial counter
    newVar("TrialN", 0).global().set(v => v + 1),

    // Initialize token variables
    newVar("tokensA", 0),
    newVar("tokensB", 0),

    // Initialize timing variables
    newVar("startTime_qud", 0),
    newVar("startTime_conditional", 0),
    newVar("startTime_outcome", 0),
    newVar("startTime_final", 0),

    // =================================================================
    // SCREEN 1: Question Under Discussion (QUD)
    // =================================================================
    getVar("startTime_qud").set(() => Date.now()),

    newText("qud-text", row.qud)
      .css("font-size", "22px")
      .css("line-height", "1.6")
      .css("max-width", "800px")
      .css("margin", "0 auto")
      .print("center at 50vw", "top at 25vh"),

    newButton("next-qud", "Next")
      .css(buttonCss)
      .print("center at 50vw", "top at 45vh")
      .wait(),

    // Calculate RT for QUD screen
    getVar("rt_qud").set(() => Date.now() - getVar("startTime_qud")._value),

    // =================================================================
    // SCREEN 2: Speech Act + Conditional (CUMULATIVE)
    // =================================================================
    getVar("startTime_conditional").set(() => Date.now()),

    newText("speech-text", "<br><br>" + row.speech_act + ": \"" + row.conditional + "\"")
      .css("font-size", "22px")
      .css("line-height", "1.6")
      .css("max-width", "800px")
      .css("margin", "0 auto")
      .print("center at 50vw", "top at 35vh"),

    getButton("next-qud").remove(),

    newButton("next-speech", "Next")
      .css(buttonCss)
      .print("center at 50vw", "top at 55vh")
      .wait(),

    // Calculate RT for conditional screen
    getVar("rt_conditional").set(() => Date.now() - getVar("startTime_conditional")._value),

    // =================================================================
    // SCREEN 3: Outcome (CUMULATIVE)
    // =================================================================
    getVar("startTime_outcome").set(() => Date.now()),

    newText("outcome-text", "<br><br>" + row.outcome)
      .css("font-size", "22px")
      .css("line-height", "1.6")
      .css("max-width", "800px")
      .css("margin", "0 auto")
      .css("font-weight", "bold")
      .print("center at 50vw", "top at 45vh"),

    getButton("next-speech").remove(),

    newButton("next-outcome", "Next")
      .css(buttonCss)
      .print("center at 50vw", "top at 65vh")
      .wait(),

    // Calculate RT for outcome screen
    getVar("rt_outcome").set(() => Date.now() - getVar("startTime_outcome")._value),

    // =================================================================
    // SCREEN 4: Token Allocation (CUMULATIVE)
    // =================================================================
    getVar("startTime_final").set(() => Date.now()),

    newText("token-instruction", "<br><br><br>" + row.token_allocation)
      .css("font-size", "20px")
      .css("font-weight", "bold")
      .css("max-width", "800px")
      .css("margin", "0 auto")
      .print("center at 50vw", "top at 55vh"),

    getButton("next-outcome").remove(),

    // Option A
    newText("optionA-text", "A) " + row.option_a)
      .css("font-size", "18px")
      .css("max-width", "700px")
      .print("center at 50vw", "top at 70vh"),

    newButton("minusA-btn", "−")
      .css("font-size", "24px")
      .css("padding", "5px 15px")
      .css("margin", "5px")
      .css("background-color", "#f44336")
      .css("color", "white")
      .css("border", "none")
      .css("cursor", "pointer")
      .print("center at 35vw", "top at 70vh")
      .callback(
        getVar("tokensA").set(v => Math.max(0, v - 1)),
        getVar("tokensB").set(v => Math.min(6, v + 1))
      ),

    newText("countA-display", "0")
      .css("font-size", "20px")
      .css("font-weight", "bold")
      .css("margin", "0 15px")
      .print("center at 40vw", "top at 70vh"),

    newButton("plusA-btn", "+")
      .css("font-size", "24px")
      .css("padding", "5px 15px")
      .css("margin", "5px")
      .css("background-color", "#4CAF50")
      .css("color", "white")
      .css("border", "none")
      .css("cursor", "pointer")
      .print("center at 45vw", "top at 70vh")
      .callback(
        getVar("tokensA").set(v => Math.min(6, v + 1)),
        getVar("tokensB").set(v => Math.max(0, v - 1))
      ),

    // Option B
    newText("optionB-text", "B) " + row.option_b)
      .css("font-size", "18px")
      .css("max-width", "700px")
      .print("center at 50vw", "top at 78vh"),

    newButton("minusB-btn", "−")
      .css("font-size", "24px")
      .css("padding", "5px 15px")
      .css("margin", "5px")
      .css("background-color", "#f44336")
      .css("color", "white")
      .css("border", "none")
      .css("cursor", "pointer")
      .print("center at 35vw", "top at 78vh")
      .callback(
        getVar("tokensB").set(v => Math.max(0, v - 1)),
        getVar("tokensA").set(v => Math.min(6, v + 1))
      ),

    newText("countB-display", "0")
      .css("font-size", "20px")
      .css("font-weight", "bold")
      .css("margin", "0 15px")
      .print("center at 40vw", "top at 78vh"),

    newButton("plusB-btn", "+")
      .css("font-size", "24px")
      .css("padding", "5px 15px")
      .css("margin", "5px")
      .css("background-color", "#4CAF50")
      .css("color", "white")
      .css("border", "none")
      .css("cursor", "pointer")
      .print("center at 45vw", "top at 78vh")
      .callback(
        getVar("tokensB").set(v => Math.min(6, v + 1)),
        getVar("tokensA").set(v => Math.max(0, v - 1))
      ),

    // Live update of token displays
    newTimer("update-counts", 100)
      .start()
      .callback(
        getText("countA-display").text(getVar("tokensA")),
        getText("countB-display").text(getVar("tokensB"))
      ),

    // Display remaining tokens
    newText("remaining-tokens", "0 / 6 tokens allocated")
      .css("font-size", "18px")
      .css("color", "#666")
      .css("margin-top", "20px")
      .print("center at 50vw", "top at 88vh"),

    newTimer("update-remaining", 100)
      .start()
      .callback(
        getText("remaining-tokens").text(
          (getVar("tokensA")._value + getVar("tokensB")._value) + " / 6 tokens allocated"
        )
      ),

    // Error message placeholder
    newText("error-message", "")
      .css("font-size", "16px")
      .css("color", "red")
      .css("font-weight", "bold")
      .print("center at 50vw", "top at 93vh"),

    // Continue button with validation
    newButton("continue-trial", "Continue")
      .css(buttonCss)
      .print("center at 50vw", "top at 98vh")
      .callback(
        getVar("tokensA"),
        getVar("tokensB"),
        (tokensA, tokensB) => {
          const sum = tokensA._value + tokensB._value;
          if (sum !== 6) {
            getText("error-message").text("⚠ Please allocate all 6 tokens before continuing.");
          } else {
            getText("error-message").text("");
          }
        }
      )
      .wait(
        getVar("tokensA").test.is(v => {
          const sum = v + getVar("tokensB")._value;
          return sum === 6;
        })
      ),

    // Calculate final RT
    getVar("rt_final").set(() => Date.now() - getVar("startTime_final")._value),

    // =================================================================
    // SAVE DATA TO GLOBAL VARIABLES FOR LOGGING
    // =================================================================
    getVar("item_id").set(row.id),
    getVar("condition").set(row.condition),
    getVar("speech_act").set(row.speech_act),
    getVar("qud").set(row.qud),
    getVar("conditional").set(row.conditional),
    getVar("outcome").set(row.outcome),
    getVar("tokens_A").set(getVar("tokensA")),
    getVar("tokens_B").set(getVar("tokensB")),
    getVar("trialNum").set(getVar("TrialN")),

    // Clear screen for next trial
    clear()
  )
  .log("participant_id", participantID)
  .log("item_id", row.id)
  .log("condition", row.condition)
  .log("speech_act", row.speech_act)
  .log("qud", row.qud)
  .log("conditional", row.conditional)
  .log("outcome", row.outcome)
  .log("tokens_A", getVar("tokensA"))
  .log("tokens_B", getVar("tokensB"))
  .log("rt_qud", getVar("rt_qud"))
  .log("rt_conditional", getVar("rt_conditional"))
  .log("rt_outcome", getVar("rt_outcome"))
  .log("rt_final", getVar("rt_final"))
  .log("trialNum", getVar("TrialN"))
);

// ============================================================================
// SEND RESULTS TO SERVER
// ============================================================================
SendResults("send_results");

// ============================================================================
// FINAL THANK YOU SCREEN
// ============================================================================
newTrial("final",
  newText("thank-you",
    "<center><b>Thank you for participating!</b></center><br>" +
    "<p>Your responses have been recorded.</p>" +
    "<p>This study investigates how people interpret conditional statements " +
    "in different conversational contexts. Your data will help us understand " +
    "the relationship between speech acts (like promises and explanations) " +
    "and logical inferences.</p>" +
    "<p>If you have any questions about this research, please contact " +
    "the research team at [your-email@umd.edu]</p>" +
    "<p><b>Completion Code:</b> C1BEX2025</p>" +
    "<p>Please copy this code and paste it into Prolific to receive your payment.</p>" +
    "<p>You may now close this window.</p>"
  )
    .css(textCss)
    .css("text-align", "center")
    .print("center at 50vw", "top at 30vh"),

  newButton("void").wait() // Wait indefinitely
).setOption("hideProgressBar", true);
