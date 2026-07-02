<script>
  import { gsap, ScrollTrigger } from '$lib/gsap.js';
  import { onMount } from 'svelte';

  const practices = [
    {
      id: 'corporate',
      tab: 'Corporate & Commercial Law',
      headline: 'Corporate & Commercial Law',
      intro: 'We provide comprehensive legal counsel to businesses at every stage of their lifecycle — from incorporation and governance to complex commercial transactions and dispute resolution.',
      points: [
        'Company formation, structuring and governance',
        'Mergers, acquisitions and joint ventures',
        'Commercial contracts and negotiations',
        'Shareholder agreements and disputes',
        'Regulatory compliance and advisory',
        'Commercial dispute resolution and litigation'
      ],
      closing: 'Whether you are launching a new venture, navigating a transaction or resolving a commercial dispute, our corporate team brings the precision and strategic thinking your business demands.',
      image: '/images/practice-corporate.webp'
    },
    {
      id: 'property',
      tab: 'Property Law',
      headline: 'Property Law',
      intro: 'Our property law team handles every aspect of real estate and conveyancing in Trinidad and Tobago — from residential purchases to complex commercial developments and land disputes.',
      points: [
        'Residential and commercial conveyancing',
        'Land title searches and verification',
        'Landlord and tenant agreements',
        'Property development agreements',
        'Land disputes and boundary matters',
        'Lease negotiations and renewals'
      ],
      closing: 'Property is where people plant their futures. We make certain the legal ground beneath them is unshakeable — thorough, precise, and fully protected.',
      image: '/images/practice-property.webp'
    },
    {
      id: 'estate',
      tab: 'Estate & Probate',
      headline: 'Estate & Probate',
      intro: 'We guide individuals and families through the full estate planning and probate process — ensuring your legacy is protected and your wishes are carried out with clarity and care.',
      points: [
        'Will drafting and execution',
        'Trusts and powers of attorney',
        'Probate applications and administration',
        'Estate disputes and contentious probate',
        'Guardianship arrangements',
        'Inheritance planning and advice'
      ],
      closing: 'Planning for the future is an act of care for those you love. Our estate team ensures every detail is handled with the discretion and thoroughness it deserves.',
      image: '/images/practice-estate.webp'
    },
    {
      id: 'family',
      tab: 'Family Law',
      headline: 'Family Law',
      intro: 'Family law matters are among the most personal and emotionally demanding legal issues a person can face. Our attorneys handle every matter with compassion, discretion and unwavering professionalism.',
      points: [
        'Divorce and separation proceedings',
        'Child custody and access arrangements',
        'Maintenance and financial settlements',
        'Adoption applications',
        'Domestic violence and protection orders',
        'Prenuptial and cohabitation agreements'
      ],
      closing: 'We guide our clients through their hardest moments with clarity, care and a commitment to achieving the best possible outcome for them and their families.',
      image: '/images/practice-family.webp'
    },
    {
      id: 'civil',
      tab: 'Civil Litigation',
      headline: 'Civil Litigation',
      intro: 'When disputes arise, Victorem litigates with discipline, strategy and an unwavering focus on results. We represent individuals and businesses across the full spectrum of civil matters in Trinidad and Tobago\'s courts.',
      points: [
        'Contractual disputes and breach of contract',
        'Tort claims and negligence',
        'Employment and labour disputes',
        'Debt recovery and enforcement',
        'Injunctions and urgent relief',
        'Appeals and judicial review'
      ],
      closing: 'We litigate to win. But we also know when negotiation serves our clients better — and we are equally skilled at both. Every strategy begins and ends with your best interest.',
      image: '/images/practice-civil.webp'
    },
    {
      id: 'ip',
      tab: 'Intellectual Property',
      headline: 'Intellectual Property',
      intro: 'Your intellectual assets are among your most valuable. We help individuals and businesses protect, manage and enforce their trademarks, copyrights and other intellectual property rights across Trinidad and Tobago.',
      points: [
        'Trademark registration and protection',
        'Copyright advisory and enforcement',
        'IP licensing agreements',
        'Domain name disputes',
        'Trade secret protection',
        'IP due diligence for transactions'
      ],
      closing: 'In a knowledge-driven economy, protecting what you create is essential. Our IP team ensures your intellectual assets are properly secured and vigorously defended.',
      image: '/images/practice-ip.webp'
    }
  ];

  let active = $state(0);
  let progressBars = $state([]);
  const DURATION = 6000;
  let tweens = [];

  function killAll() {
    tweens.forEach(t => t?.kill());
    tweens = [];
  }

  function startProgress(index) {
    killAll();
    progressBars.forEach(bar => { if (bar) gsap.set(bar, { scaleX: 0 }); });
    const bar = progressBars[index];
    if (!bar) return;
    const tween = gsap.fromTo(bar,
      { scaleX: 0 },
      {
        scaleX: 1,
        duration: DURATION / 1000,
        ease: 'none',
        transformOrigin: 'left center',
        onComplete: () => { active = (index + 1) % practices.length; }
      }
    );
    tweens.push(tween);
  }

  function selectTab(i) {
    active = i;
  }

  $effect(() => {
    const i = active;
    const raf = requestAnimationFrame(() => {
      startProgress(i);
      gsap.fromTo('.pt-panel',
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.45, ease: 'power3.out' }
      );
    });
    return () => cancelAnimationFrame(raf);
  });

  onMount(() => {
    gsap.from('.pt-header', {
      opacity: 0,
      y: 30,
      duration: 0.9,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.pt-header',
        start: 'top 80%'
      }
    });

    return () => killAll();
  });
</script>

