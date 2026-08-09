// Web Exam Application - Complex Numbers
// Ahmad Fahmy (ruinai18plus)

const questions = [
    // --- Part One: True / False (1 point each) ---
    {
        id: 1,
        type: "TF",
        points: 1,
        question: "The modulus $r$ of a complex number is always a non-negative real number.",
        options: ["True", "False"],
        answer: 0,
        explanation: "The modulus $r = \\sqrt{x^2 + y^2}$ represents the absolute distance of the complex number from the origin in the Argand plane. Since distance is geometric, it can never be negative, making it a non-negative real number."
    },
    {
        id: 2,
        type: "TF",
        points: 1,
        question: "If $Z = -4$, then its polar form is $[4, 0^\\circ]$.",
        options: ["True", "False"],
        answer: 1,
        explanation: "The complex number $Z = -4$ is located on the negative real axis (pointing left from the origin). Thus, its argument is $\\theta = 180^\\circ$. The polar form should be $[4, 180^\\circ]$ instead of $[4, 0^\\circ]$."
    },
    {
        id: 3,
        type: "TF",
        points: 1,
        question: "The polar form of the pure imaginary number $Z = 3i$ is $[3, 90^\\circ]$.",
        options: ["True", "False"],
        answer: 0,
        explanation: "$Z = 3i$ is a pure imaginary number on the positive y-axis. The distance from the origin (modulus) is $3$, and the angle from the positive real axis is $90^\\circ$. Therefore, the polar form is $[3, 90^\\circ]$."
    },
    {
        id: 4,
        type: "TF",
        points: 1,
        question: "If $Z = [2, 150^\\circ]$, then the polar form of its conjugate $\\overline{Z}$ is $[2, 210^\\circ]$.",
        options: ["True", "False"],
        answer: 0,
        explanation: "The conjugate of a complex number is a reflection across the real (x) axis. Its angle becomes $-\\theta$ or $360^\\circ - \\theta$. For $Z = [2, 150^\\circ]$, its conjugate $\\overline{Z}$ has the angle $360^\\circ - 150^\\circ = 210^\\circ$, giving $[2, 210^\\circ]$."
    },
    {
        id: 5,
        type: "TF",
        points: 1,
        question: "The trigonometric form of $Z$ can be accurately written as $Z = r(\\sin\\theta + i\\cos\\theta)$.",
        options: ["True", "False"],
        answer: 1,
        explanation: "The standard trigonometric form of a complex number is $Z = r(\\cos\\theta + i\\sin\\theta)$, where the real part is represented by $\\cos\\theta$ and the imaginary part by $\\sin\\theta$."
    },
    {
        id: 6,
        type: "TF",
        points: 1,
        question: "For the complex number $Z = -1 - i$, the argument $\\theta$ is $225^\\circ$.",
        options: ["True", "False"],
        answer: 0,
        explanation: "$Z = -1 - i$ lies in Quadrant III since both its real and imaginary parts are negative. Its reference angle is $\\tan^{-1}(|-1/-1|) = 45^\\circ$. The total argument is $180^\\circ + 45^\\circ = 225^\\circ$."
    },
    {
        id: 7,
        type: "TF",
        points: 1,
        question: "If $\\tan\\theta = 1$, then $Z$ must lie in the first quadrant.",
        options: ["True", "False"],
        answer: 1,
        explanation: "Although tangent is positive in the first quadrant, it is also positive in the third quadrant (where both $x$ and $y$ coordinates are negative, so their ratio $y/x$ is positive). Therefore, $Z$ could lie in either Quadrant I or Quadrant III."
    },
    {
        id: 8,
        type: "TF",
        points: 1,
        question: "The polar coordinates $[5, 360^\\circ]$ and $[5, 0^\\circ]$ represent the exact same complex number in the Argand plane.",
        options: ["True", "False"],
        answer: 0,
        explanation: "The angles $0^\\circ$ and $360^\\circ$ are co-terminal, meaning they indicate the exact same direction on the plane. Therefore, both coordinate descriptions point to the same complex number."
    },
    {
        id: 9,
        type: "TF",
        points: 1,
        question: "If $Z = x + yi$ and $\\theta = 180^\\circ$, then $y = 0$ and $x < 0$.",
        options: ["True", "False"],
        answer: 0,
        explanation: "An argument of $180^\\circ$ corresponds to the negative real axis. Any point on this half-axis has an imaginary part of $y = 0$ and a strictly negative real part ($x < 0$)."
    },
    {
        id: 10,
        type: "TF",
        points: 1,
        question: "The polar form of $Z = (1+i)^2$ is $[2, 90^\\circ]$.",
        options: ["True", "False"],
        answer: 0,
        explanation: "Expanding the expression gives $(1+i)^2 = 1 + 2i + i^2 = 1 + 2i - 1 = 2i$. Since $2i$ is a pure imaginary number on the positive y-axis, its modulus is $2$ and its angle is $90^\\circ$, which is written in polar coordinates as $[2, 90^\\circ]$."
    },
    {
        id: 11,
        type: "TF",
        points: 1,
        question: "If $Z = \\cos 60^\\circ + i\\sin 60^\\circ$, then $r = 0$.",
        options: ["True", "False"],
        answer: 1,
        explanation: "The complex number is in standard trigonometric form $Z = r(\\cos\\theta + i\\sin\\theta)$. When no explicit coefficient is written before the parenthesis, the implied modulus is $r = 1$, not $r = 0$."
    },
    {
        id: 12,
        type: "TF",
        points: 1,
        question: "If $Z = [2, 300^\\circ]$, the real part of $Z$ is negative.",
        options: ["True", "False"],
        answer: 1,
        explanation: "An angle of $300^\\circ$ places the complex number in the fourth quadrant (Quadrant IV). In Quadrant IV, the real part (given by $x = r\\cos\\theta$) is positive, while the imaginary part is negative."
    },
    {
        id: 13,
        type: "TF",
        points: 1,
        question: "The value of the modulus for $Z = 3 - 4i$ is $5$.",
        options: ["True", "False"],
        answer: 0,
        explanation: "The modulus is calculated as $r = \\sqrt{x^2 + y^2} = \\sqrt{3^2 + (-4)^2} = \\sqrt{9 + 16} = \\sqrt{25} = 5$."
    },
    {
        id: 14,
        type: "TF",
        points: 1,
        question: "The complex number $Z = -2(\\cos 90^\\circ + i\\sin 90^\\circ)$ has a modulus of $-2$.",
        options: ["True", "False"],
        answer: 1,
        explanation: "The modulus $r$ must always be non-negative ($r > 0$). The negative coefficient indicates a direction shift. In standard polar form, $Z = 2(\\cos(90^\\circ + 180^\\circ) + i\\sin(90^\\circ + 180^\\circ)) = 2(\\cos 270^\\circ + i\\sin 270^\\circ)$, meaning its modulus is $2$."
    },
    {
        id: 15,
        type: "TF",
        points: 1,
        question: "The complex number $Z = [4, \\frac{\\pi}{2}]$ is a pure imaginary number.",
        options: ["True", "False"],
        answer: 0,
        explanation: "The angle $\\frac{\\pi}{2}$ radians is equivalent to $90^\\circ$, which lies exactly on the positive imaginary (y) axis. Thus, the real part is zero, making $Z = 4i$ a pure imaginary number."
    },
    {
        id: 16,
        type: "TF",
        points: 1,
        question: "The complex number $Z = 1 - \\sqrt{3}i$ lies in the second quadrant.",
        options: ["True", "False"],
        answer: 1,
        explanation: "For $Z = 1 - \\sqrt{3}i$, the real part is positive ($x = 1 > 0$) and the imaginary part is negative ($y = -\\sqrt{3} < 0$). This places the number in Quadrant IV, not Quadrant II."
    },
    {
        id: 17,
        type: "TF",
        points: 1,
        question: "If $Z = x - xi$ where $x > 0$, the argument $\\theta$ is $315^\\circ$.",
        options: ["True", "False"],
        answer: 0,
        explanation: "Since $x > 0$, the real part is positive and the imaginary part is negative, placing the complex number in Quadrant IV. The components have equal magnitudes, so the reference angle is $45^\\circ$. The total argument is $360^\\circ - 45^\\circ = 315^\\circ$."
    },
    {
        id: 18,
        type: "TF",
        points: 1,
        question: "The polar form of the expression $i^{15}$ is $[1, 270^\\circ]$.",
        options: ["True", "False"],
        answer: 0,
        explanation: "We simplify powers of $i$ by dividing the exponent by $4$: $i^{15} = (i^4)^3 \\cdot i^3 = (1)^3 \\cdot (-i) = -i$. The complex number $-i$ lies on the negative imaginary axis at $270^\\circ$ with a modulus of $1$. So, its polar form is $[1, 270^\\circ]$."
    },
    {
        id: 19,
        type: "TF",
        points: 1,
        question: "If $Z_1 = [3, 40^\\circ]$ and $Z_2 = [3, 320^\\circ]$, then $Z_1$ and $Z_2$ are conjugates.",
        options: ["True", "False"],
        answer: 0,
        explanation: "Conjugate numbers share the same modulus and have angles that sum to $360^\\circ$ (or are negative versions of each other). Since $40^\\circ + 320^\\circ = 360^\\circ$, they represent reflections across the real axis, confirming they are conjugates."
    },
    {
        id: 20,
        type: "TF",
        points: 1,
        question: "For the complex number $Z = -\\sqrt{5}$, the argument $\\theta$ is $0^\\circ$.",
        options: ["True", "False"],
        answer: 1,
        explanation: "$Z = -\\sqrt{5}$ is a negative real number, which lies on the negative real (x) axis. Therefore, its argument is $\\theta = 180^\\circ$. An argument of $0^\\circ$ would correspond to a positive real number."
    },
    {
        id: 21,
        type: "TF",
        points: 1,
        question: "If $Z = [r, \\theta]$, then its additive inverse $-Z$ is geometrically represented as $[r, 180^\\circ + \\theta]$.",
        options: ["True", "False"],
        answer: 0,
        explanation: "The additive inverse $-Z$ is geometrically a point reflected through the origin. This represents a half-rotation, adding exactly $180^\\circ$ to the argument angle while keeping the modulus $r$ identical."
    },
    {
        id: 22,
        type: "TF",
        points: 1,
        question: "The polar form of $\\frac{1}{i}$ is $[1, 90^\\circ]$.",
        options: ["True", "False"],
        answer: 1,
        explanation: "Multiplying numerator and denominator by the conjugate: $\\frac{1}{i} = \\frac{1 \\cdot (-i)}{i \\cdot (-i)} = \\frac{-i}{-i^2} = \\frac{-i}{1} = -i$. The polar form of $-i$ has an argument of $270^\\circ$, so the correct polar form is $[1, 270^\\circ]$."
    },
    {
        id: 23,
        type: "TF",
        points: 1,
        question: "If $\\sin\\theta = -\\frac{1}{2}$ and $\\cos\\theta = -\\frac{\\sqrt{3}}{2}$, then $\\theta = 210^\\circ$.",
        options: ["True", "False"],
        answer: 0,
        explanation: "Both sine and cosine are negative in Quadrant III. The reference angle for $\\sin\\theta_{ref} = 1/2$ is $30^\\circ$. Calculating the angle in the third quadrant: $\\theta = 180^\\circ + 30^\\circ = 210^\\circ$."
    },
    {
        id: 24,
        type: "TF",
        points: 1,
        question: "The modulus of $Z = \\sqrt{2} + \\sqrt{2}i$ is $4$.",
        options: ["True", "False"],
        answer: 1,
        explanation: "The modulus is $r = \\sqrt{(\\sqrt{2})^2 + (\\sqrt{2})^2} = \\sqrt{2 + 2} = \\sqrt{4} = 2$. It is not $4$."
    },
    {
        id: 25,
        type: "TF",
        points: 1,
        question: "If $Z = \\frac{2}{1-i}$, its modulus $\\vert{}Z\\vert{}$ is $\\sqrt{2}$.",
        options: ["True", "False"],
        answer: 0,
        explanation: "Simplifying $Z$: $\\frac{2}{1-i} \\cdot \\frac{1+i}{1+i} = \\frac{2(1+i)}{1^2 - i^2} = \\frac{2(1+i)}{2} = 1+i$. The modulus is $\\vert{}1+i\\vert{} = \\sqrt{1^2 + 1^2} = \\sqrt{2}$."
    },

    // --- Part Two: Choose the best alternative (3 points each) ---
    {
        id: 26,
        type: "MC",
        points: 3,
        question: "The polar form of $Z = -\\sqrt{3} - i$ is:",
        options: ["$[2, 210^\\circ]$", "$[2, 150^\\circ]$", "$[4, 210^\\circ]$", "$[-2, 210^\\circ]$"],
        answer: 0,
        explanation: "1. Modulus: $r = \\sqrt{(-\\sqrt{3})^2 + (-1)^2} = \\sqrt{3 + 1} = 2$.<br>2. Quadrant: Both real and imaginary parts are negative, placing $Z$ in Quadrant III.<br>3. Reference angle: $\\theta_{ref} = \\tan^{-1}\\left(\\frac{1}{\\sqrt{3}}\\right) = 30^\\circ$.<br>4. Argument: $\\theta = 180^\\circ + 30^\\circ = 210^\\circ$. Therefore, the polar form is $[2, 210^\\circ]$."
    },
    {
        id: 27,
        type: "MC",
        points: 3,
        question: "If $Z = [4, 300^\\circ]$, then $Z$ in algebraic form is:",
        options: ["$2 - 2\\sqrt{3}i$", "$2 + 2\\sqrt{3}i$", "$-2 - 2\\sqrt{3}i$", "$-2 + 2\\sqrt{3}i$"],
        answer: 0,
        explanation: "Convert polar coordinates to algebraic coordinates using $Z = r(\\cos\\theta + i\\sin\\theta)$:<br>$x = 4\\cos 300^\\circ = 4(\\frac{1}{2}) = 2$.<br>$y = 4\\sin 300^\\circ = 4(-\\frac{\\sqrt{3}}{2}) = -2\\sqrt{3}$.<br>So, $Z = 2 - 2\\sqrt{3}i$."
    },
    {
        id: 28,
        type: "MC",
        points: 3,
        question: "What is the argument $\\theta$ for the complex number $Z = 5 - 5i$?",
        options: ["$45^\\circ$", "$135^\\circ$", "$225^\\circ$", "$315^\\circ$"],
        answer: 3,
        explanation: "$Z = 5 - 5i$ has a positive real part ($x = 5$) and a negative imaginary part ($y = -5$), locating it in Quadrant IV. The reference angle is $\\tan^{-1}(|-5/5|) = 45^\\circ$. In Quadrant IV, $\\theta = 360^\\circ - 45^\\circ = 315^\\circ$."
    },
    {
        id: 29,
        type: "MC",
        points: 3,
        question: "If $Z = 6i$, the polar form is:",
        options: ["$[6, 0^\\circ]$", "$[6, 90^\\circ]$", "$[6, 180^\\circ]$", "$[6, 270^\\circ]$"],
        answer: 1,
        explanation: "$Z = 6i$ lies on the positive y-axis (pure positive imaginary axis), corresponding to an angle of $90^\\circ$. The distance from the origin is $6$. Therefore, the polar form is $[6, 90^\\circ]$."
    },
    {
        id: 30,
        type: "MC",
        points: 3,
        question: "The modulus of $Z = (1+i)(1-i)$ is:",
        options: ["$0$", "$1$", "$2$", "$4$"],
        answer: 2,
        explanation: "First, simplify the product: $Z = 1^2 - i^2 = 1 - (-1) = 2$. The complex number is just the real number $2$. The modulus of a real number is its absolute value, which is $2$."
    },
    {
        id: 31,
        type: "MC",
        points: 3,
        question: "If $Z = [2, 120^\\circ]$, the real part $x$ is:",
        options: ["$1$", "$-1$", "$\\sqrt{3}$", "$-\\sqrt{3}$"],
        answer: 1,
        explanation: "The real part is calculated using $x = r\\cos\\theta$. In this case, $x = 2\\cos 120^\\circ$. Since $120^\\circ$ is in Quadrant II, $\\cos 120^\\circ = -\\frac{1}{2}$. Thus, $x = 2(-\\frac{1}{2}) = -1$."
    },
    {
        id: 32,
        type: "MC",
        points: 3,
        question: "Which of the following represents a pure real negative number?",
        options: ["$[r, 0^\\circ]$", "$[r, 90^\\circ]$", "$[r, 180^\\circ]$", "$[r, 270^\\circ]$"],
        answer: 2,
        explanation: "A pure real negative number lies on the negative x-axis in the complex plane, which corresponds directly to an argument angle of $180^\\circ$."
    },
    {
        id: 33,
        type: "MC",
        points: 3,
        question: "If $\\tan\\theta = -\\sqrt{3}$ and $Z$ is located in the second quadrant, then $\\theta = \\dots$",
        options: ["$120^\\circ$", "$150^\\circ$", "$240^\\circ$", "$300^\\circ$"],
        answer: 0,
        explanation: "The reference angle for $\\tan\\theta_{ref} = \\sqrt{3}$ is $60^\\circ$. Since $Z$ is located in Quadrant II, the angle is measured as $\\theta = 180^\\circ - \\theta_{ref} = 180^\\circ - 60^\\circ = 120^\\circ$."
    },
    {
        id: 34,
        type: "MC",
        points: 3,
        question: "The polar form of $Z = \\frac{-4i}{i}$ is:",
        options: ["$[4, 0^\\circ]$", "$[4, 90^\\circ]$", "$[4, 180^\\circ]$", "$[4, 270^\\circ]$"],
        answer: 2,
        explanation: "Simplifying the complex fraction by canceling out $i$ leaves $Z = -4$. This is a negative real number which has a modulus of $4$ and sits on the negative real axis (an angle of $180^\\circ$). So the polar coordinates are $[4, 180^\\circ]$."
    },
    {
        id: 35,
        type: "MC",
        points: 3,
        question: "If $Z = x + yi$ and $\\theta = 270^\\circ$, then:",
        options: ["$x = 0, y > 0$", "$x = 0, y < 0$", "$x > 0, y = 0$", "$x < 0, y = 0$"],
        answer: 1,
        explanation: "An argument angle of $270^\\circ$ points straight down along the negative imaginary (y) axis. Consequently, the real component $x = 0$ and the imaginary component $y$ must be negative ($y < 0$)."
    },
    {
        id: 36,
        type: "MC",
        points: 3,
        question: "The complex number $Z = 3(\\cos 180^\\circ + i\\sin 180^\\circ)$ evaluates algebraically to:",
        options: ["$3$", "$3i$", "$-3$", "$-3i$"],
        answer: 2,
        explanation: "We know that $\\cos 180^\\circ = -1$ and $\\sin 180^\\circ = 0$. Substituting these values into the expression gives $Z = 3(-1 + i(0)) = -3$."
    },
    {
        id: 37,
        type: "MC",
        points: 3,
        question: "The argument of $\\overline{Z}$ if $Z = [5, 40^\\circ]$ is:",
        options: ["$40^\\circ$", "$140^\\circ$", "$220^\\circ$", "$320^\\circ$"],
        answer: 3,
        explanation: "The conjugate reflects the point across the x-axis, flipping the sign of the angle. In positive degrees, the conjugate's angle is $360^\\circ - \\theta$. For $\\theta = 40^\\circ$, the conjugate's argument is $360^\\circ - 40^\\circ = 320^\\circ$."
    },
    {
        id: 38,
        type: "MC",
        points: 3,
        question: "If $Z = [r, \\frac{\\pi}{4}]$ and the real part $x = 3$, then the imaginary part $y = \\dots$",
        options: ["$3$", "$-3$", "$3\\sqrt{3}$", "$1$"],
        answer: 0,
        explanation: "The angle $\\frac{\\pi}{4}$ radians is equal to $45^\\circ$. At $45^\\circ$, the horizontal and vertical components are identical ($y = x \\cdot \\tan 45^\\circ$). Since the real component $x = 3$, the imaginary component $y$ must also be $3$."
    },
    {
        id: 39,
        type: "MC",
        points: 3,
        question: "The polar form of $Z = -2 + 2\\sqrt{3}i$ is:",
        options: ["$[4, 120^\\circ]$", "$[4, 60^\\circ]$", "$[2, 120^\\circ]$", "$[4, 150^\\circ]$"],
        answer: 0,
        explanation: "1. Modulus: $r = \\sqrt{(-2)^2 + (2\\sqrt{3})^2} = \\sqrt{4 + 12} = 4$.<br>2. Quadrant: $x < 0, y > 0$ places $Z$ in Quadrant II.<br>3. Reference angle: $\\theta_{ref} = \\tan^{-1}\\left(\\frac{2\\sqrt{3}}{2}\\right) = \\tan^{-1}(\\sqrt{3}) = 60^\\circ$.<br>4. Argument: $\\theta = 180^\\circ - 60^\\circ = 120^\\circ$. Thus, the polar form is $[4, 120^\\circ]$."
    },
    {
        id: 40,
        type: "MC",
        points: 3,
        question: "If $Z^2 = 4i$, the modulus of $Z$ is:",
        options: ["$4$", "$2$", "$\\sqrt{2}$", "$16$"],
        answer: 1,
        explanation: "Using modulus arithmetic, we know that $|Z^2| = |Z|^2$. Since $|Z^2| = |4i| = 4$, we write $|Z|^2 = 4$, which solves to $|Z| = 2$ (modulus must be positive)."
    },
    {
        id: 41,
        type: "MC",
        points: 3,
        question: "If the real part of $Z$ is $0$ and the imaginary part is $-7$, the argument $\\theta$ is:",
        options: ["$0^\\circ$", "$90^\\circ$", "$180^\\circ$", "$270^\\circ$"],
        answer: 3,
        explanation: "The complex number is $Z = 0 - 7i = -7i$, which is a pure imaginary number located on the negative imaginary axis, corresponding directly to an angle of $270^\\circ$."
    },
    {
        id: 42,
        type: "MC",
        points: 3,
        question: "The polar form of $Z = (1-i)^2$ is:",
        options: ["$[2, 90^\\circ]$", "$[2, 270^\\circ]$", "$[4, 270^\\circ]$", "$[-2, 90^\\circ]$"],
        answer: 1,
        explanation: "Simplifying $(1-i)^2 = 1 - 2i + i^2 = 1 - 2i - 1 = -2i$. The number $-2i$ sits on the negative imaginary axis, giving a modulus of $2$ and a direction angle of $270^\\circ$. In polar form, this is $[2, 270^\\circ]$."
    },
    {
        id: 43,
        type: "MC",
        points: 3,
        question: "If $Z = [3, 150^\\circ]$, then $\\tan\\theta = \\dots$",
        options: ["$\\sqrt{3}$", "$-\\sqrt{3}$", "$\\frac{1}{\\sqrt{3}}$", "$-\\frac{1}{\\sqrt{3}}$"],
        answer: 3,
        explanation: "The angle is $\\theta = 150^\\circ$, which is in Quadrant II. Since tangent is negative in Quadrant II and the reference angle is $30^\\circ$ ($180 - 150$), we get $\\tan 150^\\circ = -\\tan 30^\\circ = -\\frac{1}{\\sqrt{3}}$."
    },
    {
        id: 44,
        type: "MC",
        points: 3,
        question: "Convert $Z = \\frac{1+i}{1-i}$ to polar form:",
        options: ["$[1, 90^\\circ]$", "$[1, 270^\\circ]$", "$[2, 90^\\circ]$", "$[\\sqrt{2}, 45^\\circ]$"],
        answer: 0,
        explanation: "Rationalize the denominator: $Z = \\frac{1+i}{1-i} \\cdot \\frac{1+i}{1+i} = \\frac{(1+i)^2}{1 - i^2} = \\frac{2i}{2} = i$. The polar form of $i$ has modulus $1$ and argument $90^\\circ$, which is $[1, 90^\\circ]$."
    },
    {
        id: 45,
        type: "MC",
        points: 3,
        question: "If $Z = [r, 225^\\circ]$ and $\\vert{}Z\\vert{} = 5\\sqrt{2}$, what is $x$?",
        options: ["$5$", "$-5$", "$5\\sqrt{2}$", "$-5\\sqrt{2}$"],
        answer: 1,
        explanation: "The real part is $x = r\\cos\\theta = 5\\sqrt{2}\\cos 225^\\circ$. Since $225^\\circ$ is in Quadrant III, $\\cos 225^\\circ = -\\frac{1}{\\sqrt{2}}$. Hence, $x = 5\\sqrt{2}(-\\frac{1}{\\sqrt{2}}) = -5$."
    },
    {
        id: 46,
        type: "MC",
        question: "Which algebraic expression is equivalent to $Z = [2, 330^\\circ]$?",
        options: ["$\\sqrt{3} - i$", "$-\\sqrt{3} + i$", "$\\sqrt{3} + i$", "$-\\sqrt{3} - i$"],
        answer: 0,
        explanation: "Evaluate the coordinates using $Z = r(\\cos\\theta + i\\sin\\theta)$:<br>$x = 2\\cos 330^\\circ = 2(\\frac{\\sqrt{3}}{2}) = \\sqrt{3}$.<br>$y = 2\\sin 330^\\circ = 2(-\\frac{1}{2}) = -1$.<br>Thus, $Z = \\sqrt{3} - i$."
    },
    {
        id: 47,
        type: "MC",
        points: 3,
        question: "The modulus of $Z = \\frac{-3}{i}$ is:",
        options: ["$-3$", "$3$", "$1$", "$9$"],
        answer: 1,
        explanation: "Rationalizing the expression: $\\frac{-3}{i} \\cdot \\frac{-i}{-i} = \\frac{3i}{1} = 3i$. The modulus of $3i$ is $|3i| = 3$."
    },
    {
        id: 48,
        type: "MC",
        points: 3,
        question: "If $Z_1 = [2, 30^\\circ]$ and $Z_2 = [2, 330^\\circ]$, what is the algebraic sum $Z_1 + Z_2$?",
        options: ["$2\\sqrt{3}$", "$4\\sqrt{3}$", "$2i$", "$0$"],
        answer: 0,
        explanation: "Convert both to algebraic form:<br>$Z_1 = 2\\cos 30^\\circ + 2i\\sin 30^\\circ = \\sqrt{3} + i$.<br>$Z_2 = 2\\cos 330^\\circ + 2i\\sin 330^\\circ = \\sqrt{3} - i$.<br>Adding them: $Z_1 + Z_2 = (\\sqrt{3} + i) + (\\sqrt{3} - i) = 2\\sqrt{3}$."
    },
    {
        id: 49,
        type: "MC",
        points: 3,
        question: "If $x < 0$ and $y < 0$, then $Z$ is located in quadrant:",
        options: ["I", "II", "III", "IV"],
        answer: 2,
        explanation: "The third quadrant (Quadrant III) is the region where both the x-coordinate (real part) and the y-coordinate (imaginary part) are negative."
    },
    {
        id: 50,
        type: "MC",
        points: 3,
        question: "The algebraic form of $Z = \\sqrt{2}(\\cos 315^\\circ + i\\sin 315^\\circ)$ is:",
        options: ["$1 + i$", "$1 - i$", "$-1 + i$", "$-1 - i$"],
        answer: 1,
        explanation: "Multiply the modulus through the trigonometric coordinates:<br>$x = \\sqrt{2}\\cos 315^\\circ = \\sqrt{2}(\\frac{1}{\\sqrt{2}}) = 1$.<br>$y = \\sqrt{2}\\sin 315^\\circ = \\sqrt{2}(-\\frac{1}{\\sqrt{2}}) = -1$.<br>Thus, the algebraic expression is $1 - i$."
    }
];

