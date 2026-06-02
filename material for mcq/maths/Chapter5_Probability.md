# Chapter 5: Probability Distributions

> Topics: Conditional Probability, Bayes' Theorem, Independent Events, Random Variables, Binomial Distribution  
> **Total Questions:** 36

---

## Q.1

In a random experiment, a fair die is rolled until two fours are obtained in succession. The probability that the experiment will end in the fifth throw of the die is equal to:

- (a) 65
- (b) $\frac{150}{6^5}$
- (c) $\frac{225}{6^5}$
- (d) $\frac{175}{6^5}$

**Correct Answer:** $\frac{175}{6^5}$

**Solution:**

Probability of occurrence of an event -

Let S be the sample space then the probability of occurrence of an event E is denoted by P(E) and it is defined as

$$P(E) = \frac{n(E)}{n(S)}$$

$$P(E) \le 1$$

$$P(E) = \lim_{n \to \infty} \left(\frac{r}{n}\right)$$

- wherein

Where n repeated experiment and E occurs r times.

Conditional Probability -



Let A and B be any two events such that  $B \neq \phi$  or

n(B) = 0 or P(B) = 0 then  $P\left(\frac{A}{B}\right)$  denotes the conditional probability of occurrence of event A when B has already occured

$$\begin{split} P(---4) &= P(4--44) + P(not \, 4 - -44) \\ &= \frac{1}{6} \times \frac{5}{6} \times \frac{5}{6} \times \frac{1}{6} \times \frac{1}{6} + \frac{5}{6} \times 1 \times \frac{5}{6} \times \frac{1}{6} \times \frac{1}{6} \\ &= \frac{25}{6^5} + \frac{25}{6^4} \\ &= \frac{175}{6^5} \end{split}$$

---

## Q.2

It is given that the events 
$$A$$
 and  $B$  are such that 
$$P(A) = \frac{1}{4}, \ P(A \mid B) = \frac{1}{2} \ and \ P(B \mid A) = \frac{2}{3}.$$
 Then  $P(B)$  is:

- (a) 2
- (d) 3

**Correct Answer:** 3

**Solution:**

As we learnt in

Conditional Probability -

$$P\left(\frac{A}{B}\right) = \frac{P\left(A \cap B\right)}{P\left(B\right)}$$



and

$$P\left(\frac{B}{A}\right) = \frac{P\left(A \cap B\right)}{P\left(A\right)}$$

- wherein

where  $P\left(\frac{A}{B}\right)$  probability of A when B already happened.

$$P(B|A) P(A) = P(A|B) P(B) = P(A \cap B)$$

$$\Rightarrow \frac{1}{4} \times \frac{2}{3} = \frac{1}{2} \times P(B)$$

$$\Rightarrow P(B) = \frac{1}{3}$$

---

## Q.3

If C and D are two events such that  $C \subset D$  and  $P(D) \neq 0$ , then the correct statement among the following is:

$$\begin{array}{l} \textit{

- (a) } \\ P(C/D) < P(C) \end{array}$$
- (b) $$P(C/D) = \frac{P(D)}{P(C)}$$ $$\begin{array}{l} \textit{
- (c) } \\ P(C/D) = P(C) \end{array}$$
- (d) $$P(C/D) \geqslant P(C)$$

**Correct Answer:** $$P(C/D) \geqslant P(C)$$

**Solution:**

As we learnt in

Conditional Probability -

$$P\left(\overline{\frac{A}{B}}\right) = \frac{P\left(A \cap B\right)}{P\left(B\right)}$$

and



$$P\left(\frac{B}{A}\right) = \frac{P\left(A \cap B\right)}{P\left(A\right)}$$

- wherein

where  $P\left(\frac{A}{B}\right)$  probability of A when B already happened.

$$P\left(\frac{C}{D}\right) = \frac{P\left(C \cap D\right)}{P\left(D\right)}$$

If C and d are independent events

$$P(C \cap D) = P(C) . P(D)$$

other wise if  $C\subseteq D$ 

$$P(C \cap D) = P(C)$$

$$\therefore P\left(\frac{C}{D}\right) = \frac{P(C)}{P(D)} \geqslant P(C)$$

---

## Q.4

Let A and B be two non-null events such that  $A \subset B$ . Then, which of the following statements is always correct?

- (a) $$P(A \mid B) \le P(A)$$
- (b) $$P(A \mid B) \geqslant P(A)$$
- (c) $$P(A \mid B) = 1$$
- (d) $$P(A \mid B) = P(B) - P(A)$$

**Correct Answer:** $$P(A \mid B) \geqslant P(A)$$

**Solution:**

Conditional Probability -

$$P\left(\frac{A}{B}\right) = \frac{P\left(A \cap B\right)}{P\left(B\right)}$$

and



$$P\left(\frac{B}{A}\right) = \frac{P\left(A \cap B\right)}{P\left(A\right)}$$

- wherein

where  $P\left(\frac{A}{B}\right)$  probability of A when B already happened.

A and B non null events (given)

 $A \subset B$ 

![](_page_6_Picture_5.jpeg)

$$P(A/B) = \frac{P(A \cap B)}{P(B)} = \frac{P(A)}{P(B)}$$

Since 
$$P(B) \leq 1$$

$$\Rightarrow \frac{P(A)}{P(B)} \geqslant P(A)$$

---

## Q.5

A dice is thrown thrown two times and the sum of the scores apperaing on the dice is observed to be multiple of 4. Then the conditional probability that the score 4 has appeared alteast once is:

- (a) $\frac{1}{4}$
- (c) $\frac{\textit{
- (d) }}{9}$

**Correct Answer:** $\frac{1}{9}$

**Solution:**

A = event of sum being multiple of 4

B = event that 4 has appeared atleast once

$$P(A) = \frac{9}{36} = \frac{1}{4}$$

$$P(B) = \frac{11}{36}$$

$$P(A \cap B) = \frac{1}{36}$$

$$P\frac{B}{A} = \frac{P(A \cap B)}{P(A)} = \frac{\frac{1}{36}}{\frac{9}{36}} = \frac{1}{9}$$

---

## Q.6

In a bombing attack there is 50% chance that a bomb will hit the target Atleast two independent hits are required to destroy the target completely. Then the minimum no of bombs that must be dropped to ensure that there is atleast 99% chance of completely destroying the target is ..

- (b) 10 11
- (d) 12

**Correct Answer:** 11

**Solution:**

The probability of success in one strike is p = 1/2

probability of failure = q = 1/2

Now, the probability of r success



$$P(x=r) = {^{n}C_r} \cdot \left(\frac{1}{2}\right)^r \cdot \left(\frac{1}{2}\right)^{n-r} = {^{n}C_r} \left(\frac{1}{2}\right)^n$$

From the given question  $P(x \ge 2) \ge 0.99$ 

