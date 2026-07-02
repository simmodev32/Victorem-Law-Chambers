<script>
  import '../app.css';
  import BookingModal from '$lib/components/BookingModal.svelte';
  import { bookingOpen } from '$lib/stores/booking.js';
</script>

<BookingModal />

<slot />