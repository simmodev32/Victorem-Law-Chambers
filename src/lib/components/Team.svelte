<script>
  import { gsap, ScrollTrigger } from '$lib/gsap.js';
  import { onMount } from 'svelte';

const team = [
    {
      name: 'Dale Montrose',
      role: 'Principal Attorney',
      quote: 'We are committed to providing strategic, professional and results-driven legal representation while upholding the highest standards of integrity, advocacy and client service.',
      bio: 'Dale Montrose is the Principal Attorney of Victorem Law Chambers, with a commitment to excellence and client service that has defined the chambers since its founding.',
      image: '/images/team-dale.jpg',
      portrait: '/images/team-dale-portrait.jpg'
    },
    {
      name: 'Allison Edwards',
      role: 'Attorney-at-Law',
      quote: 'Every client deserves counsel that combines legal precision with genuine understanding of their commercial reality.',
      bio: 'Allison Edwards brings extensive professional experience and a results-driven approach, with particular expertise in Property Law and commercial disputes.',
      image: '/images/team-allison.jpg',
      portrait: '/images/team-allison-portrait.jpg'
    },
    {
      name: 'Aaron Kurbanali',
      role: 'Attorney-at-Law',
      quote: 'Sound judgment, meticulous preparation and effective advocacy — that is how we deliver results that matter.',
      bio: 'Aaron Kurbanali has over a decade of legal practice, recognised for his professionalism, integrity and commitment to excellence in civil litigation and criminal defence.',
      image: '/images/team-aaron.jpg',
      portrait: '/images/team-aaron-portrait.jpg'
    },
    {
      name: 'Rachel Hamel',
      role: 'Attorney-at-Law',
      quote: 'My journey through every level of this profession gives me a perspective on legal matters that very few attorneys can offer.',
      bio: 'Rachel Hamel brings close to two decades of experience, having worked her way through every tier of the legal profession with remarkable dedication and perseverance.',
      image: '/images/team-rachel.jpg',
      portrait: '/images/team-rachel-portrait.jpg'
    },
    {
      name: 'Mylène Findlay-Saunders',
      role: 'Attorney-at-Law',
      quote: 'A confident, solution-oriented approach is not a style — it is a responsibility to every client who places their matter in our hands.',
      bio: 'Mylène Findlay-Saunders practises in civil and family disputes, property and probate matters with a strong focus on litigation and driving meaningful outcomes.',
      image: '/images/team-mylene.jpg',
      portrait: '/images/team-mylene-portrait.jpg'
    },
    {
      name: 'Samantha Beharry',
      role: 'Attorney-at-Law',
      quote: 'Meticulous attention to detail and a genuine commitment to each client\'s outcome — that is the standard I hold myself to every day.',
      bio: 'Samantha Beharry was called to the Bar in 2020 and has built a focused practice in Property Law, Family Law and Probate, known for her efficiency and professionalism.',
      image: '/images/team-samantha.jpg',
      portrait: '/images/team-samantha-portrait.jpg'
    }
  ];

  let active = $state(0);

  function selectMember(i) {
    gsap.to('.member-panel', {
      opacity: 0,
      y: 10,
      duration: 0.2,
      ease: 'power2.in',
      onComplete: () => {
        active = i;
        gsap.fromTo('.member-panel',
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.45, ease: 'power3.out' }
        );
      }
    });
  }

  onMount(() => {
    gsap.from('.team-group-photo', {
      opacity: 0,
      y: 30,
      duration: 1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.team-group-photo',
        start: 'top 85%'
      }
    });

    gsap.from('.team-tabs', {
      opacity: 0,
      y: 20,
      duration: 0.8,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.team-tabs',
        start: 'top 90%'
      }
    });

    gsap.from('.member-panel', {
      opacity: 0,
      y: 24,
      duration: 0.9,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.member-panel',
        start: 'top 85%'
      }
    });
  });
</script>

