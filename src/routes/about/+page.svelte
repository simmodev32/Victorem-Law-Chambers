<script>
  import Navbar from '$lib/components/Navbar.svelte';
  import AboutHero from '$lib/components/about/AboutHero.svelte';
  import OurStory from '$lib/components/about/OurStory.svelte';
  import Values from '$lib/components/about/Values.svelte';
  import Stats from '$lib/components/about/Stats.svelte';
  import CTA from '$lib/components/CTA.svelte';
  import Footer from '$lib/components/Footer.svelte';
</script>

<svelte:head>
  <title>About Us | Victorem Law Chambers</title>
</svelte:head>

<Navbar />
<main>
  <AboutHero />
  <OurStory />
  <Values />
  <Stats />
  <CTA />
</main>
<Footer />