import React from 'react'
import { groups, sidebarRoutes } from '../../routes/navigation'
import { TemplateDownload } from '../TemplateDownload'

export default function Sidebar({ open, route }) {
  return <aside className="grid gap-6 content-start leading-6">
    {groups.map(([title, ...links], index) =>
      <section key={title} className={'grid gap-2 p-4 ' + (index === 0 ? 'dark rounded-[10px]' : 'panel')}>
        <h2 className="caption">{title}</h2>
        {index === 0 && <a className="action bg-white text-[#222] h-14" href="#submissions">Start writing your paper now!</a>}
        {links.map(link => {
          if (link === 'Manuscript Template') return <TemplateDownload key={link} compact />
          const destination = sidebarRoutes[link]
          if (destination) {
            return <a key={link} className="hover:underline aria-[current=page]:underline"
              href={`#${destination}`} aria-current={route === destination ? 'page' : undefined}>{link}</a>
          }
          return <button className="text-left hover:underline" key={link} onClick={() => open(link)}>{link}</button>
        })}
      </section>)}
    <section className="panel p-4 grid gap-2">
      <h2 className="caption">Visitor counter</h2>
      <p className="display text-[40px] leading-none">[1,234,567]</p>
      <p className="muted">Total visits</p>
    </section>
  </aside>
}
