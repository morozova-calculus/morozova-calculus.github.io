window.TICKETS = window.TICKETS || [];

window.TICKETS.push({
  id: 21,
  title: "Свойства непрерывной функции на замкнутом промежутке (Теорема Вейерштрасса и Теорема Больцано-Коши).",
  keywords: "непрерывная функция на отрезке замкнутый промежуток теорема Вейерштрасса ограниченность минимум максимум наименьшее наибольшее значение теорема Больцано-Коши промежуточные значения ноль функции корень",
  html: String.raw`
    <div class="block block-def">
      <span class="block-label">Определение непрерывности на отрезке</span>
      <p>Функция $f(x)$ называется <strong>непрерывной на отрезке $[a; b]$</strong>, если она непрерывна в каждой точке интервала $(a; b)$, непрерывна справа в точке $a$ ($f(a + 0) = f(a)$) и непрерывна слева в точке $b$ ($f(b - 0) = f(b)$).</p>
    </div>

    <h2>1. Теорема Вейерштрасса</h2>
    <div class="block block-thm">
      <span class="block-label">Теорема Вейерштрасса</span>
      <p>Если функция $f(x)$ непрерывна на замкнутом отрезке $[a; b]$, то она <strong>ограничена</strong> на $[a; b]$ и <strong>достигает</strong> на этом отрезке своих наименьшего $m$ и наибольшего $M$ значений, то есть существуют точки $x_1, x_2 \in [a; b]$ такие, что:</p>
      $$f(x_1) = m = \min_{[a; b]} f(x), \qquad f(x_2) = M = \max_{[a; b]} f(x).$$
    </div>

    <h2>2. Теорема Больцано–Коши (о промежуточных значениях)</h2>
    <div class="block block-thm">
      <span class="block-label">Общая формулировка</span>
      <p>Если функция $f(x)$ непрерывна на отрезке $[a; b]$, то на этом промежутке она принимает все промежуточные значения от $m$ до $M$: для любого числа $C \in [m; M]$ существует точка $c \in [a; b]$ такая, что $f(c) = C$.</p>
    </div>

    <div class="block block-thm">
      <span class="block-label">Частный случай (теорема о нуле функции)</span>
      <p>Если функция $f(x)$ непрерывна на отрезке $[a; b]$ и на концах отрезка принимает значения разных знаков ($f(a) \cdot f(b) < 0$), то внутри отрезка найдётся хотя бы одна точка $c \in (a; b)$, в которой $f(c) = 0$.</p>
    </div>

    <div class="svg-wrap">
      <svg viewBox="0 0 380 205" width="380" height="205" role="img" aria-label="Теорема Вейерштрасса и теорема Больцано-Коши на отрезке [a; b]">
        <!-- Оси -->
        <line x1="20" y1="115" x2="362" y2="115" stroke="var(--text-muted)" stroke-width="1.2"/>
        <polygon points="362,115 354,111 354,119" fill="var(--text-muted)"/>
        <line x1="46" y1="194" x2="46" y2="16" stroke="var(--text-muted)" stroke-width="1.2"/>
        <polygon points="46,16 42,24 50,24" fill="var(--text-muted)"/>
        <text x="355" y="131" fill="var(--text-muted)" font-size="12">x</text>
        <text x="53" y="24" fill="var(--text-muted)" font-size="12">y</text>

        <!-- Пунктирные проекции m, M, a, b, x1, x2 -->
        <line x1="46" y1="165.9" x2="117.0" y2="165.9" stroke="var(--border-strong)" stroke-dasharray="4 3" stroke-width="1"/>
        <line x1="117.0" y1="115" x2="117.0" y2="165.9" stroke="var(--border-strong)" stroke-dasharray="4 3" stroke-width="1"/>
        <line x1="46" y1="58.1" x2="282.0" y2="58.1" stroke="var(--border-strong)" stroke-dasharray="4 3" stroke-width="1"/>
        <line x1="282.0" y1="115" x2="282.0" y2="58.1" stroke="var(--border-strong)" stroke-dasharray="4 3" stroke-width="1"/>
        <line x1="72.0" y1="115" x2="72.0" y2="137.5" stroke="var(--border-strong)" stroke-dasharray="3 3" stroke-width="1"/>
        <line x1="322.0" y1="115" x2="322.0" y2="80.2" stroke="var(--border-strong)" stroke-dasharray="3 3" stroke-width="1"/>

        <!-- График непрерывной функции на [a; b] -->
        <polyline points="72.0,137.5 78.2,145.3 84.5,151.7 90.8,156.9 97.0,160.8 103.2,163.6 109.5,165.2 115.8,165.9 122.0,165.6 128.2,164.5 134.5,162.6 140.8,159.9 147.0,156.5 153.2,152.6 159.5,148.2 165.8,143.3 172.0,138.0 178.2,132.4 184.5,126.6 190.8,120.6 197.0,114.5 203.2,108.4 209.5,102.3 215.8,96.3 222.0,90.5 228.2,85.0 234.5,79.8 240.8,75.0 247.0,70.6 253.2,66.8 259.5,63.6 265.8,61.1 272.0,59.3 278.2,58.3 284.5,58.2 290.8,59.1 297.0,61.0 303.2,63.9 309.5,68.1 315.8,73.5 322.0,80.2" fill="none" stroke="var(--accent)" stroke-width="2"/>

        <!-- Точки -->
        <circle cx="72.0" cy="137.5" r="3.4" fill="var(--text)"/>
        <circle cx="322.0" cy="80.2" r="3.4" fill="var(--text)"/>
        <circle cx="117.0" cy="165.9" r="3.6" fill="var(--accent)"/>
        <circle cx="282.0" cy="58.1" r="3.6" fill="var(--accent)"/>
        <circle cx="196.5" cy="115.0" r="3.8" fill="var(--text)"/>

        <!-- Подписи -->
        <text x="68" y="109" fill="var(--text-muted)" font-size="12">a</text>
        <text x="319" y="130" fill="var(--text-muted)" font-size="12">b</text>
        <text x="112" y="109" fill="var(--accent)" font-size="12">x₁</text>
        <text x="276" y="130" fill="var(--accent)" font-size="12">x₂</text>
        <text x="193" y="132" fill="var(--text)" font-size="12">c</text>
        <text x="24" y="169" fill="var(--accent)" font-size="12">m</text>
        <text x="23" y="62" fill="var(--accent)" font-size="12">M</text>
      </svg>
      <div class="svg-caption">Функция на $[a; b]$ достигает $m = f(x_1)$, $M = f(x_2)$ и при $f(a) \cdot f(b) < 0$ обращается в ноль в точке $c \in (a; b)$</div>
    </div>

    <div class="block block-note">
      <span class="block-label">Замечание (контрпример)</span>
      <p>Замкнутость отрезка существенна: на открытом интервале $(0; 1)$ функция $f(x) = x$ непрерывна, но не достигает ни минимума, ни максимума.</p>
    </div>
  `
});

