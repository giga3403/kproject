"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export interface SavedPlan {
  id: string;
  type: "product" | "course";
  title: string;
  description?: string;
  imageUrl?: string;
  price?: string;
  date?: string;
}

interface AppContextType {
  isLoggedIn: boolean;
  login: () => void;
  logout: () => void;
  savedPlans: SavedPlan[];
  addToPlan: (item: Omit<SavedPlan, "id">) => void;
  activeDashboardTab: "schedule" | "reservations";
  setActiveDashboardTab: (tab: "schedule" | "reservations") => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [savedPlans, setSavedPlans] = useState<SavedPlan[]>([]);
  const [activeDashboardTab, setActiveDashboardTab] = useState<"schedule" | "reservations">("schedule");
  const [pendingItem, setPendingItem] = useState<Omit<SavedPlan, "id"> | null>(null);
  const router = useRouter();

  // Mock initial plans for demo when logged in
  useEffect(() => {
    if (isLoggedIn && savedPlans.length === 0) {
      setSavedPlans([
        {
          id: "initial-1",
          type: "product",
          title: "Premium K-Beauty Facial Treatment (Sulwhasoo Spa)",
          description: "Glow therapy utilizing premium ginseng ingredients.",
          price: "₩150,000",
          date: "2026-06-20",
          imageUrl: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?w=400&q=80"
        },
        {
          id: "initial-2",
          type: "course",
          title: "Day 1: Seongsu-dong K-Hip & Cafe Tour",
          description: "Visit trendy concept stores, Dior Seongsu, and viral cafes.",
          date: "2026-06-19",
          imageUrl: "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=400&q=80"
        }
      ]);
    }
  }, [isLoggedIn]);

  const login = () => {
    setIsLoggedIn(true);
    
    let redirectTab: "schedule" | "reservations" = "schedule";

    if (pendingItem) {
      const newItem: SavedPlan = {
        ...pendingItem,
        id: `plan-${Date.now()}`
      };
      setSavedPlans((prev) => [newItem, ...prev]);
      redirectTab = pendingItem.type === "product" ? "reservations" : "schedule";
      setPendingItem(null);
    }
    
    setActiveDashboardTab(redirectTab);
    router.push("/dashboard");
  };

  const logout = () => {
    setIsLoggedIn(false);
    setSavedPlans([]);
    router.push("/");
  };

  const addToPlan = (item: Omit<SavedPlan, "id">) => {
    if (!isLoggedIn) {
      setPendingItem(item);
      router.push("/login");
      return;
    }

    const newItem: SavedPlan = {
      ...item,
      id: `plan-${Date.now()}`
    };
    setSavedPlans((prev) => [newItem, ...prev]);
    setActiveDashboardTab(item.type === "product" ? "reservations" : "schedule");
    router.push("/dashboard");
  };

  return (
    <AppContext.Provider
      value={{
        isLoggedIn,
        login,
        logout,
        savedPlans,
        addToPlan,
        activeDashboardTab,
        setActiveDashboardTab,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
}
