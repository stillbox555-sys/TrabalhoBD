"use client";

import React, { useState, useEffect, useCallback } from "react";
import { useAppStore } from "@/lib/store";
import { quizQuestions } from "@/lib/quiz-data";
import { curiosities } from "@/lib/curiosities-data";
import pintecData from "@/data/pintec2017.json";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  AreaChart,
  Area,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ScatterChart,
  Scatter,
  ZAxis,
  Treemap,
} from "recharts";

import {
  BarChart3,
  Brain,
  Trophy,
  LogOut,
  LogIn,
  UserPlus,
  Lightbulb,
  ChevronRight,
  ChevronLeft,
  Check,
  X,
  Clock,
  Award,
  Users,
  TrendingUp,
  Leaf,
  Factory,
  Zap,
  ArrowRight,
  Star,
  Target,
  RefreshCw,
  Menu,
  Home,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

// ===== CHART COLORS =====
const CHART_COLORS = [
  "#10b981", "#f59e0b", "#ef4444", "#8b5cf6", "#06b6d4",
  "#ec4899", "#14b8a6", "#f97316", "#6366f1", "#84cc16",
  "#e11d48", "#0ea5e9", "#d946ef", "#22c55e", "#eab308",
];

const CHART_COLORS_LIGHT = [
  "#d1fae5", "#fef3c7", "#fee2e2", "#ede9fe", "#cffafe",
  "#fce7f3", "#ccfbf1", "#ffedd5", "#e0e7ff", "#ecfccb",
];

// ===== AUTH COMPONENTS =====
function AuthScreen() {
  const [mode, setMode] = useState<"login" | "register" | "forgot">("login");
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const login = useAppStore((s) => s.login);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      if (mode === "forgot") {
        if (newPassword !== confirmPassword) {
          setError("As senhas não coincidem");
          setLoading(false);
          return;
        }

        const res = await fetch("/api/auth/reset-password", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, newPassword }),
        });

        const data = await res.json();

        if (!res.ok) {
          setError(data.error || "Erro ao redefinir senha");
          return;
        }

        setSuccess("Senha redefinida com sucesso! Faça login com sua nova senha.");
        setNewPassword("");
        setConfirmPassword("");
        setTimeout(() => {
          setMode("login");
          setSuccess("");
        }, 3000);
        return;
      }

      const endpoint = mode === "login" ? "/api/auth/login" : "/api/auth/register";
      const body = mode === "login" ? { email, password } : { email, name, password };

      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Erro ao autenticar");
        return;
      }

      login(data.user);
    } catch {
      setError("Erro de conexão");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-emerald-50 via-white to-amber-50 p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-emerald-500 mb-4">
            <BarChart3 className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900">PINTEC 2017</h1>
          <p className="text-gray-500 mt-2">
            Dashboard de Inovação Tecnológica
          </p>
        </div>

        <Card className="border-0 shadow-xl shadow-gray-200/50">
          <CardHeader className="pb-4">
            {mode !== "forgot" ? (
              <div className="flex rounded-xl bg-gray-100 p-1">
                <button
                  className={`flex-1 py-2.5 text-sm font-medium rounded-lg transition-all ${
                    mode === "login"
                      ? "bg-white shadow-sm text-gray-900"
                      : "text-gray-500 hover:text-gray-700"
                  }`}
                  onClick={() => { setMode("login"); setError(""); setSuccess(""); }}
                >
                  Entrar
                </button>
                <button
                  className={`flex-1 py-2.5 text-sm font-medium rounded-lg transition-all ${
                    mode === "register"
                      ? "bg-white shadow-sm text-gray-900"
                      : "text-gray-500 hover:text-gray-700"
                  }`}
                  onClick={() => { setMode("register"); setError(""); setSuccess(""); }}
                >
                  Cadastrar
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <button
                  onClick={() => { setMode("login"); setError(""); setSuccess(""); }}
                  className="w-8 h-8 rounded-lg hover:bg-gray-100 flex items-center justify-center transition-colors"
                  type="button"
                >
                  <ChevronLeft className="w-4 h-4 text-gray-500" />
                </button>
                <div>
                  <CardTitle className="text-base font-semibold">Redefinir senha</CardTitle>
                  <CardDescription className="text-xs mt-0.5">Informe seu email e a nova senha</CardDescription>
                </div>
              </div>
            )}
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              {mode === "register" && (
                <div className="space-y-2">
                  <Label htmlFor="name">Nome</Label>
                  <Input
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Seu nome completo"
                    required
                    className="h-11"
                  />
                </div>
              )}
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="seu@email.com"
                  required
                  className="h-11"
                />
              </div>

              {mode === "forgot" ? (
                <>
                  <div className="space-y-2">
                    <Label htmlFor="newPassword">Nova senha</Label>
                    <Input
                      id="newPassword"
                      type="password"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder="Mínimo 6 caracteres"
                      required
                      minLength={6}
                      className="h-11"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="confirmPassword">Confirmar nova senha</Label>
                    <Input
                      id="confirmPassword"
                      type="password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Repita a nova senha"
                      required
                      minLength={6}
                      className="h-11"
                    />
                  </div>
                </>
              ) : (
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="password">Senha</Label>
                    {mode === "login" && (
                      <button
                        type="button"
                        onClick={() => { setMode("forgot"); setError(""); setSuccess(""); setPassword(""); }}
                        className="text-xs text-emerald-600 hover:text-emerald-700 font-medium transition-colors"
                      >
                        Esqueci a senha
                      </button>
                    )}
                  </div>
                  <Input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    required
                    minLength={6}
                    className="h-11"
                  />
                </div>
              )}

              {error && (
                <div className="bg-red-50 text-red-600 text-sm p-3 rounded-lg">
                  {error}
                </div>
              )}

              {success && (
                <div className="bg-emerald-50 text-emerald-700 text-sm p-3 rounded-lg flex items-start gap-2">
                  <Check className="w-4 h-4 mt-0.5 shrink-0" />
                  <span>{success}</span>
                </div>
              )}

              <Button
                type="submit"
                className="w-full h-11 bg-emerald-600 hover:bg-emerald-700 text-white"
                disabled={loading}
              >
                {loading ? (
                  <RefreshCw className="w-4 h-4 animate-spin mr-2" />
                ) : mode === "login" ? (
                  <LogIn className="w-4 h-4 mr-2" />
                ) : mode === "register" ? (
                  <UserPlus className="w-4 h-4 mr-2" />
                ) : (
                  <RefreshCw className="w-4 h-4 mr-2" />
                )}
                {mode === "login" ? "Entrar" : mode === "register" ? "Criar conta" : "Redefinir senha"}
              </Button>
            </form>
          </CardContent>
        </Card>

        <p className="text-center text-xs text-gray-400 mt-6">
          Pesquisa de Inovação Tecnológica — IBGE 2017
        </p>
      </div>
    </div>
  );
}

