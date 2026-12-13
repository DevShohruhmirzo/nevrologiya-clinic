import React from 'react'
import "./Bottom.css"
import { SiAmazonpay } from 'react-icons/si';
import { BsCreditCard2Back } from 'react-icons/bs';
import { AiFillInstagram } from 'react-icons/ai';
import { FaTiktok, FaTelegramPlane } from 'react-icons/fa';
import { useTranslation } from "react-i18next"

function Bottom() {
  const { t } = useTranslation()

  return (
    <div className='bottom'>
        <div className="bottom__cart container">
        <div className="bottom__top">
            <div className="top__card">
                <h2 className='cart__w'>{t("top__card.cart__w")}</h2>
                <p><b>(+998) 94 828 52 28</b></p>
                <p><b>shohruhmirzo@gmail.com</b></p>
                <p><b>2H3X+69Q, Namangan </b></p>
                <p><b>ANDROLOGIYA-N</b></p>
                
            </div>
            <div className="top__card2">
                <h2 className='opl'>{t("top__card2.opl")}</h2>
                <SiAmazonpay/>
                <BsCreditCard2Back/>
            </div>
            <div className="top__card1">
                <h2 className='opl1'>{t("top__card1.opl1")}</h2>
                <input type="email" name="" id="" placeholder='E-mail' />
            </div>
        </div>
        <hr />
        <div className="footer__bottom">
          
          <h3 className='www'>{t("footer__bottom.www")}</h3>
          <h1><AiFillInstagram/>  <FaTelegramPlane/> </h1>
        </div>
        </div>
        
    </div>
  )
}

export default Bottom