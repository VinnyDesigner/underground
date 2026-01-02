
new WOW().init();

const track = document.getElementById("track");
const thumbs = () => Array.from(track.children);
const bigImg = document.getElementById("bigImg");
const bigTitle = document.getElementById("bigTitle");
const bigText = document.getElementById("bigText");

let isSliding = false;
const thumbWidth = 112; // width + gap
let pos = 0;

// Update big card
function updateBig(data) {
  bigImg.src = data.img;
  bigTitle.textContent = data.title;
  bigText.textContent = data.text;
}

// Slide next for autoplay
function slideNext() {
  if (isSliding) return;
  isSliding = true;

  const first = thumbs()[0];
  first.classList.add("fade-out");

  pos++;
  track.style.transform = `translateX(-${pos * thumbWidth}px)`;

  track.addEventListener(
    "transitionend",
    () => {
      track.appendChild(first);
      first.classList.remove("fade-out");

      first.classList.add("fade-in");
      requestAnimationFrame(() => {
        setTimeout(() => {
          first.classList.add("show");
          setTimeout(() => {
            first.classList.remove("fade-in", "show");
          }, 600);
        }, 30);
      });

      track.style.transition = "none";
      pos--;
      track.style.transform = `translateX(-${pos * thumbWidth}px)`;
      track.offsetHeight; // reflow
      track.style.transition = "transform 0.6s ease";

      const newBig = thumbs()[0];
      updateBig(newBig.dataset);

      // enforce only 3 thumbs visible
      thumbs().forEach((t, i) => {
        t.classList.toggle("hidden", i === 0);
      });

      isSliding = false;
    },
    { once: true }
  );
}

// Click on thumbnail
thumbs().forEach((thumb, index) => {
  thumb.addEventListener("click", () => {
    if (isSliding) return;
    isSliding = true;

    // move clicked thumb to first position
    track.insertBefore(thumb, track.firstChild);

    // reset track transform
    track.style.transition = "none";
    pos = 0;
    track.style.transform = `translateX(-${pos * thumbWidth}px)`;
    track.offsetHeight; // reflow
    track.style.transition = "transform 0.6s ease";

    updateBig(thumb.dataset);

    // enforce only 3 thumbs visible
    thumbs().forEach((t, i) => {
      t.classList.toggle("hidden", i === 0);
    });

    isSliding = false;
  });
});

// init
updateBig(thumbs()[0].dataset);
thumbs().forEach((t, i) => t.classList.toggle("hidden", i === 0));

// autoplay
setInterval(slideNext, 2500);



const titles = document.querySelectorAll('.ug-sec-title');

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate');
            observer.unobserve(entry.target); // optional: animate once
        }
    });
}, {
    threshold: 0.5 // trigger when 50% visible
});

titles.forEach(title => observer.observe(title));


// Highcharts
// ---------- 1. Areaspline Chart ----------
// Helpers: convert rem to px (reads root font-size), and debounce
function remToPx(rem) {
  const rootFontSize = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
  return rem * rootFontSize;
}

function getLegendSymbolSize(rem) {
  // returns integer px value for Highcharts symbolWidth/symbolHeight
  return Math.round(remToPx(rem));
}

function debounce(fn, wait) {
  let t;
  return function (...args) {
    clearTimeout(t);
    t = setTimeout(() => fn.apply(this, args), wait);
  };
}

