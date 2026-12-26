window.TICKETS = window.TICKETS || [];

window.TICKETS.push({
  id: 6,
  title: "Полярная система координат и ее связь с декартовой. Преобразование декартовых координат при параллельном переносе и повороте осей координат.",
  keywords: "полярная система координат полюс полярная ось полярный радиус полярный угол связь с декартовой параллельный перенос поворот осей координат",
  html: String.raw`
    <h2>Полярная система координат</h2>
    <div class="block block-def">
      <span class="block-label">Определение</span>
      <p><strong>Полярная система координат</strong> задаётся на плоскости точкой $O$ (полюсом) и исходящим из неё лучом $Op$ (полярной осью). Положение любой точки $M$ определяется двумя числами $(r; \varphi)$:</p>
      <ul>
        <li>$r = |OM| \ge 0$ — <strong>полярный радиус</strong> (расстояние от полюса до точки);</li>
        <li>$\varphi$ — <strong>полярный угол</strong> между полярной осью $Op$ и лучом $OM$ (отсчитывается против часовой стрелки, обычно $\varphi \in [0; 2\pi)$ или $(-\pi; \pi]$).</li>
      </ul>
      <p>Для полюса $r = 0$, а угол $\varphi$ не определён.</p>
    </div>

    <h2>Связь полярной системы с декартовой</h2>
    <div class="block block-thm">
      <span class="block-label">Формулы связи</span>
      <p>Если полюс совпадает с началом координат $O(0; 0)$, а полярная ось — с положительной полуосью $Ox$, то:</p>
      $$x = r\cos\varphi, \qquad y = r\sin\varphi;$$
      $$r = \sqrt{x^2 + y^2}, \qquad \operatorname{tg}\varphi = \frac{y}{x} \quad (x \ne 0).$$
    </div>

    <div class="block block-note">
      <span class="block-label">Замечание</span>
      <p>При нахождении угла $\varphi$ по $x$ и $y$ обязательно учитывается координатная четверть, в которой лежит точка.</p>
    </div>

    <h2>Параллельный перенос осей координат</h2>
    <div class="block block-thm">
      <span class="block-label">Формулы параллельного переноса</span>
      <p>Пусть новая система $O'x'y'$ получена параллельным переносом старой $Oxy$ так, что новое начало координат $O'$ имеет в старой системе координаты $(x_0; y_0)$. Тогда старые и новые координаты точки $M$ связаны формулами:</p>
      $$\begin{cases} x = x' + x_0, \\ y = y' + y_0 \end{cases} \iff \begin{cases} x' = x - x_0, \\ y' = y - y_0. \end{cases}$$
    </div>

    <h2>Поворот осей координат</h2>
    <div class="block block-thm">
      <span class="block-label">Формулы поворота осей на угол $\alpha$ против часовой стрелки</span>
      <p>Пусть система $Ox'y'$ получена поворотом $Oxy$ вокруг начала координат $O$ на угол $\alpha$ против часовой стрелки. Тогда:</p>
      $$\begin{cases} x = x'\cos\alpha - y'\sin\alpha, \\ y = x'\sin\alpha + y'\cos\alpha, \end{cases} \qquad \begin{cases} x' = x\cos\alpha + y\sin\alpha, \\ y' = -x\sin\alpha + y\cos\alpha. \end{cases}$$
    </div>

    <details class="proof">
      <summary>Вывод формул поворота осей координат (прямой и обратный переход)</summary>
      <div class="proof-body">
        <p>Перейдём к полярным координатам с полюсом в $O$. В старой системе $Oxy$ координаты точки $M$ равны:</p>
        $$x = r\cos\varphi, \qquad y = r\sin\varphi.$$
        <p>Так как ось $Ox'$ повёрнута относительно $Ox$ на угол $\alpha$ против часовой стрелки, полярный радиус $r = |OM|$ не меняется, а полярный угол точки $M$ в новой системе $Ox'y'$ равен $\varphi' = \varphi - \alpha$, откуда $\varphi = \varphi' + \alpha$. При этом новые декартовы координаты точки $M$ имеют вид:</p>
        $$x' = r\cos\varphi', \qquad y' = r\sin\varphi'.$$
        <p>Подставим $\varphi = \varphi' + \alpha$ в выражения для $x$ и $y$ и раскроем $\cos(\varphi' + \alpha)$ и $\sin(\varphi' + \alpha)$ по формулам косинуса и синуса суммы:</p>
        $$x = r\cos(\varphi' + \alpha) = r(\cos\varphi'\cos\alpha - \sin\varphi'\sin\alpha) = (r\cos\varphi')\cos\alpha - (r\sin\varphi')\sin\alpha = x'\cos\alpha - y'\sin\alpha,$$
        $$y = r\sin(\varphi' + \alpha) = r(\sin\varphi'\cos\alpha + \cos\varphi'\sin\alpha) = (r\cos\varphi')\sin\alpha + (r\sin\varphi')\cos\alpha = x'\sin\alpha + y'\cos\alpha.$$
        <p><strong>Обратный переход:</strong> старая система $Oxy$ получается из новой $Ox'y'$ поворотом на угол $-\alpha$. Подставляя $-\alpha$ вместо $\alpha$ (меняя местами старые и новые координаты) и учитывая чётность косинуса $\cos(-\alpha) = \cos\alpha$ и нечётность синуса $\sin(-\alpha) = -\sin\alpha$, получаем:</p>
        $$x' = x\cos(-\alpha) - y\sin(-\alpha) = x\cos\alpha + y\sin\alpha,$$
        $$y' = x\sin(-\alpha) + y\cos(-\alpha) = -x\sin\alpha + y\cos\alpha.$$
      </div>
    </details>

    <div class="svg-grid">
      <div class="svg-wrap">
        <svg viewBox="0 0 260 185" width="260" height="185" role="img" aria-label="Полярные и декартовы координаты точки">
          <line x1="20" y1="150" x2="245" y2="150" stroke="var(--text-muted)" stroke-width="1.2"/>
          <polygon points="245,150 237,146 237,154" fill="var(--text-muted)"/>
          <line x1="45" y1="174" x2="45" y2="18" stroke="var(--text-muted)" stroke-width="1.2"/>
          <polygon points="45,18 41,26 49,26" fill="var(--text-muted)"/>
          <text x="220" y="168" fill="var(--text-muted)" font-size="12">x (p)</text>
          <text x="30" y="25" fill="var(--text-muted)" font-size="12">y</text>
          <text x="31" y="166" fill="var(--text-muted)" font-size="12">O</text>

          <line x1="160" y1="70" x2="160" y2="150" stroke="var(--border-strong)" stroke-dasharray="4 3" stroke-width="1"/>
          <line x1="45" y1="70" x2="160" y2="70" stroke="var(--border-strong)" stroke-dasharray="4 3" stroke-width="1"/>

          <line x1="45" y1="150" x2="160" y2="70" stroke="var(--accent)" stroke-width="2"/>
          <path d="M 81 150 A 36 36 0 0 0 74.5 129.3" fill="none" stroke="var(--text-muted)" stroke-width="1.2"/>
          <text x="86" y="143" fill="var(--text-muted)" font-size="12">φ</text>
          <text x="93" y="102" fill="var(--accent)" font-size="12">r</text>

          <circle cx="160" cy="70" r="3.6" fill="var(--accent)"/>
          <text x="167" y="66" fill="var(--text)" font-size="12">M(r; φ)</text>
          <text x="155" y="166" fill="var(--text-muted)" font-size="11">x</text>
          <text x="29" y="74" fill="var(--text-muted)" font-size="11">y</text>
        </svg>
        <div class="svg-caption">Связь полярных $(r; \varphi)$ и декартовых $(x; y)$ координат</div>
      </div>

      <div class="svg-wrap">
        <svg viewBox="0 0 260 185" width="260" height="185" role="img" aria-label="Поворот осей координат на угол alpha">
          <!-- Старые оси Oxy -->
          <line x1="20" y1="145" x2="245" y2="145" stroke="var(--text-muted)" stroke-width="1.1"/>
          <polygon points="245,145 237,141 237,149" fill="var(--text-muted)"/>
          <line x1="85" y1="175" x2="85" y2="16" stroke="var(--text-muted)" stroke-width="1.1"/>
          <polygon points="85,16 81,24 89,24" fill="var(--text-muted)"/>
          <text x="236" y="162" fill="var(--text-muted)" font-size="12">x</text>
          <text x="92" y="24" fill="var(--text-muted)" font-size="12">y</text>
          <text x="70" y="161" fill="var(--text-muted)" font-size="12">O</text>

          <!-- Повёрнутые оси Ox'y' -->
          <line x1="85" y1="145" x2="225.5" y2="79.5" stroke="var(--accent)" stroke-width="1.6"/>
          <polygon points="225.5,79.5 216.6,79.3 220.0,86.5" fill="var(--accent)"/>
          <line x1="85" y1="145" x2="32.2" y2="31.7" stroke="var(--accent)" stroke-width="1.6"/>
          <polygon points="32.2,31.7 32.0,40.6 39.2,37.2" fill="var(--accent)"/>
          <text x="227" y="75" fill="var(--accent)" font-size="12">x'</text>
          <text x="19" y="29" fill="var(--accent)" font-size="12">y'</text>

          <!-- Радиус-вектор точки M -->
          <line x1="85" y1="145" x2="145" y2="41.1" stroke="var(--text)" stroke-dasharray="4 3" stroke-width="1.3"/>
          <circle cx="145" cy="41.1" r="3.6" fill="var(--text)"/>
          <text x="152" y="42" fill="var(--text)" font-size="12">M</text>

          <!-- Дуги углов alpha и phi' -->
          <path d="M 129 145 A 44 44 0 0 0 124.9 126.4" fill="none" stroke="var(--accent)" stroke-width="1.2"/>
          <text x="133" y="139" fill="var(--accent)" font-size="12">α</text>
          <path d="M 132.1 123.0 A 52 52 0 0 0 111.0 100.0" fill="none" stroke="var(--text-muted)" stroke-width="1.2"/>
          <text x="128" y="106" fill="var(--text-muted)" font-size="12">φ'</text>
        </svg>
        <div class="svg-caption">Поворот осей на угол $\alpha$ ($\varphi = \varphi' + \alpha$)</div>
      </div>
    </div>
  `
});

