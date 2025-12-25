"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

export interface SlittingLine {
  id: string
  name: string
  maxWidth: number
  minWidth: number
  maxThickness: number
  maxWeight: number
  speedMpm: number
  cost: number
  numberOfSlits: number
  minSlitWidth: number
}

export interface Coil {
  id: string
  coilId: string
  width: number
  thickness: number
  weight: number
  length: number
  grade: string
  status: "available" | "allocated" | "used"
}

export interface Order {
  id: string
  orderId: string
  slitWidth: number
  length: number
  thickness: number
  quantity: number
  weight: number
  priority: number
  dueDate: string
  status: "pending" | "assigned" | "completed"
}

export interface Assignment {
  id: string
  coilId: string
  lineId: string
  orderIds: string[]
  sideScrap: number
  endScrap: number
  utilization: number
  changeoverCost: number
  totalScore: number
  slitPattern: Array<{
    orderId: string
    slitWidth: number
    quantity: number
  }>
  status: "proposed" | "confirmed" | "completed"
}

export interface RMForecast {
  id: string
  recommendedWidth: number
  recommendedThickness: number
  recommendedWeight: number
  recommendedLength: number
  unfulfilled: string[]
  quantity: number
  grade: string
  orderDetails?: Array<{
    orderId: string
    requiredSlitWidth: number
    requiredLength: number
    quantity: number
    estimatedWeight: number
  }>
}

interface SlittingContextType {
  lines: SlittingLine[]
  coils: Coil[]
  orders: Order[]
  proposedAssignments: Assignment[]
  actualAssignments: Assignment[]
  rmForecasts: RMForecast[]
  addLine: (line: SlittingLine) => void
  addCoil: (coil: Coil) => void
  addOrder: (order: Order) => void
  updateCoilStatus: (coilId: string, status: Coil["status"]) => void
  setProposedAssignments: (assignments: Assignment[]) => void
  setRMForecasts: (forecasts: RMForecast[]) => void
  confirmAssignments: () => void
  clearAssignments: () => void
}

const SlittingContext = createContext<SlittingContextType | undefined>(undefined)

export function SlittingProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<SlittingLine[]>([])
  const [coils, setCoils] = useState<Coil[]>([])
  const [orders, setOrders] = useState<Order[]>([])
  const [proposedAssignments, setProposedAssignmentsState] = useState<Assignment[]>([])
  const [actualAssignments, setActualAssignmentsState] = useState<Assignment[]>([])
  const [rmForecasts, setRMForecastsState] = useState<RMForecast[]>([])

  useEffect(() => {
    const savedLines = localStorage.getItem("slitting_lines")
    const savedCoils = localStorage.getItem("slitting_coils")
    const savedOrders = localStorage.getItem("slitting_orders")
    const savedProposed = localStorage.getItem("slitting_proposed_assignments")
    const savedActual = localStorage.getItem("slitting_actual_assignments")
    const savedForecasts = localStorage.getItem("slitting_rm_forecasts")

    if (savedLines) setLines(JSON.parse(savedLines))
    if (savedCoils) setCoils(JSON.parse(savedCoils))
    if (savedOrders) setOrders(JSON.parse(savedOrders))
    if (savedProposed) setProposedAssignmentsState(JSON.parse(savedProposed))
    if (savedActual) setActualAssignmentsState(JSON.parse(savedActual))
    if (savedForecasts) setRMForecastsState(JSON.parse(savedForecasts))
  }, [])

  useEffect(() => {
    localStorage.setItem("slitting_lines", JSON.stringify(lines))
  }, [lines])

  useEffect(() => {
    localStorage.setItem("slitting_coils", JSON.stringify(coils))
  }, [coils])

  useEffect(() => {
    localStorage.setItem("slitting_orders", JSON.stringify(orders))
  }, [orders])

  useEffect(() => {
    localStorage.setItem("slitting_proposed_assignments", JSON.stringify(proposedAssignments))
  }, [proposedAssignments])

  useEffect(() => {
    localStorage.setItem("slitting_actual_assignments", JSON.stringify(actualAssignments))
  }, [actualAssignments])

  useEffect(() => {
    localStorage.setItem("slitting_rm_forecasts", JSON.stringify(rmForecasts))
  }, [rmForecasts])

  const addLine = (line: SlittingLine) => {
    setLines([...lines, { ...line, id: Date.now().toString() }])
  }

  const addCoil = (coil: Coil) => {
    setCoils([...coils, { ...coil, id: Date.now().toString() }])
  }

  const addOrder = (order: Order) => {
    setOrders([...orders, { ...order, id: Date.now().toString() }])
  }

  const updateCoilStatus = (coilId: string, status: Coil["status"]) => {
    setCoils(coils.map((c) => (c.id === coilId ? { ...c, status } : c)))
  }

  const setProposedAssignments = (assignments: Assignment[]) => {
    setProposedAssignmentsState(assignments)
  }

  const setRMForecasts = (forecasts: RMForecast[]) => {
    setRMForecastsState(forecasts)
  }

  const confirmAssignments = () => {
    const confirmedAssignments = proposedAssignments.map((a) => ({
      ...a,
      status: "confirmed" as const,
    }))
    setActualAssignmentsState(confirmedAssignments)
    const allocatedCoilIds = new Set(confirmedAssignments.map((a) => a.coilId))
    setCoils(
      coils.map((c) => ({
        ...c,
        status: allocatedCoilIds.has(c.id) ? "used" : c.status,
      })),
    )
  }

  const clearAssignments = () => {
    setProposedAssignmentsState([])
    setActualAssignmentsState([])
    setRMForecastsState([])
    setCoils(coils.map((c) => ({ ...c, status: "available" as const })))
  }

  return (
    <SlittingContext.Provider
      value={{
        lines,
        coils,
        orders,
        proposedAssignments,
        actualAssignments,
        rmForecasts,
        addLine,
        addCoil,
        addOrder,
        updateCoilStatus,
        setProposedAssignments,
        setRMForecasts,
        confirmAssignments,
        clearAssignments,
      }}
    >
      {children}
    </SlittingContext.Provider>
  )
}

export function useSlitting() {
  const context = useContext(SlittingContext)
  if (!context) {
    throw new Error("useSlitting must be used within SlittingProvider")
  }
  return context
}