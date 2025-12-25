"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { useSlitting, type Assignment, type RMForecast } from "./slitting-context"
import { AlertCircle, Zap, CheckCircle, Scissors } from "lucide-react"

interface SlittingPattern {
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
}

export default function OptimizationEngine() {
  const { coils, orders, lines, setProposedAssignments, proposedAssignments, confirmAssignments, setRMForecasts } =
    useSlitting()
  const [loading, setLoading] = useState(false)
  const [optimizationLog, setOptimizationLog] = useState<string[]>([])

  const calculateSlittingPattern = (coilId: string, selectedOrderIds: string[]): SlittingPattern | null => {
    const coil = coils.find((c) => c.id === coilId)
    const selectedOrders = orders.filter((o) => selectedOrderIds.includes(o.id))

    if (!coil || selectedOrders.length === 0) return null

    let bestLine = null
    for (const line of lines) {
      if (
        coil.width <= line.maxWidth &&
        coil.width >= line.minWidth &&
        coil.thickness <= line.maxThickness &&
        coil.weight <= line.maxWeight
      ) {
        bestLine = line
        break
      }
    }

    if (!bestLine) return null

    // Calculate optimal slit pattern
    const slitPattern: Array<{ orderId: string; slitWidth: number; quantity: number }> = []
    let totalSlitWidth = 0
    
    for (const order of selectedOrders) {
      if (totalSlitWidth + order.slitWidth <= coil.width) {
        slitPattern.push({
          orderId: order.id,
          slitWidth: order.slitWidth,
          quantity: order.quantity
        })
        totalSlitWidth += order.slitWidth
      }
    }

    const sideScrap = coil.width - totalSlitWidth
    const totalOrderLength = selectedOrders.reduce((sum, order) => {
      return sum + order.length * order.quantity
    }, 0)

    const coilLength = coil.length * 1000 // Convert to mm
    const endScrap = Math.max(0, coilLength - totalOrderLength)

    const totalScrap = sideScrap + endScrap
    const totalMaterial = totalSlitWidth * coilLength
    const utilization = totalMaterial > 0 ? ((totalMaterial - totalScrap) / totalMaterial) * 100 : 0

    return {
      coilId,
      lineId: bestLine.id,
      orderIds: selectedOrderIds,
      sideScrap,
      endScrap,
      utilization,
      changeoverCost: 150,
      totalScore: utilization * 10 - totalScrap / 1000 - 150,
      slitPattern,
    }
  }

  const groupCompatibleOrders = (orderIds: string[]): string[][] => {
    const groups: string[][] = []
    const remainingOrders = new Set(orderIds)

    // Sort by thickness and width for better grouping
    const sortedIds = [...orderIds].sort((a, b) => {
      const orderA = orders.find((o) => o.id === a)!
      const orderB = orders.find((o) => o.id === b)!
      if (orderB.thickness !== orderA.thickness) return orderB.thickness - orderA.thickness
      return orderB.slitWidth - orderA.slitWidth
    })

    for (const firstOrderId of sortedIds) {
      if (!remainingOrders.has(firstOrderId)) continue

      const firstOrder = orders.find((o) => o.id === firstOrderId)!
      const currentGroup = [firstOrderId]
      remainingOrders.delete(firstOrderId)

      // Try to add compatible orders to this group
      for (const otherId of Array.from(remainingOrders)) {
        const otherOrder = orders.find((o) => o.id === otherId)!

        // Compatible if same thickness and length
        if (
          otherOrder.thickness === firstOrder.thickness &&
          otherOrder.length === firstOrder.length
        ) {
          currentGroup.push(otherId)
          remainingOrders.delete(otherId)
        }
      }

      groups.push(currentGroup)
    }

    return groups
  }

  const runOptimization = () => {
    setLoading(true)
    const logs: string[] = []
    const patterns: SlittingPattern[] = []

    logs.push(`Starting slitting optimization with ${coils.length} coils and ${orders.length} orders`)

    const sortedOrders = [...orders].sort((a, b) => a.priority - b.priority)
    const remainingOrders = new Set(orders.map((o) => o.id))
    const usedCoils = new Set<string>()

    const orderGroups = groupCompatibleOrders(Array.from(remainingOrders))
    logs.push(`Grouped ${orders.length} orders into ${orderGroups.length} compatible groups`)

    // For each group, find the best coil
    for (const orderGroup of orderGroups) {
      const groupOrders = orders.filter((o) => orderGroup.includes(o.id))
      const totalSlitWidth = groupOrders.reduce((sum, o) => sum + o.slitWidth, 0)
      const commonThickness = groupOrders[0].thickness
      const commonLength = groupOrders[0].length

      let bestPattern: SlittingPattern | null = null
      let bestCoilId: string | null = null

      for (const coil of coils) {
        if (usedCoils.has(coil.id)) continue
        if (coil.thickness !== commonThickness) continue
        if (coil.width < totalSlitWidth) continue
        if (coil.length * 1000 < commonLength) continue

        const pattern = calculateSlittingPattern(coil.id, orderGroup)
        if (pattern && (!bestPattern || pattern.totalScore > bestPattern.totalScore)) {
          bestPattern = pattern
          bestCoilId = coil.id
        }
      }

      if (bestPattern && bestCoilId) {
        patterns.push(bestPattern)
        usedCoils.add(bestCoilId)
        orderGroup.forEach((id) => remainingOrders.delete(id))
        logs.push(
          `Group of ${orderGroup.length} orders assigned to coil with ${bestPattern.utilization.toFixed(1)}% utilization`,
        )
      } else {
        logs.push(`Group of ${orderGroup.length} orders: No suitable coil found`)
      }
    }

    logs.push(`Optimization complete: ${patterns.length} assignments created`)
    logs.push(`Unfulfilled orders: ${remainingOrders.size}`)

    if (remainingOrders.size > 0) {
      const forecasts = generateRMForecasts(remainingOrders)
      setRMForecasts(forecasts)
      logs.push(`Generated ${forecasts.length} RM forecasts for unfulfilled orders`)
    } else {
      setRMForecasts([])
    }

    setOptimizationLog(logs)

    const assignments: Assignment[] = patterns.map((p, idx) => ({
      id: `assign_${idx}`,
      coilId: p.coilId,
      lineId: p.lineId,
      orderIds: p.orderIds,
      sideScrap: p.sideScrap,
      endScrap: p.endScrap,
      utilization: p.utilization,
      changeoverCost: p.changeoverCost,
      totalScore: p.totalScore,
      slitPattern: p.slitPattern,
      status: "proposed",
    }))

    setProposedAssignments(assignments)
    setLoading(false)
  }

  const generateRMForecasts = (unfulfilledOrderIds: Set<string>): RMForecast[] => {
    const forecasts: RMForecast[] = []
    const unfulfilledOrders = orders.filter((o) => unfulfilledOrderIds.has(o.id))

    // Group unfulfilled orders by thickness and length
    const groupedBySpec = new Map<string, typeof unfulfilledOrders>()

    unfulfilledOrders.forEach((order) => {
      const key = `${order.thickness}_${order.length}`
      if (!groupedBySpec.has(key)) {
        groupedBySpec.set(key, [])
      }
      groupedBySpec.get(key)!.push(order)
    })

    // Create forecast for each group
    groupedBySpec.forEach((groupOrders) => {
      const totalSlitWidth = groupOrders.reduce((sum, o) => sum + o.slitWidth, 0)
      const recommendedWidth = Math.ceil(totalSlitWidth * 1.1) // Add 10% margin
      const totalWeight = groupOrders.reduce((sum, o) => sum + o.weight, 0)

      const orderDetails = groupOrders.map((o) => ({
        orderId: o.id,
        requiredSlitWidth: o.slitWidth,
        requiredLength: o.length,
        quantity: o.quantity,
        estimatedWeight: o.weight,
      }))

      forecasts.push({
        id: `forecast_${Date.now()}_${Math.random()}`,
        recommendedWidth,
        recommendedThickness: groupOrders[0].thickness,
        recommendedWeight: Math.ceil(totalWeight * 1.1), // Add 10% buffer
        recommendedLength: groupOrders[0].length,
        unfulfilled: groupOrders.map((o) => o.id),
        quantity: groupOrders.length,
        grade: "Standard",
        orderDetails,
      })
    })

    return forecasts
  }

  return (
    <div className="space-y-8">
      <Card className="p-8 bg-gradient-to-br from-card to-card/50">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
              <Zap className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h2 className="text-2xl font-semibold">Slitting Optimization Engine</h2>
              <p className="mt-2 text-muted-foreground">
                Run the optimization algorithm to generate optimal coil-to-slitting-line assignments with intelligent slit pattern optimization
              </p>
            </div>
          </div>
          <Button 
            onClick={runOptimization} 
            disabled={loading || coils.length === 0 || orders.length === 0}
            size="lg"
            className="h-12 px-6"
          >
            <Zap className="mr-2 h-5 w-5" />
            {loading ? "Optimizing..." : "Run Optimization"}
          </Button>
        </div>

        {(coils.length === 0 || orders.length === 0) && (
          <div className="mt-6 p-4 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg">
            <div className="flex items-center gap-2">
              <AlertCircle className="h-4 w-4 text-yellow-600 dark:text-yellow-400" />
              <span className="text-sm text-yellow-800 dark:text-yellow-200">
                Please add at least one coil and one order before running optimization.
              </span>
            </div>
          </div>
        )}
      </Card>

      {optimizationLog.length > 0 && (
        <Card className="p-6">
          <h3 className="mb-4 font-semibold flex items-center gap-2">
            <Scissors className="h-4 w-4" />
            Optimization Log
          </h3>
          <div className="space-y-2 text-sm font-mono bg-muted/30 p-4 rounded-lg max-h-64 overflow-y-auto">
            {optimizationLog.map((log, idx) => (
              <div key={idx} className="text-muted-foreground">
                <span className="text-primary">&gt;</span> {log}
              </div>
            ))}
          </div>
        </Card>
      )}

      {proposedAssignments.length > 0 && (
        <Card className="p-6">
          <div className="mb-6 flex items-center justify-between">
            <h3 className="font-semibold text-xl flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-green-600" />
              Proposed Assignments ({proposedAssignments.length})
            </h3>
            <Button onClick={confirmAssignments} size="lg" className="h-10">
              <CheckCircle className="mr-2 h-4 w-4" />
              Confirm All Assignments
            </Button>
          </div>
          <div className="space-y-4 max-h-96 overflow-y-auto">
            {proposedAssignments.map((pattern, idx) => {
              const coil = coils.find((c) => c.id === pattern.coilId)
              const line = lines.find((l) => l.id === pattern.lineId)
              return (
                <div key={idx} className="border border-border rounded-lg p-6 bg-gradient-to-r from-card to-card/50">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h4 className="font-semibold text-lg flex items-center gap-2">
                        <Scissors className="h-4 w-4" />
                        {coil?.coilId} → {line?.name}
                      </h4>
                      <div className="mt-2 grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                        <div>
                          <span className="text-muted-foreground">Utilization:</span>
                          <div className="font-medium text-primary">{pattern.utilization.toFixed(1)}%</div>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Side Scrap:</span>
                          <div className="font-medium">{pattern.sideScrap} mm</div>
                        </div>
                        <div>
                          <span className="text-muted-foreground">End Scrap:</span>
                          <div className="font-medium">{(pattern.endScrap / 1000).toFixed(2)} m</div>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Orders:</span>
                          <div className="font-medium">{pattern.orderIds.length}</div>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-primary">{pattern.totalScore.toFixed(0)}</div>
                      <div className="text-xs text-muted-foreground">Score</div>
                    </div>
                  </div>
                  
                  {pattern.slitPattern && pattern.slitPattern.length > 0 && (
                    <div className="mt-4 p-4 bg-muted/30 rounded-lg">
                      <h5 className="font-medium mb-2">Slit Pattern:</h5>
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
                        {pattern.slitPattern.map((slit, slitIdx) => {
                          const order = orders.find(o => o.id === slit.orderId)
                          return (
                            <div key={slitIdx} className="text-xs bg-background/50 p-2 rounded">
                              <div className="font-medium">{order?.orderId}</div>
                              <div className="text-muted-foreground">{slit.slitWidth}mm × {slit.quantity}</div>
                            </div>
                          )
                        })}
                      </div>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </Card>
      )}
    </div>
  )
}