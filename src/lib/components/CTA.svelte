<script>
  import { gsap, ScrollTrigger } from '$lib/gsap.js';
  import { onMount } from 'svelte';
  import { bookingOpen } from '$lib/stores/booking.js';

  onMount(() => {
    gsap.to('.cta-bg', {
      yPercent: 20,
      ease: 'none',
      scrollTrigger: {
        trigger: '#cta',
        start: 'top bottom',
        end: 'bottom top',
        scrub: true
      }
    });

    gsap.from('.cta-content', {
      opacity: 0,
      y: 40,
      duration: 1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.cta-content',
        start: 'top 80%'
      }
    });
  });
</script>

<section id="cta">
  <div class="cta-bg-wrap">
    <div class="cta-bg"></div>
    <div class="cta-overlay"></div>
  </div>

  <div class="cta-content">
    <div class="cta-eyebrow">
      <div class="eyebrow-line"></div>
      <span>Get Started</span>
      <div class="eyebrow-line"></div>
    </div>

    <h2 class="cta-headline">
      Your case deserves<br />expert representation.
    </h2>

    <p class="cta-sub">
      Schedule a confidential consultation with one of our attorneys today.<br />
      No obligation — just clarity.
    </p>

    <div class="cta-actions">
      <a href="tel:8682765329" class="btn-primary">
        Call Us Now
        <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.4 2 2 0 0 1 3.6 1.22h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.8a16 16 0 0 0 6.29 6.29l.95-.95a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
        </svg>
      </a>
      
      <button onclick={() => bookingOpen.set(true)} class="btn-outline">Book a Consultation</button>
    </div>

      <div class="cta-details">
        <span>
          <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
            <circle cx="12" cy="10" r="3"/>
          </svg>
          Woodbrook · Sangre Grande · Tunapuna
        </span>
        <span class="detail-divider">|</span>
        <span>
          <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <circle cx="12" cy="12" r="10"/>
            <path d="M12 6v6l4 2"/>
          </svg>
          Mon–Fri, 8AM–4PM
        </span>
        <span class="detail-divider">|</span>
        <span>
          <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
          </svg>
          Confidential & Obligation-Free
        </span>
      </div>

  </div>
</section>

<style>
  section {
    position: relative;
    min-height: 80vh;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    padding: 8rem 5vw;
  }

  /* BG */
  .cta-bg-wrap {
    position: absolute;
    inset: 0;
    z-index: 0;
  }

  .cta-bg {
    position: absolute;
    inset: -20%;
    background-image: url('/images/cta-bg.jpg');
    background-size: cover;
    background-position: center;
    background-color: #1a1a1a;
    will-change: transform;
  }

  .cta-overlay {
    position: absolute;
    inset: 0;
    background: rgba(10, 8, 6, 0.72);
  }

  /* CONTENT */
  .cta-content {
    position: relative;
    z-index: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    max-width: 780px;
  }

  /* EYEBROW */
  .cta-eyebrow {
    display: flex;
    align-items: center;
    gap: 1rem;
    margin-bottom: 2rem;
  }

  .cta-eyebrow span {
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
  .cta-headline {
    font-family: 'Newsreader', serif;
    font-size: clamp(2.4rem, 5vw, 4.5rem);
    font-weight: 500;
    line-height: 1.1;
    color: #F0EBE1;
    margin-bottom: 1.6rem;
    letter-spacing: -0.01em;
  }

  /* SUB */
  .cta-sub {
    font-family: 'Google Sans Flex', sans-serif;
    font-size: 0.95rem;
    line-height: 1.8;
    color: rgba(240,235,225,0.55);
    margin-bottom: 3rem;
  }

  /* ACTIONS */
  .cta-actions {
    display: flex;
    gap: 1rem;
    flex-wrap: wrap;
    justify-content: center;
    margin-bottom: 3.5rem;
  }

  .btn-primary {
    display: inline-flex;
    align-items: center;
    gap: 0.6rem;
    background: #C9A84C;
    color: #1A1A1A;
    padding: 1rem 2.2rem;
    font-family: 'Google Sans Flex', sans-serif;
    font-size: 0.82rem;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    text-decoration: none;
    border-radius: 4px;
    transition: background 0.2s;
  }

  .btn-primary:hover {
    background: #E8CC85;
  }

  .btn-primary svg {
    width: 0.9rem;
    height: 0.9rem;
    stroke: #1A1A1A;
    fill: none;
    stroke-width: 2;
    stroke-linecap: round;
    stroke-linejoin: round;
  }

  .btn-outline {
    display: inline-flex;
    align-items: center;
    gap: 0.6rem;
    background: transparent;
    color: #F0EBE1;
    border: 1px solid rgba(240,235,225,0.3);
    padding: 1rem 2.2rem;
    font-family: 'Google Sans Flex', sans-serif;
    font-size: 0.82rem;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    text-decoration: none;
    border-radius: 4px;
    transition: background 0.2s, border-color 0.2s;
  }

  .btn-outline:hover {
    background: rgba(240,235,225,0.08);
    border-color: rgba(240,235,225,0.6);
  }

  .btn-outline svg {
    width: 0.9rem;
    height: 0.9rem;
    stroke: #F0EBE1;
    fill: none;
    stroke-width: 2;
    stroke-linecap: round;
    stroke-linejoin: round;
  }

  /* DETAILS */
  .cta-details {
    display: flex;
    align-items: center;
    gap: 1.2rem;
    flex-wrap: wrap;
    justify-content: center;
  }

  .cta-details span {
    display: flex;
    align-items: center;
    gap: 0.4rem;
    font-family: 'Google Sans Flex', sans-serif;
    font-size: 0.72rem;
    letter-spacing: 0.04em;
    color: rgba(240,235,225,0.35);
  }

  .cta-details svg {
    width: 0.8rem;
    height: 0.8rem;
    stroke: rgba(240,235,225,0.35);
    fill: none;
    stroke-width: 2;
    stroke-linecap: round;
    stroke-linejoin: round;
  }

  .detail-divider {
    color: rgba(240,235,225,0.15) !important;
  }

  /* RESPONSIVE */
  @media (max-width: 768px) {
    section {
      min-height: unset;
      padding: 7rem 6vw;
    }

    .cta-sub br {
      display: none;
    }

    .cta-details {
      flex-direction: column;
      gap: 0.8rem;
    }

    .detail-divider {
      display: none;
    }
  }
</style>