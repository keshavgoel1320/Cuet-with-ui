{PAGE_1}

# DIFFERENTIAL EQUATIONS

We know how to find derivative of a given function $f$ with respect to an independent variable. Also, we have discussed various methods of integration to find a function $f$ whose derivative is the function $g$, we may formulate this as follows. For a given function $g$, find a function $f$ such that $\dfrac{df}{dx} = g(x)$ or we can write it as $\dfrac{dy}{dx} = g(x)$, where $y = f(x)$. Such type of equation is known as differential equation.

In this chapter, we will study some basic concepts related to differential equation, general and particular solutions of a differential equation, formation of differential equations, some methods to solve differential equations and applications of differential equations.

## TOPIC 1 | Order, Degree and Solution of Differential Equation

### DIFFERENTIAL EQUATION

An equation involving independent variable (variables), dependent variable and derivative or derivatives of dependent variable with respect to independent variable (variables) is called a differential equation. e.g. $2x\dfrac{dy}{dx} - 3y = 5$ and $4\dfrac{d^2y}{dx^2} + \left(\dfrac{dy}{dx}\right)^3 = 0$ are differential equations, but $2x - 3y = 0$ is not a differential equation as derivative of dependent variable $(y)$ with respect to independent variable $(x)$ is not present.

### Ordinary Differential Equation

A differential equation involving derivative or derivatives of the dependent variable with respect to only one independent variable is called an ordinary differential equation. e.g. $2\dfrac{d^2y}{dx^2} + 5\left(\dfrac{dy}{dx}\right) = 0$ is an ordinary differential equation, because here dependent variable $y$ have derivatives with respect to only one independent variable, i.e. $x$.

{PAGE_2}

There are differential equations involving derivatives with respect to more than one independent variables, such equation is called partial differential equation. But here, we shall only deal with ordinary differential equation. The derivatives are denoted by the symbols $\dfrac{dy}{dx}, \dfrac{d^2y}{dx^2}, ..., \dfrac{d^ny}{dx^n}$ or $y', y'', ..., y^{(n)}$ or $y_1, y_2, ..., y_n$. If the derivative is of higher order say $n$, then it is convenient to use $y_n$ to represent $n$th order derivative.

### Order of a Differential Equation

The order of the highest order derivative of dependent variable with respect to independent variable involved in a differential equation, is called order of differential equation. e.g. (i) $\dfrac{dy}{dx} - \sin x = 0$ (ii) $\dfrac{d^3y}{dx^3} + x^2\left(\dfrac{d^2y}{dx^2}\right) = 0$.
Here, in e.g. (i), equation has the highest derivative of first order and in e.g. (ii), equation has the highest derivative of third order. So, orders of the differential equations in e.g. (i) and (ii) are 1 and 3, respectively.

### Degree of a Differential Equation

The highest power (positive integral index) of the highest order derivative involved in a differential equation, when it is written as a polynomial in derivatives, is called the degree of a differential equation. e.g.
$$\left(\dfrac{d^3y}{dx^3}\right)^2 + a\left(\dfrac{d^2y}{dx^2}\right) + 5\left(\dfrac{dy}{dx}\right) = 0$$
In this differential equation, highest order derivative is $\left(\dfrac{d^3y}{dx^3}\right)$, whose highest power is 2. So, degree of differential equation is 2.

Note
(i) The order and degree (if defined) of a differential equation are always positive integers.
(ii) If the given differential equation is not a polynomial equation in its derivatives, then its degree is not defined. e.g. $\dfrac{dy}{dx} + \sin\left(\dfrac{dy}{dx}\right) = 0$ is not a polynomial equation in derivatives, because by using expansion of $\sin x$, the differential equation becomes $\dfrac{dy}{dx} + \left[\dfrac{dy}{dx} - \dfrac{1}{3!}\left(\dfrac{dy}{dx}\right)^3 + \dfrac{1}{5!}\left(\dfrac{dy}{dx}\right)^5 - ...\right] = 0$, which is not a polynomial in derivatives, so its degree is not defined.
(iii) If the differential equation has radicals (like $\sqrt{\ }, \sqrt[3]{\ }$, etc.) and fractions, then to find degree, first make it free from radicals and fractions by simplifying it.

