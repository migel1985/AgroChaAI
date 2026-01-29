// src/pages/Dashboard.tsx
import { Input } from '@/components/ui/input';
// src/pages/Dashboard.tsx
import { useState } from 'react';
import { 
  SidebarProvider, 
  Sidebar, 
  SidebarContent, 
  SidebarGroup, 
  SidebarGroupContent, 
  SidebarGroupLabel, 
  SidebarMenu, 
  SidebarMenuButton, 
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter 
} from "@/components/ui/sidebar"  // ← SidebarProvider AQUÍ
import { 
  ChevronDown, 
  BarChart3, 
  Brain, 
  MessageCircle, 
  Users, 
  FileText, 
  Settings 
} from "lucide-react"
import { 
  Collapsible, 
  CollapsibleContent, 
  CollapsibleTrigger 
} from "@/components/ui/collapsible"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"

// Datos mock para demo
const predictionsData = [
  { name: "Predicción Ventas Q1", status: "Completado", accuracy: "92%" },
  { name: "Análisis Competencia", status: "En Progreso", accuracy: "87%" },
  { name: "Forecast Demanda", status: "Pendiente", accuracy: "-" }
]

const Dashboard = () => {
  const [openItems, setOpenItems] = useState({
    predictions: true,
    chatbot: false
  })

  return (
    <div className="flex h-screen bg-background">
      {/* 🎭 Sidebar Izquierda */}
      <SidebarProvider>
      <div className="flex h-screen bg-background w-full">
      <Sidebar>
        <SidebarHeader className="p-4 border-b">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
              <Brain className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="font-bold text-xl text-foreground">SMC-AI</h1>
              <p className="text-xs text-muted-foreground">Dashboard IA</p>
            </div>
          </div>
        </SidebarHeader>

        <SidebarContent className="p-2">
          {/* SPC Predicciones ML */}
          <SidebarGroup>
            <SidebarGroupLabel>Predicciones ML</SidebarGroupLabel>
            <SidebarGroupContent>
              <Collapsible 
                open={openItems.predictions} 
                onOpenChange={(open) => setOpenItems({...openItems, predictions: open})}
              >
                <CollapsibleTrigger asChild>
                  <SidebarMenuButton>
                    <BarChart3 className="w-5 h-5 mr-3" />
                    <span>SPC Machine Learning</span>
                    <ChevronDown className="ml-auto h-4 w-4 shrink-0 transition-transform duration-200" />
                  </SidebarMenuButton>
                </CollapsibleTrigger>
                <CollapsibleContent>
                  <SidebarMenu>
                    <SidebarMenuItem>
                      <SidebarMenuButton asChild>
                        <a href="#eda" className="w-full">
                          <FileText className="w-4 h-4 mr-3" />
                          <span>EDA SPC Dataset</span>
                        </a>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                    <SidebarMenuItem>
                      <SidebarMenuButton asChild>
                        <a href="#ventas" className="w-full">
                          <Users className="w-4 h-4 mr-3" />
                          <span>Predicción Ventas</span>
                          <Badge className="ml-auto bg-green-500">92%</Badge>
                        </a>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                    <SidebarMenuItem>
                      <SidebarMenuButton asChild>
                        <a href="#competencia" className="w-full">
                          <Users className="w-4 h-4 mr-3" />
                          <span>Análisis Competencia</span>
                          <Badge variant="secondary" className="ml-auto">Progreso</Badge>
                        </a>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  </SidebarMenu>
                </CollapsibleContent>
              </Collapsible>
            </SidebarGroupContent>
          </SidebarGroup>

          {/* ChatBot RAG */}
          <SidebarGroup>
            <SidebarGroupLabel>Inteligencia Artificial</SidebarGroupLabel>
            <SidebarGroupContent>
              <Collapsible 
                open={openItems.chatbot} 
                onOpenChange={(open) => setOpenItems({...openItems, chatbot: open})}
              >
                <CollapsibleTrigger asChild>
                  <SidebarMenuButton>
                    <MessageCircle className="w-5 h-5 mr-3" />
                    <span>ChatBot RAG</span>
                    <ChevronDown className="ml-auto h-4 w-4 shrink-0 transition-transform duration-200" />
                  </SidebarMenuButton>
                </CollapsibleTrigger>
                <CollapsibleContent>
                  <SidebarMenu>
                    <SidebarMenuItem>
                      <SidebarMenuButton asChild>
                        <a href="#chat" className="w-full">
                          <MessageCircle className="w-4 h-4 mr-3" />
                          <span>Conversación IA</span>
                        </a>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                    <SidebarMenuItem>
                      <SidebarMenuButton asChild>
                        <a href="#documentos" className="w-full">
                          <FileText className="w-4 h-4 mr-3" />
                          <span>Documentos Cargados</span>
                        </a>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  </SidebarMenu>
                </CollapsibleContent>
              </Collapsible>
            </SidebarGroupContent>
          </SidebarGroup>

          <SidebarFooter className="mt-auto p-2 border-t">
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton>
                  <Settings className="w-5 h-5 mr-3" />
                  <span>Ajustes</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarFooter>
        </SidebarContent>
      </Sidebar>

      {/* 📱 Contenido Principal - Apariencia Tablet */}
      <div className=" w-full flex-1 flex flex-col min-h-screen border-l bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        {/* Header Tablet */}
        <div className="h-16 border-b px-6 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center">
              <BarChart3 className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="font-bold text-lg">Predicciones ML</h2>
              <p className="text-sm text-muted-foreground">SPC - Análisis predictivo</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <Button variant="ghost" size="sm">
              <MessageCircle className="w-4 h-4 mr-2" />
              ChatBot
            </Button>
            <Avatar className="w-9 h-9">
              <AvatarImage src="https://github.com/shadcn.png" />
              <AvatarFallback>JD</AvatarFallback>
            </Avatar>
          </div>
        </div>

        {/* Contenido Tablet */}
        <div className="flex-1 flex flex-col border-l bg-background/95">
        <main className="flex-1 p-8 overflow-auto">
          <div className="w-full space-y-8 px-4">
            {/* Cards Predicciones */}
            <div className="space-y-6">
              {predictionsData.map((pred, index) => (
                <div key={index} className="border rounded-xl p-6 hover:shadow-xl transition-all group">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <Badge variant={pred.status === "Completado" ? "default" : "secondary"}>
                      {pred.status}
                    </Badge>
                  </div>
                  <h3 className="font-bold text-lg mb-2">{pred.name}</h3>
                  <p className="text-2xl font-black text-primary mb-4">{pred.accuracy}</p>
                  <Button className="w-full group-hover:scale-105 transition-all">
                    Ver Detalles
                  </Button>
                </div>
              ))}
            </div>

            {/* Preview ChatBot */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              

              <div className="space-y-6">
                <div className="bg-card border p-6 rounded-xl">
                  <h4 className="font-bold mb-3">📊 Próximas tareas</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                      <span>EDA Dataset Ventas</span>
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-orange-500 rounded-full animate-pulse"></div>
                        <span className="text-xs">En progreso</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                      <span>Modelo XGBoost</span>
                      <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </main>
        </div>
      </div>
      </div>
      </SidebarProvider>
    </div>
  )
}

export default Dashboard
