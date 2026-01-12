import { useEffect, useState } from "react"
import { getPosts } from "../services/postService"
import type { Post } from "../types/Post"

const PostList = () => {
  const [posts, setPosts] = useState<Post[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    getPosts()
      .then(data => {
        setPosts(data)
        setLoading(false)
      })
      .catch(() => {
        setError("No se pudieron cargar los posts")
        setLoading(false)
      })
  }, [])

  if (loading) return <p>Cargando posts...</p>
  if (error) return <p>{error}</p>

  return (
    <div>
      {posts.slice(0, 10).map(post => (
        <div key={post.id} style={{ marginBottom: "20px" }}>
          <h3>{post.title}</h3>
          <p>{post.body}</p>
          <hr />
        </div>
      ))}
    </div>
  )
}

export default PostList
