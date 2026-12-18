<script>
  import Navbar from '$lib/components/Navbar.svelte';
  import PracticeHero from '$lib/components/practice-areas/PracticeHero.svelte';
  import PracticeTabs from '$lib/components/practice-areas/PracticeTabs.svelte';
  import CTA from '$lib/components/CTA.svelte';
  import Footer from '$lib/components/Footer.svelte';
</script>

<svelte:head>
  <title>Practice Areas | Victorem Law Chambers</title>
  <meta name="description" content="Explore Victorem Law Chambers' practice areas — corporate & commercial law, property law, family law, criminal defence, and wills, trusts & estate planning." />
  <meta property="og:title" content="Practice Areas | Victorem Law Chambers" />
  <meta property="og:description" content="Explore Victorem Law Chambers' practice areas — corporate & commercial law, property law, family law, criminal defence, and wills, trusts & estate planning." />
  <meta property="og:url" content="https://www.vlctt.co/practice-areas" />
  <link rel="canonical" href="https://www.vlctt.co/practice-areas" />
</svelte:head>

<Navbar />
<main>
  <PracticeHero />
  <PracticeTabs />
  <CTA />
</main>
<Footer />