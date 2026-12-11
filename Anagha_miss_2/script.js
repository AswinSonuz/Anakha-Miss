// ==========================================
// HRIYADAM | NITHYA & ARUN
// Kerala Wedding Invitation Website
// ==========================================

// Wedding date: 31 January 2027, 10:00 AM IST
const WEDDING_DATE = new Date(
  '2027-01-31T10:00:00+05:30'
).getTime();

const $ = (selector, root = document) =>
  root.querySelector(selector);


// ==========================================
// INTRO LOADER
// ==========================================

window.addEventListener('load', () => {

  window.setTimeout(() => {

    $('.loader')?.classList.add('hide');

    document.body.classList.remove('locked');

  }, 650);

});


// ==========================================
// SCROLL REVEAL ANIMATIONS
// ==========================================

const revealItems = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {

  const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

      if (entry.isIntersecting) {

        entry.target.classList.add('visible');

        observer.unobserve(entry.target);

      }

    });

  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -30px 0px'
  });

  revealItems.forEach(item => observer.observe(item));

} else {

  revealItems.forEach(item =>
    item.classList.add('visible')
  );

}


// ==========================================
// LIVE WEDDING COUNTDOWN
// ==========================================

const countdown = {

  days: $('#days'),

  hours: $('#hours'),

  minutes: $('#minutes'),

  seconds: $('#seconds')

};


const pad = value =>
  String(value).padStart(2, '0');


function updateCountdown() {

  let remaining = Math.max(
    0,
    WEDDING_DATE - Date.now()
  );


  const values = {

    days: Math.floor(remaining / 86400000),

    hours: Math.floor(
      (remaining % 86400000) / 3600000
    ),

    minutes: Math.floor(
      (remaining % 3600000) / 60000
    ),

    seconds: Math.floor(
      (remaining % 60000) / 1000
    )

  };


  Object.entries(values).forEach(([key, value]) => {

    if (countdown[key]) {

      countdown[key].textContent =
        key === 'days'
          ? String(value).padStart(3, '0')
          : pad(value);

    }

  });


  if (remaining === 0) {

    const note = $('.countdown-note');

    if (note) {

      note.textContent =
        'Today is the day. Let the celebrations begin!';

    }

  }

}


// Start countdown

updateCountdown();

setInterval(updateCountdown, 1000);


// ==========================================
// BACKGROUND MUSIC PLAYER
// ==========================================

// Add your music file:
// assets/music.mp3

const music = $('#weddingMusic');

const musicButton = $('.music-toggle');


musicButton?.addEventListener('click', async () => {

  if (!music) return;

  try {

    if (music.paused) {

      await music.play();

      musicButton.setAttribute(
        'aria-pressed',
        'true'
      );

      musicButton.innerHTML = '<span>Ⅱ</span>';

    } else {

      music.pause();

      musicButton.setAttribute(
        'aria-pressed',
        'false'
      );

      musicButton.innerHTML = '<span>♫</span>';

    }

  } catch {

    alert(
      'Add your music file as assets/music.mp3 to enable the music player.'
    );

  }

});


// ==========================================
// RSVP FORM
// ==========================================

// Add your Google Apps Script or backend URL here.
// Leave empty for preview mode.

const RSVP_ENDPOINT = '';

const form = $('#rsvpForm');


form?.addEventListener('submit', async event => {

  event.preventDefault();

  if (!form.reportValidity()) return;


  const submit = $('button[type="submit"]', form);

  const message = $('#rsvpMessage');

  const original = submit.innerHTML;


  const data = Object.fromEntries(
    new FormData(form).entries()
  );


  // Preview mode

  if (!RSVP_ENDPOINT) {

    message.textContent =
      `Thank you, ${data.name}. The RSVP form is in preview mode and is not yet collecting responses.`;

    return;

  }


  submit.disabled = true;

  submit.textContent = 'SENDING…';


  try {

    const response = await fetch(RSVP_ENDPOINT, {

      method: 'POST',

      headers: {
        'Content-Type': 'application/json'
      },

      body: JSON.stringify({

        ...data,

        submittedAt: new Date().toISOString()

      })

    });


    if (!response.ok) {

      throw new Error('Submission failed');

    }


    message.textContent =
      'Thank you. Your reply has been received.';

    form.reset();


  } catch (error) {

    message.textContent =
      'We could not send your reply. Please try again later.';

  } finally {

    submit.disabled = false;

    submit.innerHTML = original;

  }

});


// ==========================================
// END OF HRIYADAM SCRIPT
// ==========================================