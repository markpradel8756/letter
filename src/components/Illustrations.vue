<template>
<svg class="sprite" aria-hidden="true" focusable="false">
    <defs>
      <radialGradient id="waxFill" cx="38%" cy="32%" r="75%">
        <stop offset="0%" stop-color="#c0414f"/>
        <stop offset="50%" stop-color="#93232f"/>
        <stop offset="100%" stop-color="#5e121b"/>
      </radialGradient>
      <linearGradient id="waxShine" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#ffffff" stop-opacity=".35"/>
        <stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
      </linearGradient>
    </defs>

    <symbol id="wax-seal" viewBox="0 0 100 100">
      <path fill="url(#waxFill)" d="M50 93C47 90 40 86 33 80 22 71 8 59 6 42 4 27 12 11 28 9c9-1 17 3 22 11 5-8 13-12 22-11 16 2 24 18 22 33-2 17-16 29-27 38-7 6-14 10-17 13z"/>
      <path fill="none" stroke="#5e121b" stroke-opacity=".55" stroke-width="2" d="M50 74C38 65 27 56 27 44c0-8 6-14 13-14 5 0 8 3 10 7 2-4 5-7 10-7 7 0 13 6 13 14 0 12-11 21-23 30z"/>
      <path fill="none" stroke="#e98b95" stroke-opacity=".45" stroke-width="1.4" d="M50 71C40 63 30 55 30 45c0-6 5-11 10-11 5 0 8 3 10 7 2-4 5-7 10-7 5 0 10 5 10 11 0 10-10 18-20 26z"/>
      <path fill="url(#waxShine)" d="M28 14c-11 2-17 13-16 25 4-9 10-16 20-19 4-1 6-5-4-6z"/>
    </symbol>

    <symbol id="rose" viewBox="0 0 64 64">
      <path d="M14 46C6 45 2 37 5 30c8 2 13 8 13 15z" fill="#D6B77A"/>
      <path d="M50 46c8-1 12-9 9-16-8 2-13 8-13 15z" fill="#D6B77A"/>
      <path d="M32 52v10" stroke="#B89A5E" stroke-width="2" stroke-linecap="round"/>
      <circle cx="32" cy="32" r="18" fill="#C77D85"/>
      <path d="M16 32c0 10 7 17 16 17 10 0 16-7 16-16" fill="none" stroke="#a65d67" stroke-width="2" stroke-linecap="round"/>
      <path d="M32 16c12 0 18 10 16 18-2 8-10 13-18 11-8-2-11-10-7-16 4-6 12-6 14 0 2 5-2 8-5 6" fill="none" stroke="#713C46" stroke-width="2.2" stroke-linecap="round"/>
    </symbol>

    <symbol id="bible" viewBox="0 0 80 50">
      <path d="M40 10C30 3 15 3 4 7v38c11-4 26-4 36 3 10-7 25-7 36-3V7C65 3 50 3 40 10z" fill="#FFF8EE" stroke="#765B49" stroke-width="1.8" stroke-linejoin="round"/>
      <path d="M40 10v38" stroke="#765B49" stroke-width="1.8"/>
      <path d="M11 15c7-2 15-2 22 1M11 21c7-2 15-2 22 1M11 27c7-2 15-2 22 1M11 33c7-2 15-2 22 1M47 16c7-3 15-3 22-1M47 22c7-3 15-3 22-1M47 28c7-3 15-3 22-1M47 34c7-3 15-3 22-1" fill="none" stroke="#D6B77A" stroke-width="1.4" stroke-linecap="round"/>
      <path d="M58 5v14l3-3 3 3V5" fill="#C77D85"/>
    </symbol>

    <symbol id="i-chat" viewBox="0 0 24 24"><path d="M4 5h16v11H10l-5 4v-4H4z"/><path d="M8 9.5h8M8 12.5h5"/></symbol>
    <symbol id="i-school" viewBox="0 0 24 24"><path d="M4 20l1-4L16 5l3 3L8 19z"/><path d="M14 7l3 3"/></symbol>
    <symbol id="i-music" viewBox="0 0 24 24"><path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/></symbol>
    <symbol id="i-sparkle" viewBox="0 0 24 24"><path d="M12 3l2.2 6.3L20 12l-5.8 2.7L12 21l-2.2-6.3L4 12l5.8-2.7z"/></symbol>
    <symbol id="i-camera" viewBox="0 0 24 24"><rect x="3" y="7" width="18" height="13" rx="2"/><circle cx="12" cy="13.5" r="3.5"/><path d="M8 7l1.5-3h5L16 7"/></symbol>
    <symbol id="i-home" viewBox="0 0 24 24"><path d="M3 11l9-7 9 7v9H3z"/><path d="M10 20v-5h4v5"/></symbol>
    <symbol id="i-smile" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M8 14c1 2 2.5 3 4 3s3-1 4-3"/><path d="M9 9.5h.01M15 9.5h.01"/></symbol>
    <symbol id="i-heart" viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></symbol>
    <symbol id="i-umbrella" viewBox="0 0 24 24"><path d="M3 12a9 9 0 0 1 18 0z"/><path d="M12 12v6a2 2 0 0 0 4 0"/></symbol>
    <symbol id="i-mic" viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0"/><path d="M12 17.5V21M9 21h6"/></symbol>
    <symbol id="i-palette" viewBox="0 0 24 24"><path d="M12 3a9 9 0 1 0 0 18c1.1 0 2-.9 2-2 0-.5-.2-1-.5-1.3-.3-.4-.5-.8-.5-1.3 0-1.1.9-2 2-2h2.3A4.7 4.7 0 0 0 21 9.7C21 5.9 17 3 12 3z"/><circle cx="7.5" cy="11.5" r="1"/><circle cx="10" cy="7.5" r="1"/><circle cx="15" cy="7.5" r="1"/></symbol>
    <symbol id="i-book" viewBox="0 0 24 24"><path d="M12 6c-2-1.5-5-2-8-1v13c3-1 6-.5 8 1 2-1.5 5-2 8-1V5c-3-1-6-.5-8 1z"/><path d="M12 6v13"/></symbol>
  </svg>
</template>
