# Chapter 4: Differential Equations

> Topics: Order & Degree, Formation of DEs, Variable Separable, Homogeneous, Linear DEs, Applications  
> **Total Questions:** 90

---

## Q.1

If 
$$y = [x + \sqrt{x^2 - 1}]^{15} + [x - \sqrt{x^2 - 1}]^{15}$$
 then  $(x^2 - 1) \frac{d^2y}{dx^2} + x \frac{dy}{dx}$  is equal to:

- (a) 125 y
- (b) $224 y^2$
- (c) $225 y^2$
- (d) 225 y

**Correct Answer:** 225 y

**Solution:**

As we learnt in

**Differential Equations -**

An equation involving independent variable (x), dependent variable (y) and derivative of dependent variable with respect to independent variable

$$\left(\frac{\mathrm{d}y}{\mathrm{d}x}\right)$$

- wherein

$$y = \left[x + \sqrt{x^2 - 1}\right]^{15} + \left[x - \sqrt{x^2 - 1}\right]^{15}$$

Since 
$$\left[ x + \sqrt{x^2 - 1} \right] \left[ x - \sqrt{x^2 - 1} \right] = 1$$

So that

$$y = \left[x + \sqrt{x^2 - 1}\right]^{15} + \left[x + \sqrt{x^2 - 1}\right]^{-15}$$

$$\frac{dy}{dx} = 15\left[x + \sqrt{x^2 - 1}\right]^{14} \times \left(1 + \frac{2x}{2\sqrt{x^2 - 1}}\right) - 15\left[x + \sqrt{x^2 - 1}\right]^{-16} \left(1 + \frac{2x}{2\sqrt{x^2 - 1}}\right)$$



$$= 15 \left[ x + \sqrt{x^2 - 1} \right]^{15} \frac{1}{\sqrt{x^2 - 1}} - 15 \left[ x + \sqrt{x^2 - 1} \right]^{-15} \frac{1}{\sqrt{x^2 - 1}}$$

$$\therefore \frac{15}{\sqrt{x^2 - 1}} \left[ \left[ x + \sqrt{x^2 - 1} \right]^{15} - \left[ x + \sqrt{x^2 - 1} \right]^{-15} \right]$$

$$\frac{dy}{dx} \sqrt{x^2 - 1} = 15 \left[ \left( x + \sqrt{x^2 - 1} \right)^{15} - \left( x + \sqrt{x^2 - 1} \right)^{-15} \right]$$

$$\frac{d^2y}{dx^2} \sqrt{x^2 - 1} + \frac{dy}{dx} \cdot \frac{2x}{2\sqrt{x^2 - 1}} = \frac{225}{\sqrt{x^2 - 1}} \left[ \left( x + \sqrt{x^2 - 1} \right)^{15} + \left( x + \sqrt{x^2 - 1} \right)^{-15} \right]$$

$$\therefore (x^2 - 1) \frac{d^2y}{dx^2} + x \frac{dy}{dx} = 225y$$

---

## Q.2

Let y be an implicit function of x defined by  $x^{2x}-2x^x\cot y-1=0$  then y'(1) equals

- (b) $\log 2$
- (c) $-\log 2$
- (d) −1

**Correct Answer:** -1

**Solution:**

As we learnt in

**Differential Equations -**

An equation involving independent variable (x), dependent variable (y) and derivative of dependent variable with respect to independent variable

$$\left(\frac{\mathrm{d}y}{\mathrm{d}x}\right)$$

- wherein



eg:

$$\frac{d^2y}{dx^2} - 3\frac{dy}{dx} + 5x = 0$$

$$x^{2x} - 2x^x \cot y - 1 = 0$$

$$2x^{2x}(1 + logx) - 2\left[coty.x^{x}(1 + logx) + x^{x} - cosec^{2}y.y'\right] = 0$$

$$\Rightarrow x^{2x}(1 + logx) - coty.x^{x}(1 + logx) + x^{x}.y'cosec^{2}y = 0$$

Put x=1

$$1(1 + \log 1) - \cot y.1(1 + \log 1) + 1.y' \csc^2 y = 0$$

$$\frac{1 - \cot y}{\csc^2 y} = \frac{dy}{dx}$$

at 
$$x = 1$$
,  $cot y = 0$ ,  $cosec^2y = 1$ 

$$\Rightarrow \frac{1-0}{1} = \frac{dy}{dx} = 1$$

Correct optoin is 1

---

## Q.3

if 
$$y=e^{nx}$$
, then  $\left(\frac{d^2y}{dx^2}\right)\left(\frac{d^2x}{dy^2}\right)$  is equal to :

- (a) $$n e^{nx}$$
- (b) $$n e^{-nx}$$
- (c) 1
- (d) $$-n e^{-nx}$$

**Correct Answer:** $$-n e^{-nx}$$

**Solution:**

As we learnt in

Differential Equations -



An equation involving independent variable (x), dependent variable (y) and derivative of dependent variable with respect to independent variable

$$\left(\frac{\mathrm{d}y}{\mathrm{d}x}\right)$$

- wherein

eg:

$$\frac{d^2y}{dx^2} - 3\frac{dy}{dx} + 5x = 0$$

$$y = e^{nx}$$

Then 
$$\left(\frac{d^2y}{dx^2}\right)\left(\frac{d^2x}{dy^2}\right)$$

$$\frac{dy}{dx} = n.e^{nx}$$

$$\frac{d^2y}{dx^2} = n^2 \cdot e^{nx}$$
 ....(i)

Now,  $\log y = nx$ 

$$\frac{1}{y} = n.\frac{dx}{dy}$$

$$-\frac{1}{y^2} = n.\frac{d^2x}{dy^2}$$
 .....(ii)

So that, 
$$\frac{d^2y}{dx^2}\times\frac{d^2x}{dy^2}=n^2.e^{nx}\times(-\frac{1}{ny^2})$$

$$= \frac{-n \cdot e^{nx}}{(e^{nx})^2}$$

$$= -n.e^{-nx}$$

---

## Q.4

If 
$$y = (x + \sqrt{1 + x^2})^n$$
, then  $(1 + x^2)\frac{d^2y}{dx^2} + x\frac{dy}{dx}$  is

- (a) $n^2y$
- (b) $-n^2u$
- (c) -y
- (d) $$2x^2y$$

**Correct Answer:** $$n^2y$$

**Solution:**

As we learnt in

**Differential Equations -**

An equation involving independent variable (x), dependent variable (y) and derivative of dependent variable with respect to independent variable

$$\left(\frac{\mathrm{d}y}{\mathrm{d}x}\right)$$

- wherein

eg:

$$\frac{d^2y}{dx^2} - 3\frac{dy}{dx} + 5x = 0$$

$$y = (x + \sqrt{1 + x^2})^n$$

$$\frac{dy}{dx} = n(x + \sqrt{1 + x^2})^{n-1} \times \left(1 + \frac{2x}{2\sqrt{1 + x^2}}\right)$$

$$= \frac{n(x + \sqrt{1 + x^2})^{n-1} \times (x + \sqrt{17x^2})}{\sqrt{1 + x^2}}$$

$$\frac{dy}{dx} \sqrt{1+x^2} = n(x+\sqrt{1+x^2})^n = ny$$

$$\frac{d^2y}{dy^2}\sqrt{1+x^2} + \frac{2x}{2\sqrt{1+x^2}} \quad \frac{dy}{dx} = n \cdot \frac{dy}{dx}$$

$$\frac{d^2y}{dy^2}(1+x^2) + x\frac{dy}{dx} = n\sqrt{1+x^2} \frac{dy}{dx}$$

$$= n \times ny = n^2y$$

---

## Q.5

If 
$$x = e^{y+e^{y+..t_0}}$$
,  $x > 0$  then  $\frac{dy}{dx}$  is

- (a) $$\frac{1-x}{x}$$
- (b) $$\frac{1}{x}$$
- (c) $$\frac{1}{1+x}$$
- (d) 1+x $$\frac{1+x}{x}$$

**Correct Answer:** 1-x $$\frac{1-x}{x}$$

**Solution:**

As we learnt in

Differential Equations -

An equation involving independent variable (x), dependent variable (y) and derivative of dependent variable with respect to independent variable

$$\left(\frac{\mathrm{d}y}{\mathrm{d}x}\right)$$

- wherein

eg:

$$\frac{d^2y}{dx^2} - 3\frac{dy}{dx} + 5x = 0$$

$$x = e^{y + e^y \dots \infty}$$

$$x = e^{y+x}$$

$$log x = (x + y)$$

$$\frac{1}{x} = 1 + \frac{dy}{dx}$$

$$\frac{dy}{dx} = \frac{1-x}{x}$$

---

## Q.6

The order and the degree of the differential equation of all ellipses with centre at the origin, major axis along x-axis and eccentricity  $\frac{\sqrt{3}}{2}$  are, respectively :

- (a) 2, 2
- (b) 1, 1
- (c) 2, 1
- (d) 1, 2
- (a) order 1, degree 1
- (b) order 1, degree 2
- (c) order 2, degree 2
- (d) order 1, degree 3

**Correct Answer:** 1, 1

**Solution:**

As we learnt in

Order of a Differential Equation -

The order of a differential equation is order of highest order occuring in differential equation

- wherein

order of



$$\frac{d^2y}{dx^2} + 5 = 0$$

is 2.

Let the equation of ellipse is

$$\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$$
 but  $1 - \frac{b^2}{a^2} = \frac{3}{4}$ 

$$\therefore \frac{x^2}{4b^2} + \frac{y^2}{b^2} = 1 \quad \therefore \frac{b^2}{a^2} = \frac{1}{4}$$

$$\therefore x^2 + 4y^2 = 4b^2 \quad \therefore a^2 = 4b^2$$

$$\therefore 2x + 8y \cdot \frac{dy}{dx} = 0$$

$$\therefore x + 4y \cdot \frac{dy}{dx} = 0$$

$$order = 1$$

$$degree = 1$$

![](_page_8_Picture_10.jpeg)

Option 1:

order 1, degree 1

Option 2:

order 1, degree 2

Option 3:

order 2, degree 2

Option 4:

order 1, degree 3

Correct Answer:

order 1, degree 3

**Solution:** 

As we learnt in

Degree of a Differential Equation -



Degree of Highest order differential coefficient appearing in it, provided it can be expressed as a polynomial equation in derivatives

- wherein

$$\left(\frac{dy}{dx}\right)^2 + 3\left(\frac{dy}{dx}\right) - 5 = 0$$

Degree = 2

Degree of a Differential Equation -

Degree of Highest order differential coefficient appearing in it, provided it can be expressed as a polynomial equation in derivatives

- wherein

$$\left(\frac{dy}{dx}\right)^2 + 3\left(\frac{dy}{dx}\right) - 5 = 0$$

Degree = 2

$$y^2 = 2c(x + \sqrt{c})$$

$$y^2 = 2cx + 2c\sqrt{c}$$

$$2y.\frac{dy}{dx} = 2c$$

$$\Rightarrow y.\frac{dy}{dx} = c$$

$$\Rightarrow y^2 = 2y \frac{dy}{dx} \cdot x + 2y(\frac{dy}{dx})^{\frac{3}{2}}$$

$$\Rightarrow \left(y^2 - 2xy\frac{dy}{dx}\right) = 2y\left(\frac{dy}{dx}\right)^{\frac{3}{2}}$$

$$\Rightarrow \left(y^2 - 2xy\frac{dy}{dx}\right)^2 = (2y)^2 \left(\frac{dy}{dx}\right)^3$$

order 1, degree 3.

---

## Q.7

The difference between degree and order of a differential equation that represents the family of curves given by  $y^2=a\left(x+\frac{\sqrt{a}}{2}\right), a>0$  is \_\_\_\_\_.

- (a) 7
- (b) 3
- (c) 1
- (d) 0

**Correct Answer:** 2

**Solution:**

$$y^2 = a\left(x + \frac{\sqrt{a}}{2}\right) = ax + \frac{a^{3/2}}{2}$$

differentiate both side

$$\Rightarrow 2yy' = a$$

$$\Rightarrow y^2 = (2yy')x + \frac{(2yy')^{3/2}}{2}$$

$$(y^2 - 2xyy') = \frac{(2yy')^{3/2}}{2}$$

squaring

$$(y^2 - 2xyy')^2 = \frac{y^3 (y')^3}{2}$$

Order = 1

Degree = 3

---

## Q.8

The order and degree of the differential equation $\left(1+3\frac{dy}{dx}\right)^{\frac{2}{3}}=4\frac{d^3y}{dx^3}$ are

#

- (a) $$1, \frac{2}{3}$$
- (c) 3, 3
- (d) 1, 2

**Correct Answer:** 3, 3

**Solution:**

$$\left(1+3\frac{dy}{dx}\right)^{\frac{2}{3}} = 4\frac{d^3y}{dx^3}$$

To get rid of the fractional power, let us first raise both sides to power 3

$$\left(1+3\frac{dy}{dx}\right)^2 = \left(4 \cdot \frac{d^3y}{dx^3}\right)^3$$

Now this is a polynomial in derivatives

$$\therefore Order = 3$$
 (as higest order derivative is  $\frac{d^3y}{dx^3}$ )

