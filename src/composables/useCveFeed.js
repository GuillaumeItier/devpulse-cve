export function normalizeCveItem(cve) {
  const stack = ['Vue', 'Node.js', 'Docker', 'SQL', 'Autre']

  if (
    !cve ||
    cve.id == null ||
    cve.id.trim() === '' ||
    cve.title == null ||
    cve.title.trim() === ''
  ) {
    return null
  }

  if (cve.cvss == null || isNaN(cve.cvss) || cve.cvss < 0 || cve.cvss > 10) {
    cve.cvss = 0.0
  }

  if (!stack.includes(cve.stack)) {
    cve.stack = 'Autre'
  }

  if (cve.description == null || cve.description.trim() === '') {
    cve.description = 'Aucune description.'
  }

  return cve
}

export function saveCves(cveList) {
  try {
    localStorage.setItem('cves_List', JSON.stringify(cveList))
  } catch (e) {
    console.error(e)
  }
}

export function loadCves() {
  try {
    const data = localStorage.getItem('cves_List')
    if (data == null) {
      return []
    }
    return JSON.parse(data)
  } catch (e) {
    console.error(e)
    return []
  }
}
