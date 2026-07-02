<script>
  import { onMount } from 'svelte'
  import { site, nav, contact } from '$lib/site.config.js'

  let scrolled = $state(false)
  let visible  = $state(true)
  let lastY    = 0

  onMount(() => {
    lastY = window.scrollY

    const onScroll = () => {
      const currentY = window.scrollY
      scrolled = currentY > 40
      visible  = currentY <= lastY || currentY < 80
      lastY    = currentY
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  })
</script>

<nav class:scrolled style="transform: {visible ? 'translateY(0)' : 'translateY(-100%)'}">

  <div class="topbar">
    <span>{contact.phone} &nbsp;|&nbsp; {contact.hours}</span>
    <span>{contact.address}</span>
  </div>

  <div class="navbar-inner">
    <a class="logo" href="/">{site.logo}<span>.</span></a>

    <ul class="nav-links">
      {#each nav.links as link}
        <li><a href={link.href}>{link.label}</a></li>
      {/each}
    </ul>

    <a href={nav.cta.href} class="nav-cta">{nav.cta.label}</a>
  </div>

</nav>

<style>
  nav {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    z-index: var(--z-nav);
    transition: transform 0.35s ease, box-shadow 0.3s;
  }

  .topbar {
    background: var(--color-bg-alt);
    padding: 0.55rem 5vw;
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: var(--size-xs);
    color: var(--color-text-muted);
    letter-spacing: var(--tracking-wide);
    font-family: var(--font-ui);
  }

  nav.scrolled .topbar {
    display: none;
  }

  .navbar-inner {
    background: var(--color-bg);
    padding: 1.2rem 5vw;
    display: flex;
    align-items: center;
    justify-content: space-between;
    transition: padding 0.3s, background 0.3s, box-shadow 0.3s;
  }

  nav.scrolled .navbar-inner {
    padding: 0.85rem 5vw;
    background: color-mix(in srgb, var(--color-bg) 96%, transparent);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    box-shadow: 0 1px 0 color-mix(in srgb, var(--color-accent) 15%, transparent);
  }

  .logo {
    font-family: var(--font-heading);
    font-size: 1.2rem;
    font-weight: var(--weight-regular);
    letter-spacing: var(--tracking-caps);
    color: var(--color-text);
    text-decoration: none;
    text-transform: uppercase;
  }

  .logo span {
    color: var(--color-accent);
  }

  .nav-links {
    display: flex;
    gap: 2.4rem;
    list-style: none;
  }

  .nav-links a {
    color: var(--color-text-muted);
    text-decoration: none;
    font-family: var(--font-ui);
    font-size: var(--size-xs);
    letter-spacing: var(--tracking-wide);
    text-transform: uppercase;
    transition: color var(--duration-fast) var(--ease-out);
  }

  .nav-links a:hover {
    color: var(--color-text);
  }

  .nav-cta {
    background: transparent;
    border: 1px solid var(--color-accent);
    color: var(--color-accent);
    padding: 0.65rem 1.6rem;
    font-family: var(--font-ui);
    font-size: var(--size-xs);
    letter-spacing: var(--tracking-caps);
    text-transform: uppercase;
    text-decoration: none;
    transition:
      background var(--duration-fast) var(--ease-out),
      color var(--duration-fast) var(--ease-out);
  }

  .nav-cta:hover {
    background: var(--color-accent);
    color: var(--color-text-on-accent);
  }

  @media (max-width: 768px) {
    .topbar    { display: none; }
    .nav-links { display: none; }
    .navbar-inner { padding: 1rem 5vw; }
  }
</style>