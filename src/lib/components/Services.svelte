<script>
  import { gsap, ScrollTrigger } from '$lib/gsap.js';
  import { onMount } from 'svelte';

  const services = [
    {
      tab: 'Corporate & Commercial Law',
      heading: 'Corporate & Commercial Law',
      description: 'Comprehensive counsel for businesses at every stage — from incorporation and governance to M&A transactions and commercial dispute resolution.',
      stat: '300+',
      statLabel: 'Corporate Clients Served',
      image: '/images/services-corporate.webp'
    },
    {
      tab: 'Property Law',
      heading: 'Property Law',
      description: 'Expert guidance on property acquisitions, conveyancing, landlord-tenant disputes and development agreements across Trinidad & Tobago.',
      stat: '500+',
      statLabel: 'Properties Conveyed',
      image: '/images/services-realestate.webp'
    },
    {
      tab: 'Estate & Probate',
      heading: 'Estate & Probate',
      description: 'Thorough estate planning, will drafting and probate administration to protect your legacy and provide clarity for those you leave behind.',
      stat: '1,200+',
      statLabel: 'Estates Administered',
      image: '/images/services-estates.webp'
    },
    {
      tab: 'Family Law',
      heading: 'Family Law',
      description: 'Compassionate legal support for divorce, custody, maintenance and adoption matters — handled with care, clarity and full confidentiality.',
      stat: '98%',
      statLabel: 'Client Satisfaction Rate',
      image: '/images/services-family.webp'
    },
    {
      tab: 'Civil Litigation',
      heading: 'Civil Litigation',
      description: 'Strategic dispute resolution across contractual, tortious and equitable matters. We litigate to win and negotiate from a position of strength.',
      stat: '26+',
      statLabel: 'Years of Courtroom Experience',
      image: '/images/services-civil.webp'
    },
    {
      tab: 'Intellectual Property',
      heading: 'Intellectual Property',
      description: 'Protection and enforcement of trademarks, copyrights and patents — safeguarding the creative and commercial assets that define your business.',
      stat: '150+',
      statLabel: 'IP Cases Handled',
      image: '/images/services-ip.webp'
    }
  ];

  let active = $state(0);
  let progressBars = $state([]);
  const DURATION = 5000;
  let tweens = [];

  function killAll() {
    tweens.forEach(t => t?.kill());
    tweens = [];
  }

  function startProgress(index) {
    killAll();

    // reset all bars
    progressBars.forEach((bar, i) => {
      if (bar) gsap.set(bar, { scaleX: i === index ? 0 : 0 });
    });

    const bar = progressBars[index];
    if (!bar) return;

    const tween = gsap.fromTo(bar,
      { scaleX: 0 },
      {
        scaleX: 1,
        duration: DURATION / 1000,
        ease: 'none',
        transformOrigin: 'left center',
        onComplete: () => {
          active = (index + 1) % services.length;
        }
      }
    );

    tweens.push(tween);
  }

  function selectTab(i) {
    active = i;
  }

  $effect(() => {
    const i = active;
    // small tick to ensure DOM has updated
    const raf = requestAnimationFrame(() => {
      startProgress(i);
      gsap.fromTo('.services-panel',
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.45, ease: 'power3.out' }
      );
    });
    return () => cancelAnimationFrame(raf);
  });

  onMount(() => {
    gsap.from('.services-header', {
      opacity: 0,
      y: 30,
      duration: 0.9,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.services-header',
        start: 'top 80%'
      }
    });

    return () => killAll();
  });
</script>