// App State Management
let state = {
    currentQuestionIndex: 0,
    userAnswers: Array(50).fill(null), // stores index of selected answer
    isAnswered: Array(50).fill(false)   // tracks if the question has been locked
};

// DOM References
const elements = {
    gridPartOne: document.getElementById('grid-part-one'),
    gridPartTwo: document.getElementById('grid-part-two'),
    questionTitle: document.getElementById('current-question-title'),
    questionSectionTag: document.getElementById('current-section-tag'),
    questionPointsBadge: document.getElementById('question-points-badge'),
    questionText: document.getElementById('question-text'),
    optionsContainer: document.getElementById('options-container'),
    explanationPanel: document.getElementById('explanation-panel'),
    feedbackBanner: document.getElementById('feedback-banner'),
    feedbackIcon: document.getElementById('feedback-icon'),
    feedbackMessage: document.getElementById('feedback-message'),
    explanationText: document.getElementById('explanation-text'),
    btnPrev: document.getElementById('btn-prev'),
    btnNext: document.getElementById('btn-next'),
    btnReset: document.getElementById('btn-reset'),
    statsScore: document.getElementById('stats-score'),
    statsProgress: document.getElementById('stats-progress'),
    globalProgress: document.getElementById('global-progress'),
    sidebar: document.getElementById('sidebar'),
    sidebarToggle: document.getElementById('sidebar-toggle'),
    
    // Results Modal elements
    resultsOverlay: document.getElementById('results-overlay'),
    resultsRingFill: document.getElementById('results-ring-fill'),
    resultsPercent: document.getElementById('results-percent'),
    resultsScoreFraction: document.getElementById('results-score-fraction'),
    resultsPart1: document.getElementById('results-part1'),
    resultsPart2: document.getElementById('results-part2'),
    resultsCorrectCount: document.getElementById('results-correct-count'),
    resultsIncorrectCount: document.getElementById('results-incorrect-count'),
    btnReviewExam: document.getElementById('btn-review-exam'),
    btnRestartExam: document.getElementById('btn-restart-exam')
};