function renderUgWellsChart() {
    if (Highcharts.charts.find(c => c && c.renderTo.id === 'ugWellsChart')) {
        Highcharts.charts.find(c => c && c.renderTo.id === 'ugWellsChart').destroy();
    }

  Highcharts.chart('ugWellsChart', {
    chart: { type: 'areaspline', spacingTop: remToPx(0.75) },
        title: { text: '' },
        xAxis: {
            categories: ['Fujairah City', 'Masafi', 'Al Twyeen', 'Dibba City and its suburbs'],
            title: { text: ''},
            labels: {
        style: {
          fontSize: '0.75rem', 
          fontFamily: 'Roboto, sans-serif',
        }
      }
        },
        yAxis: { title: { text: 'No. of Wells',
          margin: remToPx(0.5),
          style: {
        fontSize: '1rem',          
        fontWeight: '500',       
        fontFamily: 'Roboto, sans-serif', 
        color: 'rgba(29, 29, 27, 1)'     }
         },
         labels: {
        style: {
          fontSize: '0.75rem', 
          fontFamily: 'Roboto, sans-serif',
        }
      },
          min: 0, max: 300, tickInterval:50 },
        tooltip: { pointFormat: '<b>{point.y} wells</b>' },
        plotOptions: {
            area: {
                fillOpacity: 0.5,
                marker: { enabled: true, radius: 4 }
            }
        },
        series: [{
            name: 'Well Locations',
            data: [265,5, 6, 15],
            color: '#2caffe',
            fillColor: {
                linearGradient: { x1: 0, y1: 0, x2: 0, y2: 1 },
                stops: [[0, '#2caffe'], [1, '#2caffe00']]
            }
        }],
        legend: {
    enabled: true,
    // use rem-based sizes (1rem -> item font-size scale). Adjust here if you want larger/smaller symbols
    symbolHeight: getLegendSymbolSize(0.75),
    symbolWidth: getLegendSymbolSize(0.75),
    symbolRadius: getLegendSymbolSize(0.75),
    itemStyle: {
      fontSize: '1rem',
      fontWeight: '500',
      fontFamily: 'Roboto, sans-serif',
      color: 'rgba(29, 29, 27, 1)'
    }
  },
        credits: { enabled: false }
    });
}

// ---------- 2. Pie Chart ----------
function renderUgPieChart() {
    const existing = Highcharts.charts.find(c => c && c.renderTo.id === 'ugPieChart');
    if (existing) existing.destroy();

  Highcharts.chart('ugPieChart', {
    chart: { type: 'pie', spacingTop: remToPx(0.75) },
        title: { text: '' },
        plotOptions: {
            pie: {
                dataLabels: { enabled: false },
                borderWidth: 0,
                showInLegend: true
            }
        },
    legend: {
      align: 'center',
      verticalAlign: 'bottom',
      layout: 'horizontal',
      symbolRadius: getLegendSymbolSize(0.3125), // ~5px if root 16px
      symbolHeight: getLegendSymbolSize(0.625), // ~10px
      symbolWidth: getLegendSymbolSize(1.25), // ~20px
      itemStyle: { fontSize: '1rem', fontWeight: 'normal' },
      labelFormatter: function () {
        return this.name + ' : ' + this.y;
      }
    },
        tooltip: { pointFormat: '<b>{point.y}</b> wells' },
        series: [
            {
                name: 'Background',
                size: '80%',
                innerSize: '70%',
                data: [{ y: 1, color: '#f0f0f0' }],
                enableMouseTracking: false,
                showInLegend: false
            },
            {
                name: 'Wells',
                size: '95%',
                innerSize: '55%',
                data: [
                    { name: 'Drilling', y: 32, color: '#ea6373', },
                    { name: 'Farm', y: 5, color: 'rgba(0,153,154,1)' }
                ]
            }
        ],
        credits: { enabled: false },
        events: {
            load: function (chart) {
                const total = chart.series[1].data.reduce((sum, p) => sum + p.y, 0);
                const farm = chart.series[1].data.find(p => p.name === 'Farm').y;
                const percent = Math.round((farm / total) * 100);
                chart.renderer.text(
                    percent + '%',
                    chart.plotLeft + chart.plotWidth / 2,
                    chart.plotTop + chart.plotHeight / 2
                )
                .attr({ align: 'center' })
                .css({ color: 'rgba(29, 29, 27, 1)', fontSize: '1rem', fontFamily:"Roboto, sans-serif", fontWeight: '500' })
                .add();
            }
        }
    });
}


