<script>
  import { onDestroy } from 'svelte'
  import { notebookEntries } from './notebook.js'

  const formatDate = new Intl.DateTimeFormat('en-GB', {
    day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC',
  })
  const clamp = (value, min, max) => Math.max(min, Math.min(max, value))

  let stage = $state()
  let page = $state(0)
  let pose = $state({ x: 0, y: 0, pitch: 32, roll: -17, zoom: 1 })
  let grab = $state(null)
  let leaf = $state(null)
  let reading = $state(false)
  let settleTimer
  let frame
  const entry = $derived(notebookEntries[page])

  onDestroy(() => {
    clearTimeout(settleTimer)
    cancelAnimationFrame(frame)
  })

  function begin(event, type, direction = 0) {
    if (event.button !== 0 || grab || leaf?.settling) return
    if (type === 'sheet' && !notebookEntries[page + direction]) return
    event.preventDefault()
    event.currentTarget.setPointerCapture(event.pointerId)
    grab = {
      id: event.pointerId, type, direction, x: event.clientX,
      y: event.clientY, pose: { ...pose },
    }
    if (type === 'sheet') leaf = { direction, progress: 0, settling: false }
  }

  function move(event) {
    if (grab?.id !== event.pointerId) return
    const dx = event.clientX - grab.x
    const dy = event.clientY - grab.y
    const box = stage.getBoundingClientRect()
    if (grab.type === 'sheet') {
      const radians = pose.roll * Math.PI / 180
      const across = dx * Math.cos(radians) + dy * Math.sin(radians)
      leaf.progress = clamp(-across * grab.direction / (box.width * .44), 0, 1)
    } else {
      const original = grab.pose
      pose = {
        ...original,
        x: clamp(original.x + dx * .7, -box.width * .28, box.width * .28),
        y: clamp(original.y + dy * .7, -box.height * .28, box.height * .28),
        pitch: clamp(original.pitch + dy * .13, 8, 60),
        roll: clamp(original.roll + dx * .12, -48, 36),
      }
    }
  }

  function finish(event, cancelled = false) {
    if (grab?.id !== event.pointerId) return
    grab = null
    if (leaf) settle(!cancelled && leaf.progress >= .28)
  }

  function settle(complete) {
    const target = complete ? page + leaf.direction : page
    leaf = { ...leaf, progress: complete ? 1 : 0, settling: true }
    settleTimer = setTimeout(() => {
      page = target
      leaf = null
    }, matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 280)
  }

  function turn(direction) {
    if (grab || leaf || !notebookEntries[page + direction]) return
    leaf = { direction, progress: 0, settling: false }
    frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(() => settle(true))
    })
  }

  function zoom(event) {
    if (grab || reading) return
    pose.zoom = clamp(pose.zoom * Math.exp(-event.deltaY * .0014), .7, 1.45)
  }

  function reset() {
    if (!grab) pose = { x: 0, y: 0, pitch: 32, roll: -17, zoom: 1 }
  }

  function keyboard(event) {
    if (event.altKey || event.ctrlKey || event.metaKey) return
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault()
      turn(event.key === 'ArrowRight' ? 1 : -1)
    }
  }

</script>

<svelte:window onpointermove={move} onpointerup={finish} onpointercancel={(event) => finish(event, true)} />

