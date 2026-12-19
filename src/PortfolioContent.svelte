<script>
  import { about, contact, person, projects, projectSections } from './portfolio.js'
</script>

<h1>{person.name}</h1>
<p>{person.intro}</p>
<p>{person.tagline}</p>
<section data-route="work">
  <h2 tabindex="-1">Work</h2>
  {#each projects as project, index (project.slug)}
    <article data-item={index}>
      <h3>{project.name}</h3>
      <p>{project.client ? project.client + '. ' : ''}{project.when}.</p>
      {#each project.summary as paragraph}<p>{paragraph}</p>{/each}
      {#if project.demo}<p><a href={project.demo.href}>{project.demo.label}</a></p>{/if}
      {#if project.shots?.length}
        <h4>Pictures</h4>
        {#if project.shots.length > 1}
          <button type="button" data-pictures>Show the next picture</button>
        {/if}
        <ul>
          {#each project.shots as picture}<li>{picture.alt}</li>{/each}
        </ul>
      {/if}
      {#each projectSections as [label, field]}
        {#if project[field]?.length}
          <h4>{label}</h4>
          {#each project[field] as paragraph}<p>{paragraph}</p>{/each}
        {/if}
      {/each}
      {#if project.tech}<h4>Built with</h4><p>{project.tech}</p>{/if}
      {#if project.links.length}
        <ul>
          {#each project.links as link}
            <li><a href={link.href} target="_blank" rel="noopener">{link.label}</a></li>
          {/each}
        </ul>
      {/if}
    </article>
  {/each}
</section>
<section data-route="about">
  <h2 tabindex="-1">About</h2>
  <p>{about.banner.alt}</p>
  {#each about.hello as paragraph}<p>{paragraph}</p>{/each}
  <p>{about.place}</p>
  {#each about.sections as section}
    {#if section.id}
      <h3 id={section.id} tabindex="-1">{section.label}</h3>
    {:else}
      <h3>{section.label}</h3>
    {/if}
    {#each section.text ?? [] as paragraph}<p>{paragraph}</p>{/each}
    {#if section.list}
      <ul>{#each section.list as item}<li>{item}</li>{/each}</ul>
    {/if}
    {#if section.links}
      <ul>
        {#each section.links as link}
          <li><a href={link.href} target="_blank" rel="noopener">{link.label}</a></li>
        {/each}
      </ul>
    {/if}
  {/each}
</section>
<section data-route="contact">
  <h2 tabindex="-1">Say hi</h2>
  <p>{contact.line} <a href={'mailto:' + contact.email}>{contact.email}</a></p>
</section>
