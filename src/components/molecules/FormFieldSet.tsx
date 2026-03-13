import { FormCheckRadio } from "@components/atoms";
import type { MainSettingsFormValues, SettingFormField } from "@types";
import type { UseFormRegister } from "react-hook-form";

const FormFieldSet: React.FC<{ register: UseFormRegister<MainSettingsFormValues>, field: SettingFormField
}> = ({ register, field }) => {
    return (
            <fieldset className="mb-3">
              <legend className="form-label mb-2">{field.displayName}</legend>
              {field.options.map((option) => (
                <FormCheckRadio
                  key={option.value}
                  id={`${field.name}-${option.value}`}
                  settingValue={option}
                  {...register(field.name, {
                    required: `${field.displayName} is required`,
                  })}
                  selected={field.value === option.value}
                />
              ))}
            </fieldset>
    );
}
export default FormFieldSet;