import React, { useState } from "react";
import ReviewCard from "./ReviewCard";

export default function ReviewsSection() {
    const [reviews, setReviews] = useState([
        { id: 1, user: "Soumen", rating: 5, comment: "Amazing experience!" },
        { id: 2, user: "Riya", rating: 4, comment: "Loved the tribal village tour." },
    ]);

    const [newReview, setNewReview] = useState({ user: "", rating: 0, comment: "" });

    const addReview = (e) => {
        e.preventDefault();
        if (!newReview.user || !newReview.comment || newReview.rating === 0) return;

        setReviews([...reviews, { ...newReview, id: reviews.length + 1 }]);
        setNewReview({ user: "", rating: 0, comment: "" });
    };

    return (
        <section className="max-w-7xl mx-auto px-6 py-12">
            <h2 className="text-3xl font-bold text-blue-400 mb-8 text-center">Reviews</h2>

            <div className="grid md:grid-cols-2 gap-6 mb-8">
                {reviews.map((r) => (
                    <ReviewCard key={r.id} review={r} />
                ))}
            </div>

            <form
                onSubmit={addReview}
                className="bg-white/10 p-6 rounded-xl shadow-md text-white max-w-md mx-auto flex flex-col gap-3"
            >
                <input
                    type="text"
                    placeholder="Your Name"
                    className="p-2 rounded bg-white/20 border border-white/30"
                    value={newReview.user}
                    onChange={(e) => setNewReview({ ...newReview, user: e.target.value })}
                />
                <input
                    type="number"
                    placeholder="Rating (1-5)"
                    min={1}
                    max={5}
                    className="p-2 rounded bg-white/20 border border-white/30"
                    value={newReview.rating}
                    onChange={(e) => setNewReview({ ...newReview, rating: parseInt(e.target.value) })}
                />
                <textarea
                    placeholder="Your Comment"
                    className="p-2 rounded bg-white/20 border border-white/30"
                    value={newReview.comment}
                    onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
                />
                <button className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg font-semibold transition">
                    Submit Review
                </button>
            </form>
        </section>
    );
}
