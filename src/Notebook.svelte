<script>
  import { tick } from 'svelte'
  import { notebookEntries } from './notebook.js'

  let { dialog = $bindable() } = $props()
  let opened = $state(false)
  let page = $state(0)
  let direction = $state(0)
  let heading = $state()
  let cover = $state()
  const entry = $derived(notebookEntries[page])
  const formatDate = new Intl.DateTimeFormat('en-GB', {
    day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC',
  })

  async function showPages() {
    opened = true
    direction = 1
    await tick()
    heading?.focus()
  }

  async function showCover() {
    opened = false
    await tick()
    cover?.focus()
  }

  function turn(target) {
    if (target < 0 || target >= notebookEntries.length || target === page) return
    direction = target > page ? 1 : -1
    page = target
  }

  function onKey(event) {
    if (event.altKey || event.ctrlKey || event.metaKey || !opened) return
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault()
      turn(page + (event.key === 'ArrowRight' ? 1 : -1))
    }
  }
</script>

<dialog bind:this={dialog} aria-label="Engineering notebook" onkeydown={onKey}>
  <form method="dialog" class="exit"><button aria-label="Close notebook">×</button></form>
  {#if !opened}
    <button class="cover leather" bind:this={cover} onclick={showPages}>
      <span class="stamp">SMIT BARVE</span>
      <strong>Engineering<br />Notebook</strong>
      <span class="emboss" aria-hidden="true">⌘</span>
      <span class="open-label">Open cover →</span>
    </button>
  {:else}
    <section class="book leather" aria-label="Open notebook">
      <div class="spread">
        {#key entry.id}
          <article class={['sheet left', { turning: direction < 0 }]}>
            <div class="masthead">
              <time datetime={entry.date}>{formatDate.format(new Date(entry.date))}</time>
              <span>{entry.project}</span>
            </div>
            <h2 tabindex="-1" bind:this={heading}>{entry.title}</h2>
            <p>{entry.context}</p>
            <span class="folio">{page * 2 + 1}</span>
          </article>
          <article class={['sheet right', { turning: direction > 0 }]}>
            <h3>What changed</h3>
            <p>{entry.decision}</p>
            <h3>Worth revisiting</h3>
            <p>{entry.revisit}</p>
            {#if entry.slug !== 'notebook'}
              <a href={'/work/' + entry.slug} onclick={() => dialog.close()}>Open {entry.project} →</a>
            {/if}
            <span class="folio">{page * 2 + 2}</span>
          </article>
        {/key}
      </div>
      <nav aria-label="Notebook pages">
        <button disabled={page === 0} onclick={() => turn(page - 1)} aria-label="Previous entry">←</button>
        <div class="tabs">
          {#each notebookEntries as note, index (note.id)}
            <button aria-label={note.title} aria-current={page === index ? 'page' : undefined} onclick={() => turn(index)}>{index + 1}</button>
          {/each}
        </div>
        <button disabled={page === notebookEntries.length - 1} onclick={() => turn(page + 1)} aria-label="Next entry">→</button>
      </nav>
      <button class="close-cover" onclick={showCover}>Close cover</button>
      <p class="sr-only" aria-live="polite">Entry {page + 1} of {notebookEntries.length}. {entry.title}</p>
    </section>
  {/if}
</dialog>

<style>
  dialog {
    box-sizing: border-box;
    width: min(900px, calc(100% - 24px));
    max-height: calc(100dvh - 24px);
    margin: auto;
    border: 0;
    padding: 44px 8px 12px;
    overflow: auto;
    background: transparent;
    color: #f6e5c9;
    font: 14px/1.5 ui-monospace, monospace;
    user-select: text;
  }
  dialog::backdrop { background: #0b0811e8; }
  button, a { color: inherit; font: inherit; }
  button { cursor: pointer; }
  button:disabled { cursor: default; opacity: .43; }
  button:focus-visible, a:focus-visible { outline: 2px dashed #ffda82; outline-offset: 3px; }
  .exit { position: absolute; top: 2px; right: 8px; margin: 0; }
  .exit button, nav button, .close-cover {
    background: #341c15;
    border: 1px solid #a4774d;
    padding: 5px 10px;
  }
  .exit button { background: #261628; border-color: #9974b2; }
  .leather {
    background:
      repeating-conic-gradient(#fff1 0 25%, #0002 0 50%, transparent 0 75%, #0001 0) 0 0 / 8px 8px,
      linear-gradient(90deg, #2a1515 0 4%, #784127 5%, #5f301e 45%, #3c1f1c 100%);
    border: 3px solid #aa7244;
    box-shadow: 5px 5px #281414, 9px 9px #110b11, inset 0 0 0 4px #391a17;
  }
  .cover {
    position: relative;
    display: grid;
    align-content: center;
    justify-items: center;
    gap: 16px;
    margin: 0 auto 12px;
    width: min(350px, calc(100% - 14px));
    aspect-ratio: 4 / 5;
    text-align: center;
    color: #ffdf96;
  }
  .cover::before { content: ''; position: absolute; inset: 13px 15px 13px 24px; border: 2px dashed #d99c61; pointer-events: none; }
  .cover:hover { filter: brightness(1.12); }
  .stamp, .open-label { font-size: 12px; letter-spacing: .15em; }
  .cover strong { font-family: Georgia, serif; font-size: clamp(26px, 6vw, 40px); line-height: 1.03; text-shadow: 2px 2px #441e14; }
  .emboss { font-size: 34px; line-height: 1; color: #efb773; }
  .book { padding: 10px 12px 8px; }
  .spread { display: grid; grid-template-columns: 1fr 1fr; perspective: 1000px; }
  .sheet {
    position: relative;
    min-width: 0;
    min-height: 310px;
    padding: clamp(13px, 3vw, 33px) clamp(13px, 3vw, 31px) 33px;
    background:
      repeating-linear-gradient(0deg, #ae773014 0 1px, transparent 1px 23px),
      #efe0ba;
    color: #352319;
    box-shadow: inset 0 -3px #c49b6c, inset 0 -5px #e3c599, 0 3px #816046;
  }
  .left {
    border-right: 1px solid #765339;
    box-shadow: inset -13px 0 15px -10px #78563d, inset 0 -4px #c49b6c, inset 0 -6px #e3c599, 0 3px #816046;
    transform-origin: right center;
  }
  .right {
    box-shadow: inset 13px 0 15px -10px #78563d, inset 0 -4px #c49b6c, inset 0 -6px #e3c599, 0 3px #816046;
    transform-origin: left center;
  }
  .right.turning { animation: next-leaf 280ms steps(12, end) both; }
  .left.turning { animation: previous-leaf 280ms steps(12, end) both; }
  @keyframes next-leaf { from { transform: rotateY(-78deg); filter: brightness(.78); } }
  @keyframes previous-leaf { from { transform: rotateY(78deg); filter: brightness(.78); } }
  .masthead { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 4px 10px; color: #77533c; font-size: 11px; text-transform: uppercase; }
  h2, h3 { font-family: Georgia, serif; line-height: 1.1; }
  h2 { font-size: clamp(24px, 4vw, 36px); margin: 12px 0; }
  h3 { font-size: 19px; margin: 0 0 6px; }
  p { margin: 0 0 12px; }
  a { color: #5f321c; text-underline-offset: 3px; }
  .folio { position: absolute; bottom: 11px; color: #77533c; font-size: 11px; }
  .left .folio { left: 14px; }
  .right .folio { right: 14px; }
  nav { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-top: 12px; }
  .tabs { display: flex; flex-wrap: wrap; justify-content: center; gap: 4px; }
  nav button[aria-current] { color: #2d1a16; background: #ffda82; }
  .close-cover { display: block; margin: 6px auto 0; font-size: 11px; }
  .sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
  @media (max-width: 620px) {
    .spread { grid-template-columns: 1fr; }
    .sheet { min-height: 0; }
    .left { border-right: 0; border-bottom: 1px solid #765339; }
    .right.turning, .left.turning { animation: mobile-leaf 160ms steps(5, end) both; }
    @keyframes mobile-leaf { from { opacity: .45; translate: 0 4px; } }
  }
  @media (prefers-reduced-motion: reduce) {
    .right.turning, .left.turning { animation: none; }
  }
</style>
