"use client";

import { useState } from "react";

type Review = { name: string; date: string; dateTime: string; stars: number; quote?: string };

export function TestimonialCarousel({ reviews }: { reviews: Review[] }) {
  const [first, setFirst] = useState(0);
  function move(direction: number) {
    setFirst(index => (index + direction + reviews.length) % reviews.length);
  }
  const ordered = [...reviews.slice(first), ...reviews.slice(0, first)];

  return <div className="testimonial-carousel">
    <ul className="testimonial-cards">
      {ordered.map(review => <li key={review.name}>
        <div className="testimonial-author">
          <span aria-hidden="true">{review.name[0]}</span>
          <div><h3>{review.name}</h3><time dateTime={review.dateTime}>{review.date}</time></div>
        </div>
        <p className="review-stars" aria-label={review.stars + " out of 5 stars"}>{"★".repeat(review.stars) + "☆".repeat(5 - review.stars)}</p>
        {review.quote ? <blockquote>“{review.quote}”</blockquote> : <p className="rating-only">Rating only</p>}
      </li>)}
    </ul>
    <div className="testimonial-controls">
      <button type="button" aria-label="Previous testimonial" onClick={() => move(-1)}>‹</button>
      <span aria-live="polite">{first + 1} / {reviews.length}</span>
      <button type="button" aria-label="Next testimonial" onClick={() => move(1)}>›</button>
    </div>
  </div>;
}
