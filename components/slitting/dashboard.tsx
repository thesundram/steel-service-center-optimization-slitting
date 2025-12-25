"use client"

import { useSlitting } from "./slitting-context"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { getUtilizationColor } from "@/lib/utilization-colors"
import { BarChart3, Package, FileText, Scissors, TrendingUp } from "lucide-react"

export default function Dashboard() {
  const { coils, orders, lines, proposedAssignments, actualAssignments } = useSlitting()

  const allAssignments = [...(proposedAssignments || []), ...(actualAssignments || [])]
  const totalCoilWeight = coils.reduce((sum, c) => sum + c.weight, 0)
  const totalOrderQuantity = orders.reduce((sum, o) => sum + o.quantity, 0)
  const assignedCoils = new Set(allAssignments.map((a) => a.coilId)).size
  const fulfilledOrders = new Set(allAssignments.flatMap((a) => a.orderIds)).size

  const avgUtilization =
    allAssignments.length > 0 ? allAssignments.reduce((sum, a) => sum + a.utilization, 0) / allAssignments.length : 0

  const avgUtilColor = getUtilizationColor(avgUtilization)
  const totalScrap = allAssignments.reduce((sum, a) => sum + a.sideScrap + a.endScrap, 0)

  return (
    <div className="space-y-8">
      {allAssignments.length === 0 ? (
        <Card className="p-12 text-center">
          <BarChart3 className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
          <h3 className="text-xl font-semibold mb-2">No assignments yet</h3>
          <p className="text-muted-foreground">Run optimization to see results and analytics.</p>
        </Card>
      ) : (
        <>
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            <Card className="p-6 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border-blue-200 dark:border-blue-800">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-500/10">
                  <Scissors className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <div className="text-sm text-blue-600 dark:text-blue-400 font-medium">Assignments</div>
                  <div className="text-2xl font-bold text-blue-900 dark:text-blue-100">{allAssignments.length}</div>
                </div>
              </div>
            </Card>
            
            <Card className="p-6 bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border-green-200 dark:border-green-800">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-500/10">
                  <Package className="h-5 w-5 text-green-600 dark:text-green-400" />
                </div>
                <div>
                  <div className="text-sm text-green-600 dark:text-green-400 font-medium">Coils Used</div>
                  <div className="text-2xl font-bold text-green-900 dark:text-green-100">{assignedCoils}</div>
                </div>
              </div>
            </Card>
            
            <Card className="p-6 bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 border-purple-200 dark:border-purple-800">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-purple-500/10">
                  <FileText className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                </div>
                <div>
                  <div className="text-sm text-purple-600 dark:text-purple-400 font-medium">Orders Fulfilled</div>
                  <div className="text-2xl font-bold text-purple-900 dark:text-purple-100">
                    {fulfilledOrders}/{totalOrderQuantity}
                  </div>
                </div>
              </div>
            </Card>
            
            <Card className={`p-6 bg-gradient-to-br ${avgUtilColor.bgClass} border-2`}>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/20">
                  <TrendingUp className={`h-5 w-5 ${avgUtilColor.textClass}`} />
                </div>
                <div>
                  <div className={`text-sm font-medium ${avgUtilColor.textClass}`}>Avg Utilization</div>
                  <div className={`text-2xl font-bold ${avgUtilColor.textClass}`}>{avgUtilization.toFixed(1)}%</div>
                </div>
              </div>
            </Card>
          </div>

          <Card className="p-8">
            <h2 className="mb-6 text-2xl font-semibold flex items-center gap-3">
              <BarChart3 className="h-6 w-6" />
              Detailed Assignments
            </h2>
            <div className="space-y-6 max-h-96 overflow-y-auto">
              {allAssignments.map((assign, idx) => {
                const coil = coils.find((c) => c.id === assign.coilId)
                const line = lines.find((l) => l.id === assign.lineId)
                const assignOrders = orders.filter((o) => assign.orderIds.includes(o.id))
                const utilColor = getUtilizationColor(assign.utilization)

                return (
                  <div key={idx} className="border border-border rounded-xl p-6 bg-gradient-to-r from-card to-card/50">
                    <div className="flex items-start justify-between mb-6">
                      <div className="flex-1">
                        <h3 className="font-semibold text-xl mb-3 flex items-center gap-2">
                          <Scissors className="h-5 w-5" />
                          {coil?.coilId} → {line?.name}
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
                          <div className="space-y-3">
                            <div>
                              <span className="font-medium text-foreground">Coil Specifications:</span>
                              <div className="mt-1 text-muted-foreground">
                                {coil?.width}mm W × {coil?.length}m L × {coil?.thickness}mm T × {coil?.weight}t
                              </div>
                            </div>
                            <div>
                              <span className="font-medium text-foreground">Line Specifications:</span>
                              <div className="mt-1 text-muted-foreground">
                                {line?.minWidth}-{line?.maxWidth}mm, {line?.numberOfSlits} slits, Cost: ${line?.cost}/t
                              </div>
                            </div>
                          </div>
                          <div className="space-y-3">
                            <div>
                              <span className="font-medium text-foreground">Waste Analysis:</span>
                              <div className="mt-1 grid grid-cols-2 gap-2 text-xs">
                                <div>Side: {assign.sideScrap}mm</div>
                                <div>End: {(assign.endScrap / 1000).toFixed(2)}m</div>
                              </div>
                            </div>
                            <div>
                              <span className="font-medium text-foreground">Orders Fulfilled:</span>
                              <div className="mt-2 flex flex-wrap gap-2">
                                {assignOrders.map((o) => (
                                  <Badge key={o.id} variant="secondary" className="text-xs">
                                    {o.orderId} ({o.slitWidth}mm×{o.quantity})
                                  </Badge>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>
                        
                        {assign.slitPattern && assign.slitPattern.length > 0 && (
                          <div className="mt-4 p-4 bg-muted/30 rounded-lg">
                            <span className="font-medium text-foreground">Slit Pattern:</span>
                            <div className="mt-2 grid grid-cols-2 md:grid-cols-4 gap-2">
                              {assign.slitPattern.map((slit, slitIdx) => {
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
                      <div className="ml-6 text-right">
                        <div className={`rounded-xl px-6 py-4 ${utilColor.bgClass} border-2`}>
                          <div className={`text-3xl font-bold ${utilColor.textClass}`}>
                            {assign.utilization.toFixed(1)}%
                          </div>
                          <div className={`text-sm ${utilColor.textClass} font-medium`}>Utilization</div>
                        </div>
                        <Badge className="mt-3" variant={assign.status === "confirmed" ? "default" : "secondary"}>
                          {assign.status}
                        </Badge>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </Card>
        </>
      )}
    </div>
  )
}