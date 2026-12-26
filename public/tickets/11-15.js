window.TICKETS = window.TICKETS || [];

window.TICKETS.push({
  id: 11,
  title: "Существование предела монотонной и ограниченной последовательности. Определение предела последовательности.",
  keywords: "предел последовательности эпсилон окрестность сходящаяся расходящаяся теорема об ограниченности сходящейся последовательности теорема Вейерштрасса монотонная ограниченная последовательность супремум инфимум принцип полноты",
  html: String.raw`
    <h2>Определение предела последовательности</h2>
    <div class="block block-def">
      <span class="block-label">Определение</span>
      <p>Число $a \in \mathbb{R}$ называется <strong>пределом последовательности</strong> $\{x_n\}$ при $n \to \infty$ ($\lim_{n \to \infty} x_n = a$), если для любого сколь угодно малого $\varepsilon > 0$ существует натуральный номер $N = N(\varepsilon)$ такой, что для всех номеров $n > N$ выполняется неравенство:</p>
      $$|x_n - a| < \varepsilon \qquad (\text{или } a - \varepsilon < x_n < a + \varepsilon).$$
      <p>Последовательность, имеющая конечный предел, называется <strong>сходящейся</strong>, иначе — <strong>расходящейся</strong>.</p>
    </div>

    <h2>Ограниченность сходящейся последовательности</h2>
    <div class="block block-thm">
      <span class="block-label">Теорема об ограниченности сходящейся последовательности</span>
      <p>Если последовательность $\{x_n\}$ сходится к $a$, то она ограничена.</p>
    </div>

    <details class="proof">
      <summary>Доказательство теоремы об ограниченности сходящейся последовательности</summary>
      <div class="proof-body">
        <p>Возьмём $\varepsilon = 1$. По определению предела последовательности существует номер $N \in \mathbb{N}$ такой, что при всех $n > N$ выполнено неравенство $|x_n - a| < 1$.</p>
        <p>Раскрывая модуль, получаем:</p>
        $$a - 1 < x_n < a + 1.$$
        <p>Так как $-|a| \le a \le |a|$, имеем $-|a| - 1 \le a - 1 < x_n < a + 1 \le |a| + 1$, следовательно для всех $n > N$ выполняется:</p>
        $$|x_n| < |a| + 1 = M_1.$$
        <p>Положим</p>
        $$M = \max\{|x_1|, |x_2|, \dots, |x_N|, M_1\}.$$
        <p>Тогда для всех $n \le N$ выполняется $|x_n| \le M$ (так как $|x_n|$ входит в множество, из которого берётся максимум), а для всех $n > N$ выполняется $|x_n| < M_1 \le M$. Таким образом, для всех $n \in \mathbb{N}$ выполняется $|x_n| \le M$, ч.т.д.</p>
      </div>
    </details>

    <div class="block block-note">
      <span class="block-label">Контрпример (обратное утверждение неверно)</span>
      <p>Последовательность $x_n = (-1)^n$ ограничена ($|x_n| = 1$ для всех $n \in \mathbb{N}$), но расходится.</p>
    </div>

    <h2>Теорема Вейерштрасса</h2>
    <div class="block block-thm">
      <span class="block-label">Теорема Вейерштрасса о пределе монотонной последовательности</span>
      <p>Всякая монотонная и ограниченная последовательность имеет конечный предел.</p>
    </div>

    <details class="proof">
      <summary>Доказательство теоремы Вейерштрасса</summary>
      <div class="proof-body">
        <p><strong>1. Случай неубывающей и ограниченной сверху последовательности $\{x_n\}$:</strong></p>
        <p>Множество значений $\{x_n\}$ непусто и ограничено сверху, значит по принципу полноты существует его точная верхняя грань $a = \sup\{x_n\} \in \mathbb{R}$.</p>
        <p>По первому свойству супремума выполняется $x_n \le a$ для всех $n \in \mathbb{N}$.</p>
        <p>По второму свойству супремума для любого $\varepsilon > 0$ найдётся номер $N \in \mathbb{N}$ такой, что $x_N > a - \varepsilon$.</p>
        <p>В силу неубывания последовательности для всех $n > N$ выполняется $x_N \le x_n$. Объединяя полученные неравенства, для всех $n > N$ имеем:</p>
        $$a - \varepsilon < x_N \le x_n \le a < a + \varepsilon \implies |x_n - a| < \varepsilon.$$
        <p>Следовательно, $\lim_{n \to \infty} x_n = a$, ч.т.д.</p>

        <p><strong>2. Случай невозрастающей и ограниченной снизу последовательности $\{x_n\}$:</strong></p>
        <p>Множество значений $\{x_n\}$ непусто и ограничено снизу, значит по принципу полноты существует его точная нижняя грань $b = \inf\{x_n\} \in \mathbb{R}$.</p>
        <p>По первому свойству инфимума выполняется $x_n \ge b$ для всех $n \in \mathbb{N}$.</p>
        <p>По второму свойству инфимума для любого $\varepsilon > 0$ найдётся номер $N \in \mathbb{N}$ такой, что $x_N < b + \varepsilon$.</p>
        <p>В силу невозрастания последовательности для всех $n > N$ выполняется $x_n \le x_N$. Объединяя полученные неравенства, для всех $n > N$ имеем:</p>
        $$b - \varepsilon < b \le x_n \le x_N < b + \varepsilon \implies |x_n - b| < \varepsilon.$$
        <p>Следовательно, $\lim_{n \to \infty} x_n = b = \inf\{x_n\}$, ч.т.д.</p>
      </div>
    </details>

    <div class="svg-wrap">
      <svg viewBox="0 0 380 185" width="380" height="185" role="img" aria-label="Сходимость неубывающей ограниченной последовательности к супремуму">
        <!-- Полоса (a - eps; a + eps) -->
        <rect x="44" y="34" width="310" height="44" fill="var(--accent-soft)"/>
        <line x1="44" y1="34" x2="354" y2="34" stroke="var(--border-strong)" stroke-dasharray="4 3" stroke-width="1"/>
        <line x1="44" y1="56" x2="354" y2="56" stroke="var(--accent)" stroke-width="1.4"/>
        <line x1="44" y1="78" x2="354" y2="78" stroke="var(--border-strong)" stroke-dasharray="4 3" stroke-width="1"/>

        <!-- Оси -->
        <line x1="30" y1="156" x2="362" y2="156" stroke="var(--text-muted)" stroke-width="1.2"/>
        <polygon points="362,156 354,152 354,160" fill="var(--text-muted)"/>
        <line x1="44" y1="170" x2="44" y2="16" stroke="var(--text-muted)" stroke-width="1.2"/>
        <polygon points="44,16 40,24 48,24" fill="var(--text-muted)"/>
        <text x="354" y="172" fill="var(--text-muted)" font-size="12">n</text>
        <text x="52" y="24" fill="var(--text-muted)" font-size="12">x<tspan dy="3" font-size="9">n</tspan></text>

        <!-- Подписи по оси y -->
        <text x="8" y="38" fill="var(--text-muted)" font-size="11">a+ε</text>
        <text x="27" y="60" fill="var(--accent)" font-size="12">a</text>
        <text x="8" y="82" fill="var(--text-muted)" font-size="11">a−ε</text>

        <!-- Вертикальная линия для номера N -->
        <line x1="184" y1="71" x2="184" y2="156" stroke="var(--border-strong)" stroke-dasharray="3 3" stroke-width="1"/>
        <text x="179" y="172" fill="var(--text)" font-size="12">N</text>

        <!-- Точки неубывающей последовательности -->
        <circle cx="72" cy="140" r="3.4" fill="var(--text-muted)"/>
        <circle cx="100" cy="118" r="3.4" fill="var(--text-muted)"/>
        <circle cx="128" cy="100" r="3.4" fill="var(--text-muted)"/>
        <circle cx="156" cy="86" r="3.4" fill="var(--text-muted)"/>
        <circle cx="184" cy="71" r="3.8" fill="var(--text)"/>
        <circle cx="212" cy="66" r="3.6" fill="var(--accent)"/>
        <circle cx="240" cy="63" r="3.6" fill="var(--accent)"/>
        <circle cx="268" cy="60.5" r="3.6" fill="var(--accent)"/>
        <circle cx="296" cy="59" r="3.6" fill="var(--accent)"/>
        <circle cx="324" cy="58" r="3.6" fill="var(--accent)"/>

        <text x="190" y="92" fill="var(--text)" font-size="11">x<tspan dy="3" font-size="8">N</tspan></text>
      </svg>
      <div class="svg-caption">Начиная с номера $N$ все члены неубывающей ограниченной последовательности попадают в полосу $(a - \varepsilon;\; a + \varepsilon)$ вокруг $a = \sup\{x_n\}$</div>
    </div>
  `
});