window.TICKETS.push({
  id: 7,
  title: "Множества и операции над ними. Множества натуральных чисел, целых чисел, рациональных и действительных (вещественных) чисел. Понятие точной верхней (нижней) границы.",
  keywords: "множества объединение пересечение разность дополнение натуральные целые рациональные иррациональные действительные вещественные числа ограниченность точная верхняя грань супремум sup точная нижняя грань инфимум inf принцип полноты",
  html: String.raw`
    <h2>Множества и операции над ними</h2>
    <div class="block block-def">
      <span class="block-label">Определение и обозначения</span>
      <p>Под <strong>множеством</strong> понимается совокупность объектов (элементов), объединённых общим признаком.</p>
      <ul>
        <li>$a \in A$ — элемент $a$ принадлежит множеству $A$;</li>
        <li>$A \subset B$ — $A$ является подмножеством $B$;</li>
        <li>$\varnothing$ — пустое множество.</li>
      </ul>
      <p><strong>Основные операции над множествами:</strong></p>
      <ul>
        <li><strong>объединение:</strong> $A \cup B = \{x : x \in A \text{ или } x \in B\}$;</li>
        <li><strong>пересечение:</strong> $A \cap B = \{x : x \in A \text{ и } x \in B\}$;</li>
        <li><strong>разность:</strong> $A \setminus B = \{x : x \in A \text{ и } x \notin B\}$;</li>
        <li><strong>дополнение</strong> до универсума $U$: $\overline{A} = U \setminus A$.</li>
      </ul>
    </div>

    <h2>Числовые множества $\mathbb{N}, \mathbb{Z}, \mathbb{Q}, \mathbb{R}$</h2>
    <div class="block block-def">
      <span class="block-label">Вложения и определения числовых множеств</span>
      $$\mathbb{N} \subset \mathbb{Z} \subset \mathbb{Q} \subset \mathbb{R} \subset \mathbb{C}.$$
      <ul>
        <li>$\mathbb{N} = \{1, 2, 3, \dots\}$ — <strong>натуральные числа</strong>;</li>
        <li>$\mathbb{Z} = \{0, \pm 1, \pm 2, \dots\}$ — <strong>целые числа</strong>;</li>
        <li>$\mathbb{Q} = \left\{\dfrac{m}{n} : m \in \mathbb{Z},\; n \in \mathbb{N}\right\}$ — <strong>рациональные числа</strong> (конечные или бесконечные периодические десятичные дроби);</li>
        <li>$\mathbb{R} = \mathbb{Q} \cup \mathbb{I}$ — <strong>действительные (вещественные) числа</strong>, взаимно однозначно соответствующие точкам числовой прямой (множество рациональных чисел $\mathbb{Q}$ и множество иррациональных чисел $\mathbb{I}$ не пересекаются, а вместе образуют $\mathbb{R}$).</li>
      </ul>
    </div>

    <h2>Точные верхняя и нижняя границы</h2>
    <div class="block block-def">
      <span class="block-label">Ограниченность множества</span>
      <p>Множество $A \subset \mathbb{R}$ называется <strong>ограниченным сверху</strong> (<strong>снизу</strong>), если существует число $M$ ($m$) такое, что $\forall x \in A$ выполняется $x \le M$ ($x \ge m$).</p>
    </div>

    <div class="block block-def">
      <span class="block-label">Точная верхняя грань ($\sup A$) и точная нижняя грань ($\inf A$)</span>
      <p><strong>Точной верхней гранью</strong> множества $A$ ($\sup A$) называется наименьшая из всех его верхних граней. Число $M = \sup A$ тогда и только тогда, когда:</p>
      <ol>
        <li>$\forall x \in A : x \le M$;</li>
        <li>$\forall \varepsilon > 0\; \exists x_\varepsilon \in A : x_\varepsilon > M - \varepsilon$.</li>
      </ol>
      <p><strong>Точной нижней гранью</strong> множества $A$ ($\inf A$) называется наибольшая из всех его нижних граней. Число $m = \inf A$ тогда и только тогда, когда:</p>
      <ol>
        <li>$\forall x \in A : x \ge m$;</li>
        <li>$\forall \varepsilon > 0\; \exists x_\varepsilon \in A : x_\varepsilon < m + \varepsilon$.</li>
      </ol>
    </div>

    <div class="block block-thm">
      <span class="block-label">Принцип полноты</span>
      <p>Всякое непустое ограниченное сверху (снизу) подмножество $\mathbb{R}$ имеет $\sup A$ ($\inf A$).</p>
    </div>

    <div class="block block-example">
      <span class="block-label">Пример</span>
      <p>Для множества $A = \left\{\dfrac{1}{n} : n \in \mathbb{N}\right\}$ имеем $\sup A = 1 \in A$, $\inf A = 0 \notin A$.</p>
    </div>
  `
});