$$\Rightarrow 1 - P(x < 2) \ge 0.99$$
  
 $\Rightarrow 1 - P(x = 0) - P(x = 0)$ 

$$\Rightarrow 1 - P(x = 0) - P(x = 1) \ge 0.99$$

$$\Rightarrow 1 - 0.99 \ge \frac{1+n}{2^n}$$

$$\Rightarrow 2^{n} \ge 100 + \tilde{100}n$$

For 
$$n = 10, 2^n < 100 + 100n$$

For 
$$n = 11, 12, 13$$

$$2^{n} > 100 + 100n$$

n = 11 is the least number.

---

## Q.7

Box I contains 30 cards numbered 1 to 30 and Box II contains 20 cards numbered 31 to 50. A box is selected at random and a card is drawn from it. The number on the card is found to be a non-prime number. The probability that the card was drawn from Box I is:

- (c) 17 $\frac{\textit{
- (d) }}{5}$

**Correct Answer:** $$\frac{8}{17}$$

**Solution:**

LetB<sub>1</sub>be the event where Box-I is selected and B<sub>2</sub> where box-II selected

$$P(B_1) = P(B_2) = \frac{1}{2}$$

Let E be the event where the selected card is non-prime.



For B1: Prime numbers: {2, 3, 5, 7, 11, 13, 17, 19, 23, 29}

For B2: Prime numbers: {31, 37, 41, 43, 47}

$$\begin{split} P(E) &= P\left(B_{1}\right) \times P\left(\frac{E}{B_{1}}\right) + P\left(B_{2}\right) P\left(\frac{E}{B_{2}}\right) \\ &= \frac{1}{2} \times \frac{20}{30} + \frac{1}{2} \times \frac{15}{20} \end{split}$$

Required probability:

$$P\left(\frac{B_1}{E}\right) = \frac{\frac{1}{2} \times \frac{20}{30}}{\frac{1}{2} \times \frac{20}{30} + \frac{1}{2} \times \frac{15}{20}} = \frac{\frac{2}{3}}{\frac{2}{3} + \frac{3}{4}} = \frac{8}{17}$$

---

## Q.8

The ordinary dice is rolled for a certain number of times. If the probability of getting an odd number 2 times is equal to the probability of getting an even number 3 times, then the probability of getting an odd number for odd number of times is :

- (a) 16
- (b) 32
- (c) $\frac{5}{16}$
- (d) $\frac{1}{2}$
- (a) $\frac{3}{4}$
- (b) $\frac{1}{27}$
- (c) 8
- (d) $\frac{1}{8}$

**Correct Answer:** $\frac{1}{2}$

**Solution:**

P( odd no. twice) = P( even no. thrice)

$$\Rightarrow$$
  $^{n}C_{2}\left(\frac{1}{2}\right)^{n} = ^{n}C_{3}\left(\frac{1}{2}\right)^{n} \Rightarrow n = 5$ 



success is getting an odd number then P( odd successes ) = P(1) + P(3) + P(5)

$$= {}^{5}C_{1} \left(\frac{1}{2}\right)^{5} + {}^{5}C_{3} \left(\frac{1}{2}\right)^{5} + {}^{5}C_{5} \left(\frac{1}{2}\right)^{5}$$
$$= \frac{16}{2^{5}} = \frac{1}{2}$$

When a missile is fired from the ship, the probability that it is intercepted is  $\frac{1}{3}$  and the probability that the missile hits the target, given that it is not intercepted, is  $\frac{1}{4}$ . If three missiles are fired independently from the ship, then the probability that three hit the target, is:

## Option 1:

 $\frac{3}{4}$ 

## Option 2:

 $\frac{1}{27}$ 

## Option 3:

8

## **Option 4:** 1

 $\frac{1}{8}$ 

## Correct Answer:

 $\frac{1}{8}$ 

#### **Solution:**

Required probability 
$$=\left(\frac{2}{3}\times\frac{3}{4}\right)^3=\frac{1}{8}$$

---

## Q.9

A pack of cards has one card missing. Two cards are drawn randomly and are found to be spades. The probability that the missing card is not a spade, is:

#

- (a) 39 39
- (b) 22 425 # $\frac{\textit{
- (c) }}{\frac{3}{4}}$
- (d) 52 867

**Correct Answer:** 39 50

**Solution:**

E<sub>1</sub>: Event denotes spade is missing

$$P(E_1) = \frac{1}{4}; P(\overline{E}_1) = \frac{3}{4}$$

A : Event drawn two cards are spade

$$P(A) = \frac{\frac{3}{4} \times {\binom{13C_2}{51C_2}}}{\frac{1}{4} \times {\binom{12C_2}{51C_2}} + \frac{3}{4} \times {\binom{13C_2}{51C_2}}}$$
$$= \frac{39}{50}$$

If A and B are any two events such that P(A)=2/5 and  $P\left(A\cap B\right)=3/20$ , then the conditional

---

## Q.10

probability, $P(A/(A' \cup B')), \text{ where } A' \text{ denotes the complement of A, is equal to :}$

- (a) 1/4
- (b) 5/17
- (c) 8/17
- (d) 11/20

**Correct Answer:** 5/17

**Solution:**

$$P(A) = \frac{2}{5}, \ P(A \cap B) = \frac{3}{20}$$

Now,

$$P\left(\frac{A}{A'\cup B'}\right) = \frac{P(A\cap (A'\cup B'))}{P(A'\cup B')}$$