// Initialize Application
function init() {
    loadProgress();
    generateNavigationGrid();
    renderCurrentQuestion();
    updateGlobalStats();
    setupEventListeners();
}

// Generate the 50 sidebar badges
function generateNavigationGrid() {
    elements.gridPartOne.innerHTML = '';
    elements.gridPartTwo.innerHTML = '';

    questions.forEach((q, idx) => {
        const badge = document.createElement('button');
        badge.className = 'q-badge';
        badge.id = `badge-${idx}`;
        badge.textContent = q.id;
        
        badge.addEventListener('click', () => {
            state.currentQuestionIndex = idx;
            renderCurrentQuestion();
            if (window.innerWidth <= 1024) {
                elements.sidebar.classList.remove('open');
            }
        });

        if (idx < 25) {
            elements.gridPartOne.appendChild(badge);
        } else {
            elements.gridPartTwo.appendChild(badge);
        }
        
        updateBadgeStyle(idx);
    });
}

// Update badges visual state depending on correctness and selection
function updateBadgeStyle(idx) {
    const badge = document.getElementById(`badge-${idx}`);
    if (!badge) return;

    badge.className = 'q-badge';
    const isCurrent = state.currentQuestionIndex === idx;
    const answered = state.isAnswered[idx];
    const selectedAns = state.userAnswers[idx];
    const correctAns = questions[idx].answer;

    if (answered) {
        const isCorrect = selectedAns === correctAns;
        if (isCorrect) {
            badge.classList.add(isCurrent ? 'answered-correct-active' : 'correct');
        } else {
            badge.classList.add(isCurrent ? 'answered-incorrect-active' : 'incorrect');
        }
    } else if (isCurrent) {
        badge.classList.add('active');
    }
}

