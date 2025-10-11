'use client';
import { useMutation } from '@tanstack/react-query';
import css from './NoteForm.module.css';
import { createNote } from '@/lib/api';
import type { NewFormNote } from '@/types/note';

// import { Field, Form, Formik, ErrorMessage } from 'formik';
import { useId } from 'react';
import { useRouter } from 'next/navigation';
// import * as Yup from 'yup';

// const initialValues: NewFormNote = {
//   title: '',
//   content: '',
//   tag: 'Todo',
// };

// type NoteFormProps = {
//   onClose: () => void;
// };

export default function NoteForm() {
  const router = useRouter();
  // const queryClient = useQueryClient();

  const { mutate } = useMutation({
    // mutationFn: (newNote: NewFormNote) => createNote(newNote),
    mutationFn: createNote,
    onSuccess: () => {
      router.push('/notes/filter/All');
      // queryClient.invalidateQueries({ queryKey: ['notes'] });
      // onClose();
    },
  });
  const handleSubmit = (formData: FormData) => {
    const values = Object.fromEntries(formData) as unknown as NewFormNote;
    mutate(values);
    router.push('/notes/filter/All');
  };
  const handleCancel = () => router.back();

  // const handleSubmit = (values: NewFormNote) => {
  //   mutation.mutate(values);
  // };

  const fieldId = useId();

  // const NoteValidationSchema = Yup.object().shape({
  //   title: Yup.string().min(3).max(50).required('required'),
  //   content: Yup.string().max(500),
  //   tag: Yup.string()
  //     .required('required')
  //     .oneOf(['Todo', 'Work', 'Personal', 'Meeting', 'Shopping']),
  // });

  return (
    // <Formik
    //   initialValues={initialValues}
    //   validationSchema={NoteValidationSchema}
    //   onSubmit={handleSubmit}
    // >
    <form className={css.form} action={handleSubmit}>
      <div className={css.formGroup}>
        <label htmlFor={`${fieldId}-title`}>Title</label>
        <input
          id={`${fieldId}-title`}
          type="text"
          name="title"
          className={css.input}
        />
        {/* <ErrorMessage name="title" className={css.error} component="span" /> */}
      </div>

      <div className={css.formGroup}>
        <label htmlFor={`${fieldId}-content`}>Content</label>
        <textarea
          // as="textarea"
          id={`${fieldId}-content`}
          name="content"
          rows={8}
          className={css.textarea}
        />
        {/* <ErrorMessage name="content" className={css.error} component="span" /> */}
      </div>

      <div className={css.formGroup}>
        <label htmlFor={`${fieldId}-tag`}>Category</label>
        <select
          // as="select"
          id={`${fieldId}-tag`}
          name="tag"
          className={css.select}
        >
          <option value="Todo">Todo</option>
          <option value="Work">Work</option>
          <option value="Personal">Personal</option>
          <option value="Meeting">Meeting</option>
          <option value="Shopping">Shopping</option>
        </select>
        {/* <ErrorMessage name="tag" className={css.error} component="span" /> */}
      </div>

      <div className={css.actions}>
        <button
          type="button"
          className={css.cancelButton}
          onClick={handleCancel}
        >
          Cancel
        </button>
        <button type="submit" className={css.submitButton} disabled={false}>
          Create note
        </button>
      </div>
    </form>
    // </Formik>
  );
}
