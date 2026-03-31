import { TourismPageTemplate } from '@/components/tourism/TourismPageTemplate'

export const metadata = { title: 'Ananthapuramu Cluster | Innovators Conclave' }

const locations = [
  {
    id: 'tower-clock',
    name: 'Tower Clock',
    description: 'Located in the heart of Anantapur, built in memory of the martyrs of the Indian independence movement. Its structure represents the date of independence, August 15, 1947.',
    imageUrl: '/tourism/ananthapuram_cluster/Tower Clock.png'
  },
  {
    id: 'padmasri-museum',
    name: 'Padmasri Kalluru Subbarao District Archaeological Museum',
    description: 'First started in 1992 and recently revamped with modern features in 2024. It was named after Padmasri Kalluru Subbarao, a great freedom fighter and outstanding personality.',
    imageUrl: '/tourism/ananthapuram_cluster/Padmasri Kalluru Subbarao District Archaeological Museum.png'
  },
  {
    id: 'peace-memorial-hall',
    name: 'Peace Memorial Hall',
    description: 'Located on high-rise ground opposite the district court, it is a grand structure spanning 2 acres. Established in 1921 after WWI, it continues to serve as a community reading hall.',
    imageUrl: '/tourism/ananthapuram_cluster/PEACE MEMORIAL HALL.png'
  },
  {
    id: 'town-congregational-church',
    name: 'Town Congregational Church',
    description: 'Built in 1931, previously known as the South Indian United Church. This church holds daily prayers and is maintained by the London Missionary Society and the Telugu church council.',
    imageUrl: '/tourism/ananthapuram_cluster/Town Congregational Church.png'
  },
  {
    id: 'ananthasagaram-tank',
    name: 'Ananthasagaram Tank',
    description: 'A large, significant irrigation tank supporting agricultural and domestic water needs. It offers panoramic, lush scenery especially during the monsoon season.',
    imageUrl: '/tourism/ananthapuram_cluster/Ananthasagaram Tank.png'
  },
  {
    id: 'nagaravanam',
    name: 'Nagaravanam Eco-Tourism Park',
    description: 'An eco-tourist park conceived by the Forest department to promote environmental consciousness, tree love, and ecology among students and the public.',
    imageUrl: '/tourism/ananthapuram_cluster/Nagaravanam Eco-Tourism Park.png'
  },
  {
    id: 'subramanyeswara-pampanur',
    name: 'Sri Subramaneswara Swamy Temple, Pampanur',
    description: 'A deeply significant 500-year-old temple where Sri Subramaniashwara is enshrined with seven heads, uniquely consolidating various forms of Shakti and providing a serene spiritual retreat.',
    imageUrl: '/tourism/ananthapuram_cluster/Sri Subramaneswara Swamy Temple, Pampanur (V), Atmakur (M).png'
  },
  {
    id: 'mpr-dam',
    name: 'MPR (Mid Pennar Reservoir) Dam',
    description: 'Constructed across River Pennar, the dam is an attractive location for nature lovers offering panoramic sunrise and sunset views alongside its large 5.17 TMC capacity reservoir.',
    imageUrl: '/tourism/ananthapuram_cluster/MPR (Mid Pennar Reservoir) Dam, Penakacherla (V), Garladinne (M).png'
  },
  {
    id: 'lakshmi-narasimha-swamy',
    name: 'Sri Lakshmi Narasimha Swamy Temple, Penna Ahobilam',
    description: 'A highly venerated temple built by Sri Krishna Devarayala on a small hill in 1478. Considered a powerful Swayambu kshetra, drawing devotees for deep spiritual and physical healings.',
    imageUrl: '/tourism/ananthapuram_cluster/Sri Lakshmi Narasimha swamy temple, Penna Ahobilam(V), Uravakonda (M).png'
  }
]

export default function Page() {
  return <TourismPageTemplate title="Ananthapuramu Cluster" locations={locations} />
}
