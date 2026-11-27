export const courses = [
  {
    id: 1,
    name: "Développement Web",
    teacher: "M. Dupont",
    day: "Lundi",
    time: "08h15 - 10h00",
    room: "Salle 204",
    description: "Introduction à HTML, CSS et JavaScript.",
    assessments: [
      {
        name: "Examen HTML / CSS",
        date: "10.12.2026",
        type: "Examen"
      },
      {
        name: "Projet site web",
        date: "15.01.2027",
        type: "Projet"
      }
    ]
  },
  {
    id: 2,
    name: "Bases de données",
    teacher: "Mme Martin",
    day: "Mardi",
    time: "10h15 - 12h00",
    room: "Salle 105",
    description: "Conception et manipulation de bases de données.",
    assessments: [
      {
        name: "Test SQL",
        date: "12.12.2026",
        type: "Test"
      }
    ]
  },
  {
    id: 3,
    name: "Réseaux",
    teacher: "M. Rochat",
     day: "Jeudi",
    time: "13h15 - 15h00",
    room: "Laboratoire 2",
    description: "Découverte des réseaux informatiques.",
    assessments: [
      {
        name: "Évaluation TCP/IP",
        date: "20.01.2027",
        type: "Examen"
      }
    ]
  }
]