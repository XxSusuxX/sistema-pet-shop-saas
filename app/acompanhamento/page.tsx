"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import {
  Dog,
  CheckCircle2,
  Clock,
  MessageCircle,
  Phone,
  ArrowLeft,
  Loader2,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"

// Mock data for client tracking
const mockClientPet = {
  id: "1",
  name: "Thor",
  breed: "Golden Retriever",
  tutor: "Carlos Silva",
  service: "Banho + Tosa",
  scheduledTime: "09:00",
  estimatedFinish: "11:30",
  currentStatus: "grooming" as const,
  notes: "Seu pet esta recebendo todo o carinho da nossa equipe!",
  timeline: [
    { status: "collected", label: "Coletado", time: "09:15", completed: true },
    { status: "bathing", label: "Banho finalizado", time: "09:45", completed: true },
    { status: "grooming", label: "Em tosa", time: "10:15", completed: false, current: true },
    { status: "finished", label: "Finalizado", time: null, completed: false },
    { status: "delivery", label: "Saiu para entrega", time: null, completed: false },
  ],
}

export default function AcompanhamentoPage() {
  const [isLoading, setIsLoading] = useState(true)
  const [pet] = useState(mockClientPet)

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1000)
    return () => clearTimeout(timer)
  }, [])

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="w-8 h-8 text-primary animate-spin" />
          <p className="text-sm text-muted-foreground">Carregando informacoes...</p>
        </div>
      </div>
    )
  }

  const completedSteps = pet.timeline.filter((t) => t.completed).length
  const totalSteps = pet.timeline.length
  const progress = (completedSteps / totalSteps) * 100

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="max-w-lg mx-auto px-4 h-14 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm">Voltar</span>
          </Link>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <Dog className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-semibold text-foreground">PetFlow</span>
          </div>
        </div>
      </header>

      <main className="max-w-lg mx-auto px-4 py-6 space-y-6 animate-fade-in">
        {/* Pet Info Card */}
        <Card className="overflow-hidden">
          <div className="bg-primary/10 p-6 text-center">
            <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
              <Dog className="w-10 h-10 text-primary" />
            </div>
            <h1 className="text-2xl font-bold text-foreground">{pet.name}</h1>
            <p className="text-sm text-muted-foreground">{pet.breed}</p>
          </div>
          <CardContent className="p-4 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="p-3 bg-secondary/50 rounded-lg">
                <p className="text-xs text-muted-foreground">Servico</p>
                <p className="font-medium text-foreground">{pet.service}</p>
              </div>
              <div className="p-3 bg-secondary/50 rounded-lg">
                <p className="text-xs text-muted-foreground">Previsao</p>
                <p className="font-medium text-foreground">{pet.estimatedFinish}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Progress */}
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-semibold text-foreground">Progresso</h2>
              <span className="text-sm text-muted-foreground">
                {completedSteps}/{totalSteps} etapas
              </span>
            </div>
            <div className="h-2 bg-secondary rounded-full overflow-hidden">
              <div
                className="h-full bg-primary transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>
          </CardContent>
        </Card>

        {/* Timeline */}
        <Card>
          <CardContent className="p-4">
            <h2 className="font-semibold text-foreground mb-4">Acompanhamento</h2>
            <div className="space-y-0">
              {pet.timeline.map((step, index) => (
                <div key={step.status} className="flex gap-4">
                  {/* Timeline indicator */}
                  <div className="flex flex-col items-center">
                    <div
                      className={cn(
                        "w-8 h-8 rounded-full flex items-center justify-center transition-all",
                        step.completed
                          ? "bg-success text-success-foreground"
                          : step.current
                          ? "bg-primary text-primary-foreground animate-pulse"
                          : "bg-secondary text-muted-foreground"
                      )}
                    >
                      {step.completed ? (
                        <CheckCircle2 className="w-4 h-4" />
                      ) : step.current ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <Clock className="w-4 h-4" />
                      )}
                    </div>
                    {index < pet.timeline.length - 1 && (
                      <div
                        className={cn(
                          "w-0.5 h-12 my-1",
                          step.completed ? "bg-success" : "bg-border"
                        )}
                      />
                    )}
                  </div>

                  {/* Content */}
                  <div className="flex-1 pb-6">
                    <div className="flex items-center justify-between">
                      <p
                        className={cn(
                          "font-medium",
                          step.completed || step.current
                            ? "text-foreground"
                            : "text-muted-foreground"
                        )}
                      >
                        {step.label}
                      </p>
                      {step.time && (
                        <span className="text-xs text-muted-foreground">{step.time}</span>
                      )}
                    </div>
                    {step.current && (
                      <p className="text-sm text-primary mt-1">Em andamento...</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Notes */}
        {pet.notes && (
          <Card className="bg-primary/5 border-primary/20">
            <CardContent className="p-4">
              <p className="text-sm text-foreground">{pet.notes}</p>
            </CardContent>
          </Card>
        )}

        {/* Contact buttons */}
        <div className="grid grid-cols-2 gap-3">
          <Button variant="outline" className="h-12" asChild>
            <a href="tel:+5511999999999">
              <Phone className="w-4 h-4 mr-2" />
              Ligar
            </a>
          </Button>
          <Button className="h-12" asChild>
            <a
              href="https://wa.me/5511999999999?text=Ola! Gostaria de saber sobre o meu pet."
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle className="w-4 h-4 mr-2" />
              WhatsApp
            </a>
          </Button>
        </div>

        {/* Footer */}
        <p className="text-xs text-center text-muted-foreground pt-4">
          Atualizado automaticamente a cada 30 segundos
        </p>
      </main>
    </div>
  )
}
