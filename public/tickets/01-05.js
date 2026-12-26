window.TICKETS = window.TICKETS || [];

window.TICKETS.push({
  id: 1,
  title: "Прямоугольная (декартова) система координат. Вывод формулы расстояния между точками на плоскости и деления отрезка в заданном отношении.",
  keywords: "декартова система координат ось абсцисс ординат орты радиус-вектор расстояние между точками теорема Пифагора деление отрезка в заданном отношении теорема Фалеса середина отрезка",
  html: String.raw`
    <div class="block block-def">
      <span class="block-label">Определение</span>
      <p><strong>Прямоугольная (декартова) система координат</strong> на плоскости задаётся двумя взаимно перпендикулярными направленными прямыми (осями) с общей точкой пересечения $O$ (началом координат) и общей единицей масштаба: горизонтальной осью абсцисс $Ox$ и вертикальной осью ординат $Oy$.</p>
      <p>Вдоль осей отложены единичные векторы (орты) $\vec{i}, \vec{j}$ ($|\vec{i}| = |\vec{j}| = 1$, $\vec{i} \perp \vec{j}$). Оси делят плоскость на четыре координатные четверти (квадранта).</p>
    </div>

    <p>Каждой точке $M$ плоскости ставится во взаимно однозначное соответствие упорядоченная пара действительных чисел $(x; y)$ — её координаты (проекции на оси $Ox$ и $Oy$). Радиус-вектор точки $M$ раскладывается по ортам следующим образом:</p>
    $$\overrightarrow{OM} = x\vec{i} + y\vec{j}.$$
    <p>Если заданы точки $M_1(x_1; y_1)$ и $M_2(x_2; y_2)$, то координаты вектора $\overrightarrow{M_1M_2}$ находятся через разность их радиус-векторов:</p>
    $$\overrightarrow{M_1M_2} = \overrightarrow{OM_2} - \overrightarrow{OM_1} = \{x_2 - x_1;\; y_2 - y_1\}.$$

    <h2>Разложение вектора по ортам и его координаты</h2>
    <p>Произвольный вектор $\vec{a}$ совместим с началом координат: $\vec{a} = \overrightarrow{OA}$. Опустим из точки $A$ перпендикуляры на оси $Ox$ и $Oy$, получив точки $A_1$ и $A_2$. Вектор раскладывается на составляющие по осям:</p>
    $$\vec{a} = \overrightarrow{OA} = \overrightarrow{OA_1} + \overrightarrow{OA_2} = \operatorname{сост}_{Ox}\vec{a} + \operatorname{сост}_{Oy}\vec{a} = x_a\vec{i} + y_a\vec{j},$$
    <p>где $x_a = \operatorname{пр}_{Ox}\vec{a}$ и $y_a = \operatorname{пр}_{Oy}\vec{a}$ — проекции вектора $\vec{a}$ на оси координат.</p>
    <p>Запись $\vec{a}\{x_a; y_a\} = \overrightarrow{OA}$ задаёт координаты вектора, а $A(x_a; y_a)$ — координаты точки.</p>

    <div class="svg-wrap">
      <svg viewBox="0 0 320 200" width="320" height="200" role="img" aria-label="Разложение вектора a по ортам i и j">
        <!-- Оси -->
        <line x1="28" y1="168" x2="292" y2="168" stroke="var(--text-muted)" stroke-width="1.2"/>
        <polygon points="292,168 284,164 284,172" fill="var(--text-muted)"/>
        <line x1="64" y1="186" x2="64" y2="18" stroke="var(--text-muted)" stroke-width="1.2"/>
        <polygon points="64,18 60,26 68,26" fill="var(--text-muted)"/>
        <text x="286" y="185" fill="var(--text-muted)" font-size="13">x</text>
        <text x="49" y="25" fill="var(--text-muted)" font-size="13">y</text>
        <text x="49" y="184" fill="var(--text-muted)" font-size="13">O</text>

        <!-- Проекции точки A -->
        <line x1="204" y1="58" x2="204" y2="168" stroke="var(--border-strong)" stroke-dasharray="4 3" stroke-width="1.1"/>
        <line x1="64" y1="58" x2="204" y2="58" stroke="var(--border-strong)" stroke-dasharray="4 3" stroke-width="1.1"/>

        <!-- Орты i и j -->
        <line x1="64" y1="168" x2="108" y2="168" stroke="var(--text)" stroke-width="2"/>
        <polygon points="108,168 100,164 100,172" fill="var(--text)"/>
        <text x="86" y="185" fill="var(--text)" font-size="12">i</text>
        <line x1="64" y1="168" x2="64" y2="124" stroke="var(--text)" stroke-width="2"/>
        <polygon points="64,124 60,132 68,132" fill="var(--text)"/>
        <text x="48" y="148" fill="var(--text)" font-size="12">j</text>

        <!-- Вектор a = OA -->
        <line x1="64" y1="168" x2="204" y2="58" stroke="var(--accent)" stroke-width="2.2"/>
        <polygon points="204,58 195,60 200,66" fill="var(--accent)"/>
        <text x="128" y="103" fill="var(--accent)" font-size="13">a</text>

        <!-- Точки -->
        <circle cx="204" cy="58" r="3.4" fill="var(--accent)"/>
        <circle cx="204" cy="168" r="2.6" fill="var(--text-muted)"/>
        <circle cx="64" cy="58" r="2.6" fill="var(--text-muted)"/>

        <!-- Подписи -->
        <text x="210" y="54" fill="var(--text)" font-size="12">A(xₐ; yₐ)</text>
        <text x="196" y="185" fill="var(--text-muted)" font-size="12">A₁</text>
        <text x="42" y="62" fill="var(--text-muted)" font-size="12">A₂</text>
      </svg>
      <div class="svg-caption">Разложение вектора $\vec{a} = \overrightarrow{OA} = \overrightarrow{OA_1} + \overrightarrow{OA_2} = x_a\vec{i} + y_a\vec{j}$</div>
    </div>

    <div class="block block-note">
      <span class="block-label">Свойства координат вектора</span>
      <ul>
        <li>Существует <strong>взаимно однозначное соответствие</strong> между упорядоченной парой чисел $(x_a; y_a)$ и вектором на плоскости.</li>
        <li><strong>Равные векторы имеют равные координаты.</strong></li>
      </ul>
    </div>

    <div class="svg-wrap">
      <svg viewBox="0 0 380 220" width="380" height="220" role="img" aria-label="Декартова система координат, расстояние между точками и деление отрезка">
        <!-- Оси координат -->
        <line x1="20" y1="180" x2="360" y2="180" stroke="var(--text-muted)" stroke-width="1.2"/>
        <polygon points="360,180 352,176 352,184" fill="var(--text-muted)"/>
        <line x1="50" y1="205" x2="50" y2="18" stroke="var(--text-muted)" stroke-width="1.2"/>
        <polygon points="50,18 46,26 54,26" fill="var(--text-muted)"/>
        <text x="355" y="198" fill="var(--text-muted)" font-size="13">x</text>
        <text x="34" y="26" fill="var(--text-muted)" font-size="13">y</text>
        <text x="36" y="196" fill="var(--text-muted)" font-size="13">O</text>

        <!-- Орты i и j -->
        <line x1="50" y1="180" x2="90" y2="180" stroke="var(--accent)" stroke-width="2"/>
        <polygon points="90,180 83,176 83,184" fill="var(--accent)"/>
        <text x="72" y="196" fill="var(--accent)" font-size="12">i</text>
        <line x1="50" y1="180" x2="50" y2="140" stroke="var(--accent)" stroke-width="2"/>
        <polygon points="50,140 46,147 54,147" fill="var(--accent)"/>
        <text x="35" y="158" fill="var(--accent)" font-size="12">j</text>

        <!-- Проекции на оси -->
        <line x1="120" y1="140" x2="120" y2="180" stroke="var(--border-strong)" stroke-dasharray="4 3" stroke-width="1"/>
        <line x1="50" y1="140" x2="120" y2="140" stroke="var(--border-strong)" stroke-dasharray="4 3" stroke-width="1"/>
        <line x1="300" y1="50" x2="300" y2="180" stroke="var(--border-strong)" stroke-dasharray="4 3" stroke-width="1"/>
        <line x1="50" y1="50" x2="300" y2="50" stroke="var(--border-strong)" stroke-dasharray="4 3" stroke-width="1"/>

        <!-- Прямоугольный треугольник M1 K M2 -->
        <line x1="120" y1="140" x2="300" y2="140" stroke="var(--text-muted)" stroke-width="1.3"/>
        <line x1="300" y1="140" x2="300" y2="50" stroke="var(--text-muted)" stroke-width="1.3"/>
        <polyline points="288,140 288,128 300,128" fill="none" stroke="var(--text-muted)" stroke-width="1"/>

        <!-- Отрезок M1 M2 -->
        <line x1="120" y1="140" x2="300" y2="50" stroke="var(--accent)" stroke-width="2"/>

        <!-- Точки -->
        <circle cx="120" cy="140" r="3.8" fill="var(--accent)"/>
        <circle cx="300" cy="50" r="3.8" fill="var(--accent)"/>
        <circle cx="192" cy="104" r="3.8" fill="var(--text)"/>
        <circle cx="300" cy="140" r="2.8" fill="var(--text-muted)"/>

        <!-- Подписи -->
        <text x="115" y="130" text-anchor="end" fill="var(--text)" font-size="12">M₁(x₁; y₁)</text>
        <text x="275" y="38" fill="var(--text)" font-size="12">M₂(x₂; y₂)</text>
        <text x="172" y="92" fill="var(--text)" font-size="12">M₀(x₀; y₀)</text>
        <text x="307" y="145" fill="var(--text-muted)" font-size="12">K</text>
        <text x="195" y="156" fill="var(--text-muted)" font-size="12">|x₂ − x₁|</text>
        <text x="308" y="100" fill="var(--text-muted)" font-size="12">|y₂ − y₁|</text>
        <text x="115" y="196" fill="var(--text-muted)" font-size="11">x₁</text>
        <text x="295" y="196" fill="var(--text-muted)" font-size="11">x₂</text>
        <text x="28" y="143" fill="var(--text-muted)" font-size="11">y₁</text>
        <text x="28" y="54" fill="var(--text-muted)" font-size="11">y₂</text>
      </svg>
      <div class="svg-caption">Прямоугольный треугольник $M_1KM_2$ и точка деления $M_0$ на отрезке $M_1M_2$</div>
    </div>

    <h2>Расстояние между двумя точками</h2>
    <div class="block block-thm">
      <span class="block-label">Формула расстояния</span>
      $$d = |M_1M_2| = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}.$$
    </div>

    <details class="proof">
      <summary>Вывод формулы расстояния между двумя точками</summary>
      <div class="proof-body">
        <p>Пусть на плоскости даны точки $M_1(x_1; y_1)$ и $M_2(x_2; y_2)$. Опустим из них перпендикуляры на оси координат и построим прямоугольный треугольник $M_1KM_2$ с катетами, параллельными осям $Ox$ и $Oy$.</p>
        <p>Длины катетов равны $|x_2 - x_1|$ и $|y_2 - y_1|$. По теореме Пифагора расстояние $d = |M_1M_2|$ равно длине гипотенузы (модулю вектора $\overrightarrow{M_1M_2}$):</p>
        $$d^2 = |x_2 - x_1|^2 + |y_2 - y_1|^2 = (x_2 - x_1)^2 + (y_2 - y_1)^2,$$
        $$d = |M_1M_2| = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}.$$
      </div>
    </details>

    <h2>Деление отрезка в заданном отношении</h2>
    <div class="block block-thm">
      <span class="block-label">Формулы координат точки деления</span>
      <p>Если точка $M_0(x_0; y_0)$ лежит на отрезке $M_1M_2$ и делит его в отношении $\lambda > 0$, то есть $\dfrac{|M_1M_0|}{|M_0M_2|} = \lambda$, то:</p>
      $$x_0 = \frac{x_1 + \lambda x_2}{1 + \lambda}, \qquad y_0 = \frac{y_1 + \lambda y_2}{1 + \lambda}.$$
    </div>

    <details class="proof">
      <summary>Вывод формулы деления отрезка в заданном отношении</summary>
      <div class="proof-body">
        <p>Пусть точка $M_0(x_0; y_0)$ лежит на отрезке $M_1M_2$ и делит его в заданном отношении $\lambda > 0$, то есть</p>
        $$\frac{|M_1M_0|}{|M_0M_2|} = \lambda.$$
        <p>Так как векторы $\overrightarrow{M_1M_0}\{x_0 - x_1;\; y_0 - y_1\}$ и $\overrightarrow{M_0M_2}\{x_2 - x_0;\; y_2 - y_0\}$ сонаправлены, выполняется векторное равенство $\overrightarrow{M_1M_0} = \lambda\overrightarrow{M_0M_2}$ (из теоремы Фалеса о пропорциональных отрезках на проекциях следует то же самое).</p>
        <p>Записывая это равенство в координатах, получаем:</p>
        $$x_0 - x_1 = \lambda(x_2 - x_0), \qquad y_0 - y_1 = \lambda(y_2 - y_0).$$
        <p>Раскрываем скобки в правых частях:</p>
        $$x_0 - x_1 = \lambda x_2 - \lambda x_0, \qquad y_0 - y_1 = \lambda y_2 - \lambda y_0.$$
        <p>Переносим слагаемые с $x_0$ и $y_0$ в левую часть, а $-x_1$ и $-y_1$ в правую:</p>
        $$x_0 + \lambda x_0 = x_1 + \lambda x_2, \qquad y_0 + \lambda y_0 = y_1 + \lambda y_2,$$
        $$x_0(1 + \lambda) = x_1 + \lambda x_2, \qquad y_0(1 + \lambda) = y_1 + \lambda y_2.$$
        <p>Так как $\lambda > 0$, то $1 + \lambda \ne 0$. Делим обе части каждого равенства на $1 + \lambda$ и получаем искомые формулы координат точки деления:</p>
        $$x_0 = \frac{x_1 + \lambda x_2}{1 + \lambda}, \qquad y_0 = \frac{y_1 + \lambda y_2}{1 + \lambda}.$$
      </div>
    </details>

    <div class="block block-example">
      <span class="block-label">Частный случай (середина отрезка)</span>
      <p>При $\lambda = 1$ точка $M_0$ является серединой отрезка $M_1M_2$, и её координаты равны:</p>
      $$x_0 = \frac{x_1 + x_2}{2}, \qquad y_0 = \frac{y_1 + y_2}{2}.$$
    </div>
  `
});

