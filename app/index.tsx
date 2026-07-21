import { createFileRoute, Link } from "@tanstack/react-router";
import { Activity, Bell, Clock, Smartphone, Sparkles, Users } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  component: Landing,
});

function Landing() {
  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-30 border-b border-border/60 bg-background/70 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <Link to="/" className="flex items-center gap-2 font-semibold">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-primary text-primary-foreground">
              🐾
            </span>
            <span className="text-lg">PetTrack</span>
          </Link>
          <div className="flex items-center gap-2">
            <Link to="/login">
              <Button variant="ghost" size="sm">
                Entrar
              </Button>
            </Link>
            <Link to="/cadastro">
              <Button size="sm" className="bg-gradient-primary">
                Começar grátis
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <main>
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_50%_0%,oklch(0.5_0.25_285/0.25),transparent_70%)]" />
          <div className="mx-auto max-w-4xl px-4 py-24 text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/50 px-3 py-1 text-xs text-muted-foreground">
              <Sparkles className="h-3 w-3 text-primary" />
              Atualização em tempo real
            </div>
            <h1 className="mt-6 text-5xl font-semibold tracking-tight md:text-6xl">
              Gestão do seu pet shop, <span className="text-gradient">em tempo real</span>
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-lg text-muted-foreground">
              Funcionários atualizam cada etapa pelo celular. Administração e cliente acompanham
              automaticamente — coleta, banho, tosa, entrega.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link to="/cadastro">
                <Button size="lg" className="bg-gradient-primary shadow-glow">
                  Criar conta grátis
                </Button>
              </Link>
              <Link to="/login">
                <Button size="lg" variant="outline">
                  Entrar no painel
                </Button>
              </Link>
            </div>
          </div>
        </section>

        <section className="mx-auto grid max-w-6xl gap-4 px-4 pb-24 md:grid-cols-3">
          {[
            { icon: Activity, title: "Tempo real", desc: "Status sincroniza em todos os dispositivos no instante." },
            { icon: Smartphone, title: "Mobile-first", desc: "Botões grandes, poucos cliques, perfeito no celular." },
            { icon: Clock, title: "Timeline completa", desc: "Histórico de cada etapa com horário." },
            { icon: Users, title: "Multi-usuário", desc: "Admin, funcionário e cliente — cada um com seu acesso." },
            { icon: Bell, title: "WhatsApp pronto", desc: "Mensagem automática gerada para enviar ao cliente." },
            { icon: Sparkles, title: "Design SaaS premium", desc: "Interface estilo Stripe/Linear, modo escuro." },
          ].map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="rounded-2xl border border-border bg-gradient-surface p-5 transition-all hover:border-primary/40"
            >
              <Icon className="h-5 w-5 text-primary" />
              <h3 className="mt-3 font-semibold">{title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{desc}</p>
            </div>
          ))}
        </section>
      </main>

      <footer className="border-t border-border/60 py-8 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} PetTrack — feito para pet shops modernos
      </footer>
    </div>
  );
}