window.TICKETS.push({
  id: 22,
  title: "Производная, ее экономическое, геометрическое и механическое истолкования. Непрерывность дифференцируемой функции. Понятие о функции, дифференцируемой в точке. Дифференциал переменной и функции.",
  keywords: "производная приращение аргумента функции геометрическое истолкование касательная нормаль механическое скорость ускорение экономическое предельные маржинальные издержки дифференцируемая в точке непрерывность дифференцируемой функции контрпример модуль x дифференциал инвариантность формы первого дифференциала",
  html: String.raw`
    <h2>Определение производной</h2>
    <div class="block block-def">
      <span class="block-label">Определение производной</span>
      <p>Пусть в точке $x_0$ аргументу дано приращение $\Delta x = x - x_0$, которому соответствует приращение функции $\Delta y = f(x_0 + \Delta x) - f(x_0)$. <strong>Производной функции</strong> $y = f(x)$ в точке $x_0$ называется предел отношения приращения функции к приращению аргумента при $\Delta x \to 0$ (если этот предел существует):</p>
      $$f'(x_0) = \lim_{\Delta x \to 0} \frac{\Delta y}{\Delta x} = \lim_{\Delta x \to 0} \frac{f(x_0 + \Delta x) - f(x_0)}{\Delta x} = \lim_{x \to x_0} \frac{f(x) - f(x_0)}{x - x_0}.$$
    </div>

    <h2>Три истолкования производной</h2>
    <div class="block block-thm">
      <span class="block-label">Геометрическое, механическое и экономическое истолкования</span>
      <ul>
        <li><strong>Геометрическое:</strong> $f'(x_0) = k_{\text{кас}} = \operatorname{tg}\varphi$ — угловой коэффициент касательной (предельного положения секущей) к графику функции в точке $M_0(x_0; y_0)$.
          <ul>
            <li>Уравнение касательной: $y - y_0 = f'(x_0)(x - x_0)$.</li>
            <li>Уравнение нормали (при $f'(x_0) \ne 0$): $y - y_0 = -\dfrac{1}{f'(x_0)}(x - x_0)$.</li>
          </ul>
        </li>
        <li><strong>Механическое:</strong> если $S = S(t)$ — путь при прямолинейном движении, то $v(t_0) = S'(t_0)$ — мгновенная скорость в момент $t_0$ (а $w(t_0) = S''(t_0)$ — ускорение).</li>
        <li><strong>Экономическое:</strong> скорость изменения экономического показателя при изменении ресурса (предельные величины). Например, если $C(q)$ — издержки производства $q$ единиц продукции, то $C'(q)$ — предельные (маржинальные) издержки (приближённая стоимость производства одной дополнительной единицы товара).</li>
      </ul>
    </div>

    <h2>Понятие о функции, дифференцируемой в точке</h2>
    <div class="block block-def">
      <span class="block-label">Определение функции, дифференцируемой в точке</span>
      <p>Функция $y = f(x)$ называется <strong>дифференцируемой в точке $x_0$</strong>, если её приращение представимо в виде:</p>
      $$\Delta y = A\Delta x + o(\Delta x) \qquad \text{при } \Delta x \to 0,$$
      <p>где число $A$ не зависит от $\Delta x$.</p>
    </div>

    <div class="block block-thm">
      <span class="block-label">Критерий дифференцируемости в точке</span>
      <p>Функция дифференцируема в точке $x_0$ тогда и только тогда, когда в точке $x_0$ существует конечная производная $f'(x_0)$, причём $A = f'(x_0)$.</p>
    </div>

    <h2>Непрерывность дифференцируемой функции</h2>
    <div class="block block-thm">
      <span class="block-label">Теорема о непрерывности дифференцируемой функции</span>
      <p>Если функция $f(x)$ дифференцируема в точке $x_0$, то она непрерывна в точке $x_0$.</p>
    </div>

    <details class="proof">
      <summary>Доказательство теоремы о непрерывности дифференцируемой функции</summary>
      <div class="proof-body">
        <p>Так как функция $f(x)$ дифференцируема в точке $x_0$, её приращение представляется в виде:</p>
        $$\Delta y = f'(x_0)\Delta x + o(\Delta x) \qquad \text{при } \Delta x \to 0.$$
        <p>Перейдём к пределу при $\Delta x \to 0$. Слагаемое $f'(x_0)\Delta x \to 0$ как произведение постоянной на бесконечно малую, и слагаемое $o(\Delta x) \to 0$ как бесконечно малая более высокого порядка, чем $\Delta x$. Следовательно:</p>
        $$\lim_{\Delta x \to 0} \Delta y = \lim_{\Delta x \to 0} \bigl(f'(x_0)\Delta x + o(\Delta x)\bigr) = 0 + 0 = 0.$$
        <p>Равенство $\lim_{\Delta x \to 0} \Delta y = 0$ является вторым определением непрерывности функции $f(x)$ в точке $x_0$, ч.т.д.</p>
      </div>
    </details>

    <div class="block block-note">
      <span class="block-label">Контрпример (обратное утверждение неверно)</span>
      <p>Функция $y = |x|$ непрерывна в точке $x_0 = 0$, но не имеет в нуле производной: односторонние производные различны — левосторонняя равна $-1$, а правосторонняя равна $+1$.</p>
    </div>

    <h2>Дифференциал переменной и функции</h2>
    <div class="block block-def">
      <span class="block-label">Определение дифференциала</span>
      <p>Главная, линейная относительно $\Delta x$ часть приращения дифференцируемой функции называется <strong>дифференциалом функции</strong>:</p>
      $$dy = f'(x)\Delta x.$$
      <p>Для независимой переменной $y = x$ имеем $dx = 1 \cdot \Delta x = \Delta x$ (<strong>дифференциал переменной</strong>). Отсюда:</p>
      $$dy = f'(x)\,dx \qquad \text{и} \qquad f'(x) = \frac{dy}{dx}.$$
    </div>

    <div class="block block-thm">
      <span class="block-label">Геометрический смысл и инвариантность формы первого дифференциала</span>
      <ul>
        <li><strong>Геометрический смысл:</strong> $dy$ — приращение ординаты касательной к графику функции при переходе от $x_0$ к $x_0 + \Delta x$.</li>
        <li><strong>Инвариантность формы первого дифференциала:</strong> если $z = z(x)$ — промежуточная дифференцируемая функция, то дифференциал $df = f'(z)\,dz$ сохраняет ту же форму, но при этом $dz \ne \Delta z$.</li>
      </ul>
    </div>

    <div class="svg-wrap">
      <svg viewBox="0 0 380 215" width="380" height="215" role="img" aria-label="Геометрический смысл производной, касательной и дифференциала dy">
        <!-- Оси -->
        <line x1="20" y1="185" x2="362" y2="185" stroke="var(--text-muted)" stroke-width="1.2"/>
        <polygon points="362,185 354,181 354,189" fill="var(--text-muted)"/>
        <line x1="46" y1="204" x2="46" y2="16" stroke="var(--text-muted)" stroke-width="1.2"/>
        <polygon points="46,16 42,24 50,24" fill="var(--text-muted)"/>
        <text x="355" y="201" fill="var(--text-muted)" font-size="12">x</text>
        <text x="53" y="24" fill="var(--text-muted)" font-size="12">y</text>

        <!-- Проекции x0 и x0 + dx -->
        <line x1="163.6" y1="147.7" x2="163.6" y2="185" stroke="var(--border-strong)" stroke-dasharray="4 3" stroke-width="1"/>
        <line x1="270.0" y1="76.9" x2="270.0" y2="185" stroke="var(--border-strong)" stroke-dasharray="4 3" stroke-width="1"/>
        <!-- Горизонталь от M0 к x0 + dx -->
        <line x1="163.6" y1="147.7" x2="270.0" y2="147.7" stroke="var(--text-muted)" stroke-dasharray="4 3" stroke-width="1.1"/>

        <!-- Секущая M0 M -->
        <line x1="118.8" y1="177.5" x2="292.4" y2="62.0" stroke="var(--border-strong)" stroke-dasharray="5 3" stroke-width="1.2"/>
        <!-- Касательная в M0 -->
        <line x1="83.6" y1="185" x2="309.2" y2="79.9" stroke="var(--text)" stroke-width="1.5"/>

        <!-- Кривая y = f(x) -->
        <polyline points="46.0,176.6 57.2,176.1 68.4,175.1 79.6,173.6 90.8,171.7 102.0,169.3 113.2,166.5 124.4,163.1 135.6,159.3 146.8,155.0 158.0,150.3 169.2,145.1 180.4,139.4 191.6,133.2 202.8,126.6 214.0,119.5 225.2,111.9 236.4,103.9 247.6,95.4 258.8,86.4 270.0,76.9 281.2,67.0 292.4,56.6 303.6,45.7" fill="none" stroke="var(--accent)" stroke-width="2"/>

        <!-- Отрезок dy на вертикали x0 + dx -->
        <line x1="270.0" y1="147.7" x2="270.0" y2="98.1" stroke="var(--accent)" stroke-width="2.6"/>
        <!-- Скобка для Delta y справа от вертикали -->
        <line x1="312" y1="76.9" x2="312" y2="147.7" stroke="var(--text-muted)" stroke-width="1.1"/>
        <line x1="307" y1="76.9" x2="312" y2="76.9" stroke="var(--text-muted)" stroke-width="1.1"/>
        <line x1="307" y1="147.7" x2="312" y2="147.7" stroke="var(--text-muted)" stroke-width="1.1"/>

        <!-- Дуга угла phi -->
        <path d="M 119.6 185 A 36 36 0 0 0 116.2 169.8" fill="none" stroke="var(--text-muted)" stroke-width="1.2"/>
        <text x="124" y="180" fill="var(--text-muted)" font-size="12">φ</text>

        <!-- Точки -->
        <circle cx="163.6" cy="147.7" r="3.6" fill="var(--accent)"/>
        <circle cx="270.0" cy="76.9" r="3.6" fill="var(--accent)"/>
        <circle cx="270.0" cy="98.1" r="3.2" fill="var(--text)"/>

        <!-- Подписи -->
        <text x="145" y="138" fill="var(--text)" font-size="12">M₀</text>
        <text x="255" y="69" fill="var(--text)" font-size="12">M</text>
        <text x="157" y="201" fill="var(--text-muted)" font-size="11">x₀</text>
        <text x="250" y="201" fill="var(--text-muted)" font-size="11">x₀ + Δx</text>
        <text x="200" y="162" fill="var(--text-muted)" font-size="11">Δx = dx</text>
        <text x="276" y="128" fill="var(--accent)" font-size="12">dy</text>
        <text x="317" y="116" fill="var(--text-muted)" font-size="12">Δy</text>
        <text x="298" y="42" fill="var(--accent)" font-size="11">y = f(x)</text>
      </svg>
      <div class="svg-caption">Касательная под углом $\varphi$ ($\operatorname{tg}\varphi = f'(x_0)$), приращение функции $\Delta y$ и приращение ординаты касательной $dy = f'(x_0)\,dx$</div>
    </div>
  `
});