window.TICKETS.push({
  id: 2,
  title: "Понятие множества, заданного уравнением. Вывод уравнения прямой на плоскости; геометрический смысл коэффициентов в этом уравнении. Взаимное расположение прямых. Уравнение прямой, проходящей через две точки плоскости. Уравнение прямой, проходящей через одну точку плоскости, с заданным угловым коэффициентом.",
  keywords: "множество заданное уравнением общее уравнение прямой вектор нормали геометрический смысл коэффициентов взаимное расположение прямых угол параллельность перпендикулярность совпадение уравнение через две точки угловой коэффициент пучок прямых",
  html: String.raw`
    <div class="block block-def">
      <span class="block-label">Определение множества, заданного уравнением</span>
      <p>Уравнение вида $F(x, y) = 0$ называется <strong>уравнением линии (множества точек) $L$</strong> на плоскости, если:</p>
      <ol>
        <li>координаты $(x; y)$ любой точки $M \in L$ удовлетворяют уравнению $F(x, y) = 0$;</li>
        <li>координаты любой точки, не принадлежащей $L$, этому уравнению не удовлетворяют.</li>
      </ol>
    </div>

    <h2>Общее уравнение прямой и геометрический смысл коэффициентов</h2>
    <div class="block block-thm">
      <span class="block-label">Общее уравнение прямой</span>
      $$Ax + By + C = 0 \qquad (A^2 + B^2 \ne 0).$$
      <p><strong>Геометрический смысл коэффициентов:</strong></p>
      <ul>
        <li>$A$ и $B$ — координаты нормального вектора $\vec{N}\{A; B\} \perp l$;</li>
        <li>свободный член $C$ определяет расположение прямой относительно начала координат (если $C = 0$, прямая проходит через точку $(0; 0)$).</li>
      </ul>
    </div>

    <details class="proof">
      <summary>Вывод общего уравнения прямой</summary>
      <div class="proof-body">
        <p>Зададим прямую $l$ точкой $M_0(x_0; y_0) \in l$ и ненулевым нормальным вектором $\vec{N}\{A; B\}$, перпендикулярным прямой $l$. Возьмём произвольную текущую точку $M(x; y)$ на плоскости.</p>
        <p>Точка $M$ лежит на прямой $l$ тогда и только тогда, когда вектор $\overrightarrow{M_0M}\{x - x_0;\; y - y_0\}$ перпендикулярен вектору $\vec{N}$, то есть их скалярное произведение равно нулю:</p>
        $$(\vec{N}, \overrightarrow{M_0M}) = 0 \iff A(x - x_0) + B(y - y_0) = 0.$$
        <p>Раскроем скобки:</p>
        $$Ax - Ax_0 + By - By_0 = 0 \iff Ax + By + (-Ax_0 - By_0) = 0.$$
        <p>Обозначив $C = -Ax_0 - By_0$, получаем общее уравнение прямой:</p>
        $$Ax + By + C = 0 \qquad (A^2 + B^2 \ne 0).$$
      </div>
    </details>

    <div class="svg-wrap">
      <svg viewBox="0 0 380 220" width="380" height="220" role="img" aria-label="Прямая на плоскости, вектор нормали и угол наклона">
        <!-- Оси -->
        <line x1="20" y1="175" x2="360" y2="175" stroke="var(--text-muted)" stroke-width="1.2"/>
        <polygon points="360,175 352,171 352,179" fill="var(--text-muted)"/>
        <line x1="60" y1="208" x2="60" y2="18" stroke="var(--text-muted)" stroke-width="1.2"/>
        <polygon points="60,18 56,26 64,26" fill="var(--text-muted)"/>
        <text x="354" y="193" fill="var(--text-muted)" font-size="13">x</text>
        <text x="44" y="26" fill="var(--text-muted)" font-size="13">y</text>
        <text x="45" y="191" fill="var(--text-muted)" font-size="13">O</text>

        <!-- Прямая l -->
        <line x1="40" y1="205" x2="330" y2="31" stroke="var(--accent)" stroke-width="2"/>
        <text x="322" y="54" fill="var(--accent)" font-size="13">l</text>

        <!-- Вектор нормали N -->
        <line x1="150" y1="139" x2="114" y2="79" stroke="var(--text)" stroke-width="1.8"/>
        <polygon points="114,79 115,88 122,84" fill="var(--text)"/>
        <text x="122" y="80" fill="var(--text)" font-size="12">N{A; B}</text>

        <!-- Знак прямого угла -->
        <polyline points="159.4,133.3 153.7,123.9 144.3,129.6" fill="none" stroke="var(--text-muted)" stroke-width="1"/>

        <!-- Дуга угла наклона phi -->
        <path d="M 122 175 A 32 32 0 0 0 117.4 158.5" fill="none" stroke="var(--text-muted)" stroke-width="1.2"/>
        <text x="128" y="170" fill="var(--text-muted)" font-size="12">φ</text>

        <!-- Точки M0 и M -->
        <circle cx="150" cy="139" r="3.8" fill="var(--accent)"/>
        <text x="157" y="155" fill="var(--text)" font-size="12">M₀(x₀; y₀)</text>
        <circle cx="270" cy="67" r="3.8" fill="var(--accent)"/>
        <text x="242" y="56" fill="var(--text)" font-size="12">M(x; y)</text>
      </svg>
      <div class="svg-caption">Задание прямой $l$ точкой $M_0$ и нормальным вектором $\vec{N}\{A; B\}$; угол наклона $\varphi$</div>
    </div>

    <h2>Взаимное расположение двух прямых</h2>
    <p>Пусть даны прямые $l_1: A_1x + B_1y + C_1 = 0$ с нормалью $\vec{N}_1\{A_1; B_1\}$ и $l_2: A_2x + B_2y + C_2 = 0$ с нормалью $\vec{N}_2\{A_2; B_2\}$.</p>

    <div class="block block-thm">
      <span class="block-label">Случаи взаимного расположения и угол между прямыми</span>
      <ul>
        <li><strong>Точка пересечения:</strong> находится как решение системы уравнений прямых; единственное решение существует, если $\dfrac{A_1}{A_2} \ne \dfrac{B_1}{B_2}$.</li>
        <li><strong>Угол между прямыми:</strong> угол $\alpha$ между $l_1$ и $l_2$ равен углу между их нормалями $\vec{N}_1$ и $\vec{N}_2$:
          $$\cos \alpha = \frac{|(\vec{N}_1, \vec{N}_2)|}{|\vec{N}_1| \cdot |\vec{N}_2|} = \frac{|A_1A_2 + B_1B_2|}{\sqrt{A_1^2 + B_1^2} \cdot \sqrt{A_2^2 + B_2^2}}.$$
          Если прямые заданы с угловыми коэффициентами $k_1 = -\dfrac{A_1}{B_1}$ и $k_2 = -\dfrac{A_2}{B_2}$, то
          $$\operatorname{tg} \alpha = \left|\frac{k_2 - k_1}{1 + k_1 k_2}\right|.$$
        </li>
        <li><strong>Условие параллельности:</strong>
          $$l_1 \parallel l_2 \iff \vec{N}_1 \parallel \vec{N}_2 \iff \frac{A_1}{A_2} = \frac{B_1}{B_2} \quad (\text{или } k_1 = k_2).$$
          Если при этом $\dfrac{A_1}{A_2} = \dfrac{B_1}{B_2} = \dfrac{C_1}{C_2}$, прямые совпадают.
        </li>
        <li><strong>Условие перпендикулярности:</strong>
          $$l_1 \perp l_2 \iff \vec{N}_1 \perp \vec{N}_2 \iff (\vec{N}_1, \vec{N}_2) = 0 \iff A_1A_2 + B_1B_2 = 0 \quad (\text{или } k_1 k_2 = -1).$$
        </li>
      </ul>
    </div>

    <h2>Уравнение прямой, проходящей через две точки плоскости</h2>
    <div class="block block-thm">
      <span class="block-label">Уравнение прямой через две точки</span>
      $$\frac{x - x_1}{x_2 - x_1} = \frac{y - y_1}{y_2 - y_1}.$$
    </div>

    <details class="proof">
      <summary>Вывод уравнения прямой через две точки</summary>
      <div class="proof-body">
        <p>Пусть прямая проходит через точки $M_1(x_1; y_1)$ и $M_2(x_2; y_2)$. Для любой точки $M(x; y)$ прямой векторы $\overrightarrow{M_1M}\{x - x_1;\; y - y_1\}$ и $\overrightarrow{M_1M_2}\{x_2 - x_1;\; y_2 - y_1\}$ коллинеарны.</p>
        <p>Следовательно, их соответствующие координаты пропорциональны:</p>
        $$\frac{x - x_1}{x_2 - x_1} = \frac{y - y_1}{y_2 - y_1}.$$
      </div>
    </details>

    <h2>Уравнение прямой через точку с заданным угловым коэффициентом</h2>
    <div class="block block-def">
      <span class="block-label">Определение углового коэффициента</span>
      <p><strong>Угловым коэффициентом</strong> $k$ называется тангенс угла наклона прямой к положительному направлению оси $Ox$: $k = \operatorname{tg} \varphi$.</p>
    </div>

    <div class="block block-thm">
      <span class="block-label">Уравнение пучка прямых через точку $M_0(x_0; y_0)$</span>
      $$y - y_0 = k(x - x_0), \qquad \text{или} \qquad y = kx + b \quad (b = y_0 - kx_0).$$
    </div>

    <details class="proof">
      <summary>Вывод уравнения прямой через точку с угловым коэффициентом</summary>
      <div class="proof-body">
        <p>Если прямая не вертикальна ($B \ne 0$), из уравнения прямой через точку $M_0(x_0; y_0)$ с нормалью $\vec{N}\{A; B\}$:</p>
        $$A(x - x_0) + B(y - y_0) = 0$$
        <p>перенесём $A(x - x_0)$ в правую часть и разделим обе части на $B \ne 0$:</p>
        $$B(y - y_0) = -A(x - x_0) \implies y - y_0 = -\frac{A}{B}(x - x_0).$$
        <p>Обозначая $k = -\dfrac{A}{B}$, получаем уравнение пучка прямых через точку $M_0(x_0; y_0)$:</p>
        $$y - y_0 = k(x - x_0).$$
        <p>Раскрывая скобки и перенося $-y_0$ вправо, получаем уравнение прямой с угловым коэффициентом:</p>
        $$y = kx + (y_0 - kx_0) = kx + b, \qquad \text{где } b = y_0 - kx_0.$$
      </div>
    </details>
  `
});

