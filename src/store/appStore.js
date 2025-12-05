import { create } from "zustand";



export const useAppStore = create((set)=>({

    user:null,
    login: (user) => set({user}),
    // login:(user) => set((state)=> ({user: state.user})),
    logout: () =>set({user:null}),

    // UI slice 

    theme: 'light',
    toggleTheme : ()=> set((state)=>({theme:state.theme === 'light' ? 'color' : 'light'}))

}))