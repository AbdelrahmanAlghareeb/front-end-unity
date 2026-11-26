import { ErrorMessage, Field, Form, Formik } from 'formik';
import { useState } from 'react';
import { ApiError, createContact } from '../../../shared/api';
import { emptyContact, roles, type Contact, type ContactInput } from '../../../shared/contacts';
import { messages, validateContact } from '../../../shared/validation';

export function FormikForm() {
  const [saved, setSaved] = useState<Contact | null>(null);

  return (
    <Formik<ContactInput>
      initialValues={emptyContact()}
      validate={validateContact} // returns { field: message } for invalid fields
      onSubmit={async (values, { setFieldError, resetForm }) => {
        setSaved(null);
        try {
          setSaved(await createContact(values));
          resetForm();
        } catch (e) {
          if (e instanceof ApiError && e.status === 409)
            setFieldError('email', messages.emailTaken);
          else throw e;
        }
      }}
    >
      {({ isSubmitting, errors, touched }) => (
        <Form noValidate>
          <div className="field">
            <label htmlFor="fk-name">Name</label>
            <Field id="fk-name" name="name" aria-invalid={!!(touched.name && errors.name)} />
            <ErrorMessage name="name" component="p" className="error" />
          </div>
          <div className="field">
            <label htmlFor="fk-email">Email</label>
            <Field
              id="fk-email"
              name="email"
              type="email"
              aria-invalid={!!(touched.email && errors.email)}
            />
            <ErrorMessage name="email" component="p" className="error" />
          </div>
          <div className="field">
            <label htmlFor="fk-phone">Phone (optional)</label>
            <Field id="fk-phone" name="phone" aria-invalid={!!(touched.phone && errors.phone)} />
            <ErrorMessage name="phone" component="p" className="error" />
          </div>
          <div className="field">
            <label htmlFor="fk-role">Role</label>
            <Field id="fk-role" name="role" as="select">
              {roles.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </Field>
          </div>
          <label className="check">
            <Field type="checkbox" name="favourite" /> Favourite
          </label>

          <button type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Saving…' : 'Save contact'}
          </button>
          {saved && (
            <p className="result">
              Saved {saved.name} (id {saved.id})
            </p>
          )}
        </Form>
      )}
    </Formik>
  );
}
