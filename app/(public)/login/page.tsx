﻿"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import {
  Eye,
  EyeOff,
  Mail,
  Lock,
  Dog,
  UserCog,
  Phone,
  MapPin,
  Globe,
  Loader2,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { supabase } from "@/lib/supabaseClient"
import { cn } from "@/lib/utils"

const PETS_PATH = "/dashboard/pets"
const STAFF_PATH = "/dashboard"

function getRedirectPath(loginType: "staff" | "client", asEmployee: boolean) {
  return loginType === "staff" || asEmployee ? STAFF_PATH : PETS_PATH
}

export default function LoginPage() {
  const router = useRouter()
  const [showPassword, setShowPassword] = useState(false)
  const [loginType, setLoginType] = useState<"staff" | "client">("client")
  const [loginAsEmployee, setLoginAsEmployee] = useState(false)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [rememberMe, setRememberMe] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [errorMessage, setErrorMessage] = useState("")
  const [statusMessage, setStatusMessage] = useState("")
  const [needsProfileCompletion, setNeedsProfileCompletion] = useState(false)
  const [pendingUserId, setPendingUserId] = useState<string | null>(null)
  const [profileName, setProfileName] = useState("")
  const [profilePhone, setProfilePhone] = useState("")
  const [profileAddress, setProfileAddress] = useState("")

  useEffect(() => {
    let mounted = true

    const restoreSession = async () => {
      const { data } = await supabase.auth.getSession()
      if (!mounted || !data.session) return
      await handleSession(data.session)
    }

    restoreSession()

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (_event, session) => {
      if (session) {
        await handleSession(session)
      }
    })

    return () => {
      mounted = false
      subscription?.unsubscribe()
    }
  }, [])

  const handleSession = async (session: any) => {
    setErrorMessage("")
    setStatusMessage("")

    const redirectTo = window.localStorage.getItem("authRedirect") || PETS_PATH
    const user = session.user

    const { data: profile, error } = await supabase
      .from("profiles")
      .select("full_name, phone, address, role, pet_shop_id") // Fetch role and pet_shop_id
      .eq("id", user.id)
      .maybeSingle()

    if (error) {
      setErrorMessage("Não foi possível carregar o perfil.")
      return
    }

    // If profile is incomplete or doesn't exist, prompt for completion
    if (!profile || !profile.phone || !profile.address) {
      setProfileName(profile?.full_name || user.user_metadata?.full_name || user.email?.split("@")[0] || "")
      setProfilePhone(profile?.phone || "")
      setProfileAddress(profile?.address || "")
      setPendingUserId(user.id)
      setNeedsProfileCompletion(true)
      return
    }

    window.localStorage.removeItem("authRedirect")
    // Determine redirect based on actual role from profile
    const actualRedirectPath = (profile.role === 'client') ? PETS_PATH : STAFF_PATH;
    router.push(actualRedirectPath)
  }

  const handleLogin = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setIsLoading(true)
    setErrorMessage("")
    setStatusMessage("Entrando...")

    const { data, error } = await supabase.auth.signInWithPassword({ email, password })

    if (error) {
      setIsLoading(false)
      setStatusMessage("")
      setErrorMessage(error.message)
      return
    }

    if (!data.session) {
      setIsLoading(false)
      setStatusMessage("Verifique seu e-mail para concluir o login.")
      return
    }

    await handleSession(data.session)
    setIsLoading(false)
  }

  const handleGoogleLogin = async () => {
    setErrorMessage("")
    setStatusMessage("Redirecionando para o Google...")
    setIsLoading(true)
    
    const desired = getRedirectPath(loginType, loginAsEmployee)
    window.localStorage.setItem("authRedirect", desired)

    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/login`, // Supabase will redirect back here
      },
    })

    setIsLoading(false)

    if (error) {
      setErrorMessage(error.message)
      return
    }

    if (data?.url) {
      window.location.href = data.url // Redirect to Google for authentication
    }
  }

  const handleCompleteProfile = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setIsLoading(true)
    setErrorMessage("")
    setStatusMessage("Salvando perfil...")
    if (!pendingUserId) {
      setErrorMessage("Não foi possível identificar o usuário.")
      setIsLoading(false)
      setStatusMessage("")
      return
    }
    if (!profilePhone.trim() || !profileAddress.trim()) {
      setErrorMessage("Telefone e endereço são obrigatórios.")
      setIsLoading(false)
      setStatusMessage("")
      return
    }

    const { error } = await supabase.from("profiles").upsert({
      id: pendingUserId,
      full_name: profileName,
      phone: profilePhone,
      address: profileAddress,
      role: "client", // Default role for self-completion
    })

    setIsLoading(false)

    if (error) {
      setErrorMessage("Não foi possível concluir o cadastro.")
      return
    }

    const redirectTo = window.localStorage.getItem("authRedirect") || PETS_PATH
    window.localStorage.removeItem("authRedirect")
    router.push(redirectTo)
  }
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-background relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="flex items-center gap-3 mb-8 animate-fade-in">
        <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center">
          <Dog className="w-7 h-7 text-primary-foreground" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-foreground">PetFlow</h1>
          <p className="text-xs text-muted-foreground">Gestão moderna de pet shop</p>
        </div>
      </div>

      <div className="w-full max-w-md glass-card rounded-2xl p-8 animate-slide-up">
        {!needsProfileCompletion ? (
          <>
            <div className="flex gap-2 p-1 bg-secondary rounded-lg mb-8">
              <button
                type="button"
                onClick={() => setLoginType("staff")}
                className={cn(
                  "flex-1 py-2.5 px-4 rounded-md text-sm font-medium transition-all duration-200",
                  loginType === "staff"
                    ? "bg-background text-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                Funcionário
              </button>
              <button
                type="button"
                onClick={() => setLoginType("client")}
                className={cn(
                  "flex-1 py-2.5 px-4 rounded-md text-sm font-medium transition-all duration-200",
                  loginType === "client"
                    ? "bg-background text-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                Cliente
              </button>
            </div>

            <div className="text-center mb-6">
              <h2 className="text-xl font-semibold text-foreground">
                {loginType === "staff" ? "Acesso interno" : "Área do cliente"}
              </h2>
              <p className="text-sm text-muted-foreground mt-1">
                {loginType === "staff"
                  ? "Acesse o painel administrativo do pet shop"
                  : "Entre para gerenciar seus pets e pedidos"}
              </p>
            </div>

            <form onSubmit={handleLogin} className="space-y-5">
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
                  />
                </div>
              </div>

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
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Checkbox
                      id="remember"
                      checked={rememberMe}
                      onCheckedChange={(checked) => setRememberMe(checked === true)}
                      className="border-2 border-muted-foreground/40 data-[state=checked]:border-primary data-[state=checked]:bg-primary"
                    />
                    <Label htmlFor="remember" className="text-sm text-muted-foreground cursor-pointer">
                      Lembrar-me
                    </Label>
                  </div>
                  <Link href="/recuperar-senha" className="text-sm text-primary hover:text-primary/80 transition-colors">
                    Esqueceu a senha?
                  </Link>
                </div>

                {loginType === "client" && (
                  <button
                    type="button"
                    onClick={() => setLoginAsEmployee(!loginAsEmployee)}
                    className={cn(
                      "flex items-center gap-2 text-sm transition-colors",
                      loginAsEmployee
                        ? "text-primary"
                        : "text-muted-foreground hover:text-primary"
                    )}
                  >
                    <UserCog className="w-4 h-4" />
                    <span>Logar como funcionário</span>
                  </button>
                )}
              </div>

              {errorMessage ? <p className="text-sm text-destructive">{errorMessage}</p> : null}
              {statusMessage ? <p className="text-sm text-primary">{statusMessage}</p> : null}

              <Button
                type="submit"
                className="w-full h-11 font-medium transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
                disabled={isLoading}
              >
                {isLoading ? (
                  <div className="flex items-center gap-2">
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Entrando...
                  </div>
                ) : (
                  "Entrar"
                )}
              </Button>
            </form>

            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-border" />
              </div>
              <div className="relative flex justify-center text-xs">
                <span className="px-3 bg-card text-muted-foreground">ou continue com</span>
              </div>
            </div>

            <Button
              type="button"
              variant="outline"
              className="w-full h-11 font-medium transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
              onClick={handleGoogleLogin}
              disabled={isLoading}
            >
              <Globe className="w-4 h-4 mr-2" />
              Google
            </Button>

            <p className="text-center text-sm text-muted-foreground mt-6">
              Não tem conta? {" "}
              <Link href="/cadastro" className="text-primary hover:text-primary/80 font-medium transition-colors">
                Cadastre-se
              </Link>
            </p>
          </>
        ) : (
          <form onSubmit={handleCompleteProfile} className="space-y-5">
            <div className="text-center mb-6">
              <h2 className="text-xl font-semibold text-foreground">Completar cadastro</h2>
              <p className="text-sm text-muted-foreground mt-1">
                Informe telefone e endereço para continuar.
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="name" className="text-sm font-medium">
                Nome completo
              </Label>
              <Input
                id="name"
                type="text"
                value={profileName}
                onChange={(e) => setProfileName(e.target.value)}
                placeholder="Seu nome completo"
                className="h-11 bg-secondary/50 border-border focus:bg-background transition-colors"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone" className="text-sm font-medium">
                Telefone
              </Label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  id="phone"
                  type="tel"
                  value={profilePhone}
                  onChange={(e) => setProfilePhone(e.target.value)}
                  placeholder="(XX) XXXXX-XXXX"
                  className="pl-10 h-11 bg-secondary/50 border-border focus:bg-background transition-colors"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="address" className="text-sm font-medium">
                Endereço
              </Label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  id="address"
                  type="text"
                  value={profileAddress}
                  onChange={(e) => setProfileAddress(e.target.value)}
                  placeholder="Rua, número, bairro e cidade"
                  className="pl-10 h-11 bg-secondary/50 border-border focus:bg-background transition-colors"
                  required
                />
              </div>
            </div>

            {errorMessage ? <p className="text-sm text-destructive">{errorMessage}</p> : null}
            {statusMessage ? <p className="text-sm text-primary">{statusMessage}</p> : null}

            <Button
              type="submit"
              className="w-full h-11 font-medium transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
              disabled={isLoading}
            >
              {isLoading ? (
                <div className="flex items-center gap-2">
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Salvando...
                </div>
              ) : (
                "Finalizar cadastro"
              )}
            </Button>
          </form>
        )}
      </div>

      <p className="text-xs text-muted-foreground mt-8 animate-fade-in">
        2026 PetFlow. Todos os direitos reservados.
      </p>
    </div>
  )
}
