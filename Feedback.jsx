import { useState, useEffect, useRef } from 'react';

function Feedback() {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [comment, setComment] = useState('');
  const [feeling, setFeeling] = useState('');
  const [prevFeedback, setPrevFeedback] = useState(null);
  const commentRef = useRef(null);

  const insertEmoji = (emoji) => {
    if (!commentRef.current) {
      setComment((prev) => prev + emoji);
      return;
    }

    const textarea = commentRef.current;
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const value = comment.substring(0, start) + emoji + comment.substring(end);
    setComment(value);

    requestAnimationFrame(() => {
      textarea.focus();
      const position = start + emoji.length;
      textarea.setSelectionRange(position, position);
    });
  };

  useEffect(() => {
    try {
      const raw = localStorage.getItem('aroshi_feedback');
      if (raw) {
        const data = JSON.parse(raw);
        if (data && data.rating) {
          // store previous feedback for reference but do NOT prefill the form
          setPrevFeedback(data);
        }
      }
    } catch (e) {
      // ignore
    }
  }, []);

  const handleSubmit = async () => {
    if (rating > 0) {
      const payload = { rating, comment, feeling };

      // attempt to POST to local API
      try {
        const res = await fetch('http://localhost:4000/feedback', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        if (res.ok) {
          // also save locally as a fallback
          try { localStorage.setItem('aroshi_feedback', JSON.stringify({ ...payload, submittedAt: new Date().toISOString() })); } catch (e) {}
          setSubmitted(true);
          return;
        }
      } catch (e) {
        // network error — fall back to localStorage
      }

      try {
        localStorage.setItem('aroshi_feedback', JSON.stringify({ ...payload, submittedAt: new Date().toISOString() }));
      } catch (e) {
        // ignore storage errors
      }
      setSubmitted(true);
    }
  };

  return (
    <section id="feedback" className="section">
      <div className="section-card">
        <h3 className="section-title">What Our Guests Say</h3>
        <p className="quote">“The best coffee in town!”</p>

        <div className="rating-card" style={{ marginTop: '1rem' }}>
          <strong>Rate us</strong>
          <div className="stars" style={{ marginTop: '8px' }}>
            {[1, 2, 3, 4, 5].map((i) => (
              <button
                key={i}
                type="button"
                className={"star " + ((hover || rating) >= i ? 'selected' : '')}
                onClick={() => setRating(i)}
                onMouseEnter={() => setHover(i)}
                onMouseLeave={() => setHover(0)}
                aria-label={`${i} star`}
              >
                ★
              </button>
            ))}
          </div>

          {rating > 0 && !submitted && (
            <>
              <div className="emoji-picker" style={{ marginTop: '10px' }}>
                <span>How did the coffee feel?</span>
                <div className="emoji-row">
                  {[
                    { icon: '😋', label: 'Delicious' },
                    { icon: '😊', label: 'Great' },
                    { icon: '🙂', label: 'Nice' },
                    { icon: '😐', label: 'Okay' },
                    { icon: '😕', label: 'Could be better' },
                  ].map((option) => (
                    <button
                      key={option.label}
                      type="button"
                      className={"emoji-btn " + (feeling === option.label ? 'selected' : '')}
                      onClick={() => setFeeling(option.label)}
                      aria-label={option.label}
                    >
                      {option.icon}
                    </button>
                  ))}
                </div>
              </div>
              <div className="comment-box" style={{ marginTop: '8px' }}>
                <div className="emoji-inline-row">
                  {['☕', '😍', '😋', '😊', '😐', '😕', '💯'].map((emoji) => (
                    <button
                      key={emoji}
                      type="button"
                      className="emoji-inline-btn"
                      onClick={() => insertEmoji(emoji)}
                      aria-label={`Insert ${emoji}`}
                    >
                      {emoji}
                    </button>
                  ))}
                </div>
                <textarea
                  ref={commentRef}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Tell us about the coffee and service (optional)"
                  rows={3}
                />
              </div>
            </>
          )}

          <div style={{ marginTop: '8px' }}>
            <button className="btn btn-primary" onClick={handleSubmit} disabled={rating === 0}>Submit</button>
            {submitted && (
              <span style={{ marginLeft: '8px', color: '#1f7a3a', fontWeight: 700 }}>
                Thanks! You rated {rating}★{feeling ? ` — ${feeling}` : ''}{comment ? ` — "${comment}"` : ''}
              </span>
            )}
          </div>
        </div>

        <div className="reviews-grid" style={{ marginTop: '1rem' }}>
          <div className="review-card">
            <p className="review-text">"Absolutely love their latte — creamy, perfectly balanced, and so flavorful. Best cup I've had in ages."</p>
            <div className="review-meta">— Maya, regular</div>
          </div>

          <div className="review-card">
            <p className="review-text">"The coffee looks beautiful and tastes even better. Great crema and presentation — tastes as good as it looks."</p>
            <div className="review-meta">— Liam, coffee lover</div>
          </div>

          <div className="review-card">
            <p className="review-text">"Super tasty espresso — rich, bold, and unforgettable. The shop is cozy and the coffee is tastier than anywhere else."</p>
            <div className="review-meta">— Priya, foodie</div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Feedback;
