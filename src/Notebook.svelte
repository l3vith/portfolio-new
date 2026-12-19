<script>
  import { onDestroy } from 'svelte'
  import { notebookEntries } from './notebook.js'
  import { clamp, coast, swing, viewportBounds } from './notebook-motion.js'

  const formatDate = new Intl.DateTimeFormat('en-GB', {
    day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC',
  })

  let stage = $state()
  let page = $state(0)
  let pose = $state({ x: 0, y: 0, pitch: 32, roll: -17, zoom: 1 })
  let grab = $state(null)
  let leaf = $state(null)
  let reading = $state(false)
  let closed = $state(false)
  let frame
  let moving = $state(false)
  const rest = { x: 0, y: 0, pitch: 32, roll: -17, zoom: 1 }
  const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches
  const boundsFor = (box) => viewportBounds(box, innerWidth, innerHeight)
  const entry = $derived(notebookEntries[page])

  onDestroy(() => cancelAnimationFrame(frame))

  function halt() {
    cancelAnimationFrame(frame)
    moving = false
  }

  function animate(step) {
    halt()
    moving = true
    let previous = performance.now()
    const update = (now) => {
      const dt = clamp((now - previous) / 1000, .001, .025)
      previous = now
      if (step(dt)) frame = requestAnimationFrame(update)
      else moving = false
    }
    frame = requestAnimationFrame(update)
  }

  function begin(event, type, direction = 0) {
    if (![0, 2].includes(event.button) || grab || leaf?.settling) return
    if (event.target.closest('a')) return
    const mode = closed || event.button === 2 || event.shiftKey ? 'book' : type
    if (mode === 'sheet' && !notebookEntries[page + direction]) return
    const box = stage.getBoundingClientRect()
    const spread = stage.querySelector('.volume').offsetWidth * pose.zoom
    halt()
    event.preventDefault()
    event.currentTarget.setPointerCapture(event.pointerId)
    grab = {
      id: event.pointerId, type: mode, direction, x: event.clientX, y: event.clientY,
      pose: { ...pose }, bounds: boundsFor(box), spread,
      lastX: event.clientX, lastY: event.clientY, lastTime: event.timeStamp,
      vx: 0, vy: 0, speed: 0,
    }
  }

  function move(event) {
    if (grab?.id !== event.pointerId) return
    const dx = event.clientX - grab.x
    const dy = event.clientY - grab.y
    const dt = clamp((event.timeStamp - grab.lastTime) / 1000, .008, .12)
    grab.vx = clamp((event.clientX - grab.lastX) / dt, -2800, 2800)
    grab.vy = clamp((event.clientY - grab.lastY) / dt, -2800, 2800)
    grab.lastX = event.clientX
    grab.lastY = event.clientY
    grab.lastTime = event.timeStamp
    if (grab.type === 'sheet') {
      const radians = pose.roll * Math.PI / 180
      const across = dx * Math.cos(radians) + dy * Math.sin(radians)
      if (!leaf && -across * grab.direction < 4) return
      if (!leaf) leaf = { direction: grab.direction, progress: 0, settling: false }
      const progress = clamp(-across * grab.direction / (grab.spread * .53), 0, 1)
      grab.speed = clamp((progress - leaf.progress) / dt, -6, 6)
      leaf.progress = progress
    } else {
      const original = grab.pose
      const { left, right, top, bottom } = grab.bounds
      pose = {
        ...original,
        x: clamp(original.x + dx, left, right),
        y: clamp(original.y + dy, top, bottom),
        pitch: clamp(original.pitch + dy * .055, 7, 67),
        roll: clamp(original.roll + dx * .065, -65, 65),
      }
    }
  }

  function finish(event, cancelled = false) {
    if (grab?.id !== event.pointerId) return
    const release = grab
    grab = null
    const recent = !cancelled && event.timeStamp - release.lastTime < 95
    if (leaf) {
      if (leaf.progress < .005) {
        leaf = null
        return
      }
      const speed = recent ? release.speed : 0
      const complete = !cancelled && (leaf.progress >= .32 || (leaf.progress > .16 && leaf.progress + speed * .065 > .38))
      settle(complete, speed)
    } else if (release.type === 'book' && recent && !reduced()) {
      let velocity = { x: release.vx, y: release.vy, roll: release.vx * .035, pitch: release.vy * .025 }
      animate((dt) => {
        const next = coast(pose, velocity, release.bounds, dt)
        pose = next.pose
        velocity = next.velocity
        return Math.hypot(velocity.x, velocity.y) > 6 || Math.abs(velocity.roll) + Math.abs(velocity.pitch) > 1
      })
    }
  }

  function settle(complete, velocity = 0) {
    const target = complete ? 1 : 0
    const nextPage = complete ? page + leaf.direction : page
    const land = () => { page = nextPage; leaf = null; return false }
    if (reduced()) { land(); return }
    leaf.settling = true
    let elapsed = 0
    animate((dt) => {
      elapsed += dt
      const state = swing(leaf.progress, velocity, target, dt)
      leaf.progress = state.progress
      velocity = state.speed
      if (elapsed > .62 || (Math.abs(leaf.progress - target) < .004 && Math.abs(velocity) < .05)) return land()
      return true
    })
  }

  function turn(direction) {
    if (closed || grab || leaf || !notebookEntries[page + direction]) return
    leaf = { direction, progress: 0, settling: false }
    settle(true)
  }

  function fitViewport() {
    if (!stage || grab || leaf) return
    halt()
    const { left, right, top, bottom } = boundsFor(stage.getBoundingClientRect())
    pose.x = clamp(pose.x, left, right)
    pose.y = clamp(pose.y, top, bottom)
  }

  function zoom(event) {
    if (grab || reading) return
    pose.zoom = clamp(pose.zoom * Math.exp(-event.deltaY * .0014), .7, 1.45)
  }

  function reset() {
    if (grab || leaf) return
    halt()
    pose = { ...rest }
  }

  function toggleCover() {
    if (grab || leaf) return
    halt()
    reading = false
    closed = !closed
  }

  function doubleClick(event) {
    if (!event.target.closest?.('[data-notebook-scene] .volume') || event.target.closest('a')) return
    event.preventDefault()
    toggleCover()
  }

  function keyboard(event) {
    if (event.altKey || event.ctrlKey || event.metaKey) return
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault()
      turn(event.key === 'ArrowRight' ? 1 : -1)
    }
  }

