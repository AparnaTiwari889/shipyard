"use client";

import { useState } from "react";

const reviews = [
  {
    id: 1,
    name: "Aarav",
    rating: 5,
    comment: "Excellent product. Great quality and value!",
  },
  {
    id: 2,
    name: "Priya",
    rating: 4,
    comment: "Really good quality. I am happy with my purchase.",
  },
  {
    id: 3,
    name: "Rahul",
    rating: 5,
    comment: "Amazing experience. Highly recommended!",
  },
];

export default function Reviews() {
  const [showAll, setShowAll] = useState(false);

  const visibleReviews = showAll
    ? reviews
    : reviews.slice(0, 2);

  return (
    <section className="reviews-section">
      <p className="section-label">CUSTOMER FEEDBACK</p>

      <h2>What customers say</h2>

      <p className="reviews-subtitle">
        Experiences from our happy customers.
      </p>

      <div className="reviews-list">
        {visibleReviews.map((review) => (
          <article key={review.id} className="review-card">
            <div className="review-header">
              <h3>{review.name}</h3>

              <span>
                {"★".repeat(review.rating)}
                {"☆".repeat(5 - review.rating)}
              </span>
            </div>

            <p>{review.comment}</p>
          </article>
        ))}
      </div>

      <button
        className="reviews-button"
        onClick={() => setShowAll(!showAll)}
      >
        {showAll ? "Show less" : "View all reviews"}
      </button>
    </section>
  );
}