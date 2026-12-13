import React from 'react'
import './Services.css'
import { FaTooth } from 'react-icons/fa';

const SERVERMAP = [
  {
    id: "pro-1",
    title: "Зубные имплантаты",
    name: "С помощью реконструктивной стоматологии мы можем назначать ремонт, который реагирует .",
    icon: <FaTooth />,
  },
  {
    id: "pro-2",
    title: "Брекеты",
    name: "По мнению ученых и историков, брекеты появились еще в глубокой древности. Около 400-300 лет до н.э.",
    icon: <FaTooth />,
  },
  {
    id: "pro-3",
    title: "Отбеливание зубов ",
    name: "В методах отбеливания используется перекись карбамида, которая реагирует с водой с образованием.",
    icon: <FaTooth />,
  },
  {
    id: "pro-4",
    title: "Коронки и мосты",
    name: "Типы мостовидных протезов могут различаться в зависимости от того, из чего они изготовлены.",
    icon: <FaTooth />,
  },
  {
    id: "pro-5",
    title: "Профилактика",
    name: "Наиболее важной частью профилактической стоматологии являются зубы с зубной пастой.",
    icon: <FaTooth />,
  },
  {
    id: "pro-6",
    title: "Кос стоматология",
    name: "Есть только 2 стоматологические специальности, которые сосредоточены только на эстетике зубов.",
    icon: <FaTooth />,
  },
]

function Services() {
  return (
    
    <div className='container our'>
      <br />
      <h1 className='our__h2'>Наши услуги</h1>
      <div className="services__btn container">
        {
          SERVERMAP.map((item) => <div key={item.id} className="samsung">
            <div className="beaituful">
              <div className="our__circle">
                <h1 className='fatooth'>{item.icon}</h1>
              </div>
              <h2>{item.title}</h2>
              <br />
              <p className='nine'>{item.name}</p>
              <div className="more__green">
                <button className='bott__btn'><b>Более</b></button>
              </div>
            </div>
          </div>)
        }

      </div>
    </div>
  )
}

export default Services