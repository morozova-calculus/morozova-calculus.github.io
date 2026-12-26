window.TICKETS = window.TICKETS || [];

window.TICKETS.push({
  id: 26,
  title: "Производные основных элементарных функций.",
  keywords: "таблица производных производные основных элементарных функций константа степенная корень показательная экспонента логарифм натуральный логарифм синус косинус тангенс котангенс арксинус арккосинус арктангенс арккотангенс вывод степенной",
  html: String.raw`
    <div class="block block-thm">
      <span class="block-label">Таблица производных основных элементарных функций</span>
      <div style="overflow-x:auto;">
        <table style="width:100%; border-collapse:collapse; font-size:0.96rem;">
          <thead>
            <tr style="border-bottom:1px solid var(--border-strong); text-align:left; color:var(--text-muted);">
              <th style="padding:8px 10px;">Функция</th>
              <th style="padding:8px 10px; border-right:1px solid var(--border);">Производная</th>
              <th style="padding:8px 10px;">Функция</th>
              <th style="padding:8px 10px;">Производная</th>
            </tr>
          </thead>
          <tbody>
            <tr style="border-bottom:1px solid var(--border);">
              <td style="padding:8px 10px;">$C$</td>
              <td style="padding:8px 10px; border-right:1px solid var(--border);">$0$</td>
              <td style="padding:8px 10px;">$\sin x$</td>
              <td style="padding:8px 10px;">$\cos x$</td>
            </tr>
            <tr style="border-bottom:1px solid var(--border);">
              <td style="padding:8px 10px;">$x^\alpha$</td>
              <td style="padding:8px 10px; border-right:1px solid var(--border);">$\alpha x^{\alpha - 1}$</td>
              <td style="padding:8px 10px;">$\cos x$</td>
              <td style="padding:8px 10px;">$-\sin x$</td>
            </tr>
            <tr style="border-bottom:1px solid var(--border);">
              <td style="padding:8px 10px;">$\sqrt{x}$</td>
              <td style="padding:8px 10px; border-right:1px solid var(--border);">$\dfrac{1}{2\sqrt{x}}$</td>
              <td style="padding:8px 10px;">$\operatorname{tg} x$</td>
              <td style="padding:8px 10px;">$\dfrac{1}{\cos^2 x}$</td>
            </tr>
            <tr style="border-bottom:1px solid var(--border);">
              <td style="padding:8px 10px;">$a^x$</td>
              <td style="padding:8px 10px; border-right:1px solid var(--border);">$a^x \ln a$</td>
              <td style="padding:8px 10px;">$\operatorname{ctg} x$</td>
              <td style="padding:8px 10px;">$-\dfrac{1}{\sin^2 x}$</td>
            </tr>
            <tr style="border-bottom:1px solid var(--border);">
              <td style="padding:8px 10px;">$e^x$</td>
              <td style="padding:8px 10px; border-right:1px solid var(--border);">$e^x$</td>
              <td style="padding:8px 10px;">$\arcsin x$</td>
              <td style="padding:8px 10px;">$\dfrac{1}{\sqrt{1 - x^2}}$</td>
            </tr>
            <tr style="border-bottom:1px solid var(--border);">
              <td style="padding:8px 10px;">$\log_a x$</td>
              <td style="padding:8px 10px; border-right:1px solid var(--border);">$\dfrac{1}{x \ln a}$</td>
              <td style="padding:8px 10px;">$\arccos x$</td>
              <td style="padding:8px 10px;">$-\dfrac{1}{\sqrt{1 - x^2}}$</td>
            </tr>
            <tr style="border-bottom:1px solid var(--border);">
              <td style="padding:8px 10px;">$\ln x$</td>
              <td style="padding:8px 10px; border-right:1px solid var(--border);">$\dfrac{1}{x}$</td>
              <td style="padding:8px 10px;">$\operatorname{arctg} x$</td>
              <td style="padding:8px 10px;">$\dfrac{1}{1 + x^2}$</td>
            </tr>
            <tr>
              <td style="padding:8px 10px;"></td>
              <td style="padding:8px 10px; border-right:1px solid var(--border);"></td>
              <td style="padding:8px 10px;">$\operatorname{arcctg} x$</td>
              <td style="padding:8px 10px;">$-\dfrac{1}{1 + x^2}$</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <details class="proof">
      <summary>Вывод формулы производной степенной функции $(x^m)' = m x^{m - 1}$ (через эквивалентность)</summary>
      <div class="proof-body">
        <p>Пусть $y = x^m$ ($x \ne 0$). Дадим аргументу $x$ приращение $\Delta x \ne 0$ и найдём приращение функции, вынося $x^m$ за скобки:</p>
        $$\Delta y = (x + \Delta x)^m - x^m = x^m \left[\left(1 + \frac{\Delta x}{x}\right)^m - 1\right].$$
        <p>При $\Delta x \to 0$ величина $\alpha = \dfrac{\Delta x}{x} \to 0$. По таблице эквивалентных бесконечно малых $(1 + \alpha)^m - 1 \sim m\alpha$, следовательно:</p>
        $$\left(1 + \frac{\Delta x}{x}\right)^m - 1 \sim m\frac{\Delta x}{x} \qquad \text{при } \Delta x \to 0.$$
        <p>Подставляя $\Delta y$ в определение производной и заменяя бесконечно малую в числителе (сомножитель) на эквивалентную, получаем:</p>
        $$(x^m)' = \lim_{\Delta x \to 0} \frac{\Delta y}{\Delta x} = \lim_{\Delta x \to 0} \frac{x^m \left[\left(1 + \dfrac{\Delta x}{x}\right)^m - 1\right]}{\Delta x} = \lim_{\Delta x \to 0} \frac{x^m \cdot m \dfrac{\Delta x}{x}}{\Delta x} = \lim_{\Delta x \to 0} m x^{m - 1} = m x^{m - 1}.$$
      </div>
    </details>
  `
});