// Render the active question on the screen
function renderCurrentQuestion() {
    const q = questions[state.currentQuestionIndex];
    
    // Update Header
    elements.questionTitle.textContent = `Question ${q.id} of 50`;
    elements.questionSectionTag.textContent = q.id <= 25 ? "PART ONE: TRUE / FALSE" : "PART TWO: MULTIPLE CHOICE";
    elements.questionPointsBadge.textContent = `${q.points} ${q.points === 1 ? 'Point' : 'Points'}`;

    // Update Question text
    elements.questionText.innerHTML = q.question;

    // Render Options
    elements.optionsContainer.innerHTML = '';
    if (q.type === 'TF') {
        elements.optionsContainer.className = "answers-grid two-cols";
    } else {
        elements.optionsContainer.className = "answers-grid";
    }

    // Set locked status class if answered
    if (state.isAnswered[state.currentQuestionIndex]) {
        elements.optionsContainer.classList.add('answered');
    } else {
        elements.optionsContainer.classList.remove('answered');
    }

    q.options.forEach((opt, idx) => {
        const card = document.createElement('div');
        card.className = 'option-card';
        if (state.userAnswers[state.currentQuestionIndex] === idx) {
            card.classList.add('selected');
        }

        // Apply corrective classes if locked
        if (state.isAnswered[state.currentQuestionIndex]) {
            if (idx === q.answer) {
                card.classList.add('correct');
            } else if (state.userAnswers[state.currentQuestionIndex] === idx) {
                card.classList.add('incorrect');
            }
        }

        const prefix = document.createElement('div');
        prefix.className = 'option-prefix';
        prefix.textContent = q.type === 'TF' ? (idx === 0 ? 'T' : 'F') : String.fromCharCode(65 + idx);

        const text = document.createElement('div');
        text.className = 'option-text';
        text.innerHTML = opt;

        card.appendChild(prefix);
        card.appendChild(text);

        card.addEventListener('click', () => handleOptionClick(idx));
        elements.optionsContainer.appendChild(card);
    });

    // Render Explanation if answered
    if (state.isAnswered[state.currentQuestionIndex]) {
        showExplanation();
    } else {
        elements.explanationPanel.classList.add('hidden');
    }

    // Update navigation buttons
    elements.btnPrev.disabled = state.currentQuestionIndex === 0;
    
    if (state.currentQuestionIndex === questions.length - 1) {
        elements.btnNext.innerHTML = `Finish Exam <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"></polyline></svg>`;
    } else {
        elements.btnNext.innerHTML = `Next <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>`;
    }

    // Refresh all badge styles to highlight active
    questions.forEach((_, idx) => updateBadgeStyle(idx));

    // Render LaTeX using KaTeX
    renderMath();
}

