import { useId, useRef, useState } from 'react';
import FormField from './FormField.jsx';
import { DEFAULT_STATUS, STATUSES } from '../constants/statuses.js';
import { getTodayISO, isValidISODate, isValidUrl, normalizeUrl } from '../utils/applications.js';
import './ApplicationForm.css';

const FIELD_ORDER = ['company', 'role', 'location', 'appliedDate', 'status', 'url', 'notes'];

const HINTS = {
  url: 'Optional. "https://" is added automatically if omitted.',
};

function toFormValues(application) {
  return {
    company: application?.company ?? '',
    role: application?.role ?? '',
    location: application?.location ?? '',
    appliedDate: application?.appliedDate ?? getTodayISO(),
    status: application?.status ?? DEFAULT_STATUS,
    url: application?.url ?? '',
    notes: application?.notes ?? '',
  };
}

function validate(values) {
  const errors = {};
  if (!values.company.trim()) errors.company = 'Company name is required.';
  if (!values.role.trim()) errors.role = 'Job role is required.';

  if (!values.appliedDate) {
    errors.appliedDate = 'Application date is required.';
  } else if (!isValidISODate(values.appliedDate)) {
    errors.appliedDate = 'Enter a valid date.';
  } else if (values.appliedDate > getTodayISO()) {
    errors.appliedDate = 'Application date cannot be in the future.';
  }

  if (!STATUSES.includes(values.status)) errors.status = 'Select a status.';

  if (values.url.trim() && !isValidUrl(normalizeUrl(values.url))) {
    errors.url = 'Enter a valid web address, e.g. https://company.com/careers/123';
  }
  return errors;
}

export default function ApplicationForm({ application, submitLabel, onSubmit, onCancel }) {
  const [values, setValues] = useState(() => toFormValues(application));
  const [errors, setErrors] = useState({});
  const formRef = useRef(null);
  const idPrefix = useId();

  function fieldId(name) {
    return `${idPrefix}-${name}`;
  }

  function controlProps(name) {
    const id = fieldId(name);
    let describedBy;
    if (errors[name]) describedBy = `${id}-error`;
    else if (HINTS[name]) describedBy = `${id}-hint`;
    return {
      id,
      name,
      value: values[name],
      onChange: handleChange,
      'aria-invalid': errors[name] ? true : undefined,
      'aria-describedby': describedBy,
    };
  }

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    const foundErrors = validate(values);
    const invalidFields = FIELD_ORDER.filter((name) => foundErrors[name]);

    if (invalidFields.length > 0) {
      setErrors(foundErrors);
      formRef.current?.elements.namedItem(invalidFields[0])?.focus();
      return;
    }

    onSubmit({
      company: values.company.trim(),
      role: values.role.trim(),
      location: values.location.trim(),
      appliedDate: values.appliedDate,
      status: values.status,
      url: normalizeUrl(values.url),
      notes: values.notes.trim(),
    });
  }

  return (
    <form ref={formRef} className="app-form" onSubmit={handleSubmit} noValidate>
      <div className="modal__body">
        <div className="form-grid">
          <FormField id={fieldId('company')} label="Company name" required error={errors.company}>
            <input
              {...controlProps('company')}
              className="input"
              type="text"
              placeholder="e.g. Acme Corp"
              maxLength={120}
              autoComplete="organization"
              autoFocus
            />
          </FormField>

          <FormField id={fieldId('role')} label="Job role" required error={errors.role}>
            <input
              {...controlProps('role')}
              className="input"
              type="text"
              placeholder="e.g. Frontend Developer"
              maxLength={120}
              autoComplete="organization-title"
            />
          </FormField>

          <FormField id={fieldId('location')} label="Job location" error={errors.location}>
            <input
              {...controlProps('location')}
              className="input"
              type="text"
              placeholder="e.g. Remote, Bengaluru"
              maxLength={120}
            />
          </FormField>

          <FormField
            id={fieldId('appliedDate')}
            label="Application date"
            required
            error={errors.appliedDate}
          >
            <input {...controlProps('appliedDate')} className="input" type="date" max={getTodayISO()} />
          </FormField>

          <FormField id={fieldId('status')} label="Application status" required error={errors.status}>
            <select {...controlProps('status')} className="select">
              {STATUSES.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </FormField>

          <FormField
            id={fieldId('url')}
            label="Job posting URL"
            error={errors.url}
            hint={HINTS.url}
          >
            <input
              {...controlProps('url')}
              className="input"
              type="url"
              inputMode="url"
              placeholder="https://company.com/careers/123"
              maxLength={2048}
            />
          </FormField>

          <FormField id={fieldId('notes')} label="Notes" error={errors.notes} className="form-grid__full">
            <textarea
              {...controlProps('notes')}
              className="textarea"
              rows={4}
              placeholder="Recruiter contact, salary range, next steps…"
              maxLength={2000}
            />
          </FormField>
        </div>
      </div>

      <div className="modal__footer">
        <button type="button" className="btn btn--secondary" onClick={onCancel}>
          Cancel
        </button>
        <button type="submit" className="btn btn--primary">
          {submitLabel}
        </button>
      </div>
    </form>
  );
}
