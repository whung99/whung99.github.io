import React, {useContext} from "react";
import {Fade} from "react-reveal";
import "./Greeting.scss";
import SocialMedia from "../../components/socialMedia/SocialMedia";
import Button from "../../components/button/Button";
import PixelIcon from "../../components/pixelIcon/PixelIcon";
import {greeting} from "../../portfolio";
import StyleContext from "../../contexts/StyleContext";

export default function Greeting() {
  const {isDark} = useContext(StyleContext);
  if (!greeting.displayGreeting) {
    return null;
  }
  return (
    <Fade bottom duration={1000} distance="40px">
      <div className="greet-main" id="greeting">
        <div className="greeting-main">
          <div className="greeting-text-div">
            <div>
              <div className="arcade-hud">
                <span className="hud-cyan">PLAYER 1: VIVIAN</span>
                <span className="hud-green">SUSTAINABILITY MODE: ON</span>
                <span className="hud-yellow">
                  LANGUAGES{" "}
                  <span className="hud-hearts">
                    <PixelIcon name="heart" size={14} />
                    <PixelIcon name="heart" size={14} />
                    <PixelIcon name="heart" size={14} />
                  </span>{" "}
                  EN · FR · 中文
                </span>
              </div>
              <h1
                className={isDark ? "dark-mode greeting-text" : "greeting-text"}
              >
                {" "}
                {greeting.title}{" "}
                <PixelIcon name="star" size={44} className="title-icon" />
              </h1>
              <p
                className={
                  isDark
                    ? "dark-mode greeting-text-p"
                    : "greeting-text-p subTitle"
                }
              >
                {greeting.subTitle}
              </p>
              <div id="resume" className="empty-div"></div>
              <SocialMedia />
              <div className="button-greeting-div">
                <Button text="Contact me" href="#contact" />
                {greeting.resumeLink && (
                  <a
                    href={require("./resume.pdf")}
                    download="Resume.pdf"
                    className="download-link-button"
                  >
                    <Button text="Download my resume" />
                  </a>
                )}
              </div>
            </div>
          </div>
          <div className="greeting-image-div">
            <div className="arcade-screen">
              <img
                alt="Pixel-art arcade scene of a sustainable car assembly line"
                src={require("../../assets/images/heroArcade.webp")}
                width="1200"
                height="660"
              />
            </div>
          </div>
        </div>
      </div>
    </Fade>
  );
}
