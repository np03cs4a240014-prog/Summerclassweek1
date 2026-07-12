import React, { useState } from "react";
function Login() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    remember: false,
  });

  const handleChange = (e) => {
    const { name, value, checked, type } = e.target;

    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
  };

  const styles = {
    container: {
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      height: "100vh",
      background: "linear-gradient(135deg, #6D4C41, #D7CCC8)",
      fontFamily: "Arial, sans-serif",
    },

    card: {
      width: "380px",
      backgroundColor: "#fff",
      padding: "35px",
      borderRadius: "15px",
      boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
      textAlign: "center",
    },

    logo: {
      fontSize: "55px",
      marginBottom: "10px",
    },

    heading: {
      color: "#5D4037",
      marginBottom: "5px",
    },

    subHeading: {
      color: "#777",
      marginBottom: "25px",
    },

    inputGroup: {
      textAlign: "left",
      marginBottom: "18px",
    },

    label: {
      display: "block",
      marginBottom: "8px",
      fontWeight: "bold",
      color: "#444",
    },

    input: {
      width: "100%",
      padding: "12px",
      borderRadius: "8px",
      border: "1px solid #ccc",
      outline: "none",
      fontSize: "15px",
    },

    options: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: "20px",
      fontSize: "14px",
    },

    link: {
      color: "#6D4C41",
      textDecoration: "none",
    },

    button: {
      width: "100%",
      padding: "12px",
      backgroundColor: "#6D4C41",
      color: "white",
      border: "none",
      borderRadius: "8px",
      cursor: "pointer",
      fontSize: "16px",
      fontWeight: "bold",
    },

    signup: {
      marginTop: "20px",
      fontSize: "14px",
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.logo}>📚</div>

        <h2 style={styles.heading}>My Bookshelf</h2>
        <p style={styles.subHeading}>
          Login to access your personal library
        </p>

        <form onSubmit={handleSubmit}>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Email</label>
            <input
              style={styles.input}
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
            />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Password</label>
            <input
              style={styles.input}
              type="password"
              name="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
            />
          </div>

          <div style={styles.options}>
            <label>
              <input
                type="checkbox"
                name="remember"
                checked={formData.remember}
                onChange={handleChange}
              />{" "}
              Remember Me
            </label>

            <a href="#" style={styles.link}>
              Forgot Password?
            </a>
          </div>

          <button style={styles.button} type="submit">
            Login
          </button>
        </form>

        <p style={styles.signup}>
          Don't have an account?{" "}
          <a href="#" style={styles.link}>
            Sign Up
          </a>
        </p>
      </div>
    </div>
  );
}

export default Login;