<script>
  let scrolled = $state(false);

  $effect(() => {
    const onScroll = () => {
      scrolled = window.scrollY > 40;
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  });
</script>

<nav class:scrolled>
  <div class="topbar">
    <span>(868) 622-8100 &nbsp;|&nbsp; Available Mon–Fri, 8AM–6PM</span>
    <span>Port of Spain, Trinidad</span>
  </div>

  <div class="navbar-inner">
    <a class="logo" href="/">Victorem<span>.</span></a>

    <ul class="nav-links">
      <li><a href="#about">About Us</a></li>
      <li><a href="#services">Services</a></li>
      <li><a href="#how-we-work">Our Process</a></li>
      <li><a href="#team">Our Team</a></li>
    </ul>

    <a href="#cta" class="nav-cta">Book a Consultation</a>
  </div>
</nav>

<style>
  nav {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    z-index: 100;
    transition: background 0.3s, box-shadow 0.3s;
  }

.navbar-inner {
  background: #F0EBE1;
  padding: 1.2rem 5vw;
  display: flex;
  align-items: center;
  justify-content: space-between;
  transition: padding 0.3s;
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

    nav.scrolled .navbar-inner {
    background: rgba(240,235,225,0.96);
    backdrop-filter: blur(12px);
    box-shadow: 0 1px 0 rgba(201,168,76,0.15);
    }

.logo {
  font-family: 'Newsreader', serif;  font-size: 1.2rem;
  font-weight: 400;
  letter-spacing: 0.12em;
  color: #1A1A1A;
  text-decoration: none;
  text-transform: uppercase;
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

  .logo span {
    color: var(--gold);
  }

  .nav-links {
    display: flex;
    gap: 2.4rem;
    list-style: none;
  }


  .nav-cta {
    background: transparent;
    border: 1px solid var(--gold);
    color: var(--gold);
    padding: 0.65rem 1.6rem;
    font-size: 0.76rem;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    text-decoration: none;
    transition: background 0.2s, color 0.2s;
  }

  .nav-cta:hover {
    background: var(--gold);
    color: var(--black);
  }

  @media (max-width: 768px) {
    .topbar { display: none; }
    .nav-links { display: none; }

    .navbar-inner {
      padding: 1rem 5vw;
    }
  }
</style>