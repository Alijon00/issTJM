import "./home.css";
import { Header } from "../../components/header";
import { useTranslation } from "react-i18next";

export const Home = () => {
  const { t } = useTranslation();

  return (
    <main>
      <Header />
      <div className="homeContainer">
        <div className="infoContain">
          <div className="leftInfoContain">
            <div className="designerName">
              <p>{t("home.stationName")}</p>
            </div>
            <div className="designerProduct">
              <p>{t("home.stationDescription")}</p>
            </div>
          </div>

          <div className="rightInfoContain">
            <div className="bigLorem">
              <p>
                {t("home.missionTitle")} <br /> {t("home.missionSubtitle")}
              </p>
            </div>

            <div className="designerInfoContain">
              <div className="designerInfoPart">
                <p className="aboutText">{t("home.orbitSinceTitle")}</p>
                <p>{t("home.orbitSinceDate")}</p>
              </div>                                                                                                                                                                                     

              <div className="designerInfoPart">
                <p className="aboutText">{t("home.crewExperienceTitle")}</p>
                <p>{t("home.crewExperienceText")}</p>
              </div>

              <div className="designerInfoPart">
                <p className="aboutText">{t("home.builtByTitle")}</p>
                <p>{t("home.builtByText")}</p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="achivementsContain">
          <div className="squares">
            <p>100+</p>
            <p className="aboutAchievements">
              {t("home.achievements.modules")}
            </p>
          </div>
          <div className="squares">
            <p>20+</p>
            <p className="aboutAchievements">
              {t("home.achievements.years")}
            </p>
          </div>
          <div className="squares">
            <p>250+</p>
            <p className="aboutAchievements">
              {t("home.achievements.astronauts")}
            </p>
          </div>
        </div>
      </div>
    </main>
  );
};