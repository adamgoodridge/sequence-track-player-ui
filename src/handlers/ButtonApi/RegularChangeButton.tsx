
import { SettingsNames, type SettingsName } from "@types";
import { BUTTON_REGULAR_CHANGE_TRACK_TEXT } from "../../Contants";
import BooleanButton from "./BooleanButton";

class RegularChangeButton extends BooleanButton {
    getSettingName(): SettingsName {
        return SettingsNames.RegularlyChangeToRandom;
    }
    getTrueValue() {
        return BUTTON_REGULAR_CHANGE_TRACK_TEXT.OFF;
    }

    getFalseValue() {
        return BUTTON_REGULAR_CHANGE_TRACK_TEXT.ON;
    }
}

//handleClick
export default RegularChangeButton;
