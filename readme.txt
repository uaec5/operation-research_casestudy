(a)	Elijah is trying to convince Kiana not to produce any velvet shirts since the demand for this fashion fad is quite low. He argues that this fashion fad alone accounts for $500,000 of the fixed design and other costs. The net contribution (price of clothing item—materials cost—labor cost) from selling the fashion fad should cover these fixed costs. Each velvet shirt generates a net contribution of $22. He argues that given the net contribution, even satisfying the maximum demand will not yield a profit. What do you think of Elijah’s argument?

(b)	Formulate and solve a linear programming problem to maximize profit given the production, resource, and demand constraints.

Before she makes her final decision, Kiana plans to explore the following questions independently except where otherwise indicated.

(c)	The textile wholesaler informs Kiana that the velvet cannot be sent back because the demand forecasts show that the demand for velvet will decrease in the future. Kiana can therefore get no refund for the velvet. How does this fact change the production plan?

(d)	What is an intuitive economic explanation for the difference between the solutions found in parts (b) and (c)?

(e)	The sewing staff encounters difficulties sewing the arms and lining into the wool blazers since the blazer pattern has an awkward shape and the heavy wool material is difficult to cut and sew. The increased labor time to sew a wool blazer increases the labor and machine cost for each blazer by $80. Given this new cost, how many of each clothing item should TrendLines produce to maximize profit?

(f)	The textile wholesaler informs Kiana that since another textile customer canceled his order, she can obtain an extra 10,000 yards of acetate. How many of each clothing item should TrendLines now produce to maximize profit?

Page 218
(g)	TrendLines assumes that it can sell every item that was not sold during September and October in a big sale in November at 60 percent of the original price. Therefore, it can sell all items in unlimited quantity during the November sale. (The previously mentioned upper limits on demand concern only the sales during September and October.) What should the new production plan be to maximize profit?
Answer (a)

* His argument is wrong for this decision.
* The 500,000 is sunk. Ignore it now.
* Produce velvet shirts only if their contribution is positive and they do not crowd out higher-return items.

Unit contributions

* Cashmere sweater 210.00
* Wool blazer 155.25
* Tailored skirt 143.25
* Velvet pants 136.00
* Tailored wool slacks 110.00
* Cotton sweater 66.25
* Silk blouse 60.50
* Silk camisole 53.50
* Button-down blouse 26.63
* Velvet shirt 22.00
* Cotton miniskirt 33.75

Download the solver template

[Download the Excel template](sandbox:/mnt/data/TrendLines_LP_Template.xlsx)

How to use it for each part

(b) Base LP

* Decision variables x\_i.
* Objective Max Σ contribution\_i × x\_i.
* Constraints

  * Material usage ≤ available yards for each material.
  * x\_i ≤ Sep–Oct demand\_i for each item.
  * x\_i ≥ 0.
* Run Solver on the Model sheet.

(c) Velvet cost is sunk for on-hand velvet

* In the objective for the velvet shirt, drop the velvet-fabric term.
* In Excel: set velvet shirt unit contribution to 200 − 160 = 40 until velvet yards bind.
* Re-solve.

(d) Economic intuition

* In (b) velvet fabric is a variable cost.
* In (c) it is sunk. Marginal cost falls. Marginal profit rises. The plan shifts toward velvet if resources are scarce.

(e) Wool blazer labor +80

* New blazer contribution = 155.25 − 80 = 75.25.
* Update the blazer row. Re-solve.

(f) +10,000 yards acetate

* Increase acetate availability by 10,000.
* Re-solve.

(g) November sale at 60% price, unlimited

* Add y\_i for sale units.
* Objective Max Σ\[(full-price contribution)×x\_i + (0.6p\_i − materials\_i − labor\_i)×y\_i].
* Same resource constraints use x\_i + y\_i.
* Only x\_i has demand caps.

To finish the numbers

* Enter material availabilities.
* Enter Sep–Oct demand caps per item.
* If labor hours are capped, add that row as another constraint.
* Run Solver; report optimal x\_i (and y\_i for part g) and total profit.

