window.TICKETS = window.TICKETS || [];

window.TICKETS.push({
  id: 31,
  title: "Точки максимума и точки минимума: необходимое условие экстремума; достаточные условия экстремума.",
  keywords: "точки максимума точки минимума локальный экстремум критическая точка необходимое условие экстремума достаточные условия экстремума по первой производной по второй производной смена знака производной",
  html: String.raw`
    <h2>Необходимое условие экстремума</h2>
    <div class="block block-thm">
      <span class="block-label">Необходимое условие локального экстремума</span>
      <p>Если $x_0$ — точка локального экстремума функции $f(x)$, то $f'(x_0) = 0$ или $f'(x_0)$ не существует (то есть $x_0$ — <strong>критическая точка</strong>).</p>
    </div>

    <h2>Достаточные условия экстремума</h2>
    <div class="block block-thm">
      <span class="block-label">1. Достаточное условие по первой производной</span>
      <p>При переходе через критическую точку $x_0$ (слева направо):</p>
      <ul>
        <li>если $f'(x)$ меняет знак с «$+$» на «$-$», то $x_0$ — <strong>точка максимума</strong>;</li>
        <li>если $f'(x)$ меняет знак с «$-$» на «$+$», то $x_0$ — <strong>точка минимума</strong>.</li>
      </ul>
    </div>

    <div class="block block-thm">
      <span class="block-label">2. Достаточное условие по второй производной</span>
      <p>Пусть $f'(x_0) = 0$ и существует $f''(x_0)$. Тогда:</p>
      <ul>
        <li>если $f''(x_0) < 0$, то $x_0$ — <strong>точка максимума</strong>;</li>
        <li>если $f''(x_0) > 0$, то $x_0$ — <strong>точка минимума</strong>.</li>
      </ul>
    </div>

    <div class="svg-wrap">
      <svg viewBox="0 0 380 190" width="380" height="190" role="img" aria-label="Точки локального максимума и минимума и смена знака первой производной">
        <!-- Оси -->
        <line x1="20" y1="158" x2="362" y2="158" stroke="var(--text-muted)" stroke-width="1.2"/>
        <polygon points="362,158 354,154 354,162" fill="var(--text-muted)"/>
        <line x1="44" y1="176" x2="44" y2="16" stroke="var(--text-muted)" stroke-width="1.2"/>
        <polygon points="44,16 40,24 48,24" fill="var(--text-muted)"/>
        <text x="355" y="174" fill="var(--text-muted)" font-size="12">x</text>
        <text x="51" y="24" fill="var(--text-muted)" font-size="12">y</text>

        <!-- Проекции x1 (max) и x2 (min) -->
        <line x1="133.7" y1="55.1" x2="133.7" y2="158" stroke="var(--border-strong)" stroke-dasharray="4 3" stroke-width="1"/>
        <line x1="272.6" y1="108.8" x2="272.6" y2="158" stroke="var(--border-strong)" stroke-dasharray="4 3" stroke-width="1"/>

        <!-- Горизонтальные касательные в max и min -->
        <line x1="94" y1="55.1" x2="174" y2="55.1" stroke="var(--text)" stroke-dasharray="4 3" stroke-width="1.2"/>
        <line x1="232" y1="108.8" x2="312" y2="108.8" stroke="var(--text)" stroke-dasharray="4 3" stroke-width="1.2"/>

        <!-- График функции -->
        <polyline points="58.0,120.5 65.1,107.4 72.2,96.1 79.3,86.4 86.4,78.1 93.5,71.3 100.6,65.8 107.7,61.5 114.8,58.4 121.9,56.4 129.0,55.3 136.1,55.2 143.2,55.9 150.3,57.3 157.4,59.3 164.5,61.9 171.6,64.9 178.7,68.4 185.8,72.1 192.9,76.1 200.0,80.1 207.1,84.3 214.2,88.3 221.3,92.3 228.4,96.0 235.5,99.4 242.6,102.4 249.7,104.9 256.8,106.9 263.9,108.2 271.0,108.8 278.1,108.5 285.2,107.4 292.3,105.3 299.4,102.0 306.5,97.6 313.6,92.0 320.7,85.0 327.8,76.6 334.9,66.7 342.0,55.1" fill="none" stroke="var(--accent)" stroke-width="2"/>

        <!-- Точки экстремума -->
        <circle cx="133.7" cy="55.1" r="3.8" fill="var(--accent)"/>
        <circle cx="272.6" cy="108.8" r="3.8" fill="var(--accent)"/>

        <!-- Подписи экстремумов -->
        <text x="118" y="42" fill="var(--text)" font-size="11">max</text>
        <text x="260" y="128" fill="var(--text)" font-size="11">min</text>

        <!-- Знаки производной на интервалах -->
        <text x="64" y="146" fill="var(--text-muted)" font-size="11">f'(x) &gt; 0</text>
        <text x="177" y="146" fill="var(--text-muted)" font-size="11">f'(x) &lt; 0</text>
        <text x="292" y="146" fill="var(--text-muted)" font-size="11">f'(x) &gt; 0</text>

        <!-- Точки на оси x -->
        <text x="128" y="174" fill="var(--accent)" font-size="12">x₁</text>
        <text x="267" y="174" fill="var(--accent)" font-size="12">x₂</text>
      </svg>
      <div class="svg-caption">В точке максимума $x_1$ знак $f'(x)$ меняется с «$+$» на «$-$», в точке минимума $x_2$ — с «$-$» на «$+$»</div>
    </div>
  `
});

