<script>
  import { onMount } from 'svelte';
  import { bookingOpen } from '$lib/stores/booking.js';

  let scrolled = $state(false);
  let visible = $state(true);
  let menuOpen = $state(false);
  let lastY = 0;

  onMount(() => {
    lastY = window.scrollY;

    const onScroll = () => {
      const currentY = window.scrollY;
      scrolled = currentY > 40;
      visible = currentY <= lastY || currentY < 80;
      lastY = currentY;
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  });

  function toggleMenu() {
    menuOpen = !menuOpen;
  }

  function closeMenu() {
    menuOpen = false;
  }
</script>

<nav class:scrolled style="transform: {visible || menuOpen ? 'translateY(0)' : 'translateY(-100%)'}">
  <div class="topbar">
    <span>(868) 276-5329 / 377-5297 &nbsp;|&nbsp; Available Mon–Fri, 8AM–6PM</span>
    <a href="https://maps.google.com/?q=8+Kitchener+Street+Woodbrook+Port+of+Spain+Trinidad" target="_blank" rel="noopener" class="topbar-location">Woodbrook · Sangre Grande · Tunapuna</a>
  </div>

  <div class="navbar-inner">
    <a class="logo" href="/">Victorem<span>.</span></a>

    <ul class="nav-links">
      <li><a href="/about">About Us</a></li>
      <li><a href="/practice-areas">Practice Areas</a></li>
      <li><a href="/team">Our Team</a></li>  
    </ul>

    <button onclick={() => bookingOpen.set(true)} class="nav-cta">Book a Consultation</button>

    <button class="hamburger mobile-only" onclick={toggleMenu} aria-label="Toggle menu">
      <span class:open={menuOpen}></span>
      <span class:open={menuOpen}></span>
      <span class:open={menuOpen}></span>
    </button>
  </div>

  <!-- MOBILE MENU -->
  <div class="mobile-menu" class:open={menuOpen}>
    <ul class="mobile-links">
      <li><a href="/about" onclick={closeMenu}>About Us</a></li>
      <li><a href="/practice-areas" onclick={closeMenu}>Practice Areas</a></li>
      <li><a href="/team" onclick={closeMenu}>Our Team</a></li>
    </ul>
    <button onclick={() => bookingOpen.set(true)} class="mobile-cta">Book a Consultation</button>
    <div class="mobile-menu-footer">
      <span>(868) 276-5329 / 377-5297</span>
      <span>legalsupport@vlctt.com</span>
    </div>
  </div>
</nav>

<!-- BACKDROP -->
{#if menuOpen}
  <div class="backdrop" onclick={closeMenu}></div>
{/if}

<style>
  nav {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    z-index: 100;
    transition: transform 0.35s ease, box-shadow 0.3s;
  }

  .topbar {
    background: #E8E1D7;
    padding: 0.55rem 5vw;
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 0.72rem;
    color: #888;
    letter-spacing: 0.04em;
  }

  nav.scrolled .topbar {
    display: none;
  }

  .topbar-location {
  color: #888;
  text-decoration: none;
  transition: color 0.2s;
}

.topbar-location:hover {
  color: #C9A84C;
}

  .navbar-inner {
    background: #F0EBE1;
    padding: 1.2rem 5vw;
    display: flex;
    align-items: center;
    justify-content: space-between;
    transition: padding 0.3s, background 0.3s, box-shadow 0.3s;
  }

  nav.scrolled .navbar-inner {
    padding: 0.85rem 5vw;
    background: rgba(240,235,225,0.96);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    box-shadow: 0 1px 0 rgba(201,168,76,0.15);
  }

  .logo {
    font-family: 'Newsreader', serif;
    font-size: 1.2rem;
    font-weight: 400;
    letter-spacing: 0.12em;
    color: #1A1A1A;
    text-decoration: none;
    text-transform: uppercase;
  }

  .logo span {
    color: #C9A84C;
  }

  .nav-links {
    display: flex;
    gap: 2.4rem;
    list-style: none;
  }

  .nav-links a {
    color: #555;
    text-decoration: none;
    font-size: 0.8rem;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    transition: color 0.2s;
  }

  .nav-links a:hover {
    color: #1A1A1A;
  }

  .nav-cta {
    background: transparent;
    border: 1px solid #C9A84C;
    color: #C9A84C;
    padding: 0.65rem 1.6rem;
    font-size: 0.76rem;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    text-decoration: none;
    transition: background 0.2s, color 0.2s;
  }

  .nav-cta:hover {
    background: #C9A84C;
    color: #1A1A1A;
  }

  /* HAMBURGER */
  .hamburger {
    display: none;
    flex-direction: column;
    gap: 5px;
    background: none;
    border: none;
    cursor: pointer;
    padding: 4px;
    z-index: 101;
  }

  .hamburger span {
    display: block;
    width: 24px;
    height: 1.5px;
    background: #1A1A1A;
    transition: transform 0.3s ease, opacity 0.3s ease;
    transform-origin: center;
  }

  .hamburger span.open:nth-child(1) {
    transform: translateY(6.5px) rotate(45deg);
  }

  .hamburger span.open:nth-child(2) {
    opacity: 0;
    transform: scaleX(0);
  }

  .hamburger span.open:nth-child(3) {
    transform: translateY(-6.5px) rotate(-45deg);
  }

  /* MOBILE MENU */
  .mobile-menu {
    background: #F0EBE1;
    overflow: hidden;
    max-height: 0;
    transition: max-height 0.4s ease, padding 0.3s ease;
    padding: 0 5vw;
    border-top: 1px solid transparent;
  }

  .mobile-menu.open {
    max-height: 100vh;
    padding: 2rem 5vw 2.5rem;
    border-top: 1px solid rgba(0,0,0,0.06);
  }

  .mobile-links {
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 0;
    margin-bottom: 2rem;
  }

  .mobile-links li {
    border-bottom: 1px solid rgba(0,0,0,0.06);
  }

  .mobile-links a {
    display: block;
    padding: 1rem 0;
    font-family: 'Newsreader', serif;
    font-size: 1.4rem;
    font-weight: 400;
    color: #1A1A1A;
    text-decoration: none;
    letter-spacing: 0.02em;
    transition: color 0.2s;
  }

  .mobile-links a:hover {
    color: #C9A84C;
  }

  .mobile-cta {
    display: inline-block;
    background: #1A1A1A;
    color: #F0EBE1;
    padding: 0.9rem 2rem;
    font-family: 'Google Sans Flex', sans-serif;
    font-size: 0.78rem;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    text-decoration: none;
    border-radius: 4px;
    margin-bottom: 2rem;
    transition: background 0.2s;
  }

  .mobile-cta:hover {
    background: #333;
  }

  .mobile-menu-footer {
    display: flex;
    flex-direction: column;
    gap: 0.3rem;
  }

  .mobile-menu-footer span {
    font-family: 'Google Sans Flex', sans-serif;
    font-size: 0.75rem;
    color: #9a9189;
    letter-spacing: 0.04em;
  }

  /* BACKDROP */
  .backdrop {
    position: fixed;
    inset: 0;
    z-index: 99;
    background: rgba(0,0,0,0.2);
    backdrop-filter: blur(2px);
  }

  /* SHOW/HIDE */
  .desktop-only { display: block; }
  .mobile-only { display: none; }

    @media (max-width: 1024px) {
    .nav-links { display: none; }
    .desktop-only { display: none; }
    .mobile-only { display: flex; }
    .hamburger { display: flex; }
    .nav-cta { display: none;}
  }

  @media (max-width: 768px) {
    .topbar { display: none; }
    .nav-links { display: none; }
    .desktop-only { display: none; }
    .mobile-only { display: flex; }
    .hamburger { display: flex; }
  }
</style>