"use client"

import { useState } from "react"
import Link from "next/link"
import {
  Dog,
  CheckCircle2,
  Droplets,
  Scissors,
  Truck,
  DollarSign,
  Clock,
  ArrowUpRight,
  MoreHorizontal,
  MapPin,
  Bath,
  Sparkles,
  Package,
  User,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

// Mock data
const dashboardStats = [
  {
    title: "Faturamento do dia",
    value: "R$ 1.850",
    change: "+12%",
    icon: DollarSign,
    color: "text-success",
    bgColor: "bg-success/10",
  },
  {
    title: "Pets em atendimento",
    value: "6",
    icon: Dog,
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    title: "Banhos em andamento",
    value: "2",
    icon: Droplets,
    color: "text-info",
    bgColor: "bg-info/10",
  },
  {
    title: "Tosas em andamento",
    value: "1",
    icon: Scissors,
    color: "text-warning",
    bgColor: "bg-warning/10",
  },
  {
    title: "Servicos finalizados",
    value: "8",
    icon: CheckCircle2,
    color: "text-success",
    bgColor: "bg-success/10",
  },
  {
    title: "Entregas pendentes",
    value: "2",
    icon: Truck,
    color: "text-accent-foreground",
    bgColor: "bg-accent",
  },
]

const recentServices = [
  {
    id: "1",
    petName: "Thor",
    service: "Banho + Tosa",
    time: "09:00",
    status: "em_andamento",
    employee: "Maria Santos",
  },
  {
    id: "2",
    petName: "Luna",
    service: "Banho + Tosa higienica",
    time: "09:30",
    status: "em_tosa",
    employee: "Joao Pedro",
  },
  {
    id: "3",
    petName: "Rex",
    service: "Banho + Hidratacao",
    time: "08:00",
    status: "finalizado",
    employee: "Ana Costa",
  },
  {
    id: "4",
    petName: "Mel",
    service: "Banho + Tosa bebe",
    time: "08:30",
    status: "entrega",
    employee: "Maria Santos",
  },
  {
    id: "5",
    petName: "Princesa",
    service: "Spa completo",
    time: "09:00",
    status: "em_banho",
    employee: "Ana Costa",
  },
]

const timelineActivities = [
  {
    id: "1",
    type: "collected",
    message: "Bella foi coletada",
    time: "10:35",
    icon: MapPin,
    color: "bg-info",
  },
  {
    id: "2",
    type: "bath_start",
    message: "Thor iniciou o banho",
    time: "10:20",
    icon: Bath,
    color: "bg-primary",
  },
  {
    id: "3",
    type: "bath_end",
    message: "Luna finalizou o banho",
    time: "10:15",
    icon: Sparkles,
    color: "bg-success",
  },
  {
    id: "4",
    type: "grooming_start",
    message: "Luna iniciou a tosa",
    time: "10:15",
    icon: Scissors,
    color: "bg-warning",
  },
  {
    id: "5",
    type: "delivery",
    message: "Mel saiu para entrega",
    time: "09:45",
    icon: Truck,
    color: "bg-accent",
  },
  {
    id: "6",
    type: "finished",
    message: "Rex finalizado - pronto para retirada",
    time: "09:30",
    icon: CheckCircle2,
    color: "bg-success",
  },
]

const statusConfig: Record<string, { label: string; color: string }> = {
  em_andamento: { label: "Em andamento", color: "bg-primary/10 text-primary" },
  em_banho: { label: "Em banho", color: "bg-info/10 text-info" },
  em_tosa: { label: "Em tosa", color: "bg-warning/10 text-warning" },
  finalizado: { label: "Finalizado", color: "bg-success/10 text-success" },
  entrega: { label: "Em entrega", color: "bg-accent text-accent-foreground" },
}

export default function DashboardPage() {
  const [selectedPeriod] = useState("hoje")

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
          <Button size="sm" asChild>
            <Link href="/dashboard/operacao">
              <Dog className="w-4 h-4 mr-2" />
              Ver operacao
            </Link>
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {dashboardStats.map((stat, index) => (
          <Card 
            key={index} 
            className="group hover:shadow-md transition-all duration-200 animate-slide-up cursor-pointer" 
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <CardContent className="p-4">
              <div className={cn(
                "w-10 h-10 rounded-lg flex items-center justify-center mb-3 transition-transform group-hover:scale-110",
                stat.bgColor
              )}>
                <stat.icon className={cn("w-5 h-5", stat.color)} />
              </div>
              <div className="flex items-baseline gap-2">
                <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                {stat.change && (
                  <span className="text-xs text-success font-medium">{stat.change}</span>
                )}
              </div>
              <p className="text-xs text-muted-foreground mt-1">{stat.title}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main Grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Recent Services */}
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-base font-semibold">Ultimos servicos realizados</CardTitle>
            <Button variant="ghost" size="sm" className="text-xs" asChild>
              <Link href="/dashboard/operacao">
                Ver todos
                <ArrowUpRight className="w-3 h-3 ml-1" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentServices.map((service) => (
                <div
                  key={service.id}
                  className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors"
                >
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <Dog className="w-5 h-5 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="font-medium text-foreground">{service.petName}</p>
                      <span className="text-xs text-muted-foreground">{service.time}</span>
                    </div>
                    <p className="text-xs text-muted-foreground truncate">
                      {service.service}
                    </p>
                  </div>
                  <div className="hidden sm:flex flex-col items-end gap-1">
                    <Badge className={statusConfig[service.status]?.color || "bg-secondary"}>
                      {statusConfig[service.status]?.label || service.status}
                    </Badge>
                    <span className="text-xs text-muted-foreground flex items-center gap-1">
                      <User className="w-3 h-3" />
                      {service.employee.split(" ")[0]}
                    </span>
                  </div>
                  <Badge className={cn("sm:hidden", statusConfig[service.status]?.color || "bg-secondary")}>
                    {statusConfig[service.status]?.label || service.status}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Timeline */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-base font-semibold">Timeline de atividades</CardTitle>
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <MoreHorizontal className="w-4 h-4" />
            </Button>
          </CardHeader>
          <CardContent>
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-[15px] top-2 bottom-2 w-0.5 bg-border" />
              
              <div className="space-y-4">
                {timelineActivities.map((activity, index) => (
                  <div 
                    key={activity.id} 
                    className="flex gap-3 relative animate-slide-up"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className={cn(
                      "w-8 h-8 rounded-full flex items-center justify-center shrink-0 z-10",
                      activity.color
                    )}>
                      <activity.icon className="w-4 h-4 text-white" />
                    </div>
                    <div className="flex-1 min-w-0 pt-1">
                      <p className="text-sm text-foreground">{activity.message}</p>
                      <p className="text-xs text-muted-foreground">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-semibold">Acoes rapidas</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" size="sm" asChild>
              <Link href="/dashboard/clientes">
                <User className="w-4 h-4 mr-2" />
                Novo cliente
              </Link>
            </Button>
            <Button variant="outline" size="sm" asChild>
              <Link href="/dashboard/pets">
                <Dog className="w-4 h-4 mr-2" />
                Novo pet
              </Link>
            </Button>
            <Button variant="outline" size="sm" asChild>
              <Link href="/dashboard/agenda">
                <Clock className="w-4 h-4 mr-2" />
                Novo agendamento
              </Link>
            </Button>
            <Button variant="outline" size="sm" asChild>
              <Link href="/dashboard/operacao">
                <Package className="w-4 h-4 mr-2" />
                Operacao
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