</script>

<svelte:window onresize={fitViewport} ondblclick={doubleClick} onpointermove={move} onpointerup={finish} onpointercancel={(event) => finish(event, true)} />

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
    <div class={['volume', { closed, dragging: grab?.type === 'book' || moving }]} style:transform={`translate3d(${pose.x}px,${pose.y}px,0) rotateX(${pose.pitch}deg) rotateZ(${pose.roll}deg) scale(${pose.zoom})`}>
      <div class="leather" aria-hidden="true"></div>
      <button class="cover-grip" aria-label="Grab the leather binding" title="Drag the leather edge" onpointerdown={(event) => begin(event, 'book')} onkeydown={keyboard}></button>
      <div class="page-block" aria-hidden="true"></div>
      <div class="ribbon" aria-hidden="true"></div>
      <article class="sheet left" inert={closed || Boolean(leaf)} onpointerdown={(event) => begin(event, 'sheet', -1)} oncontextmenu={(event) => event.preventDefault()}>
        {#if leaf?.direction === -1}{@render left(notebookEntries[page - 1], page - 1)}
        {:else}{@render left(entry, page)}{/if}
      </article>
      <article class="sheet right" inert={closed || Boolean(leaf)} onpointerdown={(event) => begin(event, 'sheet', 1)} oncontextmenu={(event) => event.preventDefault()}>
        {#if leaf?.direction === 1}{@render right(notebookEntries[page + 1], page + 1, false)}
        {:else}{@render right(entry, page, !leaf)}{/if}
      </article>

      {#if leaf}
        <div
          class={['leaf', leaf.direction > 0 ? 'forward' : 'backward']}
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

      <button
        class="front-cover"
        aria-label="Reopen engineering notebook"
        tabindex={closed ? 0 : -1}
        aria-hidden={!closed}
        onpointerdown={(event) => begin(event, 'book')}
        onclick={(event) => { if (event.detail === 0) toggleCover() }}
      >
        <span class="cover-inside" aria-hidden="true"></span>
        <span class="cover-title" aria-hidden="true">
          <small>SMIT BARVE</small>
          <strong>Engineering<br />Notebook</strong>
          <span class="cover-emblem">✦</span>
        </span>
      </button>

      <button class="spine" aria-label="Drag binding to move and tilt the book" title="Drag to move and tilt" onpointerdown={(event) => begin(event, 'book')} onclick={(event) => { if (event.detail === 0) toggleCover() }} onkeydown={keyboard}></button>
      <button class="corner previous" aria-label="Drag left corner right to turn back" disabled={page === 0} onpointerdown={(event) => begin(event, 'sheet', -1)} onclick={(event) => { if (event.detail === 0) turn(-1) }} onkeydown={keyboard}></button>
      <button class="corner next" aria-label="Drag right corner left to turn forward" disabled={page === notebookEntries.length - 1} onpointerdown={(event) => begin(event, 'sheet', 1)} onclick={(event) => { if (event.detail === 0) turn(1) }} onkeydown={keyboard}></button>
    </div>
  </div>

  <div class="book-controls">
    <p>{closed ? 'Double-click the cover to reopen.' : 'Drag a sheet to turn it. Double-click to close.'}</p>
    <div class="actions">
      <button onkeydown={keyboard} onclick={() => turn(-1)} disabled={closed || page === 0 || !!leaf} aria-label="Previous entry">←</button>
      <output aria-live="polite">{page + 1} / {notebookEntries.length}</output>
      <button onkeydown={keyboard} onclick={() => turn(1)} disabled={closed || page === notebookEntries.length - 1 || !!leaf} aria-label="Next entry">→</button>
      <button onkeydown={keyboard} onclick={reset}>Reset view</button>
      <button disabled={closed} aria-expanded={reading} onclick={() => reading = !reading}>{reading ? 'Back to book' : 'Read entry'}</button>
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
    image-rendering: pixelated;
    background: linear-gradient(90deg, #1e090b44, transparent 38%, #1d08074d 50%, transparent 64%),
      url('/img/notebook/leather.png') 0 0 / 96px 96px;
    border: 4px solid #b07a4e;
    outline: 3px solid #311915;
    box-shadow: inset 0 0 0 4px #48241b, 18px 18px 0 7px #0006;
  }
  .leather::after {
    content: '';
    position: absolute;
    inset: 2px;
    border: 2px dashed #cd925b;
    opacity: .75;
  }
  .cover-grip {
    position: absolute;
    inset: -10px -11px -13px;
    z-index: -1;
    transform: translateZ(-2px);
    background: transparent;
    border: 0;
    cursor: grab;
    touch-action: none;
  }
  .cover-grip:active { cursor: grabbing; }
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
    background: url('/img/notebook/ribbon.png') 0 0 / 96px 96px;
    image-rendering: pixelated;
    transform: translateZ(-3px) rotateZ(-14deg);
    clip-path: polygon(0 0, 100% 0, 100% 100%, 75% 100%, 75% 84%, 25% 84%, 25% 100%, 0 100%);
  }
  .sheet, .leaf { position: absolute; top: 0; bottom: 0; width: 50%; }
  .sheet, .face {
    box-sizing: border-box;
    padding: 1.65em 1.45em 22px;
    overflow: hidden;
    background: repeating-linear-gradient(0deg, #92674426 0 1px, transparent 1px 18px),
      url('/img/notebook/paper.png') 0 0 / 96px 96px;
    image-rendering: pixelated;
  }
  .sheet { touch-action: none; cursor: ew-resize; user-select: none; }
  .sheet:active { cursor: grabbing; }
  .sheet.left { left: 0; }
  .sheet.right { left: 50%; }
  .left { box-shadow: inset -13px 0 17px -10px #76583d, inset 2px 0 #ddbc8c; }
  .right { box-shadow: inset 13px 0 17px -10px #76583d, inset -2px 0 #ddbc8c; }
  .leaf {
    transform: translateZ(3px) rotateY(var(--angle));
    transform-style: preserve-3d;
    pointer-events: none;
  }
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
  .front-cover {
    position: absolute;
    inset: -8px -11px -12px 50%;
    padding: 0;
    border: 0;
    background: transparent;
    transform-origin: left center;
    transform: translateZ(12px) rotateY(-180deg);
    transform-style: preserve-3d;
    visibility: hidden;
    pointer-events: none;
    touch-action: none;
    transition: transform 360ms cubic-bezier(.25,.65,.25,1), visibility 0s linear 360ms;
  }
  .closed .front-cover {
    transform: translateZ(12px) rotateY(0);
    visibility: visible;
    pointer-events: auto;
    cursor: grab;
    transition: transform 360ms cubic-bezier(.25,.65,.25,1), visibility 0s;
  }
  .front-cover:active { cursor: grabbing; }
  .cover-title, .cover-inside {
    position: absolute;
    inset: 0;
    display: grid;
    backface-visibility: hidden;
    image-rendering: pixelated;
    border: 4px solid #ab7145;
  }
  .cover-title {
    color: #f8cd81;
    align-content: center;
    justify-items: center;
    gap: .75em;
    background: linear-gradient(90deg, #1c0c11aa, transparent 13%), url('/img/notebook/leather.png') 0 0 / 96px 96px;
    box-shadow: 0 0 0 2px #371e1b, inset 0 0 0 5px #663820;
    text-align: center;
  }
  .cover-title::before {
    position: absolute;
    inset: 9px;
    border: 2px dashed #d3995e;
    content: '';
  }
  .cover-title strong { font: bold clamp(17px, 3vw, 36px)/1.08 Georgia, serif; }
  .cover-title small { font-size: .8em; letter-spacing: .15em; }
  .cover-emblem { font-size: 1.5em; }
  .cover-inside {
    transform: rotateY(180deg);
    background: url('/img/notebook/paper.png') 0 0 / 96px 96px;
  }
  .closed .sheet.left { visibility: hidden; transition: visibility 0s linear 300ms; }
  .closed .leather, .closed .page-block, .closed .cover-grip {
    clip-path: inset(0 0 0 50%);
    transition: clip-path 320ms ease;
  }
  .closed .spine, .closed .corner { visibility: hidden; }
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
    .volume, .front-cover, .closed .front-cover, .closed .sheet.left,
    .closed .leather, .closed .page-block, .closed .cover-grip { transition: none; }
  }
</style>