<section id="team">

  <!-- SECTION HEADER -->
  <div class="team-header">
    <div class="section-eyebrow">
      <div class="eyebrow-line"></div>
      <span>Our Team</span>
    </div>
    <h2 class="section-title">The attorneys<br />behind your case.</h2>
  </div>

  <!-- GROUP PHOTO -->
  <div class="team-group-photo">
    <div class="group-photo-img"></div>
  </div>

  <!-- NAME TABS -->
  <div class="team-tabs">
    {#each team as member, i}
      <button
        class="team-tab"
        class:active={active === i}
        onclick={() => selectMember(i)}
      >
        <span class="tab-name">{member.name}</span>
        <span class="tab-role">{member.role}</span>
        <div class="tab-indicator"></div>
      </button>
    {/each}
  </div>

  <!-- MEMBER PANEL -->
  <div class="member-panel">
      <div class="member-info">
        <h3 class="member-name">{team[active].name}</h3>
        <p class="member-role">{team[active].role}</p>

        <div class="member-quote">
            <span class="quote-mark">"</span>
            <p>{team[active].quote}</p>
        </div>

        <p class="member-bio">{team[active].bio}</p>

        <a href="/team" class="member-link">
          Meet the full team
          <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d="M5 12h14M12 5l7 7-7 7"/>
          </svg>
        </a>
      </div>
    <div class="member-portrait">
      <div
        class="portrait-img"
        style="background-image: url('{team[active].portrait}')"
      ></div>
    </div>

  </div>

</section>

<style>
  section {
    background: #E8E1D5;
    padding: 7rem 0 0;
  }

  /* HEADER */
  .team-header {
    padding: 0 5vw;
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
    font-weight: 400;
    line-height: 1.1;
    color: #1A1A1A;
  }

  /* GROUP PHOTO */
  .team-group-photo {
    width: 100%;
    padding: 0 0vw;
    margin-bottom: 0;
  }

  .group-photo-img {
    width: 100%;
    height: 50vw;
    background-image: url('/images/team-group.jpg');
    background-size: cover;
    background-position: center top;
    background-color: #2a2a2a;
  }

  /* TABS */
  .team-tabs {
    display: flex;
    border-bottom: .8px solid rgba(0,0,0,0.1);
    margin: 2rem 5vw 0;
  }

  .team-tab {
    flex: 1;
    background: none;
    border: none;
    padding: 1.4rem 0.5rem;
    text-align: left;
    cursor: pointer;
    position: relative;
    transition: background 0.2s;
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
  }

  .team-tab:hover {
    background: rgba(0,0,0,0.03);
  }

  .tab-name {
    font-family: "Hedvig Letters Serif", serif;
    font-size: 0.95rem;
    font-weight: 500;
    color: #9a9189;
    transition: color 0.2s;
    display: block;
  }

  .tab-role {
    font-family: 'Google Sans Flex', sans-serif;
    font-size: 0.68rem;
    letter-spacing: 0.04em;
    color: #b5aca3;
    transition: color 0.2s;
    display: block;
  }

  .team-tab.active .tab-name {
    color: #1A1A1A;
  }

  .team-tab.active .tab-role {
    color: #C9A84C;
  }

  .tab-indicator {
    position: absolute;
    bottom: -1px;
    left: 0;
    right: 0;
    height: 2px;
    background: #C9A84C;
    transform: scaleX(0);
    transform-origin: left;
    transition: transform 0.3s ease;
  }

  .team-tab.active .tab-indicator {
    transform: scaleX(1);
  }

  /* MEMBER PANEL */
    .member-panel {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 2rem;
    padding: 5rem 5vw;
    align-items: stretch;
    }

  /* PORTRAIT */
  .member-portrait {
    position: sticky;
    top: 80px;
  }

  .portrait-img {
    width: 100%;
    height: 70vh;
    max-height: 700px;
    border-radius: 0.5rem;
    background-size: cover;
    background-position: center top;
    background-color: #2a2a2a;
  }

   /* INFO */
    .member-info {
    padding-top: 1rem;
    padding-right: 1rem 4vw;
    display: flex;
    flex-direction: column;
    height: 100%;
    }

  .member-name {
    font-family: "Hedvig Letters Serif", serif;
    font-size: clamp(2rem, 4vw, 2.8rem);
    font-weight: 500;
    color: #1A1A1A;
    line-height: 1;
    letter-spacing: 0.01em;
  }

  .member-role {
    font-family: 'Google Sans Flex', sans-serif;
    font-size: 0.75rem;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: #C9A84C;
    margin-top: 0.8rem;
  }

  .member-quote {
    padding-top: 1.2rem;
  }

  .quote-mark {
    font-family: 'Newsreader', serif;
    font-size: 3rem;
    color: #C9A84C;
    line-height: 1;
    display: block;
  }

  .member-quote p {
    font-family: 'Newsreader', serif;
    font-size: 1.05rem;
    font-style: italic;
    line-height: 1.6;
    color: #3a3530;
  }

  .member-bio {
    font-family: 'Google Sans Flex', sans-serif;
    font-size: 0.83rem;
    line-height: 1.85;
    color: #6B6560;
    margin-top: auto;
    padding-top: 1rem;
  }

  .member-link {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    font-family: 'Google Sans Flex', sans-serif;
    font-size: 0.75rem;
    font-weight: 600;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: #1A1A1A;
    text-decoration: none;
    border-bottom: 1px solid #1A1A1A;
    padding-top: 1rem;
    padding-bottom: 1rem;
    transition: color 0.2s, border-color 0.2s;
    align-self: flex-start;
  }

  .member-link:hover {
    color: #C9A84C;
    border-color: #C9A84C;
  }

  .member-link svg {
    width: 0.8rem;
    height: 0.8rem;
    stroke: currentColor;
    fill: none;
    stroke-width: 2;
    stroke-linecap: round;
    stroke-linejoin: round;
  }

  /* RESPONSIVE */
  @media (max-width: 1024px) {
    .team-tabs {
      flex-wrap: wrap;
    }

    .team-tab {
      flex: 1 1 50%;
    }
  }

   @media (max-width: 768px) {
    section {
      padding: 5rem 0 0;
    }

    .member-panel {
      grid-template-columns: 1fr;
      gap: 0;
      padding: 2.5rem 5vw 4rem;
    }

    .member-portrait {
      position: static;
      order: -1;
      margin-bottom: 2rem;
    }

    .portrait-img {
      width: 100%;
      height: 70vw;
      max-height: unset;
      border-radius: 0.4rem;
    }

    .member-info {
      padding-right: 0;
    }

    .member-bio {
      padding-top: 1.5rem;
      margin-top: 1.5rem;
    }

    .team-tab {
      flex: 1 1 100%;
    }

    .group-photo-img {
      height: 60vw;
    }
  }
</style>