window.TICKETS.push({
  id: 32,
  title: "Выпуклость, вогнутость, точки перегиба; определения, необходимые и достаточные условия.",
  keywords: "выпуклость вогнутость выпукл вверх выпукл вниз касательная точка перегиба вторая производная необходимое условие достаточное условие смена знака второй производной",
  html: String.raw`
    <h2>Выпуклость и вогнутость графика функции</h2>
    <div class="block block-thm">
      <span class="block-label">Условия выпуклости на интервале $(a; b)$</span>
      <ul>
        <li>Если $f''(x) < 0$ на интервале $(a; b)$, то график функции <strong>выпукл вверх</strong> ($\cap$, лежит ниже касательной).</li>
        <li>Если $f''(x) > 0$ на интервале $(a; b)$, то график функции <strong>выпукл вниз</strong> ($\cup$, лежит выше касательной).</li>
      </ul>
    </div>

    <h2>Точка перегиба</h2>
    <div class="block block-def">
      <span class="block-label">Определение точки перегиба</span>
      <p><strong>Точкой перегиба</strong> $(x_0;\; f(x_0))$ графика функции называется точка непрерывности функции ($x_0 \in D(f)$), в которой меняется направление выпуклости графика.</p>
    </div>

    <div class="block block-thm">
      <span class="block-label">Необходимое и достаточное условия точки перегиба</span>
      <ul>
        <li><strong>Необходимое условие:</strong> если $(x_0;\; f(x_0))$ — точка перегиба, то $f''(x_0) = 0$ или $f''(x_0)$ не существует.</li>
        <li><strong>Достаточное условие:</strong> если функция $f(x)$ непрерывна в точке $x_0$, $f''(x_0) = 0$ (или $f''(x_0)$ не существует) и вторая производная $f''(x)$ меняет знак при переходе через точку $x_0$, то $(x_0;\; f(x_0))$ — точка перегиба.</li>
      </ul>
    </div>

    <div class="svg-wrap">
      <svg viewBox="0 0 380 198" width="380" height="198" role="img" aria-label="Выпуклость вверх, выпуклость вниз и точка перегиба">
        <!-- Оси -->
        <line x1="20" y1="168" x2="362" y2="168" stroke="var(--text-muted)" stroke-width="1.2"/>
        <polygon points="362,168 354,164 354,172" fill="var(--text-muted)"/>
        <line x1="44" y1="184" x2="44" y2="16" stroke="var(--text-muted)" stroke-width="1.2"/>
        <polygon points="44,16 40,24 48,24" fill="var(--text-muted)"/>
        <text x="355" y="184" fill="var(--text-muted)" font-size="12">x</text>
        <text x="51" y="24" fill="var(--text-muted)" font-size="12">y</text>

        <!-- Проекция точки перегиба x0 -->
        <line x1="195" y1="105" x2="195" y2="168" stroke="var(--border-strong)" stroke-dasharray="4 3" stroke-width="1"/>

        <!-- Касательная на участке выпуклости вверх (выше кривой) -->
        <line x1="63.0" y1="157.6" x2="153.0" y2="101.0" stroke="var(--text)" stroke-dasharray="5 3" stroke-width="1.2"/>
        <!-- Касательная на участке выпуклости вниз (ниже кривой) -->
        <line x1="237.0" y1="109.0" x2="327.0" y2="52.4" stroke="var(--text)" stroke-dasharray="5 3" stroke-width="1.2"/>

        <!-- Кривая y = f(x) -->
        <polyline points="63.0,169.1 68.5,162.7 74.0,156.7 79.5,151.2 85.0,146.2 90.5,141.6 96.0,137.3 101.5,133.5 107.0,129.9 112.5,126.8 118.0,123.9 123.5,121.3 129.0,119.0 134.5,117.0 140.0,115.2 145.5,113.6 151.0,112.1 156.5,110.9 162.0,109.8 167.5,108.8 173.0,107.9 178.5,107.1 184.0,106.4 189.5,105.7 195.0,105.0 200.5,104.3 206.0,103.6 211.5,102.9 217.0,102.1 222.5,101.2 228.0,100.2 233.5,99.1 239.0,97.9 244.5,96.4 250.0,94.8 255.5,93.0 261.0,91.0 266.5,88.7 272.0,86.1 277.5,83.2 283.0,80.1 288.5,76.5 294.0,72.7 299.5,68.4 305.0,63.8 310.5,58.8 316.0,53.3 321.5,47.3 327.0,40.9" fill="none" stroke="var(--accent)" stroke-width="2"/>

        <!-- Точки касания и точка перегиба -->
        <circle cx="105.0" cy="131.2" r="3" fill="var(--text)"/>
        <circle cx="285.0" cy="78.8" r="3" fill="var(--text)"/>
        <circle cx="195.0" cy="105.0" r="4" fill="var(--accent)"/>

        <!-- Подписи -->
        <text x="68" y="88" fill="var(--text-muted)" font-size="11">f''(x) &lt; 0 (∩)</text>
        <text x="228" y="138" fill="var(--text-muted)" font-size="11">f''(x) &gt; 0 (∪)</text>
        <text x="150" y="92" fill="var(--text)" font-size="11">перегиб</text>
        <text x="190" y="184" fill="var(--accent)" font-size="12">x₀</text>
      </svg>
      <div class="svg-caption">Слева от $x_0$ график выпукл вверх ($f''(x) < 0$, ниже касательной), справа — выпукл вниз ($f''(x) > 0$, выше касательной)</div>
    </div>
  `
});

