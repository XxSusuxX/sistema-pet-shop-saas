"use client"

import { supabase } from "@/lib/supabase"
import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Eye, EyeOff, Mail, Lock, Dog, UserCog, User } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { cn } from "@/lib/utils"

export default function LoginPage() {
  const router = useRouter()
  const [showPassword, setShowPassword] = useState(false)
  // Iniciando por padrão como "client" conforme solicitado
  const [loginType, setLoginType] = useState<"staff" | "client">("client")
  const [isLoading, setIsLoading] = useState(false)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [rememberMe, setRememberMe] = useState(false)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setErrorMessage(null)

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    if (error) {
      setIsLoading(false)
      if (error.message === "Invalid login credentials") {
        setErrorMessage("E-mail ou senha incorretos.")
      } else {
        setErrorMessage(error.message)
      }
      return
    }

    if (data.user) {
      if (loginType === "staff") {
        router.push("/dashboard/staff")
      } else {
        router.push("/dashboard")
      }
    }
  }

  const handleGoogleLogin = async () => {
    setErrorMessage(null)
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/auth/callback`,
      },
    })

    if (error) {
      setErrorMessage("Erro ao conectar com o Google.")
      console.error(error)
    }
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-background relative overflow-hidden">
      {/* Background Decorativo */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-primary/5 rounded-full blur-3xl" />
      </div>

      {/* Logo Header */}
      <div className="flex items-center gap-3 mb-8 animate-fade-in">
        <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center">
          <Dog className="w-7 h-7 text-primary-foreground" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-foreground">PetFlow</h1>
          <p className="text-xs text-muted-foreground">Gestão de Pet Shop</p>
        </div>
      </div>

      {/* Card de Login */}
      <div className="w-full max-w-md glass-card rounded-2xl p-8 animate-slide-up bg-card/50 border border-border/50 backdrop-blur-md shadow-xl">
        
        {/* Título decorativo fixo ou centralizado servindo como indicador */}
        <div className="flex justify-center mb-8">
          <div className="py-2 px-6 rounded-full text-sm font-medium bg-secondary text-foreground shadow-sm border border-border/40 selection:bg-transparent">
            {loginType === "client" ? "Área do Cliente" : "Acesso Interno"}
          </div>
        </div>

        {/* Cabeçalho do formulário que muda dinamicamente */}
        <div className="text-center mb-6">
          <h2 className="text-xl font-semibold text-foreground">
            {loginType === "client" ? "Entrar como Cliente" : "Entrar como Funcionário"}
          </h2>
          <p className="text-sm text-muted-foreground mt-1">
            {loginType === "client" 
              ? "Acompanhe o status do seu pet" 
              : "Gerencie a operação do pet shop"}
          </p>
        </div>

        {/* Alerta de Erro Visual */}
        {errorMessage && (
          <div className="mb-4 p-3 rounded-lg bg-destructive/10 border border-destructive/20 text-destructive text-sm text-center">
            {errorMessage}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-5">
          {/* Input Email */}
          <div className="space-y-2">
            <Label htmlFor="email" className="text-sm font-medium">
              E-mail
            </Label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                id="email"
                type="email"
                placeholder="seu@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="pl-10 h-11 bg-secondary/50 border-border focus:bg-background transition-colors"
                required
                disabled={isLoading}
              />
            </div>
          </div>

          {/* Input Senha */}
          <div className="space-y-2">
            <Label htmlFor="password" className="text-sm font-medium">
              Senha
            </Label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="********"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="pl-10 pr-10 h-11 bg-secondary/50 border-border focus:bg-background transition-colors"
                required
                disabled={isLoading}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                disabled={isLoading}
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Opções Extras (Lembrar/Esqueceu/Alternar Tipo) */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Checkbox 
                  id="remember" 
                  checked={rememberMe}
                  onCheckedChange={(checked) => setRememberMe(checked === true)}
                  className="border-2 border-muted-foreground/40 data-[state=checked]:border-primary data-[state=checked]:bg-primary"
                  disabled={isLoading}
                />
                <Label htmlFor="remember" className="text-sm text-muted-foreground cursor-pointer select-none">
                  Lembrar-me
                </Label>
              </div>
              <Link 
                href="/recuperar-senha" 
                className="text-sm text-primary hover:text-primary/80 transition-colors"
              >
                Esqueceu a senha?
              </Link>
            </div>

            {/* Botão Inferior de Alternância de Tipo de Conta */}
            <button
              type="button"
              onClick={() => {
                setLoginType(loginType === "client" ? "staff" : "client")
                setErrorMessage(null)
              }}
              className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors pt-1"
              disabled={isLoading}
            >
              {loginType === "client" ? (
                <>
                  <UserCog className="w-4 h-4" />
                  <span>Logar como funcionário</span>
                </>
              ) : (
                <>
                  <User className="w-4 h-4" />
                  <span>Logar como cliente</span>
                </>
              )}
            </button>
          </div>

          {/* Botão Submit */}
          <Button 
            type="submit" 
            className="w-full h-11 font-medium transition-all duration-200 hover:scale-[1.01] active:scale-[0.99]"
            disabled={isLoading}
          >
            {isLoading ? (
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                Entrando...
              </div>
            ) : (
              "Entrar"
            )}
          </Button>
        </form>

        {/* Divisor */}
        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-border" />
          </div>
          <div className="relative flex justify-center text-xs">
            <span className="px-3 bg-card text-muted-foreground">ou continue com</span>
          </div>
        </div>

        {/* Login Social */}
        <Button
          type="button"
          variant="outline"
          className="w-full h-11 font-medium transition-all duration-200 hover:scale-[1.01] active:scale-[0.99]"
          onClick={handleGoogleLogin}
          disabled={isLoading}
        >
          <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
            <path
              fill="currentColor"
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
            />
            <path
              fill="currentColor"
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            />
            <path
              fill="currentColor"
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
            />
            <path
              fill="currentColor"
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
            />
          </svg>
          Google
        </Button>

        {/* Link de Cadastro - Só renderiza se for a visualização do Cliente */}
        {loginType === "client" && (
          <p className="text-center text-sm text-muted-foreground mt-6">
            Não tem conta?{" "}
            <Link href="/cadastro" className="text-primary hover:text-primary/80 font-medium transition-colors">
              Cadastre-se
            </Link>
          </p>
        )}
      </div>

      <p className="text-xs text-muted-foreground mt-8 animate-fade-in">
        &copy; {new Date().getFullYear()} PetFlow. Todos os direitos reservados.
      </p>
    </div>
  )
}