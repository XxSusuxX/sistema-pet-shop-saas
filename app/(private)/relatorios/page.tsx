"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  Users,
  Dog,
  Calendar,
  Download,
  Filter,
} from "lucide-react"
import { cn } from "@/lib/utils"

const stats = [
  {
    title: "Receita do mes",
    value: "R$ 12.450",
    change: "+12%",
    trend: "up",
    icon: DollarSign,
  },
  {
    title: "Atendimentos",
    value: "156",
    change: "+8%",
    trend: "up",
    icon: Dog,
  },
  {
    title: "Novos clientes",
    value: "23",
    change: "-3%",
    trend: "down",
    icon: Users,
  },
  {
    title: "Agendamentos",
    value: "42",
    change: "+15%",
    trend: "up",
    icon: Calendar,
  },
]

const topServices = [
  { name: "Banho + Tosa", count: 68, revenue: 8160, percentage: 45 },
  { name: "Banho", count: 45, revenue: 2700, percentage: 30 },
  { name: "Tosa", count: 28, revenue: 2240, percentage: 18 },
  { name: "Spa Completo", count: 15, revenue: 2700, percentage: 7 },
]

const weeklyData = [
  { day: "Seg", value: 12 },
  { day: "Ter", value: 18 },
  { day: "Qua", value: 15 },
  { day: "Qui", value: 22 },
  { day: "Sex", value: 28 },
  { day: "Sab", value: 35 },
  { day: "Dom", value: 8 },
]

export default function RelatoriosPage() {
  const maxValue = Math.max(...weeklyData.map((d) => d.value))

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Relatorios</h1>
          <p className="text-sm text-muted-foreground">
            Visao geral do desempenho
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Filter className="w-4 h-4 mr-2" />
            Filtrar
          </Button>
          <Button size="sm">
            <Download className="w-4 h-4 mr-2" />
            Exportar
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <Card key={index}>
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <div className={cn(
                  "w-10 h-10 rounded-lg flex items-center justify-center",
                  "bg-primary/10"
                )}>
                  <stat.icon className="w-5 h-5 text-primary" />
                </div>
                <div className={cn(
                  "flex items-center gap-1 text-xs font-medium",
                  stat.trend === "up" ? "text-success" : "text-destructive"
                )}>
                  {stat.trend === "up" ? (
                    <TrendingUp className="w-3 h-3" />
                  ) : (
                    <TrendingDown className="w-3 h-3" />
                  )}
                  {stat.change}
                </div>
              </div>
              <p className="text-2xl font-bold text-foreground">{stat.value}</p>
              <p className="text-xs text-muted-foreground">{stat.title}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Weekly Chart */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Atendimentos da semana</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-48 flex items-end justify-between gap-2">
              {weeklyData.map((day, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-2">
                  <div className="w-full flex flex-col justify-end h-36">
                    <div
                      className="w-full bg-primary rounded-t-md transition-all hover:bg-primary/80"
                      style={{ height: `${(day.value / maxValue) * 100}%` }}
                    />
                  </div>
                  <span className="text-xs text-muted-foreground">{day.day}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Top Services */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Servicos mais realizados</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {topServices.map((service, index) => (
              <div key={index} className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-foreground">{service.name}</span>
                  <span className="text-muted-foreground">{service.count} atendimentos</span>
                </div>
                <div className="h-2 bg-secondary rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary rounded-full transition-all"
                    style={{ width: `${service.percentage}%` }}
                  />
                </div>
                <p className="text-xs text-muted-foreground">
                  Receita: R$ {service.revenue.toLocaleString("pt-BR")}
                </p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Additional Reports */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <Card className="hover:shadow-md transition-shadow cursor-pointer">
          <CardContent className="p-6 text-center">
            <Dog className="w-8 h-8 mx-auto mb-3 text-primary" />
            <h3 className="font-semibold text-foreground">Relatorio de Pets</h3>
            <p className="text-sm text-muted-foreground mt-1">
              Estatisticas detalhadas dos pets atendidos
            </p>
          </CardContent>
        </Card>
        <Card className="hover:shadow-md transition-shadow cursor-pointer">
          <CardContent className="p-6 text-center">
            <Users className="w-8 h-8 mx-auto mb-3 text-primary" />
            <h3 className="font-semibold text-foreground">Relatorio de Clientes</h3>
            <p className="text-sm text-muted-foreground mt-1">
              Analise de retencao e novos clientes
            </p>
          </CardContent>
        </Card>
        <Card className="hover:shadow-md transition-shadow cursor-pointer">
          <CardContent className="p-6 text-center">
            <DollarSign className="w-8 h-8 mx-auto mb-3 text-primary" />
            <h3 className="font-semibold text-foreground">Relatorio Financeiro</h3>
            <p className="text-sm text-muted-foreground mt-1">
              Receitas, despesas e lucros
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
