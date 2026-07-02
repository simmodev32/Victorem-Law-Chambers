<script>
  import { gsap, ScrollTrigger } from '$lib/gsap.js';
  import { onMount } from 'svelte';

const team = [
    {
      name: 'Dale Montrose',
      role: 'Principal Attorney',
      practice: 'Corporate & Commercial Law',
      bio: 'Dale Montrose is the Principal Attorney of Victorem Law Chambers, committed to providing strategic, professional and results-driven legal representation while upholding the highest standards of integrity, advocacy and client service.',
      portrait: '/images/team-dale-portrait.jpg',
      email: 'legalsupport@vlctt.com'
    },
    {
      name: 'Allison Edwards',
      role: 'Attorney-at-Law',
      practice: 'Wills, Trusts & Estate Planning',
      bio: 'Allison Edwards brings extensive professional experience and a results-driven approach to her legal practice. With a strong foundation in strategic leadership and business management, she offers clients a distinctive blend of commercial insight, practical problem-solving and sound legal expertise — with particular experience in Property Law and commercial disputes.',
      portrait: '/images/team-allison-portrait.jpg',
      email: 'legalsupport@vlctt.com'
    },
    {
      name: 'Aaron Kurbanali',
      role: 'Attorney-at-Law',
      practice: 'Civil Litigation & Criminal Defence',
      bio: 'Aaron Kurbanali is an experienced Attorney-at-Law with over a decade of legal practice, recognised for his professionalism, integrity and commitment to excellence. He provides strategic legal representation through a client-focused approach, combining sound judgment, meticulous preparation and effective advocacy to deliver practical, results-driven solutions.',
      portrait: '/images/team-aaron-portrait.jpg',
      email: 'legalsupport@vlctt.com'
    },
    {
      name: 'Rachel Hamel',
      role: 'Attorney-at-Law',
      practice: 'Family Law & Civil Litigation',
      bio: 'Rachel Hamel is a dedicated Attorney-at-Law with close to two decades of experience within the legal profession. Her journey — from clerk to legal secretary to paralegal to Attorney-at-Law — reflects remarkable dedication and perseverance. Known for her strong work ethic, keen attention to detail and ability to think quickly under pressure.',
      portrait: '/images/team-rachel-portrait.jpg',
      email: 'legalsupport@vlctt.com'
    },
    {
      name: 'Mylène Findlay-Saunders',
      role: 'Attorney-at-Law',
      practice: 'Civil & Family Law, Property & Probate',
      bio: 'Mylène Findlay-Saunders practises primarily in civil and family disputes, property and probate matters and select criminal matters, with a strong focus on litigation. Known for a confident and solution-oriented approach, she combines sharp advocacy with a practical mindset and is focused on driving matters forward and securing meaningful outcomes.',
      portrait: '/images/team-mylene-portrait.jpg',
      email: 'legalsupport@vlctt.com'
    },
    {
      name: 'Samantha Beharry',
      role: 'Attorney-at-Law',
      practice: 'Property Law, Family Law & Probate',
      bio: 'Samantha Beharry was called to the Bar in 2020 and has developed a diverse practice with particular focus in Property Law and Conveyancing, Family Law including Divorce Proceedings, and Probate and Estate matters. Widely recognised for her efficiency, professionalism and meticulous attention to detail.',
      portrait: '/images/team-samantha-portrait.jpg',
      email: 'legalsupport@vlctt.com'
    }
  ];

  onMount(() => {
    gsap.from('.team-grid-header', {
      opacity: 0,
      y: 30,
      duration: 0.9,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.team-grid-header',
        start: 'top 80%'
      }
    });

    gsap.from('.member-card', {
      opacity: 0,
      y: 50,
      duration: 0.8,
      ease: 'power3.out',
      stagger: 0.12,
      scrollTrigger: {
        trigger: '.team-grid',
        start: 'top 80%'
      }
    });
  });
</script>

