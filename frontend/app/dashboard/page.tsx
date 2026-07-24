"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import api from "@/services/api";

export default function Dashboard() {
  const router = useRouter();

  const [form, setForm] = useState({
    pageName: "",
    title: "",
    description: "",
    content: "",
    image: "",
  });

  const [contents, setContents] = useState<any[]>([]);
  const [editingId, setEditingId] = useState("");
  const [isEditing, setIsEditing] = useState(false);

  // Fetch all contents
  const fetchContents = async () => {
    try {
      const res = await api.get("/content");
      setContents(res.data.data);
    } catch (error) {
      console.error(error);
    }
  };

  // Protect Dashboard
  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      router.push("/login");
      return;
    }

    fetchContents();
  }, []);

  // Handle input change
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // Edit content
  const handleEdit = (item: any) => {
    setForm({
      pageName: item.pageName,
      title: item.title,
      description: item.description,
      content: item.content,
      image: item.image,
    });

    setEditingId(item._id);
    setIsEditing(true);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Add or Update Content
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      if (isEditing) {
        await api.put(`/content/${editingId}`, form);
        alert("Content Updated Successfully!");
      } else {
        await api.post("/content", form);
        alert("Content Added Successfully!");
      }

      setForm({
        pageName: "",
        title: "",
        description: "",
        content: "",
        image: "",
      });

      setEditingId("");
      setIsEditing(false);

      fetchContents();
    } catch (error) {
      console.error(error);
      alert("Something went wrong!");
    }
  };

  // Delete Content
  const handleDelete = async (id: string) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this content?"
    );

    if (!confirmDelete) return;

    try {
      await api.delete(`/content/${id}`);
      alert("Content Deleted Successfully!");
      fetchContents();
    } catch (error) {
      console.error(error);
      alert("Delete Failed!");
    }
  };

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    router.push("/login");
  };

  return (
    <div className="min-h-screen bg-gray-100">

      {/* Navbar */}

      <nav className="bg-blue-700 text-white shadow-lg">
        <div className="max-w-7xl mx-auto flex justify-between items-center p-5">
          <h1 className="text-3xl font-bold">
            CMS Admin Panel
          </h1>

          <div className="flex gap-6 items-center">
            <a href="/" className="hover:underline">
              Home
            </a>

            <a href="/dashboard" className="hover:underline">
              Dashboard
            </a>

            <button
              onClick={handleLogout}
              className="bg-red-500 hover:bg-red-600 px-5 py-2 rounded"
            >
              Logout
            </button>
          </div>
        </div>
      </nav>

      {/* Main */}

      <div className="max-w-6xl mx-auto p-8">

        {/* Form */}

        <div className="bg-white rounded-xl shadow-lg p-6 mb-10">

          <h2 className="text-2xl font-bold mb-5">
            {isEditing ? "Edit Content" : "Add New Content"}
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">

            <input
              type="text"
              name="pageName"
              placeholder="Page Name"
              value={form.pageName}
              onChange={handleChange}
              className="w-full border rounded-lg p-3"
              required
            />

            <input
              type="text"
              name="title"
              placeholder="Title"
              value={form.title}
              onChange={handleChange}
              className="w-full border rounded-lg p-3"
              required
            />

            <input
              type="text"
              name="description"
              placeholder="Description"
              value={form.description}
              onChange={handleChange}
              className="w-full border rounded-lg p-3"
            />

            <textarea
              name="content"
              placeholder="Content"
              value={form.content}
              onChange={handleChange}
              rows={5}
              className="w-full border rounded-lg p-3"
            />

            <input
              type="text"
              name="image"
              placeholder="Image URL"
              value={form.image}
              onChange={handleChange}
              className="w-full border rounded-lg p-3"
            />

            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition"
            >
              {isEditing ? "Update Content" : "Add Content"}
            </button>

          </form>
        </div>

        {/* Content List */}

        <h2 className="text-3xl font-bold mb-6">
          All Contents
        </h2>

        {contents.length === 0 ? (
          <p className="text-center text-gray-500">
            No Content Available
          </p>
        ) : (
          <div className="grid md:grid-cols-2 gap-6">

            {contents.map((item: any) => (

              <div
                key={item._id}
                className="bg-white rounded-xl shadow-md hover:shadow-xl transition duration-300 p-6"
              >

                {item.image && (
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-52 object-cover rounded-lg mb-4"
                  />
                )}

                <p className="text-blue-600 font-semibold">
                  {item.pageName}
                </p>

                <h3 className="text-2xl font-bold mt-2">
                  {item.title}
                </h3>

                <p className="text-gray-600 mt-2">
                  {item.description}
                </p>

                <p className="mt-4">
                  {item.content}
                </p>

                <div className="flex gap-3 mt-6">

                  <button
                    onClick={() => handleEdit(item)}
                    className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-lg"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => handleDelete(item._id)}
                    className="bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-lg"
                  >
                    Delete
                  </button>

                </div>

              </div>

            ))}

          </div>
        )}

      </div>

    </div>
  );
}