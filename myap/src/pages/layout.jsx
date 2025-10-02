import React from 'react'
import { ModeToggle } from "../components/mode-toggle";
import { useTranslation } from "react-i18next";

const Layout = () => {

  const { t, i18n } = useTranslation();
  function TranslateClick(lang) {
    i18n.changeLanguage(lang);
  }

  return (
    <div>
      <ModeToggle />
      <button className='border ml-[50px]' onClick={()=> TranslateClick("tj")}>Tajik</button>
      <button className='border ml-[50px]' onClick={()=> TranslateClick("ru")}>Russian</button>
      <button className='border ml-[50px]' onClick={() => TranslateClick("en")}>English</button>
      <h1>{t("Example.1")}</h1>
    </div>
  )
}

export default Layout
