<script>
  import { gsap } from '$lib/gsap.js';
  import { onMount } from 'svelte';
  import { bookingOpen } from '$lib/stores/booking.js';

  // SLOTS
  const SLOTS = [
    '8:00 AM', '8:45 AM', '9:30 AM', '10:15 AM',
    '11:00 AM', '11:45 AM', '12:30 PM', '1:15 PM',
    '2:00 PM', '2:45 PM', '3:30 PM'
  ];

  const MATTERS = [
    'Corporate & Commercial Law',
    'Property Law',
    'Estate & Probate',
    'Family Law',
    'Civil Litigation',
    'Intellectual Property',
    'General Enquiry'
  ];

  // STEPS
  let step = $state(1); // 1: date, 2: time, 3: details, 4: success

  // FORM STATE
  let selectedDate = $state('');
  let selectedTime = $state('');
  let name = $state('');
  let email = $state('');
  let phone = $state('');
  let matter = $state('');
  let error = $state('');
  let loading = $state(false);

  // CALENDAR STATE
  let currentMonth = $state(new Date().getMonth());
  let currentYear = $state(new Date().getFullYear());

  // computed calendar days
  function getCalendarDays(month, year) {
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const days = [];

    // leading empty cells
    for (let i = 0; i < firstDay; i++) {
      days.push(null);
    }
    for (let d = 1; d <= daysInMonth; d++) {
      days.push(d);
    }
    return days;
  }

  function isDisabled(day) {
    if (!day) return true;
    const date = new Date(currentYear, currentMonth, day);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1);
    const dayOfWeek = date.getDay();
    // no past dates, no same day, no weekends
    return date < tomorrow || dayOfWeek === 0 || dayOfWeek === 6;
  }

  function selectDate(day) {
    if (isDisabled(day)) return;
    const month = String(currentMonth + 1).padStart(2, '0');
    const d = String(day).padStart(2, '0');
    selectedDate = `${currentYear}-${month}-${d}`;
    selectedTime = '';
  }

  function isSelected(day) {
    if (!day) return false;
    const month = String(currentMonth + 1).padStart(2, '0');
    const d = String(day).padStart(2, '0');
    return selectedDate === `${currentYear}-${month}-${d}`;
  }

  function prevMonth() {
    if (currentMonth === 0) {
      currentMonth = 11;
      currentYear--;
    } else {
      currentMonth--;
    }
  }

  function nextMonth() {
    if (currentMonth === 11) {
      currentMonth = 0;
      currentYear++;
    } else {
      currentMonth++;
    }
  }

  function formatSelectedDate(dateStr) {
    if (!dateStr) return '';
    const d = new Date(dateStr + 'T00:00:00');
    return d.toLocaleDateString('en-TT', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    });
  }

  function canGoNext() {
    if (step === 1) return !!selectedDate;
    if (step === 2) return !!selectedTime;
    if (step === 3) return !!name && !!email && !!phone && !!matter;
    return false;
  }

  function goNext() {
    if (!canGoNext()) return;
    animateStep(() => { step++; error = ''; });
  }

  function goBack() {
    animateStep(() => { step--; error = ''; });
  }

  function animateStep(fn) {
    gsap.to('.modal-step', {
      opacity: 0,
      x: -20,
      duration: 0.2,
      ease: 'power2.in',
      onComplete: () => {
        fn();
        requestAnimationFrame(() => {
          gsap.fromTo('.modal-step',
            { opacity: 0, x: 20 },
            { opacity: 1, x: 0, duration: 0.3, ease: 'power3.out' }
          );
        });
      }
    });
  }

  async function submit() {
    if (!canGoNext()) return;
    loading = true;
    error = '';

    try {
      const res = await fetch('/api/booking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, phone, matter, date: selectedDate, time: selectedTime })
      });

      const data = await res.json();

      if (!res.ok) {
        error = data.error || 'Something went wrong. Please try again.';
        loading = false;
        return;
      }

      animateStep(() => { step = 4; });
    } catch (e) {
      error = 'Network error. Please check your connection and try again.';
    } finally {
      loading = false;
    }
  }

  function close() {
    gsap.to('.modal-inner', {
      opacity: 0,
      y: 20,
      duration: 0.25,
      ease: 'power2.in',
      onComplete: () => {
        bookingOpen.set(false);
        // reset after close
        setTimeout(() => {
          step = 1;
          selectedDate = '';
          selectedTime = '';
          name = '';
          email = '';
          phone = '';
          matter = '';
          error = '';
        }, 300);
      }
    });
  }

  function handleKeydown(e) {
    if (e.key === 'Escape') close();
  }

  $effect(() => {
    if ($bookingOpen) {
      document.body.style.overflow = 'hidden';
      requestAnimationFrame(() => {
        gsap.fromTo('.modal-inner',
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.35, ease: 'power3.out' }
        );
      });
    } else {
      document.body.style.overflow = '';
    }
  });

  onMount(() => {
    return () => { document.body.style.overflow = ''; };
  });

  const MONTH_NAMES = [
    'January','February','March','April','May','June',
    'July','August','September','October','November','December'
  ];

  const DAY_NAMES = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
