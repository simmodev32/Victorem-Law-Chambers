<script>
  import { gsap, ScrollTrigger } from '$lib/gsap.js';
  import { onMount } from 'svelte';

const line1 = "A Modern Legal Chambers,".split(' ');
const line2 = "with Classical Standards.".split(' ');

  onMount(() => {
    const wordEls = document.querySelectorAll('.about-word');

    gsap.fromTo(wordEls,
      { opacity: 0.05 },
      {
        opacity: 1,
        stagger: 0.05,
        ease: 'none',
        scrollTrigger: {
          trigger: '.about-headline',
          start: 'top 100%',
          end: 'bottom 60%',
          scrub: 1,
        }
      }
    );

    gsap.from('.about-sub', {
      opacity: 0,
      y: 20,
      duration: 0.9,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.about-sub',
        start: 'top 85%',
      }
    });

    gsap.from('.about-pill', {
      opacity: 0,
      y: 16,
      duration: 0.7,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.about-pill',
        start: 'top 90%',
      }
    });

    // subtle parallax on bg image
    gsap.to('.about-bg', {
      yPercent: 15,
      ease: 'none',
      scrollTrigger: {
        trigger: '#about',
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
      }
    });
  });
</script>

<section id="about">
  <!-- BG IMAGE -->
  <div class="about-bg-wrap">
    <div class="about-bg"></div>
    <div class="about-overlay"></div>
  </div>

  <!-- CONTENT -->
  <div class="about-inner">
  <h2 class="about-headline">
    <span class="about-line">
      {#each line1 as word, i}
        <span class="about-word">{word}&nbsp;</span>
      {/each}
    </span>
    <span class="about-line">
      {#each line2 as word, i}
        <span class="about-word">{word}&nbsp;</span>
      {/each}
    </span>
  </h2>

    <p class="about-sub">
      Victorem Law Chambers combines classical legal tradition with modern strategic thinking — delivering comprehensive counsel across key practice areas to individuals, families and businesses nationwide.
    </p>

    <a href="#" class="about-pill">
      <span>Learn more about us</span>
      <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d="M5 12h14M12 5l7 7-7 7"/>
      </svg>
    </a>
  </div>
</section>

<style>
  section {
    position: relative;
    max-height: 100vh;
    padding: 10rem 4vw;
    overflow: hidden;
  }

  /* BG */
  .about-bg-wrap {
    position: absolute;
    inset: 0;
    z-index: 0;
  }

  .about-line {
  display: block;
}

  .about-bg {
    width: 100%;
    height: 120%;
    top: -10%;
    position: absolute;
    background-image: url('/images/about-bg.jpeg');
    background-size: cover;
    background-position: center;
    will-change: transform;
  }

.about-overlay {
  position: absolute;
  inset: 0;
  background: rgba(15, 13, 10, 0.65);
  backdrop-filter: blur(7px) saturate(0.8);
  -webkit-backdrop-filter: blur(7px) saturate(0.5);
}

  /* CONTENT */
  .about-inner {
    position: relative;
    z-index: 1;
    max-width: 820px;
    margin: 6rem auto;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    text-align: center;
  }

  /* HEADLINE */
  .about-headline {
    font-family: "Hedvig Letters Serif", serif;
    font-size: clamp(2rem, 4.5vw, 3.6rem);
    font-weight: 400;
    line-height: 1.2;
    color: #F0EBE1;
    margin-bottom: 2.2rem;
    letter-spacing: .01em;
  }

  .about-word {
    display: inline;
    opacity: 0.2;
  }

  /* SUB */
  .about-sub {
    font-family: 'Google Sans Flex', sans-serif;
    font-size: 1rem;
    line-height: 1.85;
    color: rgba(240, 235, 225, 0.6);
    max-width: 60ch;
    margin-bottom: 3rem;
  }

  /* PILL */
  .about-pill {
    display: inline-flex;
    align-items: center;
    gap: 0.6rem;
    background: rgba(201, 168, 76, 0.15);
    border: 1px solid rgba(201, 168, 76, 0.35);
    border-radius: 999px;
    padding: 0.55rem 1.2rem;
    text-decoration: none;
    transition: background 0.2s, border-color 0.2s;
  }

  .about-pill:hover {
    background: rgba(201, 168, 76, 0.28);
    border-color: rgba(201, 168, 76, 0.6);
  }

  .about-pill span {
    font-family: 'Google Sans Flex', sans-serif;
    font-size: 0.7rem;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: #E8CC85;
    font-weight: 500;
  }

  .about-pill svg {
    width: 0.85rem;
    height: 0.85rem;
    stroke: #E8CC85;
    fill: none;
    stroke-width: 2;
    stroke-linecap: round;
    stroke-linejoin: round;
  }

  @media (max-width: 768px) {
    section {
      padding: 7rem 6vw;
    }

    .about-headline {
      font-size: clamp(1.8rem, 6vw, 2.4rem);
    }
  }
</style>