window.TICKETS.push({
  id: 12,
  title: "Понятие функции, сложной и обратной функции. Основные элементарные функции. Геометрическое истолкование числа e, функция e^x и обратная для нее функция ln x.",
  keywords: "функция область определения множество значений явное неявное задание сложная функция композиция суперпозиция обратная функция основные элементарные функции число e экспонента натуральный логарифм ln x касательная 45 градусов",
  html: String.raw`
    <h2>Понятие функции, сложной и обратной функции</h2>
    <div class="block block-def">
      <span class="block-label">Определение функции</span>
      <p>Если каждому элементу $x \in X$ по некоторому правилу $f$ ставится в соответствие единственное значение $y \in Y$, то говорят, что на множестве $X$ (<strong>области определения</strong> $D(f)$) задана <strong>функция</strong> $y = f(x)$ со <strong>множеством значений</strong> $E(f) \subseteq Y$.</p>
      <p>Функция задана аналитически, если указана формула: <strong>явно</strong> ($y = f(x)$) или <strong>неявно</strong> ($F(x, y) = 0$).</p>
    </div>

    <div class="block block-def">
      <span class="block-label">Сложная и обратная функции</span>
      <ul>
        <li><strong>Сложная функция (композиция, суперпозиция):</strong> если $u = g(x)$ отображает $X \to U$, а $y = f(u)$ отображает $U \to Y$, то функция $y = f(g(x))$ называется сложной функцией.</li>
        <li><strong>Обратная функция:</strong> если каждому $y \in Y$ соответствует единственное $x \in X$ такое, что $f(x) = y$, то определена обратная функция $x = f^{-1}(y)$ (в стандартных обозначениях $y = f^{-1}(x)$; её график симметричен графику $y = f(x)$ относительно биссектрисы $y = x$).</li>
      </ul>
    </div>

    <h2>Основные элементарные функции</h2>
    <div class="block block-thm">
      <span class="block-label">Перечень основных элементарных функций</span>
      <ol>
        <li>степенная: $y = x^\alpha$ ($\alpha \in \mathbb{R}$);</li>
        <li>показательная: $y = a^x$ ($a > 0,\; a \ne 1$);</li>
        <li>логарифмическая: $y = \log_a x$ ($a > 0,\; a \ne 1,\; x > 0$);</li>
        <li>тригонометрические: $y = \sin x,\; \cos x,\; \operatorname{tg} x,\; \operatorname{ctg} x$;</li>
        <li>обратные тригонометрические: $y = \arcsin x,\; \arccos x,\; \operatorname{arctg} x,\; \operatorname{arcctg} x$.</li>
      </ol>
    </div>

    <h2>Геометрическое истолкование числа $e$, функции $e^x$ и $\ln x$</h2>
    <div class="block block-thm">
      <span class="block-label">Число $e$ и его геометрический смысл</span>
      <p>Число $e$ определяется как предел:</p>
      $$e = \lim_{n \to \infty} \left(1 + \frac{1}{n}\right)^n \approx 2{,}71828\dots$$
      <p>(предел существует по теореме Вейерштрасса).</p>
      <p>Рассмотрим семейство графиков показательных функций $y = a^x$ ($a > 1$), проходящих через точку $(0; 1)$. У функции $y = 2^x$ угол наклона касательной в $(0; 1)$ меньше $45^\circ$, у $y = 3^x$ — больше $45^\circ$.</p>
      <p><strong>Геометрический смысл числа $e$:</strong> среди всех показательных функций $y = a^x$ только у экспоненты $y = e^x$ касательная в точке $(0; 1)$ образует с осью $Ox$ угол ровно $45^\circ$ (тангенс угла равен $1$, то есть $(e^x)'\big|_{x=0} = 1$).</p>
    </div>

    <div class="block block-def">
      <span class="block-label">Функция $y = e^x$ и обратная для неё $y = \ln x$</span>
      <p>Функция $y = e^x$ строго возрастает на $\mathbb{R}$ и принимает значения $(0; +\infty)$, поэтому она имеет обратную функцию — <strong>натуральный логарифм</strong> $y = \ln x$ ($D = (0; +\infty)$, $E = \mathbb{R}$).</p>
      <p>График функции $y = \ln x$ симметричен графику $y = e^x$ относительно прямой $y = x$ и имеет в точке $(1; 0)$ касательную под углом $45^\circ$.</p>
    </div>

    <div class="svg-wrap">
      <svg viewBox="0 0 320 260" width="320" height="260" role="img" aria-label="Графики функций e^x и ln x, симметрия относительно y = x и касательные под углом 45 градусов">
        <!-- Оси (начало в (120, 150), масштаб 40 px = 1 ед.) -->
        <line x1="16" y1="150" x2="304" y2="150" stroke="var(--text-muted)" stroke-width="1.2"/>
        <polygon points="304,150 296,146 296,154" fill="var(--text-muted)"/>
        <line x1="120" y1="248" x2="120" y2="14" stroke="var(--text-muted)" stroke-width="1.2"/>
        <polygon points="120,14 116,22 124,22" fill="var(--text-muted)"/>
        <text x="296" y="167" fill="var(--text-muted)" font-size="12">x</text>
        <text x="128" y="23" fill="var(--text-muted)" font-size="12">y</text>
        <text x="106" y="165" fill="var(--text-muted)" font-size="11">O</text>

        <!-- Биссектриса y = x -->
        <line x1="25" y1="245" x2="255" y2="15" stroke="var(--border-strong)" stroke-dasharray="5 4" stroke-width="1.2"/>
        <text x="259" y="22" fill="var(--text-muted)" font-size="11">y = x</text>

        <!-- Касательная к y = e^x в (0;1): y = x + 1 (пересекает Ox в (-1;0) -> (80,150)) -->
        <line x1="40" y1="190" x2="195" y2="35" stroke="var(--text-muted)" stroke-dasharray="3 3" stroke-width="1.1"/>
        <!-- Касательная к y = ln x в (1;0): y = x - 1 -->
        <line x1="115" y1="195" x2="275" y2="35" stroke="var(--text-muted)" stroke-dasharray="3 3" stroke-width="1.1"/>

        <!-- Точная кривая y = e^x -->
        <polyline points="24.0,146.4 32.0,145.6 40.0,144.6 48.0,143.4 56.0,141.9 64.0,140.1 72.0,138.0 80.0,135.3 88.0,132.0 96.0,128.0 104.0,123.2 112.0,117.3 120.0,110.0 128.0,101.1 136.0,90.3 144.0,77.1 152.0,61.0 160.0,41.3 168.0,17.2" fill="none" stroke="var(--accent)" stroke-width="2"/>
        <text x="174" y="29" fill="var(--accent)" font-size="12">y = e<tspan dy="-4" font-size="9">x</tspan></text>

        <!-- Точная кривая y = ln x -->
        <polyline points="123.6,246.0 124.4,238.0 125.4,230.0 126.6,222.0 128.1,214.0 129.9,206.0 132.0,198.0 134.7,190.0 138.0,182.0 142.0,174.0 146.8,166.0 152.7,158.0 160.0,150.0 168.9,142.0 179.7,134.0 192.9,126.0 209.0,118.0 228.7,110.0 252.8,102.0" fill="none" stroke="var(--text)" stroke-width="2"/>
        <text x="242" y="118" fill="var(--text)" font-size="12">y = ln x</text>

        <!-- Точки (0; 1) и (1; 0) -->
        <circle cx="120" cy="110" r="3.6" fill="var(--accent)"/>
        <text x="80" y="106" fill="var(--text)" font-size="11">(0; 1)</text>
        <circle cx="160" cy="150" r="3.6" fill="var(--text)"/>
        <text x="155" y="168" fill="var(--text)" font-size="11">(1; 0)</text>

        <!-- Отметка угла 45° у касательной к y = e^x в точке (-1; 0) = (80, 150) -->
        <path d="M 96 150 A 16 16 0 0 0 91.3 138.7" fill="none" stroke="var(--accent)" stroke-width="1.1"/>
        <text x="100" y="146" fill="var(--accent)" font-size="10">45°</text>
      </svg>
      <div class="svg-caption">Графики $y = e^x$ и $y = \ln x$ симметричны относительно $y = x$; касательные в точках $(0; 1)$ и $(1; 0)$ наклонены под углом $45^\circ$</div>
    </div>
  `
});

