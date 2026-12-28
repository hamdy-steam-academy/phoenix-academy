/* Think + Try-it for the Chemistry Behind the Magic track. */
window.PX = window.PX || {};
PX.think = PX.think || {}; PX.try = PX.try || {};
Object.assign(PX.think, {
  sh01:{ en:'The paper survives because water holds it near 100 \u00b0C. What would happen with pure alcohol and no water, and why?',
         ar:'\u0627\u0644\u0648\u0631\u0642\u0629 \u0628\u062a\u0641\u0636\u0644 \u0633\u0644\u064a\u0645\u0629 \u0644\u0623\u0646 \u0627\u0644\u0645\u0627\u0621 \u0628\u064a\u062d\u0627\u0641\u0638 \u0639\u0644\u064a\u0647\u0627 \u0642\u0631\u0628 \u0661\u0660\u0660\u00b0. \u0625\u064a\u0647 \u0627\u0644\u0644\u064a \u0643\u0627\u0646 \u0647\u064a\u062d\u0635\u0644 \u0644\u0648 \u0627\u0633\u062a\u062e\u062f\u0645\u0646\u0627 \u0643\u062d\u0648\u0644 \u0635\u0627\u0641\u064a \u0628\u062f\u0648\u0646 \u0645\u0627\u0621\u060c \u0648\u0644\u064a\u0647\u061f' },
  sh02:{ en:'Write the balanced decomposition of potassium chlorate and explain why the sweet burns so fast.',
         ar:'\u0627\u0643\u062a\u0628 \u062a\u0641\u0627\u0639\u0644 \u062a\u062d\u0644\u0644 \u0643\u0644\u0648\u0631\u0627\u062a \u0627\u0644\u0628\u0648\u062a\u0627\u0633\u064a\u0648\u0645 \u0645\u0648\u0632\u0648\u0646\u064b\u0627 \u0648\u0627\u0634\u0631\u062d \u0644\u064a\u0647 \u0627\u0644\u062d\u0644\u0648\u0649 \u0628\u062a\u062d\u062a\u0631\u0642 \u0628\u0627\u0644\u0633\u0631\u0639\u0629 \u062f\u064a.' },
  sh03:{ en:'Why is the result called brass and not a new element? What test would prove no gold is present?',
         ar:'\u0644\u064a\u0647 \u0627\u0644\u0646\u0627\u062a\u062c \u0627\u0633\u0645\u0647 \u0646\u062d\u0627\u0633 \u0623\u0635\u0641\u0631 \u0645\u0634 \u0639\u0646\u0635\u0631 \u062c\u062f\u064a\u062f\u061f \u0648\u0623\u0646\u0647\u064a \u0627\u062e\u062a\u0628\u0627\u0631 \u064a\u062b\u0628\u062a \u0625\u0646 \u0645\u0641\u064a\u0634 \u0630\u0647\u0628\u061f' },
  sh04:{ en:'Silver is deposited on the glass rather than in the liquid. What does that tell you about where nucleation happens?',
         ar:'\u0627\u0644\u0641\u0636\u0629 \u0628\u062a\u062a\u0631\u0633\u0651\u0628 \u0639\u0644\u0649 \u0627\u0644\u0632\u062c\u0627\u062c \u0645\u0634 \u0641\u064a \u0627\u0644\u0645\u062d\u0644\u0648\u0644. \u062f\u0647 \u0628\u064a\u0642\u0648\u0644\u0643 \u0625\u064a\u0647 \u0639\u0646 \u0645\u0643\u0627\u0646 \u0627\u0644\u062a\u0646\u0648\u064a\u061f' },
  sh05:{ en:'Predict the colour of phenolphthalein in lemon juice and in soap solution, and justify both.',
         ar:'\u062a\u0648\u0642\u0639 \u0644\u0648\u0646 \u0627\u0644\u0641\u064a\u0646\u0648\u0644\u0641\u062b\u0627\u0644\u064a\u0646 \u0641\u064a \u0639\u0635\u064a\u0631 \u0627\u0644\u0644\u064a\u0645\u0648\u0646 \u0648\u0641\u064a \u0645\u062d\u0644\u0648\u0644 \u0627\u0644\u0635\u0627\u0628\u0648\u0646\u060c \u0648\u0628\u0631\u0651\u0631 \u0627\u0644\u0627\u062a\u0646\u064a\u0646.' },
  sh06:{ en:'A glowstick gives light but almost no heat. Where would that matter in a real application?',
         ar:'\u0627\u0644\u0639\u0635\u0627 \u0627\u0644\u0645\u0636\u064a\u0626\u0629 \u0628\u062a\u062f\u064a \u0636\u0648\u0621 \u0628\u062f\u0648\u0646 \u062d\u0631\u0627\u0631\u0629 \u062a\u0642\u0631\u064a\u0628\u064b\u0627. \u0641\u064a\u0646 \u062f\u0647 \u064a\u0641\u0631\u0642 \u0641\u064a \u062a\u0637\u0628\u064a\u0642 \u062d\u0642\u064a\u0642\u064a\u061f' },
  sh07:{ en:'The catalyst is not used up. Design a quick test to show it is still there after the reaction.',
         ar:'\u0627\u0644\u0643\u0627\u062a\u0627\u0644\u064a\u0632 \u0645\u0634 \u0628\u064a\u064f\u0633\u062a\u0647\u0644\u0643. \u0635\u0645\u0651\u0645 \u0627\u062e\u062a\u0628\u0627\u0631 \u0633\u0631\u064a\u0639 \u064a\u0648\u0636\u062d \u0625\u0646\u0647 \u0644\u0633\u0647 \u0645\u0648\u062c\u0648\u062f \u0628\u0639\u062f \u0627\u0644\u062a\u0641\u0627\u0639\u0644.' },
  sh08:{ en:'Why does a saturated fat leave the bromine colour unchanged, and what does that tell you about its structure?',
         ar:'\u0644\u064a\u0647 \u0627\u0644\u062f\u0647\u0646 \u0627\u0644\u0645\u0634\u0628\u0639 \u0628\u064a\u0633\u064a\u0628 \u0644\u0648\u0646 \u0627\u0644\u0628\u0631\u0648\u0645 \u0632\u064a \u0645\u0627 \u0647\u0648\u060c \u0648\u062f\u0647 \u0628\u064a\u0642\u0648\u0644\u0643 \u0625\u064a\u0647 \u0639\u0646 \u062a\u0631\u0643\u064a\u0628\u0647\u061f' },
  sh09:{ en:'Two salts give the same flame colour. What second test would separate them?',
         ar:'\u0645\u0644\u062d\u064a\u0646 \u0628\u064a\u062f\u0651\u0648\u0627 \u0646\u0641\u0633 \u0644\u0648\u0646 \u0627\u0644\u0644\u0647\u0628. \u0623\u0646\u0647\u064a \u0627\u062e\u062a\u0628\u0627\u0631 \u062a\u0627\u0646\u064a \u064a\u0641\u0631\u0651\u0642 \u0628\u064a\u0646\u0647\u0645\u061f' },
  sh10:{ en:'The gel holds water under pressure. Explain with ions and cross-links why it does not dissolve.',
         ar:'\u0627\u0644\u062c\u064a\u0644 \u0628\u064a\u0634\u064a\u0644 \u0645\u0627\u0621 \u062a\u062d\u062a \u0636\u063a\u0637. \u0627\u0634\u0631\u062d \u0628\u0627\u0644\u0623\u064a\u0648\u0646\u0627\u062a \u0648\u0627\u0644\u0631\u0648\u0627\u0628\u0637 \u0627\u0644\u062a\u0635\u0627\u0644\u0628\u064a\u0629 \u0644\u064a\u0647 \u0645\u0634 \u0628\u064a\u0630\u0648\u0628.' },
  sh11:{ en:'The colour cycles for minutes and then stops. What has changed in the mixture by the end?',
         ar:'\u0627\u0644\u0644\u0648\u0646 \u0628\u064a\u0644\u0641 \u062f\u0642\u0627\u064a\u0642 \u0648\u0628\u0639\u062f\u064a\u0646 \u0628\u064a\u0642\u0641. \u0625\u064a\u0647 \u0627\u0644\u0644\u064a \u0627\u062a\u063a\u064a\u0651\u0631 \u0641\u064a \u0627\u0644\u062e\u0644\u064a\u0637 \u0641\u064a \u0627\u0644\u0622\u062e\u0631\u061f' },
  sh12:{ en:'One trick uses an indicator and the other a precipitate. How would you tell which is which with a filter?',
         ar:'\u062d\u064a\u0644\u0629 \u0628\u062a\u0633\u062a\u062e\u062f\u0645 \u0643\u0627\u0634\u0641 \u0648\u0627\u0644\u062a\u0627\u0646\u064a\u0629 \u062a\u0631\u0633\u064a\u0628. \u0625\u0632\u0627\u064a \u062a\u0641\u0631\u0651\u0642 \u0628\u064a\u0646\u0647\u0645 \u0628\u0648\u0631\u0642\u0629 \u062a\u0631\u0634\u064a\u062d\u061f' },
  sh13:{ en:'Write the one question that the last demonstration you watched left you with, and answer it in three lines.',
         ar:'\u0627\u0643\u062a\u0628 \u0627\u0644\u0633\u0624\u0627\u0644 \u0627\u0644\u0644\u064a \u0622\u062e\u0631 \u062a\u062c\u0631\u0628\u0629 \u0634\u0641\u062a\u0647\u0627 \u0633\u064a\u0628\u062a\u0647 \u0641\u064a\u0643\u060c \u0648\u062c\u0627\u0648\u0628 \u0639\u0644\u064a\u0647 \u0641\u064a \u062a\u0644\u0627\u062a \u0633\u0637\u0648\u0631.' }
});
Object.assign(PX.try, {
  sh01:{ links:[{r:'phet',task:{en:'Open the gas properties simulation and raise the temperature: watch pressure and volume.',ar:'\u0627\u0641\u062a\u062d \u0645\u062d\u0627\u0643\u0627\u0629 \u062e\u0635\u0627\u0626\u0635 \u0627\u0644\u063a\u0627\u0632 \u0648\u0627\u0631\u0641\u0639 \u0627\u0644\u062d\u0631\u0627\u0631\u0629: \u0634\u0648\u0641 \u0627\u0644\u0636\u063a\u0637 \u0648\u0627\u0644\u062d\u062c\u0645.'}}],
         today:{ en:'List three everyday reactions that are sped up by a catalyst (washing powder, car exhaust, your body).', ar:'\u0627\u0643\u062a\u0628 \u062a\u0644\u0627\u062a \u062a\u0641\u0627\u0639\u0644\u0627\u062a \u064a\u0648\u0645\u064a\u0629 \u0628\u064a\u0633\u0631\u0651\u0639\u0647\u0627 \u0643\u0627\u062a\u0627\u0644\u064a\u0632 (\u0645\u0633\u062d\u0648\u0642 \u063a\u0633\u064a\u0644\u060c \u0639\u0627\u062f\u0645 \u0639\u0631\u0628\u064a\u0629\u060c \u062c\u0633\u0645\u0643).' } },
  sh02:{ links:[{r:'phet',task:{en:'Balance the chlorate decomposition by hand, then check it in the simulation.',ar:'\u0648\u0627\u0632\u0646 \u062a\u062d\u0644\u0644 \u0627\u0644\u0643\u0644\u0648\u0631\u0627\u062a \u0628\u0625\u064a\u062f\u0643 \u0648\u0628\u0639\u062f\u064a\u0646 \u0631\u0627\u062c\u0639\u0647 \u0641\u064a \u0627\u0644\u0645\u062d\u0627\u0643\u0627\u0629.'}}],
         today:{ en:'Find one product at home labelled as an oxidiser and read its warnings.', ar:'\u0644\u0627\u0642\u064a \u0645\u0646\u062a\u062c \u0641\u064a \u0627\u0644\u0628\u064a\u062a \u0645\u0643\u062a\u0648\u0628 \u0639\u0644\u064a\u0647 \u0645\u0624\u0643\u0633\u062f \u0648\u0627\u0642\u0631\u0627 \u062a\u062d\u0630\u064a\u0631\u0627\u062a\u0647.' } },
  sh03:{ links:[{r:'wolfram',task:{en:'Compare the densities of copper, zinc and brass.',ar:'\u0642\u0627\u0631\u0646 \u0643\u062b\u0627\u0641\u0629 \u0627\u0644\u0646\u062d\u0627\u0633 \u0648\u0627\u0644\u0632\u0646\u0643 \u0648\u0627\u0644\u0646\u062d\u0627\u0633 \u0627\u0644\u0623\u0635\u0641\u0631.'}}],
         today:{ en:'Name three alloys you used today and the metals in each.', ar:'\u0633\u0645\u0651\u064a \u062a\u0644\u0627\u062a \u0633\u0628\u0627\u0626\u0643 \u0627\u0633\u062a\u062e\u062f\u0645\u062a\u0647\u0627 \u0627\u0644\u0646\u0647\u0627\u0631\u062f\u0629 \u0648\u0627\u0644\u0645\u0639\u0627\u062f\u0646 \u0627\u0644\u0644\u064a \u0641\u064a\u0647\u0627.' } },
  sh04:{ links:[{r:'wolfram',task:{en:'Look up the standard electrode potential of Ag+/Ag.',ar:'\u0634\u0648\u0641 \u062c\u0647\u062f \u0627\u0644\u0642\u0637\u0628 \u0627\u0644\u0642\u064a\u0627\u0633\u064a \u0644\u0640 Ag+/Ag.'}}],
         today:{ en:'Find a mirror at home and describe what makes its surface different from a shiny spoon.', ar:'\u0628\u0635 \u0639\u0644\u0649 \u0645\u0631\u0622\u0629 \u0641\u064a \u0627\u0644\u0628\u064a\u062a \u0648\u0648\u0635\u0641 \u0625\u064a\u0647 \u0627\u0644\u0644\u064a \u0628\u064a\u062e\u0644\u064a \u0633\u0637\u062d\u0647\u0627 \u0645\u062e\u062a\u0644\u0641 \u0639\u0646 \u0645\u0639\u0644\u0642\u0629 \u0644\u0627\u0645\u0639\u0629.' } },
  sh05:{ links:[{r:'phet',task:{en:'Use the pH simulation to test three household liquids.',ar:'\u0627\u0633\u062a\u062e\u062f\u0645 \u0645\u062d\u0627\u0643\u0627\u0629 pH \u0639\u0644\u0649 \u062a\u0644\u0627\u062a \u0633\u0648\u0627\u0626\u0644 \u0645\u0646 \u0627\u0644\u0628\u064a\u062a.'}}],
         today:{ en:'Test one household liquid with red cabbage water and write the colour you got.', ar:'\u0627\u062e\u062a\u0628\u0631 \u0633\u0627\u0626\u0644 \u0645\u0646 \u0627\u0644\u0628\u064a\u062a \u0628\u0645\u0627\u0621 \u0627\u0644\u0643\u0631\u0646\u0628 \u0627\u0644\u0623\u062d\u0645\u0631 \u0648\u0627\u0643\u062a\u0628 \u0627\u0644\u0644\u0648\u0646 \u0627\u0644\u0644\u064a \u0637\u0644\u0639.' } },
  sh06:{ links:[{r:'phet',task:{en:'Compare energy forms in the simulation: where does light come from without heat?',ar:'\u0642\u0627\u0631\u0646 \u0635\u0648\u0631 \u0627\u0644\u0637\u0627\u0642\u0629 \u0641\u064a \u0627\u0644\u0645\u062d\u0627\u0643\u0627\u0629: \u0627\u0644\u0636\u0648\u0621 \u0628\u064a\u064a\u062c\u064a \u0645\u0646\u064a\u0646 \u0628\u062f\u0648\u0646 \u062d\u0631\u0627\u0631\u0629\u061f'}}],
         today:{ en:'Find one cold light source in your home and one hot one, and say how you can tell.', ar:'\u0644\u0627\u0642\u064a \u0645\u0635\u062f\u0631 \u0636\u0648\u0621 \u0628\u0627\u0631\u062f \u0648\u0622\u062e\u0631 \u0633\u062e\u0646 \u0641\u064a \u0628\u064a\u062a\u0643 \u0648\u0642\u0648\u0644 \u0625\u0632\u0627\u064a \u062a\u0639\u0631\u0641 \u0627\u0644\u0641\u0631\u0642.' } },
  sh07:{ links:[{r:'wolfram',task:{en:'Type: decompose hydrogen peroxide and look up the catalyst.',ar:'\u0627\u0643\u062a\u0628: decompose hydrogen peroxide \u0648\u0634\u0648\u0641 \u0627\u0644\u0643\u0627\u062a\u0627\u0644\u064a\u0632.'}}],
         today:{ en:'Write the equation for peroxide decomposition from memory and balance it.', ar:'\u0627\u0643\u062a\u0628 \u0645\u0639\u0627\u062f\u0644\u0629 \u062a\u062d\u0644\u0644 \u0627\u0644\u0623\u0643\u0633\u062c\u064a\u0646 \u0645\u0646 \u0630\u0627\u0643\u0631\u062a\u0643 \u0648\u0648\u0627\u0632\u0646\u0647\u0627.' } },
  sh08:{ links:[{r:'wolfram',task:{en:'Compare the structures of stearic acid and oleic acid.',ar:'\u0642\u0627\u0631\u0646 \u062a\u0631\u0643\u064a\u0628 \u062d\u0645\u0636 \u0627\u0644\u0627\u0633\u062a\u064a\u0627\u0631\u064a\u0643 \u0648\u062d\u0645\u0636 \u0627\u0644\u0623\u0648\u0644\u064a\u0643.'}}],
         today:{ en:'Read the fat content label of one food and say whether it lists saturated or unsaturated fat.', ar:'\u0627\u0642\u0631\u0627 \u0628\u0637\u0627\u0642\u0629 \u0627\u0644\u062f\u0647\u0648\u0646 \u0644\u0645\u0646\u062a\u062c \u0648\u0642\u0644 \u0647\u0644 \u0645\u0643\u062a\u0648\u0628 \u0645\u0634\u0628\u0639 \u0648\u0644\u0627 \u063a\u064a\u0631 \u0645\u0634\u0628\u0639.' } },
  sh09:{ links:[{r:'phet',task:{en:'Use the neon lights simulation to compare emission colours.',ar:'\u0627\u0633\u062a\u062e\u062f\u0645 \u0645\u062d\u0627\u0643\u0627\u0629 \u0645\u0635\u0627\u0628\u064a\u062d \u0627\u0644\u0646\u064a\u0648\u0646 \u0644\u0645\u0642\u0627\u0631\u0646\u0629 \u0623\u0644\u0648\u0627\u0646 \u0627\u0644\u0627\u0646\u0628\u0639\u0627\u062b.'}}],
         today:{ en:'Note the colour of three different street lamps and guess the element.', ar:'\u0633\u062c\u0651\u0644 \u0644\u0648\u0646 \u062a\u0644\u0627\u062a \u0645\u0635\u0627\u0628\u064a\u062d \u0634\u0648\u0627\u0631\u0639 \u0645\u062e\u062a\u0644\u0641\u0629 \u0648\u062e\u0645\u0651\u0646 \u0627\u0644\u0639\u0646\u0635\u0631.' } },
  sh10:{ links:[{r:'wolfram',task:{en:'Look up the water absorbency of sodium polyacrylate.',ar:'\u0634\u0648\u0641 \u0642\u062f\u0631\u0629 \u0628\u0648\u0644\u064a \u0623\u0643\u0631\u064a\u0644\u0627\u062a \u0627\u0644\u0635\u0648\u062f\u064a\u0648\u0645 \u0639\u0644\u0649 \u0627\u0645\u062a\u0635\u0627\u0635 \u0627\u0644\u0645\u0627\u0621.'}}],
         today:{ en:'Take a used nappy apart (outside) and describe the gel you find.', ar:'\u0641\u0643\u0651 \u062d\u0641\u0627\u0636\u0629 \u0645\u0633\u062a\u0639\u0645\u0644\u0629 (\u0628\u0631\u0629 \u0627\u0644\u0628\u064a\u062a) \u0648\u0648\u0635\u0641 \u0627\u0644\u062c\u064a\u0644 \u0627\u0644\u0644\u064a \u0647\u062a\u0644\u0627\u0642\u064a\u0647.' } },
  sh11:{ links:[{r:'phet',task:{en:'Explore the reaction rates simulation and change concentration.',ar:'\u062c\u0631\u0651\u0628 \u0645\u062d\u0627\u0643\u0627\u0629 \u0633\u0631\u0639\u0629 \u0627\u0644\u062a\u0641\u0627\u0639\u0644 \u0648\u063a\u064a\u0651\u0631 \u0627\u0644\u062a\u0631\u0643\u064a\u0632.'}}],
         today:{ en:'Time a clock reaction video segment and note how long one colour cycle lasts.', ar:'\u0648\u0642\u0651\u062a \u0645\u0642\u0637\u0639 \u0645\u0646 \u0641\u064a\u062f\u064a\u0648 \u062a\u0641\u0627\u0639\u0644 \u0633\u0627\u0639\u0629 \u0648\u0633\u062c\u0651\u0644 \u0645\u062f\u0629 \u0627\u0644\u062f\u0648\u0631\u0629 \u0627\u0644\u0644\u0648\u0646\u064a\u0629.' } },
  sh12:{ links:[{r:'phet',task:{en:'Use the pH simulation to find where phenolphthalein changes colour.',ar:'\u0627\u0633\u062a\u062e\u062f\u0645 \u0645\u062d\u0627\u0643\u0627\u0629 pH \u0639\u0634\u0627\u0646 \u062a\u0644\u0627\u0642\u064a \u0639\u0646\u062f \u0623\u064a pH \u0628\u064a\u062a\u063a\u064a\u0631 \u0644\u0648\u0646 \u0627\u0644\u0641\u064a\u0646\u0648\u0644\u0641\u062b\u0627\u0644\u064a\u0646.'}}],
         today:{ en:'Make red cabbage indicator at home with supervision and test two safe liquids.', ar:'\u0627\u0639\u0645\u0644 \u0643\u0627\u0634\u0641 \u0643\u0631\u0646\u0628 \u0623\u062d\u0645\u0631 \u0641\u064a \u0627\u0644\u0628\u064a\u062a \u062a\u062d\u062a \u0625\u0634\u0631\u0627\u0641 \u0648\u0627\u062e\u062a\u0628\u0631 \u0633\u0627\u0626\u0644\u064a\u0646 \u0622\u0645\u0646\u064a\u0646.' } },
  sh13:{ links:[{r:'wolfram',task:{en:'Look up one public science demonstration and write the question it raises.',ar:'\u0634\u0648\u0641 \u0639\u0631\u0636 \u0639\u0644\u0645\u064a \u0639\u0627\u0645 \u0648\u0627\u0643\u062a\u0628 \u0627\u0644\u0633\u0624\u0627\u0644 \u0627\u0644\u0644\u064a \u0628\u064a\u062b\u064a\u0631\u0647.'}}],
         today:{ en:'Explain one demonstration from this track to someone at home in two minutes.', ar:'\u0627\u0634\u0631\u062d \u062a\u062c\u0631\u0628\u0629 \u0648\u0627\u062d\u062f\u0629 \u0645\u0646 \u0627\u0644\u0645\u0633\u0627\u0631 \u0644\u062d\u062f \u0641\u064a \u0627\u0644\u0628\u064a\u062a \u0641\u064a \u062f\u0642\u064a\u0642\u062a\u064a\u0646.' } }
});

