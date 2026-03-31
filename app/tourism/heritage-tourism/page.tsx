import { TourismPageTemplate } from '@/components/tourism/TourismPageTemplate'

export const metadata = { title: 'Heritage Tourism | Innovators Conclave' }

const locations = [
  {
    id: 'tower-clock',
    name: 'Tower Clock',
    description: 'The clock tower is a structure located in the heart of Anantapur, built in memory of the martyrs of the Indian independence movement. Its radius is 15 feet and height is 47 feet, representing August 15, 1947.',
    imageUrl: '/tourism/heritage_tourism/tower_clock.png'
  },
  {
    id: 'padmasri-museum',
    name: 'Padmasri Kalluru Subbarao District Archaeological Museum',
    description: 'First started on 28-10-1992 in the name of Padmasri Kalluru Subbarao, a great freedom fighter. The new modern building was made available to the public in 2024.',
    imageUrl: '/tourism/heritage_tourism/padmasri_museum.png'
  },
  {
    id: 'peace-memorial-hall',
    name: 'Peace Memorial Hall',
    description: 'Located on a high-rise ground opposite the district court building, built during the British era. It was inaugurated in 1921 to recover public subscription at the end of WWI, and now serves as a community reading hall.',
    imageUrl: '/tourism/heritage_tourism/peace_memorial_hall.png'
  },
  {
    id: 'kundurpi-fort',
    name: 'Kundurpi Fort',
    description: 'Approximately 94 km away from Anantapuramu, this Palygar hill fort is named after local goddess Kundrupamma. It includes many temples and post-Vijayanagara period monuments reflecting its glorious past.',
    imageUrl: '/tourism/heritage_tourism/kundurpi_fort.png'
  },
  {
    id: 'rayadurgam-fort',
    name: 'Rayadurgam Fort',
    description: 'Once under the rule of Vijayanagara kings, Rayadurgam is a prominent Jain center. Monuments include a 10-foot Dashabhuja Ganapati statue and ancient stone rock beds nearby.',
    imageUrl: '/tourism/heritage_tourism/rayadurgam_fort.png'
  },
  {
    id: 'rasasiddula-gutta',
    name: 'Rasasiddula Gutta (Jaina Site)',
    description: 'Birthplace of Jaina Acharya Kundakunda, the hillock features Jaina sculptures, caves with rock beds, and unique carvings like Jambu Dweepa depicting Jain cosmology.',
    imageUrl: '/tourism/heritage_tourism/rasasiddula_gutta.png'
  },
  {
    id: 'gooty-fort',
    name: 'Gooty Fort',
    description: 'One of the major hill forts historically significant from the 7th century CE. With inscriptions, gateways, and bastions, it showcases centuries of history across different reigns.',
    imageUrl: '/tourism/heritage_tourism/gooty_fort.png'
  },
  {
    id: 'bugga-ramalingeswara',
    name: 'Bugga Ramalingeswara Swamy Temple',
    description: 'Built in the 16th century in Tadipatri. It features Dravidian architecture and a Shiva Linga continuously bathed by a natural spring.',
    imageUrl: '/tourism/heritage_tourism/bugga_ramalingeswara_swamy_temple.png'
  },
  {
    id: 'chintala-venkataramana',
    name: 'Chintala Venkataramana Swamy Temple',
    description: 'Dedicated to Lord Venkateswara, this 16th-century temple is known for its architectural excellence, a grand gopuram, and intricately carved mandapa.',
    imageUrl: '/tourism/heritage_tourism/chintala_venkataramana_swamy_temple.png'
  }
]

export default function Page() {
  return <TourismPageTemplate title="Heritage Tourism" locations={locations} />
}
