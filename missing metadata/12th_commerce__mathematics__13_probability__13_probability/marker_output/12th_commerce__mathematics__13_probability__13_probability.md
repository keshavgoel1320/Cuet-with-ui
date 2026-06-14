{PAGE_1}

# PROBABILITY

In this chapter, we will discuss the concept of conditional probability of an event given that another event has occurred, which will be helpful in understanding the Baye's theorem, multiplication rule of probability and independence of events. We will also study random variable, its probability distribution, mean of probability distribution.

## TOPIC 1 | Basic of Probability and Conditional Probability

### SOME BASIC DEFINITIONS

**Experiment** An operation which can produce some well-defined outcomes is called an experiment.

**Random Experiment** An experiment is called random experiment, if it satisfies the following two conditions
(i) It has more than one possible outcomes.
(ii) It is not possible to predict the outcome in advance.
e.g. When a fair coin is tossed, it may turn up a head or tail but we are not sure which one of these results will be actually obtained.

**Outcomes and Sample Space** A possible result of a random experiment is called its outcome. The set of all possible outcomes of a random experiment is called its sample space. It is usually denoted by $S$. Each element of a sample space is called a sample point or an event point.
e.g. The sample space of tossing a coin is $S = \{H, T\}$.

**Trial** When a random experiment is repeated under identical conditions and it does not give the same result each time but may result in anyone of the several possible outcomes, then each such action is called a trial and the outcomes are called cases. The number of times the experiment is repeated, is called the number of trials.
e.g. One toss of a coin is a trial, when the coin is tossed $n$ times.

{PAGE_2}

### Event

A subset of the sample space associated with a random experiment is called an event. e.g. On tossing a coin, we have sample space $S = \{H, T\}$. The event of getting a head is given by $E = \{H\}$. Clearly, $E \subseteq S$, so $E = \{H\}$ is an event.

### TYPES OF EVENTS

(i) **Impossible and Sure Events** The empty set $\phi$ and the sample space $S$ describe events (as $S$ and $\phi$ are also subsets of $S$). The empty set $\phi$ is called an impossible event and the whole sample space $S$ is called the sure event. e.g. When we throw a die, then the event of getting a number greater than 6 is an impossible event and the event of getting a number less than 7 is a sure event.
(ii) **Simple Event** If an event has only one sample point of a sample space, then it is called a simple or elementary event. e.g. Let a die be thrown, then sample space $S = \{1, 2, 3, 4, 5, 6\}$. Again, let $A =$ event of getting $3 = \{3\}$. Here, $A$ is a simple event.
(iii) **Compound Events** If an event has more than one sample point, then it is called a compound event. e.g. In the experiment of tossing a coin twice, the events $E =$ exactly one head appeared and $F =$ atleast one head appeared are compound events. The subsets of $S$ associated with these events are $E = \{HT, TH\}$ and $F = \{HT, TH, HH\}$.
(iv) **Equally Likely Events** The given events are said to be equally likely, if none of them is expected to occur in preference to the other. e.g. In throwing an unbiased die, all the six faces are equally likely to come.
(v) **Mutually Exclusive Events** Two or more events are said to be mutually exclusive, if the happening of one excludes the happening of the other, i.e. if no two of them can occur together. If $A$ and $B$ are mutually exclusive events, then $(A \cap B) = \phi$. e.g. In throwing a die, all the 6 faces numbered 1 to 6 are mutually exclusive, since if anyone of these faces comes, the possibility of others in the same trial is ruled out.
(vi) **Exhaustive Events** A set of events are said to be exhaustive, if one of them necessarily occurs whenever the experiment is performed. Let $E_1, E_2, ..., E_n$ be subsets of sample space $S$. Then, events $E_1, E_2, ..., E_n$ are exhaustive events, if $E_1 \cup E_2 \cup ... \cup E_n = S$. e.g. In the experiment of throwing a die, $S = \{1, 2, 3, 4, 5, 6\}$. Let $E_1 =$ event of getting an even number $= \{2, 4, 6\}$ and $E_2 =$ event of getting an odd number $= \{1, 3, 5\}$. Here, $E_1 \cup E_2 = S$. So, $E_1$ and $E_2$ are exhaustive events.
(vii) **Complement of an Event** Let $A$ be an event in a sample space $S$, then complement of $A$ is the set of all sample points, which are not in $A$ and it is denoted by $A'$ or $\bar{A}$, i.e. $A' = \{n : n \in S, n \notin A\}$. e.g. In the random experiment of throwing a die, the sample space $S = \{1, 2, 3, 4, 5, 6\}$ and if we define the event $E$ as getting a multiple of 3, then complement of $E$ is $\bar{E} = \{1, 2, 4, 5\}$.

## PROBABILITY OF AN EVENT

If there are $n$ elementary equally likely events associated with a random experiment and $m$ of them are favourable to an event $A$, then the probability of happening or occurrence of $A$ is denoted by $P(A)$ and defined as
$$P(A) = \frac{m}{n} = \frac{\text{Number of elementary events favourable to event } A}{\text{Total number of elementary events of the experiment}}$$

