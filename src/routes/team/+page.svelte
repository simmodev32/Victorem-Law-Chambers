<script>
  import Navbar from '$lib/components/Navbar.svelte';
  import TeamHero from '$lib/components/team/TeamHeroNoImage.svelte';
  import TeamGrid from '$lib/components/team/TeamGridNoImage.svelte';
  import CTA from '$lib/components/CTA.svelte';
  import Footer from '$lib/components/Footer.svelte';
</script>

<svelte:head>
  <title>Our Team | Victorem Law Chambers</title>
</svelte:head>

<Navbar />
<main>
  <TeamHero />
  <TeamGrid />
  <CTA />
</main>
<Footer />