window.TICKETS.push({
  id: 13,
  title: "Бесконечно малые и бесконечно большие функции. Свойства бесконечно малых.",
  keywords: "окрестность проколотая окрестность окрестность бесконечности локально ограниченная функция бесконечно малая б.м. бесконечно большая б.б. свойства бесконечно малых сумма произведение связь б.м. и б.б.",
  html: String.raw`
    <h2>Окрестности и локальная ограниченность</h2>
    <div class="block block-def">
      <span class="block-label">Определения окрестностей</span>
      <ul>
        <li><strong>$\delta$-окрестность точки $x_0$:</strong>
          $$U_\delta(x_0) = (x_0 - \delta;\; x_0 + \delta) = \{x : |x - x_0| < \delta\};$$
        </li>
        <li><strong>проколотая $\delta$-окрестность точки $x_0$:</strong>
          $$\mathring{U}_\delta(x_0) = \{x : 0 < |x - x_0| < \delta\};$$
        </li>
        <li><strong>$M$-окрестность бесконечности:</strong>
          $$U_M(\infty) = \{x : |x| > M\}.$$
        </li>
      </ul>
      <p>Функция $f(x)$ называется <strong>локально ограниченной</strong> в точке $x_0$, если $\exists M > 0,\; \delta > 0 : \forall x \in \mathring{U}_\delta(x_0)\; |f(x)| < M$.</p>
    </div>

    <h2>Бесконечно малые и бесконечно большие функции</h2>
    <div class="block block-def">
      <span class="block-label">Определения б.м. и б.б. функций</span>
      <ul>
        <li>Функция $\alpha(x)$ называется <strong>бесконечно малой (б.м.)</strong> при $x \to x_0$, если
          $$\forall \varepsilon > 0\; \exists \delta(\varepsilon) > 0 : \forall x \in \mathring{U}_\delta(x_0)\; |\alpha(x)| < \varepsilon \qquad \left(\text{то есть } \lim_{x \to x_0} \alpha(x) = 0\right).$$
        </li>
        <li>Функция $F(x)$ называется <strong>бесконечно большой (б.б.)</strong> при $x \to x_0$, если
          $$\forall N > 0\; \exists \delta(N) > 0 : \forall x \in \mathring{U}_\delta(x_0)\; |F(x)| > N.$$
        </li>
      </ul>
    </div>

    <h2>Основные свойства бесконечно малых</h2>

    <div class="block block-thm">
      <span class="block-label">Свойство 1 (сумма б.м.)</span>
      <p>Алгебраическая сумма конечного числа бесконечно малых при $x \to x_0$ есть бесконечно малая при $x \to x_0$.</p>
    </div>

    <details class="proof">
      <summary>Доказательство свойства 1</summary>
      <div class="proof-body">
        <p>Докажем для суммы двух б.м. $\alpha_1(x) + \alpha_2(x)$ (для разности $\alpha_1(x) - \alpha_2(x)$ рассуждение отличается только знаком между слагаемыми, так как $|\alpha_1(x) - \alpha_2(x)| \le |\alpha_1(x)| + |\alpha_2(x)|$).</p>
        <p>Возьмём произвольное $\varepsilon > 0$ и положим $\varepsilon_1 = \dfrac{\varepsilon}{2} > 0$. По определению б.м. найдутся $\delta_1 > 0$ и $\delta_2 > 0$ такие, что:</p>
        <ul>
          <li>$|\alpha_1(x)| < \dfrac{\varepsilon}{2}$ для всех $x \in \mathring{U}_{\delta_1}(x_0)$;</li>
          <li>$|\alpha_2(x)| < \dfrac{\varepsilon}{2}$ для всех $x \in \mathring{U}_{\delta_2}(x_0)$.</li>
        </ul>
        <p>Положим $\delta = \min(\delta_1, \delta_2) > 0$. Тогда для всех $x \in \mathring{U}_\delta(x_0)$ выполняются оба неравенства одновременно, и по неравенству треугольника имеем:</p>
        $$|\alpha_1(x) + \alpha_2(x)| \le |\alpha_1(x)| + |\alpha_2(x)| < \frac{\varepsilon}{2} + \frac{\varepsilon}{2} = \varepsilon.$$
        <p>Для суммы $k$ бесконечно малых $\alpha_1(x) + \dots + \alpha_k(x)$ берём $\varepsilon_1 = \dfrac{\varepsilon}{k}$ и $\delta = \min(\delta_1, \dots, \delta_k)$, тогда $|\alpha_1(x) + \dots + \alpha_k(x)| \le |\alpha_1(x)| + \dots + |\alpha_k(x)| < k \cdot \dfrac{\varepsilon}{k} = \varepsilon$. Следовательно, алгебраическая сумма конечного числа б.м. есть б.м., ч.т.д.</p>
      </div>
    </details>

    <div class="block block-thm">
      <span class="block-label">Свойство 2 (произведение локально ограниченной на б.м.)</span>
      <p>Произведение локально ограниченной в точке $x_0$ функции $f(x)$ на бесконечно малую $\alpha(x)$ при $x \to x_0$ есть бесконечно малая при $x \to x_0$.</p>
    </div>

    <details class="proof">
      <summary>Доказательство свойства 2</summary>
      <div class="proof-body">
        <p>Так как $f(x)$ локально ограничена в точке $x_0$, существуют $M > 0$ и $\delta_1 > 0$ такие, что $|f(x)| < M$ для всех $x \in \mathring{U}_{\delta_1}(x_0)$.</p>
        <p>Для любого $\varepsilon > 0$ возьмём $\varepsilon_1 = \dfrac{\varepsilon}{M} > 0$. Так как $\alpha(x)$ — б.м. при $x \to x_0$, существует $\delta_2 > 0$ такое, что $|\alpha(x)| < \dfrac{\varepsilon}{M}$ для всех $x \in \mathring{U}_{\delta_2}(x_0)$.</p>
        <p>Положим $\delta = \min(\delta_1, \delta_2) > 0$. Тогда для всех $x \in \mathring{U}_\delta(x_0)$ выполняются оба неравенства, и получаем:</p>
        $$|f(x)\alpha(x)| = |f(x)| \cdot |\alpha(x)| < M \cdot \frac{\varepsilon}{M} = \varepsilon.$$
        <p>Следовательно, $f(x)\alpha(x)$ — б.м. при $x \to x_0$, ч.т.д.</p>
      </div>
    </details>

    <div class="block block-thm">
      <span class="block-label">Свойство 3 (следствие)</span>
      <p>Произведение конечного числа бесконечно малых (а также произведение константы на бесконечно малую) есть бесконечно малая.</p>
    </div>

    <details class="proof">
      <summary>Обоснование следствия</summary>
      <div class="proof-body">
        <p>Константа $C$ ограничена на всей области ($|C| < |C| + 1$), поэтому по свойству 2 произведение $C \cdot \alpha(x)$ есть б.м.</p>
        <p>Всякая б.м. $\alpha_1(x)$ локально ограничена в точке $x_0$: взяв в определении б.м. $\varepsilon = 1$, найдём $\delta_1 > 0$ такое, что $|\alpha_1(x)| < 1$ для всех $x \in \mathring{U}_{\delta_1}(x_0)$. Тогда по свойству 2 произведение $\alpha_1(x)\alpha_2(x)$ есть б.м. Повторно применяя это утверждение, получаем, что произведение любого конечного числа б.м. есть б.м., ч.т.д.</p>
      </div>
    </details>

    <div class="block block-thm">
      <span class="block-label">Свойство 4 (связь б.м. и б.б.)</span>
      <p>Если $\alpha(x) \ne 0$ в некоторой проколотой окрестности $x_0$ и $\alpha(x)$ — б.м. при $x \to x_0$, то $\dfrac{1}{\alpha(x)}$ — б.б. при $x \to x_0$, и наоборот: если $F(x)$ — б.б. при $x \to x_0$, то $\dfrac{1}{F(x)}$ — б.м. при $x \to x_0$.</p>
    </div>

    <details class="proof">
      <summary>Доказательство свойства 4</summary>
      <div class="proof-body">
        <p><strong>Прямое утверждение:</strong> пусть $\alpha(x) \ne 0$ — б.м. при $x \to x_0$. Для любого $N > 0$ положим $\varepsilon = \dfrac{1}{N} > 0$. По определению б.м. найдётся $\delta > 0$ такое, что для всех $x \in \mathring{U}_\delta(x_0)$ выполняется $0 < |\alpha(x)| < \varepsilon = \dfrac{1}{N}$. Переходя к обратным величинам, получаем:</p>
        $$\left|\frac{1}{\alpha(x)}\right| = \frac{1}{|\alpha(x)|} > \frac{1}{\varepsilon} = N.$$
        <p>Следовательно, $\dfrac{1}{\alpha(x)}$ — б.б. при $x \to x_0$.</p>
        <p><strong>Обратное утверждение:</strong> пусть $F(x)$ — б.б. при $x \to x_0$. Для любого $\varepsilon > 0$ положим $N = \dfrac{1}{\varepsilon} > 0$. По определению б.б. найдётся $\delta > 0$ такое, что для всех $x \in \mathring{U}_\delta(x_0)$ выполняется $|F(x)| > N = \dfrac{1}{\varepsilon} > 0$. Переходя к обратным величинам, получаем:</p>
        $$\left|\frac{1}{F(x)}\right| = \frac{1}{|F(x)|} < \frac{1}{N} = \varepsilon.$$
        <p>Следовательно, $\dfrac{1}{F(x)}$ — б.м. при $x \to x_0$, ч.т.д.</p>
      </div>
    </details>
  `
});

