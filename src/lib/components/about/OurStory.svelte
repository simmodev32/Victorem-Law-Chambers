<script>
  import { gsap, ScrollTrigger } from '$lib/gsap.js';
  import { onMount } from 'svelte';

  onMount(() => {
    gsap.from('.story-left', {
      opacity: 0,
      x: -40,
      duration: 1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.story-grid',
        start: 'top 80%'
      }
    });

    gsap.from('.story-right', {
      opacity: 0,
      x: 40,
      duration: 1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.story-grid',
        start: 'top 80%'
      }
    });

    gsap.from('.timeline-item', {
      opacity: 0,
      y: 30,
      duration: 0.7,
      ease: 'power3.out',
      stagger: 0.15,
      scrollTrigger: {
        trigger: '.timeline',
        start: 'top 80%'
      }
    });
  });
</script>

<section id="our-story">
  <div class="section-inner">

    <div class="story-grid">
      <div class="story-left">
        <div class="section-eyebrow">
          <div class="eyebrow-line"></div>
          <span>Our Story</span>
        </div>
        <h2 class="section-title">
          Founded on principle.<br />Built on trust.
        </h2>
        <div class="story-image">
          <div class="story-image-inner"></div>
          <div class="story-image-accent"></div>
        </div>
      </div>

      <div class="story-right">
        <p class="story-lead">
          Victorem Law Chambers was founded in 1998 by Richard Victorem with a singular conviction — that every client, regardless of the complexity of their matter, deserves counsel that is rigorous, honest, and relentlessly committed to their cause.
        </p>
        <p class="story-body">
          What began as a boutique practice focused on civil and corporate matters has grown into one of Trinidad and Tobago's most respected legal institutions, with a team of attorneys whose expertise spans six distinct practice areas.
        </p>
        <p class="story-body">
          Through every expansion, Victorem has held firm to the founding principles that define us — classical legal rigour, modern strategic thinking, and an unwavering duty of care to every client who walks through our doors.
        </p>

        <div class="timeline">
          <div class="timeline-item">
            <span class="timeline-year">1998</span>
            <div class="timeline-dot"></div>
            <p class="timeline-text">Founded by Richard Victorem in Port of Spain, focusing on civil and corporate law.</p>
          </div>
          <div class="timeline-item">
            <span class="timeline-year">2004</span>
            <div class="timeline-dot"></div>
            <p class="timeline-text">Expanded into criminal defence and real estate, bringing on Alicia St. Bernard as Partner.</p>
          </div>
          <div class="timeline-item">
            <span class="timeline-year">2012</span>
            <div class="timeline-dot"></div>
            <p class="timeline-text">Relocated to our current Richmond Street chambers, doubling our capacity and practice areas.</p>
          </div>
          <div class="timeline-item">
            <span class="timeline-year">2024</span>
            <div class="timeline-dot"></div>
            <p class="timeline-text">Celebrating 26 years of unbroken service to individuals, families and businesses across T&T.</p>
          </div>
        </div>
      </div>
    </div>

  </div>
</section>

<style>
  section {
    background: #F0EBE1;
    padding: 8rem 0;
  }

  .section-inner {
    padding: 0 5vw;
  }

  /* GRID */
.story-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 6vw;
  align-items: stretch;
}
  /* LEFT */
.story-left {
  position: sticky;
  top: 100px;
  display: flex;
  flex-direction: column;
}

  .section-eyebrow {
    display: flex;
    align-items: center;
    gap: 0.8rem;
    margin-bottom: 1rem;
  }

  .eyebrow-line {
    width: 2rem;
    height: 1px;
    background: #C9A84C;
  }

  .section-eyebrow span {
    font-family: 'Google Sans Flex', sans-serif;
    font-size: 0.68rem;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    color: #C9A84C;
    font-weight: 500;
  }

  .section-title {
    font-family: 'Newsreader', serif;
    font-size: clamp(2rem, 3.5vw, 3rem);
    font-weight: 500;
    line-height: 1.1;
    color: #1A1A1A;
    margin-bottom: 2.5rem;
  }

.story-image {
  position: relative;
  flex: 1;
  display: flex;
  flex-direction: column;
}

.story-image-inner {
  width: 100%;
  height: 100%;
  min-height: 400px;
  background-image: url('/images/about-story.webp');
  background-size: cover;
  background-position: center;
  background-color: #2a2a2a;
}

  .story-image-accent {
    position: absolute;
    bottom: -1.2rem;
    right: -1.2rem;
    width: 60%;
    height: 60%;
    border: 1px solid rgba(201,168,76,0.3);
    z-index: -1;
  }

  /* RIGHT */
.story-right {
  padding-top: 0;
  display: flex;
  flex-direction: column;
  gap: 1.4rem;
}

  .story-lead {
    font-family: 'Newsreader', serif;
    font-size: 1.2rem;
    line-height: 1.7;
    color: #1A1A1A;
    font-style: italic;
  }

  .story-body {
    font-family: 'Google Sans Flex', sans-serif;
    font-size: 0.9rem;
    line-height: 1.85;
    color: #6B6560;
  }

  /* TIMELINE */
  .timeline {
    display: flex;
    flex-direction: column;
    gap: 0;
    margin-top: 1.5rem;
    border-top: 1px solid rgba(0,0,0,0.08);
    padding-top: 2rem;
  }

  .timeline-item {
    display: grid;
    grid-template-columns: 3.5rem 1rem 1fr;
    gap: 1rem;
    align-items: start;
    padding-bottom: 1.8rem;
    position: relative;
  }

  .timeline-item:not(:last-child)::after {
    content: '';
    position: absolute;
    left: calc(3.5rem + 0.5rem - 0.5px);
    top: 0.5rem;
    bottom: 0;
    width: 1px;
    background: rgba(0,0,0,0.08);
  }

  .timeline-year {
    font-family: 'Newsreader', serif;
    font-size: 0.9rem;
    font-weight: 500;
    color: #C9A84C;
    padding-top: 0.1rem;
    text-align: right;
  }

  .timeline-dot {
    width: 0.5rem;
    height: 0.5rem;
    border-radius: 50%;
    background: #C9A84C;
    margin-top: 0.35rem;
    justify-self: center;
    flex-shrink: 0;
  }

  .timeline-text {
    font-family: 'Google Sans Flex', sans-serif;
    font-size: 0.83rem;
    line-height: 1.7;
    color: #6B6560;
  }

@media (max-width: 1024px) {
  .story-grid {
    grid-template-columns: 1fr;
    gap: 3rem;
  }

  .story-left {
    position: static;
    display: flex;
    flex-direction: column;
  }

  .story-image {
    flex: unset;
  }

  .story-image-inner {
    width: 100%;
    height: 60vw;
    min-height: unset;
    aspect-ratio: unset;
  }

  .story-image-accent {
    display: none;
  }

  .story-right {
    padding-top: 0;
  }
}

@media (max-width: 768px) {
  section {
    padding: 5rem 0;
  }

  .section-inner {
    padding: 0 5vw;
  }

  .story-image-inner {
    height: 70vw;
  }

  .story-lead {
    font-size: 1.05rem;
  }

  .timeline-item {
    grid-template-columns: 2.8rem 1rem 1fr;
    gap: 0.8rem;
  }
}
</style>