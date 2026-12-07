<template>
<section class="section section--hope" id="hope" aria-labelledby="hopeTitle">
      <div class="section__head reveal">
        <p class="kicker">The last page</p>
        <h2 class="section__title" id="hopeTitle">A Quiet Hope</h2>
      </div>

      <article class="paper paper--closing reveal">
        <div class="closing__body">
          <p>Maybe someday, I'll get to see you again, not just in a picture on my screen, but right in front of me.</p>
          <p>Maybe we'll have more opportunities to talk, laugh, share stories, and create memories that we can look back on someday.</p>
          <p>Until then, thank you for the conversations, the laughter, the encouragement, and the little moments that became meaningful to me.</p>
          <p>You might not realize how much those simple interactions have meant, but I genuinely appreciate them.</p>
          <p>You were someone I noticed for just a moment, but somehow, you've become someone whose presence has remained in my thoughts and memories for years.</p>
          <p>I don't know what the future holds, but I hope it gives us more opportunities to know each other better.</p>
          <p>Until then, I'll keep this memory close to my heart.</p>
        </div>

        <div class="signature">
          <p class="signature__line">With sincerity,</p>
          <p class="signature__name">Someone who still remembers that day.</p>
          <svg class="signature__seal" viewBox="0 0 100 100" aria-hidden="true"><use href="#wax-seal"/></svg>
        </div>
      </article>

      <div class="closing__actions reveal">
        <button type="button" class="btn btn--primary" @click="$router.push('/read')">
          <svg class="btn__icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg>
          Read again from the beginning
        </button>
        <button type="button" class="btn btn--ghost" @click="$router.push('/')">
          <svg class="btn__icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7h18v12H3z"/><path d="M3 7l9 7 9-7"/></svg>
          Seal the letter again
        </button>
      </div>
    </section>
</template>