window.TICKETS.push({
  id: 14,
  title: "Предел функции (два определения). Односторонние пределы. Критерий существования предела.",
  keywords: "предел функции определение по Коши эпсилон дельта определение по Гейне последовательности односторонние пределы левосторонний правосторонний критерий существования предела",
  html: String.raw`
    <h2>Два определения предела функции</h2>
    <div class="block block-def">
      <span class="block-label">Определение 1 (по Коши, на языке «$\varepsilon$-$\delta$»)</span>
      <p>Число $A$ называется <strong>пределом функции</strong> $y = f(x)$ в точке $x_0$ ($\lim_{x \to x_0} f(x) = A$), если для любого сколь угодно малого $\varepsilon > 0$ существует $\delta(\varepsilon) > 0$ такое, что для всех $x \in \mathring{U}_\delta(x_0) \cap X$ (то есть $0 < |x - x_0| < \delta$) выполняется неравенство $|f(x) - A| < \varepsilon$:</p>
      $$\lim_{x \to x_0} f(x) = A \iff \forall \varepsilon > 0\; \exists \delta(\varepsilon) > 0 : \forall x \in \mathring{U}_\delta(x_0) \cap X \;\; |f(x) - A| < \varepsilon.$$
    </div>

    <div class="block block-def">
      <span class="block-label">Определение 2 (по Гейне, на языке последовательностей)</span>
      <p>Число $A$ называется <strong>пределом функции</strong> $y = f(x)$ при $x \to x_0$, если для любой последовательности $\{x_n\} \subset X$, сходящейся к $x_0$ и такой, что $x_n \ne x_0$, соответствующая последовательность значений функции $\{f(x_n)\}$ сходится к $A$.</p>
    </div>

    <div class="block block-note">
      <span class="block-label">Замечание</span>
      <p>Определения предела функции по Коши и по Гейне эквивалентны.</p>
    </div>

    <div class="svg-wrap">
      <svg viewBox="0 0 380 215" width="380" height="215" role="img" aria-label="Геометрический смысл определения предела функции по Коши">
        <!-- Полоса (A - eps, A + eps) -->
        <rect x="46" y="62" width="310" height="56" fill="var(--accent-soft)"/>
        <!-- Прямоугольник окрестности (x0 - delta, x0 + delta) x (A - eps, A + eps) -->
        <rect x="150" y="62" width="90" height="56" fill="none" stroke="var(--accent-border)" stroke-dasharray="4 3" stroke-width="1.2"/>

        <!-- Оси -->
        <line x1="22" y1="184" x2="362" y2="184" stroke="var(--text-muted)" stroke-width="1.2"/>
        <polygon points="362,184 354,180 354,188" fill="var(--text-muted)"/>
        <line x1="46" y1="204" x2="46" y2="16" stroke="var(--text-muted)" stroke-width="1.2"/>
        <polygon points="46,16 42,24 50,24" fill="var(--text-muted)"/>
        <text x="355" y="201" fill="var(--text-muted)" font-size="12">x</text>
        <text x="54" y="24" fill="var(--text-muted)" font-size="12">y</text>

        <!-- Проекции A, A±eps и x0, x0±delta -->
        <line x1="46" y1="90" x2="195" y2="90" stroke="var(--border-strong)" stroke-dasharray="4 3" stroke-width="1"/>
        <line x1="195" y1="90" x2="195" y2="184" stroke="var(--border-strong)" stroke-dasharray="4 3" stroke-width="1"/>
        <line x1="150" y1="118" x2="150" y2="184" stroke="var(--border-strong)" stroke-dasharray="3 3" stroke-width="1"/>
        <line x1="240" y1="62" x2="240" y2="184" stroke="var(--border-strong)" stroke-dasharray="3 3" stroke-width="1"/>

        <!-- График функции y = f(x) -->
        <path d="M 65 162 C 110 144 148 114 195 90 C 242 66 284 54 338 38" fill="none" stroke="var(--accent)" stroke-width="2"/>
        <!-- Выколотая точка (x0; A) -->
        <circle cx="195" cy="90" r="4.2" fill="var(--bg)" stroke="var(--accent)" stroke-width="2"/>

        <!-- Подписи -->
        <text x="7" y="66" fill="var(--text-muted)" font-size="11">A+ε</text>
        <text x="27" y="94" fill="var(--accent)" font-size="12">A</text>
        <text x="7" y="122" fill="var(--text-muted)" font-size="11">A−ε</text>

        <text x="128" y="200" fill="var(--text-muted)" font-size="11">x₀−δ</text>
        <text x="189" y="200" fill="var(--accent)" font-size="12">x₀</text>
        <text x="225" y="200" fill="var(--text-muted)" font-size="11">x₀+δ</text>
        <text x="305" y="34" fill="var(--accent)" font-size="12">y = f(x)</text>
      </svg>
      <div class="svg-caption">Геометрический смысл определения по Коши: для всех $x \in \mathring{U}_\delta(x_0)$ график лежит в полосе $(A - \varepsilon;\; A + \varepsilon)$</div>
    </div>

    <h2>Односторонние пределы</h2>
    <div class="block block-def">
      <span class="block-label">Левосторонний и правосторонний пределы</span>
      <ul>
        <li><strong>Левосторонний предел:</strong>
          $$f(x_0 - 0) = \lim_{x \to x_0 - 0} f(x) = A_1 \iff \forall \varepsilon > 0\; \exists \delta > 0 : \forall x \in (x_0 - \delta;\; x_0)\; |f(x) - A_1| < \varepsilon.$$
        </li>
        <li><strong>Правосторонний предел:</strong>
          $$f(x_0 + 0) = \lim_{x \to x_0 + 0} f(x) = A_2 \iff \forall \varepsilon > 0\; \exists \delta > 0 : \forall x \in (x_0;\; x_0 + \delta)\; |f(x) - A_2| < \varepsilon.$$
        </li>
      </ul>
    </div>

    <h2>Критерий существования предела</h2>
    <div class="block block-thm">
      <span class="block-label">Критерий существования предела функции</span>
      <p>Предел $\lim_{x \to x_0} f(x) = A$ существует тогда и только тогда, когда существуют оба односторонних предела и они равны друг другу:</p>
      $$\lim_{x \to x_0} f(x) = A \iff f(x_0 - 0) = f(x_0 + 0) = A.$$
    </div>
  `
});

