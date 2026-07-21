"use client"

import { useState } from "react"
import { useTheme } from "next-themes"
import {
  Moon,
  Sun,
  Bell,
  User,
  Building,
  CreditCard,
  Shield,
  HelpCircle,
  ChevronRight,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { cn } from "@/lib/utils"

const settingsGroups = [
  {
    title: "Conta",
    items: [
      { icon: User, label: "Perfil", description: "Gerencie suas informacoes pessoais" },
      { icon: Building, label: "Empresa", description: "Configuracoes do pet shop" },
      { icon: CreditCard, label: "Assinatura", description: "Plano e faturamento" },
    ],
  },
  {
    title: "Preferencias",
    items: [
      { icon: Bell, label: "Notificacoes", description: "Configure alertas e avisos" },
      { icon: Shield, label: "Privacidade", description: "Seguranca e permissoes" },
    ],
  },
  {
    title: "Suporte",
    items: [
      { icon: HelpCircle, label: "Ajuda", description: "Central de suporte e FAQ" },
    ],
  },
]

export default function ConfiguracoesPage() {
  const { theme, setTheme } = useTheme()
  const [notifications, setNotifications] = useState({
    email: true,
    push: true,
    sms: false,
  })

  return (
    <div className="space-y-6 animate-fade-in max-w-3xl">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Configuracoes</h1>
        <p className="text-sm text-muted-foreground">
          Gerencie suas preferencias e configuracoes
        </p>
      </div>

      {/* Theme */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Aparencia</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {theme === "dark" ? (
                <Moon className="w-5 h-5 text-primary" />
              ) : (
                <Sun className="w-5 h-5 text-primary" />
              )}
              <div>
                <p className="font-medium text-foreground">Modo escuro</p>
                <p className="text-sm text-muted-foreground">
                  Alterne entre tema claro e escuro
                </p>
              </div>
            </div>
            <Switch
              checked={theme === "dark"}
              onCheckedChange={(checked) => setTheme(checked ? "dark" : "light")}
            />
          </div>
        </CardContent>
      </Card>

      {/* Profile */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Perfil</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
              <span className="text-xl font-bold text-primary">JS</span>
            </div>
            <div>
              <p className="font-medium text-foreground">Joao Silva</p>
              <p className="text-sm text-muted-foreground">Administrador</p>
              <Button variant="link" className="h-auto p-0 text-xs">
                Alterar foto
              </Button>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4 pt-4 border-t border-border">
            <div className="space-y-2">
              <Label htmlFor="name">Nome</Label>
              <Input id="name" defaultValue="Joao Silva" className="h-10" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">E-mail</Label>
              <Input id="email" defaultValue="joao@petshop.com" className="h-10" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Telefone</Label>
              <Input id="phone" defaultValue="(11) 99999-9999" className="h-10" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="role">Cargo</Label>
              <Input id="role" defaultValue="Administrador" className="h-10" disabled />
            </div>
          </div>

          <Button className="mt-2">Salvar alteracoes</Button>
        </CardContent>
      </Card>

      {/* Notifications */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Notificacoes</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-foreground">Notificacoes por e-mail</p>
              <p className="text-sm text-muted-foreground">
                Receba atualizacoes por e-mail
              </p>
            </div>
            <Switch
              checked={notifications.email}
              onCheckedChange={(checked) =>
                setNotifications((prev) => ({ ...prev, email: checked }))
              }
            />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-foreground">Notificacoes push</p>
              <p className="text-sm text-muted-foreground">
                Receba alertas em tempo real
              </p>
            </div>
            <Switch
              checked={notifications.push}
              onCheckedChange={(checked) =>
                setNotifications((prev) => ({ ...prev, push: checked }))
              }
            />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-foreground">SMS</p>
              <p className="text-sm text-muted-foreground">
                Receba mensagens de texto
              </p>
            </div>
            <Switch
              checked={notifications.sms}
              onCheckedChange={(checked) =>
                setNotifications((prev) => ({ ...prev, sms: checked }))
              }
            />
          </div>
        </CardContent>
      </Card>

      {/* Settings Groups */}
      {settingsGroups.map((group) => (
        <Card key={group.title}>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">{group.title}</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            {group.items.map((item, index) => (
              <button
                key={item.label}
                className={cn(
                  "w-full flex items-center justify-between p-4 hover:bg-secondary/50 transition-colors text-left",
                  index !== group.items.length - 1 && "border-b border-border"
                )}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center">
                    <item.icon className="w-5 h-5 text-muted-foreground" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{item.label}</p>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-muted-foreground" />
              </button>
            ))}
          </CardContent>
        </Card>
      ))}

      {/* Danger Zone */}
      <Card className="border-destructive/50">
        <CardHeader className="pb-3">
          <CardTitle className="text-base text-destructive">Zona de perigo</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground mb-4">
            Acoes irreversiveis. Tenha cuidado.
          </p>
          <div className="flex gap-3">
            <Button variant="outline" className="text-destructive border-destructive/50 hover:bg-destructive/10">
              Desativar conta
            </Button>
            <Button variant="outline" className="text-destructive border-destructive/50 hover:bg-destructive/10">
              Excluir todos os dados
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