// Handle answer card selection
function handleOptionClick(optionIdx) {
    if (state.isAnswered[state.currentQuestionIndex]) return;

    state.userAnswers[state.currentQuestionIndex] = optionIdx;
    state.isAnswered[state.currentQuestionIndex] = true;

    saveProgress();
    renderCurrentQuestion();
    updateGlobalStats();
}

// Show feedback banner and math steps explanation
function showExplanation() {
    const q = questions[state.currentQuestionIndex];
    const selectedAns = state.userAnswers[state.currentQuestionIndex];
    const isCorrect = selectedAns === q.answer;

    // Set banner states
    if (isCorrect) {
        elements.feedbackBanner.className = 'feedback-banner correct';
        elements.feedbackIcon.innerHTML = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>`;
        elements.feedbackMessage.textContent = 'Correct Answer!';
    } else {
        elements.feedbackBanner.className = 'feedback-banner incorrect';
        elements.feedbackIcon.innerHTML = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>`;
        elements.feedbackMessage.textContent = `Incorrect. The correct answer was Option ${q.type === 'TF' ? (q.answer === 0 ? 'True' : 'False') : String.fromCharCode(65 + q.answer)}.`;
    }

    elements.explanationText.innerHTML = q.explanation;
    elements.explanationPanel.classList.remove('hidden');
}