// ---------- 3. 3D Column Chart ----------
function renderUgBarChart() {
  const existingChart = Highcharts.charts.find(c => c && c.renderTo.id === 'ugBarChart');
  if (existingChart) existingChart.destroy();

  Highcharts.chart('ugBarChart', {
    chart: { 
      type: 'column', 
      spacingTop: remToPx(0.75),
      options3d: { enabled: true, alpha: 0, beta: 0, depth: 8, viewDistance: 45 } 
    },
    title: { text: '' },
    xAxis: { 
      categories: ['Fujairah City', 'Masafi', 'Al Twyeen', 'Dibba City and its suburbs'], 
      title: { text: '' },
      labels: {
        style: {
          fontSize: '0.75rem', 
          fontFamily: 'Roboto, sans-serif',
        }
      }
    },
    yAxis: { 
      title: { text: 'Land Area (sq. km)',
        margin: remToPx(0.5),
        style: {
        fontSize: '1rem',          
        fontWeight: '500',       
        fontFamily: 'Roboto, sans-serif', 
        color: 'rgba(29, 29, 27, 1)'     }
       }, 
      min: 0, 
      max: 3200, 
      tickInterval: 500 ,
      labels: {
        style: {
          fontSize: '0.75rem', 
          fontFamily: 'Roboto, sans-serif',
        }}
    },
    plotOptions: { 
      column: { 
        depth: 30,
        pointWidth: 20,
        pointPadding: 0.3,
        groupPadding: 0.4,
        colorByPoint: true,
        borderWidth: 1,              
        borderColor: '#00975C',      
        edgeColor: '#00975C',       
        edgeWidth: 1
      } 
    },
    tooltip: { pointFormat: '<b>{point.y} Sq.Km</b>' },
    series: [{
      name: 'Well Locations',
      data: [
        { y: 2500, color: {
            linearGradient: { x1: 0, y1: 0, x2: 1, y2: 0 },
            stops: [[0, 'rgba(0,151,92,1)'], [1, 'rgba(0,151,92,0.3)']]
          },
          borderWidth: 0,
          borderColor: 'transparent',
          edgeColor: 'rgba(0,0,0,0)',
          edgeWidth: 0
        },
        { y: 1200, color: {
            linearGradient: { x1: 0, y1: 0, x2: 1, y2: 0 },
            stops: [[0, 'rgba(0,151,92,1)'], [1, 'rgba(0,151,92,0.3)']]
          },
          borderWidth: 0,
          borderColor: 'transparent',
          edgeColor: 'rgba(0,0,0,0)',
          edgeWidth: 0
        },
        { y: 1800, color: {
            linearGradient: { x1: 0, y1: 0, x2: 1, y2: 0 },
            stops: [[0, 'rgba(0,151,92,1)'], [1, 'rgba(0,151,92,0.3)']]
          },
          borderWidth: 0,
          borderColor: 'transparent',
          edgeColor: 'rgba(0,0,0,0)',
          edgeWidth: 0
        },
        { y: 3000, color: {
            linearGradient: { x1: 0, y1: 0, x2: 1, y2: 0 },
            stops: [[0, 'rgba(0,151,92,1)'], [1, 'rgba(0,151,92,0.3)']]
          },
          borderWidth: 0,
          borderColor: 'transparent',
          edgeColor: 'rgba(0,0,0,0)',
          edgeWidth: 0
        }
      ]
    }],
    legend: {
    enabled: true,
    symbolHeight: getLegendSymbolSize(0.625),
    symbolWidth: getLegendSymbolSize(0.625),
    symbolRadius: getLegendSymbolSize(0.625),
    itemStyle: {
      fontSize: '1rem',
      fontWeight: '500',
      fontFamily: 'Roboto, sans-serif',
      color: 'rgba(29, 29, 27, 1)'
    }
  },
    credits: { enabled: false }
  });
}


// ---------- 4. Utility Column + Spline ----------
function renderUgBarChartUtility() {
    if (Highcharts.charts.find(c => c && c.renderTo.id === 'ugBarChartUtility')) {
        Highcharts.charts.find(c => c && c.renderTo.id === 'ugBarChartUtility').destroy();
    }

  Highcharts.chart('ugBarChartUtility', {
    chart: { type: 'column', spacingTop: remToPx(0.75) },
        title: { text: '' },
        xAxis: { 
            categories: ['Drinking Water', 'Mining Facility', 'Contracting Company', 'Water Transport Company'], 
            title: { text: '' } ,
            labels: {
        style: {
          fontSize: '0.75rem', 
          fontFamily: 'Roboto, sans-serif',
        }}
        },
     yAxis: [
      { min: 0, max: 80, title: { text: 'No. of Tanks',
        margin: remToPx(0.5),
        style: {
     fontSize: '1rem',          
     fontWeight: '500',       
     fontFamily: 'Roboto, sans-serif', 
     color: 'rgba(29, 29, 27, 1)'     }
       }, opposite: false,
            labels: {
        style: {
          fontSize: '0.75rem', 
          fontFamily: 'Roboto, sans-serif',
        }} },
            { min: 0, max: 200, title: { text: 'Tank Capacity (kl)',
              margin: remToPx(0.5),
              style: {
        fontSize: '1rem',          
        fontWeight: '500',       
        fontFamily: 'Roboto, sans-serif', 
        color: 'rgba(29, 29, 27, 1)'     }
             }, opposite: true,
            labels: {
        style: {
          fontSize: '0.75rem', 
          fontFamily: 'Roboto, sans-serif',
        }} },
        ],
        legend: { shadow: false,
          // keep legend symbol sizes responsive to root font-size
          symbolHeight: getLegendSymbolSize(0.625),
          symbolWidth: getLegendSymbolSize(0.625),
          symbolRadius: getLegendSymbolSize(0.625),
          itemStyle: {
        fontSize: '1rem',              
        fontWeight: '500',             
        fontFamily: 'Roboto, sans-serif',
        color: 'rgba(29, 29, 27, 1)'   
    },
         },
        tooltip: { shared: true },
        series: [
            { 
                name: 'No. of Tanks', 
                type: 'column', 
                data: [50, 30, 60, 40], 
                yAxis: 0,
                color: {
                    linearGradient: { x1: 0, y1: 0, x2: 0, y2: 1 },
                    stops: [
                        [0, '#18C1EF'],
                        [1, '#D5F6FF']
                    ]
                }
            },
            { 
                name: 'Tank Capacity (kl)', 
                type: 'spline', 
                data: [120, 90, 150, 100], 
                yAxis: 1, 
                color: '#434348',
                dashStyle: 'Dash' // makes the line dotted/dashed
            }
        ],
        credits: { enabled: false }
    });
}

