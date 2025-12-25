"use client"

import { useSlitting } from "./slitting-context"
import { Card } from "@/components/ui/card"
import { AlertCircle, TrendingUp, Package } from "lucide-react"

export default function RMForecasting() {
  const { rmForecasts, orders } = useSlitting()

  if (rmForecasts.length === 0) {
    return (
      <Card className="p-12 text-center">
        <TrendingUp className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
        <h3 className="text-xl font-semibold mb-2">No RM forecasts available</h3>
        <p className="text-muted-foreground">Run optimization to generate forecasts for unfulfilled orders.</p>
      </Card>
    )
  }

  return (
    <div className="space-y-8">
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 border-2 border-blue-200 dark:border-blue-800 rounded-xl p-6">
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-500/10">
            <TrendingUp className="h-6 w-6 text-blue-600 dark:text-blue-400" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-blue-900 dark:text-blue-100">Raw Material (RM) Forecasting</h2>
            <p className="text-blue-700 dark:text-blue-300 mt-2">
              {rmForecasts.length} recommended coil(s) to fulfill unfulfilled slitting orders
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        {rmForecasts.map((forecast, idx) => (
          <Card key={idx} className="p-8 border-2 border-orange-300 dark:border-orange-700 bg-gradient-to-br from-orange-50 to-amber-50 dark:from-orange-900/20 dark:to-amber-900/20">
            <div className="mb-8">
              <div className="flex items-start gap-4 mb-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-orange-500/10">
                  <Package className="h-6 w-6 text-orange-600 dark:text-orange-400" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-orange-900 dark:text-orange-100">Recommended Coil #{idx + 1}</h3>
                  <p className="text-orange-700 dark:text-orange-300 mt-1">Required to fulfill orders with no matching RM</p>
                </div>
              </div>

              <div className="bg-white dark:bg-gray-900/50 border border-orange-200 dark:border-orange-700 rounded-xl p-8 shadow-sm">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
                  <div className="text-center">
                    <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Width</span>
                    <div className="text-4xl font-bold text-orange-900 dark:text-orange-100 mt-3">{forecast.recommendedWidth}</div>
                    <span className="text-sm text-gray-600 dark:text-gray-400 mt-1">mm</span>
                  </div>
                  <div className="text-center">
                    <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Length</span>
                    <div className="text-4xl font-bold text-orange-900 dark:text-orange-100 mt-3">{forecast.recommendedLength}</div>
                    <span className="text-sm text-gray-600 dark:text-gray-400 mt-1">m</span>
                  </div>
                  <div className="text-center">
                    <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Thickness</span>
                    <div className="text-4xl font-bold text-orange-900 dark:text-orange-100 mt-3">{forecast.recommendedThickness}</div>
                    <span className="text-sm text-gray-600 dark:text-gray-400 mt-1">mm</span>
                  </div>
                  <div className="text-center">
                    <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Weight</span>
                    <div className="text-4xl font-bold text-orange-900 dark:text-orange-100 mt-3">{forecast.recommendedWeight}</div>
                    <span className="text-sm text-gray-600 dark:text-gray-400 mt-1">tonnes</span>
                  </div>
                </div>

                <div className="border-t border-orange-200 dark:border-orange-700 pt-8">
                  <h4 className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-6 flex items-center gap-2">
                    <AlertCircle className="h-5 w-5" />
                    Fulfills {forecast.orderDetails?.length || 0} Slitting Order(s):
                  </h4>
                  <div className="space-y-4">
                    {forecast.orderDetails && forecast.orderDetails.length > 0 ? (
                      forecast.orderDetails.map((detail, oIdx) => (
                        <div
                          key={oIdx}
                          className="bg-gradient-to-r from-orange-100 to-amber-100 dark:from-orange-800/30 dark:to-amber-800/30 border border-orange-200 dark:border-orange-600 rounded-lg p-6"
                        >
                          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                            <div>
                              <p className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase">Order ID</p>
                              <p className="text-lg font-bold text-orange-900 dark:text-orange-100 mt-2">{detail.orderId}</p>
                            </div>
                            <div>
                              <p className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase">Slit Requirements</p>
                              <p className="text-lg font-bold text-orange-900 dark:text-orange-100 mt-2">
                                {detail.quantity} × {detail.requiredSlitWidth}mm
                              </p>
                            </div>
                            <div>
                              <p className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase">Length</p>
                              <p className="text-lg font-bold text-orange-900 dark:text-orange-100 mt-2">
                                {detail.requiredLength}mm
                              </p>
                            </div>
                            <div>
                              <p className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase">Estimated Weight</p>
                              <p className="text-lg font-bold text-orange-900 dark:text-orange-100 mt-2">
                                {detail.estimatedWeight.toFixed(2)} tonnes
                              </p>
                            </div>
                          </div>
                        </div>
                      ))
                    ) : (
                      <p className="text-sm text-gray-600 dark:text-gray-400 italic">No order details available</p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <Card className="p-8 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 border border-blue-200 dark:border-blue-800">
        <h4 className="text-lg font-semibold text-blue-900 dark:text-blue-100 mb-4 flex items-center gap-2">
          <TrendingUp className="h-5 w-5" />
          Action Items:
        </h4>
        <ul className="text-blue-800 dark:text-blue-200 space-y-3 list-disc list-inside">
          <li>Place purchase orders for recommended coils with specified dimensions</li>
          <li>Ensure grade and thickness match the slitting requirements listed above</li>
          <li>Verify weight, width, and length tolerances with suppliers</li>
          <li>Consider coil handling capabilities for the recommended dimensions</li>
          <li>Re-run optimization once new coils arrive to generate slitting assignments</li>
        </ul>
      </Card>
    </div>
  )
}