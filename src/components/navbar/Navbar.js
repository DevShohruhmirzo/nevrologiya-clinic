import React, { useState, useEffect } from 'react'
import "./Navbar.css"
import i18n from "../../language"
import { useTranslation } from "react-i18next"


function Navbar() {
    const { t } = useTranslation()
    const [lang, setLang] = useState(t("l") || "uz")

    useEffect(() => {
        i18n.changeLanguage(lang)
    }, [lang])

    return (
        <div className='navbar'>
            <div className="nav">
                <h1 className='name'>{t("nav.name")}</h1>
                <button className='btn'>+998 94 828 52 28</button>
                <select className='select' value={lang} onChange={e => setLang(e.target.value)} name="" id="">
                    <option value="uz"> Uz</option>
                    <option value="en"> En</option>
                    <option value="ru"> Ru</option>
                </select>
            </div>
            <div data-aos="fade-up"
                data-aos-anchor-placement="center-center" className="div">

                <h1 className='sharh'>{t("div.sharh")}</h1>
                <h2>+998 94 828 52 28</h2>
                <button className='blue'>{t("div.blue")}</button>
            </div>
        </div>
    )
}

export default Navbar