'use client'

import { useActionState } from 'react'

import { submitReporterApplication, type FormState } from '@/app/(frontend)/actions'

/** "Join as a reporter": applications land in the admin (Inbox → Reporter applications). */
export function ReporterApplicationForm() {
  const [state, action, pending] = useActionState<FormState, FormData>(submitReporterApplication, null)
  if (state?.ok) {
    return (
      <div role="status" className="sent-box">
        <strong>Application received.</strong>
        <span>{state.message}</span>
      </div>
    )
  }
  return (
    <form action={action} className="form">
      <div className="grid-2">
        <label className="field">
          Full name
          <input name="name" required autoComplete="name" maxLength={200} />
        </label>
        <label className="field">
          Email
          <input name="email" type="email" required autoComplete="email" maxLength={200} />
        </label>
        <label className="field">
          Phone / WhatsApp <span className="optional">(optional)</span>
          <input name="phone" type="tel" autoComplete="tel" maxLength={50} />
        </label>
        <label className="field">
          Faculty
          <input name="faculty" maxLength={200} />
        </label>
        <label className="field">
          Department
          <input name="department" maxLength={200} />
        </label>
        <label className="field">
          Level <span className="optional">(e.g. 200L)</span>
          <input name="level" maxLength={50} />
        </label>
      </div>
      <label className="field">
        What would you like to cover? <span className="optional">(optional)</span>
        <input name="interests" maxLength={300} placeholder="e.g. campus news, sports, entertainment, photography" />
      </label>
      <label className="field">
        Why do you want to write for LASU Champion?
        <textarea name="why" required rows={5} maxLength={3000} />
      </label>
      <label className="field">
        Writing samples <span className="optional">(optional: links to your work, or paste a short piece)</span>
        <textarea name="samples" rows={6} maxLength={8000} />
      </label>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ display: 'none' }} />
      <div className="btn-row">
        <button type="submit" className="btn lg" disabled={pending}>
          {pending ? 'Sending…' : 'Send application'}
        </button>
      </div>
      {state && !state.ok && (
        <p role="alert" className="form-msg error">
          {state.message}
        </p>
      )}
    </form>
  )
}