window.TICKETS.push({
  id: 23,
  title: "Свойства производной. Производная суммы, произведения и частного функций.",
  keywords: "свойства производной производная постоянной константы суммы разности произведения вынесение постоянного множителя частного вывод правила дифференцирования",
  html: String.raw`
    <p>Пусть функции $u = u(x)$ и $v = v(x)$ дифференцируемы в точке $x$. Тогда справедливы следующие правила дифференцирования:</p>

    <div class="block block-thm">
      <span class="block-label">Основные правила дифференцирования</span>
      <ol>
        <li><strong>Производная постоянной:</strong> $(C)' = 0$.</li>
        <li><strong>Производная суммы и разности:</strong> $(u \pm v)' = u' \pm v'$.</li>
        <li><strong>Производная произведения:</strong> $(u \cdot v)' = u'v + uv'$.
          <br><em>Следствие:</em> постоянный множитель выносится за знак производной: $(Cu)' = Cu'$.
        </li>
        <li><strong>Производная частного</strong> (при $v(x) \ne 0$):
          $$\left(\frac{u}{v}\right)' = \frac{u'v - uv'}{v^2}.$$
        </li>
      </ol>
    </div>

    <details class="proof">
      <summary>Вывод 1. Производная постоянной $(C)' = 0$</summary>
      <div class="proof-body">
        <p>Для постоянной функции $f(x) \equiv C$ при любом приращении $\Delta x \ne 0$ приращение функции равно:</p>
        $$\Delta C = C - C = 0.$$
        <p>Следовательно:</p>
        $$(C)' = \lim_{\Delta x \to 0} \frac{\Delta C}{\Delta x} = \lim_{\Delta x \to 0} \frac{0}{\Delta x} = \lim_{\Delta x \to 0} 0 = 0.$$
      </div>
    </details>

    <details class="proof">
      <summary>Вывод 2. Производная суммы и разности $(u \pm v)' = u' \pm v'$</summary>
      <div class="proof-body">
        <p>Дадим аргументу $x$ приращение $\Delta x \ne 0$; тогда функции $u$ и $v$ получат приращения $\Delta u = u(x + \Delta x) - u(x)$ и $\Delta v = v(x + \Delta x) - v(x)$. Найдём приращение функции $u \pm v$:</p>
        $$\Delta(u \pm v) = \bigl((u + \Delta u) \pm (v + \Delta v)\bigr) - (u \pm v) = \Delta u \pm \Delta v.$$
        <p>Разделим обе части на $\Delta x$ и перейдём к пределу при $\Delta x \to 0$ (используя теорему о пределе суммы и разности):</p>
        $$(u \pm v)' = \lim_{\Delta x \to 0} \frac{\Delta(u \pm v)}{\Delta x} = \lim_{\Delta x \to 0} \frac{\Delta u \pm \Delta v}{\Delta x} = \lim_{\Delta x \to 0} \left(\frac{\Delta u}{\Delta x} \pm \frac{\Delta v}{\Delta x}\right) = \lim_{\Delta x \to 0} \frac{\Delta u}{\Delta x} \pm \lim_{\Delta x \to 0} \frac{\Delta v}{\Delta x} = u' \pm v'.$$
      </div>
    </details>

    <details class="proof">
      <summary>Вывод 3. Производная произведения $(u \cdot v)' = u'v + uv'$ и следствие $(Cu)' = Cu'$</summary>
      <div class="proof-body">
        <p>Найдём приращение произведения $uv$ при приращении аргумента $\Delta x \ne 0$:</p>
        $$\Delta(uv) = (u + \Delta u)(v + \Delta v) - uv = uv + u\Delta v + v\Delta u + \Delta u\Delta v - uv = v\Delta u + u\Delta v + \Delta u\Delta v.$$
        <p>Разделим обе части на $\Delta x$:</p>
        $$\frac{\Delta(uv)}{\Delta x} = v\frac{\Delta u}{\Delta x} + u\frac{\Delta v}{\Delta x} + \frac{\Delta u}{\Delta x}\Delta v.$$
        <p>Переходим к пределу при $\Delta x \to 0$. Так как функция $v$ дифференцируема в точке $x$, она непрерывна в этой точке, поэтому $\lim_{\Delta x \to 0} \Delta v = 0$. По арифметическим теоремам о пределах получаем:</p>
        $$(uv)' = \lim_{\Delta x \to 0} \left(v\frac{\Delta u}{\Delta x} + u\frac{\Delta v}{\Delta x} + \frac{\Delta u}{\Delta x}\Delta v\right) = v \cdot u' + u \cdot v' + u' \cdot 0 = u'v + uv'.$$
        <p><strong>Следствие:</strong> полагая в формуле произведения $v \equiv C$ и используя $(C)' = 0$, получаем:</p>
        $$(Cu)' = (C)'u + Cu' = 0 \cdot u + Cu' = Cu'.$$
      </div>
    </details>

    <details class="proof">
      <summary>Вывод 4. Производная частного $\left(\dfrac{u}{v}\right)' = \dfrac{u'v - uv'}{v^2}$</summary>
      <div class="proof-body">
        <p>Поскольку $v(x) \ne 0$ и дифференцируемая функция $v$ непрерывна в точке $x$, при достаточно малых $|\Delta x|$ имеем $v + \Delta v \ne 0$. Найдём приращение частного $\dfrac{u}{v}$:</p>
        $$\Delta\!\left(\frac{u}{v}\right) = \frac{u + \Delta u}{v + \Delta v} - \frac{u}{v} = \frac{(u + \Delta u)v - u(v + \Delta v)}{v(v + \Delta v)} = \frac{uv + v\Delta u - uv - u\Delta v}{v(v + \Delta v)} = \frac{v\Delta u - u\Delta v}{v(v + \Delta v)}.$$
        <p>Разделим обе части на $\Delta x \ne 0$:</p>
        $$\frac{\Delta(u / v)}{\Delta x} = \frac{v\dfrac{\Delta u}{\Delta x} - u\dfrac{\Delta v}{\Delta x}}{v(v + \Delta v)}.$$
        <p>Переходим к пределу при $\Delta x \to 0$. В силу непрерывности дифференцируемой функции $v$ имеем $\lim_{\Delta x \to 0} \Delta v = 0$, поэтому знаменатель стремится к $v(v + 0) = v^2 \ne 0$. По теореме о пределе частного получаем:</p>
        $$\left(\frac{u}{v}\right)' = \lim_{\Delta x \to 0} \frac{v\dfrac{\Delta u}{\Delta x} - u\dfrac{\Delta v}{\Delta x}}{v(v + \Delta v)} = \frac{v \cdot u' - u \cdot v'}{v(v + 0)} = \frac{u'v - uv'}{v^2}, \quad \text{ч.т.д.}$$
      </div>
    </details>
  `
});

