import React from 'react'
import "./Footer.css"
import { RiHotelBedFill } from 'react-icons/ri';
import { FaUsers, FaUserMd } from 'react-icons/fa';
import { useTranslation } from "react-i18next"

function Footer() {
    const { t } = useTranslation()

    return (
        <div className='footer'>
            <h1 className='h2 gree'>{t("footer.gree")}</h1>
            <div className="cart container">
                <div className="block">

                </div>
                <div className="block1">
                    <input className='text' type="text" placeholder={t("block1.text")}/>
                    <input className='email' type="email" name="" id="" placeholder={t("block1.email")}/>
                    <input className='number' type="number" name="" id="" placeholder={t("block1.number")}/>
                    <input className='date' type="date" name="" id="" placeholder={t("block1.date")}/>
                    <input className='texts' type="text" placeholder={t("block1.texts")} />
                    <br />
                    <button className='submit'>{t("block1.submit")}</button>
                </div>
            </div>
           <h1 className='h2 gree1'>{t("footer.gree1")}</h1>
            <div className="map container">
                <div className="map__top">
                    <h1 className='toll'>{t("map__top.toll")}</h1>
                    <h2 className='and'>{t("map__top.and")}</h2>
                    <ul className='doktor'>
                        <li className='torr'>{t("doktor.torr")}</li>
                        <li className='torr1'>{t("doktor.torr1")}</li>
                        <li className='torr2'>{t("doktor.torr2")}</li>
                        <li className='torr3'>{t("doktor.torr3")}</li>
                        <li className='torr4'>{t("doktor.torr4")}</li>
                        <li className='torr5'>{t("doktor.torr5")}</li>
                        <li className='torr6'>{t("doktor.torr6")}</li>
                    </ul>
                </div>
                <div className="map__top1">
                <iframe width={600} height={400} src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3011.0506254139514!2d71.59685537648078!3d41.002265119794416!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38bb4b8cb70901b3%3A0xc39471d8c3e0fcea!2sANDROLOGIYA-N!5e0!3m2!1sru!2s!4v1684335310045!5m2!1sru!2s"></iframe>
                </div>
            </div>
            <br />
            <div className="main">
                <div className="three">
                    <div className="class">
                        <RiHotelBedFill />
                        <h1>270</h1>
                        <p className='coek'>{t("class.coek")}</p>
                    </div>
                    <div className="class">
                        <FaUsers />
                        <h1>293</h1>
                        <p className='coek1'>{t("class.coek1")}</p>
                    </div>
                    <div className="class">
                        <FaUserMd />
                        <h1>34</h1>
                        <p className='coek2'>{t("class.coek2")}</p>
                    </div>
                </div>
            </div>

        </div>
    )
}
export default Footer