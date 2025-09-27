// src/pages/Login.jsx
import React, { useState } from "react";
import { getAuth, signInWithEmailAndPassword, signInWithPopup, GoogleAuthProvider, FacebookAuthProvider, OAuthProvider } from "firebase/auth";
import { Button } from "./components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./components/ui/card";
import { Input } from "./components/ui/input";
import { Label } from "./components/ui/label";
import { FcGoogle } from "react-icons/fc";
import { FaFacebook, FaMicrosoft } from "react-icons/fa";

const Login = () => {
  const auth = getAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  // Email/Password Login
  const handleEmailLogin = async (e) => {
    e.preventDefault();
    try {
      await signInWithEmailAndPassword(auth, email, password);
      alert("Login successful ✅");
    } catch (err) {
      setError(err.message);
    }
  };

  // Google Login
  const handleGoogleLogin = async () => {
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
      alert("Google login successful ✅");
    } catch (err) {
      setError(err.message);
    }
  };

  // Microsoft Login
  const handleMicrosoftLogin = async () => {
    try {
      const provider = new OAuthProvider("microsoft.com");
      await signInWithPopup(auth, provider);
      alert("Microsoft login successful ✅");
    } catch (err) {
      setError(err.message);
    }
  };

  // Facebook Login
  const handleFacebookLogin = async () => {
    try {
      const provider = new FacebookAuthProvider();
      await signInWithPopup(auth, provider);
      alert("Facebook login successful ✅");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500">
      <Card className="w-full max-w-md shadow-2xl rounded-2xl">
        <CardHeader>
          <CardTitle className="text-2xl font-bold text-center text-gray-800">
            Welcome Back 👋
          </CardTitle>
          <p className="text-center text-gray-500 text-sm">
            Sign in to continue to Smart Bus ETA
          </p>
        </CardHeader>
        <CardContent>
          <form className="space-y-4" onSubmit={handleEmailLogin}>
            <div>
              <Label htmlFor="email">Email</Label>
              <Input
                type="email"
                id="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div>
              <Label htmlFor="password">Password</Label>
              <Input
                type="password"
                id="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            {error && <p className="text-red-500 text-sm">{error}</p>}

            <Button type="submit" className="w-full">
              Login
            </Button>
          </form>

          <div className="flex items-center my-4">
            <div className="flex-grow h-px bg-gray-300"></div>
            <span className="px-2 text-gray-500 text-sm">or</span>
            <div className="flex-grow h-px bg-gray-300"></div>
          </div>

          <div className="space-y-3">
            <Button
              variant="outline"
              className="w-full flex items-center gap-2"
              onClick={handleGoogleLogin}
            >
              <FcGoogle size={20} /> Continue with Google
            </Button>

            <Button
              variant="outline"
              className="w-full flex items-center gap-2"
              onClick={handleMicrosoftLogin}
            >
              <FaMicrosoft size={20} className="text-blue-600" /> Continue with Microsoft
            </Button>

            <Button
              variant="outline"
              className="w-full flex items-center gap-2"
              onClick={handleFacebookLogin}
            >
              <FaFacebook size={20} className="text-blue-500" /> Continue with Facebook
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Login;
