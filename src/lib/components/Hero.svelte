<script>
  import { gsap } from '$lib/gsap.js';
  import { onMount } from 'svelte';
  import { bookingOpen } from '$lib/stores/booking.js';

  onMount(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    tl.from('.hero-pill', { opacity: 0, y: 16, duration: 0.7 })
      .from('.hero-headline', { opacity: 0, y: 50, duration: 1 }, '-=0.3')
      .from('.hero-sub', { opacity: 0, y: 24, duration: 0.8 }, '-=0.5')
      .from('.hero-actions', { opacity: 0, y: 20, duration: 0.7 }, '-=0.5');
  });
</script>

<section id="hero">
  <div class="hero-grid-bg"></div>
  <div class="hero-inner">
    <div class="hero-pill">
      <span>Your Trusted Legal Counsel</span>
    </div>

    <h1 class="hero-headline">
      Justice built into<br />every case we take.
    </h1>

    <p class="hero-sub">
      Victorem Law provides rigorous, results-driven legal representation across<br />
      corporate, civil, and criminal matters. We defend your rights with precision.
    </p>

    <div class="hero-actions">
      <button onclick={() => bookingOpen.set(true)} class="btn-primary">Book a Consultation</button>    </div>

  </div>
</section>

<style>
  section {
    background: #F0EBE1;
    position: relative;
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;
    padding: 5rem 4vw 8rem;
  }

  .hero-grid-bg {
    position: absolute;
    inset: 0;
    z-index: 0;
    background-image:
      linear-gradient(to right, #c8bfb0 .2px, transparent .25px),
      linear-gradient(to bottom, #c8bfb0 .2px, transparent .25px);
    background-size: 32px 32px;
    -webkit-mask-image: radial-gradient(ellipse 60% 60% at 50% 50%, #000 30%, transparent 70%);
    mask-image: radial-gradient(ellipse 60% 60% at 50% 45%, #000 30%, transparent 70%);
    pointer-events: none;
  }

  .hero-inner {
    display: flex;
    position: relative;
    z-index: 1;
    flex-direction: column;
    align-items: center;
    max-width: 900px;
  }

  /* PILL */
  .hero-pill {
    display: inline-flex;
    align-items: center;
    background: rgba(201,168,76,0.15);
    border-radius: .5rem;
    padding: 0.45rem 1.1rem;
    margin-bottom: 2.2rem;
  }

  .hero-pill span {
    font-size: 0.68rem;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: #8B6914;
    font-weight: 500;
  }

  /* HEADLINE */
  .hero-headline {
    font-family: "Hedvig Letters Serif", serif;
    font-size: clamp(3rem, 7vw, 4.4rem);
    font-weight: 500;
    line-height: 1.05;
    color: #1A1A1A;
    margin-bottom: 1.8rem;
    letter-spacing: 0.01em;
  }

  /* SUB */
  .hero-sub {
    font-size: 0.97rem;
    line-height: 1.8;
    color: #6B6560;
    max-width: 54ch;
    margin-bottom: 2.8rem;
  }

  /* ACTIONS */
  .hero-actions {
    display: flex;
    align-items: center;
    gap: 1.8rem;
    flex-wrap: wrap;
    justify-content: center;
  }

  .btn-primary {
    background: #1A1A1A;
    color: #F0EBE1;
    padding: 1rem 2.4rem;
    font-size: 0.82rem;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    text-decoration: none;
    border-radius: 4px;
    transition: background 0.2s;
    display: inline-block;
  }

  .btn-primary:hover {
    background: #333;
  }

@media (max-width: 768px) {
  section {
    padding: 7rem 6vw 5rem;
    min-height: 100svh;
  }

  

  .hero-grid-bg {
    background-size: 24px 24px;
    -webkit-mask-image: radial-gradient(ellipse 80% 90% at 50% 50%, #000 20%, transparent 70%);
    mask-image: radial-gradient(ellipse 80% 70% at 50% 48%, #000 0%, transparent 70%);
  }

  .hero-inner {
    max-width: 100%;
    margin-bottom: 4rem;
  }

  .hero-pill {
    margin-bottom: 1.6rem;
    padding: .4rem .5rem;
  }

  .hero-pill span {
    font-size: 0.62rem;
    letter-spacing: 0.1em;
  }

  .hero-headline {
    font-size: clamp(2.2rem, 9vw, 3.2rem);
    margin-bottom: 1.4rem;
    letter-spacing: 0;
  }

  .hero-sub {
    font-size: 0.88rem;
    max-width: 38ch;
    margin-bottom: 2.2rem;
  }

  .hero-sub br {
    display: none;
  }

  .hero-actions {
    flex-direction: column;
    gap: 1rem;
    width: 100%;
  }

  .btn-primary {
    width: 100%;
    text-align: center;
    padding: 1rem 1.5rem;
  }
}

@media (max-width: 480px) {
  .hero-headline {
    font-size: clamp(2rem, 10vw, 2.6rem);
  }

  .hero-pill span {
    font-size: 0.58rem;
  }
}
</style>