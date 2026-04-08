'use strict';

/* ============================================================
   DATA — merged from spaceData.ts + outer solar system
   ============================================================ */
const MILESTONES = [
  // ---- Earth's atmosphere & near space ----
  { name: 'Sea level',                               dist: 0,            date: null,             desc: 'Baseline reference point for altitude above Earth.',                                                                      type: 'milestone'  },
  { name: 'Start of high cloud layer',               dist: 6.1,          date: null,             desc: 'Approximate altitude where high clouds begin.',                                                                           type: 'atmosphere' },
  { name: 'Height of Mount Everest',                 dist: 8.9,          date: null,             desc: 'Highest mountain above sea level.',                                                                                       type: 'landmark'   },
  { name: 'Commercial aircraft cruising height',     dist: 11,           date: null,             desc: 'Typical cruising altitude for airliners.',                                                                                type: 'human'      },
  { name: 'Bell-X1 Aircraft',                        dist: 22,           date: null,             desc: 'Height reached by Chuck Yeager in the first supersonic aircraft.',                                                        type: 'human'      },
  { name: 'Chelyabinsk Meteor',                      dist: 23,           date: '2013',           desc: 'Height of the ~18 m meteor when it exploded over Russia.',                                                               type: 'event'      },
  { name: 'Legonaut',                                dist: 24,           date: 'Jan 2012',       desc: 'LEGO figure launched by two Canadian teenagers.',                                                                         type: 'human'      },
  { name: 'Typical weather balloon height',          dist: 27,           date: null,             desc: 'Typical maximum altitude for many weather balloons.',                                                                     type: 'human'      },
  { name: 'Highest skydive',                         dist: 39,           date: '2012',           desc: 'Felix Baumgartner world-record skydive.',                                                                                type: 'human'      },
  { name: 'Highest living organisms',                dist: 41,           date: null,             desc: 'Low concentrations of microbes/spore-forming bacteria.',                                                                  type: 'atmosphere' },
  { name: 'Highest unmanned balloon flight',         dist: 53,           date: null,             desc: 'Highest altitude reached by an unmanned balloon flight.',                                                                type: 'human'      },
  { name: 'Meteors burn out',                        dist: 65,           date: null,             desc: 'Only large meteorites reach Earth\'s surface.',                                                                           type: 'atmosphere' },
  { name: 'Lowest altitude of Aurora Borealis',      dist: 80,           date: null,             desc: 'Approximate lowest altitude where aurora can begin.',                                                                     type: 'atmosphere' },
  { name: 'Kármán line',                             dist: 100,          date: null,             desc: 'Internationally accepted boundary between atmosphere and space.',                                                         type: 'milestone'  },
  { name: 'Iranian space monkey',                    dist: 120,          date: 'Dec 2013',       desc: 'Iran claimed "Fargam" the monkey was launched into space.',                                                               type: 'human'      },
  { name: 'Meteor showers',                          dist: 190,          date: null,             desc: 'Small particles glow as they hit the upper atmosphere.',                                                                  type: 'atmosphere' },
  { name: 'First man in space',                      dist: 330,          date: '1961',           desc: 'Maximum height reached by Yuri Gagarin.',                                                                                 type: 'human'      },
  { name: 'Explorer 1, the first U.S. satellite',    dist: 358,          date: 'Jan 31, 1958',   desc: 'Explorer 1 launched and led to discovery of Earth\'s radiation belts (Van Allen belts).',                               type: 'human'      },
  { name: 'International Space Station',             dist: 420,          date: '27 Feb 2014',    desc: 'ISS altitude as measured on 27th February 2014.',                                                                        type: 'human'      },
  { name: 'Earth\'s gravity is ~86% as strong',      dist: 500,          date: null,             desc: '',                                                                                                                        type: 'fact'       },
  { name: 'Highest nuclear explosion',               dist: 540,          date: '1958',           desc: 'ARGUS III U.S. test above the South Atlantic.',                                                                           type: 'human'      },
  { name: 'Starlink',                                dist: 550,          date: 'May 24, 2019',   desc: 'First 60 Starlink satellites launched into low earth orbit (440–550 km).',                                              type: 'human'      },
  { name: 'Hubble Space Telescope',                  dist: 565,          date: null,             desc: 'Hubble\'s orbit altitude: 560–570 km.',                                                                                  type: 'human'      },
  { name: 'Concentrated space debris',               dist: 900,          date: null,             desc: 'Spent satellite fragments and rocket junk cluster in popular orbital bands.',                                             type: 'fact'       },
  { name: 'Beginning of inner Van Allen belt',       dist: 1000,         date: null,             desc: '',                                                                                                                        type: 'zone'       },
  { name: 'Farthest travelled by a dog',             dist: 1660,         date: '1957',           desc: 'Laika in orbit aboard Sputnik 2.',                                                                                        type: 'human'      },
  { name: 'Earth\'s gravity ~50% as strong',         dist: 2600,         date: null,             desc: '',                                                                                                                        type: 'fact'       },
  { name: 'Earth\'s gravity ~25% as strong',         dist: 6400,         date: null,             desc: '',                                                                                                                        type: 'fact'       },
  { name: 'End of inner Van Allen belt',             dist: 10000,        date: null,             desc: '',                                                                                                                        type: 'zone'       },
  { name: 'Near miss asteroid',                      dist: 11300,        date: 'Sep 2013',       desc: 'Distance a 15 m asteroid passed from Earth.',                                                                            type: 'event'      },
  { name: 'Beginning of outer Van Allen belt',       dist: 15000,        date: null,             desc: 'Second major radiation zone that can damage satellites.',                                                                 type: 'zone'       },
  { name: 'GPS satellites in middle earth orbit',    dist: 20200,        date: 'Feb 22, 1978',   desc: 'First GPS satellite launched.',                                                                                           type: 'human'      },
  { name: 'Asteroid 2012 DA14',                      dist: 27700,        date: 'Feb 2013',       desc: 'Distance a ~30 m asteroid passed from Earth.',                                                                           type: 'event'      },
  { name: 'Communications satellites',               dist: 35800,        date: null,             desc: 'GEO-adjacent altitude band used for global communications.',                                                              type: 'human'      },
  { name: 'First geostationary communications satellite', dist: 35786,   date: 'Aug 19, 1964',   desc: 'Syncom 3 became the first satellite in geostationary orbit.',                                                           type: 'human'      },
  { name: 'End of outer Van Allen belt',             dist: 60000,        date: null,             desc: 'Upper boundary of outer radiation belt.',                                                                                 type: 'zone'       },
  { name: 'Geocorona',                               dist: 100000,       date: null,             desc: 'Faint UV halo around Earth caused by hydrogen atoms scattering sunlight.',                                               type: 'atmosphere' },
  { name: 'Asteroid 2005 YU55',                      dist: 318000,       date: 'Nov 2011',       desc: 'Distance a ~400 m asteroid passed from Earth.',                                                                          type: 'event'      },
  { name: 'Moon',                                    dist: 384000,       date: null,             desc: 'Average distance from Earth.',                                                                                           type: 'moon'       },
  { name: 'Farthest travelled by humans',            dist: 406771,       date: '2026',           desc: 'Artemis II crew — Reid Wiseman, Victor Glover, Christina Koch, and Jeremy Hansen set a new record for the furthest distance humans have ever traveled from Earth.',  type: 'human' },
  { name: 'Earth-Sun L2',                            dist: 1490000,      date: null,             desc: 'One of the Earth-Sun Lagrange points.',                                                                                  type: 'milestone'  },
  { name: 'James Webb Space Telescope arrives at L2',dist: 1500000,      date: 'Jan 24, 2022',   desc: 'JWST reached its destination.',                                                                                          type: 'human'      },
  // ---- Outer solar system ----
  { name: 'Venus (at closest approach)',             dist: 38200000,     date: null,             desc: 'At its nearest, Venus is Earth\'s closest planetary neighbour. Surface temperature: 465°C.',                          type: 'planet'     },
  { name: 'Mars (at closest approach)',              dist: 54600000,     date: null,             desc: 'The Red Planet. Home of Olympus Mons, the tallest volcano in the solar system.',                                       type: 'planet'     },
  { name: 'Mercury (at closest approach)',           dist: 77300000,     date: null,             desc: 'The smallest planet, completing a year in just 88 Earth days.',                                                        type: 'planet'     },
  { name: 'The Sun',                                 dist: 149597870,    date: null,             desc: '109 times wider than Earth. Light from here takes 8 minutes 20 seconds to reach us.',                                  type: 'star'       },
  { name: 'Mars (average distance)',                 dist: 228000000,    date: null,             desc: 'Mars spends most of its time on the far side of the Sun from us.',                                                     type: 'planet'     },
  { name: 'Asteroid Belt',                           dist: 400000000,    date: null,             desc: 'Millions of rocky bodies orbit the Sun here, between Mars and Jupiter. Ceres is the largest.',                        type: 'zone'       },
  { name: 'Jupiter',                                 dist: 628000000,    date: null,             desc: 'The largest planet — 1,300 Earths could fit inside it. Its Great Red Spot has raged for centuries.',                  type: 'planet'     },
  { name: 'Saturn',                                  dist: 1284000000,   date: null,             desc: 'Its spectacular ring system stretches 282,000 km wide, yet is less than 1 km thick.',                                 type: 'planet'     },
  { name: 'Uranus',                                  dist: 2870000000,   date: null,             desc: 'Rotates on its side, likely due to a colossal ancient collision. Discovered by William Herschel in 1781.',            type: 'planet'     },
  { name: 'Neptune',                                 dist: 4498000000,   date: null,             desc: 'The most distant planet. Winds here reach 2,000 km/h — the strongest in the solar system.',                          type: 'planet'     },
  { name: 'Pluto',                                   dist: 5906000000,   date: null,             desc: 'Reclassified as a dwarf planet in 2006. Visited by NASA\'s New Horizons probe in 2015.',                              type: 'dwarf'      },
  { name: 'Kuiper Belt',                             dist: 7480000000,   date: null,             desc: 'A ring of icy bodies marking the outer boundary of our solar system.',                                                 type: 'milestone'  },
  { name: 'Voyager 1',                               dist: 23500000000,  date: null,             desc: 'Launched in 1977, now beyond our solar system — the most distant human-made object ever built.',                      type: 'human'      },
];

