export const FormFieldType = {
  TEXT: 'TEXT',
} as const;

export type FormFieldType = typeof FormFieldType[keyof typeof FormFieldType];

export interface SettingFormField {
  name: string;
  displayName: string;
  formType: FormFieldType;
  value: string;
  options: SettingOption[];

}
export interface SettingOption {
    value: string;
    displayName: string;
}

export interface SettingsUpdateItem {
  name: string;
  value: string;
}

export interface SettingsUpdatePayload {
  settings: SettingsUpdateItem[];
}
export type MainSettingsFormValues = Record<string, string>;