{#snippet left(note, index)}
  <div class="masthead"><time datetime={note.date}>{formatDate.format(new Date(note.date))}</time><span>{note.project}</span></div>
  <h2>{note.title}</h2>
  <p>{note.context}</p>
  <span class="folio">{index * 2 + 1}</span>
{/snippet}

{#snippet right(note, index, interactive)}
  <h3>What changed</h3>
  <p>{note.decision}</p>
  <h3>Worth revisiting</h3>
  <p>{note.revisit}</p>
  {#if note.slug !== 'notebook'}
    {#if interactive}<a href={'/work/' + note.slug}>Open {note.project} →</a>
    {:else}<span>Open {note.project} →</span>{/if}
  {/if}
  <span class="folio">{index * 2 + 2}</span>
{/snippet}

<div class="notebook" data-notebook-scene role="group" aria-label="Engineering notebook">
  <div class="stage" bind:this={stage} role="group" aria-label="Three-dimensional leatherbound notebook" onwheel={zoom}>
    <div class={['volume', { dragging: grab?.type === 'book' }]} style:transform={`translate3d(${pose.x}px,${pose.y}px,0) rotateX(${pose.pitch}deg) rotateZ(${pose.roll}deg) scale(${pose.zoom})`}>
      <div class="leather" aria-hidden="true"></div>
      <div class="page-block" aria-hidden="true"></div>
      <div class="ribbon" aria-hidden="true"></div>
      <article class="sheet left" aria-hidden={Boolean(leaf)}>
        {#if leaf?.direction === -1}{@render left(notebookEntries[page - 1], page - 1)}
        {:else}{@render left(entry, page)}{/if}
      </article>
      <article class="sheet right" aria-hidden={Boolean(leaf)}>
        {#if leaf?.direction === 1}{@render right(notebookEntries[page + 1], page + 1, false)}
        {:else}{@render right(entry, page, !leaf)}{/if}
      </article>

      {#if leaf}
        <div
          class={['leaf', leaf.direction > 0 ? 'forward' : 'backward', { settling: leaf.settling }]}
          style:--angle={(leaf.progress * -180 * leaf.direction) + 'deg'}
          aria-hidden="true"
        >
          {#if leaf.direction > 0}
            <div class="face front right">{@render right(entry, page, false)}</div>
            <div class="face back left">{@render left(notebookEntries[page + 1], page + 1)}</div>
          {:else}
            <div class="face front left">{@render left(entry, page)}</div>
            <div class="face back right">{@render right(notebookEntries[page - 1], page - 1, false)}</div>
          {/if}
        </div>
      {/if}

      <button class="spine" aria-label="Drag binding to move and tilt the book" title="Drag to move and tilt" onpointerdown={(event) => begin(event, 'book')} ondblclick={reset} onkeydown={keyboard}></button>
      <button class="corner previous" aria-label="Drag left corner right to turn back" disabled={page === 0} onpointerdown={(event) => begin(event, 'sheet', -1)} onclick={(event) => { if (event.detail === 0) turn(-1) }} onkeydown={keyboard}></button>
      <button class="corner next" aria-label="Drag right corner left to turn forward" disabled={page === notebookEntries.length - 1} onpointerdown={(event) => begin(event, 'sheet', 1)} onclick={(event) => { if (event.detail === 0) turn(1) }} onkeydown={keyboard}></button>
    </div>
  </div>

  <div class="book-controls">
    <p>Drag the spine to move. Pull a corner to turn.</p>
    <div class="actions">
      <button onkeydown={keyboard} onclick={() => turn(-1)} disabled={page === 0 || !!leaf} aria-label="Previous entry">←</button>
      <output aria-live="polite">{page + 1} / {notebookEntries.length}</output>
      <button onkeydown={keyboard} onclick={() => turn(1)} disabled={page === notebookEntries.length - 1 || !!leaf} aria-label="Next entry">→</button>
      <button onkeydown={keyboard} onclick={reset}>Reset view</button>
      <button aria-expanded={reading} onclick={() => reading = !reading}>{reading ? 'Back to book' : 'Read entry'}</button>
    </div>
  </div>

  {#if reading}
    <article class="reading" aria-label="Notebook entry">
      {@render left(entry, page)}
      {@render right(entry, page, true)}
    </article>
  {/if}
</div>

<style>
  .notebook {
    position: fixed;
    inset: 9vh 4vw 3vh 32vw;
    z-index: 3;
    isolation: isolate;
    display: grid;
    grid-template-rows: minmax(0, 1fr) auto;
    pointer-events: none;
    font: 12px/1.4 ui-monospace, monospace;
    color: #ead9bd;
  }
  .stage {
    display: grid;
    place-items: center;
    perspective: 1150px;
    min-width: 0;
    min-height: 0;
  }
  .volume {
    position: relative;
    width: min(82%, 700px);
    height: min(76%, 395px);
    transform-style: preserve-3d;
    transition: transform 160ms ease-out;
    pointer-events: auto;
    color: #38251b;
    font-size: clamp(8px, 1.04vw, 13px);
  }
  .volume.dragging { transition: none; }
  .leather, .page-block, .ribbon { position: absolute; pointer-events: none; }
  .leather {
    inset: -9px -11px -13px;
    transform: translateZ(-12px);
    background: repeating-conic-gradient(#fff1 0 25%, #0002 0 50%, transparent 0 75%, #0001 0) 0 0 / 8px 8px,
      linear-gradient(90deg, #4b281d, #78472b 47%, #3b2019 50%, #794528 53%, #522a20);
    border: 4px solid #b07a4e;
    outline: 3px solid #311915;
    box-shadow: inset 0 0 0 4px #48241b, 18px 18px 0 7px #0006;
  }
  .page-block {
    inset: 0 -2px -8px;
    transform: translateZ(-5px);
    border: 2px solid #916c43;
    background: repeating-linear-gradient(0deg, #b49260 0 1px, #ebd7aa 1px 3px);
  }
  .ribbon {
    bottom: -23px;
    left: 52%;
    width: 14px;
    height: 26px;
    background: #a94b4d;
    transform: translateZ(-3px) rotateZ(-14deg);
    clip-path: polygon(0 0, 100% 0, 100% 100%, 50% 76%, 0 100%);
  }
  .sheet, .leaf { position: absolute; top: 0; bottom: 0; width: 50%; }
  .sheet, .face {
    box-sizing: border-box;
    padding: 1.65em 1.45em 22px;
    overflow: hidden;
    background: repeating-linear-gradient(0deg, #ba835719 0 1px, transparent 1px 18px), #efe0bb;
  }
  .sheet.left { left: 0; }
  .sheet.right { left: 50%; }
  .left { box-shadow: inset -13px 0 17px -10px #76583d, inset 2px 0 #ddbc8c; }
  .right { box-shadow: inset 13px 0 17px -10px #76583d, inset -2px 0 #ddbc8c; }
  .leaf {
    transform: translateZ(3px) rotateY(var(--angle));
    transform-style: preserve-3d;
    pointer-events: none;
  }
  .leaf.settling { transition: transform 280ms cubic-bezier(.2,.55,.25,1); }
  .leaf.forward { left: 50%; transform-origin: left center; }
  .leaf.backward { left: 0; transform-origin: right center; }
  .face { position: absolute; inset: 0; backface-visibility: hidden; }
  .face.back { transform: rotateY(180deg); }
  .masthead { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 2px 6px; color: #755239; font-size: .82em; }
  h2, h3 { margin: .45em 0; font-family: Georgia, serif; line-height: 1.09; }
  h2 { font-size: 2.25em; }
  h3 { font-size: 1.45em; }
  p { margin: 0 0 .7em; }
  a { color: #713e22; text-underline-offset: 3px; }
  .folio { position: absolute; right: 10px; bottom: 6px; font-size: .8em; color: #755239; }
  button { color: inherit; font: inherit; cursor: pointer; }
  button:focus-visible, a:focus-visible { outline: 2px solid #e5a556; outline-offset: 2px; }
  button:disabled { cursor: default; opacity: .35; }
  .spine, .corner { position: absolute; padding: 0; touch-action: none; border: 0; transform: translateZ(5px); }
  .spine {
    inset: 0 calc(50% - 10px);
    background: linear-gradient(90deg, transparent, #6a462721 42%, #6a462749 50%, transparent);
    cursor: grab;
  }
  .spine:active, .corner:active { cursor: grabbing; }
  .corner {
    bottom: 0;
    width: 47px;
    height: 47px;
    background: transparent;
    cursor: ew-resize;
  }
  .corner::after {
    content: '';
    position: absolute;
    inset: auto 0 0 auto;
    width: 28px;
    height: 28px;
    background: linear-gradient(135deg, transparent 45%, #c79663 47% 51%, #fcedc7 53% 75%, #b17b4e 76%);
  }
  .corner.previous { left: 0; scale: -1 1; }
  .corner.next { right: 0; }
  .corner:hover::after { filter: brightness(1.16); }
  .book-controls { position: relative; justify-self: center; text-align: center; }
  .book-controls p { color: #c3a98d; }
  .actions { display: flex; align-items: center; flex-wrap: wrap; justify-content: center; gap: 7px; }
  .actions button {
    padding: 5px 8px;
    border: 1px solid #9f7350;
    background: #291c18;
    pointer-events: auto;
  }
  .reading {
    position: absolute;
    inset: 3% 6% 78px;
    z-index: 2;
    overflow: auto;
    padding: 17px;
    background: #efe0bb;
    color: #38251b;
    border: 4px solid #9f7350;
    pointer-events: auto;
    user-select: text;
  }
  .reading .folio { display: none; }
  @media (max-width: 760px) {
    .notebook { inset: 12vh 3vw 13vh; }
    .volume { width: min(76%, 490px); height: min(53%, 300px); }
    .sheet, .face { padding: 1.3em 1.05em 16px; }
    .corner { width: 36px; height: 36px; }
  }
  @media (prefers-reduced-motion: reduce) {
    .volume, .leaf.settling { transition: none; }
  }
</style>