// Render dynamic LaTeX equations
function renderMath() {
    if (window.renderMathInElement) {
        window.renderMathInElement(document.body, {
            delimiters: [
                { left: "$$", right: "$$", display: true },
                { left: "$", right: "$", display: false }
            ],
            throwOnError: false
        });
    }
}

// Calculate score, progress bar percentage, and counts
function updateGlobalStats() {
    let score = 0;
    let completedCount = 0;

    questions.forEach((q, idx) => {
        if (state.isAnswered[idx]) {
            completedCount++;
            if (state.userAnswers[idx] === q.answer) {
                score += q.points;
            }
        }
    });

    const completionPercent = Math.round((completedCount / questions.length) * 100);

    // Update UI labels
    elements.statsScore.textContent = `${score} / 100`;
    elements.statsProgress.textContent = `${completionPercent}%`;
    elements.globalProgress.style.width = `${completionPercent}%`;
}

// Go to next question, or trigger overlay at completion
function handleNextClick() {
    if (state.currentQuestionIndex < questions.length - 1) {
        state.currentQuestionIndex++;
        renderCurrentQuestion();
    } else {
        showResultsOverlay();
    }
}

// Go to previous question
function handlePrevClick() {
    if (state.currentQuestionIndex > 0) {
        state.currentQuestionIndex--;
        renderCurrentQuestion();
    }
}

