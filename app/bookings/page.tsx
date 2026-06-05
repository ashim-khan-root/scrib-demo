"use client";

import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";

type Booking = {
  id: string;
  tickets: number;
  createdAt: string;
  event: {
    title: string;
  };
};

export default function BookingsPage() {
  const { data: session, status } = useSession();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loadingCancel, setLoadingCancel] = useState<string | null>(null);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  useEffect(() => {
    if (status === "authenticated") {
      fetch("/api/bookings")
        .then((res) => res.json())
        .then((data) => {
          if (!data.error) setBookings(data);
          else setBookings([]);
        });
    }
  }, [status]);

  if (status === "loading")
    return (
      <div className="p-6 text-center text-gray-700">Loading your bookings...</div>
    );
  if (status === "unauthenticated")
    return (
      <div className="p-6 text-center text-red-600">
        Please log in to see your bookings.
      </div>
    );

  const handleCancel = async (bookingId: string) => {
    if (!confirm("Are you sure you want to cancel this booking?")) return;

    setLoadingCancel(bookingId);
    setMessage(null);

    try {
      const res = await fetch(`/api/bookings/${bookingId}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Failed to cancel booking");

      setBookings((prev) => prev.filter((b) => b.id !== bookingId));
      setMessage({ type: "success", text: "Booking cancelled successfully" });
    } catch {
      setMessage({ type: "error", text: "Failed to cancel booking" });
    }

    setLoadingCancel(null);
  };

  return (
    <div className="container mx-auto p-6 max-w-4xl">
      <h1 className="text-4xl font-semibold mb-8 text-center">Your Bookings</h1>

      {message && (
        <div className={`mb-4 p-3 rounded-lg text-center ${message.type === "success" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
          {message.text}
        </div>
      )}

      {bookings.length === 0 ? (
        <p className="text-center text-gray-600 text-lg">No bookings found.
        <a href="/" className="text-indigo-600 hover:underline"> Book Now </a></p>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          {bookings.map((b) => (
            <div
              key={b.id}
              className="bg-white rounded-lg shadow-md p-6 flex flex-col justify-between"
            >
              <div>
                <h2 className="text-2xl font-bold mb-2">{b.event.title}</h2>
                <p className="text-gray-700 mb-1">
                  <span className="font-semibold">Tickets:</span> {b.tickets}
                </p>
                <p className="text-gray-600 text-sm">
                  <span className="font-semibold">Booked on:</span>{" "}
                  {new Date(b.createdAt).toLocaleString()}
                </p>
              </div>

              <button
                onClick={() => handleCancel(b.id)}
                disabled={loadingCancel === b.id}
                className={`mt-4 py-2 px-4 rounded font-semibold text-white transition-colors ${
                  loadingCancel === b.id
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-red-600 hover:bg-red-700"
                }`}
              >
                {loadingCancel === b.id ? "Cancelling..." : "Cancel Booking"}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
