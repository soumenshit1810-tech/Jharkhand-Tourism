import React, { useState } from "react";

export default function Forum() {
  const [posts, setPosts] = useState([
    { id: 1, user: "Soumen", question: "Best time to visit Hazaribagh?", answers: ["Oct-Dec is perfect."] },
  ]);

  const [newPost, setNewPost] = useState("");

  const addPost = (e) => {
    e.preventDefault();
    if (!newPost) return;
    setPosts([...posts, { id: posts.length + 1, user: "Guest", question: newPost, answers: [] }]);
    setNewPost("");
  };

  return (
    <section className="max-w-7xl mx-auto px-6 py-12">
      <h2 className="text-3xl font-bold text-blue-400 mb-6 text-center">Community Forum</h2>

      <form onSubmit={addPost} className="mb-6 flex flex-col md:flex-row gap-3">
        <input
          type="text"
          placeholder="Ask a question..."
          value={newPost}
          onChange={(e) => setNewPost(e.target.value)}
          className="flex-1 p-3 rounded-xl bg-white/10 border border-white/20 text-white"
        />
        <button className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-xl font-semibold transition">
          Post
        </button>
      </form>

      <div className="space-y-4">
        {posts.map((p) => (
          <div key={p.id} className="bg-white/10 p-4 rounded-xl shadow-md text-white">
            <h3 className="font-bold">{p.user} asks:</h3>
            <p className="text-white/80 mb-2">{p.question}</p>
            {p.answers.length > 0 && (
              <div className="pl-4 border-l border-white/20 space-y-1">
                {p.answers.map((a, i) => (
                  <p key={i} className="text-white/70">
                    - {a}
                  </p>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