window.TICKETS.push({
  id: 27,
  title: "Теоремы Ферма, Ролля, Лагранжа, Коши. Их геометрический смысл.",
  keywords: "теорема Ферма теорема Ролля теорема Лагранжа теорема Коши геометрический смысл касательная горизонтальная хорда параллельна вспомогательная функция экстремум дифференциальное исчисление",
  html: String.raw`
    <h2>1. Теорема Ферма</h2>
    <div class="block block-thm">
      <span class="block-label">Теорема Ферма</span>
      <p>Если функция $f(x)$ дифференцируема во внутренней точке $c \in X$ и достигает в ней экстремума, то $f'(c) = 0$.</p>
      <p><strong>Геометрический смысл:</strong> касательная к графику функции в точке гладкого экстремума горизонтальна (параллельна оси $Ox$).</p>
    </div>

    <details class="proof">
      <summary>Доказательство теоремы Ферма</summary>
      <div class="proof-body">
        <p><strong>Случай 1:</strong> пусть в точке $c$ функция достигает максимума. Тогда существует окрестность $U_\delta(c) \subset X$, в которой для всех $x \in U_\delta(c)$ выполняется $f(x) \le f(c)$, то есть при $0 < |\Delta x| < \delta$ имеем $f(c + \Delta x) - f(c) \le 0$.</p>
        <ul>
          <li>Для $\Delta x > 0$ (правостороннее разностное отношение):
            $$\frac{f(c + \Delta x) - f(c)}{\Delta x} \le 0.$$
            Переходя к пределу при $\Delta x \to +0$ (по свойству предельного перехода в неравенствах), получаем $f'(c) \le 0$.
          </li>
          <li>Для $\Delta x < 0$ (левостороннее разностное отношение; при делении на отрицательное $\Delta x$ знак неравенства меняется):
            $$\frac{f(c + \Delta x) - f(c)}{\Delta x} \ge 0.$$
            Переходя к пределу при $\Delta x \to -0$, получаем $f'(c) \ge 0$.
          </li>
        </ul>
        <p>Поскольку функция $f(x)$ дифференцируема в точке $c$, оба односторонних предела существуют и равны $f'(c)$. Из неравенств $f'(c) \le 0$ и $f'(c) \ge 0$ следует $f'(c) = 0$.</p>

        <p><strong>Случай 2:</strong> пусть в точке $c$ функция достигает минимума. Тогда в некоторой окрестности $U_\delta(c) \subset X$ при $0 < |\Delta x| < \delta$ выполняется $f(c + \Delta x) - f(c) \ge 0$.</p>
        <ul>
          <li>Для $\Delta x > 0$: $\dfrac{f(c + \Delta x) - f(c)}{\Delta x} \ge 0$, откуда при $\Delta x \to +0$ получаем $f'(c) \ge 0$.</li>
          <li>Для $\Delta x < 0$: $\dfrac{f(c + \Delta x) - f(c)}{\Delta x} \le 0$, откуда при $\Delta x \to -0$ получаем $f'(c) \le 0$.</li>
        </ul>
        <p>Из $f'(c) \ge 0$ и $f'(c) \le 0$ следует $f'(c) = 0$, ч.т.д.</p>
      </div>
    </details>

    <h2>2. Теорема Ролля</h2>
    <div class="block block-thm">
      <span class="block-label">Теорема Ролля</span>
      <p>Если функция $f(x)$ непрерывна на отрезке $[a; b]$, дифференцируема на интервале $(a; b)$ и на концах отрезка принимает равные значения $f(a) = f(b)$, то существует хотя бы одна точка $c \in (a; b)$ такая, что:</p>
      $$f'(c) = 0.$$
      <p><strong>Геометрический смысл:</strong> при равных ординатах концов гладкой дуги внутри интервала $(a; b)$ есть хотя бы одна точка $c$ с горизонтальной касательной.</p>
    </div>

    <details class="proof">
      <summary>Доказательство теоремы Ролля</summary>
      <div class="proof-body">
        <p>Поскольку функция $f(x)$ непрерывна на замкнутом отрезке $[a; b]$, по теореме Вейерштрасса она достигает на $[a; b]$ своих наименьшего $m$ и наибольшего $M$ значений. Возможны два случая:</p>
        <p><strong>Случай 1:</strong> $m = M$. Тогда для всех $x \in [a; b]$ выполняется $m \le f(x) \le M = m$, то есть функция постоянна на $[a; b]$. Следовательно, $f'(c) = 0$ в любой внутренней точке $c \in (a; b)$.</p>
        <p><strong>Случай 2:</strong> $m < M$. Так как на концах отрезка $f(a) = f(b)$, функция не может принимать оба значения $m$ и $M$ одновременно на концах отрезка. Значит хотя бы одно из этих значений ($M$ или $m$) достигается в некоторой внутренней точке $c \in (a; b)$. В этой точке функция имеет экстремум и дифференцируема по условию теоремы. По теореме Ферма $f'(c) = 0$, ч.т.д.</p>
      </div>
    </details>

    <h2>3. Теорема Лагранжа</h2>
    <div class="block block-thm">
      <span class="block-label">Теорема Лагранжа</span>
      <p>Если функция $f(x)$ непрерывна на отрезке $[a; b]$ и дифференцируема на интервале $(a; b)$, то существует хотя бы одна точка $c \in (a; b)$ такая, что:</p>
      $$f(b) - f(a) = f'(c)(b - a) \qquad \left(\text{или } \frac{f(b) - f(a)}{b - a} = f'(c)\right).$$
      <p><strong>Геометрический смысл:</strong> на дуге $AB$ существует точка $c \in (a; b)$, в которой касательная к графику параллельна хорде $AB$.</p>
    </div>

    <details class="proof">
      <summary>Доказательство теоремы Лагранжа</summary>
      <div class="proof-body">
        <p>Введём вспомогательную функцию:</p>
        $$\varphi(x) = f(x) - \frac{f(b) - f(a)}{b - a}(x - a).$$
        <p>Проверим все условия теоремы Ролля для функции $\varphi(x)$ на отрезке $[a; b]$:</p>
        <ol>
          <li>$\varphi(x)$ непрерывна на $[a; b]$ как разность непрерывной функции $f(x)$ и линейной функции.</li>
          <li>$\varphi(x)$ дифференцируема на $(a; b)$, причём её производная равна:
            $$\varphi'(x) = f'(x) - \frac{f(b) - f(a)}{b - a}.$$
          </li>
          <li>Вычислим значения $\varphi(x)$ на концах отрезка:
            $$\varphi(a) = f(a) - \frac{f(b) - f(a)}{b - a}(a - a) = f(a) - 0 = f(a),$$
            $$\varphi(b) = f(b) - \frac{f(b) - f(a)}{b - a}(b - a) = f(b) - \bigl(f(b) - f(a)\bigr) = f(a).$$
            Таким образом, $\varphi(a) = \varphi(b)$.
          </li>
        </ol>
        <p>По теореме Ролля существует точка $c \in (a; b)$ такая, что $\varphi'(c) = 0$:</p>
        $$f'(c) - \frac{f(b) - f(a)}{b - a} = 0 \implies f'(c) = \frac{f(b) - f(a)}{b - a} \implies f(b) - f(a) = f'(c)(b - a), \quad \text{ч.т.д.}$$
      </div>
    </details>

    <div class="svg-grid">
      <div class="svg-wrap">
        <svg viewBox="0 0 240 180" width="240" height="180" role="img" aria-label="Геометрический смысл теоремы Ролля">
          <line x1="16" y1="150" x2="228" y2="150" stroke="var(--text-muted)" stroke-width="1.1"/>
          <polygon points="228,150 220,146 220,154" fill="var(--text-muted)"/>
          <line x1="30" y1="168" x2="30" y2="14" stroke="var(--text-muted)" stroke-width="1.1"/>
          <polygon points="30,14 26,22 34,22" fill="var(--text-muted)"/>
          <text x="220" y="166" fill="var(--text-muted)" font-size="11">x</text>
          <text x="36" y="23" fill="var(--text-muted)" font-size="11">y</text>

          <!-- Уровень f(a) = f(b) и проекции -->
          <line x1="30" y1="107.2" x2="212" y2="107.2" stroke="var(--border-strong)" stroke-dasharray="4 3" stroke-width="1"/>
          <line x1="52" y1="107.2" x2="52" y2="150" stroke="var(--border-strong)" stroke-dasharray="3 3" stroke-width="1"/>
          <line x1="212" y1="107.2" x2="212" y2="150" stroke="var(--border-strong)" stroke-dasharray="3 3" stroke-width="1"/>
          <line x1="120.7" y1="58.7" x2="120.7" y2="150" stroke="var(--border-strong)" stroke-dasharray="3 3" stroke-width="1"/>

          <!-- Горизонтальная касательная в точке c -->
          <line x1="72" y1="58.7" x2="170" y2="58.7" stroke="var(--text)" stroke-width="1.4"/>

          <!-- Кривая -->
          <polyline points="52.0,107.2 57.3,99.4 62.7,92.4 68.0,86.0 73.3,80.5 78.7,75.6 84.0,71.4 89.3,67.8 94.7,64.9 100.0,62.6 105.3,60.8 110.7,59.6 116.0,58.9 121.3,58.7 126.7,59.0 132.0,59.7 137.3,60.9 142.7,62.5 148.0,64.4 153.3,66.7 158.7,69.2 164.0,72.1 169.3,75.3 174.7,78.7 180.0,82.3 185.3,86.1 190.7,90.1 196.0,94.3 201.3,98.5 206.7,102.8 212.0,107.2" fill="none" stroke="var(--accent)" stroke-width="2"/>

          <circle cx="52" cy="107.2" r="3.2" fill="var(--text)"/>
          <circle cx="212" cy="107.2" r="3.2" fill="var(--text)"/>
          <circle cx="120.7" cy="58.7" r="3.6" fill="var(--accent)"/>

          <text x="48" y="165" fill="var(--text-muted)" font-size="11">a</text>
          <text x="117" y="165" fill="var(--accent)" font-size="11">c</text>
          <text x="208" y="165" fill="var(--text-muted)" font-size="11">b</text>
          <text x="100" y="51" fill="var(--text)" font-size="11">f'(c) = 0</text>
        </svg>
        <div class="svg-caption">Теорема Ролля: горизонтальная касательная в $c$</div>
      </div>

      <div class="svg-wrap">
        <svg viewBox="0 0 240 180" width="240" height="180" role="img" aria-label="Геометрический смысл теоремы Лагранжа">
          <line x1="16" y1="150" x2="228" y2="150" stroke="var(--text-muted)" stroke-width="1.1"/>
          <polygon points="228,150 220,146 220,154" fill="var(--text-muted)"/>
          <line x1="30" y1="168" x2="30" y2="14" stroke="var(--text-muted)" stroke-width="1.1"/>
          <polygon points="30,14 26,22 34,22" fill="var(--text-muted)"/>
          <text x="220" y="166" fill="var(--text-muted)" font-size="11">x</text>
          <text x="36" y="23" fill="var(--text-muted)" font-size="11">y</text>

          <!-- Проекции a, c, b -->
          <line x1="52" y1="126.2" x2="52" y2="150" stroke="var(--border-strong)" stroke-dasharray="3 3" stroke-width="1"/>
          <line x1="212" y1="55.0" x2="212" y2="150" stroke="var(--border-strong)" stroke-dasharray="3 3" stroke-width="1"/>
          <line x1="122.0" y1="60.7" x2="122.0" y2="150" stroke="var(--border-strong)" stroke-dasharray="3 3" stroke-width="1"/>

          <!-- Хорда AB -->
          <line x1="52" y1="126.2" x2="212" y2="55.0" stroke="var(--text-muted)" stroke-dasharray="5 3" stroke-width="1.4"/>
          <!-- Параллельная касательная в точке c -->
          <line x1="67.0" y1="85.2" x2="187.0" y2="31.8" stroke="var(--text)" stroke-width="1.4"/>

          <!-- Кривая -->
          <polyline points="52.0,126.2 57.3,118.4 62.7,111.2 68.0,104.4 73.3,98.1 78.7,92.3 84.0,86.9 89.3,82.0 94.7,77.5 100.0,73.5 105.3,69.8 110.7,66.5 116.0,63.6 121.3,61.0 126.7,58.7 132.0,56.8 137.3,55.1 142.7,53.8 148.0,52.7 153.3,51.9 158.7,51.3 164.0,50.9 169.3,50.8 174.7,50.8 180.0,51.0 185.3,51.4 190.7,51.9 196.0,52.5 201.3,53.2 206.7,54.1 212.0,55.0" fill="none" stroke="var(--accent)" stroke-width="2"/>

          <circle cx="52" cy="126.2" r="3.2" fill="var(--text)"/>
          <circle cx="212" cy="55.0" r="3.2" fill="var(--text)"/>
          <circle cx="122.0" cy="60.7" r="3.6" fill="var(--accent)"/>

          <text x="48" y="165" fill="var(--text-muted)" font-size="11">a</text>
          <text x="118" y="165" fill="var(--accent)" font-size="11">c</text>
          <text x="208" y="165" fill="var(--text-muted)" font-size="11">b</text>
          <text x="38" y="128" fill="var(--text)" font-size="11">A</text>
          <text x="215" y="52" fill="var(--text)" font-size="11">B</text>
        </svg>
        <div class="svg-caption">Теорема Лагранжа: касательная в $c$ параллельна хорде $AB$</div>
      </div>
    </div>

    <h2>4. Теорема Коши</h2>
    <div class="block block-thm">
      <span class="block-label">Теорема Коши</span>
      <p>Если функции $f(x)$ и $g(x)$ непрерывны на отрезке $[a; b]$, дифференцируемы на интервале $(a; b)$ и $g'(x) \ne 0$ на $(a; b)$, то существует хотя бы одна точка $c \in (a; b)$ такая, что:</p>
      $$\frac{f(b) - f(a)}{g(b) - g(a)} = \frac{f'(c)}{g'(c)}.$$
      <p><strong>Геометрический смысл:</strong> для параметрически заданной кривой $x = g(t)$, $y = f(t)$ ($t \in [a; b]$) существует точка с параметром $c \in (a; b)$, в которой касательная к кривой параллельна хорде, соединяющей её концы.</p>
    </div>

    <details class="proof">
      <summary>Доказательство теоремы Коши</summary>
      <div class="proof-body">
        <p>Сначала убедимся, что знаменатель $g(b) - g(a) \ne 0$. Предположим противное: пусть $g(b) = g(a)$. Тогда для функции $g(x)$ на отрезке $[a; b]$ выполнены все условия теоремы Ролля, следовательно существует точка $\xi \in (a; b)$ такая, что $g'(\xi) = 0$. Это противоречит условию $g'(x) \ne 0$ на $(a; b)$. Значит $g(b) - g(a) \ne 0$.</p>
        <p>Введём вспомогательную функцию:</p>
        $$\psi(x) = f(x) - \frac{f(b) - f(a)}{g(b) - g(a)}\bigl(g(x) - g(a)\bigr).$$
        <p>Проверим все условия теоремы Ролля для $\psi(x)$ на отрезке $[a; b]$:</p>
        <ol>
          <li>$\psi(x)$ непрерывна на $[a; b]$ как линейная комбинация непрерывных на $[a; b]$ функций $f(x)$ и $g(x)$ и константы.</li>
          <li>$\psi(x)$ дифференцируема на $(a; b)$, причём:
            $$\psi'(x) = f'(x) - \frac{f(b) - f(a)}{g(b) - g(a)}g'(x).$$
          </li>
          <li>Вычислим значения $\psi(x)$ на концах отрезка:
            $$\psi(a) = f(a) - \frac{f(b) - f(a)}{g(b) - g(a)}\bigl(g(a) - g(a)\bigr) = f(a) - 0 = f(a),$$
            $$\psi(b) = f(b) - \frac{f(b) - f(a)}{g(b) - g(a)}\bigl(g(b) - g(a)\bigr) = f(b) - \bigl(f(b) - f(a)\bigr) = f(a).$$
            Следовательно, $\psi(a) = \psi(b)$.
          </li>
        </ol>
        <p>По теореме Ролля существует точка $c \in (a; b)$ такая, что $\psi'(c) = 0$:</p>
        $$f'(c) - \frac{f(b) - f(a)}{g(b) - g(a)}g'(c) = 0 \implies f'(c) = \frac{f(b) - f(a)}{g(b) - g(a)}g'(c).$$
        <p>Так как по условию $g'(c) \ne 0$, разделим обе части равенства на $g'(c)$ и получим:</p>
        $$\frac{f(b) - f(a)}{g(b) - g(a)} = \frac{f'(c)}{g'(c)}, \quad \text{ч.т.д.}$$
      </div>
    </details>
  `
});

