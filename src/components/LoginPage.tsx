import { Button, TextField, Box } from "@mui/material";
import { useAuth } from "../auth/AuthContext";
import axios from "axios";
import { useState } from "react";

const LoginPage = () => {
  const { login } = useAuth();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      const response = await axios.post("http://localhost:9000/auth/login", {
        username,
        password,
      });

      const token = response.data.token;
      login(token); // ✅ store token in context + localStorage
    } catch (error) {
      console.error("Login failed:", error);
    }
  };

  return (
    <Box sx={{ width: 300, margin: "auto", mt: 10 }}>
      <TextField
        fullWidth
        label="Username"
        margin="normal"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      <TextField
        fullWidth
        label="Password"
        type="password"
        margin="normal"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <Button fullWidth variant="contained" onClick={handleLogin}>
        Login
      </Button>
    </Box>
  );
};

export default LoginPage;