window.TICKETS.push({
  id: 15,
  title: "Свойства предела функции.",
  keywords: "свойства предела функции единственность локальная ограниченность сохранение знака отделимость от нуля предельный переход в неравенствах теорема о пределе промежуточной функции о двух милиционерах связь предела с бесконечно малой",
  html: String.raw`
    <p>Пусть существует конечный предел $\lim_{x \to x_0} f(x) = A$. Тогда справедливы следующие свойства:</p>

    <div class="block block-thm">
      <span class="block-label">Основные свойства предела функции</span>
      <ol>
        <li><strong>Единственность предела:</strong> функция в точке $x_0$ не может иметь двух различных пределов.</li>
        <li><strong>Локальная ограниченность:</strong> если функция имеет конечный предел в точке $x_0$, то она ограничена в некоторой проколотой окрестности $\mathring{U}_\delta(x_0)$.</li>
        <li><strong>Сохранение знака (отделимость от нуля):</strong> если $A \ne 0$, то существует $\mathring{U}_\delta(x_0)$, в которой функция $f(x)$ сохраняет знак числа $A$ (более того, $|f(x)| > \dfrac{|A|}{2}$).</li>
        <li><strong>Предельный переход в неравенствах:</strong> если в $\mathring{U}_\delta(x_0)$ выполняется $f(x) \le g(x)$ и существуют конечные пределы $\lim_{x \to x_0} f(x) = A$ и $\lim_{x \to x_0} g(x) = B$, то $A \le B$.</li>
        <li><strong>Теорема о пределе промежуточной функции («о двух милиционерах»):</strong> если в $\mathring{U}_\delta(x_0)$ выполняется $\varphi(x) \le f(x) \le \psi(x)$ и $\lim_{x \to x_0} \varphi(x) = \lim_{x \to x_0} \psi(x) = A$, то существует $\lim_{x \to x_0} f(x) = A$.</li>
        <li><strong>Связь предела с бесконечно малой:</strong>
          $$\lim_{x \to x_0} f(x) = A \iff f(x) = A + \alpha(x),$$
          где $\alpha(x)$ — бесконечно малая при $x \to x_0$.
        </li>
      </ol>
    </div>

    <div class="svg-wrap">
      <svg viewBox="0 0 380 190" width="380" height="190" role="img" aria-label="Теорема о пределе промежуточной функции">
        <!-- Оси -->
        <line x1="22" y1="164" x2="362" y2="164" stroke="var(--text-muted)" stroke-width="1.2"/>
        <polygon points="362,164 354,160 354,168" fill="var(--text-muted)"/>
        <line x1="46" y1="180" x2="46" y2="16" stroke="var(--text-muted)" stroke-width="1.2"/>
        <polygon points="46,16 42,24 50,24" fill="var(--text-muted)"/>
        <text x="355" y="180" fill="var(--text-muted)" font-size="12">x</text>
        <text x="54" y="24" fill="var(--text-muted)" font-size="12">y</text>

        <!-- Проекции (x0; A) -->
        <line x1="46" y1="90" x2="200" y2="90" stroke="var(--border-strong)" stroke-dasharray="4 3" stroke-width="1"/>
        <line x1="200" y1="90" x2="200" y2="164" stroke="var(--border-strong)" stroke-dasharray="4 3" stroke-width="1"/>

        <!-- Верхняя функция psi(x) -->
        <polyline points="70,30.9 80,39.6 90,47.6 100,55.0 110,61.6 120,67.6 130,72.8 140,77.4 150,81.2 160,84.4 170,86.8 180,88.6 190,89.7 200,90.0 210,89.7 220,88.6 230,86.8 240,84.4 250,81.2 260,77.4 270,72.8 280,67.6 290,61.6 300,55.0 310,47.6 320,39.6 330,30.9" fill="none" stroke="var(--text-muted)" stroke-width="1.5"/>
        <!-- Нижняя функция phi(x) -->
        <polyline points="70,149.2 80,140.4 90,132.3 100,125.0 110,118.3 120,112.4 130,107.2 140,102.6 150,98.8 160,95.6 170,93.2 180,91.4 190,90.3 200,90.0 210,90.3 220,91.4 230,93.2 240,95.6 250,98.8 260,102.6 270,107.2 280,112.4 290,118.3 300,125.0 310,132.3 320,140.4 330,149.2" fill="none" stroke="var(--text-muted)" stroke-width="1.5"/>
        <!-- Промежуточная функция f(x), строго между phi(x) и psi(x) -->
        <polyline points="70,75.2 75,68.8 80,64.5 85,62.4 90,62.2 95,63.6 100,66.3 105,70.0 110,74.2 115,78.5 120,82.7 125,86.4 130,89.5 135,91.9 140,93.5 145,94.3 150,94.6 155,94.3 160,93.7 165,92.9 170,92.1 175,91.4 180,90.8 185,90.3 190,90.1 195,90.0 200,90.0 205,90.0 210,89.9 215,89.7 220,89.2 225,88.6 230,87.9 235,87.1 240,86.3 245,85.7 250,85.4 255,85.7 260,86.5 265,88.1 270,90.5 275,93.6 280,97.3 285,101.5 290,105.8 295,110.0 300,113.7 305,116.4 310,117.8 315,117.6 320,115.5 325,111.2 330,104.8" fill="none" stroke="var(--accent)" stroke-width="2"/>

        <!-- Общая предельная точка (x0; A) -->
        <circle cx="200" cy="90" r="4" fill="var(--bg)" stroke="var(--accent)" stroke-width="2"/>

        <!-- Подписи -->
        <text x="28" y="94" fill="var(--accent)" font-size="12">A</text>
        <text x="194" y="180" fill="var(--accent)" font-size="12">x₀</text>
        <text x="334" y="34" fill="var(--text-muted)" font-size="12">ψ(x)</text>
        <text x="334" y="109" fill="var(--accent)" font-size="12">f(x)</text>
        <text x="334" y="152" fill="var(--text-muted)" font-size="12">φ(x)</text>
      </svg>
      <div class="svg-caption">Иллюстрация свойства 5: при $\varphi(x) \le f(x) \le \psi(x)$ и $\lim \varphi = \lim \psi = A$ предел $\lim f(x) = A$</div>
    </div>
  `
});