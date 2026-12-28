/* Think questions + Try-it tasks for every unit that did not have them yet. */
window.PX = window.PX || {};
PX.think = PX.think || {}; PX.try = PX.try || {};
Object.assign(PX.think, {
  l17:{ en:'Find the LCM of 12 and 18 two ways: by listing multiples and by prime factorization. Which is faster, and why do both give the same number?',
        ar:'\u0644\u0627\u0642\u064a \u0627\u0644\u0645\u0636\u0627\u0639\u0641 \u0627\u0644\u0645\u0634\u062a\u0631\u0643 \u0627\u0644\u0623\u0635\u063a\u0631 \u0644\u0640\u0661\u0662 \u0648\u0661\u0668 \u0628\u0637\u0631\u064a\u0642\u062a\u064a\u0646: \u0628\u0633\u0631\u062f \u0627\u0644\u0645\u0636\u0627\u0639\u0641\u0627\u062a \u0648\u0628\u0627\u0644\u062a\u062d\u0644\u064a\u0644 \u0644\u0639\u0648\u0627\u0645\u0644 \u0623\u0648\u0644\u064a\u0629. \u0623\u0646\u0647\u064a \u0623\u0633\u0631\u0639\u060c \u0648\u0644\u064a\u0647 \u0627\u0644\u0627\u062a\u0646\u064a\u0646 \u0628\u064a\u062f\u0651\u0648\u0627 \u0646\u0641\u0633 \u0627\u0644\u0631\u0642\u0645\u061f' },
  l18:{ en:'Why does dividing by the GCF turn a fraction into its simplest form in one step?',
        ar:'\u0644\u064a\u0647 \u0627\u0644\u0642\u0633\u0645\u0629 \u0639\u0644\u0649 \u0627\u0644\u0639\u0627\u0645\u0644 \u0627\u0644\u0645\u0634\u062a\u0631\u0643 \u0627\u0644\u0623\u0643\u0628\u0631 \u0628\u062a\u062d\u0648\u0651\u0644 \u0627\u0644\u0643\u0633\u0631 \u0644\u0623\u0628\u0633\u0637 \u0635\u0648\u0631\u0629 \u0641\u064a \u062e\u0637\u0648\u0629 \u0648\u0627\u062d\u062f\u0629\u061f' },
  l19:{ en:'Explain why 1/2 + 1/3 is not 2/5, using a drawing or a story about slices of bread.',
        ar:'\u0627\u0634\u0631\u062d \u0644\u064a\u0647 \u0661/\u0662 + \u0661/\u0663 \u0645\u0634 \u0662/\u0665\u060c \u0628\u0631\u0633\u0645\u0629 \u0623\u0648 \u062d\u0643\u0627\u064a\u0629 \u0639\u0646 \u0634\u0631\u0627\u0626\u062d \u0627\u0644\u0639\u064a\u0634.' },
  l20:{ en:'Why is dividing by 1/2 the same as multiplying by 2? Give a real example with quantities.',
        ar:'\u0644\u064a\u0647 \u0627\u0644\u0642\u0633\u0645\u0629 \u0639\u0644\u0649 \u0661/\u0662 \u0632\u064a \u0627\u0644\u0636\u0631\u0628 \u0641\u064a \u0662\u061f \u0627\u062f\u0651\u064a \u0645\u062b\u0627\u0644 \u062d\u0642\u064a\u0642\u064a \u0628\u0643\u0645\u064a\u0627\u062a.' },
  l21:{ en:'Give a data set of five numbers where the mean is much larger than the median, and explain what makes them differ.',
        ar:'\u0627\u062f\u0651\u064a \u062e\u0645\u0633\u0629 \u0623\u0631\u0642\u0627\u0645 \u0627\u0644\u0645\u062a\u0648\u0633\u0637 \u0641\u064a\u0647\u0627 \u0623\u0643\u0628\u0631 \u0628\u0643\u062a\u064a\u0631 \u0645\u0646 \u0627\u0644\u0648\u0633\u064a\u0637\u060c \u0648\u0627\u0634\u0631\u062d \u0625\u064a\u0647 \u0627\u0644\u0644\u064a \u0628\u064a\u062e\u0644\u064a\u0647\u0645 \u064a\u062e\u062a\u0644\u0641\u0648\u0627.' },
  l22:{ en:'A taxi charges 5 plus 3 per kilometre. Write the cost for k kilometres as an expression, and say what the 5 and the 3 mean.',
        ar:'\u062a\u0627\u0643\u0633\u064a \u0628\u064a\u0627\u062e\u062f \u0665 \u0632\u0627\u0626\u062f \u0663 \u0644\u0643\u0644 \u0643\u064a\u0644\u0648\u0645\u062a\u0631. \u0627\u0643\u062a\u0628 \u0627\u0644\u062a\u0643\u0644\u0641\u0629 \u0644\u0640 k \u0643\u064a\u0644\u0648\u0645\u062a\u0631 \u0643\u062a\u0639\u0628\u064a\u0631\u060c \u0648\u0642\u0648\u0644 \u0627\u0644\u0640\u0665 \u0648\u0627\u0644\u0640\u0663 \u0645\u0639\u0646\u0627\u0647\u0645 \u0625\u064a\u0647.' },
  l23:{ en:'Which number property lets you compute 4 \u00d7 27 \u00d7 25 quickly? Write the steps you used.',
        ar:'\u0623\u0646\u0647\u064a \u062e\u0627\u0635\u064a\u0629 \u0623\u0639\u062f\u0627\u062f \u0628\u062a\u062e\u0644\u064a\u0643 \u062a\u062d\u0633\u0628 \u0664 \u00d7 \u0662\u0667 \u00d7 \u0662\u0665 \u0628\u0633\u0631\u0639\u0629\u061f \u0627\u0643\u062a\u0628 \u0627\u0644\u062e\u0637\u0648\u0627\u062a \u0627\u0644\u0644\u064a \u0627\u0633\u062a\u062e\u062f\u0645\u062a\u0647\u0627.' },
  l24:{ en:'Solve 3x + 7 = 25 and explain why each step keeps the two sides equal.',
        ar:'\u062d\u0644 3x + 7 = 25 \u0648\u0627\u0634\u0631\u062d \u0644\u064a\u0647 \u0643\u0644 \u062e\u0637\u0648\u0629 \u0628\u062a\u062d\u0627\u0641\u0638 \u0639\u0644\u0649 \u062a\u0633\u0627\u0648\u064a \u0627\u0644\u0637\u0631\u0641\u064a\u0646.' },
  m01:{ en:'Take one argument you read today and rewrite it in the form "premises therefore conclusion". Is it valid?',
        ar:'\u062e\u062f \u062d\u062c\u0629 \u0642\u0631\u064a\u062a\u0647\u0627 \u0627\u0644\u0646\u0647\u0627\u0631\u062f\u0629 \u0648\u0627\u0643\u062a\u0628\u0647\u0627 \u0639\u0644\u0649 \u0634\u0643\u0644 \u00ab\u0645\u0642\u062f\u0645\u0627\u062a \u0625\u0630\u0646 \u0646\u062a\u064a\u062c\u0629\u00bb. \u0647\u0644 \u0647\u064a \u0635\u062d\u064a\u062d\u0629 \u0635\u0648\u0631\u064a\u064b\u0627\u061f' },
  m02:{ en:'Write the negation of "all students passed" and of "if it rains, the ground is wet".',
        ar:'\u0627\u0643\u062a\u0628 \u0646\u0641\u064a \u00ab\u0643\u0644 \u0627\u0644\u0637\u0644\u0628\u0629 \u0646\u062c\u062d\u0648\u0627\u00bb \u0648\u0646\u0641\u064a \u00ab\u0644\u0648 \u0645\u0637\u0631\u062a \u0627\u0644\u0623\u0631\u0636 \u062a\u0628\u062a\u0644\u00bb.' },
  m03:{ en:'Turn "some birds cannot fly" into a statement about all birds, and check the two forms say the same thing.',
        ar:'\u062d\u0648\u0651\u0644 \u00ab\u0628\u0639\u0636 \u0627\u0644\u0637\u064a\u0648\u0631 \u0645\u0634 \u0628\u062a\u0637\u064a\u0631\u00bb \u0644\u062c\u0645\u0644\u0629 \u0639\u0646 \u0643\u0644 \u0627\u0644\u0637\u064a\u0648\u0631\u060c \u0648\u062a\u0623\u0643\u062f \u0625\u0646 \u0627\u0644\u0635\u064a\u063a\u062a\u064a\u0646 \u0628\u064a\u0642\u0648\u0644\u0648\u0627 \u0646\u0641\u0633 \u0627\u0644\u062d\u0627\u062c\u0629.' },
  m06:{ en:'Find a graph in a news story this week and say what its axes are, whether it starts at zero, and what it wants you to feel.',
        ar:'\u0644\u0627\u0642\u064a \u0631\u0633\u0645 \u0628\u064a\u0627\u0646\u064a \u0641\u064a \u062e\u0628\u0631 \u0627\u0644\u0623\u0633\u0628\u0648\u0639 \u062f\u0647 \u0648\u0642\u0648\u0644 \u0645\u062d\u0627\u0648\u0631\u0647 \u0625\u064a\u0647\u060c \u0648\u0647\u0644 \u0628\u064a\u0628\u062f\u0623 \u0645\u0646 \u0635\u0641\u0631\u060c \u0648\u0639\u0627\u064a\u0632 \u064a\u062e\u0644\u064a\u0643 \u062a\u062d\u0633 \u0628\u0625\u064a\u0647.' },
  o01:{ en:'Alain Goriely argues mathematics changed when machines entered it. Write one thing that stays human in mathematics, and defend it.',
        ar:'\u0623\u0644\u0627\u0646 \u062c\u0648\u0631\u064a\u0644\u0644\u064a \u0628\u064a\u0642\u0648\u0644 \u0625\u0646 \u0627\u0644\u0631\u064a\u0627\u0636\u064a\u0627\u062a \u0627\u062a\u063a\u064a\u0631\u062a \u0644\u0645\u0627 \u062f\u062e\u0644\u062a\u0647\u0627 \u0627\u0644\u0622\u0644\u0627\u062a. \u0627\u0643\u062a\u0628 \u062d\u0627\u062c\u0629 \u0648\u0627\u062d\u062f\u0629 \u0628\u062a\u0641\u0636\u0644 \u0625\u0646\u0633\u0627\u0646\u064a\u0629 \u0641\u064a \u0627\u0644\u0631\u064a\u0627\u0636\u064a\u0627\u062a\u060c \u0648\u062f\u0627\u0641\u0639 \u0639\u0646\u0647\u0627.' },
  o02:{ en:'Name one place where mathematics appears in biology, and describe the pattern it describes.',
        ar:'\u0633\u0645\u0651\u064a \u0645\u0648\u0636\u0639 \u0648\u0627\u062d\u062f \u0628\u062a\u0638\u0647\u0631 \u0641\u064a\u0647 \u0627\u0644\u0631\u064a\u0627\u0636\u064a\u0627\u062a \u0641\u064a \u0627\u0644\u0623\u062d\u064a\u0627\u0621\u060c \u0648\u0648\u0635\u0641 \u0627\u0644\u0646\u0645\u0637 \u0627\u0644\u0644\u064a \u0628\u062a\u0648\u0635\u0641\u0647.' },
  o03:{ en:'Riemann hypothesis: state in one sentence what it claims, and why a proof would matter outside mathematics.',
        ar:'\u0641\u0631\u0636\u064a\u0629 \u0631\u064a\u0645\u0627\u0646: \u0627\u0643\u062a\u0628 \u0641\u064a \u062c\u0645\u0644\u0629 \u0648\u0627\u062d\u062f\u0629 \u0628\u062a\u0642\u0648\u0644 \u0625\u064a\u0647\u060c \u0648\u0644\u064a\u0647 \u0625\u062b\u0628\u0627\u062a\u0647\u0627 \u0645\u0647\u0645 \u0628\u0631\u0647 \u0627\u0644\u0631\u064a\u0627\u0636\u064a\u0627\u062a.' }
});
Object.assign(PX.try, {
  l17:{ links:[{r:'wolfram',task:{en:'Type: lcm 12, 18 and compare with your two methods.',ar:'\u0627\u0643\u062a\u0628 lcm 12, 18 \u0648\u0642\u0627\u0631\u0646 \u0628\u0637\u0631\u064a\u0642\u062a\u064a\u0643.'}}],
        today:{ en:'Find two events in your week that repeat on different cycles and work out when they next coincide.', ar:'\u0644\u0627\u0642\u064a \u062d\u062f\u062b\u064a\u0646 \u0641\u064a \u0623\u0633\u0628\u0648\u0639\u0643 \u0628\u064a\u062a\u0643\u0631\u0631\u0648\u0627 \u0628\u062f\u0648\u0631\u0627\u062a \u0645\u062e\u062a\u0644\u0641\u0629 \u0648\u0627\u062d\u0633\u0628 \u0625\u0645\u062a\u0649 \u0647\u064a\u062a\u0642\u0627\u0628\u0644\u0648\u0627 \u062a\u0627\u0646\u064a.' } },
  l18:{ links:[{r:'wolfram',task:{en:'Type: gcd 84, 120 and simplify 84/120 with it.',ar:'\u0627\u0643\u062a\u0628 gcd 84, 120 \u0648\u0628\u0633\u0651\u0637 84/120 \u0628\u064a\u0647.'}}],
        today:{ en:'Simplify three fractions you meet today (a price, a recipe, a discount) by hand.', ar:'\u0628\u0633\u0651\u0637 \u062a\u0644\u0627\u062a \u0643\u0633\u0648\u0631 \u062a\u0642\u0627\u0628\u0644\u0647\u0627 \u0627\u0644\u0646\u0647\u0627\u0631\u062f\u0629 (\u0633\u0639\u0631\u060c \u0648\u0635\u0641\u0629\u060c \u062e\u0635\u0645) \u0628\u0625\u064a\u062f\u0643.' } },
  l19:{ links:[{r:'geogebra',task:{en:'Draw 1/2 and 1/3 as bars and add them visually.',ar:'\u0627\u0631\u0633\u0645 \u0661/\u0662 \u0648\u0661/\u0663 \u0643\u0623\u0639\u0645\u062f\u0629 \u0648\u0627\u062c\u0645\u0639\u0647\u0645 \u0628\u0635\u0631\u064a\u064b\u0627.'}}],
        today:{ en:'Add two fractions from a recipe by hand and check the total with a calculator.', ar:'\u0627\u062c\u0645\u0639 \u0643\u0633\u0631\u064a\u0646 \u0645\u0646 \u0648\u0635\u0641\u0629 \u0628\u0625\u064a\u062f\u0643 \u0648\u0631\u0627\u062c\u0639 \u0627\u0644\u0645\u062c\u0645\u0648\u0639 \u0628\u0627\u0644\u062d\u0627\u0633\u0628\u0629.' } },
  l20:{ links:[{r:'wolfram',task:{en:'Type: (3/4)/(1/2) and explain the result with a picture.',ar:'\u0627\u0643\u062a\u0628 (3/4)/(1/2) \u0648\u0627\u0634\u0631\u062d \u0627\u0644\u0646\u0627\u062a\u062c \u0628\u0631\u0633\u0645\u0629.'}}],
        today:{ en:'Halve a recipe that uses 3/4 cup, and write the new amount as a fraction.', ar:'\u0646\u0635\u0651\u0641 \u0648\u0635\u0641\u0629 \u0641\u064a\u0647\u0627 \u0663/\u0664 \u0643\u0648\u0628\u060c \u0648\u0627\u0643\u062a\u0628 \u0627\u0644\u0643\u0645\u064a\u0629 \u0627\u0644\u062c\u062f\u064a\u062f\u0629 \u0643\u0643\u0633\u0631.' } },
  l21:{ links:[{r:'wolfram',task:{en:'Enter five numbers and compare mean, median and mode.',ar:'\u0623\u062f\u062e\u0644 \u062e\u0645\u0633\u0629 \u0623\u0631\u0642\u0627\u0645 \u0648\u0642\u0627\u0631\u0646 \u0627\u0644\u0645\u062a\u0648\u0633\u0637 \u0648\u0627\u0644\u0648\u0633\u064a\u0637 \u0648\u0627\u0644\u0645\u0646\u0648\u0627\u0644.'}}],
        today:{ en:'Take one average you saw in the news and ask whether the median would tell a different story.', ar:'\u062e\u062f \u0645\u062a\u0648\u0633\u0637 \u0634\u0641\u062a\u0647 \u0641\u064a \u0627\u0644\u0623\u062e\u0628\u0627\u0631 \u0648\u0627\u0633\u0623\u0644 \u0647\u0644 \u0627\u0644\u0648\u0633\u064a\u0637 \u0647\u064a\u062d\u0643\u064a \u062d\u0643\u0627\u064a\u0629 \u0645\u062e\u062a\u0644\u0641\u0629.' } },
  l22:{ links:[{r:'geogebra',task:{en:'Plot y = 5 + 3x and read the cost at 10 km from the graph.',ar:'\u0627\u0631\u0633\u0645 y = 5 + 3x \u0648\u0627\u0642\u0631\u0623 \u0627\u0644\u062a\u0643\u0644\u0641\u0629 \u0639\u0646\u062f \u0661\u0660 \u0643\u0645 \u0645\u0646 \u0627\u0644\u0631\u0633\u0645.'}}],
        today:{ en:'Write one daily cost as an expression with a fixed part and a per-unit part.', ar:'\u0627\u0643\u062a\u0628 \u062a\u0643\u0644\u0641\u0629 \u064a\u0648\u0645\u064a\u0629 \u0643\u062a\u0639\u0628\u064a\u0631 \u0641\u064a\u0647 \u062c\u0632\u0621 \u062b\u0627\u0628\u062a \u0648\u062c\u0632\u0621 \u0644\u0643\u0644 \u0648\u062d\u062f\u0629.' } },
  l23:{ links:[{r:'wolfram',task:{en:'Type: 4*27*25 and then 4*25*27 to see the same answer.',ar:'\u0627\u0643\u062a\u0628 4*27*25 \u0648\u0628\u0639\u062f\u064a\u0646 4*25*27 \u062a\u0634\u0648\u0641 \u0646\u0641\u0633 \u0627\u0644\u0646\u0627\u062a\u062c.'}}],
        today:{ en:'Use one property to compute a shopping total in your head, then check it.', ar:'\u0627\u0633\u062a\u062e\u062f\u0645 \u062e\u0627\u0635\u064a\u0629 \u0648\u0627\u062d\u062f\u0629 \u0644\u062a\u062d\u0633\u0628 \u0645\u062c\u0645\u0648\u0639 \u0645\u0634\u062a\u0631\u064a\u0627\u062a\u0627\u062a \u0641\u064a \u062f\u0645\u0627\u063a\u0643\u060c \u0648\u0628\u0639\u062f\u064a\u0646 \u0631\u0627\u062c\u0639\u0647.' } },
  l24:{ links:[{r:'wolfram',task:{en:'Type: solve 3x+7=25 and compare with your steps.',ar:'\u0627\u0643\u062a\u0628 solve 3x+7=25 \u0648\u0642\u0627\u0631\u0646 \u0628\u062e\u0637\u0648\u0627\u062a\u0643.'}},{r:'geogebra',task:{en:'Plot both sides of the equation and find where they cross.',ar:'\u0627\u0631\u0633\u0645 \u0637\u0631\u0641\u064a \u0627\u0644\u0645\u0639\u0627\u062f\u0644\u0629 \u0648\u0644\u0627\u0642\u064a \u0646\u0642\u0637\u0629 \u062a\u0642\u0627\u0637\u0639\u0647\u0645.'}}],
        today:{ en:'Write one situation from your day as an equation with an unknown, then solve it.', ar:'\u0627\u0643\u062a\u0628 \u0645\u0648\u0642\u0641 \u0645\u0646 \u064a\u0648\u0645\u0643 \u0643\u0645\u0639\u0627\u062f\u0644\u0629 \u0641\u064a\u0647\u0627 \u0645\u062c\u0647\u0648\u0644\u060c \u0648\u0628\u0639\u062f\u064a\u0646 \u062d\u0644\u0647\u0627.' } },
  m01:{ links:[{r:'wolfram',task:{en:'Test a conditional and its converse on a simple example.',ar:'\u0627\u062e\u062a\u0628\u0631 \u062c\u0645\u0644\u0629 \u0634\u0631\u0637\u064a\u0629 \u0648\u0639\u0643\u0633\u0647\u0627 \u0639\u0644\u0649 \u0645\u062b\u0627\u0644 \u0628\u0633\u064a\u0637.'}}],
        today:{ en:'Write down one claim you accepted today and the premise it actually rested on.', ar:'\u0627\u0643\u062a\u0628 \u0627\u062f\u0639\u0627\u0621 \u0642\u0628\u0644\u062a\u0647 \u0627\u0644\u0646\u0647\u0627\u0631\u062f\u0629 \u0648\u0627\u0644\u0645\u0642\u062f\u0645\u0629 \u0627\u0644\u0644\u064a \u0643\u0627\u0646 \u0642\u0627\u064a\u0645 \u0639\u0644\u064a\u0647\u0627 \u0641\u0639\u0644\u0627\u064b.' } },
  m02:{ links:[{r:'wolfram',task:{en:'Check De Morgan with a truth table by hand, then verify one case.',ar:'\u062a\u062d\u0642\u0642 \u0645\u0646 \u062f\u064a \u0645\u0648\u0631\u062c\u0627\u0646 \u0628\u062c\u062f\u0648\u0644 \u0635\u0648\u0627\u0628 \u0628\u0625\u064a\u062f\u0643\u060c \u0648\u0628\u0639\u062f\u064a\u0646 \u0631\u0627\u062c\u0639 \u062d\u0627\u0644\u0629 \u0648\u0627\u062d\u062f\u0629.'}}],
        today:{ en:'Rewrite one instruction you gave someone so it cannot be misread.', ar:'\u0623\u0639\u062f \u0643\u062a\u0627\u0628\u0629 \u062a\u0639\u0644\u064a\u0645\u0629 \u0627\u062f\u0651\u064a\u062a\u0647\u0627 \u0644\u062d\u062f \u0628\u062d\u064a\u062b \u0645\u064a\u0646\u0641\u0639\u0634 \u062a\u062a\u0641\u0647\u0645 \u063a\u0644\u0637.' } },
  m03:{ links:[{r:'wolfram',task:{en:'Negate a "for all" sentence and a "there exists" sentence.',ar:'\u0627\u0646\u0641\u064a \u062c\u0645\u0644\u0629 \u00ab\u0644\u0643\u0644\u00bb \u0648\u062c\u0645\u0644\u0629 \u00ab\u064a\u0648\u062c\u062f\u00bb.'}}],
        today:{ en:'Find one "always" claim in an advert and write its negation precisely.', ar:'\u0644\u0627\u0642\u064a \u062c\u0645\u0644\u0629 \u00ab\u062f\u0627\u064a\u0645\u064b\u0627\u00bb \u0641\u064a \u0625\u0639\u0644\u0627\u0646 \u0648\u0627\u0643\u062a\u0628 \u0646\u0641\u064a\u0647\u0627 \u0628\u062f\u0642\u0629.' } },
  m06:{ links:[{r:'geogebra',task:{en:'Rebuild one news chart with a zero axis and compare the impression.',ar:'\u0623\u0639\u062f \u0628\u0646\u0627\u0621 \u0631\u0633\u0645 \u0628\u064a\u0627\u0646\u064a \u0645\u0646 \u0627\u0644\u0623\u062e\u0628\u0627\u0631 \u0628\u0645\u062d\u0648\u0631 \u0645\u0646 \u0627\u0644\u0635\u0641\u0631 \u0648\u0642\u0627\u0631\u0646 \u0627\u0644\u0627\u0646\u0637\u0628\u0627\u0639.'}}],
        today:{ en:'Sketch one chart from your own data (sleep, study, steps) and label the axes honestly.', ar:'\u0627\u0631\u0633\u0645 \u0631\u0633\u0645 \u0628\u064a\u0627\u0646\u064a \u0645\u0646 \u0628\u064a\u0627\u0646\u0627\u062a\u0643 (\u0646\u0648\u0645\u060c \u0645\u0630\u0627\u0643\u0631\u0629\u060c \u062e\u0637\u0648\u0627\u062a) \u0648\u0633\u0645\u0651\u064a \u0627\u0644\u0645\u062d\u0627\u0648\u0631 \u0628\u0635\u062f\u0642.' } },
  o01:{ links:[{r:'wolfram',task:{en:'Ask the engine to prove a simple identity and read what it returns.',ar:'\u0627\u0637\u0644\u0628 \u0645\u0646 \u0627\u0644\u0645\u062d\u0631\u0643 \u064a\u062b\u0628\u062a \u0645\u062a\u0637\u0627\u0628\u0642\u0629 \u0628\u0633\u064a\u0637\u0629 \u0648\u0627\u0642\u0631\u0627 \u0627\u0644\u0644\u064a \u0628\u064a\u0631\u062c\u0639\u0647.'}}],
        today:{ en:'Write three sentences on what you want mathematics to do for you this year.', ar:'\u0627\u0643\u062a\u0628 \u062a\u0644\u0627\u062a \u062c\u0645\u0644 \u0639\u0646 \u0627\u0644\u0644\u064a \u0639\u0627\u064a\u0632 \u0627\u0644\u0631\u064a\u0627\u0636\u064a\u0627\u062a \u062a\u0639\u0645\u0644\u0647 \u0644\u064a\u0643 \u0627\u0644\u0633\u0646\u0629 \u062f\u064a.' } },
  o02:{ links:[{r:'wolfram',task:{en:'Look up the Fibonacci numbers and find where they appear in a plant.',ar:'\u0634\u0648\u0641 \u0623\u0631\u0642\u0627\u0645 \u0641\u064a\u0628\u0648\u0646\u0627\u062a\u0634\u064a \u0648\u0644\u0627\u0642\u064a \u0641\u064a\u0646 \u0628\u062a\u0638\u0647\u0631 \u0641\u064a \u0646\u0628\u0627\u062a.'}}],
        today:{ en:'Count a real pattern in a plant or a shell and write the numbers you found.', ar:'\u0639\u062f\u0651 \u0646\u0645\u0637 \u062d\u0642\u064a\u0642\u064a \u0641\u064a \u0646\u0628\u0627\u062a \u0623\u0648 \u0635\u062f\u0641\u0629 \u0648\u0627\u0643\u062a\u0628 \u0627\u0644\u0623\u0631\u0642\u0627\u0645 \u0627\u0644\u0644\u064a \u0644\u0642\u064a\u062a\u0647\u0627.' } },
  o03:{ links:[{r:'wolfram',task:{en:'Type: first 10 zeros of the Riemann zeta function.',ar:'\u0627\u0643\u062a\u0628: first 10 zeros of the Riemann zeta function.'}}],
        today:{ en:'Write one open question you would like answered in mathematics.', ar:'\u0627\u0643\u062a\u0628 \u0633\u0624\u0627\u0644 \u0645\u0641\u062a\u0648\u062d \u0648\u0627\u062d\u062f \u0646\u0641\u0633\u0643 \u064a\u062a\u062c\u0627\u0648\u0628 \u0641\u064a \u0627\u0644\u0631\u064a\u0627\u0636\u064a\u0627\u062a.' } }
});

