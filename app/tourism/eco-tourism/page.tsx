import { TourismPageTemplate } from '@/components/tourism/TourismPageTemplate'

export const metadata = { title: 'Eco Tourism | Innovators Conclave' }

const locations = [
  {
    id: 'ananthasagaram-tank',
    name: 'Ananthasagaram Tank',
    description: 'Ananthasagaram Tank is a large water body in Anantapur district. It is a significant irrigation tank that supports agricultural activities. The tank is surrounded by open fields, small hills, and lush greenery, especially during the monsoon season offering beautiful, panoramic views.',
    imageUrl: '/tourism/eco_tourism/ananthasagaram_tank.png',
    link: 'https://maps.app.goo.gl/FbtuNj7y13paqeom7'
  },
  {
    id: 'nagaravanam',
    name: 'Nagaravanam Pampanuru',
    description: 'The Nagara Vanam, an eco-tourist park conceived by the Forest department with a view to make people and students environmental conscious and create love for trees and ecology, at Pampanur village.',
    imageUrl: '/tourism/eco_tourism/nagaravanam.png',
    link: 'https://www.google.com/maps/place//@14.6641388,77.4239349'
  },
  {
    id: 'jeedipalli-reservoir',
    name: 'Jeedipalli Reservoir',
    description: 'Jeedipalli Reservoir is an important water body in the region playing a crucial role in irrigation. It is surrounded by scenic views and is a popular spot for local visitors who enjoy picnics and nature walks.',
    imageUrl: '/tourism/eco_tourism/jeedipalli.png'
  },
  {
    id: 'aluru-kona',
    name: 'Aluru Kona',
    description: 'Aluru Kona is at a distance of 15 Kms from Tadipatri Town. One can find small water falls in an area in the valley, where water is ever-present. The valley with its natural beauty attracts tourists and devotees visiting throughout the year.',
    imageUrl: '/tourism/eco_tourism/aluru_kona.png'
  },
  {
    id: 'yadiki-caves',
    name: 'Yadiki Caves',
    description: 'Yadiki Caves is midway between Gooty and Tadipatri. The cave system is in the picturesque village of Konapulappadu. The intricate design of stalactite and stalagmite formations takes shape of chandeliers, bridges, globes, snakes etc. There is also scope for trekking and rock climbing.',
    imageUrl: '/tourism/eco_tourism/yadiki_caves.png'
  },
  {
    id: 'pabr-dam',
    name: 'PABR Dam',
    description: 'The Penna Ahobilam Balancing Reservoir (PABR) Dam is built on the Penna River. The reservoir is a scenic spot, attracting locals and visitors for picnics. The landscapes offer bird-watching and photography opportunities, especially during the monsoon.',
    imageUrl: '/tourism/eco_tourism/pabr_dam.png'
  },
  {
    id: 'penna-ahobilam-waterfalls',
    name: 'Penna Ahobilam Waterfalls',
    description: 'Located in the vicinity of the famous shrine Pennahobilam temple in Uravakonda mandal, the waterfall is a special attraction. Located 11 km from Uravakonda town, Pennahobila Kshetra is a delight for tourists and devotees.',
    imageUrl: '/tourism/eco_tourism/penna_ahobilam.png'
  },
  {
    id: 'mpr-dam',
    name: 'MPR Dam',
    description: 'The Mid Pennar Reservoir has been constructed across River Pennar near Penakacherla. Mid Pennar Dam is surrounded by scenic landscapes, including hills, open fields, and the reservoir itself, making it an attractive spot for nature lovers.',
    imageUrl: '/tourism/eco_tourism/mpr_dam.png'
  },
  {
    id: 'singanamala-tank',
    name: 'Singanamala Tank',
    description: 'Singanamala Tank is a large irrigation tank serving as a key source of water for agricultural activities. The tank is surrounded by rural landscapes, farmlands, and small hills, making it a picturesque location for relaxing walks or photography.',
    imageUrl: '/tourism/eco_tourism/singanamala_tank.png'
  }
]

export default function Page() {
  return <TourismPageTemplate title="Eco Tourism" locations={locations} />
}
