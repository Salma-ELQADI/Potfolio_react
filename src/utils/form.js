const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

// Validates the contact form values and returns a map of field -> error message.
// `t` is the localized `contact.form` translations object.
export function validateContactForm(values, t) {
  const errors = {}
  const name = values.name.trim()
  const email = values.email.trim()
  const subject = values.subject.trim()
  const message = values.message.trim()

  if (!name) errors.name = t.validation.nameRequired
  else if (name.length < 2) errors.name = t.validation.nameTooShort

  if (!email) errors.email = t.validation.emailRequired
  else if (!EMAIL_PATTERN.test(email)) errors.email = t.validation.emailInvalid

  if (!subject) errors.subject = t.validation.subjectRequired
  else if (subject.length < 3) errors.subject = t.validation.subjectTooShort

  if (!message) errors.message = t.validation.messageRequired
  else if (message.length < 10) errors.message = t.validation.messageTooShort

  return errors
}