window.TICKETS.push({
  id: 3,
  title: "Нормальное уравнение прямой. Расстояние от точки до прямой.",
  keywords: "нормальное уравнение прямой единичный вектор нормали нормирующий множитель приведение общего уравнения к нормальному виду отклонение расстояние от точки до прямой",
  html: String.raw`
    <h2>Нормальное уравнение прямой</h2>
    <div class="block block-thm">
      <span class="block-label">Нормальное уравнение прямой</span>
      $$x\cos \alpha + y\sin \alpha - p = 0 \qquad (p \ge 0),$$
      <p>где $p \ge 0$ — длина перпендикуляра $OP$, опущенного из начала координат $O$ на прямую $l$, а $\alpha$ — угол, который единичный вектор нормали $\vec{n}_0 = \dfrac{\overrightarrow{OP}}{|\overrightarrow{OP}|}$ образует с положительным направлением оси $Ox$.</p>
    </div>

    <details class="proof">
      <summary>Вывод нормального уравнения прямой</summary>
      <div class="proof-body">
        <p>Опустим из начала координат $O$ перпендикуляр $OP$ на прямую $l$. Обозначим его длину через $p \ge 0$, а угол, который единичный вектор нормали $\vec{n}_0 = \dfrac{\overrightarrow{OP}}{|\overrightarrow{OP}|}$ образует с положительным направлением оси $Ox$, через $\alpha$.</p>
        <p>Тогда единичный вектор нормали имеет координаты $\vec{n}_0\{\cos \alpha;\; \sin \alpha\}$, а точка $P$ (основание перпендикуляра) имеет координаты $(p\cos \alpha;\; p\sin \alpha)$.</p>
        <p>Для произвольной точки $M(x; y) \in l$ вектор $\overrightarrow{PM}\{x - p\cos \alpha;\; y - p\sin \alpha\}$ перпендикулярен $\vec{n}_0$, следовательно выполняется $(\vec{n}_0, \overrightarrow{PM}) = 0$:</p>
        $$\cos \alpha (x - p\cos \alpha) + \sin \alpha (y - p\sin \alpha) = 0.$$
        <p>Раскроем скобки и вынесем $-p$ за скобки:</p>
        $$x\cos \alpha - p\cos^2 \alpha + y\sin \alpha - p\sin^2 \alpha = 0,$$
        $$x\cos \alpha + y\sin \alpha - p(\cos^2 \alpha + \sin^2 \alpha) = 0.$$
        <p>Учитывая основное тригонометрическое тождество $\cos^2 \alpha + \sin^2 \alpha = 1$, получаем нормальное уравнение прямой:</p>
        $$x\cos \alpha + y\sin \alpha - p = 0 \qquad (p \ge 0).$$
      </div>
    </details>

    <div class="svg-wrap">
      <svg viewBox="0 0 380 220" width="380" height="220" role="img" aria-label="Нормальное уравнение прямой и расстояние от точки до прямой">
        <!-- Оси -->
        <line x1="20" y1="180" x2="360" y2="180" stroke="var(--text-muted)" stroke-width="1.2"/>
        <polygon points="360,180 352,176 352,184" fill="var(--text-muted)"/>
        <line x1="60" y1="208" x2="60" y2="16" stroke="var(--text-muted)" stroke-width="1.2"/>
        <polygon points="60,16 56,24 64,24" fill="var(--text-muted)"/>
        <text x="354" y="198" fill="var(--text-muted)" font-size="13">x</text>
        <text x="44" y="24" fill="var(--text-muted)" font-size="13">y</text>
        <text x="45" y="196" fill="var(--text-muted)" font-size="13">O</text>

        <!-- Прямая l -->
        <line x1="74" y1="32" x2="200" y2="200" stroke="var(--accent)" stroke-width="2"/>
        <text x="180" y="196" fill="var(--accent)" font-size="13">l</text>

        <!-- Параллельная прямая через M0 -->
        <line x1="144" y1="17" x2="258" y2="169" stroke="var(--text-muted)" stroke-dasharray="5 4" stroke-width="1.3"/>

        <!-- Перпендикуляр OP и продолжение до P' -->
        <line x1="60" y1="180" x2="140" y2="120" stroke="var(--text)" stroke-width="1.4"/>
        <line x1="140" y1="120" x2="192" y2="81" stroke="var(--accent)" stroke-dasharray="4 3" stroke-width="1.4"/>

        <!-- Единичный вектор n0 -->
        <line x1="60" y1="180" x2="100" y2="150" stroke="var(--accent)" stroke-width="2.4"/>
        <polygon points="100,150 91,152 96,158" fill="var(--accent)"/>
        <text x="74" y="152" fill="var(--accent)" font-size="12">n₀</text>

        <!-- Угол alpha -->
        <path d="M 94 180 A 34 34 0 0 0 87.2 159.6" fill="none" stroke="var(--text-muted)" stroke-width="1.2"/>
        <text x="100" y="173" fill="var(--text-muted)" font-size="12">α</text>

        <!-- Знак прямого угла в P -->
        <polyline points="132,126 138,134 146,128" fill="none" stroke="var(--text-muted)" stroke-width="1"/>

        <!-- Точки P и M0 -->
        <circle cx="140" cy="120" r="3.5" fill="var(--text)"/>
        <text x="114" y="116" fill="var(--text)" font-size="12">P</text>
        <text x="100" y="132" fill="var(--text-muted)" font-size="12">p</text>
        <text x="160" y="96" fill="var(--accent)" font-size="12">δ</text>

        <circle cx="216" cy="113" r="3.8" fill="var(--accent)"/>
        <text x="224" y="116" fill="var(--text)" font-size="12">M₀(x₀; y₀)</text>
      </svg>
      <div class="svg-caption">Перпендикуляр $OP$ длины $p$, единичная нормаль $\vec{n}_0$ и отклонение $\delta$ точки $M_0$ от прямой $l$</div>
    </div>

    <h2>Приведение общего уравнения прямой к нормальному виду</h2>
    <div class="block block-thm">
      <span class="block-label">Нормирующий множитель</span>
      <p>Чтобы перейти от общего уравнения $Ax + By + C = 0$ к нормальному виду, нужно умножить его на нормирующий множитель $\mu$:</p>
      $$\mu = \frac{\pm 1}{\sqrt{A^2 + B^2}},$$
      <p>где знак $\mu$ выбирается противоположным знаку $C$ (чтобы свободный член $\mu C = -p$ был неположительным). Если $C = 0$, знак выбирается произвольно.</p>
    </div>

    <h2>Расстояние от точки до прямой</h2>
    <div class="block block-thm">
      <span class="block-label">Формула расстояния от точки $M_0(x_0; y_0)$ до прямой $l$</span>
      $$d = |\delta| = |x_0\cos \alpha + y_0\sin \alpha - p| = \frac{|Ax_0 + By_0 + C|}{\sqrt{A^2 + B^2}}.$$
    </div>

    <details class="proof">
      <summary>Вывод формулы расстояния от точки до прямой</summary>
      <div class="proof-body">
        <p>Пусть дана точка $M_0(x_0; y_0)$ и прямая $l: x\cos \alpha + y\sin \alpha - p = 0$. Проведём через $M_0$ прямую, параллельную $l$.</p>
        <p>Длина перпендикуляра из начала координат $O$ на новую прямую равна $p + \delta$, где $\delta$ — отклонение точки $M_0$ от $l$ (положительное, если $M_0$ и $O$ лежат по разные стороны от $l$, и отрицательное, если по одну сторону).</p>
        <p>Поскольку точка $M_0(x_0; y_0)$ лежит на новой прямой с тем же единичным вектором нормали $\vec{n}_0\{\cos \alpha;\; \sin \alpha\}$, её координаты удовлетворяют уравнению этой прямой:</p>
        $$x_0\cos \alpha + y_0\sin \alpha - (p + \delta) = 0.$$
        <p>Выражая отклонение $\delta$, получаем:</p>
        $$\delta = x_0\cos \alpha + y_0\sin \alpha - p.$$
        <p>Расстояние от точки $M_0$ до прямой $l$ равно модулю отклонения $d = |\delta|$:</p>
        $$d = |x_0\cos \alpha + y_0\sin \alpha - p|.$$
        <p>Если прямая задана общим уравнением $Ax + By + C = 0$, то после умножения на нормирующий множитель $\mu = \dfrac{\pm 1}{\sqrt{A^2 + B^2}}$ имеем $x_0\cos\alpha + y_0\sin\alpha - p = \mu(Ax_0 + By_0 + C)$, откуда:</p>
        $$d = |\mu(Ax_0 + By_0 + C)| = \frac{|Ax_0 + By_0 + C|}{\sqrt{A^2 + B^2}}.$$
      </div>
    </details>
  `
});