/* Real photographs used on the site. Author, licence and source for every image. */
window.PX = window.PX || {};
PX.imgcredits = {
  sunflower:{ author:"Macdon", license:"CC0 1.0", source:"https://commons.wikimedia.org/wiki/File:%27ProCut_Plum%27_sunflower_IMG_4911.jpg", title:"Sunflower, Fibonacci spirals in the seed head", w:1200, h:1200 },
  abacus:{ author:"Syced", license:"CC0 1.0", source:"https://commons.wikimedia.org/wiki/File:Abacus_actually_in_use_at_kimono_shop_in_Otaru.jpg", title:"Abacus in daily use, Otaru, Japan", w:1200, h:900 },
  hall:{ author:"Anonymous (Wikimedia Commons)", license:"Public domain", source:"https://commons.wikimedia.org/wiki/File:Auditorium_-_amphith%C3%A9%C3%A2tres_de_l%27europe_ULg.JPG", title:"University lecture hall", w:1200, h:900 },
  chalk:{ author:"simpleinsomnia (Flickr)", license:"CC BY 2.0", source:"https://www.flickr.com/photos/95329455@N02/11125348744", title:"Students working an equation on a chalkboard", w:1023, h:748 },
  compass:{ author:"chimpwithcan (Flickr)", license:"CC BY 2.0", source:"https://www.flickr.com/photos/188454520@N02/49906792107", title:"Drawing a circle with a pair of compasses", w:799, h:558 },
  galaxy:{ author:"NASA Goddard Photo and Video (Flickr)", license:"CC BY 2.0", source:"https://live.staticflickr.com/7582/15618006994_03c516ff37_b.jpg", title:"Hubble panoramic view of a galaxy", w:1023, h:317 },
  chem:{ author:"Horia Varlan (Flickr)", license:"CC BY 2.0", source:"https://live.staticflickr.com/2777/4273968004_4a7b1490c0_b.jpg", title:"Test tubes and glassware in a chemistry lab", w:683, h:1024 },
  bio:{ author:"nimrlondon (Flickr)", license:"CC BY 2.0", source:"https://live.staticflickr.com/456/18705201343_c6c42b4482_b.jpg", title:"Histology slide under the microscope", w:975, h:1023 },
  gsci:{ author:"quinet (Flickr)", license:"CC BY 2.0", source:"https://live.staticflickr.com/4693/39127140021_ef69a2368b_b.jpg", title:"Antique scientific instrument", w:1024, h:683 },
  ai:{ author:"BotheredByBees (Flickr)", license:"CC BY 2.0", source:"https://live.staticflickr.com/2411/2389301860_8f9e7cb9e0_b.jpg", title:"Circuit board", w:1024, h:768 },
  flame:{ author:"Elisabeth Kac (Wikimedia Commons)", license:"CC BY 4.0", source:"https://commons.wikimedia.org/wiki/File:Blue_Flame.jpg", title:"Bunsen burner flame", w:1200, h:974 }
};
PX.imgs = {
  l01: {
    hero:'img/hall.webp',
    photos:[
      { k:'sunflower', src:'img/sunflower.webp', w:1200, h:1200, cap:{ en:'Sunflower seed head: two spiral families, 34 and 55.', ar:'\u0631\u0623\u0633 \u0639\u0628\u0651\u0627\u062f \u0627\u0644\u0634\u0645\u0633: \u0639\u0627\u0626\u0644\u062a\u0627\u0646 \u0645\u0646 \u0627\u0644\u062d\u0644\u0632\u0648\u0646\u0627\u062a\u060c \u0663\u0664 \u0648\u0665\u0665.' } },
      { k:'abacus', src:'img/abacus.webp', w:1200, h:900, cap:{ en:'Abacus in daily use, Otaru, Japan.', ar:'\u0645\u0639\u062f\u0627\u062f \u0645\u0633\u062a\u062e\u062f\u0645 \u0641\u0639\u0644\u064a\u064b\u0627 \u0641\u064a \u0645\u062d\u0644 \u0628\u0623\u0648\u062a\u0627\u0631\u0648\u060c \u0627\u0644\u064a\u0627\u0628\u0627\u0646.' } },
      { k:'chalk', src:'img/chalk.webp', w:1023, h:748, cap:{ en:'An equation worked through on a chalkboard.', ar:'\u0645\u0639\u0627\u062f\u0644\u0629 \u0628\u062a\u062a\u062d\u0644 \u0639\u0644\u0649 \u0627\u0644\u0633\u0628\u0648\u0631\u0629 \u062e\u0637\u0648\u0629 \u0628\u062e\u0637\u0648\u0629.' } },
      { k:'compass', src:'img/compass.webp', w:799, h:558, cap:{ en:'Compasses drawing a circle you can repeat exactly.', ar:'\u0641\u0631\u062c\u0627\u0631 \u0628\u064a\u0631\u0633\u0645 \u062f\u0627\u064a\u0631\u0629 \u062a\u0642\u062f\u0631 \u062a\u0643\u0631\u0631\u0647\u0627 \u0628\u0627\u0644\u0638\u0628\u0637.' } }
    ]
  }
};

