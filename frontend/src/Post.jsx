import React from "react";
import { useEffect, useState } from "react";
import axios from "axios";

import "./css/Projects.css";
import "./css/Post.css";

const api = import.meta.env.VITE_API_URL;

const Post = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [link, setLink] = useState("");
  const [imgUrl, setImgUrl] = useState("");
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [editPostId, setEditPostId] = useState("");
  const [isModalOpen, setIsModalOpen] = useState("");

  async function handleRenderPosts() {
    try {
      const response = await axios.get(`${api}/posts`);
      setPosts(response.data);
    } catch (error) {
      console.error(error);
    }
  }

  async function handleAddPost() {
    try {
      setLoading(true);
      const response = await axios.post(`${api}/post`, {
        title,
        description,
        link,
        imgUrl,
      });
      alert(response.data.message);
      setIsModalOpen(false);
      handleRenderPosts();
      setTitle("");
      setDescription("");
      setLink("");
      setImgUrl("");
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  async function handleDeletePost(id) {
    if (!window.confirm("Are you sure you want to delete this post")) return;
    try {
      const response = await axios.delete(`${api}/post/${id}`);
      alert(response.data.message);
      handleRenderPosts();
    } catch (error) {
      console.error(error);
    }
  }

  async function handleEditPost(id) {
    try {
      const response = await axios.put(`${api}/post/${id}`, {
        title,
        description,
        link,
        imgUrl,
      });
      alert(response.data.message);
      setIsModalOpen(false);
      handleRenderPosts();
      setTitle("");
      setDescription("");
      setLink("");
      setImgUrl("");
      setEditPostId("");
    } catch (error) {
      console.error(error);
    }
  }

  /* Only used by the modal's close controls (x, Cancel, backdrop, Esc).
     Clears the form so a cancelled edit doesn't leak into "Add". */
  function closeModal() {
    setIsModalOpen(false);
    setTitle("");
    setDescription("");
    setLink("");
    setImgUrl("");
    setEditPostId("");
  }

  useEffect(() => {
    handleRenderPosts();
  }, []);

  /* Esc closes the modal and the page behind it stops scrolling */
  useEffect(() => {
    if (!isModalOpen) return;
    const onKey = (e) => e.key === "Escape" && closeModal();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [isModalOpen]);

  return (
    <>
      <section className="post-page">
        <header className="post-header">
          <h2 className="post-heading">Posts</h2>
          <button
            className="add-project-btn"
            onClick={() => setIsModalOpen(true)}
          >
            + Add a new project post
          </button>
        </header>

        <div className="project-cards">
          {posts.map((post) => {
            return (
              <article className="project-card" key={post._id}>
                <img src={post.imgUrl} alt={post.title} />
                <p>{post.title}</p>
                <p>{post.description}</p>
                <a href={post.link} target="_blank" rel="noreferrer">
                  <button>Check Live Demo</button>
                </a>
                <div className="post-actions">
                  <button
                    className="btn-edit"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      setIsModalOpen(true);
                      setTitle(post.title);
                      setDescription(post.description);
                      setLink(post.link);
                      setImgUrl(post.imgUrl);
                      setEditPostId(post._id);
                    }}
                  >
                    Edit
                  </button>
                  <button
                    className="btn-delete"
                    onClick={() => handleDeletePost(post._id)}
                  >
                    Delete post
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {isModalOpen && (
        <div className="modal-overlay" onClick={closeModal}>
          <div
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="post-modal-title"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header">
              <h2 className="modal-title" id="post-modal-title">
                {editPostId ? "Edit project post" : "Add project post"}
              </h2>
              <button
                className="modal-close"
                onClick={closeModal}
                aria-label="Close"
              >
                &times;
              </button>
            </div>

            <div className="post-form">
              <div className="post-field">
                <label htmlFor="title">Title</label>
                <input
                  type="text"
                  placeholder="Title"
                  id="title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
              </div>

              <div className="post-field">
                <label htmlFor="link">Link</label>
                <input
                  type="text"
                  placeholder="Link"
                  id="link"
                  value={link}
                  onChange={(e) => setLink(e.target.value)}
                />
              </div>

              <div className="post-field post-field-full">
                <label htmlFor="imgUrl">Image Url</label>
                <input
                  type="text"
                  placeholder="Image Url"
                  id="imgUrl"
                  value={imgUrl}
                  onChange={(e) => setImgUrl(e.target.value)}
                />
              </div>

              <div className="post-field post-field-full">
                <label htmlFor="description">Description</label>
                <textarea
                  rows="4"
                  placeholder="Description"
                  id="description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
              </div>

              <div className="post-form-actions">
                <button className="post-cancel" onClick={closeModal}>
                  Cancel
                </button>
                {editPostId ? (
                  <button
                    className="post-submit"
                    onClick={() => handleEditPost(editPostId)}
                  >
                    {loading ? "Editing post..." : "Edit Post"}
                  </button>
                ) : (
                  <button
                    className="post-submit"
                    onClick={() => handleAddPost()}
                  >
                    {loading ? "Adding post..." : "Add Post"}
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Post;