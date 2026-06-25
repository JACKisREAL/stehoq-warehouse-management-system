const parseJwt = (token) => {
  const base64Jwt = token.split('.')[1]
  const parsedJwt = JSON.parse(window.atob(base64Jwt))
  return parsedJwt
}

const setLocalStorage = (key, value) => {
  localStorage.setItem(key, JSON.stringify(value))
}

const getLocalStorage = (key) => JSON.parse(localStorage.getItem(key))

const removeLocalStorage = (key) => localStorage.removeItem(key)

const formatCurrency = (number) => {
  if (isNaN(number)) return 'Rp 0'

  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(number)
}

const formatDate = (dateString) => {
  const date = new Date(dateString)

  const options = {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
    timeZone: 'UTC',
  }

  // Use en-GB to get the DD-MM-YYYY structure
  const formatted = new Intl.DateTimeFormat('en-GB', options)
    .format(date)
    .replace(/\//g, '-') // Replace slashes with dashes
    .replace(',', '')

  return formatted
}

export {
  formatCurrency,
  formatDate,
  getLocalStorage,
  parseJwt,
  removeLocalStorage,
  setLocalStorage,
}
