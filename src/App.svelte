<script>
  import { onMount } from 'svelte'
  import PortfolioContent from './PortfolioContent.svelte'
  import { startWall } from './wall.js'
  import './style.css'

  let sections
  let canvas
  let words
  let mirror
  let status

  onMount(() => startWall({ canvas, sections, words, mirror, status }))
</script>

<nav id="sections" class="mirror" aria-label="Sections" bind:this={sections}>
  <button type="button">Work</button>
  <button type="button">About</button>
  <button type="button">Say hi</button>
</nav>
<canvas id="wall" aria-hidden="true" bind:this={canvas}></canvas>
<div id="words" aria-hidden="true" bind:this={words}></div>
<main id="mirror" class="mirror" bind:this={mirror}>
  <PortfolioContent />
</main>
<p id="said" class="mirror" role="status" bind:this={status}></p>
