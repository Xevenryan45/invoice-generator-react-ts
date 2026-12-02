# Invoice Generator — React + TypeScript

This project recreates the supplied grey invoice design and turns it into a working invoice generator.

## Features

- Live invoice preview
- Editable brand and account details
- Dynamic invoice items
- Automatic line totals and grand total
- Editable notes and footer contact details
- Responsive desktop/mobile layout
- Print / Save as PDF using the browser print dialog
- Component-based React + TypeScript structure
- Logo cropped from the supplied reference image

## Folder structure

```text
src/
├── assets/
│   └── logo.png
├── components/
│   ├── form/
│   │   ├── InvoiceForm.tsx
│   │   └── ItemEditor.tsx
│   ├── invoice/
│   │   ├── AccountDetails.tsx
│   │   ├── InvoiceFooter.tsx
│   │   ├── InvoiceHeader.tsx
│   │   ├── InvoicePreview.tsx
│   │   └── InvoiceTable.tsx
│   └── ui/
│       └── Field.tsx
├── data/
│   └── defaultInvoice.ts
├── hooks/
│   └── useInvoice.ts
├── styles/
│   └── global.css
├── types/
│   └── invoice.ts
├── utils/
│   └── currency.ts
├── App.tsx
└── main.tsx
```

## Run

```bash
npm install
npm run dev
```

Open the Vite URL in your browser.

## Export PDF

Click **Print / Save PDF**, then choose **Save as PDF** in your browser print dialog.

For best results, enable **Background graphics** in the print dialog.