Here, 
$$P(A' \cup B') = P(A \cap B)' = 1 - P(A \cap B) = 1 - \frac{3}{20} = \frac{17}{20}$$
 (Using De-Morgan's Law)

And 
$$P(A\cap (A'\cup B'))=P((A\cap A')\cup (A\cap B'))=P(A\cap B')=P(A)-P(A\cap B)$$

$$=\frac{2}{5}-\frac{3}{20}=\frac{5}{20}$$

$$P\left(\frac{A}{A' \cup B'}\right) = \frac{\frac{5}{20}}{\frac{17}{20}} = \frac{5}{17}$$

---

## Q.11

From a group of 10 men and 5 women, four member committees are to be formed each of which must contain at least one woman. Then the probability for these committees to have more women than men is:

**

- (a) $$\frac{21}{220}$$
- (b) $$\frac{3}{11}$$
- (c) $$\frac{1}{11}$$
- (d) $$\frac{2}{23}$$

**Correct Answer:** $$\frac{1}{11}$$

**Solution:**

Let A be the event that at least one woman is selected in the committee

So A' is the event that no woman is selected in the committee

P(A) = P(atleast 1 woman) = 1 - P(A') = 1 - P(no woman is selected in the committee)

$$= 1 - \frac{{}^{10}C_4}{{}^{15}C_4}$$

$$= 1 - \frac{210}{1365} = 1 - \frac{42}{273}$$

$$= 1 - \frac{2}{13} = \frac{11}{13}$$

Let B be the event that there are more women than men in the committee

$$P (B) = \frac{{}^5C_3 \times {}^{10} \ C_1 + {}^5 \ C_4 \times {}^{10} \ C_0}{{}^{15}C_4}$$

$$=\frac{100+5}{1365}=\frac{21}{273}=\frac{1}{13}$$

So,

$$P\left(\frac{B}{A}\right) = \frac{P(B \cap A)}{P(A)} = \frac{\frac{1}{13}}{\frac{11}{13}} = \frac{1}{11}$$

(Note that here B is a subset of A, so their intersection equals B itself)

---

## Q.12

Let  $E_1$  and  $E_2$  be two events such that the conditional probabilities  $P\left(E_1\mid E_2\right)=\frac{1}{2}$  $P(E_2 \mid E_1) = \frac{3}{4} \text{ and } P(E_1 \cap E_2) = \frac{1}{8}$ . Then:

$$P(E_1 \cap E_2) = P(E_1) \cdot P(E_2)$$

Option 2:

$$P(E'_1 \cap E'_2) = P(E'_1) \cdot P(E_2)$$

$$P(E_1 \cap E_2') = P(E_1) \cdot P(E_2)$$

Option 4: 
$$P\left(E_{1}^{\prime}\cap E_{2}\right)=P\left(E_{1}\right)\cdot P\left(E_{2}\right)$$



### Correct Answer:

$$P\left(E_{1}\cap E_{2}^{\prime}\right)=P\left(E_{1}\right)\cdot P\left(E_{2}\right)$$

$$\begin{split} &\frac{\text{Solution:}}{P\left(E_{1}\cap E_{2}\right)} = \frac{1}{2}, \frac{P\left(E_{2}\cap E_{1}\right)}{P\left(E_{1}\right)} = \frac{3}{4} \\ &P\left(E_{1}\cap E_{2}\right) = \frac{1}{8} \end{split}$$

$$\Rightarrow P\left(E_{2}\right)=\frac{1}{4}, P\left(E_{1}\right)=\frac{1}{6}, P\left(E_{1}\cup E_{2}\right)=\frac{1}{6}+\frac{1}{4}-\frac{1}{8}=\frac{7}{24}$$

Clearly, option (A) is wrong

$$P(E'_1 \cap E'_2) = P(E_1 \cup E_2)' = 1 - \frac{7}{24} = \frac{17}{24}$$

So option B is also wrong

$$P(E_1 \cap E_2') = P(E_1) - P(E_1 \cap E_2) = \frac{1}{24} = P(E_1) \cdot P(E_2)$$

Option C is correct

- (b) $$P(E'_1 \cap E'_2) = P(E'_1) \cdot P(E_2)$$ $$P(E_1 \cap E_2') = P(E_1) \cdot P(E_2)$$
- (d) $$P\left(E_{1}^{\prime}\cap E_{2}\right)=P\left(E_{1}\right)\cdot P\left(E_{2}\right)$$

**Correct Answer:** $$P\left(E_{1}\cap E_{2}^{\prime}\right)=P\left(E_{1}\right)\cdot P\left(E_{2}\right)$$ $$\begin{split} &\frac{\text{

**Solution:**

}}{P\left(E_{1}\cap E_{2}\right)} = \frac{1}{2}, \frac{P\left(E_{2}\cap E_{1}\right)}{P\left(E_{1}\right)} = \frac{3}{4} \\ &P\left(E_{1}\cap E_{2}\right) = \frac{1}{8} \end{split}$$

$$\Rightarrow P\left(E_{2}\right)=\frac{1}{4}, P\left(E_{1}\right)=\frac{1}{6}, P\left(E_{1}\cup E_{2}\right)=\frac{1}{6}+\frac{1}{4}-\frac{1}{8}=\frac{7}{24}$$

Clearly, option (A) is wrong

$$P(E'_1 \cap E'_2) = P(E_1 \cup E_2)' = 1 - \frac{7}{24} = \frac{17}{24}$$

So option B is also wrong

$$P(E_1 \cap E_2') = P(E_1) - P(E_1 \cap E_2) = \frac{1}{24} = P(E_1) \cdot P(E_2)$$

Option C is correct

---

## Q.13

If 
$$A$$
 and  $B$  are two events such that  $P(A)=\frac{1}{3}, P(B)=\frac{1}{5}$  and  $P(A\cup B)=\frac{1}{2}$  then  $P\left(A\mid B'\right)+P\left(B\mid A'\right)$  is equal to

## $\frac{\textit{

- (a) }}{\frac{3}{4}}$
- (b) 5
- (c) $\frac{5}{4}$
- (d) $\frac{\textit{

**Correct Answer:** }}{\frac{5}{8}}$

**Solution:**

$$P(A) = \frac{1}{3}, P(B) = \frac{1}{5}, P(A \cup B) = \frac{1}{2}$$

$$P(A \cup B) = P(A) + P(B) - P(A \cap B)$$

$$\Rightarrow \frac{1}{2} = \frac{1}{3} + \frac{1}{5} - P(A \cap B)$$

$$\Rightarrow P(A \cap B) = \frac{1}{3} + \frac{1}{5} - \frac{1}{2} = \frac{1}{30}$$

$$\therefore P(A \mid B') + P(B \mid A')$$

$$=\frac{P\left(A\cap B'\right)}{P\left(B'\right)}+\frac{P\left(B\cap A'\right)}{P\left(A'\right)}$$

$$=\frac{P(A)-P(A\cap B)}{1-P(B)}+\frac{P(B)-P(A\cap B)}{1-P(A)}$$

$$=\frac{\frac{1}{3}-\frac{1}{30}}{1-\frac{1}{5}}+\frac{\frac{1}{5}-\frac{1}{30}}{1-\frac{1}{3}}$$

$$=\frac{5}{8}$$

Hence correct option is 2

---

## Q.14

Let 
$$A$$
 and  $B$  be two events such that  $P(B \mid A) = \frac{2}{5}$ ,  $P(A \mid B) = \frac{1}{7}$  and  $P(A \cap B) = \frac{1}{9}$ .

$$\mathsf{Consider}\left(S1\right)\,P\left(A'\cup B\right) = \frac{5}{6},$$

$$(S2)P(A' \cap B') = \frac{1}{18}$$

Then

- (a) Both (S1) and (S2) are true
- (b) Both (S1) and (S2) are false
- (c) Only (S1) is true
- (d) Only (S2) is true

**Correct Answer:** Both (S1) and (S2) are true

**Solution:**

$$P(B \mid A) = \frac{2}{5}$$

$$\Rightarrow \frac{P(A \cap B)}{P(A)} = \frac{2}{5}$$

$$\Rightarrow P(A) = \frac{5}{2} \times \frac{1}{9} = \frac{5}{18}$$
And  $P(A \mid B) = \frac{1}{7}$ 

$$\Rightarrow \frac{P(A \cap B)}{P(B)} = \frac{1}{7}$$

$$\Rightarrow P(B) = 7 \times \frac{1}{9} = \frac{7}{9}$$

$$S_1 : P(A' \cup B) = P(A') + P(B) - P(A \cap B)$$

$$= (1 - P(A') + P(B') - (P(B) - P(A \cap B))$$

$$= \frac{13}{18} + \frac{14}{18} - \left(\frac{14}{18} - \frac{2}{18}\right)$$

$$= \frac{15}{18} = \frac{5}{6}$$

$$\therefore S_1 \text{ is true}$$

$$S_2 : P(A' \cap B') = P(A \cup B)'$$

$$= 1 - P(A \cup B)$$

$$= 1 - (P(A) + P(B) - P(A \cap B))$$

---

## Q.15

A fair die is tossed until six is obtained on it. Let X be the number of required tosses, then the conditional probability  $P\left(X\geq 5|X>2\right)$  is:

- (a) $=\frac{1}{18}$ ∴ S<sub>2</sub> is true $\therefore$  option (A)
- (b) $\frac{5}{6}$
- (c) $\frac{11}{36}$
- (d) $\frac{125}{216}$

**Correct Answer:** $\frac{25}{36}$

**Solution:**

$P\left(X>2\right)$  means more than 2 tosses are needed to get first six.

So first 2 tosses should give non-six numbers

$$P(X > 2) = \frac{5}{6} \cdot \frac{5}{6} = \frac{5^2}{6^2}$$

 $Similarly P(X \ge 5) = \frac{5^4}{6^4}$ 

So 
$$P(X \ge 5|X > 2)$$

$$= \frac{P(X \ge 5 \cap X > 2)}{P(X > 2)}$$

$$= \frac{P(X \ge 5)}{P(X > 2)} = \frac{5^4 \cdot 6^2}{6^4 \cdot 5^2} = \frac{5^2}{6^2}$$

---

## Q.16

Assume that each born child is equally likely to be a boy or a girl. If two families have two children each, then the conditional probability that all children are girls given that at least two are girls is:

- (a) $\frac{1}{11}$
- (b) $\frac{1}{10}$ $$\frac{1}{12}$$
- (d) $$\frac{1}{17}$$

**Correct Answer:** $$\frac{1}{11}$$

**Solution:**

There are 4 children

total number of ways in which at least 2 girls are there

$$GGGG \rightarrow^4 C_4$$

$$GGGB \rightarrow^4 C_3$$

$$GGBB \rightarrow ^4 C_2$$

$${}^{4}C_{2} + {}^{4}C_{3} + {}^{4}C_{4} = 11$$

Required Probability = 
$$\frac{all\ 4\ are\ girls}{11}$$

$$P = \frac{1}{11}$$

Option (1) is correct.

---

## Q.17

In a bolt factory, machines A, B and C manufacture respectively 20%, 30% and 50% of the total bolts. Of their output 3, 4 and 2 percent are respectively defective bolts. A bolt is drawn at random form the product. If the bolt drawn is found the defective, then the probability that it is manufactured by the machine C is.

- (a) $$\frac{5}{14}$$ $$\begin{array}{c} \textbf{
- (b) } \\ \frac{3}{7} \end{array}$$ $$\frac{3}{7}$$
- (c) $\begin{array}{c} \textbf{
- (d) } \\ \frac{2}{7} \end{array}$

**Correct Answer:** 5

**Solution:**

$$P(A) = \frac{2}{10}P(B) = \frac{3}{10}P(C) = \frac{5}{10}$$

P( Defective /A) = 
$$\frac{3}{100}$$
, P( Defective /B) =  $\frac{4}{100}$ , P( Defective /C) =  $\frac{2}{100}$ 

$$P(E) = \frac{5/10 \times 2/100}{\frac{2}{10} \times \frac{3}{100} + \frac{3}{10} \times \frac{4}{100} + \frac{5}{10} \times \frac{2}{100}} = \frac{10}{6 + 12 + 10}$$

$$=\frac{10}{28}$$

$$=\frac{5}{14}$$

---

## Q.18

Let A and B be two events such that $P(\overline{A \cup B}) = \frac{1}{6}$ , $P(A \cap B) = \frac{1}{4}$ and $P(\overline{A}) = \frac{1}{4}$ , where $\,\,\bar{\!\! A}\,$ stands for complement of event A . Then events A $\,\,and$ $\,\,B$ are

- (a) equally likely but not independent
- (b) equally likely and mutually exclusive
- (c) mutually exclusive and independent
- (d) independent but not equally likely

**Correct Answer:** independent but not equally likely

**Solution:**

We have,



$$P(A \cup B) = 1 - P(\overline{A \cup B}) = \frac{5}{6}$$
$$P(A \cap B) = \frac{1}{4}$$

$$P(A) = 1 - P(\overline{A}) = \frac{3}{4}$$

Also,

$$P(A \cup B) = P(A) + P(B) - P(A \cap B)$$

$$\frac{5}{6} = \frac{3}{4} + P(B) - \frac{1}{4}$$

$$P(B) = \frac{1}{3}$$

Now,

$$P(A\cap B) = \frac{1}{4} \operatorname{and} P(A) \cdot P(B) = \frac{3}{4} \times \frac{1}{3} = \frac{1}{4}$$

So, 
$$P(A) \cdot P(B) = P(A \cap B)$$

Therefore, Events A & B are independent

But as  $P(A) \neq P(B)$ , so they are not equally likely.

Also as  $P(A \cap B)$  does not equal 0, so they are not mutually exclusive

---

## Q.19

In a game, a man wins Rs. 100 if he gets 5 or 6 on a throw of a fair die and loses Rs.50 for getting any other number on the die. If he decides to throw the die either till he gets a five or a six or to a maximum of three throws, then his expected gain/loss (in rupees) is:

- (b) $$\frac{400}{3}gain$$
- (c) 400 , $$\frac{400}{9}loss$$ $$\frac{400}{3}loss$$

**Correct Answer:** 0

**Solution:**

Let A = getting 5 or 6

B = not getting 5 or 6

So 
$$P(A) = 2/6 = 1/3$$
 and  $P(B) = 4/6 = 2/3$ 

Now as per the question, the following events are possible

A or BA or BBA or BBB

Let us first find their probabilities

$$P(A) = 1/3$$

$$P(BA) = P(B).P(A) = 2/3.1/3 = 2/9$$

Similarly P(BBA) = 4/27 and P(BBB) = 8/27

To get expected value, let us first make probability distribution

| Event                     | Α   | ВА  | BBA  | BBB  |
|---------------------------|-----|-----|------|------|
| Xi (money from the event) | 100 | 50  | 0    | -150 |
| Pi                        | 1/3 | 2/9 | 4/27 | 8/27 |

Expectation = 100\*1/3 + 50\*2/9 + 0\*4/27 + (-150)\*8/27 = 0

---

## Q.20

Let  $S=\{w_1,w_2,\ldots\}$  be the sample space associated to a random experiment. Let  $P\left(w_n\right)=\frac{P(w_{n-1})}{2}, n\geq 2$ . Let  $A=\{2k+3l:k,l\in\mathbb{N}\}$  and  $B=\{w_n:n\in A\}$ . Then P(B) is equal to

- (a) ა 64
- (b) 16
- (c) 32
- (d) 32

**Correct Answer:** $\frac{3}{64}$

**Solution:**

$$A = \{5, 7, 8, 9, 10, 11, \dots$$

$$P(W_1) + P(W_2) + P(W_3) + \dots P(W_n) = 1$$

$$P(W_1) + \frac{P(W_1)}{2} + \frac{P(W_2)}{2^2} + \dots = 1$$

$$\Rightarrow P(W_1) \cdot \left(\frac{1}{1 - 1/2}\right) = 1$$

$$P(W_1) = \frac{1}{2}$$
  $P(W_n) = \frac{1}{2} \cdot \left(\frac{1}{2}\right)^{n-1} = \frac{1}{2^n}$ 

$$B = \{W_n : n \in A\}$$
  
=  $\{W_5, W_7, W_8, \dots \}$ 

$$P(B) = P(W_5) + P(W_7) + P(W_8) + P(W_9) + P(W_{10}) + P(W_{11})$$

$$= \frac{1}{2^5} + \frac{1}{2^7} + \frac{1}{2^8} + \dots$$

$$= \frac{1}{32} + \frac{\frac{1}{2^7}}{1 - \frac{1}{2}}$$

$$=\frac{1}{32}+\frac{1}{27}\times 2$$

$$=\frac{1}{32}+\frac{1}{64}=\frac{2+1}{64}=\frac{3}{64}$$

---

## Q.21

Let two fair six-faced dice A and B be thrown simultaneously. If  $E_1$  is the event that die A shows up four,  $E_2$  is the event that die B shows up two and  $E_3$  is the event that the sum of numbers on both dice is odd, then which of the following statements is NOT true?

- (a) $E_1$  and  $E_2$  are independent.
- (b) $E_2$  and  $E_3$  are independent.
- (c) E<sub>1</sub> and E<sub>3</sub> are independent.
- (d) $E_1$ ,  $E_2$  and  $E_3$  are independent.

**Correct Answer:** $E_1$ , $E_2$ and $E_3$ are independent.

**Solution:**

As we have learnt,

Independent events -

If A and B are independent events then probability of occurrence of A is not affected by occurrence or non occurrence of event B.

$$\therefore P\left(\frac{A}{B}\right) = P\left(A\right)$$

and 
$$\therefore P(A \cap B) = P(B) \cdot P\left(\frac{A}{B}\right)$$

so 
$$\therefore P(A \cap B) = P(A) \cdot P(B) = P(AB)$$

$$P(E_1) = \frac{1}{6}, \ P(E_2) = \frac{1}{6} \& P(E_3) = \frac{1}{2}$$

$$P(E_1 \cap E_2) = \frac{1}{36}$$

$$P(E_1 \cap E_2) = \frac{1}{36}$$

$$P(E_2 \cap E_3) = \frac{3}{36} = \frac{1}{12}$$

$$P(E_1 \cap E_2) = \frac{1}{12}$$

$$P(E_1 \cap E_2 \cap E_3) = 0$$

$$P(E_1 \cap E_2) = P(E_1) \cdot P(E_2)$$

$$P(E_2 \cap E_3) = P(E_2) \cdot P(E_3)$$

$$P(E_1 \cap E_3) = P(E_1) \cdot P(E_3)$$

but

$$P(E_1 \cap E_2 \cap E_3) \neq P(E_1) \cdot P(E_2) \cdot P(E_3)$$

---

## Q.22

Four persons can hit a target correctly with probabilities  $\frac{1}{2}, \frac{1}{3}, \frac{1}{4}$  and  $\frac{1}{8}$  respectively. If all hit at the target independently, then the probability that the target would be hit,is:

- (a) $\frac{25}{192}$
- (b) 32
- (c) $\frac{1}{192}$
- (d) 25 25

**Correct Answer:** $\frac{25}{32}$

**Solution:**

P (target is hit)

=1-P (No one hit the target)

$$=1-\left(\frac{1}{2}\times\frac{2}{3}\times\frac{3}{4}\times\frac{7}{8}\right)$$

 $=\frac{25}{32}$

---

## Q.23

Let A and B two events such that  $P(\overline{A \cup B}) = \frac{1}{6}, \ \ P(A \cap B) = \frac{1}{4} \ \ and \ \ P(\overline{A}) = \frac{1}{4}$  where  $\overline{A}$  stands for the complement of the event A. Then the events A and B are :

- (a) independent but not equally likely.
- (b) independent and equally likely.
- (c) mutually exclusive and independent.
- (d) equally likely but not independent.

**Correct Answer:** independent but not equally likely.

**Solution:**

As learnt

Addition Theorem of Probability -

$$P(A \cup B) = P(A) + P(B) - P(A \cap B)$$

in general:

$$P(A_1 \cup A_2 \cup A_3 \cdots A_n) = \sum_{i=1}^{n} P(A_i) - \sum_{i < j}^{n} P(A_i \cap A_j) + \sum_{i < j < k}^{n} P(A_i \cap A_j \cap A_k) - \cdots - (-1)^{n-1} P(A_1 \cap A_2 \cap A_3 \cdots \cap A_n)$$

and

Independent events -

If A and B are independent events then A and  $\overline{B}$  as well as  $\overline{A}$  and B are independent events.

- wherein

![](_page_26_Picture_16.jpeg)

$$P(A \cup B) = \frac{5}{6}, P(A \cap B) = \frac{1}{4}$$

$$P(A) = \frac{3}{4} Let(B) = x$$



$$P(A \cup B) = \frac{5}{6} = \frac{3}{4} + x - \frac{1}{4}$$

$$x = \frac{5}{6} - \frac{1}{2} = \frac{1}{3}$$

$$P(A\cap B) + P(A)\cdot P(B) = \frac{1}{4} \ independent \ events$$

Also,  $P(A) \neq P(B)$  not equally likely

---

## Q.24

Let A, B and C be three events, which are pair-wise independent and  $\overline{E}$  denotes the complement of an event E. If  $P(A\cap B\cap C)=0$  and P(C)>0 then

$$P[(\bar{A}\cap \bar{B}|C)]$$
 is equal to

- (a) $$P(\bar{A}) - P(B)$$
- (b) $$\dot{P}(A) + P(\bar{B})$$
- (c) $$\dot{P}(\bar{A}) - P(\bar{B})$$
- (d) $$P(\bar{A}) + P(\bar{B})$$
- (a) 0.10
- (b) 0.20
- (c) 0.01
- (d) 0.02

**Correct Answer:** $$P(\bar{A}) - P(B)$$

**Solution:**

As we have learned

Independent events -

If A and B are independent events then A and  $\overline{B}$  as well as  $\overline{A}$  and B are independent events.

- wherein



![](_page_28_Picture_0.jpeg)

Addition Theorem of Probability -

$$P(A \cup B) = P(A) + P(B) - P(A \cap B)$$

in general:

$$P(A_1 \cup A_2 \cup A_3 \cdots A_n) = \sum_{i=1}^n P(A_i) - \sum_{i< j}^n P(A_i \cap A_j) + \sum_{i< j< k}^n P(A_i \cap A_j \cap A_k) - \cdots - (-1)^{n-1} P(A_1 \cap A_2 \cap A_3 \cdots \cap A_n)$$

\_

![](_page_28_Picture_6.jpeg)

$$p(A \cap B) = p(A) \cdot p(B)$$

$$P(\bar{A} \cap \bar{B}|C) = \frac{P(\bar{A} \cap \bar{B} \cap C)}{P(C)}$$

$$\frac{P(\bar{A}\cap\bar{B}\cap C)}{P(C)} = \frac{P(C) - P(A\cap C) - P(A\cap B) + P(A\cap B\cap C)}{P(C)}$$

$$P(\bar{A} \cap \bar{B}|C) = 1 - \frac{P(A \cap C) - P(B \cap C)}{P(C)}$$



$$= 1 - p(A) - p(B)$$

$$= p(\bar{A}) - p(B)$$

Let A and B be two events such that the probability that exactly one of them occurs is  $\frac{2}{5}$  and the probability that A or B occurs is  $\frac{1}{2}$ , then the probability pf both of them occur together is :

## Option 1:

0.10

## Option 2:

0.20

### Option 3:

0.01

### Option 4:

0.02

#### Correct Answer:

0.10

#### Solution:

$$P(\text{exactly one}) = \frac{2}{5} = P(A) + P(B) - 2P(A \cap B)$$

$$P(A \cup B) = \frac{1}{2} = P(A) + P(B) - P(A \cap B)$$

$$\Rightarrow P(A \cap B) = \frac{1}{2} - \frac{2}{5} = \frac{1}{10}$$

## **Correct Option (1)

---

## Q.25

Let A and B be two independent events such that  $P(A)=\frac{1}{3}$  and  $P(B)=\frac{1}{6}$ . Then, which of the following is TRUE?

- (a) $$P(B/A) = \frac{1}{2}$$
- (b) $$P(A/B') = \frac{1}{3}$$
- (c) $$P(A/B) = \frac{2}{3}$$
- (d) $$P\left(A'/B'\right) = \frac{1}{3}$$

**Correct Answer:** $$P\left(A/B'\right) = \frac{1}{3}$$

**Solution:**

A & B are independent events

So, A & B' are also independent events, and hence

$$P\left(\frac{A}{B'}\right) = P(A) = \frac{1}{3}$$

Correct Option (2)

---

## Q.26

Let E and F be two independent events. The probability that both E and F happen is  $\frac{1}{12}$  and the probability that neither E nor F happens is  $\frac{1}{2}$ , then a value of P(E) + P(F) is

- (a) $$\frac{1}{12}$$
- (c) $$\frac{3}{1}$$
- (d) $$\frac{5}{12}$$

**Correct Answer:** $$\frac{7}{12}$$

**Solution:**

Let P(E) = x and P(F) = y

$$P(E \cap F) = P(E).P(F) = \frac{1}{12}$$

$$xy = \frac{1}{12}$$

and P (neither E nor F happens)

$$= P(E' \cap F')$$

$$= P(E').P(F')$$

$$= (1 - P(E)).(1 - P(F))$$

$$= (1 - x)(1 - y)$$

Given that P (neither E nor F happens) = 1/2

So 
$$(1 - x)(1 - y) = 1/2$$

$$1 - (x + y) + xy = \frac{1}{2}$$

$$x + y = \frac{7}{12}$$

---

## Q.27

Let A and B be independent events such that P(A) = p, P(B) = 2p. The largest value of p, for which P(exactly one of A, B occurs) $= \frac{5}{9}, is$ :

- (a) | 4 | ٠ | 1 | ŀ | |---|---|---|---| |   |   | ۰ | ۰ | |   |   |   |   | | 6 |   |   |   | | 4 | r | ٩ | Ŀ | |   |   |   |   |
- (b) $\frac{1}{3}$ $$\frac{1}{3}$$
- (c) $\frac{\textit{
- (d) }}{9}$

**Correct Answer:** 12

**Solution:**

![](_page_33_Picture_7.jpeg)

$$P\left(A\cap B\right)=P\left(A\right)\cdot P\left(B\right)=p\cdot 2p=2p^{2}$$

P(exactaly one of A and B)

$$= P(A) + P(B) - 2 P(A \cap B)$$

$$= p + 2p - 4p^2 = \frac{5}{9} (given)$$

$$\Rightarrow -4p^2 + 3p = \frac{5}{9}$$

$$= p + 2p - 4p^2 = \frac{5}{9} (given)$$

$$\Rightarrow -4p^2 + 3p = \frac{5}{9}$$

$$\Rightarrow -36p^2 + 27p = 5$$

$$\Rightarrow -36p^2 + 27p = 5$$
$$\Rightarrow 36p^2 - 27p + 5 = 0$$

$$\Rightarrow 36p^2 - 12p - 15p + 5 = 0$$

$$\Rightarrow 36p^{2} - 12p - 15p + 5 = 0$$
  
\Rightarrow 12p(3p - 1) - 5(3p - 1) = 0

$$\Rightarrow p = \frac{1}{3}, \frac{3}{12}$$

Larger of these is  $\frac{3}{12}$

---

## Q.28

An unbiased coin is tossd. If the outcome is a head then a pair of unbaised dice is rolled and the sum of the numbers otained on them is noted. If the toss of the coin results in tails then a card from a well-suffled pack of nine cards numbered 1,2,3,.....,9 is randomly picked and the number on the card is noted. The probability that the noted number is either 7 or 8 is:

- (a) 13/36
- (b) 15/72
- (c) 19/72
- (d) 19/36

**Correct Answer:** 19/72

**Solution:**

Probability of occurrence of an event -

Let S be the sample space then the probability of occurrence of an event E is denoted by P(E) and it is defined as

$$P(E) = \frac{n(E)}{n(S)}$$

$$P(E) \leq 1$$

$$P(E) = \lim_{n \to \infty} \left(\frac{r}{n}\right)$$

- wherein

Where n repeated experiment and E occurs r times.

Independent events -

If A and B are independent events then probability of occurrence of A is not affected by occurrence or non occurrence of event B.

$$\therefore P\left(\frac{A}{B}\right) = P\left(A\right)$$



and 
$$\therefore P(A \cap B) = P(B) \cdot P\left(\frac{A}{B}\right)$$

so 
$$\therefore P(A \cap B) = P(A) \cdot P(B) = P(AB)$$

From the concept

getting head or tail, probability is  $\frac{1}{2}$ 

Now,

Start 
$$\xrightarrow{\frac{1}{2}}$$
 H $\rightarrow$  sum 7 or 8  $\Rightarrow \frac{11}{36}$ 

$$\xrightarrow{\frac{1}{2}}$$
 T  $\rightarrow$  number 7 or 8 $\Rightarrow \frac{2}{9}$ 

$$P(A) = \frac{1}{2} \times \frac{11}{36} + \frac{1}{2} \times \frac{2}{9}$$

$$=\frac{19}{72}$$

---

## Q.29

In a group of 400 people, 160 are smokers and non- vegetarian; 100 are smokers and vegetarian and the remaining 140 are non-smokers and vegetarian. Their chances of getting a particular chest disorder are 35%, 20% and 10% respectively. A person is chosen from the group at random and is found to be suffering from the chest disorder. The probability that the selected person is a smoker and non-vegetarian is:

- (a) 45
- (b) $\frac{14}{45}$
- (c) 28 28 45
- (d) $\frac{8}{45}$

**Correct Answer:** $\frac{28}{45}$

**Solution:**

Consider following events

A: Person chosen is a smoker and non-vegetarian.

B: Person chosen is a smoker and vegetarian.

C: Person chosen is a non-smoker and vegetarian.

E: Person chosen has a chest disorder



Given

$$\begin{split} P(A) &= \frac{160}{400}, \ P(B) = \frac{100}{400}, \ P(C) = \frac{140}{400} \\ P\left(\frac{E}{A}\right) &= \frac{35}{100}, \ P\left(\frac{E}{B}\right) = \frac{20}{100}, \ P\left(\frac{E}{C}\right) = \frac{10}{100} \end{split}$$

We need to find the probability that the selected person is a smoker and non-vegetarian, that is

$$P\left(\frac{A}{E}\right) = \frac{P(A)P\left(\frac{E}{A}\right)}{P(A)\cdot P\left(\frac{E}{A}\right) + P(B)\cdot P\left(\frac{E}{B}\right) + P(C)\cdot P\left(\frac{E}{C}\right)}$$

$$P\left(\frac{A}{E}\right) = \frac{\frac{160}{400} \times \frac{35}{100}}{\frac{160}{400} \times \frac{35}{100} + \frac{100}{400} \times \frac{20}{100} + \frac{140}{400} \times \frac{10}{100}} = \frac{28}{45}$$

---

## Q.30

A box 'A' contains 2 white, 3 red and 2 black balls. Another box 'B' contains 4 white, 2 red and 3 black balls. If two balls are drawn at random, without replacement, from a randomly selected box and one ball turns out to be white while the other ball turns out to be red, then the probability that the balls are drawn from box 'B' is:

- (a) 16
- (b) $\frac{7}{16}$
- (c) $\frac{9}{32}$
- (d) 78

**Correct Answer:** $\frac{7}{16}$

**Solution:**

Let A: box A is chosen

B: box B is chosen

C: One white and one red ball are drawn



As boxes are randomly selected: P(A) = P(B) = 1/2

![](_page_39_Picture_1.jpeg)

![](_page_39_Picture_2.jpeg)

The probability of drawing a white ball and a red ball from bag B

$$= P(C/B)$$

$$=\frac{{}^{4}C_{1}\times^{2}C_{1}}{{}^{9}C_{2}}=\frac{2}{9}$$

The probability of drawing a white ball and a red ball from bag A

= P(C/A)

$$=\frac{{}^{2}C_{1}\times^{3}C_{1}}{{}^{7}C_{2}}=\frac{2}{7}$$

Hence, the probability that box B was chosen given that a white ball and a red ball have been drawn

= P(B/C)

 $= P(B \cap C) / P(C)$ 

Now using Baye's Theorem

$$= \frac{\frac{\frac{1}{2} \cdot \frac{2}{9}}{\frac{1}{2} \cdot \frac{2}{7} + \frac{1}{2} \cdot \frac{2}{9}} = \frac{7}{16}$$

---

## Q.31

Bag A contains 2 white, 1 black and 3 red balls and bag B contains 3 black, 2 red and n white balls. One bag is chosen at random and 2 balls drawn from it at random, are found to be 1 red and 1 black. If the probability that both balls come from Bag A is  $\frac{6}{11}$ , then n is equal to \_\_\_\_\_.

- (a) 13
- (b) 6
- (c) 4
- (d) 3

**Correct Answer:** 4

**Solution:**

$$A \xrightarrow{2W} 1B \qquad B \xrightarrow{3B} 2R$$

$$3B \xrightarrow{3B} 2R$$

$$3B \xrightarrow{3B} 2R$$

$$\begin{array}{c} A \stackrel{1R,1B}{\rightarrow} \frac{^{3}C_{1} \times ^{1}C_{1}}{^{6}C_{2}} \\ B \stackrel{1R,1B}{\rightarrow} \frac{^{2}C_{1} \times ^{3}C_{1}}{^{n+5}C_{2}} \end{array}$$

$$\begin{split} P\left(\frac{A}{1R,1B}\right) &= \frac{\frac{1}{2} \times \frac{^{3}C_{1} \times ^{1}C_{1}}{^{6}C_{2}}}{\frac{1}{2} \times \frac{^{3}C_{1} \times ^{1}C_{1}}{^{6}C_{2}} + \frac{1}{2} \times \frac{^{2}C_{1} \times ^{3}C_{1}}{^{n+5}C_{2}}} \\ \frac{6}{11} &= \frac{\frac{3}{15}}{\frac{3}{15} + \frac{6}{(n+5)_{C_{2}}}} \\ 6\left[\frac{1}{15} + \frac{2 \times 2}{(n+5)(n+4)}\right] &= \frac{1}{15} \times 11 \\ \frac{24}{(n+5)(n+4)} &= \frac{5}{15} \\ n^{2} + 9n + 20 &= 72 \\ n^{2} + 9n - 52 &= 0 \\ (n+13)(n-4) &= 0 \\ n &= -13, n = 4 \\ \therefore n &= 4 \end{split}$$

The correct answer is option (c)

---

## Q.32

Bag I contains 3 red, 4 black and 3 white balls and Bag II contains 2 red, 5 black and 2 white balls. One ball is transferred from Bag I to Bag II and then a ball is drawn from Bag II. The ball so drawn is found to be black in colour. Then the probability, that the transferred ball is red, is:

- (a) 4 9
- (b) | - | |---| |   |
- (c) $$\frac{1}{6}$$

**Correct Answer:** $\frac{5}{18}$

**Solution:**

![](_page_41_Picture_9.jpeg)

Using Baye's Thearem, required probability =  $\frac{3}{10} \times \frac{5}{10}$ 

$$= \frac{\frac{3}{10} \times \frac{5}{10} + \frac{4}{10} \times \frac{6}{10} + \frac{3}{10} \times \frac{5}{10}}{15 + 24 + 15} = \frac{15}{54} = \frac{5}{18}$$

: option (B)

---

## Q.33

A player X has a biased coin whose probability of showing heads is p and a player Y has a fair coin. They start playing a game with their own coins and play alternately. The player who throws a head first is a winner. If X starts the game, and the probability of winning the game by both the players is equal, then the value of 'p' is:

## **

- (a) 1
- (b) $\frac{1}{3}$
- (c) $\frac{2}{5}$
- (d) $\frac{1}{4}$

**Correct Answer:** $\frac{1}{3}$

**Solution:**

As we learnt in

The law of Total Probability -

Let S be the sample space and  $E_1$ ,  $E_2$ , ..... $E_n$  be n mutually exclusive and exhaustive events associated with a random experiment.

- wherein

$$\Rightarrow P(A) = P(A \cap E_1) + P(A \cap E_2) + \dots + P(A \cap E_n)$$

$$\Rightarrow P(A) = P(E_1) \cdot P\left(\frac{A}{E_1}\right) + P(E_2) \cdot P\left(\frac{A}{E_2}\right) + \cdots \cdot P(E_n) \cdot P\left(\frac{A}{E_n}\right)$$

where A is any event which occurs with  $E_1$ ,  $E_2$ ,  $E_3$ ..... $E_n$ .

X wins when we have

H, TTH, TTTTH

So probability that X wins = 
$$P + \frac{P}{4} + \frac{P}{16} + \cdots = 4\frac{P}{3}$$

If Y wins then outcome will be

TH, TTTH, TTTTTH.....

Y wins = 
$$\frac{1-P}{2} + \frac{1-P}{8} + \frac{1-P}{32} = 2\frac{(1-P)}{3}$$

Since P(x)=P(y) we get

$$\frac{4P}{3} = \frac{2(1-P)}{3} \Rightarrow P = \frac{1}{3}$$

---

## Q.34

An urn contains 5 red and 2 green balls. A ball is drawn at random from the urn. If the drawn ball is green, then a red ball is added to the urn and if the drawn ball is red, then a green ball is added to the urn; the original ball is not returned to the urn. Now, a second ball is drawn at random from it. The probability that the second ball is red is:

- (a) 21/49
- (b) 27/49
- (c) 26/49
- (d) 32/49

**Correct Answer:** 32/49

**Solution:**

Let A: Event of drawing a red ball and placing a green ball in the bag.

B: Event of drawing a green ball and placing a red ball in the bag.

C: Event of drawing a red ball in the second draw.

**Using Total Probability Theorem** 

$$P(C) = P(A) \cdot P\left(\frac{C}{A}\right) + P(B) \cdot P\left(\frac{C}{B}\right)$$
$$= \frac{5}{7} \times \frac{4}{7} + \frac{2}{7} \times \frac{6}{7}$$
$$= \frac{32}{4}$$

#### Note:

Students are adviced to solve this problem by making the tree diagram as well

---

## Q.35

Two numbers are selected at random (without replacement) from the first six positive integers. If X denotes the smaller of the two numbers, then the expectation of X is:



## $\frac{\textit{

- (a) }}{\frac{5}{3}}$
- (b) 14
- (c) 13

**Correct Answer:** 14 3

**Solution:**

As we have learned

Probability of Distribution Of the Random Variable -

X: 0 1

P(1)

2

3 .....r

P(X) : P(0)

P(2)

P(3) .....P(r)

such that

$$\sum_{r=0}^{r} P(X) = 1$$

The two positive integers can be selected from the first six positive integers without replacement in 6 X 5 = 30 ways.

X represents the larger of the two numbers obtained. Therefore, X can take the value of 2, 3, 4, 5, or 6.

For X=2, the possible observations are (1,2) and (2,1).

$$P(X=2) = \frac{2}{30} = \frac{1}{15}$$

For X=3, the possible observations are (1,3),(2,3),(3,1), and (3,2).

$$\therefore P(X=3) = \frac{4}{30} = \frac{2}{15}$$



For X=4, the possible observations are (1,4),(2,4),(3,4),(4,3),(4,2), and (4,1).

$$P(X = 4) = \frac{6}{30} = \frac{1}{5}$$

For X=5, the possible observations are (1,5),(2,5),(3,5),(4,5),(5,4),(5,3),(5,2), and (5,1).

$$P(X=5) = \frac{8}{30} = \frac{4}{15}$$

For X=6, the possible observations are (1,6),(2,6),(3,6),(4,6),(5,6),(6,4),(6,3),(6,2), and (6,1).

$$P(X=6) = \frac{10}{30} = \frac{1}{3}$$

Therefore, the required probability distribution is as follows.

Then, 
$$E(X) = \sum X_i P(X_i)$$

$$= 2 \cdot \frac{1}{15} + 3 \cdot \frac{2}{15} + 4 \cdot \frac{1}{5} + 5 \cdot \frac{4}{15} + 6 \cdot \frac{1}{3}$$

$$=\frac{2}{15}+\frac{2}{5}+\frac{4}{5}+\frac{4}{3}+2$$

$$=\frac{70}{15}$$

$$=\frac{14}{3}$$

---

## Q.36

A random variable X has the probability distribution:

| 1    | 2    | 3    | 4    | 5    | 6    | 7    | 8    |
|------|------|------|------|------|------|------|------|
| 0.15 | 0.23 | 0.12 | 0.10 | 0.20 | 0.08 | 0.07 | 0.05 |

For the events  $E = \{ X \text{ is a prime number} \}$  and  $F = \{ X < 4 \}$  , the probability  $P(E \cup F)$  is:

- (a) 0.35
- (b) 0.77
- (c) 0.87
- (d) 0.50

**Correct Answer:** 0.77

**Solution:**

$$E = \{2, 3, 5, 7\}$$

$$F = \{1, 2, 3\}$$

$$E \cup F = \{1, 2, 3, 5, 7\}$$

$$P(E \cup F) = P(1) + P(2) + P(3) + P(5) + P(7)$$

$$= 0.15 + 0.23 + 0.12 + 0.2 + 0.07$$

$$= 0.77$$

---