// ---------- 5. Solid Gauge ----------
function renderUgBarChartDist() {
    if (Highcharts.charts.find(c => c && c.renderTo.id === 'ugBarChartDist')) {
        Highcharts.charts.find(c => c && c.renderTo.id === 'ugBarChartDist').destroy();
    }
  Highcharts.chart('ugBarChartDist', {
    chart: {
      type: 'solidgauge',
      spacingTop: remToPx(0.75),
      height: '110%',
      events: {
                render: function () {
                    const total = 57 + 23;
                    if (!this.totalLabel) {
                        this.totalLabel = this.renderer.text('' + total + '%', this.plotWidth / 2 + this.plotLeft, this.plotHeight / 2 + this.plotTop + 10)
                            .attr({ align: 'center' })
                            .css({ fontSize: '1.25rem', fontWeight: 'bold' })
                            .add();
                    }
                }
            }
        },
        title: { text: '' },
        pane: {
             startAngle: 0,
    endAngle: 360,
            background: [
                { outerRadius: '110%', innerRadius: '100%', backgroundColor: 'rgba(232, 179, 93, 0.2)', borderWidth: 0 },
                { outerRadius: '95%', innerRadius: '85%', backgroundColor: 'rgba(0, 153, 154, 0.2)', borderWidth: 0 }
            ]
        },
        tooltip: { enabled: false },
        yAxis: { min: 0, max: 100, lineWidth: 0, tickPositions: [] },
        plotOptions: { solidgauge: { dataLabels: { enabled: false }, linecap: 'round', stickyTracking: false } },
        series: [
            { name: 'Non-Potable', data: [{ y: 57 }], color: 'rgba(232, 179, 93, 1)', radius: '110%', innerRadius: '100%', showInLegend: false },
            { name: 'Potable', data: [{ y: 23 }], color: 'rgba(0, 153, 154, 1)', radius: '95%', innerRadius: '85%', showInLegend: false }
        ],
    legend: { enabled: true, align: 'center', verticalAlign: 'bottom', layout: 'horizontal',
      symbolHeight: getLegendSymbolSize(0.75),
      symbolWidth: getLegendSymbolSize(0.75),
      symbolRadius: getLegendSymbolSize(0.75),
      itemStyle: { fontWeight: 'bold' } },
        credits: { enabled: false }
    });
}

// ---------- Initial render ----------
renderUgWellsChart();
renderUgPieChart();
renderUgBarChart();
renderUgBarChartUtility();
renderUgBarChartDist();

// ---------- Reload every 4 seconds ----------
setInterval(() => {
    renderUgWellsChart();
    renderUgPieChart();
    renderUgBarChart();
    renderUgBarChartUtility();
    renderUgBarChartDist();
}, 4000);

// Re-render charts on resize so rem-based symbol sizes update when root font-size changes
function reRenderAllCharts() {
  renderUgWellsChart();
  renderUgPieChart();
  renderUgBarChart();
  renderUgBarChartUtility();
  renderUgBarChartDist();
}

const debouncedReRender = debounce(() => {
  // only re-render if Highcharts is present
  if (window.Highcharts) reRenderAllCharts();
}, 150);

