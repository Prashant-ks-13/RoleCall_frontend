const FORMULA_TRIGGER = /^[=+\-@\t\r]/

function escapeCsvValue(value) {
  let str = String(value ?? '')

  // Neutralize CSV/formula injection: a leading =, +, -, @, tab, or CR is
  // interpreted as a formula by Excel/Sheets when the file is opened.
  if (FORMULA_TRIGGER.test(str)) {
    str = `'${str}`
  }

  return /[",\n]/.test(str) ? `"${str.replace(/"/g, '""')}"` : str
}

export function exportToCsv(filename, rows) {
  if (!rows.length) return

  const headers = Object.keys(rows[0])
  const csv = [
    headers.join(','),
    ...rows.map((row) => headers.map((key) => escapeCsvValue(row[key])).join(',')),
  ].join('\n')

  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}
