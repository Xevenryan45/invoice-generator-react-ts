import html2canvas from 'html2canvas'
import { jsPDF } from 'jspdf'

export async function downloadInvoicePdf(element: HTMLElement, filename: string) {
  const canvas = await html2canvas(element, {
    scale: 2,
    useCORS: true,
    backgroundColor: '#ffffff',
    logging: false,
    windowWidth: 794,
    onclone: (clonedDocument) => {
      const clonedInvoice = clonedDocument.getElementById('invoice-document')
      if (clonedInvoice) {
        clonedInvoice.style.width = '794px'
        clonedInvoice.style.maxWidth = 'none'
        clonedInvoice.style.minHeight = '1123px'
        clonedInvoice.style.margin = '0'
        clonedInvoice.style.boxShadow = 'none'
      }
    },
  })

  const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' })
  const pageWidth = pdf.internal.pageSize.getWidth()
  const pageHeight = pdf.internal.pageSize.getHeight()
  const margin = 8
  const contentWidth = pageWidth - margin * 2
  const usableHeight = pageHeight - margin * 2
  const renderedHeight = (canvas.height * contentWidth) / canvas.width
  const pageCount = Math.max(1, Math.ceil(renderedHeight / usableHeight))
  const sliceHeight = Math.floor((usableHeight / renderedHeight) * canvas.height)

  for (let page = 0; page < pageCount; page += 1) {
    if (page > 0) pdf.addPage()

    const sourceY = page * sliceHeight
    const currentSliceHeight = Math.min(sliceHeight, canvas.height - sourceY)
    const pageCanvas = document.createElement('canvas')
    pageCanvas.width = canvas.width
    pageCanvas.height = currentSliceHeight
    const context = pageCanvas.getContext('2d')
    if (!context) throw new Error('Could not prepare the invoice PDF.')

    context.drawImage(
      canvas,
      0,
      sourceY,
      canvas.width,
      currentSliceHeight,
      0,
      0,
      canvas.width,
      currentSliceHeight,
    )

    const imageHeight = (currentSliceHeight * contentWidth) / canvas.width
    pdf.addImage(pageCanvas.toDataURL('image/png'), 'PNG', margin, margin, contentWidth, imageHeight)
  }

  pdf.save(filename)
}
