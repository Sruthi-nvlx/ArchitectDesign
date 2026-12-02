
<!doctype html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">

    <title>SJBIT Student Hub | Halden Studio</title>

    <meta name="description" content="A student-oriented campus hub connecting the Engineering and Medical Colleges through continuous circulation and expressive architectural design.">

    <script>
        if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            document.documentElement.classList.add("pd-js");
        }
    </script>

    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>

    <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;1,400&family=Manrope:wght@400;500;600&display=swap" rel="stylesheet">

    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">

    <link href="{{ asset('assets/css/style.css') }}" rel="stylesheet">
    <link href="{{ asset('assets/css/project.css') }}" rel="stylesheet">
</head>

<body>

    <!-- Paste your shared navigation here -->

    <main class="project-detail" id="project-detail-main">

        <!-- Hero -->
        <header class="project-detail-hero" data-pd-hero>

            <img
                class="project-detail-hero-img"
                data-pd-hero-img
                src="{{ asset('assets/img/sjbit/1.jpg') }}"
                alt="SJBIT Student Hub campus architecture"
                width="2400"
                height="1200"
                fetchpriority="high"
                decoding="async"
            >

            <div class="container project-detail-hero-content" data-pd-hero-content>

                <nav class="project-detail-breadcrumb" aria-label="Breadcrumb" data-pd-crumb>
                    <ol>
                        <li><a href="{{ route('index') }}#home">Home</a></li>
                        <li><a href="{{ route('project_list') }}">Projects</a></li>
                        <li aria-current="page">SJBIT Student Hub</li>
                    </ol>
                </nav>

                <h1 class="project-detail-title" data-pd-title>
                    SJBIT Student <em>Hub</em>
                </h1>

            </div>
        </header>


        <!-- Project Story -->
        <section class="project-detail-story" aria-labelledby="project-detail-story-title">

            <div class="container">

                <div class="row g-5">

                    <div class="col-lg-4">

                        <h2 class="project-detail-story-title" id="project-detail-story-title" data-pd-lines>
                            A campus connected through shared spaces.
                        </h2>

                    </div>

                    <div class="col-lg-7 offset-lg-1 project-detail-copy">

                        <p class="project-detail-lead" data-pd-lines>
                            The goal of the project was to rejuvenate the campus by creating a connection between the Engineering and Medical Colleges, which were at different levels, and delivering student-oriented services to support the thriving academic programme.
                        </p>

                        <p>
                            Spanning the access roadway with a continuous second-level circulation, the project expands the master planning goals by establishing a strategy to address future opportunities and constraints.
                        </p>

                        <p>
                            The materials were selected to create a new palette for future buildings on the campus. This approach allows all current and future buildings to connect while creating a new, expressive and open face for the campus.
                        </p>

                    </div>

                </div>

            </div>

        </section>


        <!-- Gallery -->
        <section class="project-detail-gallery" aria-label="SJBIT Student Hub project images" data-pd-gallery>

            <div class="container">

                <div class="project-detail-stage"
                    tabindex="0"
                    aria-roledescription="carousel"
                    aria-label="SJBIT Student Hub gallery. Use arrow keys to change image."
                    data-pd-mask>

                    <figure class="project-detail-slide is-active" data-pd-slide>
                        <img src="{{ asset('assets/img/sjbit/1.jpg') }}" alt="SJBIT Student Hub view 1" width="1800" height="1000" decoding="async">
                    </figure>

                    <figure class="project-detail-slide" data-pd-slide>
                        <img src="{{ asset('assets/img/sjbit/2.jpg') }}" alt="SJBIT Student Hub view 2" width="1800" height="1000" loading="lazy" decoding="async">
                    </figure>

                    


                    <button class="project-detail-arrow project-detail-arrow--prev" type="button" aria-label="Previous image" data-pd-prev>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                            <path d="M15 5l-7 7 7 7"/>
                        </svg>
                    </button>

                    <button class="project-detail-arrow project-detail-arrow--next" type="button" aria-label="Next image" data-pd-next>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                            <path d="M9 5l7 7-7 7"/>
                        </svg>
                    </button>

                </div>


                <!-- Thumbnails -->
                <div class="project-detail-thumbs" role="group" aria-label="Choose image">

                    <button type="button" class="is-active" aria-label="Show image 1" aria-current="true" data-pd-thumb>
                        <img src="{{ asset('assets/img/sjbit/1.jpg') }}" alt="" loading="lazy">
                    </button>

                    <button type="button" aria-label="Show image 2" data-pd-thumb>
                        <img src="{{ asset('assets/img/sjbit/2.jpg') }}" alt="" loading="lazy">
                    </button>

                    

                </div>

                <p class="project-detail-count" aria-live="polite">
                    <span data-pd-current>1</span> of 2
                </p>

            </div>

        </section>


         <!-- Film -->
        <section class="project-detail-film" aria-labelledby="project-detail-film-title">
            <div class="container">
                <div class="project-detail-film-head">
                    <h2 class="project-detail-film-title" id="project-detail-film-title" data-pd-lines>The campus in motion.</h2>
                    <p class="project-detail-film-note">A short walk through the plaza, the courtyards and the learning blocks.</p>
                </div>

                <div class="project-detail-film-stage" data-pd-video data-pd-mask>
                    <video preload="none" playsinline poster="{{ asset('assets/img/pes/video-poster.jpg') }}" aria-label="PES University Campus film">
                        <source src="{{ asset('assets/video/pes-campus.mp4') }}" type="video/mp4">
                        Your browser does not support the video tag.
                    </video>
                    <button class="project-detail-film-play" type="button" aria-label="Play film" data-pd-video-play>
                        <span class="project-detail-film-icon" aria-hidden="true">
                            <svg viewBox="0 0 24 24" fill="currentColor">
                                <path d="M8 5.5v13l11-6.5z" />
                            </svg>
                        </span>
                        <span class="project-detail-film-label">Play the film</span>
                    </button>
                </div>
            </div>
        </section>


        <!-- Previous / Next Projects -->
        <nav class="project-detail-pager" aria-label="More projects">

            <a class="project-detail-pager-link" href="{{ route('courtyard') }}" rel="prev" data-pd-pager>

                <span class="project-detail-pager-media" data-pd-parallax>
                    <img src="{{ asset('assets/img/courtyard/1.jpg') }}" alt="" loading="lazy" width="1200" height="800">
                </span>

                <span class="project-detail-pager-body">
                    <span class="project-detail-pager-dir">Previous project</span>
                    <span class="project-detail-pager-name">Courtyard House</span>
                    <span class="project-detail-pager-meta">2011</span>
                </span>

            </a>


            <a class="project-detail-pager-link project-detail-pager-link--next" href="{{ route('manjeshwar_beach_house') }}" rel="next" data-pd-pager>

                <span class="project-detail-pager-media" data-pd-parallax>
                    <img src="{{ asset('assets/img/majeshwar_beach_house/1.jpg') }}" alt="" loading="lazy" width="1200" height="800">
                </span>

                <span class="project-detail-pager-body">
                    <span class="project-detail-pager-dir">Next project</span>
                    <span class="project-detail-pager-name">Manjeshwar Beach House</span>
                    <span class="project-detail-pager-meta">2009</span>
                </span>

            </a>

        </nav>


        <!-- Consultation CTA -->
        <section class="project-detail-cta" aria-labelledby="project-detail-cta-title">

            <div class="container">

                <div class="project-detail-cta-inner">

                    <h2 id="project-detail-cta-title" data-pd-lines>
                        Have a space in mind? Let's make it real.
                    </h2>

                    <p>
                        Tell us about your site, your ideas and your timeline. We will talk through the best way to begin.
                    </p>

                    <div class="project-detail-cta-actions">

                        <a class="btn-studio btn-studio--solid" href="{{ route('index') }}#contact">
                            Book a consultation
                        </a>

                        <a class="btn-studio btn-studio--ghost" href="{{ route('project_list') }}">
                            View all projects
                        </a>

                    </div>

                </div>

            </div>

        </section>

    </main>


    <!-- Paste your shared footer here -->


    <!-- Motion libraries -->
    <script src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/ScrollTrigger.min.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/split-type@0.3.4/umd/index.min.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/lenis@1.1.18/dist/lenis.min.js"></script>

    <script src="{{ asset('assets/js/project.js') }}"></script>

</body>
</html>
