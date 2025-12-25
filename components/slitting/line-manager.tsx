"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { useSlitting, type SlittingLine } from "./slitting-context"
import { Scissors, Plus, Trash2 } from "lucide-react"

export default function LineManager() {
  const { lines, addLine } = useSlitting()
  const [formData, setFormData] = useState<Omit<SlittingLine, "id">>({
    name: "",
    maxWidth: 2000,
    minWidth: 500,
    maxThickness: 3,
    maxWeight: 30,
    speedMpm: 150,
    cost: 40,
    numberOfSlits: 8,
    minSlitWidth: 50,
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (formData.name.trim()) {
      addLine(formData as SlittingLine)
      setFormData({
        name: "",
        maxWidth: 2000,
        minWidth: 500,
        maxThickness: 3,
        maxWeight: 30,
        speedMpm: 150,
        cost: 40,
        numberOfSlits: 8,
        minSlitWidth: 50,
      })
    }
  }

  return (
    <div className="space-y-8">
      <Card className="p-8 bg-gradient-to-br from-card to-card/50">
        <div className="flex items-center gap-4 mb-6">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
            <Scissors className="h-5 w-5 text-primary" />
          </div>
          <h2 className="text-2xl font-semibold">Add Slitting Line</h2>
        </div>
        <form onSubmit={handleSubmit} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <div className="space-y-2">
            <label className="block text-sm font-medium">Line Name</label>
            <Input
              placeholder="e.g., SLT-01"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="h-10"
            />
          </div>
          <div className="space-y-2">
            <label className="block text-sm font-medium">Max Width (mm)</label>
            <Input
              type="number"
              placeholder="2000"
              value={formData.maxWidth}
              onChange={(e) => setFormData({ ...formData, maxWidth: Number.parseInt(e.target.value) })}
              className="h-10"
            />
          </div>
          <div className="space-y-2">
            <label className="block text-sm font-medium">Min Width (mm)</label>
            <Input
              type="number"
              placeholder="500"
              value={formData.minWidth}
              onChange={(e) => setFormData({ ...formData, minWidth: Number.parseInt(e.target.value) })}
              className="h-10"
            />
          </div>
          <div className="space-y-2">
            <label className="block text-sm font-medium">Max Thickness (mm)</label>
            <Input
              type="number"
              step="0.1"
              placeholder="3"
              value={formData.maxThickness}
              onChange={(e) => setFormData({ ...formData, maxThickness: Number.parseFloat(e.target.value) })}
              className="h-10"
            />
          </div>
          <div className="space-y-2">
            <label className="block text-sm font-medium">Max Weight (tonnes)</label>
            <Input
              type="number"
              step="0.1"
              placeholder="30"
              value={formData.maxWeight}
              onChange={(e) => setFormData({ ...formData, maxWeight: Number.parseFloat(e.target.value) })}
              className="h-10"
            />
          </div>
          <div className="space-y-2">
            <label className="block text-sm font-medium">Speed (m/min)</label>
            <Input
              type="number"
              placeholder="150"
              value={formData.speedMpm}
              onChange={(e) => setFormData({ ...formData, speedMpm: Number.parseInt(e.target.value) })}
              className="h-10"
            />
          </div>
          <div className="space-y-2">
            <label className="block text-sm font-medium">Number of Slits</label>
            <Input
              type="number"
              placeholder="8"
              value={formData.numberOfSlits}
              onChange={(e) => setFormData({ ...formData, numberOfSlits: Number.parseInt(e.target.value) })}
              className="h-10"
            />
          </div>
          <div className="space-y-2">
            <label className="block text-sm font-medium">Min Slit Width (mm)</label>
            <Input
              type="number"
              placeholder="50"
              value={formData.minSlitWidth}
              onChange={(e) => setFormData({ ...formData, minSlitWidth: Number.parseInt(e.target.value) })}
              className="h-10"
            />
          </div>
          <div className="space-y-2">
            <label className="block text-sm font-medium">Cost (per tonne)</label>
            <Input
              type="number"
              placeholder="40"
              value={formData.cost}
              onChange={(e) => setFormData({ ...formData, cost: Number.parseInt(e.target.value) })}
              className="h-10"
            />
          </div>
          <Button type="submit" className="sm:col-span-2 lg:col-span-3 h-10">
            <Plus className="h-4 w-4 mr-2" />
            Add Line
          </Button>
        </form>
      </Card>

      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-semibold">Slitting Lines ({lines.length})</h3>
        </div>
        
        {lines.length === 0 ? (
          <Card className="p-8 text-center">
            <Scissors className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <h4 className="text-lg font-medium mb-2">No lines defined yet</h4>
            <p className="text-muted-foreground">Add a slitting line to get started.</p>
          </Card>
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            {lines.map((line) => (
              <Card key={line.id} className="p-6 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
                      <Scissors className="h-4 w-4 text-primary" />
                    </div>
                    <h4 className="font-semibold text-lg">{line.name}</h4>
                  </div>
                  <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive">
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-muted-foreground">Width Range:</span>
                    <div className="font-medium">{line.minWidth} - {line.maxWidth} mm</div>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Max Thickness:</span>
                    <div className="font-medium">{line.maxThickness} mm</div>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Max Weight:</span>
                    <div className="font-medium">{line.maxWeight} tonnes</div>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Speed:</span>
                    <div className="font-medium">{line.speedMpm} m/min</div>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Number of Slits:</span>
                    <div className="font-medium">{line.numberOfSlits}</div>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Min Slit Width:</span>
                    <div className="font-medium">{line.minSlitWidth} mm</div>
                  </div>
                  <div className="col-span-2">
                    <span className="text-muted-foreground">Cost:</span>
                    <div className="font-medium">${line.cost}/tonne</div>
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