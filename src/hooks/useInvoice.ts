import { useMemo, useState } from 'react'
import { defaultInvoice } from '../data/defaultInvoice'
import type { InvoiceData, InvoiceItem } from '../types/invoice'

export function useInvoice() {
  const [invoice, setInvoice] = useState<InvoiceData>(defaultInvoice)

  const updateField = <K extends keyof InvoiceData>(
    key: K,
    value: InvoiceData[K],
  ) => {
    setInvoice((current) => ({ ...current, [key]: value }))
  }

  const updateItem = (
    id: string,
    key: keyof Omit<InvoiceItem, 'id'>,
    value: string | number,
  ) => {
    setInvoice((current) => ({
      ...current,
      items: current.items.map((item) =>
        item.id === id ? { ...item, [key]: value } : item,
      ),
    }))
  }

  const addItem = () => {
    setInvoice((current) => ({
      ...current,
      items: [
        ...current.items,
        {
          id: crypto.randomUUID(),
          description: '',
          quantity: 1,
          price: 0,
        },
      ],
    }))
  }

  const removeItem = (id: string) => {
    setInvoice((current) => {
      if (current.items.length === 1) return current

      return {
        ...current,
        items: current.items.filter((item) => item.id !== id),
      }
    })
  }

  const resetInvoice = () => {
    setInvoice({
      ...defaultInvoice,
      items: defaultInvoice.items.map((item) => ({
        ...item,
        id: crypto.randomUUID(),
      })),
    })
  }

  const total = useMemo(
    () =>
      invoice.items.reduce(
        (sum, item) => sum + Number(item.quantity) * Number(item.price),
        0,
      ),
    [invoice.items],
  )

  return {
    invoice,
    total,
    updateField,
    updateItem,
    addItem,
    removeItem,
    resetInvoice,
  }
}
