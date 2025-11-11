import React, { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import styles from "./Community.module.css";

const initialPosts = [
  {
    id: 1,
    author: "Admin",
    content: "How to grow your small business",
    comments: [
      { id: 1, author: "Jane", content: "Great tips!", likes: 2, replies: [] },
    ],
  },
  {
    id: 2,
    author: "Admin",
    content: "Marketing tips for rural entrepreneurs",
    comments: [],
  },
  {
    id: 3,
    author: "Admin",
    content: "Share your success story!",
    comments: [],
  },
];

const Community = () => {
  const { user } = useContext(AuthContext);
  const [posts, setPosts] = useState(initialPosts);
  const [newComment, setNewComment] = useState({});

  if (!user) {
    return (
      <p className={styles.loginMessage}>Login to see this page</p>
    );
  }

  const handleAddComment = (postId) => {
    if (!newComment[postId]) return;
    const comment = {
      id: Date.now(),
      author: user.name,
      content: newComment[postId],
      likes: 0,
      replies: [],
    };
    setPosts(
      posts.map((post) =>
        post.id === postId
          ? { ...post, comments: [...post.comments, comment] }
          : post
      )
    );
    setNewComment({ ...newComment, [postId]: "" });
  };

  const handleLike = (postId, commentId) => {
    setPosts(
      posts.map((post) =>
        post.id === postId
          ? {
              ...post,
              comments: post.comments.map((c) =>
                c.id === commentId ? { ...c, likes: c.likes + 1 } : c
              ),
            }
          : post
      )
    );
  };

  const handleReply = (postId, commentId, replyContent) => {
    if (!replyContent) return;
    setPosts(
      posts.map((post) =>
        post.id === postId
          ? {
              ...post,
              comments: post.comments.map((c) =>
                c.id === commentId
                  ? {
                      ...c,
                      replies: [...c.replies, { id: Date.now(), author: user.name, content: replyContent }],
                    }
                  : c
              ),
            }
          : post
      )
    );
  };

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Community</h2>
      {posts.map((post) => (
        <div key={post.id} className={styles.postCard}>
          <p className={styles.postContent}><strong>{post.author}:</strong> {post.content}</p>

          {/* Comments */}
          <div className={styles.commentsSection}>
            {post.comments.map((comment) => (
              <div key={comment.id} className={styles.commentCard}>
                <p>
                  <strong>{comment.author}:</strong> {comment.content}
                </p>
                <div className={styles.commentActions}>
                  <button
                    className={styles.likeButton}
                    onClick={() => handleLike(post.id, comment.id)}
                  >
                    ❤️ {comment.likes}
                  </button>
                  <button
                    className={styles.replyButton}
                    onClick={() => {
                      const reply = prompt("Your reply:");
                      handleReply(post.id, comment.id, reply);
                    }}
                  >
                    Reply
                  </button>
                </div>
                {/* Replies */}
                {comment.replies.length > 0 && (
                  <div className={styles.replies}>
                    {comment.replies.map((reply) => (
                      <p key={reply.id}>
                        <strong>{reply.author}:</strong> {reply.content}
                      </p>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {/* Add new comment */}
            <div className={styles.addComment}>
              <input
                type="text"
                placeholder="Write a comment..."
                value={newComment[post.id] || ""}
                onChange={(e) =>
                  setNewComment({ ...newComment, [post.id]: e.target.value })
                }
              />
              <button onClick={() => handleAddComment(post.id)}>Post</button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Community;