window.TICKETS.push({
  id: 28,
  title: "Правило Лопиталя. Вывод простейшего варианта из теоремы Коши.",
  keywords: "правило Лопиталя раскрытие неопределённостей ноль на ноль бесконечность на бесконечность вывод из теоремы Коши доопределение по непрерывности",
  html: String.raw`
    <div class="block block-thm">
      <span class="block-label">Правило Лопиталя</span>
      <p>Если функции $f(x)$ и $g(x)$ дифференцируемы в проколотой окрестности $\mathring{U}_\delta(x_0)$, $g'(x) \ne 0$ в $\mathring{U}_\delta(x_0)$, $\lim_{x \to x_0} f(x) = \lim_{x \to x_0} g(x) = 0$ (или $\infty$) и существует предел $\lim_{x \to x_0} \dfrac{f'(x)}{g'(x)}$, то существует предел отношения функций и выполняется равенство:</p>
      $$\lim_{x \to x_0} \frac{f(x)}{g(x)} = \lim_{x \to x_0} \frac{f'(x)}{g'(x)}.$$
    </div>

    <details class="proof">
      <summary>Вывод простейшего варианта (для неопределённости $\left[\dfrac{0}{0}\right]$) из теоремы Коши</summary>
      <div class="proof-body">
        <p>Пусть $\lim_{x \to x_0} f(x) = 0$ и $\lim_{x \to x_0} g(x) = 0$. Доопределим функции $f(x)$ и $g(x)$ в точке $x_0$, положив:</p>
        $$f(x_0) = 0, \qquad g(x_0) = 0.$$
        <p>После такого доопределения $\lim_{x \to x_0} f(x) = f(x_0)$ и $\lim_{x \to x_0} g(x) = g(x_0)$, поэтому обе функции становятся непрерывными в точке $x_0$.</p>
        <p>Возьмём произвольную точку $x \in \mathring{U}_\delta(x_0)$ и рассмотрим замкнутый отрезок с концами $x_0$ и $x$ (то есть $[x_0; x]$ при $x > x_0$ или $[x; x_0]$ при $x < x_0$). На этом отрезке функции $f$ и $g$ непрерывны, а на соответствующем открытом интервале между $x_0$ и $x$ дифференцируемы, причём $g'(t) \ne 0$.</p>
        <p>Отметим, что $g(x) \ne 0$: если бы $g(x) = 0 = g(x_0)$, то по теореме Ролля между $x_0$ и $x$ нашлась бы точка, где $g'$ обращается в нуль, что противоречит условию $g'(t) \ne 0$ в $\mathring{U}_\delta(x_0)$.</p>
        <p>Применим теорему Коши к функциям $f$ и $g$ на отрезке между $x_0$ и $x$. Найдётся точка $c$, лежащая строго между $x_0$ и $x$, такая, что (с учётом $f(x_0) = g(x_0) = 0$):</p>
        $$\frac{f(x)}{g(x)} = \frac{f(x) - f(x_0)}{g(x) - g(x_0)} = \frac{f'(c)}{g'(c)}.$$
        <p>Поскольку точка $c$ лежит строго между $x_0$ и $x$, выполняется двойное неравенство $0 < |c - x_0| < |x - x_0|$. При $x \to x_0$ по теореме о пределе промежуточной функции имеем $c \to x_0$ (причём $c \ne x_0$).</p>
        <p>Переходим в полученном равенстве к пределу при $x \to x_0$ (тогда $c \to x_0$) и пользуемся тем, что по условию существует $\lim_{t \to x_0} \dfrac{f'(t)}{g'(t)}$:</p>
        $$\lim_{x \to x_0} \frac{f(x)}{g(x)} = \lim_{x \to x_0} \frac{f'(c)}{g'(c)} = \lim_{c \to x_0} \frac{f'(c)}{g'(c)} = \lim_{x \to x_0} \frac{f'(x)}{g'(x)}, \quad \text{ч.т.д.}$$
      </div>
    </details>
  `
});