window.TICKETS.push({
  id: 33,
  title: "Формула Тейлора. Остаточный член в форме Лагранжа",
  keywords: "формула Тейлора многочлен Тейлора остаточный член в форме Лагранжа остаточный член в форме Пеано производные n+1 порядка приближение функции",
  html: String.raw`
    <div class="block block-thm">
      <span class="block-label">Формула Тейлора</span>
      <p>Если функция $f(x)$ имеет в окрестности точки $a$ производные до $(n + 1)$-го порядка включительно, то:</p>
      $$f(x) = f(a) + \frac{f'(a)}{1!}(x - a) + \frac{f''(a)}{2!}(x - a)^2 + \dots + \frac{f^{(n)}(a)}{n!}(x - a)^n + R_n(x).$$
    </div>

    <div class="block block-thm">
      <span class="block-label">Остаточный член в форме Лагранжа</span>
      $$R_n(x) = \frac{f^{(n+1)}(\xi)}{(n + 1)!}(x - a)^{n+1}, \qquad \xi = a + \theta(x - a), \quad 0 < \theta < 1.$$
    </div>

    <div class="block block-note">
      <span class="block-label">Остаточный член в форме Пеано</span>
      $$R_n(x) = o\bigl((x - a)^n\bigr) \qquad \text{при } x \to a.$$
    </div>
  `
});

window.TICKETS.push({
  id: 34,
  title: "Формулы Маклорена основных элементарных функций.",
  keywords: "формулы Маклорена основные элементарные функции разложение по степеням x экспонента e^x синус sin x косинус cos x логарифм ln(1+x) степенная бином (1+x)^alpha остаточный член в форме Лагранжа",
  html: String.raw`
    <p><strong>Формула Маклорена</strong> — частный случай формулы Тейлора при $a = 0$ (в остаточном члене в форме Лагранжа $\xi = \theta x$, $0 < \theta < 1$).</p>

    <div class="block block-thm">
      <span class="block-label">Основные разложения по формуле Маклорена</span>
      <ol>
        <li><strong>Экспонента $e^x$:</strong>
          $$e^x = 1 + x + \frac{x^2}{2!} + \frac{x^3}{3!} + \dots + \frac{x^n}{n!} + \frac{e^\xi}{(n + 1)!}x^{n+1}.$$
        </li>
        <li><strong>Синус $\sin x$:</strong>
          $$\sin x = x - \frac{x^3}{3!} + \frac{x^5}{5!} - \dots + (-1)^m \frac{x^{2m+1}}{(2m + 1)!} + (-1)^{m+1} \frac{\cos\xi}{(2m + 3)!}x^{2m+3}.$$
        </li>
        <li><strong>Косинус $\cos x$:</strong>
          $$\cos x = 1 - \frac{x^2}{2!} + \frac{x^4}{4!} - \dots + (-1)^m \frac{x^{2m}}{(2m)!} + (-1)^{m+1} \frac{\cos\xi}{(2m + 2)!}x^{2m+2}.$$
        </li>
        <li><strong>Натуральный логарифм $\ln(1 + x)$</strong> (при $x > -1$):
          $$\ln(1 + x) = x - \frac{x^2}{2} + \frac{x^3}{3} - \dots + (-1)^{n-1} \frac{x^n}{n} + (-1)^n \frac{x^{n+1}}{(n + 1)(1 + \xi)^{n+1}}.$$
        </li>
        <li><strong>Степенная функция $(1 + x)^\alpha$</strong> (при $x > -1$):
          $$(1 + x)^\alpha = 1 + \frac{\alpha}{1!}x + \frac{\alpha(\alpha - 1)}{2!}x^2 + \dots + \frac{\alpha(\alpha - 1)\cdots(\alpha - n + 1)}{n!}x^n + R_n(x),$$
          где остаточный член в форме Лагранжа:
          $$R_n(x) = \frac{\alpha(\alpha - 1)\cdots(\alpha - n)}{(n + 1)!}(1 + \xi)^{\alpha - n - 1}x^{n+1}.$$
        </li>
      </ol>
    </div>
  `
});