<section id="services">

  <!-- HEADER -->
  <div class="services-header">
    <div class="header-left">
      <div class="section-eyebrow">
        <div class="eyebrow-line"></div>
        <span>Practice Areas</span>
      </div>
      <h2 class="section-title">Legal expertise<br />across every front.</h2>
    </div>
    <p class="header-right">
      From complex commercial litigation to personal legal matters, our team brings the same relentless precision to every case. No matter the challenge, Victorem stands ready.
    </p>
  </div>

  <!-- TABS -->
  <div class="tabs-row">
    {#each services as service, i}
      <button
        class="tab"
        class:active={active === i}
        onclick={() => selectTab(i)}
      >
        <span class="tab-label">{service.tab}</span>
        <div class="tab-track">
          <div
            class="tab-progress"
            bind:this={progressBars[i]}
          ></div>
        </div>
      </button>
    {/each}
  </div>

  <!-- PANEL -->
  <div class="services-panel">
      <div class="panel-content">
        <h3 class="panel-heading">{services[active].heading}</h3>
        <p class="panel-desc">{services[active].description}</p>
        <a href="/practice-areas" class="panel-btn">Explore Practice Areas</a>
      </div>
    <div class="panel-image" style="background-image: url('{services[active].image}')">
      <div class="panel-image-overlay"></div>
      <div class="panel-stat">
        <div class="stat-num">{services[active].stat}</div>
        <div class="stat-label">{services[active].statLabel}</div>
      </div>
    </div>
  </div>



</section>

<style>
  section {
    background: #F0EBE1;
    padding: 7rem 5vw 0;
  }

  /* HEADER */
  .services-header {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 3rem;
    align-items: end;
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
    font-weight: 400;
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

  /* TABS */
.tabs-row {
  display: flex;
  margin-bottom: 2rem;
  gap: 0;
  align-items: flex-end;
}

  .tab {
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
    position: relative;
    transition: color 0.2s;
    display: flex;
    flex-direction: column;
    gap: 1rem;
    margin-bottom: 0rem;
  }

  .tab.active {
    color: #1A1A1A;
    font-weight: 600;
  }

  .tab-label {
    display: block;
  }

  .tab-track {
    width: 100%;
    height: 1px;
    background: rgba(0,0,0,0.08);
    position: relative;
    overflow: hidden;
    border-radius: 10px;
  }

  .tab-progress {
    position: absolute;
    inset: 0;
    background: #C9A84C;
    transform: scaleX(0);
    transform-origin: left center;
  }

  /* PANEL */
  .services-panel {
    background: #E8E1D5;
    padding: 1rem;
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 2.5rem;
    align-items: center;
    border-radius: 5px;
  }

  .panel-image {
    width: 100%;
    aspect-ratio: 4/3;
    background-size: cover;
    background-position: center;
    background-color: #2a2a2a;
    border-radius: 4px;
    position: relative;
    overflow: hidden;
  }

  .panel-image-overlay {
    position: absolute;
    inset: 0;
    background: linear-gradient(
      to top,
      rgba(0,0,0,0.65) 0%,
      rgba(0,0,0,0.1) 50%,
      transparent 100%
    );
  }

  .panel-stat {
    position: absolute;
    bottom: 1.8rem;
    left: 1.8rem;
    z-index: 1;
  }

  .stat-num {
    font-family: 'Newsreader', serif;
    font-size: 3rem;
    font-weight: 600;
    color: #fff;
    line-height: 1;
    margin-bottom: 0.3rem;
  }

  .stat-label {
    font-family: 'Google Sans Flex', sans-serif;
    font-size: 0.65rem;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: rgba(255,255,255,0.6);
  }

  .panel-content {
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding: 1rem 0.5rem;
  }

  .panel-heading {
    font-family: "Hedvig Letters Serif", serif;
    font-size: clamp(2rem, 3.5vw, 2rem);
    font-weight: 500;
    color: #1A1A1A;
    margin-bottom: 1.2rem;
    line-height: 1.1;
  }

  .panel-desc {
    font-family: 'Google Sans Flex', sans-serif;
    font-size: 0.92rem;
    line-height: 1.8;
    color: #6B6560;
    margin-bottom: 2.2rem;
    max-width: 42ch;
  }

  .panel-btn {
    display: inline-block;
    background: #1A1A1A;
    color: #F0EBE1;
    padding: 0.8rem 1rem;
    font-family: 'Google Sans Flex', sans-serif;
    font-size: 0.7rem;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    text-decoration: none;
    border-radius: 16px;
    align-self: flex-start;
    transition: background 0.2s;
  }

  .panel-btn:hover {
    background: #333;
  }

  /* RESPONSIVE */
  @media (max-width: 1024px) {
    .services-header {
      grid-template-columns: 1fr;
      gap: 1.5rem;
    }
  }

  @media (max-width: 768px) {
    section {
      padding: 5rem 5vw 0;
    }

    .tabs-row {
      flex-wrap: wrap;
    }

    .tab {
      flex: 1 1 33%;
      font-size: 0.7rem;
    }

    .services-panel {
      grid-template-columns: 1fr;
      padding: 2rem;
      gap: 2rem;
    }
  }
</style>