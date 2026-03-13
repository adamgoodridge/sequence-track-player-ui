import type { SettingOption } from '@types';
import type { ComponentPropsWithoutRef } from 'react';

type FormCheckRadioProps = Omit<ComponentPropsWithoutRef<'input'>, 'type'> & {
  wrapperClassName?: string;
  settingValue: SettingOption;
  selected?: boolean;
};

const FormCheckRadio = ({
  id,
  settingValue,
  selected = false,
  className = '',
  wrapperClassName = '',
  ...inputProps
}: FormCheckRadioProps) => {
  const inputClassName = ['form-check-input', className].filter(Boolean).join(' ');
  const containerClassName = ['form-check', wrapperClassName].filter(Boolean).join(' ');
  return (
    <div className={containerClassName}>
      <input
        id={id}
        type="radio"
        value={settingValue.value}
        className={inputClassName}
        defaultChecked={selected}
        {...inputProps}
      />
      <label htmlFor={id} className="form-check-label">{settingValue.displayName}</label>
    </div>
  );
};

export default FormCheckRadio;
