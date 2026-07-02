<script>
  import { gsap } from '$lib/gsap.js';
  import { onMount } from 'svelte';

  onMount(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    tl.from('.about-hero-eyebrow', { opacity: 0, y: 16, duration: 0.7 })
      .from('.about-hero-headline', { opacity: 0, y: 50, duration: 1 }, '-=0.4')
      .from('.about-hero-sub', { opacity: 0, y: 24, duration: 0.8 }, '-=0.5')
      .from('.about-hero-scroll', { opacity: 0, y: 12, duration: 0.6 }, '-=0.3');
  });
</script>

<section id="about-hero">
  <div class="about-hero-bg"></div>
  <div class="about-hero-overlay"></div>

  <div class="about-hero-inner">
    <div class="about-hero-eyebrow">
      <div class="eyebrow-line"></div>
      <span>About Us</span>
      <div class="eyebrow-line"></div>
    </div>

    <h1 class="about-hero-headline">
      More than counsel.<br />A commitment.
    </h1>

    <p class="about-hero-sub">
      For over two decades, Victorem Law Chambers has stood as a pillar of legal excellence in Trinidad and Tobago — built on integrity, driven by results.
    </p>

    <div class="about-hero-scroll">
      <div class="scroll-line"></div>
      <span>Scroll to explore</span>
    </div>
  </div>
</section>

<style>
  section {
    position: relative;
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;
    overflow: hidden;
    padding: 8rem 5vw;
  }

  .about-hero-bg {
    position: absolute;
    inset: -20%;
    background-image: url('/images/about-hero.jpg');
    background-size: cover;
    background-position: center;
    background-color: #1a1a1a;
    will-change: transform;
  }

  .about-hero-overlay {
    position: absolute;
    inset: 0;
    background: rgba(10, 8, 6, 0.65);
  }

  .about-hero-inner {
    position: relative;
    z-index: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    max-width: 820px;
  }

  /* EYEBROW */
  .about-hero-eyebrow {
    display: flex;
    align-items: center;
    gap: 1rem;
    margin-bottom: 2rem;
  }

  .about-hero-eyebrow span {
    font-family: 'Google Sans Flex', sans-serif;
    font-size: 0.68rem;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: #C9A84C;
    font-weight: 500;
    white-space: nowrap;
  }

  .eyebrow-line {
    width: 3rem;
    height: 1px;
    background: #C9A84C;
    opacity: 0.6;
  }

  /* HEADLINE */
  .about-hero-headline {
    font-family: 'Newsreader', serif;
    font-size: clamp(2.8rem, 6vw, 5.5rem);
    font-weight: 500;
    line-height: 1.08;
    color: #F0EBE1;
    margin-bottom: 1.8rem;
    letter-spacing: -0.01em;
  }

  /* SUB */
  .about-hero-sub {
    font-family: 'Google Sans Flex', sans-serif;
    font-size: 1rem;
    line-height: 1.8;
    color: rgba(240,235,225,0.6);
    max-width: 50ch;
    margin-bottom: 4rem;
  }

  /* SCROLL INDICATOR */
  .about-hero-scroll {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.8rem;
  }

  .scroll-line {
    width: 1px;
    height: 3rem;
    background: linear-gradient(to bottom, rgba(201,168,76,0.8), transparent);
    animation: scrollPulse 2s ease-in-out infinite;
  }

  @keyframes scrollPulse {
    0%, 100% { opacity: 0.4; transform: scaleY(1); }
    50% { opacity: 1; transform: scaleY(1.1); }
  }

  .about-hero-scroll span {
    font-family: 'Google Sans Flex', sans-serif;
    font-size: 0.65rem;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    color: rgba(240,235,225,0.3);
  }

  @media (max-width: 768px) {
    section {
      min-height: 100svh;
      padding: 7rem 6vw 5rem;
    }

    .about-hero-headline {
      font-size: clamp(2.2rem, 9vw, 3.2rem);
    }

    .about-hero-sub {
      font-size: 0.9rem;
    }
  }
</style>