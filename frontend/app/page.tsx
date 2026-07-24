"use client";

import { useEffect, useState } from "react";
import api from "@/services/api";

export default function Home() {
  const [contents, setContents] = useState<any[]>([]);

  useEffect(() => {
    fetchContents();
  }, []);

  const fetchContents = async () => {
    try {
      const res = await api.get("/content");
      setContents(res.data.data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <main className="min-h-screen bg-gray-100">
      {/* Header */}
      <div className="bg-blue-700 text-white py-6 shadow">
        <div className="max-w-6xl mx-auto px-6">
          <h1 className="text-4xl font-bold">
            Content Management System
          </h1>

          <p className="mt-2">
            Welcome to our website
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto p-8">
        {contents.length === 0 ? (
          <h2 className="text-center text-2xl">
            No Content Available
          </h2>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {contents.map((item: any) => (
              <div
                key={item._id}
                className="bg-white rounded-lg shadow-lg overflow-hidden"
              >
                {item.image && (
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-52 object-cover"
                  />
                )}

                <div className="p-5">
                  <p className="text-sm text-blue-600 font-semibold">
                    {item.pageName}
                  </p>

                  <h2 className="text-2xl font-bold mt-2">
                    {item.title}
                  </h2>

                  <p className="text-gray-600 mt-3">
                    {item.description}
                  </p>

                  <p className="mt-4">
                    {item.content}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}