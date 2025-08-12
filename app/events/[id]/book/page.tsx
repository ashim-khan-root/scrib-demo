"use client";

import { useParams, useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { useState, useEffect } from "react";

export default function EventBookingPage() {
  const { id } = useParams();
  const { data: session, status } = useSession();
  const router = useRouter();

  const [tickets, setTickets] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Redirect unauthenticated users to login
  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    }
  }, [status, router]);

  if (status === "loading") {
    return <div className="p-8 text-center">Loading...</div>;
  }

  if (!session) {
    return null;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          eventId: id,
          tickets,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Booking failed");
      }

      alert("Booking successful!");
      router.push("/bookings");
    } catch (err: any) {
      setError(err.message || "Something went wrong");
      alert(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto pt-30 max-w-md">
      <h1 className="text-3xl font-bold mb-4">Book Your Spot for {id}</h1>
      
      {error && (
        <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-lg">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block mb-1 font-medium">Name:</label>
          <input
            type="text"
            value={session.user?.name || ""}
            readOnly
            className="border p-2 w-full rounded bg-gray-50"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">Email:</label>
          <input
            type="email"
            value={session.user?.email || ""}
            readOnly
            className="border p-2 w-full rounded bg-gray-50"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">
            Number of tickets:
          </label>
          <input
            type="number"
            value={tickets}
            min={1}
            max={10}
            className="border p-2 w-full rounded"
            onChange={(e) => setTickets(Math.max(1, Number(e.target.value)))}
            required
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="bg-indigo-600 text-white px-4 py-2 rounded w-full disabled:opacity-50"
        >
          {loading ? "Processing..." : "Confirm Booking"}
        </button>
      </form>
    </div>
  );
}