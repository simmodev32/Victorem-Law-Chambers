<script>
  import { gsap, ScrollTrigger } from '$lib/gsap.js';
  import { onMount } from 'svelte';

  const steps = [
    {
      num: '01',
      heading: 'Initial Consultation',
      description: 'We begin with a confidential consultation to understand your situation and determine the most viable path forward.'
    },
    {
      num: '02',
      heading: 'Case Assessment',
      description: 'Our team conducts a thorough review of the facts, evidence and applicable law — identifying strengths, risks and opportunities.'
    },
    {
      num: '03',
      heading: 'Strategy & Execution',
      description: 'We build a tailored legal strategy and execute with discipline — whether through negotiation, mediation or litigation.'
    },
    {
      num: '04',
      heading: 'Resolution & Beyond',
      description: 'We secure the best possible outcome and provide ongoing counsel to protect your legal position long after the case closes.'
    }
  ];

  onMount(() => {
    gsap.from('.approach-header', {
      opacity: 0,
      y: 30,
      duration: 0.9,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.approach-header',
        start: 'top 80%'
      }
    });

    gsap.from('.approach-card', {
      opacity: 0,
      y: 40,
      duration: 0.8,
      ease: 'power3.out',
      stagger: 0.12,
      scrollTrigger: {
        trigger: '.approach-cards',
        start: 'top 80%'
      }
    });
  });
</script>

<section id="how-we-work">

  <div class="approach-header">
    <div class="header-left">
      <div class="section-eyebrow">
        <div class="eyebrow-line"></div>
        <span>Our Approach</span>
      </div>
      <h2 class="section-title">A clear path from<br />consultation to resolution.</h2>
    </div>
    <div class="header-right">
      <p>Every matter we take on follows a deliberate, proven process — built to keep you informed, protected and positioned for the best possible outcome at every stage.</p>
     
    </div>
  </div>

  <div class="approach-cards">
    {#each steps as step}
      <div class="approach-card">
        <div class="card-top">
          <span class="card-num">{step.num}</span>
        </div>
        <div class="card-bottom">
          <h3 class="card-heading">{step.heading}</h3>
          <p class="card-desc">{step.description}</p>
        </div>
      </div>
    {/each}
  </div>

</section>

<style>
  section {
    background: #F0EBE1;
    padding: 9rem 5vw;
  }

  /* HEADER */
  .approach-header {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 3rem;
    align-items: end;
    margin-bottom: 4rem;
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
    font-size: 0.68rem;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    color: #C9A84C;
    font-weight: 500;
    font-family: 'Google Sans Flex', sans-serif;
  }

  .section-title {
    font-family: "Hedvig Letters Serif", serif;
    font-size: clamp(2rem, 3.5vw, 2.6rem);
    font-weight: 500;
    line-height: 1.1;
    color: #1A1A1A;
  }

  .header-right {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 1.8rem;
    padding-bottom: 0.2rem;
  }

  .header-right p {
    font-family: 'Google Sans Flex', sans-serif;
    font-size: 0.92rem;
    line-height: 1.8;
    color: #6B6560;
  }

  /* CARDS */
  .approach-cards {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 1px;
    background: rgba(0,0,0,0.08);
    border: 1px solid rgba(0,0,0,0.08);
  }

  .approach-card {
    background: #F0EBE1;
    padding: 2.5rem 2rem;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    min-height: 320px;
    transition: background 0.25s;
    cursor: default;
  }

  .approach-card:hover {
    background: #E8E1D5;
  }

  .card-top {
    display: flex;
    justify-content: flex-start;
  }

  .card-num {
    font-family: 'Newsreader', serif;
    font-size: 1rem;
    font-weight: 400;
    color: #C9A84C;
    letter-spacing: 0.06em;
  }

  .card-bottom {
    display: flex;
    flex-direction: column;
    gap: 0.8rem;
  }

  .card-heading {
    font-family: 'Newsreader', serif;
    font-size: 1.35rem;
    font-weight: 500;
    color: #1A1A1A;
    line-height: 1.2;
  }

  .card-desc {
    font-family: 'Google Sans Flex', sans-serif;
    font-size: 0.83rem;
    line-height: 1.75;
    color: #6B6560;
  }

  /* RESPONSIVE */
  @media (max-width: 1024px) {
    .approach-header {
      grid-template-columns: 1fr;
      gap: 1.5rem;
    }

    .approach-cards {
      grid-template-columns: repeat(2, 1fr);
    }
  }

  @media (max-width: 640px) {
    .approach-cards {
      grid-template-columns: 1fr;
    }

    section {
      padding: 5rem 5vw;
    }
  }
</style>