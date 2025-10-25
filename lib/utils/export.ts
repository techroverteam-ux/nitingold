export const exportToCSV = (data: any[], filename: string) => {
  if (!data.length) return

  const headers = Object.keys(data[0])
  const csvContent = [
    headers.join(','),
    ...data.map(row => 
      headers.map(header => {
        const value = row[header]
        return typeof value === 'string' && value.includes(',') 
          ? `"${value}"` 
          : value
      }).join(',')
    )
  ].join('\n')

  const blob = new Blob([csvContent], { type: 'text/csv' })
  const url = window.URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = `${filename}.csv`
  link.click()
  window.URL.revokeObjectURL(url)
}

export const exportToJSON = (data: any[], filename: string) => {
  const jsonContent = JSON.stringify(data, null, 2)
  const blob = new Blob([jsonContent], { type: 'application/json' })
  const url = window.URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = `${filename}.json`
  link.click()
  window.URL.revokeObjectURL(url)
}

export const generateInvoicePDF = (invoice: any) => {
  const printWindow = window.open('', '_blank')
  if (!printWindow) return

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <title>Invoice ${invoice.invoiceNumber}</title>
      <style>
        body { font-family: Arial, sans-serif; margin: 20px; }
        .header { text-align: center; margin-bottom: 30px; }
        .company-name { font-size: 24px; font-weight: bold; color: #C7A252; }
        .invoice-details { display: flex; justify-content: space-between; margin-bottom: 30px; }
        .customer-details { margin-bottom: 30px; }
        table { width: 100%; border-collapse: collapse; margin-bottom: 20px; }
        th, td { border: 1px solid #ddd; padding: 12px; text-align: left; }
        th { background-color: #f8f9fa; font-weight: bold; }
        .total-row { font-weight: bold; background-color: #f8f9fa; }
        .text-right { text-align: right; }
        .footer { margin-top: 30px; text-align: center; color: #666; }
      </style>
    </head>
    <body>
      <div class="header">
        <div class="company-name">Aurora Gold Manufacturing</div>
        <div>GST: 27XXXXX1234X1ZX | PAN: XXXXX1234X</div>
      </div>
      
      <div class="invoice-details">
        <div>
          <strong>Invoice #:</strong> ${invoice.invoiceNumber}<br>
          <strong>Date:</strong> ${new Date(invoice.createdAt).toLocaleDateString()}<br>
          <strong>Due Date:</strong> ${new Date(invoice.dueDate).toLocaleDateString()}
        </div>
        <div>
          <strong>Status:</strong> ${invoice.status.toUpperCase()}
        </div>
      </div>
      
      <div class="customer-details">
        <strong>Bill To:</strong><br>
        ${invoice.customerDetails.name}<br>
        ${invoice.customerDetails.address}<br>
        Phone: ${invoice.customerDetails.phone}<br>
        Email: ${invoice.customerDetails.email}
        ${invoice.customerDetails.gstin ? `<br>GSTIN: ${invoice.customerDetails.gstin}` : ''}
      </div>
      
      <table>
        <thead>
          <tr>
            <th>Item</th>
            <th>HSN</th>
            <th>Qty</th>
            <th>Rate</th>
            <th>Amount</th>
          </tr>
        </thead>
        <tbody>
          ${invoice.items.map((item: any) => `
            <tr>
              <td>${item.name} (${item.sku})</td>
              <td>${item.hsn}</td>
              <td>${item.quantity}</td>
              <td>₹${item.rate.toLocaleString()}</td>
              <td class="text-right">₹${item.amount.toLocaleString()}</td>
            </tr>
          `).join('')}
          <tr class="total-row">
            <td colspan="4">Subtotal</td>
            <td class="text-right">₹${invoice.subtotal.toLocaleString()}</td>
          </tr>
          <tr>
            <td colspan="4">CGST (1.5%)</td>
            <td class="text-right">₹${invoice.cgst.toLocaleString()}</td>
          </tr>
          <tr>
            <td colspan="4">SGST (1.5%)</td>
            <td class="text-right">₹${invoice.sgst.toLocaleString()}</td>
          </tr>
          <tr class="total-row">
            <td colspan="4"><strong>Total</strong></td>
            <td class="text-right"><strong>₹${invoice.total.toLocaleString()}</strong></td>
          </tr>
        </tbody>
      </table>
      
      ${invoice.notes ? `<div><strong>Notes:</strong> ${invoice.notes}</div>` : ''}
      
      <div class="footer">
        <p>Thank you for your business!</p>
        <p>Aurora Gold Manufacturing - Premium Jewelry Solutions</p>
      </div>
    </body>
    </html>
  `
  
  printWindow.document.write(html)
  printWindow.document.close()
  printWindow.print()
}