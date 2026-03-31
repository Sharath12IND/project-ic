import { TourismPageTemplate } from '@/components/tourism/TourismPageTemplate'

export const metadata = { title: 'Places of Interest | Innovators Conclave' }

const locations = [
  {
    id: 'gugudu',
    name: 'Gugudu',
    description: 'The village in Narpala Mandal is at a distance of 29 kms from Anantapur and is situated among the Mutchukota Hills. It is known for its Moharum Festival and Sri Kullai Swamy is the name of the much venerated saint. Barren women are said to become fertile by paying a visit to the shrine. Fire walking ceremony is conducted on the night of the 11th day of Moharrum.',
    imageUrl: '/tourism/places_of_interest/gugudu.png'
  },
  {
    id: 'kasapuram',
    name: 'Kasapuram',
    description: 'The place is about 4 kms north of Guntakal and is known for the temple of Nettikanti Veera Anjaneya Swamy. Hindu pilgrims from several parts congregate here in large numbers specially on Saturdays and worship the deity. A huge procession is taken out once in a year on the day next to the Telugu New Year Day.',
    imageUrl: '/tourism/places_of_interest/kasapuram.png'
  },
  {
    id: 'alurkona',
    name: 'Alurkona',
    description: 'This place is at a distance of 5 kms. from Tadpatri and is known for the Sri Ranganatha Swamy Temple built on the top of the hill by Yerramaraju, a Chieftain of Bukkarayalu in 1330. There is a waterfall nearby with a perennial spring. It is a picnic spot on account of the scenic beauty.',
    imageUrl: '/tourism/places_of_interest/alurkona.png'
  },
  {
    id: 'gooty-fort',
    name: 'Gooty Fort',
    description: 'Gooty fort is majestically located at a distance of 52kms from Anantapur at a height of 300mts on a hill. It is one of the oldest hill forts in A.P. Built during the Vijayanagara era, the fort is uniquely built in the shape of a shell with 15 main doors and is significant for its water resources available at such a height.',
    imageUrl: '/tourism/places_of_interest/gooty_fort.png'
  },
  {
    id: 'tadipatri',
    name: 'Tadipatri',
    description: 'Chintala Venkataramana Temple is located in Tadipatri town which is at a distance of 52 kms from Anantapur. From Tadipatri town at a distance of 1 km., over looking the Penna river, the Bugga Ramalingeswara Temple is remarkable for a Lingam on a pedestal constantly filled with water from a small spring.',
    imageUrl: '/tourism/places_of_interest/tadipatri.png'
  },
  {
    id: 'jambu-dweepa',
    name: 'Jambu Dweepa at Konakondla',
    description: 'The Jain Mythical cosmographical diagram of Jambu Dweepa engraved on a stone on the top of the hill Alchemists at Konakondla village in Vajrakarur Mandal. The pilgrims, especially south Indian Jain pilgrims are mostly attracted by this Jambu Dweepa which is 70 kms from Anantapur. There is a hirthanka Temple with idols of Thirthankaras on Rasasidda hillock from the 13th Century A.D.',
    imageUrl: '/tourism/places_of_interest/jambu_dweepa.png'
  }
]

export default function Page() {
  return <TourismPageTemplate title="Places of Interest" locations={locations} />
}