window.TICKETS.push({
  id: 8,
  title: "Определение множества комплексных чисел. Модуль и аргумент комплексного числа, геометрический смысл сложения и умножения комплексных чисел. Алгебраическая, тригонометрическая и показательная формы комплексного числа.",
  keywords: "комплексные числа мнимая единица действительная мнимая часть комплексно сопряжённое модуль аргумент алгебраическая тригонометрическая показательная форма правило параллелограмма поворот растяжение",
  html: String.raw`
    <h2>Определение множества комплексных чисел</h2>
    <div class="block block-def">
      <span class="block-label">Определение</span>
      <p>Множество <strong>комплексных чисел</strong> $\mathbb{C}$ состоит из выражений вида</p>
      $$z = x + iy,$$
      <p>где $x, y \in \mathbb{R}$, а $i$ — мнимая единица, удовлетворяющая условию $i^2 = -1$.</p>
      <ul>
        <li>Число $x = \operatorname{Re} z$ называется <strong>действительной частью</strong>, $y = \operatorname{Im} z$ — <strong>мнимой частью</strong>.</li>
        <li>Число $\overline{z} = x - iy$ называется <strong>комплексно сопряжённым</strong> к $z$.</li>
        <li><strong>Равенство:</strong> $z_1 = z_2 \iff x_1 = x_2 \text{ и } y_1 = y_2$.</li>
      </ul>
    </div>

    <div class="block block-thm">
      <span class="block-label">Алгебраические операции</span>
      <ul>
        <li>$z_1 \pm z_2 = (x_1 \pm x_2) + i(y_1 \pm y_2)$;</li>
        <li>$z_1 \cdot z_2 = (x_1x_2 - y_1y_2) + i(x_1y_2 + y_1x_2)$;</li>
        <li>$\dfrac{z_1}{z_2} = \dfrac{z_1\overline{z}_2}{z_2\overline{z}_2} = \dfrac{x_1x_2 + y_1y_2}{|z_2|^2} + i\dfrac{x_2y_1 - x_1y_2}{|z_2|^2} \quad (z_2 \ne 0)$.</li>
      </ul>
    </div>

    <h2>Модуль и аргумент комплексного числа</h2>
    <p>Числу $z = x + iy$ соответствует точка $(x; y)$ (или радиус-вектор) на комплексной плоскости.</p>
    <div class="block block-def">
      <span class="block-label">Модуль и аргумент</span>
      <ul>
        <li><strong>Модуль:</strong> $r = |z| = \sqrt{x^2 + y^2}$ — длина радиус-вектора.</li>
        <li><strong>Аргумент:</strong> $\varphi = \arg z$ ($z \ne 0$) — угол между положительным направлением действительной оси $Ox$ и вектором $z$. Определён с точностью до $2\pi k$ ($k \in \mathbb{Z}$); главное значение $\arg z \in (-\pi; \pi]$.</li>
      </ul>
    </div>

    <h2>Три формы записи комплексного числа</h2>
    <div class="block block-thm">
      <span class="block-label">Формы комплексного числа</span>
      <ol>
        <li><strong>Алгебраическая:</strong>
          $$z = x + iy.$$
        </li>
        <li><strong>Тригонометрическая</strong> (подставляя $x = r\cos\varphi$, $y = r\sin\varphi$):
          $$z = r(\cos\varphi + i\sin\varphi).$$
        </li>
        <li><strong>Показательная</strong> (по формуле Эйлера $e^{i\varphi} = \cos\varphi + i\sin\varphi$):
          $$z = re^{i\varphi}.$$
        </li>
      </ol>
    </div>

    <h2>Геометрический смысл сложения и умножения</h2>
    <div class="block block-thm">
      <span class="block-label">Геометрическая интерпретация операций</span>
      <ul>
        <li><strong>Сложение</strong> $z_1 + z_2$: радиус-векторы складываются по правилу параллелограмма.</li>
        <li><strong>Умножение:</strong>
          $$z_1 \cdot z_2 = r_1 r_2 \bigl(\cos(\varphi_1 + \varphi_2) + i\sin(\varphi_1 + \varphi_2)\bigr).$$
          Модули перемножаются, а аргументы складываются (растяжение вектора $z_1$ в $r_2$ раз и поворот на угол $\varphi_2$ против часовой стрелки).</li>
        <li><strong>Деление:</strong> модули делятся, аргументы вычитаются.</li>
      </ul>
    </div>

    <div class="svg-grid">
      <div class="svg-wrap">
        <svg viewBox="0 0 240 175" width="240" height="175" role="img" aria-label="Комплексное число на плоскости: модуль, аргумент и сопряжённое">
          <line x1="18" y1="90" x2="226" y2="90" stroke="var(--text-muted)" stroke-width="1.1"/>
          <polygon points="226,90 218,86 218,94" fill="var(--text-muted)"/>
          <line x1="55" y1="166" x2="55" y2="14" stroke="var(--text-muted)" stroke-width="1.1"/>
          <polygon points="55,14 51,22 59,22" fill="var(--text-muted)"/>
          <text x="206" y="106" fill="var(--text-muted)" font-size="11">Re z</text>
          <text x="61" y="24" fill="var(--text-muted)" font-size="11">Im z</text>
          <text x="41" y="104" fill="var(--text-muted)" font-size="11">O</text>

          <line x1="165" y1="35" x2="165" y2="145" stroke="var(--border-strong)" stroke-dasharray="4 3" stroke-width="1"/>
          <line x1="55" y1="35" x2="165" y2="35" stroke="var(--border-strong)" stroke-dasharray="4 3" stroke-width="1"/>
          <line x1="55" y1="145" x2="165" y2="145" stroke="var(--border-strong)" stroke-dasharray="4 3" stroke-width="1"/>

          <line x1="55" y1="90" x2="165" y2="35" stroke="var(--accent)" stroke-width="2"/>
          <line x1="55" y1="90" x2="165" y2="145" stroke="var(--text-muted)" stroke-dasharray="4 3" stroke-width="1.4"/>

          <path d="M 93 90 A 38 38 0 0 0 89.0 73.0" fill="none" stroke="var(--text-muted)" stroke-width="1.2"/>
          <text x="97" y="84" fill="var(--text-muted)" font-size="12">φ</text>
          <text x="103" y="57" fill="var(--accent)" font-size="12">r</text>

          <circle cx="165" cy="35" r="3.5" fill="var(--accent)"/>
          <text x="171" y="34" fill="var(--text)" font-size="12">z = x + iy</text>
          <circle cx="165" cy="145" r="3.2" fill="var(--text-muted)"/>
          <text x="171" y="150" fill="var(--text-muted)" font-size="12">z̄ = x − iy</text>
          <text x="169" y="103" fill="var(--text-muted)" font-size="11">x</text>
          <text x="41" y="39" fill="var(--text-muted)" font-size="11">y</text>
          <text x="33" y="149" fill="var(--text-muted)" font-size="11">−y</text>
        </svg>
        <div class="svg-caption">Модуль $r = |z|$, аргумент $\varphi$ и сопряжённое $\overline{z}$</div>
      </div>

      <div class="svg-wrap">
        <svg viewBox="0 0 240 175" width="240" height="175" role="img" aria-label="Геометрический смысл сложения комплексных чисел">
          <line x1="15" y1="145" x2="226" y2="145" stroke="var(--text-muted)" stroke-width="1.1"/>
          <polygon points="226,145 218,141 218,149" fill="var(--text-muted)"/>
          <line x1="35" y1="166" x2="35" y2="14" stroke="var(--text-muted)" stroke-width="1.1"/>
          <polygon points="35,14 31,22 39,22" fill="var(--text-muted)"/>
          <text x="208" y="161" fill="var(--text-muted)" font-size="11">Re</text>
          <text x="42" y="24" fill="var(--text-muted)" font-size="11">Im</text>
          <text x="21" y="160" fill="var(--text-muted)" font-size="11">O</text>

          <!-- Достройка до параллелограмма -->
          <line x1="135" y1="120" x2="195" y2="40" stroke="var(--border-strong)" stroke-dasharray="4 3" stroke-width="1.2"/>
          <line x1="95" y1="65" x2="195" y2="40" stroke="var(--border-strong)" stroke-dasharray="4 3" stroke-width="1.2"/>

          <!-- Векторы z1, z2, z1+z2 -->
          <line x1="35" y1="145" x2="135" y2="120" stroke="var(--text)" stroke-width="1.6"/>
          <polygon points="135,120 126.5,118.2 128.4,125.9" fill="var(--text)"/>
          <line x1="35" y1="145" x2="95" y2="65" stroke="var(--text)" stroke-width="1.6"/>
          <polygon points="95,65 87.2,69.0 93.6,73.8" fill="var(--text)"/>
          <line x1="35" y1="145" x2="195" y2="40" stroke="var(--accent)" stroke-width="2.1"/>
          <polygon points="195,40 186.3,41.0 190.7,47.7" fill="var(--accent)"/>

          <text x="139" y="128" fill="var(--text)" font-size="12">z₁</text>
          <text x="80" y="61" fill="var(--text)" font-size="12">z₂</text>
          <text x="180" y="31" fill="var(--accent)" font-size="12">z₁ + z₂</text>
        </svg>
        <div class="svg-caption">Сложение $z_1 + z_2$ по правилу параллелограмма</div>
      </div>
    </div>
  `
});

