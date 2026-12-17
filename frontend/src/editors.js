// Fictional editorial team for the guest preview.
export const boardMembers = [
  {
    "role": "Editor-in-Chief",
    "name": "Ratna Wulandari",
    "department": "Department of Agronomy",
    "institution": "Universitas Tani Nusantara",
    "country": "Indonesia"
  },
  {
    "role": "Managing Editor",
    "name": "Dimas Pratama",
    "department": "Center for Agricultural Research",
    "institution": "Institut Pertanian Arunika",
    "country": "Indonesia"
  },
  {
    "role": "Section Editors",
    "name": "Maya Lestari",
    "department": "Department of Soil Science",
    "institution": "Universitas Bumi Lestari",
    "country": "Indonesia"
  },
  {
    "role": "Editorial Assistants",
    "name": "Rizky Mahendra",
    "department": "Faculty of Agriculture",
    "institution": "Universitas Cakrawala Tani",
    "country": "Indonesia"
  },
  {
    "name": "Nur Aisyah",
    "institution": "Institut Pertanian Seraya",
    "country": "Malaysia"
  },
  {
    "name": "Arun Chaiwat",
    "institution": "Mekhala Agricultural College",
    "country": "Thailand"
  }
]

export const masthead = boardMembers.filter(member => member.role)
