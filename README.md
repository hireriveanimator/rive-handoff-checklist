# The Rive Handoff Checklist

**10 things developers and animators should agree on before the first keyframe.**

A Rive file isn't just artwork. It's a small piece of your app's logic, and it has an API. Almost every "the animation doesn't work" message is really a missing agreement, not a bug. Go through this list before the project starts.

📄 **Copy-paste version:** [HANDOFF-TEMPLATE.md](HANDOFF-TEMPLATE.md)

📝 **Full article:** [The Rive Handoff Checklist on dev.to](https://dev.to/hireriveanimator/the-rive-handoff-checklist-10-things-developers-and-animators-should-agree-on-before-the-first-lj8)

## The checklist

- [ ] **1. State machine name.** Your code loads it by exact name. Pick a clear one (`Mascot SM`, `Button SM`) and don't rename it without telling each other.
- [ ] **2. Input names and types.** Write them down like an API spec. Names are case-sensitive: `isHover` and `IsHover` are two different inputs.
- [ ] **3. Who owns the logic.** The app sends facts ("the answer was correct"); the Rive file decides how it looks.
- [ ] **4. Inputs or Data Binding.** Check your runtime version and pick one approach. Data Binding (View Models) is the current recommendation.
- [ ] **5. Artboard size and fit.** Where will it live (a 48px icon, a full-width hero)? Agree on Fit and Alignment in code.
- [ ] **6. Default state on load.** The first frame should be a clean, meaningful idle state, not halfway through an intro.
- [ ] **7. Events back to the app.** Need to know when something ends? Ask for a Rive Event. Don't guess durations with `setTimeout`.
- [ ] **8. Text and fonts.** Say up front if text changes at runtime, and plan for long translations.
- [ ] **9. File size and performance budget.** For example "under 150 KB, must run on a mid-range Android phone".
- [ ] **10. A test page before integration.** Toggle every input and fire every trigger by hand. Put the longest real label in it, too.

## Example: input spec

| Name | Type | Purpose |
|---|---|---|
| `isHover` | Boolean | The pointer is over the element |
| `isPressed` | Boolean | The element is being pressed |
| `success` | Trigger | Plays the celebration once |
| `progress` | Number (0–100) | Fills the progress ring |

## What integration looks like when the contract is clear

See [`examples/RiveButton.jsx`](examples/RiveButton.jsx): three agreed names and the whole thing works. Get one letter wrong and nothing happens.

To check which names a `.riv` really contains, drop it into the free [.riv File Inspector](https://hireriveanimator.github.io/riv-file-inspector/).

## Need a Rive animator who works this way?

I'm Maxim, a Rive animator and motion designer with 10+ years of experience and 100+ projects. I make interactive mascots, animated logos and icons, UI micro-interactions and onboarding animations, and every file comes with clean, documented inputs and View Models your developers can plug in right away.

**See my work and get a quote at [hireriveanimator.com](https://hireriveanimator.com/).**

## License

MIT
