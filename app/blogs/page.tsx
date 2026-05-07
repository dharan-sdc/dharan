"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FiHeart } from "react-icons/fi";
import { FaHeart } from "react-icons/fa";
import Header from "@/components/Header";
import { Footer } from "@/components/Contact";
import { ArrowBigLeft } from "lucide-react";


type Blog = {
  id: number;
  title: string;
  subtitle: string;
  excerpt: string;
  content: string;
  image: string;
  author: string;
  avatar: string;
  date: string;
  tag: string;
  likes: number;
  liked: boolean;
  bookmarked: boolean;
};

type Thought = {
  id: number;
  name: string;
  blogId: number;
  text: string;
  likes: number;
  createdAt: string;
  liked?: boolean;
};



export default function BlogsPage() {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [selectedBlogId, setSelectedBlogId] = useState<number | null>(null);
  const [activeTag, setActiveTag] = useState("All");
  const [thoughts, setThoughts] = useState<Thought[]>([]);
  const [isLoadingBlogs, setIsLoadingBlogs] = useState(true);
  const [blogError, setBlogError] = useState<string | null>(null);
  const [isLoadingThoughts, setIsLoadingThoughts] = useState(false);
  const [thoughtError, setThoughtError] = useState<string | null>(null);

  const [thoughtLikedState, setThoughtLikedState] = useState<Record<number, boolean>>({});
  const [thoughtName, setThoughtName] = useState("");
  const [newThought, setNewThought] = useState("");
  const tags = ["All", "Tech", "Learning", "Design", "Career"];

  useEffect(() => {
    const loadBlogs = async () => {
      try {
        setIsLoadingBlogs(true);
        const response = await fetch("/api/blogs");

        if (!response.ok) {
          throw new Error(`Failed to fetch blogs: ${response.status}`);
        }

        const data = await response.json();
        setBlogs(
          data.map((blog: Blog) => ({
            ...blog,
            likes: Number(blog.likes ?? 0),
          }))
        );
      } catch (error) {
        console.error(error);
        setBlogError("Unable to load stories right now.");
      } finally {
        setIsLoadingBlogs(false);
      }
    };

    loadBlogs();
  }, []);

  useEffect(() => {
    const loadThoughts = async () => {
      if (!selectedBlogId) {
        setThoughts([]);
        return;
      }

      try {
        setIsLoadingThoughts(true);
        setThoughtError(null);

        const response = await fetch(`/api/thoughts?blogId=${selectedBlogId}`);
        if (!response.ok) {
          throw new Error(`Failed to fetch thoughts: ${response.status}`);
        }

        const data = await response.json();
        setThoughts(data);
      } catch (error) {
        console.error(error);
        setThoughtError("Unable to load community thoughts.");
      } finally {
        setIsLoadingThoughts(false);
      }
    };

    loadThoughts();
  }, [selectedBlogId]);

  const addThought = async () => {
    if (!thoughtName.trim() || !newThought.trim() || !selectedBlogId) return;

    try {
      setThoughtError(null);

      const response = await fetch("/api/thoughts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name: thoughtName,
          text: newThought,
          blogId: selectedBlogId
        })
      });

      if (!response.ok) {
        throw new Error(`Failed to create thought: ${response.status}`);
      }

      setNewThought("");
      setThoughtName("");

      const refreshed = await fetch(`/api/thoughts?blogId=${selectedBlogId}`);
      if (refreshed.ok) {
        setThoughts(await refreshed.json());
      }
    } catch (error) {
      console.error(error);
      setThoughtError("Unable to save your thought right now.");
    }
  };

  const selectedBlog = blogs.find((b) => b.id === selectedBlogId);
  const filtered =
    activeTag === "All"
      ? blogs
      : blogs.filter((b) => b.tag === activeTag);

  const toggleBlogLike = (id: number) => {
    const blog = blogs.find((item) => item.id === id);
    if (!blog) return;

    const delta = blog.liked ? -1 : 1;

    setBlogs((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
            ...item,
            liked: !item.liked,
            likes: Math.max(0, item.likes + delta),
          }
          : item
      )
    );

    fetch(`/api/blogs/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ delta }),
    }).catch((error) => {
      console.error("Failed to persist like count:", error);
    });
  };

  const toggleThoughtLike = (thoughtId: number) => {
    const thought = thoughts.find((t) => t.id === thoughtId);
    if (!thought) return;

    const isLiked = thoughtLikedState[thoughtId] ?? false;
    const delta = isLiked ? -1 : 1;

    setThoughts((prev) =>
      prev.map((t) =>
        t.id === thoughtId
          ? {
            ...t,
            likes: Math.max(0, t.likes + delta),
          }
          : t
      )
    );

    setThoughtLikedState((prev) => ({
      ...prev,
      [thoughtId]: !isLiked,
    }));

    fetch(`/api/thoughts/${thoughtId}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ delta }),
    }).catch((error) => {
      console.error("Failed to persist thought like count:", error);
    });
  };

  // ESC close
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedBlogId(null);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  const isValidTag = tags.includes(activeTag);
  const hasBlogs = filtered.length > 0;
  const showFallback = !isValidTag || (!isLoadingBlogs && !hasBlogs);
  const selectedThoughts = thoughts;

  // ================= DETAIL PAGE =================
  if (selectedBlog) {
    return (
      <>
        <Header />

        <motion.div className="min-h-screen bg-background pt-24 pb-12">
          <article className="max-w-3xl mx-auto px-6">

            <button
              onClick={() => setSelectedBlogId(null)}
              className="mb-6 text-muted-foreground flex items-center gap-2 cursor-pointer"
            >
              <ArrowBigLeft /> Back
            </button>

            <img
              src={selectedBlog.image}
              className="w-full h-[420px] object-cover rounded-2xl mb-8 shadow-lg"
            />

            <h1 className="text-5xl font-bold leading-tight mb-4">
              {selectedBlog.title}
            </h1>

            <p className="text-lg text-muted-foreground mb-8">
              {selectedBlog.subtitle}
            </p>

            <div className="flex justify-between items-center mb-8">
              <div className="flex gap-3 items-center">
                <img
                  src={selectedBlog.avatar}
                  className="w-10 h-10 rounded-full"
                />
                <div>
                  <p>{selectedBlog.author}</p>
                  <p className="text-sm text-muted-foreground">
                    {selectedBlog.date}
                  </p>
                </div>
              </div>
              <button
                onClick={() => toggleBlogLike(selectedBlog.id)}
                className="flex items-center gap-2 hover:text-red-500 transition"
              >
                {selectedBlog.liked ? <FaHeart /> : <FiHeart />}
                <span>{Number(selectedBlog.likes ?? 0)}</span>
              </button>
            </div>

            <div className="space-y-6 text-base leading-relaxed text-muted-foreground">
              {selectedBlog.content
                ?.replace(/\\n/g, "\n") // 👈 FIX HERE
                .split(/\n\s*\n/)
                .filter(Boolean)
                .map((block, i) => (
                  <p
                    key={i}
                    className="first-letter:text-2xl first-letter:font-bold"
                  >
                    {block.trim()}
                  </p>
                ))}
            </div>



            {/* USER THOUGHTS SECTION */}
            <div className="mt-6 border-t border-border ">

              <h2 className="text-xl font-semibold mb-4">
                Community Thoughts
              </h2>

              {/* INPUT BOX */}
              <div className="flex flex-col gap-3 mb-6">

                <input
                  value={thoughtName}
                  onChange={(e) => setThoughtName(e.target.value)}
                  placeholder="Your name"
                  className="w-full p-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-1 focus:ring-foreground"
                />

                <textarea
                  value={newThought}
                  onChange={(e) => setNewThought(e.target.value)}
                  placeholder="Share your thoughts about this story..."
                  className="w-full p-3 rounded-lg border border-border bg-background resize-none focus:outline-none focus:ring-1 focus:ring-foreground"
                  rows={3}
                />

                <button
                  onClick={addThought}
                  className="self-end px-4 py-2 rounded-md bg-foreground text-background hover:opacity-90 transition"
                >
                  Add Thought
                </button>

              </div>

              {thoughtError && (
                <p className="text-sm text-red-500 mb-4">{thoughtError}</p>
              )}

              {/* THOUGHT LIST */}
              <div className="space-y-4">

                <h2 className="text-xl font-semibold mb-4">
                  Responses ({selectedThoughts.length})
                </h2>

                {isLoadingThoughts ? (
                  <p className="text-sm text-muted-foreground">
                    Loading thoughts...
                  </p>
                ) : selectedThoughts.length === 0 ? (
                  <p className="text-sm text-muted-foreground">
                    No thoughts yet. Be the first to share your opinion.
                  </p>
                ) : (
                  selectedThoughts.map((t) => (
                    <div className="group relative p-5  bg-background/60 backdrop-blur-sm transition-all duration-300  border-b-1">


                      {/* Top Section */}
                      <div className="flex items-start justify-between mb-3">

                        {/* Left: Avatar + Name */}
                        <div className="flex items-center gap-3">

                          {/* Avatar */}
                          <div className="w-9 h-9 flex items-center justify-center rounded-full bg-gradient-to-br from-indigo-900 to-purple-800 text-white text-sm font-semibold">
                            <img src={`https://cdn.pixabay.com/photo/2023/02/18/11/00/icon-7797704_1280.png`} alt={t.name} className="w-full h-full object-cover rounded-full" />
                          </div>

                          {/* Name + Time Ago */}
                          <div className="flex flex-col">
                            <p className="text-sm font-semibold text-foreground tracking-tight">
                              {t.name}
                            </p>
                            <span className="text-[11px] text-muted-foreground">
                              {timeAgo(t.createdAt)}
                            </span>
                          </div>
                        </div>

                        {/* Right: Like Button */}
                        <button
                          onClick={() => toggleThoughtLike(t.id)}
                          className="flex items-center gap-1 text-muted-foreground hover:text-red-500 transition"
                        >
                          {thoughtLikedState[t.id] ? <FaHeart className="text-red-500" /> : <FiHeart />}
                          <span className="text-xs">{Number(t.likes ?? 0)}</span>
                        </button>
                      </div>



                      {/* Content */}
                      <p className="text-[15px] leading-7 text-muted-foreground group-hover:text-foreground transition-colors">
                        {t.text}
                      </p>

                      {/* Bottom: Full Date + Time */}
                      <p className="text-[11px] text-muted-foreground/60 mt-4">
                        {new Date(t.createdAt).toLocaleString()}
                      </p>

                      {/* Hover Accent */}
                      <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition pointer-events-none ring-1 ring-inset ring-white/5" />



                    </div>

                  ))
                )}

              </div>

            </div>
          </article>

        </motion.div>

        <Footer />
      </>
    );
  }

  function timeAgo(date: string) {
    const seconds = Math.floor((new Date().getTime() - new Date(date).getTime()) / 1000);

    if (seconds < 60) return `${seconds}s ago`;
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    const days = Math.floor(hours / 24);
    return `${days}d ago`;
  }

  // ================= LIST PAGE =================
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 pt-28 bg-gradient-to-b from-background via-background to-muted/30">
        <div className="max-w-6xl mx-auto px-6">

          {/* HEADER */}
          <div className="mb-10">
            <h1 className="text-5xl font-extrabold tracking-tight">
              Stories
            </h1>
            <p className="text-muted-foreground mt-2">
              Insights, ideas, and updates crafted with clarity.
            </p>
          </div>

          {/* TAGS */}
          <div className="flex gap-2 mb-12 flex-wrap">
            {tags.map((tag) => (
              <button
                key={tag}
                onClick={() => setActiveTag(tag)}
                className={`px-5 py-2 rounded-full text-sm transition-all duration-200 border backdrop-blur-md
          ${activeTag === tag
                    ? "bg-foreground text-background shadow-md scale-105 border-transparent"
                    : "bg-background/40 text-muted-foreground border-border hover:border-foreground/40 hover:text-foreground"
                  }`}
              >
                {tag}
              </button>
            ))}
          </div>

          {/* FALLBACK UI */}
          {showFallback && (
            <div className="mt-10 text-center space-y-6">
              <p className="text-sm text-muted-foreground">
                No stories found for "{activeTag}". Explore these instead.
              </p>
            </div>
          )}

          {blogError && (
            <p className="mt-10 text-sm text-red-500">{blogError}</p>
          )}

          {isLoadingBlogs && (
            <p className="mt-10 text-sm text-muted-foreground">Loading stories...</p>
          )}


          {/* BLOG LIST (MEDIUM STYLE) */}
          <div className="flex flex-col gap-10 mb-10">

            {filtered.map((blog) => (
              <div key={blog.id}>

                <motion.div
                  onClick={() => setSelectedBlogId(blog.id)}
                  className="flex gap-6 cursor-pointer group"
                >

                  {/* IMAGE */}
                  <div className="w-40 h-28 md:w-56 md:h-36 flex-shrink-0 overflow-hidden rounded-md">
                    <img
                      src={blog.image}
                      className="w-full h-full object-cover transition-transform duration-500 "
                    />
                  </div>

                  {/* CONTENT */}
                  <div className="flex flex-col flex-1 justify-between">

                    {/* TAG + DATE */}
                    <div className="flex items-center gap-3 text-xs text-muted-foreground mb-1">
                      <span className="px-2 py-1 rounded-full bg-muted/40 border border-border/30">
                        {blog.tag}
                      </span>
                      <span>·</span>
                      <span>{blog.date}</span>
                    </div>

                    {/* TITLE */}
                    <h2 className="text-2xl font-semibold leading-snug group-hover:text-foreground transition-colors">
                      {blog.title}
                    </h2>

                    {/* EXCERPT */}
                    <p className="text-sm text-muted-foreground line-clamp-2 mt-1 leading-relaxed">
                      {blog.excerpt}
                    </p>

                    {/* FOOTER */}
                    <div className="mt-3 text-sm text-foreground/70 font-medium">
                      <div className="mt-3 flex items-center justify-between text-sm">

                        {/* LEFT */}
                        <span className="text-primary cursor-pointer hover:underline">
                          Read more →
                        </span>

                        {/* RIGHT */}
                        <span className="text-muted-foreground">
                          Stored written by Dharan
                        </span>

                      </div>
                    </div>


                  </div>

                </motion.div>

                {/* DIVIDER (Medium style subtle line) */}
                <hr className="border-border/80 mt-6" />

              </div>
            ))}

          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}