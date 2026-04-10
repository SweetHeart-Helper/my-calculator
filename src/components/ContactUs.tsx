import React from "react";

const ContactForm: React.FC = () => {
  const inputStyle: React.CSSProperties = {
    width: "100%",
    padding: "12px",
    marginTop: "8px",
    marginBottom: "16px",
    backgroundColor: "#1e293b",
    border: "1px solid #334155",
    borderRadius: "8px",
    color: "white",
    outline: "none",
    fontSize: "14px",
  };

  return (
    <div style={{ maxWidth: "400px", margin: "0 auto", color: "white" }}>
      <h2 style={{ fontSize: "20px", fontWeight: "bold", marginBottom: "8px" }}>
        Contact Us
      </h2>
      <p style={{ fontSize: "13px", opacity: 0.7, marginBottom: "24px" }}>
        Have a question or feedback? We'd love to hear from you.
      </p>

      {/* ⚠️ your_form_id 부분을 Formspree에서 받은 ID로 꼭 변경하세요 */}
      <form action="https://formspree.io/f/xbdawdnd" method="POST">
        <div>
          <label style={{ fontSize: "12px", fontWeight: "bold" }}>Name</label>
          <input
            type="text"
            name="name"
            style={inputStyle}
            placeholder="Enter your name"
            required
          />
        </div>

        <div>
          <label style={{ fontSize: "12px", fontWeight: "bold" }}>
            Your Email
          </label>
          <input
            type="email"
            name="email"
            style={inputStyle}
            placeholder="email@example.com"
            required
          />
        </div>

        <div>
          <label style={{ fontSize: "12px", fontWeight: "bold" }}>
            Message
          </label>
          <textarea
            name="message"
            style={{ ...inputStyle, minHeight: "120px", resize: "none" }}
            placeholder="How can we help you?"
            required
          />
        </div>

        <button
          type="submit"
          style={{
            backgroundColor: "#007BFF",
            color: "white",
            padding: "14px",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            width: "100%",
            fontWeight: "bold",
            fontSize: "15px",
            marginTop: "10px",
          }}
        >
          Send Message
        </button>
      </form>
    </div>
  );
};

export default ContactForm;
