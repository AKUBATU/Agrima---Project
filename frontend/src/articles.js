export const subjects = [
  ['Agronomy', 'Crops and cultivation'],
  ['Soil Science', 'Soil health and fertility'],
  ['Horticulture', 'Fruit and vegetables'],
  ['Agribusiness', 'Markets and farm income'],
  ['Water Management', 'Irrigation and drainage'],
]

// Fictional records for the guest interface.
export const articles = [
  [0, 'Rice Yields Across Planting Seasons in West Java', 'Ayu Lestari, Bima Putra', '2026-04-12', 'paddy harvest', 'This study compares rice harvests from two planting seasons. The example records show how planting dates and rainfall can be evaluated together when planning a crop calendar.', 'rice-seasons', 'Universitas Tani Nusantara', '1–12'],
  [1, 'Compost and Soil Moisture in Upland Fields', 'Dewi Santoso', '2026-01-20', 'organic matter', 'This field comparison examines moisture retention in plots with and without compost. Weekly observations illustrate how organic matter can affect water availability between rain events.', 'compost-moisture', 'Universitas Bumi Lestari', '13–22'],
  [2, 'Shade and Tomato Quality in Small Greenhouses', 'Rani Wijaya', '2025-10-05', 'vegetables canopy', 'Tomatoes grown under three shade levels were compared for fruit size and color. The example highlights the trade-off between heat protection and available light.', 'tomato-shade', 'Institut Pertanian Arunika', '23–34'],
  [3, 'Local Markets for Smallholder Coffee Farms', 'Arif Hidayat', '2025-07-14', 'prices income', 'This survey compares transport costs and farm income across two coffee marketing channels. It illustrates how distance to market can influence returns to smallholders.', 'coffee-markets', 'Universitas Cakrawala Tani', '35–46'],
  [4, 'Drip Irrigation for Dry Season Vegetables', 'Bima Putra', '2025-03-08', 'water efficiency', 'This study compares water use under drip and surface irrigation. Sample measurements illustrate the relationship between watering frequency, soil moisture and vegetable yield.', 'drip-irrigation', 'Universitas Tani Nusantara', '47–54'],
  [0, 'Crop Rotation in Rainfed Maize Systems', 'Nina Sari', '2024-11-21', 'corn legumes', 'The trial compares continuous maize with a maize and legume rotation. Seasonal records illustrate how crop sequences can influence harvest stability in rainfed fields.', 'maize-rotation', 'Institut Pertanian Arunika', '55–64'],
].map(([subject, title, author, date, keywords, abstract, id, affiliation, pages]) => ({
  id, affiliation, pages, doi: `10.0000/agrima.demo.${id}`,
  pdf: import.meta.env.BASE_URL + 'samples/' + date + '.pdf',
  category: subjects[subject][0], title, author, date, keywords, abstract,
  year: date.slice(0, 4), volume: Number(date.slice(0, 4)) - 2020,
  issue: Math.ceil(Number(date.slice(5, 7)) / 3),
}))

export function editionId({ year, volume, issue }) {
  return `${year}-${volume}-${issue}`
}

export const editions = Array.from(new Map(articles.map(article => {
  const { year, volume, issue, date } = article
  const id = editionId(article)
  return [id, { id, year, volume, issue, date, label: `Vol. ${volume} No. ${issue} (${year})` }]
})).values()).sort((a, b) => b.year - a.year || b.issue - a.issue)

export function filterArticles({ q = '', category = '', year = '', sort = '', edition = '',
  author = '', from = '', to = '' }) {
  const writer = author.trim().toLowerCase()
  const terms = q.trim().toLowerCase().split(/\s+/)
  return articles.filter(a => {
    const text = [a.title, a.author, a.category, a.keywords].join(' ').toLowerCase()
    return (!edition || editionId(a) === edition)
      && (!category || category === a.category) && (!year || year === a.year)
      && (!writer || a.author.toLowerCase().includes(writer))
      && (!from || a.date >= from) && (!to || a.date <= to)
      && terms.every(term => text.includes(term))
  }).sort((a, b) => sort === 'title' ? a.title.localeCompare(b.title)
    : sort === 'oldest' ? a.date.localeCompare(b.date) : b.date.localeCompare(a.date))
}
