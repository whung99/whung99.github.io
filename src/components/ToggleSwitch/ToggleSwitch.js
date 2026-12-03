import React, {useState, useContext} from "react";
import PixelIcon from "../pixelIcon/PixelIcon";
import StyleContext from "../../contexts/StyleContext";
import "./ToggleSwitch.scss";

const ToggleSwitch = () => {
  const {isDark} = useContext(StyleContext);
  const [isChecked, setChecked] = useState(isDark);
  const styleContext = useContext(StyleContext);

  return (
    <label className="switch">
      <input
        type="checkbox"
        aria-label="Dark mode"
        checked={isDark}
        onChange={() => {
          styleContext.changeTheme();
          setChecked(!isChecked);
        }}
      />
      <span className="slider round">
        <span className="emoji">
          <PixelIcon name={isChecked ? "moon" : "sun"} size={18} />
        </span>
      </span>
    </label>
  );
};
export default ToggleSwitch;
