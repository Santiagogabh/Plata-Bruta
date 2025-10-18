import React from "react";
import { Link, useLocation } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Wallet, Plus, LayoutDashboard, TrendingUp, DollarSign, Settings } from "lucide-react";

export default function Layout({ children, currentPageName }) {
  const location = useLocation();

  const isActive = (pageName) => {
    return location.pathname === createPageUrl(pageName);
  };

  return (
    <div className="min-h-screen bg-[#FAFAF9]">
      <style>
        {`
          * {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Arial', sans-serif;
          }
          
          .neo-brutal-shadow {
            box-shadow: 6px 6px 0px 0px #000000;
          }
          
          .neo-brutal-shadow-sm {
            box-shadow: 4px 4px 0px 0px #000000;
          }
          
          .neo-brutal-border {
            border: 4px solid #000000;
          }
          
          .neo-brutal-btn {
            border: 4px solid #000000;
            box-shadow: 4px 4px 0px 0px #000000;
            transition: all 0.1s;
            font-weight: 800;
            text-transform: uppercase;
            letter-spacing: 0.5px;
          }
          
          .neo-brutal-btn:hover {
            transform: translate(2px, 2px);
            box-shadow: 2px 2px 0px 0px #000000;
          }
          
          .neo-brutal-btn:active {
            transform: translate(4px, 4px);
            box-shadow: 0px 0px 0px 0px #000000;
          }
        `}
      </style>

      {/* Header */}
      <header className="bg-[#FFE66D] neo-brutal-border border-b-4 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link to={createPageUrl("Dashboard")} className="flex items-center gap-3">
              <div className="bg-[#FF6B6B] neo-brutal-border p-3 neo-brutal-shadow-sm">
                <Wallet className="w-8 h-8 text-black" strokeWidth={3} />
              </div>
              <div>
                <h1 className="text-3xl font-black text-black tracking-tight">PLATA TRACKER</h1>
                <p className="text-xs font-bold text-black/70 uppercase">Control Total de Finanzas</p>
              </div>
            </Link>
            
            <div className="hidden md:flex items-center gap-3">
              <Link to={createPageUrl("Dashboard")}>
                <button className={`neo-brutal-btn px-6 py-3 ${isActive("Dashboard") ? "bg-[#4ECDC4] text-black" : "bg-white text-black"}`}>
                  <LayoutDashboard className="w-5 h-5 inline mr-2" strokeWidth={3} />
                  INICIO
                </button>
              </Link>
              <Link to={createPageUrl("AgregarTransaccion")}>
                <button className={`neo-brutal-btn px-6 py-3 ${isActive("AgregarTransaccion") ? "bg-[#95E1D3] text-black" : "bg-white text-black"}`}>
                  <Plus className="w-5 h-5 inline mr-2" strokeWidth={3} />
                  AGREGAR
                </button>
              </Link>
              <Link to={createPageUrl("Configuracion")}>
                <button className={`neo-brutal-btn px-6 py-3 ${isActive("Configuracion") ? "bg-[#FFB6C1] text-black" : "bg-white text-black"}`}>
                  <Settings className="w-5 h-5 inline mr-2" strokeWidth={3} />
                  CONFIG
                </button>
              </Link>
            </div>
          </div>
          
          {/* Mobile Navigation */}
          <div className="md:hidden flex gap-2 mt-4">
            <Link to={createPageUrl("Dashboard")} className="flex-1">
              <button className={`neo-brutal-btn w-full px-4 py-3 text-sm ${isActive("Dashboard") ? "bg-[#4ECDC4] text-black" : "bg-white text-black"}`}>
                INICIO
              </button>
            </Link>
            <Link to={createPageUrl("AgregarTransaccion")} className="flex-1">
              <button className={`neo-brutal-btn w-full px-4 py-3 text-sm ${isActive("AgregarTransaccion") ? "bg-[#95E1D3] text-black" : "bg-white text-black"}`}>
                AGREGAR
              </button>
            </Link>
            <Link to={createPageUrl("Configuracion")} className="flex-1">
              <button className={`neo-brutal-btn w-full px-4 py-3 text-sm ${isActive("Configuracion") ? "bg-[#FFB6C1] text-black" : "bg-white text-black"}`}>
                CONFIG
              </button>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="pb-12">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-black text-[#FFE66D] py-6 mt-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="font-bold text-sm uppercase tracking-wide">💰 Plata Tracker - Maneja tu plata como un pro</p>
        </div>
      </footer>
    </div>
  );
}