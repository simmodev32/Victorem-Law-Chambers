<script>
  import { gsap, ScrollTrigger } from '$lib/gsap.js';
  import { onMount } from 'svelte';
  

  const testimonials = [
    {
      quote: 'Victorem didn\'t just handle our restructuring, they owned it. Precise, proactive, and completely unflappable.',
      detail: 'We needed counsel that understood both the legal and commercial dimensions of what we were doing. Victorem delivered on both fronts — thoroughly, precisely, and without a single misstep.',
      name: 'Tracy Ramsaran',
      role: 'CEO, Ramsaran Holdings Ltd.',
      avatar: '/images/testimonial-trevor.jpeg'
    },
    {
      quote: 'When I faced criminal charges I didn\'t understand, Victorem stood by me every step of the way. Their composure in court made all the difference.',
      detail: 'Alicia never once made me feel like a number. She explained every development clearly, prepared me thoroughly, and fought for me with everything she had. The case was dismissed.',
      name: 'Keisha Modeste',
      role: 'Private Client',
      avatar: '/images/testimonial-keisha.jpg'
    },
    {
      quote: 'Marcus guided us through a disputed land purchase that two other firms had given up on. His attention to detail was remarkable.',
      detail: 'We had been told the matter was too complicated to resolve. Marcus disagreed. Within four months he had untangled years of documentation and secured our title. Outstanding work.',
      name: 'Devon & Sheila Baptiste',
      role: 'Property Clients',
      avatar: '/images/testimonial-baptiste.jpg'
    }
  ];

  let active = $state(0);
  let isAnimating = false;
  let videoEl;

  function goTo(i) {
    if (isAnimating || i === active) return;
    isAnimating = true;

    gsap.to('.testimonial-content', {
      opacity: 0,
      y: -20,
      duration: 0.25,
      ease: 'power2.in',
      onComplete: () => {
        active = i;
        gsap.fromTo('.testimonial-content',
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.4,
            ease: 'power3.out',
            onComplete: () => { isAnimating = false; }
          }
        );
      }
    });
  }

  function next() {
    goTo((active + 1) % testimonials.length);
  }

  function prev() {
    goTo((active - 1 + testimonials.length) % testimonials.length);
  }

  onMount(() => {
    gsap.from('.testimonials-header', {
      opacity: 0,
      y: 30,
      duration: 0.9,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.testimonials-header',
        start: 'top 80%'
      }
    });

    gsap.from('.testimonials-body', {
      opacity: 0,
      y: 40,
      duration: 1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.testimonials-body',
        start: 'top 80%'
      }
    });
  });
</script>

<section id="testimonials">
  <div class="section-inner">

    <!-- HEADER -->
    <div class="testimonials-header">
      <div class="section-eyebrow">
        <div class="eyebrow-line"></div>
        <span>Testimonials</span>
      </div>
      <h2 class="section-title">What our clients say.</h2>
    </div>

    <!-- BODY -->
    <div class="testimonials-body">

<!-- LEFT: VIDEO -->
<div class="video-panel">
  <video
    bind:this={videoEl}
    src="/videos/testimonial.mp4"
    muted
    loop
    playsinline
    class="testimonial-video"
  ></video>
  <div class="video-overlay"></div>

    <div class="play-overlay">
      <button class="play-btn" aria-label="Play video">
        <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <polygon points="5,3 19,12 5,21"/>
        </svg>
      </button>
      <span class="play-label">Play Tracy's Video</span>
    </div>

</div>

      <!-- RIGHT: TESTIMONIAL -->
    <div class="testimonial-right">
        <div class="testimonial-content">
            <div class="testimonial-top">
                <div class="quote-mark">"</div>
                <blockquote class="testimonial-quote">
                {testimonials[active].quote}
                </blockquote>
            </div>

            <div class="testimonial-bottom">
                <p class="testimonial-detail">
                {testimonials[active].detail}
                </p>
                <div class="testimonial-author">
                <div
                    class="author-avatar"
                    style="background-image: url('{testimonials[active].avatar}')"
                ></div>
                <div class="author-info">
                    <span class="author-name">{testimonials[active].name}</span>
                    <span class="author-role">{testimonials[active].role}</span>
                </div>
            </div>
          </div>
        </div>
    </div>
  </div>
</section>

