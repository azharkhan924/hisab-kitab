import { cn } from "@/lib/utils";
import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { useNavigate } from "react-router-dom";

export const AuthSwitch = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  
  const { login, signup } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      if (isLogin) {
        await login({ email, password });
        navigate("/dashboard");
      } else {
        await signup({ name, email, password });
        setIsLogin(true);
        alert("Signup successful! Please login.");
      }
    } catch (err: any) {
      console.error("Auth error:", err);
      const serverError = err.response?.data?.error;
      const statusText = err.response?.statusText;
      setError(serverError || (statusText ? `Error: ${statusText}` : "Authentication failed. Check if backend is running."));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={cn("flex flex-col items-center gap-4 p-8 rounded-2xl bg-white/80 backdrop-blur-xl shadow-2xl border border-white/20 max-w-md w-full")}>
      <h1 className="text-3xl font-bold text-gray-900">
        {isLogin ? "Welcome Back" : "Create Account"}
      </h1>
      <p className="text-gray-500 text-center mb-4">
        {isLogin 
          ? "Enter your credentials to access your account" 
          : "Join us today and start tracking your expenses"}
      </p>
      
      {error && (
        <div className="w-full p-3 text-sm text-red-600 bg-red-50 border border-red-100 rounded-lg">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="w-full space-y-4">
        {!isLogin && (
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Full Name</label>
            <input 
              required
              type="text" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="John Doe" 
              className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-black outline-none transition-all"
            />
          </div>
        )}
        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Email Address</label>
          <input 
            required
            type="email" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@example.com" 
            className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-black outline-none transition-all"
          />
        </div>
        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Password</label>
          <input 
            required
            type="password" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••" 
            className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-black outline-none transition-all"
          />
        </div>

        <button 
          disabled={loading}
          type="submit"
          className="w-full bg-black text-white py-3 rounded-xl font-bold hover:bg-gray-800 transition-colors mt-4 disabled:opacity-50"
        >
          {loading ? "Please wait..." : (isLogin ? "Sign In" : "Sign Up")}
        </button>
      </form>

      <div className="flex items-center gap-2 text-sm text-gray-600 mt-2">
        <span>{isLogin ? "Don't have an account?" : "Already have an account?"}</span>
        <button 
          type="button"
          onClick={() => {
            setIsLogin(!isLogin);
            setError("");
          }}
          className="font-bold text-black hover:underline"
        >
          {isLogin ? "Sign Up" : "Sign In"}
        </button>
      </div>
    </div>
  );
};

export default AuthSwitch;
