
/* All Projects page: filters, load more, GSAP reveals.
   Reuses the global gsap, ScrollTrigger and window.lenis. */

(function () {
    "use strict";

    var grid = document.querySelector("[data-pp-grid]");
    if (!grid) return;

    var hasGsap = !!(window.gsap && window.ScrollTrigger);
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var animate = hasGsap && !reduce;

    if (hasGsap) gsap.registerPlugin(ScrollTrigger);

    /* ---------- Project Data ---------- */

    var PROJECTS = [
        {
            name: "PES University Campus",
            year: "2018",
            cat: "Institutions",
            img: "/assets/img/pes/3.jpg",
            url: "/pes_uni_campus"
        },
        {
            name: "Courtyard House",
            year: "2011",
            cat: "Residence",
            img: "/assets/img/courtyard/1.jpg",
            url: "/courtyard"
        },
        {
            name: "Manjeshwar Beach House",
            year: "2009",
            cat: "Residence",
            img: "/assets/img/majeshwar_beach_house/1.jpg",
            url: "/manjeshwar_beach_house"
        },
        {
            name: "SJBIT Student Hub",
            year: "2016",
            cat: "Institutions",
            img: "/assets/img/sjbit/1.jpg",
            url: "/sjbit_student"
        },
        {
            name: "Dirt Track Cafe",
            year: "2017",
            cat: "Interiors",
            img: "/assets/img/cafe/1.jpg",
            url: "/cafe"
        },
        {
            name: "BGSSAP",
            year: "2018",
            cat: "Institutions",
            img: "/assets/img/bgssp/1.jpg",
            url: "/bgssp"
        },
        {
            name: "SJBIT Institute",
            year: "2017",
            cat: "Institutions",
            img: "/assets/img/sjbit/1.jpg",
            url: "sjbit_institute"
        },
        {
            name: "Convention Centre",
            year: "2018",
            cat: "Public Buildings",
            img: "/assets/img/convention_center/1.jpg",
            url: "convention_center"
        },
        {
            name: "Rajshekar Residence",
            year: "2016",
            cat: "Residence",
            img: "/assets/img/rajesh/1.jpg",
            url: "rajshekar_residence"
        },
        {
            name: "Show Flat",
            year: "2017",
            cat: "Interiors",
            img: "/assets/img/show_flat/1.jpg",
            url: "/project/show-flat"
        },
        {
            name: "Richmond Circle Apartment",
            year: "2016",
            cat: "Residence",
            img: "/assets/img/richmond/1.jpg",
            url: "/project/richmond"
        },
        {
            name: "Villa Valencia",
            year: "2017",
            cat: "Residence",
            img: "/assets/img/velencia/1.jpg",
            url: "/project/villa-valencia"
        },
        {
            name: "Farm House",
            year: "2006",
            cat: "Residence",
            img: "/assets/img/farm/1.jpg",
            url: "/project/farm-house"
        },
        {
            name: "Veena House",
            year: "2012",
            cat: "Residence",
            img: "/assets/img/veena/1.jpg",
            url: "/project/veena-house"
        },
        {
            name: "Gen Works",
            year: "2014",
            cat: "Interiors",
            img: "/assets/img/gen/1.jpg",
            url: "/project/gen-works"
        },
        {
            name: "PES Library/Auditorium",
            year: "2014",
            cat: "Institutions",
            img: "/assets/img/pes_library/1.jpg",
            url: "/project/pes-library-auditorium"
        },
        {
            name: "Peace School",
            year: "2012",
            cat: "Institutions",
            img: "/assets/img/peace_school/1.jpg",
            url: "/project/peace-school"
        },
        {
            name: "JLR Car Showroom",
            year: "2014",
            cat: "Interiors",
            img: "/assets/img/jlr/1.jpg",
            url: "/project/jlr-car-showroom"
        },
        {
            name: "Laterite House",
            year: "2013",
            cat: "Residence",
            img: "/assets/img/laterite/1.jpg",
            url: "/project/laterite-house"
        },
        {
            name: "Oncology Hospital",
            year: "2008",
            cat: "Health Care",
            img: "/assets/img/oncology/1.jpg",
            url: "/project/oncology-hospital"
        },
        {
            name: "United Hospital & Research Centre",
            year: "2013",
            cat: "Health Care",
            img: "/assets/img/united/1.jpg",
            url: "/project/united-hospital-research-centre"
        },
        {
            name: "Ashraf Residence",
            year: "2014",
            cat: "Residence",
            img: "/assets/img/ashraf/1.jpg",
            url: "/project/ashraf-residence"
        },
        {
            name: "BGS Institutes",
            year: "2017",
            cat: "Institutions",
            img: "/assets/img/bgs/1.jpg",
            url: "/project/bgs-institutes"
        },
        {
            name: "Town Ship",
            year: "2007",
            cat: "Public Buildings",
            img: "/assets/img/township/1.jpg",
            url: "/project/town-ship"
        },
        {
            name: "Boat House",
            year: "2014",
            cat: "Residence",
            img: "/assets/img/boathouse/1.jpg",
            url: "/project/boat-house"
        },
        {
            name: "Worship",
            year: "2009",
            cat: "Public Buildings",
            img: "/assets/img/worship/1.jpg",
            url: "/project/worship"
        },
        {
            name: "Gated Community",
            year: "2010",
            cat: "Residence",
            img: "/assets/img/gated_community/1.jpg",
            url: "/project/gated-community"
        },
        {
            name: "PES Hospital",
            year: "2013",
            cat: "Health Care",
            img: "/assets/img/pes_hsptl/1.jpg",
            url: "/project/pes-hospital"
        },
        {
            name: "Competition Entries",
            year: "Not specified",
            cat: "Public Buildings",
            img: "/assets/img/competition/1.jpg",
            url: "/project/competition-entries"
        },
        {
            name: "Golden Grand",
            year: "2010",
            cat: "Public Buildings",
            img: "/assets/img/golden_grand/1.jpg",
            url: "/project/golden-grand"
        },
        {
            name: "Leaf House",
            year: "2011",
            cat: "Residence",
            img: "/assets/img/leaf/1.jpg",
            url: "/project/leaf-house"
        },
        {
            name: "Adarsh Villa",
            year: "2012",
            cat: "Residence",
            img: "/assets/img/adharsh/1.jpg",
            url: "/project/adarsh-villa"
        },
        {
            name: "Trivandrum House",
            year: "2008",
            cat: "Residence",
            img: "/assets/img/trivandrum_house/1.jpg",
            url: "/project/trivandrum-house"
        },
        {
            name: "LGCL Villa",
            year: "2009",
            cat: "Residence",
            img: "/assets/img/lgcl/1.jpg",
            url: "/project/lgcl-villa"
        },
        {
            name: "Eagleton Residence",
            year: "2014",
            cat: "Residence",
            img: "/assets/img/eagleton/1.jpg",
            url: "/project/eagleton-residence"
        },
        {
            name: "Ravikumar",
            year: "2013",
            cat: "Residence",
            img: "/assets/img/ravikumar/1.jpg",
            url: "/project/ravikumar"
        },
        {
            name: "Melwin Residence",
            year: "2014",
            cat: "Residence",
            img: "/assets/img/melwin/1.jpg",
            url: "/project/melwin-residence"
        },
        {
            name: "The Boomerang",
            year: "2014",
            cat: "Interiors",
            img: "/assets/img/boomerang/1.jpg",
            url: "/project/the-boomerang"
        }
    ];

    var PAGE = 6;

    /* ---------- Layout ---------- */

    var LAYOUT = [
        { col: "col-lg-4", ratio: "landscape" },
        { col: "col-lg-4", ratio: "landscape" },
        { col: "col-lg-4", ratio: "landscape" }
    ];

    var ARROW =
        '<svg viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9h12M10 4l5 5-5 5"/></svg>';

    var filtersEl = document.querySelector("[data-pp-filters]");
    var statusEl = document.querySelector("[data-pp-status]");
    var moreWrap = document.querySelector("[data-pp-more]");
    var moreCount = document.querySelector("[data-pp-more-count]");
    var moreBtn = document.querySelector("[data-pp-more-btn]");

    if (!filtersEl || !statusEl || !moreWrap || !moreCount || !moreBtn) return;

    var state = {
        filter: "All",
        shown: PAGE
    };

    var ctx = null;

    /* ---------- Helpers ---------- */

    function esc(s) {
        return String(s).replace(/[&<>"']/g, function (c) {
            return {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#39;"
            }[c];
        });
    }

    function matches(p) {
        return state.filter === "All" || p.cat === state.filter;
    }

    /* ---------- Project Card ---------- */

    function cardHTML(p, i) {
        var l = LAYOUT[i % LAYOUT.length];

        var n = esc(p.name);
        var y = esc(p.year);
        var c = esc(p.cat);
        var img = esc(p.img);
        var url = esc(p.url);

        return (
            '<article class="projects-page-item col-12 col-md-6 ' +
            l.col +
            '" data-pp-item>' +

            '<a class="projects-page-card" href="' +
            url +
            '" aria-label="View project: ' +
            n +
            '">' +

            '<div class="projects-page-media projects-page-media--' +
            l.ratio +
            '" data-pp-media>' +

            '<div class="projects-page-parallax" data-pp-parallax>' +
            '<div class="projects-page-zoom">' +

            '<img class="projects-page-image" src="' +
            img +
            '" alt="' +
            n +
            ', ' +
            c +
            ' project" loading="lazy" decoding="async" sizes="(min-width: 992px) 55vw, (min-width: 768px) 50vw, 100vw">' +

            '</div></div>' +

            '<div class="projects-page-overlay" aria-hidden="true">' +
            '<span class="projects-page-badge">' +
            ARROW +
            '</span></div></div>' +

            '<div class="projects-page-info" data-pp-info>' +
            '<div>' +

            '<h3 class="projects-page-name"><span>' +
            n +
            '</span></h3>' +

            '<p class="projects-page-meta">' +
            '<span>' + y + '</span>' +
            '<span>' + c + '</span>' +
            '</p></div>' +

            '<span class="projects-page-link" aria-hidden="true">' +
            '<span>View Project</span>' +
            '<span class="projects-page-arrow">' +
            ARROW +
            ARROW +
            '</span></span>' +

            '</div></a></article>'
        );
    }

    /* ---------- GSAP Card Animation ---------- */

    function revealCards(cards) {
        if (!animate) return;

        cards.forEach(function (card) {
            var st = {
                trigger: card,
                start: "top 88%",
                once: true
            };

            gsap.from(card.querySelector("[data-pp-media]"), {
                clipPath: "inset(100% 0 0 0)",
                duration: 1.2,
                ease: "expo.out",
                scrollTrigger: st
            });

            gsap.from(card.querySelector("[data-pp-info]"), {
                opacity: 0,
                y: 24,
                duration: 0.9,
                delay: 0.15,
                ease: "power3.out",
                scrollTrigger: st
            });

            gsap.fromTo(
                card.querySelector("[data-pp-parallax]"),
                { yPercent: -5 },
                {
                    yPercent: 5,
                    ease: "none",
                    scrollTrigger: {
                        trigger: card,
                        start: "top bottom",
                        end: "bottom top",
                        scrub: true
                    }
                }
            );
        });
    }

    /* ---------- Render Projects ---------- */

    function render(append, prevCount) {
        var list = PROJECTS.filter(matches);
        var visible = list.slice(0, state.shown);
        var start = append ? prevCount : 0;

        if (!append) {
            if (ctx) ctx.revert();

            ctx = hasGsap ? gsap.context(function () {}) : null;

            grid.innerHTML = "";
        }

        grid.insertAdjacentHTML(
            "beforeend",
            visible
                .slice(start)
                .map(function (p, k) {
                    return cardHTML(p, start + k);
                })
                .join("")
        );

        var fresh = Array.prototype.slice.call(
            grid.querySelectorAll("[data-pp-item]"),
            start
        );

        if (ctx) {
            ctx.add(function () {
                revealCards(fresh);
            });
        }

        if (hasGsap) ScrollTrigger.refresh();

        statusEl.textContent =
            "Showing " + visible.length + " of " + list.length + " projects";

        var left = list.length - visible.length;

        moreWrap.hidden = left <= 0;
        moreCount.textContent = left > 0 ? left + " more to explore" : "";

        return fresh;
    }

    /* ---------- Filters ---------- */

    var buttons = Array.prototype.slice.call(
        filtersEl.querySelectorAll("[data-filter]")
    );

    buttons.forEach(function (b) {
        var f = b.getAttribute("data-filter");

        var count =
            f === "All"
                ? PROJECTS.length
                : PROJECTS.filter(function (p) {
                    return p.cat === f;
                }).length;

        var countEl = b.querySelector("[data-count]");

        if (countEl) {
            countEl.textContent = count;
        }

        b.addEventListener("click", function () {
            if (state.filter === f) return;

            state.filter = f;
            state.shown = PAGE;

            buttons.forEach(function (x) {
                x.setAttribute("aria-pressed", String(x === b));
            });

            render(false);
        });
    });

    /* ---------- Load More ---------- */

    moreBtn.addEventListener("click", function () {
        var prev = Math.min(
            state.shown,
            PROJECTS.filter(matches).length
        );

        state.shown += PAGE;

        var fresh = render(true, prev);

        var first = fresh[0] && fresh[0].querySelector("a");

        if (first) {
            first.focus({ preventScroll: true });
        }
    });

    render(false);

    /* ---------- Hero + CTA Reveals ---------- */

    if (animate) {
        var hero = document.querySelector("[data-pp-hero]");

        if (hero) {
            var tl = gsap.timeline({
                defaults: {
                    ease: "expo.out"
                }
            });

            tl.from(
                hero.querySelector(".projects-page-hero__media"),
                {
                    scale: 1.08,
                    duration: 2
                },
                0
            )
                .from(
                    hero.querySelectorAll("[data-pp-line]"),
                    {
                        yPercent: 110,
                        duration: 1.3
                    },
                    0.2
                )
                .from(
                    hero.querySelectorAll("[data-pp-fade]"),
                    {
                        opacity: 0,
                        y: 18,
                        duration: 1,
                        stagger: 0.1
                    },
                    0.35
                );

            gsap.to("[data-pp-hero-parallax]", {
                yPercent: 12,
                ease: "none",
                scrollTrigger: {
                    trigger: hero,
                    start: "top top",
                    end: "bottom top",
                    scrub: true
                }
            });
        }

        gsap.utils.toArray("[data-pp-reveal]").forEach(function (el) {
            gsap.from(el, {
                opacity: 0,
                y: 30,
                duration: 1,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: el,
                    start: "top 85%",
                    once: true
                }
            });
        });
    }

    /* ---------- Scroll Cue ---------- */

    var cue = document.querySelector("[data-pp-cue]");

    if (cue) {
        cue.addEventListener("click", function (e) {
            var target = document.querySelector(cue.getAttribute("href"));

            if (window.lenis && target) {
                e.preventDefault();

                window.lenis.scrollTo(target, {
                    offset: -40
                });
            }
        });
    }

    if (hasGsap) {
        window.addEventListener("load", function () {
            ScrollTrigger.refresh();
        });
    }

})();