window.TICKETS.push({
  id: 29,
  title: "Следствия теоремы Лагранжа: условие постоянства функции; условие монотонности функции на заданном промежутке.",
  keywords: "следствия теоремы Лагранжа условие постоянства функции условие монотонности возрастание убывание неубывание невозрастание знак производной",
  html: String.raw`
    <p>Пусть функция $f(x)$ дифференцируема на интервале $I$. Тогда справедливы следующие следствия теоремы Лагранжа:</p>

    <div class="block block-thm">
      <span class="block-label">Условие постоянства и условия монотонности функции</span>
      <ol>
        <li><strong>Условие постоянства:</strong>
          $$f'(x) = 0 \text{ на } I \iff f(x) \equiv \operatorname{const} \text{ на } I.$$
        </li>
        <li><strong>Условие возрастания (неубывания):</strong>
          $$f'(x) > 0 \;\bigl(f'(x) \ge 0\bigr) \text{ на } I \implies f(x) \text{ строго возрастает (не убывает) на } I.$$
        </li>
        <li><strong>Условие убывания (невозрастания):</strong>
          $$f'(x) < 0 \;\bigl(f'(x) \le 0\bigr) \text{ на } I \implies f(x) \text{ строго убывает (не возрастает) на } I.$$
        </li>
      </ol>
    </div>

    <details class="proof">
      <summary>Доказательство всех трёх следствий из теоремы Лагранжа</summary>
      <div class="proof-body">
        <p>Возьмём произвольные две точки $x_1, x_2 \in I$ такие, что $x_1 < x_2$. Поскольку функция $f(x)$ дифференцируема на интервале $I$, она дифференцируема (а значит и непрерывна) на замкнутом отрезке $[x_1; x_2] \subset I$. По теореме Лагранжа существует точка $c \in (x_1; x_2)$ такая, что:</p>
        $$f(x_2) - f(x_1) = f'(c)(x_2 - x_1), \qquad \text{причём } x_2 - x_1 > 0.$$

        <p><strong>1. Доказательство условия постоянства:</strong></p>
        <ul>
          <li><em>Достаточность ($\Rightarrow$):</em> пусть $f'(x) = 0$ для всех $x \in I$. Тогда в частности $f'(c) = 0$, и формула Лагранжа даёт:
            $$f(x_2) - f(x_1) = 0 \cdot (x_2 - x_1) = 0 \implies f(x_2) = f(x_1).$$
            Ввиду произвольности $x_1, x_2 \in I$ функция принимает одно и то же постоянное значение во всех точках интервала $I$, то есть $f(x) \equiv \operatorname{const}$ на $I$.
          </li>
          <li><em>Необходимость ($\Leftarrow$):</em> если $f(x) \equiv C$ на $I$, то по правилу дифференцирования постоянной $f'(x) = (C)' = 0$ для всех $x \in I$.</li>
        </ul>

        <p><strong>2. Доказательство условия возрастания (неубывания):</strong></p>
        <ul>
          <li>Если $f'(x) > 0$ на $I$, то $f'(c) > 0$. Так как $x_2 - x_1 > 0$, произведение двух положительных чисел положительно:
            $$f(x_2) - f(x_1) = f'(c)(x_2 - x_1) > 0 \implies f(x_2) > f(x_1),$$
            следовательно $f(x)$ строго возрастает на $I$.
          </li>
          <li>Если $f'(x) \ge 0$ на $I$, то $f'(c) \ge 0$. Умножая на $x_2 - x_1 > 0$, получаем:
            $$f(x_2) - f(x_1) = f'(c)(x_2 - x_1) \ge 0 \implies f(x_2) \ge f(x_1),$$
            следовательно $f(x)$ не убывает на $I$.
          </li>
        </ul>

        <p><strong>3. Доказательство условия убывания (невозрастания):</strong></p>
        <ul>
          <li>Если $f'(x) < 0$ на $I$, то $f'(c) < 0$. Так как $x_2 - x_1 > 0$, произведение отрицательного числа на положительное отрицательно:
            $$f(x_2) - f(x_1) = f'(c)(x_2 - x_1) < 0 \implies f(x_2) < f(x_1),$$
            следовательно $f(x)$ строго убывает на $I$.
          </li>
          <li>Если $f'(x) \le 0$ на $I$, то $f'(c) \le 0$. Умножая на $x_2 - x_1 > 0$, получаем:
            $$f(x_2) - f(x_1) = f'(c)(x_2 - x_1) \le 0 \implies f(x_2) \le f(x_1),$$
            следовательно $f(x)$ не возрастает на $I$, ч.т.д.
          </li>
        </ul>
      </div>
    </details>
  `
});