window.PX = window.PX || {};
PX.subjectImgs = {"math": "chalk", "phys": "galaxy", "chem": "chem", "bio": "bio", "phil": "hall", "gsci": "gsci", "ai": "ai", "lab": "flame"};

window.PX = window.PX || {};
PX.sets = [
  {
    id:'ps1', week:1, title:{ en:'Problem Set 1 \u2014 Number sense: the four operations', ar:'\u0645\u062c\u0645\u0648\u0639\u0629 \u0645\u0633\u0627\u0626\u0644 \u0661 \u2014 \u0627\u0644\u062d\u0633 \u0627\u0644\u0639\u062f\u062f\u064a: \u0627\u0644\u0639\u0645\u0644\u064a\u0627\u062a \u0627\u0644\u0623\u0631\u0628\u0639' },
    covers:['l01','l02','l03','l04','l05'],
    intro:{ en:'Six questions, 1 mark each. Write only the answer in the box. The model answer appears after you submit.',
            ar:'\u0633\u062a \u0623\u0633\u0626\u0644\u0629\u060c \u062f\u0631\u062c\u0629 \u0644\u0643\u0644 \u0633\u0624\u0627\u0644. \u0627\u0643\u062a\u0628 \u0627\u0644\u0625\u062c\u0627\u0628\u0629 \u0628\u0633 \u0641\u064a \u0627\u0644\u0635\u0646\u062f\u0648\u0642\u060c \u0648\u0646\u0645\u0648\u0630\u062c \u0627\u0644\u0625\u062c\u0627\u0628\u0629 \u0628\u064a\u0638\u0647\u0631 \u0628\u0639\u062f \u0627\u0644\u062a\u0633\u0644\u064a\u0645.' },
    qs:[
      { q:'Compute 68 + 27.', accept:['95'], model:'8 + 7 = 15, write 5 carry 1; 6 + 2 + 1 = 9, so 95.' },
      { q:'Compute 84 \u2212 57.', accept:['27'], model:'Borrow: 14 \u2212 7 = 7; 7 \u2212 5 = 2, giving 27. Check 27 + 57 = 84.' },
      { q:'Compute 45 \u00f7 6. Give quotient and remainder as "q r".', accept:['7 r 3','7r3','7 remainder 3'], model:'6 \u00d7 7 = 42 and 45 \u2212 42 = 3, so 7 remainder 3.' },
      { q:'Write 23/6 as a mixed number (form: a b/c).', accept:['3 5/6','3 5/6'], model:'23 \u00f7 6 = 3 remainder 5, so 3 5/6.' },
      { q:'Round 8,647 to the nearest hundred.', accept:['8600','8,600'], model:'The tens digit is 4, so round down: 8,600.' },
      { q:'Write 0.6 as a fraction in simplest form.', accept:['3/5'], model:'0.6 = 6/10 = 3/5.' }
    ]
  },
  {
    id:'ps2', week:2, title:{ en:'Problem Set 2 \u2014 Percentages, conversions and the distributive property', ar:'\u0645\u062c\u0645\u0648\u0639\u0629 \u0645\u0633\u0627\u0626\u0644 \u0662 \u2014 \u0627\u0644\u0646\u0633\u0628 \u0648\u0627\u0644\u062a\u062d\u0648\u064a\u0644\u0627\u062a \u0648\u0627\u0644\u062a\u0648\u0632\u064a\u0639' },
    covers:['l06','l07','l08','l09','l10'],
    intro:{ en:'Six questions, 1 mark each. Simplify where you can.',
            ar:'\u0633\u062a \u0623\u0633\u0626\u0644\u0629\u060c \u062f\u0631\u062c\u0629 \u0644\u0643\u0644 \u0633\u0624\u0627\u0644. \u0628\u0633\u0651\u0637 \u0625\u062c\u0627\u0628\u062a\u0643 \u0644\u0648 \u062a\u0642\u062f\u0631.' },
    qs:[
      { q:'Compute 0.6 \u00d7 0.5.', accept:['0.3','.3','0.30'], model:'6 \u00d7 5 = 30 with two decimal places: 0.30 = 0.3.' },
      { q:'Compute 7.2 \u00f7 10.', accept:['0.72','.72'], model:'Dividing by 10 moves the decimal point one place left: 0.72.' },
      { q:'What is 20% of 150?', accept:['30'], model:'0.20 \u00d7 150 = 30.' },
      { q:'A price falls from 80 to 60. Give the percentage decrease (number only).', accept:['25','25%'], model:'(80 \u2212 60)/80 = 0.25 = 25%.' },
      { q:'Compute 5,000 \u2212 2,736.', accept:['2264','2,264'], model:'Borrowing through the zeros gives 2,264. Check 2,264 + 2,736 = 5,000.' },
      { q:'Use the distributive property: 8 \u00d7 99.', accept:['792'], model:'8 \u00d7 100 \u2212 8 = 800 \u2212 8 = 792.' }
    ]
  }
];

