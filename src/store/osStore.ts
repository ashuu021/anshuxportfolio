import { create } from "zustand";

export type AppType = "finder" | "terminal" | "projects" | "email" | "pdf" | "techstack" | "readme";

export interface AppWindow {
  id: string;
  type: AppType;
  title: string;
  isOpen: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  zIndex: number;
}

interface OsState {
  isBooting: boolean;
  isBooted: boolean;
  apps: AppWindow[];
  activeAppId: string | null;
  highestZIndex: number;
  
  // Actions
  startBoot: () => void;
  finishBoot: () => void;
  openApp: (id: string, type: AppType, title: string) => void;
  closeApp: (id: string) => void;
  minimizeApp: (id: string) => void;
  toggleMaximizeApp: (id: string) => void;
  focusApp: (id: string) => void;
  shutdown: () => void;
}

export const useOsStore = create<OsState>((set) => ({
  isBooting: false,
  isBooted: false,
  apps: [],
  activeAppId: null,
  highestZIndex: 10,

  startBoot: () => set({ isBooting: true }),
  finishBoot: () => set({ isBooting: false, isBooted: true }),
  
  openApp: (id, type, title) => set((state) => {
    const existingApp = state.apps.find(a => a.id === id);
    if (existingApp) {
      if (existingApp.isMinimized) {
        return {
          apps: state.apps.map(a => a.id === id ? { ...a, isMinimized: false, zIndex: state.highestZIndex + 1 } : a),
          highestZIndex: state.highestZIndex + 1,
          activeAppId: id
        };
      }
      return {
        apps: state.apps.map(a => a.id === id ? { ...a, zIndex: state.highestZIndex + 1 } : a),
        highestZIndex: state.highestZIndex + 1,
        activeAppId: id
      };
    }
    
    const newApp: AppWindow = {
      id,
      type,
      title,
      isOpen: true,
      isMinimized: false,
      isMaximized: false,
      zIndex: state.highestZIndex + 1
    };
    
    return {
      apps: [...state.apps, newApp],
      highestZIndex: state.highestZIndex + 1,
      activeAppId: id
    };
  }),
  
  closeApp: (id) => set((state) => ({
    apps: state.apps.filter(a => a.id !== id),
    activeAppId: state.activeAppId === id ? null : state.activeAppId
  })),
  
  minimizeApp: (id) => set((state) => ({
    apps: state.apps.map(a => a.id === id ? { ...a, isMinimized: true } : a),
    activeAppId: state.activeAppId === id ? null : state.activeAppId
  })),
  
  toggleMaximizeApp: (id) => set((state) => ({
    apps: state.apps.map(a => a.id === id ? { ...a, isMaximized: !a.isMaximized, zIndex: state.highestZIndex + 1 } : a),
    highestZIndex: state.highestZIndex + 1,
    activeAppId: id
  })),
  
  focusApp: (id) => set((state) => ({
    apps: state.apps.map(a => a.id === id ? { ...a, zIndex: state.highestZIndex + 1 } : a),
    highestZIndex: state.highestZIndex + 1,
    activeAppId: id
  })),

  shutdown: () => set({ isBooting: false, isBooted: false, apps: [], activeAppId: null })
}));
