<script>
  import Navbar from '$lib/components/Navbar.svelte';
  import TeamHero from '$lib/components/team/TeamHeroNoImage.svelte';
  import TeamGrid from '$lib/components/team/TeamGridNoImage.svelte';
  import CTA from '$lib/components/CTA.svelte';
  import Footer from '$lib/components/Footer.svelte';
</script>

<svelte:head>
  <title>Our Team | Victorem Law Chambers</title>
  <meta name="description" content="Meet the attorneys of Victorem Law Chambers — experienced legal counsel across corporate, property, family, and criminal law in Trinidad and Tobago." />
  <meta property="og:title" content="Our Team | Victorem Law Chambers" />
  <meta property="og:description" content="Meet the attorneys of Victorem Law Chambers — experienced legal counsel across corporate, property, family, and criminal law in Trinidad and Tobago." />
  <meta property="og:url" content="https://www.vlctt.co/team" />
  <link rel="canonical" href="https://www.vlctt.co/team" />
</svelte:head>

<Navbar />
<main>
  <TeamHero />
  <TeamGrid />
  <CTA />
</main>
<Footer />