<script>
  import { findDemoPassage } from './indexer-demo.js'

  let { dialog = $bindable() } = $props()
  let query = $state('How do I calibrate the sensor?')
  let submitted = $state(false)
  let result = $state(null)
  let evidence = $state(false)

  const examples = [
    'How do I calibrate the sensor?',
    'Can I resume a file transfer?',
    'How do I reset my password?',
  ]

  function search(text) {
    query = text
    result = findDemoPassage(text)
    submitted = true
    evidence = false
  }
</script>

<dialog bind:this={dialog} aria-labelledby="demo-title">
  <header>
    <h2 id="demo-title">Follow the evidence</h2>
    <form method="dialog"><button aria-label="Close Indexer demo">×</button></form>
  </header>
  <p>Try a question against three sample documents. This demo uses keyword matching to illustrate Indexer's evidence flow.</p>
  <form class="search" onsubmit={(event) => { event.preventDefault(); search(query) }}>
    <label for="demo-query">Search the workspace</label>
    <div>
      <input id="demo-query" bind:value={query} required />
      <button type="submit">Search</button>
    </div>
  </form>
  <div class="examples">
    {#each examples as example}
      <button type="button" onclick={() => search(example)}>{example}</button>
    {/each}
  </div>

  <div aria-live="polite">
    {#if result}
      {#key result}
        <ol class="trace">
          <li><span>Document</span>{result.title}</li>
          <li><span>Section</span>{result.section}</li>
          <li><span>Topic</span>{result.topic}</li>
        </ol>
      {/key}
      <button aria-expanded={evidence} onclick={() => evidence = !evidence}>{evidence ? 'Hide source passage' : 'Open source passage'}</button>
      {#if evidence}
        <figure>
          <blockquote>{result.passage}</blockquote>
          <figcaption>{result.title} · {result.locator}</figcaption>
        </figure>
      {/if}
    {:else if submitted}
      <p>No matching passage. Try one of the sample questions.</p>
    {/if}
  </div>
</dialog>

<style>
  dialog {
    box-sizing: border-box;
    width: min(680px, calc(100% - 24px));
    max-height: calc(100dvh - 24px);
    padding: clamp(14px, 4vw, 28px);
    overflow: auto;
    border: 2px solid #bfaafa;
    color: #efeee8;
    background: #101017;
    font: 15px/1.45 ui-monospace, monospace;
    user-select: text;
  }
  dialog::backdrop { background: #000c; }
  header, .search div { display: flex; gap: 8px; align-items: center; }
  header { justify-content: space-between; }
  h2, figure { margin: 0; }
  button, input { color: inherit; font: inherit; border: 1px solid #9d87db; background: #1d192a; padding: 7px 10px; }
  button { cursor: pointer; }
  button:hover { background: #3a2d56; }
  button:focus-visible, input:focus-visible { outline: 2px solid #dcf87a; outline-offset: 2px; }
  input { min-width: 0; flex: 1; }
  label { display: block; margin-bottom: 5px; }
  .examples { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 10px; }
  .examples button { font-size: 12px; }
  .trace { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; padding: 0; list-style: none; }
  li { padding: 8px; border-top: 2px solid #dcf87a; background: #242030; animation: appear 220ms steps(4) both; }
  li:nth-child(2) { animation-delay: 80ms; }
  li:nth-child(3) { animation-delay: 160ms; }
  li span, figcaption { display: block; color: #c7b0ff; font-size: 12px; }
  figure { padding: 10px; margin-top: 10px; border-left: 2px solid #dcf87a; background: #1b1a24; }
  blockquote { margin: 0 0 6px; }
  @keyframes appear { from { opacity: 0; } }
  @media (max-width: 420px) { .trace { grid-template-columns: 1fr; } }
  @media (prefers-reduced-motion: reduce) { li { animation: none; } }
</style>
