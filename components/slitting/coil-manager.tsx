"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { useSlitting, type Coil } from "./slitting-context"
import { Badge } from "@/components/ui/badge"
import { Package, Plus } from "lucide-react"

export default function CoilManager() {
  const { coils, addCoil } = useSlitting()
  const [formData, setFormData] = useState<Omit<Coil, "id">>({
    coilId: "",
    width: 1500,
    thickness: 2,
    weight: 20,
    length: 1000,
    grade: "CRCA",
    status: "available",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (formData.coilId.trim()) {
      addCoil(formData as Coil)
      setFormData({
        coilId: "",
        width: 1500,
        thickness: 2,
        weight: 20,
        length: 1000,
        grade: "CRCA",
        status: "available",
      })
    }
  }

  const statusColor = {
    available: "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400",
    allocated: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400",
    used: "bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400",
  }

  return (
    <div className="space-y-8">
      <Card className="p-8 bg-gradient-to-br from-card to-card/50">
        <div className="flex items-center gap-4 mb-6">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
            <Package className="h-5 w-5 text-primary" />
          </div>
          <h2 className="text-2xl font-semibold">Add Coil (Raw Material Stock)</h2>
        </div>
        <form onSubmit={handleSubmit} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <div className="space-y-2">
            <label className="block text-sm font-medium">Coil ID</label>
            <Input
              placeholder="e.g., SL-001"
              value={formData.coilId}
              onChange={(e) => setFormData({ ...formData, coilId: e.target.value })}
              className="h-10"
            />
          </div>
          <div className="space-y-2">
            <label className="block text-sm font-medium">Width (mm)</label>
            <Input
              type="number"
              placeholder="1500"
              value={formData.width}
              onChange={(e) => setFormData({ ...formData, width: Number.parseInt(e.target.value) })}
              className="h-10"
            />
          </div>
          <div className="space-y-2">
            <label className="block text-sm font-medium">Length (m)</label>
            <Input
              type="number"
              placeholder="1000"
              value={formData.length}
              onChange={(e) => setFormData({ ...formData, length: Number.parseInt(e.target.value) })}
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
              onChange={(e) => setFormData({ ...formData, thickness: Number.parseFloat(e.target.value) })}
              className="h-10"
            />
          </div>
          <div className="space-y-2">
            <label className="block text-sm font-medium">Weight (tonnes)</label>
            <Input
              type="number"
              step="0.1"
              placeholder="20"
              value={formData.weight}
              onChange={(e) => setFormData({ ...formData, weight: Number.parseFloat(e.target.value) })}
              className="h-10"
            />
          </div>
          <div className="space-y-2">
            <label className="block text-sm font-medium">Grade</label>
            <Input
              placeholder="e.g., CRCA, HR"
              value={formData.grade}
              onChange={(e) => setFormData({ ...formData, grade: e.target.value })}
              className="h-10"
            />
          </div>
          <Button type="submit" className="sm:col-span-2 lg:col-span-3 h-10">
            <Plus className="h-4 w-4 mr-2" />
            Add Coil
          </Button>
        </form>
      </Card>

      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-semibold">
            Available Coils ({coils.filter((c) => c.status === "available").length})
          </h3>
          <div className="text-sm text-muted-foreground">
            Total: {coils.length} coils
          </div>
        </div>
        
        {coils.length === 0 ? (
          <Card className="p-8 text-center">
            <Package className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <h4 className="text-lg font-medium mb-2">No coils added yet</h4>
            <p className="text-muted-foreground">Add coils to begin slitting optimization.</p>
          </Card>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {coils.map((coil) => (
              <Card key={coil.id} className="p-6 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <h4 className="font-semibold text-lg">{coil.coilId}</h4>
                  <Badge className={statusColor[coil.status]}>{coil.status}</Badge>
                </div>
                <div className="space-y-3 text-sm">
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <span className="text-muted-foreground">Width:</span>
                      <div className="font-medium">{coil.width}mm</div>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Length:</span>
                      <div className="font-medium">{coil.length}m</div>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Thickness:</span>
                      <div className="font-medium">{coil.thickness}mm</div>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Weight:</span>
                      <div className="font-medium">{coil.weight}t</div>
                    </div>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Grade:</span>
                    <div className="font-medium">{coil.grade}</div>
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