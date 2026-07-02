<script>
  import { gsap } from '$lib/gsap.js';
  import { onMount } from 'svelte';

  onMount(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.from('.ph-eyebrow', { opacity: 0, y: 16, duration: 0.7 })
      .from('.ph-headline', { opacity: 0, y: 50, duration: 1 }, '-=0.4')
      .from('.ph-sub', { opacity: 0, y: 24, duration: 0.8 }, '-=0.5');
  });
</script>

<section id="practice-hero">
  <div class="ph-bg"></div>
  <div class="ph-overlay"></div>

  <div class="ph-inner">
    <div class="ph-eyebrow">
      <div class="eyebrow-line"></div>
      <span>Practice Areas</span>
      <div class="eyebrow-line"></div>
    </div>
    <h1 class="ph-headline">
      Legal expertise<br />across every front.
    </h1>
    <p class="ph-sub">
      Six distinct practice areas. One unwavering standard of excellence. Whatever your legal matter, Victorem has the expertise to handle it with precision and care.
    </p>
  </div>
</section>

<style>
  section {
    position: relative;
    min-height: 70vh;
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;
    overflow: hidden;
    padding: 8rem 5vw;
  }

  .ph-bg {
    position: absolute;
    inset: -20%;
    background-image: url('/images/practice-hero.jpg');
    background-size: cover;
    background-position: center;
    background-color: #1a1a1a;
    will-change: transform;
  }

  .ph-overlay {
    position: absolute;
    inset: 0;
    background: rgba(10, 8, 6, 0.68);
  }

  .ph-inner {
    position: relative;
    z-index: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    max-width: 780px;
  }

  .ph-eyebrow {
    display: flex;
    align-items: center;
    gap: 1rem;
    margin-bottom: 2rem;
  }

  .ph-eyebrow span {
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

  .ph-headline {
    font-family: 'Newsreader', serif;
    font-size: clamp(2.8rem, 6vw, 5rem);
    font-weight: 500;
    line-height: 1.08;
    color: #F0EBE1;
    margin-bottom: 1.8rem;
    letter-spacing: -0.01em;
  }

  .ph-sub {
    font-family: 'Google Sans Flex', sans-serif;
    font-size: 1rem;
    line-height: 1.8;
    color: rgba(240,235,225,0.6);
    max-width: 50ch;
  }

  @media (max-width: 768px) {
    section {
      min-height: 60svh;
      padding: 7rem 6vw 5rem;
    }

    .ph-headline {
      font-size: clamp(2.2rem, 9vw, 3rem);
    }
  }
</style>