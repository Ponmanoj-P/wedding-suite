export interface EnquiryValues {
  name: string
  phone: string
  email: string
  weddingDate: string
  location: string
  eventType: string
  services: string[]
  message: string
}

export type EnquiryErrors = Partial<Record<keyof EnquiryValues, string>>

export const emptyEnquiry: EnquiryValues = {
  name: '',
  phone: '',
  email: '',
  weddingDate: '',
  location: '',
  eventType: '',
  services: [],
  message: '',
}

export const MESSAGE_LIMIT = 1000

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE = /^\+?[\d\s\-()]{7,20}$/

export const todayIso = () => {
  const d = new Date()
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset())
  return d.toISOString().slice(0, 10)
}

/** Validate a single field. Returns an error message or undefined. */
export function validateField<K extends keyof EnquiryValues>(key: K, values: EnquiryValues): string | undefined {
  const v = values[key]
  switch (key) {
    case 'name':
      if (!values.name.trim()) return 'Please tell us your name.'
      if (values.name.trim().length < 2) return 'That name looks a little short.'
      return
    case 'phone': {
      if (!values.phone.trim()) return 'A phone number helps us reach you quickly.'
      const digits = values.phone.replace(/\D/g, '')
      if (!PHONE.test(values.phone.trim()) || digits.length < 7 || digits.length > 15)
        return 'Please enter a valid phone number, including country code if outside India.'
      return
    }
    case 'email':
      if (!values.email.trim()) return 'Please share your email address.'
      if (!EMAIL.test(values.email.trim())) return 'That email address doesn’t look quite right.'
      return
    case 'weddingDate':
      if (!values.weddingDate) return 'Please choose your wedding date (an estimate is fine).'
      if (values.weddingDate < todayIso()) return 'The date appears to be in the past.'
      return
    case 'location':
      if (!values.location.trim()) return 'Where will you be celebrating?'
      return
    case 'eventType':
      if (!values.eventType) return 'Please select the type of event.'
      return
    case 'services':
      if (values.services.length === 0) return 'Choose at least one service you’re interested in.'
      return
    case 'message':
      if (typeof v === 'string' && v.length > MESSAGE_LIMIT) return `Please keep your message under ${MESSAGE_LIMIT} characters.`
      return
  }
}

export function validateEnquiry(values: EnquiryValues): EnquiryErrors {
  const errors: EnquiryErrors = {}
  ;(Object.keys(values) as (keyof EnquiryValues)[]).forEach((k) => {
    const e = validateField(k, values)
    if (e) errors[k] = e
  })
  return errors
}
