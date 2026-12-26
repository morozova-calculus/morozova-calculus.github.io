window.TICKETS = window.TICKETS || [];

window.TICKETS.push({
  id: 16,
  title: "Теоремы о вычислении предела функции.",
  keywords: "теоремы о вычислении предела функции арифметические теоремы предел суммы разности произведения частного вынесение постоянного множителя предел сложной функции композиция бесконечно малые",
  html: String.raw`
    <p>Пусть в точке $x_0$ существуют конечные пределы $\lim_{x \to x_0} f(x) = A$ и $\lim_{x \to x_0} g(x) = B$. Тогда справедливы следующие теоремы:</p>

    <div class="block block-thm">
      <span class="block-label">Арифметические теоремы и предел сложной функции</span>
      <ol>
        <li><strong>Предел суммы (разности):</strong>
          $$\lim_{x \to x_0} \bigl(f(x) \pm g(x)\bigr) = \lim_{x \to x_0} f(x) \pm \lim_{x \to x_0} g(x) = A \pm B.$$
        </li>
        <li><strong>Предел произведения:</strong>
          $$\lim_{x \to x_0} \bigl(f(x) \cdot g(x)\bigr) = \lim_{x \to x_0} f(x) \cdot \lim_{x \to x_0} g(x) = A \cdot B.$$
          <em>Следствие:</em> постоянный множитель можно выносить за знак предела:
          $$\lim_{x \to x_0} c\,f(x) = cA.$$
        </li>
        <li><strong>Предел частного</strong> (при условии $B \ne 0$):
          $$\lim_{x \to x_0} \frac{f(x)}{g(x)} = \frac{\lim_{x \to x_0} f(x)}{\lim_{x \to x_0} g(x)} = \frac{A}{B}.$$
        </li>
        <li><strong>Предел сложной функции:</strong> если $\lim_{x \to x_0} g(x) = u_0$ (причём $g(x) \ne u_0$ в $\mathring{U}_\delta(x_0)$) и $\lim_{u \to u_0} f(u) = A$, то
          $$\lim_{x \to x_0} f\bigl(g(x)\bigr) = A.$$
        </li>
      </ol>
    </div>

    <details class="proof">
      <summary>Доказательство арифметических теорем (через бесконечно малые)</summary>
      <div class="proof-body">
        <p>По свойству связи предела функции с бесконечно малой (если $\lim_{x \to x_0} f(x) = A$ и $\lim_{x \to x_0} g(x) = B$), функции $f(x)$ и $g(x)$ представимы в виде:</p>
        $$f(x) = A + \alpha(x), \qquad g(x) = B + \beta(x),$$
        <p>где $\alpha(x)$ и $\beta(x)$ — бесконечно малые при $x \to x_0$.</p>

        <p><strong>1. Предел суммы (разности):</strong> сложим (вычтем) эти равенства:</p>
        $$f(x) \pm g(x) = \bigl(A + \alpha(x)\bigr) \pm \bigl(B + \beta(x)\bigr) = (A \pm B) + \bigl(\alpha(x) \pm \beta(x)\bigr).$$
        <p>По свойству б.м. алгебраическая сумма конечного числа б.м. есть б.м., поэтому $\gamma(x) = \alpha(x) \pm \beta(x)$ — б.м. при $x \to x_0$. По обратной части свойства связи предела с б.м. получаем:</p>
        $$\lim_{x \to x_0} \bigl(f(x) \pm g(x)\bigr) = A \pm B.$$

        <p><strong>2. Предел произведения:</strong> перемножим $f(x)$ и $g(x)$ и раскроем скобки:</p>
        $$f(x) \cdot g(x) = \bigl(A + \alpha(x)\bigr)\bigl(B + \beta(x)\bigr) = AB + A\beta(x) + B\alpha(x) + \alpha(x)\beta(x).$$
        <p>По свойствам б.м. произведения константы на б.м. ($A\beta(x)$ и $B\alpha(x)$) и произведение двух б.м. ($\alpha(x)\beta(x)$) являются б.м. при $x \to x_0$, а значит их сумма $\gamma(x) = A\beta(x) + B\alpha(x) + \alpha(x)\beta(x)$ также есть б.м. при $x \to x_0$. Следовательно:</p>
        $$\lim_{x \to x_0} \bigl(f(x) \cdot g(x)\bigr) = AB.$$
        <p><em>Следствие:</em> положив $g(x) \equiv c$ (для постоянной функции $\lim_{x \to x_0} c = c$), получаем $\lim_{x \to x_0} c\,f(x) = c \cdot \lim_{x \to x_0} f(x) = cA$.</p>

        <p><strong>3. Предел частного (при $B \ne 0$):</strong> так как $\lim_{x \to x_0} g(x) = B \ne 0$, по свойству отделимости от нуля существует проколотая окрестность $\mathring{U}_\delta(x_0)$, в которой $|g(x)| > \dfrac{|B|}{2} > 0$, то есть $g(x) \ne 0$. Вычтем $\dfrac{A}{B}$ из $\dfrac{f(x)}{g(x)}$:</p>
        $$\frac{f(x)}{g(x)} - \frac{A}{B} = \frac{A + \alpha(x)}{B + \beta(x)} - \frac{A}{B} = \frac{B\bigl(A + \alpha(x)\bigr) - A\bigl(B + \beta(x)\bigr)}{B\bigl(B + \beta(x)\bigr)} = \frac{AB + B\alpha(x) - AB - A\beta(x)}{B \cdot g(x)} = \frac{1}{B \cdot g(x)} \cdot \bigl(B\alpha(x) - A\beta(x)\bigr).$$
        <p>В окрестности $\mathring{U}_\delta(x_0)$ из неравенства $|g(x)| > \dfrac{|B|}{2}$ следует оценка:</p>
        $$\left|\frac{1}{B \cdot g(x)}\right| = \frac{1}{|B| \cdot |g(x)|} < \frac{1}{|B| \cdot \frac{|B|}{2}} = \frac{2}{B^2},$$
        <p>значит функция $\dfrac{1}{B \cdot g(x)}$ локально ограничена в точке $x_0$. Множитель $B\alpha(x) - A\beta(x)$ является б.м. при $x \to x_0$ как алгебраическая сумма произведений констант на б.м. По свойству б.м. произведение локально ограниченной функции на б.м. есть б.м., поэтому $\gamma(x) = \dfrac{f(x)}{g(x)} - \dfrac{A}{B}$ — б.м. при $x \to x_0$. Отсюда $\dfrac{f(x)}{g(x)} = \dfrac{A}{B} + \gamma(x)$, и следовательно:</p>
        $$\lim_{x \to x_0} \frac{f(x)}{g(x)} = \frac{A}{B}, \quad \text{ч.т.д.}$$
      </div>
    </details>
  `
});