window.TICKETS.push({
  id: 24,
  title: "Производная обратной функции.",
  keywords: "производная обратной функции строго монотонная непрерывная ненулевая производная арксинус arcsin x доказательство",
  html: String.raw`
    <div class="block block-thm">
      <span class="block-label">Теорема о производной обратной функции</span>
      <p>Пусть функция $y = f(x)$ строго монотонна и непрерывна на интервале и имеет в точке $x_0$ конечную ненулевую производную $f'(x_0) \ne 0$. Тогда обратная функция $x = f^{-1}(y)$ дифференцируема в точке $y_0 = f(x_0)$, причём:</p>
      $$(f^{-1})'(y_0) = \frac{1}{f'(x_0)}, \qquad \text{или} \qquad x'_y = \frac{1}{y'_x}.$$
    </div>

    <details class="proof">
      <summary>Доказательство теоремы о производной обратной функции</summary>
      <div class="proof-body">
        <p>Дадим значению $y_0 = f(x_0)$ ненулевое приращение $\Delta y \ne 0$ (такое, что $y_0 + \Delta y$ принадлежит области определения обратной функции $f^{-1}$).</p>
        <p>Ему соответствует приращение обратной функции:</p>
        $$\Delta x = f^{-1}(y_0 + \Delta y) - f^{-1}(y_0).$$
        <p>Так как функция $f$ (а значит и $f^{-1}$) строго монотонна, различным значениям $y_0 + \Delta y \ne y_0$ соответствуют различные значения аргумента, поэтому $\Delta x \ne 0$.</p>
        <p>Поскольку строго монотонная и непрерывная на интервале функция имеет непрерывную обратную, при $\Delta y \to 0$ выполняется $\Delta x \to 0$.</p>
        <p>Разделим числитель и знаменатель дроби $\dfrac{\Delta x}{\Delta y}$ на $\Delta x \ne 0$ и перейдём к пределу при $\Delta y \to 0$ (тогда $\Delta x \to 0$, и в знаменателе по условию существует ненулевой предел $\lim_{\Delta x \to 0}\dfrac{\Delta y}{\Delta x} = f'(x_0) \ne 0$):</p>
        $$x'_y = \lim_{\Delta y \to 0} \frac{\Delta x}{\Delta y} = \lim_{\Delta y \to 0} \frac{1}{\dfrac{\Delta y}{\Delta x}} = \frac{1}{\lim_{\Delta x \to 0} \dfrac{\Delta y}{\Delta x}} = \frac{1}{f'(x_0)}, \quad \text{ч.т.д.}$$
      </div>
    </details>

    <div class="block block-example">
      <span class="block-label">Пример</span>
      <p>Для функции $y = \arcsin x$ ($x \in (-1; 1)$, $y \in \left(-\dfrac{\pi}{2};\; \dfrac{\pi}{2}\right)$) обратной является функция $x = \sin y$, у которой $x'_y = \cos y > 0$ на $\left(-\dfrac{\pi}{2};\; \dfrac{\pi}{2}\right)$. По теореме о производной обратной функции получаем:</p>
      $$(\arcsin x)' = \frac{1}{(\sin y)'_y} = \frac{1}{\cos y} = \frac{1}{\sqrt{1 - \sin^2 y}} = \frac{1}{\sqrt{1 - x^2}}.$$
    </div>
  `
});

