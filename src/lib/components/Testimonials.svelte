<script>
  import { gsap, ScrollTrigger } from '$lib/gsap.js';
  import { onMount } from 'svelte';

  const caseStudies = [
    {
      practice: 'Corporate & Commercial Law',
      title: 'Corporate Restructuring',
      challenge: 'A holding company needed to restructure its group entities amid shifting regulatory requirements, without disrupting day-to-day operations.',
      approach: 'Victorem led the legal workstream end-to-end — reviewing entity structures, drafting the required agreements, and coordinating with the client\'s management team at every stage.',
      outcome: 'The restructuring was completed on schedule, with full regulatory compliance and no interruption to the business.'
    },
    {
      practice: 'Criminal Defence',
      title: 'Criminal Defence',
      challenge: 'A private client faced serious charges and needed counsel who could explain the process clearly and build a rigorous defence under pressure.',
      approach: 'Our team prepared a thorough, evidence-led defence, kept the client informed at every step, and represented them with composure through each stage of proceedings.',
      outcome: 'The matter concluded in the client\'s favour, with the charges dismissed.'
    },
    {
      practice: 'Property Law',
      title: 'Disputed Property Title',
      challenge: 'A long-running land dispute, previously deemed too complex by other firms, left a family unable to resolve a contested property title.',
      approach: 'Victorem untangled years of conflicting documentation, engaged the relevant parties, and pursued a clear path to resolution.',
      outcome: 'Clear title was secured within four months, resolving a dispute that had persisted for years.'
    }
  ];

  let active = $state(0);
  let isAnimating = false;

  function handleBarEnd(i, event) {
    if (!event.animationName.endsWith('loadingBar') || i !== active) return;
    goTo((active + 1) % caseStudies.length);
  }

  function goTo(i) {
    if (isAnimating || i === active) return;
    isAnimating = true;

    gsap.to('.case-content', {
      opacity: 0,
      y: -20,
      duration: 0.25,
      ease: 'power2.in',
      onComplete: () => {
        active = i;
        gsap.fromTo('.case-content',
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.4,
            ease: 'power3.out',
            onComplete: () => { isAnimating = false; }
          }
        );
      }
    });
  }

  onMount(() => {
    gsap.to('.case-bg', {
      yPercent: 15,
      ease: 'none',
      scrollTrigger: {
        trigger: '#case-studies',
        start: 'top bottom',
        end: 'bottom top',
        scrub: true
      }
    });

    gsap.from('.case-studies-header', {
      opacity: 0,
      y: 30,
      duration: 0.9,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.case-studies-header',
        start: 'top 80%'
      }
    });

    gsap.from('.case-tabs', {
      opacity: 0,
      y: 20,
      duration: 0.8,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.case-tabs',
        start: 'top 85%'
      }
    });

    gsap.from('.case-body', {
      opacity: 0,
      y: 40,
      duration: 1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.case-body',
        start: 'top 80%'
      }
    });
  });
</script>

