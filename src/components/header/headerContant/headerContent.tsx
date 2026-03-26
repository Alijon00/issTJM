import "./headerContent.css";
import Button from "../../../shared/button/button";
import designerImg from "../../../shared/assets/Iss.png";
import { useTranslation } from "react-i18next";

export const HeaderContent = () => {
  const { t } = useTranslation();

  const handleThemeChange = () => {
    const body = document.body;
    
    if (!body.classList.contains("alert-mode") && !body.classList.contains("nebula-mode")) {
      // Из обычной -> в Alert
      body.classList.add("alert-mode");
    } else if (body.classList.contains("alert-mode")) {
      // Из Alert -> в Nebula
      body.classList.remove("alert-mode");
      body.classList.add("nebula-mode");
    } else {
      // Из Nebula -> обратно в обычную
      body.classList.remove("nebula-mode");
    }
  };

  return (
    <div className="headerContent">
      <div className="mainSection">
        <div className="aboutIssContain">
          <div className="aboutIss">
            <p>{t("header.hi")}</p>
            <p className="withImg">{t("header.subtitle")}</p>
            <p>{t("header.description")}</p>
          </div>

          <div className="btnsContain">
            <Button size="large" color="primary" onClick={handleThemeChange}>
              {t("header.button")}
            </Button>
          </div>
        </div>

        <img className="issLogo" src={designerImg} alt="designerImg" />
      </div>
    </div>
  );
};