window.TICKETS.push({
  id: 9,
  title: "Формулы Эйлера и Муавра. Корень натуральной степени из комплексного числа. Решение квадратного уравнения на множестве комплексных чисел.",
  keywords: "формула Эйлера формула Муавра корень натуральной степени правильный многоугольник квадратное уравнение на множестве комплексных чисел дискриминант комплексно сопряжённые корни",
  html: String.raw`
    <h2>Формула Эйлера</h2>
    <div class="block block-thm">
      <span class="block-label">Формула Эйлера и следствия</span>
      $$e^{i\varphi} = \cos\varphi + i\sin\varphi, \qquad e^{-i\varphi} = \cos\varphi - i\sin\varphi.$$
      <p>Отсюда выражаются тригонометрические функции:</p>
      $$\cos\varphi = \frac{e^{i\varphi} + e^{-i\varphi}}{2}, \qquad \sin\varphi = \frac{e^{i\varphi} - e^{-i\varphi}}{2i}.$$
    </div>

    <details class="proof">
      <summary>Выражение $\cos\varphi$ и $\sin\varphi$ из формулы Эйлера</summary>
      <div class="proof-body">
        <p>Запишем формулу Эйлера для углов $\varphi$ и $-\varphi$ (учитывая $\cos(-\varphi) = \cos\varphi$ и $\sin(-\varphi) = -\sin\varphi$):</p>
        $$e^{i\varphi} = \cos\varphi + i\sin\varphi, \qquad e^{-i\varphi} = \cos\varphi - i\sin\varphi.$$
        <p>Сложим эти два равенства:</p>
        $$e^{i\varphi} + e^{-i\varphi} = 2\cos\varphi \implies \cos\varphi = \frac{e^{i\varphi} + e^{-i\varphi}}{2}.$$
        <p>Вычтем второе равенство из первого:</p>
        $$e^{i\varphi} - e^{-i\varphi} = 2i\sin\varphi \implies \sin\varphi = \frac{e^{i\varphi} - e^{-i\varphi}}{2i}.$$
      </div>
    </details>

    <h2>Формула Муавра</h2>
    <div class="block block-thm">
      <span class="block-label">Формула Муавра</span>
      <p>Для любого комплексного числа $z = r(\cos\varphi + i\sin\varphi)$ и любого натурального показателя $n \in \mathbb{N}$:</p>
      $$z^n = r^n(\cos n\varphi + i\sin n\varphi).$$
    </div>

    <details class="proof">
      <summary>Вывод формулы Муавра</summary>
      <div class="proof-body">
        <p>Применим правило умножения комплексных чисел в тригонометрической форме (модули перемножаются, аргументы складываются) последовательно $n$ раз к числу $z = r(\cos\varphi + i\sin\varphi)$:</p>
        $$z^n = \underbrace{z \cdot z \cdot \ldots \cdot z}_{n \text{ раз}} = (\underbrace{r \cdot r \cdot \ldots \cdot r}_{n \text{ раз}})\Bigl(\cos(\underbrace{\varphi + \varphi + \dots + \varphi}_{n \text{ раз}}) + i\sin(\underbrace{\varphi + \varphi + \dots + \varphi}_{n \text{ раз}})\Bigr) = r^n(\cos n\varphi + i\sin n\varphi).$$
      </div>
    </details>

    <h2>Корень натуральной степени $n$ из комплексного числа</h2>
    <div class="block block-def">
      <span class="block-label">Определение</span>
      <p><strong>Корнем $n$-й степени</strong> из комплексного числа $z = r(\cos\varphi + i\sin\varphi) \ne 0$ называется всякое число $w = \rho(\cos\theta + i\sin\theta)$ такое, что $w^n = z$.</p>
    </div>

    <div class="block block-thm">
      <span class="block-label">Формула корней $n$-й степени</span>
      <p>Существует ровно $n$ различных значений корня $n$-й степени из $z \ne 0$:</p>
      $$w_k = \sqrt[n]{r}\left(\cos\frac{\varphi + 2\pi k}{n} + i\sin\frac{\varphi + 2\pi k}{n}\right), \qquad k = 0, 1, \dots, n - 1.$$
      <p>Геометрически они лежат в вершинах правильного $n$-угольника, вписанного в окружность радиуса $\sqrt[n]{r}$.</p>
    </div>

    <details class="proof">
      <summary>Вывод формулы корня $n$-й степени</summary>
      <div class="proof-body">
        <p>Подставим $w = \rho(\cos\theta + i\sin\theta)$ в уравнение $w^n = z$ и применим формулу Муавра к левой части:</p>
        $$\rho^n(\cos n\theta + i\sin n\theta) = r(\cos\varphi + i\sin\varphi).$$
        <p>Два ненулевых комплексных числа в тригонометрической форме равны тогда и только тогда, когда их модули равны, а аргументы отличаются на целое кратное $2\pi$:</p>
        $$\rho^n = r, \qquad n\theta = \varphi + 2\pi k \quad (k \in \mathbb{Z}).$$
        <p>Поскольку $\rho > 0$ и $r > 0$, из первого уравнения находим арифметический корень $\rho = \sqrt[n]{r}$. Из второго уравнения выражаем аргумент:</p>
        $$\theta_k = \frac{\varphi + 2\pi k}{n}.$$
        <p>Придавая $k$ значения $0, 1, \dots, n - 1$, получаем ровно $n$ различных углов (отличающихся на $\dfrac{2\pi}{n}$ и не отличающихся друг от друга на кратное $2\pi$), а значит — ровно $n$ различных значений корня (при $k = n$ угол увеличивается на $\dfrac{2\pi n}{n} = 2\pi$, и значения начинают повторяться):</p>
        $$w_k = \sqrt[n]{r}\left(\cos\frac{\varphi + 2\pi k}{n} + i\sin\frac{\varphi + 2\pi k}{n}\right), \qquad k = 0, 1, \dots, n - 1.$$
      </div>
    </details>

    <div class="svg-wrap">
      <svg viewBox="0 0 260 200" width="260" height="200" role="img" aria-label="Геометрическое расположение корней n-й степени на окружности">
        <line x1="20" y1="100" x2="244" y2="100" stroke="var(--text-muted)" stroke-width="1"/>
        <polygon points="244,100 236,96 236,104" fill="var(--text-muted)"/>
        <line x1="130" y1="190" x2="130" y2="10" stroke="var(--text-muted)" stroke-width="1"/>
        <polygon points="130,10 126,18 134,18" fill="var(--text-muted)"/>
        <text x="230" y="116" fill="var(--text-muted)" font-size="11">Re</text>
        <text x="136" y="20" fill="var(--text-muted)" font-size="11">Im</text>

        <!-- Окружность радиуса R = n-th root of r -->
        <circle cx="130" cy="100" r="68" fill="none" stroke="var(--border-strong)" stroke-dasharray="4 3" stroke-width="1.2"/>

        <!-- Правильный 5-угольник корней -->
        <polygon points="195.7,82.4 133.6,32.1 66.5,75.6 87.2,152.8 167.0,157.0" fill="none" stroke="var(--accent)" stroke-width="1.6"/>

        <!-- Радиусы к w0 и w1 -->
        <line x1="130" y1="100" x2="195.7" y2="82.4" stroke="var(--text-muted)" stroke-width="1.1"/>
        <line x1="130" y1="100" x2="133.6" y2="32.1" stroke="var(--text-muted)" stroke-width="1.1"/>

        <!-- Дуга угла 2pi/n -->
        <path d="M 157.0 92.8 A 28 28 0 0 0 131.5 72.0" fill="none" stroke="var(--accent)" stroke-width="1.2"/>
        <text x="148" y="76" fill="var(--accent)" font-size="11">2π/n</text>

        <!-- Вершины w_k -->
        <circle cx="195.7" cy="82.4" r="3.4" fill="var(--accent)"/>
        <circle cx="133.6" cy="32.1" r="3.4" fill="var(--accent)"/>
        <circle cx="66.5" cy="75.6" r="3.4" fill="var(--accent)"/>
        <circle cx="87.2" cy="152.8" r="3.4" fill="var(--accent)"/>
        <circle cx="167.0" cy="157.0" r="3.4" fill="var(--accent)"/>

        <text x="202" y="83" fill="var(--text)" font-size="11">w₀</text>
        <text x="140" y="34" fill="var(--text)" font-size="11">w₁</text>
        <text x="48" y="75" fill="var(--text)" font-size="11">w₂</text>
        <text x="69" y="164" fill="var(--text)" font-size="11">w₃</text>
        <text x="173" y="168" fill="var(--text)" font-size="11">w₄</text>
      </svg>
      <div class="svg-caption">Корни $w_k$ лежат в вершинах правильного $n$-угольника на окружности радиуса $\sqrt[n]{r}$ (показан случай $n = 5$)</div>
    </div>

    <h2>Решение квадратного уравнения на $\mathbb{C}$</h2>
    <div class="block block-thm">
      <span class="block-label">Формула корней квадратного уравнения</span>
      <p>Для уравнения $az^2 + bz + c = 0$ ($a \ne 0$) корни находятся по формуле:</p>
      $$z_{1,2} = \frac{-b + \sqrt{D}}{2a}, \qquad \text{где } D = b^2 - 4ac,$$
      <p>а $\sqrt{D}$ принимает два значения в $\mathbb{C}$. В частности, если $a, b, c \in \mathbb{R}$ и $D < 0$, то $\sqrt{D} = \pm i\sqrt{|D|}$, и корни образуют пару комплексно сопряжённых чисел:</p>
      $$z_{1,2} = \frac{-b \pm i\sqrt{|D|}}{2a}.$$
    </div>

    <details class="proof">
      <summary>Вывод формулы корней выделением полного квадрата</summary>
      <div class="proof-body">
        <p>Рассмотрим уравнение $az^2 + bz + c = 0$ ($a \ne 0$). Разделим обе части на $a \ne 0$:</p>
        $$z^2 + \frac{b}{a}z + \frac{c}{a} = 0.$$
        <p>Выделим полный квадрат: прибавим и вычтем $\left(\dfrac{b}{2a}\right)^2$:</p>
        $$z^2 + 2 \cdot z \cdot \frac{b}{2a} + \left(\frac{b}{2a}\right)^2 - \left(\frac{b}{2a}\right)^2 + \frac{c}{a} = 0,$$
        $$\left(z + \frac{b}{2a}\right)^2 = \frac{b^2}{4a^2} - \frac{c}{a} = \frac{b^2 - 4ac}{4a^2} = \frac{D}{4a^2}.$$
        <p>Извлекая квадратный корень на множестве комплексных чисел (где $\sqrt{D}$ имеет два противоположных значения), получаем:</p>
        $$z + \frac{b}{2a} = \frac{\sqrt{D}}{2a} \implies z_{1,2} = \frac{-b + \sqrt{D}}{2a}.$$
        <p>В частном случае $a, b, c \in \mathbb{R}$ и $D < 0$ имеем $D = -|D| = i^2|D|$, откуда $\sqrt{D} = \pm i\sqrt{|D|}$ и:</p>
        $$z_{1,2} = \frac{-b \pm i\sqrt{|D|}}{2a}.$$
      </div>
    </details>
  `
});