<section id="case-studies">
  <div class="case-bg-wrap">
    <div class="case-bg"></div>
    <div class="case-overlay"></div>
  </div>

  <div class="section-inner">

    <!-- HEADER -->
    <div class="case-studies-header">
      <div class="section-eyebrow">
        <div class="eyebrow-line"></div>
        <span>Case Studies</span>
      </div>
      <h2 class="section-title">Results that speak for themselves.</h2>
    </div>

    <!-- TABS -->
    <div class="case-tabs">
      {#each caseStudies as study, i}
        <button
          class="case-tab"
          class:active={active === i}
          onclick={() => goTo(i)}
        >
          <div class="tab-practice-wrap">
            <span class="tab-practice">{study.practice}</span>
            <div class="tab-indicator-track">
              <div
                class="tab-indicator"
                onanimationend={(e) => handleBarEnd(i, e)}
              ></div>
            </div>
          </div>
          <span class="tab-title">{study.title}</span>
        </button>
      {/each}
    </div>

    <!-- BODY -->
    <div class="case-body">
      <div class="case-panel">
        <div class="case-content">

          <div class="case-block">
            <span class="case-label">Challenge</span>
            <p class="case-text">{caseStudies[active].challenge}</p>
          </div>

          <div class="case-block">
            <span class="case-label">Approach</span>
            <p class="case-text">{caseStudies[active].approach}</p>
          </div>

          <div class="case-block case-outcome">
            <span class="case-label">Outcome</span>
            <p class="case-text">{caseStudies[active].outcome}</p>
          </div>

        </div>
      </div>
    </div>

  </div>
</section>

<style>
  section {
    position: relative;
    background: #1A1A1A;
    padding: 7rem 0;
    overflow: hidden;
  }

  /* BG */
  .case-bg-wrap {
    position: absolute;
    inset: 0;
    z-index: 0;
  }

  .case-bg {
    position: absolute;
    inset: -10%;
    background-image: url('/images/about-bg22.jpeg');
    background-size: cover;
    background-position: center;
    background-color: #1a1a1a;
    filter: blur(14px);
    transform: scale(1.1);
    will-change: transform;
  }

  .case-overlay {
    position: absolute;
    inset: 0;
    background: rgba(10, 8, 6, 0.72);
  }

  .section-inner {
    position: relative;
    z-index: 1;
    padding: 0 5vw;
  }

  /* HEADER */
  .case-studies-header {
    margin-bottom: 3rem;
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
    color: #F0EBE1;
  }

  /* TABS */
  .case-tabs {
    display: flex;
    gap: 1rem;
    margin-bottom: 0;
  }

  .case-tab {
    flex: 0 1 auto;
    background: none;
    border: none;
    padding: 1.4rem 1.2rem;
    text-align: left;
    cursor: pointer;
    position: relative;
    transition: background 0.2s;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 0.3rem;
  }

  .case-tab:hover {
    background: rgba(240,235,225,0.04);
  }

  .tab-practice-wrap {
    position: relative;
    display: inline-block;
    padding-bottom: 0.5rem;
  }

  .tab-practice {
    font-family: 'Google Sans Flex', sans-serif;
    font-size: 0.65rem;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: rgba(240,235,225,0.4);
    transition: color 0.2s;
    white-space: nowrap;
  }

  .tab-title {
    font-family: "Hedvig Letters Serif", serif;
    font-size: 1.05rem;
    font-weight: 500;
    color: rgba(240,235,225,0.55);
    transition: color 0.2s;
  }

  .case-tab.active .tab-title {
    color: #F0EBE1;
  }

  .case-tab.active .tab-practice {
    color: #C9A84C;
  }

  .tab-indicator-track {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    height: 2px;
    background: rgba(240,235,225,0.1);
    overflow: hidden;
  }

  .tab-indicator {
    height: 100%;
    width: 100%;
    background: #C9A84C;
    transform: scaleX(0);
    transform-origin: left;
  }

  .case-tab.active .tab-indicator {
    animation: loadingBar 6s linear forwards;
  }

  @keyframes loadingBar {
    from { transform: scaleX(0); }
    to { transform: scaleX(1); }
  }

  /* BODY */
  .case-body {
    padding-top: 3.5rem;
  }

  .case-panel {
    background: rgba(240,235,225,0.06);
    border: 1px solid rgba(240,235,225,0.1);
    border-radius: 12px;
    backdrop-filter: blur(18px);
    -webkit-backdrop-filter: blur(18px);
    padding: 3rem;
  }

  .case-content {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 3rem;
  }

  .case-block {
    display: flex;
    flex-direction: column;
    gap: 0.9rem;
    padding-top: 1.4rem;
    border-top: 2px solid rgba(240,235,225,0.15);
  }

  .case-outcome {
    border-top-color: #C9A84C;
  }

  .case-label {
    font-family: 'Google Sans Flex', sans-serif;
    font-size: 0.68rem;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: #C9A84C;
    font-weight: 600;
  }

  .case-text {
    font-family: 'Google Sans Flex', sans-serif;
    font-size: 0.9rem;
    line-height: 1.85;
    color: rgba(240,235,225,0.75);
  }

  @media (max-width: 1024px) {
    .case-tabs {
      flex-wrap: wrap;
    }

    .case-tab {
      flex: 1 1 50%;
    }

    .case-content {
      grid-template-columns: 1fr;
      gap: 2rem;
    }
  }

  @media (max-width: 768px) {
    section {
      padding: 5rem 0;
    }

    .case-tab {
      flex: 1 1 100%;
    }

    .case-body {
      padding-top: 2.5rem;
    }

    .case-panel {
      padding: 1.8rem;
    }
  }
</style>