MILESTONES.sort((a, b) => a.dist - b.dist);

/* ============================================================
   ZONES (background labels)
   ============================================================ */
const ZONES = [
    { name: 'Troposphere',         from: 0.001,      to: 11         },
    { name: 'Stratosphere',        from: 11,         to: 50         },
    { name: 'Mesosphere',          from: 50,         to: 100        },
    { name: 'Low Earth Orbit',     from: 100,        to: 2000       },
    { name: 'Medium Earth Orbit',  from: 2000,       to: 35786      },
    { name: 'High Earth Orbit',    from: 35786,      to: 100000     },
    { name: 'Cislunar Space',      from: 100000,     to: 406771     },
    { name: 'Deep Space',          from: 406771,     to: 1500000    },
    { name: 'Inner Solar System',  from: 1500000,    to: 400000000  },
    { name: 'Outer Solar System',  from: 400000000,  to: 7480000000 },
    { name: 'Interstellar Space',  from: 7480000000, to: 24e9       },
];

/* ============================================================
   BACKGROUND COLOUR STOPS  (progress 0–1 through journey)
   ============================================================ */
const BG_COLOURS = [
    { pos: 0.00, r: 8,  g: 22, b: 75,  a: 0.18 },  // Earth atmosphere: deep blue
    { pos: 0.18, r: 0,  g: 0,  b: 0,   a: 0.00 },  // Near space: pure dark
    { pos: 0.48, r: 18, g: 6,  b: 38,  a: 0.12 },  // Inner solar system: purple
    { pos: 0.68, r: 38, g: 5,  b: 18,  a: 0.14 },  // Outer solar system: dark red
    { pos: 0.88, r: 6,  g: 0,  b: 22,  a: 0.16 },  // Kuiper Belt: deep violet
    { pos: 1.00, r: 2,  g: 0,  b: 8,   a: 0.20 },  // Void beyond
];