window.TICKETS.push({
  id: 30,
  title: "Вертикальные и наклонные асимптоты. Признаки существования наклонных асимптот графиков функций.",
  keywords: "асимптоты вертикальная асимптота наклонная асимптота горизонтальная асимптота признак существования наклонной асимптоты пределы на бесконечности",
  html: String.raw`
    <h2>1. Вертикальная асимптота</h2>
    <div class="block block-def">
      <span class="block-label">Определение вертикальной асимптоты</span>
      <p>Прямая $x = x_0$ называется <strong>вертикальной асимптотой</strong> графика функции $y = f(x)$, если выполняется хотя бы одно из условий:</p>
      $$\lim_{x \to x_0 - 0} f(x) = \pm\infty \qquad \text{или} \qquad \lim_{x \to x_0 + 0} f(x) = \pm\infty.$$
    </div>

    <h2>2. Наклонная асимптота и признак её существования</h2>
    <div class="block block-def">
      <span class="block-label">Определение наклонной асимптоты</span>
      <p>Прямая $y = kx + b$ называется <strong>наклонной асимптотой</strong> графика функции $y = f(x)$ при $x \to +\infty$ (или при $x \to -\infty$), если:</p>
      $$\lim_{x \to \pm\infty} \bigl(f(x) - kx - b\bigr) = 0.$$
    </div>

    <div class="block block-thm">
      <span class="block-label">Признак существования наклонной асимптоты</span>
      <p>Прямая $y = kx + b$ является наклонной асимптотой графика функции $y = f(x)$ при $x \to +\infty$ (соответственно при $x \to -\infty$) тогда и только тогда, когда существуют оба конечных предела:</p>
      $$k = \lim_{x \to \pm\infty} \frac{f(x)}{x}, \qquad b = \lim_{x \to \pm\infty} \bigl(f(x) - kx\bigr).$$
    </div>

    <details class="proof">
      <summary>Доказательство признака существования наклонной асимптоты</summary>
      <div class="proof-body">
        <p><strong>Необходимость ($\Rightarrow$):</strong> пусть прямая $y = kx + b$ является наклонной асимптотой при $x \to +\infty$ (или при $x \to -\infty$). Тогда по определению $\lim_{x \to \pm\infty} \bigl(f(x) - kx - b\bigr) = 0$.</p>
        <p>Обозначим $\alpha(x) = f(x) - kx - b$; тогда $\lim_{x \to \pm\infty} \alpha(x) = 0$, и функцию можно записать в виде:</p>
        $$f(x) = kx + b + \alpha(x).$$
        <p>Разделим обе части на $x \ne 0$:</p>
        $$\frac{f(x)}{x} = k + \frac{b}{x} + \frac{\alpha(x)}{x}.$$
        <p>При $x \to \pm\infty$ имеем $\lim_{x \to \pm\infty} \dfrac{b}{x} = 0$ и $\lim_{x \to \pm\infty} \dfrac{\alpha(x)}{x} = 0$ (как произведение двух бесконечно малых $\alpha(x)$ и $\dfrac{1}{x}$). Переходя к пределу, получаем существование конечного предела для $k$:</p>
        $$\lim_{x \to \pm\infty} \frac{f(x)}{x} = k + 0 + 0 = k.$$
        <p>Далее из равенства $f(x) - kx = b + \alpha(x)$ при $x \to \pm\infty$ получаем существование конечного предела для $b$:</p>
        $$\lim_{x \to \pm\infty} \bigl(f(x) - kx\bigr) = \lim_{x \to \pm\infty} \bigl(b + \alpha(x)\bigr) = b + 0 = b.$$

        <p><strong>Достаточность ($\Leftarrow$):</strong> пусть существуют конечные пределы $k = \lim_{x \to \pm\infty} \dfrac{f(x)}{x}$ и $b = \lim_{x \to \pm\infty} \bigl(f(x) - kx\bigr)$. Тогда по теореме о пределе разности:</p>
        $$\lim_{x \to \pm\infty} \bigl(f(x) - kx - b\bigr) = \lim_{x \to \pm\infty} \bigl(f(x) - kx\bigr) - b = b - b = 0.$$
        <p>Следовательно, прямая $y = kx + b$ является наклонной асимптотой графика функции $y = f(x)$, ч.т.д.</p>
      </div>
    </details>

    <div class="svg-wrap">
      <svg viewBox="0 0 380 215" width="380" height="215" role="img" aria-label="Вертикальная и наклонная асимптоты графика функции">
        <!-- Оси (начало в (145, 125)) -->
        <line x1="18" y1="125" x2="362" y2="125" stroke="var(--text-muted)" stroke-width="1.2"/>
        <polygon points="362,125 354,121 354,129" fill="var(--text-muted)"/>
        <line x1="145" y1="205" x2="145" y2="14" stroke="var(--text-muted)" stroke-width="1.2"/>
        <polygon points="145,14 141,22 149,22" fill="var(--text-muted)"/>
        <text x="355" y="141" fill="var(--text-muted)" font-size="12">x</text>
        <text x="152" y="23" fill="var(--text-muted)" font-size="12">y</text>
        <text x="131" y="140" fill="var(--text-muted)" font-size="11">O</text>

        <!-- Вертикальная асимптота x = x0 -->
        <line x1="187.0" y1="14" x2="187.0" y2="205" stroke="var(--text)" stroke-dasharray="5 4" stroke-width="1.3"/>
        <text x="192" y="200" fill="var(--text)" font-size="11">x = x₀</text>

        <!-- Наклонная асимптота y = kx + b -->
        <line x1="27.4" y1="161.0" x2="338.2" y2="47.8" stroke="var(--text)" stroke-dasharray="5 4" stroke-width="1.3"/>
        <text x="275" y="81" fill="var(--text)" font-size="11">y = kx + b</text>

        <!-- График функции (две ветви) -->
        <polyline points="27.4,166.9 33.7,164.8 40.0,162.8 46.3,160.8 52.6,158.8 58.9,156.8 65.2,154.9 71.5,153.0 77.8,151.2 84.1,149.4 90.4,147.7 96.7,146.1 103.0,144.6 109.3,143.2 115.6,141.9 121.9,140.9 128.2,140.1 134.5,139.7 140.8,139.8 147.1,140.7 153.4,142.8 159.7,146.8 166.0,154.8 171.0,166.9 173.6,176.9 175.2,186.1 176.5,195.1" fill="none" stroke="var(--accent)" stroke-width="2"/>
        <polyline points="200.4,28.9 203.8,41.5 208.0,51.1 214.3,59.0 222.7,63.9 231.1,65.8 239.5,66.1 247.9,65.5 256.3,64.3 264.7,62.6 273.1,60.8 281.5,58.7 289.9,56.4 298.3,54.0 306.7,51.5 315.1,49.0 323.5,46.4 331.9,43.7 340.3,41.0" fill="none" stroke="var(--accent)" stroke-width="2"/>

        <text x="206" y="34" fill="var(--accent)" font-size="12">y = f(x)</text>
      </svg>
      <div class="svg-caption">График функции с вертикальной асимптотой $x = x_0$ и наклонной асимптотой $y = kx + b$</div>
    </div>
  `
});