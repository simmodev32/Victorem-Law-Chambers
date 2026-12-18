<script>
  import Navbar from '$lib/components/Navbar.svelte';
  import Hero from '$lib/components/Hero.svelte';
  import About from '$lib/components/About.svelte';
  import Services from '$lib/components/Services.svelte';
  import HowWeWork from '$lib/components/HowWeWork.svelte';
  import Team from '$lib/components/TeamNoImage.svelte';
  import Testimonials from '$lib/components/Testimonials.svelte';
  import CTA from '$lib/components/CTA.svelte';
  import Footer from '$lib/components/Footer.svelte';
</script>

<svelte:head>
  <meta property="og:url" content="https://www.vlctt.co/" />
</svelte:head>

<Navbar />
<main>
  <Hero />
  <About />
  <Services />
  <HowWeWork />
  <Team />
  <Testimonials />
  <CTA />
</main>
<Footer />

