export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

export const validatePassword = (password) => {
  return password.length >= 8
}

export const validatePhoneNumber = (phone) => {
  const phoneRegex = /^[6-9]\d{9}$/
  return phoneRegex.test(phone.replace(/\D/g, ''))
}

export const validatePostalCode = (postalCode) => {
  const postalRegex = /^[0-9]{6}$/
  return postalRegex.test(postalCode.replace(/\s/g, ''))
}

export const validateCouponCode = (code) => {
  return code.length >= 3 && code.length <= 20
}

export const validateQuantity = (quantity) => {
  return Number.isInteger(quantity) && quantity > 0 && quantity <= 100
}

export const validateForm = (data, rules) => {
  const errors = {}
  Object.keys(rules).forEach((field) => {
    const rule = rules[field]
    const value = data[field]
    if (rule.required && (!value || value.trim() === '')) {
      errors[field] = `${field} is required`
    } else if (rule.validate && value) {
      const isValid = rule.validate(value)
      if (!isValid) {
        errors[field] = rule.message || `${field} is invalid`
      }
    }
  })
  return errors
}

export const validateCheckout = (data) => {
  const rules = {
    firstName: { required: true },
    lastName: { required: true },
    email: { required: true, validate: validateEmail },
    phone: { required: true, validate: validatePhoneNumber },
    address: { required: true },
    city: { required: true },
    postalCode: { required: true, validate: validatePostalCode },
    state: { required: true },
  }
  return validateForm(data, rules)
}