window.addEventListener('resize', debouncedReRender);

const counterEl = document.getElementById('tankCount');
const targetValue = 261;
const duration = 2000; 
const repeatDelay = 2000; 

function animateCounter(start, end, duration) {
  const startTime = performance.now();

  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const value = Math.floor(start + (end - start) * progress);
    counterEl.textContent = value;

    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
    
      setTimeout(() => animateCounter(0, targetValue, duration), repeatDelay);
    }
  }

  requestAnimationFrame(update);
}


animateCounter(0, targetValue, duration);

// Robust lazy loader for the map iframe: ensures loader is visible, sets src from data-src,
// and hides the loader on load / error / timeout. Also triggers immediately when already in view.
(function(){
  try {
    const container = document.querySelector('.ug-map-iframe');
    if (!container) return;
    const iframe = container.querySelector('iframe[data-src]');
    const loader = container.querySelector('.ug-map-loader');
    if (!iframe) return;

    const showLoader = () => {
      if (loader) {
        loader.classList.remove('hidden');
        loader.setAttribute('aria-hidden', 'false');
      }
      container.classList.remove('is-loaded');
    };

    const hideLoader = (success = true) => {
      if (loader) {
        loader.classList.add('hidden');
        loader.setAttribute('aria-hidden', 'true');
      }
      if (success) container.classList.add('is-loaded');
    };

    const loadIframe = () => {
      const src = iframe.getAttribute('data-src');
      if (!src) { hideLoader(false); return; }
      if (iframe.getAttribute('src')) {
        // already loading or loaded
        return;
      }

      showLoader();

      let timedOut = false;
      const timeoutMs = 15000; // 15s
      const timeout = setTimeout(() => {
        timedOut = true;
        console.warn('Map iframe load timed out');
        hideLoader(false);
      }, timeoutMs);

      const onLoad = () => {
        clearTimeout(timeout);
        hideLoader(true);
      };

      const onError = () => {
        clearTimeout(timeout);
        hideLoader(false);
      };

      iframe.addEventListener('load', onLoad, { once: true });
      iframe.addEventListener('error', onError, { once: true });
      // trigger network load
      iframe.setAttribute('src', src);
    };

    // helper: check if container is already in viewport (with margin)
    const inViewport = (el, margin = 300) => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || document.documentElement.clientHeight;
      return (rect.top <= vh + margin) && (rect.bottom >= -margin);
    };

    // If already visible, load immediately
    if (inViewport(container, 300)) {
      loadIframe();
      return;
    }

    const obs = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        loadIframe();
        observer.unobserve(entry.target);
      });
    }, { rootMargin: '300px 0px' });

    obs.observe(container);
  } catch (e) {
    console.warn('Map lazy-load failed', e);
  }
})();