window.TICKETS.push({
  id: 10,
  title: "Понятие последовательности и ее свойства: монотонность и ограниченность.",
  keywords: "числовая последовательность общий член ограниченность сверху снизу монотонность возрастающая убывающая неубывающая невозрастающая строго монотонная",
  html: String.raw`
    <h2>Понятие последовательности</h2>
    <div class="block block-def">
      <span class="block-label">Определение</span>
      <p><strong>Числовой последовательностью</strong> $\{x_n\}$ называется функция натурального аргумента $f : \mathbb{N} \to \mathbb{R}$, ставящая каждому $n \in \mathbb{N}$ в соответствие действительное число $x_n$ (общий член последовательности).</p>
    </div>

    <h2>Ограниченность последовательности</h2>
    <div class="block block-def">
      <span class="block-label">Определение ограниченности</span>
      <ul>
        <li>Последовательность $\{x_n\}$ <strong>ограничена сверху</strong>, если $\exists M \in \mathbb{R} : \forall n \in \mathbb{N}\; x_n \le M$;</li>
        <li>Последовательность $\{x_n\}$ <strong>ограничена снизу</strong>, если $\exists m \in \mathbb{R} : \forall n \in \mathbb{N}\; x_n \ge m$;</li>
        <li>Последовательность $\{x_n\}$ <strong>ограничена</strong>, если она ограничена и сверху, и снизу, то есть $\exists C > 0 : \forall n \in \mathbb{N}\; |x_n| \le C$.</li>
      </ul>
    </div>

    <h2>Монотонность последовательности</h2>
    <div class="block block-def">
      <span class="block-label">Определение монотонности</span>
      <p>Последовательность $\{x_n\}$ называется (для всех $n \in \mathbb{N}$):</p>
      <ul>
        <li><strong>возрастающей</strong>, если $x_{n+1} > x_n$;</li>
        <li><strong>убывающей</strong>, если $x_{n+1} < x_n$;</li>
        <li><strong>неубывающей</strong>, если $x_{n+1} \ge x_n$;</li>
        <li><strong>невозрастающей</strong>, если $x_{n+1} \le x_n$.</li>
      </ul>
      <p>Все четыре типа называются <strong>монотонными</strong> последовательностями (возрастающие и убывающие — <strong>строго монотонными</strong>).</p>
    </div>
  `
});