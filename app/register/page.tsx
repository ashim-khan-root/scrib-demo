"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { User, Phone, Home, Mail, Lock } from "lucide-react";

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    name: "",
    mobile: "",
    address: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    if (form.password !== form.confirmPassword) {
      setMessage({ type: "error", text: "Passwords do not match" });
      setLoading(false);
      return;
    }

    if (form.password.length < 6) {
      setMessage({ type: "error", text: "Password must be at least 6 characters" });
      setLoading(false);
      return;
    }

    try {
      const { confirmPassword, ...submitData } = form;
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(submitData),
      });

      const data = await res.json();
      setLoading(false);

      if (res.ok) {
        setMessage({ type: "success", text: "✅ Registered successfully! Redirecting..." });
        setTimeout(() => router.push("/login"), 1500);
      } else {
        setMessage({ type: "error", text: data.error || "Registration failed" });
      }
    } catch (error) {
      console.error(error);
      setLoading(false);
      setMessage({ type: "error", text: "Something went wrong" });
    }
  };

  const fields = [
    { name: "name", type: "text", placeholder: "Full Name", icon: User },
    { name: "mobile", type: "tel", placeholder: "Mobile Number", icon: Phone },
    { name: "address", type: "text", placeholder: "Address", icon: Home },
    { name: "email", type: "email", placeholder: "Email Address", icon: Mail },
    { name: "password", type: "password", placeholder: "Password", icon: Lock },
    { name: "confirmPassword", type: "password", placeholder: "Confirm Password", icon: Lock },
  ];

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-100 to-purple-100 p-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md border border-gray-200"
      >
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-2">Create Account</h2>
        <p className="text-gray-500 text-center mb-6">Join us and explore amazing features</p>

        {fields.map(({ name, type, placeholder, icon: Icon }) => (
          <div key={name} className="mb-4">
            <div className="flex items-center bg-gray-50 border border-gray-300 rounded-lg px-3 py-2 focus-within:border-blue-500">
              <Icon className="text-gray-400 w-5 h-5 mr-2" />
              <input
                type={type}
                name={name}
                placeholder={placeholder}
                value={(form as any)[name]}
                onChange={handleChange}
                required
                className="w-full bg-transparent outline-none text-gray-700"
              />
            </div>
          </div>
        ))}

        <button
          type="submit"
          disabled={loading}
          className="w-full p-3 text-white font-semibold rounded-lg bg-gradient-to-r from-blue-500 to-purple-500 hover:opacity-90 transition disabled:opacity-50"
        >
          {loading ? "Registering..." : "Sign Up"}
        </button>

        {loading && (
          <div className="flex justify-center mt-4">
            <div className="animate-spin rounded-full h-6 w-6 border-t-2 border-b-2 border-purple-500"></div>
          </div>
        )}

        {message && (
          <p
            className={`mt-4 text-center text-sm ${
              message.type === "success" ? "text-green-600" : "text-red-600"
            }`}
          >
            {message.text}
          </p>
        )}

        <p className="mt-6 text-sm text-center text-gray-500">
          Already have an account?{" "}
          <span
            onClick={() => router.push("/login")}
            className="text-blue-500 font-semibold cursor-pointer hover:underline"
          >
            Log in
          </span>
        </p>
      </form>
    </div>
  );
}
