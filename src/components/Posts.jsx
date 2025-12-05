import React, {useEffect, useState} from 'react'
import { useDataStore } from '../store/postData.js'

const Posts =  () => {
  

    const {fetchPosts , loading , posts , error} = useDataStore()
    console.log(posts)
    useEffect(()=>{
      fetchPosts()
      
    },[fetchPosts])

  return (
    <div style={{
  display: "grid",
  gap: "16px",
  padding: "20px",
  gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))"
}}>
  {posts.map((ps, index) => (
    <div
      key={index}
      style={{
        background: "#dceea4ff",
        padding: "16px",
        borderRadius: "10px",
        boxShadow: "0 4px 10px rgba(141, 132, 174, 0.1)",
        border: "1px solid #950909ff",
        transition: "transform 0.3s ease, box-shadow 0.2s ease",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-5px)";
        e.currentTarget.style.boxShadow = "0 6px 16px rgba(0,0,0,0.15)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "0 4px 10px rgba(0,0,0,0.1)";
      }}
    >
      <h3 style={{ marginBottom: "8px", fontSize: "18px" }}>{ps.title}</h3>
      <p style={{ color: "#555", fontSize: "14px" }}>{ps.body}</p>
    </div>
  ))}
</div>

  )
}

export default Posts