window.TICKETS.push({
  id: 17,
  title: "Замечательные пределы.",
  keywords: "замечательные пределы первый замечательный предел sin x / x второй замечательный предел число e следствия тангенс арксинус арктангенс логарифм экспонента показательная степенная единичная окружность площади",
  html: String.raw`
    <h2>Первый замечательный предел</h2>
    <div class="block block-thm">
      <span class="block-label">Первый замечательный предел</span>
      $$\lim_{x \to 0} \frac{\sin x}{x} = 1.$$
    </div>

    <details class="proof">
      <summary>Доказательство первого замечательного предела</summary>
      <div class="proof-body">
        <p>Рассмотрим сначала $x \in \left(0;\; \dfrac{\pi}{2}\right)$. На единичной окружности с центром в $O(0; 0)$ и радиусом $R = 1$ отложим от положительной полуоси $Ox$ центральный угол $x$ (в радианах). Обозначим точки $A(1; 0)$, $B(\cos x;\; \sin x)$ на окружности и точку $C(1;\; \operatorname{tg} x)$ пересечения луча $OB$ с касательной к окружности в точке $A$.</p>
        <p>Сравним площади треугольника $OAB$, кругового сектора $OAB$ и большего прямоугольного треугольника $OAC$ (так как $\triangle OAB \subset \text{сектор } OAB \subset \triangle OAC$):</p>
        <ul>
          <li>площадь $\triangle OAB$: $S_{\triangle OAB} = \dfrac{1}{2} \cdot |OA| \cdot |OB| \cdot \sin x = \dfrac{1}{2} \cdot 1 \cdot 1 \cdot \sin x = \dfrac{1}{2}\sin x$;</li>
          <li>площадь сектора $OAB$: $S_{\text{сект}} = \dfrac{1}{2} R^2 x = \dfrac{1}{2} \cdot 1^2 \cdot x = \dfrac{1}{2}x$;</li>
          <li>площадь $\triangle OAC$: $S_{\triangle OAC} = \dfrac{1}{2} \cdot |OA| \cdot |AC| = \dfrac{1}{2} \cdot 1 \cdot \operatorname{tg} x = \dfrac{1}{2}\operatorname{tg} x$.</li>
        </ul>
        <p>Отсюда получаем двойное неравенство:</p>
        $$\frac{1}{2}\sin x < \frac{1}{2}x < \frac{1}{2}\operatorname{tg} x.$$
        <p>Так как $x \in \left(0;\; \dfrac{\pi}{2}\right)$, имеем $\sin x > 0$. Разделим все три части неравенства на положительную величину $\dfrac{1}{2}\sin x$:</p>
        $$1 < \frac{x}{\sin x} < \frac{\operatorname{tg} x}{\sin x} = \frac{\sin x}{\cos x \cdot \sin x} = \frac{1}{\cos x}.$$
        <p>Все три выражения положительны; перевернув дроби (перейдя к обратным величинам, с изменением знаков неравенств на противоположные), получаем:</p>
        $$\cos x < \frac{\sin x}{x} < 1.$$
        <p>Проверим интервал $x \in \left(-\dfrac{\pi}{2};\; 0\right)$: положим $t = -x \in \left(0;\; \dfrac{\pi}{2}\right)$. В силу чётности функций $\cos(-t) = \cos t$ и $\dfrac{\sin(-t)}{-t} = \dfrac{-\sin t}{-t} = \dfrac{\sin t}{t}$, неравенство $\cos x < \dfrac{\sin x}{x} < 1$ выполняется и для всех $x \in \left(-\dfrac{\pi}{2};\; 0\right)$.</p>
        <p>Таким образом, неравенство $\cos x < \dfrac{\sin x}{x} < 1$ справедливо для всех $x \in \mathring{U}_{\pi/2}(0)$. При $x \to 0$ имеем $\lim_{x \to 0} \cos x = 1$ и $\lim_{x \to 0} 1 = 1$, откуда по теореме о пределе промежуточной функции получаем:</p>
        $$\lim_{x \to 0} \frac{\sin x}{x} = 1, \quad \text{ч.т.д.}$$
      </div>
    </details>

    <div class="svg-wrap">
      <svg viewBox="0 0 280 220" width="280" height="220" role="img" aria-label="Сравнение площадей на единичной окружности для доказательства первого замечательного предела">
        <!-- Заливка сектора OAB -->
        <path d="M 60 185 L 195 185 A 135 135 0 0 0 166.4 101.9 Z" fill="var(--accent-soft)"/>

        <!-- Оси -->
        <line x1="28" y1="185" x2="255" y2="185" stroke="var(--text-muted)" stroke-width="1.2"/>
        <polygon points="255,185 247,181 247,189" fill="var(--text-muted)"/>
        <line x1="60" y1="208" x2="60" y2="20" stroke="var(--text-muted)" stroke-width="1.2"/>
        <polygon points="60,20 56,28 64,28" fill="var(--text-muted)"/>
        <text x="248" y="201" fill="var(--text-muted)" font-size="12">x</text>
        <text x="45" y="28" fill="var(--text-muted)" font-size="12">y</text>
        <text x="45" y="200" fill="var(--text-muted)" font-size="12">O</text>

        <!-- Четверть единичной окружности -->
        <path d="M 195.0 185.0 A 135 135 0 0 0 60.0 50.0" fill="none" stroke="var(--border-strong)" stroke-width="1.3"/>
        <!-- Дуга сектора AB -->
        <path d="M 195.0 185.0 A 135 135 0 0 0 166.4 101.9" fill="none" stroke="var(--accent)" stroke-width="2"/>

        <!-- Касательная AC (длина tg x) -->
        <line x1="195" y1="185" x2="195" y2="79.5" stroke="var(--text)" stroke-width="1.6"/>
        <!-- Луч OC через B -->
        <line x1="60" y1="185" x2="195" y2="79.5" stroke="var(--accent)" stroke-width="1.7"/>
        <!-- Хорда AB -->
        <line x1="195" y1="185" x2="166.4" y2="101.9" stroke="var(--text)" stroke-width="1.4"/>
        <!-- Высота sin x из B на OA -->
        <line x1="166.4" y1="101.9" x2="166.4" y2="185" stroke="var(--text-muted)" stroke-dasharray="4 3" stroke-width="1.2"/>

        <!-- Знаки прямого угла -->
        <polyline points="186,185 186,176 195,176" fill="none" stroke="var(--text-muted)" stroke-width="1"/>
        <polyline points="158,185 158,177 166.4,177" fill="none" stroke="var(--text-muted)" stroke-width="1"/>

        <!-- Дуга угла x -->
        <path d="M 96.0 185.0 A 36 36 0 0 0 88.4 162.8" fill="none" stroke="var(--accent)" stroke-width="1.3"/>
        <text x="102" y="176" fill="var(--accent)" font-size="12">x</text>

        <!-- Точки -->
        <circle cx="195" cy="185" r="3.4" fill="var(--text)"/>
        <circle cx="166.4" cy="101.9" r="3.5" fill="var(--accent)"/>
        <circle cx="195" cy="79.5" r="3.4" fill="var(--text)"/>

        <!-- Подписи -->
        <text x="196" y="201" fill="var(--text)" font-size="12">A(1; 0)</text>
        <text x="150" y="96" fill="var(--text)" font-size="12">B</text>
        <text x="202" y="81" fill="var(--text)" font-size="12">C</text>
        <text x="131" y="152" fill="var(--text-muted)" font-size="11">sin x</text>
        <text x="202" y="138" fill="var(--text-muted)" font-size="11">tg x</text>
      </svg>
      <div class="svg-caption">Единичная окружность: $S_{\triangle OAB} < S_{\text{сект } OAB} < S_{\triangle OAC}$, то есть $\frac{1}{2}\sin x < \frac{1}{2}x < \frac{1}{2}\operatorname{tg} x$</div>
    </div>

    <div class="block block-thm">
      <span class="block-label">Следствия из первого замечательного предела</span>
      $$\lim_{x \to 0} \frac{\operatorname{tg} x}{x} = 1, \qquad \lim_{x \to 0} \frac{\arcsin x}{x} = 1, \qquad \lim_{x \to 0} \frac{\operatorname{arctg} x}{x} = 1, \qquad \lim_{x \to 0} \frac{1 - \cos x}{x^2} = \frac{1}{2}.$$
    </div>

    <h2>Второй замечательный предел</h2>
    <div class="block block-thm">
      <span class="block-label">Второй замечательный предел</span>
      $$\lim_{x \to \infty} \left(1 + \frac{1}{x}\right)^x = e \iff \lim_{\alpha \to 0} (1 + \alpha)^{1/\alpha} = e.$$
    </div>

    <div class="block block-thm">
      <span class="block-label">Следствия из второго замечательного предела (при $x \to 0$)</span>
      $$\lim_{x \to 0} \frac{\ln(1 + x)}{x} = 1, \qquad \lim_{x \to 0} \frac{e^x - 1}{x} = 1, \qquad \lim_{x \to 0} \frac{a^x - 1}{x} = \ln a, \qquad \lim_{x \to 0} \frac{(1 + x)^\mu - 1}{x} = \mu.$$
    </div>
  `
});