// Compute metrics and render the summary statistics modal
function showResultsOverlay() {
    let score = 0;
    let part1Score = 0;
    let part2Score = 0;
    let correctCount = 0;
    let incorrectCount = 0;

    questions.forEach((q, idx) => {
        if (state.isAnswered[idx]) {
            const isCorrect = state.userAnswers[idx] === q.answer;
            if (isCorrect) {
                correctCount++;
                score += q.points;
                if (idx < 25) part1Score += q.points;
                else part2Score += q.points;
            } else {
                incorrectCount++;
            }
        } else {
            incorrectCount++; // Unanswered is counted as incorrect in final tally
        }
    });

    elements.resultsPercent.textContent = `${score}%`;
    elements.resultsScoreFraction.textContent = `${score} / 100 pts`;
    elements.resultsPart1.textContent = `${part1Score} / 25`;
    elements.resultsPart2.textContent = `${part2Score} / 75`;
    elements.resultsCorrectCount.textContent = `${correctCount} / 50`;
    elements.resultsIncorrectCount.textContent = `${incorrectCount} / 50`;

    // SVG Circular Ring offset animation
    const radius = 70;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (score / 100) * circumference;
    elements.resultsRingFill.style.strokeDasharray = `${circumference}`;
    elements.resultsRingFill.style.strokeDashoffset = `${offset}`;

    elements.resultsOverlay.classList.remove('hidden');
}

