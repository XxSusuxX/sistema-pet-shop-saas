"use client"

import { useState } from "react"
import {
  Dog,
  CheckCircle2,
  Droplets,
  Scissors,
  Truck,
  Users,
  TrendingUp,
  Clock,
  ArrowUpRight,
  MoreHorizontal,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import {
  mockDashboardStats,
  mockActivities,
  mockPets,
  mockEmployees,
  statusLabels,
  statusColors,
} from "@/lib/mock-data"

const statCards = [
  {
    title: "Pets em atendimento",
    value: mockDashboardStats.petsInService,
    icon: Dog,
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    title: "Finalizados hoje",
    value: mockDashboardStats.petsFinishedToday,
    icon: CheckCircle2,
    color: "text-success",
    bgColor: "bg-success/10",
  },
  {
    title: "Banhos em andamento",
    value: mockDashboardStats.bathsInProgress,
    icon: Droplets,
    color: "text-info",
    bgColor: "bg-info/10",
  },
  {
    title: "Tosas em andamento",
    value: mockDashboardStats.groomingInProgress,
    icon: Scissors,
    color: "text-warning",
    bgColor: "bg-warning/10",
  },
  {
    title: "Entregas pendentes",
    value: mockDashboardStats.pendingDeliveries,
    icon: Truck,
    color: "text-accent-foreground",
    bgColor: "bg-accent",
  },
  {
    title: "Funcionarios online",
    value: mockDashboardStats.employeesOnline,
    icon: Users,
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
]

export default function DashboardPage() {
  const [selectedPeriod] = useState("hoje")

  const activePets = mockPets.filter(
    (pet) => pet.status !== "finished" && pet.status !== "delivery"
  )

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
          <p className="text-sm text-muted-foreground">
            Visao geral das operacoes de {selectedPeriod}
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Clock className="w-4 h-4 mr-2" />
            Hoje
          </Button>
          <Button size="sm">
            <TrendingUp className="w-4 h-4 mr-2" />
            Ver relatorio
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {statCards.map((stat, index) => (
          <Card key={index} className="animate-slide-up" style={{ animationDelay: `${index * 50}ms` }}>
            <CardContent className="p-4">
              <div className={cn("w-10 h-10 rounded-lg flex items-center justify-center mb-3", stat.bgColor)}>
                <stat.icon className={cn("w-5 h-5", stat.color)} />
              </div>
              <p className="text-2xl font-bold text-foreground">{stat.value}</p>
              <p className="text-xs text-muted-foreground mt-1">{stat.title}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main Grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Chart Placeholder */}
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-base font-semibold">Atendimentos por hora</CardTitle>
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <MoreHorizontal className="w-4 h-4" />
            </Button>
          </CardHeader>
          <CardContent>
            <div className="h-64 flex items-end justify-between gap-2 pt-4">
              {[4, 6, 8, 12, 10, 8, 6, 4, 3, 2].map((value, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-2">
                  <div
                    className="w-full bg-primary/20 rounded-t-md transition-all hover:bg-primary/40"
                    style={{ height: `${value * 15}px` }}
                  >
                    <div
                      className="w-full bg-primary rounded-t-md transition-all"
                      style={{ height: `${Math.random() * 100}%` }}
                    />
                  </div>
                  <span className="text-xs text-muted-foreground">
                    {8 + i}h
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Activities */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-base font-semibold">Atividades recentes</CardTitle>
            <Button variant="ghost" size="sm" className="text-xs">
              Ver todas
              <ArrowUpRight className="w-3 h-3 ml-1" />
            </Button>
          </CardHeader>
          <CardContent className="space-y-4">
            {mockActivities.slice(0, 5).map((activity) => (
              <div key={activity.id} className="flex gap-3">
                <div className="w-2 h-2 rounded-full bg-primary mt-2 shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-foreground">{activity.message}</p>
                  <p className="text-xs text-muted-foreground">{activity.timestamp}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Bottom Grid */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Active Pets */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-base font-semibold">Pets ativos</CardTitle>
            <Button variant="ghost" size="sm" className="text-xs">
              Ver operacao
              <ArrowUpRight className="w-3 h-3 ml-1" />
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {activePets.slice(0, 4).map((pet) => (
                <div
                  key={pet.id}
                  className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors"
                >
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <Dog className="w-5 h-5 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="font-medium text-foreground">{pet.name}</p>
                      <span className="text-xs text-muted-foreground">
                        {pet.scheduledTime}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground truncate">
                      {pet.tutor} - {pet.service}
                    </p>
                  </div>
                  <span
                    className={cn(
                      "px-2 py-1 rounded-full text-xs font-medium border",
                      statusColors[pet.status]
                    )}
                  >
                    {statusLabels[pet.status]}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Employees */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-base font-semibold">Equipe</CardTitle>
            <span className="text-xs text-muted-foreground">
              {mockEmployees.filter((e) => e.status !== "offline").length} online
            </span>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {mockEmployees.map((employee) => (
                <div
                  key={employee.id}
                  className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50"
                >
                  <div className="relative">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <span className="text-sm font-medium text-primary">
                        {employee.name.split(" ").map((n) => n[0]).join("")}
                      </span>
                    </div>
                    <span
                      className={cn(
                        "absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-card",
                        employee.status === "online"
                          ? "bg-success"
                          : employee.status === "busy"
                          ? "bg-warning"
                          : "bg-muted"
                      )}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-foreground">{employee.name}</p>
                    <p className="text-xs text-muted-foreground">{employee.role}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-foreground">{employee.petsToday}</p>
                    <p className="text-xs text-muted-foreground">pets hoje</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