function lerpColour(progress) {
    let c0 = BG_COLOURS[0], c1 = BG_COLOURS[1];
    for (let i = 0; i < BG_COLOURS.length - 1; i++) {
        if (progress >= BG_COLOURS[i].pos && progress <= BG_COLOURS[i + 1].pos) {
            c0 = BG_COLOURS[i]; c1 = BG_COLOURS[i + 1]; break;
        }
    }
    const t = c0.pos === c1.pos ? 0 : (progress - c0.pos) / (c1.pos - c0.pos);
    return {
        r: Math.round(c0.r + (c1.r - c0.r) * t),
        g: Math.round(c0.g + (c1.g - c0.g) * t),
        b: Math.round(c0.b + (c1.b - c0.b) * t),
        a: c0.a + (c1.a - c0.a) * t,
    };
}

/* ============================================================
   CONSTANTS
   ============================================================ */
const MAX_DIST    = 24e9;       // 24 billion km (beyond Voyager 1)
const JOURNEY_PX  = 70000;     // base journey height in pixels
const SPEED_LIGHT = 299792;    // km/s
const LOG_MAX     = Math.log10(MAX_DIST);
const MIN_GAP_PX  = 80;        // minimum px between milestone centres

/* ============================================================
   SCALE HELPERS
   ============================================================ */
