<script>
  import { gsap, ScrollTrigger } from '$lib/gsap.js';
  import { onMount } from 'svelte';

  onMount(() => {
    gsap.from('.footer-top', {
      opacity: 0,
      y: 30,
      duration: 0.9,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.footer-top',
        start: 'top 90%'
      }
    });
  });

  const currentYear = new Date().getFullYear();
</script>

<footer>
  <div class="footer-top">
    <div class="footer-brand">
      <a class="logo" href="/">Victorem<span>.</span></a>
      <p class="footer-tagline">
        Legal counsel rooted in integrity, precision, and an unwavering commitment to justice in Trinidad and Tobago.
      </p>
      <div class="footer-contact">
        <a href="tel:8682765329">(868) 276-5329 / 377-5297</a>
        <a href="mailto:legalsupport@vlctt.com">legalsupport@vlctt.com</a>
        <span>Mon–Fri, 8AM–4PM</span>
        <a href="https://www.google.com/maps/place/Kitchener+Street,+Port+of+Spain/@10.6603185,-61.5212842,17z/data=!3m1!4b1!4m6!3m5!1s0x8c36080937e24585:0xc0b9b8448f13604d!8m2!3d10.6603185!4d-61.5187093!16s%2Fg%2F1hc2b1vmm?entry=ttu&g_ep=EgoyMDI2MDYyOS4wIKXMDSoASAFQAw%3D%3D" target="_blank" rel="noopener">No. 8 Kitchener Street, Woodbrook, POS</a>
        <a href="https://maps.google.com/?q=3+Brierley+Street+Sangre+Grande+Trinidad" target="_blank" rel="noopener">No. 3 Brierley Street, Sangre Grande</a>
        <a href="https://maps.google.com/?q=2+Cemetery+Street+Tunapuna+Trinidad" target="_blank" rel="noopener">No. 2 Cemetery Street, Tunapuna</a>
      </div>
    </div>

    <div class="footer-cols">
      <div class="footer-col">
        <h4>Practice Areas</h4>
        <ul>
          <li><a href="/practice-areas">Corporate & Commercial Law</a></li>
          <li><a href="/practice-areas">Property Law</a></li>
          <li><a href="/practice-areas">Estate & Probate</a></li>
          <li><a href="/practice-areas">Family Law</a></li>
          <li><a href="/practice-areas">Civil Litigation</a></li>
          <li><a href="/practice-areas">Intellectual Property</a></li>
        </ul>
      </div>

      <div class="footer-col">
        <h4>Company</h4>
        <ul>
          <li><a href="/about">About Us</a></li>
          <li><a href="/team">Our Team</a></li>
          <li><a href="#services">Our Services</a></li>

        </ul>
      </div>

      <div class="footer-col">
        <h4>Connect</h4>
        <ul>
          <li>
            <a href="https://www.instagram.com/victoremlawchambers/" target="_blank" rel="noopener">
              <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
              </svg>
              Facebook
            </a>
          </li>
          <li>
            <a href="#" target="_blank" rel="noopener">
              <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
              </svg>
              Instagram
            </a>
          </li>
          <li>
            <a href="#" target="_blank" rel="noopener">
              <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
                <rect x="2" y="9" width="4" height="12"/>
                <circle cx="4" cy="4" r="2"/>
              </svg>
              LinkedIn
            </a>
          </li>
        </ul>
      </div>
    </div>
  </div>

  <div class="footer-bottom">
    <p>© {currentYear} Victorem Law Chambers. All rights reserved.</p>
    <div class="footer-legal">
      <a href="https://www.instagram.com/simmooo32/">Developed by Keagan Simmons</a>

    </div>
  </div>
</footer>

<style>
  footer {
    background: #F0EBE1;
    padding: 5rem 5vw 2.5rem;
  }

  /* TOP */
  .footer-top {
    display: grid;
    grid-template-columns: 1.2fr 1fr;
    gap: 6rem;
    padding-bottom: 4rem;
    border-bottom: 1px solid rgba(0,0,0,0.08);
    margin-bottom: 2rem;
  }

  /* BRAND */
  .footer-brand {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
  }

  .logo {
    font-family: 'Newsreader', serif;
    font-size: 1.4rem;
    font-weight: 400;
    letter-spacing: 0.12em;
    color: #1A1A1A;
    text-decoration: none;
    text-transform: uppercase;
    display: inline-block;
  }

  .logo span {
    color: #C9A84C;
  }

  .footer-tagline {
    font-family: 'Google Sans Flex', sans-serif;
    font-size: 0.83rem;
    line-height: 1.8;
    color: #6B6560;
    max-width: 32ch;
  }

  .footer-contact {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }

  .footer-contact a,
  .footer-contact span {
    font-family: 'Google Sans Flex', sans-serif;
    font-size: 0.78rem;
    color: #9a9189;
    text-decoration: none;
    letter-spacing: 0.02em;
    transition: color 0.2s;
  }

  .footer-contact a:hover {
    color: #C9A84C;
  }

  /* COLS */
  .footer-cols {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 2rem;
  }

  .footer-col h4 {
    font-family: 'Google Sans Flex', sans-serif;
    font-size: 0.65rem;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    color: #C9A84C;
    font-weight: 500;
    margin-bottom: 1.4rem;
  }

  .footer-col ul {
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 0.8rem;
  }

  .footer-col ul a {
    font-family: 'Google Sans Flex', sans-serif;
    font-size: 0.8rem;
    color: #9a9189;
    text-decoration: none;
    transition: color 0.2s;
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }

  .footer-col ul a:hover {
    color: #1A1A1A;
  }

  .footer-col ul svg {
    width: 0.85rem;
    height: 0.85rem;
    stroke: #9a9189;
    fill: none;
    stroke-width: 2;
    stroke-linecap: round;
    stroke-linejoin: round;
    flex-shrink: 0;
    transition: stroke 0.2s;
  }

  .footer-col ul a:hover svg {
    stroke: #1A1A1A;
  }

  /* BOTTOM */
  .footer-bottom {
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 1rem;
  }

  .footer-bottom p {
    font-family: 'Google Sans Flex', sans-serif;
    font-size: 0.72rem;
    color: rgba(0,0,0,0.25);
    letter-spacing: 0.04em;
  }

  .footer-legal {
    display: flex;
    gap: 1.5rem;
  }

  .footer-legal a {
    font-family: 'Google Sans Flex', sans-serif;
    font-size: 0.72rem;
    color: rgba(0,0,0,0.25);
    text-decoration: none;
    transition: color 0.2s;
  }

  .footer-legal a:hover {
    color: #C9A84C;
  }

  /* RESPONSIVE */
  @media (max-width: 1024px) {
    .footer-top {
      grid-template-columns: 1fr;
      gap: 3rem;
    }

    .footer-cols {
      grid-template-columns: repeat(3, 1fr);
    }
  }

  @media (max-width: 768px) {
    footer {
      padding: 4rem 5vw 2rem;
    }

    .footer-cols {
      grid-template-columns: 1fr 1fr;
      gap: 2.5rem;
    }

    .footer-bottom {
      flex-direction: column;
      align-items: flex-start;
      gap: 0.8rem;
    }
  }

  @media (max-width: 480px) {
    .footer-cols {
      grid-template-columns: 1fr;
    }
  }
</style>