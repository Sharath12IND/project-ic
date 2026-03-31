import { TourismPageTemplate } from '@/components/tourism/TourismPageTemplate'

export const metadata = { title: 'Religious Tourism | Innovators Conclave' }

const locations = [
  {
    id: 'lakshmi-narasimha-swamy',
    name: 'Sri Lakshmi Narasimha Swamy Temple, Pennahobilam',
    description: 'This temple was built in the year 1478 by Sri Krishna Devarayala on a hill next to the Uravakonda road. It is highly venerated, with legends linking it to the incarnation of Lord Narasimha when he stepped his foot towards Penna river forming a gorge.',
    imageUrl: '/tourism/religious_tourism/Sri Lakshmi Narasimha swamy temple.png'
  },
  {
    id: 'malahobila',
    name: 'Sri Malahobila Narasimha Swamy Temple, Y.Kothapalli',
    description: 'When Lord Narasimha killed Hiranyakashipu, he stepped his right foot here leaving a crater under the foot of the hill, thus getting the name Malahobilam. Navahnika Brahmotsavams are held here grandly.',
    imageUrl: '/tourism/religious_tourism/Sri Malahobila Narasimha swamy temple.png'
  },
  {
    id: 'subramanyeswara-pampanur',
    name: 'Sri Subramaneswara Swamy Temple, Pampanur',
    description: 'Built during the Vijayanagara Empire by Sri Vyasarayu 500 years ago. Subramaniashwara is enshrined in a seven-headed serpent form representing deep spiritual layers of Yoga Tattva and Kala Tattva.',
    imageUrl: '/tourism/religious_tourism/Sri Subramaneswara swamy temple, Pampanur(V), Atmakur(M).png'
  },
  {
    id: 'kullaya-swamy',
    name: 'Sri Kullaya Swamy Temple, Gugudu',
    description: 'Renowned for Moharam celebrations, this temple houses a revered saint where barren women pray for fertility. Historical ties reflect unity amongst diverse castes joining in the annual fair processing of the diety.',
    imageUrl: '/tourism/religious_tourism/Sri Kullaya swamy temple.png'
  },
  {
    id: 'suryanarayana',
    name: 'Sri Suryanarayana Swamy Temple, Budagavi',
    description: 'This oldest Surya temple from the 13th Century Chola Kingdom gives Lord Surya darshan facing south. It features a beautifully constructed unique three-stone setup highlighting Brahma, Maheswara, and Vishnu forms throughout the day.',
    imageUrl: '/tourism/religious_tourism/Sri Suryanarayana swamy temple, Budagavi(V), Uravakonda(M).png'
  },
  {
    id: 'subramaneswara-kotanka',
    name: 'Sri Subramaneswara Swamy Temple, Kotanka',
    description: 'Manifested as a seven-headed serpent, Sri Swamy draws large devotees. The associated pond is famous for water that cures diseases and stays constant no matter the usage.',
    imageUrl: '/tourism/religious_tourism/Sri Subramaneswara swamy temple, Kotanka(V), Garladinne(M).png'
  },
  {
    id: 'nettikanti',
    name: 'Sri Nettikanti Anjaneya Swamy Temple, Kasapuram',
    description: 'Enshrined originally by Sri Vyasaraya in 1521, Lord Anjaneya’s presence is believed to remedy deep sufferings. The deity grants strength, success, prosperity, and fulfillment to all dedicated worshippers.',
    imageUrl: '/tourism/religious_tourism/Sri Nettikanti Anjaneya swamy temple, Kasapuram(V), Guntakal(M).png'
  },
  {
    id: 'bolikonda',
    name: 'Sri Bolikonda Ranganatha Swamy Temple, Thondapadu',
    description: 'Located on the white rock "Swetha Giri" hills. Legend has it Lord Maha Vishnu rested here, converting early sages\' prayers into a deeply rooted continuous festival traditionally celebrated in February and March.',
    imageUrl: '/tourism/religious_tourism/Sri Bolikonda Ranganatha swamy temple, Thondapadu(V), Gooty(M).png'
  },
  {
    id: 'bhogeswara',
    name: 'Sri Bhogeswara & Chennakeshava Swamy Temple, Pamidi',
    description: 'Built during the Chola dynasty along the Penna River. This unique temple involves legends of a snake tied to a Shiva Linga, leading to the name Pamumudi which gradually changed to Pamidi.',
    imageUrl: '/tourism/religious_tourism/Sri Bhogeswara & Chennakeshava swamy temple, Pamidi(V&M).png'
  },
  {
    id: 'anjaneya-nemakal',
    name: 'Sri Anjaneya Swamy Temple, Nemakal',
    description: 'A deeply sacred Anjaneya temple managed meticulously over generations. Worshippers believe a visit guarantees profound blessings and continuous well-being.',
    imageUrl: '/tourism/religious_tourism/Sri Anjaneya Swamy temple, Nemakal(V) Bommanahal(M).png'
  },
  {
    id: 'anjaneya-muradi',
    name: 'Sri Anjaneya Swamy Temple, Muradi',
    description: 'Installed by Sri Vyasaraya in the 16th century alongside Kasapuram. Performing rounds and bearing specific rituals is popularly claimed to predict the success of personal intentions based on floral droppings from the idol’s shoulders.',
    imageUrl: '/tourism/religious_tourism/Sri Anjaneya swamy temple, Muradi(V), D.Hirehal(M).png'
  }
]

export default function Page() {
  return <TourismPageTemplate title="Religious Tourism" locations={locations} />
}
