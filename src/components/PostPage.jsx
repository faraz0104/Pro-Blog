import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import posts from '../data/posts.json';

export default function PostPage() {
  const { id } = useParams();
  const post = posts.find((p) => p.id.toString() === id);

  if (!post) {
    return <h2 style={{ padding: "2rem" }}>Post not found</h2>;
  }

  // Pick 3 related posts (excluding current one)
  const related = posts.filter((p) => p.id !== post.id).slice(0, 3);
  useEffect(() => {
  window.scrollTo(0, 0);
}, [id]);

  return (
    <div style={{ padding: "2rem", maxWidth: "800px", margin: "auto" }}>
      {/* SEO */}
      <Helmet>
        <title>{post.title} | Pro Blog</title>
        <meta name="description" content={post.excerpt || post.title} />
      </Helmet>

      <h1 style={{ fontSize: "2.2rem", marginBottom: "0.5rem" }}>{post.title}</h1>
      <p style={{ color: "#6b7280", marginBottom: "1rem" }}>
        <em>{post.date}</em>
      </p>

      <img
        src={post.img}
        alt={post.title}
        style={{
          width: "100%",
          maxHeight: "400px",
          objectFit: "cover",
          borderRadius: "8px",
          marginBottom: "1.5rem",
        }}
      />

      {/* Top Ad */}
      <div
        style={{
          margin: "1rem 0",
          padding: "1rem",
          background: "#f3f4f6",
          textAlign: "center",
          borderRadius: "6px",
        }}
      >
        <ins
          className="adsbygoogle"
          style={{ display: "block" }}
          data-ad-client="ca-pub-XXXXXXXX"
          data-ad-slot="1234567890"
          data-ad-format="auto"
          data-full-width-responsive="true"
        ></ins>
      </div>

      {/* Post Content */}
      <div style={{ marginTop: "1.5rem", lineHeight: "1.8", fontSize: "1.1rem" }}>
        {post.content}
      </div>

      {/* In-content Ad */}
      <div
        style={{
          margin: "2rem 0",
          padding: "1rem",
          background: "#fff7ed",
          textAlign: "center",
          borderRadius: "6px",
        }}
      >
        <ins
          className="adsbygoogle"
          style={{ display: "block" }}
          data-ad-client="ca-pub-XXXXXXXX"
          data-ad-slot="9876543210"
          data-ad-format="auto"
          data-full-width-responsive="true"
        ></ins>
      </div>

      {/* Affiliate CTA */}
      <div
        style={{
          margin: "2rem 0",
          padding: "1.5rem",
          background: "#f0fdf4",
          border: "1px solid #bbf7d0",
          borderRadius: "8px",
          textAlign: "center",
        }}
      >
        <h3>💡 Recommended Tool</h3>
        <p>
          Want to start your own blog? Get hosting + free domain with{" "}
          <a href="https://www.bluehost.com/special/homenew?clickid=T%3Ay2u0R1FxycWLkxnDU9EW%3AqUkpwebUJIzgS2w0&irgwc=1&pb=&irpid=3691523&utm_medium=affiliate&utm_affiliate=&utm_affiliate_sys=IR&siteid=46095038&iradid=795082&utm_source=IR&utm_campaign=sacbizlaw&channelid=P61C46097236S645N0B2A1D0E0000V100&gad_source=1&gad_campaignid=22903482226&gbraid=0AAAABAjX6c-DKnY2UuXuSQrDZfU032mT-&gclid=CjwKCAjwz5nGBhBBEiwA-W6XRIJtA3WkI_K_4yr0eSmK4q8Q_Kd66eHN5TeUljiwUr5ugIaAJEpojxoCfXcQAvD_BwE" target="_blank" rel="noreferrer">
            Bluehost
          </a>{" "}
          (affiliate link).
        </p>
        <a
          href="https://affiliate-link.com"
          target="_blank"
          rel="noreferrer"
          style={{
            display: "inline-block",
            padding: "10px 20px",
            background: "#16a34a",
            color: "white",
            borderRadius: "6px",
            textDecoration: "none",
            fontWeight: "600",
          }}
        >
          Get Hosting Now
        </a>
      </div>

      {/* Related Posts */}
      <h3 style={{ marginTop: "2rem" }}>Related Posts</h3>
      <ul>
        {related.map((r) => (
          <li key={r.id}>
            <Link to={`/post/${r.id}`}>{r.title}</Link>
          </li>
        ))}
      </ul>

      {/* Bottom Ad */}
      <div
        style={{
          margin: "2rem 0",
          padding: "1rem",
          background: "#f3f4f6",
          textAlign: "center",
          borderRadius: "6px",
        }}
      >
        <ins
          className="adsbygoogle"
          style={{ display: "block" }}
          data-ad-client="ca-pub-XXXXXXXX"
          data-ad-slot="1122334455"
          data-ad-format="auto"
          data-full-width-responsive="true"
        ></ins>
      </div>

      <Link to="/" style={{ display: "block", marginTop: "2rem", color: "blue" }}>
        ← Back to Blog
      </Link>
    </div>
  );
}