<section id="team-grid">
  <div class="section-inner">

    <div class="team-grid-header">
      <div class="section-eyebrow">
        <div class="eyebrow-line"></div>
        <span>Meet the Team</span>
      </div>
      <h2 class="section-title">Expertise you<br />can rely on.</h2>
    </div>

    <div class="team-grid">
      {#each team as member}
        <div class="member-card">
          <div class="member-photo" style="background-image: url('{member.portrait}')">
            <div class="member-photo-overlay"></div>
            <div class="member-practice">{member.practice}</div>
          </div>

          <div class="member-info">
            <div class="member-header">
              <div>
                <h3 class="member-name">{member.name}</h3>
                <p class="member-role">{member.role}</p>
              </div>
              <a href="mailto:{member.email}" class="member-email" aria-label="Email {member.name}">
                <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M7 17L17 7M17 7H7M17 7V17"/>
                </svg>
              </a>
            </div>
            <p class="member-bio">{member.bio}</p>
            <div class="member-footer">
              <a href="mailto:{member.email}" class="member-contact">
                {member.email}
              </a>
            </div>
          </div>
        </div>
      {/each}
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
  .team-grid-header {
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

  /* GRID */
  .team-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 1.5rem;
  }

  /* CARD */
  .member-card {
    background: #E8E1D5;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    transition: transform 0.3s ease;
  }

  .member-card:hover {
    transform: translateY(-4px);
  }

  /* PHOTO */
  .member-photo {
    width: 100%;
    aspect-ratio: 3/2;
    background-size: cover;
    background-position: center top;
    background-color: #2a2a2a;
    position: relative;
    overflow: hidden;
  }

  .member-photo-overlay {
    position: absolute;
    inset: 0;
    background: linear-gradient(
      to top,
      rgba(0,0,0,0.5) 0%,
      transparent 60%
    );
  }

  .member-practice {
    position: absolute;
    bottom: 1.2rem;
    left: 1.2rem;
    font-family: 'Google Sans Flex', sans-serif;
    font-size: 0.65rem;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: rgba(255,255,255,0.7);
    background: rgba(0,0,0,0.3);
    backdrop-filter: blur(4px);
    padding: 0.3rem 0.7rem;
    border-radius: 2px;
  }

  /* INFO */
  .member-info {
    padding: 1.8rem;
    display: flex;
    flex-direction: column;
    gap: 1rem;
    flex: 1;
  }

  .member-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
  }

  .member-name {
    font-family: 'Newsreader', serif;
    font-size: 1.4rem;
    font-weight: 500;
    color: #1A1A1A;
    line-height: 1.1;
    margin-bottom: 0.3rem;
  }

  .member-role {
    font-family: 'Google Sans Flex', sans-serif;
    font-size: 0.7rem;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: #C9A84C;
  }

  .member-email {
    width: 2.2rem;
    height: 2.2rem;
    border: 1px solid rgba(0,0,0,0.12);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    transition: background 0.2s, border-color 0.2s;
  }

  .member-email:hover {
    background: #1A1A1A;
    border-color: #1A1A1A;
  }

  .member-email svg {
    width: 0.8rem;
    height: 0.8rem;
    stroke: #1A1A1A;
    fill: none;
    stroke-width: 2;
    stroke-linecap: round;
    stroke-linejoin: round;
    transition: stroke 0.2s;
  }

  .member-email:hover svg {
    stroke: #F0EBE1;
  }

  .member-bio {
    font-family: 'Google Sans Flex', sans-serif;
    font-size: 0.83rem;
    line-height: 1.8;
    color: #6B6560;
    flex: 1;
  }

  .member-footer {
    border-top: 1px solid rgba(0,0,0,0.08);
    padding-top: 1rem;
  }

  .member-contact {
    font-family: 'Google Sans Flex', sans-serif;
    font-size: 0.75rem;
    color: #9a9189;
    text-decoration: none;
    transition: color 0.2s;
    letter-spacing: 0.02em;
  }

  .member-contact:hover {
    color: #C9A84C;
  }

  /* RESPONSIVE */
  @media (max-width: 768px) {
    section {
      padding: 5rem 0;
    }

    .team-grid {
      grid-template-columns: 1fr;
    }

    .member-photo {
      aspect-ratio: 4/3;
    }
  }
</style>