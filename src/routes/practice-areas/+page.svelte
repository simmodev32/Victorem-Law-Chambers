<script>
  import Navbar from '$lib/components/Navbar.svelte';
  import PracticeHero from '$lib/components/practice-areas/PracticeHero.svelte';
  import PracticeTabs from '$lib/components/practice-areas/PracticeTabs.svelte';
  import CTA from '$lib/components/CTA.svelte';
  import Footer from '$lib/components/Footer.svelte';
</script>

<svelte:head>
  <title>Practice Areas | Victorem Law Chambers</title>
</svelte:head>

<Navbar />
<main>
  <PracticeHero />
  <PracticeTabs />
  <CTA />
</main>
<Footer />