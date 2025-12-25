"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { useSlitting, type Order } from "./slitting-context"
import { Badge } from "@/components/ui/badge"
import { FileText, Plus } from "lucide-react"

export default function OrderManager() {
  const { orders, addOrder } = useSlitting()
  const [formData, setFormData] = useState<Omit<Order, "id">>({
    orderId: "",
    slitWidth: 200,
    length: 2000,
    thickness: 2,
    quantity: 100,
    weight: 0,
    priority: 1,
    dueDate: new Date().toISOString().split("T")[0],
    status: "pending",
  })

  const calculateWeight = (slitWidth: number, length: number, thickness: number, quantity: number) => {
    const STEEL_DENSITY = 7.85 // g/cm³
    const weight = (slitWidth * length * thickness * quantity * STEEL_DENSITY) / 1000000000
    return Math.round(weight * 100) / 100 // Round to 2 decimals
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (formData.orderId.trim()) {
      const calculatedWeight = calculateWeight(formData.slitWidth, formData.length, formData.thickness, formData.quantity)
      addOrder({ ...formData, weight: calculatedWeight } as Order)
      setFormData({
        orderId: "",
        slitWidth: 200,
        length: 2000,
        thickness: 2,
        quantity: 100,
        weight: 0,
        priority: 1,
        dueDate: new Date().toISOString().split("T")[0],
        status: "pending",
      })
    }
  }

  const statusColor = {
    pending: "bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400",
    assigned: "bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400",
    completed: "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400",
  }

  return (
    <div className="space-y-8">
      <Card className="p-8 bg-gradient-to-br from-card to-card/50">
        <div className="flex items-center gap-4 mb-6">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
            <FileText className="h-5 w-5 text-primary" />
          </div>
          <h2 className="text-2xl font-semibold">Add Order (Slitting Requirement)</h2>
        </div>
        <form onSubmit={handleSubmit} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <div className="space-y-2">
            <label className="block text-sm font-medium">Order ID</label>
            <Input
              placeholder="e.g., SLT-001"
              value={formData.orderId}
              onChange={(e) => setFormData({ ...formData, orderId: e.target.value })}
              className="h-10"
            />
          </div>
          <div className="space-y-2">
            <label className="block text-sm font-medium">Slit Width (mm)</label>
            <Input
              type="number"
              placeholder="200"
              value={formData.slitWidth}
              onChange={(e) => {
                const slitWidth = Number.parseInt(e.target.value)
                setFormData({
                  ...formData,
                  slitWidth,
                  weight: calculateWeight(slitWidth, formData.length, formData.thickness, formData.quantity),
                })
              }}
              className="h-10"
            />
          </div>
          <div className="space-y-2">
            <label className="block text-sm font-medium">Length (mm)</label>
            <Input
              type="number"
              placeholder="2000"
              value={formData.length}
              onChange={(e) => {
                const length = Number.parseInt(e.target.value)
                setFormData({
                  ...formData,
                  length,
                  weight: calculateWeight(formData.slitWidth, length, formData.thickness, formData.quantity),
                })
              }}
              className="h-10"
            />
          </div>
          <div className="space-y-2">
            <label className="block text-sm font-medium">Thickness (mm)</label>
            <Input
              type="number"
              step="0.1"
              placeholder="2"
              value={formData.thickness}
              onChange={(e) => {
                const thickness = Number.parseFloat(e.target.value)
                setFormData({
                  ...formData,
                  thickness,
                  weight: calculateWeight(formData.slitWidth, formData.length, thickness, formData.quantity),
                })
              }}
              className="h-10"
            />
          </div>
          <div className="space-y-2">
            <label className="block text-sm font-medium">Quantity (strips)</label>
            <Input
              type="number"
              placeholder="100"
              value={formData.quantity}
              onChange={(e) => {
                const quantity = Number.parseInt(e.target.value)
                setFormData({
                  ...formData,
                  quantity,
                  weight: calculateWeight(formData.slitWidth, formData.length, formData.thickness, quantity),
                })
              }}
              className="h-10"
            />
          </div>
          <div className="space-y-2">
            <label className="block text-sm font-medium">Weight (MT) - Auto-calculated</label>
            <Input
              type="number"
              step="0.01"
              placeholder="Auto-calculated"
              value={formData.weight}
              onChange={(e) => setFormData({ ...formData, weight: Number.parseFloat(e.target.value) })}
              className="h-10 bg-muted/50"
            />
          </div>
          <div className="space-y-2">
            <label className="block text-sm font-medium">Priority (1=highest)</label>
            <Input
              type="number"
              placeholder="1"
              value={formData.priority}
              onChange={(e) => setFormData({ ...formData, priority: Number.parseInt(e.target.value) })}
              className="h-10"
            />
          </div>
          <div className="space-y-2">
            <label className="block text-sm font-medium">Due Date</label>
            <Input
              type="date"
              value={formData.dueDate}
              onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
              className="h-10"
            />
          </div>
          <Button type="submit" className="sm:col-span-2 lg:col-span-3 h-10">
            <Plus className="h-4 w-4 mr-2" />
            Add Order
          </Button>
        </form>
      </Card>

      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-semibold">
            Orders ({orders.filter((o) => o.status === "pending").length} pending)
          </h3>
          <div className="text-sm text-muted-foreground">
            Total: {orders.length} orders
          </div>
        </div>
        
        {orders.length === 0 ? (
          <Card className="p-8 text-center">
            <FileText className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <h4 className="text-lg font-medium mb-2">No orders added yet</h4>
            <p className="text-muted-foreground">Add orders to define slitting requirements.</p>
          </Card>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {orders.map((order) => (
              <Card key={order.id} className="p-6 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <h4 className="font-semibold text-lg">{order.orderId}</h4>
                  <Badge className={statusColor[order.status]}>{order.status}</Badge>
                </div>
                <div className="space-y-3 text-sm">
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <span className="text-muted-foreground">Slit Width:</span>
                      <div className="font-medium">{order.slitWidth}mm</div>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Length:</span>
                      <div className="font-medium">{order.length}mm</div>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Thickness:</span>
                      <div className="font-medium">{order.thickness}mm</div>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Quantity:</span>
                      <div className="font-medium">{order.quantity} strips</div>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Weight:</span>
                      <div className="font-medium">{order.weight} MT</div>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Due Date:</span>
                      <div className="font-medium">{order.dueDate}</div>
                    </div>
                  </div>
                  <div className="pt-2 border-t">
                    <span className="text-muted-foreground">Priority:</span>
                    <div className="font-medium">Level {order.priority}</div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}