window.TICKETS.push({
  id: 4,
  title: "Определения и вывод канонических уравнений эллипса, гиперболы и параболы.",
  keywords: "эллипс гипербола парабола фокусы директриса параметр параболы каноническое уравнение вывод полуоси",
  html: String.raw`
    <h2>1. Эллипс</h2>
    <div class="block block-def">
      <span class="block-label">Определение эллипса</span>
      <p><strong>Эллипсом</strong> называется множество точек плоскости, сумма расстояний от каждой из которых до двух фиксированных точек $F_1$ и $F_2$ (фокусов) есть величина постоянная, равная $2a$ ($2a > |F_1F_2| = 2c$).</p>
    </div>

    <div class="block block-thm">
      <span class="block-label">Каноническое уравнение эллипса</span>
      $$\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1, \qquad \text{где } b^2 = a^2 - c^2 > 0.$$
    </div>

    <details class="proof">
      <summary>Вывод канонического уравнения эллипса</summary>
      <div class="proof-body">
        <p>Поместим фокусы на оси $Ox$ симметрично относительно начала координат: $F_1(-c; 0)$, $F_2(c; 0)$. Для произвольной точки $M(x; y)$ эллипса условие $|F_1M| + |F_2M| = 2a$ записывается в координатах как:</p>
        $$\sqrt{(x + c)^2 + y^2} + \sqrt{(x - c)^2 + y^2} = 2a.$$
        <p>Перенесём второй корень в правую часть:</p>
        $$\sqrt{(x + c)^2 + y^2} = 2a - \sqrt{(x - c)^2 + y^2}.$$
        <p>Возведём обе части в квадрат:</p>
        $$(x + c)^2 + y^2 = 4a^2 - 4a\sqrt{(x - c)^2 + y^2} + (x - c)^2 + y^2.$$
        <p>Раскроем квадраты $(x + c)^2$ и $(x - c)^2$:</p>
        $$x^2 + 2cx + c^2 + y^2 = 4a^2 - 4a\sqrt{(x - c)^2 + y^2} + x^2 - 2cx + c^2 + y^2.$$
        <p>Сократим одинаковые слагаемые $x^2$, $c^2$, $y^2$ в обеих частях и перенесём слагаемое с корнем влево, а $2cx$ вправо:</p>
        $$4a\sqrt{(x - c)^2 + y^2} = 4a^2 - 4cx.$$
        <p>Разделим обе части равенства на $4$:</p>
        $$a\sqrt{(x - c)^2 + y^2} = a^2 - cx.$$
        <p>Возведём обе части в квадрат ещё раз:</p>
        $$a^2\bigl((x - c)^2 + y^2\bigr) = (a^2 - cx)^2,$$
        $$a^2(x^2 - 2cx + c^2 + y^2) = a^4 - 2a^2cx + c^2x^2,$$
        $$a^2x^2 - 2a^2cx + a^2c^2 + a^2y^2 = a^4 - 2a^2cx + c^2x^2.$$
        <p>Сократим $-2a^2cx$ и сгруппируем слагаемые с $x^2$ и $y^2$ в левой части, а постоянные слагаемые — в правой:</p>
        $$(a^2 - c^2)x^2 + a^2y^2 = a^4 - a^2c^2 = a^2(a^2 - c^2).$$
        <p>Так как $a > c$, обозначим $b^2 = a^2 - c^2 > 0$. Уравнение примет вид:</p>
        $$b^2x^2 + a^2y^2 = a^2b^2.$$
        <p>Разделим обе части на $a^2b^2$:</p>
        $$\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1.$$
      </div>
    </details>

    <h2>2. Гипербола</h2>
    <div class="block block-def">
      <span class="block-label">Определение гиперболы</span>
      <p><strong>Гиперболой</strong> называется множество точек плоскости, модуль разности расстояний от каждой из которых до двух фокусов $F_1(-c; 0)$ и $F_2(c; 0)$ есть величина постоянная, равная $2a$ ($0 < 2a < 2c$).</p>
    </div>

    <div class="block block-thm">
      <span class="block-label">Каноническое уравнение гиперболы</span>
      $$\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1, \qquad \text{где } b^2 = c^2 - a^2 > 0.$$
    </div>

    <details class="proof">
      <summary>Вывод канонического уравнения гиперболы</summary>
      <div class="proof-body">
        <p>Условие $\bigl||F_1M| - |F_2M|\bigr| = 2a$ для точки $M(x; y)$ и фокусов $F_1(-c; 0)$, $F_2(c; 0)$ имеет вид:</p>
        $$\sqrt{(x + c)^2 + y^2} - \sqrt{(x - c)^2 + y^2} = \pm 2a.$$
        <p>Перенесём второй корень в правую часть:</p>
        $$\sqrt{(x + c)^2 + y^2} = \pm 2a + \sqrt{(x - c)^2 + y^2}.$$
        <p>Возведём обе части в квадрат:</p>
        $$(x + c)^2 + y^2 = 4a^2 \pm 4a\sqrt{(x - c)^2 + y^2} + (x - c)^2 + y^2.$$
        <p>Раскроем квадраты $(x + c)^2$ и $(x - c)^2$:</p>
        $$x^2 + 2cx + c^2 + y^2 = 4a^2 \pm 4a\sqrt{(x - c)^2 + y^2} + x^2 - 2cx + c^2 + y^2.$$
        <p>Сократим одинаковые слагаемые $x^2$, $c^2$, $y^2$ и перенесём $4a^2$ и $-2cx$ в левую часть:</p>
        $$4cx - 4a^2 = \pm 4a\sqrt{(x - c)^2 + y^2}.$$
        <p>Разделим обе части на $4$:</p>
        $$cx - a^2 = \pm a\sqrt{(x - c)^2 + y^2}.$$
        <p>Возведём обе части в квадрат ещё раз:</p>
        $$(cx - a^2)^2 = a^2\bigl((x - c)^2 + y^2\bigr),$$
        $$c^2x^2 - 2a^2cx + a^4 = a^2(x^2 - 2cx + c^2 + y^2),$$
        $$c^2x^2 - 2a^2cx + a^4 = a^2x^2 - 2a^2cx + a^2c^2 + a^2y^2.$$
        <p>Сократим $-2a^2cx$ и сгруппируем слагаемые с $x^2$ и $y^2$ в левой части, а постоянные слагаемые — в правой:</p>
        $$(c^2 - a^2)x^2 - a^2y^2 = a^2c^2 - a^4 = a^2(c^2 - a^2).$$
        <p>Так как $c > a$, вводим обозначение $b^2 = c^2 - a^2 > 0$. Уравнение принимает вид:</p>
        $$b^2x^2 - a^2y^2 = a^2b^2.$$
        <p>Делим обе части на $a^2b^2$:</p>
        $$\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1.$$
      </div>
    </details>

    <h2>3. Парабола</h2>
    <div class="block block-def">
      <span class="block-label">Определение параболы</span>
      <p><strong>Параболой</strong> называется множество точек плоскости, равноудалённых от фиксированной точки $F$ (фокуса) и фиксированной прямой $d$ (директрисы), не проходящей через $F$.</p>
    </div>

    <div class="block block-thm">
      <span class="block-label">Каноническое уравнение параболы</span>
      $$y^2 = 2px \qquad (p > 0),$$
      <p>где $p > 0$ — расстояние от фокуса $F\left(\dfrac{p}{2}; 0\right)$ до директрисы $x = -\dfrac{p}{2}$ (параметр параболы).</p>
    </div>

    <details class="proof">
      <summary>Вывод канонического уравнения параболы</summary>
      <div class="proof-body">
        <p>Пусть $p > 0$ — расстояние от фокуса до директрисы (параметр параболы). Выберем систему координат так, чтобы фокус имел координаты $F\left(\dfrac{p}{2}; 0\right)$, а директриса $d$ задавалась уравнением $x = -\dfrac{p}{2}$.</p>
        <p>Для произвольной точки $M(x; y)$ условие равенства расстояний $|FM| = \rho(M, d)$ даёт:</p>
        $$\sqrt{\left(x - \frac{p}{2}\right)^2 + y^2} = \left|x + \frac{p}{2}\right|.$$
        <p>Возводим обе части в квадрат:</p>
        $$\left(x - \frac{p}{2}\right)^2 + y^2 = \left(x + \frac{p}{2}\right)^2,$$
        $$x^2 - px + \frac{p^2}{4} + y^2 = x^2 + px + \frac{p^2}{4}.$$
        <p>Сокращаем $x^2$ и $\dfrac{p^2}{4}$ в обеих частях и переносим $-px$ в правую часть:</p>
        $$y^2 = 2px.$$
      </div>
    </details>

    <div class="svg-grid">
      <div class="svg-wrap">
        <svg viewBox="0 0 240 165" width="240" height="165" role="img" aria-label="Фокальное определение эллипса">
          <line x1="16" y1="85" x2="224" y2="85" stroke="var(--border-strong)" stroke-width="1"/> <polygon points="224,85 217,82 217,88" fill="var(--border-strong)"/> <text x="216" y="99" fill="var(--text-muted)" font-size="11">x</text>
          <line x1="120" y1="150" x2="120" y2="18" stroke="var(--border-strong)" stroke-width="1"/> <polygon points="120,18 117,25 123,25" fill="var(--border-strong)"/> <text x="106" y="26" fill="var(--text-muted)" font-size="11">y</text>
          <ellipse cx="120" cy="85" rx="80" ry="50" fill="none" stroke="var(--accent)" stroke-width="1.8"/>
          <line x1="57.6" y1="85" x2="165.9" y2="44" stroke="var(--text-muted)" stroke-dasharray="3 2" stroke-width="1.2"/>
          <line x1="182.4" y1="85" x2="165.9" y2="44" stroke="var(--text-muted)" stroke-dasharray="3 2" stroke-width="1.2"/>
          <circle cx="57.6" cy="85" r="3" fill="var(--text)"/>
          <circle cx="182.4" cy="85" r="3" fill="var(--text)"/>
          <circle cx="165.9" cy="44" r="3.4" fill="var(--accent)"/>
          <text x="48" y="101" fill="var(--text-muted)" font-size="11">F₁</text>
          <text x="176" y="101" fill="var(--text-muted)" font-size="11">F₂</text>
          <text x="170" y="39" fill="var(--text)" font-size="11">M</text>
        </svg>
        <div class="svg-caption">Эллипс: $|F_1M| + |F_2M| = 2a$</div>
      </div>

      <div class="svg-wrap">
        <svg viewBox="0 0 240 165" width="240" height="165" role="img" aria-label="Фокальное определение гиперболы">
          <line x1="16" y1="85" x2="224" y2="85" stroke="var(--border-strong)" stroke-width="1"/> <polygon points="224,85 217,82 217,88" fill="var(--border-strong)"/> <text x="216" y="99" fill="var(--text-muted)" font-size="11">x</text>
          <line x1="120" y1="150" x2="120" y2="18" stroke="var(--border-strong)" stroke-width="1"/> <polygon points="120,18 117,25 123,25" fill="var(--border-strong)"/> <text x="106" y="26" fill="var(--text-muted)" font-size="11">y</text>
          <path d="M 191.8 27.3 Q 158 62 158 85 Q 158 108 191.8 142.7" fill="none" stroke="var(--accent)" stroke-width="1.8"/>
          <path d="M 48.2 27.3 Q 82 62 82 85 Q 82 108 48.2 142.7" fill="none" stroke="var(--accent)" stroke-width="1.8"/>
          <line x1="67.7" y1="85" x2="172.6" y2="50.6" stroke="var(--text-muted)" stroke-dasharray="3 2" stroke-width="1.2"/>
          <line x1="172.3" y1="85" x2="172.6" y2="50.6" stroke="var(--text-muted)" stroke-dasharray="3 2" stroke-width="1.2"/>
          <circle cx="67.7" cy="85" r="3" fill="var(--text)"/>
          <circle cx="172.3" cy="85" r="3" fill="var(--text)"/>
          <circle cx="172.6" cy="50.6" r="3.4" fill="var(--accent)"/>
          <text x="58" y="101" fill="var(--text-muted)" font-size="11">F₁</text>
          <text x="168" y="101" fill="var(--text-muted)" font-size="11">F₂</text>
          <text x="177" y="48" fill="var(--text)" font-size="11">M</text>
        </svg>
        <div class="svg-caption">Гипербола: $\bigl||F_1M| - |F_2M|\bigr| = 2a$</div>
      </div>

      <div class="svg-wrap">
        <svg viewBox="0 0 240 165" width="240" height="165" role="img" aria-label="Фокальное определение параболы">
          <line x1="16" y1="85" x2="224" y2="85" stroke="var(--border-strong)" stroke-width="1"/> <polygon points="224,85 217,82 217,88" fill="var(--border-strong)"/> <text x="216" y="99" fill="var(--text-muted)" font-size="11">x</text>
          <line x1="92" y1="150" x2="92" y2="18" stroke="var(--border-strong)" stroke-width="1"/> <polygon points="92,18 89,25 95,25" fill="var(--border-strong)"/> <text x="97" y="26" fill="var(--text-muted)" font-size="11">y</text>
          <!-- Директриса x = -p/2 -->
          <line x1="76" y1="18" x2="76" y2="152" stroke="var(--text-muted)" stroke-dasharray="4 3" stroke-width="1.3"/>
          <text x="59" y="30" fill="var(--text-muted)" font-size="11">d</text>
          <!-- Точная парабола y^2 = 2px -->
          <path d="M 156 21 Q 28 85 156 149" fill="none" stroke="var(--accent)" stroke-width="1.8"/>
          <!-- Отрезки FM и M-d равной длины 52 -->
          <line x1="108" y1="85" x2="128" y2="37" stroke="var(--text-muted)" stroke-dasharray="3 2" stroke-width="1.2"/>
          <line x1="76" y1="37" x2="128" y2="37" stroke="var(--text-muted)" stroke-dasharray="3 2" stroke-width="1.2"/>
          <circle cx="108" cy="85" r="3" fill="var(--text)"/>
          <circle cx="128" cy="37" r="3.4" fill="var(--accent)"/>
          <text x="106" y="101" fill="var(--text-muted)" font-size="11">F</text>
          <text x="133" y="52" fill="var(--text)" font-size="11">M</text>
        </svg>
        <div class="svg-caption">Парабола: $|FM| = \rho(M, d)$</div>
      </div>
    </div>
  `
});