/* Real photographs used on the site. Every entry carries author + licence + source. */
window.PX = window.PX || {};
PX.imgcredits = {
  sunflower:{ author:'Macdon', license:'CC0 1.0', source:'https://commons.wikimedia.org/wiki/File:%27ProCut_Plum%27_sunflower_IMG_4911.jpg', title:'Sunflower seed head' },
  abacus:{ author:'Syced', license:'CC0 1.0', source:'https://commons.wikimedia.org/wiki/File:Abacus_actually_in_use_at_kimono_shop_in_Otaru.jpg', title:'Abacus in a shop, Otaru' },
  hall:{ author:'Anonymous (Wikimedia Commons)', license:'Public domain', source:'https://commons.wikimedia.org/wiki/File:Auditorium_-_amphith%C3%A9%C3%A2tres_de_l%27europe_ULg.JPG', title:'University lecture hall' },
  chalk:{ author:'simpleinsomnia (Flickr)', license:'CC BY 2.0', source:'https://www.flickr.com/photos/95329455@N02/11125348744', title:'Students working an equation on a chalkboard' },
  compass:{ author:'chimpwithcan (Flickr)', license:'CC BY 2.0', source:'https://www.flickr.com/photos/188454520@N02/49906792107', title:'Drawing a circle with compasses' }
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

window.PX = window.PX || {};
PX.bank = [
  /* midterm pool \u2014 lectures 1\u20135 */
  { id:'m01', lec:'l01', q:'Which of these is an equation?', o:['3 + 4 \u00d7 2','2x + 5','3 + 4 = 7','(8 \u2212 2) / 3'], a:2, x:'An equation contains an equals sign between two expressions.' },
  { id:'m02', lec:'l02', q:'68 + 27 = ?', o:['85','95','811','94'], a:1, x:'8+7=15, write 5 carry 1; 6+2+1=9, so 95.' },
  { id:'m03', lec:'l02', q:'84 \u2212 57 = ?', o:['27','33','37','23'], a:0, x:'Borrow: 14\u22127=7, 7\u22125=2, so 27. Check 27+57=84.' },
  { id:'m04', lec:'l02', q:'3 \u2212 11 = ?', o:['8','\u22128','\u221214','14'], a:1, x:'Moving 11 places left from 3 passes zero and lands on \u22128.' },
  { id:'m05', lec:'l03', q:'45 \u00f7 6 gives:', o:['7 remainder 3','6 remainder 9','7 remainder 5','8 remainder 1'], a:0, x:'6 \u00d7 7 = 42 and 45 \u2212 42 = 3.' },
  { id:'m06', lec:'l03', q:'Which is undefined?', o:['0 \u00f7 5','5 \u00f7 0','0 \u00f7 0.5','5 \u00f7 1'], a:1, x:'Division by zero has no value.' },
  { id:'m07', lec:'l04', q:'Write 3 2/5 as an improper fraction.', o:['17/5','11/5','15/5','32/5'], a:0, x:'(3 \u00d7 5 + 2)/5 = 17/5.' },
  { id:'m08', lec:'l04', q:'Write 23/6 as a mixed number.', o:['3 5/6','4 1/6','3 1/6','6 3/4'], a:0, x:'23 \u00f7 6 = 3 remainder 5.' },
  { id:'m09', lec:'l05', q:'The digit 7 in 5,174,000 is worth:', o:['7,000','70,000','700,000','7'], a:1, x:'It sits in the ten-thousands place.' },
  { id:'m10', lec:'l05', q:'Round 8,647 to the nearest hundred.', o:['8,600','8,650','8,700','8,000'], a:0, x:'The tens digit is 4, so round down.' },
  { id:'m11', lec:'l04', q:'Which fraction equals 2/3?', o:['3/4','4/6','6/8','5/7'], a:1, x:'Multiply top and bottom by 2: 4/6.' },

  /* final pool \u2014 lectures 6\u201310 plus mixed */
  { id:'f01', lec:'l06', q:'2.5 + 0.75 = ?', o:['3.25','3.00','2.80','3.5'], a:0, x:'2.50 + 0.75 = 3.25.' },
  { id:'f02', lec:'l06', q:'0.6 \u00d7 0.5 = ?', o:['0.3','3.0','0.03','0.11'], a:0, x:'6 \u00d7 5 = 30 with two decimal places: 0.30.' },
  { id:'f03', lec:'l06', q:'7.2 \u00f7 10 = ?', o:['0.72','72','0.072','7.02'], a:0, x:'The point moves one place left.' },
  { id:'f04', lec:'l07', q:'What is 20% of 150?', o:['30','20','35','45'], a:0, x:'0.20 \u00d7 150 = 30.' },
  { id:'f05', lec:'l07', q:'A price falls from 80 to 60. The percentage decrease is:', o:['20%','25%','33%','75%'], a:1, x:'20/80 = 0.25 = 25%.' },
  { id:'f06', lec:'l07', q:'After a 20% discount an item costs 64. The original price was:', o:['80','84','76','78'], a:0, x:'64 \u00f7 0.80 = 80.' },
  { id:'f07', lec:'l08', q:'5/8 as a decimal is:', o:['0.625','0.58','0.85','0.375'], a:0, x:'5 \u00f7 8 = 0.625.' },
  { id:'f08', lec:'l08', q:'12.5% as a fraction in simplest form is:', o:['1/8','1/4','5/8','12/5'], a:0, x:'0.125 = 125/1000 = 1/8.' },
  { id:'f09', lec:'l09', q:'5,000 \u2212 2,736 = ?', o:['2,264','2,364','3,264','2,164'], a:0, x:'Borrow through the zeros: 2,264. Check 2,264 + 2,736 = 5,000.' },
  { id:'f10', lec:'l10', q:'6 \u00d7 47 using the distributive property is:', o:['282','272','292','242'], a:0, x:'6 \u00d7 40 + 6 \u00d7 7 = 240 + 42 = 282.' },
  { id:'f11', lec:'l10', q:'Factor 24 + 36 by the largest common factor.', o:['12(2 + 3)','6(4 + 6)','4(6 + 9)','2(12 + 18)'], a:0, x:'The largest common factor is 12.' },
  { id:'f12', lec:'l08', q:'Which is largest?', o:['0.7','2/3','65%','3/5'], a:0, x:'0.7 = 70%, the biggest of the four.' }
];
