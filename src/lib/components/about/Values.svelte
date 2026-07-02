<script>
  import { gsap, ScrollTrigger } from '$lib/gsap.js';
  import { onMount } from 'svelte';

  const values = [
    {
      num: '01',
      title: 'Integrity',
      description: 'We hold ourselves to the highest ethical standards in every matter we handle. Our clients trust us with their most sensitive affairs — that trust is never taken lightly.'
    },
    {
      num: '02',
      title: 'Excellence',
      description: 'Mediocrity has no place in our chambers. We approach every case with the same rigour and precision — whether the matter is routine or unprecedented.'
    },
    {
      num: '03',
      title: 'Accountability',
      description: 'We own our work completely. Every decision, every filing, every argument made on behalf of a client is backed by thorough preparation and full professional responsibility.'
    },
    {
      num: '04',
      title: 'Client First',
      description: 'Legal strategy begins and ends with the client\'s best interest. We communicate clearly, act decisively, and never lose sight of the human being behind every case.'
    },
    {
      num: '05',
      title: 'Precision',
      description: 'The law rewards detail. We build arguments that are airtight, documents that are bulletproof, and strategies that anticipate every contingency before it arises.'
    },
    {
      num: '06',
      title: 'Discretion',
      description: 'Confidentiality is not a policy — it is a cornerstone of the attorney-client relationship. Every matter handled within our chambers stays within our chambers.'
    }
  ];

  onMount(() => {
    gsap.from('.values-header', {
      opacity: 0,
      y: 30,
      duration: 0.9,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.values-header',
        start: 'top 80%'
      }
    });

    gsap.from('.value-card', {
      opacity: 0,
      y: 40,
      duration: 0.7,
      ease: 'power3.out',
      stagger: 0.1,
      scrollTrigger: {
        trigger: '.values-grid',
        start: 'top 80%'
      }
    });
  });
</script>

<section id="values">
  <div class="section-inner">

    <div class="values-header">
      <div class="header-left">
        <div class="section-eyebrow">
          <div class="eyebrow-line"></div>
          <span>Our Values</span>
        </div>
        <h2 class="section-title">The principles<br />that define us.</h2>
      </div>
      <p class="header-right">
        These are not aspirations on a wall. They are the standards we hold ourselves to every day — in every case, every conversation, and every decision made on behalf of our clients.
      </p>
    </div>

    <div class="values-grid">
      {#each values as value}
        <div class="value-card">
          <div class="card-top">
            <span class="card-num">{value.num}</span>
          </div>
          <div class="card-bottom">
            <h3 class="card-title">{value.title}</h3>
            <p class="card-desc">{value.description}</p>
          </div>
        </div>
      {/each}
    </div>

  </div>
</section>

<style>
  section {
    background: #E8E1D5;
    padding: 8rem 0;
  }

  .section-inner {
    padding: 0 5vw;
  }

  /* HEADER */
  .values-header {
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
  }

  .header-right {
    font-family: 'Google Sans Flex', sans-serif;
    font-size: 0.92rem;
    line-height: 1.8;
    color: #6B6560;
    padding-bottom: 0.4rem;
  }

  /* GRID */
  .values-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 1px;
    background: rgba(0,0,0,0.08);
    border: 1px solid rgba(0,0,0,0.08);
  }

  .value-card {
    background: #E8E1D5;
    padding: 2.5rem 2rem;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    min-height: 280px;
    transition: background 0.25s;
    cursor: default;
  }

  .value-card:hover {
    background: #DDD6C8;
  }

  .card-top {
    display: flex;
    justify-content: flex-start;
  }

  .card-num {
    font-family: 'Newsreader', serif;
    font-size: 0.9rem;
    font-weight: 400;
    color: #C9A84C;
    letter-spacing: 0.06em;
  }

  .card-bottom {
    display: flex;
    flex-direction: column;
    gap: 0.7rem;
  }

  .card-title {
    font-family: 'Newsreader', serif;
    font-size: 1.4rem;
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
    .values-header {
      grid-template-columns: 1fr;
      gap: 1.5rem;
    }

    .values-grid {
      grid-template-columns: repeat(2, 1fr);
    }
  }

  @media (max-width: 640px) {
    section {
      padding: 5rem 0;
    }

    .values-grid {
      grid-template-columns: 1fr;
    }
  }
</style>