window.TICKETS.push({
  id: 25,
  title: "Производная сложной функции (композиции).",
  keywords: "производная сложной функции композиция суперпозиция цепное правило доказательство приращение дифференцируемость",
  html: String.raw`
    <div class="block block-thm">
      <span class="block-label">Теорема о производной сложной функции</span>
      <p>Пусть функция $u = g(x)$ имеет производную в точке $x_0$, а функция $y = f(u)$ имеет производную в точке $u_0 = g(x_0)$. Тогда сложная функция $y = f\bigl(g(x)\bigr)$ дифференцируема в точке $x_0$, и её производная равна:</p>
      $$\Bigl(f\bigl(g(x_0)\bigr)\Bigr)' = f'(u_0) \cdot g'(x_0), \qquad \text{или} \qquad y'_x = y'_u \cdot u'_x.$$
    </div>

    <details class="proof">
      <summary>Доказательство теоремы о производной сложной функции</summary>
      <div class="proof-body">
        <p>Так как функция $y = f(u)$ имеет конечную производную в точке $u_0 = g(x_0)$, она дифференцируема в $u_0$, и её приращение $\Delta y = f(u_0 + \Delta u) - f(u_0)$ представимо в виде:</p>
        $$\Delta y = f'(u_0)\Delta u + \alpha(\Delta u)\Delta u,$$
        <p>где $\alpha(\Delta u) \to 0$ при $\Delta u \to 0$ (полагаем $\alpha(0) = 0$, чтобы равенство оставалось справедливым и в случае $\Delta u = 0$, когда $\Delta y = 0$).</p>
        <p>Дадим аргументу $x_0$ приращение $\Delta x \ne 0$; ему соответствует приращение промежуточной функции $\Delta u = g(x_0 + \Delta x) - g(x_0)$ и приращение сложной функции $\Delta y = f(u_0 + \Delta u) - f(u_0)$. Разделим обе части записанного равенства на $\Delta x \ne 0$:</p>
        $$\frac{\Delta y}{\Delta x} = f'(u_0)\frac{\Delta u}{\Delta x} + \alpha(\Delta u)\frac{\Delta u}{\Delta x}.$$
        <p>При $\Delta x \to 0$ имеем $\Delta u \to 0$ (так как $u = g(x)$ дифференцируема, а следовательно непрерывна в точке $x_0$). Поскольку $\alpha(\Delta u) \to 0$ при $\Delta u \to 0$ и $\alpha(0) = 0$, функция $\alpha(\Delta u)$ непрерывна в нуле, откуда $\lim_{\Delta x \to 0} \alpha(\Delta u) = 0$. При этом по условию существует предел $\lim_{\Delta x \to 0} \dfrac{\Delta u}{\Delta x} = g'(x_0)$.</p>
        <p>Переходя к пределу при $\Delta x \to 0$ по арифметическим теоремам о пределах, получаем:</p>
        $$y'_x(x_0) = \lim_{\Delta x \to 0} \frac{\Delta y}{\Delta x} = f'(u_0) \cdot g'(x_0) + 0 \cdot g'(x_0) = f'(u_0) \cdot g'(x_0), \quad \text{ч.т.д.}$$
      </div>
    </details>
  `
});