<section id="practice-tabs">
  <div class="section-inner">

    <div class="pt-header">
      <div class="section-eyebrow">
        <div class="eyebrow-line"></div>
        <span>What We Handle</span>
      </div>
      <h2 class="section-title">Select a practice area<br />to learn more.</h2>
    </div>

    <!-- TABS -->
    <div class="pt-tabs" style="align-items: flex-end;">
      {#each practices as practice, i}
        <button
          class="pt-tab"
          class:active={active === i}
          onclick={() => selectTab(i)}
        >
          <span class="pt-tab-label">{practice.tab}</span>
          <div class="pt-track">
             <div class="pt-progress" bind:this={progressBars[i]}></div>
          </div>
        </button>
      {/each}
    </div>

    <!-- PANEL -->
    <div class="pt-panel">
      <div class="pt-panel-left">
        <h2 class="pt-headline">{practices[active].headline}</h2>
        <p class="pt-intro">{practices[active].intro}</p>

        <ul class="pt-points">
          {#each practices[active].points as point}
            <li>
              <div class="pt-bullet"></div>
              <span>{point}</span>
            </li>
          {/each}
        </ul>

        <p class="pt-closing">{practices[active].closing}</p>

      <button onclick={() => bookingOpen.set(true)} class="pt-btn">Book a Consultation</button>
      </div>

      <div class="pt-panel-right">
        <div class="pt-image" style="background-image: url('{practices[active].image}')">
          <div class="pt-image-overlay"></div>
        </div>
      </div>
    </div>

  </div>
</section>

<style>
  section {
    background: #F0EBE1;
    padding: 7rem 0;
  }

  .section-inner {
    padding: 0 5vw;
  }

  /* HEADER */
  .pt-header {
    margin-bottom: 3.5rem;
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

/* TABS */
.pt-tabs {
  display: flex;
  margin-bottom: 2rem;
  gap: 0;
  align-items: flex-end;
}

.pt-tab {
  flex: 1;
  background: none;
  border: none;
  padding: 1.1rem 0.5rem 0;
  font-family: 'Google Sans Flex', sans-serif;
  font-size: 0.78rem;
  letter-spacing: 0.02em;
  color: #9a9189;
  cursor: pointer;
  text-align: left;
  transition: color 0.2s;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.pt-tab.active {
  color: #1A1A1A;
  font-weight: 600;
}

.pt-tab-label {
  display: block;
}

.pt-track {
  width: 100%;
  height: 1px;
  background: rgba(0,0,0,0.08);
  position: relative;
  overflow: hidden;
  border-radius: 10px;
}

.pt-progress {
  position: absolute;
  inset: 0;
  background: #C9A84C;
  transform: scaleX(0);
  transform-origin: left center;
}

  /* PANEL */
  .pt-panel {
    background: #E8E1D5;
    padding: 3.5rem;
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 3.5rem;
    align-items: start;
  }

  /* LEFT */
  .pt-headline {
    font-family: 'Newsreader', serif;
    font-size: clamp(1.8rem, 3vw, 2.6rem);
    font-weight: 500;
    color: #1A1A1A;
    line-height: 1.1;
    margin-bottom: 1.2rem;
  }

  .pt-intro {
    font-family: 'Google Sans Flex', sans-serif;
    font-size: 0.92rem;
    line-height: 1.8;
    color: #6B6560;
    margin-bottom: 2rem;
  }

  .pt-points {
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 0.8rem;
    margin-bottom: 2rem;
  }

  .pt-points li {
    display: flex;
    align-items: flex-start;
    gap: 0.8rem;
  }

  .pt-bullet {
    width: 0.35rem;
    height: 0.35rem;
    border-radius: 50%;
    background: #C9A84C;
    flex-shrink: 0;
    margin-top: 0.45rem;
  }

  .pt-points span {
    font-family: 'Google Sans Flex', sans-serif;
    font-size: 0.85rem;
    line-height: 1.6;
    color: #3a3530;
  }

  .pt-closing {
    font-family: 'Newsreader', serif;
    font-size: 1rem;
    font-style: italic;
    line-height: 1.75;
    color: #3a3530;
    margin-bottom: 2rem;
    padding-top: 1rem;
    border-top: 1px solid rgba(0,0,0,0.08);
  }

  .pt-btn {
    display: inline-block;
    background: #1A1A1A;
    color: #F0EBE1;
    padding: 0.9rem 2rem;
    font-family: 'Google Sans Flex', sans-serif;
    font-size: 0.78rem;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    text-decoration: none;
    border-radius: 4px;
    transition: background 0.2s;
  }

  .pt-btn:hover {
    background: #333;
  }

  /* RIGHT */
  .pt-panel-right {
    position: sticky;
    top: 100px;
  }

  .pt-image {
    width: 100%;
    aspect-ratio: 4/3;
    background-size: cover;
    background-position: center;
    background-color: #2a2a2a;
    border-radius: 4px;
    position: relative;
    overflow: hidden;
  }

  .pt-image-overlay {
    position: absolute;
    inset: 0;
    background: linear-gradient(
      to top,
      rgba(0,0,0,0.3) 0%,
      transparent 60%
    );
  }

  /* RESPONSIVE */
  @media (max-width: 1024px) {
    .pt-panel {
      grid-template-columns: 1fr;
      padding: 2.5rem;
    }

    .pt-panel-right {
      position: static;
    }

    .pt-tabs {
      flex-wrap: wrap;
    }

    .pt-tab {
      flex: 1 1 33%;
    }
  }

  @media (max-width: 768px) {
    section {
      padding: 5rem 0;
    }

    .pt-panel {
      padding: 2rem;
    }

    .pt-tab {
      flex: 1 1 50%;
      font-size: 0.7rem;
    }
  }
</style>