window.PX = window.PX || {};
PX.project = {
  id:'proj1',
  phase:{ en:'Phase 01', ar:'\u0627\u0644\u0645\u0631\u062d\u0644\u0629 \u0660\u0661' },
  title:{ en:'Project \u2014 Measure your own week with real numbers', ar:'\u0627\u0644\u0645\u0634\u0631\u0648\u0639 \u2014 \u0642\u0650\u0633 \u0623\u0633\u0628\u0648\u0639\u0643 \u0628\u0623\u0631\u0642\u0627\u0645 \u062d\u0642\u064a\u0642\u064a\u0629' },
  brief:{
    en:[
      'Record one week of a real quantity you care about: money spent, minutes of study, steps walked, or hours of sleep. One row per day, seven rows.',
      'Compute the total, the mean, the median, the range, and the percentage of your target for the week.',
      'Make one change for a second week (a budget cap, a study target) and record it the same way.',
      'Deliver a 3\u20135 page report (or a slide deck, or a spreadsheet with a summary tab) comparing the two weeks with a table and one chart. State what the numbers do not tell you.'
    ],
    ar:[
      '\u0633\u062c\u0651\u0644 \u0623\u0633\u0628\u0648\u0639 \u0643\u0627\u0645\u0644 \u0644\u0643\u0645\u064a\u0629 \u062d\u0642\u064a\u0642\u064a\u0629 \u062a\u0647\u0645\u0643: \u0641\u0644\u0648\u0633 \u0627\u062a\u0635\u0631\u0641\u062a\u060c \u062f\u0642\u0627\u064a\u0642 \u0645\u0630\u0627\u0643\u0631\u0629\u060c \u062e\u0637\u0648\u0627\u062a \u0645\u0634\u064a\u062a\u060c \u0623\u0648 \u0633\u0627\u0639\u0627\u062a \u0646\u0648\u0645. \u0635\u0641 \u0648\u0627\u062d\u062f \u0644\u0643\u0644 \u064a\u0648\u0645\u060c \u0667 \u0635\u0641\u0648\u0641.',
      '\u0627\u062d\u0633\u0628 \u0627\u0644\u0645\u062c\u0645\u0648\u0639\u060c \u0648\u0627\u0644\u0645\u062a\u0648\u0633\u0637\u060c \u0648\u0627\u0644\u0648\u0633\u064a\u0637\u060c \u0648\u0627\u0644\u0645\u062f\u0649\u060c \u0648\u0646\u0633\u0628\u0629 \u0625\u0646\u062c\u0627\u0632\u0643 \u0645\u0646 \u0647\u062f\u0641 \u0627\u0644\u0623\u0633\u0628\u0648\u0639.',
      '\u0627\u0639\u0645\u0644 \u062a\u063a\u064a\u064a\u0631 \u0648\u0627\u062d\u062f \u0641\u064a \u0627\u0644\u0623\u0633\u0628\u0648\u0639 \u0627\u0644\u062a\u0627\u0646\u064a (\u0633\u0642\u0641 \u0645\u0635\u0631\u0648\u0641 \u0623\u0648 \u0647\u062f\u0641 \u0645\u0630\u0627\u0643\u0631\u0629) \u0648\u0633\u062c\u0651\u0644\u0647 \u0628\u0646\u0641\u0633 \u0627\u0644\u0637\u0631\u064a\u0642\u0629.',
      '\u0633\u0644\u0651\u0645 \u062a\u0642\u0631\u064a\u0631 \u0663\u2013\u0665 \u0635\u0641\u062d\u0627\u062a (\u0623\u0648 \u0639\u0631\u0636\u060c \u0623\u0648 \u0634\u064a\u062a \u0641\u064a\u0647 \u062a\u0627\u0628 \u0645\u0644\u062e\u0635) \u0628\u064a\u0642\u0627\u0631\u0646 \u0627\u0644\u0623\u0633\u0628\u0648\u0639\u064a\u0646 \u0628\u062c\u062f\u0648\u0644 \u0648\u0631\u0633\u0645 \u0648\u0627\u062d\u062f\u060c \u0648\u0642\u0648\u0644 \u0627\u0644\u0623\u0631\u0642\u0627\u0645 \u0645\u0634 \u0628\u062a\u0642\u0648\u0644\u0647 \u0625\u064a\u0647.'
    ]
  },
  deliverable:{ en:'Report (PDF), slide deck or spreadsheet + one chart + a 150-word reflection.', ar:'\u062a\u0642\u0631\u064a\u0631 PDF \u0623\u0648 \u0639\u0631\u0636 \u0623\u0648 \u0634\u064a\u062a + \u0631\u0633\u0645 \u0648\u0627\u062d\u062f + \u062a\u0623\u0645\u0644 \u0661\u0665\u0660 \u0643\u0644\u0645\u0629.' },
  rubric:[
    { id:'r1', w:4, c:{ en:'Data recorded completely and honestly, with units', ar:'\u0627\u0644\u0628\u064a\u0627\u0646\u0627\u062a \u0645\u0633\u062c\u0651\u0644\u0629 \u0643\u0627\u0645\u0644\u0629 \u0648\u0628\u0623\u0645\u0627\u0646\u0629 \u0648\u0645\u0639\u0627\u0647\u0627 \u0627\u0644\u0648\u062d\u062f\u0627\u062a' } },
    { id:'r2', w:4, c:{ en:'Correct totals, mean, median, range and percentages', ar:'\u0635\u062d\u0629 \u0627\u0644\u0645\u062c\u0645\u0648\u0639 \u0648\u0627\u0644\u0645\u062a\u0648\u0633\u0637 \u0648\u0627\u0644\u0648\u0633\u064a\u0637 \u0648\u0627\u0644\u0645\u062f\u0649 \u0648\u0627\u0644\u0646\u0633\u0628' } },
    { id:'r3', w:4, c:{ en:'Comparison between the two weeks interpreted correctly', ar:'\u0645\u0642\u0627\u0631\u0646\u0629 \u0627\u0644\u0623\u0633\u0628\u0648\u0639\u064a\u0646 \u0648\u062a\u0641\u0633\u064a\u0631\u0647\u0627 \u0635\u062d' } },
    { id:'r4', w:4, c:{ en:'Chart is clear, labelled and honest about scale', ar:'\u0627\u0644\u0631\u0633\u0645 \u0648\u0627\u0636\u062d \u0648\u0645\u0633\u0645\u0651\u0649 \u0648\u0635\u0627\u062f\u0642 \u0641\u064a \u0627\u0644\u0645\u0642\u064a\u0627\u0633' } },
    { id:'r5', w:4, c:{ en:'Reflection on limits of the numbers and the next question', ar:'\u062a\u0623\u0645\u0644 \u0641\u064a \u062d\u062f\u0648\u062f \u0627\u0644\u0623\u0631\u0642\u0627\u0645 \u0648\u0627\u0644\u0633\u0624\u0627\u0644 \u0627\u0644\u062a\u0627\u0644\u064a' } }
  ],
  total:20
};