<style>
  section {
    background: #F0EBE1;
    padding: 7rem 0;
  }

  .section-inner {
    padding: 0 5vw;
  }

  /* HEADER */
  .testimonials-header {
    margin-bottom: 4rem;
  }

  .section-eyebrow {
    display: flex;
    align-items: center;
    gap: 0.8rem;
    margin-bottom: 1rem;
  }

  .eyebrow-line {
    width: 2rem;
    height: 1px;
    background: #C9A84C;
  }

  .section-eyebrow span {
    font-size: 0.68rem;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    color: #C9A84C;
    font-weight: 500;
    font-family: 'Google Sans Flex', sans-serif;
  }

  .section-title {
    font-family: "Hedvig Letters Serif", serif;
    font-size: clamp(2rem, 3.5vw, 2.6rem);
    font-weight: 500;
    line-height: 1.1;
    color: #1A1A1A;
  }

  /* BODY */
  .testimonials-body {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1rem;
    align-items: stretch;
  }

  /* VIDEO */
.video-panel {
  position: relative;
  width: 100%;
  max-width: 420px;
  border-radius: 8px;
  overflow: hidden;
  aspect-ratio: 3/4;
}

.testimonial-video {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

  .video-overlay {
    position: absolute;
    inset: 0;
    background: linear-gradient(
      to top,
      rgba(.5,.5,.3,0.1) 100%,
      transparent 50%
    );
    pointer-events: none;
  }

  /* RIGHT */
.testimonials-body {
  display: grid;
  grid-template-columns: 420px 1fr;
  gap: 4rem;
  align-items: stretch;
}

.testimonial-right {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 0rem 0;
}

.testimonial-content {
  display: flex;
  flex-direction: column;
  height: 100%;
}

.testimonial-top {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.testimonial-bottom {
  margin-top: auto;
  display: flex;
  flex-direction: column;
  gap: 0;
}

  .quote-mark {
    font-family: 'Newsreader', serif;
    font-size: 3.5rem;
    color: #C9A84C;
    line-height: 0.8;
  }

  .testimonial-quote {
    font-family: "Hedvig Letters Serif", serif;
    font-size: clamp(1.4rem, 2.5vw, 1.8rem);
    font-weight: 500;
    line-height: 1.45;
    color: #1A1A1A;
    font-style: normal;
  }

.testimonial-detail {
  font-family: 'Google Sans Flex', sans-serif;
  font-size: 0.88rem;
  line-height: 1.85;
  color: #6B6560;
  max-width: 36rem;
  padding-bottom: 1.5rem;
}

  /* AUTHOR */
.testimonial-author {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding-top: 1rem;
  border-top: 1px solid rgba(0,0,0,0.08);
}

  .author-avatar {
    width: 3rem;
    height: 3rem;
    border-radius: 50%;
    background-size: cover;
    background-position: center;
    background-color: #c5bdb5;
    flex-shrink: 0;
  }

  .author-info {
    display: flex;
    flex-direction: column;
    gap: 0.2rem;
  }

  .author-name {
    font-family: 'Google Sans Flex', sans-serif;
    font-size: 0.85rem;
    font-weight: 600;
    color: #1A1A1A;
  }

  .author-role {
    font-family: 'Google Sans Flex', sans-serif;
    font-size: 0.72rem;
    color: #C9A84C;
    letter-spacing: 0.06em;
  }

.play-overlay {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1.2rem;
  cursor: pointer;
  background: rgba(0,0,0,0.15);
  transition: background 0.2s;
}

.play-overlay:hover {
  background: rgba(0,0,0,0.25);
}

.play-btn {
  width: 3rem;
  height: 3rem;
  border-radius: 50%;
  background: rgba(255,255,255,0.92);
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: transform 0.2s, background 0.2s;
}

.play-btn:hover {
  transform: scale(1.06);
  background: #fff;
}

.play-btn svg {
  width: 1.4rem;
  height: 1.4rem;
  fill: #1A1A1A;
  margin-left: 0.2rem;
}

.play-label {
  font-family: 'Google Sans Flex', sans-serif;
  font-size: 0.78rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #fff;
}

 @media (max-width: 1024px) {
  .testimonials-body {
    grid-template-columns: 1fr;
    gap: 3rem;
  }
}

@media (max-width: 768px) {
  section {
    padding: 5rem 0;
  }

  .section-inner {
    padding: 0 5vw;
    overflow: hidden;
  }

  .testimonial-quote {
    font-size: 1.3rem;
  }

  .testimonial-right {
    min-height: 60vh;
  }

  }
</style>