
import { SettingsNames, type SettingsName } from "@types";
import { BUTTON_SHUFFLE } from "../../Contants";
import BooleanButton from "./BooleanButton";

class ShuffleButton extends BooleanButton {
    getSettingName(): SettingsName {
        return SettingsNames.Shuffle;   
    }
    getTrueValue() {
        return BUTTON_SHUFFLE.OFF;
    }

    getFalseValue() {
        return BUTTON_SHUFFLE.ON;
    }
}

//handleClick
export default ShuffleButton;