window.TICKETS.push({
  id: 18,
  title: "Сравнение бесконечно малых. Эквивалентные бесконечно малые.",
  keywords: "сравнение бесконечно малых порядок малости о-малое o(beta) бесконечно малые одного порядка эквивалентные бесконечно малые теорема о замене на эквивалентные таблица эквивалентностей",
  html: String.raw`
    <h2>Сравнение бесконечно малых</h2>
    <div class="block block-def">
      <span class="block-label">Определения</span>
      <p>Пусть $\alpha(x)$ и $\beta(x)$ — бесконечно малые при $x \to x_0$ ($\beta(x) \ne 0$ в $\mathring{U}_\delta(x_0)$).</p>
      <ul>
        <li>Если $\lim_{x \to x_0} \dfrac{\alpha(x)}{\beta(x)} = 0$, то $\alpha(x)$ называется <strong>б.м. более высокого порядка малости</strong>, чем $\beta(x)$; пишут $\alpha(x) = o(\beta(x))$.</li>
        <li>Если $\lim_{x \to x_0} \dfrac{\alpha(x)}{\beta(x)} = c \ne 0$, то $\alpha(x)$ и $\beta(x)$ — <strong>б.м. одного порядка</strong>.</li>
        <li>Если $\lim_{x \to x_0} \dfrac{\alpha(x)}{\beta(x)} = 1$, то $\alpha(x)$ и $\beta(x)$ называются <strong>эквивалентными б.м.</strong> ($\alpha(x) \sim \beta(x)$).</li>
      </ul>
    </div>

    <h2>Замена бесконечно малых на эквивалентные</h2>
    <div class="block block-thm">
      <span class="block-label">Теорема о замене б.м. на эквивалентные</span>
      <p>Если $\alpha_1 \sim \beta_1$ и $\alpha_2 \sim \beta_2$ при $x \to x_0$, то (при существовании пределов в правых частях):</p>
      $$\lim_{x \to x_0} \frac{\alpha_1(x)}{\alpha_2(x)} = \lim_{x \to x_0} \frac{\beta_1(x)}{\beta_2(x)}, \qquad \lim_{x \to x_0} \bigl(\alpha_1(x) \cdot \alpha_2(x)\bigr) = \lim_{x \to x_0} \bigl(\beta_1(x) \cdot \beta_2(x)\bigr).$$
    </div>

    <details class="proof">
      <summary>Доказательство теоремы о замене б.м. на эквивалентные (для частного и произведения)</summary>
      <div class="proof-body">
        <p>По определению эквивалентности бесконечно малых из условий $\alpha_1 \sim \beta_1$ и $\alpha_2 \sim \beta_2$ при $x \to x_0$ имеем:</p>
        $$\lim_{x \to x_0} \frac{\alpha_1(x)}{\beta_1(x)} = 1, \qquad \lim_{x \to x_0} \frac{\alpha_2(x)}{\beta_2(x)} = 1.$$
        <p>Из второго равенства по теореме о пределе частного также следует $\lim_{x \to x_0} \dfrac{\beta_2(x)}{\alpha_2(x)} = \dfrac{1}{1} = 1$.</p>

        <p><strong>1. Для частного:</strong> умножим и разделим дробь $\dfrac{\alpha_1(x)}{\alpha_2(x)}$ на $\beta_1(x)$ и $\beta_2(x)$:</p>
        $$\frac{\alpha_1(x)}{\alpha_2(x)} = \frac{\alpha_1(x)}{\beta_1(x)} \cdot \frac{\beta_2(x)}{\alpha_2(x)} \cdot \frac{\beta_1(x)}{\beta_2(x)}.$$
        <p>Переходя к пределу при $x \to x_0$ по теореме о пределе произведения, получаем:</p>
        $$\lim_{x \to x_0} \frac{\alpha_1(x)}{\alpha_2(x)} = \lim_{x \to x_0} \frac{\alpha_1(x)}{\beta_1(x)} \cdot \lim_{x \to x_0} \frac{\beta_2(x)}{\alpha_2(x)} \cdot \lim_{x \to x_0} \frac{\beta_1(x)}{\beta_2(x)} = 1 \cdot 1 \cdot \lim_{x \to x_0} \frac{\beta_1(x)}{\beta_2(x)} = \lim_{x \to x_0} \frac{\beta_1(x)}{\beta_2(x)}.$$

        <p><strong>2. Для произведения:</strong> запишем тождество:</p>
        $$\alpha_1(x) \cdot \alpha_2(x) = \frac{\alpha_1(x)}{\beta_1(x)} \cdot \frac{\alpha_2(x)}{\beta_2(x)} \cdot \bigl(\beta_1(x) \cdot \beta_2(x)\bigr).$$
        <p>Переходя к пределу при $x \to x_0$ по теореме о пределе произведения, получаем:</p>
        $$\lim_{x \to x_0} \bigl(\alpha_1(x) \cdot \alpha_2(x)\bigr) = \lim_{x \to x_0} \frac{\alpha_1(x)}{\beta_1(x)} \cdot \lim_{x \to x_0} \frac{\alpha_2(x)}{\beta_2(x)} \cdot \lim_{x \to x_0} \bigl(\beta_1(x) \cdot \beta_2(x)\bigr) = 1 \cdot 1 \cdot \lim_{x \to x_0} \bigl(\beta_1(x) \cdot \beta_2(x)\bigr) = \lim_{x \to x_0} \bigl(\beta_1(x) \cdot \beta_2(x)\bigr), \quad \text{ч.т.д.}$$
      </div>
    </details>

    <div class="block block-note">
      <span class="block-label">Важное замечание</span>
      <p><strong>Заменять б.м. на эквивалентные можно только в сомножителях (произведении и частном), но не в сумме или разности!</strong></p>
    </div>

    <h2>Таблица основных эквивалентных бесконечно малых</h2>
    <div class="block block-thm">
      <span class="block-label">Основные эквивалентности при $\alpha \to 0$</span>
      $$\sin\alpha \sim \operatorname{tg}\alpha \sim \arcsin\alpha \sim \operatorname{arctg}\alpha \sim \ln(1 + \alpha) \sim e^\alpha - 1 \sim \alpha;$$
      $$1 - \cos\alpha \sim \frac{\alpha^2}{2}, \qquad a^\alpha - 1 \sim \alpha\ln a, \qquad (1 + \alpha)^\mu - 1 \sim \mu\alpha.$$
    </div>
  `
});

