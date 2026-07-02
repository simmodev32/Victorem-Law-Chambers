<script>
  import { gsap, ScrollTrigger } from '$lib/gsap.js';
  import { onMount } from 'svelte';

  const stats = [
    {
      num: 26,
      suffix: '+',
      label: 'Years in Practice',
      desc: 'Over two and a half decades of unbroken legal service in Trinidad and Tobago.'
    },
    {
      num: 1400,
      suffix: '+',
      label: 'Cases Won',
      desc: 'A track record of results across civil, criminal, corporate and family matters.'
    },
    {
      num: 98,
      suffix: '%',
      label: 'Client Satisfaction',
      desc: 'Measured annually through independent client feedback and case outcomes.'
    },
    {
      num: 6,
      suffix: '',
      label: 'Practice Areas',
      desc: 'Comprehensive legal coverage across every major area of Trinidad and Tobago law.'
    }
  ];

onMount(() => {
  stats.forEach((stat, i) => {
    const el = document.querySelector(`.stat-number-${i}`);
    if (!el) return;

    const obj = { val: 0 };

    ScrollTrigger.create({
      trigger: el,
      start: 'top 85%',
      once: true,
      onEnter: () => {
        gsap.to(obj, {
          val: stat.num,
          duration: 2,
          ease: 'power2.out',
          onUpdate: () => {
            el.textContent = Math.round(obj.val).toLocaleString() + stat.suffix;
          }
        });
      }
    });
  });

  gsap.from('.stats-header', {
    opacity: 0,
    y: 30,
    duration: 0.9,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '.stats-header',
      start: 'top 80%'
    }
  });

  gsap.from('.stat-card', {
    opacity: 0,
    y: 40,
    duration: 0.8,
    ease: 'power3.out',
    stagger: 0.12,
    scrollTrigger: {
      trigger: '.stats-grid',
      start: 'top 80%'
    }
  });
});

    gsap.from('.stats-header', {
      opacity: 0,
      y: 30,
      duration: 0.9,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.stats-header',
        start: 'top 80%'
      }
    });

    gsap.from('.stat-card', {
      opacity: 0,
      y: 40,
      duration: 0.8,
      ease: 'power3.out',
      stagger: 0.12,
      scrollTrigger: {
        trigger: '.stats-grid',
        start: 'top 80%'
      }
    });

</script>

<section id="stats">
  <div class="section-inner">

    <div class="stats-header">
      <div class="section-eyebrow">
        <div class="eyebrow-line"></div>
        <span>By the Numbers</span>
      </div>
      <h2 class="section-title">A record that<br />speaks for itself.</h2>
    </div>

    <div class="stats-grid">
      {#each stats as stat, i}
        <div class="stat-card">
          <div class="stat-number-wrap">
            <span class="stat-number stat-number-{i}">{stat.num}{stat.suffix}</span>
          </div>
          <div class="stat-divider"></div>
          <h3 class="stat-label">{stat.label}</h3>
          <p class="stat-desc">{stat.desc}</p>
        </div>
      {/each}
    </div>

  </div>
</section>

<style>
  section {
    background: #1A1A1A;
    padding: 8rem 0;
  }

  .section-inner {
    padding: 0 5vw;
  }

  /* HEADER */
  .stats-header {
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
    color: #F0EBE1;
  }

  /* GRID */
  .stats-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 1px;
    background: rgba(255,255,255,0.06);
    border: 1px solid rgba(255,255,255,0.06);
  }

  .stat-card {
    background: #1A1A1A;
    padding: 3rem 2rem;
    display: flex;
    flex-direction: column;
    gap: 1rem;
    transition: background 0.25s;
  }

  .stat-card:hover {
    background: #222;
  }

  .stat-number-wrap {
    display: flex;
    align-items: baseline;
  }

  .stat-number {
    font-family: 'Newsreader', serif;
    font-size: clamp(3rem, 4vw, 4.5rem);
    font-weight: 500;
    color: #F0EBE1;
    line-height: 1;
  }

  .stat-divider {
    width: 2rem;
    height: 1px;
    background: #C9A84C;
    opacity: 0.6;
  }

  .stat-label {
    font-family: 'Google Sans Flex', sans-serif;
    font-size: 0.7rem;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: #C9A84C;
    font-weight: 500;
  }

  .stat-desc {
    font-family: 'Google Sans Flex', sans-serif;
    font-size: 0.8rem;
    line-height: 1.75;
    color: rgba(240,235,225,0.35);
  }

  /* RESPONSIVE */
  @media (max-width: 1024px) {
    .stats-grid {
      grid-template-columns: repeat(2, 1fr);
    }
  }

  @media (max-width: 640px) {
    section {
      padding: 5rem 0;
    }

    .stats-grid {
      grid-template-columns: 1fr;
    }
  }
</style>
