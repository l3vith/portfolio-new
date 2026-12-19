<script>
  import { demoEdges, demoNodes } from './indexer-demo.js'

  let { dialog = $bindable() } = $props()
  let selected = $state.raw(null)
  let hovered = $state.raw(null)
  let focused = $state.raw(null)
  const active = $derived(hovered ?? focused ?? selected)
  const compared = $derived(active?.nodes?.map((node, index) => ({
    ...node,
    ...highlight(node.passage, active.matches[index]),
  })) ?? [])
  const nodesById = new Map(demoNodes.map(node => [node.id, node]))
  const graphHeight = 46

  const edges = demoEdges.map(edge => {
    const from = nodesById.get(edge.from)
    const to = nodesById.get(edge.to)
    const dx = to.x - from.x
    const dy = to.y - from.y
    return {
      ...edge,
      nodes: [from, to],
      style: `left:${from.x}%;top:${from.y / graphHeight * 100}%;width:${Math.hypot(dx, dy)}%;--angle:${Math.atan2(dy, dx)}rad`,
    }
  })

  function highlight(passage, match) {
    const start = passage.toLowerCase().indexOf(match)
    if (start === -1) return { before: passage, match: '', after: '' }
    const end = start + match.length
    return {
      before: passage.slice(0, start),
      match: passage.slice(start, end),
      after: passage.slice(end),
    }
  }
</script>

<dialog bind:this={dialog} aria-labelledby="demo-title" onclose={() => {
  selected = null
  hovered = null
  focused = null
}}>
  <header>
    <h2 id="demo-title">Passage graph</h2>
    <form method="dialog"><button class="close" aria-label="Close Indexer demo">×</button></form>
  </header>
  <p class="instructions">Hover, focus, or tap a node to read its sample passage. Explore a link to see what the passages share.</p>

  <div class="graph" style:aspect-ratio={100 / graphHeight} role="group" aria-label="Sample document passages and their links">
    {#each edges as edge (edge.name)}
      <button
        type="button"
        class={['edge', { active: active === edge, connected: edge.nodes.includes(active) }]}
        style={edge.style}
        aria-label={`Link: ${edge.nodes[0].name} and ${edge.nodes[1].name}, ${edge.name}`}
        aria-pressed={selected === edge}
        onpointerenter={() => hovered = edge}
        onpointerleave={() => hovered = null}
        onfocus={() => focused = edge}
        onblur={() => focused = null}
        onclick={() => selected = edge}
      ><span>{edge.name}</span></button>
    {/each}
    {#each demoNodes as node (node.id)}
      <button
        type="button"
        class={['node', { active: active === node, connected: active?.nodes?.includes(node) }]}
        style:left={node.x + '%'}
        style:top={node.y / graphHeight * 100 + '%'}
        aria-label={`Passage: ${node.name}`}
        aria-pressed={selected === node}
        onpointerenter={() => hovered = node}
        onpointerleave={() => hovered = null}
        onfocus={() => focused = node}
        onblur={() => focused = null}
        onclick={() => selected = node}
      >{node.name}</button>
    {/each}
  </div>

  <div class="detail" aria-live="polite">
    {#if active?.nodes}
      <h3>{active.name}</h3>
      <p>{active.reason}</p>
      <div class="passages">
        {#each compared as node (node.id)}
          <figure>
            <blockquote>{node.before}<mark>{node.match}</mark>{node.after}</blockquote>
            <figcaption>{node.source}</figcaption>
          </figure>
        {/each}
      </div>
    {:else if active}
      <h3>{active.name}</h3>
      <figure>
        <blockquote>{active.passage}</blockquote>
        <figcaption>{active.source}</figcaption>
      </figure>
    {:else}
      <p>Select a node or a link to inspect it.</p>
    {/if}
  </div>
</dialog>

<style>
  dialog {
    box-sizing: border-box;
    width: min(780px, calc(100% - 24px));
    max-height: calc(100dvh - 24px);
    padding: clamp(12px, 3vw, 24px);
    overflow: auto;
    border: 2px solid #bfaafa;
    color: #efeee8;
    background: #101017;
    font: 14px/1.45 ui-monospace, monospace;
    user-select: text;
  }
  dialog::backdrop { background: #000c; }
  header { display: flex; justify-content: space-between; align-items: center; gap: 8px; }
  h2, h3, figure { margin: 0; }
  .instructions { color: #beb7d0; }
  button { color: inherit; font: inherit; cursor: pointer; }
  button:focus-visible { outline: 2px solid #dcf87a; outline-offset: 2px; }
  .close { border: 1px solid #9d87db; background: #1d192a; padding: 4px 10px; }
  .graph {
    position: relative;
    isolation: isolate;
    max-width: 600px;
    margin: 0 auto 12px;
    border: 1px solid #332c43;
    background: repeating-linear-gradient(0deg, #211d2b 0 1px, transparent 1px 12px),
      repeating-linear-gradient(90deg, #211d2b 0 1px, transparent 1px 12px), #121019;
  }
  .edge {
    position: absolute;
    transform-origin: left center;
    transform: translateY(-50%) rotate(var(--angle));
    height: 28px;
    padding: 0;
    border: 0;
    background: transparent;
  }
  .edge::before {
    position: absolute;
    inset: calc(50% - 1px) 0 auto;
    height: 3px;
    background: repeating-linear-gradient(90deg, #9d87db 0 7px, transparent 7px 11px);
    content: '';
  }
  .edge.active::before, .edge.connected::before {
    background: repeating-linear-gradient(90deg, #dcf87a 0 7px, transparent 7px 11px);
  }
  .edge span {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%) rotate(calc(-1 * var(--angle)));
    padding: 2px 4px;
    background: #262035;
    color: #f1ddff;
    white-space: nowrap;
    font-size: clamp(8px, 1.5vw, 11px);
    pointer-events: none;
  }
  .edge.active span { background: #dcf87a; color: #151917; }
  .node {
    position: absolute;
    z-index: 1;
    transform: translate(-50%, -50%);
    min-height: 30px;
    border: 2px solid #9d87db;
    background: #2a1f40;
    box-shadow: 3px 3px #15111e;
    padding: 4px 6px;
    white-space: nowrap;
    font-size: clamp(9px, 1.8vw, 13px);
  }
  .node.active, .node.connected { border-color: #dcf87a; }
  .node.active { background: #dcf87a; color: #131710; }
  .detail { min-height: 154px; }
  .detail p { margin: 5px 0 8px; }
  .passages { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
  figure { padding: 8px; border-left: 2px solid #9d87db; background: #1b1a24; }
  blockquote { margin: 0 0 6px; }
  figcaption { color: #c7b0ff; font-size: 12px; }
  mark { color: #171918; background: #dcf87a; }
  @media (max-width: 500px) {
    .edge span { display: none; }
    .edge.active span { display: inline; }
    .passages { grid-template-columns: 1fr; }
  }
</style>
