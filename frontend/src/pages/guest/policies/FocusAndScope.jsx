import React from 'react'
import { subjects } from '../../../data/articles'

const scope = {
  Agronomy: [
    'Planting dates and crop yields across growing seasons',
    'Crop rotations and intercropping with legumes',
    'Variety selection for local growing conditions',
    'Field trials comparing weed and pest management practices',
  ],
  'Soil Science': [
    'Soil fertility and nutrient availability',
    'Compost, organic matter and soil moisture retention',
    'Erosion control and restoration of degraded farmland',
    'Soil structure and root development under different tillage systems',
  ],
  Horticulture: [
    'Fruit and vegetable production in open fields and greenhouses',
    'Shade, temperature and crop quality',
    'Seedling propagation and nursery management',
    'Harvest timing, storage and postharvest losses',
  ],
  Agribusiness: [
    'Farm budgets, production costs and household income',
    'Market access and pricing for smallholder farmers',
    'Transport, storage and agricultural supply chains',
    'Farmer cooperatives and access to agricultural services',
  ],
  'Water Management': [
    'Irrigation schedules and crop water demand',
    'Water use in drip and surface irrigation systems',
    'Rainwater harvesting and on-farm storage',
    'Field drainage and crop responses to waterlogging',
  ],
}

export default function FocusAndScope() {
  return <main className="grid content-start gap-8 min-w-0">
    <div>
      <p className="caption text-[13px] leading-4 mb-2.5">Journal Policy</p>
      <h1 className="display text-4xl sm:text-5xl sm:leading-[50px]">Focus and Scope</h1>
    </div>
    <article className="grid gap-8 rounded-xl bg-white border border-[#ddd] p-5 sm:p-8 text-base leading-6">
      <div className="grid gap-4">
        <p>Agrima welcomes field trials, farm surveys and reviews that help readers understand how agricultural practices affect crops, natural resources and farm livelihoods.</p>
        <p>Authors should describe the study site, methods and local conditions so readers can judge where the findings apply. The five subject areas below illustrate the journal’s scope in this demo.</p>
      </div>
      {subjects.map(([name]) => (
        <section key={name} className="grid gap-4">
          <h2 className="display text-[28px] leading-8">{name}</h2>
          <ul className="list-disc pl-6">
            {scope[name].map(item => <li key={item}>{item}</li>)}
          </ul>
        </section>
      ))}
    </article>
  </main>
}
