import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Box, TextField, Button, MenuItem, Typography } from "@mui/material";
import { useAuth } from "../context/AuthContext";

export default function Register() {
  const { register } = useAuth();
  let navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await register(form);
      console.log("Registered user:", form);
      setForm({
        name: "",
        email: "",
        password: "",
        role: ""
      });
      
      alert("Registration successful!");
      if (form.role === "user") navigate("/jobs-posting");
      else if (form.role === "hr") navigate("/add-job-posting");
    } catch (err) {
      console.error("Registration error:", err);
      alert("Registration failed");
    }
  };

  return (
    <Box
      sx={{
        maxWidth: 400,
        mx: "auto",
        mt: 10,
        p: 4,
        boxShadow: 3,
        borderRadius: 2
      }}
    >
      <Typography variant="h5" mb={2} align="center">
        Register
      </Typography>

      <form onSubmit={handleSubmit}>
        <TextField
          fullWidth
          label="Name"
          name="name"
          value={form.name}
          onChange={handleChange}
          margin="normal"
          required
        />

        <TextField
          fullWidth
          label="Email"
          name="email"
          value={form.email}
          onChange={handleChange}
          margin="normal"
          required
        />

        <TextField
          fullWidth
          label="Password"
          type="password"
          name="password"
          value={form.password}
          onChange={handleChange}
          margin="normal"
          required
        />

        <TextField
          select
          fullWidth
          label="Role"
          name="role"
          value={form.role}
          onChange={handleChange}
          margin="normal"
          required
        >
          <MenuItem value="user">User</MenuItem>
          <MenuItem value="hr">HR</MenuItem>
        </TextField>

        <Button
          type="submit"
          fullWidth
          variant="contained"
          sx={{ mt: 3 }}
        >
          Register
        </Button>
      </form>
    </Box>
  );
}