// ---------- Login modal (JS-only, injected) ----------
(function () {
  try {
    const CORRECT_USER = 'jahangir';
    const CORRECT_PASS = 'fea@123';

    const loginBtn = document.getElementById('loginBtn');
    if (!loginBtn) return;

    const style = document.createElement('style');
    style.textContent = `
    /* overlay/modal */
    .ug-login-overlay{position:fixed;inset:0;background:rgba(88,88,88,0.8);display:flex;align-items:center;justify-content:center;z-index:2000}
    .ug-login-overlay.hidden{display:none}
    .ug-login-modal{background:#fff;color:#111;border-radius:.5rem;max-width:28rem;width:94%;box-shadow:0 .5rem 1.5rem rgba(0,0,0,0.3);padding:2rem;font-family:Roboto, sans-serif}
    .ug-login-modal h3{margin:0 0 1.5rem;font-size:1.1rem}
    .ug-login-row{display:flex;flex-direction:column;gap:1rem;margin-bottom:.5rem}
    .ug-login-modal input{padding:.5rem .625rem;margin-bottom:0.5rem;border:.0625rem solid #dcdcdc;border-radius:.25rem;font-size:1rem}
    .ug-login-actions{display:flex;gap:.5rem;justify-content:flex-end;margin-top:.5rem}
    .ug-login-btn{background:#00999a;color:#fff;border:none;padding:.5rem 1rem;border-radius:.5rem;cursor:pointer}
    .ug-login-btn.ghost{background:#f0f0f0;color:#111}
    .ug-login-error{color:#b00020;font-size:1rem;min-height:1.1rem}
    .ug-login-shake{animation:ug-shake .36s}
    @keyframes ug-shake{0%{transform:translateX(0)}25%{transform:translateX(-0.375rem)}50%{transform:translateX(.375rem)}75%{transform:translateX(-0.25rem)}100%{transform:translateX(0)}}

    /* Hide page content until user successfully logs in. Keep only the overlay visible. */
    body:not(.activeUser) > :not(.ug-login-overlay) {
      pointer-events: none;
      user-select: none;
    }

    /* Prevent page scrolling while locked */
    html:not(.activeUser), body:not(.activeUser) {
      overflow: hidden !important;
      height: 100%;
    }
    `;
    document.head.appendChild(style);

    // Build DOM
    const overlay = document.createElement('div');
    overlay.className = 'ug-login-overlay hidden';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');

    const modal = document.createElement('div');
    modal.className = 'ug-login-modal';
    modal.innerHTML = `
      <h3 id="ug-login-title">Login</h3>
      <form id="ug-login-form" novalidate>
        <div class="ug-login-row">
          <label for="ug-login-username" class="visually-hidden">Username</label>
          <input id="ug-login-username" name="username" placeholder="Username" autocomplete="username" required />
        </div>
        <div class="ug-login-row">
          <label for="ug-login-password" class="visually-hidden">Password</label>
          <input id="ug-login-password" name="password" type="password" placeholder="Password" autocomplete="current-password" required />
        </div>
        <div class="ug-login-error" id="ug-login-error" aria-live="polite"></div>
        <div class="ug-login-actions">
          <button type="submit" class="ug-login-btn" id="ug-login-submit">Login</button>
        </div>
      </form>
    `;

    overlay.appendChild(modal);
    document.body.appendChild(overlay);

  const form = document.getElementById('ug-login-form');
    const userInput = document.getElementById('ug-login-username');
    const passInput = document.getElementById('ug-login-password');
    const errorEl = document.getElementById('ug-login-error');

  let lastFocused = null;
  // save scroll position to restore after login
  let _savedScroll = { x: 0, y: 0 };

    function showModal() {
      lastFocused = document.activeElement;
      // save current scroll position so we can restore it after login
      _savedScroll = { x: window.scrollX || window.pageXOffset || 0, y: window.scrollY || window.pageYOffset || 0 };
      overlay.classList.remove('hidden');
      errorEl.textContent = '';
      userInput.value = '';
      passInput.value = '';
      requestAnimationFrame(() => userInput.focus());
      document.addEventListener('keydown', onKeyDown, true);
    }

    function hideModal() {
      // only allow hiding the modal after successful login (body has .activeUser)
      if (!document.body.classList.contains('activeUser')) return;
      overlay.classList.add('hidden');
      document.removeEventListener('keydown', onKeyDown, true);
      if (lastFocused && lastFocused.focus) lastFocused.focus();
    }

    function onKeyDown(e) {
      // ignore Escape to prevent closing modal until login success
      if (e.key === 'Escape') {
        e.preventDefault();
        return;
      }
      // simple focus trap
      if (e.key === 'Tab') {
        const focusables = modal.querySelectorAll('input,button');
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault(); last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault(); first.focus();
        }
      }
    }

    loginBtn.addEventListener('click', (ev) => {
      ev.preventDefault();
      showModal();
    });

    overlay.addEventListener('click', (ev) => {
      if (ev.target === overlay) {
        ev.stopPropagation();
        ev.preventDefault();
      }
    });

    form.addEventListener('submit', (ev) => {
      ev.preventDefault();
      const u = (userInput.value || '').trim();
      const p = (passInput.value || '').trim();
      if (u === CORRECT_USER && p === CORRECT_PASS) {
        document.body.classList.add('activeUser');
        if (document.documentElement && document.documentElement.classList) {
          document.documentElement.classList.add('activeUser');
        }
        hideModal();
        setTimeout(() => {
          try { window.scrollTo(_savedScroll.x, _savedScroll.y); } catch (e) { /* ignore */ }
        }, 0);
        console.info('Login successful — class "activeUser" added to <html> and <body>');
      } else {
        errorEl.textContent = 'Invalid username or password';
        modal.classList.remove('ug-login-shake');
        void modal.offsetWidth;
        modal.classList.add('ug-login-shake');
        passInput.value = '';
        passInput.focus();
      }
    });

    showModal();

  } catch (e) {
    console.warn('Login modal init failed', e);
  }
})();