function distToY(km) {
    if (km <= 0) return 0;
    return (Math.log10(km) / LOG_MAX) * JOURNEY_PX;
}

function yToDist(y) {
    return Math.pow(10, (y / JOURNEY_PX) * LOG_MAX);
}

function scaleAtY(y) {
    const dist = yToDist(Math.max(y, 1));
    return dist * Math.LN10 * LOG_MAX / JOURNEY_PX;
}

/* ============================================================
   FORMAT HELPERS
   ============================================================ */
function fmtDist(km) {
    if (km < 1)    return (km * 1000).toFixed(0) + ' m';
    if (km < 10)   return km.toFixed(2) + ' km';
    if (km < 1000) return km.toFixed(1) + ' km';
    if (km < 1e6)  return km.toLocaleString(undefined, { maximumFractionDigits: 0 }) + ' km';
    if (km < 1e9)  return (km / 1e6).toFixed(2) + ' million km';
    return (km / 1e9).toFixed(3) + ' billion km';
}

function fmtDistShort(km) {
    if (km < 1)    return (km * 1000).toFixed(0) + ' m';
    if (km < 10)   return km.toFixed(2) + ' km';
    if (km < 100)  return km.toFixed(1) + ' km';
    if (km < 1000) return km.toFixed(0) + ' km';
    if (km < 1e6)  return km.toLocaleString(undefined, { maximumFractionDigits: 0 }) + ' km';
    if (km < 1e9)  return (km / 1e6).toFixed(1) + 'M km';
    return (km / 1e9).toFixed(2) + 'B km';
}

function fmtScale(kmPerPx) {
    if (kmPerPx < 0.001) return (kmPerPx * 1e6).toFixed(0) + ' m / px';
    if (kmPerPx < 1)     return (kmPerPx * 1000).toFixed(1) + ' km / px';
    if (kmPerPx < 1000)  return kmPerPx.toFixed(1) + ' km / px';
    if (kmPerPx < 1e6)   return (kmPerPx / 1000).toFixed(1) + 'k km / px';
    if (kmPerPx < 1e9)   return (kmPerPx / 1e6).toFixed(2) + 'M km / px';
    return (kmPerPx / 1e9).toFixed(2) + 'B km / px';
}