// ===== NAVIGATION =====
function Navigation() {
  const { currentSection, setSection, user, logout: storeLogout } = useAppStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { key: "dashboard" as const, label: "Dashboard", icon: BarChart3 },
    { key: "curiosities" as const, label: "Curiosidades", icon: Lightbulb },
    { key: "quiz" as const, label: "Quiz", icon: Brain },
    { key: "ranking" as const, label: "Ranking", icon: Trophy },
  ];

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    storeLogout();
  };

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-gray-100">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-emerald-500 flex items-center justify-center">
              <BarChart3 className="w-5 h-5 text-white" />
            </div>
            <div className="hidden sm:block">
              <h1 className="text-lg font-bold text-gray-900 leading-tight">PINTEC 2017</h1>
              <p className="text-[10px] text-gray-400 leading-tight">Inovação Tecnológica</p>
            </div>
          </div>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <button
                key={item.key}
                onClick={() => setSection(item.key)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  currentSection === item.key
                    ? "bg-emerald-50 text-emerald-700"
                    : "text-gray-500 hover:text-gray-700 hover:bg-gray-50"
                }`}
              >
                <item.icon className="w-4 h-4" />
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2">
              <Avatar className="w-8 h-8">
                <AvatarFallback className="bg-emerald-100 text-emerald-700 text-xs font-medium">
                  {user?.name?.charAt(0)?.toUpperCase() || "U"}
                </AvatarFallback>
              </Avatar>
              <span className="text-sm font-medium text-gray-700">{user?.name}</span>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleLogout}
              className="text-gray-400 hover:text-red-500"
            >
              <LogOut className="w-4 h-4" />
            </Button>
            {/* Mobile menu button */}
            <Button
              variant="ghost"
              size="sm"
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <Menu className="w-5 h-5" />
            </Button>
          </div>
        </div>

        {/* Mobile nav */}
        {mobileMenuOpen && (
          <div className="md:hidden pb-4 border-t border-gray-100 pt-3">
            <div className="flex flex-col gap-1">
              {navItems.map((item) => (
                <button
                  key={item.key}
                  onClick={() => { setSection(item.key); setMobileMenuOpen(false); }}
                  className={`flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                    currentSection === item.key
                      ? "bg-emerald-50 text-emerald-700"
                      : "text-gray-500 hover:text-gray-700 hover:bg-gray-50"
                  }`}
                >
                  <item.icon className="w-4 h-4" />
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

// ===== DASHBOARD SECTION =====
function DashboardSection() {
  const { cnae, uf, po, environmental } = pintecData;

  // Chart 1: Innovation rate by region
  const regionInnovation = uf.innovation
    ?.filter((r: any) => ["Norte", "Nordeste", "Sudeste", "Sul", "Centro-Oeste"].includes(r.name))
    .map((r: any) => ({
      name: r.name,
      taxa: r.totalEmpresas ? Math.round((r.totalInovadoras / r.totalEmpresas) * 1000) / 10 : 0,
      total: Math.round(r.totalInovadoras),
    }));

  // Chart 2: Top 10 CNAE by innovation
  const topCnae = [...(cnae.innovation || [])]
    .filter((r: any) => r.name !== "Total" && r.totalInovadoras)
    .sort((a: any, b: any) => (b.totalInovadoras || 0) - (a.totalInovadoras || 0))
    .slice(0, 10)
    .map((r: any) => ({
      name: r.name.length > 25 ? r.name.substring(0, 25) + "…" : r.name,
      inovadoras: Math.round(r.totalInovadoras),
      total: Math.round(r.totalEmpresas),
    }));

  // Chart 3: Innovation by company size
  const sizeInnovation = po.innovation
    ?.filter((r: any) => r.totalEmpresas && r.totalInovadoras)
    .map((r: any) => ({
      name: r.name.length > 20 ? r.name.substring(0, 20) + "…" : r.name,
      taxa: Math.round((r.totalInovadoras / r.totalEmpresas) * 1000) / 10,
      inovadoras: Math.round(r.totalInovadoras),
    }));

  // Chart 4: Innovation types pie (Brasil total)
  const brasilTotal = uf.innovation?.find((r: any) => r.name === "Brasil");
  const innovationTypes = brasilTotal
    ? [
        { name: "Produto", value: Math.round(brasilTotal.inovProduto || 0) },
        { name: "Processo", value: Math.round(brasilTotal.inovProcesso || 0) },
        {
          name: "Outras",
          value: Math.round(
            (brasilTotal.totalInovadoras || 0) -
            (brasilTotal.inovProduto || 0) -
            (brasilTotal.inovProcesso || 0)
          ),
        },
      ]
    : [];

  // Chart 5: Expenditure composition (Brasil)
  const brasilExpenditures = uf.expenditures?.find((r: any) => r.name === "Brasil");
  const expenditureComposition = brasilExpenditures
    ? [
        { name: "P&D Interno", value: Math.round(brasilExpenditures.pdInterno || 0) },
        { name: "P&D Externo", value: Math.round(brasilExpenditures.pdExterno || 0) },
        { name: "Software", value: Math.round(brasilExpenditures.software || 0) },
        { name: "Máquinas", value: Math.round(brasilExpenditures.maquinas || 0) },
        { name: "Treinamento", value: Math.round(brasilExpenditures.treinamento || 0) },
      ]
    : [];

  // Chart 6: Funding sources
  const brasilFunding = uf.funding?.find((r: any) => r.name === "Brasil");
  const fundingData = brasilFunding
    ? [
        { name: "P&D Próprias", value: brasilFunding.pdProprias || 0 },
        { name: "P&D Terceiros", value: brasilFunding.pdTerceiros || 0 },
        { name: "Demais Próprias", value: brasilFunding.demaisProprias || 0 },
        { name: "Demais Terceiros", value: brasilFunding.demaisTerceiros || 0 },
      ]
    : [];

  // Chart 7: States by number of innovative companies
  const stateInnovation = uf.innovation
    ?.filter((r: any) => !["Brasil", "Norte", "Nordeste", "Sudeste", "Sul", "Centro-Oeste"].includes(r.name))
    .sort((a: any, b: any) => (b.totalInovadoras || 0) - (a.totalInovadoras || 0))
    .slice(0, 10)
    .map((r: any) => ({
      name: r.name,
      inovadoras: Math.round(r.totalInovadoras),
      total: Math.round(r.totalEmpresas),
    }));

  // Chart 8: Environmental innovation by region
  const envByRegion = environmental.uf
    ?.filter((r: any) => ["Norte", "Nordeste", "Sudeste", "Sul", "Centro-Oeste"].includes(r.name))
    .map((r: any) => ({
      name: r.name,
      alto: Math.round(r.impactoAlto || 0),
      medio: Math.round(r.impactoMedio || 0),
      baixo: Math.round(r.impactoBaixo || 0),
    }));

  // Chart 9: R&D personnel by state
  const rdByState = uf.rdPersonnel
    ?.filter((r: any) => !["Brasil", "Norte", "Nordeste", "Sudeste", "Sul", "Centro-Oeste"].includes(r.name) && r.pessoasPD)
    .sort((a: any, b: any) => (b.pessoasPD || 0) - (a.pessoasPD || 0))
    .slice(0, 10)
    .map((r: any) => ({
      name: r.name,
      pessoas: Math.round(r.pessoasPD),
    }));

  // Chart 10: Biotech by region
  const biotechByRegion = uf.biotech
    ?.filter((r: any) => ["Norte", "Nordeste", "Sudeste", "Sul", "Centro-Oeste"].includes(r.name))
    .map((r: any) => ({
      name: r.name,
      biotecnologia: Math.round(r.biotecnologia || 0),
      nanotecnologia: Math.round(r.nanotecnologia || 0),
    }));

  // Chart 11: Cooperation by state
  const coopByState = uf.cooperation
    ?.filter((r: any) => !["Brasil", "Norte", "Nordeste", "Sudeste", "Sul", "Centro-Oeste"].includes(r.name) && r.totalInovadoras)
    .sort((a: any, b: any) => (b.totalInovadoras || 0) - (a.totalInovadoras || 0))
    .slice(0, 10)
    .map((r: any) => ({
      name: r.name,
      comCooperacao: Math.round(r.comCooperacao || 0),
      totalInovadoras: Math.round(r.totalInovadoras),
      taxa: r.totalInovadoras ? Math.round((r.comCooperacao / r.totalInovadoras) * 1000) / 10 : 0,
    }));

  // Chart 12: Size vs expenditure radar
  const sizeRadar = po.expenditures
    ?.filter((r: any) => r.despesasTotal && r.name !== "Total")
    .slice(0, 5)
    .map((r: any) => ({
      name: r.name.length > 15 ? r.name.substring(0, 15) + "…" : r.name,
      pdInterno: Math.round((r.pdInterno || 0) / 1000),
      software: Math.round((r.software || 0) / 1000),
      maquinas: Math.round((r.maquinas || 0) / 1000),
      treinamento: Math.round((r.treinamento || 0) / 1000),
    }));

  // Chart 13: CNAE expenditure comparison (top 8)
  const cnaeExpTop = [...(cnae.expenditures || [])]
    .filter((r: any) => r.name !== "Total" && r.despesasTotal)
    .sort((a: any, b: any) => (b.despesasTotal || 0) - (a.despesasTotal || 0))
    .slice(0, 8)
    .map((r: any) => ({
      name: r.name.length > 20 ? r.name.substring(0, 20) + "…" : r.name,
      pdInterno: Math.round((r.pdInterno || 0) / 1000),
      maquinas: Math.round((r.maquinas || 0) / 1000),
      software: Math.round((r.software || 0) / 1000),
    }));

  // Chart 14: Funding comparison by company size
  const fundingBySize = po.funding
    ?.filter((r: any) => r.name !== "Total")
    .map((r: any) => ({
      name: r.name.length > 20 ? r.name.substring(0, 20) + "…" : r.name,
      proprias: r.pdProprias || 0,
      terceiros: r.pdTerceiros || 0,
    }));

  // Chart 15: Impact of innovation by region
  const impactByRegion = uf.impact
    ?.filter((r: any) => ["Norte", "Nordeste", "Sudeste", "Sul", "Centro-Oeste"].includes(r.name))
    .map((r: any) => ({
      name: r.name,
      alto: Math.round(r.impactoAlto || 0),
      medio: Math.round(r.impactoMedio || 0),
      baixo: Math.round(r.impactoBaixo || 0),
    }));

  // Chart 16: PO Innovation vs Total scatter
  const poScatter = po.innovation
    ?.filter((r: any) => r.totalEmpresas && r.totalInovadoras && r.name !== "Total")
    .map((r: any) => ({
      x: Math.round(r.totalEmpresas),
      y: Math.round(r.totalInovadoras),
      z: Math.round((r.totalInovadoras / r.totalEmpresas) * 100),
      name: r.name,
    }));

  // Summary KPIs
  const totalEmpresas = brasilTotal?.totalEmpresas || 0;
  const totalInovadoras = brasilTotal?.totalInovadoras || 0;
  const taxaInovacao = totalEmpresas ? ((totalInovadoras / totalEmpresas) * 100).toFixed(1) : "0";

  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-0 shadow-sm bg-gradient-to-br from-emerald-50 to-white">
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Total de Empresas</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">
                  {Math.round(totalEmpresas).toLocaleString("pt-BR")}
                </p>
              </div>
              <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center">
                <Factory className="w-5 h-5 text-emerald-600" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-sm bg-gradient-to-br from-amber-50 to-white">
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Empresas Inovadoras</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">
                  {Math.round(totalInovadoras).toLocaleString("pt-BR")}
                </p>
              </div>
              <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center">
                <Lightbulb className="w-5 h-5 text-amber-600" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-sm bg-gradient-to-br from-violet-50 to-white">
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Taxa de Inovação</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{taxaInovacao}%</p>
              </div>
              <div className="w-10 h-10 rounded-xl bg-violet-100 flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-violet-600" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-sm bg-gradient-to-br from-rose-50 to-white">
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Período</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">2015-2017</p>
              </div>
              <div className="w-10 h-10 rounded-xl bg-rose-100 flex items-center justify-center">
                <Zap className="w-5 h-5 text-rose-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row 1: Region + CNAE */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="border-0 shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold">Taxa de Inovação por Região</CardTitle>
            <CardDescription>Percentual de empresas inovadoras por grande região</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={regionInnovation} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} unit="%" />
                <Tooltip
                  contentStyle={{ borderRadius: 12, border: "none", boxShadow: "0 4px 20px rgba(0,0,0,0.08)" }}
                  formatter={(value: number) => [`${value}%`, "Taxa de Inovação"]}
                />
                <Bar dataKey="taxa" fill="#10b981" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold">Top 10 Setores por Empresas Inovadoras</CardTitle>
            <CardDescription>Atividades com mais empresas inovadoras (CNAE)</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={topCnae} layout="vertical" margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis type="number" tick={{ fontSize: 11 }} />
                <YAxis dataKey="name" type="category" width={140} tick={{ fontSize: 10 }} />
                <Tooltip
                  contentStyle={{ borderRadius: 12, border: "none", boxShadow: "0 4px 20px rgba(0,0,0,0.08)" }}
                />
                <Bar dataKey="inovadoras" fill="#f59e0b" radius={[0, 6, 6, 0]} name="Inovadoras" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row 2: Pie + Area */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="border-0 shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold">Tipos de Inovação no Brasil</CardTitle>
            <CardDescription>Distribuição dos tipos de inovação implementados</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={innovationTypes}
                  cx="50%"
                  cy="50%"
                  innerRadius={70}
                  outerRadius={110}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {innovationTypes.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={CHART_COLORS[index]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ borderRadius: 12, border: "none", boxShadow: "0 4px 20px rgba(0,0,0,0.08)" }}
                  formatter={(value: number) => [value.toLocaleString("pt-BR"), "Empresas"]}
                />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold">Inovação por Tamanho de Empresa</CardTitle>
            <CardDescription>Taxa de inovação conforme faixa de pessoal ocupado</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={sizeInnovation} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="name" tick={{ fontSize: 10 }} angle={-20} textAnchor="end" height={60} />
                <YAxis tick={{ fontSize: 12 }} unit="%" />
                <Tooltip
                  contentStyle={{ borderRadius: 12, border: "none", boxShadow: "0 4px 20px rgba(0,0,0,0.08)" }}
                />
                <Area type="monotone" dataKey="taxa" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.1} strokeWidth={2} name="Taxa (%)" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row 3: Expenditure + States */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="border-0 shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold">Composição dos Dispêndios em Inovação</CardTitle>
            <CardDescription>Brasil - 2017 (valores em milhares R$)</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={expenditureComposition}
                  cx="50%"
                  cy="50%"
                  outerRadius={110}
                  paddingAngle={2}
                  dataKey="value"
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                >
                  {expenditureComposition.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={CHART_COLORS[index]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ borderRadius: 12, border: "none", boxShadow: "0 4px 20px rgba(0,0,0,0.08)" }}
                  formatter={(value: number) => [value.toLocaleString("pt-BR"), "R$ mil"]}
                />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold">Estados com Mais Empresas Inovadoras</CardTitle>
            <CardDescription>Top 10 unidades da federação</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={stateInnovation} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="name" tick={{ fontSize: 10 }} angle={-20} textAnchor="end" height={60} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip
                  contentStyle={{ borderRadius: 12, border: "none", boxShadow: "0 4px 20px rgba(0,0,0,0.08)" }}
                />
                <Bar dataKey="inovadoras" fill="#10b981" radius={[4, 4, 0, 0]} name="Inovadoras" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row 4: Funding + Environmental */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="border-0 shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold">Fontes de Financiamento</CardTitle>
            <CardDescription>Recursos próprios vs. terceiros para P&D e demais atividades</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={fundingData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 12 }} unit="%" />
                <Tooltip
                  contentStyle={{ borderRadius: 12, border: "none", boxShadow: "0 4px 20px rgba(0,0,0,0.08)" }}
                  formatter={(value: number) => [`${value}%`, "Participação"]}
                />
                <Bar dataKey="value" fill="#06b6d4" radius={[6, 6, 0, 0]} name="Participação (%)" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold">Inovação Ambiental por Região</CardTitle>
            <CardDescription>Grau de importância do impacto ambiental por região</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={envByRegion} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip
                  contentStyle={{ borderRadius: 12, border: "none", boxShadow: "0 4px 20px rgba(0,0,0,0.08)" }}
                />
                <Legend />
                <Bar dataKey="alto" stackId="a" fill="#10b981" name="Alto" radius={[0, 0, 0, 0]} />
                <Bar dataKey="medio" stackId="a" fill="#f59e0b" name="Médio" />
                <Bar dataKey="baixo" stackId="a" fill="#e5e7eb" name="Baixo" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row 5: R&D + Biotech */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="border-0 shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold">Pessoal em P&D por Estado</CardTitle>
            <CardDescription>Pessoas ocupadas em atividades internas de P&D (Top 10)</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={rdByState} layout="vertical" margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis type="number" tick={{ fontSize: 12 }} />
                <YAxis dataKey="name" type="category" width={100} tick={{ fontSize: 11 }} />
                <Tooltip
                  contentStyle={{ borderRadius: 12, border: "none", boxShadow: "0 4px 20px rgba(0,0,0,0.08)" }}
                />
                <Bar dataKey="pessoas" fill="#8b5cf6" radius={[0, 6, 6, 0]} name="Pessoas em P&D" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold">Biotecnologia e Nanotecnologia por Região</CardTitle>
            <CardDescription>Empresas que realizaram atividades em biotecnologia e nanotecnologia</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={biotechByRegion} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip
                  contentStyle={{ borderRadius: 12, border: "none", boxShadow: "0 4px 20px rgba(0,0,0,0.08)" }}
                />
                <Legend />
                <Bar dataKey="biotecnologia" fill="#10b981" radius={[4, 4, 0, 0]} name="Biotecnologia" />
                <Bar dataKey="nanotecnologia" fill="#f59e0b" radius={[4, 4, 0, 0]} name="Nanotecnologia" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row 6: Cooperation + Radar */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="border-0 shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold">Cooperação para Inovação por Estado</CardTitle>
            <CardDescription>Empresas inovadoras com cooperação vs total (Top 10)</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={coopByState} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="name" tick={{ fontSize: 10 }} angle={-20} textAnchor="end" height={60} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip
                  contentStyle={{ borderRadius: 12, border: "none", boxShadow: "0 4px 20px rgba(0,0,0,0.08)" }}
                />
                <Legend />
                <Bar dataKey="totalInovadoras" fill="#e5e7eb" radius={[4, 4, 0, 0]} name="Total Inovadoras" />
                <Bar dataKey="comCooperacao" fill="#10b981" radius={[4, 4, 0, 0]} name="Com Cooperação" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold">Perfil de Investimento por Tamanho</CardTitle>
            <CardDescription>Dispêndios em diferentes atividades por faixa (R$ mil)</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <RadarChart data={sizeRadar}>
                <PolarGrid stroke="#e5e7eb" />
                <PolarAngleAxis dataKey="name" tick={{ fontSize: 10 }} />
                <PolarRadiusAxis tick={{ fontSize: 10 }} />
                <Radar name="P&D Interno" dataKey="pdInterno" stroke="#10b981" fill="#10b981" fillOpacity={0.15} />
                <Radar name="Software" dataKey="software" stroke="#f59e0b" fill="#f59e0b" fillOpacity={0.15} />
                <Radar name="Máquinas" dataKey="maquinas" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.15} />
                <Legend />
                <Tooltip
                  contentStyle={{ borderRadius: 12, border: "none", boxShadow: "0 4px 20px rgba(0,0,0,0.08)" }}
                />
              </RadarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row 7: CNAE Expenditure + Funding by size */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="border-0 shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold">Dispêndios por Setor (Top 8)</CardTitle>
            <CardDescription>P&D interno, máquinas e software (R$ milhares)</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={cnaeExpTop} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="name" tick={{ fontSize: 9 }} angle={-25} textAnchor="end" height={70} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip
                  contentStyle={{ borderRadius: 12, border: "none", boxShadow: "0 4px 20px rgba(0,0,0,0.08)" }}
                />
                <Legend />
                <Bar dataKey="pdInterno" fill="#10b981" radius={[2, 2, 0, 0]} name="P&D Interno" />
                <Bar dataKey="maquinas" fill="#f59e0b" radius={[2, 2, 0, 0]} name="Máquinas" />
                <Bar dataKey="software" fill="#8b5cf6" radius={[2, 2, 0, 0]} name="Software" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold">Financiamento por Tamanho de Empresa</CardTitle>
            <CardDescription>Recursos próprios vs terceiros para P&D (%)</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={fundingBySize} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="name" tick={{ fontSize: 10 }} angle={-15} textAnchor="end" height={60} />
                <YAxis tick={{ fontSize: 12 }} unit="%" />
                <Tooltip
                  contentStyle={{ borderRadius: 12, border: "none", boxShadow: "0 4px 20px rgba(0,0,0,0.08)" }}
                  formatter={(value: number) => [`${value}%`, ""]}
                />
                <Legend />
                <Bar dataKey="proprias" fill="#10b981" radius={[4, 4, 0, 0]} name="Próprias (%)" />
                <Bar dataKey="terceiros" fill="#ef4444" radius={[4, 4, 0, 0]} name="Terceiros (%)" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row 8: Impact + Scatter */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="border-0 shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold">Impacto da Inovação por Região</CardTitle>
            <CardDescription>Grau de importância do impacto causado pela inovação</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={impactByRegion} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip
                  contentStyle={{ borderRadius: 12, border: "none", boxShadow: "0 4px 20px rgba(0,0,0,0.08)" }}
                />
                <Legend />
                <Bar dataKey="alto" fill="#10b981" radius={[4, 4, 0, 0]} name="Alto" />
                <Bar dataKey="medio" fill="#f59e0b" radius={[4, 4, 0, 0]} name="Médio" />
                <Bar dataKey="baixo" fill="#e5e7eb" radius={[4, 4, 0, 0]} name="Baixo" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold">Inovação vs Tamanho Empresarial</CardTitle>
            <CardDescription>Relação entre total de empresas e empresas inovadoras por faixa</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <ScatterChart margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="x" name="Total Empresas" tick={{ fontSize: 12 }} />
                <YAxis dataKey="y" name="Inovadoras" tick={{ fontSize: 12 }} />
                <ZAxis dataKey="z" range={[100, 800]} name="Taxa (%)" />
                <Tooltip
                  contentStyle={{ borderRadius: 12, border: "none", boxShadow: "0 4px 20px rgba(0,0,0,0.08)" }}
                  formatter={(value: number, name: string) => {
                    if (name === "Taxa (%)") return [`${value}%`, name];
                    return [value.toLocaleString("pt-BR"), name];
                  }}
                />
                <Scatter data={poScatter} fill="#10b981" />
              </ScatterChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row 9: Environmental by CNAE + PO */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="border-0 shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold">Inovação Ambiental por Setor</CardTitle>
            <CardDescription>Top 10 setores com mais inovações ambientais (CNAE)</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart
                data={[...(environmental.cnae || [])]
                  .filter((r: any) => r.name !== "Total" && r.implementaram)
                  .sort((a: any, b: any) => (b.implementaram || 0) - (a.implementaram || 0))
                  .slice(0, 10)
                  .map((r: any) => ({
                    name: r.name.length > 22 ? r.name.substring(0, 22) + "…" : r.name,
                    alto: Math.round(r.impactoAlto || 0),
                    medio: Math.round(r.impactoMedio || 0),
                    baixo: Math.round(r.impactoBaixo || 0),
                  }))}
                margin={{ top: 5, right: 20, left: 0, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="name" tick={{ fontSize: 9 }} angle={-25} textAnchor="end" height={70} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip contentStyle={{ borderRadius: 12, border: "none", boxShadow: "0 4px 20px rgba(0,0,0,0.08)" }} />
                <Legend />
                <Bar dataKey="alto" fill="#10b981" name="Alto" />
                <Bar dataKey="medio" fill="#f59e0b" name="Médio" />
                <Bar dataKey="baixo" fill="#e5e7eb" name="Baixo" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold">Inovação Ambiental por Tamanho</CardTitle>
            <CardDescription>Impacto ambiental por faixa de pessoal ocupado</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart
                data={(environmental.po || [])
                  .filter((r: any) => r.name !== "Total" && r.implementaram)
                  .map((r: any) => ({
                    name: r.name.length > 20 ? r.name.substring(0, 20) + "…" : r.name,
                    alto: Math.round(r.impactoAlto || 0),
                    medio: Math.round(r.impactoMedio || 0),
                    baixo: Math.round(r.impactoBaixo || 0),
                  }))}
                margin={{ top: 5, right: 20, left: 0, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="name" tick={{ fontSize: 10 }} angle={-15} textAnchor="end" height={60} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip contentStyle={{ borderRadius: 12, border: "none", boxShadow: "0 4px 20px rgba(0,0,0,0.08)" }} />
                <Legend />
                <Bar dataKey="alto" fill="#10b981" radius={[2, 2, 0, 0]} name="Alto" />
                <Bar dataKey="medio" fill="#f59e0b" radius={[2, 2, 0, 0]} name="Médio" />
                <Bar dataKey="baixo" fill="#e5e7eb" radius={[2, 2, 0, 0]} name="Baixo" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

// ===== CURIOSITIES SECTION =====
function CuriositiesSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const categories = ["all", ...new Set(curiosities.map((c) => c.category))];
  const filtered = selectedCategory === "all"
    ? curiosities
    : curiosities.filter((c) => c.category === selectedCategory);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Curiosidades sobre Inovação</h2>
        <p className="text-gray-500 mt-1">Descubra fatos surpreendentes sobre a inovação no Brasil</p>
      </div>

      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
              selectedCategory === cat
                ? "bg-emerald-500 text-white shadow-sm"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            {cat === "all" ? "Todas" : cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((curiosity) => (
          <Card
            key={curiosity.id}
            className="border-0 shadow-sm hover:shadow-md transition-shadow group"
          >
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <span className="text-3xl">{curiosity.icon}</span>
                <div className="flex-1 min-w-0">
                  <Badge variant="secondary" className="mb-2 text-xs">
                    {curiosity.category}
                  </Badge>
                  <h3 className="font-semibold text-gray-900 group-hover:text-emerald-600 transition-colors">
                    {curiosity.title}
                  </h3>
                  <p className="text-sm text-gray-500 mt-2 leading-relaxed">
                    {curiosity.description}
                  </p>
                  <p className="text-xs text-gray-400 mt-3 italic">
                    {curiosity.source}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

// ===== QUIZ SECTION =====
function QuizSection() {
  const [started, setStarted] = useState(false);
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [showResult, setShowResult] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [timeStarted, setTimeStarted] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const user = useAppStore((s) => s.user);

  const questions = quizQuestions;
  const totalQuestions = questions.length;

  const startQuiz = () => {
    setStarted(true);
    setCurrentQ(0);
    setAnswers([]);
    setShowResult(false);
    setSelectedAnswer(null);
    setShowExplanation(false);
    setTimeStarted(Date.now());
    setQuizScore(0);
  };

  const handleAnswer = (answerIndex: number) => {
    if (selectedAnswer !== null) return;
    setSelectedAnswer(answerIndex);
    setShowExplanation(true);
    const newAnswers = [...answers, answerIndex];
    setAnswers(newAnswers);
    if (answerIndex === questions[currentQ].correctAnswer) {
      setQuizScore((prev) => prev + 1);
    }
  };

  const nextQuestion = () => {
    if (currentQ < totalQuestions - 1) {
      setCurrentQ((prev) => prev + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
    } else {
      // Finish quiz
      const timeSpent = Math.round((Date.now() - timeStarted) / 1000);
      const score = new Array(totalQuestions).fill(0);
      answers.forEach((a, i) => {
        if (a === questions[i].correctAnswer) score[i] = 1;
      });
      // Last answer
      if (selectedAnswer === questions[currentQ].correctAnswer) {
        // Already counted in quizScore
      }
      setShowResult(true);
      submitQuiz(timeSpent);
    }
  };

  const submitQuiz = async (timeSpent: number) => {
    setSubmitting(true);
    try {
      const score = answers.filter((a, i) => a === questions[i].correctAnswer).length;
      await fetch("/api/quiz/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          score,
          totalQuestions,
          percentage: Math.round((score / totalQuestions) * 100),
          timeSpent,
          answers: answers,
        }),
      });
    } catch (e) {
      console.error("Submit error:", e);
    } finally {
      setSubmitting(false);
    }
  };

  if (!started) {
    return (
      <div className="max-w-xl mx-auto text-center py-12">
        <div className="w-20 h-20 rounded-3xl bg-emerald-100 flex items-center justify-center mx-auto mb-6">
          <Brain className="w-10 h-10 text-emerald-600" />
        </div>
        <h2 className="text-3xl font-bold text-gray-900">Quiz PINTEC 2017</h2>
        <p className="text-gray-500 mt-3 leading-relaxed">
          Teste seus conhecimentos sobre inovação tecnológica no Brasil com base nos dados da Pesquisa de Inovação (PINTEC) 2017 do IBGE.
        </p>
        <div className="flex items-center justify-center gap-6 mt-6 text-sm text-gray-400">
          <div className="flex items-center gap-2">
            <Target className="w-4 h-4" />
            {totalQuestions} perguntas
          </div>
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4" />
            ~10 min
          </div>
          <div className="flex items-center gap-2">
            <Award className="w-4 h-4" />
            Ranking
          </div>
        </div>
        <Button
          onClick={startQuiz}
          size="lg"
          className="mt-8 bg-emerald-600 hover:bg-emerald-700 text-white px-8 h-12 text-base"
        >
          Iniciar Quiz
          <ArrowRight className="w-5 h-5 ml-2" />
        </Button>
      </div>
    );
  }

  if (showResult) {
    const score = answers.filter((a, i) => a === questions[i].correctAnswer).length;
    const percentage = Math.round((score / totalQuestions) * 100);
    const timeSpent = Math.round((Date.now() - timeStarted) / 1000);
    const minutes = Math.floor(timeSpent / 60);
    const seconds = timeSpent % 60;

    let message = "";
    let emoji = "";
    if (percentage >= 80) { message = "Excelente! Você é um expert em inovação!"; emoji = "🏆"; }
    else if (percentage >= 60) { message = "Muito bom! Você conhece bem o tema!"; emoji = "🎉"; }
    else if (percentage >= 40) { message = "Bom! Continue aprendendo sobre inovação!"; emoji = "👍"; }
    else { message = "Continue explorando os dados da PINTEC!"; emoji = "📚"; }

    return (
      <div className="max-w-xl mx-auto text-center py-8">
        <div className="text-6xl mb-4">{emoji}</div>
        <h2 className="text-3xl font-bold text-gray-900">Quiz Concluído!</h2>
        <p className="text-gray-500 mt-2">{message}</p>

        <div className="grid grid-cols-3 gap-4 mt-8">
          <Card className="border-0 shadow-sm">
            <CardContent className="p-4 text-center">
              <p className="text-3xl font-bold text-emerald-600">{score}</p>
              <p className="text-xs text-gray-500 mt-1">de {totalQuestions}</p>
              <p className="text-xs text-gray-400">Acertos</p>
            </CardContent>
          </Card>
          <Card className="border-0 shadow-sm">
            <CardContent className="p-4 text-center">
              <p className="text-3xl font-bold text-amber-600">{percentage}%</p>
              <p className="text-xs text-gray-500 mt-1">Aproveitamento</p>
              <p className="text-xs text-gray-400">Percentual</p>
            </CardContent>
          </Card>
          <Card className="border-0 shadow-sm">
            <CardContent className="p-4 text-center">
              <p className="text-3xl font-bold text-violet-600">{minutes}:{seconds.toString().padStart(2, "0")}</p>
              <p className="text-xs text-gray-500 mt-1">Tempo</p>
              <p className="text-xs text-gray-400">Duração</p>
            </CardContent>
          </Card>
        </div>

        <div className="mt-8 space-y-3 max-h-64 overflow-y-auto text-left">
          {questions.map((q, i) => (
            <div
              key={i}
              className={`p-3 rounded-xl text-sm ${
                answers[i] === q.correctAnswer ? "bg-emerald-50 border border-emerald-100" : "bg-red-50 border border-red-100"
              }`}
            >
              <div className="flex items-start gap-2">
                {answers[i] === q.correctAnswer ? (
                  <Check className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                ) : (
                  <X className="w-4 h-4 text-red-500 mt-0.5 shrink-0" />
                )}
                <div>
                  <p className="font-medium text-gray-800">{q.question}</p>
                  {answers[i] !== q.correctAnswer && (
                    <p className="text-emerald-700 mt-1">
                      Resposta correta: {q.options[q.correctAnswer]}
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex gap-3 mt-6">
          <Button onClick={startQuiz} variant="outline" className="flex-1">
            <RefreshCw className="w-4 h-4 mr-2" />
            Refazer Quiz
          </Button>
          <Button
            onClick={() => useAppStore.getState().setSection("ranking")}
            className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white"
          >
            <Trophy className="w-4 h-4 mr-2" />
            Ver Ranking
          </Button>
        </div>
      </div>
    );
  }

  const q = questions[currentQ];
  const progress = ((currentQ + 1) / totalQuestions) * 100;

  return (
    <div className="max-w-2xl mx-auto py-4">
      <div className="flex items-center justify-between mb-6">
        <span className="text-sm text-gray-400">
          Pergunta {currentQ + 1} de {totalQuestions}
        </span>
        <Badge variant="secondary" className="text-xs">
          {q.category}
        </Badge>
      </div>

      <Progress value={progress} className="h-1.5 mb-8" />

      <div className="mb-2">
        <div className="flex items-center gap-2 mb-3">
          <Badge
            className={`text-xs ${
              q.difficulty === "easy"
                ? "bg-emerald-100 text-emerald-700"
                : q.difficulty === "medium"
                ? "bg-amber-100 text-amber-700"
                : "bg-red-100 text-red-700"
            }`}
          >
            {q.difficulty === "easy" ? "Fácil" : q.difficulty === "medium" ? "Médio" : "Difícil"}
          </Badge>
        </div>
        <h3 className="text-xl font-semibold text-gray-900 leading-relaxed">
          {q.question}
        </h3>
      </div>

      <div className="space-y-3 mt-6">
        {q.options.map((option, index) => {
          let style = "border-gray-200 hover:border-emerald-300 hover:bg-emerald-50/50";
          if (selectedAnswer !== null) {
            if (index === q.correctAnswer) {
              style = "border-emerald-400 bg-emerald-50";
            } else if (index === selectedAnswer) {
              style = "border-red-300 bg-red-50";
            } else {
              style = "border-gray-100 opacity-50";
            }
          }

          return (
            <button
              key={index}
              onClick={() => handleAnswer(index)}
              disabled={selectedAnswer !== null}
              className={`w-full text-left p-4 rounded-xl border-2 transition-all ${style}`}
            >
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center text-sm font-medium text-gray-600 shrink-0">
                  {String.fromCharCode(65 + index)}
                </span>
                <span className="text-sm font-medium text-gray-700">{option}</span>
                {selectedAnswer !== null && index === q.correctAnswer && (
                  <Check className="w-5 h-5 text-emerald-600 ml-auto" />
                )}
                {selectedAnswer !== null && index === selectedAnswer && index !== q.correctAnswer && (
                  <X className="w-5 h-5 text-red-500 ml-auto" />
                )}
              </div>
            </button>
          );
        })}
      </div>

      {showExplanation && (
        <div className="mt-4 p-4 rounded-xl bg-blue-50 border border-blue-100">
          <p className="text-sm text-blue-800">
            <strong>Explicação:</strong> {q.explanation}
          </p>
        </div>
      )}

      {selectedAnswer !== null && (
        <div className="flex justify-end mt-6">
          <Button
            onClick={nextQuestion}
            className="bg-emerald-600 hover:bg-emerald-700 text-white"
          >
            {currentQ < totalQuestions - 1 ? (
              <>
                Próxima
                <ChevronRight className="w-4 h-4 ml-1" />
              </>
            ) : (
              <>
                Ver Resultado
                <Award className="w-4 h-4 ml-1" />
              </>
            )}
          </Button>
        </div>
      )}
    </div>
  );
}

// ===== RANKING SECTION =====
function RankingSection() {
  const [ranking, setRanking] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRanking();
  }, []);

  const fetchRanking = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/quiz/ranking");
      const data = await res.json();
      setRanking(data.ranking || []);
    } catch (e) {
      console.error("Ranking fetch error:", e);
    } finally {
      setLoading(false);
    }
  };

  const user = useAppStore((s) => s.user);

  if (loading) {
    return (
      <div className="max-w-2xl mx-auto py-12 text-center">
        <RefreshCw className="w-8 h-8 text-emerald-500 animate-spin mx-auto" />
        <p className="text-gray-400 mt-4">Carregando ranking...</p>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Ranking</h2>
          <p className="text-gray-500 mt-1">Os melhores desempenhos no Quiz PINTEC</p>
        </div>
        <Button variant="outline" size="sm" onClick={fetchRanking}>
          <RefreshCw className="w-4 h-4 mr-2" />
          Atualizar
        </Button>
      </div>

      {ranking.length === 0 ? (
        <Card className="border-0 shadow-sm">
          <CardContent className="p-12 text-center">
            <Trophy className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-600">Nenhum resultado ainda</h3>
            <p className="text-gray-400 mt-2">Seja o primeiro a completar o quiz!</p>
            <Button
              onClick={() => useAppStore.getState().setSection("quiz")}
              className="mt-4 bg-emerald-600 hover:bg-emerald-700 text-white"
            >
              <Brain className="w-4 h-4 mr-2" />
              Fazer Quiz
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-2">
          {/* Top 3 podium */}
          {ranking.length >= 3 && (
            <div className="grid grid-cols-3 gap-3 mb-6">
              {/* 2nd place */}
              <Card className="border-0 shadow-sm mt-6">
                <CardContent className="p-4 text-center">
                  <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center mx-auto mb-2">
                    <span className="text-lg font-bold text-gray-500">2</span>
                  </div>
                  <p className="font-medium text-sm text-gray-900 truncate">{ranking[1].userName}</p>
                  <p className="text-xs text-gray-400 mt-1">{ranking[1].score}/{ranking[1].totalQuestions}</p>
                  <p className="text-sm font-bold text-amber-600 mt-1">{ranking[1].percentage}%</p>
                </CardContent>
              </Card>
              {/* 1st place */}
              <Card className="border-0 shadow-md bg-gradient-to-br from-amber-50 to-white">
                <CardContent className="p-4 text-center">
                  <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center mx-auto mb-2">
                    <Star className="w-6 h-6 text-amber-500" />
                  </div>
                  <p className="font-semibold text-sm text-gray-900 truncate">{ranking[0].userName}</p>
                  <p className="text-xs text-gray-400 mt-1">{ranking[0].score}/{ranking[0].totalQuestions}</p>
                  <p className="text-lg font-bold text-amber-600 mt-1">{ranking[0].percentage}%</p>
                </CardContent>
              </Card>
              {/* 3rd place */}
              <Card className="border-0 shadow-sm mt-8">
                <CardContent className="p-4 text-center">
                  <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center mx-auto mb-2">
                    <span className="text-lg font-bold text-amber-700">3</span>
                  </div>
                  <p className="font-medium text-sm text-gray-900 truncate">{ranking[2].userName}</p>
                  <p className="text-xs text-gray-400 mt-1">{ranking[2].score}/{ranking[2].totalQuestions}</p>
                  <p className="text-sm font-bold text-amber-600 mt-1">{ranking[2].percentage}%</p>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Full ranking list */}
          <Card className="border-0 shadow-sm">
            <CardContent className="p-0">
              <div className="divide-y divide-gray-50">
                {ranking.map((entry, index) => (
                  <div
                    key={index}
                    className={`flex items-center gap-4 p-4 ${
                      user && entry.userEmail === user.email ? "bg-emerald-50/50" : ""
                    }`}
                  >
                    <span
                      className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold ${
                        index < 3
                          ? "bg-amber-100 text-amber-700"
                          : "bg-gray-100 text-gray-500"
                      }`}
                    >
                      {entry.position}
                    </span>
                    <Avatar className="w-9 h-9">
                      <AvatarFallback className="bg-emerald-100 text-emerald-700 text-xs">
                        {entry.userName?.charAt(0)?.toUpperCase() || "U"}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">{entry.userName}</p>
                      <p className="text-xs text-gray-400">
                        {entry.score}/{entry.totalQuestions} acertos • {Math.floor(entry.timeSpent / 60)}:{(entry.timeSpent % 60).toString().padStart(2, "0")}
                      </p>
                    </div>
                    <span className="text-sm font-bold text-emerald-600">{entry.percentage}%</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}

// ===== MAIN PAGE =====
export default function HomePage() {
  const { isAuthenticated, currentSection } = useAppStore();
  const login = useAppStore((s) => s.login);

  useEffect(() => {
    // Check if user is already logged in
    const checkAuth = async () => {
      try {
        const res = await fetch("/api/auth/me");
        if (res.ok) {
          const data = await res.json();
          login(data.user);
        }
      } catch {}
    };
    checkAuth();
  }, [login]);

  if (!isAuthenticated) {
    return <AuthScreen />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-50/50">
      <Navigation />
      <main className="flex-1 max-w-[1400px] mx-auto w-full px-4 sm:px-6 py-6">
        {currentSection === "dashboard" && <DashboardSection />}
        {currentSection === "curiosities" && <CuriositiesSection />}
        {currentSection === "quiz" && <QuizSection />}
        {currentSection === "ranking" && <RankingSection />}
      </main>
      <footer className="bg-white border-t border-gray-100 mt-auto">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-4 flex items-center justify-between text-xs text-gray-400">
          <span>PINTEC 2017 — Pesquisa de Inovação Tecnológica</span>
          <span>Dados: IBGE</span>
        </div>
      </footer>
    </div>
  );
}