Degree=3 (As power of higest prder derivative y''' is 3)

---

## Q.9

If the general solution of the differential equation $y'=\frac{y}{x}+\Phi\left(\frac{x}{y}\right)$ , for some function $\Phi$ is given by $y\ ln\ |cx|=x$ , where c is an arbitrary constant, then $\Phi$ (2) is equal to :

- (a) 4
- (b) $\frac{1}{4}$
- (c) -**4
- (d) $-\frac{1}{4}$

**Correct Answer:** $$-\frac{1}{4}$$

**Solution:**

of the differential equation $y'=\frac{y}{x}+\Phi\left(\frac{x}{y}\right)$ , for some function $\Phi$ is given by $y\ ln\ |cx|=x$ , where c is an arbitrary constant, then $\Phi$ (2) is equal to :

## Option 1:

4

## Option 2:

 $\frac{1}{4}$ 

## Option 3:

**-**4

# Option 4:

 $-\frac{1}{4}$ 

### Correct Answer:

$$-\frac{1}{4}$$



**Solution:** 

$$y' = \frac{y}{x} + \Phi \frac{x}{y}$$

and  $y \ln |cx| = x$ 

$$\Phi(2) = ?$$

$$y \ln |cx| = x$$

$$y' \ln cx + y \frac{c}{cx} = 1$$

$$y'\frac{x}{y} + y\frac{1}{x} = 1$$

$$y'\frac{x}{y} = 1 - \frac{y}{x}$$

$$y' = \frac{y}{x} - \frac{y^2}{x^2}$$

$$\Rightarrow \Phi(\frac{x}{y}) = -\frac{y^2}{x^2}$$

$$\Phi(\frac{x}{u}) = \Phi(2)$$

$$\Rightarrow \frac{x}{y} = 2$$

$$\Phi(2) = -\frac{1}{4}$$

- Let y = y(x) be a solution curve of the differential equation.  $\left(1-x^2y^2\right)dx=ydx+xdy$  If the

---

## Q.10

Given that the slope of the tangent to a curve y=y(x) at any point (x,y) is  $\frac{2y}{x^2}$ . If the curve passes through the centre of the circle  $x^2+y^2-2x-2y=0$ , then its equation is :

- (a) $$x\log_e|y| = 2(x-1)$$
- (b) $$x \log_e |y| = -2(x-1)$$
- (c) $$x^2 \log_e |y| = -2(x-1)$$
- (d) $$x \log_e |y| = x - 1$$

**Correct Answer:** $$x \log_e |y| = 2(x-1)$$

**Solution:**

Variable Separation Method -

the general form of such as equation is

$$f(x) dx + \phi(y) dy$$

Variable Separation Method -

integrating, we get

$$\int f(x) dx + \int \phi(y) dy = c$$

given slope of tangent  $\equiv \frac{\mathrm{d}y}{\mathrm{d}x} = \frac{2y}{x^2}$ 

$$\frac{\mathrm{d}y}{\mathrm{v}} = \frac{2dx}{\mathrm{x}^2}$$

Integrate but side.



$$\ln\left(y\right) = -\frac{2}{x} + C$$

It passes through centre of circle  $x^2+y^2-2x-2y=0 \ \ i.e \ \ (1,1)$ 

$$0 = -2 + C \Rightarrow C = 2$$

Eq. of curve is

$$x \cdot \ln|y| = -2 + 2x$$

$$\Rightarrow x \cdot \ln|y| = 2(x-1)$$

---

## Q.11

Let y = y(x) be the solution of the differential equation,

$$\frac{2 + \sin x}{y + 1} \cdot \frac{dy}{dx} = -\cos x, y > 0, y(0) = 1. \text{If } y(x) = a \text{ and } \frac{dy}{dx} \text{ at } x = \pi \text{ is } b,$$

then the ordered pair (a,b) is equal to:

- (a) $$\left(2,\frac{3}{2}\right)$$
- (b) $$(1, -1)$$
- (c) (1, 1)
- (d) (2,1)

**Correct Answer:** (1, 1)

**Solution:**

of the differential equation,

$$\frac{2 + \sin x}{y + 1} \cdot \frac{dy}{dx} = -\cos x, y > 0, y(0) = 1. \text{If } y(x) = a \text{ and } \frac{dy}{dx} \text{ at } x = \pi \text{ is } b,$$

then the ordered pair (a,b) is equal to:

Option 1:

$$\left(2,\frac{3}{2}\right)$$

Option 2:

$$(1, -1)$$

Option 3:

(1, 1)

Option 4:

(2,1)

Correct Answer:

(1, 1)

Solution:



$$\frac{2+\sin x}{y+1}\frac{dy}{dx} = -\cos x, y > 0$$

By integrating both sides:

$$\Rightarrow \frac{dy}{y+1} = \frac{-\cos x}{2+\sin x} dx$$
$$\Rightarrow \int \frac{dy}{y+1} = \int \frac{-\cos x}{2+\sin x} dx$$

$$\ln |y + 1| = -\ln |2 + \sin x| + \ln K$$

$$\Rightarrow y + 1 = \frac{K}{2 + \sin x} (y + 1 > 0)$$

$$\Rightarrow y(x) = \frac{K}{2 + \sin x} - 1$$

Given 
$$y(0) = 1 \Rightarrow K = 4$$

So, 
$$y(x) = \frac{4}{2 + \sin x} - 1$$

$$a = y(\pi) = \tilde{1}$$

$$b = \frac{dy}{dx}\Big|_{x=\pi} = \frac{-\cos x}{2 + \sin x} (y(x) + 1)\Big|_{x=\pi} = 1$$

So, 
$$(a,b) = (1,1)$$

---

## Q.12

If 
$$x^3dy + xy \ dx = x^2dy + 2y \ dx; \ y(2) = e$$
 and  $x > 1$ , then  $y(4)$  is equal to :

$$\frac{\textit{

- (a) }}{\frac{3}{2} + \sqrt{e}}$$
- (b) $$\frac{3}{2}\sqrt{e}$$
- (c) $$\frac{1}{2} + \sqrt{e}$$
- (d) $$\frac{\sqrt{e}}{2}$$

**Correct Answer:** $\frac{3}{2}\sqrt{e}$ $$\frac{3}{2}\sqrt{e}$$

**Solution:**

$$\begin{aligned} x^3 dy + xy dx &= x^2 dy + 2y dx \\ \Rightarrow dy \left( x^3 - x^2 \right) &= dx (2y - xy) \\ \Rightarrow -\int \frac{1}{y} dx &= \int \frac{x - 2}{x^2 (x - 1)} dx \\ \Rightarrow -\ell ny &= \int \left( \frac{A}{x} + \frac{B}{x^2} + \frac{C}{(x - 1)} \right) dx \end{aligned}$$

Where A = 1, B = +2, C = -1

$$\Rightarrow -\ell ny = \ell nx - \frac{2}{x} - \ln(x-1) + \lambda$$

$$\Rightarrow y(2) = e$$

$$\Rightarrow -1 = \ln 2 - 1 - 0 + \lambda$$

$$\lambda = -\ln 2$$

$$\Rightarrow \ell ny = -\ell nx + \frac{2}{x} + \ln(x-1) + \ln 2$$

Now put x = 4 in equation

$$\Rightarrow \ell ny = -\ln 4 + \frac{1}{2} + \ln 3 + \ln 2$$

$$\Rightarrow$$
  $\ell \text{ny} = \ln\left(\frac{3}{2}\right) + \frac{1}{2}\ell \text{ne}$ 

$$\Rightarrow y = \frac{3}{2}\sqrt{e}$$

---

## Q.13

Which of the following is true for y(x) that satisfies the differential equation  $\frac{dy}{dx} = xy - 1 + x - y; y(0) = 0:$ 

$$y(1) = e^{-\frac{1}{2}} - 1$$

Option 2:

$$y(1) = e^{\frac{1}{2}} - e^{-\frac{1}{2}}$$

Option 3:

$$y(1) = 1$$

Option 4:

$$y(1) = e^{\frac{1}{2}} - 1$$

Correct Answer:

$$y(1) = e^{-\frac{1}{2}} - 1$$



**Solution:** 

$$\frac{dy}{dx} = xy - 1 + x - y$$

$$\frac{dy}{dx} = (1+y)(x-1)$$

$$\frac{dy}{(y+1)} = (x-1)dx$$

Integrate  $\ln(y+1) = \frac{x^2}{2} - x + c$ 

$$(0,0) \Rightarrow c = 0 \Rightarrow y = e^{\left(\frac{x^2}{2} - x\right)} - 1$$

$$y(1) = e^{-\frac{1}{2}} - 1$$

- (b) $$y(1) = e^{\frac{1}{2}} - e^{-\frac{1}{2}}$$
- (c) $$y(1) = 1$$
- (d) $$y(1) = e^{\frac{1}{2}} - 1$$

**Correct Answer:** $$y(1) = e^{-\frac{1}{2}} - 1$$

**Solution:**

$$\frac{dy}{dx} = xy - 1 + x - y$$

$$\frac{dy}{dx} = (1+y)(x-1)$$

$$\frac{dy}{(y+1)} = (x-1)dx$$

Integrate  $\ln(y+1) = \frac{x^2}{2} - x + c$ 

$$(0,0) \Rightarrow c = 0 \Rightarrow y = e^{\left(\frac{x^2}{2} - x\right)} - 1$$

$$y(1) = e^{-\frac{1}{2}} - 1$$

---

## Q.14

If 
$$\frac{\mathrm{d}y}{\mathrm{d}x} + \frac{2^{x-y}(2^y-1)}{2^x-1} = 0, x, y > 0, y(1) = 1$$
, then  $y(2)$  is equal to :

- (a) $$2 + \log_2 3$$
- (b) $$2 + \log_3 2$$
- (c) $$2 - \log_3 2$$
- (d) $$2 - \log_2 3$$

**Correct Answer:** $$2 - \log_3 2$$

**Solution:**

$$\frac{dy}{dx} = -\frac{2^x}{2^x - 1} \times \frac{2^y - 1}{2^y}$$

$$\Rightarrow \int \frac{2^y \ln 2}{2^y - 1} dy = -\int \frac{2^x \ln 2}{2^x - 1} dx$$

$$\Rightarrow \ln|2^{y} - 1| = -\ln|2^{x} - 1| + C$$

$$\Rightarrow$$
 at  $x = 1, y = 1 \Rightarrow c = 0$ 

$$\Rightarrow \ln\left(2^{y-1}\right) = \ln\left(\frac{1}{2^x - 1}\right)$$



$$\Rightarrow 2^{y} - 1 = \frac{1}{2^{x} - 1} \Rightarrow 2^{y} = 1 + \frac{1}{2^{x} - 1}$$
at  $x = 2, 2^{y} = 1 + \frac{1}{3} & = \frac{4}{3}$ 

$$\Rightarrow y = \log_{2} \frac{4}{3} = 2 - \log_{2} 3$$

Hence the correct aswer is option 3

---

## Q.15

If 
$$y=y(x)$$
 is the solution of the differential equation  $\left(1+e^{2x}\right)\frac{dy}{dx}+2\left(1+y^2\right)e^x=0$  and  $y(0)=0$ , then  $6\left(y'(0)+\left(y\left(\log_e\sqrt{3}\right)\right)^2\right)$  is equal to

- (b) -2
- (c) -4
- (d) -1

**Correct Answer:** -4

**Solution:**

of the differential equation  $\left(1+e^{2x}\right)\frac{dy}{dx}+2\left(1+y^2\right)e^x=0$  and  $y(0)=0$ , then  $6\left(y'(0)+\left(y\left(\log_e\sqrt{3}\right)\right)^2\right)$  is equal to

Option 1:

Option 2:

-2

Option 3:

-4

Option 4:

-1

Correct Answer:

-4

**Solution:** 

$$\left(1 + e^{2x}\right)\frac{dy}{dx} + 2\left(1 + y^2\right)e^x = 0$$

$$(1 + e^{2x}) dy = -2 (1 + y^2) e^x dx$$

$$\frac{\mathrm{dy}}{1+\mathrm{y}^2} = -\frac{2\mathrm{e}^{\mathrm{x}}\mathrm{dx}}{1+\mathrm{e}^{2\mathrm{x}}}$$

Let 
$$e^x = t \Rightarrow e^x dx = dt$$

$$\frac{\mathrm{d}y}{1+y^2} = -2\frac{\mathrm{d}t}{1+t^2}$$

Integrating



$$\tan^{-1}(y) = -2\tan^{-1}(t) + c$$

$$\tan^{-1}(y) = -2\tan^{-1}(e^x) + c$$

As 
$$y(0) = 0$$

$$0 = -2 \cdot \frac{\pi}{4} + c \Rightarrow c = \frac{\pi}{2}$$

$$\therefore \tan^{-1} y = -2 \tan^{-1} (e^x) + \frac{\pi}{2}$$
 ....(1)

From given equation putting x = 0, y = 0

$$(1 + e^0) \cdot y'(0) + 2(1+0) \cdot e^0 = 0$$

$$2 \cdot y'(0) + 2 = 0$$

$$y'(0) = -1$$

Putting 
$$x = \log(\sqrt{3})$$
 in (i)

$$\tan^{-1} y = -2 \tan^{-1}(\sqrt{3}) + \frac{\pi}{2}$$

$$\tan^{-1} y = -\frac{2\pi}{3} + \frac{\pi}{2}$$

$$\tan^{-1} y = -\frac{\pi}{6}$$

$$y = -\frac{1}{\sqrt{3}}$$

$$\therefore 6 \left(y'(0) + (y(\log \sqrt{3}))^2\right)$$

$$= 6\left(-1 + \frac{1}{3}\right)$$

$$=6\left(-\frac{2}{3}\right)$$

$$= -4$$

Hence answer is option 3

---

## Q.16

Let y=y(x) be the solution of the differential equation  $e^x\sqrt{1-y^2}\;dx+\left(\frac{y}{x}\right)dy=0, y(1)=-1$ . Then the value of  $(y(3))^2$  is equal to :

- (a) $$1 - 4e^{3}$$
- (b) $$1 - 4e^6$$
- (c) $$1 + 4e^{3}$$
- (d) $$1 + 4e^{6}$$

**Correct Answer:** $$1 - 4e^6$$

**Solution:**

of the differential equation  $e^x\sqrt{1-y^2}\;dx+\left(\frac{y}{x}\right)dy=0, y(1)=-1$ . Then the value of  $(y(3))^2$  is equal to :



### Option 1:

$$1 - 4e^{3}$$

### Option 2:

$$1 - 4e^6$$

### Option 3:

$$1 + 4e^{3}$$

### Option 4:

$$1 + 4e^{6}$$

### Correct Answer:

$$1 - 4e^6$$

### **Solution:**

$$e^x \sqrt{1-y^2}.dx + \left(\frac{y}{x}\right)dy = 0$$

$$\Rightarrow e^x \cdot \sqrt{1 - y^2} dx = -\left(\frac{y}{x}\right) dy$$

$$\Rightarrow xe^x dx = -\frac{y \cdot dy}{\sqrt{1 - y^2}}.$$

### Integrating

$$\Rightarrow \int xe^x dx = -\int \frac{y}{\sqrt{1-y^2}} dy.$$

Using by parts on LHS and substituting  $1-y^2 = t$  in RHS

$$\Rightarrow xe^x - e^x + c = + \int \frac{dt}{2\sqrt{t}}$$

$$\Rightarrow xe^x - e^x + c = \sqrt{t}$$

$$\Rightarrow xe^x - e^x + c = \sqrt{1 - y^2}$$

Given 
$$y(1) = -1$$

$$\Rightarrow 1 \cdot e - e + c = \sqrt{1 - 1} \Rightarrow c = 0$$

$$\Rightarrow xe^x - e^x = \sqrt{1 - y^2}$$

$$\therefore y(3) \Rightarrow 3 \cdot e^3 - e^3 = \sqrt{1 - y^2}$$
$$\Rightarrow 2e^3 = \sqrt{1 - y^2}$$
$$\Rightarrow 4e^6 = 1 - y^2$$
$$\Rightarrow y^2 = 1 - 4e^6$$

---

## Q.17

If 
$$\frac{\mathrm{d}y}{\mathrm{d}x}=\frac{2^{x+y}-2^x}{2^y},$$
  $y(0)=1$ , then  $y(1)$  is equal to:

- (a) $$\log_2\left(1+e^2\right)$$
- (b) $$\log_2(2e)$$
- (c) $$\log_2(2+e)$$
- (d) $$\log_2(1+e)$$

**Correct Answer:** $$\log_2(1+e)$$

**Solution:**

Solution:  

$$\frac{dy}{dx} = \frac{2^y (2^y - 1)}{2^y}$$

$$\Rightarrow \frac{2^y - 1}{2^y - 1} dy = 2^x dx$$

$$Let 2^y - 1 = t \Rightarrow dt = 2^y \ln 2 dy$$

$$\Rightarrow I = \frac{1}{\ln 2} \int \frac{dt}{t} = \int 2^x dx$$

$$\Rightarrow \frac{1}{\ln 2} \ln t = \frac{2^x}{\ln 2} + c$$

$$\Rightarrow \ln (2^y - 1) = 2^x + c \ln 2$$

$$x = 0, y = 1 \Rightarrow c = \frac{-1}{\ln 2}$$

$$at \ x = 1; \ln (2^y - 1) = 2^1 - 1 = 1$$

$$\Rightarrow 2^y - 1 = e \Rightarrow 2^y = e + 1$$

$$\Rightarrow y = \log_2 (1 + e)$$

---

## Q.18

If 
$$(2 + \sin x) \frac{dy}{dx} + (y+1)\cos x = 0$$

and y(0)=1,then 
$$y\left(\frac{\pi}{2}\right)$$
 is equal to :

#

- (a) $$\frac{2}{3}$$
- (b) $$-\frac{1}{3}$$ $\frac{4}{2}$
- (d) $\frac{1}{3}$

**Correct Answer:** $\frac{1}{3}$

**Solution:**

As we learnt in

Solution of Differential Equation -

$$\frac{\mathrm{d}y}{\mathrm{d}x} = f\left(ax + by + c\right)$$

put

$$Z = ax + by + c$$

- wherein

Equation with convert to

$$\int \frac{dz}{bf(z) + a} = x + c$$

$$(2+\sin x)\frac{dy}{dx} + (y+1)\cos x = 0$$

$$=> \frac{dy}{dx} = -(y+1) \cdot \frac{\cos x}{2 + \sin x}$$

$$=>-\frac{dy}{y+1}=\frac{\cos x}{2+\sin x}dx$$

$$\therefore -\int \frac{dy}{y+1} = \int \frac{\cos x}{2 + \sin x} dx$$

$$=> -log(y+1) = log(2+\sin x) + C$$

$$=> put \ x = 0, \ y = 1$$

$$-log2 = log(2 + \sin x) + C = +log2 + C$$

$$\therefore C = -2log2 = log\frac{1}{4}$$



$$\therefore -log(y+1) = log(2+\sin x) + log\frac{1}{4}$$

Now put

$$x = \frac{\pi}{2}$$

$$\therefore -log(y+1) = log(2+1) + log\frac{1}{4} = log\frac{3}{4}$$

$$\therefore y + 1 = \frac{4}{3}$$

$$=> y = \frac{1}{3}$$

---

## Q.19

If y(x) is the solution of the differential equation

$$(x+2)\frac{dy}{dx} = x^2 + 4x - 9, x \neq -2 \text{ and } y(0) = 0, \text{ then } y(-4) \text{ is equal to } :$$

- (a) •
- (b) 1
- (c) \_1
- (d) 2

**Correct Answer:** $\mathbf{C}$

**Solution:**

of the differential equation

$$(x+2)\frac{dy}{dx} = x^2 + 4x - 9, x \neq -2 \text{ and } y(0) = 0, \text{ then } y(-4) \text{ is equal to } :$$

Option 1:

•

Option 2:

1

Option 3:

\_1

Option 4:

2

Correct Answer:

 $\mathbf{C}$ 

### **Solution:**

$$(x+2)\frac{dy}{dx} = x^2 + 4x - 9$$

$$\int dy = \int \frac{x^2 + 4x - 9}{x + 2} dx$$

$$\int dy = \int \frac{x^2 + 4x + 4 - 13}{x + 2} dx$$



$$= \int \frac{(x+2)^2}{(x+2)} dx - \int \frac{13}{x+2} dx$$
$$= \int (x+2) dx - \int \frac{13}{x+2} dx$$

$$y = \frac{x^2}{2} + 2x - 13 \log|x + 2| + C$$

$$0 = 0 + 0 - 13 \log 2 + C$$

$$\therefore C = 13 \log 2$$

$$y = \frac{x^2}{2} + 2x - 13log\left|x + 2\right| + 13\ log2$$

$$y = \frac{16}{2} - 8 - 13 \ log \left| -4 + 2 \right| + 13 \ log 2$$

Hence, y = 0 is the solution of the given differential equation.

Hence, y(-4) = 0.

---

## Q.20

If 
$$\frac{dy}{dx} = y + 3 > 0 \ and \ y(0) = 2, then \ y(1n \ 2)$$
 is equal to

- (a) 13
- (b) - 2
- (c) 7
- (d) 5

**Correct Answer:** 7

**Solution:**

$$\frac{dy}{dx} = y + 3 > 0, \ y(0) = 2, \ y(ln2) = ?$$



$$\Rightarrow \int \frac{dy}{y+3} = \int dx$$

$$\Rightarrow \log|y+3| = x+C$$

$$\Rightarrow \log 5 = C$$

$$\Rightarrow \log|y+3| = x + \log 5$$

$$= \log 2 + \log 5 = \log 10$$

$$y + 3 = 10$$
  $\Rightarrow y = 7$

---

## Q.21

If the solution curve y=y(x) of the differential equation  $y^2dx+\left(x^2-xy+y^2\right)dy=0$ , which passes through the point (1,1) and intersects the line  $y=\sqrt{3}x$  at the point  $\left(\alpha,\sqrt{3}\alpha\right)$ , then value of  $\log_e(\sqrt{3}\alpha)$  is equal to:

- (a) 3
- (b) $\frac{\pi}{2}$
- (c) $\frac{\pi}{12}$
- (d) 6

**Correct Answer:** $\pi$ $\frac{\pi}{12}$

**Solution:**

curve y=y(x) of the differential equation  $y^2dx+\left(x^2-xy+y^2\right)dy=0$ , which passes through the point (1,1) and intersects the line  $y=\sqrt{3}x$  at the point  $\left(\alpha,\sqrt{3}\alpha\right)$ , then value of  $\log_e(\sqrt{3}\alpha)$  is equal to:

Option 1:

3

Option 2:

 $\frac{\pi}{2}$ 

Option 3:

 $\frac{\pi}{12}$ 

Option 4:

6

Correct Answer:  $\pi$ 

 $\frac{\pi}{12}$ 

Solution:

given 
$$y^2 dx + (x^2 - xy + y^2) dy = 0$$

$$\Rightarrow \frac{\mathrm{dx}}{\mathrm{dy}} = \frac{-\left(x^2 - xy + y^2\right)}{y^2} - - - (1)$$

Now let 
$$x = vy \Rightarrow v + y \frac{dv}{dy} = \frac{dx}{dy}$$

Now putting in eqn (i) we get



$$\Rightarrow v + y \frac{dv}{dy} = -(v^2 - v + 1)$$
$$\Rightarrow y \frac{dv}{dy} = -v^2 - 1$$

$$\Rightarrow -\frac{\mathrm{dy}}{1+\mathrm{v}^2} = \frac{\mathrm{dy}}{\mathrm{v}}$$

Now Integrating both side

$$\Rightarrow -\int \frac{\mathrm{d}\mathbf{v}}{1+\mathbf{v}^2} = \int \frac{\mathrm{d}\mathbf{y}}{\mathbf{y}}$$

$$\Rightarrow -\tan^{-1} v = \log |y| + c \Rightarrow -\tan^{-1} \left(\frac{x}{y}\right) = \log |y| + c$$

Also this curve passes through (1,1)

$$\Rightarrow -\tan^{-1} 1 = \log|1| + c \Rightarrow c = -\frac{\pi}{4}$$

$$\Rightarrow -\tan^{-1}\frac{x}{y} = \log|y| - \frac{\pi}{4}$$

Now putting 
$$y = \sqrt{3}x$$
 and  $x = \alpha$  we get.  
=  $-\tan^{-1} \frac{\alpha}{\sqrt{3}\alpha} = \log|\sqrt{3}\alpha| - \frac{\pi}{4}$ 

$$\Rightarrow \log |\sqrt{3}\alpha| = \frac{\pi}{12}$$

---

## Q.22

Let 
$$y=f(x)$$
 be the solution of the differential equation  $y(x+1)dx-x^2dy=0,$   $y(1)=e$ . Then  $\lim_{x\to 0^+}f(x)$  is equal to

- (a) $$\frac{1}{e^2}$$
- (b) $$e^2$$
- (d) $$\frac{1}{e}$$
- (a) A hyperbola with the transverse axis along the x-axis
- (b) A circle with centre on the x-axis
- (c) an ellipse with the major axis along the y-axis.
- (d) A circle with centre on the y-axis

**Correct Answer:** 0

**Solution:**

of the differential equation  $y(x+1)dx-x^2dy=0,$   $y(1)=e$ . Then  $\lim_{x\to 0^+}f(x)$  is equal to

Option 1:

$$\frac{1}{e^2}$$

Option 2:

$$e^2$$

Option 3:

**Option 4:** 1

$$\frac{1}{e}$$



### Correct Answer:

0

### **Solution:**

$$y(x + 1)dx - x^2dy = 0,$$
  $y(1) = e$ 

$$\Rightarrow \frac{\mathrm{dy}}{\mathrm{dy}} = \frac{\mathrm{y}(\mathrm{x}+1)}{\mathrm{y}^2}$$

$$\Rightarrow \int \frac{dy}{y} = \int \frac{(x+1)dx}{x^2}$$

$$\ell \text{ ny } = \ell \text{nx} - \frac{1}{\text{x}} + \text{c}$$

$$y(1) = e$$

$$\therefore 1 = 0 - 1 + C \Rightarrow C = 2$$

Now, 
$$\ell$$
 ny  $= \ell nx - \frac{1}{x} + 2$ 

$$\Rightarrow \ell \ln \left(\frac{y}{x}\right) = 2 - \frac{1}{x}$$

$$\Rightarrow \frac{y}{x} = e^{2-\frac{1}{x}}$$

$$\Rightarrow y = x, e^{2-\frac{1}{x}}$$

So, 
$$\lim_{x\to 0^+} y = \lim_{x\to 0^+} xe^{2-\frac{1}{x}} = 0$$

![](_page_29_Picture_14.jpeg)

## Option 1:

A hyperbola with the transverse axis along the x-axis

### Option 2:

A circle with centre on the x-axis

### Option 3:

an ellipse with the major axis along the y-axis.

## Option 4:

A circle with centre on the y-axis



### Correct Answer:

### A circle with centre on the x-axis

### **Solution:**

Homogeneous Differential Equation -

A function

is called homogeneous function of degree n, if

$$f\left(dx, dy\right) = d^{n}\left(x, y\right)$$

- wherein

eg:

$$f\left(x,y\right) = x^2y^2 - xy^3$$

Homogeneous Differential Equation -

Put

$$\frac{y}{x} = v$$

$$\frac{dy}{dx} = v + \frac{xdv}{dx}$$

$$(x^2 - y^2)dx + 2xy dy = 0$$

The D.E. can be written as

$$\frac{dy}{dx} = \frac{y^2 - x^2}{2xy}$$

from the concept

$$\operatorname{put}\frac{y}{x}=v$$

$$=> \frac{dy}{dx} = v + x \frac{dv}{dx}$$

$$=>\int \frac{2v}{v^2+1}dv=\int \frac{-dx}{x}$$

On Integrating



$$\ln(v^2 + 1) = -\ln(x) + C$$

$$(y^2 + x^2) = Cx$$

Passes through (1,1)

$$=> C = 2$$

$$y^2 + x^2 = 2x$$

---

## Q.23

If 
$$\frac{\mathrm{d}y}{\mathrm{d}x}=\frac{xy}{x^2+y^2}$$
;  $y(1)=1$ ; then a value of  $x$  satisfying  $y(x)=e$  is :

- (a) $$\sqrt{3} e$$
- (b) $$\frac{1}{2}\sqrt{3} e$$
- (c) $$\sqrt{2} e$$
- (d) $$\sqrt{2}$$

**Correct Answer:** $$\sqrt{3} e$$

**Solution:**

Homogeneous Differential Equation -

This equation can be solved by the substitution y = vx.



$$\Rightarrow \frac{dy}{dx} = v + x \frac{dv}{dx}$$

Thus,  $\frac{dy}{dx} = \phi\left(\frac{y}{x}\right)$  transforms to

$$v + x \frac{dv}{dx} = \phi(v)$$

$$\Rightarrow \qquad \frac{dv}{\phi(v) - v} = \frac{dx}{x}$$

The variables have now been separated and the solution is

$$\int \frac{\mathrm{d}v}{\phi(v) - v} = \ln x + c$$

After the integration v should be replaced by y/x to get the required solution.

put 
$$y = vx$$
,  $\frac{dy}{dx} = v + x\frac{dv}{dx}$ 

$$v + x\frac{dv}{dx} = \frac{v}{1 + v^2}$$

$$x\frac{dv}{dx} = \frac{-v^3}{1+v^2}$$

$$\frac{1+v^2}{v^3}dv = -\frac{dx}{x}$$

$$-\frac{x^2}{2y^2} + \ln y = c \Rightarrow c = -1/2$$

$$-\frac{x^2}{2y^2} + \ln y = c \Rightarrow c = -1/2$$

Now 
$$y(x) = e$$
  $\Rightarrow$   $1 = \frac{x^2}{2e^2} - \frac{1}{2}$ 

$$x = \pm \sqrt{3}e$$

Correct Option 1

---

## Q.24

If a curve y=f(x), passing through the points (0,2) is the solution of the differential equation  $2x^2\mathrm{d}y=(2xy+y^2)\mathrm{d}x$  then  $f\left(\frac{1}{2}\right)$  is equal to:

- (a) $$\frac{1}{1 + \log_e 2}$$
- (b) $$1 + \log_e 2$$
- (c) $$\frac{-1}{1 + \log_e 2}$$ $$\begin{array}{l} \textit{
- (d) } \\ \frac{1}{-}1 - \log_e 2 \end{array}$$

**Correct Answer:** $$\frac{1}{1 + \log_e 2}$$

**Solution:**

of the differential equation  $2x^2\mathrm{d}y=(2xy+y^2)\mathrm{d}x$  then  $f\left(\frac{1}{2}\right)$  is equal to:



## Option 1:

$$\frac{1}{1 + \log_e 2}$$

### Option 2:

$$1 + \log_e 2$$

## Option 3:

$$\frac{-1}{1 + \log_e 2}$$

$$\begin{array}{l} \textit{Option 4:} \\ \frac{1}{-}1 - \log_e 2 \end{array}$$

# Correct Answer:

$$\frac{1}{1 + \log_e 2}$$

### Solution:

Solution:  

$$2x^{2}dy = (2xy + y^{2}) dx$$

$$\frac{dy}{dx} = \frac{2xy + y^{2}}{2x^{2}}$$

$$\frac{dy}{dx} = \frac{2xy+y^2}{2x^2}$$

$$\frac{dy}{dx} = \frac{2\left(\frac{y}{x}\right) + \left(\frac{y}{x}\right)^2}{2}$$

$$\frac{y}{-} = t$$

$$y = tx \Rightarrow \frac{dy}{dx} = t + x \frac{dt}{dx}$$

$$t + x \frac{dt}{dx} = t + \frac{t^2}{2}$$

$$\Rightarrow \int \frac{dx}{2} dt = \int \frac{dx}{2} dt$$

$$\Rightarrow \int_{2}^{2} \int_{2}^{2} dx = \int_{2}^{2} \int_{2}^{x} dx$$

$$\Rightarrow -\frac{1}{2} = \ln x + c$$

$$\frac{y}{2\times 1} = \lim_{x\to \infty} x + c$$

$$\frac{y}{x} = t$$

$$y = tx \Rightarrow \frac{dy}{dx} = t + x\frac{dt}{dx}$$

$$t + x\frac{dt}{dx} = t + \frac{t^2}{2}$$

$$\Rightarrow \int \frac{2}{t^2}dt = \int \frac{dx}{x}$$

$$\Rightarrow -\frac{2}{t} = \ln x + c$$

$$\Rightarrow -\frac{2x}{y} = \ln x + c$$

$$-\frac{2\times 1}{y} = 0 + c \Rightarrow c = -1$$

$$-\frac{2x}{y} = \ln x - 1$$

at 
$$x = 1/2$$

$$\frac{-2 \times \frac{1}{2}}{y} = \ln\left(\frac{1}{2}\right) - 1$$
$$-\frac{1}{2} = \ln\left(\frac{1}{2}\right) - 1 \Rightarrow u = \frac{1}{2}$$

The curve satisfying the differential equation,  $\left(x^2-y^2\right)dx+2xydy=0$  and passing

---

## Q.25

through the point (1, 1) is:

- (a) a circle of radius one
- (b) a hyperbola
- (c) an ellipse
- (d) a circle of radius two

**Correct Answer:** a circle of radius one

**Solution:**

$$\left(x^2 - y^2\right)dx + 2xydy = 0$$

$$\frac{dy}{dx} = \frac{y^2 - x^2}{2xy}$$

If 
$$y = kx$$

$$\frac{dy}{dx} = \left(k + x\frac{dk}{dx}\right)$$

$$k + x \frac{dk}{dx} = \frac{k^2 - 1}{2k}$$

$$x\frac{dk}{dx} = \frac{k^2 - 1}{2k} - k = \frac{k^2 - 1 - 2k^2}{2k}$$

$$x\frac{dk}{dx} = \frac{-(k^2 + 1)}{2k}$$

$$\int \frac{2kdk}{k^2 + 1} = \int -\frac{dx}{x}$$

$$\ln\left(k^{2}+1\right) = -\ln\left(x\right) + C$$

$$\ln (k^2 + 1) = -\ln (x) + \ln(k^2 + 1) + \ln x = \ln C$$

$$x(k^2 + 1) = C$$

$$(\frac{x^2 + y^2}{x^2})x = C$$

$$x^2 + y^2 = Cx$$

$$x(k^2 + 1) = C$$

$$\left(\frac{x^2 + y^2}{2}\right)x = C$$

$$x^2 + y^2 = Cx$$

$$x^2 + y^2 = 2x \Rightarrow (x-1)^2 + y^2 = 1$$

---

## Q.26

If 
$$x \frac{dy}{dx} = y(\log y - \log x + 1)$$
, then the solution of the equation is

- (a) $$x \log \left(\frac{y}{x}\right) = cy$$
- (b) $$y \log \left(\frac{x}{y}\right) = cx$$
- (c) $$\log\left(\frac{x}{y}\right) = cy$$
- (d) $$\log\left(\frac{y}{x}\right) = cx$$

**Correct Answer:** $$\log\left(\frac{y}{x}\right) = cx$$

**Solution:**

of the equation is

Option 1: 
$$x \log \left(\frac{y}{x}\right) = cy$$

Option 2: 
$$y \log \left(\frac{x}{y}\right) = cx$$

Option 3: 
$$\log\left(\frac{x}{y}\right) = cy$$

Option 4: 
$$\log\left(\frac{y}{x}\right) = cx$$

Correct Answer: 
$$\log\left(\frac{y}{x}\right) = cx$$

### Solution:

$$x \cdot \frac{dy}{dx} = y(\log y - \log x + 1)$$

$$\Rightarrow \frac{dy}{dx} = \frac{y}{x} (\log \frac{y}{x} + 1)$$

Put 
$$y = vx$$

$$v + x\frac{dv}{dx} = v + v\log v$$

$$\int \frac{dv}{v \log v} = \int \frac{dx}{x}$$

$$\Rightarrow \log(\log v) = \log x + k = \log(cx)$$

$$\Rightarrow \log v = cx$$

$$\Rightarrow \log\left(\frac{y}{x}\right) = cx$$



Let Q be the mirror image of the point  $\mathrm{P}(1,0,1)$  with respect to the plane S:x+y+z=5.

---

## Q.27

Let the solution curve y=y(x) of the differential equation

$$\left[\frac{x}{\sqrt{x^2 - y^2}} + e^{\frac{y}{x}}\right] x \frac{dy}{dx} = x + \left[\frac{x}{\sqrt{x^2 - y^2}} + e^{\frac{y}{x}}\right] y$$

pass through the points (1,0) and  $(2\alpha,\alpha),\alpha>0$ . Then  $\alpha$  is equal to

- (a) $$\frac{1}{2} \exp \left( \frac{\pi}{6} + \sqrt{\mathrm{e}} - 1 \right)$$
- (b) $$\frac{1}{2}\exp\left(\frac{\pi}{3} + \mathrm{e} - 1\right)$$
- (c) $$\exp\left(\frac{\pi}{6} + \sqrt{e} + 1\right)$$
- (d) $$2\exp\left(\frac{\pi}{3} + \sqrt{\mathrm{e}} - 1\right)$$
- (a) 15
- (b) 11
- (c) 13
- (d) 17

**Correct Answer:** $$\frac{1}{2} \exp\left(\frac{\pi}{6} + \sqrt{e} - 1\right)$$

**Solution:**

curve y=y(x) of the differential equation

$$\left[\frac{x}{\sqrt{x^2 - y^2}} + e^{\frac{y}{x}}\right] x \frac{dy}{dx} = x + \left[\frac{x}{\sqrt{x^2 - y^2}} + e^{\frac{y}{x}}\right] y$$

pass through the points (1,0) and  $(2\alpha,\alpha),\alpha>0$ . Then  $\alpha$  is equal to

Option 1: 
$$\frac{1}{2} \exp \left( \frac{\pi}{6} + \sqrt{\mathrm{e}} - 1 \right)$$

Option 2: 
$$\frac{1}{2}\exp\left(\frac{\pi}{3} + \mathrm{e} - 1\right)$$

Option 3:

$$\exp\left(\frac{\pi}{6} + \sqrt{e} + 1\right)$$

Option 4: 
$$2\exp\left(\frac{\pi}{3} + \sqrt{\mathrm{e}} - 1\right)$$

Correct Answer:

$$\frac{1}{2} \exp\left(\frac{\pi}{6} + \sqrt{e} - 1\right)$$

**Solution:** 

Let 
$$\frac{y}{x} = t \implies \frac{dy}{dx} = t + \frac{x dt}{dx}$$
.

$$\left[\frac{1}{\sqrt{1-t^2}}+e^t\right]x\left(t+\frac{x\,dt}{dx}\right)=x+\left[\frac{1}{\sqrt{1-t^2}}+e^t\right]t^x$$

$$\Rightarrow \, \frac{t}{\sqrt{1-t^2}} + \frac{x}{\sqrt{1-t^2}} \frac{dt}{dx} + t \, e^t + x \, e^t \frac{dt}{dx} = 1 + \frac{t}{\sqrt{1-t^2}} + t \, e^t$$

$$\Rightarrow \frac{x}{\sqrt{1-t^2}} \frac{dt}{dx} + x e^t \frac{dt}{dx} = 1$$



$$\Rightarrow \int \frac{dt}{\sqrt{1-t^2}} + \int e^t \, dt = \int \frac{dx}{x}$$

$$\Rightarrow \sin^{-1} t + e^t = \ln x + c$$

$$\Rightarrow \sin^{-1} \left(\frac{y}{x}\right) + e^{y/x} = \ln x + c, \text{ at } x = 1, y = 0$$

$$\Rightarrow c = 1, \text{ Also at } x = 2\alpha, y = \alpha$$

$$\Rightarrow \sin^{-1} \left(\frac{\alpha}{2\alpha}\right) + e^{\alpha/2\alpha} = \ln 2\alpha + 1$$

$$\Rightarrow \frac{\pi}{6} + e^{1/2} = 1 + \ln 2\alpha \Rightarrow \ln 2\alpha = \frac{\pi}{6} + \sqrt{e} - 1$$

$$\Rightarrow \alpha = \frac{1}{2} \exp\left(\frac{\pi}{6} + \sqrt{e} - 1\right)$$

Option (A)

$$x\frac{dy}{dx}-y=\sqrt{y^2+16x^2},$$
  $y(1)=3$  be  $y=y(x)$  . Then  $y(2)$  is equal to :

### Option 1:

15

### Option 2:

11

### Option 3:

13

## Option 4:

17

### Correct Answer:

15

Solution: 
$$x \frac{dy}{dx} - y = \sqrt{y^2 + 16x^2}$$

$$\Rightarrow \frac{dy}{dx} = \frac{y + \sqrt{y^2 + 16x^2}}{x}$$



Let 
$$y = vx$$

$$\frac{\mathrm{d}y}{\mathrm{d}x} = v + x \frac{\mathrm{d}v}{\mathrm{d}x}$$

$$\Rightarrow v + x \frac{dv}{dx} = \frac{vx + \sqrt{v^2x^2 + 16x^2}}{x}$$

$$\Rightarrow$$
 v + x $\frac{dv}{dx}$  = v +  $\sqrt{v^2 + 16}$ 

$$\Rightarrow \frac{dv}{\sqrt{v^2 + 16}} = \frac{dx}{x}$$

### Integrating

$$\Rightarrow \ln \left| v + \sqrt{v^2 + 16} \right| = \ln x + \ln k$$

$$\Rightarrow$$
 v +  $\sqrt{v^2 + 16} = kx$ 

$$\Rightarrow \frac{y}{x} + \sqrt{\frac{y^2}{x^2} + 16} = kx$$

As 
$$y(1) = 3$$

$$\Rightarrow 3 + \sqrt{9 + 16} = k$$

$$\Rightarrow k = 8$$

For 
$$x = 2$$

$$\frac{y}{2} + \sqrt{\frac{y^2}{4} + 16} = 8 \times 2$$

$$\Rightarrow y + \sqrt{y^2 + 64} = 32$$

$$\Rightarrow \sqrt{y^2 + 64} = -y + 32$$

$$\Rightarrow$$
 y<sup>2</sup> + 64 = y<sup>2</sup> + 1024 - 64y

$$\Rightarrow 64y = 960$$

$$\Rightarrow$$
 y = 15

Hence answer is option 1

---

## Q.28

Let the solution curve of the differential equation  $x \, dy = \left(\sqrt{x^2 + y^2} + y\right) dx, x > 0$ , intersect the line x=1 at y=0 at y=0 and the line x=2 at  $y=\alpha$ . Then the value of  $\alpha$  is:

#

- (a) $\frac{\textit{
- (b) }}{\frac{3}{2}}$
- (c) $-\frac{3}{2}$ # $\frac{\textit{
- (d) }}{\frac{5}{2}}$ # $\frac{\textit{

**Correct Answer:** }}{\frac{3}{2}}$

**Solution:**

curve of the differential equation  $x \, dy = \left(\sqrt{x^2 + y^2} + y\right) dx, x > 0$ , intersect the line x=1 at y=0 at y=0 and the line x=2 at  $y=\alpha$ . Then the value of  $\alpha$  is:

# Option 1:

# $\frac{\textit{Option 2:}}{\frac{3}{2}}$

Option 3:  $-\frac{3}{2}$ 

# $\frac{\textit{Option 4:}}{\frac{5}{2}}$

# $\frac{\textit{Correct Answer:}}{\frac{3}{2}}$

### **Solution:**



$$x dy = \left(\sqrt{x^2 + y^2} + y\right) dx$$

$$x dy - y dx = \sqrt{x^2 + y^2} dx$$

$$\frac{x dy - y dx}{x^2} = \sqrt{1 + \frac{y^2}{x^2}} \cdot \frac{dx}{x}$$

$$\frac{d\left(\frac{y}{x}\right)}{\sqrt{1 + \left(\frac{y}{x}\right)^2}} = \frac{dx}{x}$$

$$\ln\left(\frac{y}{x} + \sqrt{\left(\frac{y}{x}\right)^2 + 1}\right) = \ln x + \ln c$$

$$\frac{y + \sqrt{y^2 + x^2}}{x} = cx$$

$$y + \sqrt{y^2 + x^2} = cx^2$$

$$x = 1, y = 0 \Rightarrow 0 + 1 = c \Rightarrow c = 1$$
curve is  $y + \sqrt{x^2 + y^2} = x^2$ 

$$x = 2, y = \alpha$$

$$2 + \sqrt{4 + \alpha^2} = 4$$

$$4 + \alpha^2 = 16 + \alpha^2 = 8\alpha$$

$$\alpha = \frac{3}{2}$$

---

## Q.29

Let 
$$y=y(x)$$
 be the solution of the differential equation  $x\tan\left(\frac{y}{x}\right)dy=\left(y\tan\left(\frac{y}{x}\right)-x\right)dx$ ,  $-1\leq x\leq 1,y\left(\frac{1}{2}\right)=\frac{\pi}{6}$ . Then the area of the region bounded by the curves  $x=0,x=\frac{1}{\sqrt{2}}$  and  $y=y(x)$  in the upper half plane is :

- (a) $$\frac{1}{8}(\pi - 1)$$
- (b) $$\frac{1}{12}(\pi-3)$$
- (c) $$\frac{1}{4}(\pi-2)$$
- (d) $$\frac{1}{6}(\pi - 1)$$

**Correct Answer:** $$\frac{1}{8}(\pi - 1)$$

**Solution:**

of the differential equation  $x\tan\left(\frac{y}{x}\right)dy=\left(y\tan\left(\frac{y}{x}\right)-x\right)dx$ ,  $-1\leq x\leq 1,y\left(\frac{1}{2}\right)=\frac{\pi}{6}$ . Then the area of the region bounded by the curves  $x=0,x=\frac{1}{\sqrt{2}}$  and  $y=y(x)$  in the upper half plane is :

Option 1: 
$$\frac{1}{8}(\pi - 1)$$

Option 2: 
$$\frac{1}{12}(\pi-3)$$

Option 3: 
$$\frac{1}{4}(\pi-2)$$



# Option 4:

$$\frac{1}{6}(\pi - 1)$$

### Correct Answer:

$$\frac{1}{8}(\pi - 1)$$

### Solution:

$$x \tan\left(\frac{y}{x}\right) dy = \left(y \tan\left(\frac{y}{x}\right) - x\right) dx$$

$$\Rightarrow \tan\left(\frac{y}{x}\right) \cdot \frac{dy}{dx} = \frac{y}{x} \tan\left(\frac{y}{x}\right) - 1.$$

Let 
$$\frac{y}{x} = v \Rightarrow y = vx \Rightarrow \frac{dy}{dx} = v + x\frac{dv}{dx}$$

$$\Rightarrow \tan(v) \cdot \left(v + x \frac{dv}{dx}\right) = v \tan v - 1.$$

$$\Rightarrow v + x \left(\frac{dv}{dx}\right) = v - \cot v$$

$$\Rightarrow x \frac{dv}{dx} = -\cot v$$

$$\Rightarrow -\tan v dv = \frac{dx}{x}.$$

$$\Rightarrow \log(\cos v) = \log(kx)$$

$$\Rightarrow \cos v = kx$$

$$\Rightarrow \cos\left(\frac{y}{x}\right) = kx$$

$$\Rightarrow y = x \cos^{-1}(kx)$$

Given, 
$$y\left(\frac{1}{2}\right) = \frac{\pi}{6} \Rightarrow \frac{\pi}{6} = \frac{1}{2} \cdot \cos^{-1}\left(\frac{k}{2}\right)$$

$$\Rightarrow \frac{\pi}{3} = \cos^{-1}\left(\frac{k}{2}\right) \Rightarrow \frac{k}{2} = \cos\frac{\pi}{3}$$

$$\Rightarrow \frac{k}{2} = \frac{1}{2} \Rightarrow k = 1.$$

$$\Rightarrow y = x \cos^{-1}(x).$$

Required area 
$$=\int_0^{1/\sqrt{2}} x \cdot \cos^{-1} x. dx$$

Integrating by parts



$$\begin{split} &=\frac{x^2}{2}\cdot\cos^{-1}x\bigg|_0^{1/\sqrt{2}}+\int_0^{\frac{1}{\sqrt{2}}}\frac{x^2}{2\sqrt{1-x^2}}dx.\\ &=\left(\frac{1}{4}\cdot\frac{\pi}{4}-0\right)-\frac{1}{2}\int_0^{\frac{1}{\sqrt{2}}}\frac{1-x^2-1}{\sqrt{1-x^2}}dx.\\ &=\frac{\pi}{16}-\frac{1}{2}\left[\int_0^{\frac{1}{\sqrt{2}}}\sqrt{1-x^2}dx-\int_0^{\frac{1}{\sqrt{2}}}\frac{1}{\sqrt{1-x^2}}dx\right].\\ &=\frac{\pi}{16}-\frac{1}{2}\left[\frac{\sin^{-1}x}{2}\bigg|_0^{\frac{1}{\sqrt{2}}}+\frac{x\sqrt{1-x^2}}{2}\bigg|_0^{\frac{1}{\sqrt{2}}}-\sin^{-1}x\bigg|_0^{\frac{1}{\sqrt{2}}}\right]\\ &=\frac{\pi}{16}-\frac{1}{2}\left[\left(\frac{\pi}{8}-0\right)+\frac{1}{4}-\left(\frac{\pi}{4}-0\right)\right].\\ &=\frac{\pi}{16}-\frac{\pi}{16}-\frac{1}{8}+\frac{\pi}{8}.\\ &=\frac{1}{8}(\pi-1). \end{split}$$

Hence, the correct answer is option (1)

---

## Q.30

Let 
$$y=y(x)$$
 be the solution of the differential equation  $\left(x^2-3y^2\right)dx+3xydy=0,$   $y(1)=1$  Then  $6y^2(e)$  is equal to

- (a) $$2e^2$$
- (b) $$3e^2$$
- (c) $$e^{2}$$
- (d) $\frac{3}{2}e^2$ $$\frac{3}{2}e^2$$

**Correct Answer:** $$2e^2$$

**Solution:**

of the differential equation  $\left(x^2-3y^2\right)dx+3xydy=0,$   $y(1)=1$  Then  $6y^2(e)$  is equal to

Option 1:

$$2e^2$$

Option 2:

$$3e^2$$

Option 3:

$$e^{2}$$



# Option 4: $\frac{3}{2}e^2$

$$\frac{3}{2}e^2$$

### Correct Answer:

$$2e^2$$

**Solution:** 

$$(x^2 - 3y^2) dx + 3xydy = 0$$
$$\frac{dy}{dx} = \frac{3y^2 - x^2}{3xy}$$

$$y = vx$$

$$\frac{dy}{dx} = v + x \frac{dv}{dx}$$

$$v + x \frac{dv}{dx} = \frac{3v^2x^2 - x^2}{3vx^2}$$
$$v + x \frac{dv}{dx} = \frac{3v^2 - 1}{3v}$$
$$\frac{xdy}{dx} = \frac{3v^2 - 1}{3v} - v \Rightarrow \frac{-1}{3v}$$

$$\frac{xay}{dx} = \frac{3v^2 - 1}{3v} - v \Rightarrow \frac{-1}{3v}$$
$$3vdv = -\frac{dx}{x}$$

$$\frac{3v^2}{2} = -\ln x + C[y(1) = 1]$$

$$\frac{3y^2}{2x^2} = -\ln x + C$$

$$C=\frac{3}{2}$$

$$\frac{3y^2}{2x^2} = \frac{3}{2}\ln e = \ln x$$

$$\therefore 3y^2 = 3x^2 \ln e - 2x^2 \ln x$$

$$x = e - 3y^2 = 3e^2 \ln e - 2e^2 \ln e$$

$$= e^2 \ln e$$
$$= e^2$$

$$= e^2$$

$$6y^2 = 2e^2$$

The solution of the differential equation  $\frac{dy}{dx}=-\left(\frac{x^2+3y^2}{3x^2+u^2}\right),y(1)=0$  is

---

## Q.31

Let 
$$\beta=\lim_{{\rm x}\to 0} \frac{\alpha{\rm x}-({\rm e}^{2{\rm x}}-1)}{\alpha{\rm x}\,({\rm e}^{3{\rm x}}-1)}$$
 for some  $\alpha\in\mathbb{R}$ . Then the value of  $\alpha+\beta$  is:

# **

- (a) 14 $$\frac{14}{5}$$ # $\frac{\textit{
- (b) }}{\frac{3}{2}}$ # $\frac{\textit{
- (c) }}{\frac{5}{2}}$
- (d) $\frac{\textit{

**Correct Answer:** }}{\frac{5}{2}}$

**Solution:**

$$\lim_{x \to 0} \frac{\alpha x - (e^{3x} - 1)}{\alpha x (e^{3x} - 1)}$$

$$= \lim_{x \to 0} \frac{\alpha x - \left(1 + 3x + \frac{9x^2}{2} + \dots - 1\right)}{\alpha x \quad \left(\frac{e^{3x} - 1}{3x} \cdot 3x\right)}$$

$$= \lim_{x \to 0} \frac{(\alpha - 3)x - \frac{9x^2}{2} + \cdots}{3\alpha x^2}$$

For this lmit to exist  $\alpha-3=0$ 

$$\Rightarrow \alpha = 3 \text{ and } -\frac{9}{2 \cdot (3\alpha)} = \beta$$



$$\Rightarrow \beta = \frac{-9}{6 \cdot 3} = -\frac{1}{2}.$$

$$\therefore \alpha + \beta = 3 - \frac{1}{2} = \frac{5}{2}$$

Hence correct option is 3

---

## Q.32

If the solution curve of the differential equation  $\frac{dy}{dx}=\frac{x+y-2}{x-y}$  passes through the points (2,1) and (k+1,2), k>0, then

- (a) $$2\tan^{-1}\left(\frac{1}{k}\right) = \log_{e}\left(k^2 + 1\right)$$
- (b) $$\tan^{-1}\left(\frac{1}{k}\right) = \log_{e}\left(k^2 + 1\right)$$
- (c) $$2\tan^{-1}\left(\frac{1}{k+1}\right) = \log_e\left(k^2 + 2k + 2\right)$$
- (d) $$2\tan^{-1}\left(\frac{1}{k}\right) = \log_e\left(\frac{k^2+1}{k^2}\right)$$
- (a) $2\phi(1)$
- (b) $\phi(1)$
- (c) $4\phi(2)$
- (d) $4\phi(1)$
- (a) $$y = x \ln x + x$$
- (b) $$y = \ln x + x$$
- (c) $$y = x \ln x + x^2$$
- (d) $$y = x e^{(x-1)}$$

**Correct Answer:** $$2\tan^{-1}\left(\frac{1}{k}\right) = \log_e\left(k^2 + 1\right)$$

**Solution:**

curve of the differential equation  $\frac{dy}{dx}=\frac{x+y-2}{x-y}$  passes through the points (2,1) and (k+1,2), k>0, then

Option 1: 
$$2\tan^{-1}\left(\frac{1}{k}\right) = \log_{e}\left(k^2 + 1\right)$$

Option 2: 
$$\tan^{-1}\left(\frac{1}{k}\right) = \log_{e}\left(k^2 + 1\right)$$

Option 3: 
$$2\tan^{-1}\left(\frac{1}{k+1}\right) = \log_e\left(k^2 + 2k + 2\right)$$

Option 4: 
$$2\tan^{-1}\left(\frac{1}{k}\right) = \log_e\left(\frac{k^2+1}{k^2}\right)$$



Correct Answer:

$$2\tan^{-1}\left(\frac{1}{k}\right) = \log_e\left(k^2 + 1\right)$$

**Solution:** 

$$\frac{(1-w)dw}{1+u^2} = \frac{du}{u}$$
Let  $u = x + h, v = y + k$ .
$$\Rightarrow du = dx \text{ and } dr = dy$$

$$\therefore \frac{dv}{du} = \frac{u - h + v - k - 2}{u - h - v + k}$$

$$\Rightarrow -h - k - 2 = 0 \text{ and } -h + k = 0 + k = 0 + k = 0$$

$$\Rightarrow h = k = -1$$

$$\frac{dv}{du} = \frac{u + v}{u - v}$$

$$\frac{dv}{du} = \frac{u + v}{u - v}$$

$$\frac{dv}{du} = \frac{u + v}{u - v}$$

$$\frac{dv}{du} = \frac{u + v}{u - v}$$

$$\frac{dv}{du} = \frac{u + v}{u - v}$$

$$\frac{dv}{du} = \frac{u + v}{u - v}$$

$$\frac{dv}{du} = \frac{u + v}{u - v}$$

$$\frac{dv}{du} = \frac{u + v}{u - v}$$

$$\frac{dv}{du} = w + u \frac{dw}{du}$$

$$\frac{dv}{du} = w + u \frac{dw}{du}$$

$$\frac{dv}{du} = w + u \frac{dw}{du}$$

$$\frac{dv}{du} = \frac{1 + w}{1 - w}$$

$$\frac{dv}{du} = \frac{1 + w}{1 - w}$$

$$\frac{dv}{du} = \frac{1 + w}{1 - w}$$

$$\frac{dv}{du} = \frac{1 + w}{1 - w}$$

$$2 tan^{-1} \left(\frac{1}{k}\right) - \log\left(\frac{k^2 + 1}{k^2}\right) - 2 \log k = 0$$

$$2 tan^{-1} \left(\frac{1}{k}\right) = \log\left(k^2 + 1\right)$$

$$\therefore \text{ option(1)}$$

If 
$$y \frac{\mathrm{d}y}{\mathrm{d}x} = x \left[ \frac{y^2}{x^2} + \frac{\phi\left(\frac{y^2}{x^2}\right)}{\phi\left(\frac{y^2}{x^2}\right)} \right]$$
,  $x > 0, \phi > 0$ , and  $y(1) = -1$ , then  $\phi\left(\frac{y^2}{4}\right)$  is equal to :

Option 1:  $2\phi(1)$ 

Option 2:  $\phi(1)$ 



## Option 3:

 $4\phi(2)$ 

### Option 4:

 $4\phi(1)$ 

### Correct Answer:

 $4\phi(1)$ 

### **Solution:**

Let y = xt

$$\Rightarrow \frac{dy}{dx} = t + \frac{xdt}{dx}$$

$$tx\left(t + \frac{xdt}{dx}\right) = x\left[t^2 + \frac{\phi(t^2)}{\phi'(t^2)}\right]$$

$$t^{2} + tx \frac{dt}{dx} = t^{2} + \frac{\phi(t^{2})}{\phi'(t^{2})}$$

$$\Rightarrow \int \frac{t\left(\phi'(t^2)\right)dt}{\phi(t^2)} = \int \frac{dx}{x}$$

$$\Rightarrow \frac{1}{2} \int \frac{2t\phi'(t^2) dt}{\phi(t^2)} = \ln x + c$$

Let 
$$\phi(t^2) = u \Rightarrow du = 2t \cdot \phi'(t^2)$$

$$\Rightarrow \frac{1}{2} \int \frac{du}{u} = \ln x + c$$

$$\Rightarrow \frac{1}{2}lnu = lnx + c$$

$$\Rightarrow \frac{1}{2}ln\left(\phi\left(t^{2}\right)\right) = ln x + c$$

$$\Rightarrow \phi(t^2) = Kx^2$$

$$\Rightarrow \phi\left(\frac{y^2}{x^2}\right) = Kx^2$$

$$x=-1;y=1\Rightarrow\phi\left(1\right)=K$$
 .....(1)

$$\phi\left(\frac{y^2}{4}\right) = K(2)^2 - 4K = 4\phi(1)$$



satisfying the condition 
$$y(1)=1\,$$
 is

Option 1:

$$y = x \ln x + x$$

Option 2:

$$y = \ln x + x$$

Option 3:

$$y = x \ln x + x^2$$

Option 4: 
$$y = x e^{(x-1)}$$

Correct Answer:

$$y = x \ln x + x$$

### **Solution:**

As we learnt in

Linear Differential Equation -

$$\frac{dy}{dx} + Py = Q$$

- wherein

$$\frac{dy}{dx} = \frac{x+y}{x} = 1 + \frac{y}{x}$$

$$\Rightarrow \frac{dy}{dx} - \frac{y}{x} = 1$$

Put 
$$P=-\frac{1}{x}$$
 ,  $Q=1$ 

$$\int -\frac{1}{x} \, dx = -\log x = \log \frac{1}{x}$$

$$I.F. = e^{\log^{1/x}} = \frac{1}{x}$$

Solution is 
$$y$$
 ,  $\frac{1}{x} = \int \frac{1}{x} dx = \log x + C$ 



$$y = x \log x + cx$$

$$\frac{1}{1} = \log 1 + C \quad \Rightarrow C = 1$$

---

## Q.33

If a curve 
$$y=f(x)$$
 passes through the point  $(1,-1)$  and satisfies the differential equation,  $y(1+xy)dx=xdy$  then  $f\left(-\frac{1}{2}\right)$ 

is equal to:

 $\begin{array}{l} \textit{

- (a) } \\ -\frac{2}{5} \end{array}$ $$-\frac{2}{5}$$ $$\begin{array}{c} \textit{
- (b) } \\ -\frac{4}{5} \end{array}$$ $\frac{\textit{
- (c) }}{5}$ $$\frac{2}{5}$$
- (d) $\frac{4}{5}$ $\frac{\textit{

**Correct Answer:** }}{\frac{4}{5}}$

**Solution:**

As we learnt in

Linear Differential Equation -

$$\frac{dy}{dx} + Py = Q$$

- wherein



$$\frac{dy}{dx} \cdot x = y + xy^2$$

$$\Rightarrow \frac{1}{y^2} \frac{dy}{dx} = \frac{1}{y \cdot x} + 1 \Rightarrow put \frac{1}{y} = t$$

$$\Rightarrow -\frac{dt}{dx} = \frac{t}{x} + 1 \qquad \qquad -\frac{1}{y^2} \frac{dy}{dx} = \frac{dt}{dx}$$

$$\therefore \frac{dt}{dx} + \frac{t}{x} = -1$$

$$P = \frac{1}{x}, Q = -1$$

$$\int P.dx = logx$$

$$I.F. = e^{logx} = x$$

$$\therefore t.x = \int -xdx = -\frac{x^2}{2} + C$$

$$\Rightarrow \frac{x}{y} = -\frac{x^2}{2} + C \quad \Rightarrow -1 = -\frac{1}{2} + C \Rightarrow C = -\frac{1}{2}$$

$$\therefore \frac{x}{y} = -\frac{x^2}{2} - \frac{1}{2}$$

Put 
$$x = -\frac{1}{2}$$

$$\Rightarrow -\frac{1}{2u} = -\frac{1}{8} - \frac{1}{2}$$

$$\Rightarrow \frac{1}{y} = \frac{1}{4} + 1 = \frac{5}{4}$$

$$\therefore y = \frac{4}{5}$$

---

## Q.34

The general solution of the differential equation, 
$$\sin 2x \left(\frac{dy}{dx} - \sqrt{\tan x}\right) - y = 0$$
, is :

$$y\sqrt{\tan x} = x + c$$



### Option 2:

$$y\sqrt{\cot x} = \tan x + c$$

### Option 3:

$$y\sqrt{\tan x} = \cot x + c$$

### Option 4:

$$y\sqrt{\cot x} = x + c$$

### Correct Answer:

$$y\sqrt{\cot x} = x + c$$

### **Solution:**

As we learnt in

Linear Differential Equation -

$$\frac{dy}{dx} + Py = Q$$

- wherein

$$Sin2x(\frac{dy}{dx} - \sqrt{tanx}) = y$$

$$=> \frac{dy}{dx} - \sqrt{tanx} = ycosec2x$$

$$=> \frac{dy}{dx} - ycosec2x = \sqrt{tanx}$$

=>P=-cosec2x 
$$\Delta Q = \sqrt{\tan x}$$

$$-\int cosec2x dx = -\frac{1}{2}log \left| cosec2x - cot2x \right|$$

$$= \log|\csc 2x + \cot 2x|^{\frac{1}{2}}$$

$$\text{I.F.} =_{\rho} log |cosec2x + cot2x|^{1/2}$$

$$= |cosec2x + cot2x|^{\frac{1}{2}}$$

$$\therefore y\sqrt{\cos ec2x + \cot 2x} = \int \sqrt{\tan x(\csc 2x + \cot 2x)} dx$$

$$= \int \sqrt{\tan x \cot x} \ dx = \int 1.dx = x + c$$

- (b) $$y\sqrt{\cot x} = \tan x + c$$
- (c) $$y\sqrt{\tan x} = \cot x + c$$
- (d) $$y\sqrt{\cot x} = x + c$$

**Correct Answer:** $$y\sqrt{\cot x} = x + c$$

**Solution:**

of the differential equation, 
$$\sin 2x \left(\frac{dy}{dx} - \sqrt{\tan x}\right) - y = 0$$
, is :

$$y\sqrt{\tan x} = x + c$$



### Option 2:

$$y\sqrt{\cot x} = \tan x + c$$

### Option 3:

$$y\sqrt{\tan x} = \cot x + c$$

### Option 4:

$$y\sqrt{\cot x} = x + c$$

### Correct Answer:

$$y\sqrt{\cot x} = x + c$$

### **Solution:**

As we learnt in

Linear Differential Equation -

$$\frac{dy}{dx} + Py = Q$$

- wherein

$$Sin2x(\frac{dy}{dx} - \sqrt{tanx}) = y$$

$$=> \frac{dy}{dx} - \sqrt{tanx} = ycosec2x$$

$$=> \frac{dy}{dx} - ycosec2x = \sqrt{tanx}$$

=>P=-cosec2x 
$$\Delta Q = \sqrt{\tan x}$$

$$-\int cosec2x dx = -\frac{1}{2}log \left| cosec2x - cot2x \right|$$

$$= \log|\csc 2x + \cot 2x|^{\frac{1}{2}}$$

$$\text{I.F.} =_{\rho} log |cosec2x + cot2x|^{1/2}$$

$$= |cosec2x + cot2x|^{\frac{1}{2}}$$

$$\therefore y\sqrt{\cos ec2x + \cot 2x} = \int \sqrt{\tan x(\csc 2x + \cot 2x)} dx$$

$$= \int \sqrt{\tan x \cot x} \ dx = \int 1.dx = x + c$$

---

## Q.35

Let y(x) be the solution of the differential equation

$$(x \log x)\frac{dy}{dx} + y = 2x \log x, (x \ge 1).$$

Then *y(e)* is equal to :

- (a) e
- (b) 0
- (c) 2
- (d) 26

**Correct Answer:** 2

**Solution:**

of the differential equation

$$(x \log x)\frac{dy}{dx} + y = 2x \log x, (x \ge 1).$$

Then *y(e)* is equal to :

### Option 1:

e

### Option 2:

0

### Option 3:

2

### Option 4:

26

### Correct Answer:

2

### **Solution:**

As we learnt in

Linear Differential Equation -

$$\frac{dy}{dx} + Py = Q$$

- wherein

$$(x \log x) \frac{dy}{dx} + y = 2x \log x$$

$$=>\frac{dy}{dx}+\frac{y}{xlogx}=2$$

$$P = \frac{1}{xlogx}, \quad Q = 2$$

$$\therefore \int Pdx = \int \frac{1}{x \log x} dx = \log \log x$$



$$\text{I.F. } :: e^{\log \log x} \ = \ \log x$$

$$\therefore y.logx \ = \ 2 \int logx dx \ = 2[xlogx - x] + C$$

Put x=1

$$y.0 = 2[0-1] + C = C - 2$$

at x=e

$$y.1 = 2[e - e] + C = C = 2 => y = 2$$

---

## Q.36

Let 
$$y=y(x)$$
 be the solution of the differential equation

$$\sin x \frac{\mathrm{d}y}{\mathrm{d}x} + y \cos x = 4x.$$

$$x\epsilon\left(0,\pi\right)$$
 . If  $y\left(\frac{\pi}{2}\right)=0$  , then  $y\left(\frac{\pi}{6}\right)$  is equal to:

- (a) $$\frac{-4}{9}\pi^2$$
- (b) $$\frac{4}{9\sqrt{3}}\pi^2$$
- (c) $$\frac{-8}{9\sqrt{3}}\pi^2$$ $$\frac{\text{
- (d) }}{8} \pi^2$$

**Correct Answer:** $\frac{-8}{9}\pi^2$ $$\frac{-8}{9}\pi^{2}$$

**Solution:**

of the differential equation

$$\sin x \frac{\mathrm{d}y}{\mathrm{d}x} + y \cos x = 4x.$$

$$x\epsilon\left(0,\pi\right)$$
 . If  $y\left(\frac{\pi}{2}\right)=0$  , then  $y\left(\frac{\pi}{6}\right)$  is equal to:

Option 1: 
$$\frac{-4}{9}\pi^2$$

Option 2: 
$$\frac{4}{9\sqrt{3}}\pi^2$$

Option 3: 
$$\frac{-8}{9\sqrt{3}}\pi^2$$

$$\frac{\text{Option 4:}}{8} \pi^2$$

# Correct Answer: $\frac{-8}{9}\pi^2$

$$\frac{-8}{9}\pi^{2}$$

### **Solution:**

As we have learnt

Linear Differential Equation -



$$\frac{dy}{dx} + Py = Q$$

- wherein

P, Q are functions of x alone.

$$\frac{dy}{dx} + y \cot x = 4x \csc x$$

$$\mathsf{IF} = e^{\int P(dx)}$$

$$= e^{\int \cot x dx} = e^{\ln(\sin x)} = \sin x$$

Thus  $y \sin x = \int 4x \csc x \sin x dx$ 

$$y\sin x = \int 4x dx = 2x^2 + c$$

also 
$$x=\pi/2, y=0$$

$$0=2(\frac{\pi}{2})^2+c\Rightarrow c=-\pi^2/2$$

Thus 
$$y \sin x = 2x^2 - \pi^2/2$$

$$\operatorname{put} x = \pi/6$$

and 
$$y=-\frac{8}{9}\pi^2$$

---

## Q.37

Let 
$$y=y(x)$$
 be the solution of the differential equation,  $x\frac{dy}{dx}+y=x\log_e x,\ \ (x>1)$  . If  $2y(2)=\log_e 4-1$ , then  $y(e)$  is equal to :

- (a) $\frac{e^2}{4}$ $$\frac{e^2}{4}$$
- (b) $\stackrel{e}{e}$ $$-\frac{e}{2}$$
- (c) $$-\frac{e^2}{2}$$
- (d) $\frac{e}{4}$ # $\frac{\textit{

**Correct Answer:** }}{4}$

**Solution:**

of the differential equation,  $x\frac{dy}{dx}+y=x\log_e x,\ \ (x>1)$  . If  $2y(2)=\log_e 4-1$ , then  $y(e)$  is equal to :

Option 1:  $\frac{e^2}{4}$ 

$$\frac{e^2}{4}$$

Option 2:  $\stackrel{e}{e}$ 

$$-\frac{e}{2}$$



Option 3: 
$$-\frac{e^2}{2}$$

# Option 4: $\frac{e}{4}$

# $\frac{\textit{Correct Answer:}}{4}$

### **Solution:**

Linear Differential Equation -

$$\frac{dy}{dx} + Py = Q$$

- wherein

P, Q are functions of x alone.

Linear Differential Equation -

Multiply by  $e^{SPdx}\,$  which is the Integrating factor

- wherein

P is the function of x alone

$$x\frac{dy}{dx} + y = x\log_e x, \ (x > 1).$$

$$\frac{dy}{dx} + \frac{y}{x} = \log_e x$$

$$I.F. = e^{\int \frac{dx}{x}} = x$$

$$yx = \int x \log_e x \ dx$$

$$=> xy = (\log_e x) \times \frac{x^2}{2} - \frac{x^2}{4} + C$$

Putting x = 2 we get C = 0

$$y = \frac{x}{2} \log_e x - \frac{x}{4}$$

$$y(e) = \frac{e}{2} - \frac{e}{4} = \frac{e}{4}$$

---

## Q.38

If 
$$y(x)$$
 is the solution of the differential equation  $\frac{dy}{dx}+(\frac{2x+1}{x})y=e^{-2x}, x>0,$  where  $y(1)=\frac{1}{2}e^{-2}$ , then :

- (a) $$y(\log_e 2) = \log_e 4$$
- (b) $$y(x)$$ is decreasing in  $(\frac{1}{2},1)$
- (c) $$y(\log_e 2) = \frac{\log_e 2}{4}$$
- (d) y(x) is decreasing in (0,1)

**Correct Answer:** $$y(x)$$ is decreasing in $(\frac{1}{2},1)$

**Solution:**

of the differential equation  $\frac{dy}{dx}+(\frac{2x+1}{x})y=e^{-2x}, x>0,$  where  $y(1)=\frac{1}{2}e^{-2}$ , then :

### Option 1:

$$y(\log_e 2) = \log_e 4$$

### Option 2:

$$y(x)$$
 is decreasing in  $(\frac{1}{2},1)$ 

### Option 3:

$$y(\log_e 2) = \frac{\log_e 2}{4}$$

### Option 4:

y(x) is decreasing in (0,1)

### Correct Answer:

$$y(x)$$
 is decreasing in  $(\frac{1}{2},1)$ 

### **Solution:**

Linear Differential Equation -

$$\frac{dy}{dx} + Py = Q$$

- wherein

P, Q are functions of x alone.

Linear Differential Equation -

Multiply by  $e^{SPdx}$  which is the Integrating factor

- wherein



P is the function of x alone

$$\frac{dy}{dx} + \left(2 + \frac{1}{x}\right)y = e^{-2x}$$

$$I \cdot F = e^{i}2 + \frac{1}{x}dx = e^{2x + \ln x} = x\varepsilon^{2x}$$

Solution of a differential equation,

$$y(1) = \frac{1}{2e^2} \Rightarrow c = 0$$

Hence, 
$$y = \frac{xe^{-2x}}{2}$$

$$\frac{dy}{dx} = \frac{e^{-2x}}{2} + \frac{x^2 e^{-2x}(-2)}{2}$$

$$= e^{-2x} \left[ \frac{1}{2} - x \right] < 0 \text{ if } x > \frac{1}{2}$$

$$\Rightarrow y(x) \, \text{is decreasing in} \, \big(\frac{1}{2},1\big)$$

---

## Q.39

If 
$$\frac{\mathrm{d}y}{\mathrm{d}x} + \frac{3}{\cos^2 x}y = \frac{1}{\cos^2 x}, x\epsilon\left(\frac{-\pi}{3}, \frac{\pi}{3}\right)$$
, and  $y\left(\frac{\pi}{4}\right) = \frac{4}{3}$ ,

then  $y(-\pi/4)$  equals

- (a) $$1/3 + e^6$$
- (b) 1/3
- (c) -4/3
- (d) $$1/3 + e^3$$
- (a) $\frac{7}{64}$
- (b) $\frac{1}{4}$
- (c) $\frac{49}{16}$
- (d) $\frac{13}{16}$
- (a) $$y(\frac{\pi}{4}) + y(\frac{-\pi}{4}) = \frac{\pi^2}{2} + 2$$
- (b) $$y'(\frac{\pi}{4}) + y'(\frac{-\pi}{4}) = -\sqrt{2}$$
- (c) $$y(\frac{\pi}{4}) - y(\frac{-\pi}{4}) = \sqrt{2}$$
- (d) $$y'(\frac{\pi}{4}) - y'(\frac{-\pi}{4}) = \pi - \sqrt{2}$$

**Correct Answer:** $$1/3 + e^6$$

**Solution:**

Linear Differential Equation -

$$\frac{dy}{dx} + Py = Q$$

- wherein

P, Q are functions of x alone.

Linear Differential Equation -

Multiply by  $e^{SPdx}$  which is the Integrating factor

- wherein

P is the function of x alone

$$\frac{dy}{dx} + 3sec^2x.y = sec^2x$$

From the concept

I.F. = 
$$e^{3\int sec^2xdx} = e^{3tanx}$$

or

$$y.e^{3tanx} = \frac{1}{3}e^{3tanx} + c....(1)$$

$$given, y\left(\frac{\pi}{4}\right) = \frac{4}{3}$$

$$\therefore \frac{4}{3}e^3 = \frac{1}{3}e^3 + c$$

$$c = e^3$$

Now put 
$$x=-\frac{\pi}{4} \ in \ (1)$$

$$y.e^{-3} = \frac{1}{3}e^{-3} + e^{3}$$

$$\therefore y = \frac{1}{3} + e^6$$



If y=y(x) is the solution of the differential equation,  $x\frac{dy}{dx}+2y=x^2$  satisfying y(1)=1 then  $y\left(\frac{1}{2}\right)$  is equal to

## Option 1:

 $\frac{7}{64}$ 

## Option 2:

 $\frac{1}{4}$ 

## **Option 3:** 49

 $\frac{49}{16}$ 

# **Option 4:** 13

 $\frac{13}{16}$ 

### Correct Answer: 49

 $\frac{49}{16}$ 

### **Solution:**

Linear Differential Equation -

$$\frac{dy}{dx} + Py = Q$$

- wherein

P, Q are functions of x alone.

Linear Differential Equation -

Multiply by  $e^{SPdx}$  which is the Integrating factor

- wherein

P is the function of x alone

Differential Equation can be written as.



$$\frac{\mathrm{d}y}{\mathrm{d}x} + 2\left(\frac{y}{x}\right) = x$$

from the concept we have learnt

$$\frac{\mathrm{d}y}{\mathrm{d}x} + P(x) \cdot y = Q(x)$$

If = 
$$e^{\int P \cdot dx} = x^2$$

Solution of this d.e is

$$Y(IF) = \int Q(IF) dx + C$$

So, 
$$\therefore yx^2 = \frac{x^4}{4} + C$$

given y(1) = 1

$$1 = \frac{1}{4} + C \Rightarrow C = \frac{3}{4}$$

$$y(x^2) = \frac{x^4}{4} + \frac{3}{4}$$

We need to find  $y\left(x=\frac{1}{2}\right)$ 

Put 
$$x = \frac{1}{2}$$

$$\frac{y}{4} = \frac{1}{64} + \frac{3}{4}$$

$$y = \frac{49}{16}$$

![](_page_67_Picture_14.jpeg)

$$\frac{\mathrm{d}y}{\mathrm{d}x} + ytanx = 2x + x^2tanx, x\epsilon(\frac{-\pi}{2}, \frac{\pi}{2}),$$

such that y(0) = 1. Then :



### Option 1:

$$y(\frac{\pi}{4}) + y(\frac{-\pi}{4}) = \frac{\pi^2}{2} + 2$$

Option 2: 
$$y'(\frac{\pi}{4}) + y'(\frac{-\pi}{4}) = -\sqrt{2}$$

### Option 3:

$$y(\frac{\pi}{4}) - y(\frac{-\pi}{4}) = \sqrt{2}$$

Option 4: 
$$y'(\frac{\pi}{4}) - y'(\frac{-\pi}{4}) = \pi - \sqrt{2}$$

Correct Answer: 
$$y'(\frac{\pi}{4}) - y'(\frac{-\pi}{4}) = \pi - \sqrt{2}$$

### **Solution:**

Linear Differential Equation -

$$\frac{dy}{dx} + Py = Q$$

- wherein

P, Q are functions of x alone.

Linear Differential Equation -

Multiply by  $e^{\int P\,dx}$  which is the Integrating factor (IF)

- wherein

P is the function of x alone

$$\frac{\mathrm{d}y}{\mathrm{d}x} + ytanx = 2x + x^2tanx,$$

$$I.F. = e^{\int tanxdx}$$

$$I.F. = e^{\int tanxdx} = e^{\ln secx} = secx$$

Solution of DE

$$y \ secx = \int (2x + x^2 tanx) secx \ dx + C$$



$$y \ secx = \int (2xsecx \ dx) + \int x^2 tanx \ secx \ dx + C$$

$$y \ sec x = x^2 sec x + C$$

Given 
$$y(0) = 1$$

$$=>y = 0^2 + C \cos 0$$

$$=> C = 1$$

$$y = x^2 + cosx$$

$$y' = 2x - \sin x$$

$$y'(\frac{\pi}{4}) = 2(\frac{\pi}{4}) - \sin(\frac{\pi}{4}) = 2(\frac{\pi}{4}) - \frac{1}{\sqrt{2}}$$

$$y'(-\frac{\pi}{4}) = 2(-\frac{\pi}{4}) - \sin(-\frac{\pi}{4}) = -2(\frac{\pi}{4}) + \frac{1}{\sqrt{2}}$$

---

## Q.40

Consider the differential equation, 
$$y^2dx+\left(x-\frac{1}{y}\right)dy=0$$
. If value of y is 1 when  $x=1$ , then the value of x for which  $y=2$ , is :

- (a) $$\frac{1}{2} + \frac{1}{\sqrt{e}}$$ $$\frac{\textit{
- (b) }}{\frac{5}{2} + \frac{1}{\sqrt{e}}}$$
- (c) 3: $$\frac{3}{2} - \frac{1}{\sqrt{e}}$$ $$\frac{3}{2} - \sqrt{e}$$ $$\frac{\textit{

**Correct Answer:** }}{\frac{3}{2} - \frac{1}{\sqrt{e}}}$$

**Solution:**

Linear Differential Equation -

$$\frac{dy}{dx} + Py = Q$$

- wherein

P, Q are functions of x alone.

Linear Differential Equation -

Multiply by  $e^{\int P\,dx}$  which is the Integrating factor (IF)

- wherein

P is the function of x alone

$$y^2 dx + \left(x - \frac{1}{y}\right) dy = 0$$

$$y^2dx + xdy = \frac{\mathrm{d}y}{\mathrm{v}}$$

$$\frac{\mathrm{d}x}{\mathrm{d}y} + \frac{x}{y^2} = \frac{1}{y^3}$$

$$\mathsf{IF} = e^{\int \frac{1}{y^2} dy} = e^{\frac{-1}{y}}$$

$$e^{\frac{-1}{y}}\cdot x = \int e^{-\frac{1}{y}}\cdot \frac{1}{y^3}dy + C$$

$$xe^{-\frac{1}{y}} = \int e^{-\frac{1}{y}} \cdot \frac{1}{y^3} dy + C$$

$$=e^{-\frac{1}{y}}+\frac{e^{-\frac{1}{y}}}{y}+C$$

$$(x,y) = (1,1)$$

$$C = -\frac{1}{e}$$



$$x = \frac{3}{2} - \frac{1}{\sqrt{e}} \text{ when } y = 2$$

---

## Q.41

Let y=y(x) be the solution of the differential equation,  $(x^2+1)^2\frac{dy}{dx}+2x(x^2+1)y=1$  such that y(0)=0. If  $\sqrt{a}\;y\;(1)=\frac{\pi}{32}$ , then the value of 'a' is :

- (a) $$\frac{1}{16}$$
- (b) $$\frac{1}{4}$$
- (c) 1
- (d) $$\frac{1}{2}$$

**Correct Answer:** $$\frac{1}{16}$$

**Solution:**

of the differential equation,  $(x^2+1)^2\frac{dy}{dx}+2x(x^2+1)y=1$  such that y(0)=0. If  $\sqrt{a}\;y\;(1)=\frac{\pi}{32}$ , then the value of 'a' is :

## Option 1:

$$\frac{1}{16}$$

## Option 2:

$$\frac{1}{4}$$

### Option 3:

1

### **Option 4:** 1

$$\frac{1}{2}$$

## Correct Answer:

$$\frac{1}{16}$$

### **Solution:**

Linear Differential Equation -

$$\frac{dy}{dx} + Py = Q$$

- wherein

P, Q are functions of x alone.

Linear Differential Equation -

Multiply by  $e^{SPdx}\,$  which is the Integrating factor

- wherein

P is the function of x alone



$$(x^2+1)^2 \frac{dy}{dx} + 2x(x^2+1)y = 1$$

$$y(0) = 0$$

$$\frac{dy}{dx} + \frac{2xy}{x^2 + 1} = \frac{1}{(x^2 + 1)^2}$$

this is a linear differential equation with  $I.F=e^{\int \frac{2x}{x^2+1}dx}=e^{\ln(x^2+1)}=x^2+1$ 

$$\therefore Solution \ y.(x^2+1) = \int (x^2+1) \frac{1}{(x^2+1)^2} dx = \int \frac{dx}{x^3+1}$$

$$= \tan^{-1} x + c$$

$$y(0) = 0 \Rightarrow 0 = \tan^{-1}(0) + 1 = 0 \Rightarrow c = 0$$

$$y(x^2+1) = \tan^{-1}(x)$$

$$y(x) = \frac{\tan^{-1}(x)}{x^2 + 1}$$

$$\sqrt{a} \ y(1) = \frac{\pi}{32}$$

We have 
$$y(1) = \frac{\tan^{-1}(1)}{2} = \frac{\frac{\pi}{4}}{2} = \frac{\pi}{8}$$

$$\frac{\sqrt{a}\ y(1)}{y(1)} = \frac{\frac{\pi}{32}}{\frac{\pi}{8}} \Rightarrow \sqrt{a} = \frac{8}{32} = \frac{1}{4}$$

$$a = \frac{1}{16}$$

---

## Q.42

The solution of the differential equation 
$$x\frac{dy}{dx}+2y=x^2\,(x\neq0)\,$$
 with  $y\,(1)=1,$  is :

$$y = \frac{4}{5}x^3 + \frac{1}{5x^2}$$

Option 2: 
$$y = \frac{x^3}{5} + \frac{1}{5x^2}$$



Option 3: 
$$y = \frac{x^2}{4} + \frac{3}{4x^2}$$

$$\begin{array}{l} \textit{Option 4:} \\ y = \frac{3}{4}x^2 + \frac{1}{4x^2} \end{array}$$

### Correct Answer:

$$y = \frac{x^2}{4} + \frac{3}{4x^2}$$

### **Solution:**

Linear Differential Equation -

$$\frac{dy}{dx} + Py = Q$$

- wherein

P, Q are functions of x alone.

Linear Differential Equation -

Multiply by  $e^{\int P\,dx}$  which is the Integrating factor (IF)

- wherein

P is the function of x alone

$$x\frac{dy}{dx} + 2y = x^2$$

$$\Rightarrow \frac{dy}{dx} + \frac{2}{x}y = x$$

This D.E in the form of Linear D.E.

$$IF = e^{\int \frac{2}{x} dx} = e^{2 \ln x} = x^2$$

Solution,

$$y \cdot x^2 = \int x^2 \cdot x \, dx = \frac{x^4}{4} + C$$

$$\text{given} \quad (y\ (1)=1)$$

$$1 = \frac{1}{4} + C \Rightarrow C = \frac{3}{4}$$



$$yx^2 = \frac{x^4}{4} + \frac{3}{4}$$

$$y = \frac{x^2}{4} + \frac{3}{4x^2}$$

If 
$$\cos x \frac{dy}{dx} - y \sin x = 6x$$
,  $\left(0, < x < \frac{\pi}{2}\right)$ 

and 
$$y\left(\frac{\pi}{3}\right)=0$$
 , then  $y\left(\frac{\pi}{6}\right)$  is equal to :

- (b) $$y = \frac{x^3}{5} + \frac{1}{5x^2}$$
- (c) $$y = \frac{x^2}{4} + \frac{3}{4x^2}$$ $$\begin{array}{l} \textit{
- (d) } \\ y = \frac{3}{4}x^2 + \frac{1}{4x^2} \end{array}$$
- (a) $$\frac{\pi^2}{2\sqrt{3}}$$
- (b) $$-\frac{\pi^2}{2}$$
- (c) $$-\frac{\pi^2}{2\sqrt{3}}$$ $$\begin{array}{l} \text{
- (d) } \\ -\frac{\pi^2}{4\sqrt{3}} \end{array}$$
- (a) e-2
- (b) $$\frac{1}{2} - \epsilon$$
- (c) $$2 + \frac{1}{e}$$
- (d) $$\frac{1}{e} - 2$$

**Correct Answer:** $$y = \frac{x^2}{4} + \frac{3}{4x^2}$$

**Solution:**

of the differential equation 
$$x\frac{dy}{dx}+2y=x^2\,(x\neq0)\,$$
 with  $y\,(1)=1,$  is :

$$y = \frac{4}{5}x^3 + \frac{1}{5x^2}$$

Option 2: 
$$y = \frac{x^3}{5} + \frac{1}{5x^2}$$



Option 3: 
$$y = \frac{x^2}{4} + \frac{3}{4x^2}$$

$$\begin{array}{l} \textit{Option 4:} \\ y = \frac{3}{4}x^2 + \frac{1}{4x^2} \end{array}$$

### Correct Answer:

$$y = \frac{x^2}{4} + \frac{3}{4x^2}$$

### **Solution:**

Linear Differential Equation -

$$\frac{dy}{dx} + Py = Q$$

- wherein

P, Q are functions of x alone.

Linear Differential Equation -

Multiply by  $e^{\int P\,dx}$  which is the Integrating factor (IF)

- wherein

P is the function of x alone

$$x\frac{dy}{dx} + 2y = x^2$$

$$\Rightarrow \frac{dy}{dx} + \frac{2}{x}y = x$$

This D.E in the form of Linear D.E.

$$IF = e^{\int \frac{2}{x} dx} = e^{2 \ln x} = x^2$$

Solution,

$$y \cdot x^2 = \int x^2 \cdot x \, dx = \frac{x^4}{4} + C$$

$$\text{given} \quad (y\ (1)=1)$$

$$1 = \frac{1}{4} + C \Rightarrow C = \frac{3}{4}$$



$$yx^2 = \frac{x^4}{4} + \frac{3}{4}$$

$$y = \frac{x^2}{4} + \frac{3}{4x^2}$$

If 
$$\cos x \frac{dy}{dx} - y \sin x = 6x$$
,  $\left(0, < x < \frac{\pi}{2}\right)$ 

and 
$$y\left(\frac{\pi}{3}\right)=0$$
 , then  $y\left(\frac{\pi}{6}\right)$  is equal to :

Option 1: 
$$\frac{\pi^2}{2\sqrt{3}}$$

Option 2: 
$$-\frac{\pi^2}{2}$$

Option 3: 
$$-\frac{\pi^2}{2\sqrt{3}}$$

$$\begin{array}{l} \text{Option 4:} \\ -\frac{\pi^2}{4\sqrt{3}} \end{array}$$

Correct Answer: 
$$-\frac{\pi^2}{2\sqrt{3}}$$

### **Solution:**

Linear Differential Equation -

$$\frac{dy}{dx} + Py = Q$$

- wherein

P, Q are functions of x alone.

Linear Differential Equation -



Multiply by  $e^{\int P dx}$  which is the Integrating factor (IF)

- wherein

P is the function of x alone

$$\cos x \frac{dy}{dx} - y \sin x = 6x$$

$$y(\frac{\pi}{3}) = 0$$

$$\frac{dy}{dx} - y \tan x = \frac{6x}{\cos x}$$

$$I.F. = e^{\int \tan x \, dx} = \cos x$$

$$y \cos x = \int \frac{6x}{\cos x} \cdot \cos x \, dx$$

$$y.\cos x = 3x^2 + c$$

$$0.\cos(\pi/3) = 3(\pi/3)^2 + c$$

$$c = -\frac{\pi^2}{3}$$

$$y \cdot \cos x = 3x^2 - \frac{\pi^2}{3}$$

$$y(\pi/6) = \frac{3(\pi/6)^2 - \frac{\pi^2}{3}}{\cos(\frac{\pi}{6})} = \frac{3\frac{\pi^2}{36} - \frac{\pi^2}{3}}{\sqrt{3}/2}$$

$$\frac{\frac{-3\pi^2}{12}}{\sqrt{3}/2} = \frac{-6\pi^2}{12\sqrt{3}}$$
$$= \frac{-\pi^2}{2\sqrt{3}}$$

If y = y(x) is the solution of the differential equation 
$$\frac{dy}{dx} = (\tan x - y) \sec^2 x$$
,  $x \in \left(\frac{-\pi}{2}, \frac{\pi}{2}\right)$ , such that y(0) = 0 , then  $y\left(\frac{-\pi}{4}\right)$  is equal to :

Option 1: e-2



## Option 2:

$$\frac{1}{2} - \epsilon$$

### Option 3:

$$2 + \frac{1}{e}$$

# **Option 4:**

$$\frac{1}{e} - 2$$

### Correct Answer:

$$e-2$$

### **Solution:**

Linear Differential Equation -

$$\frac{dy}{dx} + Py = Q$$

- wherein

P, Q are functions of x alone.

Linear Differential Equation -

Multiply by  $e^{\int P\,dx}$  which is the Integrating factor (IF)

- wherein

P is the function of x alone

Given differential eqn

$$\frac{dy}{dx} = (tanx - y)sec^2x$$

$$=> \frac{dy}{dx} + ysec^2x + = tanxsec^2x$$

I.F. = 
$$e^{\int sec^2xdx} = e^{tanx}$$

Solution of given differential eqn

$$y \cdot e^{tanx} = \int tanx \cdot sec^2x \cdot e^{tanx}dx$$

$$= tanx \cdot - \int sec^2x \cdot e^{tanx} dx$$



$$= e^{tanx}(tanx - 1)$$

Given that  $y(0) = 0 \Rightarrow C = 1$ 

$$y \cdot e^{tanx} = e^{tanx}(tanx - 1) + 1$$

$$\operatorname{put} x = \frac{-\pi}{4}$$

$$y(\frac{-\pi}{4}) = e - 2$$

So, correct option is (1)

---

## Q.43

Let y=y(x) be the solution curve of the differentiable equation,  $\left(y^2-x\right)\frac{dy}{dx}=1$ , satisfying y(0)=1. This curve intersects the x-axis at a point whose abscissa is :

- (a) 2+e
- (b) 2
- (c) 2-e
- (d) -e

**Correct Answer:** $$2-e$$

**Solution:**

curve of the differentiable equation,  $\left(y^2-x\right)\frac{dy}{dx}=1$ , satisfying y(0)=1. This curve intersects the x-axis at a point whose abscissa is :

Option 1:

2+e

Option 2:

2

Option 3:

2-e

Option 4:

-e

Correct Answer:

$$2-e$$

### Solution:

Linear Differential Equation -

The linear differential equations are those in which the variable and its derivative occur only in the first degree.

An equation of the form



$$\frac{dy}{dx} + P(x) \cdot y = Q(x) \qquad \dots (i)$$

Where P(x) and Q(x) are functions of x only or constant is called a linear equation of the first order.

To solve the differential equation (i)

multiply both sides of Eq (i) by  $\int e^{P(x) dx}$ , we get

$$e^{\int P(x)dx} \left( \frac{dy}{dx} + P(x)y \right) = e^{\int P(x)dx} \cdot Q(x)$$
\ni.e. 
$$e^{\int P(x)dx} \cdot \frac{dy}{dx} + y \frac{d}{dx} \left( e^{\int P(x)dx} \right) = Qe^{\int P(x)dx}$$
or 
$$\frac{d}{dx} \left( ye^{\int P(x)dx} \right) = e^{\int P(x)dx} \cdot Q(x)$$

Integrating both sides, we get

or 
$$\int d\left(ye^{\int P(x)dx}\right) = \int \left(e^{\int P(x)dx} \cdot Q(x)\right) dx$$

$$\Rightarrow \qquad ye^{\int P(x)dx} = \int Q(x)e^{\int P(x)dx} dx + C$$

Which is the required solution of the given differential equation.

The term  $\int e^{P(x) dx}$  which convert the left hand expression of the equation into a perfect differential is called an Integrating factor (IF).

Thus, we remember the solution of the above equation as

$$y(\text{IF}) = \int Q(\text{IF})dx + C$$

$$\frac{dx}{dy} + x = y^2$$

$$\text{I.F.} = e^{\int 1 \cdot dx} = e^y$$

$$-e^x \cdot e^y = \int y^2 \cdot e^y \cdot dy$$

$$x \cdot e^y = y^2 \cdot e^y - \int 2y \cdot e^y \cdot dy$$

$$x \cdot e^y = y^2 e^y - 2(y \cdot e^y - e^y) + c$$

$$x \cdot e^y = y^2 e^y - 2y e^y + 2e^y + C$$

$$x = y^2 - 2y + 2 + c \cdot e^{-y}$$

$$x = 0, \quad y = 1$$

$$0 = 1 - 2 + 2 + \frac{c}{e} \Rightarrow c = -e$$



Hence

At x-axis 
$$y = 0$$
,  
 $x = 0 - 0 + 2 + (-e)(e^{-0})$   
 $x = 2 - e$ 

Correct Option (3)

---

## Q.44

Let 
$$y=y(x)$$
 be the solution of the differential equation  $\cos x \frac{dy}{dx} + 2y \sin x = \sin 2x, \ x \in \left(0,\frac{\pi}{2}\right)$ . If  $y\left(\frac{\pi}{3}\right) = 0$  then  $y\left(\frac{\pi}{4}\right)$  is equal to:

- (a) $$2 + \sqrt{2}$$
- (b) $$\frac{1}{\sqrt{2}} - 1$$
- (c) $$2-\sqrt{2}$$
- (d) $$\sqrt{2}-2$$
- (a) $\cot x$
- (b) $\csc x$
- (c) $\sec x$
- (d) $\tan x$

**Correct Answer:** $$\sqrt{2} - 2$$

**Solution:**

of the differential equation  $\cos x \frac{dy}{dx} + 2y \sin x = \sin 2x, \ x \in \left(0,\frac{\pi}{2}\right)$ . If  $y\left(\frac{\pi}{3}\right) = 0$  then  $y\left(\frac{\pi}{4}\right)$  is equal to:

## Option 1:

$$2 + \sqrt{2}$$

## Option 2:

$$\frac{1}{\sqrt{2}} - 1$$

### Option 3:

$$2-\sqrt{2}$$

Option 4: 
$$\sqrt{2}-2$$

### Correct Answer:

$$\sqrt{2} - 2$$

### **Solution:**

$$\cos x \frac{dy}{dx} + 2y\sin x = \sin 2x$$

$$\Rightarrow \frac{dy}{dx} + 2y\tan x = 2\sin x$$

$$I.F. = e^{2\int \frac{\sin x}{\cos x} dx}$$

$$=e^{\ln\sec^2x}=\sec^2x$$

$$\Rightarrow y \times \sec^2 x = 2 \int \sin x \times \sec^2 x dx$$

$$\Rightarrow y \sec^2 x = \frac{2}{\cos x} + c$$
$$0 = 4 + c \Rightarrow c = -4$$

$$0 = 4 + c \Rightarrow c = -4$$



at 
$$x = \pi/4$$

$$y \times 2 = 2\sqrt{2} - 4$$

$$\Rightarrow y = \sqrt{2} - 2$$

If 
$$y=\left(\frac{2}{\pi}x-1\right)\csc x$$
 is the solution of the differential equation, 
$$\frac{dy}{dx}+p(x)y=\frac{2}{\pi}\csc x,\ \ 0< x<\frac{\pi}{2}, \text{then the function p(x) is equal to :}$$

### Option 1:

 $\cot x$ 

### Option 2:

 $\csc x$ 

### Option 3:

 $\sec x$ 

### Option 4:

 $\tan x$ 

### Correct Answer:

 $\cot x$ 

### **Solution:**

$$y = \left(\frac{2x}{\pi} - 1\right) \csc x$$

$$\frac{dy}{dx} = \frac{2}{\pi} \csc x - \left(\frac{2x}{\pi} - 1\right) \csc x \cot x$$

$$\frac{dy}{dx} = \frac{2 \csc x}{\pi} - y \cot x$$

using equation (1)

$$\frac{dy}{dx} + y \cot x = \frac{2 \csc x}{\pi}$$

$$\frac{dy}{dx} + \mathbf{p}(\mathbf{x}) \cdot \mathbf{y} = \frac{2 \csc \mathbf{x}}{\pi} \mathbf{x} \in \left(0, \frac{\pi}{2}\right)$$

Compare:  $p(x) = \cot x$

---

## Q.45

Let y = y(x) be the solution of the differential equation.

$$xy'-y=x^2(x\cos x+\sin x), x>0.$$
 If  $y(\pi)=\pi$ , then  $y"\left(\frac{\pi}{2}\right)+y\left(\frac{\pi}{2}\right)$  is equal to:

- (a) $$2 + \frac{\pi}{2}$$
- (b) $$1 + \frac{\pi}{2} + \frac{\pi^2}{4}$$
- (c) $$2 + \frac{\pi}{2} + \frac{\pi^2}{4}$$
- (d) $$1 + \frac{\pi}{2}$$

**Correct Answer:** $2 + \frac{\pi}{2}$ $$2 + \frac{\pi}{2}$$

**Solution:**

of the differential equation.

$$xy'-y=x^2(x\cos x+\sin x), x>0.$$
 If  $y(\pi)=\pi$ , then  $y"\left(\frac{\pi}{2}\right)+y\left(\frac{\pi}{2}\right)$  is equal to:

Option 1: 
$$2 + \frac{\pi}{2}$$

## Option 2:

$$1 + \frac{\pi}{2} + \frac{\pi^2}{4}$$

## Option 3:

$$2 + \frac{\pi}{2} + \frac{\pi^2}{4}$$

Option 4: 
$$1 + \frac{\pi}{2}$$

# Correct Answer: $2 + \frac{\pi}{2}$

$$2 + \frac{\pi}{2}$$

### Solution:

$$x\frac{dy}{dx} - y = x^2(x\cos x + \sin x), x > 0$$

$$\frac{dy}{dx} - \frac{y}{x} = x(x\cos x + \sin x) \Rightarrow \frac{dy}{dx} + Py = Q$$

so, I.F. = 
$$e^{\int -\frac{1}{x} dx} = \frac{1}{|x|} = \frac{1}{x}(x > 0)$$

Thus, 
$$\frac{y}{x} = \int \frac{1}{x} (x(x\cos x + \sin x)) dx$$

$$\Rightarrow \frac{y}{x} = x \sin x + C$$

$$\therefore y(\pi) = \pi \Rightarrow C = 1$$

so, 
$$y = x^2 \sin x + x \Rightarrow (y)_{\pi/2} = \frac{\pi^2}{4} + \frac{\pi}{2}$$

Also, 
$$\frac{dy}{dx} = x^2 \cos x + 2x \sin x + 1$$



$$\begin{split} &\Rightarrow \frac{d^2y}{dx^2} = -x^2 \sin x + 4x \cos x + 2 \sin x \\ &\Rightarrow \frac{d^2y}{dx^2} \bigg|_{\frac{\pi}{2}} = -\frac{\pi^2}{4} + 2 \\ &\text{Thus, } y_{\left(\frac{\pi}{2}\right)} + \frac{d^2y}{dx^2} \mid_{\frac{\pi}{2}} = \frac{\pi}{2} + 2 \end{split}$$

---

## Q.46

If a curve 
$$y=f(x)$$
 passes through the point  $(1,2)$  and satisfies  $x\frac{dy}{dx}+y=bx^4$ , then for what value of b,  $\int_1^2 f(x) \ dx=\frac{62}{5}$ ?

- (a) $$\frac{31}{5}$$ $$\frac{\textit{
- (b) }}{5}$$
- (d) 10

**Correct Answer:** 10

**Solution:**

$$\frac{dy}{dx} + \frac{y}{x} = bx^3$$
I.F.  $= e^{\frac{1}{x}dx} = x$ 

So, solution of D.E. is given by

$$y \cdot x = \int b \cdot x^3 \cdot x dx + c$$
$$y = \frac{c}{x} + \frac{bx^4}{5}$$

Passes through (1,2)



$$2 = c + \frac{b}{5} \qquad \dots (1)$$

$$\int_1^2 f(x)dx = \frac{62}{5}$$

$$\left[c\ln x + \frac{bx^5}{25}\right]_1^2 = \frac{62}{5}$$

$$c \ln 2 + \frac{31 \text{ b}}{25} = \frac{62}{5}$$

By equation (1) & (2)

$$c = 0 \text{ and } b = 10$$

---

## Q.47

If a curve passes through the origin and the slope of the tangent to it at any point (x.y) is  $\frac{x^2-4x+y+8}{x-2}$ , then this curve also passes through the point

- (a) (5,5)
- (b) (4, 5)
- (c) (4,4)
- (d) (5,4)

**Correct Answer:** (5, 5)

**Solution:**

Given

$$y(0) = 0$$

$$\& \frac{dy}{dx} = \frac{(x-2)^2 + y + 4}{x-2}$$

$$\Rightarrow \frac{dy}{dx} - \frac{y}{x-2} = (x-2) + \frac{4}{x-2}$$

$$\Rightarrow$$
 I.F. =  $e^{-\int \frac{1}{x-2} dx} = \frac{1}{x-2}$ 

Solution of L.D.E.

$$\Rightarrow y \frac{1}{x-2} = \int \frac{1}{x-2} \left( (x-2) + \frac{4}{x-2} \right) \cdot dx$$

$$\Rightarrow \frac{y}{x-2} = x - \frac{4}{x-2} + C$$

Now, at 
$$x = 0, y = 0 \Rightarrow C = -2$$

$$y = x(x-2) - 4 - 2(x-2)$$

$$\Rightarrow y = x^2 - 4x$$

This curve passes through (5,5)

If y = y(x) is the solution of the differential equation,  $\frac{dy}{dx} + 2y \tan x = \sin x, y\left(\frac{\pi}{3}\right) = 0$ ,

---

## Q.48

If y = y(x) is the solution of the differential equation  $\frac{dy}{dx}+(\tan x)y=\sin x, 0\leq x\leq \frac{\pi}{3}$ , with y(0)=0, then  $y\left(\frac{\pi}{4}\right)$  equal to:

- (a) $\log_e 2$
- (b) $\frac{1}{4}\log_e 2$
- (c) $\frac{1}{2}\log_e 2$
- (d) $\left(\frac{1}{2\sqrt{2}}\right)\log_e 2$

**Correct Answer:** $\left(\frac{1}{2\sqrt{2}}\right)\log_e 2$

**Solution:**

of the differential equation  $\frac{dy}{dx}+(\tan x)y=\sin x, 0\leq x\leq \frac{\pi}{3}$ , with y(0)=0, then  $y\left(\frac{\pi}{4}\right)$  equal to:

Option 1:  $\log_e 2$ 

Option 2:  $\frac{1}{4}\log_e 2$ 

Option 3:  $\frac{1}{2}\log_e 2$ 

Option 4:  $\left(\frac{1}{2\sqrt{2}}\right)\log_e 2$ 

Correct Answer:  $\left(\frac{1}{2\sqrt{2}}\right)\log_e 2$ 

**Solution:** 



$$\frac{dy}{dx} + (\tan x)y = \sin x; 0 \le x \le \frac{\pi}{3}$$

$$\text{IF} = e^{\int \tan x dx} = e^{[n \sec x} = \sec x$$

$$y \sec x = \int \tan x dx$$

$$y \sec x = \int \tan x dx$$

$$y \sec x = \ln|\sec x| + C$$

$$x = 0, y = 0 \Rightarrow \therefore c = 0$$

$$y \sec x = \ln|\sec x|$$

$$y = \cos x \cdot \ln|\sec x|$$

$$y|_{x=\frac{\pi}{4}} = \left(\frac{1}{\sqrt{2}}\right) \cdot \ln \sqrt{2}$$

$$y|_{x=\frac{\pi}{4}} = \frac{1}{2\sqrt{2}}\log_e 2$$

---

## Q.49

Let 
$$y = y(x)$$
 be the solution of the differential equation  $\cos x(3\sin x + \cos x + 3)dy = (1 + y\sin x(3\sin x + \cos x + 3))dx$ ,

$$0 \leq \mathbf{x} \leq \frac{\pi}{2}, \mathbf{y}(0) = 0.$$
 Then,  $y\left(\frac{\pi}{3}\right)$  is equal to :

- (a) $$2 \log_e \left( \frac{3\sqrt{3} - 8}{4} \right)$$
- (b) $$2 \log_e \left( \frac{2\sqrt{3} + 9}{6} \right)$$
- (c) $$2 \log_e \left( \frac{\sqrt{3}+7}{2} \right)$$
- (d) $$2 \log_e \left( \frac{2\sqrt{3} + 10}{11} \right)$$

**Correct Answer:** $$2 \log_e \left( \frac{2\sqrt{3} + 10}{11} \right)$$

**Solution:**

of the differential equation  $\cos x(3\sin x + \cos x + 3)dy = (1 + y\sin x(3\sin x + \cos x + 3))dx$ ,

$$0 \leq \mathbf{x} \leq \frac{\pi}{2}, \mathbf{y}(0) = 0.$$
 Then,  $y\left(\frac{\pi}{3}\right)$  is equal to :

Option 1:

$$2 \log_e \left( \frac{3\sqrt{3} - 8}{4} \right)$$

Option 2:

$$2 \log_e \left( \frac{2\sqrt{3} + 9}{6} \right)$$

Option 3:

$$2 \log_e \left( \frac{\sqrt{3}+7}{2} \right)$$



Option 4:

$$2 \log_e \left( \frac{2\sqrt{3} + 10}{11} \right)$$

Correct Answer:

$$2 \log_e \left( \frac{2\sqrt{3} + 10}{11} \right)$$

### **Solution:**

$$\cos x(3\sin x + \cos x + 3)dy = (1 + y\sin x(3\sin x + \cos x + 3))dx$$

$$\frac{dy}{dx} - (\tan x)y = \frac{1}{(3\sin x + \cos x + 3)\cos x}$$

I.F. 
$$= e^{\int -\tan x dx} = e^{\ln |\cos x|} = |\cos x|$$
  
 $= \cos x \ \forall x \in \left[0, \frac{\pi}{2}\right)$ 

Solution of D.E

$$y(\cos x) = \int (\cos x) \cdot \frac{1}{\cos x (3\sin x + \cos x + 3)} dx + C$$

$$y(\cos x) = \int \frac{dx}{3\sin x + \cos x + 3} dx + C$$

$$y(\cos x) = \int \frac{(\sec^2 \frac{x}{2})}{2\tan^2 \frac{x}{2} + 6\tan \frac{x}{2} + 4} dx + C$$

Now,

Let 
$$I_1 = \int \frac{\left(\sec^2 \frac{x}{2}\right)}{2\left(\tan^2 \frac{x}{2} + 3\tan \frac{x}{2} + 2\right)} dx + C$$
  
Put  $\tan \frac{x}{2} = t \Rightarrow \frac{1}{2}\sec^2 \frac{x}{2} dx = dt$   

$$I_1 = \int \frac{dt}{t^3 + 3t + 2} = \int \frac{dt}{(t+2)(t+1)}$$

$$= \int \left(\frac{1}{t+1} - \frac{1}{t+2}\right) dt$$

$$= \ln\left|\left(\frac{t+1}{t+2}\right)\right| = \ln\left|\left(\frac{\tan \frac{x}{2} + 1}{\tan \frac{x}{2} + 2}\right)\right|$$

Solution of DE



$$y(\cos x) = \ln \left| \frac{1 + \tan \frac{x}{2}}{2 + \tan \frac{x}{2}} \right| + C$$

$$\Rightarrow y(\cos x) = \ln \left( \frac{1 + \tan \frac{x}{2}}{2 + \tan \frac{x}{2}} \right) + C$$
for  $0 \le x < \frac{\pi}{2}$ 

Now, it is given that, y(0) = 0

$$\Rightarrow 0 = \ln\left(\frac{1}{2}\right) + C \Rightarrow C = \ln 2$$
$$\Rightarrow y(\cos x) = \ln\left(\frac{1 + \tan\frac{x}{2}}{2 + \tan\frac{x}{2}}\right) + \ln 2$$

For 
$$x = \frac{\pi}{3}$$
  

$$y\left(\frac{1}{2}\right) = \ell n \left(\frac{1 + \frac{1}{\sqrt{3}}}{2 + \frac{1}{\sqrt{3}}}\right) + \ell n 2$$

$$y = 2\ell n \left(\frac{2\sqrt{3} + 10}{11}\right)$$

---

## Q.50

If the curve  $y=y\left(x\right)$  is the solution of the differential equation  $2\left(x^2+x^{5/4}\right)dy-y\left(x+x^{1/4}\right)dx=2x^{9/4}dx, x>0 \text{ which passes through the point } \left(1,1-\frac{4}{3}log_e2\right), \text{ then the value of } y\left(16\right) \text{ is equal to :}$

- (a) $$4\left(\frac{31}{3} - \frac{8}{3}log_e3\right)$$
- (b) $$\left(\frac{31}{3} + \frac{8}{3}log_e 3\right)$$
- (c) $$4\left(\frac{31}{3} + \frac{8}{3}log_e3\right)$$
- (d) $$\left(\frac{31}{3} - \frac{8}{3}log_e 3\right)$$

**Correct Answer:** $$4\left(\frac{31}{3} - \frac{8}{3}log_e 3\right)$$

**Solution:**

of the differential equation  $2\left(x^2+x^{5/4}\right)dy-y\left(x+x^{1/4}\right)dx=2x^{9/4}dx, x>0 \text{ which passes through the point } \left(1,1-\frac{4}{3}log_e2\right), \text{ then the value of } y\left(16\right) \text{ is equal to :}$ 

Option 1: 
$$4\left(\frac{31}{3} - \frac{8}{3}log_e3\right)$$

Option 2: 
$$\left(\frac{31}{3} + \frac{8}{3}log_e 3\right)$$

Option 3: 
$$4\left(\frac{31}{3} + \frac{8}{3}log_e3\right)$$

Option 4: 
$$\left(\frac{31}{3} - \frac{8}{3}log_e 3\right)$$



Correct Answer:

$$4\left(\frac{31}{3} - \frac{8}{3}log_e 3\right)$$

**Solution:** 

$$\begin{aligned} \frac{dy}{dx} - \frac{y}{2x} &= \frac{x^{9/4}}{x^{5/4} (x^{3/4} + 1)} \\ IF &= e^{-\int \frac{dx}{2x}} = e^{-\frac{1}{2} \ln x} = \frac{1}{x^{1/2}} \end{aligned}$$

solution is

$$y \cdot x^{-1/2} = \int \frac{x^{9/4} \cdot x^{-1/2}}{x^{5/4} (x^{3/4} + 1)} dx$$

now,

$$\int \frac{x^{3/4} + 1 - 1}{x^{1/4} (x^{3/4} + 1)} dx = \int \frac{1}{x^{1/4}} dx - \int \frac{1}{x^{1/4} (x^{3/4} + 1)} dx$$

$$\Rightarrow \frac{4x^{3/4}}{3} - \frac{4}{3} \ln (x^{3/4} + 1) + C$$

$$\begin{split} yx^{-1/2} &= \frac{4x^{3/4}}{3} - \frac{4}{3}\ln\left(x^{3/4} + 1\right) + C\\ 1 &- \frac{4}{3}\log_e 2 = \frac{4}{3} - \frac{4}{3}\log_e 2 + C\\ \Rightarrow C &= -\frac{1}{3} \end{split}$$

$$y = \frac{4}{3}x^{5/4} - \frac{4}{3}\sqrt{x}\ln(x^{3/4} + 1) - \frac{\sqrt{x}}{3}$$
$$y(16) = \frac{4}{3} \times 32 - \frac{4}{3} \times 4\ln 9 - \frac{4}{3}$$
$$= \frac{124}{3} - \frac{32}{3}\ln 3 = 4\left(\frac{31}{3} - \frac{8}{3}\ln 3\right)$$

---

## Q.51

The curve satisfying the differential equation,  $y dx - (x + 3y^2) dy = 0$  and passing through the point (1, 1), also passes through the point:

- (a) $$\left(\frac{1}{4}, -\frac{1}{2}\right)$$
- (b) $$\left(-\frac{1}{3}, \, \frac{1}{3}\right)$$
- (c) $$\left(\frac{1}{3}, -\frac{1}{3}\right)$$
- (d) $$\left(\frac{1}{4}, \frac{1}{2}\right)$$

**Correct Answer:** $\left(-\frac{1}{3}, \frac{1}{3}\right)$

**Solution:**

$$ydx - (x + 3y^2) dy = 0$$

$$y\frac{dx}{dy} = x + 3y^2$$

$$\frac{dx}{dy} - \frac{x}{y} = 3y,$$

$$P = -\frac{1}{y} \text{ and } Q = 3y$$

Let us now find out the integrating factor I.F.,

$$-\int \frac{1}{y} dy = -logy = log \frac{1}{y}$$

$$I.F. = e^{\log \frac{1}{y}} = \frac{1}{y}$$

Hence the solution of the equation is

$$x.\frac{1}{y} = \int \frac{1}{y} \times 3y dy = 3y + c$$

$$3y = \frac{x}{y} + C$$

$$\therefore 3 = 1 + C$$

$$\therefore C = 2 \quad [x = 1, y = 1]$$

$$\therefore 3y = \frac{x}{y} + 2$$



Now checking options:

$$y=\frac{1}{3},\ x=\frac{-1}{3}$$
 satisfies this equation

---

## Q.52

If 
$$x=x\left(y\right)$$
 is the solution of the differential equation 
$$y\frac{dx}{dy}=2x+y^{3}\left(y+1\right)e^{y},x\left(1\right)=0; \text{then }x\left(e\right) \text{ is equal to:}$$

- (a) $$e^{3} (e^{e} - 1)$$
- (b) $$e^{e} (e^{3} - 1)$$
- (c) $$e^{2} (e^{e} - 1)$$
- (d) $$e^{e} (e^{2} - 1)$$

**Correct Answer:** $$e^{3}(e^{e}-1)$$

**Solution:**

of the differential equation 
$$y\frac{dx}{dy}=2x+y^{3}\left(y+1\right)e^{y},x\left(1\right)=0; \text{then }x\left(e\right) \text{ is equal to:}$$

Option 1: 
$$e^{3} (e^{e} - 1)$$

Option 2: 
$$e^{e} (e^{3} - 1)$$

Option 3: 
$$e^{2} (e^{e} - 1)$$

Option 4: 
$$e^{e} (e^{2} - 1)$$

## Correct Answer:

$$e^{3}(e^{e}-1)$$

### **Solution:**

$$y\frac{dx}{dy} = 2x + y^3 (y+1) e^y \quad , \quad x(1) = 0$$

$$\frac{\mathrm{d}x}{\mathrm{d}y} - \left(\frac{2}{y}\right)x = y^2\left(y+1\right)e^y$$

$$I\cdot F=e^{\int\frac{-2}{y}\,dy}=e^{-2\ln y}=\frac{1}{v^2}$$

$$\therefore x \left(\frac{1}{y^2}\right) = \int (y+1) e^y dy$$

$$\frac{x}{y^2} = (y+1)e^y - e^y + c$$

$$at y = 1, \quad x = 0$$
  
 $0 = 2e - e + c \implies c = -e$ 

$$x = e^{2} (e + 1) e^{e} - e^{e+2} - e^{3}$$



$$x (e) = e^{e+3} - e^3$$
  
 $x (e) = e^3 (e^e - 1)$ 

The correct answer is option (A)

The slope of normal at any point (x,y), x>0, y>0 on the curve y=y(x) is given by

---

## Q.53

$\frac{x^2}{xy-x^2y^2-1}$ . If the curve passes through the point (1,1), then e.y(e), is equal to

- (a) $$1 - \tan(1)$$ $$1 + \tan(1)$$
- (b) tan(1)
- (d) $$1 + \tan(1)$$ $$1 - \tan(1)$$

**Correct Answer:** $$1 + \tan(1)$$ $$1 - \tan(1)$$

**Solution:**

$$\frac{-1}{\left(\frac{dy}{dx}\right)} = \frac{x^2}{xy - x^2y^2 - 1}$$

$$\frac{\mathrm{d}y}{\mathrm{d}x} = \frac{1 + x^2y^2 - xy}{x^2}$$

$$x^{2}dy = dx + x^{2}y^{2}dx - xydx$$

$$x(xdy + ydx) = dx + x^{2}y^{2}dx$$

$$\frac{d(xy)}{1 + x^{2}y^{2}} = \frac{dx}{x}$$

$$x(xdy + ydx) = dx + x^2y^2dx$$

$$\frac{d(xy)}{1 + x^2y^2} = \frac{dx}{x}$$

$$\tan^{-1}(xy) = \ln x + c$$

Pass through(1,1)



$$\frac{\pi}{4} = c$$

$$\therefore \tan^{-1}(xy) = \ln x + \frac{\pi}{4}$$

$$x = c$$

$$\therefore \tan^{-1}(ey) = 1 + \frac{\pi}{4}$$

$$ey = \frac{1 + \tan 1}{1 - \tan 1}$$

---

## Q.54

Let 
$$y=y(x)$$
 be the solution of the differential equation  $(x+1)y'-y=e^{3x}(x+1)^2$ , with  $y(0)=\frac{1}{3}$ . Then, the point  $x=-\frac{4}{3}$  for the curve  $y=y(x)$  is :

- (a) not a critical point
- (b) a point of local minima
- (c) a point of local maxima
- (d) a point of inflection

**Correct Answer:** a point of local minima

**Solution:**

of the differential equation  $(x+1)y'-y=e^{3x}(x+1)^2$ , with  $y(0)=\frac{1}{3}$ . Then, the point  $x=-\frac{4}{3}$  for the curve  $y=y(x)$  is :

## Option 1:

not a critical point

### Option 2:

a point of local minima

### Option 3:

a point of local maxima

### Option 4:

a point of inflection

### Correct Answer:

a point of local minima

### **Solution:**

$$(x + 1) dy - y dx = e^{3x} (x + 1)^2$$

$$\frac{(x+1) dy - y dx}{(x+1)^2} = e^{3x}$$

$$d\left(\frac{y}{x+1}\right) = d(e^{3x}) \implies \frac{y}{x+1} = \frac{e^{3x}}{3} + c$$

$$\left(0, \frac{1}{3}\right) \implies c = 0 \implies y = \frac{(x+1) e^{3x}}{3}$$

$$\frac{dy}{dx} = \frac{1}{3} ((x+1) 3e^{3x} + e^{3x}) = \frac{e^{3x}}{3} (3x+4)$$

![](_page_97_Figure_16.jpeg)



At x = -4/3, f'(x) changes sign from negative to positive Hence ,  ${\bf x}=-4/3$  is point of local minima.

---

## Q.55

If y = y(x) is the solution of the dieffrential equation  $2x^2 \frac{dy}{dx} - 2xy + 3y^2 = 0$  such that  $y(e) = \frac{e}{3}$ , then y(1) is equal to

#

- (a) $\frac{1}{3}$
- (b) $\frac{2}{3}$
- (d) $\frac{\textit{

**Correct Answer:** }}{2}$

**Solution:**

of the dieffrential equation  $2x^2 \frac{dy}{dx} - 2xy + 3y^2 = 0$  such that  $y(e) = \frac{e}{3}$ , then y(1) is equal to

# Option 1:

 $\frac{1}{3}$ 

# Option 2: $\frac{2}{3}$

# Option 3:

### Option 4:

# $\frac{\textit{Correct Answer:}}{2}$

### **Solution:**

$$2x^2 \frac{\mathrm{dy}}{\mathrm{dx}} - 2xy + 3y^2 = 0$$

$$\frac{1}{y^2}\frac{dy}{dx} - \frac{1}{xy} + \frac{3}{2x^2} = 0 \quad \text{ Let } \ \frac{1}{y} = t$$

$$-\frac{1}{y^2}\frac{\mathrm{d}y}{\mathrm{d}x} = \frac{\mathrm{d}t}{\mathrm{d}x}$$

$$-\frac{\mathrm{d}t}{\mathrm{d}x} - \frac{1}{x}t + \frac{3}{2x^2} = 0$$

$$\frac{dt}{dx} + \frac{1}{x}t = \frac{3}{2x^2}$$

If 
$$= e^{\int \frac{1}{x} dx} = x$$

$$x\cdot t = \int x\cdot \frac{3}{2x^2} dx$$



$$x \cdot t = \frac{3}{2}(\ln x) + c$$

$$\frac{\mathbf{x}}{\mathbf{v}} = \frac{3}{2}\ln\mathbf{x} + \mathbf{c}$$

$$x = e, y = \frac{e}{3}$$

$$\frac{e}{e/3} = \frac{3}{2} \cdot 1 + c$$

$$\Rightarrow c = \frac{3}{2}$$

$$\frac{x}{v} = \frac{3}{2} \ln x + \frac{3}{2}$$

$$\Rightarrow x = 1$$

$$\Rightarrow \frac{1}{y} = \frac{2}{3}$$

$$y = \frac{2}{3}$$

$$\dots y = y(x)$$

$$y = y(1)$$

Hence the correct answer is option (2)

If y=y(x) is the solution of the differential equation  $x\frac{dy}{dx}+2y=xe^x,y(1)=0$  then the

---

## Q.56

If the solution of the differential equation

$$\frac{dy}{dx} + e^x (x^2 - 2) y = (x^2 - 2x) (x^2 - 2) e^{2x}$$
 satisfies  $y(0) = 0$ , then the value of  $y(2)$  is \_\_\_\_\_\_

- (c) C
- (d) e

**Correct Answer:** C

**Solution:**

of the differential equation

$$\frac{dy}{dx} + e^x (x^2 - 2) y = (x^2 - 2x) (x^2 - 2) e^{2x}$$
 satisfies  $y(0) = 0$ , then the value of  $y(2)$  is \_\_\_\_\_\_

## Option 1:

### Option 2:



### Option 3:

C

### Option 4:

e

### Correct Answer:

C

### **Solution:**

Solution: 
$$\frac{dy}{dx} + e^x (x^2 - 2) y = (x^2 - 2x) (x^2 - 2) e^{2x}$$

$$I \cdot F \cdot = e^{\int e^x (x^2 - 2) dx}$$

$$= e^{\left[(x^2 - 2)e^x - \int 2xe^x dx\right]}$$

$$= e^{\left(x^2 - 2x\right)e^x}$$

$$y \cdot e^{\left(x^2 - 2x\right)e^x} = \int e^{\left(x^2 - 2x\right)e^x} (x^2 - 2x) (x^2 - 2) e^{2x} dx$$

$$e^x (x^2 - 2x) = t$$

$$= e^{\left[(x^2 - 2)e^x - 2e^x(x) + 2e^x\right]} \left\{ 2(x - 1)e^x + e^x (x^2 - 2x) \right\} dx = dx$$

$$y \cdot e^t = \int e^t \cdot t dt$$

$$ye^t = te^t - e^t + e$$

$$ye^{\left(x^2 - 2x\right)e^x} = (x^2 - 2x) e^x e^{\left(x^2 - 2x\right)e^x} - e^{\left(x^2 - 2x\right)e^x} + c$$
at  $x = 0, y = 0$ 

$$0 = 0 - 1 + c \Rightarrow c = \frac{1}{=}$$

$$\therefore \text{ at } x = 2$$

$$y(1) = 0 - 1 + 1$$

$$y = 0$$

---

## Q.57

If the solution curve of the differential equation  $((\tan^{-1}y) - x) dy = (1 + y^2) dx$  passes through the point (1,0), then the abscissa of the point on the curve whose ordinate is  $\tan(1)$ , is

- (a) 2e
- (b) 2
- (d) 1

**Correct Answer:** $\frac{2}{2}$

**Solution:**

curve of the differential equation  $((\tan^{-1}y) - x) dy = (1 + y^2) dx$  passes through the point (1,0), then the abscissa of the point on the curve whose ordinate is  $\tan(1)$ , is

### Option 1:

2e



# Option 2: 2

### Option 3:

## **Option 4:** 1

# Correct Answer: $\frac{2}{2}$

### **Solution:**

$$\frac{\mathrm{dx}}{\mathrm{dy}} + \frac{\mathrm{x}}{1+\mathrm{y}^2} = \frac{\tan^1 \mathrm{y}}{1+\mathrm{y}^2}$$

Linear differential equation

Integral factor

If 
$$= e^{\int \frac{1}{1+y^2} dy} = e^{\tan^{-1} y}$$

$$\Rightarrow$$
  $x \times e^{\tan^{-1}y} = \int \frac{\tan^{-1}ye^{\tan^{-1}y}}{1+y^2} dy$ 

Let 
$$\tan^{-1} y = t \to x \times e^{\tan^{-1} y} = \int \frac{t}{\overline{I}} \frac{e^t}{II} dt$$

$$\Rightarrow x \times e^{\tan^{-1}y} = te^t - \int e^t dt$$

$$\Rightarrow x \times e^{\tan^{-1}y} = \tan^{-1}y e^{\tan^{-1}y} - e^{\tan^{-1}y} + c$$

$$x = 1, y = 0 \Rightarrow 1 \times e^0 = 0 - e^0 + c \Rightarrow c = 2$$

$$y = \tan 1 \Rightarrow x \times e^1 = 1 \times e^1 - e^1 + 2 \Rightarrow x = 2/e$$

Hence the correct answer is option 2

Let y=y(x) be the solution of the differential equation

---

## Q.58

$x(1-x^2)\frac{dy}{dy} + (3x^2y - y - 4x^3) = 0, x > 1, \text{ with } y(2) = -2. \text{Then } y(3) \text{ is equal}$

- (a) -18
- (b) -12
- (c) -6
- (d) -3

**Correct Answer:** -18

**Solution:**

$$\frac{dy}{dx} + \frac{(3x^2 - 1)}{x(1 - x^2)}y = \frac{4x^3}{x(1 - x^2)}$$

$$\begin{split} \mathrm{I.F} &= \mathrm{e}^{\int \left(\frac{x^2-1}{x(1-x^2)} + \frac{2x^2}{x(1-x^2)}\right) \mathrm{d}x} = \mathrm{e}^{-\ln x - \ln\left(1-x^2\right)} = \frac{1}{x\left(1-x^2\right)} \\ \Rightarrow \mathrm{y} \times \frac{1}{x\left(1-x^2\right)} &= \int \frac{4x^3}{x^2\left(1-x^2\right)^2} \mathrm{d}x = \frac{+2}{1-x^2} + \mathrm{c} \end{split}$$

$$\begin{array}{l} \operatorname{at} x = 2, y = -2 \ \Rightarrow c = 1 \\ \Rightarrow y = 2x + x \left(1 - x^2\right) \end{array}$$

at 
$$x = 3$$
;  $y = 6 + 3(1 - 9) = -18$ 

Option (A)

---

## Q.59

Let the slope of the tangent to a curve y=f(x) at (x,y) be given by $2\tan x(\cos x-y)$ . If the curve passes through the point $(\pi/4,0)$ , then the value of $\int_0^{\pi/2} y dx$ is equal to :

- (a) $$(2-\sqrt{2}) + \frac{\pi}{\sqrt{2}}$$ $$2 - \frac{\pi}{\sqrt{2}}$$ $$(2+\sqrt{2})+\frac{\pi}{\sqrt{2}}$$
- (d) $$2 + \frac{\pi}{\sqrt{2}}$$

**Correct Answer:** $$2 - \frac{\pi}{\sqrt{2}}$$

**Solution:**

$$\frac{\mathrm{dy}}{\mathrm{dx}} = 2\tan x(\cos x - y)$$

$$\Rightarrow \frac{\mathrm{dy}}{\mathrm{dx}} = 2\sin x - 2\tan x \cdot y$$

$$\Rightarrow \frac{\mathrm{dy}}{\mathrm{dx}} + 2\tan x \cdot y = 2\sin x$$

$$I.F. = e^{\int 2 \tan x dx} = e^{\ln \sec^2 x} = \sec^2 x$$

$$\Rightarrow y \cdot \sec^2 x = 2 \int \sin x. \sec^2 x dx$$

$$\Rightarrow y \cdot \sec^2 x = 2 \int \tan x \cdot \sec x dx$$

$$\Rightarrow y \cdot \sec^2 x = 2 \sec x + c$$

Putting 
$$\left(\frac{\pi}{4}, 0\right)$$

$$0 = 2\sqrt{2} + c \Rightarrow c = -2\sqrt{2}$$

$$\Rightarrow$$
 y · sec<sup>2</sup> x = 2 sec x -  $2\sqrt{2}$ 

$$\Rightarrow$$
 y =  $2\cos x - 2\sqrt{2}\cos^2 x$ 

$$\Rightarrow y = 2\cos x - \sqrt{2}(1 + \cos 2x)$$

$$\int_0^{\pi/2} y dx = \int_0^{\pi/2} 2 \cos x dx - \sqrt{2} \int_0^{\pi/2} (1 + \cos 2x) dx$$

$$= 2 \sin x \Big|_0^{\pi/2} - \sqrt{2} \left( x + \frac{\sin 2x}{x} \right) \Big|_0^{\pi/2}$$

Hence the correct answer is option 2.

---

## Q.60

$$\frac{dy}{dx} + \frac{xy}{x^2 - 1} = \frac{x^4 + 2x}{\sqrt{1 - x^2}}, x \in (-1, 1) \text{ pass through the origin. Then } \int_{-\frac{\sqrt{3}}{2}}^{\frac{\sqrt{3}}{2}} f(x) dx \text{ is equal to } \int_{-\frac{\sqrt{3}}{2}}^{\frac{\sqrt{3}}{2}} f(x) dx \text{ is equal to } \int_{-\frac{\sqrt{3}}{2}}^{\frac{\sqrt{3}}{2}} f(x) dx \text{ is equal to } \int_{-\frac{\sqrt{3}}{2}}^{\frac{\sqrt{3}}{2}} f(x) dx \text{ is equal to } \int_{-\frac{\sqrt{3}}{2}}^{\frac{\sqrt{3}}{2}} f(x) dx \text{ is equal to } \int_{-\frac{\sqrt{3}}{2}}^{\frac{\sqrt{3}}{2}} f(x) dx \text{ is equal to } \int_{-\frac{\sqrt{3}}{2}}^{\frac{\sqrt{3}}{2}} f(x) dx \text{ is equal to } \int_{-\frac{\sqrt{3}}{2}}^{\frac{\sqrt{3}}{2}} f(x) dx \text{ is equal to } \int_{-\frac{\sqrt{3}}{2}}^{\frac{\sqrt{3}}{2}} f(x) dx \text{ is equal to } \int_{-\frac{\sqrt{3}}{2}}^{\frac{\sqrt{3}}{2}} f(x) dx \text{ is equal to } \int_{-\frac{\sqrt{3}}{2}}^{\frac{\sqrt{3}}{2}} f(x) dx \text{ is equal to } \int_{-\frac{\sqrt{3}}{2}}^{\frac{\sqrt{3}}{2}} f(x) dx \text{ is equal to } \int_{-\frac{\sqrt{3}}{2}}^{\frac{\sqrt{3}}{2}} f(x) dx \text{ is equal to } \int_{-\frac{\sqrt{3}}{2}}^{\frac{\sqrt{3}}{2}} f(x) dx \text{ is equal to } \int_{-\frac{\sqrt{3}}{2}}^{\frac{\sqrt{3}}{2}} f(x) dx \text{ is equal to } \int_{-\frac{\sqrt{3}}{2}}^{\frac{\sqrt{3}}{2}} f(x) dx \text{ is equal to } \int_{-\frac{\sqrt{3}}{2}}^{\frac{\sqrt{3}}{2}} f(x) dx \text{ is equal to } \int_{-\frac{\sqrt{3}}{2}}^{\frac{\sqrt{3}}{2}} f(x) dx \text{ is equal to } \int_{-\frac{\sqrt{3}}{2}}^{\frac{\sqrt{3}}{2}} f(x) dx \text{ is equal to } \int_{-\frac{\sqrt{3}}{2}}^{\frac{\sqrt{3}}{2}} f(x) dx \text{ is equal to } \int_{-\frac{\sqrt{3}}{2}}^{\frac{\sqrt{3}}{2}} f(x) dx \text{ is equal to } \int_{-\frac{\sqrt{3}}{2}}^{\frac{\sqrt{3}}{2}} f(x) dx \text{ is equal to } \int_{-\frac{\sqrt{3}}{2}}^{\frac{\sqrt{3}}{2}} f(x) dx \text{ is equal to } \int_{-\frac{\sqrt{3}}{2}}^{\frac{\sqrt{3}}{2}} f(x) dx \text{ is equal to } \int_{-\frac{\sqrt{3}}{2}}^{\frac{\sqrt{3}}{2}} f(x) dx \text{ is equal to } \int_{-\frac{\sqrt{3}}{2}}^{\frac{\sqrt{3}}{2}} f(x) dx \text{ is equal to } \int_{-\frac{\sqrt{3}}{2}}^{\frac{\sqrt{3}}{2}} f(x) dx \text{ is equal to } \int_{-\frac{\sqrt{3}}{2}}^{\frac{\sqrt{3}}{2}} f(x) dx \text{ is equal to } \int_{-\frac{\sqrt{3}}{2}}^{\frac{\sqrt{3}}{2}} f(x) dx \text{ is equal to } \int_{-\frac{\sqrt{3}}{2}}^{\frac{\sqrt{3}}{2}} f(x) dx \text{ is equal to } \int_{-\frac{\sqrt{3}}{2}}^{\frac{\sqrt{3}}{2}} f(x) dx \text{ is equal to } \int_{-\frac{\sqrt{3}}{2}}^{\frac{\sqrt{3}}{2}} f(x) dx \text{ is equal to } \int_{-\frac{\sqrt{3}}{2}}^{\frac{\sqrt{3}}{2}} f(x) dx \text{ is equal to } \int_{-\frac{\sqrt{3}}{2}}^{\frac{\sqrt{3}}{2}} f(x) dx \text{ is equal to } \int_{-\frac{\sqrt{3}}{2}}^{\frac{\sqrt{3}}{2}} f(x) dx \text{ is equal to } \int_{-\frac{\sqrt{3}}{2}}^{\frac{\sqrt{3}}{2}} f(x) dx \text{ is equal to }$$

#

- (a) $\pi$ $$\frac{\pi}{3} - \frac{1}{4}$$
- (b) $$\frac{\pi}{3} - \frac{\sqrt{3}}{4}$$
- (c) $$\frac{\pi}{6} - \frac{\sqrt{3}}{4}$$
- (d) $$\frac{\pi}{6} - \frac{\sqrt{3}}{2}$$

**Correct Answer:** $$\frac{\pi}{3} - \frac{\sqrt{3}}{4}$$

**Solution:**

Linear differential equation

To get I.F

$$\int \frac{x}{x^2 - 1} dx$$

$$=\frac{1}{2}\int\frac{2x}{x^2-1}dx$$

$$=\frac{1}{2}\log\left|x^2-1\right|$$

$$=\log\sqrt{1-x^2}\quad (\text{ as }x\in(-1,1))$$

I.F. 
$$=\sqrt{1-x^2}$$

... Solution is



$$y\cdot\sqrt{1-x^2}=\int\left(x^4+2x\right)dx$$

$$y\sqrt{1-x^2} = \frac{x^5}{5} + x^2 + c$$

i. It passes through origin

$$0 = 0 + 0 + c \Rightarrow c = 0$$

$$\therefore \quad y = \left(\frac{x^5}{5} + x^2\right) \cdot \frac{1}{\sqrt{1 - x^2}}$$

Now 
$$\int_{-\frac{\sqrt{3}}{2}}^{\frac{\sqrt{3}}{2}} f(x) dx$$

$$= \int_{\frac{-\sqrt{3}}{2}}^{\frac{\sqrt{3}}{2}} \frac{x^5}{5\sqrt{1-x^2}} + \int_{\frac{-\sqrt{3}}{2}}^{\frac{\sqrt{3}}{2}} \frac{x^2}{\sqrt{1-x^2}} dx$$

$$= 0 + 2 \int_0^{\frac{\sqrt{3}}{2}} \frac{x^2}{\sqrt{1 - x^2}} dx$$

(Using odd and even function properties)

Put 
$$x = \sin \theta \Rightarrow dx = \cos \theta d\theta$$

$$=2\int_0^{\pi/3} \frac{\sin^2\theta \cdot \cos\theta d\theta}{\cos\theta}$$

$$= \int_0^{\pi/3} 2\sin^2\theta d\theta$$

$$= \int_0^{\pi/3} (1 - \cos 2\theta) d\theta$$

$$=\theta-\frac{\sin 2\theta}{2}\bigg|_{0}^{\pi/3}$$

$$=\frac{\pi}{3}-\left(\frac{\sqrt{3}}{4}\right)$$

Hence correct option is 2

---

## Q.61

Let  $y=y_1(x)$  and  $y=y_2(x)$  be two distinct solutions of the differential equation  $\frac{dy}{dx}=x+y, \text{with }y_1(0)=0 \text{and}y_2(0)=1 \text{ respectively. Then, the number of points of intersection of }y=y_1(x) \text{ and }y=y_2(x) \text{ is}$

- (a) c
- (b) 1
- (c) 2
- (d) 3

**Correct Answer:** 0

**Solution:**

s of the differential equation  $\frac{dy}{dx}=x+y, \text{with }y_1(0)=0 \text{and}y_2(0)=1 \text{ respectively. Then, the number of points of intersection of }y=y_1(x) \text{ and }y=y_2(x) \text{ is}$ 

## Option 1:

c

### Option 2:

1

### Option 3:

2

### Option 4:

3

### Correct Answer:

0

### **Solution:**

$$\frac{dy}{dx} = x + y \Rightarrow \frac{dy}{dx} - y = x$$

$$If = e^{-x}$$

$$\therefore \text{ solution is } y \cdot e^{-x} = \int x \cdot e^{-x} dx$$

$$\Rightarrow ye^{-x} = -xe^{-x} - e^{-x} + c$$

$$\Rightarrow y = -x - 1 + ce^x$$

$$y_1(0) = 0 \Rightarrow c = 1$$

$$\therefore$$
  $y_1 = -x - 1 + e^x$  ....(1)

$$y_2(0) = 1 \Rightarrow c = 2$$

$$\therefore y_2 = -x - 1 + 2e^x \dots (2)$$

Now 
$$y_2 - y_1 = e^x > 0$$
 :  $y_2 \neq y_1$ 

. Number of point of intersections of  $y_1 \&\ y_2$  is zero.

Hence correct option is 1

---

## Q.62

If  $y=y(x), x\in (0,\pi/2)$  be the solution curve of the differential equation  $(\sin^2 2x) \frac{dy}{dx} + (8\sin^2 2x + 2\sin 4x) y = 2e^{-4x}(2\sin 2x + \cos 2x), \text{ with } y(\pi/4) = e^{-\pi},$ then  $y(\pi/6)$  is equal to:

$$\frac{2}{\sqrt{3}}e^{-2\pi/3}$$

Option 2: 
$$\frac{2}{\sqrt{3}}e^{2\pi/3}$$

$$\frac{1}{\sqrt{3}}e^{-2\pi/3}$$

Option 4: 
$$\frac{1}{\sqrt{3}}e^{2\pi/3}$$

Correct Answer: 
$$\frac{2}{\sqrt{3}}e^{-2\pi/3}$$

### Solution:

Given differential equation can be re-usritton as

$$\frac{dy}{dx} + (8 + 4\cot 2x)4 = \frac{2e^{-4x}}{\sin^2 2x}(2\sin x + \cos 2x)$$

which is a lénear diff equation 
$$I.f = e^{\int (8+4\cot 2x) dx} = e^{8x} \times \sin^2 2x$$

... Solution is

$$y(e^{8x} \cdot \sin^2 2x) = \int 2e^{4x}(2\sin 2x + \cos 2x)dx + c$$
$$= e^{4x} \cdot \sin 2x + c$$
Given 
$$y(\frac{\pi}{4}) = e^{-\pi} \Rightarrow c = 0$$
$$e^{-4x}$$

Given 
$$y\left(\frac{\pi}{4}\right) = e^{-\pi} \Rightarrow c = 0$$

$$y = \frac{e^{-4x}}{\sin 2x}$$

$$\therefore y\left(\frac{\pi}{6}\right) = \frac{e^{-4 \times \frac{\pi}{6}}}{\sin\left(2 \cdot \frac{\pi}{6}\right)} = \frac{2}{\sqrt{3}}e^{-\frac{2\pi}{3}}$$

- (b) $$\frac{2}{\sqrt{3}}e^{2\pi/3}$$ $$\frac{1}{\sqrt{3}}e^{-2\pi/3}$$
- (d) $$\frac{1}{\sqrt{3}}e^{2\pi/3}$$

**Correct Answer:** $$\frac{2}{\sqrt{3}}e^{-2\pi/3}$$

**Solution:**

curve of the differential equation  $(\sin^2 2x) \frac{dy}{dx} + (8\sin^2 2x + 2\sin 4x) y = 2e^{-4x}(2\sin 2x + \cos 2x), \text{ with } y(\pi/4) = e^{-\pi},$ then  $y(\pi/6)$  is equal to:

$$\frac{2}{\sqrt{3}}e^{-2\pi/3}$$

Option 2: 
$$\frac{2}{\sqrt{3}}e^{2\pi/3}$$

$$\frac{1}{\sqrt{3}}e^{-2\pi/3}$$

Option 4: 
$$\frac{1}{\sqrt{3}}e^{2\pi/3}$$

Correct Answer: 
$$\frac{2}{\sqrt{3}}e^{-2\pi/3}$$

### Solution:

Given differential equation can be re-usritton as

$$\frac{dy}{dx} + (8 + 4\cot 2x)4 = \frac{2e^{-4x}}{\sin^2 2x}(2\sin x + \cos 2x)$$

which is a lénear diff equation 
$$I.f = e^{\int (8+4\cot 2x) dx} = e^{8x} \times \sin^2 2x$$

... Solution is

$$y(e^{8x} \cdot \sin^2 2x) = \int 2e^{4x}(2\sin 2x + \cos 2x)dx + c$$
$$= e^{4x} \cdot \sin 2x + c$$
Given 
$$y(\frac{\pi}{4}) = e^{-\pi} \Rightarrow c = 0$$
$$e^{-4x}$$

Given 
$$y\left(\frac{\pi}{4}\right) = e^{-\pi} \Rightarrow c = 0$$

$$y = \frac{e^{-4x}}{\sin 2x}$$

$$\therefore y\left(\frac{\pi}{6}\right) = \frac{e^{-4 \times \frac{\pi}{6}}}{\sin\left(2 \cdot \frac{\pi}{6}\right)} = \frac{2}{\sqrt{3}}e^{-\frac{2\pi}{3}}$$

---

## Q.63

Let 
$$y=y(x)$$
 be the solution curve of the differential equation 
$$\frac{dy}{dx}+\frac{1}{x^2-1}y=\left(\frac{x-1}{x+1}\right)^{1/2}, x>1 \text{ passing through the point } \left(2,\sqrt{\frac{1}{3}}\right). \text{ Then } \sqrt{7}y(8) \text{ is equal to:}$$

- (a) $$11 + 6 \log_e 3$$
- (b) 19
- (c) $$12 - 2 \log_e 3$$
- (d) $$19 - 6 \log_e 3$$
- (a) $\frac{\pi}{4}$ -
- (b) $\frac{3\pi}{4}$ -
- (c) $\frac{\pi}{2}$ - $\frac{\textbf{
- (d) }}{2}$

**Correct Answer:** $$19 - 6 \log_e 3$$

**Solution:**

curve of the differential equation 
$$\frac{dy}{dx}+\frac{1}{x^2-1}y=\left(\frac{x-1}{x+1}\right)^{1/2}, x>1 \text{ passing through the point } \left(2,\sqrt{\frac{1}{3}}\right). \text{ Then } \sqrt{7}y(8) \text{ is equal to:}$$

Option 1: 
$$11 + 6 \log_e 3$$

# **Option 2:** 19

Option 3: 
$$12 - 2 \log_e 3$$

Option 4: 
$$19 - 6 \log_e 3$$

Correct Answer: 
$$19 - 6 \log_e 3$$

# Solution: For $I \cdot F$

$$= \int \frac{1}{(x-1)(x+1)} dx$$
$$= \frac{1}{2} \left[ \int \frac{1}{x-1} dx - \int \frac{1}{x+1} dx \right]$$

$$=\frac{1}{2}\ln\left(\frac{x-1}{x+1}\right)$$

$$= \ln \sqrt{\frac{x-1}{x+1}}$$

$$\therefore \mathbf{I} \cdot \mathbf{F} \cdot = \sqrt{\frac{\mathbf{x} - 1}{\mathbf{x} + 1}}$$

... Solution is

$$y \cdot \sqrt{\frac{x-1}{x+1}} = \int \frac{x-1}{x+1} dx$$

$$y\sqrt{\frac{x-1}{x+1}} = x - 2\ln(x+1) + c$$



Using 
$$\left(2, \sqrt{\frac{1}{3}}\right)$$
  
 $\sqrt{\frac{1}{3}} \cdot \sqrt{\frac{1}{3}} = 2 - 2 \ln 3 + c$   
 $c = 2 \ln 3 - \frac{5}{3}$   
put  $x = 8$   
 $y\sqrt{\frac{7}{9}} = 8 - 2 \ln 9 + 2 \ln 3 - \frac{5}{3}$   
 $\sqrt{7}y = 3 \left[\frac{19}{3} - 2 \ln 3\right]$   
= 19 − 6 ln 3  
∴ option (D)

- Let the solution curve y=y(x) of the differential equation  $\left(1+e^{2x}\right)\left(\frac{dy}{dx}+y\right)=1$  pass through the point  $\left(0,\frac{\pi}{2}\right)$ . Then,  $\lim_{x\to\infty}e^xy(x)$  is equal to:
- Option 1:  $\frac{\pi}{4}$
- Option 2:  $\frac{3\pi}{4}$
- Option 3:  $\frac{\pi}{2}$
- $\frac{\textbf{Option 4:}}{2}$



# Correct Answer: $3\pi$

$$\frac{3\pi}{4}$$

### **Solution:**

$$\frac{\mathrm{dy}}{\mathrm{dx}} + 4 = \frac{1}{1 + \mathrm{e}^{2\mathrm{x}}}$$

So integrating factor is  $e^{\sqrt{I}dx} = e^x$ 

So solution is  $yee^{x} = tan^{-1}(e^{x}) + c$ 

Now as curve is passing trrough  $\left(0, \frac{\pi}{2}\right)$  So

$$\Rightarrow c = \frac{\pi}{4}$$

$$\Rightarrow \lim_{x \to \infty} (y \cdot e^x) = \lim_{x \to \infty} \left( \tan^{-1} \left( e^x \right) + \frac{\pi}{4} \right) = \left( \frac{3\pi}{4} \right)$$

---

## Q.64

Let 
$$y=y(x)$$
 be the solution curve of the differential equation 
$$\frac{dy}{dx}+\left(\frac{2x^2+11x+13}{x^3+6x^2+11x+6}\right)y=\frac{(x+3)}{x+1}, x>-1 \text{, which passes through the point } (0,1).$$
 Then  $y(1)$  is equal to :

- (a) $$\frac{1}{2}$$
- (b) $$\frac{3}{2}$$
- (c) $$\frac{5}{2}$$
- (d) 7

**Correct Answer:** Using partial fractions, $$\frac{2x^2 + 11x + 13}{x^3 + 6x^2 + 11x + 6} = \frac{2}{x+1} + \frac{1}{x+2} - \frac{1}{x+3}$$ I.F. = $e^{2\log(x+1) + \log(x+2) - \log(x+3)}$ $$=\frac{(x+1)^2(x+2)}{(x+3)}$$ .

**Solution:**

curve of the differential equation 
$$\frac{dy}{dx}+\left(\frac{2x^2+11x+13}{x^3+6x^2+11x+6}\right)y=\frac{(x+3)}{x+1}, x>-1 \text{, which passes through the point } (0,1).$$
 Then  $y(1)$  is equal to :

## Option 1:

$$\frac{1}{2}$$

# **Option 2:** 3

$$\frac{3}{2}$$

# Option 3: 5

$$\frac{5}{2}$$

# Option 4: 7

# Correct Answer:



Using partial fractions,

$$\frac{2x^2 + 11x + 13}{x^3 + 6x^2 + 11x + 6} = \frac{2}{x+1} + \frac{1}{x+2} - \frac{1}{x+3}$$
 I.F. =  $e^{2\log(x+1) + \log(x+2) - \log(x+3)}$ 

$$=\frac{(x+1)^2(x+2)}{(x+3)}$$

. Solution is

$$\frac{y(x+1)^2(x+2)}{(x+3)} = \int \frac{(x+3)}{(x+1)} \cdot \frac{(x+1)^2(x+2)}{(x+3)} dx$$

$$y\frac{(x+1)^2(x+2)}{(x+3)} = \int (x+1)(x+2)dx$$

$$y\frac{(x+1)^2(x+2)}{(x+3)} = \frac{x^3}{3} + \frac{3x^2}{2} + 2x + c$$

Using (0,1)

$$1 \cdot \frac{2}{3} = c \Rightarrow c = \frac{2}{3}$$

Put x = 1

$$y = \frac{4 \cdot 3}{4} = \frac{1}{3} + \frac{3}{2} + 2 + \frac{2}{3}$$

$$y=\frac{1}{3}\left(\frac{27}{6}\right)=\frac{3}{2}$$

 $\therefore$  option(B)

---

## Q.65

Let y=y(x) satisfies the equation  $\frac{dy}{dx}-|A|=0, \ {\rm for \ all} \ x>0$ , where

$$\mathbf{A} = \left[ \begin{array}{ccc} \mathbf{y} & \sin \mathbf{x} & 1 \\ \mathbf{0} & -1 & 1 \\ 2 & 0 & \frac{1}{\mathbf{x}} \end{array} \right]. \text{ If } y(\pi) = \pi + 2 \text{, then the value of } y\left(\frac{\pi}{2}\right) \text{ is : }$$

- (a) $$\frac{\pi}{2} + \frac{4}{\pi}$$
- (b) $$\frac{\pi}{2} - \frac{1}{\pi}$$ $$\frac{3\pi}{2} - \frac{1}{\pi}$$
- (d) $$\frac{\pi}{2} - \frac{4}{\pi}$$

**Correct Answer:** $$\frac{\pi}{2} + \frac{4}{\pi}$$

**Solution:**

$$|A| = y\left(-\frac{1}{x}\right) - \sin x(-2) + 1(2)$$
$$= -\frac{y}{x} + 2\sin x + 2.$$

$$\therefore \frac{dy}{dx} = |A| \Rightarrow \frac{dy}{dx} = -\frac{y}{x} + 2\sin x + 2$$

$$\Rightarrow \frac{dy}{dx} + \left(\frac{1}{x}\right)y = 2(\sin x + 1).$$

Linear Differential equation  $\Rightarrow I \cdot F = e^{\int P dx} = e^{\int \frac{1}{x} dx}$ 

$$=e^{ln(x)}=x.$$

$$\Rightarrow x \frac{dy}{dx} + y = 2x \sin x + 2x$$

$$\Rightarrow y \cdot x = 2 \int x \sin x + 2 \int x \cdot dx.$$

$$\Rightarrow yx = 2\left[x(-\cos x) - \int 1 \cdot (-\cos x)dx\right] + 2 \cdot \frac{x^2}{2} + c$$

$$\Rightarrow yx = 2[-x\cos x + \sin x] + x^2 + C$$

Using 
$$y(\pi) = \pi + 2$$

$$\Rightarrow (\pi + 2) \cdot \pi = 2[-\pi \cdot (-1) + 0] + \pi^2 + c$$

$$\Rightarrow \pi^2 + 2\pi = 2\pi + \pi^2 + c$$

$$\Rightarrow c = 0$$

$$\Rightarrow y = -2\cos x + \frac{2\sin x}{x} + x$$

$$\therefore y\left(\frac{\pi}{2}\right) = 0 + \frac{2}{\pi/2} + \frac{\pi}{2} = \frac{\pi}{2} + \frac{4}{\pi}.$$

Hence option (1) is correct answer.

---

## Q.66

Let y=y(x) be the solution of the differential equation  $\csc^2 x dy + 2 dx = (1+y\cos 2x)\csc^2 x dx$ , with  $y\left(\frac{\pi}{4}\right) = 0$ . Then, the value of  $(y(0)+1)^2$  is equal to

- (a) $e^{1/2}$
- (b) $e^{-1/2}$
- (c) $e^{-1}$
- (d) e

**Correct Answer:** $e^{-1}$

**Solution:**

of the differential equation  $\csc^2 x dy + 2 dx = (1+y\cos 2x)\csc^2 x dx$ , with  $y\left(\frac{\pi}{4}\right) = 0$ . Then, the value of  $(y(0)+1)^2$  is equal to

## Option 1:

 $e^{1/2}$ 

## Option 2:

 $e^{-1/2}$ 

### Option 3:

 $e^{-1}$ 

### Option 4:

e

### Correct Answer:

 $e^{-1}$ 

### **Solution:**

$$\csc^2 x \frac{dy}{dx} + 2 = \csc^2 x + y \cos 2x \csc^2 x$$

$$\Rightarrow \frac{dy}{dx} + 2\sin^2 x = 1 + y\cos 2x$$

$$\Rightarrow \frac{dy}{dx} - y\cos 2x = 1 - 2\sin^2 x$$

$$\Rightarrow \frac{dy}{dx} - (\cos 2x)y = \cos 2x$$

$$I.F. = e^{\int -\cos 2x dx} = e^{-\frac{\sin 2x}{2}}$$

$$\Rightarrow y_{\cdot}e^{-\frac{\sin 2x}{2}} = \int \cos 2x \cdot e^{-\frac{\sin 2x}{2}} dx.$$

$$\Rightarrow ye^{-\frac{\sin 2x}{2}} = -e^{-\frac{\sin 2x}{2}} + C$$

Now given that 
$$y\left(\frac{\pi}{4}\right)=0$$

$$\Rightarrow$$
 0 =  $-e^{-1/2} + c \Rightarrow c = e^{-1/2}$ 

So put 
$$x = 0$$
 to get  $y(0)$ 



$$\Rightarrow y(0) \cdot 1 = -1 + e^{-1/2}$$

$$\therefore (y(0)+1)^2 = (e^{-1/2})^2 = e^{-1.}$$

Hence option (3) is correct.

---

## Q.67

Let y = y(x) be the solution of the differential equation  $\frac{dy}{dx} = 1 + xe^{y-x}, -\sqrt{2} < x < \sqrt{2}, y(0) = 0$  then, the minimum value of  $y(x), x \in (-\sqrt{2}, \sqrt{2})$  is equal to:

- (a) $$(2 - \sqrt{3}) - \log_e 2$$
- (b) $$(2+\sqrt{3}) + \log_e 2$$
- (c) $$(1+\sqrt{3}) - \log_e(\sqrt{3}-1)$$
- (d) $$(1-\sqrt{3})-\log_e(\sqrt{3}-1)$$

**Correct Answer:** $$(1-\sqrt{3}) - \log_e(\sqrt{3}-1)$$

**Solution:**

of the differential equation  $\frac{dy}{dx} = 1 + xe^{y-x}, -\sqrt{2} < x < \sqrt{2}, y(0) = 0$  then, the minimum value of  $y(x), x \in (-\sqrt{2}, \sqrt{2})$  is equal to:

Option 1: 
$$(2 - \sqrt{3}) - \log_e 2$$

## Option 2:

$$(2+\sqrt{3}) + \log_e 2$$

### Option 3:

$$(1+\sqrt{3}) - \log_e(\sqrt{3}-1)$$

### Option 4:

$$(1-\sqrt{3})-\log_e(\sqrt{3}-1)$$

### Correct Answer:

$$(1-\sqrt{3}) - \log_e(\sqrt{3}-1)$$

### **Solution:**

$$\frac{dy}{dx} = 1 + x \cdot e^{y} \cdot e^{-x}$$

$$\Rightarrow e^{-y} \frac{dy}{dx} = e^{-y} + xe^{-x}$$

$$Let e^{-y} = u \Rightarrow -e^{-y} \frac{dy}{dx} = \frac{du}{dx}$$

$$\Rightarrow -\frac{du}{dx} = u + xe^{-x}$$

$$\Rightarrow \frac{du}{dx} + u = -xe^{-x}$$

$$IF = e^{\int 1dx} = e^{x}$$

$$\Rightarrow u \cdot e^{x} = \int -xdx$$

$$\Rightarrow e^{-y} \cdot e^{x} = \frac{-x^{2}}{2} + c$$



$$\begin{aligned} &As y (0) = 0 \\ &\Rightarrow 1 = c \\ &\Rightarrow e^{-y} = \frac{-x^2}{2} e^{-x} + e^{-x} - - - (i) \end{aligned}$$

Differentiate

$$-e^{-y} \cdot \frac{dy}{dx} = \frac{x^2}{2}e^{-x} + (-xe^{-x}) - e^{-x}$$

For minimum value  $\frac{dy}{dx} = 0$ 

$$\Rightarrow 0 = e^{-x} \left[ \frac{x^2}{2} - x - 1 \right]$$
$$\Rightarrow x = -\sqrt{3} + 1 \left( as \ x \epsilon \left( -\sqrt{2}, \sqrt{2} \right) \right)$$

Minimum value from (i)

$$e^{-y} = e^{-x} \left( 1 - \frac{x^2}{2} \right)$$
$$-y = -x + \log \left( 1 - \frac{x^2}{2} \right)$$
 (Taking log)

Put  $x = 1 - \sqrt{3}$  for minimum value of y

$$-y = \sqrt{3} - 1 + \log\left(1 - \frac{\left(1 - \sqrt{3}\right)^2}{2}\right)$$
$$y = \left(1 - \sqrt{3}\right) + \log\left(\sqrt{3} - 1\right)$$

---

## Q.68

Let 
$$y=y(x)$$
 be the solution of the differential equation  $xdy=\left(y+x^3\cos x\right)dx$  with  $y(\pi)=0$ , then  $y\left(\frac{\pi}{2}\right)$  is equal to:

- (a) $$\frac{\pi^2}{4} + \frac{\pi}{2}$$
- (b) $$\frac{\pi^2}{2} + \frac{\pi}{4}$$
- (c) $$\frac{\pi^2}{2} - \frac{\pi}{4}$$
- (d) $$\frac{\pi^2}{4} - \frac{\pi}{2}$$

**Correct Answer:** $$\frac{\pi^2}{4} + \frac{\pi}{2}$$

**Solution:**

of the differential equation  $xdy=\left(y+x^3\cos x\right)dx$  with  $y(\pi)=0$ , then  $y\left(\frac{\pi}{2}\right)$  is equal to:

Option 1:

$$\frac{\pi^2}{4} + \frac{\pi}{2}$$

Option 2:

$$\frac{\pi^2}{2} + \frac{\pi}{4}$$

Option 3:

$$\frac{\pi^2}{2} - \frac{\pi}{4}$$



Option 4: 
$$\frac{\pi^2}{4} - \frac{\pi}{2}$$

### Correct Answer:

$$\frac{\pi^2}{4} + \frac{\pi}{2}$$

### **Solution:**

$$\frac{dy}{dx} = \frac{y}{x} + x^2 \cos x$$

$$\Rightarrow \frac{dy}{dx} + \left(\frac{-1}{x}\right)y = x^2 \cos x$$

$$I \cdot F = e^{\int \frac{-1}{x} dx} = e^{-\log x} = \frac{1}{x}$$

$$\Rightarrow \frac{y}{x} = \int x \cos x \, dx$$

$$\Rightarrow \frac{y}{x} = x \sin x - \int \sin x \, dx$$

$$\Rightarrow \frac{\ddot{y}}{x} = x\sin x + \cos x + c$$

$$\Rightarrow y = x^2 \sin x + x \cos x + cx$$

$$Now y(\pi) = 0$$

$$\Rightarrow 0 = 0 - \pi + c\pi \Rightarrow c = 1$$

$$y\left(\frac{\pi}{2}\right) = \frac{\pi^2}{4} + 0 + \frac{\pi}{2}$$

---

## Q.69

Let $y=y\left( x\right)$ be a solution curve of the differential equation

$$(y+1)\tan^2x\,dx + \tan x\,dy + ydx = 0, x \in \left(0, \frac{\pi}{2}\right). If \lim_{x\to o+} xy\left(x\right) = 1, Then \ the \ value \ y\left(\frac{\pi}{4}\right) is:$$

- (a) $$\frac{\pi}{4} + 1$$ $$\frac{\textit{
- (b) }}{\frac{\pi}{4}-1}$$
- (d) $-\frac{\pi}{4}$ $$-\frac{\pi}{4}$$ # $\frac{\textit{

**Correct Answer:** }}{4}$

**Solution:**

curve of the differential equation

$$(y+1)\tan^2x\,dx + \tan x\,dy + ydx = 0, x \in \left(0, \frac{\pi}{2}\right). If \lim_{x\to o+} xy\left(x\right) = 1, Then \ the \ value \ y\left(\frac{\pi}{4}\right) is:$$

Option 1: 
$$\frac{\pi}{4} + 1$$

$$\frac{\textit{Option 2:}}{\frac{\pi}{4}-1}$$

# Option 3:

# Option 4: $-\frac{\pi}{4}$

$$-\frac{\pi}{4}$$



# $\frac{\textit{Correct Answer:}}{4}$

### **Solution:**

$$y \tan^{2} x + \tan^{2} x + \tan x \frac{dy}{dx} + y = 0$$

$$\Rightarrow \frac{dy}{dx} + \left(\frac{\tan^{2} x + 1}{\tan x}\right) y = -\tan x$$

$$I \cdot F = e^{\int \frac{\sec^{2} x}{\tan x} dx} = e^{\ln \tan x} = \tan x$$

$$\Rightarrow y \cdot \tan x = -\int \tan^{2} x dx.$$

$$\Rightarrow y \cdot \tan x = -\left[\int \sec^{2} x dx - \int 1 dx\right]$$

$$\Rightarrow y \cdot \tan x = -\tan x + x + c$$

 $\Rightarrow y = -1 + x \cot x + c \cot x$ 

### Now

$$\lim_{x \to 0^+} x \left( y \left( x \right) \right) = 1$$

$$\Rightarrow \lim_{x \to 0^+} x \cdot \left( -1 + x \cot x + c \cdot \cot x \right) = 1$$

$$\Rightarrow \lim_{x \to 0^+} \left( -x + \left( \frac{x}{\tan x} \right) x + \frac{c \cdot x}{\tan x} \right) = 1$$

$$\Rightarrow c = 1$$

$$\therefore y \left( \frac{\pi}{4} \right) = -1 + \frac{\pi}{4} \cdot 1 + 1 = \frac{\pi}{4}$$

---

## Q.70

Let y(x) be the solution of the differential equation  $2x^{2}dy + (e^{y} - 2x) dx = 0, x > 0.$  If y(e) = 1, then y(1) is equal to :

- (a) $\log_e(2e)$
- (b) $\log_e 2$

**Correct Answer:** $\log_e 2$

**Solution:**

of the differential equation  $2x^{2}dy + (e^{y} - 2x) dx = 0, x > 0.$  If y(e) = 1, then y(1) is equal to :

## Option 1:

 $\log_e(2e)$ 

### Option 2:

 $\log_e 2$ 

### Option 3:

### Option 4:

### Correct Answer:

 $\log_e 2$ 



### **Solution:**

$$2x^{2}dy + e^{y}dx - 2xdx = 0$$

$$\Rightarrow e^{-y}dy + \frac{dx}{2x^{2}} - \frac{e^{-y}dx}{x} = 0$$

$$\Rightarrow e^{-y}\frac{dy}{dx} - \frac{e^{-y}}{x} = \frac{-1}{2x^{2}}$$

$$Let e^{-y} = t \Rightarrow e^{-y}\frac{dy}{dx} = \frac{-dt}{dx}$$

$$\Rightarrow \frac{-dt}{dx} - \frac{t}{x} = \frac{-1}{2x^{2}}$$

$$\Rightarrow \frac{dt}{dx} + \frac{t}{x} = \frac{1}{2x^{2}}$$

$$\begin{split} I \cdot F &= e^{\int \frac{1}{x}} dx = e^{lnx} = x \\ \Rightarrow t \cdot x &= \int \frac{1}{2x} dx \\ \Rightarrow e^{-y} \cdot x &= \frac{1}{2} ln\left(x\right) + C \end{split}$$

$$As y(e) = 1$$

$$\Rightarrow e^{-1} \cdot e = \frac{1}{2}ln(e) + C$$

$$\Rightarrow 1 = \frac{1}{2} + C \Rightarrow C = \frac{1}{2}$$

$$\therefore y(1):$$

$$e^{-y} \cdot 1 = \frac{1}{2}ln(1) + \frac{1}{2}$$

$$\Rightarrow e^{-y} = \frac{1}{2} \Rightarrow -y = ln\left(\frac{1}{2}\right) \Rightarrow y = ln(2)$$

---

## Q.71

Let us consider a curve, y=f(x) passing through the point (-2,2) and the slope of the tangent to the curve at any point (x, f(x)) is given by  $f(x) + xf'(x) = x^2$ . Then:

- (a) $$x^2 + 2xf(x) - 12 = 0$$ $$x^3 - 3xf(x) - 4 = 0$$
- (c) $$x^3 + xf(x) + 12 = 0$$
- (d) $$x^2 + 2xf(x) + 4 = 0$$

**Correct Answer:** $$x^3 - 3xf(x) - 4 = 0$$

**Solution:**

$$Let y = f(x)$$

$$x \frac{dy}{dx} + y = x^{2}$$

$$\Rightarrow \frac{dy}{dx} + \frac{1}{x} \cdot y = x$$

Integrating Factor 
$$IF = e^{\int \frac{1}{x} dx} = e^{\ln x} = x$$
  
 $\Rightarrow y \cdot x = \int x^2 dx = \frac{x^3}{3} + C$ 

Passes through (-2,2)

$$\Rightarrow 2 \cdot (-2) = \frac{(-2)^3}{3} + C \Rightarrow C = \frac{8}{3} - 4 = \frac{-4}{3}$$

$$\Rightarrow y = \frac{x^2}{3} - \frac{4}{3x} = f(x)$$

$$\Rightarrow x^3 - 3xf(x) - 4 = 0$$
option (2)

---

## Q.72

Let 
$$y=y(x)$$
 be the solution of the differential equation 
$$\frac{\mathrm{d}y}{\mathrm{d}x}=2(y+2\sin x-5)x-2\cos x \text{ such that } y(0)=7. \text{ Then } y(\pi) \text{ is equal to:}$$

- (a) $$7e^{\pi^2} + 5$$
- (b) $$e^{\pi^2} + 5$$
- (c) $$2e^{\pi^2} + 5$$
- (d) $$3e^{\pi^2} + 5$$

**Correct Answer:** $$2e^{\pi^2} + 5$$

**Solution:**

of the differential equation 
$$\frac{\mathrm{d}y}{\mathrm{d}x}=2(y+2\sin x-5)x-2\cos x \text{ such that } y(0)=7. \text{ Then } y(\pi) \text{ is equal to:}$$

## Option 1:

$$7e^{\pi^2} + 5$$

## Option 2:

$$e^{\pi^2} + 5$$

## Option 3:

$$2e^{\pi^2} + 5$$

## Option 4:

$$3e^{\pi^2} + 5$$

### Correct Answer:

$$2e^{\pi^2} + 5$$

### **Solution:**

$$\frac{dy}{dx} - 2xy = -10x + 4x \sin x - 2\cos x$$

$$I \quad F = e^{\int -2xdx} = e^{-x^2}$$

$$y \cdot e^{-x^2} = -\int 10x \cdot e^{-x^2} + \int 4xe^{-x^2} \sin x dx - \int 2\cos x \cdot e^{-x^2} dx$$



$$-x^2=t$$
 and using by parts in second integral by taking  $2x\cdot e^{-x^2}$  as second function. 
$$y\cdot e^{-x^2}=5e^{-x^2}-2\sin x\cdot e^{-x^2}+\int 2\cos x e^{-x^2}dx-\int 2\cos x e^{-x^2}dx+C$$
 
$$\Rightarrow y\cdot e^{-x^2}=5e^{-x^2}-2\sin x\cdot e^{-x^2}+C$$
 at x = 0, y = 7 
$$\Rightarrow 7=5+C\Rightarrow C=2$$
 
$$y=5-2\sin x+2e^{x^2}$$
 
$$y\left(\pi\right)=5+2e^{\pi^2}$$
 Option(3)

---

## Q.73

If the solution curve of the differential equation  $(2x-10y^3) dy + y dx = 0$ , passes through the points (0,1) and  $(2,\beta)$ , then  $\beta$  is a root of the equation:

- (a) $$y^5 - 2y - 2 = 0$$
- (b) $$2y^5 - 2y - 1 = 0$$
- (c) $$y^5 - y^2 - 1 = 0$$
- (d) $$2y^5 - y^2 - 2 = 0$$
- (a) $$3 + e$$
- (b) $$3 - e$$
- (c) $$\frac{3}{2} - \frac{1}{\sqrt{e}}$$
- (d) $$3 + \frac{1}{\sqrt{e}}$$
- (a) $$y = 1 - \frac{x}{\sec x + \tan x}$$
- (b) $$y^2 = 1 + \frac{x}{\sec x + \tan x}$$
- (c) $$y^2 = 1 - \frac{x}{\sec x + \tan x}$$
- (d) $$y = 1 + \frac{x}{\sec x + \tan x}$$
- (a) $$(1+x^2)y = x^3$$
- (b) $$3(1+x^2)y = 2x^3$$ *
- (c) * $$(1 + x^2)y = 3x^3$$
- (d) $$3(1+x^2)y = 4x^3$$
- (a) exists and equals 0
- (b) does not exist
- (c) exist and equals  $\frac{4}{7}$
- (d) exists and equals 4

**Correct Answer:** $$y^5 - y^2 - 1 = 0$$

**Solution:**

curve of the differential equation  $(2x-10y^3) dy + y dx = 0$ , passes through the points (0,1) and  $(2,\beta)$ , then  $\beta$  is a root of the equation:

Option 1: 
$$y^5 - 2y - 2 = 0$$

### Option 2:

$$2y^5 - 2y - 1 = 0$$

Option 3: 
$$y^5 - y^2 - 1 = 0$$

Option 4: 
$$2y^5 - y^2 - 2 = 0$$

### Correct Answer:

$$y^5 - y^2 - 1 = 0$$

### **Solution:**

$$2x - 10y^3 + y\frac{dy}{dx} = 0$$

$$\Rightarrow \frac{dx}{dy} + \frac{2}{y}x = 10y^2$$

Integrating factor  $I.F = e^{\int \frac{2}{y} dy} = y^2$ 

$$\Rightarrow x \cdot y^2 = \int 10y^2y^2dy$$

$$\Rightarrow x \cdot y^2 = 2y^5 + C$$

$$\Rightarrow x \cdot y^2 = 2y^5 + C$$

$$x = 0; y = 1$$



$$\Rightarrow 0 = 2 \times 1 + C \Rightarrow C = 2$$

$$x = 2 \Rightarrow 2 \cdot y^2 = 2 \cdot y^5 - 2$$

$$\Rightarrow y^5 - y^2 - 1 = 0$$

Q. If y=y(x) is the solution curve of the differential equation  $x^2 \, \mathrm{d}y + \left(y - \frac{1}{x}\right) \mathrm{d}x = 0; x>0, \text{ and } y(1)=1, \text{ then } y\left(\frac{1}{2}\right) \text{ is equal to:}$ 

Option 1:

$$3 + e$$

Option 2:

$$3 - e$$

**Option 3:** 3

$$\frac{3}{2} - \frac{1}{\sqrt{e}}$$

Option 4:

$$3 + \frac{1}{\sqrt{e}}$$

Correct Answer:

$$3 - e$$

**Solution:** 

$$x^{2}dy + \left(y - \frac{1}{x}\right)dx = 0$$

$$\Rightarrow x^{2}\frac{dy}{dx} + y = \frac{1}{x}$$

$$\Rightarrow \frac{dy}{dx} + \frac{y}{x^{2}} = \frac{1}{x^{3}}$$

$$I \cdot F = e^{\int \frac{1}{x^{2}}dx} = e^{-\frac{1}{x}}$$

$$\Rightarrow y \cdot e^{-\frac{1}{x}} = \int e^{-\frac{1}{x}} \cdot \frac{1}{x^{3}}dx$$

$$Let \frac{-1}{x} = t \Rightarrow \frac{1}{x^{2}}dx = dt$$

$$\Rightarrow y \cdot e^{-\frac{1}{x}} = -\int e^{t} \cdot t \, dt$$



$$\Rightarrow y \cdot e^{-\frac{1}{x}} = -\left[t \cdot e^t - \int e^t dt\right]$$
$$\Rightarrow y e^{-\frac{1}{x}} = e^{-\frac{1}{x}} + \frac{1}{x} \cdot e^{-\frac{1}{x}} + C$$
$$\Rightarrow y = 1 + \frac{1}{x} + C \cdot e^{\frac{1}{x}}$$

$$As y(1) = 1$$

$$\Rightarrow 1 = 2 + C \cdot e \Rightarrow C = \frac{-1}{e}$$

$$\Rightarrow y = 1 + \frac{1}{x} - \frac{1}{e} \cdot e^{\frac{1}{x}}$$

$$\therefore y(\frac{1}{2}) = 1 + 2 - \frac{1}{e} \cdot e^{2}$$

$$= 3 - e$$

$$\frac{dy}{dx} + \frac{y}{2}\sec x = \frac{\tan x}{2y}, where \ 0 \le x < \frac{x}{2},$$

and y(0)=1, is given by:

Option 1: 
$$y = 1 - \frac{x}{\sec x + \tan x}$$

Option 2: 
$$y^2 = 1 + \frac{x}{\sec x + \tan x}$$

Option 3: 
$$y^2 = 1 - \frac{x}{\sec x + \tan x}$$

Option 4: 
$$y = 1 + \frac{x}{\sec x + \tan x}$$

Correct Answer:  

$$y^2 = 1 - \frac{x}{\sec x + \tan x}$$

### **Solution:**

Given differential equation is



$$\frac{dy}{dx} + \frac{y}{2}\sec x = \frac{\tan x}{2y}, where \ 0 \le x < \frac{x}{2},$$

$$2y\frac{dy}{dx} + y^2 \sec x = \tan x$$

put 
$$y^2 = t$$
  $\Rightarrow$   $2y \frac{dy}{dx} = \frac{dt}{dx}$ 

$$\frac{dt}{dx} + t \sec x = \tan x$$

I.F. 
$$= e^{\int \sec x dx} = e^{(n(\sec x + \tan x))} = \sec x + \tan x$$

$$t.(\sec x + \tan x) = \int (\sec x + \tan x) \tan x dx$$
$$= \int \sec x \tan x dx + \int \tan^2 x dx$$

$$y^{2}(\sec x + \tan x) = \sec x + \tan x - x + c$$

$$y(0) = 1 \Rightarrow c = 0$$

$$\Rightarrow y^2 = 1 - \frac{x}{\sec x + \tan x}$$

The equation of the curve passing through the origin and satisfying the differential equation 
$$(1+x^2)\frac{dy}{dx}+2xy \ = \ 4x^2 \text{ is :}$$

Option 1:

$$(1+x^2)y = x^3$$

Option 2:

$$3(1+x^2)y = 2x^3$$

*Option 3:* 
$$(1 + x^2)y = 3x^3$$

Option 4:

$$3(1+x^2)y = 4x^3$$

Correct Answer:

$$3(1+x^2)y = 4x^3$$

**Solution:** 

Given DE is



$$(1+x^2)\frac{dy}{dx} + 2xy = 4x^2$$

$$\Rightarrow \frac{dy}{dx} + \left(\frac{2x}{1+x^2}\right)y = \frac{4x^2}{1+x^2}$$

This DE is in the form of linear DE

I.F = 
$$e^{\int \frac{2x}{1+x^2} dx} = e^{\log(1+x^2)} = 1 + x^2$$

$$y(1+x^2) = \int \frac{4x^2}{1+x^2} \times 1 + x^2 + C$$

$$\Rightarrow y\left(1+x^2\right) = \frac{4x^3}{3} + C$$

$$3y(1+x^2) = 4x^3(::C=0)$$

Q. Let 
$$f$$
 be a differentiable function such that  $f'(x)=7-\frac{3}{4}\frac{f(x)}{x}, (x>0)$  and  $f(1)\neq 4$  . Then  $\lim_{x\to 0^+}xf\left(\frac{1}{x}\right)$ :

Option 1:

exists and equals 0

Option 2:

does not exist

Option 3:

exist and equals  $\frac{4}{7}$ 

Option 4:

exists and equals 4

Correct Answer:

exists and equals 4

Solution:

Indeterminate forms -

The form

$$\frac{0}{0},\,\frac{\infty}{\infty},0\times\infty,1^\infty,0^\infty,\infty^0,\infty-\infty$$
 are known as indeterminate form means



### L - Hospital Rule -

In the form of  $\frac{0}{0}$  and  $\frac{\infty}{\infty}$  we differentiate  $\frac{N^r}{D^r}$  separately.

$$\Rightarrow \lim_{x \to a} \frac{f(x)}{g(x)} = \lim_{x \to a} \frac{f'(x)}{g'(x)}$$

- wherein

$$\lim_{x \to a} \frac{\frac{d}{dx} f(x)}{\frac{d}{dx} g(x)}$$

Where f(x) and g(x) = 0

Given 
$$f'(x) = 7 - \frac{3}{4} \frac{f(x)}{x}, \ x > 0$$

and 
$$f(1) \neq 4$$

$$\frac{dy}{dx} + \frac{3}{4}\frac{y}{x} = 7$$

This is in the form of L.D.E

I.F. = 
$$e^{\int P dx} = e^{\frac{3}{4} \int \frac{1}{x} dx}$$
  
=  $x^{\frac{3}{4}}$ 

Now,

$$y\cdot x^{\frac{3}{4}} = \int 7\cdot x^{\frac{3}{4}} dx$$

$$y \cdot x^{\frac{3}{4}} = 7 \frac{x_{\frac{7}{4}}}{\frac{7}{4}} + C$$

$$f(x) = 4x + Cx\frac{-3}{4}$$

So,

$$f(\frac{1}{x}) = \frac{4}{x} + Cx^{\frac{3}{4}}$$

$$\lim_{x \to 0^+} x f(\frac{1}{x}) = \lim_{x \to 0^+} (4 + C \cdot x^{\frac{7}{4}}) = 4$$

---

## Q.74

$x\log_e x \frac{dy}{dx} + y = x^2\log_e x, (x>1)$ . If y(2)=2, then y(e) is equal to

- (a) $$\frac{1+e^2}{2}$$
- (b) $$\frac{4+e^2}{4}$$
- (c) $$\frac{2+e^2}{2}$$
- (d) $$\frac{1+e^2}{4}$$ $$\frac{\textit{
- (a) $$\exp\left(\frac{4+\pi}{4\sqrt{2}}\right)$$
- (b) $$\exp\left(\frac{1-\pi}{4\sqrt{2}}\right)$$
- (c) $$\exp\left(\frac{\pi-4}{4\sqrt{2}}\right)$$
- (d) $$\exp\left(\frac{4-\pi}{4\sqrt{2}}\right)$$
- (a) 34
- (b) 1
- (c) 17
- (d) 19
- (a) $$\frac{\pi}{12} - \frac{\sqrt{3}}{2} \log_e \left( \frac{2\sqrt{3}}{e} \right)$$
- (b) $$\frac{\pi}{12} - \frac{\sqrt{3}}{2} \log_e \left( \frac{2}{e\sqrt{3}} \right)$$
- (c) $$\frac{\pi}{12} + \frac{\sqrt{3}}{2} \log_e \left( \frac{2}{e\sqrt{3}} \right)$$
- (d) $$\frac{\pi}{12} + \frac{\sqrt{3}}{2} \log_e \left( \frac{2\sqrt{3}}{e} \right)$$
- (a) 1
- (b) \_
- (c) 3
- (d) C

**Correct Answer:** }}{4 + e^2}$$

**Solution:**

$$D.E. \frac{dy}{dx} + \frac{1}{x \log x} y = x$$

Linear diff. 
$$eq^n \frac{dy}{dx} + py = Q$$

$$\mathrm{If}\ = \mathrm{e}^{\int \mathrm{Pd} x}$$

$$= e^{\int \frac{1}{x \log x} dx} \quad \begin{array}{l} \log x = t \\ \frac{1}{x} dx = dt \end{array}$$

$$= e^{\int \frac{1}{t dt}} = e^{\ell nt} = t$$

I.F. 
$$= \ell nx$$

### Solution of DE.

y. If 
$$=\int q(\text{ If })dx + c$$

$$y.\ell nx = \int x.(\ell nx)dx + c$$

$$= \ln x \cdot \frac{x^2}{2} \ln x - \frac{x^2}{4} + C$$

At 
$$x = 2, y = 2$$

$$2\ell n2 = \frac{4}{2}\ell n2 - \frac{4}{4} + C \Rightarrow C = 1$$

$$\therefore \quad y \ell nx = \frac{x^2}{2} \ell nx - \frac{x^2}{4} + 1$$



At 
$$x = e$$

$$y(e)\ell ne = \frac{e^2}{2}\ell ne - \frac{e^2}{4} + 1$$
  
 $y(e) = \frac{e^2}{4} + 1$ 

Let the solution curve y = y(x) of the differential equation 
$$\frac{dy}{dx} - \frac{3x^5 \tan^{-1}(x^3)}{(1+x^6)^{\frac{3}{2}}}y = 2x \exp\left\{\frac{x^3 - \tan^{-1}x^3}{\sqrt{(1+x^6)}}\right\}$$

pass through the origin. Then y(1) is equal to:

Option 1: 
$$\exp\left(\frac{4+\pi}{4\sqrt{2}}\right)$$

Option 2: 
$$\exp\left(\frac{1-\pi}{4\sqrt{2}}\right)$$

Option 3: 
$$\exp\left(\frac{\pi-4}{4\sqrt{2}}\right)$$

Option 4: 
$$\exp\left(\frac{4-\pi}{4\sqrt{2}}\right)$$

Correct Answer: 
$$\exp\left(\frac{4-\pi}{4\sqrt{2}}\right)$$

### **Solution:**

$$\left(\frac{dy}{dx}\right) - \frac{3x^5 \tan^{-1}(x^3)}{(1+x^6)^{3/2}}y = 2x \exp\left(\frac{x^3 - \tan^{-1}x^3}{\sqrt{(1+x^6)}}\right)$$

above equation is linear differential equation.

I.F. 
$$= e^{\int \frac{-3x^5 \tan^{-1}(x^3)}{(1+x^6)^{32}} dx}$$
$$= e^{-\int \frac{3x^2 \cdot x^3 \tan^{-1}(x^3)}{(1+x^6)^{3/2}} dx}$$



Let  $\tan^{-1}(x^3) = t$  then

$$\frac{3x^2 \cdot dx}{1 + x^6} = dt$$
$$= e^{-\int \frac{t \tan t}{\sqrt{1 + \ln^2 t} dt}}$$
$$= e^{-\int \frac{t \tan t}{\sec t} dt}$$

$$=e^{-J}$$
 sect  $u$ 

$$=e^{-\int t\sin tdt}$$

$$= e^{-[-t\cos t + \sin t]}$$

$$= e^{t \cos t t - \sin t}$$

I.F. 
$$=e^{\frac{\tan^{-1}x^5}{\sqrt{1+x^6}}\frac{x^3}{\sqrt{1+x^6}}}$$

Solution is

$$= y\left(e^{\frac{\tan^{-1}x^3 - x^3}{\sqrt{1 + x^6}}}\right) = \int 2x dx = x^2 + c$$

$$= y \left( e^{\frac{\tan^{-1} x^3 - x^3}{\sqrt{1 + x^6}}} \right) = \int 2x dx = x^2 + c$$

above eq. is passing through (0, 0) then c = 0

$$y = x^2 e^{\frac{x^3 - \tan^{-1} x^3}{\sqrt{1 + x^6}}}$$

Put x = 1 then

$$=y(1) = e^{\frac{1-\frac{\pi}{4}}{\sqrt{2}}} = e^{\frac{4-\pi}{4\sqrt{2}}}$$

$$\Rightarrow y(1) = \exp\left(\frac{4-\pi}{4\sqrt{2}}\right)$$

Q. Let a differentiable function f satisfy  $f(x)+\int_3^x \frac{f(t)}{t}dt=\sqrt{x+1}, x\geq 3$  Then 12 f (8) is equal to :

Option 1:

34

Option 2:

1



### Option 3:

17

### Option 4:

19

### Correct Answer:

17

### Solution:

$$f(x) + \int_{3}^{1} \frac{f(t)}{t} dt = \sqrt{x+1}, x \ge 3$$

Differentiate both side w.r.t. x

$$f^{1}(x) + \frac{f(x)}{x} = \frac{1}{\sqrt{x+1}}$$

Above eqn. is linear differential equation

I.f. 
$$= e^{\int \frac{1}{x} dx} = e^{\ln x} = x$$

Solution is

$$f(x) \cdot x = \int \frac{x}{2\sqrt{x+1}} dx + C$$

$$f(x) \cdot x = \frac{1}{2} \int \left( \frac{x+1}{\sqrt{x+1}} - \frac{1}{\sqrt{x+1}} \right) dx + C$$

$$f(x) \cdot x = \frac{1}{2} \int \left( \sqrt{x+1} - \frac{1}{\sqrt{x+1}} \right) dx + C$$

$$f(x) \cdot x = \frac{1}{2} \left[ \frac{2}{3} (x+1)^{3/2} - 2\sqrt{x+1} \right] + C$$

$$f(3) = 2$$

than

$$2.3 = \frac{1}{2} \left[ \frac{2}{3} \times 8 - 2 \times 2 \right] + C$$

$$6 = \frac{1}{2} \left[ \frac{16}{3} - 4 \right] + C$$

$$6 = \frac{2}{3} + C$$

$$C = \frac{16}{3}$$



$$f(x) \cdot x = \frac{1}{2} \left[ \frac{2}{3} (x+1)^{3/2} - 2\sqrt{x+1} \right] + \frac{16}{3}$$

Put x = 8

$$f(8) \cdot 8 = \frac{1}{2} \left[ \frac{2}{3} \times 27 - 2 \times 3 \right] + \frac{16}{3}$$

$$f(8) \cdot 8 = \frac{1}{2}[12] + \frac{16}{3}$$

$$f(8) \cdot 8 = 6 + \frac{16}{3} = \frac{34}{3}$$

$$12f(8) = 17$$

If 
$$y=y(x)$$
 is the solution curve of the differential equation 
$$\frac{dy}{dx}+y\tan x=x\sec x, 0\leq x\leq \frac{\pi}{3}, y(0)=1 \text{, then } y\left(\frac{\pi}{6}\right) \text{is equal to}$$

Option 1:

$$\frac{\pi}{12} - \frac{\sqrt{3}}{2} \log_e \left( \frac{2\sqrt{3}}{e} \right)$$

Option 2: 
$$\frac{\pi}{12} - \frac{\sqrt{3}}{2} \log_e \left( \frac{2}{e\sqrt{3}} \right)$$

Option 3: 
$$\frac{\pi}{12} + \frac{\sqrt{3}}{2} \log_e \left( \frac{2}{e\sqrt{3}} \right)$$

Option 4:

$$\frac{\pi}{12} + \frac{\sqrt{3}}{2} \log_e \left( \frac{2\sqrt{3}}{e} \right)$$

Correct Answer: 
$$\frac{\pi}{12} - \frac{\sqrt{3}}{2} \log_e \left(\frac{2}{e\sqrt{3}}\right)$$

**Solution:** 



### Given D.E. is linear D.E.

I.F. 
$$= e^{\int \tan x dx}$$

$$= e^{\ell \operatorname{nsec} x} = \operatorname{secx}$$

Solution is -

$$y \sec x = \int x \sec^2 x dx$$

$$= x \tan x - \int \tan x dx$$

$$\Rightarrow y \sec x = x \tan x - \ell \text{ n sect } + c$$

Put 
$$y(0) = 1$$

$$1 = 0 - 0 + c \Rightarrow c = 1$$

$$Y(x) = \frac{x \tan x}{\sec x} - \frac{\ell \operatorname{nsec} x}{\sec x} + \frac{1}{\sec x}$$

$$y\left(\frac{\pi}{6}\right) = \frac{\left(\frac{\pi}{6}\right)\left(\frac{1}{\sqrt{3}}\right)}{\left(\frac{2}{\sqrt{3}}\right)} - \frac{\ln\left(\frac{2}{\sqrt{3}}\right)}{\left(\frac{2}{\sqrt{3}}\right)} + \frac{\sqrt{3}}{2}$$

$$=\frac{\pi}{12}-\frac{\sqrt{3}}{2}\ell n\left(\frac{2}{\sqrt{3}}\right)+\frac{\sqrt{3}}{2}\ell ne$$

$$=\frac{\pi}{12}-\frac{\sqrt{3}}{2}\ell n\left(\frac{2}{e\sqrt{3}}\right)$$

# Let $\alpha x=\exp\left(x^{\beta}y^{\gamma}\right)$ be the solution of the differential equation $2x^2ydy-\left(1-xy^2\right)dx=0, x>0,$

$$y(2) = \sqrt{\log_{\mathrm{e}} 2}$$
 .Then  $\, \alpha + \beta + \gamma \, \mathrm{equals} .$ 

## Option 1:

1

## Option 2:

\_

### Option 3:

3

### Option 4:

C

### Correct Answer:



### **Solution:**

Solution:  

$$2x^{2}ydy - (1 - xy^{2}) dx = 0$$

$$\Rightarrow 2x^{2}y\frac{dy}{dx} - 1 + xy^{2} = 0$$

$$\Rightarrow 2y\frac{dy}{dx} - \frac{1}{x^{2}} + \frac{y^{2}}{x} = 0$$

$$\Rightarrow 2y\frac{dy}{dx} + \frac{y^{2}}{x} = \frac{1}{x^{2}} \text{ (L.D.E)}$$

$$y^{2} = t \Rightarrow 2y\frac{dy}{dx} = \frac{dt}{dx}$$

$$\frac{dt}{dx} + \frac{t}{x} = \frac{1}{x^{2}}$$

$$f = e^{\int \frac{1}{x} - dx} = x$$

$$\Rightarrow y^{2} \cdot x = \ln x + c$$

$$\Rightarrow y^2 \cdot x = \ln x + c$$

Also, 
$$y(2) = \sqrt{\log_e 2}$$

$$\log_e^2 2 = \log_e 2 + c \Rightarrow c = \log_e 2$$

$$\Rightarrow y^2 x = \ln x + \ln 2$$

$$\Rightarrow y^2x = \ln 2x$$

$$2x = \exp\left(x^1 y^2\right)$$

Compare it with given solution we get,

$$\alpha = 2, \beta = 1, \gamma = 2$$
  

$$\Rightarrow \alpha + \beta - \gamma = 2 + 1 - 2 = 1$$

---

## Q.75

If the solution curve f(x,y)=0 of the differential equation $(1 + \log_e x) \frac{dx}{dy} - x \log_e x = e^y, x > 0$ , passes through the points (1, 0) and $(\alpha, 2)$ , then $\alpha^{\alpha}$ is equal to :

- (a) $e^{\sqrt{2}e^2}$
- (c) $$e^{2e^{\sqrt{2}}}$$

**Correct Answer:** $$e^{2e^2}$$

**Solution:**

curve f(x,y)=0 of the differential equation $(1 + \log_e x) \frac{dx}{dy} - x \log_e x = e^y, x > 0$ , passes through the points (1, 0) and $(\alpha, 2)$ , then $\alpha^{\alpha}$ is equal to :

Option 1:  $e^{\sqrt{2}e^2}$ 

Option 2:



### Option 3:

$$e^{2e^{\sqrt{2}}}$$

### Option 4:

### Correct Answer:

$$e^{2e^2}$$

### **Solution:**

$$(1 + \ln x)\frac{\mathrm{d}x}{\mathrm{d}y} - x\ell \ln x = e^y$$

Let 
$$x \ell nx = t$$

Let 
$$x \ell nx = t$$
  
 $(1 + \ln x) \frac{dx}{dy} = \frac{dt}{dy}$ 

$$\frac{dt}{dy} - t = e^y \quad P = -1, Q = e^y$$

$$I \cdot F = e^{\int -dy} = e^{-y}$$

### Solution -

$$\begin{aligned} (t) \left( e^{-y} \right) &= \int \left( e^{-y} \right) \left( e^{y} \right) dy \\ t \left( e^{-y} \right) &= y + c \\ (x\ell \ln) e^{-y} &= y + c \quad \Rightarrow \quad \text{pass } (1,0) \Rightarrow c = 0 \end{aligned}$$

pass 
$$(\alpha, 2)$$

### Correct Answer is Option 4

---

## Q.76

Let y = y(x) be the solution of the differential equation

$$\frac{dy}{dx}+\frac{5}{x\left(x^5+1\right)}y=\frac{\left(x^5+1\right)^2}{x^7}, x>0. \text{ If } y(1)=2 \text{, then } y(2) \text{ is equal to}$$

# **

- (a) 693
- (b) $$\frac{637}{128}$$
- (c) 697
- (d) 679 128
- (b) $$e^{3p^{-1}} = e(3 + 2\sqrt{2})$$
- (c) $$e^{p-1} = e^{-2}(3 + 2\sqrt{2})$$
- (d) $$e^{p^{-1}} = e^{-2}(5 + \sqrt{2})$$
- (a) no point # *
- (b) * infinite number of points # *
- (c) * one point # *
- (d) * two points

**Correct Answer:** 693 128

**Solution:**

of the differential equation

$$\frac{dy}{dx}+\frac{5}{x\left(x^5+1\right)}y=\frac{\left(x^5+1\right)^2}{x^7}, x>0. \text{ If } y(1)=2 \text{, then } y(2) \text{ is equal to}$$

# **Option 1:** 693

# **Option 2:** 637

$$\frac{637}{128}$$

# **Option 3:** 697



# **Option 4:** 679

128

# Correct Answer: 693

128

### **Solution:**

I.F == 
$$e^{\int \frac{5dx}{x(x^5+1)}} = e^{e^{\int \frac{5x^{-6}-5dx}{(x^{-5}+1)}}}$$

Put, 
$$1 + x^{-5} = t \Rightarrow -5x^{-6}dx = dt$$

$$\begin{split} &\Rightarrow e^{\int \frac{-dt}{1}} = \frac{1}{t} = \frac{x^5}{1+x^5} \\ &y \cdot \frac{x^5}{1+x^5} = \int \frac{x^5}{(1+x^5)} \times \frac{(1+x^5)^2}{x^7} dx \\ &= \int x^3 dx + \int x^{-2} dx \\ &y \cdot \frac{x^5}{1+x^5} = \frac{x^4}{4} - \frac{1}{x} + c \end{split}$$

Given than : 
$$x = 1 \Rightarrow y = 2$$

Given than : 
$$x = 1 \Rightarrow y = 2$$
  
 $2 \cdot \frac{1}{2} = \frac{1}{4} - 1 + c$   
 $c = \frac{7}{4}$ 

$$y \cdot \frac{x^5}{1+x^5} = \frac{x^4}{4} - \frac{1}{x} + \frac{7}{4}$$

Now put, 
$$x = 2$$

$$y \cdot \left(\frac{32}{33}\right) = \frac{21}{4}$$
$$y = \frac{693}{128}$$

Q. Let 
$$y=y(x),y>0$$
, be a solution curve of the differential equation  $(1+x^2)\,dy=y(x-y)dx.$  If  $y(0)=1$  and  $y(2\sqrt{2})=\beta$ , then



$$e^{3\theta^{-1}} = e(5 + \sqrt{2})$$

### Option 2:

$$e^{3p^{-1}} = e(3 + 2\sqrt{2})$$

Option 3: 
$$e^{p-1} = e^{-2}(3 + 2\sqrt{2})$$

Option 4: 
$$e^{p^{-1}} = e^{-2}(5 + \sqrt{2})$$

Correct Answer: 
$$e^{3p^{-1}} = e(3 + 2\sqrt{2})$$

### Solution:

$$(1+x^2) dy = y(x-y)dx$$

$$Y(0) = 1.y(2\sqrt{2}) = \beta$$

$$\frac{dy}{dx} = \frac{yx - y^2}{1 + x^2}$$

$$\frac{dy}{dx} + y\left(\frac{-x}{1+x^2}\right) = \left(\frac{-1}{1+x^2}\right)y^2$$

$$\frac{1}{v^2}\frac{\mathrm{d}y}{\mathrm{d}x} + \frac{1}{v}\left(\frac{-x}{1+x^2}\right) = \frac{-1}{1+x^2}$$

Put 
$$\frac{1}{y} = t$$
 then  $\frac{-1}{y^2} \frac{dy}{dx} = \frac{dt}{dx}$ 

$$\frac{dt}{dy} + t \frac{x}{1 + y^2} = \frac{1}{1 + y^2}$$

If 
$$= e^{\int \frac{x}{1+x^2} dx} = e^{\frac{1}{2} \ln(1+x^2)} \sqrt{1+x^2}$$

$$t\sqrt{1+x^2} = \int \frac{1}{\sqrt{1+x^2}} dx$$

$$\frac{\sqrt{1+x^2}}{y} = \ln\left(x + \sqrt{x^2 + 1}\right) + c$$

$$y(0) = 1 \Rightarrow c = 1$$

$$\Rightarrow \sqrt{1+x^2} = y \ln \left(e\left(x+\sqrt{x^2+1}\right)\right)$$

$$\beta = \frac{3}{\ln(e(3+2\sqrt{2}))} \Rightarrow \frac{3}{\beta} = \ln(e(3+2\sqrt{2}))$$

$$e^{\frac{3}{1}} = e(3 + 2\sqrt{2})$$



Let 
$$y=y_1(x)$$
 and  $y=y_2(x)$  be the solution curves of the differential equation  $\frac{dy}{dx}=y+7$  with initial conditions  $y_1(0)=0$  and  $y_2(0)=1$  respectively. Then the curves  $y=y_1(x)$  and  $y=y_2(x)$  intersect at

### Option 1: no point

# *Option 2:* infinite number of points

# *Option 3:* one point

# *Option 4:* two points

# Correct Answer: no point

### **Solution:**

$$\frac{dy}{dx} = y + 7 \Rightarrow \frac{dy}{dx} - y = 7$$

I.F. 
$$= e^{-x}$$

$$ye^{-x} = \int 7e^{-x} dx$$

$$\Rightarrow ye^{-x} = -7e^{-x} + c$$

$$\Rightarrow y = -7 + ce^x$$

$$-7 + 7e^x = -7 + 8e^x \Rightarrow e^x = 0.$$

No solution

---

## Q.77

Let x=x(y) be the solution of the differential equation \$  $2(y+2)\log_c(y+2)dx+(x+4-2\log_c(y+2))\,dy=0,y>-1$  with  $\times\left(\mathrm{e}^4-2\right)=1$  . Then  $\times\left(\mathrm{e}^9-2\right)$  is equal to

- (a) 4
- (b) 32
- (c) 10 9
- (a) $$2xe^{\tan^{-1}y} = e^{2\tan^{-1}y} + k$$
- (b) $$xe^{\tan^{-1}y} = \tan^{-1}y + k$$
- (c) $$xe^{2\tan^{-1}y} = e^{\tan^{-1}y} + k$$
- (d) $$(x-2) = ke^{-\tan^{-1}y}$$

**Correct Answer:** 32 9 $$2(y+2)\ln(y+2)dx + (x+4-2\ln(y+2))dy = 0$$ $$2\ln(y+2) + (x+4-2\ln(y+2))\frac{1}{y+2} \cdot \frac{dy}{dx} = 0$$ let, $$ln(y+2) = t$$ $$\frac{1}{y+2} \cdot \frac{dy}{dx} = \frac{dt}{dx}$$ $$2t +

**Solution:**

of the differential equation \$  $2(y+2)\log_c(y+2)dx+(x+4-2\log_c(y+2))\,dy=0,y>-1$  with  $\times\left(\mathrm{e}^4-2\right)=1$  . Then  $\times\left(\mathrm{e}^9-2\right)$  is equal to

## Option 1: 4

## **Option 2:** 32

# **Option 3:** 10

9

### Option 4:

# Correct Answer: 32

9

$$2(y+2)\ln(y+2)dx + (x+4-2\ln(y+2))dy = 0$$

$$2\ln(y+2) + (x+4-2\ln(y+2))\frac{1}{y+2} \cdot \frac{dy}{dx} = 0$$

let, 
$$ln(y+2) = t$$

$$\frac{1}{y+2} \cdot \frac{dy}{dx} = \frac{dt}{dx}$$

$$2t + (x+4-2t) \cdot \frac{dt}{dx} = 0$$

$$(x+4-2t)\frac{dt}{dx} = -2t$$

$$\frac{dx}{dt} = \frac{2t - 4 - x}{2t}$$

$$\frac{dx}{dt} = \frac{2t - 4 - x}{2t}$$
$$\frac{dx}{dt} + \frac{x}{2t} = \frac{2t - 4}{2t}$$

$$x \cdot t^{1/2} = \int \frac{2t - 4}{2t} \cdot t^{1/2} \cdot dt$$

$$x \cdot t^{1/2} = \int \left( t^{1/2} - \frac{2}{t^{1/2}} \right) \cdot dt$$



$$= \frac{t^{\frac{3}{2}}}{\frac{3}{2}} - 2 \cdot \frac{t^{\frac{1}{2}}}{\frac{1}{2}} + C$$

$$xt^{\frac{1}{2}} = \frac{2t^{\frac{3}{2}}}{3} - 4t^{\frac{1}{2}} + C$$

$$x = \frac{2}{3} \cdot t - 4 + C \cdot t^{\frac{-1}{2}}$$

$$x = \frac{2}{3} \ln(y + 2) - 4 + C \cdot (\ln(y + 2))^{\frac{-1}{2}}$$

$$Put \ y = e^4 - 2, x = 1$$

$$I = \frac{2}{3} \times 4 - 4 + C \times \frac{1}{2}$$

$$\frac{C}{2} = 5 - \frac{8}{3} = \frac{7}{3}$$

$$\Rightarrow C = \frac{14}{3}$$

$$x = \frac{2}{3} \times 9 - 4 + \frac{14}{3} \times \frac{1}{3}$$

$$= 2 + \frac{14}{9}$$

$$= \frac{32}{9}$$

Q. The solution of the differential equation 
$$(1+y^2)+(x-e^{\tan^{-1}y})\frac{dy}{dx}=0$$
 is

Option 1:

$$2xe^{\tan^{-1}y} = e^{2\tan^{-1}y} + k$$

Option 2: 
$$xe^{\tan^{-1}y} = \tan^{-1}y + k$$

Option 3: 
$$xe^{2\tan^{-1}y} = e^{\tan^{-1}y} + k$$

Option 4: 
$$(x-2) = ke^{-\tan^{-1}y}$$

Correct Answer:

$$2xe^{\tan^{-1}y} = e^{2\tan^{-1}y} + k$$

### **Solution:**

As we learnt in

Bernoulli's Equation -



$$\frac{1}{y^{n-1}} = v$$

$$\frac{1}{y^n}\frac{dy}{dx} = \frac{1}{(1-n)}\frac{dv}{dx}$$

- wherein

$$\frac{1}{u^n}\frac{dy}{dx} + \frac{p}{u^{n-1}} = Q$$

$$(1+y^2) + (x - e^{+tan^{-1}y})\frac{dy}{dx} = 0$$

$$=> divided\ by(1+y^2)$$

$$1 + \left(\frac{1}{1+y^2}\frac{dy}{dx}\right)(x - e^{+tan^{-1}y}) = 0$$

Now put  $tan^{-1}y=t$ 

$$\frac{1}{1+u^2}\frac{dy}{dx} = \frac{dt}{dx}$$

$$=>1+\frac{dt}{dx}(x-e^t)=0$$

$$\Rightarrow (x - e^t) = -\frac{dx}{dt}$$

$$=>e^t-x=\frac{dx}{dt}$$

$$=> \frac{dx}{dt} + x = e^t$$

$$P=1,Q=e^t$$

$$\int 1.dt = t$$

$$\therefore I.F. = e^t$$

$$x.e^t = \int e^t \times e^t dt = \frac{1}{2}e^{2t} + k$$

$$x.e^{tan^{-1}y} = \frac{1}{2}.e^{+2tan^{-1}y} + k$$

$$=> 2xe^{tan^{-1}y} = e^{2tan^{-1}y} + k$$

---

## Q.78

The solution of the differential equation  $ydx+(x+x^2y)dy=0$  is

- (a) $$\frac{1}{xy} + \log y = C$$ $$\begin{aligned} & \textit{
- (b) } \\ & -\frac{1}{xy} + \log y = C \end{aligned}$$ $$\begin{array}{l} \textit{
- (c) } \\ -\frac{1}{xy} = C \end{array}$$
- (d) $$\log y = Cx$$ $$\begin{aligned} & \textit{
- (a) Growth and decay problems
- (b) Temperature problems
- (c) Geometrical problems of tangent & normals
- (d) None of these

**Correct Answer:** } \\ & -\frac{1}{xy} + \log y = C \end{aligned}$$

**Solution:**

of the differential equation  $ydx+(x+x^2y)dy=0$  is

Option 1: 
$$\frac{1}{xy} + \log y = C$$

$$\begin{aligned} & \textit{Option 2:} \\ & -\frac{1}{xy} + \log y = C \end{aligned}$$

$$\begin{array}{l} \textit{Option 3:} \\ -\frac{1}{xy} = C \end{array}$$

### Option 4:

$$\log y = Cx$$

$$\begin{aligned} & \textit{Correct Answer:} \\ & -\frac{1}{xy} + \log y = C \end{aligned}$$

### **Solution:**

$$ydx + (x + x^2y)dy = 0$$

$$y\frac{dx}{dy} + x + x^2y = 0$$

$$\frac{dx}{dy} + \frac{x}{y} + x^2 = 0$$

## Divide by $x^2$

$$\therefore \frac{1}{x^2} \frac{dx}{dy} + \frac{1}{y.x} + 1 = 0$$

$$\operatorname{Put} \frac{1}{x} = t, \ -\frac{1}{x^2} \frac{dx}{dy} = \frac{dt}{dy}$$

$$-\frac{dt}{dy} + \frac{t}{y} + 1 = 0$$

$$\frac{dt}{dy} - \frac{t}{y} = 1$$

$$P = -\frac{1}{y}, Q = 1$$



Now to find I.F.

$$-\int \frac{1}{y}dy = -\log y = \log \frac{1}{y}$$

$$\Rightarrow I.F. = e^{\log \frac{1}{y}} = \frac{1}{y}$$

$$t.\frac{1}{y} = \int \frac{1}{y} dy = \log y + c$$

$$c + \frac{1}{xy} = log(y)$$

$$\therefore c = -\frac{1}{xy} + \log(y)$$

**Q.** Which of the following are not an application of diffrential equation? **120** 

### Option 1:

Growth and decay problems

### Option 2:

Temperature problems

### Option 3:

Geometrical problems of tangent & normals

## Option 4:

None of these

### Correct Answer:

None of these

### **Solution:**

As we have learned

Geometrical Applications -

 $P\left( x,y\right)$  be any point on

 $y=f\left( x\right)$ . Let tangent and normal at  $P\left( x,y\right)$  meets

X - axis, Y - axis at T and N.

- wherein



![](_page_149_Figure_0.jpeg)

Diffrential equation can be used in (A),(B),(C) all depending on question , so (A),(B),(C) may be application of diffrential equation

Orthogonal trajectory for  $x^2+y^2\equiv a^2\!(a$  is parameter) will be

---

## Q.79

The equation of curves such that, subtangent at any point of it is same as abscissa is

- (a) $$y = cx^2$$
- (b) $$y^2 = cx$$
- (c) $$y = cx$$
- (d) $$y = x + c$$

**Correct Answer:** $$y = cx$$

**Solution:**

As we have learnt,

Subtangent -

$$Length = y_o \cot \alpha = y \frac{dx}{dy}$$

- wherein



![](_page_152_Figure_0.jpeg)

According to given condition -

$$y\frac{\mathrm{d}x}{\mathrm{d}y} = x \Rightarrow \frac{dy}{y} - \frac{dx}{x} = 0$$

On integrating, we get -

$$\ln y - \ln x = c \Rightarrow \ln \left(\frac{y}{x}\right) = c \Rightarrow \frac{y}{x} = e^c \Rightarrow y = cx$$

---

## Q.80

The equation of curves for which subtangent at any point of it is same as sum of co-ordinates of that point is

- (a) $$x = y \ln y + cy$$
- (b) $$y = x^2 \ln y + cy$$
- (c) $$y = x \ln y + cy$$
- (d) $$x^2 = y \ln y + cy$$
- (a) $$y' = -x$$
- (b) $$y + x = 2$$
- (c) $$y = x$$
- (d) $$y + x = 3$$

**Correct Answer:** $$x = y \ln y + cy$$

**Solution:**

As we have learnt,

Subtangent -

$$\text{Length} = y_o \cot \alpha = y \frac{dx}{dy}$$

- wherein

![](_page_153_Figure_7.jpeg)

According to the given condition

$$y\frac{\mathrm{d}x}{\mathrm{d}y} = x + y \Rightarrow ydx = xdy + ydy$$

Dividing by  $y^2$ , on both sides we get -

$$\Rightarrow \frac{ydx - xdy}{y^2} = \frac{dy}{y} \Rightarrow d\left(\frac{x}{y}\right) = \frac{dy}{y}$$

On integrating, we get

$$\frac{x}{y} = \ln y + c \Rightarrow x = y \ln y + cy$$

**Q.** Equation of curve passing through (2,2) such that subtangent and subnormal at any point of it are equal is

## Option 1:

$$y' = -x$$

## Option 2:

$$y + x = 2$$



### Option 3:

$$y = x$$

### Option 4:

$$y + x = 3$$

### Correct Answer:

$$y = x$$

### **Solution:**

As we have learnt,

### Subnormal -

Length = 
$$y \tan \alpha = y \frac{dy}{dx}$$

### - wherein

![](_page_154_Picture_11.jpeg)

Subnormal= 
$$y \frac{\mathrm{d}y}{\mathrm{d}x}$$
 and subtangent =  $y \frac{\mathrm{d}x}{\mathrm{d}y}$ 

### According to question -

$$y\frac{\mathrm{d}x}{\mathrm{d}y} = y\frac{\mathrm{d}y}{\mathrm{d}x} \Rightarrow \left(\frac{\mathrm{d}y}{\mathrm{d}x}\right)^2 = 1$$

$$\Rightarrow \frac{\mathrm{d}y}{\mathrm{d}x} = 1 \text{ or } -1$$
$$\Rightarrow y = x + c \text{ or } y = -x + c$$

$$\Rightarrow y = x + c \text{ or } y = -x + c$$

$$\Rightarrow x - y = c \text{ or } x + y = c$$

But the curve passes through (2,2) so they must satisfy hence, curves are either y = x or x + y = 4

---

## Q.81

Equation of curve such that subnormal at nay point of it is twice the abcsissa of that point will

- (a) $$y^2 - 2x = c$$
- (b) $$y^2 + 2x = c$$
- (c) $$y^2 + 2x^2 = c$$
- (d) $$y^2 - 2x^2 = c$$

**Correct Answer:** $$y^2 - 2x^2 = c$$

**Solution:**

As we have learnt,

Subnormal -

$$Length = y \tan \alpha = y \frac{dy}{dx}$$

### - wherein

![](_page_155_Picture_17.jpeg)

According to equation -

$$y\frac{\mathrm{d}y}{\mathrm{d}x} = 2x \Rightarrow ydy - 2xdx = 0$$

On Integrating, we get -

$$\frac{y^2}{2} - x^2 = c \Rightarrow y^2 - 2x^2 = 2c \text{ or } y^2 - 2x^2 = c$$

---

## Q.82

Equation of curve such that length of tangent drawn at its any point is  $\sqrt{2}$  times ordinate of thet point, will be

- (a) $$y = 2x + c$$
- (b) $$y = x + c$$
- (c) $$y = 3x + c$$
- (d) $$y = 4x + c$$
- (a) $$y = 3x + c$$
- (b) $$y = 2x + c$$
- (c) $$y = 4x + c$$
- (d) $$y = x + c$$

**Correct Answer:** $$y = x + c$$

**Solution:**

AS we have learnt,

### Length of Tangent -

Length = 
$$y\sqrt{1+\left(\frac{dx}{dy}\right)^2}$$

### - wherein

![](_page_156_Picture_17.jpeg)

$$\left| y\sqrt{1 + \left(\frac{dx}{dy}\right)^2} \right| = \sqrt{2}y$$



On squaring, we get

$$y^{2} \left( 1 + \left( \frac{dx}{dy} \right)^{2} \right) = 2y^{2} \Rightarrow \frac{dx}{dy} = 1, -1$$
  
\Rightarrow y = x + c or y = -x + c

Q. Equation of curves such that tangent and normal drawn at any point of which are of equal length, is

Option 1:

$$y = 3x + c$$

Option 2:

$$y = 2x + c$$

Option 3:

$$y = 4x + c$$

Option 4:

$$y = x + c$$

Correct Answer:

$$y = x + c$$

### **Solution:**

As we have learnt,

Length of Normal -

$$y\sqrt{1+\left(\frac{dy}{dx}\right)^2}$$

- wherein



![](_page_158_Figure_0.jpeg)

$$|y\sqrt{1+\left(\frac{dx}{dy}\right)^2}|=|y\sqrt{1+\left(\frac{dy}{dx}\right)^2}|$$

Squaring both sides we have

$$\left(\frac{dx}{dy}\right)^2 = \left(\frac{dy}{dx}\right)^2$$

$$\Rightarrow \frac{dx}{dy} = \pm \frac{dy}{dx}$$

$$\Rightarrow \frac{dy}{dx} = 1 \text{ or } -1$$

 $\therefore$  Curves are either  $y=x+c\ or\ y=$

---

## Q.83

Tangent to any point P of curve meets x-axis in T, Such that OP = PT (O is origin), then curve is

- (a) $$xy = c$$
- (b) $$xy^2 = c$$
- (c) $$x^2y = c$$
- (d) $$x + y = c$$
- (a) $$y' = cx$$
- (b) $$y = cx^2$$
- (c) $$y = cx^3$$
- (d) $$xy = c$$
- (a) $$y \cdot e^{\frac{x}{y}} = e$$
- (b) $$x \cdot e^{\frac{x}{y}} = e$$
- (c) $$x \cdot e^{\frac{y}{x}} = e$$
- (d) $$y \cdot e^{\frac{y}{x}} = e$$

**Correct Answer:** $$xy = c$$

**Solution:**

Equation of tangent at a point (x y) -

$$Y - y = \frac{dy}{dx}(X - x)$$

The equation of tangent will be

$$Y-y=\frac{dy}{dx}\left( X-x\right)$$
 at P (x, y)

For T, Y = 0

$$\Rightarrow -y = \frac{dy}{dx}(X - x) \Rightarrow X = x - y\frac{dx}{dy}$$

$$\therefore T(x - y\frac{dx}{dy}, 0)$$

$$:OP = PT \Rightarrow OP^2 = PT^2 \Rightarrow x^2 + y^2 = y^2 \left(\frac{dx}{dy}\right)^2 + y^2$$

$$\Rightarrow \frac{dx}{dy} = \frac{x}{y} \text{ or } \frac{dx}{dy} = -\frac{x}{y}$$

On Integrating, we get

either 
$$y = cx \text{ or } xy = c$$

**Q.** Curve for which x -intercept of tangent at any point of it is twice its abcsissa, will be **130** 

Option 1:

$$y' = cx$$

Option 2:

$$y = cx^2$$

Option 3:

$$y = cx^3$$

Option 4:

$$xy = c$$

Correct Answer:

$$xy = c$$

### **Solution:**

As we have laernt,



Length of x - intercept cut by tangent at P(x,y) -

$$x - y \frac{dx}{dy}$$

X-intercept of tangent =  $x - y \frac{dx}{dy}$ 

According to question -

$$x - y \frac{dx}{dy} = 2x$$

$$\Rightarrow -y \frac{dy}{dx} = x$$

$$\Rightarrow \frac{dx}{x} + \frac{dy}{y} = 0$$

$$\Rightarrow xdy + ydx = 0$$

$$\Rightarrow d(xy) = 0$$

$$\Rightarrow xy = c$$

![](_page_160_Picture_5.jpeg)

Option 1: 
$$y \cdot e^{\frac{x}{y}} = e$$

Option 2:

$$x \cdot e^{\frac{x}{y}} = e$$

Option 3:

$$x \cdot e^{\frac{y}{x}} = e$$

Option 4: 
$$y \cdot e^{\frac{y}{x}} = e$$

Correct Answer:

$$y \cdot e^{\frac{x}{y}} = e$$

### Solution:

As we have learnt,

Length of x - intercept cut by tangent at P(x,y) -



$$x - y \frac{dx}{dy}$$

According to question -

$$x - y \frac{dx}{dy} = y \Rightarrow xdy - ydx = ydy$$

$$\frac{xdy - ydx}{y^2} = \frac{dy}{y}$$

$$-d\left(\frac{x}{y}\right) = \frac{dy}{y} \Rightarrow -\frac{x}{y} = \ln y + c$$

$$\Rightarrow \ln y = -\frac{x}{y} - c \Rightarrow y = e^{-\frac{x}{y} - c}$$

$$\Rightarrow y = e^{-\frac{x}{y}} \cdot e^{-c} \Rightarrow y = ce^{-\frac{x}{y}}$$

$$\Rightarrow y \cdot e^{\frac{x}{y}} = c$$

But Since its passes through (1,1), So c=e

$$\Rightarrow y \cdot e^{\frac{x}{y}} = e$$

---

## Q.84

A curve is such that, intercept cut off by any tangent on y-axis is twice the ordinate of point of tangently, then the curve will be

- (a) $$xy = x + c$$
- (b) $$xy = c$$
- (c) $$x^2y = c$$
- (d) $$xy^2 = c$$

**Correct Answer:** $$xy = c$$

**Solution:**

As we have learnt,

Length of y intercept cut by tangent at P(x,y) -

$$y - x \frac{dy}{dx}$$



According to the question -

$$y - x \frac{dy}{dx} = 2y$$

$$\Rightarrow -x \frac{dy}{dx} = y \Rightarrow xdy + ydx = 0$$

$$\Rightarrow d(xy) = 0$$

$$\Rightarrow xy = c$$

---

## Q.85

A curve is such that, distance of any tangent to it measured from origin is equal to distance of point of contact from y-axis. If curve also pans through (1,2) then equation will be

- (a) $$x^2 + y = 5x$$
- (b) $$x^2 - y^2 = 5x$$
- (c) $$x^2 + y^2 = 5$$
- (d) $$x^2 + y^2 = 5x$$

**Correct Answer:** $$x^2 + y^2 = 5x$$

**Solution:**

As we have learnt,

Equation of tangent at a point (x y) -

$$Y - y = \frac{dy}{dx}(X - x)$$

Equation of tangent will be

$$(Y - y) = \frac{dy}{dx}(X - x)$$

$$\Rightarrow \left(\frac{dy}{dx}\right)X - Y + (y - x\frac{dy}{dx}) = 0$$

According to question -



$$\left| \frac{y - x \frac{dy}{dx}}{\sqrt{\left(\frac{dy}{dx}\right)^2 + 1}} \right| = |x|$$

Squaring both sides, we get

$$y^{2} + x^{2} \left(\frac{dy}{dx}\right)^{2} - 2xy \frac{dy}{dx} = x^{2} \left(\frac{dy}{dx}\right) + x^{2}$$

$$\Rightarrow \frac{dy}{dx} = \frac{y^{2} - x^{2}}{2xy} \Rightarrow 2xydy = y^{2}dx - x^{2}dx$$

$$\Rightarrow y^{2}dx - x(2y)dy = x^{2}dx \Rightarrow \frac{y^{2}dx - x(2y)dy}{x^{2}} = dx$$

$$d\left(\frac{y^{2}}{x}\right) = -dx \Rightarrow \frac{y^{2}}{x} + x = c \Rightarrow x^{2} + y^{2} = cx$$

$$\therefore$$
  $(1,2)$  will satisfy, so,  $c=5$  so  $x^2+y^2=5x$

---

## Q.86

Equation of curve for which normal at any of its point passes through (1,1) is

- (a) $$x^2 + y^2 = c$$
- (b) $$x^2 + (y-1)^2 = C$$ $$(x-1)^2 + (y-1)^2 = c$$
- (d) $$(x-1)^2 + (y+1)^2 = C$$
- (a) Homogeneous
- (b) Non homogeneous
- (c) Bernoulli's form reducible to linear diffrentiable equation form , after substitution
- (d) None of these
- (a) } \\ y^2-2x^2+cx^3=0 \end{array}$$
- (b) $$y^2 + 2x^3 + cx^2 = 0$$
- (c) $$y^2 + 2x^2 + cx^3 = 0$$
- (d) $$y^2 - 2x^3 + cx^2 = 0$$
- (a) $$x=y^2-2\pi^2$$
- (b) $$x = y^2 + 2\pi^2$$
- (c) $$x=2y^2-\pi^2$$
- (d) $$x = 2y^2 + \pi$$
- (a) $e \log_e(2)$
- (b) $-e \log_e(2)$
- (c) $e^2 \log_e(2)$
- (d) $-e^2 \log_e(2)$
- (a) 4
- (b) 12
- (c) Q
- (d) 16
- (a) $$y^{2} + 1 = y \left\{ \log_{e} \left( \frac{1 - e^{-x}}{2} \right) + 2 \right\}$$
- (b) $$y^2 + 1 = y \left\{ \log_e \left( \frac{1 - e^x}{2} \right) + 2 \right\}$$
- (c) $$y^2 = 1 + y \left\{ \log_e \left( \frac{1 - e^x}{2} \right) + 2 \right\}$$
- (d) $$y^{2} = 1 + y \left\{ \log_{e} \left( \frac{1 - e^{-x}}{2} \right) + 2 \right\}$$
- (a) 2
- (c) 2
- (d) 16
- (a) $$\frac{3+\sqrt{2}}{3-\sqrt{2}}$$
- (b) $$\frac{3}{\sqrt{2}} \left( \frac{3 + \sqrt{2}}{3 - \sqrt{2}} \right)$$
- (c) $$\frac{1}{\sqrt{2}} \left( \frac{\sqrt{2} + 1}{\sqrt{2} - 1} \right)$$
- (d) $$\frac{\sqrt{2}+1}{\sqrt{2}-1}$$
- (b) 4
- (c) 1
- (d) $4 \log_e 2$

**Correct Answer:** $$(x-1)^2 + (y-1)^2 = c$$

**Solution:**

Equation of normal at (x,y) lying on the curve will be

$$Y-y=-\frac{dx}{dy}(X-x)$$

it passes through (1,1), so

$$1 - y = -\frac{dx}{dy}(1 - x)$$



$$\Rightarrow (1-y)dy + (1-x)dx = 0$$

$$\Rightarrow (y-1)dy + (x-1)dx = 0$$

on integrating we get,

$$\frac{(y-1)^2}{2} + \frac{(x-1)^2}{2} = C \text{ or } (x-1)^2 + (y-1)^2 = 2C$$

Which can also be written as  $(x-1)^2 + (y-1)^2 = C$ 

A non linear curve has property that the perpendicular distance of the origin from normal at any point of the curve is equal to the distance of point from x - axis . Then the diffrential equation of the curve is

### Option 1:

Homogeneous

### Option 2:

Non homogeneous

### Option 3:

Bernoulli's form reducible to linear diffrentiable equation form , after substitution

### Option 4:

None of these

### Correct Answer:

Homogeneous

### **Solution:**

As we have learned

Evation of normal at a point (x,y) -

$$(y-x) = \frac{-1}{\left(\frac{dy}{dx}\right)}(X-x)$$

- wherein

 $\frac{dy}{dx}$  is slop of tangent at (x,y) on the curve.

Equation of normal is

$$(Y - y) = -\frac{dx}{dy}(X - x)$$



$$\Rightarrow \frac{dx}{dy}X + Y - (x\frac{dx}{dy} + y) = 0$$

According to question -

$$\left| \frac{-\left(x\frac{dx}{dy} + y\right)}{\sqrt{\left(\frac{dx}{dy}\right)^2 + 1}} \right| = y$$

SQuaring both sides we get -

$$x^{2}(\frac{dx}{dy})^{2}+y^{2}+2xy\frac{dx}{dy}=y^{2}(\frac{dx}{dy})^{2}+y^{2}$$

$$\frac{dx}{dy} \{ x^2 (\frac{dx}{dy}) + 2xy - y^2 (\frac{dx}{dy}) \} = 0$$

$$either\frac{dx}{dy} = 0 \ or \ \frac{dx}{dy} = \frac{2xy}{y^2 - x^2}$$

$$either\frac{dx}{dy} = 0 \ or \ \frac{dy}{dx} = \frac{y^2 - x^2}{2xy}$$

2nd equation will give non linear curve and is homogeneous and 1st will give lines x = C

**Q.** The general solution of the differential equation **136** 

$$(y^2 - x^3)dx - xydy = 0 \ (x \neq 0)$$
 is:

( where c is a constant of integration)

$$\begin{array}{l} \textit{Option 1:} \\ y^2-2x^2+cx^3=0 \end{array}$$

Option 2: 
$$y^2 + 2x^3 + cx^2 = 0$$

Option 3: 
$$y^2 + 2x^2 + cx^3 = 0$$

Option 4: 
$$y^2 - 2x^3 + cx^2 = 0$$



Correct Answer: 
$$y^2 + 2x^3 + cx^2 = 0$$

### **Solution:**

General form of Variable Separation -

$$d\left(\frac{x}{y}\right) = \frac{ydx - xdy}{y^2}$$

general solution of the differential equation

$$(y^2 - x^3)dx - xydy = 0 \ (x \neq 0)$$

$$=> y(ydy - xdy) = x^3dx$$

$$=> \frac{y}{x}(\frac{ydx - xdy}{x^2}) = dx$$

$$=>-\frac{y}{x}d(\frac{y}{x})=dx$$

$$=>-\frac{1}{2}(\frac{y}{x})^2=x+k$$

$$=> -y^2 = 2x^3 + 2x^2k$$

$$=> y^2 + 2x^3 + Cx^2 = 0$$

### If x = x(y) is the solution of the differential equation, $ydx-\left(x+2y^2\right)dy=0$ , with 137 $\mathrm{x}(-\pi)=\pi^2$ , then x is equal to:

Option 1: 
$$x=y^2-2\pi^2$$

Option 2:

$$x = y^2 + 2\pi^2$$

Option 3: 
$$x=2y^2-\pi^2$$

Option 4:

$$x = 2y^2 + \pi$$

Correct Answer:

$$x = 2y^2 - \pi^2$$



### **Solution:**

Exact Differential Equation -

A differential equation of the type P(x, y) dx + Q(x, y) dy = 0 is called an exact differential equation if there exists a function of two variables u(x, y) with continuous partial derivatives such that

$$du(x, y) = P(x, y) dx + Q(x, y) dy$$

The general solution of the exact equation is given by

$$u(x, y) = C$$

Where C is an arbitrary constant.

In some cases the integrating factor is found by inspection. Using the following exact differentials, it is easy to find the integrating factors:

1. 
$$xdy + ydx = d(xy)$$

2. 
$$xdx + ydy = \frac{1}{2}d(x^2 + y^2)$$

$$3. \quad \frac{xdy - ydx}{x^2} = d\left(\frac{y}{x}\right)$$

4. 
$$\frac{ydx - xdy}{y^2} = d\left(\frac{x}{y}\right)$$

5. 
$$\frac{xdy - ydx}{xy} = \frac{dy}{y} - \frac{dx}{x} = d\left[\log\left(\frac{y}{x}\right)\right]$$

$$6. \quad \frac{ydx - xdy}{xy} = d\left[\log\left(\frac{x}{y}\right)\right]$$

7. 
$$\frac{xdy - ydx}{x^2 + y^2} = \frac{\frac{xdy - ydx}{x^2}}{1 + \frac{y^2}{x^2}} = \frac{d\left(\frac{y}{x}\right)}{1 + \left(\frac{y}{x}\right)^2} = d\left[\tan^{-1}\left(\frac{y}{x}\right)\right]$$

8. 
$$\frac{dx + dy}{x + y} = d[\ln(x + y)]$$

9. 
$$d(\ln(xy)) = \frac{xdy + ydx}{xy}$$

10. 
$$d\left(\frac{1}{2}\ln\left(x^2+y^2\right)\right) = \frac{xdx+ydy}{x^2+y^2}$$

11. 
$$d\left(\frac{e^y}{x}\right) = \frac{xe^y dy - e^y dx}{x^2}$$

12. 
$$d\left(\frac{e^x}{y}\right) = \frac{ye^x dx - e^x dy}{y^2}$$



$$yd x - (x + 2y^{2}) dy = 0$$

$$\frac{ydx - xdy}{y^{2}} = 2dy$$

$$\int d\left(\frac{x}{y}\right) = \int 2dy$$

$$\frac{x}{y} = 2y + C$$

$$x = 2y^{2} + Cy = f(y)$$

$$C = \pi$$

$$x = 2y^{2} + \pi$$

Q. Let 
$$x=x(y)$$
 be the solution of the differential equation  $2ye^{x/y^2}\ dx+\left(y^2-4xe^{x/y^2}\right)dy=0$  such that  $x(1)=0$ . Then,  $x(e)$  is equal to :

Option 1:  $e \log_e(2)$ 

Option 2:  $-e \log_e(2)$ 

Option 3:  $e^2 \log_e(2)$ 

Option 4:  $-e^2 \log_e(2)$ 

Correct Answer:  $-e^2 \log_e(2)$ 

### Solution:

$$2ye^{x/y^{2}}dx + (y^{2} - 4xe^{x/y^{2}})dy = 0$$

$$2ye^{x/y^2}dx - 4xe^{x/y^2}dy + y^2dy = 0$$

$$2e^{x/y^2}(ydx - 2xdy) + y^2dy = 0$$

$$2e^{x/y^2}\left(\frac{y^2dx - 2xydy}{y}\right) + y^2dy = 0$$

$$2e^{x/y^2}\left(\frac{y^2dx-2xydy}{y^4}\right)+\frac{dy}{y}=0$$



$$2e^{x/y^2}d\left(\frac{x}{y^2}\right)+\frac{dy}{y}=0$$

Integrating

$$2e^{x/y^2} + \ln y + c = 0$$

As 
$$x(1) = 0 \Rightarrow (0, 1)$$
 satisfies it

$$2 \cdot 1 + 0 + c = 0 \Rightarrow c = -2$$

Putting y = e

$$2e^{x/e^2} + \ln e - 2 = 0$$

$$\Rightarrow 2e^{x/e^2} = 1$$

$$\Rightarrow e^{x/e^2} = \frac{1}{2}$$

$$\Rightarrow x = e^2 \ln \left(\frac{1}{2}\right) = -e^2 \ln(2)$$

Hence the correct answer is option 4.

Q. Let y=y(x) be the solution of the differential equation  $\left(x-x^3\right)dy=\left(y+yx^2-3x^4\right)dx, x>2$ . If y(3)=3, then y(4) is equal to

Option 1:

4

Option 2:

12

Option 3:

Q

Option 4:

16

Correct Answer:

12

**Solution:** 



$$xdy - x^{3}dy = ydx + yx^{2}dx - 3x^{4}dx$$

$$\Rightarrow xdy - ydx = x^{3}dy + yx^{2}dx - 3x^{4}dx$$

$$\Rightarrow \frac{xdy - ydx}{x^{2}} = (xdy + ydx) - 3x^{2}dx$$

$$\Rightarrow d\left(\frac{y}{x}\right) = d(xy) - d\left(x^{3}\right)$$

$$\Rightarrow \frac{y}{x} = xy - x^{3} + c$$

$$\Rightarrow y = x^2y - x^4 + cx$$

As 
$$y(3) = 3$$

$$\Rightarrow$$
 3 = 27 - 81 + 3c

$$\Rightarrow$$
  $c = 19$ 

$$\therefore y = \frac{19x - x^4}{1 - x^2}$$

$$\therefore y(4) = \frac{-180}{-15} = 12$$

The correct option is (2)

The solution curve of the differential equation  $(1+e^{-x})(1+y^2)\frac{dy}{dx}=y^2$ . which passes through the point (0,1), is:

Option 1:

$$y^{2} + 1 = y \left\{ \log_{e} \left( \frac{1 - e^{-x}}{2} \right) + 2 \right\}$$

Option 2:

$$y^2 + 1 = y \left\{ \log_e \left( \frac{1 - e^x}{2} \right) + 2 \right\}$$

Option 3:

$$y^2 = 1 + y \left\{ \log_e \left( \frac{1 - e^x}{2} \right) + 2 \right\}$$

Option 4:

$$y^{2} = 1 + y \left\{ \log_{e} \left( \frac{1 - e^{-x}}{2} \right) + 2 \right\}$$



Correct Answer:

$$y^2 = 1 + y \left\{ \log_e \left( \frac{1 - e^{-x}}{2} \right) + 2 \right\}$$

**Solution:** 

$$\int \frac{(1+y^2)}{y^2} dy = \int \frac{dx}{(1+e^{-x})}$$

$$\int \left(\frac{1}{y^2} + 1\right) dy = \int \frac{e^x}{(1+e^x)} dx$$

$$y - \frac{1}{y} = \ln(1 + e^x) + c$$

Passing through (0,1)

$$0 = \ln 2 + c$$

$$\Rightarrow c = \ln \frac{1}{2}$$

$$\Rightarrow y - \frac{1}{y} = \ln\left(\frac{1 + e^x}{2}\right)$$

$$\Rightarrow y^2 = 1 + y \ln \left( \frac{1 + e^x}{2} \right)$$

The rate of growth of bacteria in a culture is proportional to the number of bacteria present and the bacteria count is 1000 at initial time t=0. The number of bacteria is increased by 20% in 2 hours. If the population of bacteria is 2000 after  $\frac{k}{log_e\left(\frac{6}{5}\right)}$  hours, then  $\left(\frac{k}{log_e2}\right)^2$  is equal

to:

Option 1:

2

Option 2:

Option 3:

2

Option 4:

16



### Correct Answer:

4

### **Solution:**

Initial bacteria count = 1000

20% bacteria increased in 2 hours = 1200

$$\begin{split} \frac{dB}{dt} &= \lambda B \\ \Rightarrow \int_{1000}^{1200} \frac{dB}{B} &= \lambda \int_{0}^{2} dt \\ \Rightarrow \lambda &= \frac{1}{2} \ell n \left( \frac{6}{5} \right) \end{split}$$

$$\begin{split} & \int_{1000}^{2000} \frac{dB}{B} = \frac{1}{2} \ln \left( \frac{6}{5} \right) \int_{0}^{T} dt \\ \Rightarrow T = \frac{2\ell n2}{\ln \left( \frac{6}{5} \right)} \\ \Rightarrow k = 2 \ln 2 \end{split}$$

$$\left(\frac{\mathrm{k}}{\log_{\mathrm{e}} 2}\right)^2 = \left(\frac{2\ln 2}{\log_{\mathrm{e}} 2}\right)^2 = 4$$

$$\ln 2a \text{ and } \log_{\mathrm{e}} 2 \text{ is same thing}$$

The slope of the tangent to a curve 
$$C: y = y(x)$$
 at ay point  $(x, y)$  on it is  $\frac{2e^{2x} - 6e^{-x} + 9}{2 + 9e^{-2x}}$ . If  $C$  passes through the points  $\left(0, \frac{1}{2} + \frac{\pi}{2\sqrt{2}}\right)$  and  $\left(\alpha, \frac{1}{2}e^{2\alpha}\right)$ , then  $e^{\alpha}$  is equal to :

## Option 1:

$$\frac{3+\sqrt{2}}{3-\sqrt{2}}$$

## Option 2:

$$\frac{3}{\sqrt{2}} \left( \frac{3 + \sqrt{2}}{3 - \sqrt{2}} \right)$$

Option 3: 
$$\frac{1}{\sqrt{2}} \left( \frac{\sqrt{2} + 1}{\sqrt{2} - 1} \right)$$



### Option 4:

$$\frac{\sqrt{2}+1}{\sqrt{2}-1}$$

### Correct Answer:

$$\frac{3}{\sqrt{2}} \left( \frac{3 + \sqrt{2}}{3 - \sqrt{2}} \right)$$

Solution: 
$$\frac{dy}{dx} = \frac{2e^{2x} - 6x^{-x} + 9}{2 + 9e^{-2x}}$$

$$\frac{\mathrm{d}y}{\mathrm{d}x} = \mathrm{e}^{2x} - \frac{6\mathrm{e}^x}{2\mathrm{e}^{2x} + 9}$$

$$\int dy = \int \cdot \left( e^{2x} - \frac{6e^x}{2e^{2x} + 9} \right) dx$$

$$y = \frac{e^{2x}}{2} - \tan^{-1}\left(\frac{\sqrt{2}e^x}{3}\right) + c$$

If c passes through the point  $\left(0, \frac{1}{2} + \frac{\pi}{2\sqrt{2}}\right)$ 

$$c = \frac{-\pi}{4} - \tan^{-1} \frac{\sqrt{2}}{3}$$

Again c passes through the point  $\left(\alpha, \frac{1}{2}e^{2\alpha}\right)$ 

then 
$$e^{\alpha}=\frac{3}{\sqrt{2}}\left(\frac{3+\sqrt{2}}{3-\sqrt{2}}\right)$$

Hence correct option is 2

Let a smooth curve y=f(x) be such that the slope of the tangent at any point (x,y) on it is directly proportional to  $\left(\frac{-y}{x}\right)$ . If the curve passes through the points (1,2) and (8,1), then is equal to



### Option 2:

4

### Option 3:

1

### Option 4:

 $4 \log_e 2$ 

### Correct Answer:

4

### **Solution:**

$$\frac{\mathrm{d}y}{\mathrm{d}x} = k\left(-\frac{y}{x}\right)$$

$$\Rightarrow \frac{\mathrm{d}y}{y} = -k \frac{\mathrm{d}x}{x}$$

$$\Rightarrow \ln y = -k \ln x + \ln C$$

$$\Rightarrow y = cx^{-k}$$

$$(1,2) \Rightarrow 2 = c$$

$$(8,1) \Rightarrow 1 = 2 \cdot (8)^{-k}$$

$$\Rightarrow 8^k = 2$$

$$\Rightarrow k = \frac{1}{3}$$

$$\therefore y = 2x^{-\frac{1}{3}}$$

Hence correct option is 2

---

## Q.87

Let the population of rabbits surviving at a time t be governed by the differential equation

$$\frac{dp\left(t\right)}{dt}=\frac{1}{2}p\left(t\right)-200$$
 . If  $p\left(0\right)=100, then \, p\left(t\right)$  equals:

- (a) $$600 - 500 e^{t/2}$$
- (b) $$400 - 300 e^{-t/2}$$
- (c) $$400 - 300 e^{t/2}$$
- (d) $$300 - 200 e^{-t/2}$$

**Correct Answer:** $$400 - 300 e^{t/2}$$

**Solution:**

As we learnt in

Solution of Differential Equation -

$$\frac{\mathrm{d}y}{\mathrm{d}x} = f\left(ax + by + c\right)$$

put

$$Z = ax + by + c$$

- wherein

Equation with convert to

$$\int \frac{dz}{bf(z) + a} = x + c$$

$$\int \frac{dp(t)}{\frac{1}{2}p(t) - 200} = \int dt$$

$$\Rightarrow 2 \int_{100}^{p(t)} \frac{dp(t)}{p(t) - 400} = \int_{t=0}^{t=t} dt$$

$$\Rightarrow log|p(t) - 400|\int_{100}^{p(t)} = \frac{t}{2} \quad \Big|_{0}^{t} = \frac{t}{2}$$

$$\therefore \log (400 - p(t)) - \log 300 = \frac{t}{2}$$

$$\therefore \log \frac{(400 - p(t))}{300} = \frac{t}{2}$$

$$\therefore 400 - p(t) = e^{t/2} \times 300$$

$$\therefore p(t) = 400 - 300 e^{t/2}$$

---

## Q.88

The population p(t) at time t of a certain mouse species satisfies the differential equation  $\frac{dp(t)}{dt} = 0.5 \ p(t) - 450$ 

If p(0) = 850, then the time at which the population becomes zero is

- (a) 2ln18
- (b) ln9
- (c) $$\frac{1}{2}ln18$$
- (d) ln18
- (a) } \\ I - \frac{k(T-t)^2}{2} \end{array}$$
- (b) $e^{-kT}$
- (c) $$T^2 - \frac{I}{k}$$
- (d) $I - \frac{kT^2}{2}$
- (a) circle
- (b) hyperbola
- (c) straight line *
- (d) * parabola
- (b) $$x - \log_e(y + 3x) = C$$
- (c) $$y + 3x - \frac{1}{2}(\log_e x^2) = C$$
- (d) $$x - 2\log_e(y + 3x) = C$$
- (a) $$-\frac{1}{4}$$
- (b) $\frac{1}{4}$ $$\frac{1}{4}$$
- (d) $$\frac{1}{2}$$

**Correct Answer:** 2ln18

**Solution:**

As we learnt in

Solution of Differential Equation -

$$\frac{\mathrm{d}y}{\mathrm{d}x} = f\left(ax + by + c\right)$$

put

$$Z = ax + by + c$$

- wherein

Equation with convert to

$$\int \frac{dz}{bf(z) + a} = x + c$$

given 
$$\frac{d\left(p\left(t\right)\right)}{dt} = 0.5p\left(t\right) - 450$$

$$\therefore \int_{850}^{p} \frac{2dp}{p - 900} = \int_{0}^{t} dt \Rightarrow 2\ln \frac{p - 900}{-50} = t$$



$$\Rightarrow p = 900 - 50.e^{t/2}$$

I.F. 
$$p = 0$$
, then  $\frac{900}{50} = e^{t/2} \Rightarrow t = 2 \ln 18$ 

Let I be the purchase value of an equipment and V(t) be the value after it has been used for t years. The value V(t) depreciates at a rate given by differential equation  $\frac{dV(t)}{dt} = -k(T-t)$ ; where k>0 is a constant and T is the total life in years of the equipment. Then the scrap value V(T) of the equipment is

$$\begin{array}{l} \textit{Option 1:} \\ I - \frac{k(T-t)^2}{2} \end{array}$$

Option 2:  $e^{-kT}$ 

Option 3: 
$$T^2 - \frac{I}{k}$$

Option 4:  $I - \frac{kT^2}{2}$ 

Correct Answer:

$$I - \frac{kT^2}{2}$$

### **Solution:**

As we learnt in

Temperature Problems -

$$\frac{dT}{dt} = -k\left(T - T_m\right)$$

- wherein

K is Proportionality constant

T = Temperature of body

 $T_m = {\it Temperature of Surrounding}$ 



$$\int_0^T V(t) = \int_0^T -K(T-t)dt$$

$$V(t) - V(0) = -K(Tt - \frac{t^2}{2})|_0^T$$

$$V(t) - V(0) = -K(T^2 - \frac{T^2}{2})$$

$$=\frac{-K.T^2}{2}$$

$$V(T) = V_0 - \frac{-K.T^2}{2}$$

$$V(T) = I - \frac{KT^2}{2}$$

7. The normal to a curve at P(x,y) meets the x-axis at G. If the distance of G from the origin is twice the abscissa of P, then the curve is a

Option 1:

circle

Option 2:

hyperbola

Option 3: straight line

*Option 4:* parabola

Correct Answer: hyperbola

### **Solution:**

As we learnt in

Slope of a line -

$$m = \frac{y_2 - y_1}{x_2 - x_1}$$

- wherein

Slope of line joining  $A(x_1,y_1)$  and  $B(x_2,y_2)$ .



If slope of tangent = m

We get  $\frac{y-y_1}{x-x_1}=\frac{-1}{m}$  as equation of normal.

If normal meets x-axis again, we get:

$$x = my_1 + x_1$$

Distance of QG = 2 (abscissa of P)

i.e., 
$$my_1 + x_1 = 2x_1$$

$$\Rightarrow m = \frac{x_1}{y_1}$$
 at  $(x_1, y_1)$ 

Generalising 
$$\frac{dy}{dx} = \frac{x}{y}$$

$$ydy = xdx$$

$$ydy = xdx$$
 integrating both sides, we get  $\frac{y^2}{2} = \frac{x^2}{2} + c$ 

$$\frac{x^2}{2} - \frac{y^2}{2} = c$$
 which is a Hyperbola.

Q. The solution of the differntial equation 
$$\frac{dy}{dx} - \frac{y+3x}{\log_e(y+3x)} + 3 = 0$$
 is

(where C is a constant of intergration)

$$x - \frac{1}{2} (\log_e(y + 3x))^2 = C$$

Option 2: 
$$x - \log_e(y + 3x) = C$$

Option 3: 
$$y + 3x - \frac{1}{2}(\log_e x^2) = C$$

## Option 4:

$$x - 2\log_e(y + 3x) = C$$

### Correct Answer:

$$x - \frac{1}{2}(\log_e(y+3x))^2 = C$$



### **Solution:**

Let

$$ln (y + 3x) = z$$

$$\frac{1}{y+3x} \left( \frac{dy}{dx} + 3 \right) = \frac{dz}{dx}$$

$$\frac{dy}{dx} + 3 = \frac{y+3x}{\ln(y+3x)} \text{(given )}$$

$$\frac{dz}{dx} = \frac{1}{z}$$

$$\Rightarrow zdz = dx \Rightarrow \frac{z^2}{2} = x + C$$

$$\Rightarrow$$
 zdz = dx  $\Rightarrow$   $\frac{z^2}{2}$  = x + C

$$\Rightarrow \frac{1}{2}\ln^2(y+3x) = x + C$$

$$\Rightarrow x - \frac{1}{2}(\ln(y + 3x))^2 = C$$

Q. Let 
$$y=y(x)$$
 be the solution of the differential equation  $\log_e\left(\frac{dy}{dx}\right)=3x+4y$  , with  $y(0)=0$ 

If 
$$y\left(-\frac{2}{3}\log_e 2\right)=\alpha\log_e 2$$
, then the value of  $\alpha$  is equal to:

## Option 1:

$$-\frac{1}{4}$$

# Option 2: $\frac{1}{4}$

$$\frac{1}{4}$$

## Option 3:

# Option 4:

$$\frac{1}{2}$$

### Correct Answer:

$$-\frac{1}{4}$$



**Solution:** 

$$\log\left(\frac{dy}{dx}\right) = 3x + 4y$$

$$\Rightarrow \frac{dy}{dx} = e^{3x+4y}$$

$$\Rightarrow \frac{dy}{dx} = e^{3x} \cdot e^{4y} \qquad \dots \dots \dots (i)$$

$$\Rightarrow e^{-4y}dy = e^{3x}dx$$

$$\Rightarrow \frac{e^{-4y}}{-4} = \frac{e^{3x}}{3} + C$$

$$\operatorname{As} y(0) = 0$$

$$\Rightarrow \frac{1}{-4} = \frac{1}{3} + c \Rightarrow c = -\frac{7}{12}$$
Now put  $x = -\frac{2}{3} \log 2$  in (i)
$$\frac{e^{-4y}}{-4} = \frac{e^{3\left(-\frac{2}{3}\log 2\right)}}{3} = -\frac{7}{12}$$

$$\Rightarrow \frac{e^{-4y}}{-4} = \frac{e^{\log(2)^{-2}}}{3} - \frac{7}{12} = -\frac{1}{2}$$

$$\Rightarrow e^{-4y} = 2 \Rightarrow -4y = \log 2$$

$$\Rightarrow y = -\frac{1}{4} \log 2 \Rightarrow \alpha = -\frac{1}{4}$$

Hence option (1) is correct.

---

## Q.89

Let f be a non-negative function in [0,1] and twice differentiable in (0,1). If  $\int_0^x \sqrt{1-\left(f'(t)\right)^2} \;\mathrm{d}t = \int_0^x f(t)\mathrm{d}t, 0 \le x \le 1 \;\mathrm{and}\; f(0) = 0$ , then  $\lim_{x\to 0} \frac{1}{x^2} \int_0^t f(t)\mathrm{d}t$ :

- (a) Does not exist
- (b) Equals $$\frac{1}{2}$$
- (c) Equals 1
- (d) Equals 0

**Correct Answer:** Equals $\frac{1}{2}$

**Solution:**

$$\int_{0}^{x} \sqrt{1 - (f'(t))^{2}} dt = \int_{0}^{x} f(t) dt$$

Differentiating on both sides,

Differentiating on both sides, 
$$\sqrt{1-(f'(x))^2} = f(x)$$

$$\Rightarrow 1-f'(x)^2 = (f(x))^2$$

$$\Rightarrow \frac{f'(x)}{\sqrt{1-(f(x))^2}} = 1$$

$$\Rightarrow \int \frac{df(x)}{\sqrt{1-(f(x))^2}} = \int dx$$

$$\Rightarrow \sin^{-1}(f(x)) = x+c$$

$$at \ x = 0, \ f(x) = 0 \Rightarrow c = 0$$

$$\Rightarrow f(x) = \sin x$$

$$L = \lim_{x \to 0} \frac{\int_0^x \sin t \ dt}{x^2}$$
Using L'Hopital Rule,
$$L = \lim_{x \to 0} \frac{\sin x}{2x} = \frac{1}{2}$$

---

## Q.90

option (2)

The solution of the differential equation,

$$\frac{dy}{dx} = (x - y)^2$$
, when  $y(1) = 1$ , is:

- (a) $$-\log_e \left| \frac{1 + x - y}{1 - x + y} \right| = x + y - 2$$
- (b) $$-\log_e \left| \frac{1 - x + y}{1 + x - y} \right| = 2(x - 1)$$
- (c) $$\log_e \left| \frac{2-y}{2-x} \right| = 2(y-1)$$
- (d) $$\log_e \left| \frac{2-x}{2-y} \right| = x-y$$
- (a) 9
- (b) $$\frac{4\sqrt{3}}{3}$$
- (c) $$2\sqrt{3}$$
- (d) $$\frac{2\sqrt{3}}{3}$$

**Correct Answer:** $$-\log_e \left| \frac{1 - x + y}{1 + x - y} \right| = 2(x - 1)$$

**Solution:**

of the differential equation,

$$\frac{dy}{dx} = (x - y)^2$$
, when  $y(1) = 1$ , is:

## Option 1:

$$-\log_e \left| \frac{1 + x - y}{1 - x + y} \right| = x + y - 2$$



Option 2: 
$$-\log_e \left| \frac{1 - x + y}{1 + x - y} \right| = 2(x - 1)$$

Option 3: 
$$\log_e \left| \frac{2-y}{2-x} \right| = 2(y-1)$$

Option 4: 
$$\log_e \left| \frac{2-x}{2-y} \right| = x-y$$

### Correct Answer:

$$-\log_e \left| \frac{1 - x + y}{1 + x - y} \right| = 2(x - 1)$$

### **Solution:**

Solution of Differential Equation -

$$\frac{\mathrm{d}y}{\mathrm{d}x} = f\left(ax + by + c\right)$$

put

$$Z = ax + by + c$$

- wherein

Equation with convert to

$$\int \frac{dz}{bf\left(z\right)+a}=x+c$$

$$\frac{dy}{dx} = (x - y)^2$$

$$let(x - y) = t$$

$$\frac{dy}{dx} = 1 - \frac{dt}{dx}$$

$$=> t^2 = 1 - \frac{dt}{dx}$$

$$=>\int \frac{dt}{1-t^2}=\int dx$$



$$=> \frac{1}{2}\ln(\frac{1+t}{1-t}) = x + C$$

$$=>\frac{1}{2}\ln(\frac{1+x-y}{1-x+y}) = x + C$$

$$y(1) = 1$$

$$=>\frac{1}{2}\ln(1)=1+C$$

$$=>-1=C$$

$$=> \ln(\frac{1+x-y}{1-x+y}) = 2(x-1)$$

or

$$=> -\ln(\frac{1-x+y}{1+x-y}) = 2(x-1)$$

Q. The area enclosed by the closed curve C given by the differential equation du = x + a

$$\frac{dy}{dx} + \frac{x+a}{y-2} = 0, y(1) = 0 \text{ is } 4\pi.$$

Let P and Q be the points of intersection of the curve C and the y-axis. If normals at P and Q on the curve C intersect x-axis at points R and S respectively, then the length of the line segment RS is

## Option 1:

9

## Option 2:

$$\frac{4\sqrt{3}}{3}$$

### Option 3:

$$2\sqrt{3}$$

### Option 4:

$$\frac{2\sqrt{3}}{3}$$

## Correct Answer:

$$\frac{4\sqrt{3}}{2}$$

**Solution:** 



$$\frac{dy}{dx} + \frac{x+\alpha}{y-2} = 0, y(1) = 0$$

$$\frac{dy}{dx} = \frac{-(x+\alpha)}{y-2}$$

$$\int (y-2)dy = -\int (x+\alpha)dx$$

$$\frac{y^2}{2} - 2y = -\left[\frac{x^2}{2} + \alpha x\right] + \lambda$$

$$y(1) = 0$$

$$x = 1 \Rightarrow y = 0$$

$$0 - 0 = -\left[\frac{1}{2} + \alpha\right] + \lambda$$

$$u^{2}$$

$$\frac{y^2}{2} - 2y = -\left[\frac{x^2}{2} + \alpha x\right] + \frac{1}{2} + \alpha$$

$$\frac{x^2+y^2}{2}=2y-\alpha x+\frac{1}{2}+\alpha$$

$$x^2 + y^2 + 2\alpha x - 4y - 1 - 2\alpha = 0$$

Area = 
$$4\pi$$

$$\pi r^2 = 4\pi$$

$$r^2 = 4$$

$$\alpha^2 + 4 + 1 + 2\alpha = 4$$

$$\alpha^2 + 2\alpha + 1 = 0$$

$$(\alpha + 1)^2 = 0 \Rightarrow [\alpha = -1]$$

$$x^2 + y^2 - 2x - 4y + 1 = 0$$

![](_page_185_Figure_12.jpeg)

$$y-2 = \sqrt{3}(x-1)$$
  $y-2 = -\sqrt{3}(x-1)$   
 $y = 0$   $y = 0$ 



$$\frac{-2}{\sqrt{3}} = x - 1 
1 - \frac{2}{\sqrt{3}} = x 
R \left( 1 + \frac{2}{\sqrt{3}}, 0 \right) 
RS = \left( 1 + \frac{2}{\sqrt{3}} \right) - \left( 1 - \frac{2}{\sqrt{3}} \right) = \frac{4}{\sqrt{3}} = \frac{4\sqrt{3}}{3}$$

---