function fmtTime(km) {
    const secs = km / SPEED_LIGHT;
    if (secs < 1)         return secs.toFixed(2) + ' sec';
    if (secs < 60)        return secs.toFixed(1) + ' sec';
    if (secs < 3600)      { const m = Math.floor(secs/60),    s = Math.floor(secs%60);         return `${m}m ${s}s`; }
    if (secs < 86400)     { const h = Math.floor(secs/3600),  m = Math.floor((secs%3600)/60);  return `${h}h ${m}m`; }
    if (secs < 86400*365) { const d = Math.floor(secs/86400), h = Math.floor((secs%86400)/3600); return `${d}d ${h}h`; }
    const yrs = secs / (86400 * 365.25);
    if (yrs < 100)  return yrs.toFixed(2) + ' years';
    if (yrs < 1000) return Math.round(yrs) + ' years';
    return (yrs / 1000).toFixed(1) + 'k years';
}

/* ============================================================
   STARFIELD CANVAS
   ============================================================ */
function initStarfield() {
    const canvas = document.getElementById('starfield');
    const ctx    = canvas.getContext('2d');
    let stars    = [];
    let shooters = [];          // shooting stars
    let lastScrollY   = 0;
    let scrollVelocity = 0;

    const NEBULAE = [
        { rx: 0.15, ry: 0.25, r: 0.30, cr: 60,  cg: 60,  cb: 180, a: 0.09, depth: 0.95 },
        { rx: 0.82, ry: 0.55, r: 0.38, cr: 30,  cg: 90,  cb: 200, a: 0.07, depth: 0.97 },
        { rx: 0.50, ry: 0.80, r: 0.28, cr: 160, cg: 40,  cb: 140, a: 0.06, depth: 0.98 },
        { rx: 0.70, ry: 0.15, r: 0.20, cr: 50,  cg: 150, cb: 200, a: 0.05, depth: 0.96 },
    ];

    function resize() {
        canvas.width  = window.innerWidth;
        canvas.height = window.innerHeight;
        buildStars();
    }

    function buildStars() {
        const count = Math.floor((canvas.width * canvas.height) / 700);
        stars = Array.from({ length: count }, () => ({
            x:     Math.random() * canvas.width,
            y:     Math.random() * canvas.height,
            r:     Math.random() ** 2.5 * 1.8 + 0.25,
            alpha: Math.random() * 0.75 + 0.25,
            depth: Math.random(),
            phase: Math.random() * Math.PI * 2,
            speed: Math.random() * 0.008 + 0.002,
        }));
    }

    function spawnShooter() {
        const angle = (Math.random() * 50 + 20) * (Math.PI / 180); // 20–70°
        const speed = Math.random() * 10 + 5;
        const side  = Math.random() > 0.5 ? 1 : -1;
        shooters.push({
            x:     Math.random() * canvas.width,
            y:     Math.random() * canvas.height * 0.5,
            vx:    Math.cos(angle) * speed * side,
            vy:    Math.sin(angle) * speed,
            len:   Math.random() * 120 + 60,
            alpha: 1,
            decay: Math.random() * 0.018 + 0.008,
        });
    }

    function getJourneyProgress() {
        const siteHeader = document.getElementById('site-header');
        const headerH    = siteHeader ? siteHeader.offsetHeight : window.innerHeight;
        const journeyEl  = document.getElementById('journey');
        const journeyH   = journeyEl ? journeyEl.offsetHeight : JOURNEY_PX;
        return Math.min(1, Math.max(0, (window.scrollY - headerH) / journeyH));
    }

    function draw() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        const scrollDelta = window.scrollY - lastScrollY;
        scrollVelocity    = Math.abs(scrollDelta) * 0.6 + scrollVelocity * 0.4;
        lastScrollY       = window.scrollY;

        // ---- Background colour shift ----
        const progress = getJourneyProgress();
        const col = lerpColour(progress);
        if (col.a > 0.005) {
            ctx.fillStyle = `rgba(${col.r},${col.g},${col.b},${col.a})`;
            ctx.fillRect(0, 0, canvas.width, canvas.height);
        }

        // ---- Nebulae ----
        NEBULAE.forEach(n => {
            const cx = n.rx * canvas.width;
            const cy = n.ry * canvas.height - window.scrollY * (1 - n.depth) * 0.08;
            const r  = n.r * Math.max(canvas.width, canvas.height);
            const g  = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
            g.addColorStop(0,   `rgba(${n.cr},${n.cg},${n.cb},${n.a})`);
            g.addColorStop(0.5, `rgba(${n.cr},${n.cg},${n.cb},${n.a * 0.3})`);
            g.addColorStop(1,   'rgba(0,0,0,0)');
            ctx.fillStyle = g;
            ctx.fillRect(0, 0, canvas.width, canvas.height);
        });

        // ---- Stars ----
        stars.forEach(s => {
            s.y -= scrollDelta * (1 - s.depth) * 0.25;
            if (s.y < -s.r)                s.y = canvas.height + s.r;
            if (s.y > canvas.height + s.r) s.y = -s.r;

            s.phase += s.speed;
            const twinkle = Math.sin(s.phase) * 0.18 + 0.82;
            const alpha   = Math.min(1, s.alpha * twinkle);
            const b = Math.floor(s.depth * 25);

            ctx.beginPath();
            ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${255 - b}, ${255 - b}, 255, ${alpha})`;
            ctx.fill();
        });

        // ---- Shooting stars ----
        // Spawn: base rate + burst when scrolling fast
        const spawnProb = 0.004 + scrollVelocity * 0.0012;
        if (Math.random() < spawnProb && shooters.length < 6) spawnShooter();

        for (let i = shooters.length - 1; i >= 0; i--) {
            const s = shooters[i];
            const tailLen = s.len * s.alpha;
            const tx = s.x - s.vx * (tailLen / s.len);
            const ty = s.y - s.vy * (tailLen / s.len);

            const grad = ctx.createLinearGradient(tx, ty, s.x, s.y);
            grad.addColorStop(0, 'rgba(255,255,255,0)');
            grad.addColorStop(1, `rgba(255,255,255,${(s.alpha * 0.95).toFixed(3)})`);

            ctx.beginPath();
            ctx.moveTo(tx, ty);
            ctx.lineTo(s.x, s.y);
            ctx.strokeStyle = grad;
            ctx.lineWidth   = 1.5;
            ctx.stroke();

            s.x     += s.vx;
            s.y     += s.vy;
            s.alpha -= s.decay;

            if (s.alpha <= 0 || s.y > canvas.height + 20 ||
                s.x < -200    || s.x > canvas.width + 200) {
                shooters.splice(i, 1);
            }
        }

        requestAnimationFrame(draw);
    }

    resize();
    window.addEventListener('resize', resize, { passive: true });
    requestAnimationFrame(draw);
}

/* ============================================================
   BUILD ZONE LABELS
   ============================================================ */
function buildZoneLabels() {
    const journey = document.getElementById('journey');
    ZONES.forEach(zone => {
        const y1  = zone.from > 0 ? distToY(zone.from) : 0;
        const y2  = distToY(zone.to);
        const mid = (y1 + y2) / 2;

        const el = document.createElement('div');
        el.className    = 'zone-label';
        el.style.top    = mid + 'px';
        el.textContent  = zone.name;
        journey.appendChild(el);
    });
}

/* ============================================================
   BUILD MILESTONES (with minimum-gap enforcement)
   ============================================================ */
function buildMilestones() {
    const journey = document.getElementById('journey');

    // 1. Compute ideal log-scale positions
    const items = MILESTONES.map(ms => ({
        ...ms,
        idealY: distToY(ms.dist),
        finalY: 0,
    }));

    // 2. Enforce minimum vertical gap between consecutive milestones
    items[0].finalY = items[0].idealY;
    for (let i = 1; i < items.length; i++) {
        items[i].finalY = Math.max(items[i].idealY, items[i - 1].finalY + MIN_GAP_PX);
    }

    // 3. Set journey height to accommodate all milestones
    const totalH = items[items.length - 1].finalY + 600;
    journey.style.height = Math.max(JOURNEY_PX, totalH) + 'px';

    // 4. Build DOM
    items.forEach(ms => {
        const el = document.createElement('div');
        el.className = `milestone t-${ms.type}`;
        el.style.top = ms.finalY + 'px';

        el.innerHTML = `
            <div class="ms-dist">
                <span class="ms-dist-value">${fmtDistShort(ms.dist)}</span>
                ${ms.date ? `<span class="ms-date">${ms.date}</span>` : ''}
            </div>
            <div class="ms-dot"></div>
            <div class="ms-info">
                <div class="ms-name">${ms.name}</div>
                ${ms.desc ? `<div class="ms-desc">${ms.desc}</div>` : ''}
            </div>
        `;

        journey.appendChild(el);
    });
}

/* ============================================================
   FADE IN VIA INTERSECTION OBSERVER
   ============================================================ */
function initFadeIn() {
    const obs = new IntersectionObserver(entries => {
        entries.forEach(e => {
            if (e.isIntersecting) {
                e.target.classList.add('visible');
                obs.unobserve(e.target);
            }
        });
    }, { rootMargin: '0px 0px -60px 0px' });

    document.querySelectorAll('.milestone').forEach(el => obs.observe(el));
}

/* ============================================================
   HUD + PROGRESS BAR
   ============================================================ */
const hudDist  = document.getElementById('hud-dist');
const hudScale = document.getElementById('hud-scale');
const hudTime  = document.getElementById('hud-time');
const progBar  = document.getElementById('progress-bar');
const atmos    = document.getElementById('atmos');
const header   = document.getElementById('site-header');
const rocket   = document.getElementById('rocket');

function updateHUD() {
    const headerH         = header.offsetHeight;
    const journeyScrolled = Math.max(0, window.scrollY - headerH);
    const clampedY        = Math.min(journeyScrolled, JOURNEY_PX);

    // Atmosphere overlay fades as you leave Earth
    atmos.style.opacity = Math.max(0, 1 - (window.scrollY / headerH) * 2.5);

    // Rocket — show once journey begins, track scroll progress
    const journeyEl = document.getElementById('journey');
    const journeyH  = journeyEl ? journeyEl.offsetHeight : JOURNEY_PX;

    if (window.scrollY > headerH * 0.4) {
        rocket.classList.add('active');
        const progress = Math.min(1, journeyScrolled / journeyH);
        // travels from 45vh to 88vh — kept in the lower portion of the frame
        rocket.style.top = (45 + progress * 43) + 'vh';
    } else {
        rocket.classList.remove('active');
    }

    if (window.scrollY < headerH) {
        hudDist.textContent  = '0 km';
        hudScale.textContent = '—';
        hudTime.textContent  = '—';
        progBar.style.width  = '0%';
        return;
    }

    const dist  = yToDist(clampedY);
    const scale = scaleAtY(clampedY);

    hudDist.textContent  = fmtDist(dist);
    hudScale.textContent = fmtScale(scale);
    hudTime.textContent  = fmtTime(dist);

    const totalScrollable = document.body.scrollHeight - window.innerHeight;
    const pct = Math.min(100, (window.scrollY / totalScrollable) * 100);
    progBar.style.width = pct + '%';
}

/* ============================================================
   INIT
   ============================================================ */
function init() {
    initStarfield();
    buildZoneLabels();   // must come before buildMilestones so labels sit behind
    buildMilestones();
    initFadeIn();
    updateHUD();
    window.addEventListener('scroll', updateHUD, { passive: true });
    window.addEventListener('resize', updateHUD, { passive: true });
}

document.addEventListener('DOMContentLoaded', init);
