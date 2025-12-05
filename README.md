## Zustand State Management Example

This project demonstrates how to manage global state in a React application using Zustand, a lightweight and fast state-management library.
The example fetches posts from an API and stores them inside a Zustand store.

### Features

* Lightweight global state management  
* Async API calls handled inside the store  
* Clean & scalable architecture    
* Supports loading and error states  
* Easy-to-use React hooks  

### Tech Stack
* React  
* Zustand  
* Fetch API

#### Zustand Store Example
```
import { create } from "zustand";

export const useDataStore = create((set) => ({
  posts: [],
  loading: false,
  error: null,

  fetchPosts: async () => {
    set({ loading: true, error: null });

    try {
      const res = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=5");
      const data = await res.json();
      set({ posts: data, loading: false });
    } catch (error) {
      set({ error: "Failed to fetch posts", loading: false });
    }
  },
}));

```

## Using the Store in Components
```
import React, { useEffect } from "react";
import { useDataStore } from "./store/dataStore";  // configure your path accourdingly your project structure

export default function PostList() {
  const { posts, loading, error, fetchPosts } = useDataStore();

  useEffect(() => {
    fetchPosts();
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div>
      {posts.map((ps, index) => (
        <div key={index}>
          <h3>{ps.title}</h3>
          <p>{ps.body}</p>
        </div>
      ))}
    </div>
  );
}
```

### Why Zustand?
-  No boilerplate  
- Faster than Redux & Context  
- Minimal bundle size  
- Clean & modern API  
- Built-in support for async actions  
- Ideal for small AND large projects

## Conclusion
Zustand provides a simple, intuitive, and scalable way to manage state in React applications.
This project serves as a starter template for using Zustand effectively.