EXAMPLE |1| Find the order and degree (if defined) of each of the following differential equation.
(i) $\dfrac{dy}{dx} - \sec x = 0$ (ii) $y''' + y^2 + e^{y'} = 0$ (iii) $y = x\dfrac{dy}{dx} + \sqrt{1 + \left(\dfrac{dy}{dx}\right)^2}$

Sol. (i) Given differential equation is $\dfrac{dy}{dx} - \sec x = 0$. The highest order derivative occurring in the differential equation is $\dfrac{dy}{dx}$, so its order is 1. It is a polynomial in $\dfrac{dy}{dx}$ and highest power raised to $\dfrac{dy}{dx}$ is 1. So, its degree is 1.
(ii) Given differential equation is $y''' + y^2 + e^{y'} = 0$. The highest order derivative occurring in the differential equation is $y'''$, so its order is 3. The given differential equation is not a polynomial equation in derivatives of $y$, so its degree is not defined.
(iii) Given differential equation is $y = x\dfrac{dy}{dx} + \sqrt{1 + \left(\dfrac{dy}{dx}\right)^2}$. It has radical sign, so we first convert it into a differential equation having positive integer powers. We can rewrite it as $y - x\dfrac{dy}{dx} = \sqrt{1 + \left(\dfrac{dy}{dx}\right)^2}$
$$\Rightarrow \left(y - x\dfrac{dy}{dx}\right)^2 = 1 + \left(\dfrac{dy}{dx}\right)^2 \Rightarrow y^2 + x^2\left(\dfrac{dy}{dx}\right)^2 - 2xy\dfrac{dy}{dx} = 1 + \left(\dfrac{dy}{dx}\right)^2$$
which represents a quadratic polynomial in $\dfrac{dy}{dx}$. Since, highest order derivative is $\dfrac{dy}{dx}$, the order of the differential equation is 1 and degree of the differential equation is 2.

{PAGE_3}

EXAMPLE |2| Find the order and degree of differential equation $y = px + \sqrt{a^2p^2 + b^2}$, where $p = dy/dx$.

Sol. Given differential equation is $y = px + \sqrt{a^2p^2 + b^2}$ where, $p = \dfrac{dy}{dx}$.
$$\Rightarrow y - px = \sqrt{a^2p^2 + b^2} \Rightarrow (y - px)^2 = a^2p^2 + b^2 \Rightarrow y^2 + p^2x^2 - 2xyp = a^2p^2 + b^2$$
$$\Rightarrow (x^2 - a^2)p^2 - 2xyp + (y^2 - b^2) = 0 \Rightarrow (x^2 - a^2)\left(\dfrac{dy}{dx}\right)^2 - 2xy\left(\dfrac{dy}{dx}\right) + (y^2 - b^2) = 0$$
Clearly, order $= 1$ and degree $= 2$.

EXAMPLE |3| Write the sum of the order and degree of the differential equation $\dfrac{d}{dx}\left[\left(\dfrac{dy}{dx}\right)^3\right] = 0$. [All India 2015]

Sol. Given equation is $\dfrac{d}{dx}\left[\left(\dfrac{dy}{dx}\right)^3\right] = 0 \Rightarrow 3\left(\dfrac{dy}{dx}\right)^2 \cdot \dfrac{d^2y}{dx^2} = 0$.
Clearly, the highest order derivative occurring in the differential equation is $\dfrac{d^2y}{dx^2}$. So, its order is 2. Also, it is a polynomial equation in derivatives and highest power raised to $\dfrac{d^2y}{dx^2}$ is 1, so its degree is 1. Hence, the sum of the order and degree is $2 + 1 = 3$.

## SOLUTION OF A DIFFERENTIAL EQUATION

We know that the solutions of a polynomial equation are numbers (real or complex), which satisfies the given equation. Similarly, a function of independent variable will be a solution of differential equation, if this function satisfies the given differential equation. In other words, suppose a differential equation is given to us, in which $y$ is dependent variable and $x$ is independent variable. Then, the function $\phi(x)$ will be its solution, if it satisfy the given differential equation, i.e. when the function $\phi$ is substituted for the unknown $y$ (dependent variable) in the given differential equation, LHS becomes equal to RHS. The solution of a differential equation is of two types, which are given below.

### General Solution of a Differential Equation

If the solution of a differential equation of order $n$, contains $n$ arbitrary constants, then it is called a general solution. e.g. The general solution of $\dfrac{d^2y}{dx^2} + y = 0$ is $y = A\cos x + B\sin x$. But $y = A\cos x + \sin x$ and $y = \cos x + B\sin x$ is not the general solution of given differential equation, as it contains only one arbitrary constant.

### METHOD TO VERIFY THAT GIVEN FUNCTION IS A SOLUTION OF DIFFERENTIAL EQUATION

Suppose, a differential equation is given to us in which $y$ is dependent variable and $x$ is independent variable. Then, to verify whether the function $y = \phi(x)$ is a solution of given differential equation or not, we differentiate $y = \phi(x)$ with respect to $x$ as many times as the order of given differential equation. Then, put $y = \phi(x)$ and values of its derivatives into LHS of given differential equation and check that LHS = RHS or not. If LHS = RHS, then function $y = \phi(x)$ is a solution of given differential equation, otherwise not.
(i) If it is possible to obtain the given differential equation by using given function $y = \phi(x)$ and its derivatives, then the given function $y = \phi(x)$ is a solution of given differential equation.
(ii) Sometimes, a relation between dependent variable $(y)$ and independent variable $(x)$ is given to us, where $y$ is not directly expressed as a function of $x$ (e.g. $y - \cos y = x$) and we have to check whether the given relation is a solution of given differential equation or not. In such case, we differentiate the given relation as many times as the order of differential equation to gain the given differential equation. If we obtain the given differential equation, then the given relation is a solution, otherwise not.

EXAMPLE |4| Verify that the function $y = e^{-3x}$ is a solution of the differential equation $\dfrac{d^2y}{dx^2} + \dfrac{dy}{dx} - 6y = 0$.

Sol. Given differential equation is $\dfrac{d^2y}{dx^2} + \dfrac{dy}{dx} - 6y = 0$ ...(i) and given function is $y = e^{-3x}$ ...(ii). Here, order of the given differential equation is 2. So, we differentiate Eq. (ii) two times.

{PAGE_4}

On differentiating Eq. (ii) w.r.t. $x$ two times, we get $\dfrac{dy}{dx} = -3e^{-3x}$ and $\dfrac{d^2y}{dx^2} = 9e^{-3x}$.
On putting the values of $y, \dfrac{dy}{dx}$ and $\dfrac{d^2y}{dx^2}$ in LHS of Eq. (i), we get
$$\text{LHS} = 9e^{-3x} + (-3e^{-3x}) - 6e^{-3x} = 9e^{-3x} - 3e^{-3x} - 6e^{-3x} = 0 = \text{RHS}$$
Hence, the given function is a solution of given differential equation.

EXAMPLE |5| Verify that $y = A\cos x - B\sin x$ is a solution of the differential equation $\dfrac{d^2y}{dx^2} + y = 0$.

Sol. Given, $y = A\cos x - B\sin x$ ...(i). Here, order of the given differential equation is 2. So, we differentiate Eq. (i) two times.
$$\dfrac{dy}{dx} = -A\sin x - B\cos x \Rightarrow \dfrac{d^2y}{dx^2} = -A\cos x + B\sin x = -(A\cos x - B\sin x) = -y \quad \text{[from Eq. (i)]}$$
$\Rightarrow \dfrac{d^2y}{dx^2} + y = 0$, which is the given differential equation. Hence, $y = A\cos x - B\sin x$ is a solution of the given differential equation.

EXAMPLE |6| Verify that the function $x + y = \tan^{-1}y$ is a solution of the differential equation $y^2 y' + y^2 + 1 = 0$.

Sol. Given function is $x + y = \tan^{-1}y$ ...(i). Here, order of differential equation is 1. So, we differentiate Eq. (i) one time. On differentiating Eq. (i), w.r.t. $x$ one time, we get
$$1 + y' = \dfrac{1}{1 + y^2} \cdot y' \Rightarrow (1 + y')(1 + y^2) = y' \Rightarrow 1 + y' + y^2(1 + y') = y' \Rightarrow 1 + y^2 + y^2 y' = 0$$
which is the given differential equation. Hence, $x + y = \tan^{-1}y$ is a solution of the given differential equation.

### Particular Solution of a Differential Equation

The solution of a differential equation obtained by giving particular values to the arbitrary constants in the general solution, is called the particular solution. e.g. The general solution of $\dfrac{d^2y}{dx^2} + y = 0$ is $y = A\cos x + B\sin x$. If $A = B = 1$, then $y = \cos x + \sin x$ is a particular solution of the given differential equation.

### INITIAL VALUE PROBLEMS

An initial value problem is a differential equation together with specified value of the unknown function and its derivatives at a point of the domain of definition of independent variable. These specified values are called initial conditions and are given to specify a particular solution of the differential equation. Often, initial conditions are of the form $y(x_0) = y_0$ and/or $y'(x_0) = y_0'$ and so on.
e.g. (i) $\dfrac{dy}{dx} + 2y = 0, y(0) = 1$ and (ii) $\dfrac{d^2y}{dx^2} - 3\dfrac{dy}{dx} + 2y = 0, y(0) = 2, y'(0) = 3$ are initial value problems.
(i) If the differential equation in the initial value problem is of order 1, then initial value problem involves only specified value of the unknown function, i.e. $y(x_0) = y_0$.
(ii) A function is said to be a solution of initial value problem, if it satisfy the given differential equation and its initial conditions.

EXAMPLE |7| Show that $y = x^2 + 2x + 1$ is the solution of the initial value problem $\dfrac{d^3y}{dx^3} = 0, y(0) = 1, y'(0) = 2, y''(0) = 2$.

Sol. Given function is $y = x^2 + 2x + 1$ ...(i). Here, order of the given differential equation is 3. So, we differentiate Eq. (i) three times.

{PAGE_5}

On differentiating Eq. (i), w.r.t. $x$ three times, we get $\dfrac{dy}{dx} = 2x + 2$ ...(ii), $\dfrac{d^2y}{dx^2} = 2$ ...(iii), $\dfrac{d^3y}{dx^3} = 0$, which is the given differential equation. So, $y = x^2 + 2x + 1$ is the solution of the given differential equation.
Now, $y(0) = (0)^2 + 2(0) + 1 = 1$ [using Eq. (i)], $y'(0) = \left(\dfrac{dy}{dx}\right)_{x=0} = 2(0) + 2 = 2$ [using Eq. (ii)] and $\left(\dfrac{d^2y}{dx^2}\right)_{x=0} = 2$ [using Eq. (iii)].
Hence, $y = x^2 + 2x + 1$ is the solution of initial value problem.

## TOPIC PRACTICE 1

### OBJECTIVE TYPE QUESTIONS

1. The order and degree of the differential equation $\dfrac{d^2y}{dx^2} + \left(\dfrac{dy}{dx}\right)^{1/4} + x^{1/5} = 0$ respectively, are
(a) 2 and 4 (b) 2 and 2 (c) 2 and 3 (d) 3 and 3
2. The degree of the differential equation $\left(\dfrac{d^2y}{dx^2}\right)^2 + \left(\dfrac{dy}{dx}\right)^2 = x\sin\left(\dfrac{dy}{dx}\right)$ is
(a) 1 (b) 2 (c) 3 (d) not defined
3. The degree of the differential equation $\left[1 + \left(\dfrac{dy}{dx}\right)^2\right]^{3/2} = x$ is
(a) 1 (b) 0 (c) 3 (d) None of these
4. The sum of the order and degree of the following differential equation $\dfrac{d}{dx}\left[\left(\dfrac{dy}{dx}\right)^3\right] = 5$ is
(a) 2 (b) 3 (c) 4 (d) 5
5. The order and degree of the differential equation $\left(1 + 3\dfrac{dy}{dx}\right)^{2/3} = 4\dfrac{d^3y}{dx^3}$ is
(a) $\left(1, \dfrac{2}{3}\right)$ (b) $(3, 1)$ (c) $(3, 3)$ (d) $(1, 2)$

### VERY SHORT ANSWER Type Questions

Directions (Q. Nos. 6-11) Find the order and degree, of each of the following differential equations, if defined.
6. $4\left(\dfrac{d^2y}{dx^2}\right)^2 + \left(\dfrac{dy}{dx}\right)^2 + y^2 = e^{-x}$
7. $\left(\dfrac{dy}{dx}\right)^2 + 3x\dfrac{d^2y}{dx^2} = 0$ [NCERT]
8. $x\sqrt{1 - y^2}\,dx + y\sqrt{1 - x^2}\,dy = 0$
9. $y + \dfrac{dy}{dx} = \dfrac{1}{4}\int y\,dx$
10. $\left(\dfrac{d^2y}{dx^2}\right)^2 + \left(\dfrac{dy}{dx}\right)^2 + \sin\left(\dfrac{dy}{dx}\right) + 1 = 0$ [NCERT]
11. $\left(\dfrac{d^2y}{dx^2}\right) + \cos\left(\dfrac{dy}{dx}\right) = 0$ [NCERT]
12. Find the order and degree of the differential equation $\left[1 + \left(\dfrac{dy}{dx}\right)^2\right] = \dfrac{d^2y}{dx^2}$.
13. Write the sum of order and degree of the differential equation $1 + \left(\dfrac{dy}{dx}\right)^4 = 7\left(\dfrac{d^3y}{dx^3}\right)^3$. [Delhi 2015C]

### SHORT ANSWER Type I Questions

14. Find the order and degree of the differential equation $\dfrac{d^2y}{dx^2} + x\left(\dfrac{dy}{dx}\right) = 0$.
15. Find the order and degree (if defined) of the differential equation $\dfrac{d^2y}{dx^2} + x\left(\dfrac{dy}{dx}\right)^2 = 2x^2\log\left(\dfrac{d^2y}{dx^2}\right)$. [Delhi 2020]
16. If $\log\left(1 + \dfrac{d^2y}{dx^2}\right) = x$, then find the order and degree of the above differential equation.

{PAGE_6}

17. Verify that the function $y = \sqrt{a^2 - x^2}, x \in (-a, a)$ is a solution of the differential equation $x + y\dfrac{dy}{dx} = 0 \ (y \neq 0)$. [NCERT]
18. Verify that $y = e^{-x} + Ax + B$ is a solution of the differential equation $e^x\left(\dfrac{d^2y}{dx^2}\right) = 1$. [NCERT]
19. Verify that the function defined by $y = \sin x - \cos x, x \in R$ is a solution of the initial value problem $\dfrac{dy}{dx} = \sin x + \cos x, y(0) = -1$. [NCERT]

### SHORT ANSWER Type II Questions

20. Verify that the function $y - \cos y = x$ is a solution of the differential equation $(y\sin y + \cos y + x)y' = y$. [NCERT]
21. Verify that $y = x\sin x$ is a solution of differential equation $xy' = y + x\sqrt{x^2 - y^2}, (x \neq 0$ and $x > y$ or $x < -y)$. [NCERT]
22. Verify that the function $x^2 = 2y^2\log y$ is a solution of the differential equation $(x^2 + y^2)\dfrac{dy}{dx} - xy = 0$. [NCERT]
23. Show that the function $xy = \log y + C$ is a solution of the differential equation $y' = \dfrac{y^2}{1 - xy}, (xy \neq 1)$. [NCERT]
24. Show that $y = Ae^{mx} + Be^{nx}$ is a solution of the differential equation $\dfrac{d^2y}{dx^2} - (m + n)\dfrac{dy}{dx} + mny = 0$.
25. Verify that $y = e^{m\sin^{-1}x}$ is a solution of the differential equation $(1 - x^2)\dfrac{d^2y}{dx^2} - x\dfrac{dy}{dx} - m^2 y = 0$.

### HINTS & SOLUTIONS

1. (a) Given that $\dfrac{d^2y}{dx^2} + \left(\dfrac{dy}{dx}\right)^{1/4} = -x^{1/5}$. On squaring both sides (to remove the $1/4$ power, after isolating), we get a polynomial form with highest order derivative $\dfrac{d^2y}{dx^2}$ raised to power 4. $\therefore$ Order $= 2$, degree $= 4$.
2. (d) The degree of given differential equation is not defined, because when we expand $\sin\left(\dfrac{dy}{dx}\right)$, we get an infinite series in the increasing powers of $\dfrac{dy}{dx}$. Therefore its degree is not defined.
3. (c) We have, $\left[1 + \left(\dfrac{dy}{dx}\right)^2\right]^{3/2} = x$. On cubing and squaring to make it free from fractional powers, the highest power of $\dfrac{dy}{dx}$ is 3. Clearly, degree $= 3$.
4. (b) We have, $\dfrac{d}{dx}\left[\left(\dfrac{dy}{dx}\right)^3\right] = 5 \Rightarrow 3\left(\dfrac{dy}{dx}\right)^2\dfrac{d^2y}{dx^2} = 5$. $\therefore$ Order $= 2$, degree $= 1$. Hence, $2 + 1 = 3$.
5. (c) We have, $\left(1 + 3\dfrac{dy}{dx}\right)^{2/3} = 4\dfrac{d^3y}{dx^3}$. Cubing both sides, $\left(1 + 3\dfrac{dy}{dx}\right)^2 = \left(4\dfrac{d^3y}{dx^3}\right)^3$. $\therefore$ order $= 3$, degree $= 3$.
6. Given differential equation is $4\left(\dfrac{d^2y}{dx^2}\right)^2 + \left(\dfrac{dy}{dx}\right)^2 + y^2 = e^{-x}$. The highest order derivative is $\dfrac{d^2y}{dx^2}$, so its order is 2. It is a polynomial in derivatives and the highest power of $\dfrac{d^2y}{dx^2}$ is 2. So, its degree is 2. [Order $= 2$, degree $= 2$]
7. Solve as Question 6. [Ans. Order $= 2$, degree $= 1$]
8. We have, $x\sqrt{1 - y^2}\,dx + y\sqrt{1 - x^2}\,dy = 0 \Rightarrow \dfrac{x}{\sqrt{1 - x^2}}\,dx = -\dfrac{y}{\sqrt{1 - y^2}}\,dy$. It is a polynomial equation in $\dfrac{dy}{dx}$ and highest power of $\dfrac{dy}{dx}$ is 1. So, its degree is 1 and order is 1.

{PAGE_7}

9. Given differential equation is $y + \dfrac{dy}{dx} = \dfrac{1}{4}\int y\,dx$ ...(i). Let us first remove the integral sign by differentiating it w.r.t. $x$. On differentiating Eq. (i) w.r.t. $x$, we get $\dfrac{dy}{dx} + \dfrac{d^2y}{dx^2} = \dfrac{1}{4}y$. Since, the highest order derivative is $\dfrac{d^2y}{dx^2}$, so its order is 2. Also, it is a polynomial equation in derivatives where highest power of $\dfrac{d^2y}{dx^2}$ is 1. So, its degree is 1.
10. Given differential equation is $\left(\dfrac{d^2y}{dx^2}\right)^2 + \left(\dfrac{dy}{dx}\right)^2 + \sin\left(\dfrac{dy}{dx}\right) + 1 = 0$. Since, the highest order derivative is $\dfrac{d^2y}{dx^2}$, so its order is 2. Degree is not defined as it is not a polynomial in derivatives.
11. Solve as Question 10. [Ans. Order $= 2$, Degree $=$ not defined]
12. Given differential equation is $\left[1 + \left(\dfrac{dy}{dx}\right)^2\right]^{3/2} = \dfrac{d^2y}{dx^2}$. On squaring both sides, $\left[1 + \left(\dfrac{dy}{dx}\right)^2\right]^3 = \left(\dfrac{d^2y}{dx^2}\right)^2$. Here, highest order derivative is $\dfrac{d^2y}{dx^2}$, whose highest power is 2. So, order is 2 and degree is also 2.
13. Given differential equation is $1 + \left(\dfrac{dy}{dx}\right)^4 = 7\left(\dfrac{d^3y}{dx^3}\right)^3$. Here, highest order derivative is $\dfrac{d^3y}{dx^3}$, whose highest power is 3. So, order $= 3$ and degree $= 3$. Sum of order and degree $= 3 + 3 = 6$.
14. Given differential equation is $x + \sin\left(\dfrac{dy}{dx}\right) = 0$. Since, the highest order derivative is $\dfrac{dy}{dx}$, so its order is 1. Now, consider $x + \sin\left(\dfrac{dy}{dx}\right) = 0 \Rightarrow \sin\left(\dfrac{dy}{dx}\right) = -x \Rightarrow \dfrac{dy}{dx} = \sin^{-1}(-x)$, which is a polynomial in $\dfrac{dy}{dx}$. Also, highest power of $\dfrac{dy}{dx}$ is 1. So, its degree is 1.
15. Since, highest order derivative occurring in the differential equation is $\dfrac{d^2y}{dx^2}$, therefore order is 2 and as the differential equation is not a polynomial in derivatives, therefore its degree is not defined.
16. Given differential equation is $\log\left(1 + \dfrac{d^2y}{dx^2}\right) = x$, which can be rewritten as $1 + \dfrac{d^2y}{dx^2} = e^x \Rightarrow \dfrac{d^2y}{dx^2} = e^x - 1$. Clearly, the order is 2 and its degree is 1.
17. Hint $\dfrac{dy}{dx} = \dfrac{-x}{\sqrt{a^2 - x^2}} = \dfrac{-x}{y} \Rightarrow x + y\dfrac{dy}{dx} = 0$.
18. Hint $\dfrac{dy}{dx} = e^{-x}(-1) + A, \dfrac{d^2y}{dx^2} = e^{-x}$.
19. Solve as Example 7.
20. Given differential equation is $(y\sin y + \cos y + x)\dfrac{dy}{dx} = y$ ...(i) and given function is $y - \cos y = x$ ...(ii). Since, the order of differential equation is 1, we differentiate Eq. (ii) w.r.t. $x$ once.
$$\dfrac{dy}{dx} + \sin y \cdot \dfrac{dy}{dx} = 1 \Rightarrow \dfrac{dy}{dx}(1 + \sin y) = 1 \Rightarrow \dfrac{dy}{dx} = \dfrac{1}{1 + \sin y}$$
Now, LHS $= (y\sin y + \cos y + x)y' = \dfrac{y\sin y + \cos y + x}{1 + \sin y} = \dfrac{y\sin y + y}{1 + \sin y} = \dfrac{y(1 + \sin y)}{1 + \sin y} = y = $ RHS [using $\cos y + x = y$ from Eq. (ii)]. Hence, the given function is a solution of the differential equation.
21. Hint $y = x\sin x \Rightarrow \dfrac{dy}{dx} = \sin x + x\cos x$. LHS $= xy' = x\sin x + x^2\cos x = y + x\sqrt{x^2 - x^2\sin^2 x} = y + x\sqrt{x^2 - y^2} = $ RHS.

{PAGE_8}

22. Hint $\dfrac{dy}{dx} = \dfrac{x}{y(1 + 2\log y)}$. Now, substitute the value of $x^2$ from the given equation and $\dfrac{dy}{dx}$ in LHS.
23. Given, $xy = \log y + C$. On differentiating both sides w.r.t. $x$, we get $xy' + y = \dfrac{1}{y}y'$
$$\Rightarrow y(xy' + y) = y' \Rightarrow xyy' + y^2 = y' \Rightarrow y^2 = y'(1 - xy) \Rightarrow y' = \dfrac{y^2}{1 - xy}$$
Hence proved.
24. Given, $y = Ae^{mx} + Be^{nx}$ ...(i). On differentiating, $\dfrac{dy}{dx} = Am e^{mx} + Bn e^{nx}$ ...(ii) and $\dfrac{d^2y}{dx^2} = Am^2 e^{mx} + Bn^2 e^{nx}$.
Now, LHS $= \dfrac{d^2y}{dx^2} - (m + n)\dfrac{dy}{dx} + mny = (Am^2 e^{mx} + Bn^2 e^{nx}) - (m + n)(Am e^{mx} + Bn e^{nx}) + mn(Ae^{mx} + Be^{nx})$
$$= Am^2 e^{mx} + Bn^2 e^{nx} - Am^2 e^{mx} - Bmn e^{nx} - Amn e^{mx} - Bn^2 e^{nx} + Amn e^{mx} + Bmn e^{nx} = 0 = \text{RHS}$$
Hence, $y = Ae^{mx} + Be^{nx}$ is a solution of given equation. Hence proved.
25. Hint $\dfrac{dy}{dx} = \dfrac{my}{\sqrt{1 - x^2}} \Rightarrow (1 - x^2)\left(\dfrac{dy}{dx}\right)^2 = m^2 y^2$. On differentiating again and dividing both sides by $2\dfrac{dy}{dx}$, we get the required result $(1 - x^2)\dfrac{d^2y}{dx^2} - x\dfrac{dy}{dx} - m^2 y = 0$.

## TOPIC 2 | Methods of Solving First Order and First Degree Differential Equations

### DIFFERENTIAL EQUATION WITH VARIABLES SEPARABLE

A first order and first degree differential equation $\dfrac{dy}{dx} = F(x, y)$ is in the form of variable separable, if the function $F$ can be expressed as the product of the functions of $x$ and the functions of $y$. Suppose a first order and first degree differential equation is given to us, i.e. $\dfrac{dy}{dx} = F(x, y)$ ...(i). Now, express it as $\dfrac{dy}{dx} = h(y) \cdot g(x)$ ...(ii). If $h(y) \neq 0$, then separate the variables, i.e. write Eq. (ii) as $\dfrac{1}{h(y)}dy = g(x)dx$.
On integrating both sides, we get $\int \dfrac{1}{h(y)}dy = \int g(x)dx$ or $H(y) = G(x) + C$, which is the required solution of given differential equation, where $H(y), G(x)$ are the anti-derivatives of $\dfrac{1}{h(y)}, g(x)$ respectively and $C$ is the arbitrary constant.

EXAMPLE |1| Solve the differential equation $\dfrac{dy}{dx} = (1 + x^2)(1 + y^2)$. [NCERT]

Sol. Given differential equation is $\dfrac{dy}{dx} = (1 + x^2)(1 + y^2)$. On separating the variables, we get $\left(\dfrac{1}{1 + y^2}\right)dy = (1 + x^2)dx$.

{PAGE_9}

On integrating both sides, we get $\int \dfrac{1}{1 + y^2}dy = \int (1 + x^2)dx \Rightarrow \tan^{-1}y = x + \dfrac{x^3}{3} + C$, where $C$ is a constant of integration.

Note Here, there is no need to introduce arbitrary constants of integration on both sides, because both constants may be combined together and give just one arbitrary constant.

EXAMPLE |2| Find the general solution of the differential equation $(x + 2)\dfrac{dy}{dx} = x^2 + 5x - 3, x \neq 0$.

Sol. Given differential equation is $(x + 2)\dfrac{dy}{dx} = x^2 + 5x - 3 \Rightarrow dy = \dfrac{x^2 + 5x - 3}{(x + 2)}dx$ [separating the variables].
On integrating both sides, $\int dy = \int \dfrac{x^2 + 5x - 3}{(x + 2)}dx \Rightarrow y = \int \left[(x + 3) - \dfrac{9}{(x + 2)}\right]dx \Rightarrow y = \dfrac{x^2}{2} + 3x - 9\log|x + 2| + C$, which is the required general solution.

EXAMPLE |3| Solve the differential equation $\dfrac{dy}{dx} = e^{x+y} + x^2 e^y$.

Sol. Given differential equation is $\dfrac{dy}{dx} = e^{x+y} + x^2 e^y = e^x e^y + x^2 e^y \Rightarrow e^{-y}dy = (e^x + x^2)dx$ [separating the variables].
On integrating both sides, $\int e^{-y}dy = \int (e^x + x^2)dx \Rightarrow -e^{-y} = e^x + \dfrac{x^3}{3} + C$, which is the required solution.

EXAMPLE |4| Find the particular solution of differential equation $\dfrac{dy}{dx} = -4xy^2$, given that $y = 1$, when $x = 0$.

Sol. Given differential equation is $\dfrac{dy}{dx} = -4xy^2$ ...(i) $\Rightarrow \dfrac{dy}{y^2} = -4x\,dx$ [separating the variables].
On integrating both sides, $\int \dfrac{dy}{y^2} = -\int 4x\,dx \Rightarrow -\dfrac{1}{y} = -2x^2 + C \Rightarrow y = \dfrac{1}{2x^2 - C}$ ...(ii), which is a general solution. Also, given $y = 1$, when $x = 0$. On putting $x = 0$ and $y = 1$ in Eq. (ii), $1 = \dfrac{1}{2(0)^2 - C} \Rightarrow C = -1$. On putting the value of $C$, $y = \dfrac{1}{2x^2 + 1}$, which is a particular solution of given differential equation.

## HOMOGENEOUS DIFFERENTIAL EQUATIONS

A function $F(x, y)$ is said to be a homogeneous function of degree $n$, if $F(x, y) = x^n g\left(\dfrac{y}{x}\right)$ or $y^n h\left(\dfrac{x}{y}\right)$. e.g. $F(x, y) = \dfrac{x^2 + y^2}{x - y}$ is a homogeneous function of degree 1, as $F(x, y) = x^1\left[\dfrac{1 + \left(\dfrac{y}{x}\right)^2}{1 - \dfrac{y}{x}}\right]$.

A differential equation of the form $\dfrac{dy}{dx} = F(x, y)$ is called a homogeneous differential equation, if $F(x, y)$ is a homogeneous function of degree zero. Thus, if $F(x, y) = g\left(\dfrac{y}{x}\right)$ or $h\left(\dfrac{x}{y}\right)$, then the differential equation is homogeneous. e.g. $\dfrac{dy}{dx} = \dfrac{x + 2y}{x - y}$ is a homogeneous differential equation.

{PAGE_10}

## METHOD TO CHECK WHETHER GIVEN DIFFERENTIAL EQUATION IS HOMOGENEOUS OR NOT

Suppose, a differential equation is given to us, then to check whether it is homogeneous or not, we use the following steps.
I. First, write the given differential equation as $\dfrac{dy}{dx} = F(x, y)$ or $\dfrac{dx}{dy} = F(x, y)$.
II. Replace $y$ by $\lambda y$ and $x$ by $\lambda x$ in $F(x, y)$.
III. If it is possible to write $F(\lambda x, \lambda y) = \lambda^n F(x, y)$, then the given differential equation is homogeneous, otherwise it is not homogeneous.

EXAMPLE |5| Show that the differential equation $x\cos\left(\dfrac{y}{x}\right)\dfrac{dy}{dx} = y\cos\left(\dfrac{y}{x}\right) + x$ is homogeneous.

Sol. Given differential equation is $x\cos\left(\dfrac{y}{x}\right)\dfrac{dy}{dx} = y\cos\left(\dfrac{y}{x}\right) + x \Rightarrow \dfrac{dy}{dx} = \dfrac{y\cos(y/x) + x}{x\cos(y/x)}$.
Let $F(x, y) = \dfrac{y\cos(y/x) + x}{x\cos(y/x)}$ ...(i). On replacing $y$ by $\lambda y$ and $x$ by $\lambda x$ in Eq. (i),
$$F(\lambda x, \lambda y) = \dfrac{\lambda y\cos\left(\dfrac{\lambda y}{\lambda x}\right) + \lambda x}{\lambda x\cos\left(\dfrac{\lambda y}{\lambda x}\right)} = \dfrac{\lambda[y\cos(y/x) + x]}{\lambda x\cos(y/x)} = \lambda^0 F(x, y)$$
Since, power of $\lambda$ is 0, so $F(x, y)$ is a homogeneous function of degree 0. Hence, given differential equation is a homogeneous differential equation.

Note In short, to check whether the given differential equation is homogeneous or not, we check the degree of each term of numerator and denominator of $F(x, y)$. If degree is same, then differential equation is homogeneous, otherwise not.

## Solution of Homogeneous Differential Equation

Suppose given differential equation is of the form $f(x, y)dy = g(x, y)dx$, then to find its solution, we use the following steps.
I. Write the given differential equation in the form $\dfrac{dy}{dx} = F(x, y)$, where $F(x, y) = \dfrac{g(x, y)}{f(x, y)}$ ...(i) or $\dfrac{dx}{dy} = F(x, y)$, where $F(x, y) = \dfrac{f(x, y)}{g(x, y)}$, and check whether it is homogeneous or not. If Eq. (i) is homogeneous, then go to next step.
II. **Case I** If $F(x, y) = h\left(\dfrac{y}{x}\right)$, then put $y = vx$ and $\dfrac{dy}{dx} = v + x\dfrac{dv}{dx}$ in Eq. (i). **Case II** If $F(x, y) = h\left(\dfrac{x}{y}\right)$, then put $x = vy$ and $\dfrac{dx}{dy} = v + y\dfrac{dv}{dy}$ in Eq. (i).
III. Write the equation obtained in step II in variable separable form and then integrate.
IV. If case I occurred, then replace $v$ by $\dfrac{y}{x}$, otherwise for case II, replace $v$ by $\dfrac{x}{y}$ in the equation obtained in step III, to get the required solution.

EXAMPLE |6| Show that the given differential equation $(x - y)dy = (x + y)dx$ is homogeneous and solve it. [NCERT]

Sol. Given differential equation is $(x - y)dy = (x + y)dx$ or $\dfrac{dy}{dx} = \dfrac{x + y}{x - y}$ ...(i). Let $F(x, y) = \dfrac{x + y}{x - y}$ ...(ii). On replacing $x$ by $\lambda x$ and $y$ by $\lambda y$ in Eq. (ii), $F(\lambda x, \lambda y) = \dfrac{\lambda(x + y)}{\lambda(x - y)} = \lambda^0 F(x, y)$. Thus, $F(x, y)$ is a homogeneous function of degree zero. So, put $y = vx$. On differentiating w.r.t. $x$, $\dfrac{dy}{dx} = v + x\dfrac{dv}{dx}$. On putting the values of $y$ and $\dfrac{dy}{dx}$ in Eq. (i), $v + x\dfrac{dv}{dx} = \dfrac{x + vx}{x - vx} \Rightarrow v + x\dfrac{dv}{dx} = \dfrac{1 + v}{1 - v}$.

{PAGE_11}

$\Rightarrow x\dfrac{dv}{dx} = \dfrac{1 + v}{1 - v} - v = \dfrac{1 + v^2}{1 - v}$. On separating the variables, $\dfrac{1 - v}{1 + v^2}dv = \dfrac{1}{x}dx$. On integrating both sides,
$$\int \frac{1}{1 + v^2}dv - \frac{1}{2}\int \frac{2v}{1 + v^2}dv = \int \frac{1}{x}dx \Rightarrow \tan^{-1}v - \frac{1}{2}\log|1 + v^2| = \log|x| + C$$
On putting $v = \dfrac{y}{x}$ and simplifying, $2\tan^{-1}\left(\dfrac{y}{x}\right) - \log(x^2 + y^2) = 2C$, which is the required solution.

EXAMPLE |7| Show that the differential equation $(x^2 - y^2)dx + 2xy\,dy = 0$ is homogeneous and solve it. [NCERT]

Sol. Given differential equation is $(x^2 - y^2)dx + 2xy\,dy = 0 \Rightarrow \dfrac{dy}{dx} = \dfrac{y^2 - x^2}{2xy}$ ...(i). Let $F(x, y) = \dfrac{y^2 - x^2}{2xy}$ ...(ii). On replacing $x$ by $\lambda x$ and $y$ by $\lambda y$, $F(\lambda x, \lambda y) = \dfrac{\lambda^2(y^2 + x^2)}{\lambda^2 \cdot 2xy} = \lambda^0 F(x, y)$. Thus, $F(x, y)$ is a homogeneous function of degree zero. On putting $y = vx$ and $\dfrac{dy}{dx} = v + x\dfrac{dv}{dx}$ in Eq. (i),
$$v + x\frac{dv}{dx} = \frac{v^2x^2 - x^2}{2vx^2} = \frac{v^2 - 1}{2v} \Rightarrow x\frac{dv}{dx} = \frac{v^2 - 1}{2v} - v = \frac{-(v^2 + 1)}{2v} \quad ...(iii)$$
From Eq. (iii), $\dfrac{2v}{1 + v^2}dv = -\dfrac{1}{x}dx$. On integrating both sides, $\int \dfrac{2v}{1 + v^2}dv = -\int \dfrac{1}{x}dx \Rightarrow \log|1 + v^2| = -\log|x| + \log|C| \Rightarrow x(1 + v^2) = C$. On putting $v = \dfrac{y}{x}$, $x\left(1 + \dfrac{y^2}{x^2}\right) = C \Rightarrow x^2 + y^2 = Cx$, which is the required solution.

EXAMPLE |8| Find the general solution of $y^2 dx + (x^2 - xy + y^2)dy = 0$. [NCERT Exemplar]

Sol. Given differential equation is $y^2 dx + (x^2 - xy + y^2)dy = 0 \Rightarrow y^2\dfrac{dx}{dy} = -(x^2 - xy + y^2) \Rightarrow \dfrac{dx}{dy} = -\left(\dfrac{x^2}{y^2} - \dfrac{x}{y} + 1\right)$ ...(i), which is a homogeneous differential equation as $\dfrac{dx}{dy} = F\left(\dfrac{x}{y}\right)$. $\therefore$ Put $\dfrac{x}{y} = v$ or $x = vy \Rightarrow \dfrac{dx}{dy} = v + y\dfrac{dv}{dy}$. On substituting these values in Eq. (i), $v + y\dfrac{dv}{dy} = -(v^2 - v + 1)$.

{PAGE_12}

$\Rightarrow y\dfrac{dv}{dy} = -(v^2 - v + 1) - v = -(v^2 + 1) \Rightarrow \dfrac{dv}{v^2 + 1} = -\dfrac{dy}{y}$. On integrating both sides,
$$\int \frac{1}{v^2 + 1}dv = -\int \frac{1}{y}dy \Rightarrow \tan^{-1}(v) = -\log|y| + C \Rightarrow \tan^{-1}\left(\frac{x}{y}\right) + \log|y| = C \quad \left[\text{put } v = \frac{x}{y}\right]$$
which is the required general solution.

## TOPIC PRACTICE 2

### OBJECTIVE TYPE QUESTIONS

1. The general solution of $e^x\cos y\,dx - e^x\sin y\,dy = 0$ is
(a) $e^x\cos y = k$ (b) $e^x\sin y = k$ (c) $e^x = k\cos y$ (d) $e^x = k\sin y$
2. The general solution of $\dfrac{dy}{dx} = 2x e^{x^2 - y}$ is
(a) $e^{x^2 - y} = C$ (b) $e^{-y} + e^{x^2} = C$ (c) $e^y = e^{x^2} + C$ (d) $e^{x^2 + y} = C$
3. The number of solutions of $\dfrac{dy}{dx} = \dfrac{y + 1}{x - 1}$, when $y(1) = 2$ is
(a) none (b) one (c) two (d) infinite
4. Which of the following is not a homogeneous function of $x$ and $y$?
(a) $x^2 + 2xy$ (b) $2x - y$ (c) $\cos^2\left(\dfrac{y}{x}\right) + \dfrac{y}{x}$ (d) $\sin x - \cos y$
5. The curve for which the slope of the tangent at any point is equal to the ratio of the abscissa to the ordinate of the point is
(a) an ellipse (b) parabola (c) circle (d) rectangular hyperbola

### VERY SHORT ANSWER Type Questions

Directions (Q. Nos. 6-9) Solve the following differential equations.
6. $\dfrac{dy}{dx} + \dfrac{x}{x^2 + 1} = 0$
7. $\dfrac{dy}{dx} = x^2 e^{3 - 2y}$ [All India 2015C]
8. $\dfrac{dy}{dx} = \sqrt{4 - y^2}, (-2 < y < 2)$ [NCERT]
9. $\dfrac{dy}{dx} - \dfrac{\sqrt{1 - y^2}}{\sqrt{1 - x^2}} = 0$ [NCERT]

### SHORT ANSWER Type I Questions

Directions (Q. Nos. 10-23) Find the general solution of the following differential equations.
10. $(x + 1)\dfrac{dy}{dx} = 2xy$
11. $\dfrac{dy}{dx} = \dfrac{1 - \cos x}{1 + \cos x}$ [NCERT]
12. $\dfrac{dy}{dx} = \sin^{-1}x$ [NCERT]
13. $\dfrac{dy}{dx} = \dfrac{xy + y}{xy + x}$
14. $2y\dfrac{dy}{dx} = (x + 2)(y + 2)$ [All India 2017C]
15. $\dfrac{dy}{dx} = 1 + x + y + xy$
16. $x\sqrt{1 - y^2}\,dx + y\sqrt{1 - x^2}\,dy = 0$
17. $y\log y\,dx - x\,dy = 0$ [NCERT]
18. $\sin^2 x\dfrac{dy}{dx} = \sin y$
19. $(1 + y^2)\tan^{-1}x\,dx + 2y(1 + x^2)\,dy = 0$ [NCERT Exemplar]
20. $\sec^2 x\tan y\,dx + \sec^2 y\tan x\,dy = 0$
21. $\cos x(1 + \cos y)\,dx - \sin y(1 + \sin x)\,dy = 0$
22. $\sin\left(\dfrac{dy}{dx}\right) = a$

{PAGE_13}

23. $\log\left(\dfrac{dy}{dx}\right) = 3x + 4y$ [All India 2017C]

### SHORT ANSWER Type II Questions

24. Find the particular solution of the differential equation $e^x\tan y\,dx + (2 - e^x)\sec^2 y\,dy = 0$, given that $y = \dfrac{\pi}{4}$ when $x = 0$. [CBSE 2018]
25. Given that $\dfrac{dy}{dx} = e^{-2y}$ and $y = 0$, when $x = 5$. Find the value of $x$, when $y = 3$. [NCERT Exemplar]
26. Solve $(x - 1)\dfrac{dy}{dx} = 2x^3 y$.
27. Find the particular solution of the differential equation $e^x\tan y\,dx + (1 - e^x)\sec^2 y\,dy = 0$, given that $y = \dfrac{\pi}{4}$, when $x = 0$. [Delhi 2011]
28. Find the particular solution of the differential equation $e^x\sqrt{1 - y^2}\,dx + \dfrac{y}{x}\,dy = 0$, given that $y = 1$, when $x = 0$. [Delhi 2014]
29. Solve the initial value problem $e^{dy/dx} = x + 1, y(0) = 5$.
30. Find the particular solution of the differential equation $\dfrac{dy}{dx} = 1 + x + y + xy$, given that $y = 0$, when $x = 1$. [All India 2014]
31. Solve the differential equation $\dfrac{dy}{dx} = 1 + x^2 + y^2 + x^2y^2$, given that $y = 1$, when $x = 0$. [Delhi 2014]
32. Find the particular solution of the differential equation $x(1 + y^2)\,dx - y(1 + x^2)\,dy = 0$, given that $y = 1$, when $x = 0$.
33. Find the particular solution of the differential equation $(1 + y^2)(1 + \log x)\,dx + 2xy\,dy = 0$, given that $y = 0$ when $x = 1$. [Delhi 2016]
34. Find a particular solution of the differential equation $(x - y)(dx + dy) = dx - dy$, given that $y = -1$, when $x = 0$. [NCERT]
35. If $y(x)$ is a solution of $\left(\dfrac{2 + \sin x}{1 + y}\right)\dfrac{dy}{dx} = -\cos x$ and $y(0) = 1$, then find the value of $y\left(\dfrac{\pi}{2}\right)$. [NCERT Exemplar; Delhi 2014]
36. Find the equation of the curve passing through the point $\left(0, \dfrac{\pi}{4}\right)$, whose differential equation is $\sin x\cos y\,dx + \cos x\sin y\,dy = 0$. [NCERT]
37. Find the equation of the curve passing through the point $(0, -2)$, given that at any point $(x, y)$ on the curve, the product of the slope of its tangent and $y$-coordinate of the point is equal to the $x$-coordinate of the point. [NCERT]
38. At any point $(x, y)$ of a curve, the slope of the tangent is twice the slope of the line segment joining the point of contact to the point $(-4, -3)$. Find the equation of the curve given that it passes through $(-2, 1)$. [NCERT]
39. Find the equation of a curve whose tangent at any point on it, different from origin, has slope $y + \dfrac{y}{x}$. [NCERT Exemplar]
40. Find the equation of a curve passing through the point $(1, 1)$, if the tangent drawn at any point $P(x, y)$ on the curve meets the coordinate axes at $A$ and $B$ such that $P$ is the mid-point of $AB$. [NCERT Exemplar]
41. Find the equation of the curve passing through the point $(1, 0)$, if the slope of the tangent to the curve at any point $(x, y)$ is $\dfrac{y - 1}{x^2 + x}$. [NCERT Exemplar]
42. Find the equation of a curve passing through the point $(0, 0)$ and whose differential equation is $\dfrac{dy}{dx} = e^x\sin x$. [NCERT]
43. Find the particular solution of the differential equation $\dfrac{dy}{dx} + \dfrac{y}{x} + \csc\left(\dfrac{y}{x}\right) = 0, y = 0$ when $x = 1$. [All India 2014C, 2011]

{PAGE_14}

44. Show that the given differential equation is homogeneous and solve it $x\dfrac{dy}{dx} - y + x\sin\left(\dfrac{y}{x}\right) = 0$. [NCERT]
45. Solve the following differential equation $xy\log\left(\dfrac{x}{y}\right)dx + \left[y^2 - x^2\log\left(\dfrac{x}{y}\right)\right]dy = 0$. [Delhi 2010C]
46. Find the general solution of the following differential equation $x\cos\left(\dfrac{y}{x}\right)\dfrac{dy}{dx} = y\cos\left(\dfrac{y}{x}\right) + x, x \neq 0$. [Delhi 2017C; All India 2014C]
47. Solve $x + y\dfrac{dy}{dx} = 2y$.
48. Solve $(x^3 + y^3)\,dy - x^2 y\,dx = 0$.
49. Solve the differential equation $(1 + x)(1 + y^2)\,dx + (1 + y)(1 + x^2)\,dy = 0$.
50. Solve the differential equation $x^2\dfrac{dy}{dx} = x^2 - 2y^2 + xy$. [All India 2016]
51. Solve the differential equation $y + x\dfrac{dy}{dx} = x - y\dfrac{dy}{dx}$. [All India 2016]
52. Find the solution of the differential equation $(x\,dy - y\,dx)\,y\sin\left(\dfrac{y}{x}\right) = (y\,dx + x\,dy)\,x\cos\left(\dfrac{y}{x}\right)$. [NCERT, All India 2016C]
53. Solve the differential equation $ye^{x/y}\,dx = (xe^{x/y} + y^2)\,dy\,(y \neq 0)$. [NCERT; All India 2017C]
54. Show that the differential equation $2y\,e^{x/y}\,dx + (y - 2xe^{x/y})\,dy = 0$ is homogeneous and find its particular solution, given that $x = 0$, when $y = 1$. [NCERT; All India 2016; Delhi 2013]

### LONG ANSWER Type Questions

55. Solve the following differential equation $x(x^2 - 1)\dfrac{dy}{dx} = 1, y = 0$, when $x = 2$. [NCERT]
56. Find the particular solution of the following differential equation $\dfrac{dy}{dx} = \dfrac{x(2\log x + 1)}{\sin y + y\cos y}$, given that $y = \dfrac{\pi}{2}$, when $x = 1$. [Delhi 2014]
57. Find the general solution of the following differential equation $\left(y - x\dfrac{dy}{dx}\right) = a\left(y^2 + \dfrac{dy}{dx}\right)$. [All India 2016C]
58. Show that the general solution of the differential equation $\dfrac{dy}{dx} + \dfrac{y^2 + y + 1}{x^2 + x + 1} = 0$ is given by $(x + y + 1) = A(1 - x - y - 2xy)$, where $A$ is a parameter. [NCERT]
59. Show that the differential equation $(x - y)\dfrac{dy}{dx} = x + 2y$ is homogeneous and solve it. [NCERT; Delhi 2014]
60. Find the particular solution of the differential equation $(x - y)\dfrac{dy}{dx} = (x + 2y)$, given that $y = 0$ when $x = 1$. [All India 2017]
61. Solve the differential equation $\left[x\sin^2\left(\dfrac{y}{x}\right) - y\right]dx + x\,dy = 0$, when $y = \dfrac{\pi}{4}$. [All India 2016C, 2013; Delhi 2011C]
62. Show that the differential equation $x\dfrac{dy}{dx}\sin\left(\dfrac{y}{x}\right) + x - y\sin\left(\dfrac{y}{x}\right) = 0$ is homogeneous. Find the particular solution of this differential equation, given that $x = 1$, when $y = \dfrac{\pi}{2}$. [All India 2020; Delhi 2013]
63. Show that the following differential equation is homogeneous and then solve it $y\,dx + x\log\left(\dfrac{y}{x}\right)dy - 2x\,dy = 0$. [NCERT; All India 2011C]
64. Find the particular solution of the differential equation $\dfrac{dy}{dx} = \dfrac{xy}{x^2 + y^2}$, given that $y = 1$, when $x = 0$. [Delhi 2015]

{PAGE_15}

65. Solve the differential equation $x^2 dy + (xy + y^2)dx = 0$, given $y = 1$, when $x = 1$. [Delhi 2013]
66. Show that the differential equation $\dfrac{dy}{dx} = \dfrac{y^2}{xy - x^2}$ is homogeneous and also solve it. [All India 2015]
67. Find the particular solution of the differential equation $x^2 dy = (2xy + y^2)dx$, given that $y = 1$, when $x = 1$. [All India 2013]
68. Find the particular solution of the differential equation $(x^3 + x^2 + x + 1)\dfrac{dy}{dx} = 2x^2 + x, y = 1$, when $x = 0$.
69. Find the general solution of differential equation $(x^3 - 3xy^2)dx = (y^3 - 3x^2y)dy$. [Delhi 2013C]
70. Find the particular solution of the differential equation $(3xy + y^2)dx + (x^2 + xy)dy = 0$, given that $x = 1$ and $y = 1$. [Delhi 2013C]
71. Show that the differential equation $(x\sqrt{x^2 + y^2} - y^2)dx + xy\,dy = 0$ is homogeneous and solve it.
72. Find the solution of the differential equation $\left[x\cos\left(\dfrac{y}{x}\right) + y\sin\left(\dfrac{y}{x}\right)\right]y\,dx = \left[y\sin\left(\dfrac{y}{x}\right) - x\cos\left(\dfrac{y}{x}\right)\right]x\,dy$. [NCERT; All India 2010C]
73. A population grows at the rate of 5% per year. How long does it take for the population to double? [NCERT]
74. The population of a village increases at the rate proportional to the number of its inhabitants present at any time. If the population of the village was 20000 in year 1999 and 25000 in the year 2004, then what will be the population of the village in 2009?
75. In a bank, principal increases continuously at the rate of 5% per year. An amount of ₹1000 is deposited with this bank, how much will it be worth after 10 yr? $(e^{0.5} = 1.648)$ [NCERT]
76. In a bank, principal increases at the rate of $r$% per year. Find the value of $r$, if ₹100 double itself in 10 yr. $(\log_e 2 = 0.6931)$ [NCERT]
77. The volume of spherical balloon being inflated changes at a constant rate. If initially its radius is 3 units and after 3 s, it is 6 units. Find the radius of balloon after $t$ s. [NCERT]

### HINTS & SOLUTIONS

1. (a) Given that $e^x\cos y\,dx - e^x\sin y\,dy = 0 \Rightarrow dx = \tan y\,dy$. On integrating both sides, $x = \log\sec y + C \Rightarrow \sec y = e^{x - C} \Rightarrow \dfrac{1}{\cos y} = \dfrac{e^x}{e^C} \Rightarrow e^x\cos y = k$ [where $k = e^C$].
2. (c) Given that $\dfrac{dy}{dx} = 2x e^{x^2 - y} = 2x e^{x^2} \cdot e^{-y} \Rightarrow e^y dy = 2x e^{x^2} dx$. On integrating both sides, put $x^2 = t$ so $2x\,dx = dt$: $\int e^y dy = \int e^t dt \Rightarrow e^y = e^t + C \Rightarrow e^y = e^{x^2} + C$.
3. (b) Given that $\dfrac{dy}{dx} = \dfrac{y + 1}{x - 1} \Rightarrow \dfrac{dy}{y + 1} = \dfrac{dx}{x - 1}$. On integrating, $\log(y + 1) = \log(x - 1) - \log C \Rightarrow C(y + 1) = (x - 1) \Rightarrow C = \dfrac{x - 1}{y + 1}$. When $x = 1$ and $y = 2$, then $C = 0$. So, the required solution is $x - 1 = 0$. Hence, only one solution exists.
4. (d) Since $\sin x - \cos y$ can't be expressed in the form $x^n g\left(\dfrac{y}{x}\right)$ or $y^n h\left(\dfrac{x}{y}\right)$, therefore it is not a homogeneous function.

{PAGE_16}

5. (d) It is given that $\dfrac{dy}{dx} = \dfrac{x}{y}$ ...(i) $\Rightarrow y\,dy = x\,dx \Rightarrow \dfrac{y^2}{2} = \dfrac{x^2}{2} + C_1 \Rightarrow x^2 - y^2 = C$, where $C = -2C_1$. This equation represents a rectangular hyperbola.
6. Given differential equation is $\dfrac{dy}{dx} - \dfrac{x}{x^2 + 1} = 0 \Rightarrow \dfrac{dy}{dx} = \dfrac{x}{x^2 + 1}$. On separating the variables, $dy = \dfrac{x}{x^2 + 1}dx$. On integrating, $\int dy = \dfrac{1}{2}\int \dfrac{2x}{x^2 + 1}dx$. Putting $x^2 + 1 = t$, $\therefore y = \dfrac{1}{2}\log|x^2 + 1| + C$, which is the required solution.
7. Hint Write the given equation as $e^{2y}dy = x^3 dx$ and solve it. [Ans. $\dfrac{e^{2y}}{2} = \dfrac{x^4}{4} + C$]
8. Given differential equation is $\dfrac{dy}{dx} = \sqrt{4 - y^2}$. On separating the variables, $\dfrac{dy}{\sqrt{4 - y^2}} = dx$. On integrating, $\sin^{-1}\left(\dfrac{y}{2}\right) = x + C \Rightarrow y = 2\sin(x + C)$, which is the required solution.
9. Given differential equation is $\dfrac{dy}{dx} - \dfrac{\sqrt{1 - y^2}}{\sqrt{1 - x^2}} = 0 \Rightarrow \dfrac{1}{\sqrt{1 - y^2}}dy = \dfrac{1}{\sqrt{1 - x^2}}dx$. On integrating, $\sin^{-1}y = \sin^{-1}x + C \Rightarrow \sin^{-1}y - \sin^{-1}x = C$, which is the required general solution.
10. Given differential equation is $(x + 1)\dfrac{dy}{dx} = 2xy$. On separating the variables, $\dfrac{dy}{y} = \dfrac{2x}{x + 1}dx$. On integrating, $\int \dfrac{dy}{y} = 2\int \dfrac{(x + 1) - 1}{(x + 1)}dx = 2\left[\int dx - \int \dfrac{1}{x + 1}dx\right]$
$$\Rightarrow \log|y| = 2x - 2\log|x + 1| + C = 2(x - \log|x + 1|) + C$$
which is the required solution.
11. Hint (i) Use $1 - \cos x = 2\sin^2\dfrac{x}{2}$ and $1 + \cos x = 2\cos^2\dfrac{x}{2}$. (ii) Write the given equation as $dy = \tan^2\dfrac{x}{2}dx$ and solve it. [Ans. $y = 2\tan\dfrac{x}{2} - x + C$]
12. Hint Evaluate $\int \sin^{-1}x\,dx$ by using integration by parts. [Ans. $y = x\sin^{-1}x + \sqrt{1 - x^2} + C$]
13. Hint Write the given equation as $\left(\dfrac{y + 1}{y}\right)dy = \left(\dfrac{x + 1}{x}\right)dx$ and solve it. [Ans. $y = Cxe^{(x - y)}$]

{PAGE_17}

14. Given differential equation is $xy\dfrac{dy}{dx} = (x + 2)(y + 2)$ ...(i). On separating the variables, $\dfrac{y}{y + 2}dy = \dfrac{x + 2}{x}dx$. On integrating both sides,
$$\int \frac{(y + 2) - 2}{y + 2}dy = \int \frac{x + 2}{x}dx \Rightarrow \int \left[1 - \frac{2}{y + 2}\right]dy = \int \left[1 + \frac{2}{x}\right]dx$$
$$\Rightarrow y - 2\log|y + 2| = x + 2\log|x| + C$$
15. Hint Write the given equation as $\dfrac{dy}{1 + y} = (1 + x)dx$ and solve it. [Ans. $\log(1 + y) = x + \dfrac{x^2}{2} + C$]
16. Hint Write the given equation as $\dfrac{x}{\sqrt{1 - x^2}}dx = \dfrac{-y}{\sqrt{1 - y^2}}dy$ and solve it. [Ans. $\sqrt{1 - x^2} + \sqrt{1 - y^2} = C$]
17. Hint Write the given equation as $\dfrac{dy}{y\log y} = \dfrac{1}{x}dx$ and solve it. [Ans. $y = e^{Cx}$]
18. Hint Use the formula $\sin 3x = 3\sin x - 4\sin^3 x$. [Ans. $\cos y = \dfrac{3}{4}\cos x + \dfrac{1}{12}\cos 3x + C$]
19. Hint Write the given equation as $\dfrac{\tan^{-1}x}{1 + x^2}dx = \dfrac{-2y}{1 + y^2}dy$ and solve it. [Ans. $\dfrac{1}{2}(\tan^{-1}x)^2 + \log|1 + y^2| = C$]
20. Hint Write the given equation as $\dfrac{\sec^2 x}{\tan x}dx + \dfrac{\sec^2 y}{\tan y}dy = 0$ and solve it. [Ans. $\tan x \cdot \tan y = C$]
21. Hint (i) Write the given equation as $\dfrac{\cos x}{1 + \sin x}dx = \dfrac{\sin y}{1 + \cos y}dy$. (ii) Put $1 + \sin x = u$ in LHS and $1 + \cos y = v$ in RHS to solve it. [Ans. $(1 + \sin x)(1 + \cos y) = C$]
22. Given differential equation is $\sin\left(\dfrac{dy}{dx}\right) = a \Rightarrow \dfrac{dy}{dx} = \sin^{-1}a$. On separating the variables, $dy = \sin^{-1}a\,dx$. On integrating, $y = x\sin^{-1}a + C$, which is the required solution.
23. Given differential equation is $\log\left(\dfrac{dy}{dx}\right) = 3x + 4y \Rightarrow \dfrac{dy}{dx} = e^{3x}e^{4y}$. On separating the variables, $e^{-4y}dy = e^{3x}dx$. On integrating, $\dfrac{e^{-4y}}{-4} = \dfrac{e^{3x}}{3} + C$, which is the required general solution.
24. Given differential equation is $e^x\tan y\,dx + (2 - e^x)\sec^2 y\,dy = 0 \Rightarrow \dfrac{\sec^2 y}{\tan y}dy = \dfrac{e^x}{e^x - 2}dx$. On integrating, $\log|\tan y| = \log|e^x - 2| + \log C \Rightarrow \tan y = C(e^x - 2)$. Given $y = \dfrac{\pi}{4}$ when $x = 0$: $1 = C(1 - 2) \Rightarrow C = -1$. Thus, the particular solution is $\tan y = 2 - e^x$.
25. Hint (i) $\int e^{2y}dy = \int 1\,dx$. (ii) Put $y = 3$ to get the required value of $x$. [Ans. $x = \dfrac{e^6 + 9}{2}$]

{PAGE_18}

26. Given differential equation is $(x - 1)\dfrac{dy}{dx} = 2x^3 y$. On separating the variables, $\dfrac{dy}{y} = \dfrac{2x^3}{(x - 1)}dx = 2\left[\dfrac{(x^3 - 1) + 1}{x - 1}\right]dx = 2\left[x^2 + x + 1 + \dfrac{1}{x - 1}\right]dx$ [$\because x^3 - 1 = (x - 1)(x^2 + x + 1)$]. On integrating,
$$\log|y| = 2\left[\frac{x^3}{3} + \frac{x^2}{2} + x + \log|x - 1|\right] + C$$
which is the required solution.
27. Hint Reduce to $\int \dfrac{1}{(e^x - 1)}dx = \int \dfrac{\sec^2 y}{\tan y}dy$ and put $e^x - 1 = t$ and $\tan y = z$. [Ans. $y = \tan^{-1}\left(\dfrac{e^x - 1}{C}\right)$]
28. Given differential equation is $e^x\sqrt{1 - y^2}\,dx + \dfrac{y}{x}\,dy = 0 \Rightarrow \dfrac{-y}{\sqrt{1 - y^2}}dy = xe^x\,dx$. On integrating (put $1 - y^2 = t$ on LHS, integration by parts on RHS),
$$\sqrt{1 - y^2} = xe^x - e^x + C \quad ...(i)$$
On putting $y = 1$ and $x = 0$: $0 = 0 - 1 + C \Rightarrow C = 1$. Thus, the required particular solution is $\sqrt{1 - y^2} = xe^x - e^x + 1$.
29. Given differential equation is $e^{dy/dx} = x + 1$. Taking log on both sides, $\dfrac{dy}{dx} = \log|x + 1| \Rightarrow dy = \log|x + 1|dx$. On integrating by parts,
$$y = x\log|x + 1| - \int \frac{x}{x + 1}dx = x\log|x + 1| - \int \frac{(x + 1) - 1}{x + 1}dx = x\log|x + 1| - x + \log|x + 1| + C \quad ...(i)$$
Given $y = 5$, when $x = 0$: $5 = 0 - 0 + \log|1| + C \Rightarrow C = 5$. Thus, $y = x\log(x + 1) - x + \log|x + 1| + 5$, which is the required solution.
30. Given, $\dfrac{dy}{dx} = 1 + x + y + xy = (1 + x)(1 + y)$ ...(i). On separating the variables, $\dfrac{1}{(1 + y)}dy = (1 + x)dx$. On integrating, $\log|1 + y| = x + \dfrac{x^2}{2} + C$ ...(iii). Given $y = 0$ when $x = 1$: $\log 1 = 1 + \dfrac{1}{2} + C \Rightarrow C = -\dfrac{3}{2}$. Thus, $\log|1 + y| = x + \dfrac{x^2}{2} - \dfrac{3}{2}$, which is the required particular solution.

{PAGE_19}

31. Hint Write the given equation as $\dfrac{dy}{dx} = (1 + x^2)(1 + y^2)$, then similar as Example 1. Using $y = 1$ when $x = 0$: $\tan^{-1}(1) = 0 + 0 + C \Rightarrow C = \dfrac{\pi}{4}$. [Ans. $\tan^{-1}y = x + \dfrac{x^3}{3} + \dfrac{\pi}{4}$]
32. Hint (i) Write the given equation as $\dfrac{x}{1 + x^2}dx = \dfrac{y}{1 + y^2}dy$ and solve it. (ii) Use $x = 0$ and $y = 1$ to find $C$. [Ans. $y^2 - 2x^2 - 1 = 0$]
33. Given differential equation is $(1 + y^2)(1 + \log x)dx + 2xy\,dy = 0$. On separating the variables, $\dfrac{(1 + \log|x|)}{x}dx + \dfrac{2y}{1 + y^2}dy = 0$. On integrating,
$$\log|x| + \frac{(\log|x|)^2}{2} + \log|1 + y^2| = \log C \quad ...(i)$$
Given $y = 0$ and $x = 1$: $0 + 0 + 0 = \log C \Rightarrow \log C = 0$. Thus, $\log|x| + \dfrac{(\log|x|)^2}{2} + \log|1 + y^2| = 0$.
34. Given differential equation is $(x - y)(dx + dy) = dx - dy \Rightarrow dx + dy = \dfrac{dx - dy}{x - y}$. On integrating (put $x - y = t$, $dx - dy = dt$), $x + y = \int \dfrac{dt}{t} = \log|x - y| + C$ ...(ii). Given $x = 0, y = -1$: $-1 = \log 1 + C \Rightarrow C = -1$. Thus, $\log|x - y| = x + y + 1$.
35. Given that $\left(\dfrac{2 + \sin x}{1 + y}\right)\dfrac{dy}{dx} = -\cos x \Rightarrow \dfrac{dy}{1 + y} = \dfrac{-\cos x}{2 + \sin x}dx$. On integrating, $\log|1 + y| = -\log|2 + \sin x| + \log|C| \Rightarrow (1 + y)(2 + \sin x) = C \Rightarrow y = \dfrac{C}{2 + \sin x} - 1$ ...(i). Given $x = 0, y = 1$: $1 = \dfrac{C}{2} - 1 \Rightarrow C = 4$. So $y = \dfrac{4}{2 + \sin x} - 1$, and $y\left(\dfrac{\pi}{2}\right) = \dfrac{4}{2 + 1} - 1 = \dfrac{1}{3}$.
36. The differential equation of the given curve is $\sin x\cos y\,dx + \cos x\sin y\,dy = 0 \Rightarrow \tan x\,dx + \tan y\,dy = 0$. On integrating, $\log|\sec x| + \log|\sec y| = \log|C| \Rightarrow \sec x \cdot \sec y = C$ ...(i). Since, the curve passes through $\left(0, \dfrac{\pi}{4}\right)$: $\sec 0\sec\dfrac{\pi}{4} = C \Rightarrow C = \sqrt{2}$. Thus, $\sec x \cdot \sec y = \sqrt{2} \Rightarrow \cos y = \dfrac{\sec x}{\sqrt{2}}$, which is the required equation of the curve.

{PAGE_20}

37. Let $x$ and $y$ be the coordinates of the point on the curve. The slope of a tangent is $\dfrac{dy}{dx}$. According to the question, $y\dfrac{dy}{dx} = x \Rightarrow y\,dy = x\,dx$. On integrating, $\dfrac{y^2}{2} = \dfrac{x^2}{2} + C$ ...(i). Since the curve passes through $(0, -2)$: $\dfrac{4}{2} = 0 + C \Rightarrow C = 2$. Thus, $y^2 = x^2 + 4$, which is the required equation of the curve.
38. The slope of the line segment joining $(x, y)$ and $(-4, -3)$ is $\dfrac{y + 3}{x + 4}$. According to the question, $\dfrac{dy}{dx} = 2\left(\dfrac{y + 3}{x + 4}\right)$. On separating and integrating, $\log|y + 3| = 2\log|x + 4| + \log|C| \Rightarrow \dfrac{(y + 3)}{(x + 4)^2} = C$ ...(i). Since the curve passes through $(-2, 1)$: $\dfrac{4}{4} = C \Rightarrow C = 1$. Thus, $y + 3 = (x + 4)^2$, which is the required equation of the curve.
39. Hint $\dfrac{dy}{dx} = y + \dfrac{y}{x}$. [Ans. $y = Kxe^x$]
40. Let the coordinate of point $P$ be $(x, y)$. It is given that $P$ is the mid-point of $AB$, so the coordinates of $A$ and $B$ are $(2x, 0)$ and $(0, 2y)$, respectively. Slope of $AB = \dfrac{2y - 0}{0 - 2x} = -\dfrac{y}{x}$. Since $AB$ is a tangent at $P$, $\dfrac{dy}{dx} = -\dfrac{y}{x}$. On integrating, $\log|y| = -\log|x| + \log|C| \Rightarrow \log|xy| = \log|C|$ ...(i). Since the curve passes through $(1, 1)$, $C = 1$, so $xy = 1$.
41. It is given that the slope of tangent at $(x, y)$ is $\dfrac{y - 1}{x^2 + x}$. So $\dfrac{dy}{y - 1} = \dfrac{dx}{x(x + 1)} = \left[\dfrac{1}{x} - \dfrac{1}{x + 1}\right]dx$. On integrating, $\log|y - 1| = \log|x| - \log|x + 1| + \log|C| \Rightarrow y - 1 = \dfrac{xC}{(x + 1)}$ ...(i).

{PAGE_21}

(Solution 41 continued.) Since, the curve passes through $(1, 0)$: $0 - 1 = \dfrac{1 \cdot C}{1 + 1} \Rightarrow C = -2$. On putting $C = -2$ in Eq. (i), $y - 1 = \dfrac{-2x}{x + 1} \Rightarrow (y - 1)(x + 1) = -2x \Rightarrow xy + y + x - 1 = 0$, which is the required equation.

42. Given differential equation is $\dfrac{dy}{dx} = e^x\sin x$. On integrating, $y = \dfrac{e^x}{2}(\sin x - \cos x) + C$ ...(i) $\left[\because \int e^x\sin x\,dx = \dfrac{e^x}{2}(\sin x - \cos x)\right]$. Since the curve passes through $(0, 0)$: $0 = \dfrac{1}{2}(0 - 1) + C \Rightarrow C = \dfrac{1}{2}$. Thus, $2y - 1 = e^x(\sin x - \cos x)$, which is the required equation of the curve.

43. We have, $\dfrac{dy}{dx} = \dfrac{y}{x} - \csc\left(\dfrac{y}{x}\right)$, which is a homogeneous differential equation. Put $y = vx$, so $\dfrac{dy}{dx} = v + x\dfrac{dv}{dx}$.
$$v + x\frac{dv}{dx} = v - \csc v \Rightarrow x\frac{dv}{dx} = -\csc v \Rightarrow \sin v\,dv = -\frac{dx}{x}$$
On integrating, $-\cos v = -\log|Cx| \Rightarrow \cos v = \log|Cx| \Rightarrow \cos\left(\dfrac{y}{x}\right) = \log|Cx|$ ...(i). Given $y = 0$ when $x = 1$: $\cos 0 = \log|C| \Rightarrow 1 = \log|C| \Rightarrow C = e$. Thus, $\cos\left(\dfrac{y}{x}\right) = \log|ex| = 1 + \log|x|$, which is the required solution.

44. Hint (i) Show that the given differential equation is homogeneous, i.e. $F(\lambda x, \lambda y) = \lambda^0 F(x, y)$. (ii) Write the given equation as $\dfrac{dy}{dx} = \left(\dfrac{y}{x}\right) - \sin\left(\dfrac{y}{x}\right)$. (iii) Solve as Question 43. [Ans. $x\left[1 - \cos\left(\dfrac{y}{x}\right)\right] = C\sin\left(\dfrac{y}{x}\right)$]
45. Hint Write the given equation as $\dfrac{dy}{dx} = \dfrac{xy\log(y/x)}{x^2\log(y/x) - y^2}$. Put $y = vx$, then $v + x\dfrac{dv}{dx} = \dfrac{v\log v}{\log v - v^2}$. [Ans. $x^2\left[2\log\left(\dfrac{y}{x}\right) + 1\right] + 4y^2\log|x| = 4y^2 C$]
46. Hint (i) Write the given equation as $\dfrac{dy}{dx} = \dfrac{(y/x)\cos(y/x) + 1}{\cos(y/x)}$. (ii) Substitute $y = vx$ to solve it. [Ans. $\sin\left(\dfrac{y}{x}\right) = \log|Cx|$]
47. Hint (i) Write the given equation as $\dfrac{dy}{dx} = 2 - \left(\dfrac{x}{y}\right)$. (ii) Substitute $y = vx$ to solve it. [Ans. $\log|y - x| = C + \dfrac{x}{(y - x)}$]
48. Hint Write the given equation as $\dfrac{dy}{dx} = \dfrac{x^2 y}{x^3 + y^3}$ and substitute $y = vx$ to solve it. [Ans. $-\dfrac{x^3}{3y^3} + \log|y| = C$]
49. Given differential equation is $(1 + x)(1 + y^2)dx + (1 + x^2)(1 + y)dy = 0 \Rightarrow \dfrac{(1 + x)}{(1 + x^2)}dx + \dfrac{(1 + y)}{(1 + y^2)}dy = 0$. On integrating both sides,
$$\int \left[\frac{1}{1 + x^2} + \frac{x}{1 + x^2}\right]dx + \int \left[\frac{1}{1 + y^2} + \frac{y}{1 + y^2}\right]dy = 0$$
$$\Rightarrow \tan^{-1}x + \tan^{-1}y + \frac{1}{2}[\log|1 + x^2| + \log|1 + y^2|] = C$$
which is the required solution.

{PAGE_22}

50. Hint (i) Write the given equation as $\dfrac{dy}{dx} = 1 - 2\left(\dfrac{y}{x}\right)^2 + \left(\dfrac{y}{x}\right)$. (ii) Put $y = vx$ and $\dfrac{dy}{dx} = v + x\dfrac{dv}{dx}$ to solve it. [Ans. $\dfrac{x - \sqrt{2}y}{x + \sqrt{2}y} = (Cx)^{2\sqrt{2}}$]
51. Hint $y + x\dfrac{dy}{dx} = x - y\dfrac{dy}{dx} \Rightarrow \dfrac{dy}{dx} = \dfrac{x - y}{x + y}$. Similar as Example 6. [Ans. $y^2 + 2xy - x^2 = C$]
52. Given differential equation can be rewritten as $\left[xy\sin\left(\dfrac{y}{x}\right) - x^2\cos\left(\dfrac{y}{x}\right)\right]dy = \left[y^2\sin\left(\dfrac{y}{x}\right) + xy\cos\left(\dfrac{y}{x}\right)\right]dx$
$$\Rightarrow \frac{dy}{dx} = \frac{xy\cos(y/x) + y^2\sin(y/x)}{xy\sin(y/x) - x^2\cos(y/x)} = \frac{\frac{y}{x}\cos(y/x) + \left(\frac{y}{x}\right)^2\sin(y/x)}{\frac{y}{x}\sin(y/x) - \cos(y/x)}$$
which is homogeneous. Put $y = vx$, $\dfrac{dy}{dx} = v + x\dfrac{dv}{dx}$:
$$v + x\frac{dv}{dx} = \frac{v\cos v + v^2\sin v}{v\sin v - \cos v} \Rightarrow x\frac{dv}{dx} = \frac{2v\cos v}{v\sin v - \cos v} \Rightarrow \left(\frac{v\sin v - \cos v}{v\cos v}\right)dv = \frac{2}{x}dx$$
On integrating, $\int\left(\tan v - \dfrac{1}{v}\right)dv = 2\int\dfrac{dx}{x} \Rightarrow \log|\sec v| - \log|v| = 2\log|x| + \log|C_1| \Rightarrow \dfrac{\sec(y/x)}{(y/x)} = C_1 x^2 \Rightarrow \sec\left(\dfrac{y}{x}\right) = C_1 xy$, which is the required solution.
53. Given differential equation is $ye^{x/y}dx = (xe^{x/y} + y^2)dy, y \neq 0$, which can be written as $\dfrac{dx}{dy} = \dfrac{xe^{x/y} + y^2}{ye^{x/y}}$ ...(i). Substitute $x = vy \Rightarrow \dfrac{dx}{dy} = v + y\dfrac{dv}{dy}$. From Eq. (i), $v + y\dfrac{dv}{dy} = v + \dfrac{y}{e^v} \Rightarrow y\dfrac{dv}{dy} = \dfrac{y}{e^v} \Rightarrow e^v dv = dy$. On integrating, $e^v = y + C \Rightarrow e^{x/y} = y + C$, which is the required solution.

{PAGE_23}

54. Let $F(x, y) = \dfrac{2x e^{x/y} - y}{2y e^{x/y}}$. Then $F(\lambda x, \lambda y) = \dfrac{\lambda(2x e^{x/y} - y)}{\lambda(2y e^{x/y})} = \lambda^0 F(x, y)$, so the equation is homogeneous. Also, $\dfrac{dx}{dy} = \dfrac{2\left(\frac{x}{y}\right)e^{x/y} - 1}{2e^{x/y}} = f\left(\dfrac{x}{y}\right)$ ...(ii). Put $x = vy, \dfrac{dx}{dy} = v + y\dfrac{dv}{dy}$:
$$v + y\frac{dv}{dy} = \frac{2v e^v - 1}{2e^v} \Rightarrow y\frac{dv}{dy} = \frac{-1}{2e^v} \Rightarrow 2e^v dv = -\frac{dy}{y}$$
On integrating, $2e^v = -\log|y| + C \Rightarrow 2e^{x/y} = -\log|y| + C$ ...(iii). Given $x = 0$ when $y = 1$: $2e^0 = -\log 1 + C \Rightarrow C = 2$. Thus, $2e^{x/y} + \log|y| = 2$, which is the particular solution.
55. Given differential equation is $x(x^2 - 1)\dfrac{dy}{dx} = 1 \Rightarrow dy = \dfrac{dx}{x(x - 1)(x + 1)}$. On integrating, $y = I + C$ ...(i), where $I = \int \dfrac{dx}{x(x - 1)(x + 1)}$. By partial fractions, $\dfrac{1}{x(x - 1)(x + 1)} = \dfrac{-1}{x} + \dfrac{1/2}{x - 1} + \dfrac{1/2}{x + 1}$, so
$$I = -\log|x| + \frac{1}{2}\log|x - 1| + \frac{1}{2}\log|x + 1|$$
Thus, $y = -\log|x| + \dfrac{1}{2}\log|x - 1| + \dfrac{1}{2}\log|x + 1| + C$ ...(iv). Given $y = 0$ when $x = 2$: $0 = -\log 2 + \dfrac{1}{2}\log 1 + \dfrac{1}{2}\log 3 + C \Rightarrow C = \log 2 - \dfrac{1}{2}\log 3 = \log\dfrac{2}{\sqrt{3}}$. Thus,
$$y = -\log|x| + \frac{1}{2}\log|x - 1| + \frac{1}{2}\log|x + 1| + \log\frac{2}{\sqrt{3}}$$
which is the required solution.

{PAGE_24}

56. Given differential equation is $\dfrac{dy}{dx} = \dfrac{x(2\log x + 1)}{\sin y + y\cos y}$. On separating the variables, $(\sin y + y\cos y)dy = x(2\log x + 1)dx$. On integrating both sides (using integration by parts),
$$-\cos y + y\sin y + \cos y = x^2\log x - \frac{x^2}{2} + \frac{x^2}{2} + C \Rightarrow y\sin y = x^2\log x + C \quad ...(i)$$
On putting $y = \dfrac{\pi}{2}$ and $x = 1$: $\dfrac{\pi}{2}\sin\dfrac{\pi}{2} = \log 1 + C \Rightarrow C = \dfrac{\pi}{2}$. Thus, $y\sin y = x^2\log x + \dfrac{\pi}{2}$, which is the required particular solution.
57. Hint The given differential equation can be reduced to $\int \left[\dfrac{1}{y} + \dfrac{a}{(1 - ay)}\right]dy = \int \dfrac{dx}{x + a}$. [Ans. $y = C(x + a)(1 - ay)$]
58. Given differential equation is $\dfrac{dy}{dx} + \dfrac{y^2 + y + 1}{x^2 + x + 1} = 0$. On separating, $\dfrac{dy}{y^2 + y + 1} + \dfrac{dx}{x^2 + x + 1} = 0$. On integrating,
$$\frac{2}{\sqrt{3}}\tan^{-1}\left(\frac{2y + 1}{\sqrt{3}}\right) + \frac{2}{\sqrt{3}}\tan^{-1}\left(\frac{2x + 1}{\sqrt{3}}\right) = C \Rightarrow \tan^{-1}\left(\frac{2y + 1}{\sqrt{3}}\right) + \tan^{-1}\left(\frac{2x + 1}{\sqrt{3}}\right) = k$$
Using $\tan^{-1}x + \tan^{-1}y = \tan^{-1}\left(\dfrac{x + y}{1 - xy}\right)$ and simplifying, $\dfrac{2\sqrt{3}(x + y + 1)}{2(1 - x - y - 2xy)} = \tan k \Rightarrow x + y + 1 = A(1 - x - y - 2xy)$, where $A = \dfrac{1}{\sqrt{3}}\tan k$ is an arbitrary constant.
59. Given differential equation is $(x - y)\dfrac{dy}{dx} = x + 2y$ or $\dfrac{dy}{dx} = \dfrac{x + 2y}{x - y}$ ...(i). Let $F(x, y) = \dfrac{x + 2y}{x - y}$, then $F(\lambda x, \lambda y) = \dfrac{\lambda(x + 2y)}{\lambda(x - y)} = \lambda^0 F(x, y)$, so the given differential equation is homogeneous.

{PAGE_25}

(Solution 59 continued.) The given differential equation can be written as $\dfrac{dy}{dx} = \dfrac{1 + 2(y/x)}{1 - (y/x)} = f\left(\dfrac{y}{x}\right)$ ...(ii). On putting $y = vx, \dfrac{dy}{dx} = v + x\dfrac{dv}{dx}$:
$$v + x\frac{dv}{dx} = \frac{1 + 2v}{1 - v} \Rightarrow x\frac{dv}{dx} = \frac{1 + v + v^2}{1 - v} \Rightarrow \frac{(1 - v)}{v^2 + v + 1}dv = \frac{dx}{x}$$
On integrating (writing $v - 1 = \frac{1}{2}(2v + 1) - \frac{3}{2}$) and substituting $v = \dfrac{y}{x}$,
$$\frac{1}{2}\log|y^2 + xy + x^2| = \sqrt{3}\tan^{-1}\left(\frac{2y + x}{\sqrt{3}x}\right) + C_1 \quad ...(iii)$$
which is the required general solution.
60. Solve as Question 59. [Ans. $\log|y^2 + xy + x^2| = 2\sqrt{3}\tan^{-1}\left(\dfrac{2y + x}{\sqrt{3}x}\right) + C$, where $C = 2C_1$.]
61. Given differential equation is $\left[x\sin^2\left(\dfrac{y}{x}\right) - y\right]dx + x\,dy = 0 \Rightarrow \dfrac{dy}{dx} = \dfrac{y - x\sin^2(y/x)}{x}$. Let $F(x, y) = \dfrac{y - x\sin^2(y/x)}{x}$, which is homogeneous of degree zero.

{PAGE_26}

(Solution 61 continued.) Putting $y = vx, \dfrac{dy}{dx} = v + x\dfrac{dv}{dx}$: $v + x\dfrac{dv}{dx} = v - \sin^2 v \Rightarrow x\dfrac{dv}{dx} = -\sin^2 v \Rightarrow \csc^2 v\,dv = -\dfrac{dx}{x}$. On integrating, $-\cot v + \log|x| = C \Rightarrow -\cot\left(\dfrac{y}{x}\right) + \log|x| = C$ ...(ii). Given $y = \dfrac{\pi}{4}$ when $x = 1$: $-\cot\dfrac{\pi}{4} + \log 1 = C \Rightarrow C = -1$. So the required particular solution is $1 + \log|x| - \cot\left(\dfrac{y}{x}\right) = 0$.
62. Hint Given equation can be rewritten as $\dfrac{dy}{dx} = \dfrac{y}{x} - \dfrac{1}{\sin(y/x)}$, which is homogeneous. On putting $y = vx$, it becomes $\sin v\,dv = -\dfrac{dx}{x}$. [Ans. $\cos\dfrac{y}{x} = \log|x| + 1$]
63. Hint Given differential equation can be rewritten as $\dfrac{dy}{dx} = \dfrac{y}{2x - x\log(y/x)} = F(x, y)$, which is homogeneous. On putting $y = vx$: $v + x\dfrac{dv}{dx} = \dfrac{v}{2 - \log v}$, leading to $\int \dfrac{2 - \log v}{v(\log v - 1)}dv = \int \dfrac{dx}{x}$ (put $\log v = z$). [Ans. $\log\left|\dfrac{\log\frac{y}{x} - 1}{y}\right| = C$]
64. Given differential equation is $\dfrac{dy}{dx} = \dfrac{xy}{x^2 + y^2} = F(x, y)$ ...(i). Replacing $x \to \lambda x, y \to \lambda y$: $F(\lambda x, \lambda y) = \dfrac{\lambda^2 xy}{\lambda^2(x^2 + y^2)} = \lambda^0 F(x, y)$, so homogeneous. Put $y = vx, \dfrac{dy}{dx} = v + x\dfrac{dv}{dx}$:
$$v + x\frac{dv}{dx} = \frac{v}{1 + v^2} \Rightarrow x\frac{dv}{dx} = \frac{-v^3}{1 + v^2} \Rightarrow \frac{1 + v^2}{v^3}dv = -\frac{dx}{x}$$
On integrating, $\int \left(\dfrac{1}{v^3} + \dfrac{1}{v}\right)dv = -\int \dfrac{dx}{x} \Rightarrow -\dfrac{1}{2v^2} + \log|v| = -\log|x| + C$.

{PAGE_27}

(Solution 64 continued.) Putting $v = \dfrac{y}{x}$: $-\dfrac{x^2}{2y^2} + \log|y| - \log|x| = -\log|x| + C \Rightarrow -\dfrac{x^2}{2y^2} + \log|y| = C$ ...(ii). Given $y = 1$ when $x = 0$: $\log 1 = C \Rightarrow C = 0$. Thus, $\log|y| = \dfrac{x^2}{2y^2} \Rightarrow y = e^{x^2/(2y^2)}$, which is the required solution.
65. Given differential equation is $x^2 dy + (xy + y^2)dx = 0 \Rightarrow \dfrac{dy}{dx} = -\left(\dfrac{y}{x} + \dfrac{y^2}{x^2}\right)$, which is homogeneous. Put $y = vx, \dfrac{dy}{dx} = v + x\dfrac{dv}{dx}$:
$$v + x\frac{dv}{dx} = -(v + v^2) \Rightarrow x\frac{dv}{dx} = -2v - v^2 \Rightarrow \frac{1}{2}\left[\frac{1}{v} - \frac{1}{v + 2}\right]dv = -\frac{1}{x}dx$$
On integrating, $\dfrac{1}{2}\log\left|\dfrac{v}{v + 2}\right| = \log\left|\dfrac{C}{x}\right| \Rightarrow \dfrac{v}{v + 2} = \left(\dfrac{C}{x}\right)^2 \Rightarrow \dfrac{y}{y + 2x} = \left(\dfrac{C}{x}\right)^2$. Given $y = 1$ when $x = 1$: $\dfrac{1}{3} = C^2$. Thus, $\dfrac{y}{y + 2x} = \dfrac{1}{3x^2} \Rightarrow 3x^2 y = y + 2x$, which is the required solution.
66. Hint (i) Show that the given differential equation is homogeneous. (ii) Write it as $\dfrac{dy}{dx} = \dfrac{(y/x)^2}{(y/x) - 1}$. (iii) Substitute $y = vx$ to solve. [Ans. $\dfrac{y}{x} - \log|y| = C$ ... i.e. $\log|x| = \dfrac{x}{y} + C$]
67. Given, $x^2 dy = (2xy + y^2)dx \Rightarrow \dfrac{dy}{dx} = \dfrac{2y}{x} + \left(\dfrac{y}{x}\right)^2$ ...(i), which is homogeneous. Put $y = vx, \dfrac{dy}{dx} = v + x\dfrac{dv}{dx}$:
$$v + x\frac{dv}{dx} = 2v + v^2 \Rightarrow x\frac{dv}{dx} = v + v^2 \Rightarrow \left[\frac{1}{v} - \frac{1}{v + 1}\right]dv = \frac{1}{x}dx$$
On integrating, $\log\left|\dfrac{v}{v + 1}\right| = \log|x| + \log|C| \Rightarrow \dfrac{v}{v + 1} = Cx$ ...(ii). When $y = 1, x = 1$: $\dfrac{1}{2} = C \Rightarrow C = \dfrac{1}{2}$.

{PAGE_28}

(Solution 67 continued.) On putting $C = \dfrac{1}{2}$ in Eq. (ii): $\dfrac{v}{v + 1} = \dfrac{x}{2}$ with $v = \dfrac{y}{x}$ gives $\dfrac{y}{y + x} = \dfrac{x}{2} \Rightarrow 2y = xy + x^2 \Rightarrow x^2 + xy - 2y = 0$, which is the required solution.
68. Given equation can be written as $dy = \dfrac{2x^2 + x}{(x^3 + x^2 + x + 1)}dx = \dfrac{2x^2 + x}{(x^2 + 1)(x + 1)}dx$ [$\because x^3 + x^2 + x + 1 = (x^2 + 1)(x + 1)$]. By partial fractions, $\dfrac{2x^2 + x}{(x + 1)(x^2 + 1)} = \dfrac{A}{x + 1} + \dfrac{Bx + C}{x^2 + 1}$ with $A = \dfrac{1}{2}, B = \dfrac{3}{2}, C = -\dfrac{1}{2}$. On integrating,
$$y = \frac{1}{2}\log|x + 1| + \frac{3}{4}\log|x^2 + 1| - \frac{1}{2}\tan^{-1}x + C$$
When $y = 1, x = 0$: $1 = 0 + 0 - 0 + C \Rightarrow C = 1$. Thus, $y = \dfrac{1}{2}\log|x + 1| + \dfrac{3}{4}\log|x^2 + 1| - \dfrac{1}{2}\tan^{-1}x + 1$.
69. Given differential equation can be rewritten as $\dfrac{dy}{dx} = \dfrac{x^3 - 3xy^2}{y^3 - 3x^2 y} = \dfrac{1 - 3(y/x)^2}{(y/x)^3 - 3(y/x)}$ ...(i), which is homogeneous. Put $y = vx, \dfrac{dy}{dx} = v + x\dfrac{dv}{dx}$:
$$v + x\frac{dv}{dx} = \frac{1 - 3v^2}{v^3 - 3v} \Rightarrow x\frac{dv}{dx} = \frac{1 - v^4}{v^3 - 3v} \Rightarrow \left(\frac{v^3 - 3v}{1 - v^4}\right)dv = \frac{dx}{x}$$
On integrating, $I_1 - 3I_2 = \log|Cx|$, where $I_1 = \int \dfrac{v^3}{1 - v^4}dv = -\dfrac{1}{4}\log|1 - v^4|$ (put $1 - v^4 = t$) and $I_2 = \int \dfrac{v}{1 - v^4}dv = \dfrac{1}{8}\log\left|\dfrac{1 + v^2}{1 - v^2}\right|$ (put $v^2 = z$). Substituting and simplifying with $v = \dfrac{y}{x}$ gives the required general solution.

{PAGE_29}

(Solution 69 continued.) On simplifying and substituting $v = \dfrac{y}{x}$, the required general solution is $x^2 - y^2 = C(x^2 + y^2)^2$.
70. Hint (i) Write the given differential equation as $\dfrac{dy}{dx} = -\dfrac{3(y/x) + (y/x)^2}{1 + (y/x)}$. (ii) Substitute $y = vx$ and use $x = 1, y = 1$ to find $C$. [Ans. $x^2 y^2 + 2x^3 y = 3$]
71. Hint Given equation can be rewritten as $\dfrac{dy}{dx} = \dfrac{y^2 - x\sqrt{x^2 + y^2}}{xy}$, which is homogeneous. On putting $y = vx$: $v + x\dfrac{dv}{dx} = \dfrac{v^2 - \sqrt{1 + v^2}}{v} \Rightarrow x\dfrac{dv}{dx} = \dfrac{-\sqrt{1 + v^2}}{v}$. [Ans. $\sqrt{x^2 + y^2} = x[C - \log|x|]$]
72. Given, $\left[x\cos\left(\dfrac{y}{x}\right) + y\sin\left(\dfrac{y}{x}\right)\right]y\,dx = \left[y\sin\left(\dfrac{y}{x}\right) - x\cos\left(\dfrac{y}{x}\right)\right]x\,dy \Rightarrow \dfrac{dy}{dx} = \dfrac{y[x\cos(y/x) + y\sin(y/x)]}{x[y\sin(y/x) - x\cos(y/x)]}$ ...(i), which is homogeneous. Put $y = vx, \dfrac{dy}{dx} = v + x\dfrac{dv}{dx}$:
$$v + x\frac{dv}{dx} = \frac{v(\cos v + v\sin v)}{v\sin v - \cos v} \Rightarrow x\frac{dv}{dx} = \frac{2v\cos v}{v\sin v - \cos v} \Rightarrow \left(\tan v - \frac{1}{v}\right)dv = \frac{2}{x}dx$$
On integrating, $\log|\sec v| - \log|v| = 2\log|x| + \log|C| \Rightarrow \dfrac{\sec v}{v} = Cx^2 \Rightarrow \sec\left(\dfrac{y}{x}\right) = Cxy$, which is the required solution.
73. Let $P_0$ be the initial population and the population after $t$ years be $P$. According to the given problem, $\dfrac{dP}{dt} = \dfrac{5}{100} \times P = \dfrac{P}{20}$. On separating and integrating, $\log P = \dfrac{t}{20} + C_1 \Rightarrow P = e^{t/20} \cdot e^{C_1} = C e^{t/20}$. At $t = 0, P = P_0 \Rightarrow C = P_0$. Thus, $P = P_0 e^{t/20}$ ...(i).

{PAGE_30}

(Solution 73 continued.) Let $t$ be the time required to double the population. Then $2P_0 = P_0 e^{t/20} \Rightarrow 2 = e^{t/20} \Rightarrow t = 20\log 2$ years.
74. Let $y$ be the population at time $t$, then $\dfrac{dy}{dt} = ky$. On integrating, $\log|y| = kt + C$ ...(i). In 1999, $t = 0, y = 20000 \Rightarrow C = \log 20000$ ...(ii). In 2004, $t = 5, y = 25000 \Rightarrow 5k = \log\left(\dfrac{5}{4}\right) \Rightarrow k = \dfrac{1}{5}\log\dfrac{5}{4}$. For 2009, $t = 10$: $\log y = 10 \cdot \dfrac{1}{5}\log\dfrac{5}{4} + \log 20000 = \log\left[20000 \times \left(\dfrac{5}{4}\right)^2\right] \Rightarrow y = 20000 \times \dfrac{25}{16} = 31250$. Hence, the population in 2009 will be 31250.
75. Let $P$ and $t$ be the principal and time. Given $\dfrac{dP}{dt} = \dfrac{5}{100}P = \dfrac{P}{20}$. On integrating, $\log P = \dfrac{t}{20} + C$ ...(i). Initially $t = 0, P = 1000 \Rightarrow C = \log 1000$. Thus $\log\left[\dfrac{P}{1000}\right] = \dfrac{t}{20}$. When $t = 10$: $\dfrac{P}{1000} = e^{0.5} = 1.648 \Rightarrow P = 1648$. Hence, after 10 yr the amount will be ₹1648.
76. Similar as Question 75. [Ans. 6.93%]
77. Let the rate of change of volume of the balloon be $k$ (constant). Then $\dfrac{d}{dt}\left(\dfrac{4}{3}\pi r^3\right) = k \Rightarrow 4\pi r^2 dr = k\,dt$. On integrating, $4\pi r^3 = 3kt + C$ ...(iii). Initially $t = 0, r = 3 \Rightarrow C = 108\pi$. When $t = 3, r = 6 \Rightarrow 864\pi = 9k + 108\pi \Rightarrow k = 84\pi$. Thus, $4\pi r^3 = 252\pi t + 108\pi \Rightarrow r^3 = 63t + 27 \Rightarrow r = (63t + 27)^{1/3}$, which is the required radius of the balloon at time $t$.

{PAGE_31}

## TOPIC 3 | Linear Differential Equation

A differential equation of the form $\dfrac{dy}{dx} + P_1 \cdot y = Q_1$ or $\dfrac{dx}{dy} + P_2 \cdot x = Q_2$, where $P_1, Q_1, P_2, Q_2$ are constants or functions of independent variable $x$ or $y$, is called a linear differential equation. e.g. $\dfrac{dy}{dx} + 3y = 6, \dfrac{dx}{dy} + (\sec y)x = \tan y, \dfrac{dy}{dx} - 3y\cot x = \sin 2x$, etc., are linear differential equations.

### Linear Differential Equation of First Order

A first order differential equation in which the degree of dependent variable and its derivative is one and they do not get multiplied together, is called a linear differential equation of first order. Here, we will study two types of linear differential equations of first order, which are given below.

**Type I** A differential equation of the form $\dfrac{dy}{dx} + Py = Q$, where $P$ and $Q$ are constants or functions of $x$ only. The general solution is given by $y \cdot (IF) = \int Q \cdot (IF)\,dx + C$, where IF = Integrating factor $= e^{\int P\,dx}$.

**Type II** A differential equation of the form $\dfrac{dx}{dy} + Px = Q$, where $P$ and $Q$ are constants or functions of $y$ only. Here, $P = $ coefficient of $x$ and the general solution is $x \cdot (IF) = \int Q \cdot (IF)\,dy + C$, where IF $= e^{\int P\,dy}$.

### Integrating Factor (IF)

Linear differential equations are solved when they are multiplied by a factor, which is called the integrating factor, because by multiplying such a factor, the left hand side of the differential equation becomes the exact differential of some function. For type I differential equation, IF $= e^{\int P\,dx}$. For type II differential equation, IF $= e^{\int P\,dy}$.

EXAMPLE |1| Find the integrating factor of given differential equation $y\,dx - (x + 2y^2)dy = 0$.

Sol. Given differential equation is $y\,dx - (x + 2y^2)dy = 0 \Rightarrow \dfrac{dx}{dy} = \dfrac{x + 2y^2}{y} = \dfrac{x}{y} + 2y \Rightarrow \dfrac{dx}{dy} - \dfrac{1}{y} \cdot x = 2y$, which is of the form $\dfrac{dx}{dy} + Px = Q$. Here, $P = -\dfrac{1}{y}$ and $Q = 2y$.
$$\therefore \text{IF} = e^{\int P\,dy} = e^{\int -\frac{1}{y}dy} = e^{-\log|y|} = e^{\log|y|^{-1}} = y^{-1} = \frac{1}{y}$$

## METHOD TO SOLVE FIRST ORDER LINEAR DIFFERENTIAL EQUATION

To solve a first order linear differential equation, we use the following steps.
I. Express the given differential equation in the form $\dfrac{dy}{dx} + Py = Q$, where $P$ and $Q$ are constants or functions of $x$ only.
II. Find the integrating factor (IF) $= e^{\int P\,dx}$.
III. Write the solution of the given differential equation as $y(IF) = \int (Q \times IF)\,dx + C$.

{PAGE_32}

EXAMPLE |2| Find the general solution of the differential equation $\dfrac{dy}{dx} + (\sec x)y = \tan x, \left(0 \le x < \dfrac{\pi}{2}\right)$. [NCERT; All India 2012]

Sol. Given differential equation is $\dfrac{dy}{dx} + (\sec x)y = \tan x$, which is of the form $\dfrac{dy}{dx} + Py = Q$. Here, $P = \sec x$ and $Q = \tan x$. Now, IF $= e^{\int \sec x\,dx} = e^{\log|\sec x + \tan x|} = \sec x + \tan x$. The solution is
$$y(\sec x + \tan x) = \int \tan x(\sec x + \tan x)dx + C = \sec x + \int (\sec^2 x - 1)dx + C = \sec x + \tan x - x + C$$
which is the required solution.

EXAMPLE |3| Find the general solution of the differential equation $e^x\left(\dfrac{dy}{dx} + 3y\right) = 1$.

Sol. Given differential equation is $\dfrac{dy}{dx} + 3y = e^{-x}$, which is of the form $\dfrac{dy}{dx} + Py = Q$. Here, $P = 3$ and $Q = e^{-x}$. Now, IF $= e^{\int 3\,dx} = e^{3x}$. The solution is
$$ye^{3x} = \int e^{-x} \cdot e^{3x}dx + C = \int e^{2x}dx + C = \frac{e^{2x}}{2} + C$$
which is the required solution.

EXAMPLE |4| Find the general solution of the differential equation $\dfrac{dx}{dy} - \dfrac{x}{y} = 3y^2$.

Sol. The given equation is of the form $\dfrac{dx}{dy} + Px = Q$ with $P = -\dfrac{1}{y}$ and $Q = 3y^2$. Now, IF $= e^{\int -\frac{1}{y}dy} = e^{-\log y} = \dfrac{1}{y}$. The solution is
$$x \cdot \frac{1}{y} = \int 3y^2 \cdot \frac{1}{y}dy + C = \int 3y\,dy + C = \frac{3y^2}{2} + C \Rightarrow x = \frac{3}{2}y^3 + Cy$$
which is the required solution.

EXAMPLE |5| Solve the differential equation $(x^2 - 1)\dfrac{dy}{dx} + 2xy = \dfrac{2}{x^2 - 1}$. [Delhi 2014; All India 2014C]

Sol. On dividing both sides by $(x^2 - 1)$, $\dfrac{dy}{dx} + \dfrac{2x}{x^2 - 1}y = \dfrac{2}{(x^2 - 1)^2}$ ...(i), which is of the form $\dfrac{dy}{dx} + Py = Q$. Here, $P = \dfrac{2x}{x^2 - 1}$ and $Q = \dfrac{2}{(x^2 - 1)^2}$. Now, IF $= e^{\int \frac{2x}{x^2 - 1}dx} = e^{\log|x^2 - 1|} = x^2 - 1$. The solution is
$$y(x^2 - 1) = \int \frac{2}{(x^2 - 1)^2}(x^2 - 1)dx + C = \int \frac{2}{x^2 - 1}dx + C = \log\left|\frac{x - 1}{x + 1}\right| + C$$
which is the required solution.

{PAGE_33}

## TOPIC PRACTICE 3

### OBJECTIVE TYPE QUESTIONS

1. The integrating factor of differential equation $\cos x\dfrac{dy}{dx} + y\sin x = 1$ is
(a) $\cos x$ (b) $\tan x$ (c) $\sec x$ (d) $\sin x$
2. The integrating factor of differential equation $(1 - x^2)\dfrac{dy}{dx} - xy = 1$ is
(a) $-x$ (b) $\dfrac{x}{1 + x^2}$ (c) $\sqrt{1 - x^2}$ (d) $\dfrac{1}{2}\log(1 - x^2)$
3. The solution of $x\dfrac{dy}{dx} + y = e^x$ is
(a) $y = \dfrac{e^x}{x} + \dfrac{k}{x}$ (b) $y = xe^x + cx$ (c) $y = xe^x + k$ (d) $x = \dfrac{e^y}{y} + \dfrac{k}{y}$
4. The general solution of differential equation $\dfrac{dy}{dx} = e^{x^2/2} + xy$ is
(a) $y = Ce^{-x^2/2}$ (b) $y = Ce^{x^2/2}$ (c) $y = (x + C)e^{x^2/2}$ (d) $y = (C - x)e^{x^2/2}$
5. The solution of differential equation $\dfrac{dy}{dx} + \dfrac{y}{x} = \sin x$ is
(a) $x(y + \cos x) = \sin x + C$ (b) $x(y - \cos x) = \sin x + C$ (c) $xy\cos x = \sin x + C$ (d) $x(y + \cos x) = \cos x + C$

### VERY SHORT ANSWER Type Questions

6. Find the integrating factor of the differential equation $\left(\dfrac{e^{-2\sqrt{x}}}{\sqrt{x}} - \dfrac{y}{\sqrt{x}}\right)\dfrac{dx}{dy} = 1$. [Delhi 2015]
7. Find the integrating factor of $x\dfrac{dy}{dx} + 2y = x\cos x$.
8. Find the integrating factor of $y\dfrac{dx}{dy} + x = y^3$.
9. Write the integrating factor of the differential equation $(1 + y^2) + (2xy - \cot y)\dfrac{dy}{dx} = 0$. [All India 2015]

### SHORT ANSWER Type I Questions

10. Find the general solution of the differential equation $\dfrac{dy}{dx} + \dfrac{2y}{x} = x$. [Delhi 2017C]
11. Solve $\dfrac{dy}{dx} + y = \cos x - \sin x$.
12. Solve $\dfrac{dy}{dx} + 2xy = y$.
13. Solve $\dfrac{dy}{dx} - 2y = \cos 3x$.
14. Solve the differential equation $x\dfrac{dy}{dx} + y = x^3$, given that $y = 1$, when $x = 2$.
15. Solve $y\,dx + (x - y^3)dy = 0$.

### SHORT ANSWER Type II Questions

16. Solve $x\dfrac{dy}{dx} - y = \log x$.
17. Solve the differential equation $\cos x \cdot \dfrac{dy}{dx} + 2\sin x \cdot y = \sin x \cdot \cos x$.
18. Solve $\cos^2 x\dfrac{dy}{dx} + y = \tan x$. [NCERT]
19. Solve the differential equation $(1 + x^2)\dfrac{dy}{dx} + y = e^{\tan^{-1}x}$. [All India 2014]
20. Find the general solution of the differential equation $(1 + y^2) + (x - e^{\tan^{-1}y})\dfrac{dy}{dx} = 0$. [Delhi 2016; NCERT Exemplar]
21. Find the general solution of the differential equation $(x + 2y^3)\dfrac{dy}{dx} = y$. [NCERT Exemplar]
22. Solve $(1 + x^2)\dfrac{dy}{dx} + 2xy = \dfrac{1}{1 + x^2}$, where $y = 0$ and $x = 1$. [NCERT; Foreign 2011]
23. Solve $(x^2 + 1)\dfrac{dy}{dx} - 2xy = (x^2 + 2)(x^2 + 1)$. [Delhi 2019]
24. Solve the differential equation $(1 + x^2)dy + 2xy\,dx = \sec^2 x\,dx$.

{PAGE_34}

25. Solve the differential equation $(x\log x)\dfrac{dy}{dx} + y = \dfrac{2}{x}\log x$. [Foreign 2014; Delhi 2010]
26. Solve the differential equation $(y + 3x^2)\dfrac{dx}{dy} = x$. [All India 2013]
27. Find the general solution of $(x + y)\dfrac{dy}{dx} = 1$. [NCERT]
28. Solve the differential equation $(x^2 - 1)\dfrac{dy}{dx} + 2xy = \dfrac{1}{x^2 - 1}$. [NCERT Exemplar]
29. Solve the differential equation $(\tan^{-1}x - y)dx = (1 + x^2)dy$. [All India 2017]
30. Solve the differential equation $(1 + t)\dfrac{dy}{dt} - ty = 1$ and $y(0) = -1$, then show that $y(1) = \dfrac{-1}{2}$. [NCERT Exemplar]
31. Find the particular solution of the differential equation $\dfrac{dy}{dx} = \dfrac{x + y\cos x}{1 + \sin x}$, given that $y = 1$, when $x = 0$. [All India 2019, 2016]
32. Find the equation of a curve passing through the point $(0, 2)$, given that the sum of the coordinates of any point on the curve exceeds the magnitude of the slope of the tangent to the curve at the point by 5. [NCERT]
33. Find the particular solution of the differential equation $\dfrac{dy}{dx} + 2y\tan x = \sin x$, given that $y = 0$ when $x = \dfrac{\pi}{3}$. [Delhi 2015C, 2011C]

### LONG ANSWER Type Questions

34. Solve the differential equation $dy = \cos x(2 - y\csc x)dx$, given that $y = 2$, when $x = \dfrac{\pi}{2}$.
35. Find the particular solution of the differential equation $x\dfrac{dy}{dx} + y(1 + x\cot x) = x$, given that $y = 0$ when $x = \dfrac{\pi}{2}$. [Delhi 2015C, 2011C]
36. Solve the differential equation $\dfrac{dy}{dx} - 3y\cot x = \sin 2x$ and $y = 2$, when $x = \dfrac{\pi}{2}$. [NCERT; All India 2015C]

### HINTS & SOLUTIONS

1. (c) Given differential equation is $\cos x\dfrac{dy}{dx} + y\sin x = 1$. On dividing both sides by $\cos x$, $\dfrac{dy}{dx} + y\tan x = \sec x$, which is of the form $\dfrac{dy}{dx} + Py = Q$. Here, $P = \tan x$.
$$\therefore \text{IF} = e^{\int \tan x\,dx} = e^{\log|\sec x|} = \sec x$$
2. (c) Given differential equation is $(1 - x^2)\dfrac{dy}{dx} - xy = 1$. On dividing by $(1 - x^2)$, $\dfrac{dy}{dx} - \dfrac{xy}{1 - x^2} = \dfrac{1}{1 - x^2}$. Here, $P = \dfrac{-x}{1 - x^2}$. Put $1 - x^2 = t$:
$$\text{IF} = e^{\int \frac{-x}{1 - x^2}dx} = e^{\frac{1}{2}\log|1 - x^2|} = \sqrt{1 - x^2}$$

{PAGE_35}

3. (a) Given that $x\dfrac{dy}{dx} + y = e^x \Rightarrow \dfrac{dy}{dx} + \dfrac{y}{x} = \dfrac{e^x}{x}$, which is linear. IF $= e^{\int\frac{1}{x}dx} = x$. The solution is $yx = \int \dfrac{e^x}{x} \cdot x\,dx + C = e^x + C \Rightarrow y = \dfrac{e^x}{x} + \dfrac{k}{x}$.
4. (c) Given $\dfrac{dy}{dx} = e^{x^2/2} + xy \Rightarrow \dfrac{dy}{dx} - xy = e^{x^2/2}$. Here $P = -x, Q = e^{x^2/2}$. IF $= e^{\int -x\,dx} = e^{-x^2/2}$. The solution is $y e^{-x^2/2} = \int e^{x^2/2} \cdot e^{-x^2/2}dx + C = x + C \Rightarrow y = (x + C)e^{x^2/2}$.
5. (a) Given $\dfrac{dy}{dx} + \dfrac{y}{x} = \sin x$, linear with $P = \dfrac{1}{x}, Q = \sin x$. IF $= x$. The solution is $xy = \int x\sin x\,dx + C = -x\cos x + \sin x + C \Rightarrow x(y + \cos x) = \sin x + C$.
6. The given equation can be rewritten as $\dfrac{dy}{dx} + \dfrac{y}{\sqrt{x}} = \dfrac{e^{-2\sqrt{x}}}{\sqrt{x}}$, linear with $P = \dfrac{1}{\sqrt{x}}$. IF $= e^{\int\frac{1}{\sqrt{x}}dx} = e^{2\sqrt{x}}$.
7. Solve as Question 6. [Ans. $x^2$]
8. Similar as Example 1. [Ans. $y$]
9. The given equation can be rewritten as $\dfrac{dx}{dy} + \dfrac{2y}{1 + y^2}x = \dfrac{\cot y}{1 + y^2}$, linear with $P = \dfrac{2y}{1 + y^2}$. Put $1 + y^2 = t$: IF $= e^{\int\frac{2y}{1 + y^2}dy} = e^{\log(1 + y^2)} = 1 + y^2$.
10. Hint (i) IF $= e^{\int\frac{2}{x}dx} = x^2$. (ii) Solution: $yx^2 = \int x \cdot x^2 dx + C$. [Ans. $y = \dfrac{x^2}{4} + \dfrac{C}{x^2}$]
11. Hint (i) IF $= e^x$. (ii) Write as $e^x\dfrac{dy}{dx} + e^x y = e^x(\cos x - \sin x)$ to simplify. [Ans. $ye^x = e^x\cos x + C$]
12. Given $\dfrac{dy}{dx} + 2xy = y \Rightarrow \dfrac{dy}{dx} + (2x - 1)y = 0$, linear with $P = (2x - 1)$ and $Q = 0$.

{PAGE_36}

(Solution 12 continued.) IF $= e^{\int(2x - 1)dx} = e^{x^2 - x}$ and the solution is $y \cdot e^{x^2 - x} = \int 0 \cdot e^{x^2 - x}dx + C = C \Rightarrow y = Ce^{x - x^2}$.
13. Hint (i) IF $= e^{\int -2dx} = e^{-2x}$. (ii) For simplifying, evaluate $I = \int e^{-2x}\cos 3x\,dx$ by parts twice (solving for $I$). [Ans. $y = \dfrac{e^{-2x}}{13}(3\sin 3x - 2\cos 3x) + Ce^{2x}$]
14. Similar as Question 10. [Ans. $y = \dfrac{x^3}{4} - \dfrac{2}{x}$]
15. Hint (i) Write the given equation as $\dfrac{dx}{dy} + \dfrac{x}{y} = y^2$. (ii) Similar as Example 4. [Ans. $xy = \dfrac{y^4}{4} + C$]
16. Given differential equation is $x\dfrac{dy}{dx} - y = \log x \Rightarrow \dfrac{dy}{dx} - \dfrac{y}{x} = \dfrac{\log x}{x}$, linear with $P = -\dfrac{1}{x}, Q = \dfrac{\log x}{x}$. IF $= e^{\int -\frac{1}{x}dx} = \dfrac{1}{x}$. The solution is $\dfrac{y}{x} = \int \dfrac{\log x}{x^2}dx + C$ ...(i). Put $\log x = t$ (so $x = e^t$):
$$\frac{y}{x} = \int t e^{-t}dt + C = -te^{-t} - e^{-t} + C = -\frac{\log x}{x} - \frac{1}{x} + C \Rightarrow y = -(\log x + 1) + Cx$$
which is the required solution.
17. Given differential equation is $\cos x\dfrac{dy}{dx} + 2\sin x \cdot y = \sin x \cdot \cos x \Rightarrow \dfrac{dy}{dx} + 2\tan x \cdot y = \sin x$ ...(i), linear with $P = 2\tan x, Q = \sin x$. IF $= e^{\int 2\tan x\,dx} = e^{2\log|\sec x|} = \sec^2 x$.
18. Hint (i) IF $= e^{\int \sec^2 x\,dx} = e^{\tan x}$. (ii) Put $\tan x = t$ to evaluate $\int \tan x\sec^2 x\,e^{\tan x}dx$. [Ans. $y \cdot e^{\tan x} = e^{\tan x}(\tan x - 1) + C$]

{PAGE_37}

19. Hint Write the given equation as $\dfrac{dy}{dx} + \dfrac{y}{1 + x^2} = \dfrac{e^{\tan^{-1}x}}{(1 + x^2)}$. IF $= e^{\int\frac{1}{1 + x^2}dx} = e^{\tan^{-1}x}$. [Ans. $ye^{\tan^{-1}x} = \dfrac{e^{2\tan^{-1}x}}{2} + C$]
20. Given $(1 + y^2) + (x - e^{\tan^{-1}y})\dfrac{dy}{dx} = 0 \Rightarrow \dfrac{dx}{dy} + \dfrac{x}{1 + y^2} = \dfrac{e^{\tan^{-1}y}}{1 + y^2}$, linear with $P = \dfrac{1}{1 + y^2}$. IF $= e^{\tan^{-1}y}$. The solution is $x e^{\tan^{-1}y} = \int \dfrac{(e^{\tan^{-1}y})^2}{1 + y^2}dy + C_1$. Put $\tan^{-1}y = t$: $x e^{\tan^{-1}y} = \dfrac{1}{2}e^{2t} + C_1 \Rightarrow 2x e^{\tan^{-1}y} = e^{2\tan^{-1}y} + C$.
21. Similar as Example 4. [Ans. $x = y^3 + Cy$]
22. Hint The solution is $y(1 + x^2) = \tan^{-1}x + C$ ...(i). Given $y = 0, x = 1$: $0 = \dfrac{\pi}{4} + C \Rightarrow C = -\dfrac{\pi}{4}$. [Ans. $(1 + x^2)y = \tan^{-1}x - \dfrac{\pi}{4}$]
23. Hint (i) Here, $P = \dfrac{-2x}{x^2 + 1}$ and $Q = x^2 + 2$. (ii) The solution is $\dfrac{y}{x^2 + 1} = \int \left[1 + \dfrac{1}{x^2 + 1}\right]dx + C$. [Ans. $y = (1 + x^2)[x + \tan^{-1}x + C]$]
24. Hint (i) Rewrite as $\dfrac{dy}{dx} + \dfrac{2x}{1 + x^2}y = \dfrac{\sec^2 x}{1 + x^2}$ with $P = \dfrac{2x}{1 + x^2}, Q = \dfrac{\sec^2 x}{1 + x^2}$. (ii) IF $= 1 + x^2$. [Ans. $y(1 + x^2) = \tan x + C$]
25. Hint Rewrite as $\dfrac{dy}{dx} + \dfrac{y}{x\log x} = \dfrac{2}{x^2}$. IF $= e^{\int\frac{1}{x\log x}dx} = e^{\log|\log x|} = \log x$. So $y\log x = \int \dfrac{2}{x^2}\log x\,dx + C$. [Ans. $y\log x = -\dfrac{2}{x}(\log x + 1) + C$]
26. Hint Write the given equation as $\dfrac{dy}{dx} - \dfrac{y}{x} = 3x$ and solve it. [Ans. $y = 3x^2 + Cx$]
27. Hint Write the given equation as $\dfrac{dx}{dy} - x = y$ and solve it. [Ans. $x = -(1 + y) + Ce^y$, i.e. $x + y + 1 = Ce^y$]
28. Similar as Example 5. [Ans. $(x^2 - 1)y = \dfrac{1}{2}\log\left|\dfrac{x - 1}{x + 1}\right| + C$]

{PAGE_38}

29. Given, $(\tan^{-1}x - y)dx = (1 + x^2)dy \Rightarrow \dfrac{dy}{dx} + \dfrac{1}{1 + x^2}y = \dfrac{\tan^{-1}x}{1 + x^2}$ ...(i), linear with $P = \dfrac{1}{1 + x^2}, Q = \dfrac{\tan^{-1}x}{1 + x^2}$. IF $= e^{\tan^{-1}x}$. The solution is $y e^{\tan^{-1}x} = \int \dfrac{\tan^{-1}x}{1 + x^2}e^{\tan^{-1}x}dx + C$. Put $\tan^{-1}x = t$: $\int t e^t dt = e^t(t - 1)$, so $y e^{\tan^{-1}x} = e^{\tan^{-1}x}(\tan^{-1}x - 1) + C$.
30. Given $(1 + t)\dfrac{dy}{dt} - ty = 1 \Rightarrow \dfrac{dy}{dt} - \dfrac{t}{1 + t}y = \dfrac{1}{1 + t}$, with $P = \dfrac{-t}{1 + t}$. IF $= e^{\int\frac{-t}{1 + t}dt} = e^{-t + \log|1 + t|} = (1 + t)e^{-t}$. The solution is $y(1 + t)e^{-t} = \int e^{-t}dt + C = -e^{-t} + C$ ...(i). Given $y = -1$ when $t = 0$: $(-1)(1)(1) = -1 + C \Rightarrow C = 0$. Thus $y = \dfrac{-1}{1 + t}$, so $y(1) = \dfrac{-1}{2}$. Hence proved.
31. Given $\dfrac{dy}{dx} = \dfrac{x + y\cos x}{1 + \sin x} \Rightarrow \dfrac{dy}{dx} - \dfrac{\cos x}{1 + \sin x}y = \dfrac{x}{1 + \sin x}$, linear with $P = \dfrac{-\cos x}{1 + \sin x}, Q = \dfrac{x}{1 + \sin x}$. Put $1 + \sin x = t$: IF $= e^{-\int\frac{1}{t}dt} = \dfrac{1}{1 + \sin x}$. The general solution is $\dfrac{y}{1 + \sin x} = \int \dfrac{x}{(1 + \sin x)^2}dx + C$, from which (using $y = 1$ at $x = 0$) the required particular solution is obtained.
32. Let $(x, y)$ be a point on the curve. According to the question, $x + y = \dfrac{dy}{dx} + 5 \Rightarrow \dfrac{dy}{dx} - y = x - 5$, linear with $P = -1, Q = x - 5$. IF $= e^{-x}$. The solution is $y e^{-x} = \int (x - 5)e^{-x}dx + C$ (by integration by parts).

{PAGE_39}

(Solution 32 continued.) $y e^{-x} = -(x - 5)e^{-x} - e^{-x} + C$ ...(ii). Since the curve passes through $(0, 2)$: $2 = 5 - 1 + C \Rightarrow C = -2$. Thus $y = 4 - x - 2e^x$, which is the required equation of the curve.
33. Given differential equation is $\dfrac{dy}{dx} + 2y\tan x = \sin x$, linear with $P = 2\tan x, Q = \sin x$. IF $= e^{\int 2\tan x\,dx} = \sec^2 x$. The solution is $y\sec^2 x = \int \sin x\sec^2 x\,dx + C$. Put $\cos x = t$: $y\sec^2 x = \sec x + C \Rightarrow y = \cos x + C\cos^2 x$. Given $y = 0$ when $x = \dfrac{\pi}{3}$: $0 = \dfrac{1}{2} + C \cdot \dfrac{1}{4} \Rightarrow C = -2$. Thus $y = \cos x - 2\cos^2 x$.
34. Given $dy = \cos x(2 - y\csc x)dx \Rightarrow \dfrac{dy}{dx} = 2\cos x - y\cot x \Rightarrow \dfrac{dy}{dx} + y\cot x = 2\cos x$, linear with $P = \cot x, Q = 2\cos x$. IF $= e^{\int\cot x\,dx} = \sin x$. The solution is $y\sin x = \int 2\cos x\sin x\,dx + C = \int \sin 2x\,dx + C = \dfrac{-\cos 2x}{2} + C$ ...(i). Given $y = 2$ when $x = \dfrac{\pi}{2}$: $2 = \dfrac{1}{2} + C \Rightarrow C = \dfrac{3}{2}$. Thus $y\sin x = \dfrac{-\cos 2x}{2} + \dfrac{3}{2}$.
35. Given differential equation is $x\dfrac{dy}{dx} + y(1 + x\cot x) = x$. On dividing both sides by $x$, $\dfrac{dy}{dx} + \dfrac{(1 + x\cot x)}{x}y = 1$, linear with $P = \dfrac{1 + x\cot x}{x} = \dfrac{1}{x} + \cot x$ and $Q = 1$.

{PAGE_40}

(Solution 35 continued.) IF $= e^{\int\left(\frac{1}{x} + \cot x\right)dx} = e^{\log|x\sin x|} = x\sin x$. The solution is $y(x\sin x) = \int x\sin x\,dx + C = -x\cos x + \sin x + C$ ...(i). Given $y = 0$ when $x = \dfrac{\pi}{2}$: $0 = 0 + 1 + C \Rightarrow C = -1$. Thus, $y(x\sin x) = -x\cos x + \sin x - 1$.
36. Given $\dfrac{dy}{dx} - 3y\cot x = \sin 2x$, linear with $P = -3\cot x, Q = \sin 2x$. IF $= e^{\int -3\cot x\,dx} = (\sin x)^{-3} = \dfrac{1}{\sin^3 x}$. The solution is $\dfrac{y}{\sin^3 x} = \int \dfrac{2\sin x\cos x}{\sin^3 x}dx + C = 2\int \dfrac{\cos x}{\sin^2 x}dx + C$. Put $\sin x = t$: $\dfrac{y}{\sin^3 x} = \dfrac{-2}{\sin x} + C \Rightarrow y = -2\sin^2 x + C\sin^3 x$ ...(i). Given $y = 2$ when $x = \dfrac{\pi}{2}$: $2 = -2 + C \Rightarrow C = 4$. Thus, $y = 4\sin^3 x - 2\sin^2 x$.
37. Similar as Question 35 (with $\dfrac{dy}{dx} + y\cot x = 4x\csc x$). [Ans. $y\sin x = 2x^2 - \dfrac{\pi^2}{2}$, i.e. $y = 2x^2\csc x - \dfrac{\pi^2}{2}\csc x$]
38. Given $(1 + x^2)\dfrac{dy}{dx} + 2xy = \sqrt{x^2 + 4} \Rightarrow \dfrac{dy}{dx} + \dfrac{2x}{1 + x^2}y = \dfrac{\sqrt{x^2 + 4}}{1 + x^2}$, linear with $P = \dfrac{2x}{1 + x^2}, Q = \dfrac{\sqrt{x^2 + 4}}{1 + x^2}$. IF $= e^{\int\frac{2x}{1 + x^2}dx} = (1 + x^2)$. The solution is $y(1 + x^2) = \int \sqrt{x^2 + 4}\,dx + C = \dfrac{x}{2}\sqrt{x^2 + 4} + 2\log\left|x + \sqrt{x^2 + 4}\right| + C$.
39. Given $x\dfrac{dy}{dx} - y = x\cos x + \sin x \Rightarrow \dfrac{dy}{dx} - \dfrac{y}{x} = \cos x + \dfrac{\sin x}{x}$, linear with $P = -\dfrac{1}{x}$. IF $= \dfrac{1}{x}$.

{PAGE_41}

(Solution 39 continued.) IF $= e^{\int\frac{-1}{x}dx} = \dfrac{1}{x}$. The solution gives $\dfrac{y}{x} = \sin x + C \Rightarrow y = x\sin x + Cx$, which is the required solution.
40. Hint Write the given differential equation as $\dfrac{dy}{dx} - \dfrac{2xy}{(x^2 + 1)} = (x^2 + 1)$. IF $= e^{\int\frac{-2x}{x^2 + 1}dx} = \dfrac{1}{x^2 + 1}$. [Ans. $y = (x^2 + 1)(x + C)$]
41. Given differential equation $(\tan^{-1}y - x)dy = (1 + y^2)dx \Rightarrow \dfrac{dx}{dy} + \dfrac{1}{1 + y^2}x = \dfrac{\tan^{-1}y}{1 + y^2}$, linear with $P = \dfrac{1}{1 + y^2}, Q = \dfrac{\tan^{-1}y}{1 + y^2}$. IF $= e^{\tan^{-1}y}$. The solution is $x e^{\tan^{-1}y} = \int \dfrac{\tan^{-1}y}{1 + y^2}e^{\tan^{-1}y}dy + C$. Put $t = \tan^{-1}y$: $x e^{\tan^{-1}y} = (\tan^{-1}y - 1)e^{\tan^{-1}y} + C$ ...(i). Given $x = 1$ when $y = 0$: $1 = -1 + C \Rightarrow C = 2$. Thus, $x e^{\tan^{-1}y} = (\tan^{-1}y - 1)e^{\tan^{-1}y} + 2$, which is the required particular solution.
42. Hint Write the given differential equation as $\dfrac{dx}{dy} + \dfrac{2}{y}x = y\,e^{-y}$, linear with $P = \dfrac{2}{y}$, IF $= y^2$. [Ans. $xy^2 = -e^{-y}(y^2 + 2y + 2) + C$]
43. Given differential equation is $(1 + x^2)dy + 2xy\,dx = \cot x\,dx \Rightarrow \dfrac{dy}{dx} + \dfrac{2x}{1 + x^2}y = \dfrac{\cot x}{1 + x^2}$, linear with $P = \dfrac{2x}{1 + x^2}$. IF $= 1 + x^2$.

{PAGE_42}

(Solution 43 continued.) IF $= e^{\int\frac{2x}{1 + x^2}dx} = 1 + x^2$. The solution is $y(1 + x^2) = \int \dfrac{\cot x}{1 + x^2}(1 + x^2)dx + C = \int \cot x\,dx + C = \log|\sin x| + C \Rightarrow y = \dfrac{\log|\sin x|}{1 + x^2} + \dfrac{C}{1 + x^2}$, which is the required solution.
44. Hint Write the given differential equation as $\dfrac{dx}{dy} + (\cot y)x = \cos y$, linear with $P = \cot y$, IF $= \sin y$. [Ans. $x\sin y = \dfrac{1}{2}\sin^2 y + C$]
45. Given, $\dfrac{dv}{dt} = g\cos\alpha - kv \Rightarrow \dfrac{dv}{dt} + kv = g\cos\alpha$, linear with $P = k, Q = g\cos\alpha$. IF $= e^{kt}$. The solution is $v \cdot e^{kt} = g\cos\alpha\int e^{kt}dt + C = \dfrac{g\cos\alpha \cdot e^{kt}}{k} + C$ ...(i). Given $v = 0$ when $t = 0$: $0 = \dfrac{g\cos\alpha}{k} + C \Rightarrow C = \dfrac{-g\cos\alpha}{k}$. Thus, $v = \dfrac{g\cos\alpha}{k}(1 - e^{-kt})$, which is the required expression.

{PAGE_43}

## SUMMARY

- **Differential Equation** An equation involving independent variable (variables), dependent variable and derivative (derivatives) of dependent variable with respect to independent variable (variables) is called a differential equation.
- **Ordinary Differential Equation** A differential equation involving derivatives of the dependent variable with respect to only one independent variable is called an ordinary differential equation.
- **Order of a Differential Equation** The order of the highest order derivative of the dependent variable with respect to the independent variable involved in the given differential equation, is called the order of a differential equation.
- **Degree of a Differential Equation** The highest power (positive integral index) of the highest order derivative involved in a differential equation, when it is written as a polynomial in derivatives, is called the degree of a differential equation.
- **General Solution** If the solution of a differential equation of order $n$ contains $n$ arbitrary constants, then it is called the general solution.
- **Particular Solution** The solution obtained from the general solution by giving particular values to the arbitrary constants, is called a particular solution.
- **Variable Separable Form** A first order-first degree differential equation of the form $\dfrac{dy}{dx} = h(y) \cdot g(x)$ can be solved by separating the variables and then integrating both sides, i.e. $\int \dfrac{1}{h(y)}dy = \int g(x)dx + C$.
- **Homogeneous Function** A function $F(x, y)$ is said to be a homogeneous function of degree $n$, if $F(x, y) = x^n g\left(\dfrac{y}{x}\right)$ or $y^n h\left(\dfrac{x}{y}\right)$.
- **Homogeneous Differential Equation** A differential equation of the form $\dfrac{dy}{dx} = F(x, y)$ is called a homogeneous differential equation, if $F(x, y)$ is a homogeneous function of degree zero.
- **Solution of Homogeneous Differential Equation** If $F(x, y)$ is a homogeneous function of degree zero, then put $y = vx$ and $\dfrac{dy}{dx} = v + x\dfrac{dv}{dx}$ in the given differential equation. After separating the variables, integrate both sides to get the required solution.
- **Linear Differential Equation** A first order differential equation in which the degree of dependent variable and its derivative is one and they do not get multiplied together, is called a linear differential equation.
- **Type I** A differential equation of the form $\dfrac{dy}{dx} + Py = Q$, where $P$ and $Q$ are constants or functions of $x$ only. Its solution is $y \cdot (IF) = \int Q \cdot (IF)\,dx + C$, where IF $= e^{\int P\,dx}$.
- **Type II** A differential equation of the form $\dfrac{dx}{dy} + Px = Q$, where $P$ and $Q$ are constants or functions of $y$ only. Its solution is $x \cdot (IF) = \int Q \cdot (IF)\,dy + C$, where IF $= e^{\int P\,dy}$.

{PAGE_44}

## CHAPTER PRACTICE

### OBJECTIVE TYPE QUESTIONS

1. If $m$ and $n$ are the order and degree of the differential equation $\left(\dfrac{d^2y}{dx^2}\right)^5 + 4\dfrac{\left(\dfrac{d^2y}{dx^2}\right)^3}{\dfrac{d^3y}{dx^3}} + \dfrac{d^3y}{dx^3} = x^2 - 1$, then
(a) $m = 3, n = 3$ (b) $m = 3, n = 2$ (c) $m = 3, n = 5$ (d) $m = 3, n = 1$
2. The order of the differential equation satisfying $\sqrt{1 - x^2} + \sqrt{1 - y^2} = a(x - y)$ is
(a) 1 (b) 2 (c) 3 (d) None of these
3. If $y = e^{-x}(A\cos x + B\sin x)$, then $y$ is a solution of
(a) $\dfrac{d^2y}{dx^2} + 2\dfrac{dy}{dx} = 0$ (b) $\dfrac{d^2y}{dx^2} - 2\dfrac{dy}{dx} + 2y = 0$ (c) $\dfrac{d^2y}{dx^2} + 2\dfrac{dy}{dx} + 2y = 0$ (d) $\dfrac{d^2y}{dx^2} + 2y = 0$
4. The solution of differential equation $x\,dy - y\,dx = 0$ represents
(a) a rectangular hyperbola (b) parabola whose vertex is at origin (c) straight line passing through origin (d) a circle whose centre is at origin
5. The solution of $\dfrac{dy}{dx} - y = 1, y(0) = 1$ is given by
(a) $xy = -e^x$ (b) $xy = -e^{-x}$ (c) $xy = -1$ (d) $y = 2e^x - 1$
6. The differential equation $y\dfrac{dy}{dx} + x = C$ represents
(a) family of hyperbolas (b) family of parabolas (c) family of ellipses (d) family of circles
7. The integrating factor of differential equation $\dfrac{dy}{dx} + y\tan x - \sec x = 0$ is
(a) $\cos x$ (b) $\sec x$ (c) $e^{\cos x}$ (d) $e^{\sec x}$
8. If $\dfrac{dy}{dx} = y + 3 > 0$ and $y(0) = 2$, then $y(\ln 2)$ is equal to
(a) 5 (b) 13 (c) $-2$ (d) 7
9. The integrating factor of differential equation $\dfrac{dy}{dx} + y = \dfrac{1 + y}{x}$ is
(a) $\dfrac{x}{e^x}$ (b) $\dfrac{e^x}{x}$ (c) $xe^x$ (d) $e^x$
10. The solution of $\dfrac{dy}{dx} + y = e^{-x}, y(0) = 0$ is
(a) $y = e^x(x - 1)$ (b) $y = xe^{-x}$ (c) $y = xe^{-x} + 1$ (d) $y = (x + 1)e^{-x}$

### VERY SHORT ANSWER Type Questions

Directions (Q. Nos. 11-14) Find the order and degree of the following differential equations.
11. $\dfrac{d^4y}{dx^4} + \sin\left(\dfrac{d^3y}{dx^3}\right) = 0$ [NCERT]
12. $\dfrac{d^2y}{dx^2} = \sqrt{1 + \left(\dfrac{dy}{dx}\right)^2}$
13. $x\dfrac{dy}{dx} + \dfrac{2}{(dy/dx)} = y^2$
14. $x^2\left(\dfrac{d^2y}{dx^2}\right)^2 + x\left(\dfrac{dy}{dx}\right)^4 = 0$ [Delhi 2019]
15. Find the order and the degree of the differential equation $x^2\dfrac{d^2y}{dx^2} = \left[1 + \left(\dfrac{dy}{dx}\right)^2\right]^4$. [Delhi 2019]

Directions (Q. Nos. 16-19) Solve the following differential equations.
16. $y\dfrac{dy}{dx} = 1, y \neq 1$
17. $\dfrac{dy}{dx} = \dfrac{y(x + 1)}{x}$
18. $\dfrac{dy}{dx} = 2^{y - x}$ [NCERT Exemplar]

{PAGE_45}

19. $\sqrt{a + x}\dfrac{dy}{dx} + x = 0$
20. Write the general solution of differential equation $\dfrac{dy}{dx} = \dfrac{y}{x}$.
21. Find the integrating factor of the differential equation $x\dfrac{dy}{dx} - y = 2x^2$.
22. Find the integrating factor of the differential equation $(1 - y^2)\dfrac{dx}{dy} + yx = ay, -1 < y < 1$.
23. Write the integrating factor of $\dfrac{dy}{dx} - \dfrac{1}{(1 + x)}y = (1 + x)e^x$.
24. Write the integrating factor of the differential equation $\sqrt{x}\dfrac{dy}{dx} + y = e^{-2\sqrt{x}}$. [All India 2015C]

### SHORT ANSWER Type I Questions

25. State whether $y = e^{-x}(x + a)$ is a solution of differential equation $\dfrac{dy}{dx} + y = e^{-x}$.
26. Show that the function $y = (A + Bx)e^{3x}$ is a solution of the equation $\dfrac{d^2y}{dx^2} - 6\dfrac{dy}{dx} + 9y = 0$.
27. Show that the function $\phi$, defined by $\phi(x) = \cos x, (x \in R)$, satisfies the initial value problem $\dfrac{d^2y}{dx^2} + y = 0, y(0) = 1, y'(0) = 0$.
28. Show that $y = Cx + \dfrac{a}{C}$ is a solution of differential equation $y = x\dfrac{dy}{dx} + \dfrac{a}{\left(\frac{dy}{dx}\right)}$, where $C$ is a parameter.
29. Prove that $xy = ae^x + be^{-x} + x^2$ is the general solution of the differential equation $x\dfrac{d^2y}{dx^2} + 2\dfrac{dy}{dx} - xy + x^2 - 2 = 0$.
30. Write the solution of differential equation $(e^x + e^{-x})dy = (e^x - e^{-x})dx$.
31. If $\dfrac{dy}{dx} = ye^x$ and $x = 0, y = e$, then find the value of $y$, when $x = 1$. [NCERT Exemplar]
32. Solve $2(y + 3) - xy\dfrac{dy}{dx} = 0$, given that $y(1) = -2$. [NCERT Exemplar]
33. Solve the differential equation $\dfrac{dy}{dx} = y\sin 2x$, given that $y(0) = 1$.
34. Solve the initial value problem $dy = e^{2x + y}dx, y(0) = 0$.
35. Show that the given differential equation is homogeneous and solve it $y' = \dfrac{x + y}{x}$. [NCERT]
36. Find the integrating factor of the differential equation $\dfrac{dy}{dx} + y = \dfrac{1 + y}{x}$. [All India 2017C]
37. Find the general solution of the differential equation $\dfrac{dy}{dx} + 2y = e^{3x}$. [Delhi 2017C]
38. Find the equation of that curve whose tangent at any point on it has slope equal to $y + 2x$.

### SHORT ANSWER Type II Questions

Directions (Q. Nos. 39-51) Solve each of the following differential equations.
39. $x\cos y\,dy = (xe^x\log x + e^x)dx$ [Delhi 2011]
40. $(1 + y^2)(1 + \log x)dx + x\,dy = 0$ [Delhi 2011]
41. $\dfrac{dy}{dx} + \dfrac{1 + \cos 2y}{1 - \cos 2x} = 0$
42. $(1 + e^{2x})dy + (1 + y^2)e^x dx = 0$, given $y = 1$, when $x = 0$. [NCERT; Foreign 2011; Delhi 2010]
43. $(x + 1)\dfrac{dy}{dx} = 2e^{-y} - 1, y = 0$, when $x = 0$. [Delhi 2020]
44. $2xy\,dx + (x^2 + 2y^2)dy = 0$ [Hint Put $y = vx$]
45. $(x^2 - yx^2)dy + (y^2 + x^2y^2)dx = 0$ [Delhi 2010]
46. $x\,dy - y\,dx = \sqrt{x^2 + y^2}\,dx$ [NCERT; All India 2011; Delhi 2019, 2016C]
47. $x\,dy - (2y + 2x^4 + x^2)dx = 0$
48. $\dfrac{dy}{dx} - y = \sin x$ [All India 2017]
49. $(1 + x^2)\dfrac{dy}{dx} - x = 2\tan^{-1}x$
50. $x\,dy - (y + 2x^2)dx = 0$ [All India 2011]

{PAGE_46}

51. $y\,dx - (x + 2y^2)dy = 0$ [All India 2017]
52. Show that the family of curves for which $\dfrac{dy}{dx} = \dfrac{x^2 + y^2}{2xy}$, is given by $x^2 - y^2 = cx$. [Delhi 2017] **Or** Find the general solution of the differential equation $2xy\dfrac{dy}{dx} = x^2 + y^2$. [All India 2017C]
53. Solve $(1 + x^2)\dfrac{dy}{dx} + 2xy - 4x^2 = 0$ subject to the initial condition $y(0) = 0$. [Delhi 2019, 2016C]
54. Solve the differential equation $x\dfrac{dy}{dx} = y - x\tan\left(\dfrac{y}{x}\right)$. [All India 2019]
55. Find the particular solution of the differential equation $\dfrac{dy}{dx} = \dfrac{1 + y^2}{1 + x^2}$, given that $y(0) = \sqrt{3}$. [All India 2017C]
56. Find the particular solution of the differential equation $2xy + y^2 - 2x^2\dfrac{dy}{dx} = 0, y = 2$, when $x = 1$. [NCERT; All India 2017C]

### LONG ANSWER Type Questions

57. Solve the differential equation $\dfrac{dy}{dx} = \dfrac{e^x(\sin^2 x + \sin 2x)}{y(2\log y + 1)}$.
58. Solve the differential equation $\dfrac{dy}{dx} = 1 + x + y^2 + xy^2$, when $y = 0, x = 0$. [NCERT Exemplar]
59. Solve $x^2\dfrac{dy}{dx} = x^2 + xy + y^2$. [NCERT Exemplar]
60. Solve $x^2\dfrac{dy}{dx} - xy = 1 + \cos\left(\dfrac{y}{x}\right), x \neq 0$ and $x = 1, y = \dfrac{\pi}{2}$. [NCERT Exemplar]
61. Find the equation of a curve passing through the point $\left(1, \dfrac{\pi}{4}\right)$, if the slope of the tangent to the curve at any point $P(x, y)$ is $\dfrac{y}{x} - \cos^2\dfrac{y}{x}$. [NCERT Exemplar]
62. Solve the differential equation $x\dfrac{dy}{dx} - ay = x + 1$.
63. Find the particular solution of the differential equation $(1 + x^2)\dfrac{dy}{dx} = e^{m\tan^{-1}x} - y$, given that $y = 1$, when $x = 0$. [All India 2015]
64. Solve the initial value problem $y - x\dfrac{dy}{dx} = 2\left(1 + x^2\dfrac{dy}{dx}\right), y(1) = 1$.
65. Show that the differential equation $(x^2 + xy)dy = (x^2 + y^2)dx$ is homogeneous and solve it. [NCERT]
66. Show that the differential equation $(y^2 - x^2)dy = 3xy\,dx$ is homogeneous and solve it.
67. Solve the differential equation $(1 + e^{x/y})dx + e^{x/y}\left(1 - \dfrac{x}{y}\right)dy = 0$. [NCERT]
68. Solve the differential equation $x^2 dy + y(x + y)dx = 0$, given that $y = 1$, when $x = 1$.
69. Solve the initial value problem $(xe^{y/x} + y)dx = x\,dy, y(1) = 1$.
70. Solve $y + \dfrac{d}{dx}(xy) = x(\sin x + \log x)$. [NCERT Exemplar]

{PAGE_47}

71. Find the general solution of the differential equation $(1 + \tan y)(dx - dy) + 2x\,dy = 0$. [NCERT Exemplar]
72. Find the particular solution of the differential equation $(1 - x^2)\dfrac{dy}{dx} - xy = x^2$, given that $y = 2$, when $x = 0$.
73. Find the general solution of the differential equation $x\dfrac{dy}{dx} - y = (x + 1)e^{-x}$, given that $y = 0$, when $x = 1$.

### CASE BASED Questions

74. A veterinary doctor was examining a sick cat brought by a pet lover. When it was brought to the hospital, it was already dead. The pet lover wanted to find its time of death. He took the temperature of the cat at 11.30 pm which was 94.6°F. He took the temperature again after 1 h; the temperature was lower than the first observation. It was 93.4°F. The room in which the cat was put is always at 70°F. The normal temperature of the cat is taken as 98.6°F when it was alive. The doctor estimated the time of death using Newton's law of cooling which is governed by the differential equation $\dfrac{dT}{dt} \propto (T - 70)$, where 70°F is the room temperature and $T$ is the temperature of the object at time $t$. Substituting the two different observations of $T$ and $t$ in the solution of the differential equation $\dfrac{dT}{dt} = k(T - 70)$ where $k$ is a constant of proportion, time of death is calculated. [CBSE Question Bank]
(i) State the degree of the above given differential equation.
(ii) Which method of solving a differential equation helped in calculation of the time of death? (a) Variable separable method (b) Solving homogeneous differential equation (c) Solving linear differential equation (d) All of the above
(iii) If the temperature was measured 2 h after 11.30 pm, will the time of death change? (Yes/No)
(iv) The solution of the differential equation $\dfrac{dT}{dt} = k(T - 70)$ is given by (a) $\log|T - 70| = kt + C$ (b) $\log|T - 70| = \log|kt| + C$ (c) $T - 70 = kt + C$ (d) $T - 70 = kt + C$
(v) If $t = 0$ when $T$ is 72, then the value of $C$ is (a) $-2$ (b) 0 (c) 2 (d) $\log 2$

75. Polio drops are delivered to 50K children in a district. The rate at which polio drops are given is directly proportional to the number of children who have not been administered the drops. By the end of 2nd week half the children have been given the polio drops. How many will have been given the drops by the end of 3rd week can be estimated using the solution to the differential equation $\dfrac{dy}{dx} = k(50 - y)$ where $x$ denotes the number of weeks and $y$ the number of children who have been given the drops. [CBSE Question Bank]
(i) State the order of the above given differential equation.
(ii) Which method of solving a differential equation can be used to solve $\dfrac{dy}{dx} = k(50 - y)$? (a) Variable separable method (b) Solving homogeneous differential equation (c) Solving linear differential equation (d) All of the above

{PAGE_48}

(75 continued.) (iii) The solution of the differential equation $\dfrac{dy}{dx} = k(50 - y)$ is given by (a) $\log|50 - y| = kx + C$ (b) $-\log|50 - y| = kx + C$ (c) $\log|50 - y| = \log|kx| + C$ (d) $50 - y = kx + C$
(iv) The value of $c$ in the particular solution given that $y(0) = 0$ and $k = 0.049$ is (a) $\log 50$ (b) $\log\dfrac{1}{50}$ (c) 50 (d) $-50$
(v) Which of the following solutions may be used to find the number of children who have been given the polio drops? (a) $y = 50 - e^{kx}$ (b) $y = 50 - e^{-kx}$ (c) $y = 50(1 - e^{-kx})$ (d) $y = 50(e^{kx} - 1)$

## ANSWERS

1. (b) 2. (a) 3. (c) 4. (d) 5. (d) 6. (b) 7. (d) 8. (d) 9. (b) 10. (b)
11. Order $= 4$, degree $=$ not defined 12. Order $= 2$, degree $= 1$ 13. Order $= 2$, degree $= 2$ 14. Order $= 2$, degree $= 2$ 15. Order $= 2$, degree $= 1$
16. $x + \log y - y = C$ 17. $y = xe^x + C$ 18. $2^{-x} - 2^{-y} = k$
19. $y = -\dfrac{2}{3}(a + x)^{3/2} + 2a\sqrt{a + x} + C$ 20. $y = Cx$ 21. IF $= \dfrac{1}{x}$ 22. IF $= \dfrac{1}{\sqrt{1 - y^2}}$ 23. IF $= \dfrac{1}{1 + x}$ 24. IF $= e^{2\sqrt{x}}$ 25. Yes
30. $y = \log|e^x + e^{-x}| + C$ 31. $y = e^e$ 32. $x^2(y + 3)^3 = e^{y + 2}$ 33. $y = e^{\sin^2 x}$ 34. $y = \log\left|\dfrac{2}{3 - e^{2x}}\right|$ 35. $y = x\log|x| + Cx$
36. IF $= \dfrac{e^x}{x}$ 37. $y = \dfrac{e^{3x}}{5} + Ce^{-2x}$ 38. $y = -2x - 2 + Ce^x$ 39. $\sin y = e^x\log x + C$
40. $\tan^{-1}y + \log|x| + \dfrac{(\log|x|)^2}{2} = C$ 41. $\tan y = \cot x + C$ 42. $\tan^{-1}y + \tan^{-1}e^x = \dfrac{\pi}{2}$
43. $y = \log(3x + 1)$ 44. $2y^3 + 3x^2y = C$ 45. $\dfrac{1}{y} + \log y = -\dfrac{1}{x} + x + C$ 46. $y + \sqrt{x^2 + y^2} = Cx^2$
47. $y = x^4 + x^2\log x + Cx^2$ 48. $y = -\dfrac{1}{2}(\sin x + \cos x + ce^x)$ 49. $y = (\tan^{-1}x)^2 + \dfrac{1}{2}\log|1 + x^2| + C$
50. $y = 2x^2 + Cx$ 51. $x = 2y^2 + Cy$ 53. $y = \dfrac{4x^3}{3(1 + x^2)}$ 54. $x\sin\left(\dfrac{y}{x}\right) = C$
55. $\tan^{-1}y = \tan^{-1}x + \dfrac{\pi}{3}$ 56. $y = \dfrac{2x}{1 - \log|x|}(x \neq 0, x \neq e)$ 57. $y^2(\log y) = e^x\sin^2 x + C$
58. $y = \tan\left(x + \dfrac{x^2}{2}\right)$ 59. $\tan^{-1}\left(\dfrac{y}{2x}\right) = \log|x| + C$ 60. $\tan\left(\dfrac{y}{2x}\right) = \dfrac{-1}{2x^2} + \dfrac{3}{2}$ 61. $\tan\left(\dfrac{y}{x}\right) + \log x = 1$
62. $y = \dfrac{x}{1 - a} - \dfrac{1}{a} + Cx^a$ 63. $y(m + 1) = e^{(m + 1)\tan^{-1}x} + 2m$ 64. $y = 2 - \dfrac{3x}{2x + 1}$, where $x \neq -\dfrac{1}{2}$
65. $(x - y)^2 = Cxe^{-y/x}$ 66. $y^2(4x^2 - y^2)^3 = C$ 67. $x + ye^{x/y} = C$ 68. $y + 2x - 3x^2y = 0$
69. $y = x - x\log(1 - e\log|x|)$ 70. $y = -\cos x + \dfrac{2\sin x}{x} + \dfrac{2\cos x}{x^2} + \dfrac{x}{3}\log x - \dfrac{x}{9} + Cx^{-2}$
71. $x(\sin y + \cos y) = \sin y + Ce^{-y}$ 72. $y = -\dfrac{x}{2} + \dfrac{\sin^{-1}x}{2\sqrt{1 - x^2}} + \dfrac{2}{\sqrt{1 - x^2}}$ 73. $y = -e^{-x} + xe^{-1}$
74. (i) → (1), (ii) → (a), (iii) → (No), (iv) → (a), (v) → (d)
75. (i) → (1), (ii) → (a), (iii) → (b), (iv) → (b), (v) → (c)