window.TICKETS.push({
  id: 5,
  title: "Типы кривых второго порядка, их основные свойства.",
  keywords: "кривые второго порядка общее уравнение эллиптический тип эллипс окружность гиперболический тип гипербола асимптоты параболический тип парабола эксцентриситет полуоси вершины вырожденные случаи",
  html: String.raw`
    <div class="block block-def">
      <span class="block-label">Общее уравнение кривой второго порядка</span>
      $$a_{11}x^2 + 2a_{12}xy + a_{22}y^2 + 2a_{13}x + 2a_{23}y + a_{33} = 0,$$
      <p>где не все старшие коэффициенты $a_{11}, a_{12}, a_{22}$ одновременно равны нулю.</p>
    </div>

    <div class="block block-note">
      <span class="block-label">Вырожденные и невырожденные случаи</span>
      <p>Помимо <strong>вырожденных случаев</strong> (пустое множество, точка, пара прямых), существуют три основных типа <strong>невырожденных</strong> кривых второго порядка: эллиптический, гиперболический и параболический.</p>
    </div>

    <h2>1. Эллиптический тип — эллипс $\dfrac{x^2}{a^2} + \dfrac{y^2}{b^2} = 1$</h2>
    <div class="block block-thm">
      <span class="block-label">Основные свойства эллипса</span>
      <ul>
        <li>Ограниченная замкнутая кривая ($|x| \le a$, $|y| \le b$), симметричная относительно осей $Ox$, $Oy$ и начала координат.</li>
        <li>$a, b$ — большая и малая полуоси; вершины: $(\pm a; 0)$, $(0; \pm b)$.</li>
        <li>Эксцентриситет $\varepsilon = \dfrac{c}{a} < 1$ характеризует степень сжатия эллипса.</li>
      </ul>
    </div>
    <div class="block block-example">
      <span class="block-label">Частный случай</span>
      <p>При $a = b$ имеем окружность $x^2 + y^2 = a^2$ с эксцентриситетом $\varepsilon = 0$.</p>
    </div>

    <h2>2. Гиперболический тип — гипербола $\dfrac{x^2}{a^2} - \dfrac{y^2}{b^2} = 1$</h2>
    <div class="block block-thm">
      <span class="block-label">Основные свойства гиперболы</span>
      <ul>
        <li>Состоит из двух бесконечных ветвей ($|x| \ge a$), симметричных относительно осей $Ox$, $Oy$ и начала координат.</li>
        <li>$a$ — действительная полуось (вершины $(\pm a; 0)$), $b$ — мнимая полуось.</li>
        <li>Эксцентриситет $\varepsilon = \dfrac{c}{a} > 1$.</li>
        <li>Имеет две наклонные асимптоты $y = \pm \dfrac{b}{a}x$, к которым ветви гиперболы неограниченно приближаются при $|x| \to \infty$.</li>
      </ul>
    </div>

    <h2>3. Параболический тип — парабола $y^2 = 2px$ ($p > 0$)</h2>
    <div class="block block-thm">
      <span class="block-label">Основные свойства параболы</span>
      <ul>
        <li>Незамкнутая кривая с одной осью симметрии ($Ox$) и вершиной в $(0; 0)$, целиком лежащая в полуплоскости $x \ge 0$.</li>
        <li>Эксцентриситет $\varepsilon = 1$.</li>
        <li>Другие канонические положения: $y^2 = -2px$, $x^2 = 2py$, $x^2 = -2py$.</li>
      </ul>
    </div>

    <div class="svg-grid">
      <div class="svg-wrap">
        <svg viewBox="0 0 240 165" width="240" height="165" role="img" aria-label="Свойства эллипса">
          <line x1="16" y1="85" x2="224" y2="85" stroke="var(--text-muted)" stroke-width="1"/> <polygon points="224,85 217,82 217,88" fill="var(--text-muted)"/> <text x="216" y="100" fill="var(--text-muted)" font-size="11">x</text>
          <line x1="120" y1="152" x2="120" y2="16" stroke="var(--text-muted)" stroke-width="1"/> <polygon points="120,16 117,23 123,23" fill="var(--text-muted)"/> <text x="108" y="24" fill="var(--text-muted)" font-size="11">y</text>
          <ellipse cx="120" cy="85" rx="76" ry="46" fill="none" stroke="var(--accent)" stroke-width="1.8"/>
          <circle cx="44" cy="85" r="3" fill="var(--text)"/>
          <circle cx="196" cy="85" r="3" fill="var(--text)"/>
          <circle cx="120" cy="39" r="3" fill="var(--text)"/>
          <circle cx="120" cy="131" r="3" fill="var(--text)"/>
          <text x="27" y="100" fill="var(--text-muted)" font-size="11">−a</text>
          <text x="200" y="100" fill="var(--text-muted)" font-size="11">a</text>
          <text x="126" y="36" fill="var(--text-muted)" font-size="11">b</text>
          <text x="125" y="144" fill="var(--text-muted)" font-size="11">−b</text>
        </svg>
        <div class="svg-caption">Эллипс ($\varepsilon < 1$)</div>
      </div>

      <div class="svg-wrap">
        <svg viewBox="0 0 240 165" width="240" height="165" role="img" aria-label="Свойства гиперболы и асимптоты">
          <line x1="16" y1="85" x2="224" y2="85" stroke="var(--text-muted)" stroke-width="1"/> <polygon points="224,85 217,82 217,88" fill="var(--text-muted)"/> <text x="216" y="100" fill="var(--text-muted)" font-size="11">x</text>
          <line x1="120" y1="152" x2="120" y2="16" stroke="var(--text-muted)" stroke-width="1"/> <polygon points="120,16 117,23 123,23" fill="var(--text-muted)"/> <text x="108" y="24" fill="var(--text-muted)" font-size="11">y</text>
          <!-- Основной прямоугольник и асимптоты -->
          <rect x="82" y="55" width="76" height="60" fill="none" stroke="var(--border-strong)" stroke-dasharray="3 3" stroke-width="1"/>
          <line x1="30" y1="156" x2="210" y2="14" stroke="var(--text-muted)" stroke-dasharray="5 3" stroke-width="1.1"/>
          <line x1="30" y1="14" x2="210" y2="156" stroke="var(--text-muted)" stroke-dasharray="5 3" stroke-width="1.1"/>
          <!-- Ветви гиперболы -->
          <path d="M 201.7 27.9 Q 158 62 158 85 Q 158 108 201.7 142.1" fill="none" stroke="var(--accent)" stroke-width="1.8"/>
          <path d="M 38.3 27.9 Q 82 62 82 85 Q 82 108 38.3 142.1" fill="none" stroke="var(--accent)" stroke-width="1.8"/>
          <circle cx="82" cy="85" r="3" fill="var(--text)"/>
          <circle cx="158" cy="85" r="3" fill="var(--text)"/>
          <text x="72" y="100" text-anchor="end" fill="var(--text-muted)" font-size="11">−a</text>
          <text x="168" y="100" fill="var(--text-muted)" font-size="11">a</text>
          <text x="125" y="52" fill="var(--text-muted)" font-size="11">b</text>
          <text x="124" y="126" fill="var(--text-muted)" font-size="11">−b</text>
        </svg>
        <div class="svg-caption">Гипербола ($\varepsilon > 1$, асимптоты $y = \pm \frac{b}{a}x$)</div>
      </div>

      <div class="svg-wrap">
        <svg viewBox="0 0 240 165" width="240" height="165" role="img" aria-label="Свойства параболы">
          <line x1="24" y1="85" x2="220" y2="85" stroke="var(--text-muted)" stroke-width="1.2"/> <polygon points="220,85 213,82 213,88" fill="var(--text-muted)"/>
          <line x1="65" y1="152" x2="65" y2="16" stroke="var(--text-muted)" stroke-width="1"/> <polygon points="65,16 62,23 68,23" fill="var(--text-muted)"/>
          <path d="M 163 29 Q -33 85 163 141" fill="none" stroke="var(--accent)" stroke-width="1.8"/>
          <circle cx="65" cy="85" r="3.2" fill="var(--text)"/>
          <text x="38" y="100" fill="var(--text-muted)" font-size="11">(0; 0)</text>
          <text x="206" y="79" fill="var(--text-muted)" font-size="11">x</text>
          <text x="52" y="25" fill="var(--text-muted)" font-size="11">y</text>
        </svg>
        <div class="svg-caption">Парабола ($y^2 = 2px$, $\varepsilon = 1$)</div>
      </div>
    </div>
  `
});