window.TICKETS.push({
  id: 19,
  title: "Непрерывные функции: два определения и свойства. Непрерывность элементарных функций.",
  keywords: "непрерывная функция два определения непрерывности язык пределов язык приращений свойства непрерывных функций сложная обратная правило внесения предела непрерывность элементарных функций",
  html: String.raw`
    <p>Пусть функция $y = f(x)$ определена в точке $x_0$ и некоторой её окрестности $U_\delta(x_0)$.</p>

    <h2>Два определения непрерывности функции в точке $x_0$</h2>
    <div class="block block-def">
      <span class="block-label">Определения непрерывности в точке $x_0$</span>
      <ol>
        <li><strong>На языке пределов:</strong> существует конечный предел функции в точке $x_0$, и он равен значению функции в этой точке:
          $$\lim_{x \to x_0} f(x) = f(x_0) \qquad \bigl(\text{то есть } f(x_0 - 0) = f(x_0 + 0) = f(x_0)\bigr).$$
        </li>
        <li><strong>На языке приращений:</strong> бесконечно малому приращению аргумента $\Delta x = x - x_0 \to 0$ соответствует бесконечно малое приращение функции $\Delta y = f(x_0 + \Delta x) - f(x_0) \to 0$:
          $$\lim_{\Delta x \to 0} \Delta y = 0.$$
        </li>
      </ol>
    </div>

    <h2>Свойства функций, непрерывных в точке $x_0$</h2>
    <div class="block block-thm">
      <span class="block-label">Основные свойства непрерывных функций</span>
      <ul>
        <li><strong>Арифметические операции:</strong> сумма, разность, произведение и частное (при $g(x_0) \ne 0$) двух непрерывных в точке $x_0$ функций непрерывны в точке $x_0$.</li>
        <li><strong>Непрерывность сложной функции:</strong> если $u = g(x)$ непрерывна в $x_0$, а $y = f(u)$ непрерывна в $u_0 = g(x_0)$, то сложная функция $y = f\bigl(g(x)\bigr)$ непрерывна в $x_0$. Отсюда следует <strong>правило внесения предела под знак непрерывной функции</strong>:
          $$\lim_{x \to x_0} f\bigl(g(x)\bigr) = f\!\left(\lim_{x \to x_0} g(x)\right).$$
        </li>
        <li><strong>Непрерывность обратной функции:</strong> строго монотонная и непрерывная на промежутке функция имеет непрерывную обратную.</li>
      </ul>
    </div>

    <h2>Непрерывность элементарных функций</h2>
    <div class="block block-thm">
      <span class="block-label">Теорема о непрерывности элементарных функций</span>
      <p>Все основные элементарные функции непрерывны в каждой точке своей области определения; следовательно, всякая элементарная функция непрерывна в каждой точке своей области определения.</p>
    </div>
  `
});