Note
(i) $0 \le P(A) \le 1$
(ii) Probability of impossible event is zero.
(iii) Probability of sure event is 1.
(iv) $P(A \cup A') = 1$
(v) $P(A \cap A') = 0$
(vi) Sometimes, we have to select $r$ objects from $n$ distinct objects, then we use the formula $^nC_r = \dfrac{n!}{r!(n - r)!}, 0 \le r \le n$.

{PAGE_3}

### Coin

A coin has two sides, head and tail. If an experiment consists of more than one coin, then coins are considered as distinct, if not otherwise stated.
(i) Sample space of one coin $= \{H, T\}$
(ii) Sample space of two coins $= \{(H, T), (T, H), (H, H), (T, T)\}$
(iii) Sample space of three coins $= \{(H, H, H), (H, H, T), (H, T, H), (T, H, H), (H, T, T), (T, H, T), (T, T, H), (T, T, T)\}$

### Die

A die has six faces marked 1, 2, 3, 4, 5 and 6. If we have more than one die, then all dice are considered as distinct, if not otherwise stated.
(i) Sample space of a die $= \{1, 2, 3, 4, 5, 6\}$
(ii) Sample space of two dice $= \{(1, 1), (1, 2), ..., (1, 6), (2, 1), ..., (2, 6), (3, 1), ..., (3, 6), (4, 1), ..., (4, 6), (5, 1), ..., (5, 6), (6, 1), ..., (6, 6)\}$ (36 ordered pairs).

### Playing Cards

A pack of playing cards has 52 cards. There are 4 suits namely spade, heart, diamond and club, each having 13 cards. There are two colours, red (heart and diamond) and black (spade and club), each having 26 cards. In 13 cards of each suit, there are 3 face cards namely king, queen and jack, so there are in all 12 face cards. The 12 face cards along with 4 ace cards are together known as 16 honour cards, i.e. 4 ace, 4 king, 4 queen and 4 jack. [Cards (52) → Colours: Red (26) = Heart (13) + Diamond (13); Black (26) = Club (13) + Spade (13).]

EXAMPLE |1| 4 cards are drawn from a well-shuffled deck of 52 cards. What is the probability of obtaining 3 diamond cards?

Sol. Total number of cards in a deck $= 52$. Total number of ways of selecting 4 cards out of 52 cards, $n(S) = {}^{52}C_4$. Let $E =$ event of getting 3 diamond and one another card. Then, $n(E) = {}^{13}C_3 \times {}^{39}C_1$.
$$\therefore P(E) = \frac{n(E)}{n(S)} = \frac{{}^{13}C_3 \times {}^{39}C_1}{{}^{52}C_4}$$

## Important Results on Probability

1. **Addition Theorem of Probability**
(i) For two events $A$ and $B$, $P(A \cup B) = P(A) + P(B) - P(A \cap B)$. If $A$ and $B$ are mutually exclusive events, then $P(A \cup B) = P(A) + P(B)$ [since $P(A \cap B) = 0$].
(ii) For three events $A, B$ and $C$, $P(A \cup B \cup C) = P(A) + P(B) + P(C) - P(A \cap B) - P(B \cap C) - P(A \cap C) + P(A \cap B \cap C)$.
2. If $A$ and $B$ are two events, then
(i) $P(\bar{A} \cap B) = P(B) - P(A \cap B)$
(ii) $P(A \cap \bar{B}) = P(A) - P(A \cap B)$
(iii) $P[(A \cap \bar{B}) \cup (\bar{A} \cap B)] = P(A) + P(B) - 2P(A \cap B)$
(iv) $P(\bar{A} \cap \bar{B}) = 1 - P(A \cup B)$
(v) $P(\bar{A} \cup \bar{B}) = 1 - P(A \cap B)$
(vi) $P(A \cap \bar{B}) + P(\bar{A} \cap B) = P(A) + P(B) - 2P(A \cap B)$
(vii) $P(A) = P(A \cap B) + P(A \cap \bar{B})$
(viii) $P(\text{exactly one of } A, B \text{ occurs}) = P(A) + P(B) - 2P(A \cap B) = P(A \cup B) - P(A \cap B)$
3. If $A, B$ and $C$ are three events, then $P(\text{exactly one of } A, B, C \text{ occurs}) = P(A) + P(B) + P(C) - 2P(A \cap B) - 2P(B \cap C) - 2P(A \cap C) + 3P(A \cap B \cap C)$.
4. $P(\bar{A}) = 1 - P(A)$

EXAMPLE |2| If $A$ and $B$ are two events such that $P(A) = 0.42, P(B) = 0.48$ and $P(A \cap B) = 0.16$, then find $P(A \cup B)$.

Sol. $P(A \cup B) = P(A) + P(B) - P(A \cap B) = 0.42 + 0.48 - 0.16 = 0.74$

EXAMPLE |3| There are 25 tickets bearing numbers from 1 to 25. One ticket is drawn at random. Find the probability that the number on it is a multiple of 5 or 6.

{PAGE_4}

Sol. Let $E =$ event of getting a multiple of 5, $F =$ event of getting a multiple of 6 and $E \cap F =$ event of getting a multiple of 5 and 6, i.e. 30.
$$P(E) = \frac{5}{25} \ [\because E = \{5, 10, 15, 20, 25\}], \quad P(F) = \frac{4}{25} \ [\because F = \{6, 12, 18, 24\}], \quad P(E \cap F) = 0 \ [\because E \cap F = \phi]$$
$\therefore$ Required probability, $P(E \cup F) = P(E) + P(F) - P(E \cap F) = \dfrac{5}{25} + \dfrac{4}{25} - 0 = \dfrac{9}{25}$

## CONDITIONAL PROBABILITY

If $A$ and $B$ are two events associated with the same sample space of a random experiment, then conditional probability of the event $A$ given that $B$ has occurred, i.e. $P(A/B)$ is given by
$$P\left(\frac{A}{B}\right) = \frac{P(A \cap B)}{P(B)}, \text{ provided } P(B) \neq 0$$
Probability of occurrence of event $B$, when $A$ has already occurred i.e. $P(B/A)$ is given by
$$P\left(\frac{B}{A}\right) = \frac{P(B \cap A)}{P(A)}, \text{ provided } P(A) \neq 0$$

## Properties of Conditional Probability

Let $A$ and $B$ be the events of a sample space $S$ of an experiment, then
(i) $P(S/A) = P(A/A) = 1$
(ii) If $A$ and $B$ are any two events of a sample space $S$ and $C$ is an event of $S$, such that $P(C) \neq 0$, then $P((A \cup B)/C) = P(A/C) + P(B/C) - P((A \cap B)/C)$. In particular, if $A$ and $B$ are disjoint events, then $P\left(\dfrac{A \cup B}{C}\right) = P\left(\dfrac{A}{C}\right) + P\left(\dfrac{B}{C}\right)$.
(iii) $P(A'/B) = 1 - P(A/B)$, where $A'$ is complement of $A$.

Note If $A$ and $B$ are mutually exclusive events, then $P(A/B) = 0$.

## METHOD TO SOLVE PROBLEM BASED ON CONDITIONAL PROBABILITY

To solve problems based on conditional probability, we use the following steps.
I. Firstly, write the sample space for the given experiment and then assume the given events as $A, B$, which are associated with the sample space.
II. Find the probability of that event $A$ or $B$, which is already occurred and find $P(A \cap B)$.
III. Find the required conditional probability by using suitable formula $P\left(\dfrac{A}{B}\right) = \dfrac{P(A \cap B)}{P(B)}$ or $P\left(\dfrac{B}{A}\right) = \dfrac{P(A \cap B)}{P(A)}$.

EXAMPLE |4| If $P(A) = \dfrac{6}{11}, P(B) = \dfrac{5}{11}$ and $P(A \cup B) = \dfrac{7}{11}$, then find (i) $P(A \cap B)$ (ii) $P(A/B)$ (iii) $P(B/A)$. [NCERT]

Sol. (i) $P(A \cup B) = P(A) + P(B) - P(A \cap B) \Rightarrow \dfrac{7}{11} = \dfrac{6}{11} + \dfrac{5}{11} - P(A \cap B) \Rightarrow P(A \cap B) = \dfrac{4}{11}$
(ii) $P\left(\dfrac{A}{B}\right) = \dfrac{P(A \cap B)}{P(B)} = \dfrac{4/11}{5/11} = \dfrac{4}{5}$
(iii) $P\left(\dfrac{B}{A}\right) = \dfrac{P(A \cap B)}{P(A)} = \dfrac{4/11}{6/11} = \dfrac{2}{3}$

EXAMPLE |5| Two dice are thrown. Find the probability of getting an even number on first die, if the outcomes on two dice always exhibits a sum of 8.

Sol. Here, two dice are thrown, so sample space $S$ has $n(S) = 36$. Let $A =$ event of getting an even number on first die $= \{(2,1),...,(2,6),(4,1),...,(4,6),(6,1),...,(6,6)\}$, so $n(A) = 18$. And $B =$ event of getting a sum of 8 $= \{(2, 6), (3, 5), (4, 4), (5, 3), (6, 2)\}$, so $n(B) = 5$.

{PAGE_5}

Here, $(A \cap B) = \{(2, 6), (4, 4), (6, 2)\}$, so $n(A \cap B) = 3$. Now, $P(A \cap B) = \dfrac{3}{36}$ and $P(B) = \dfrac{5}{36}$. Since we have to find the conditional probability of getting an even number on first die, when the dice always exhibits a sum of 8,
$$\text{Required probability} = P\left(\frac{A}{B}\right) = \frac{P(A \cap B)}{P(B)} = \frac{3/36}{5/36} = \frac{3}{5}$$

EXAMPLE |6| Given that the two numbers appearing on throwing two dice are different. Find the probability of the events (i) the sum of numbers on the dice is 4. (ii) the sum of numbers on the dice is not 4. [NCERT]

Sol. Here, two dice are thrown, so $n(S) = 36$. Let $E$ be the event of getting sum of the numbers on the dice is 4 and $F$ be the event that numbers appearing on the two dice are different. Then, $E = \{(1, 3), (2, 2), (3, 1)\}$, so $n(E) = 3$ and $F$ consists of all 30 pairs with different numbers, so $n(F) = 30$. Here, $E \cap F = \{(1, 3), (3, 1)\}$, so $n(E \cap F) = 2$.
$$P(F) = \frac{30}{36} = \frac{5}{6} \quad \text{and} \quad P(E \cap F) = \frac{2}{36} = \frac{1}{18}$$
(i) $P\left(\dfrac{E}{F}\right) = \dfrac{P(E \cap F)}{P(F)} = \dfrac{1/18}{5/6} = \dfrac{1}{15}$
(ii) $P\left(\dfrac{E'}{F}\right) = 1 - P\left(\dfrac{E}{F}\right) = 1 - \dfrac{1}{15} = \dfrac{14}{15}$

EXAMPLE |7| Consider the experiment of tossing a coin. If the coin shows head, toss it again but if it shows tail, then throw a die. Find the conditional probability of the event that 'the die shows a number greater than 4' given that there is atleast one tail. [NCERT; Delhi 2014C]

Sol. The sample space is $S = \{(H, H), (H, T), (T, 1), (T, 2), (T, 3), (T, 4), (T, 5), (T, 6)\}$ [tree: Head(H) → (H,H), (H,T); Tail(T) → (T,1),...,(T,6)]. The probabilities of these elementary events are
$$P\{(H, H)\} = \frac{1}{2} \times \frac{1}{2} = \frac{1}{4}, \quad P\{(H, T)\} = \frac{1}{4}, \quad P\{(T, i)\} = \frac{1}{2} \times \frac{1}{6} = \frac{1}{12} \text{ for } i = 1, 2, ..., 6$$
Consider the following events: $A =$ the die shows a number greater than 4, and $B =$ there is atleast one tail.

{PAGE_6}

We have, $A = \{(T, 5), (T, 6)\}$, $B = \{(H, T), (T, 1), (T, 2), (T, 3), (T, 4), (T, 5), (T, 6)\}$ and $A \cap B = \{(T, 5), (T, 6)\}$.
$$P(B) = \frac{1}{4} + \frac{1}{12} + \frac{1}{12} + \frac{1}{12} + \frac{1}{12} + \frac{1}{12} + \frac{1}{12} = \frac{3}{4} \quad \text{and} \quad P(A \cap B) = \frac{1}{12} + \frac{1}{12} = \frac{1}{6}$$
$$\therefore \text{Required probability} = P\left(\frac{A}{B}\right) = \frac{P(A \cap B)}{P(B)} = \frac{1/6}{3/4} = \frac{2}{9}$$
Note Here, the elementary events are not equally likely. So, we cannot say that $P(B) = \dfrac{7}{8}, P(A \cap B) = \dfrac{2}{8}$.

## TOPIC PRACTICE 1

### OBJECTIVE TYPE QUESTIONS

1. A die is thrown once. Let $A$ be the event that the number obtained is greater than 3. Let $B$ be the event that the number obtained is less than 5. Then, $P(A \cup B)$ is [All India 2020]
(a) $\dfrac{2}{5}$ (b) $\dfrac{3}{5}$ (c) 0 (d) 1
2. From the set $\{1, 2, 3, 4, 5\}$, two numbers $a$ and $b\,(a \neq b)$ are chosen at random. The probability that $\dfrac{a}{b}$ is an integer, is [Delhi 2020]
(a) $\dfrac{1}{3}$ (b) $\dfrac{1}{4}$ (c) $\dfrac{1}{2}$ (d) $\dfrac{3}{5}$
3. Three dice are thrown simultaneously. The probability of obtaining a total score of 5 is [Delhi 2020]
(a) $\dfrac{5}{216}$ (b) $\dfrac{1}{6}$ (c) $\dfrac{1}{36}$ (d) $\dfrac{1}{49}$
4. A card is picked at random from a pack of 52 playing cards. Given that the picked card is a queen, the probability of this card to be a card of spade is [All India 2020]
(a) $\dfrac{1}{3}$ (b) $\dfrac{4}{13}$ (c) $\dfrac{1}{4}$ (d) $\dfrac{1}{2}$

### VERY SHORT ANSWER Type Questions

5. Events $E$ and $F$ are such that $P$(not $E$ or not $F$) $= 0.25$. State whether $E$ and $F$ are mutually exclusive.
6. If $P\left(\dfrac{A}{B}\right) > P(A)$, then prove that $P\left(\dfrac{B}{A}\right) > P(B)$. [NCERT]

### SHORT ANSWER Type I Questions

7. Three distinct numbers are chosen randomly from the first 50 natural numbers. Find the probability that all the three numbers are divisible by both 2 and 3. [Delhi 2020]
8. Find $[P(B/A) + P(A/B)]$, if $P(A) = \dfrac{3}{10}, P(B) = \dfrac{2}{5}$ and $P(A \cap B) = \dfrac{1}{5}$. [Delhi 2020]
9. The probability that atleast one of the two events $A$ and $B$ occurs is 0.6. If $A$ and $B$ occur simultaneously with probability 0.3, then evaluate $P(\bar{A}) + P(\bar{B})$. [NCERT Exemplar]
10. If $P(\text{not } A) = 0.7, P(B) = 0.7$ and $P(B/A) = 0.5$, then find $P(A/B)$. [All India 2019]

### SHORT ANSWER Type II Questions

11. A black and a red die are rolled together. Find the conditional probability of obtaining the sum 8, given that the red die resulted in a number less than 4. [CBSE 2018]
12. Given that $E$ and $F$ are events such that $P(E) = 0.6, P(F) = 0.3$ and $P(E \cap F) = 0.2$. Find $P\left(\dfrac{E}{F}\right)$ and $P\left(\dfrac{F}{E}\right)$. [NCERT]
13. If $P(A) = 0.8, P(B) = 0.5$ and $P\left(\dfrac{B}{A}\right) = 0.4$, then find the value of $P(A \cup B)$. [NCERT]
14. If $P(B) = \dfrac{3}{5}, P(A/B) = \dfrac{1}{2}$ and $P(A \cup B) = \dfrac{4}{5}$, then find $P(A \cup B)' + P(A' \cup B)$. [NCERT Exemplar]
15. If $P(A) = \dfrac{2}{5}, P(B) = \dfrac{3}{10}$ and $P(A \cap B) = \dfrac{1}{5}$, then find $P(A'/B') \cdot P(B'/A')$. [NCERT Exemplar]

{PAGE_7}

16. $A$ and $B$ are two events such that $P(A) \neq 0$. Find $P\left(\dfrac{B}{A}\right)$, if (i) $A$ is a subset of $B$. (ii) $A \cap B = \phi$. [NCERT]
17. A fair die is rolled. Consider the following events $A = \{2, 4, 6\}, B = \{4, 5\}$ and $C = \{3, 4, 5, 6\}$. Find (i) $P(A \cup B / C)$ (ii) $P(A \cap B / C)$. [NCERT]
18. Assume that each born child is equally likely to be a boy or a girl. If a family has two children, then what is the conditional probability that both are girls, given that (i) the youngest is a girl? (ii) atleast one is a girl? [NCERT; Delhi 2014]
19. A couple has 2 children. Find the probability that both are boys, if it is known that (i) one of them is a boy. (ii) the elder child is a boy. [Delhi 2014C]
20. A couple has two children. Find the probability that both children are males, if it is known that atleast one of the children is male. [NCERT]
21. Two coins are tossed once, if $E$ : tail appears on one coin and $F$ : one coin shows head, then find $P\left(\dfrac{E}{F}\right)$. [NCERT]
22. A die is thrown three times. Events $A$ and $B$ are defined as below: $A$ : 4 on the third throw; $B$ : 6 on the first and 5 on the second throw. Find the probability of $A$, given that $B$ has already occurred. [NCERT]
23. A die is thrown twice and the sum of the numbers appearing is observed to be 8. What is the conditional probability that the number 5 has appeared atleast once? [NCERT]
24. A black and a red die are rolled. Find the conditional probability of obtaining a sum greater than 9, given that the black die resulted in a 5. [NCERT]
25. An instructor has a question bank consisting of 300 easy true/false questions, 200 difficult true/false questions, 500 easy multiple choice questions and 400 difficult multiple choice questions. If a question is selected at random from the question bank, then what is the probability that it will be an easy question, given that it is a multiple choice question? [NCERT]
26. In a college, 70% students pass in Physics, 75% students pass in Mathematics and 10% students fail in both. One student is chosen at random. What is the probability that (i) he passes in Physics and Mathematics? (ii) he passes in Mathematics, given that he passes in Physics? (iii) he passes in Physics, given that he passes in Mathematics?
27. In a hostel, 60% of the students read Hindi newspaper, 40% read English newspaper and 20% read both Hindi and English newspapers. A student is selected at random. (i) Find the probability that he/she reads neither Hindi nor English newspaper. (ii) If he/she reads Hindi newspaper, then find the probability that she reads English newspaper. (iii) If he/she reads English newspaper, then find the probability he/she reads Hindi newspaper. [NCERT; Delhi 2011]
28. Consider the experiment of throwing a die, if a multiple of 3 comes up, then throw the die again and if any other number comes, then toss a coin. Find the conditional probability of the event 'the coin shows a tail', given that 'atleast one die shows 3'. [NCERT]

### HINTS & SOLUTIONS

1. (d) Now, $A = \{4, 5, 6\}$ and $B = \{1, 2, 3, 4\}$. $P(A \cup B) = P(A) + P(B) - P(A \cap B) = \dfrac{3}{6} + \dfrac{4}{6} - \dfrac{1}{6} = \dfrac{6}{6} = 1$
2. (c) We have the set $\{1, 2, 3, 4, 5\}$. Sample space of choosing two numbers $= {}^5C_2 = 10$. Favourable outcomes (where $a/b$ is an integer) are $\left\{\dfrac{2}{1}, \dfrac{3}{1}, \dfrac{4}{1}, \dfrac{5}{1}, \dfrac{4}{2}\right\} = 5$. $\therefore$ Required probability $= \dfrac{5}{10} = \dfrac{1}{2}$
3. (c) Three dice are thrown simultaneously. Favourable outcomes (total 5) $= \{(1, 1, 3), (1, 3, 1), (3, 1, 1), (1, 2, 2), (2, 1, 2), (2, 2, 1)\} = 6$. Total outcomes $= 6^3 = 216$. $\therefore$ Required probability $= \dfrac{6}{216} = \dfrac{1}{36}$

{PAGE_8}

4. (c) Let $A$ be the event that card drawn is a spade and $B$ be the event that card drawn is a queen. We have 13 spades, 4 queens and one queen is a spade. $\therefore P(A) = \dfrac{13}{52} = \dfrac{1}{4}, P(B) = \dfrac{4}{52} = \dfrac{1}{13}$ and $P(A \cap B) = \dfrac{1}{52}$. $\therefore P\left(\dfrac{A}{B}\right) = \dfrac{P(A \cap B)}{P(B)} = \dfrac{1/52}{1/13} = \dfrac{1}{4}$
5. Given, $P(\text{not } E \text{ or not } F) = 0.25 \Rightarrow P(E' \cup F') = P(E \cap F)' = 0.25$. Since $P(E \cap F)' + P(E \cap F) = 1$, $P(E \cap F) = 1 - 0.25 = 0.75 \neq 0$. Hence, $E$ and $F$ are not mutually exclusive.
6. Given, $P\left(\dfrac{A}{B}\right) > P(A) \Rightarrow \dfrac{P(A \cap B)}{P(B)} > P(A) \Rightarrow \dfrac{P(A \cap B)}{P(A)} > P(B) \Rightarrow P\left(\dfrac{B}{A}\right) > P(B)$. Hence proved.
7. Three distinct numbers are chosen from first 50 natural numbers in ${}^{50}C_3$ ways. Numbers divisible by both 2 and 3 (i.e. by 6) from first 50 are $\{6, 12, 18, 24, 30, 36, 42, 48\}$, which are 8. $\therefore$ Required probability $= \dfrac{{}^8C_3}{{}^{50}C_3} = \dfrac{8 \times 7 \times 6}{50 \times 49 \times 48} = \dfrac{1}{350}$
8. We have, $P(A) = \dfrac{3}{10}, P(B) = \dfrac{2}{5}$ and $P(A \cup B) = \dfrac{3}{5}$. Since $P(A \cup B) = P(A) + P(B) - P(A \cap B)$, $\dfrac{3}{5} = \dfrac{3}{10} + \dfrac{2}{5} - P(A \cap B) \Rightarrow P(A \cap B) = \dfrac{1}{10}$.
$$[P(B/A) + P(A/B)] = \frac{P(A \cap B)}{P(A)} + \frac{P(A \cap B)}{P(B)} = \frac{1/10}{3/10} + \frac{1/10}{2/5} = \frac{1}{3} + \frac{1}{4} = \frac{7}{12}$$
9. $A \cup B$ denotes the occurrence of atleast one of $A$ and $B$, and $A \cap B$ denotes both occurring. So $P(A \cup B) = 0.6$ and $P(A \cap B) = 0.3$. Since $P(A \cup B) = P(A) + P(B) - P(A \cap B)$, $0.6 = P(A) + P(B) - 0.3 \Rightarrow P(A) + P(B) = 0.9$. Then $[1 - P(\bar{A})] + [1 - P(\bar{B})] = 0.9 \Rightarrow P(\bar{A}) + P(\bar{B}) = 2 - 0.9 = 1.1$
10. Given, $P(A') = 0.7, P(B) = 0.7$ and $P\left(\dfrac{B}{A}\right) = 0.5$. Clearly, $P(A) = 1 - 0.7 = 0.3$. From $P\left(\dfrac{B}{A}\right) = \dfrac{P(A \cap B)}{P(A)}$, $0.5 = \dfrac{P(A \cap B)}{0.3} \Rightarrow P(A \cap B) = 0.15$. $\therefore P\left(\dfrac{A}{B}\right) = \dfrac{P(A \cap B)}{P(B)} = \dfrac{0.15}{0.7} = \dfrac{3}{14}$
11. Denote numbers on the black die by $B_1, ..., B_6$ and red die by $R_1, ..., R_6$, so $n(S) = 36$. Let $A =$ sum is 8 $= \{(B_2, R_6), (B_3, R_5), (B_4, R_4), (B_5, R_3), (B_6, R_2)\}$ and $B =$ red die shows a number less than 4 (18 pairs). Then $A \cap B = \{(B_5, R_3), (B_6, R_2)\}$. $\therefore P\left(\dfrac{A}{B}\right) = \dfrac{2/36}{18/36} = \dfrac{1}{9}$
12. Similar as Example 4 (ii) and (iii). [Ans. $\dfrac{2}{3}$ and $\dfrac{1}{3}$]
13. Hint $P(A \cap B) = P(A) \times P(B/A)$ and $P(A \cup B) = P(A) + P(B) - P(A \cap B)$. [Ans. 0.98]
14. Here, $P(B) = \dfrac{3}{5}, P(A/B) = \dfrac{1}{2}$ and $P(A \cup B) = \dfrac{4}{5}$. From $P(A/B) = \dfrac{P(A \cap B)}{P(B)}$, $P(A \cap B) = \dfrac{1}{2} \times \dfrac{3}{5} = \dfrac{3}{10}$. Then $P(A) = P(A \cup B) + P(A \cap B) - P(B) = \dfrac{4}{5} + \dfrac{3}{10} - \dfrac{3}{5} = \dfrac{1}{2}$. Now $P(A \cup B)' = 1 - \dfrac{4}{5} = \dfrac{1}{5}$ and $P(A' \cup B') = 1 - P(A \cap B) = \dfrac{4}{5}$. $\therefore P(A \cup B)' + P(A' \cup B') = \dfrac{1}{5} + \dfrac{4}{5} = 1$

{PAGE_9}

15. Hint $P\left(\dfrac{A'}{B'}\right) \times P\left(\dfrac{B'}{A'}\right) = \dfrac{[1 - P(A \cup B)]^2}{[1 - P(B)][1 - P(A)]}$. [Ans. $\dfrac{25}{42}$]
16. Hint For (i) $A \subseteq B \Rightarrow P(A \cap B) = P(A)$; for (ii) $A \cap B = \phi$. [Ans. (i) 1 (ii) 0]
17. Given events are $A = \{2, 4, 6\}, B = \{4, 5\}$ and $C = \{3, 4, 5, 6\}$. Sample space $S = \{1, 2, 3, 4, 5, 6\}$. Now, $A \cup B = \{2, 4, 5, 6\}, A \cap B = \{4\}$, $(A \cup B) \cap C = \{4, 5, 6\}$ and $A \cap B \cap C = \{4\}$. So $n(C) = 4, n[(A \cup B) \cap C] = 3, n(A \cap B \cap C) = 1$.
(i) $P\left(\dfrac{A \cup B}{C}\right) = \dfrac{n[(A \cup B) \cap C]}{n(C)} = \dfrac{3}{4}$
(ii) $P\left(\dfrac{A \cap B}{C}\right) = \dfrac{n(A \cap B \cap C)}{n(C)} = \dfrac{1}{4}$
18. Let $B/b$ denote elder/younger boy and $G/g$ denote elder/younger girl. For two children, $S = \{Bb, Bg, Gg, Gb\}$, $n(S) = 4$. Let $A =$ both girls $= \{Gg\}$.
(i) Let $E_1 =$ youngest child is a girl $= \{Bg, Gg\}$, $P(E_1) = \dfrac{1}{2}$, $A \cap E_1 = \{Gg\}$, $P(A \cap E_1) = \dfrac{1}{4}$. $\therefore P\left(\dfrac{A}{E_1}\right) = \dfrac{1/4}{1/2} = \dfrac{1}{2}$
(ii) Let $E_2 =$ atleast one is a girl $= \{Bg, Gg, Gb\}$, $P(E_2) = \dfrac{3}{4}$, $A \cap E_2 = \{Gg\}$. $\therefore P\left(\dfrac{A}{E_2}\right) = \dfrac{1/4}{3/4} = \dfrac{1}{3}$
19. Solve as Question 18. [Ans. (i) $\dfrac{1}{3}$ (ii) $\dfrac{1}{2}$]
20. Hint $A =$ both children male, $B =$ atleast one child male, so $P(A) = \dfrac{1}{4}, P(B) = \dfrac{3}{4}, P(A \cap B) = \dfrac{1}{4}$, $P\left(\dfrac{A}{B}\right) = \dfrac{P(A \cap B)}{P(B)}$. [Ans. $\dfrac{1}{3}$]
21. Hint $P(E) = \dfrac{2}{4}, P(F) = \dfrac{2}{4}, P(E \cap F) = \dfrac{2}{4}$, $P\left(\dfrac{E}{F}\right) = \dfrac{P(E \cap F)}{P(F)}$. [Ans. 1]
22. Hint $P(B) = \dfrac{6}{216}, P(A \cap B) = \dfrac{1}{216}$, $P\left(\dfrac{A}{B}\right) = \dfrac{P(A \cap B)}{P(B)}$. [Ans. $\dfrac{1}{6}$]
23. Hint Let $E$ : sum is 8, $F$ : number 5 appears atleast once. Then $P(E) = \dfrac{5}{36}, P(F) = \dfrac{11}{36}, P(E \cap F) = \dfrac{2}{36}$. Required $= P\left(\dfrac{F}{E}\right)$. [Ans. $\dfrac{2}{5}$]
24. Hint $A =$ sum greater than 9, $B =$ black die resulted 5. $P(A) = \dfrac{6}{36}, P(B) = \dfrac{6}{36}, P(A \cap B) = \dfrac{2}{36}$, $P\left(\dfrac{A}{B}\right) = \dfrac{P(A \cap B)}{P(B)}$. [Ans. $\dfrac{1}{3}$]
25. Total number of questions, $n(S) = 300 + 200 + 500 + 400 = 1400$. Let $E =$ easy and $F =$ multiple choice. Then $n(E) = 800, P(E) = \dfrac{800}{1400} = \dfrac{4}{7}$; $n(F) = 900, P(F) = \dfrac{900}{1400} = \dfrac{9}{14}$; $P(E \cap F) = \dfrac{500}{1400} = \dfrac{5}{14}$. $\therefore P\left(\dfrac{E}{F}\right) = \dfrac{5/14}{9/14} = \dfrac{5}{9}$

{PAGE_10}

26. $P(A) =$ probability of students passed in Physics $= \dfrac{70}{100}$; $P(B) =$ probability passed in Mathematics $= \dfrac{75}{100}$; $P(A' \cap B') =$ probability fail in both $= \dfrac{10}{100}$. Since $P(A' \cap B') = 1 - P(A \cup B)$, $P(A \cup B) = 1 - \dfrac{10}{100} = \dfrac{90}{100}$.
(i) $P(A \cap B) = P(A) + P(B) - P(A \cup B) = \dfrac{70}{100} + \dfrac{75}{100} - \dfrac{90}{100} = \dfrac{55}{100} = \dfrac{11}{20}$
(ii) $P\left(\dfrac{B}{A}\right) = \dfrac{P(A \cap B)}{P(A)} = \dfrac{55/100}{70/100} = \dfrac{11}{14}$
(iii) $P\left(\dfrac{A}{B}\right) = \dfrac{P(A \cap B)}{P(B)} = \dfrac{55/100}{75/100} = \dfrac{11}{15}$
27. Let $H =$ student reading Hindi newspaper and $E =$ student reading English. With $n(S) = 100, n(H) = 60, n(E) = 40, n(H \cap E) = 20$: $P(H) = \dfrac{3}{5}, P(E) = \dfrac{2}{5}, P(H \cap E) = \dfrac{1}{5}$.
(i) $P(H' \cap E') = 1 - P(H \cup E) = 1 - \left[\dfrac{3}{5} + \dfrac{2}{5} - \dfrac{1}{5}\right] = \dfrac{1}{5}$
(ii) $P\left(\dfrac{E}{H}\right) = \dfrac{P(E \cap H)}{P(H)} = \dfrac{1/5}{3/5} = \dfrac{1}{3}$
(iii) $P\left(\dfrac{H}{E}\right) = \dfrac{P(H \cap E)}{P(E)} = \dfrac{1/5}{2/5} = \dfrac{1}{2}$
28. Similar as Example 7. [Ans. 0]

## TOPIC 2 | Multiplication Theorem on Probability and Independent Events

### MULTIPLICATION THEOREM

Let $A$ and $B$ be two events associated with a random experiment, then
$$P(A \cap B) = \begin{cases} P(A) \cdot P(B/A), & \text{where } P(A) \neq 0 \\ P(B) \cdot P(A/B), & \text{where } P(B) \neq 0 \end{cases}$$
Here, $A \cap B$ denotes the simultaneous occurrence of the events $A$ and $B$. The event $A \cap B$ is also written as $AB$. The above result is known as the multiplication rule of probability.

EXAMPLE |1| Find the probability of drawing a diamond card in each of the two consecutive draws from a well-shuffled pack of cards, if the card drawn is not replaced after the first draw.

Sol. Let $A$ be the event of drawing a diamond card in the first draw and $B$ in the second draw. Then, $P(A) = \dfrac{13}{52} = \dfrac{1}{4}$. After drawing a diamond card in the first draw, 51 cards are left of which 12 are diamonds. $\therefore P\left(\dfrac{B}{A}\right) = \dfrac{12}{51} = \dfrac{4}{17}$. Now, required probability $= P(A \cap B) = P(A) \cdot P\left(\dfrac{B}{A}\right) = \dfrac{1}{4} \times \dfrac{4}{17} = \dfrac{1}{17}$

{PAGE_11}

EXAMPLE |2| A bag contains 19 tickets, numbered from 1 to 19. A ticket is drawn and then another ticket is drawn without replacement. Find the probability that both tickets will show even numbers.

Sol. Let $A$ be the event of drawing an even numbered ticket in the first draw and $B$ in the second draw. Required probability $= P(A \cap B) = P(A) \cdot P(B/A)$. There are 9 even numbered tickets, so $P(A) = \dfrac{9}{19}$. After the first (not replaced), 18 tickets remain with 8 even numbered, so $P\left(\dfrac{B}{A}\right) = \dfrac{8}{18} = \dfrac{4}{9}$. Hence, required probability $= \dfrac{9}{19} \times \dfrac{4}{9} = \dfrac{4}{19}$

## Multiplication Rule for More than Two Events

Let $E, F, G$ and $H$ be four events of sample space $S$. Then,
(i) $P(E \cap F \cap G) = P(E) \cdot P\left(\dfrac{F}{E}\right) \cdot P\left(\dfrac{G}{E \cap F}\right)$
(ii) $P(E \cap F \cap G \cap H) = P(E) \cdot P\left(\dfrac{F}{E}\right) \cdot P\left(\dfrac{G}{E \cap F}\right) \cdot P\left(\dfrac{H}{E \cap F \cap G}\right)$

EXAMPLE |3| Three cards are drawn successively without replacement from a pack of 52 well-shuffled cards. What is the probability that first two cards are king and the third card drawn is an ace?

Sol. Let $A, B$ and $C$ be the events of drawing a king in first draw, a king in second draw and an ace in third draw, respectively. $P(A) = \dfrac{4}{52}$, $P\left(\dfrac{B}{A}\right) = \dfrac{3}{51}$ (remaining 51 cards) and $P\left(\dfrac{C}{A \cap B}\right) = \dfrac{4}{50}$. Now, required probability $= P(A) \cdot P\left(\dfrac{B}{A}\right) \cdot P\left(\dfrac{C}{A \cap B}\right) = \dfrac{4}{52} \times \dfrac{3}{51} \times \dfrac{4}{50} = \dfrac{2}{5525}$

EXAMPLE |4| A bag contains 5 white, 7 red and 8 black balls. If four balls are drawn one by one without replacement, then find the probability of getting all white balls.

Sol. Let $A, B, C$ and $D$ denote events of getting a white ball in first, second, third and fourth draw. Probability of getting all white balls $= P(A) P(B/A) P(C/A \cap B) P(D/A \cap B \cap C)$. Here $P(A) = \dfrac{5}{20} = \dfrac{1}{4}, P(B/A) = \dfrac{4}{19}, P(C/A \cap B) = \dfrac{3}{18} = \dfrac{1}{6}, P(D/A \cap B \cap C) = \dfrac{2}{17}$.
$$\therefore \text{Required probability} = \frac{1}{4} \times \frac{4}{19} \times \frac{1}{6} \times \frac{2}{17} = \frac{1}{969}$$

## INDEPENDENT EVENTS

Two events $A$ and $B$ are said to be independent, if the occurrence or non-occurrence of one event does not affect the occurrence or non-occurrence of another event. Two events $E$ and $F$ are said to be independent, if $P\left(\dfrac{E}{F}\right) = P(E)$, provided $P(E) \neq 0$ and $P\left(\dfrac{F}{E}\right) = P(F)$, provided $P(F) \neq 0$. In other words, $E$ and $F$ are independent, if $P(E \cap F) = P(E) \cdot P(F)$.

{PAGE_12}

## Some Important Results

1. Two events $E$ and $F$ are said to be dependent, if they are not independent, i.e. $P(E \cap F) \neq P(E) \cdot P(F)$.
2. Two experiments are said to be independent, if for every pair of events $E$ and $F$ (where $E$ is associated with the first experiment and $F$ with the second), $P(E \cap F) = P(E) \cdot P(F)$, calculated separately on the basis of two experiments.
3. **Difference between independent events and mutually exclusive events** (i) The term independent is defined in terms of probability of events, whereas mutually exclusive is defined in terms of subsets of sample space. (ii) Mutually exclusive events never have a common outcome, but independent events may have a common outcome. Two independent events having non-zero probabilities cannot be mutually exclusive, and conversely.
4. Three events $A, B$ and $C$ are said to be mutually independent, if $P(A \cap B) = P(A) \cdot P(B), P(A \cap C) = P(A) \cdot P(C), P(B \cap C) = P(B) \cdot P(C)$ and $P(A \cap B \cap C) = P(A) \cdot P(B) \cdot P(C)$. If atleast one of these is not true, then the events are not independent (i.e. dependent).

## PROPERTIES OF INDEPENDENT EVENTS

If $A$ and $B$ are independent events, then (i) $A$ and $B'$ are also independent. (ii) $A'$ and $B$ are also independent. (iii) $A'$ and $B'$ are also independent.

EXAMPLE |5| An unbiased die is thrown twice. Let the event $A$ be 'odd number on the first throw' and $B$ be the event 'odd number on the second throw'. Check the independence of the events $A$ and $B$.

Sol. On throwing a die twice, there are 36 equally likely elementary events. Odd numbers are 1, 3, 5. $P(A) = P$(odd number on the first throw) $= \dfrac{18}{36} = \dfrac{1}{2}$. Similarly, $P(B) = \dfrac{18}{36} = \dfrac{1}{2}$. Also, $P(A \cap B) = P$(odd number on both throws) $= \dfrac{9}{36} = \dfrac{1}{4}$. Now, $P(A) \cdot P(B) = \dfrac{1}{2} \times \dfrac{1}{2} = \dfrac{1}{4}$. Thus, $P(A \cap B) = P(A) \cdot P(B)$. Hence, $A$ and $B$ are independent events.

EXAMPLE |6| Two dice are thrown. Find the probability of getting an odd number on the first die and a multiple of 3 on the other die, and examine whether the two events are independent.

Sol. Let $A =$ odd number on the first die and $B =$ a multiple of 3 on the second die. Total outcomes $= 36$. Outcomes favourable to $A \cap B$ are $\{(1, 3), (1, 6), (3, 3), (3, 6), (5, 3), (5, 6)\}$, so $P(A \cap B) = \dfrac{6}{36} = \dfrac{1}{6}$. Here $P(A) = \dfrac{18}{36} = \dfrac{1}{2}$ and $P(B) = \dfrac{12}{36} = \dfrac{1}{3}$. Since $P(A) \cdot P(B) = \dfrac{1}{2} \times \dfrac{1}{3} = \dfrac{1}{6} = P(A \cap B)$, the events $A$ and $B$ are independent.

EXAMPLE |7| If each element of a second order determinant is either zero or one, what is the probability that the value of the determinant is positive? (Assume that the individual entries of the determinant are chosen independently, each value being assumed with probability $\dfrac{1}{2}$.) [NCERT]

{PAGE_13}

Sol. A second order determinant has four entries, each may be 0 or 1. Total number of determinants $= 2^4 = 16$. The only positive determinants are $\begin{vmatrix} 1 & 0 \\ 0 & 1 \end{vmatrix}, \begin{vmatrix} 1 & 0 \\ 1 & 1 \end{vmatrix}$ and $\begin{vmatrix} 1 & 1 \\ 0 & 1 \end{vmatrix}$. Since each entry is selected with probability $\dfrac{1}{2}$, required probability $= 3\left(\dfrac{1}{2} \times \dfrac{1}{2} \times \dfrac{1}{2} \times \dfrac{1}{2}\right) = \dfrac{3}{16}$

EXAMPLE |8| $A$ and $B$ throw a pair of dice alternately. $A$ wins the game, if he gets a total of 7 and $B$ wins the game, if he gets a total of 10. If $A$ starts the game, then find the probability that $B$ wins. [Delhi 2016]

Sol. Here $n(S) = 36$. Let $A =$ sum of 7 $\Rightarrow n(A) = 6, P(A) = \dfrac{1}{6}$; $B =$ sum of 10 $\Rightarrow n(B) = 3, P(B) = \dfrac{1}{12}$. So $P(\bar{A}) = \dfrac{5}{6}, P(\bar{B}) = \dfrac{11}{12}$. Since $A$ starts, the probability that $B$ wins is
$$P(B \text{ wins}) = P(\bar{A})P(B) + P(\bar{A})P(\bar{B})P(\bar{A})P(B) + ... = \frac{5}{72} + \frac{5}{72}\cdot\frac{55}{72} + \frac{5}{72}\left(\frac{55}{72}\right)^2 + ...$$
$$= \frac{5}{72}\left(\frac{1}{1 - \frac{55}{72}}\right) = \frac{5}{72}\left(\frac{72}{17}\right) = \frac{5}{17}$$

## TOPIC PRACTICE 2

### OBJECTIVE TYPE QUESTIONS

1. A bag contains 3 white, 4 black and 2 red balls. If 2 balls are drawn at random (without replacement), then the probability that both the balls are white, is [Delhi 2020]
(a) $\dfrac{1}{18}$ (b) $\dfrac{1}{36}$ (c) $\dfrac{1}{12}$ (d) $\dfrac{1}{24}$
2. Four cards are successively drawn without replacement from a deck of 52 playing cards. The probability that all the four cards are king is [Delhi 2020]
(a) $\dfrac{1}{270724}$ (b) $\dfrac{1}{270722}$ (c) $\dfrac{1}{270721}$ (d) $\dfrac{1}{270725}$
3. For three mutually independent events $A, B$ and $C$, which of the following hold?
(a) $P(A \cap B) = P(A) \cdot P(B)$ (b) $P(A \cap C) = P(A) \cdot P(C)$ (c) $P(B \cap C) = P(B) \cdot P(C)$ (d) All of these
4. If $A$ and $B$ are two independent events with $P(A) = \dfrac{3}{5}$ and $P(B) = \dfrac{4}{9}$, then $P(A' \cap B')$ equals [NCERT Exemplar]
(a) $\dfrac{4}{15}$ (b) $\dfrac{8}{45}$ (c) $\dfrac{1}{3}$ (d) $\dfrac{2}{9}$
5. Two events $A$ and $B$ are said to be independent, if [NCERT]
(a) $A$ and $B$ are mutually exclusive (b) $P(A' \cap B') = [1 - P(A)][1 - P(B)]$ (c) $P(A) = P(B)$ (d) $P(A) + P(B) = 1$

### VERY SHORT ANSWER Type Questions

6. Given two independent events $A$ and $B$ such that $P(A) = 0.3$ and $P(B) = 0.6$, find $P(A' \cap B')$. [All India 2020]
7. A die is tossed thrice. Find the probability of getting an even number atleast once. [NCERT]

### SHORT ANSWER Type I Questions

8. Two cards are drawn at random and without replacement from a pack of 52 playing cards. Find the probability that both cards are black. [NCERT]

{PAGE_14}

9. An urn contains 10 black and 5 white balls. Two balls are drawn from the urn one after the other without replacement. What is the probability that both drawn balls are black? [NCERT]
10. A die marked 1, 2, 3 in red and 4, 5, 6 in green, is tossed. Let $A$ be the event 'number is even' and $B$ be the event 'number is marked red'. Find whether the events $A$ and $B$ are independent or not. [Delhi 2019]
11. Prove that if $E$ and $F$ are independent events, then the events $E$ and $F'$ are also independent. [Delhi 2017]
12. A die whose faces are marked 1, 2, 3 in red and 4, 5, 6 in green, is tossed. Let $A$ be the event "number obtained is even" and $B$ be the event "number obtained is red". Find if $A$ and $B$ are independent events. [All India 2017]
13. A die marked 1, 2, 3 in red and 4, 5, 6 in green is tossed. Let $A$ be the event, 'number is odd' and $B$ be the event, 'number is green'. Are $A$ and $B$ independent? [NCERT]

### SHORT ANSWER Type II Questions

14. If $A$ and $B$ are independent events, then prove that (i) $P(A \cap B') = P(A) \cdot P(\bar{B})$ (ii) $P(A \cup B) = P(A \cap B) + P(A \cap \bar{B}) + P(\bar{A} \cap B)$. [NCERT Exemplar]
15. Given two independent events $A$ and $B$ such that $P(A) = 0.3$ and $P(B) = 0.6$. Find (i) $P(A$ and not $B$) (ii) $P(A$ or $B$).
16. If $A$ and $B$ are two independent events, then prove that the probability of occurrence of atleast one of $A$ and $B$ is given by $1 - P(A') \cdot P(B')$. [All India 2017C]
17. If $A$ and $B$ are two events such that $P(A) = \dfrac{1}{4}, P(B) = \dfrac{1}{2}$ and $P(A \cap B) = \dfrac{1}{8}$, then find $P$(not $A$ and not $B$). [NCERT]
18. One card is drawn at random from a well-shuffled deck of 52 cards. Events $E$ and $F$ are defined as: $E$ : the card drawn is a spade; $F$ : the card drawn is an ace. Check whether the events $E$ and $F$ are dependent or independent. [NCERT]
19. Two balls are drawn at random with replacement from a box containing 10 black and 8 red balls. Find the probability that (i) both balls are red. (ii) first ball is black and second ball is red. [NCERT]
20. Probability of solving a specific problem independently by $A$ and $B$ are $\dfrac{1}{2}$ and $\dfrac{1}{3}$, respectively. If both try to solve the problem independently, then find the probability that (i) the problem is solved. (ii) exactly one of them solves the problem. [NCERT]
21. $A$ can hit a target 4 times out of 5 times, $B$ can hit the target 3 times out of 4 times and $C$ can hit the target 2 times out of 3 times. They fire simultaneously. Find the probability that (i) any two out of $A, B$ and $C$ will hit the target. (ii) none of them will hit the target. [NCERT]
22. $A$ and $B$ throw a pair of dice alternately. $A$ wins the game, if he gets a total of 6 and $B$ wins, if she gets a total of 7. If $A$ starts the game, then find the probability of winning the game by $A$ in third throw of the pair of dice.
23. $A$ and $B$ throw a pair of dice alternately, till one of them gets a total of 10 and wins the game. Find their respective probabilities of winning, if $A$ starts first. [All India 2016]

### LONG ANSWER Type Questions

24. Two dice are thrown together and the total score is noted. The events $E, F$ and $G$ are 'a total of 4', 'a total of 9 or more' and 'a total divisible by 5', respectively. Calculate $P(E), P(F)$ and $P(G)$ and decide which pairs of events, if any, are independent. [NCERT Exemplar]
25. If $A$ and $B$ are two independent events such that $P(\bar{A} \cap B) = \dfrac{2}{15}$ and $P(A \cap \bar{B}) = \dfrac{1}{6}$, then find $P(A)$ and $P(B)$. [Delhi 2015]

### HINTS & SOLUTIONS

1. (c) Here, 3 white, 4 black and 2 red balls, total $= 9$. Two balls drawn without replacement, so the probability that both are white $= \dfrac{3}{9} \times \dfrac{2}{8} = \dfrac{6}{72} = \dfrac{1}{12}$

{PAGE_15}

2. (d) Let $A, B, C, D$ denote the events that the first, second, third and fourth card is king, respectively.
$$P(A \cap B \cap C \cap D) = \frac{4}{52} \times \frac{3}{51} \times \frac{2}{50} \times \frac{1}{49} = \frac{1}{13} \times \frac{1}{17} \times \frac{1}{25} \times \frac{1}{49} = \frac{1}{270725}$$
3. (d) Three events $A, B$ and $C$ are mutually independent, if $P(A \cap B) = P(A) \cdot P(B), P(A \cap C) = P(A) \cdot P(C), P(B \cap C) = P(B) \cdot P(C)$ and $P(A \cap B \cap C) = P(A) \cdot P(B) \cdot P(C)$. So all of these conditions hold.
4. (d) $P(A' \cap B') = 1 - P(A \cup B) = 1 - [P(A) + P(B) - P(A) P(B)] = 1 - \left[\dfrac{3}{5} + \dfrac{4}{9} - \dfrac{3}{5} \times \dfrac{4}{9}\right] = 1 - \dfrac{27 + 20 - 12}{45} = 1 - \dfrac{35}{45} = \dfrac{2}{9}$
5. (b) $A$ and $B$ independent $\Rightarrow P(A \cap B) = P(A) P(B)$. $\therefore P(A' \cap B') = 1 - P(A \cup B) = 1 - P(A) - P(B) + P(A) P(B) = [1 - P(A)][1 - P(B)]$
6. Given $P(A) = 0.3, P(B) = 0.6$. Since $A, B$ are independent, $P(A' \cap B') = 1 - [P(A) + P(B) - P(A)P(B)] = 1 - \{0.3 + 0.6 - 0.18\} = 1 - 0.72 = 0.28$
7. $P$(even number on a die) $= \dfrac{3}{6} = \dfrac{1}{2}$. $\therefore$ Required probability (atleast once) $= 1 - \dfrac{1}{2} \times \dfrac{1}{2} \times \dfrac{1}{2} = 1 - \dfrac{1}{8} = \dfrac{7}{8}$
8. There are 26 black cards in 52. Let $E$ : first card black, $F$ : second card black. $P(E) = \dfrac{26}{52} = \dfrac{1}{2}$ and $P\left(\dfrac{F}{E}\right) = \dfrac{25}{51}$. $\therefore P(E \cap F) = \dfrac{1}{2} \times \dfrac{25}{51} = \dfrac{25}{102}$
9. Hint $P(BB) = \dfrac{10}{15} \times \dfrac{9}{14}$. [Ans. $\dfrac{3}{7}$]
10. Die marked 1, 2, 3 red and 4, 5, 6 green; $S = \{1, 2, 3, 4, 5, 6\}$. $A =$ number is even $= \{2, 4, 6\}, P(A) = \dfrac{1}{2}$; $B =$ number is red $= \{1, 2, 3\}, P(B) = \dfrac{1}{2}$; $A \cap B = \{2\}, P(A \cap B) = \dfrac{1}{6}$. Since $P(A \cap B) \neq P(A) \cdot P(B)$, $A$ and $B$ are not independent.
11. Given $E, F$ independent, so $P(E \cap F) = P(E) \cdot P(F)$ ...(i). Now $P(E \cap F') = P(E) - P(E \cap F) = P(E) - P(E)P(F) = P(E)[1 - P(F)] = P(E) P(F')$. $\therefore E$ and $F'$ are also independent. Hence proved.

{PAGE_16}

12. $S = \{1, ..., 6\}$. $A =$ number even $= \{2, 4, 6\}, B =$ number red $= \{1, 2, 3\}, A \cap B = \{2\}$. So $P(A) = \dfrac{1}{2}, P(B) = \dfrac{1}{2}, P(A \cap B) = \dfrac{1}{6}$. Since $P(A) \times P(B) = \dfrac{1}{4} \neq \dfrac{1}{6} = P(A \cap B)$, the events are not independent.
13. $S = \{1, ..., 6\}$. $A =$ number odd $= \{1, 3, 5\}, B =$ number green $= \{4, 5, 6\}, A \cap B = \{5\}$. So $P(A) = \dfrac{1}{2}, P(B) = \dfrac{1}{2}, P(A \cap B) = \dfrac{1}{6}$. Since $P(A) \times P(B) = \dfrac{1}{4} \neq \dfrac{1}{6}$, the events are not independent.
14. (i) RHS $= P(A \cap B) + P(A \cap \bar{B}) = P(A)P(B) + P(A)P(\bar{B}) = P(A)[P(B) + 1 - P(B)] = P(A) = $ LHS. (ii) Similar as part (i).
15. Hint (i) $P(A$ and not $B) = P(A) - P(A \cap B) = 0.3 - (0.3)(0.6)$. (ii) $P(A$ or $B) = P(A) + P(B) - P(A \cap B) = 0.3 + 0.6 - 0.18$. [Ans. (i) 0.12 (ii) 0.72]
16. Required probability $= P(A \cup B) = P(A) + P(B) - P(A)P(B) = 1 - [1 - P(A)][1 - P(B)] = 1 - P(A') \cdot P(B')$. Hence proved.
17. Hint $P$(not $A$ and not $B) = P(A') \times P(B') = [1 - P(A)][1 - P(B)] = \left(1 - \dfrac{1}{4}\right)\left(1 - \dfrac{1}{2}\right)$. [Ans. $\dfrac{3}{8}$]
18. Hint $P(E) = \dfrac{1}{4}, P(F) = \dfrac{1}{13}, P(E \cap F) = \dfrac{1}{52}$. Since $P(E \cap F) = P(E) \times P(F)$, [Ans. $E$ and $F$ are independent events]
19. Hint (i) $P(RR) = \dfrac{8}{18} \times \dfrac{8}{18}$ (ii) $P(BR) = \dfrac{10}{18} \times \dfrac{8}{18}$. [Ans. (i) $\dfrac{16}{81}$ (ii) $\dfrac{20}{81}$]
20. We have $P(A) = \dfrac{1}{2}, P(B) = \dfrac{1}{3}$, so $P(\bar{A}) = \dfrac{1}{2}, P(\bar{B}) = \dfrac{2}{3}$.
(i) $P$(solved) $= 1 - P(\bar{A}) \cdot P(\bar{B}) = 1 - \dfrac{1}{2} \times \dfrac{2}{3} = \dfrac{2}{3}$
(ii) $P$(exactly one solves) $= P(A)P(\bar{B}) + P(\bar{A})P(B) = \dfrac{1}{2} \times \dfrac{2}{3} + \dfrac{1}{2} \times \dfrac{1}{3} = \dfrac{1}{2}$
21. $P(A) = \dfrac{4}{5}, P(B) = \dfrac{3}{4}, P(C) = \dfrac{2}{3}$, so $P(\bar{A}) = \dfrac{1}{5}, P(\bar{B}) = \dfrac{1}{4}, P(\bar{C}) = \dfrac{1}{3}$.
(i) $P$(any two hit) $= P(A)P(B)P(\bar{C}) + P(A)P(\bar{B})P(C) + P(\bar{A})P(B)P(C) = \dfrac{12}{60} + \dfrac{8}{60} + \dfrac{6}{60} = \dfrac{26}{60} = \dfrac{13}{30}$
(ii) $P$(none hit) $= P(\bar{A})P(\bar{B})P(\bar{C}) = \dfrac{1}{5} \times \dfrac{1}{4} \times \dfrac{1}{3} = \dfrac{1}{60}$
22. Hint $P(A) = \dfrac{5}{36}, P(B) = \dfrac{6}{36}$. Required probability $= P(\bar{A}) \cdot P(\bar{B}) \cdot P(A)$. [Ans. $\dfrac{775}{7776}$]

{PAGE_17}

23. Here $n(S) = 36$. Let $E =$ getting a total 10 $= \{(4, 6), (5, 5), (6, 4)\}$, so $P(E) = \dfrac{3}{36} = \dfrac{1}{12}$ and $P(\bar{E}) = \dfrac{11}{12}$. So $P(A$ gets 10$) = P(B$ gets 10$) = \dfrac{1}{12}$. Then
$$P(A \text{ winning}) = \frac{1}{12} + \frac{11}{12} \times \frac{11}{12} \times \frac{1}{12} + ... = \frac{1}{12}\left[1 + \left(\frac{11}{12}\right)^2 + ...\right] = \frac{1}{12}\left[\frac{1}{1 - (11/12)^2}\right] = \frac{1}{12} \cdot \frac{144}{23} = \frac{12}{23}$$
Now, $P(B \text{ winning}) = 1 - \dfrac{12}{23} = \dfrac{11}{23}$. Hence, the probabilities of winning of $A$ and $B$ are $\dfrac{12}{23}$ and $\dfrac{11}{23}$, respectively.
24. Two dice thrown, $n(S) = 36$. $E =$ total 4 $= \{(2, 2), (3, 1), (1, 3)\}, n(E) = 3$; $F =$ total 9 or more $= \{(3, 6), (6, 3), (4, 5), (5, 4), (4, 6), (6, 4), (5, 5), (5, 6), (6, 5), (6, 6)\}, n(F) = 10$; $G =$ total divisible by 5 $= \{(1, 4), (4, 1), (2, 3), (3, 2), (4, 6), (6, 4), (5, 5)\}, n(G) = 7$. Here $E \cap F = \phi, E \cap G = \phi, F \cap G = \{(4, 6), (6, 4), (5, 5)\}$ so $n(F \cap G) = 3$, and $E \cap F \cap G = \phi$.
$$P(E) = \frac{1}{12}, \quad P(F) = \frac{10}{36} = \frac{5}{18}, \quad P(G) = \frac{7}{36}, \quad P(F \cap G) = \frac{1}{12}, \quad P(F)P(G) = \frac{5}{18} \times \frac{7}{36} = \frac{35}{648}$$
Since $P(F \cap G) \neq P(F)P(G)$, there is no pair which is independent.
25. Given $A, B$ independent with $P(\bar{A} \cap B) = \dfrac{2}{15}$ and $P(A \cap \bar{B}) = \dfrac{1}{6}$. Then $P(B)[1 - P(A)] = \dfrac{2}{15}$, i.e. $P(B) - P(A)P(B) = \dfrac{2}{15}$ ...(i) and $P(A)[1 - P(B)] = \dfrac{1}{6}$, i.e. $P(A) - P(A)P(B) = \dfrac{1}{6}$ ...(ii). Subtracting (i) from (ii): $P(A) - P(B) = \dfrac{1}{6} - \dfrac{2}{15} = \dfrac{1}{30}$, so $P(A) = \dfrac{1}{30} + P(B)$ ...(iii). Substituting in (i) with $P(B) = x$: $30x^2 - 29x + 4 = 0 \Rightarrow (6x - 1)(5x - 4) = 0 \Rightarrow x = \dfrac{1}{6}$ or $\dfrac{4}{5}$. So if $P(B) = \dfrac{1}{6}$, then $P(A) = \dfrac{1}{5}$; and if $P(B) = \dfrac{4}{5}$, then $P(A) = \dfrac{5}{6}$.

{PAGE_18}

## TOPIC 3 | Theorem of Total Probability and Baye's Theorem

### PARTITION OF A SAMPLE SPACE

A set of events $E_1, E_2, ..., E_n$ is said to represent a partition of the sample space $S$, if it satisfies the following conditions
(i) $E_i \cap E_j = \phi, i \neq j, i, j = 1, 2, ..., n$
(ii) $E_1 \cup E_2 \cup ... \cup E_n = S$
(iii) $P(E_i) > 0, \forall i = 1, 2, ..., n$
In other words, the events $E_1, E_2, ..., E_n$ represent a partition of the sample space $S$, if they are pairwise disjoint, exhaustive and have non-zero probabilities. (The partition of a sample space is not unique.)

### THEOREM OF TOTAL PROBABILITY

Let $\{E_1, E_2, ..., E_n\}$ be a partition of the sample space $S$ and suppose that each of the events $E_1, E_2, ..., E_n$ has non-zero probability of occurrence. Let $A$ be any event associated with $S$, then
$$P(A) = P(E_1) \cdot P(A/E_1) + P(E_2) \cdot P(A/E_2) + ... + P(E_n) \cdot P(A/E_n) = \sum_{j=1}^{n} P(E_j) \cdot P(A/E_j)$$

EXAMPLE |1| Bag $A$ contains 4 black and 6 red balls and bag $B$ contains 7 black and 3 red balls. A die is thrown. If 1 or 3 appears on it, then bag $A$ is chosen, otherwise bag $B$ is chosen. Two balls are drawn at random (without replacement) from the selected bag. Find the probability of one of them being red and another black. [Delhi 2015]

Sol. Let $E =$ event of drawing one red and one black ball; $E_1 =$ bag $A$ chosen (die shows 1 or 3); $E_2 =$ bag $B$ chosen (die shows 2, 4, 5 or 6). Now, $P(E_1) = \dfrac{2}{6}, P(E_2) = \dfrac{4}{6}$.
$$P\left(\frac{E}{E_1}\right) = \frac{{}^4C_1 \times {}^6C_1}{{}^{10}C_2} = \frac{4 \times 6 \times 2}{10 \times 9}, \quad P\left(\frac{E}{E_2}\right) = \frac{{}^7C_1 \times {}^3C_1}{{}^{10}C_2} = \frac{7 \times 3 \times 2}{10 \times 9}$$
$$\therefore P(E) = \frac{2}{6}\cdot\frac{4 \times 6 \times 2}{10 \times 9} + \frac{4}{6}\cdot\frac{7 \times 3 \times 2}{10 \times 9} = \frac{22}{45}$$

EXAMPLE |2| A bag contains $(2n + 1)$ coins. It is known that $(n - 1)$ of these coins have a head on both sides, whereas the rest of the coins are fair. A coin is picked up at random from the bag and is tossed. If the probability that the toss results in a head is $\dfrac{31}{42}$, determine the value of $n$. [All India 2016C]

Sol. Number of double-headed coins $= (n - 1)$, number of fair coins $= (n + 2)$. Let $E_1 =$ picking a double-headed coin, $E_2 =$ picking a fair coin and $A =$ getting a head. Then $P(E_1) = \dfrac{n - 1}{2n + 1}, P(E_2) = \dfrac{n + 2}{2n + 1}, P(A/E_1) = 1, P(A/E_2) = \dfrac{1}{2}$.
$$P(A) = \frac{n - 1}{2n + 1} \cdot 1 + \frac{n + 2}{2n + 1} \cdot \frac{1}{2} = \frac{3n}{2(2n + 1)} = \frac{31}{42} \Rightarrow n = 31$$

{PAGE_19}

## BAYE'S THEOREM

If $E_1, E_2, ..., E_n$ are $n$ non-empty events which constitute a partition of sample space $S$ (i.e. pairwise disjoint, $E_1 \cup E_2 \cup ... \cup E_n = S$ and $P(E_i) > 0, \forall i$), and let $A$ be any event of non-zero probability, then
$$P(E_i/A) = \frac{P(E_i) \cdot P(A/E_i)}{\sum_{j=1}^{n} P(E_j) \cdot P(A/E_j)}, \text{ for any } i = 1, 2, ..., n$$
The events $E_1, E_2, ..., E_n$ are called **hypotheses**. $P(E_i)$ is the **priori probability** and $P(E_i/A)$ is the **posteriori probability** of the hypothesis $E_i$. Baye's theorem is also called the formula for the probability of "causes".

### METHOD TO SOLVE PROBLEMS BASED ON BAYE'S THEOREM

I. Identify the events which constitute a partition of $S$ and name them $E_1, E_2, ...$.
II. Assume the other event of non-zero probability as $A$.
III. Find the probabilities of $E_1, E_2, ...$.
IV. Find the conditional probabilities $P(A/E_1), P(A/E_2), ...$.
V. Use Baye's theorem to find the required probability $P(E_i/A)$.

EXAMPLE |3| A box contains 4 orange and 4 green balls, another box contains 3 orange and 5 green balls. One of the two boxes is selected at random and a ball is drawn from the box, which is found to be orange. Find the probability that the ball is drawn from the first box.

Sol. Let $E_1 =$ selecting box I, $E_2 =$ selecting box II and $A =$ drawing an orange ball. Then $P(E_1) = P(E_2) = \dfrac{1}{2}$, $P(A/E_1) = \dfrac{4}{8} = \dfrac{1}{2}$ and $P(A/E_2) = \dfrac{3}{8}$.
$$P(E_1/A) = \frac{P(E_1)P(A/E_1)}{P(E_1)P(A/E_1) + P(E_2)P(A/E_2)} = \frac{\frac{1}{2} \times \frac{1}{2}}{\frac{1}{4} + \frac{3}{16}} = \frac{1/4}{7/16} = \frac{4}{7}$$
Hence, the probability that the ball is drawn from the first box is $\dfrac{4}{7}$.

Note If $P(E_1) = P(E_2) = ... = P(E_n)$, then $P(E_i/A) = \dfrac{P(A/E_i)}{\sum_{j=1}^{n} P(A/E_j)}$.

EXAMPLE |4| There are three coins, one is a two headed coin (having head on both faces), another is a biased coin that comes up heads 75% of the time and third is an unbiased coin. One of the three coins is chosen at random and tossed, it shows head. What is the probability that it was the two headed coin? [NCERT; All India 2014]

Sol. Let $E_1 =$ selecting a two headed coin, $E_2 =$ selecting a biased coin, $E_3 =$ selecting an unbiased coin and $A =$ head comes up. Here $P(E_1) = P(E_2) = P(E_3) = \dfrac{1}{3}$. Also, $P(A/E_1) = 1, P(A/E_2) = 75\% = \dfrac{75}{100}$ and $P(A/E_3) = \dfrac{1}{2}$.

{PAGE_20}

(Example 4 continued.) By Baye's theorem,
$$P(E_1/A) = \frac{\frac{1}{3} \times 1}{\frac{1}{3} \times 1 + \frac{1}{3} \times \frac{75}{100} + \frac{1}{3} \times \frac{1}{2}} = \frac{1}{\frac{100 + 75 + 50}{100}} = \frac{100}{225} = \frac{4}{9}$$
Hence, the required probability is $\dfrac{4}{9}$.

EXAMPLE |5| In a factory which manufactures bolts, machines $A, B$ and $C$ manufacture respectively 30%, 50% and 20% of the bolts. Of their outputs, 3%, 4% and 1% respectively are defective bolts. A bolt is drawn at random and is found to be defective. Find the probability that it is not manufactured by machine $B$. [All India 2015]

Sol. Let $E_1, E_2, E_3 =$ bolt manufactured by $A, B, C$ respectively and $E =$ bolt is defective. Then $P(E_1) = \dfrac{30}{100}, P(E_2) = \dfrac{50}{100}, P(E_3) = \dfrac{20}{100}$ and $P(E/E_1) = \dfrac{3}{100}, P(E/E_2) = \dfrac{4}{100}, P(E/E_3) = \dfrac{1}{100}$.
$$P\left(\frac{E_2}{E}\right) = \frac{\frac{50}{100} \times \frac{4}{100}}{\frac{30}{100} \times \frac{3}{100} + \frac{50}{100} \times \frac{4}{100} + \frac{20}{100} \times \frac{1}{100}} = \frac{200}{90 + 200 + 20} = \frac{200}{310}$$
$\therefore$ Probability that it is not manufactured by $B$ $= 1 - \dfrac{200}{310} = \dfrac{110}{310} = \dfrac{11}{31}$

EXAMPLE |6| Three persons $A, B$ and $C$ apply for a job of Manager in a private company. Chances of their selection $(A, B$ and $C)$ are in the ratio $1 : 2 : 4$. The probabilities that $A, B$ and $C$ can introduce changes to improve profits of the company are 0.8, 0.5 and 0.3, respectively. If the change does not take place, find the probability that it is due to the appointment of $C$. [Delhi 2016]

Sol. Let $A, B, C =$ selecting person $A, B, C$. Then $P(A) = \dfrac{1}{7}, P(B) = \dfrac{2}{7}, P(C) = \dfrac{4}{7}$. Let $E =$ change introduced. Given $P(E/A) = 0.8, P(E/B) = 0.5, P(E/C) = 0.3$, so $P(\bar{E}/A) = 0.2, P(\bar{E}/B) = 0.5, P(\bar{E}/C) = 0.7$.
$$P\left(\frac{C}{\bar{E}}\right) = \frac{\frac{4}{7} \times 0.7}{\frac{1}{7} \times 0.2 + \frac{2}{7} \times 0.5 + \frac{4}{7} \times 0.7} = \frac{2.8}{0.2 + 1.0 + 2.8} = \frac{2.8}{4} = 0.7$$

EXAMPLE |7| A letter is known to have come either from TATANAGAR or from CALCUTTA. On the envelope, just two consecutive letters TA are visible. What is the probability that the letter came from TATANAGAR? [NCERT Exemplar]

Sol. Let $E_1 =$ letter from CALCUTTA, $E_2 =$ letter from TATANAGAR and $E =$ two consecutive letters TA are visible. Then $P(E_1) = \dfrac{1}{2}, P(E_2) = \dfrac{1}{2}$. Consecutive letter pairs of CALCUTTA are CA, AL, LC, CU, UT, TT, TA (7 pairs), so $P(E/E_1) = \dfrac{1}{7}$.

{PAGE_21}

(Example 7 continued.) Consecutive letter pairs of TATANAGAR are TA, AT, TA, AN, NA, AG, GA, AR (8 pairs), so $P(E/E_2) = \dfrac{2}{8}$. By Baye's theorem,
$$P\left(\frac{E_2}{E}\right) = \frac{\frac{1}{2} \times \frac{2}{8}}{\frac{1}{2} \times \frac{1}{7} + \frac{1}{2} \times \frac{2}{8}} = \frac{7}{11}$$
Hence, the probability that the letter came from TATANAGAR is $\dfrac{7}{11}$.

## TOPIC PRACTICE 3

### OBJECTIVE TYPE QUESTIONS

1. The events $E_1, E_2, ..., E_n$ represent a partition of the sample space $S$, if
(a) $E_i \cap E_j = \phi, i \neq j, i, j = 1, 2, 3, ..., n$ (b) $E_1 \cup E_2 \cup ... \cup E_n = S$ (c) $P(E_i) > 0$ for all $i = 1, 2, 3, ..., n$ (d) All of the above
2. Let $\{E_1, E_2, ..., E_n\}$ be a partition of the sample space $S$ and $A$ be any event associated with $S$, then
(a) $P(A) = P(E_1)P(A/E_1) + P(E_2)P(A/E_2) + ... + P(E_n)P(A/E_n)$ (b) $P(A) = \sum_{j=1}^{n} P(E_j)P(A/E_j)$ (c) Both (a) and (b) (d) None of these
3. If $E_1, E_2, ..., E_n$ constitute a partition of sample space $S$ and $A$ is any event of non-zero probability, then $P(E_i/A)$ is equal to
(a) $\dfrac{P(E_i)P(A/E_i)}{\sum_{j=1}^{n} P(E_j)P(A/E_j)}$ for any $i = 1, 2, 3, ..., n$ (b) $\dfrac{P(E_i)P(E_i/A)}{\sum_{j=1}^{n} P(E_j)P(A/E_j)}$ for any $i = 1, 2, 3, ..., n$ (c) $\dfrac{P(E_i)P(E_i/A)}{P(A)}$ for any $i = 1, 2, ..., n$ (d) None of the above

### SHORT ANSWER Type II Questions

4. Suppose that 3 men out of 100 and 25 women out of 1000 are good orators. Assuming that there are equal number of men and women, find the probability of choosing a good orator. [Delhi 2020]
5. Three machines $E_1, E_2$ and $E_3$ in a certain factory producing electric bulbs, produce 50%, 25% and 25% respectively, of the total daily output. It is known that 4% of the bulbs produced by each of $E_1$ and $E_2$ are defective and that 5% of those produced by $E_3$ are defective. If one bulb is picked up at random from a day's production, then calculate the probability that it is defective. [Foreign 2015]
6. Suppose a girl throws a die. If she gets 1 or 2, she tosses a coin three times and notes the number of tails. If she gets 3, 4, 5 or 6, she tosses a coin once and notes whether a 'head' or 'tail' is obtained. If she obtained exactly one 'tail', what is the probability that she threw 3, 4, 5 or 6 with the die? [CBSE 2018]
7. A bag contains 5 red and 4 black balls, a second bag contains 3 red and 6 black balls. One of the two bags is selected at random and two balls are drawn at random (without replacement), both of which are found to be red. Find the probability that the balls are drawn from the second bag. [All India 2019]
8. A bag contains 4 red and 4 black balls and another bag contains 2 red and 6 black balls. One of the two bags is selected at random and a ball is drawn from the bag, which is found to be red. Find the probability that the ball is drawn from the first bag. [NCERT]
9. There are three coins. First is a biased one that comes up tails 60% of the times, second is also a biased coin that comes up heads 75% of the times and third is an unbiased coin. One of the three coins is chosen at random and tossed, it shows heads. What is the probability that it was the first coin? [Delhi 2016C]
10. A bag $X$ contains 4 white balls and 2 black balls, while another bag $Y$ contains 3 white balls and 3 black balls. Two balls are drawn (without replacement) at random from one of the bags and were found to be one white and one black. Find the probability that the balls were drawn from bag $Y$. [All India 2016]

{PAGE_22}

### LONG ANSWER Type Questions

11. Bag I contains 3 red and 4 black balls and bag II contains 4 red and 5 black balls. One ball is transferred from bag I to bag II and then a ball is drawn from bag II. The ball so drawn is found to be red in colour. Find the probability that the transferred ball is black. [NCERT]
12. In answering a question on a multiple choice test, a student either knows the answer or guesses. Let $\dfrac{3}{4}$ be the probability that he knows the answer and $\dfrac{1}{4}$ that he guesses. Assuming that a student who guesses the answer will be correct with probability $\dfrac{1}{4}$, what is the probability that the student knows the answer, given that he answered it correctly?
13. A shopkeeper sells three types of flower seeds $A_1, A_2$ and $A_3$. They are sold as a mixture where the proportions are $4 : 4 : 2$, respectively. The germination rates of the three types of seeds are 45%, 60% and 35%. Calculate the probability (i) of a randomly chosen seed to germinate. (ii) that it will not germinate given that the seed is of type $A_3$. (iii) that it is of the type $A_2$ given that a randomly chosen seed does not germinate. [NCERT Exemplar]
14. A man is known to speak the truth 3 out of 5 times. He throws a die and reports that it is 1. Find the probability that it is actually 1. [Delhi 2014]
15. A laboratory blood test is 99% effective in detecting a certain disease when it is in fact present. However, the test also yields a false positive result for 0.5% of the healthy persons tested. If 0.1% of the population actually has the disease, then what is the probability that a person has the disease, given that his test result is positive? [NCERT]
16. By examining the chest $X$-ray, the probability that TB is detected when a person is actually suffering is 0.99. The probability of a healthy person diagnosed to have TB is 0.001. In a certain city, 1 in 1000 people suffers from TB. A person is selected at random and is diagnosed to have TB. What is the probability that he actually has TB? [NCERT Exemplar]
17. Two groups are competing for the position on the board of directors of a corporation. The probability that the first and the second groups will win are 0.6 and 0.4, respectively. Further, if the first group wins the probability of introducing a new product is 0.7 and the corresponding probability is 0.3, if the second group wins. Find the probability that the new product introduced was by the second group. [NCERT]
18. An item is manufactured by three machines $A, B$ and $C$. 50% are manufactured on $A$, 30% on $B$ and 20% on $C$. 2% of the items produced on $A$ and 2% on $B$ are defective and 3% of those produced on $C$ are defective. One item is drawn at random and is found to be defective. What is the probability that it was manufactured on machine $A$? [NCERT Exemplar]
19. A doctor visits a patient. From past experience, the probabilities that he will come by train, bus, scooter or by other means of transport are respectively $\dfrac{3}{10}, \dfrac{1}{5}, \dfrac{1}{10}$ and $\dfrac{2}{5}$. The probabilities that he will be late are $\dfrac{1}{4}, \dfrac{1}{3}$ and $\dfrac{1}{12}$, if he comes by train, bus and scooter respectively, but if he comes by other means of transport, then he will not be late. When he arrives, he is late. What is the probability that he comes by train? [NCERT]
20. An insurance company insured 2000 scooter drivers, 4000 car drivers and 6000 truck drivers. The probabilities of an accident for them are 0.01, 0.03 and 0.15, respectively. One of the insured persons meets with an accident. What is the probability that he is a scooter driver or a car driver? [Foreign 2014]
21. Suppose a girl throws a die. If she gets a 5 or 6, she tosses a coin three times and notes the number of heads. If she gets 1, 2, 3 or 4, she tosses a coin once and notes whether a head or tail is obtained. If she obtained exactly one head, then what is the probability that she threw 1, 2, 3 or 4 with the die? [NCERT]
22. A bag contains 3 red and 7 black balls. Two balls are selected at random one-by-one without replacement. If the second selected ball happens to be red, then what is the probability that the first selected ball is also red? [Delhi 2014C]

{PAGE_23}

23. A card from a pack of 52 cards is lost. From the remaining cards of the pack, two cards are drawn and are found to be diamonds. Find the probability of the lost card being a diamond. [NCERT]
24. An urn contains 4 balls. Two balls are drawn at random from the urn (without replacement) and are found to be white. What is the probability that all the balls in the urn are white? [All India 2014C]

### HINTS & SOLUTIONS

1. (d) All the listed conditions are required for a partition.
2. (c) Both forms are used to find the probability.
3. (a) It is the statement of Baye's theorem.
4. Let $E_1 =$ selecting a man, $E_2 =$ selecting a woman, so $P(E_1) = P(E_2) = \dfrac{1}{2}$. The probability of choosing a good orator
$$P(E) = \frac{1}{2} \times \frac{3}{100} + \frac{1}{2} \times \frac{25}{1000} = \frac{3}{200} + \frac{1}{80} = \frac{6 + 5}{400} = \frac{11}{400}$$
5. Let $A_1, A_2, A_3$ be the three machines and $A$ the event that the bulb is defective. $P(A_1) = \dfrac{1}{2}, P(A_2) = \dfrac{1}{4}, P(A_3) = \dfrac{1}{4}$, $P(A/A_1) = \dfrac{4}{100} = \dfrac{1}{25}, P(A/A_2) = \dfrac{1}{25}, P(A/A_3) = \dfrac{5}{100} = \dfrac{1}{20}$.
$$P(A) = \frac{1}{2} \times \frac{1}{25} + \frac{1}{4} \times \frac{1}{25} + \frac{1}{4} \times \frac{1}{20} = \frac{1}{50} + \frac{1}{100} + \frac{1}{80} = \frac{8 + 4 + 5}{400} = \frac{17}{400} = 0.0425$$
6. Let $E_1 =$ girl gets 1 or 2, $E_2 =$ girl gets 3, 4, 5 or 6 and $A =$ exactly one tail. $P(E_1) = \dfrac{1}{3}, P(E_2) = \dfrac{2}{3}, P(A/E_1) = \dfrac{3}{8}$ (one tail in three tosses), $P(A/E_2) = \dfrac{1}{2}$.
$$P\left(\frac{E_2}{A}\right) = \frac{\frac{2}{3} \cdot \frac{1}{2}}{\frac{1}{3} \cdot \frac{3}{8} + \frac{2}{3} \cdot \frac{1}{2}} = \frac{1/3}{\frac{1}{8} + \frac{1}{3}} = \frac{8}{11}$$
7. Let $E_1 =$ first bag chosen, $E_2 =$ second bag chosen, $A =$ two red balls drawn. $P(E_1) = P(E_2) = \dfrac{1}{2}$, $P(A/E_1) = \dfrac{{}^5C_2}{{}^9C_2} = \dfrac{10}{36}, P(A/E_2) = \dfrac{{}^3C_2}{{}^9C_2} = \dfrac{3}{36}$.
$$P\left(\frac{E_2}{A}\right) = \frac{\frac{1}{2} \times \frac{3}{36}}{\frac{1}{2} \times \frac{10}{36} + \frac{1}{2} \times \frac{3}{36}} = \frac{3}{13}$$
8. Solve as Example 3. [Ans. $\dfrac{2}{3}$]

{PAGE_24}

9. Let $E_1, E_2, E_3 =$ choosing first, second, third coin and $A =$ getting head. $P(E_1) = P(E_2) = P(E_3) = \dfrac{1}{3}$. First coin comes up tails 60%, so $P(A/E_1) = \dfrac{40}{100}$; $P(A/E_2) = \dfrac{75}{100}, P(A/E_3) = \dfrac{1}{2}$.
$$P\left(\frac{E_1}{A}\right) = \frac{\frac{1}{3} \cdot \frac{40}{100}}{\frac{1}{3} \cdot \frac{40}{100} + \frac{1}{3} \cdot \frac{75}{100} + \frac{1}{3} \cdot \frac{1}{2}} = \frac{8}{33}$$
10. Let $E_1 =$ bag $X$ selected, $E_2 =$ bag $Y$ selected and $E =$ one white and one black ball. $P(E_1) = P(E_2) = \dfrac{1}{2}$, $P(E/E_1) = \dfrac{{}^4C_1 \times {}^2C_1}{{}^6C_2} = \dfrac{8}{15}$, $P(E/E_2) = \dfrac{{}^3C_1 \times {}^3C_1}{{}^6C_2} = \dfrac{9}{15} = \dfrac{3}{5}$.
$$P\left(\frac{E_2}{E}\right) = \frac{\frac{1}{2} \times \frac{3}{5}}{\frac{1}{2} \times \frac{8}{15} + \frac{1}{2} \times \frac{3}{5}} = \frac{3/5}{\frac{8 + 9}{15}} = \frac{9}{17}$$
11. Let $E_1 =$ red ball transferred, $E_2 =$ black ball transferred (from bag I to II). $P(E_1) = \dfrac{3}{7}, P(E_2) = \dfrac{4}{7}$. Let $E =$ ball drawn from bag II is red. Then $P(E/E_1) = \dfrac{5}{10} = \dfrac{1}{2}$ and $P(E/E_2) = \dfrac{4}{10} = \dfrac{2}{5}$.
$$P\left(\frac{E_2}{E}\right) = \frac{\frac{2}{5} \times \frac{4}{7}}{\frac{1}{2} \times \frac{3}{7} + \frac{2}{5} \times \frac{4}{7}} = \frac{8/35}{\frac{3}{14} + \frac{8}{35}} = \frac{16}{31}$$
Hence, the probability that the transferred ball is black is $\dfrac{16}{31}$.
12. Let $E_1 =$ student knows the answer, $E_2 =$ student guesses and $A =$ answered correctly. $P(E_1) = \dfrac{3}{4}, P(E_2) = \dfrac{1}{4}, P(A/E_1) = 1, P(A/E_2) = \dfrac{1}{4}$.
$$P\left(\frac{E_1}{A}\right) = \frac{\frac{3}{4} \times 1}{\frac{3}{4} \times 1 + \frac{1}{4} \times \frac{1}{4}} = \frac{3/4}{\frac{12 + 1}{16}} = \frac{12}{13}$$
Hence, the probability that the student knows the answer is $\dfrac{12}{13}$.

{PAGE_25}

13. We have $A_1 : A_2 : A_3 = 4 : 4 : 2$, so $P(A_1) = \dfrac{4}{10}, P(A_2) = \dfrac{4}{10}, P(A_3) = \dfrac{2}{10}$. Let $E =$ seed germinates. $P(E/A_1) = \dfrac{45}{100}, P(E/A_2) = \dfrac{60}{100}, P(E/A_3) = \dfrac{35}{100}$, so $P(\bar{E}/A_1) = \dfrac{55}{100}, P(\bar{E}/A_2) = \dfrac{40}{100}, P(\bar{E}/A_3) = \dfrac{65}{100}$.
(i) $P(E) = \dfrac{4}{10} \times \dfrac{45}{100} + \dfrac{4}{10} \times \dfrac{60}{100} + \dfrac{2}{10} \times \dfrac{35}{100} = \dfrac{490}{1000} = 0.49$
(ii) $P\left(\dfrac{\bar{E}}{A_3}\right) = 1 - \dfrac{35}{100} = \dfrac{65}{100}$
(iii) $P\left(\dfrac{A_2}{\bar{E}}\right) = \dfrac{\frac{4}{10} \times \frac{40}{100}}{\frac{4}{10} \times \frac{55}{100} + \frac{4}{10} \times \frac{40}{100} + \frac{2}{10} \times \frac{65}{100}} = \dfrac{160/1000}{510/1000} = \dfrac{16}{51} \approx 0.314$
14. Let $E_1 =$ 1 occurs, $E_2 =$ 1 does not occur and $E =$ man reports 1. $P(E_1) = \dfrac{1}{6}, P(E_2) = \dfrac{5}{6}$. $P(E/E_1) = P$(speaks truth) $= \dfrac{3}{5}$, $P(E/E_2) = \dfrac{2}{5}$.
$$P\left(\frac{E_1}{E}\right) = \frac{\frac{1}{6} \times \frac{3}{5}}{\frac{1}{6} \times \frac{3}{5} + \frac{5}{6} \times \frac{2}{5}} = \frac{3/30}{\frac{3 + 10}{30}} = \frac{3}{13}$$
15. Let $E_1 =$ person has disease, $E_2 =$ person healthy. $P(E_1) = 0.001, P(E_2) = 0.999$. Let $E =$ test positive. $P(E/E_1) = 0.99, P(E/E_2) = 0.005$.
$$P\left(\frac{E_1}{E}\right) = \frac{0.001 \times 0.99}{0.001 \times 0.99 + 0.999 \times 0.005} = \frac{0.00099}{0.005985} = \frac{22}{133}$$
Hence, the required probability is $\dfrac{22}{133}$.
16. Let $E_1 =$ person suffering from TB, $E_2 =$ person not suffering from TB and $E =$ doctor diagnoses TB.

{PAGE_26}

(Solution 16 continued.) $P(E_1) = \dfrac{1}{1000}, P(E_2) = \dfrac{999}{1000}$, $P(E/E_1) = 0.99 = \dfrac{990}{1000}, P(E/E_2) = 0.001 = \dfrac{1}{1000}$.
$$P\left(\frac{E_1}{E}\right) = \frac{\frac{1}{1000} \times \frac{990}{1000}}{\frac{1}{1000} \times \frac{990}{1000} + \frac{999}{1000} \times \frac{1}{1000}} = \frac{990}{990 + 999} = \frac{990}{1989} = \frac{110}{221}$$
Hence, the probability that a selected person actually has TB is $\dfrac{110}{221}$.
17. Hint $E_1, E_2 =$ first/second group wins, $E =$ new product introduced. $P(E_1) = 0.6, P(E_2) = 0.4, P(E/E_1) = 0.7, P(E/E_2) = 0.3$. Determine $P(E_2/E)$ by Baye's theorem. [Ans. $\dfrac{2}{9}$]
18. Hint $P(A) = 50\%, P(B) = 30\%, P(C) = 20\%, P(D/A) = 2\%, P(D/B) = 2\%, P(D/C) = 3\%$. $P\left(\dfrac{A}{D}\right) = \dfrac{50\% \times 2\%}{50\% \times 2\% + 30\% \times 2\% + 20\% \times 3\%}$. [Ans. $\dfrac{5}{11}$]
19. Hint $E_1, E_2, E_3, E_4 =$ comes by train, bus, scooter, other; $A =$ doctor is late. $P(E_1) = \dfrac{3}{10}, P(E_2) = \dfrac{1}{5}, P(E_3) = \dfrac{1}{10}, P(E_4) = \dfrac{2}{5}$, $P(A/E_1) = \dfrac{1}{4}, P(A/E_2) = \dfrac{1}{3}, P(A/E_3) = \dfrac{1}{12}, P(A/E_4) = 0$. Find $P(E_1/A)$. [Ans. $\dfrac{1}{2}$]
20. Hint $E_1 =$ scooter, $E_2 =$ car, $E_3 =$ truck driver; $A =$ accident. $P(E_1) = \dfrac{1}{6}, P(E_2) = \dfrac{1}{3}, P(E_3) = \dfrac{1}{2}$, $P(A/E_1) = 0.01, P(A/E_2) = 0.03, P(A/E_3) = 0.15$. Required $= P\left(\dfrac{E_1}{A}\right) + P\left(\dfrac{E_2}{A}\right) = \dfrac{\frac{1}{6} \times 0.01 + \frac{1}{3} \times 0.03}{\frac{1}{6} \times 0.01 + \frac{1}{3} \times 0.03 + \frac{1}{2} \times 0.15}$. [Ans. 0.019]
21. Let $E_1 =$ 5 or 6 on die, $E_2 =$ 1, 2, 3 or 4 on die. $P(E_1) = \dfrac{1}{3}, P(E_2) = \dfrac{2}{3}$. Let $E =$ exactly one head. $P(E/E_1) = P\{HTT, THT, TTH\} = \dfrac{3}{8}$ (three tosses), $P(E/E_2) = \dfrac{1}{2}$ (one toss).
$$P\left(\frac{E_2}{E}\right) = \frac{\frac{2}{3} \times \frac{1}{2}}{\frac{1}{3} \times \frac{3}{8} + \frac{2}{3} \times \frac{1}{2}} = \frac{1/3}{\frac{1}{8} + \frac{1}{3}} = \frac{8}{11}$$

{PAGE_27}

22. Hint $E_1 =$ first ball red, $E_2 =$ first ball black, $A =$ second ball red. $P(E_1) = \dfrac{3}{10}, P(E_2) = \dfrac{7}{10}, P(A/E_1) = \dfrac{2}{9}, P(A/E_2) = \dfrac{3}{9}$. $P\left(\dfrac{E_1}{A}\right) = \dfrac{P(E_1)P(A/E_1)}{P(E_1)P(A/E_1) + P(E_2)P(A/E_2)}$. [Ans. $\dfrac{2}{9}$]
23. Hint $E_1 =$ missing card is diamond, $E_2 =$ missing card not diamond, $A =$ drawing two diamonds from remaining. $P(E_1) = \dfrac{1}{4}, P(E_2) = \dfrac{3}{4}, P(A/E_1) = \dfrac{12}{51} \times \dfrac{11}{50}, P(A/E_2) = \dfrac{13}{51} \times \dfrac{12}{50}$. $P\left(\dfrac{E_1}{A}\right) = \dfrac{P(E_1)P(A/E_1)}{P(E_1)P(A/E_1) + P(E_2)P(A/E_2)}$. [Ans. $\dfrac{11}{50}$]
24. Hint $E_1 =$ two white & two other, $E_2 =$ three white & one other, $E_3 =$ all white; $A =$ drawing two white balls. $P(E_1) = P(E_2) = P(E_3) = \dfrac{1}{3}$, $P(A/E_1) = \dfrac{{}^2C_2}{{}^4C_2} = \dfrac{1}{6}, P(A/E_2) = \dfrac{{}^3C_2}{{}^4C_2} = \dfrac{1}{2}, P(A/E_3) = 1$. Find $P\left(\dfrac{E_3}{A}\right)$. [Ans. $\dfrac{3}{5}$]

## TOPIC 4 | Random Variable and Its Probability Distribution

### RANDOM VARIABLE

A random variable is a real valued function, whose domain is the sample space of a random experiment. Generally, it is denoted by capital letter $X$. More than one random variable can be defined on the same sample space.
e.g. Let a coin be tossed twice, then $S = \{HT, TH, HH, TT\}$. If $X$ denotes the number of heads in two tosses, then $X(TT) = 0, X(HT) = 1, X(TH) = 1$ and $X(HH) = 2$; so the values of $X$ are 0, 1 and 2. Let $Y$ denote the number of heads minus the number of tails; then $Y(HH) = 2, Y(HT) = 0, Y(TH) = 0$ and $Y(TT) = -2$. Thus, $X$ and $Y$ are two different random variables defined on the same sample space $S$.

EXAMPLE |1| A bag contains 2 black and 1 green balls. One ball is drawn at random and then put back in the box after noting its colour. The process is repeated again. Let $X$ denote the number of green balls recorded in the two draws, describe $X$.

Sol. Denote black balls by $b_1, b_2$ and green ball by $g_1$. The sample space for two draws is $S = \{b_1b_1, b_1b_2, b_2b_1, b_2b_2, b_1g_1, b_2g_1, g_1b_1, g_1b_2, g_1g_1\}$. Then $X(b_1b_1) = X(b_1b_2) = X(b_2b_1) = X(b_2b_2) = 0$; $X(b_1g_1) = X(b_2g_1) = X(g_1b_1) = X(g_1b_2) = 1$; and $X(g_1g_1) = 2$. Hence, $X$ is a random variable whose range is $\{0, 1, 2\}$.

## Probability Distribution of a Random Variable

The system in which the values of a random variable are given along with their corresponding probability, is called probability distribution.

{PAGE_28}

If $X$ is a random variable taking values $x_1, x_2, ..., x_n$ with respective probabilities $p_1, p_2, ..., p_n$, then the probability distribution of $X$ is represented by

| $X$ | $x_1$ | $x_2$ | $x_3$ | ... | $x_n$ |
| --- | --- | --- | --- | --- | --- |
| $P(X)$ | $p_1$ | $p_2$ | $p_3$ | ... | $p_n$ |

where $p_i > 0$ and $\sum_{i=1}^{n} p_i = 1$.

Note If $x_i$ is one of the possible values of a random variable $X$, then the statement $X = x_i$ is true only at some point(s) of the sample space. Hence, $P(X = x_i) \neq 0$.

EXAMPLE |2| Two cards are drawn successively with replacement from a well-shuffled deck of 52 cards. Find the probability distribution of the number of aces. [NCERT]

Sol. Let $X =$ number of aces. There are 4 aces and 48 non-aces. Since draws are with replacement (independent),
$$P(X = 0) = \frac{48}{52} \times \frac{48}{52} = \frac{144}{169}, \quad P(X = 1) = \frac{4}{52} \times \frac{48}{52} + \frac{48}{52} \times \frac{4}{52} = \frac{24}{169}, \quad P(X = 2) = \frac{4}{52} \times \frac{4}{52} = \frac{1}{169}$$
The required probability distribution is

| $X$ | 0 | 1 | 2 |
| --- | --- | --- | --- |
| $P(X)$ | $\dfrac{144}{169}$ | $\dfrac{24}{169}$ | $\dfrac{1}{169}$ |

Verification: $\dfrac{144}{169} + \dfrac{24}{169} + \dfrac{1}{169} = \dfrac{169}{169} = 1$.

EXAMPLE |3| From a lot of 15 bulbs which include 5 defectives, a sample of 2 bulbs is drawn at random (without replacement). Find the probability distribution of the number of defective bulbs. [Delhi 2013C]

Sol. Total bulbs $= 15$, defectives $= 5$, good $= 10$. Let $X =$ number of defective bulbs, $X = 0, 1, 2$.
$$P(X = 0) = \frac{10}{15} \times \frac{9}{14} = \frac{9}{21}, \quad P(X = 1) = \frac{10}{15} \times \frac{5}{14} + \frac{5}{15} \times \frac{10}{14} = \frac{10}{21}, \quad P(X = 2) = \frac{5}{15} \times \frac{4}{14} = \frac{2}{21}$$
The required probability distribution is

| $X$ | 0 | 1 | 2 |
| --- | --- | --- | --- |
| $P(X)$ | $\dfrac{9}{21}$ | $\dfrac{10}{21}$ | $\dfrac{2}{21}$ |

## Mean of a Random Variable

Let $X$ be a random variable taking values $x_1, x_2, ..., x_n$ with probabilities $p_1, p_2, ..., p_n$, respectively. Then, the mean of $X$ denoted by $\mu$ is the number $\sum_{i=1}^{n} x_i p_i$, i.e. the weighted average of the possible values of $X$. It is also called the expectation of $X$, denoted by $E(X)$.
$$E(X) = \mu = \sum_{i=1}^{n} x_i p_i = x_1 p_1 + x_2 p_2 + ... + x_n p_n$$

Note (i) Mean is a measure of location or central tendency. (ii) Random variables with different probability distributions can have equal means.

## METHOD OF FINDING MEAN OF A RANDOM VARIABLE

I. Identify the random variable $X$ and find all possible values $x_1, x_2, x_3, ...$ which $X$ can take.
II. For each value of $X$, find the probability.
III. Write the probability distribution table for $X$.

{PAGE_29}

IV. Calculate the mean using $\bar{X} = \sum_{i=1}^{n} x_i\, p(x_i)$, i.e. multiply each value of $x_i$ by the corresponding probability and find their sum.

EXAMPLE |4| The random variable $X$ can take only the values 0, 1, 2, 3. Given that $P(X = 0) = P(X = 1) = p$ and $P(X = 2) = P(X = 3)$ such that $\sum p_i x_i^2 = 2\sum p_i x_i$, find the value of $p$. [Delhi 2017]

Sol. Let $P(X = 2) = P(X = 3) = x$. Since $\sum p_i = 1$, $p + p + x + x = 1 \Rightarrow x = \dfrac{1 - 2p}{2}$. The distribution is

| $X = x_i$ | 0 | 1 | 2 | 3 |
| --- | --- | --- | --- | --- |
| $p_i$ | $p$ | $p$ | $\dfrac{1 - 2p}{2}$ | $\dfrac{1 - 2p}{2}$ |

Now $\sum p_i x_i^2 = 2\sum p_i x_i$:
$$p(1) + \frac{1 - 2p}{2}(4) + \frac{1 - 2p}{2}(9) = 2\left[p(1) + \frac{1 - 2p}{2}(2) + \frac{1 - 2p}{2}(3)\right]$$
$$\Rightarrow -12p + \frac{13}{2} = 2\left[-4p + \frac{5}{2}\right] \Rightarrow -4p = -\frac{3}{2} \Rightarrow p = \frac{3}{8}$$

EXAMPLE |5| In a game, a man wins ₹5 for getting a number greater than 4 and loses ₹1 otherwise, when a fair die is thrown. The man decided to throw a die thrice but to quit as and when he gets a number greater than 4. Find the expected value of the amount he wins/loses. [All India 2016]

Sol. Let $X$ denote the amount received. $X$ can take values 5, 4, 3 and $-3$.
$$P(X = 5) = \frac{2}{6} = \frac{1}{3}, \quad P(X = 4) = \frac{4}{6} \times \frac{2}{6} = \frac{2}{9}, \quad P(X = 3) = \frac{4}{6} \times \frac{4}{6} \times \frac{2}{6} = \frac{4}{27}, \quad P(X = -3) = \frac{4}{6} \times \frac{4}{6} \times \frac{4}{6} = \frac{8}{27}$$

| $X$ | 5 | 4 | 3 | $-3$ |
| --- | --- | --- | --- | --- |
| $P(X)$ | $\dfrac{1}{3}$ | $\dfrac{2}{9}$ | $\dfrac{4}{27}$ | $\dfrac{8}{27}$ |

$$E(X) = 5 \times \frac{1}{3} + 4 \times \frac{2}{9} + 3 \times \frac{4}{27} - 3 \times \frac{8}{27} = \frac{45 + 24 + 12 - 24}{27} = \frac{57}{27} = \frac{19}{9}$$

EXAMPLE |6| Two cards are drawn simultaneously (without replacement) from a well-shuffled deck of 52 cards. Find the mean of the number of red cards.

Sol. Let $X =$ number of red cards, $X = 0, 1, 2$ (26 red and 26 black). $P(X = 0) = \dfrac{{}^{26}C_2}{{}^{52}C_2} = \dfrac{26 \times 25}{52 \times 51} = \dfrac{25}{102}$.

{PAGE_30}

For $X = 1$, $P(X = 1) = \dfrac{{}^{26}C_1 \times {}^{26}C_1}{{}^{52}C_2} = \dfrac{26 \times 26 \times 2}{52 \times 51} = \dfrac{26}{51}$. For $X = 2$, $P(X = 2) = \dfrac{{}^{26}C_2}{{}^{52}C_2} = \dfrac{25}{102}$. The distribution is

| $X$ | 0 | 1 | 2 |
| --- | --- | --- | --- |
| $P(X)$ | $\dfrac{25}{102}$ | $\dfrac{26}{51}$ | $\dfrac{25}{102}$ |

$$\bar{X} = 0 \times \frac{25}{102} + 1 \times \frac{26}{51} + 2 \times \frac{25}{102} = \frac{26}{51} + \frac{25}{51} = \frac{51}{51} = 1$$
Hence, mean $= 1$.

EXAMPLE |7| Two numbers are selected at random (without replacement) from positive integers 2, 3, 4, 5, 6 and 7. Let $X$ denote the larger of the two numbers obtained. Find the mean of the probability distribution of $X$. [Foreign 2015]

Sol. Total ordered pairs $= {}^6P_2 = 30$. $X$ takes values 3, 4, 5, 6, 7. $P(X = 3) = \dfrac{2}{30} = \dfrac{1}{15}, P(X = 4) = \dfrac{4}{30} = \dfrac{2}{15}, P(X = 5) = \dfrac{6}{30} = \dfrac{3}{15}, P(X = 6) = \dfrac{8}{30} = \dfrac{4}{15}, P(X = 7) = \dfrac{10}{30} = \dfrac{5}{15}$.

| $X$ | 3 | 4 | 5 | 6 | 7 |
| --- | --- | --- | --- | --- | --- |
| $P(X)$ | $\dfrac{1}{15}$ | $\dfrac{2}{15}$ | $\dfrac{3}{15}$ | $\dfrac{4}{15}$ | $\dfrac{5}{15}$ |

$$\text{Mean} = \mu = 3 \times \frac{1}{15} + 4 \times \frac{2}{15} + 5 \times \frac{3}{15} + 6 \times \frac{4}{15} + 7 \times \frac{5}{15} = \frac{3 + 8 + 15 + 24 + 35}{15} = \frac{85}{15} = \frac{17}{3}$$

EXAMPLE |8| An urn contains 4 white and 3 red balls. Let $X$ be the number of red balls in a random draw of 3 balls. Find the mean of $X$.

Sol. $X = 0, 1, 2, 3$. $P(X = 0) = \dfrac{{}^4C_3}{{}^7C_3} = \dfrac{4}{35}, P(X = 1) = \dfrac{{}^3C_1 \times {}^4C_2}{{}^7C_3} = \dfrac{18}{35}, P(X = 2) = \dfrac{{}^3C_2 \times {}^4C_1}{{}^7C_3} = \dfrac{12}{35}, P(X = 3) = \dfrac{{}^3C_3}{{}^7C_3} = \dfrac{1}{35}$.

| $X = x_i$ | 0 | 1 | 2 | 3 |
| --- | --- | --- | --- | --- |
| $p_i$ | $\dfrac{4}{35}$ | $\dfrac{18}{35}$ | $\dfrac{12}{35}$ | $\dfrac{1}{35}$ |

$$\text{Mean} = \mu = 0 \times \frac{4}{35} + 1 \times \frac{18}{35} + 2 \times \frac{12}{35} + 3 \times \frac{1}{35} = \frac{18 + 24 + 3}{35} = \frac{45}{35} = \frac{9}{7}$$

## TOPIC PRACTICE 4

### OBJECTIVE TYPE QUESTIONS

1. Let $X$ represent the difference between the number of heads and the number of tails obtained when a coin is tossed 6 times. Then, the possible values of $X$ are
(a) 0, 1, 3, 5 (b) 0, 1, 2, 3 (c) 0, 1, 2, 4 (d) 0, 2, 4, 6

{PAGE_31}

2. The probability distribution of a discrete random variable $X$ is given below.

| $X$ | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- |
| $P(X)$ | $\dfrac{5}{k}$ | $\dfrac{7}{k}$ | $\dfrac{9}{k}$ | $\dfrac{11}{k}$ |

The value of $k$ is [NCERT Exemplar] (a) 8 (b) 16 (c) 32 (d) 48
3. For the following probability distribution,

| $X$ | $-4$ | $-3$ | $-2$ | $-1$ | 0 |
| --- | --- | --- | --- | --- | --- |
| $P(X)$ | 0.1 | 0.2 | 0.3 | 0.2 | 0.2 |

$E(X)$ is equal to [NCERT Exemplar] (a) 0 (b) $-1$ (c) $-2$ (d) $-1.8$
4. The mean of the number obtained on throwing a die having written 1 on three faces, 2 on two faces and 5 on one face is [NCERT] (a) 1 (b) 2 (c) 5 (d) $\dfrac{8}{3}$

### VERY SHORT ANSWER Type Questions

5. An urn contains 6 red and 3 black balls. Two balls are randomly drawn. Let $X$ represent the number of black balls. What are the possible values of $X$?
6. State whether the following distribution is a probability distribution of a random variable or not.

| $X$ | 3 | 2 | 1 | 0 | $-1$ |
| --- | --- | --- | --- | --- | --- |
| $P(X)$ | 0.3 | 0.2 | 0.4 | 0.1 | 0.05 |

[NCERT]

### SHORT ANSWER Type II Questions

7. Find the probability distribution of $X$, the number of heads in a simultaneous toss of two coins. [All India 2019]
8. The random variable $X$ has a probability distribution $P(X)$ of the following form, where '$k$' is some number: $P(X = x) = \begin{cases} k, & \text{if } x = 0 \\ 2k, & \text{if } x = 1 \\ 3k, & \text{if } x = 2 \\ 0, & \text{otherwise} \end{cases}$. Determine the value of '$k$'. [Delhi 2019]
9. Two numbers are selected at random (without replacement) from the first five positive integers. Let $X$ denote the larger of the two numbers obtained. Find the mean of $X$. [CBSE 2018]
10. A biased die is such that $P(4) = \dfrac{1}{10}$ and other scores being equally likely. The die is tossed twice. If $X$ is the 'number of fours seen', then find the mean of the random variable $X$. [NCERT Exemplar]
11. 3 defective bulbs are mixed up with 7 good ones. 3 bulbs are drawn at random. Find the probability distribution of defective bulbs.
12. A coin is biased so that the head is three times as likely to occur as tail. If the coin is tossed twice, find the probability distribution of number of tails. Hence, find the mean of the number of tails. [Delhi 2020]
13. Three cards are drawn at random (without replacement) from a well-shuffled pack of 52 playing cards. Find the probability distribution of number of red cards and also find the mean of the distribution. [Foreign 2014]
14. Three cards are drawn successively with replacement from a well-shuffled pack of 52 cards. Find the probability distribution of the number of spades. Also, find the mean of the distribution. [All India 2015]
15. Two cards are drawn simultaneously (or successively without replacement) from a well-shuffled pack of 52 cards. Find the mean of the number of kings. [Delhi 2019]
16. From a lot of 30 bulbs, which includes 6 defectives, 3 bulbs are drawn one-by-one at random with replacement. Find the probability distribution of number of defective bulbs. Hence, find the mean of the distribution. [All India 2017C]
17. A coin is biased so that the head is 2 times as likely to occur as tail. If the coin is tossed twice, find the probability distribution of number of tails. Find the mean of the distribution. [Delhi 2016C]
18. In a meeting, 70% of the members favour a certain proposal, 30% being opposite. A member is selected at random and let $X = 0$, if he opposed and $X = 1$, if he is in favour. Find $E(X)$. [NCERT]

{PAGE_32}

### LONG ANSWER Type Questions

19. Suppose 10000 tickets are sold in a lottery each for ₹1. First prize is of ₹2000 and second prize is of ₹3000. There are three third prizes of ₹500 each. If you buy one ticket, what is your expectation?

20. There are 4 cards numbered 1, 3, 5 and 7, one number on one card. Two cards are drawn at random without replacement. Let $X$ denotes the sum of the numbers on the two drawn cards. Find the mean of $X$.

21. The probability distribution of a random variable $X$ is given below.

where $k$ is a constant. Calculate
(i) $E(X)$
(ii) $P(X \geq 2)$

22. A random variable $X$ has following probability distribution.

| X | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|---|
| P(X) | 0 | k | 2k | 2k | 3k | $k^2$ | $2k^2$ | $7k^2+k$ |

Find (i) $k$ (ii) $P(X < 3)$ (iii) $P(X > 6)$ (iv) $P(0 < X < 3)$

23. Let $X$ denotes the sum of the numbers obtained when two dice are rolled. Find the mean of $X$.

24. There are 5 cards numbered 1 to 5, one number on one card. Two cards are drawn at random without replacement. Let $X$ denotes the sum of the numbers on two cards drawn. Find the mean of $X$.

25. A coin is biased so that the head is 4 times as likely to occur as tail. If the coin is tossed thrice, find the probability distribution of number of tails. Hence find the mean of the number of tails.

26. An urn contains 3 white and 6 red balls. Four balls are drawn one-by-one with replacement from the urn. Find the probability distribution of the number of red balls drawn. Also find mean of the distribution.

27. Two numbers are selected at random (without replacement) from first six positive integers. Let $X$ denotes the larger of the two numbers obtained. Find the probability distribution of the random variable $X$ and also find the mean of the distribution.

28. Three numbers are selected at random (without replacement) from first six positive integers. Let $X$ denotes the largest of the three numbers obtained. Find the probability distribution of $X$. Also, find the mean of the distribution.

### HINTS & SOLUTIONS

1. (d) Let $M$ denotes the number of heads and $N$ denotes the number of tails when a coin is tossed 6 times. Here, $X =$ Difference between $M$ and $N = |M - N|$. Here, both $M$ and $N$ can take values 0, 1, 2, 3, 4, 5, 6 but $M + N$ is always equal to 6. Thus, we see that $X$ takes values 0, 2, 4 and 6.

2. (c) We know that $\Sigma P(X) = 1$
$$\frac{5}{k} + \frac{7}{k} + \frac{9}{k} + \frac{11}{k} = 1 \Rightarrow \frac{32}{k} = 1$$
$$k = 32$$

3. (d) $E(X) = \Sigma X \cdot P(X) = -4 \times (0.1) + (-3 \times 0.2) + (-2 \times 0.3) + (-1 \times 0.2) + (0 \times 0.2) = -0.4 - 0.6 - 0.6 - 0.2 = -1.8$

4. (b) Let $X$ be the random variable representing a number on the die. The total number of observations is six.
$$P(X = 1) = \frac{3}{6} = \frac{1}{2}, P(X = 2) = \frac{2}{6} = \frac{1}{3} \text{ and } P(X = 5) = \frac{1}{6}$$
Mean $X = \Sigma X \cdot P(X) = 1 \times \frac{1}{2} + 2 \times \frac{1}{3} + 5 \times \frac{1}{6} = \frac{3 + 4 + 5}{6} = \frac{12}{6} = 2$

5. Here, two balls are drawn, so possible values of $X$ are 0, 1 and 2.

6. Hint $\Sigma p_i = 1.05$ [Ans. No]

{PAGE_33}

7. When two coins are tossed, there may be 1 head, 2 heads or no head at all. The possible values of $X$ are 0, 1 and 2.
$$P(X = 0) = P(\text{getting no head}) = P(TT) = \frac{1}{4}$$
$$P(X = 1) = P(\text{getting one head}) = P(HT \text{ or } TH) = \frac{2}{4} = \frac{1}{2}$$
$$P(X = 2) = P(\text{getting two heads}) = P(HH) = \frac{1}{4}$$
Thus, the required probability distribution of $X$ is

| X | 0 | 1 | 2 |
|---|---|---|---|
| P(X) | $\frac{1}{4}$ | $\frac{1}{2}$ | $\frac{1}{4}$ |

8. Given,
$$P(X = x) = \begin{cases} k, & \text{if } x = 0 \\ 2k, & \text{if } x = 1 \\ 3k, & \text{if } x = 2 \\ 0, & \text{otherwise} \end{cases}$$
Making it in tabular format, we get the following

| X | 0 | 1 | 2 | otherwise |
|---|---|---|---|---|
| P(X) | k | 2k | 3k | 0 |

Since, sum of all probabilities is equal to 1.
$$\Sigma P(X = x) = 1$$
$$P(X = 0) + P(X = 1) + P(X = 2) + 0 + 0 + \ldots = 1$$
$$k + 2k + 3k = 1$$
$$6k = 1$$
$$k = \frac{1}{6}$$

9. Total number of possible outcomes
$$= {}^5P_2 = \frac{5!}{3!} = 5 \times 4 = 20$$
Here, $X$ denotes the larger of two numbers obtained. $X$ can take values 2, 3, 4 and 5.
$$P(X = 2) = P\{\text{getting } (1, 2) \text{ or } (2, 1)\} = \frac{2}{20} = \frac{1}{10}$$
$$P(X = 3) = P\{\text{getting } (1, 3) \text{ or } (3, 1) \text{ or } (2, 3) \text{ or } (3, 2)\} = \frac{4}{20} = \frac{2}{10}$$
$$P(X = 4) = P\{\text{getting } (1, 4) \text{ or } (4, 1) \text{ or } (2, 4) \text{ or } (4, 2) \text{ or } (3, 4) \text{ or } (4, 3)\} = \frac{6}{20} = \frac{3}{10}$$
$$P(X = 5) = P\{\text{getting } (1, 5) \text{ or } (5, 1) \text{ or } (2, 5) \text{ or } (5, 2) \text{ or } (3, 5) \text{ or } (5, 3) \text{ or } (4, 5) \text{ or } (5, 4)\} = \frac{8}{20} = \frac{4}{10}$$
Thus, the probability distribution of $X$ is

| X | 2 | 3 | 4 | 5 |
|---|---|---|---|---|
| P(X) | $\frac{1}{10}$ | $\frac{2}{10}$ | $\frac{3}{10}$ | $\frac{4}{10}$ |

Now, mean of $X = E(X) = \Sigma X \cdot P(X)$
$$= 2 \cdot \frac{1}{10} + 3 \cdot \frac{2}{10} + 4 \cdot \frac{3}{10} + 5 \cdot \frac{4}{10} = \frac{1}{10}(2 + 6 + 12 + 20) = \frac{40}{10} = 4$$

10. Since, $X =$ Number of four seen on tossing two dice, $X = 0, 1, 2$.
Also, $P(4) = \frac{1}{10}$ and $P(\text{not } 4) = \frac{9}{10}$
So, $P(X = 0) = P(\text{not } 4) \cdot P(\text{not } 4) = \frac{9}{10} \cdot \frac{9}{10} = \frac{81}{100}$
$$P(X = 1) = P(\text{not } 4) \cdot P(4) + P(4) \cdot P(\text{not } 4) = \frac{9}{10} \cdot \frac{1}{10} + \frac{1}{10} \cdot \frac{9}{10} = \frac{18}{100}$$
$$P(X = 2) = P(4) \cdot P(4) = \frac{1}{10} \cdot \frac{1}{10} = \frac{1}{100}$$
Thus, we get the following table

| X | 0 | 1 | 2 |
|---|---|---|---|
| P(X) | 81/100 | 18/100 | 1/100 |

Now, mean of $X = P(X) = 0 \times \frac{81}{100} + 1 \times \frac{18}{100} + 2 \times \frac{1}{100} = \frac{20}{100} = \frac{1}{5}$

11. Given, defective bulbs = 3 and good bulbs = 7. Here, total number of bulbs = 3 + 7 = 10. Let $X$ denotes the number of defective bulbs. Then, $X$ takes the values 0, 1, 2 and 3.
$$P(X = 0) = P(\text{getting 0 defective bulb}) = \frac{({}^3C_0 \times {}^7C_3)}{{}^{10}C_3} = \frac{7 \times 6 \times 5}{10 \times 9 \times 8} = \frac{7}{24}$$
$$P(X = 1) = P(\text{getting 1 defective bulb}) = \frac{({}^3C_1 \times {}^7C_2)}{{}^{10}C_3} = \frac{3 \times 7 \times 6 \times 3}{10 \times 9 \times 8} = \frac{21}{40}$$

{PAGE_34}

$$P(X = 2) = P(\text{getting 2 defective bulbs}) = \frac{({}^3C_2 \times {}^7C_1)}{{}^{10}C_3} = \frac{3 \times 2 \times 7 \times 3}{10 \times 9 \times 8} = \frac{7}{40}$$
$$P(X = 3) = P(\text{getting 3 defective bulbs}) = \frac{({}^3C_3 \times {}^7C_0)}{{}^{10}C_3} = \frac{1 \times 1}{\frac{10 \times 9 \times 8}{3 \times 2 \times 1}} = \frac{3 \times 2 \times 1}{10 \times 9 \times 8} = \frac{1}{120}$$
Required probability distribution as follows

| X | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| P(X) | 7/24 | 21/40 | 7/40 | 1/120 |

12. Let $X$ be the random variable which denotes the number of tails when a biased coin is tossed twice. So, $X$ may have values 0, 1 or 2. Since, the coin is biased in which head is 3 times as likely to occur as a tail.
$$P(H) = \frac{3}{4} \text{ and } P(T) = \frac{1}{4}$$
$$P(X = 0) = P(HH) = P(H) \cdot P(H) = \left(\frac{3}{4}\right)^2 = \frac{9}{16}$$
$$P(X = 1) = P(\text{one tail and one head}) = P(HT, TH) = P(HT) + P(TH) = P(H) \cdot P(T) + P(T) \cdot P(H) = \frac{3}{4} \times \frac{1}{4} + \frac{1}{4} \times \frac{3}{4} = \frac{3}{16} + \frac{3}{16} = \frac{6}{16} = \frac{3}{8}$$
$$P(X = 2) = P(\text{two tails}) = P(TT) = P(T) \cdot P(T) = \left(\frac{1}{4}\right)^2 = \frac{1}{16}$$
Therefore, the required probability distribution is as follows

| X | 0 | 1 | 2 |
|---|---|---|---|
| P(X) | 9/16 | 3/8 | 1/16 |

Now, mean $= \Sigma X P(X) = 0 \times \frac{9}{16} + 1 \times \frac{3}{8} + 2 \times \frac{1}{16} = 0 + \frac{3}{8} + \frac{1}{8} = \frac{4}{8} = \frac{1}{2}$

13. Similar as Example 6. Ans.

| X | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| P(X) | 2/17 | 13/34 | 13/34 | 2/17 |

Mean = 1.5

14. Let $X$ be a random variable that denotes the number of spades in a draw of three cards. So, $X$ can takes values 0, 1, 2 and 3.
Now, $P(X = 0) = P(\text{no spade}) = \frac{39}{52} \times \frac{39}{52} \times \frac{39}{52}$ [cards are drawn with replacement]
$$= \frac{3}{4} \times \frac{3}{4} \times \frac{3}{4} = \frac{27}{64}$$
$$P(X = 1) = P(\text{one spade and two non-spade}) = P(\text{I card is spade, II and III cards are non-spade}) + P(\text{I card is non-spade, II card is spade and III is non-spade}) + P(\text{I and II cards are non-spade and III card is spade})$$
$$= \frac{13}{52} \times \frac{39}{52} \times \frac{39}{52} + \frac{39}{52} \times \frac{13}{52} \times \frac{39}{52} + \frac{39}{52} \times \frac{39}{52} \times \frac{13}{52} = 3\left(\frac{1}{4} \times \frac{3}{4} \times \frac{3}{4}\right) = \frac{27}{64}$$
$$P(X = 2) = P(\text{two spade and one non-spade}) = \frac{13}{52} \times \frac{13}{52} \times \frac{39}{52} + \frac{13}{52} \times \frac{39}{52} \times \frac{13}{52} + \frac{39}{52} \times \frac{13}{52} \times \frac{13}{52} = 3\left(\frac{1}{4} \times \frac{1}{4} \times \frac{3}{4}\right) = \frac{9}{64}$$
$$P(X = 3) = P(\text{all are spade cards}) = \frac{13}{52} \times \frac{13}{52} \times \frac{13}{52} = \frac{1}{4} \times \frac{1}{4} \times \frac{1}{4} = \frac{1}{64}$$
Thus, the required probability distribution is as follows

| X | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| P(X) | 27/64 | 27/64 | 9/64 | 1/64 |

Now, mean of above distribution is given by
$$E(X) = \sum_{x=0}^{3} x \cdot P(X = x) = 0 \cdot P(X = 0) + 1 \cdot P(X = 1) + 2 \cdot P(X = 2) + 3 \cdot P(X = 3) = 0 \cdot \frac{27}{64} + 1 \cdot \frac{27}{64} + 2 \cdot \frac{9}{64} + 3 \cdot \frac{1}{64} = \frac{27 + 18 + 3}{64} = \frac{48}{64} = \frac{3}{4}$$

15. Let $X$ be the number of kings obtained. We can get 0, 1 or 2 kings. So, value of $X$ is 0, 1 or 2. Total number of ways to draw 2 cards out of 52 i.e. Total ways $= {}^{52}C_2 = 1326$.
$P(X = 0)$ i.e. probability of getting 0 king. Number of ways to get 0 king = Number of ways to select 2 cards out of non-king cards = Number of ways to select 2 cards out of $(52 - 4) = 48$ cards $= {}^{48}C_2 = 1128$
$$P(X = 0) = \frac{\text{Number of ways to get 0 king}}{\text{Total number of ways}} = \frac{1128}{1326}$$

{PAGE_35}

Number of ways to get 1 king = Number of ways to select 1 king out of 4 king cards × number of ways to select 1 card from 48 non-king cards $= {}^4C_1 \times {}^{48}C_1 = 4 \times 48 = 192$
$$P(X = 1) = \frac{\text{Number of ways to get 1 king}}{\text{Total number of ways}} = \frac{192}{1326}$$
$P(X = 2)$, i.e. probability of getting 2 kings. Number of ways to get 2 king = Number of ways of selecting 2 kings out of 4 king cards $= {}^4C_2 = 6$
$$P(X = 2) = \frac{6}{1326}$$
Now, $\mu = E(X) = \sum_{i=1}^{n} X_i p_i = 0 \times \frac{1128}{1326} + 1 \times \frac{192}{1326} + 2 \times \frac{6}{1326} = \frac{192 + 12}{1326} = \frac{204}{1326} = \frac{34}{221}$

16. Hint Let $X$ denotes the number of defective bulbs drawn. Then, $P(\text{getting defective bulbs}) = \frac{1}{5}$, $P(\text{non-getting defective bulbs}) = \frac{4}{5}$ and $X = 0, 1, 2, 3$.
Now, $P(X = 0) = \frac{4}{5} \times \frac{4}{5} \times \frac{4}{5} = \frac{64}{125}$
$$P(X = 1) = 3 \times \frac{4}{5} \times \frac{4}{5} \times \frac{1}{5} = \frac{48}{125}$$
$$P(X = 2) = 3 \times \frac{4}{5} \times \frac{1}{5} \times \frac{1}{5} = \frac{12}{125}$$
$$P(X = 3) = \frac{1}{5} \times \frac{1}{5} \times \frac{1}{5} = \frac{1}{125}$$
Mean $= \frac{48}{125} + \frac{24}{125} + \frac{3}{125}$ [Ans. Mean $= \frac{3}{5}$]

17. Here, $P(\text{head}) = \frac{2}{3}$, $P(\text{tail}) = \frac{1}{3}$. Let $X$ be the number of tails in two tosses. Then, $X = 0, 1, 2$.

| X | 0 | 1 | 2 |
|---|---|---|---|
| P(X) | $\frac{2}{3} \times \frac{2}{3} = \frac{4}{9}$ | $\frac{2}{3} \times \frac{1}{3} + \frac{1}{3} \times \frac{2}{3} = \frac{4}{9}$ | $\frac{1}{3} \times \frac{1}{3} = \frac{1}{9}$ |
| XP(X) | 0 | 4/9 | 2/9 |

Mean $= \Sigma X P(X) = \frac{6}{9} = \frac{2}{3}$

18. Hint

| X | 0 | 1 |
|---|---|---|
| P(X) | 3/10 | 7/10 |

[Ans. $E(X) = \frac{7}{10}$]

19. Hint

| X | 0 | 500 | 2000 | 3000 |
|---|---|---|---|---|
| P(X) | $\frac{9995}{10000}$ | $\frac{3}{10000}$ | $\frac{1}{10000}$ | $\frac{1}{10000}$ |
| $P_i X_i$ | 0 | $\frac{1500}{10000}$ | $\frac{2000}{10000}$ | $\frac{3000}{10000}$ |

$E(X) = \Sigma X P(X)$ [Ans. 0.65]

20. Here, $S = \{(1, 3), (1, 5), (1, 7), (3, 1), (3, 5), (3, 7), (5, 1), (5, 3), (5, 7), (7, 1), (7, 3), (7, 5)\}$
$$n(S) = 12$$
Let random variable $X$ denotes the sum of the numbers on two cards drawn. So, the random variables $X$ may have values 4, 6, 8, 10 and 12.
At $X = 4$, $P(X) = \frac{2}{12} = \frac{1}{6}$
At $X = 6$, $P(X) = \frac{2}{12} = \frac{1}{6}$
At $X = 8$, $P(X) = \frac{4}{12} = \frac{1}{3}$
At $X = 10$, $P(X) = \frac{2}{12} = \frac{1}{6}$
At $X = 12$, $P(X) = \frac{2}{12} = \frac{1}{6}$
Therefore, the required probability distribution is as follows

| X | 4 | 6 | 8 | 10 | 12 |
|---|---|---|---|---|---|
| P(X) | 1/6 | 1/6 | 1/3 | 1/6 | 1/6 |

Mean, $E(X) = \Sigma X P(X) = 4 \times \frac{1}{6} + 6 \times \frac{1}{6} + 8 \times \frac{1}{3} + 10 \times \frac{1}{6} + 12 \times \frac{1}{6} = \frac{2}{3} + 1 + \frac{8}{3} + \frac{5}{3} + 2 = \frac{2 + 8 + 5}{3} + 3 = \frac{15}{3} + 3 = 5 + 3 = 8$

21. The probability distribution table for given function is

| X | 1 | 2 | 3 | 4 | 5 | 6 | otherwise |
|---|---|---|---|---|---|---|---|
| P(X) | k | 4k | 9k | 8k | 10k | 12k | 0 |

We know that $\Sigma P_i = 1$
$$k + 4k + 9k + 8k + 10k + 12k + 0 = 1$$
$$44k = 1 \Rightarrow k = \frac{1}{44}$$

{PAGE_36}

(i) $E(X) = \Sigma X \cdot P(X) = 1 \times k + 2 \times 4k + 3 \times 9k + 4 \times 8k + 5 \times 10k + 6 \times 12k + 0 = k + 8k + 27k + 32k + 50k + 72k = 190k = 190 \times \frac{1}{44} = \frac{95}{22}$ [$k = \frac{1}{44}$]
(ii) $P(X \geq 4) = P(X = 4) + P(X = 5) + P(X = 6) = 30k = 30 \times \frac{1}{44} = 0.68$

22. Hint Use $\Sigma P(X) = 1$ [Ans. (i) 1/10 (ii) 3/10 (iii) 17/100 (iv) 3/10]

23. Let $X$ denotes the sum of the numbers obtained when two fair dice are rolled. So, $X$ may have values 2, 3, 4, 5, 6, 7, 8, 9, 10, 11 or 12. [as 1 cannot be the sum of two numbers on fair dice]
$$P(X = 2) = P\{(1, 1)\} = \frac{1}{36}$$
$$P(X = 3) = P\{(1, 2), (2, 1)\} = \frac{2}{36}$$
$$P(X = 4) = P\{(1, 3), (2, 2), (3, 1)\} = \frac{3}{36}$$
$$P(X = 5) = P\{(1, 4), (2, 3), (3, 2), (4, 1)\} = \frac{4}{36}$$
$$P(X = 6) = P\{(1, 5), (2, 4), (3, 3), (4, 2), (5, 1)\} = \frac{5}{36}$$
$$P(X = 7) = P\{(1, 6), (2, 5), (3, 4), (4, 3), (5, 2), (6, 1)\} = \frac{6}{36}$$
$$P(X = 8) = P\{(2, 6), (3, 5), (4, 4), (5, 3), (6, 2)\} = \frac{5}{36}$$
$$P(X = 9) = P\{(3, 6), (4, 5), (5, 4), (6, 3)\} = \frac{4}{36}$$
$$P(X = 10) = P\{(4, 6), (5, 5), (6, 4)\} = \frac{3}{36}$$
$$P(X = 11) = P\{(5, 6), (6, 5)\} = \frac{2}{36}$$
$$P(X = 12) = P\{(6, 6)\} = \frac{1}{36}$$
The probability distribution of $X$ is represented by

| X | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| P(X) | 1/36 | 2/36 | 3/36 | 4/36 | 5/36 | 6/36 | 5/36 | 4/36 | 3/36 | 2/36 | 1/36 |

Mean, $X = \Sigma X P(X) = \frac{[2 \times 1 + 3 \times 2 + 4 \times 3 + 5 \times 4 + 6 \times 5 + 7 \times 6 + 8 \times 5 + 9 \times 4 + 10 \times 3 + 11 \times 2 + 12 \times 1]}{36} = \frac{[2 + 6 + 12 + 20 + 30 + 42 + 40 + 36 + 30 + 22 + 12]}{36} = \frac{252}{36} = 7$

24. Here, $S = \{(1, 2), (2, 1), (1, 3), (3, 1), (2, 3), (3, 2), (1, 4), (4, 1), (1, 5), (5, 1), (2, 4), (4, 2), (2, 5), (5, 2), (3, 4), (4, 3), (3, 5), (5, 3), (5, 4), (4, 5)\}$
$$n(S) = 20$$
Let random variable $X$ denotes the sum of the numbers on two cards drawn. So, the random variables $X$ may have values 3, 4, 5, 6, 7, 8 and 9.
At $X = 3$, $P(X) = \frac{2}{20} = \frac{1}{10}$
At $X = 4$, $P(X) = \frac{2}{20} = \frac{1}{10}$
At $X = 5$, $P(X) = \frac{4}{20} = \frac{1}{5}$
At $X = 6$, $P(X) = \frac{4}{20} = \frac{1}{5}$
At $X = 7$, $P(X) = \frac{4}{20} = \frac{1}{5}$
At $X = 8$, $P(X) = \frac{2}{20} = \frac{1}{10}$
At $X = 9$, $P(X) = \frac{2}{20} = \frac{1}{10}$
Therefore, the required probability distribution is as follows

| X | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
|---|---|---|---|---|---|---|---|
| P(X) | 1/10 | 1/10 | 1/5 | 1/5 | 1/5 | 1/10 | 1/10 |

Mean, $E(X) = \Sigma X P(X) = 3 \times \frac{1}{10} + 4 \times \frac{1}{10} + 5 \times \frac{1}{5} + 6 \times \frac{1}{5} + 7 \times \frac{1}{5} + 8 \times \frac{1}{10} + 9 \times \frac{1}{10} = \frac{3}{10} + \frac{4}{10} + \frac{5}{5} + \frac{6}{5} + \frac{7}{5} + \frac{8}{10} + \frac{9}{10} = \frac{3 + 4 + 10 + 12 + 14 + 8 + 9}{10} = \frac{60}{10} = 6$

25. Hint $P(\text{head}) = 4P(\text{tail}) \Rightarrow P(H) = \frac{4}{5}, P(T) = \frac{1}{5}$

| X (Number of tails) | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| P(X) | 64/125 | 48/125 | 12/125 | 1/125 |
| XP(X) | 0 | 48/125 | 24/125 | 3/125 |

Mean $= \Sigma X P(X) = \frac{75}{125}$ [Ans. Mean $= \frac{3}{5}$]

{PAGE_37}

26. Consider, $p =$ probability of getting a red ball $= \frac{6}{9} = \frac{2}{3}$ and $q =$ probability of getting a white ball $= \frac{3}{9} = \frac{1}{3}$. Let $X$ denotes the number of red balls in four draws. Then, $X$ can take values 0, 1, 2, 3 and 4.
Now, $P(X = 0) = P(\text{no red balls}) = P(\text{all black balls}) = \frac{1}{3} \times \frac{1}{3} \times \frac{1}{3} \times \frac{1}{3} = \frac{1}{81}$
$$P(X = 1) = P(\text{one red and three blacks balls}) = \frac{2}{3} \times \frac{1}{3} \times \frac{1}{3} \times \frac{1}{3} + \frac{1}{3} \times \frac{2}{3} \times \frac{1}{3} \times \frac{1}{3} + \frac{1}{3} \times \frac{1}{3} \times \frac{2}{3} \times \frac{1}{3} + \frac{1}{3} \times \frac{1}{3} \times \frac{1}{3} \times \frac{2}{3} = 4 \times \frac{2}{81} = \frac{8}{81}$$
$$P(X = 2) = P(\text{two red and two black balls}) = 6 \times \frac{4}{81} = \frac{24}{81}$$
$$P(X = 3) = P(\text{three red and one black ball}) = 4 \times \frac{8}{81} = \frac{32}{81}$$
$$P(X = 4) = P(\text{all red balls}) = 1 \times \frac{16}{81} = \frac{16}{81}$$
Hence, the probability distribution is shown below

| X | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| P(X) | 1/81 | 8/81 | 24/81 | 32/81 | 16/81 |

Now, mean of distribution, $E(X) = \Sigma X \cdot P(X) = 0 \cdot \frac{1}{81} + 1 \cdot \frac{8}{81} + 2 \cdot \frac{24}{81} + 3 \cdot \frac{32}{81} + 4 \cdot \frac{16}{81} = \frac{1}{81}[0 + 8 + 48 + 96 + 64] = \frac{216}{81} = \frac{8}{3}$

27. Similar as Example 7. Ans.

| X | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|
| P(X) | 1/15 | 2/15 | 3/15 | 4/15 | 5/15 |

28. Given, $X$ denotes the largest of the three positive integers. So, the random variable $X$ may have values 3, 4, 5 or 6.
$$P(X = 3) = P(\text{getting 3 and two numbers less than 3}) = \frac{{}^1C_1 \times {}^2C_2}{{}^6C_3} = \frac{1}{20}$$
$$P(X = 4) = P(\text{getting 4 and two numbers less than 4}) = \frac{{}^1C_1 \times {}^3C_2}{{}^6C_3} = \frac{3}{20}$$
$$P(X = 5) = P(\text{getting 5 and two numbers less than 5}) = \frac{{}^1C_1 \times {}^4C_2}{{}^6C_3} = \frac{6}{20}$$
$$P(X = 6) = P(\text{getting 6 and two numbers less than 6}) = \frac{{}^1C_1 \times {}^5C_2}{{}^6C_3} = \frac{10}{20}$$
Probability distribution is shown below

| X | 3 | 4 | 5 | 6 |
|---|---|---|---|---|
| P(X) | 1/20 | 3/20 | 6/20 | 10/20 |

Now, mean of distribution, $E(X) = \Sigma X \cdot P(X) = 3 \times \frac{1}{20} + 4 \times \frac{3}{20} + 5 \times \frac{6}{20} + 6 \times \frac{10}{20} = \frac{3 + 12 + 30 + 60}{20} = \frac{105}{20} = \frac{21}{4}$

{PAGE_38}

## SUMMARY

- **Probability of an Event** If there are $n$ elementary equally likely events associated with a random experiment and $m$ of them are favourable to an event $A$, then the probability of happening or occurrence of an event $A$ is denoted by $P(A)$ and is defined as $P(A) = \frac{m}{n}$.

- **Conditional Probability** If $A$ and $B$ are two events associated with the same sample space of a random experiment, then the conditional probability of the event $A$ given that $B$ has occurred, i.e. $P(A/B)$ is given by
$$P(A/B) = \frac{P(A \cap B)}{P(B)}, \text{ where } P(B) \neq 0$$

- **Multiplication Theorem**
(i) Let $A$ and $B$ be two events associated with a random experiment, then
$$P(A \cap B) = \begin{cases} P(A) \cdot P(B/A), & \text{where } P(A) \neq 0 \\ P(B) \cdot P(A/B), & \text{where } P(B) \neq 0 \end{cases}$$
Here, $A \cap B$ denotes the simultaneous occurrence of the events $A$ and $B$.
(ii) Let $E$, $F$ and $G$ be three events of sample space $S$. Then, $P(E \cap F \cap G) = P(E) \cdot P\left(\frac{F}{E}\right) \cdot P\left(\frac{G}{E \cap F}\right)$

- **Theorem of Total Probability** Let $\{E_1, E_2, \ldots, E_n\}$ be a partition of the sample space $S$ and suppose that each of the events $E_1, E_2, \ldots, E_n$ has non-zero probability of occurrence. Let $A$ be any event associated with $S$, then
$$P(A) = P(E_1) \cdot P(A/E_1) + P(E_2) \cdot P(A/E_2) + \ldots + P(E_n) \cdot P(A/E_n) = \sum_{j=1}^{n} P(E_j) \cdot P(A/E_j)$$

- **Baye's Theorem** If $E_1, E_2, \ldots, E_n$ are $n$ non-empty events, which constitute a partition of sample space $S$, i.e. $E_1, E_2, \ldots, E_n$ are pairwise disjoint, $E_1 \cup E_2 \cup \ldots \cup E_n = S$ and $P(E_i) > 0, \forall i = 1, 2, \ldots, n$. Also, let $A$ be any event of non-zero probability, then
$$P(E_i/A) = \frac{P(E_i) \cdot P(A/E_i)}{\sum_{i=1}^{n} P(E_i) \cdot P(A/E_i)}, \text{ for } i = 1, 2, 3, \ldots, n$$
Here, events $E_1, E_2, \ldots, E_n$ are called **hypothesis**. The probability $P(E_i)$ is called the **priori probability** of the hypothesis $E_i$ and the conditional probability $P(E_i/A)$ is called a **posteriori probability** of the hypothesis $E_i$.

- **Random Variable** A random variable is a real valued function, whose domain is the sample space of a random experiment. Generally, it is denoted by capital letter $X$.

- **Probability Distribution of a Random Variable** If $X$ is a random variable and takes the values $x_1, x_2, x_3, \ldots, x_n$ with respective probabilities $p_1, p_2, p_3, \ldots, p_n$. Then, the probability distribution of $X$ is represented by

| X | $x_1$ | $x_2$ | $x_3$ | ... | $x_n$ |
|---|---|---|---|---|---|
| P(X) | $p_1$ | $p_2$ | $p_3$ | ... | $p_n$ |

where, $p_i > 0$ and $\sum_{i=1}^{n} p_i = 1; i = 1, 2, 3, \ldots, n$

- **Mean** of $X$ denoted by $\mu$ is the number $\sum_{i=1}^{n} x_i p_i$, it is also called the **expectation** of $X$, denoted by $E(X)$.

{PAGE_39}

## CHAPTER PRACTICE

### OBJECTIVE TYPE QUESTIONS

1. If $A$ and $B$ are events such that $P\left(\frac{A}{B}\right) = P\left(\frac{B}{A}\right)$, then
(a) $A \subset B$ but $A \neq B$
(b) $A = B$
(c) $A \cap B = \phi$
(d) $P(A) = P(B)$

2. If $A$ and $B$ are two events such that $P(B) = \frac{3}{5}$, $P(A/B) = \frac{1}{2}$ and $P(A \cup B) = \frac{4}{5}$, then $P(A)$ equals to [NCERT Exemplar]
(a) $\frac{3}{10}$
(b) $\frac{1}{5}$
(c) $\frac{1}{2}$
(d) $\frac{3}{5}$

3. If $A$ and $B$ are two events such that $A \subset B$ and $P(B) \neq 0$, then which of the following is correct? [NCERT]
(a) $P\left(\frac{B}{A}\right) = \frac{P(A)}{P(B)}$
(b) $P\left(\frac{A}{B}\right) < P(A)$
(c) $P\left(\frac{A}{B}\right) \geq P(A)$
(d) None of these

4. A flashlight has 8 batteries out of which 3 are dead. If two batteries are selected without replacement and tested, then probability that both are dead is [NCERT Exemplar]
(a) $\frac{33}{56}$
(b) $\frac{9}{64}$
(c) $\frac{1}{14}$
(d) $\frac{3}{28}$

5. The probability of obtaining an even prime number on each die when a pair of dice is rolled is [NCERT]
(a) zero
(b) $\frac{1}{3}$
(c) $\frac{1}{12}$
(d) $\frac{1}{36}$

6. If two events are independent, then [NCERT Exemplar]
(a) they must be mutually exclusive
(b) the sum of their probabilities must be equal to 1
(c) Both (a) and (b) are correct
(d) None of the above is correct

### VERY SHORT ANSWER Type Questions

7. If a die is thrown and a card is selected at random from a deck of 52 playing cards, then the probability of getting an even number on the die and a spade card is [CBSE Sample Paper]
(a) $\frac{1}{2}$
(b) $\frac{1}{4}$
(c) $\frac{1}{8}$
(d) $\frac{3}{4}$

8. A card is drawn from a well-shuffled deck of 52 cards. Find the probability of getting a king card.

9. Two dice are thrown simultaneously. Find the probability of getting a double.

10. Let $E$ and $F$ be the events with $P(E) = \frac{3}{5}$, $P(F) = \frac{3}{10}$ and $P(E \cap F) = \frac{1}{5}$. Find whether the events are independent or not.

11. Two cards are drawn at random from a pack of 52 cards one-by-one without replacement. What is the probability of getting first card red and second card jack? [CBSE Sample Paper 2021 (Term II)]

### SHORT ANSWER Type I Questions

12. In class XII of a school, 40% of students study Mathematics, 30% of students study Biology and 10% of class study both Mathematics and Biology. If a student is selected at random from the class, then find the probability that he will studying Mathematics or Biology.

13. A die has two faces each with number 1, three faces each with number 2 and one face with number 3. If die is rolled once, then determine probability of not getting 3.

14. If $P(A) = \frac{7}{13}$, $P(B) = \frac{9}{13}$ and $P(A \cap B) = \frac{4}{13}$, then find $P\left(\frac{A'}{B}\right)$. [NCERT Exemplar]

{PAGE_40}

15. If $P(A) = 0.4$, $P(B) = 0.8$ and $P\left(\frac{B}{A}\right) = 0.6$, then find $P(A \cup B)$. [NCERT Exemplar]

16. A coin is tossed 4 times. Find the mean of the probability distribution of the number of tails.

17. A bag contains 1 red and 3 white balls. Find the probability distribution of the number of red balls, if 2 balls are drawn at random from the bag one-by-one without replacement. [CBSE Sample Paper 2021 (Term II)]

### SHORT ANSWER Type II Questions

18. If $A$ and $B$ are two events such that $P(A) = \frac{1}{2}$, $P(B) = \frac{1}{3}$ and $P\left(\frac{A}{B}\right) = \frac{1}{4}$, then find $P(A' \cap B')$. [NCERT Exemplar]

19. If $A$ and $B$ are two events such that $P(A) = \frac{3}{5}$, $P(B) = \frac{3}{10}$ and $P(A \cup B) = \frac{3}{4}$, then find $P\left(\frac{B}{A}\right) \cdot P\left(\frac{A'}{B'}\right)$. [NCERT Exemplar]

20. If a mother, father and son line up at random for a family picture as $E$ (son on one end) and $F$ (father is on middle), then find $P(E/F)$. [NCERT]

21. 12 cards, numbered 1 to 12 are placed in a box, mixed up thoroughly and then a card is drawn at random from the box. If it is known that the number on the drawn card is more than 3, then find the probability that it is an even number.

22. In a college, 30% students fail in Physics, 25% fail in Mathematics and 10% fail in both. One student is chosen at random. Find the probability that she fails in Physics, if she failed in Mathematics. [NCERT Exemplar]

23. A bag contains 5 red, 7 green and 4 white balls. 3 balls are drawn one after another without replacement. Find the probability that
(i) the balls are white, green and green, respectively.
(ii) out of 3 balls, one is white and 2 is green.

24. A bag contains 4 red and 5 black balls. Another bag contains 3 red and 6 black balls. One ball is drawn from bag I and two black balls are drawn from bag II. Find the probability that out of three, two are black and one is red.

25. A box contains 3 orange balls, 3 green balls and 2 blue balls. Three balls are drawn at random from the box without replacement. Find the probability of drawing 2 green balls and one blue ball. [NCERT Exemplar]

26. Two events $E$ and $F$ are independent. If $P(E) = 0.3$ and $P(E \cup F) = 0.5$, then find $P\left(\frac{E}{F}\right) - P\left(\frac{F}{E}\right)$. [NCERT Exemplar]

27. Given that the events $A$ and $B$ are such that $P(A) = \frac{1}{2}$, $P(A \cup B) = \frac{3}{5}$ and $P(B) = p$. Find $p$, if they are
(i) mutually exclusive.
(ii) independent.

28. In a group of students, there are 3 boys and 3 girls. 4 students are to be selected at random from the group. Find the probability that either 3 boys and 1 girl or 3 girls and 1 boy are selected.

29. $A$ and $B$ appear for an interview for two posts. The probability of $A$'s selection is $\frac{1}{3}$ and that of $B$'s selection is $\frac{2}{5}$. Find the probability that
(i) only one of them is selected.
(ii) none is selected.

30. Three persons $A$, $B$ and $C$ fire at a target in turn, starting with $A$. Their probability of hitting the target are 0.4, 0.3 and 0.2, respectively. Find the probability that exactly two of them hit the target. [NCERT Exemplar]

31. Three bags contains a number of red and white balls as follows. Bag I : 3 red balls, Bag II : 2 red balls and 1 white ball and Bag III : 3 white balls. The probability that bag $i$ will be chosen and a ball is selected from it is $\frac{i}{6}$, where $i = 1, 2, 3$. What is the probability that
(i) a red ball will be selected?
(ii) a white ball will be selected? [NCERT Exemplar]

32. A box contains 2 gold and 3 silver coins. Another box contains 3 gold and 3 silver coins. A box is chosen at random and coin is drawn from it. If the selected coin is a gold coin, then find the probability that it was drawn from second box.

{PAGE_41}

33. There are two bags, bag I and bag II. Bag I contains 2 white and 4 red balls and bag II contains 5 white and 3 red balls. One ball is drawn at random from one of the bags and is found to be red. Find the probability that it was drawn from bag II. [All India 2010]

34. Find the probability distribution of number of doublets in three tosses of a pair of dice. [All India 2011C; Delhi 2010C]

35. Two cards are drawn simultaneously (without replacement) from a well-shuffled deck of 52 cards. Find the mean of number of red cards. [All India 2012]

36. In a die game, a player pays a stake of ₹1 for each throw of a die. She receives ₹5, if the die shows a 3; ₹2, if the die shows a 1 or 6 and nothing otherwise. What is the player's expected profit per throw over a long series of throws? [NCERT Exemplar]

### LONG ANSWER Type Questions

37. Bag I contains 3 red and 4 black balls and bag II contains 5 red and 6 black balls. One ball is drawn at random from one of the bags and is found to be red. Find the probability that it was drawn from bag II. [Delhi 2011, 2010]

38. A man is known to speak truth 3 out of 4 times. He throws a die and reports that it is a six. Find the probability that it is actually a six. [Delhi 2011]

39. A factory has two machines $A$ and $B$. Past record shows that machine $A$ produced 60% of items of output and machine $B$ produced 40% of items. Further, 2% of items, produced by machine $A$ and 1% produced by machine $B$ were defective. All the items are put into a stockpile and then one item is chosen at random from this and this is found to be defective. What is the probability that it was produced by machine $B$? [Foreign 2011]

40. In a bulb factory, machines $A$, $B$ and $C$ manufacture 60%, 30% and 10% bulbs, respectively. 1%, 2% and 3% of the bulbs produced, respectively by $A$, $B$ and $C$ are found to be defective. A bulb is picked up at random from the total production and found to be defective. Find the probability that this bulb was produced by machine $A$.

41. If a machine is correctly setup, it produces 90% acceptable items. If it is incorrectly setup, it produces only 40% acceptable items. Past experience shows that 80% of the setups are correctly done. If after a certain setup, the machine produces 2 acceptable items, then find the probability that machine is correctly setup. [NCERT]

42. There are three coins. One is a two tailed coin (having tail on both faces) another is a biased coin that comes up heads 60% of the times and third is an unbiased coin. One of the three coins is chosen at random and tossed and it shows tail. What is the probability that it is a two tailed coin? [All India 2014]

43. Suppose 5% of men and 0.25% of women have grey hair. A grey haired person is selected at random. What is the probability of this person being male? (assume that there are equal number of males and females) [NCERT; Delhi 2011]

44. A crime is committed by one of two suspects $A$ and $B$ initially, there is equal evidence against both of them. In further investigation at the crime scene. It is found that the guilty party had a blood type found is 20% of the population. If the suspect $A$ does match this blood type, whereas the blood type of suspect $B$ is unknown, then find the probability that $A$ is the guilty party.

45. A letter is known to have come either from LONDON or CLIFTON. On the envelope just two consecutive letters ON are visible. What is the probability that the letter has come from (i) LONDON (ii) CLIFTON?

46. Suppose we have four boxes $A$, $B$, $C$, $D$ containing coloured marbles as given below:

| Boxes | Marble Colour Red | Marble Colour White | Marble Colour Black |
|---|---|---|---|
| A | 1 | 6 | 3 |
| B | 6 | 2 | 2 |
| C | 8 | 1 | 1 |
| D | 0 | 6 | 4 |

One of the boxes has been selected at random and a single marble drawn from it. If the marble is red, then what is the probability that it was drawn from
(i) box $A$?
(ii) box $B$?
(iii) box $C$? [NCERT]

{PAGE_42}

47. A class has 15 students whose ages are 14, 17, 15, 14, 21, 17, 19, 20, 16, 18, 20, 17, 16, 19 and 20 years. One student is selected in such a manner that each has the same chance of being of chosen and the age $X$ of the selected student is recorded. What is the probability distribution of the random variable $X$? Find mean of $X$. [NCERT]

### CASE BASED Questions

48. A coach is training 3 players. He observes that the player $A$ can hit a target 4 times in 5 shots, player $B$ can hit 3 times in 4 shots and the player $C$ can hit 2 times in 3 shots. [CBSE Question Bank]

*Answer the following questions using the above information.*

(i) Let $A$: the target is hit by $A$, $B$: the target is hit by $B$ and $C$: the target is hit by $C$. Then, the probability that $A$, $B$ and $C$ all will hit, is
(a) $\frac{4}{5}$
(b) $\frac{3}{5}$
(c) $\frac{2}{5}$
(d) $\frac{1}{5}$

(ii) Referring to (i), what is the probability that $B$, $C$ will hit and $A$ will lose?
(a) $\frac{1}{10}$
(b) $\frac{3}{10}$
(c) $\frac{7}{10}$
(d) $\frac{4}{10}$

(iii) With reference to the events mentioned in (i), what is the probability that any two of $A$, $B$ and $C$ will hit?
(a) $\frac{1}{30}$
(b) $\frac{11}{30}$
(c) $\frac{17}{30}$
(d) $\frac{13}{30}$

(iv) What is the probability that none of them will hit the target?
(a) $\frac{1}{60}$
(b) $\frac{1}{30}$
(c) $\frac{1}{15}$
(d) $\frac{2}{15}$

(v) What is the probability that atleast one of $A$, $B$ or $C$ will hit the target?
(a) $\frac{59}{60}$
(b) $\frac{2}{5}$
(c) $\frac{3}{5}$
(d) $\frac{1}{60}$

49. The reliability of a COVID PCR test is specified as follows. Of people having COVID, 90% of the test detects the disease but 10% goes undetected. Of people free of COVID, 99% of the test is judged COVID negative but 1% are diagnosed as showing COVID positive. From a large population of which only 0.1% have COVID, one person is selected at random, given the COVID PCR test and the pathologist reports him/her as COVID positive. [CBSE Question Bank]

*Answer the following questions using the above information.*

(i) What is the probability of the 'person to be tested as COVID positive' given that 'he is actually having COVID'?
(a) 0.001
(b) 0.1
(c) 0.8
(d) 0.9

(ii) What is the probability of the 'person to be tested as COVID positive' given that 'he is actually not having COVID'?
(a) 0.01
(b) 0.99

(iii) What is the probability that the 'person is actually not having COVID'?
(a) 0.998
(b) 0.999
(c) 0.001
(d) 0.111

(iv) What is the probability that the 'person is actually having COVID given that 'he is tested as COVID positive'?
(a) 0.83
(b) 0.0803
(c) 0.083
(d) 0.089

(v) What is the probability that the 'person selected will be diagnosed as COVID positive'?
(a) 0.1089
(b) 0.00089
(c) 0.0189
(d) 0.189

{PAGE_43}

50. In answering a question on a multiple choice test for class XII, a student either knows the answer or guesses. Let $\frac{3}{5}$ be the probability that he knows the answer and $\frac{2}{5}$ be the probability that he guesses. Assume that a student who guesses at the answer will be correct with probability $\frac{1}{3}$. Let $E_1$, $E_2$ and $E$ be the events that the student knows the answer, guesses the answer and answers correctly respectively. [CBSE Question Bank]

*Answer the following questions using the above information.*

(i) What is the value of $P(E_1)$?
(a) $\frac{2}{5}$
(b) $\frac{1}{3}$
(c) 1
(d) $\frac{3}{5}$

(ii) Value of $P(E|E_1)$ is
(a) $\frac{1}{3}$
(b) 1
(c) $\frac{2}{3}$
(d) 415

(iii) $\sum_{k=1}^{k=2} P\left(\frac{E}{E_k}\right) P(E_k)$ equals
(a) $\frac{11}{15}$
(b) $\frac{4}{15}$
(c) $\frac{1}{5}$
(d) 1

(iv) Value of $\sum_{k=1}^{k=2} P(E_k)$ is
(a) $\frac{1}{3}$
(b) $\frac{1}{5}$
(c) 1
(d) $\frac{3}{5}$

(v) What is the probability that the student knows the answer given that he answered it correctly?
(a) $\frac{2}{11}$
(b) $\frac{5}{3}$
(c) $\frac{9}{11}$
(d) $\frac{13}{3}$

### ANSWERS

1. (d)
2. (c)
3. (c)
4. (d)
5. (d)
6. (d)
7. (c)
8. $\frac{1}{13}$
9. $\frac{1}{6}$
10. Not (independent)
11. $\frac{1}{26}$
12. 0.6
13. $\frac{5}{6}$
14. $\frac{5}{9}$
15. 0.96
16. Mean = 2

17.

| X | 0 | 1 |
|---|---|---|
| P(X) | $\frac{1}{2}$ | $\frac{1}{2}$ |

18. $\frac{1}{4}$
19. $\frac{6}{25}$
20. 1
21. $\frac{5}{9}$
22. $\frac{2}{5}$
23. (i) 0.05 (ii) 0.15
24. $\frac{25}{54}$
25. $\frac{3}{28}$
26. $\frac{1}{70}$
27. (i) $p = \frac{1}{10}$ (ii) $p = \frac{1}{5}$
28. $\frac{2}{5}$
29. (i) $\frac{7}{15}$ (ii) $\frac{2}{5}$
30. 0.188
31. (i) $\frac{7}{18}$ (ii) $\frac{11}{18}$
32. $\frac{5}{9}$
33. $\frac{9}{25}$

34.

| X | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| P(X) | 125/216 | 75/216 | 15/216 | 1/216 |

35. Mean = 1
36. 0.50
37. $\frac{35}{68}$
38. $\frac{3}{8}$
39. $\frac{1}{4}$
40. $\frac{2}{5}$
41. 0.953
42. $\frac{10}{19}$
43. $\frac{20}{21}$
44. $\frac{5}{6}$
45. (i) $\frac{12}{17}$ (ii) $\frac{5}{17}$
46. (i) $\frac{1}{15}$ (ii) $\frac{2}{5}$ (iii) $\frac{8}{15}$

47.

| X | 14 | 15 | 16 | 17 | 18 | 19 | 20 | 21 |
|---|---|---|---|---|---|---|---|---|
| P(X) | 2/15 | 1/15 | 2/15 | 3/15 | 1/15 | 2/15 | 3/15 | 1/15 |

Mean = 17.53

48. (i) → (c), (ii) → (a), (iii) → (d), (iv) → (b), (v) → (a)
49. (i) → (d), (ii) → (a), (iii) → (b), (iv) → (c), (v) → (b)
50. (i) → (d), (ii) → (b), (iii) → (a), (iv) → (c), (v) → (c)
