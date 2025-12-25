"use client"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import CoilManager from "@/components/slitting/coil-manager"
import OrderManager from "@/components/slitting/order-manager"
import LineManager from "@/components/slitting/line-manager"
import OptimizationEngine from "@/components/slitting/optimization-engine"
import Dashboard from "@/components/slitting/dashboard"
import RMForecasting from "@/components/slitting/rm-forecasting"
import { SlittingProvider } from "@/components/slitting/slitting-context"
import { Footer } from "@/components/ui/footer"
import { Scissors, BarChart3, Settings, Package, FileText, TrendingUp, Zap } from "lucide-react"

export default function Home() {
  return (
    <SlittingProvider>
      <main className="min-h-screen bg-background">
        <header className="border-b border-border bg-gradient-to-r from-primary via-accent to-secondary shadow-lg">
          <div className="mx-auto max-w-7xl px-6 py-10">
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-white/15 backdrop-blur-sm border border-white/20">
                <Scissors className="h-8 w-8 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-4xl font-bold text-primary-foreground drop-shadow-sm">Slitting Optimization System</h1>
                <p className="mt-2 text-lg text-primary-foreground/90">Steel Service Centre Slitting Line Optimization</p>
              </div>
            </div>
          </div>
        </header>

        <div className="mx-auto max-w-7xl px-6 py-8">
          <Tabs defaultValue="setup" className="w-full">
            <TabsList className="grid w-full grid-cols-7 bg-muted/50 p-1 h-14">
              <TabsTrigger value="setup" className="flex items-center gap-2 text-sm font-medium">
                <Settings className="h-4 w-4" />
                Setup
              </TabsTrigger>
              <TabsTrigger value="coils" className="flex items-center gap-2 text-sm font-medium">
                <Package className="h-4 w-4" />
                Coils
              </TabsTrigger>
              <TabsTrigger value="orders" className="flex items-center gap-2 text-sm font-medium">
                <FileText className="h-4 w-4" />
                Orders
              </TabsTrigger>
              <TabsTrigger value="lines" className="flex items-center gap-2 text-sm font-medium">
                <Scissors className="h-4 w-4" />
                Lines
              </TabsTrigger>
              <TabsTrigger value="optimize" className="flex items-center gap-2 text-sm font-medium">
                <Zap className="h-4 w-4" />
                Optimize
              </TabsTrigger>
              <TabsTrigger value="results" className="flex items-center gap-2 text-sm font-medium">
                <BarChart3 className="h-4 w-4" />
                Results
              </TabsTrigger>
              <TabsTrigger value="forecasting" className="flex items-center gap-2 text-sm font-medium">
                <TrendingUp className="h-4 w-4" />
                Forecasting
              </TabsTrigger>
            </TabsList>

            <TabsContent value="setup" className="space-y-6 mt-8">
              <div className="rounded-xl border border-border bg-gradient-to-br from-card via-card/80 to-muted/30 p-8 shadow-sm">
                <div className="flex items-start gap-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/15 border border-primary/20">
                    <Scissors className="h-6 w-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h2 className="mb-4 text-2xl font-semibold text-primary">Welcome to Slitting Optimization</h2>
                    <div className="space-y-4 text-muted-foreground">
                      <p className="text-base leading-relaxed">
                        This system optimizes the assignment of steel coils to slitting lines while fulfilling
                        sales orders with minimum waste and maximum efficiency.
                      </p>
                      <div className="space-y-3">
                        <h3 className="font-semibold text-foreground text-lg">Getting Started:</h3>
                        <div className="grid gap-3 md:grid-cols-2">
                          <div className="flex items-start gap-3 rounded-lg bg-gradient-to-r from-primary/5 to-accent/5 border border-primary/10 p-4">
                            <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">1</div>
                            <span className="text-sm">Define your slitting lines and their specifications</span>
                          </div>
                          <div className="flex items-start gap-3 rounded-lg bg-gradient-to-r from-primary/5 to-accent/5 border border-primary/10 p-4">
                            <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">2</div>
                            <span className="text-sm">Add available coils (raw material inventory)</span>
                          </div>
                          <div className="flex items-start gap-3 rounded-lg bg-gradient-to-r from-primary/5 to-accent/5 border border-primary/10 p-4">
                            <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">3</div>
                            <span className="text-sm">Input sales orders (slit requirements)</span>
                          </div>
                          <div className="flex items-start gap-3 rounded-lg bg-gradient-to-r from-primary/5 to-accent/5 border border-primary/10 p-4">
                            <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">4</div>
                            <span className="text-sm">Run the optimization engine</span>
                          </div>
                          <div className="flex items-start gap-3 rounded-lg bg-gradient-to-r from-primary/5 to-accent/5 border border-primary/10 p-4">
                            <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">5</div>
                            <span className="text-sm">Review assignments and waste analysis</span>
                          </div>
                          <div className="flex items-start gap-3 rounded-lg bg-gradient-to-r from-primary/5 to-accent/5 border border-primary/10 p-4">
                            <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">6</div>
                            <span className="text-sm">Check Forecasting for recommended RM purchases</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="coils" className="mt-8">
              <CoilManager />
            </TabsContent>

            <TabsContent value="orders" className="mt-8">
              <OrderManager />
            </TabsContent>

            <TabsContent value="lines" className="mt-8">
              <LineManager />
            </TabsContent>

            <TabsContent value="optimize" className="mt-8">
              <OptimizationEngine />
            </TabsContent>

            <TabsContent value="results" className="mt-8">
              <Dashboard />
            </TabsContent>

            <TabsContent value="forecasting" className="mt-8">
              <RMForecasting />
            </TabsContent>
          </Tabs>
          <Footer />
        </div>
      </main>
    </SlittingProvider>
  )
}