window.TICKETS.push({
  id: 20,
  title: "Точки разрыва.",
  keywords: "точки разрыва классификация точек разрыва разрыв первого рода I рода устранимый разрыв конечный скачок скачок функции разрыв второго рода II рода бесконечный разрыв sin x / x sgn x 1/x sin(1/x)",
  html: String.raw`
    <div class="block block-def">
      <span class="block-label">Определение точки разрыва</span>
      <p>Точка $x_0$ называется <strong>точкой разрыва</strong> функции $f(x)$, если $f(x)$ определена в некоторой проколотой окрестности $\mathring{U}_\delta(x_0)$, но в самой точке $x_0$ нарушено хотя бы одно из условий непрерывности (не определена $f(x_0)$, не существует конечный предел, либо предел не равен $f(x_0)$).</p>
    </div>

    <h2>Классификация точек разрыва</h2>
    <div class="block block-thm">
      <span class="block-label">1. Точка разрыва I рода</span>
      <p>Существуют оба конечных односторонних предела $f(x_0 - 0)$ и $f(x_0 + 0)$:</p>
      <ul>
        <li><strong>Устранимый разрыв:</strong> $f(x_0 - 0) = f(x_0 + 0) = A$, но $f(x_0) \ne A$ или $f(x_0)$ не определена. Разрыв устраняется доопределением $f(x_0) = A$.</li>
        <li><strong>Разрыв с конечным скачком:</strong> $f(x_0 - 0) \ne f(x_0 + 0)$. Величина
          $$h = f(x_0 + 0) - f(x_0 - 0)$$
          называется <strong>скачком функции</strong>.
        </li>
      </ul>
    </div>

    <div class="block block-example">
      <span class="block-label">Примеры точек разрыва I рода</span>
      <ul>
        <li>Устранимый разрыв: $y = \dfrac{\sin x}{x}$ в точке $x_0 = 0$ (функция не определена в $0$, но $f(0 - 0) = f(0 + 0) = 1$).</li>
        <li>Конечный скачок: $y = \operatorname{sgn} x$ в точке $x_0 = 0$ ($f(0 - 0) = -1$, $f(0 + 0) = 1$, скачок $h = 1 - (-1) = 2$).</li>
      </ul>
    </div>

    <div class="block block-thm">
      <span class="block-label">2. Точка разрыва II рода</span>
      <p>Хотя бы один из односторонних пределов равен бесконечности ($\pm\infty$ — <strong>бесконечный разрыв</strong>) либо вовсе не существует.</p>
    </div>

    <div class="block block-example">
      <span class="block-label">Примеры точек разрыва II рода</span>
      <ul>
        <li>Бесконечный разрыв: $y = \dfrac{1}{x}$ в точке $x_0 = 0$ ($f(0 - 0) = -\infty$, $f(0 + 0) = +\infty$).</li>
        <li>Односторонние пределы не существуют: $y = \sin\dfrac{1}{x}$ в точке $x_0 = 0$.</li>
      </ul>
    </div>

    <div class="svg-grid">
      <div class="svg-wrap">
        <svg viewBox="0 0 240 165" width="240" height="165" role="img" aria-label="Устранимый разрыв y = sin x / x в нуле">
          <line x1="16" y1="115" x2="224" y2="115" stroke="var(--text-muted)" stroke-width="1"/> <polygon points="224,115 217,112 217,118" fill="var(--text-muted)"/> <text x="217" y="107" fill="var(--text-muted)" font-size="11">x</text>
          <line x1="120" y1="154" x2="120" y2="14" stroke="var(--text-muted)" stroke-width="1"/> <polygon points="120,14 117,21 123,21" fill="var(--text-muted)"/> <text x="108" y="22" fill="var(--text-muted)" font-size="11">y</text>
          <polyline points="24.0,118.3 27.2,120.6 30.4,122.9 33.6,125.0 36.8,126.9 40.0,128.4 43.2,129.5 46.4,130.1 49.6,130.1 52.8,129.5 56.0,128.2 59.2,126.3 62.4,123.6 65.6,120.3 68.8,116.3 72.0,111.7 75.2,106.6 78.4,101.1 81.6,95.3 84.8,89.3 88.0,83.2 91.2,77.1 94.4,71.3 97.6,65.7 100.8,60.6 104.0,56.1 107.2,52.2 110.4,49.1 113.6,46.9 116.8,45.5 120.0,45.0" fill="none" stroke="var(--accent)" stroke-width="1.8"/>
          <polyline points="120.0,45.0 123.2,45.5 126.4,46.9 129.6,49.1 132.8,52.2 136.0,56.1 139.2,60.6 142.4,65.7 145.6,71.3 148.8,77.1 152.0,83.2 155.2,89.3 158.4,95.3 161.6,101.1 164.8,106.6 168.0,111.7 171.2,116.3 174.4,120.3 177.6,123.6 180.8,126.3 184.0,128.2 187.2,129.5 190.4,130.1 193.6,130.1 196.8,129.5 200.0,128.4 203.2,126.9 206.4,125.0 209.6,122.9 212.8,120.6 216.0,118.3" fill="none" stroke="var(--accent)" stroke-width="1.8"/>
          <circle cx="120" cy="45" r="4" fill="var(--bg)" stroke="var(--accent)" stroke-width="2"/>
          <text x="128" y="42" fill="var(--text-muted)" font-size="11">1</text>
          <text x="125" y="128" fill="var(--text-muted)" font-size="11">0</text>
        </svg>
        <div class="svg-caption">I род, устранимый: $y = \frac{\sin x}{x}$</div>
      </div>

      <div class="svg-wrap">
        <svg viewBox="0 0 240 165" width="240" height="165" role="img" aria-label="Разрыв с конечным скачком y = sgn x в нуле">
          <line x1="16" y1="85" x2="224" y2="85" stroke="var(--text-muted)" stroke-width="1"/> <polygon points="224,85 217,82 217,88" fill="var(--text-muted)"/> <text x="216" y="99" fill="var(--text-muted)" font-size="11">x</text>
          <line x1="120" y1="154" x2="120" y2="14" stroke="var(--text-muted)" stroke-width="1"/> <polygon points="120,14 117,21 123,21" fill="var(--text-muted)"/> <text x="108" y="22" fill="var(--text-muted)" font-size="11">y</text>
          <line x1="24" y1="125" x2="120" y2="125" stroke="var(--accent)" stroke-width="1.9"/>
          <line x1="120" y1="45" x2="216" y2="45" stroke="var(--accent)" stroke-width="1.9"/>
          <circle cx="120" cy="125" r="3.8" fill="var(--bg)" stroke="var(--accent)" stroke-width="1.8"/>
          <circle cx="120" cy="45" r="3.8" fill="var(--bg)" stroke="var(--accent)" stroke-width="1.8"/>
          <circle cx="120" cy="85" r="3.4" fill="var(--accent)"/>
          <text x="103" y="49" fill="var(--text-muted)" font-size="11">1</text>
          <text x="116" y="140" text-anchor="end" fill="var(--text-muted)" font-size="11">−1</text>
          <line x1="124" y1="125" x2="166" y2="125" stroke="var(--text-muted)" stroke-dasharray="3 2" stroke-width="1"/> <line x1="160" y1="52" x2="160" y2="118" stroke="var(--text-muted)" stroke-width="1"/> <polygon points="160,47 157,54 163,54" fill="var(--text-muted)"/> <polygon points="160,123 157,116 163,116" fill="var(--text-muted)"/> <text x="166" y="72" fill="var(--text-muted)" font-size="11">h = 2</text>
        </svg>
        <div class="svg-caption">I род, скачок: $y = \operatorname{sgn} x$</div>
      </div>

      <div class="svg-wrap">
        <svg viewBox="0 0 240 165" width="240" height="165" role="img" aria-label="Разрыв II рода y = 1/x в нуле">
          <line x1="16" y1="85" x2="224" y2="85" stroke="var(--text-muted)" stroke-width="1"/> <polygon points="224,85 217,82 217,88" fill="var(--text-muted)"/> <text x="216" y="99" fill="var(--text-muted)" font-size="11">x</text>
          <line x1="120" y1="154" x2="120" y2="14" stroke="var(--text-muted)" stroke-dasharray="4 3" stroke-width="1.1"/> <polygon points="120,14 117,21 123,21" fill="var(--text-muted)"/> <text x="108" y="22" fill="var(--text-muted)" font-size="11">y</text>
          <polyline points="28.8,91.3 43.2,92.5 57.6,94.2 72.0,97.0 81.6,100.0 88.8,103.5 96.0,109.0 100.8,115.0 104.4,121.9 107.5,131.2 109.9,142.1 111.6,153.6" fill="none" stroke="var(--accent)" stroke-width="1.8"/>
          <polyline points="128.4,16.4 130.1,27.9 132.5,38.8 135.6,48.1 139.2,55.0 144.0,61.0 151.2,66.5 158.4,70.0 168.0,73.0 182.4,75.8 196.8,77.5 211.2,78.7" fill="none" stroke="var(--accent)" stroke-width="1.8"/>
          <text x="125" y="100" fill="var(--text-muted)" font-size="11">0</text>
          <text x="134" y="27" fill="var(--text-muted)" font-size="11">+∞</text>
          <text x="86" y="148" fill="var(--text-muted)" font-size="11">−∞</text>
        </svg>
        <div class="svg-caption">II род, бесконечный: $y = \frac{1}{x}$</div>
      </div>
    </div>
  `
});