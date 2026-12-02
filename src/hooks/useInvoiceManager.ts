import { useEffect, useMemo, useState } from 'react'
import { createDefaultInvoice } from '../data/defaultInvoice'
import type {
  InvoiceData,
  InvoiceItem,
  InvoiceStatus,
  SavedInvoice,
} from '../types/invoice'
import { createId } from '../utils/id'
import { toLocalDateString } from '../utils/date'
import {
  getNextInvoiceNumber,
  readDraft,
  readSavedInvoices,
  writeDraft,
  writeSavedInvoices,
} from '../utils/storage'

export function useInvoiceManager() {
  const [savedInvoices, setSavedInvoices] = useState<SavedInvoice[]>(readSavedInvoices)
  const [draftState, setDraftState] = useState(() => {
    const savedDraft = readDraft()
    return savedDraft ?? {
      invoice: createDefaultInvoice(getNextInvoiceNumber()),
      editingSavedId: null as string | null,
    }
  })

  const { invoice, editingSavedId } = draftState

  useEffect(() => {
    writeDraft(draftState)
  }, [draftState])

  useEffect(() => {
    writeSavedInvoices(savedInvoices)
  }, [savedInvoices])

  const total = useMemo(
    () => invoice.items.reduce(
      (sum, item) => sum + Math.max(0, Number(item.quantity) || 0) * Math.max(0, Number(item.price) || 0),
      0,
    ),
    [invoice.items],
  )

  const updateField = <K extends keyof InvoiceData>(key: K, value: InvoiceData[K]) => {
    setDraftState((current) => ({
      ...current,
      invoice: { ...current.invoice, [key]: value },
    }))
  }

  const updateItem = (
    id: string,
    key: keyof Omit<InvoiceItem, 'id'>,
    value: string | number,
  ) => {
    setDraftState((current) => ({
      ...current,
      invoice: {
        ...current.invoice,
        items: current.invoice.items.map((item) =>
          item.id === id ? { ...item, [key]: value } : item,
        ),
      },
    }))
  }

  const addItem = () => {
    setDraftState((current) => ({
      ...current,
      invoice: {
        ...current.invoice,
        items: [...current.invoice.items, {
          id: createId(),
          description: '',
          quantity: 1,
          price: 0,
        }],
      },
    }))
  }

  const removeItem = (id: string) => {
    setDraftState((current) => ({
      ...current,
      invoice: {
        ...current.invoice,
        items: current.invoice.items.length > 1
          ? current.invoice.items.filter((item) => item.id !== id)
          : current.invoice.items,
      },
    }))
  }

  const saveInvoice = (status?: InvoiceStatus) => {
    const now = new Date().toISOString()
    const existing = savedInvoices.find((saved) => saved.id === editingSavedId)
    const id = editingSavedId ?? createId()
    const saved: SavedInvoice = {
      id,
      invoice: structuredClone(invoice),
      status: status ?? existing?.status ?? 'draft',
      total,
      savedAt: existing?.savedAt ?? now,
      updatedAt: now,
    }

    setSavedInvoices((current) => existing
      ? current.map((item) => item.id === id ? saved : item)
      : [saved, ...current],
    )
    setDraftState((current) => ({ ...current, editingSavedId: id }))
    return saved
  }

  const loadInvoice = (id: string) => {
    const saved = savedInvoices.find((item) => item.id === id)
    if (!saved) return
    setDraftState({ invoice: structuredClone(saved.invoice), editingSavedId: saved.id })
  }

  const createNewInvoice = () => {
    setDraftState({
      invoice: createDefaultInvoice(getNextInvoiceNumber()),
      editingSavedId: null,
    })
  }

  const duplicateInvoice = (id: string) => {
    const saved = savedInvoices.find((item) => item.id === id)
    if (!saved) return
    const duplicated = structuredClone(saved.invoice)
    duplicated.invoiceNumber = getNextInvoiceNumber()
    duplicated.issueDate = toLocalDateString(new Date())
    setDraftState({ invoice: duplicated, editingSavedId: null })
  }

  const deleteInvoice = (id: string) => {
    setSavedInvoices((current) => current.filter((item) => item.id !== id))
    if (editingSavedId === id) createNewInvoice()
  }

  const updateStatus = (id: string, status: InvoiceStatus) => {
    setSavedInvoices((current) => current.map((item) =>
      item.id === id ? { ...item, status, updatedAt: new Date().toISOString() } : item,
    ))
  }

  const importInvoices = (incoming: SavedInvoice[]) => {
    setSavedInvoices((current) => {
      const byId = new Map<string, SavedInvoice>()
      current.forEach((item) => byId.set(item.id, item))
      incoming.forEach((item) => byId.set(item.id, item))
      return Array.from(byId.values()).sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
    })
  }

  return {
    invoice,
    total,
    savedInvoices,
    editingSavedId,
    updateField,
    updateItem,
    addItem,
    removeItem,
    saveInvoice,
    loadInvoice,
    createNewInvoice,
    duplicateInvoice,
    deleteInvoice,
    updateStatus,
    importInvoices,
  }
}