// Reset exam state
function handleRestartExam() {
    state.currentQuestionIndex = 0;
    state.userAnswers = Array(50).fill(null);
    state.isAnswered = Array(50).fill(false);
    
    saveProgress();
    elements.resultsOverlay.classList.add('hidden');
    init();
}

// LocalStorage Persistence
function saveProgress() {
    try {
        localStorage.setItem('ruinai18plus_exam_state', JSON.stringify(state));
    } catch (e) {
        console.error("Could not save progress to localStorage", e);
    }
}

function loadProgress() {
    try {
        const saved = localStorage.getItem('ruinai18plus_exam_state');
        if (saved) {
            const parsed = JSON.parse(saved);
            state = { ...state, ...parsed };
        }
    } catch (e) {
        console.error("Could not load progress from localStorage", e);
    }
}

// Event Listeners Setup
function setupEventListeners() {
    // Navigation controls
    elements.btnPrev.addEventListener('click', handlePrevClick);
    elements.btnNext.addEventListener('click', handleNextClick);
    
    // Reset control
    elements.btnReset.addEventListener('click', () => {
        if (confirm("Are you sure you want to reset all exam progress? This action cannot be undone.")) {
            handleRestartExam();
        }
    });

    // Results modal buttons
    elements.btnReviewExam.addEventListener('click', () => {
        elements.resultsOverlay.classList.add('hidden');
    });
    elements.btnRestartExam.addEventListener('click', handleRestartExam);

    // Sidebar drawer toggle on mobile
    elements.sidebarToggle.addEventListener('click', () => {
        elements.sidebar.classList.toggle('open');
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
        if (window.innerWidth <= 1024) {
            if (!elements.sidebar.contains(e.target) && !elements.sidebarToggle.contains(e.target)) {
                elements.sidebar.classList.remove('open');
            }
        }
    });
}

// Start Application on load
window.addEventListener('DOMContentLoaded', init);