</script>

<svelte:window onkeydown={handleKeydown} />

{#if $bookingOpen}
  <div class="modal-backdrop" onclick={close}>
    <div class="modal-inner" onclick={(e) => e.stopPropagation()}>

      <!-- HEADER -->
      <div class="modal-header">
        <div class="modal-header-left">
          <span class="modal-eyebrow">Victorem Law Chambers</span>
          <h2 class="modal-title">Book a Consultation</h2>
        </div>
        <div class="modal-header-right">
          <div class="step-indicators">
            {#each [1,2,3] as s}
              <div class="step-dot" class:active={step >= s} class:current={step === s}></div>
            {/each}
          </div>
          <button class="modal-close" onclick={close} aria-label="Close">
            <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M18 6L6 18M6 6l12 12"/>
            </svg>
          </button>
        </div>
      </div>

      <!-- BODY -->
      <div class="modal-body">

        <!-- STEP 1: DATE -->
        {#if step === 1}
          <div class="modal-step">
            <div class="step-label">Step 1 of 3 — Select a Date</div>

            <div class="calendar">
              <div class="calendar-nav">
                <button class="cal-nav-btn" onclick={prevMonth}>
                  <svg viewBox="0 0 24 24"><path d="M15 18l-6-6 6-6"/></svg>
                </button>
                <span class="cal-month">{MONTH_NAMES[currentMonth]} {currentYear}</span>
                <button class="cal-nav-btn" onclick={nextMonth}>
                  <svg viewBox="0 0 24 24"><path d="M9 18l6-6-6-6"/></svg>
                </button>
              </div>

              <div class="cal-grid-header">
                {#each DAY_NAMES as d}
                  <span>{d}</span>
                {/each}
              </div>

              <div class="cal-grid">
                {#each getCalendarDays(currentMonth, currentYear) as day}
                  <button
                    class="cal-day"
                    class:disabled={isDisabled(day)}
                    class:selected={isSelected(day)}
                    class:empty={!day}
                    onclick={() => selectDate(day)}
                    disabled={isDisabled(day)}
                  >
                    {day ?? ''}
                  </button>
                {/each}
              </div>
            </div>

            {#if selectedDate}
              <p class="selected-label">
                <svg viewBox="0 0 24 24"><path d="M20 6L9 17l-5-5"/></svg>
                {formatSelectedDate(selectedDate)}
              </p>
            {/if}
          </div>

        <!-- STEP 2: TIME -->
        {:else if step === 2}
          <div class="modal-step">
            <div class="step-label">Step 2 of 3 — Select a Time</div>
            <p class="step-sub">{formatSelectedDate(selectedDate)}</p>

            <div class="slots-grid">
              {#each SLOTS as slot}
                <button
                  class="slot-btn"
                  class:selected={selectedTime === slot}
                  onclick={() => selectedTime = slot}
                >
                  {slot}
                </button>
              {/each}
            </div>

            <p class="slots-note">All times are in Atlantic Standard Time (AST, UTC−4). Sessions are 45 minutes.</p>
          </div>

        <!-- STEP 3: DETAILS -->
        {:else if step === 3}
          <div class="modal-step">
            <div class="step-label">Step 3 of 3 — Your Details</div>
            <p class="step-sub">{formatSelectedDate(selectedDate)} at {selectedTime}</p>

            <div class="form-grid">
              <div class="form-field">
                <label for="name">Full Name</label>
                <input id="name" type="text" bind:value={name} placeholder="John Smith" />
              </div>
              <div class="form-field">
                <label for="email">Email Address</label>
                <input id="email" type="email" bind:value={email} placeholder="john@email.com" />
              </div>
              <div class="form-field">
                <label for="phone">Phone Number</label>
                <input id="phone" type="tel" bind:value={phone} placeholder="(868) 000-0000" />
              </div>
              <div class="form-field">
                <label for="matter">Nature of Matter</label>
                <select id="matter" bind:value={matter}>
                  <option value="" disabled selected>Select a practice area</option>
                  {#each MATTERS as m}
                    <option value={m}>{m}</option>
                  {/each}
                </select>
              </div>
            </div>

            {#if error}
              <p class="form-error">{error}</p>
            {/if}
          </div>

        <!-- STEP 4: SUCCESS -->
        {:else if step === 4}
          <div class="modal-step success-step">
            <div class="success-icon">
              <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <circle cx="12" cy="12" r="10"/>
                <path d="M8 12l3 3 5-6"/>
              </svg>
            </div>
            <h3 class="success-title">Consultation Confirmed</h3>
            <p class="success-sub">
              Thank you, {name}. Your consultation has been booked for<br />
              <strong>{formatSelectedDate(selectedDate)} at {selectedTime}</strong>.
            </p>
            <p class="success-note">
              A confirmation email has been sent to <strong>{email}</strong>. A member of our team will be in touch shortly to confirm the arrangement.
            </p>
            <button class="success-close" onclick={close}>Close</button>
          </div>
        {/if}

      </div>

      <!-- FOOTER NAV -->
      {#if step < 4}
        <div class="modal-footer">
          {#if step > 1}
            <button class="btn-back" onclick={goBack}>← Back</button>
          {:else}
            <div></div>
          {/if}

          {#if step < 3}
            <button class="btn-next" onclick={goNext} disabled={!canGoNext()}>
              Continue →
            </button>
          {:else}
            <button class="btn-next" onclick={submit} disabled={!canGoNext() || loading}>
              {loading ? 'Sending...' : 'Confirm Booking'}
            </button>
          {/if}
        </div>
      {/if}

    </div>
  </div>
{/if}

<style>
  .modal-backdrop {
    position: fixed;
    inset: 0;
    z-index: 200;
    background: rgba(10,8,6,0.65);
    backdrop-filter: blur(6px);
    -webkit-backdrop-filter: blur(6px);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 2rem;
  }

  .modal-inner {
    background: #F0EBE1;
    width: 100%;
    max-width: 560px;
    max-height: 90vh;
    display: flex;
    flex-direction: column;
    border-radius: 8px;
    overflow: hidden;
    box-shadow: 0 24px 80px rgba(0,0,0,0.3);
  }

  /* HEADER */
  .modal-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1.5rem 2rem;
    border-bottom: 1px solid rgba(0,0,0,0.08);
    flex-shrink: 0;
    background: #F0EBE1;
  }

  .modal-header-right {
    display: flex;
    align-items: center;
    gap: 1rem;
  }

  .step-indicators {
    display: flex;
    gap: 0.4rem;
    align-items: center;
  }

  .step-dot {
    width: 0.4rem;
    height: 0.4rem;
    border-radius: 50%;
    background: rgba(0,0,0,0.15);
    transition: background 0.3s, transform 0.3s;
  }

  .step-dot.active {
    background: #C9A84C;
  }

  .step-dot.current {
    transform: scale(1.4);
  }

  .modal-eyebrow {
    font-family: 'Google Sans Flex', sans-serif;
    font-size: 0.62rem;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    color: #C9A84C;
    font-weight: 500;
    display: block;
    margin-bottom: 0.3rem;
  }

  .modal-title {
    font-family: 'Newsreader', serif;
    font-size: 1.3rem;
    font-weight: 500;
    color: #1A1A1A;
    line-height: 1;
  }

  .modal-close {
    width: 2rem;
    height: 2rem;
    border: 1px solid rgba(0,0,0,0.12);
    border-radius: 50%;
    background: none;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: background 0.2s, border-color 0.2s;
    flex-shrink: 0;
  }

  .modal-close:hover { background: #1A1A1A; border-color: #1A1A1A; }
  .modal-close svg {
    width: 0.85rem;
    height: 0.85rem;
    stroke: #1A1A1A;
    fill: none;
    stroke-width: 2;
    stroke-linecap: round;
    transition: stroke 0.2s;
  }
  .modal-close:hover svg { stroke: #F0EBE1; }

  /* BODY */
  .modal-body {
    flex: 1;
    overflow-y: auto;
    padding: 2rem;
  }

  .modal-step {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
  }

  .step-label {
    font-family: 'Google Sans Flex', sans-serif;
    font-size: 0.68rem;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: #C9A84C;
    font-weight: 500;
  }

  .step-sub {
    font-family: 'Newsreader', serif;
    font-size: 1.1rem;
    color: #1A1A1A;
    margin-top: -0.5rem;
  }

  /* CALENDAR */
  .calendar {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }

  .calendar-nav {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .cal-month {
    font-family: 'Newsreader', serif;
    font-size: 1.1rem;
    font-weight: 500;
    color: #1A1A1A;
  }

  .cal-nav-btn {
    width: 2rem;
    height: 2rem;
    border: 1px solid rgba(0,0,0,0.12);
    border-radius: 50%;
    background: none;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: background 0.2s;
  }

  .cal-nav-btn:hover { background: rgba(0,0,0,0.06); }

  .cal-nav-btn svg {
    width: 0.9rem;
    height: 0.9rem;
    stroke: #1A1A1A;
    fill: none;
    stroke-width: 2;
    stroke-linecap: round;
    stroke-linejoin: round;
  }

  .cal-grid-header {
    display: grid;
    grid-template-columns: repeat(7, 1fr);
    text-align: center;
  }

  .cal-grid-header span {
    font-family: 'Google Sans Flex', sans-serif;
    font-size: 0.65rem;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: #9a9189;
    padding: 0.4rem 0;
  }

  .cal-grid {
    display: grid;
    grid-template-columns: repeat(7, 1fr);
    gap: 0.25rem;
  }

  .cal-day {
    aspect-ratio: 1;
    border: none;
    background: none;
    border-radius: 50%;
    font-family: 'Google Sans Flex', sans-serif;
    font-size: 0.82rem;
    color: #1A1A1A;
    cursor: pointer;
    transition: background 0.15s, color 0.15s;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .cal-day:hover:not(.disabled):not(.empty) {
    background: rgba(201,168,76,0.15);
  }

  .cal-day.selected {
    background: #C9A84C;
    color: #1A1A1A;
    font-weight: 600;
  }

  .cal-day.disabled {
    color: rgba(0,0,0,0.2);
    cursor: default;
  }

  .cal-day.empty {
    cursor: default;
  }

  .selected-label {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-family: 'Google Sans Flex', sans-serif;
    font-size: 0.82rem;
    color: #1A1A1A;
    font-weight: 500;
  }

  .selected-label svg {
    width: 1rem;
    height: 1rem;
    stroke: #C9A84C;
    fill: none;
    stroke-width: 2.5;
    stroke-linecap: round;
    stroke-linejoin: round;
    flex-shrink: 0;
  }

  /* SLOTS */
  .slots-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 0.6rem;
  }

  .slot-btn {
    border: 1px solid rgba(0,0,0,0.12);
    background: #fff;
    border-radius: 4px;
    padding: 0.7rem 0.5rem;
    font-family: 'Google Sans Flex', sans-serif;
    font-size: 0.82rem;
    color: #1A1A1A;
    cursor: pointer;
    transition: background 0.15s, border-color 0.15s, color 0.15s;
    text-align: center;
  }

  .slot-btn:hover {
    border-color: #C9A84C;
    background: rgba(201,168,76,0.08);
  }

  .slot-btn.selected {
    background: #C9A84C;
    border-color: #C9A84C;
    color: #1A1A1A;
    font-weight: 600;
  }

  .slots-note {
    font-family: 'Google Sans Flex', sans-serif;
    font-size: 0.72rem;
    color: #9a9189;
    line-height: 1.6;
  }

  /* FORM */
  .form-grid {
    display: flex;
    flex-direction: column;
    gap: 1.2rem;
  }

  .form-field {
    display: flex;
    flex-direction: column;
    gap: 0.4rem;
  }

  .form-field label {
    font-family: 'Google Sans Flex', sans-serif;
    font-size: 0.7rem;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: #6B6560;
    font-weight: 500;
  }

  .form-field input,
  .form-field select {
    background: #fff;
    border: 1px solid rgba(0,0,0,0.12);
    border-radius: 4px;
    padding: 0.75rem 1rem;
    font-family: 'Google Sans Flex', sans-serif;
    font-size: 0.88rem;
    color: #1A1A1A;
    outline: none;
    transition: border-color 0.2s;
    appearance: none;
    -webkit-appearance: none;
  }

  .form-field input:focus,
  .form-field select:focus {
    border-color: #C9A84C;
  }

  .form-field input::placeholder {
    color: #c5bdb5;
  }

  .form-error {
    font-family: 'Google Sans Flex', sans-serif;
    font-size: 0.8rem;
    color: #c0392b;
    background: rgba(192,57,43,0.08);
    border: 1px solid rgba(192,57,43,0.2);
    border-radius: 4px;
    padding: 0.7rem 1rem;
  }

  /* SUCCESS */
  .success-step {
    align-items: center;
    text-align: center;
    padding: 2rem 0;
  }

  .success-icon {
    width: 4rem;
    height: 4rem;
    border-radius: 50%;
    background: rgba(201,168,76,0.15);
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .success-icon svg {
    width: 2rem;
    height: 2rem;
    stroke: #C9A84C;
    fill: none;
    stroke-width: 2;
    stroke-linecap: round;
    stroke-linejoin: round;
  }

  .success-title {
    font-family: 'Newsreader', serif;
    font-size: 1.8rem;
    font-weight: 500;
    color: #1A1A1A;
  }

  .success-sub {
    font-family: 'Google Sans Flex', sans-serif;
    font-size: 0.9rem;
    line-height: 1.8;
    color: #1A1A1A;
    max-width: 38ch;
  }

  .success-note {
    font-family: 'Google Sans Flex', sans-serif;
    font-size: 0.82rem;
    line-height: 1.75;
    color: #6B6560;
    max-width: 40ch;
  }

  .success-close {
    background: #1A1A1A;
    color: #F0EBE1;
    border: none;
    padding: 0.9rem 2.5rem;
    font-family: 'Google Sans Flex', sans-serif;
    font-size: 0.78rem;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    border-radius: 4px;
    cursor: pointer;
    transition: background 0.2s;
    margin-top: 0.5rem;
  }

  .success-close:hover { background: #333; }

  /* FOOTER */
  .modal-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1.2rem 2rem;
    border-top: 1px solid rgba(0,0,0,0.08);
    flex-shrink: 0;
    background: #F0EBE1;
  }

  .btn-back {
    background: none;
    border: none;
    font-family: 'Google Sans Flex', sans-serif;
    font-size: 0.78rem;
    color: #6B6560;
    cursor: pointer;
    padding: 0;
    transition: color 0.2s;
  }

  .btn-back:hover { color: #1A1A1A; }

  .btn-next {
    background: #1A1A1A;
    color: #F0EBE1;
    border: none;
    padding: 0.85rem 2rem;
    font-family: 'Google Sans Flex', sans-serif;
    font-size: 0.78rem;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    border-radius: 4px;
    cursor: pointer;
    transition: background 0.2s, opacity 0.2s;
  }

  .btn-next:disabled {
    opacity: 0.35;
    cursor: default;
  }

  .btn-next:not(:disabled):hover { background: #333; }

  /* RESPONSIVE */
  @media (max-width: 768px) {
    .modal-backdrop {
      padding: 0;
      align-items: flex-end;
    }

    .modal-inner {
      max-height: 95svh;
      border-radius: 16px 16px 0 0;
      max-width: 100%;
    }

    .slots-grid {
      grid-template-columns: repeat(2, 1fr);
    }
  }
</style>