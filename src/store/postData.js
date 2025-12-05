import { create } from "zustand";

export const useDataStore = create((set) =>({
    posts:[],
    loading: false,
    error:null,
    // Demonstrate of how API call will be in store
    fetchPosts:async ()=>{
        set({loading:true , error:null})
        try {
            const res = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=5")
            const data =  await res.json();
            set({posts:data , loading :false })

        } catch (error) {
            set({error:'failed to fetch posts' , loading:false})
        }
    }
}))