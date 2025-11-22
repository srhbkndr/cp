# PCIBex Token Allocation Experiment

## Conditional Perfection: Inducements vs. Epistemics

A psycholinguistic experiment investigating how people interpret conditional statements depending on the speech act type (inducements vs. epistemic assertions).

---

## 📋 Table of Contents

- [Overview](#overview)
- [Experiment Design](#experiment-design)
- [Files Included](#files-included)
- [Setup Instructions](#setup-instructions)
- [Trial Structure](#trial-structure)
- [Data Output](#data-output)
- [Customization](#customization)
- [Testing](#testing)
- [Data Analysis](#data-analysis)
- [Troubleshooting](#troubleshooting)
- [Contact](#contact)

---

## Overview

**Research Question:** Do participants show stronger "conditional perfection" inferences (If not X, then not Y) for inducements compared to epistemic statements?

**Design:** Within-subjects
**Platform:** PCIbex Farm
**Duration:** 10-15 minutes
**Trials:** 14 critical items + 2 attention checks
**Participant Source:** Prolific (or other online platforms)

### Conditions

1. **Inducements** (7 items): Promises, offers, threats ("If you do X, I'll do Y")
2. **Epistemics** (7 items): Assertions, explanations ("If X happens, Y will happen")

### Hypothesis

Participants will allocate more tokens to "Y will not happen" when X doesn't occur in inducement conditions compared to epistemic conditions, demonstrating stronger conditional perfection for inducements.

---

## Experiment Design

### Theory

**Conditional Perfection** is the inference that "If X, then Y" implies "If not X, then not Y."

- **Example Inducement:** "If you help me move, I'll buy you pizza"
  - Stated: help → pizza
  - Perfection inference: no help → no pizza

- **Example Epistemic:** "If it rains, the ground will be wet"
  - Stated: rain → wet ground
  - Weaker perfection inference: no rain → ??? (ground could be wet from sprinklers)

### Methodology

Participants read 4-screen trials:
1. **QUD (Question Under Discussion):** Establishes context
2. **Speech Act + Conditional:** Person makes a conditional statement
3. **Outcome:** What actually happened (antecedent is satisfied)
4. **Token Allocation:** Allocate 6 tokens between two outcomes

The key manipulation is whether the outcome mentions that the consequent happened or not, allowing us to measure conditional perfection strength.

---

## Files Included

### Core Files

1. **`data_includes.js`** - Main experiment script
   - Trial flow and randomization
   - Token allocation interface
   - Data logging
   - Device detection (blocks mobile)

2. **`items.csv`** - Stimulus file
   - 7 inducement trials (i_01 through i_07)
   - 7 epistemic trials (e_01 through e_07)
   - 2 attention checks (attn_01, attn_02)

3. **`style.css`** - Custom stylesheet
   - Token interface styling
   - Button and container styles
   - Responsive design

4. **`README.md`** - This file (documentation)

---

## Setup Instructions

### Option 1: PCIbex Farm (Recommended)

#### Step 1: Create a New Experiment

1. Go to [PCIbex Farm](https://farm.pcibex.net/)
2. Log in or create an account
3. Click **"New Experiment"**
4. Enter experiment name (e.g., "ConditionalPerfection2025")

#### Step 2: Upload Files

1. **Upload `data_includes.js`:**
   - In your experiment dashboard, go to the **Scripts** folder
   - Delete or replace the default `data_includes.js`
   - Upload your `data_includes.js` file

2. **Upload `items.csv`:**
   - Go to the **chunk_includes** folder
   - Click **"Upload"**
   - Select `items.csv` from your computer

3. **Upload `style.css`:**
   - In the same **chunk_includes** folder
   - Upload `style.css`

#### Step 3: Verify File Paths

The `data_includes.js` file references:
```javascript
Template("items.csv", row => ...
```

Make sure `items.csv` is in the **chunk_includes** folder, not the Scripts folder.

#### Step 4: Test the Experiment

1. Click **"Open experiment in a new window"** in PCIbex Farm
2. Run through at least one complete trial
3. Verify:
   - Token allocation works correctly
   - All 6 tokens must be allocated before continuing
   - Error message appears if not all tokens allocated
   - Data is being logged (check "Results" in dashboard)

#### Step 5: Publish

1. Once tested, click **"Publish"**
2. Copy the experiment URL
3. Use this URL in Prolific or your recruitment platform

---

### Option 2: Host CSV on GitHub

If you prefer to host `items.csv` on GitHub:

1. Upload `items.csv` to a public GitHub repository
2. Get the raw file URL:
   ```
   https://raw.githubusercontent.com/username/repo/main/items.csv
   ```
3. In `data_includes.js`, modify line ~280:
   ```javascript
   Template("https://raw.githubusercontent.com/username/repo/main/items.csv", row =>
   ```

---

## Trial Structure

Each experimental trial consists of **4 cumulative screens** (previous content remains visible):

### Screen 1: Question Under Discussion (QUD)

**Display:**
- Question that sets up the context (e.g., "Will Sarah go to the party?")

**Button:** "Next"

**Data Logged:**
- `rt_qud`: Reaction time from screen start to button press

---

### Screen 2: Speech Act + Conditional

**Display:**
- QUD (from Screen 1)
- **NEW:** Speech act + conditional statement (e.g., "Maria says: 'If you finish your homework, I'll give you a ride to the party.'")

**Button:** "Next"

**Data Logged:**
- `rt_conditional`: Reaction time from screen start to button press

---

### Screen 3: Outcome

**Display:**
- QUD (from Screen 1)
- Speech act + conditional (from Screen 2)
- **NEW:** Outcome statement (e.g., "Sarah finished her homework.")

**Button:** "Next"

**Data Logged:**
- `rt_outcome`: Reaction time from screen start to button press

---

### Screen 4: Token Allocation

**Display:**
- All previous content (QUD, speech act, conditional, outcome)
- **NEW:** Token allocation instruction
- Option A and Option B
- Token allocation interface

**Interface:**
- 6 tokens total
- Plus (+) and minus (−) buttons for each option
- Live count display for each option
- Remaining tokens display

**Validation:**
- Must allocate all 6 tokens to proceed
- Error message: "⚠ Please allocate all 6 tokens before continuing."

**Button:** "Continue" (only works when all 6 tokens allocated)

**Data Logged:**
- `tokens_A`: Number of tokens allocated to option A
- `tokens_B`: Number of tokens allocated to option B
- `rt_final`: Reaction time from screen start to button press

---

## Data Output

### Variables Logged

The experiment logs the following variables for each trial:

| Variable | Type | Description |
|----------|------|-------------|
| `participant_id` | string | Unique 8-character ID (auto-generated) |
| `item_id` | string | Item identifier (e.g., i_01, e_01, attn_01) |
| `condition` | string | "inducement", "epistemic", or "attention" |
| `speech_act` | string | Who said what (e.g., "Maria says") |
| `qud` | string | Question under discussion |
| `conditional` | string | The conditional statement |
| `outcome` | string | What happened (outcome description) |
| `tokens_A` | integer | Tokens allocated to option A (0-6) |
| `tokens_B` | integer | Tokens allocated to option B (0-6) |
| `rt_qud` | integer | Reaction time for QUD screen (ms) |
| `rt_conditional` | integer | Reaction time for conditional screen (ms) |
| `rt_outcome` | integer | Reaction time for outcome screen (ms) |
| `rt_final` | integer | Reaction time for token allocation (ms) |
| `trialNum` | integer | Trial number in sequence |

### Downloading Results

1. In PCIbex Farm, go to your experiment dashboard
2. Click **"Results"**
3. Click **"Download results"**
4. Save the CSV file
5. Open in R, Python, Excel, or your preferred analysis tool

---

## Customization

### Adding More Items

To add items to `items.csv`:

1. Open `items.csv` in a text editor or Excel
2. Add a new row with the following columns:
   - `id`: Unique identifier (e.g., i_08, e_08)
   - `condition`: "inducement" or "epistemic"
   - `qud`: Question that sets up context
   - `speech_act`: Who is speaking (e.g., "John says")
   - `conditional`: The if-then statement
   - `outcome`: What happened
   - `token_allocation`: Instruction text (usually "What do you think will happen? Allocate your 6 tokens:")
   - `option_a`: First outcome option
   - `option_b`: Second outcome option

**Example:**
```csv
i_08,inducement,Will Alex get the recipe?,Sarah says,If you lend me your laptop I'll share my secret cookie recipe,Alex lent Sarah his laptop.,What do you think will happen? Allocate your 6 tokens:,Sarah will share the recipe,Sarah will not share the recipe
```

### Modifying Token Count

To change from 6 tokens to a different number (e.g., 10):

1. Search for `6` in `data_includes.js`
2. Update validation checks (around line 450):
   ```javascript
   return sum === 10;  // Change from 6 to 10
   ```
3. Update token displays:
   ```javascript
   " / 10 tokens allocated"  // Change from "/ 6"
   ```
4. Update initial token values if needed

### Customizing Visual Style

Edit `style.css`:

**Change button color:**
```css
.PennController-button,
button {
  background-color: #2196F3; /* Change from #4CAF50 to blue */
}
```

**Change font:**
```css
body {
  font-family: 'Georgia', serif; /* Change from Arial */
}
```

**Change layout width:**
```css
.main-container {
  max-width: 1000px; /* Change from 900px */
}
```

---

## Testing

### Pre-Launch Checklist

Before running with real participants:

- [ ] Test on desktop Chrome, Firefox, and Safari
- [ ] Verify mobile blocking works (try accessing from phone)
- [ ] Check that all 16 trials appear (14 critical + 2 attention)
- [ ] Test token allocation:
  - [ ] Try continuing without allocating all tokens (should show error)
  - [ ] Verify token counts update in real-time
  - [ ] Confirm sum always equals 6
- [ ] Complete at least 2 full run-throughs
- [ ] Download results and verify all columns are present
- [ ] Check for typos in instructions and stimuli
- [ ] Verify attention check instructions are clear

### Common Issues

**Issue:** Tokens won't allocate beyond a certain number
**Solution:** Check that `Math.min()` and `Math.max()` bounds are correct in button callbacks

**Issue:** Continue button works even without allocating all tokens
**Solution:** Verify the `.wait()` condition checks for sum === 6

**Issue:** CSV file not loading
**Solution:** Ensure `items.csv` is in **chunk_includes** folder, not Scripts folder

**Issue:** Styling not applied
**Solution:** Verify `style.css` is uploaded and referenced correctly (no need to add `AddStyleSheet` call manually if using PCIbex Farm's auto-inclusion)

---

## Data Analysis

### Filtering Data

1. **Remove attention check failures:**
   ```r
   # In R
   data <- data %>%
     filter(!(item_id == "attn_01" & tokens_A != 3)) %>%
     filter(!(item_id == "attn_02" & tokens_A != 2))
   ```

2. **Keep only experimental trials:**
   ```r
   exp_data <- data %>%
     filter(condition %in% c("inducement", "epistemic"))
   ```

### Basic Analysis

Calculate proportion of tokens allocated to each option:

```r
library(dplyr)
library(ggplot2)

# Calculate proportion of tokens to option A
exp_data <- exp_data %>%
  mutate(prop_A = tokens_A / 6)

# Summary statistics by condition
summary_stats <- exp_data %>%
  group_by(condition) %>%
  summarise(
    mean_prop_A = mean(prop_A),
    sd_prop_A = sd(prop_A),
    n_trials = n()
  )

print(summary_stats)

# Visualization
ggplot(exp_data, aes(x = condition, y = prop_A, fill = condition)) +
  geom_boxplot() +
  geom_jitter(width = 0.2, alpha = 0.3) +
  labs(
    title = "Token Allocation by Condition",
    x = "Condition",
    y = "Proportion of Tokens to Option A",
    fill = "Condition"
  ) +
  theme_minimal()
```

### Statistical Testing

Compare conditions using t-test or mixed-effects model:

```r
# T-test (if analyzing by item averages)
t.test(prop_A ~ condition, data = exp_data)

# Mixed-effects model (preferred for participant and item random effects)
library(lme4)
library(lmerTest)

model <- lmer(prop_A ~ condition + (1|participant_id) + (1|item_id),
              data = exp_data)
summary(model)
```

### Expected Pattern

**Hypothesis:** Inducements should show stronger conditional perfection

If hypothesis is supported:
- **Inducements:** More tokens to option B (consequent won't happen) when antecedent not met
- **Epistemics:** More balanced allocation (weaker perfection)

Example interpretation:
- Inducement mean: prop_A = 0.75 → Strong belief in conditional perfection
- Epistemic mean: prop_A = 0.50 → Weaker belief in conditional perfection

---

## Troubleshooting

### Experiment Won't Load

1. Check browser console for errors (F12 → Console)
2. Verify all files uploaded correctly
3. Ensure `items.csv` has no formatting errors (commas in text should be inside quotes)

### Token Allocation Not Working

1. Verify JavaScript console for errors
2. Check that variable names match between script and interface
3. Test in Chrome (best PCIbex compatibility)

### Data Not Saving

1. Verify `SendResults("send_results")` is in Sequence
2. Check PCIbex Farm dashboard for results
3. Ensure trial is completing fully (not stopping early)

### Mobile Users Getting Through

1. Verify device detection code in `data_includes.js`
2. Test on actual mobile device
3. Consider adding explicit instruction to use desktop

---

## Contact

**Primary Investigator:** [Your Name]
**Email:** [your-email@umd.edu]
**Institution:** University of Maryland, Department of Linguistics

For PCIbex-specific questions:
- [PCIbex Documentation](https://doc.pcibex.net/)
- [PCIbex Forum](https://www.pcibex.net/forums/)

For experiment-specific questions, please contact the research team.

---

## Citation

If you use this experiment template, please cite:

```
[Your Name] (2025). PCIbex Token Allocation Experiment: Conditional Perfection.
University of Maryland, Department of Linguistics.
```

---

## License

This experiment template is provided for academic research purposes. You are free to modify and use it for your research with appropriate attribution.

---

## Changelog

**Version 1.0** (2025-01-22)
- Initial release
- 14 critical trials (7 inducements, 7 epistemics)
- 2 attention checks
- 4-screen cumulative display
- Token allocation interface with validation
- Mobile device blocking
- Comprehensive data logging

---

**Last Updated:** January 22, 2025
