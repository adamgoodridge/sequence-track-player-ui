import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { fetchAllSettingsFields, updateSettings } from '@fetch/fetchSettings';
import type { MainSettingsFormValues, SettingFormField } from '@types';
import FormFieldSet from '@components/molecules/FormFieldSet';


const MainSettingForm = () => {
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitSuccess, setSubmitSuccess] = useState<string | null>(null);
  const [settingFormFields, setSettingFormFields] = useState<SettingFormField[]>([]);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<MainSettingsFormValues>({
    defaultValues: {},
  });

  useEffect(() => {
    const fetchSettings = async () => {
      const result = await fetchAllSettingsFields();
      if (result.error) {
        setSubmitError(result.error);
        return;
      }

      const fields = result.data ?? [];
      setSettingFormFields(fields);

      const defaultValues = fields.reduce<MainSettingsFormValues>((acc, field) => {
        acc[field.name] = field.value;
        return acc;
      }, {});

      reset(defaultValues);
    };

    fetchSettings();
  }, [reset]);

  const onSubmit = async (values: MainSettingsFormValues) => {
    setSubmitError(null);
    setSubmitSuccess(null);

    const response = await updateSettings({
      settings: settingFormFields.map((field) => ({
        name: field.name,
        value: values[field.name] ?? '',
      })),
    });

    if (response.error) {
      setSubmitError(response.error);
      return;
    }

    setSubmitSuccess('Settings updated successfully.');
  };

  return (
    <div className="container mt-4">
        <div className="col-12 col-md-8 col-lg-6">

          {submitError ? <div className="alert alert-danger">{submitError}</div> : null}
          {submitSuccess ? <div className="alert alert-success">{submitSuccess}</div> : null}

          <form onSubmit={handleSubmit(onSubmit)} noValidate>
            {settingFormFields.map((field) => (
              <FormFieldSet key={field.name} register={register} field={field} />
            ))}
            <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
              {isSubmitting ? 'Saving...' : 'Save'}
            </button>
          </form>
        </div>
      </div>
  );
};

export default MainSettingForm;
 