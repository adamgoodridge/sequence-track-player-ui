import { fetchSetting, updateSetting } from "@fetch/fetchSettings";
import { type ButtonControllerByApi, type SettingsName } from "@types";

abstract class BooleanButton implements ButtonControllerByApi {
    value!: boolean;
    private notify: () => void;
    private onStateChange?: () => void;

    constructor(notify: () => void, onStateChange?: () => void) {
        this.notify = notify;
        this.onStateChange = onStateChange;
    }
    async load(): Promise<void> {
        const response = await fetchSetting<boolean>(this.getSettingName());
        if (!response.error && response.data?.value !== undefined) {
            this.value = response.data?.value;
        }
        this.notify();
    }

    async onClick() {
        const response = await updateSetting<boolean>(this.getSettingName(), !this.value);
        console.log('API call response:', response);

        if (!response.error) {
            this.value = !this.value;
            // Trigger re-render callback
            this.onStateChange?.();
        }
    }

    getTitle() {
        return this.value ? this.getTrueValue() : this.getFalseValue();
    }
    getVariant() {
        return this.value ? 'danger' : 'primary';
    }
    abstract getSettingName(): SettingsName;
    abstract getTrueValue(): string;
    abstract getFalseValue(): string;
}

//handleClick
export default BooleanButton;
