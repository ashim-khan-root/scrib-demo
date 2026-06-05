"use client";

import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";

type Order = {
  id: string;
  ticketId: string;
  ticketName: string;
  ticketPrice: string;
  createdAt: string;
};

export default function OrdersPage() {
  const { data: session, status } = useSession();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loadingCancel, setLoadingCancel] = useState<string | null>(null);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  useEffect(() => {
    if (status === "authenticated") {
      setLoading(true);
      fetch("/api/orders")
        .then((res) => res.json())
        .then((data) => {
          if (!data.error) {
            setOrders(data);
          } else {
            setOrders([]);
            setError(data.error);
          }
        })
        .catch(() => setError("Failed to fetch orders"))
        .finally(() => setLoading(false));
    }
  }, [status]);

  async function handleCancel(orderId: string) {
    if (!confirm("Are you sure you want to cancel this order?")) return;

    setLoadingCancel(orderId);
    setMessage(null);

    try {
      const res = await fetch(`/api/orders/${orderId}`, {
        method: "DELETE",
      });
      const data = await res.json();

      if (res.ok) {
        setOrders((prev) => prev.filter((o) => o.id !== orderId));
        setMessage({ type: "success", text: "Order cancelled successfully" });
      } else {
        setMessage({ type: "error", text: `Failed to cancel order: ${data.error || "Unknown error"}` });
      }
    } catch {
      setMessage({ type: "error", text: "Failed to cancel order" });
    }

    setLoadingCancel(null);
  }

  if (status === "loading") return <p className="p-6">Loading...</p>;
  if (status === "unauthenticated") return <p className="p-6">Please log in to see your orders.</p>;

  return (
    <div className="container mx-auto p-6 pt-24">
      <h1 className="text-3xl font-bold mb-6">My Orders</h1>

      {loading && <p>Loading orders...</p>}

      {error && <p className="text-red-600 mb-4">{error}</p>}

      {!loading && orders.length === 0 && <p>No orders found.</p>}

      {message && (
        <div className={`mb-4 p-3 rounded-lg text-center ${message.type === "success" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
          {message.text}
        </div>
      )}

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {orders.map((order) => (
          <div key={order.id} className="border rounded-lg p-4 shadow hover:shadow-lg transition">
            <h2 className="text-xl font-semibold mb-2">{order.ticketName}</h2>
            <p className="mb-1">Ticket ID: {order.ticketId}</p>
            <p className="mb-2 font-semibold">${order.ticketPrice}</p>
            <p className="text-gray-600 mb-4">
              Ordered on: {new Date(order.createdAt).toLocaleString()}
            </p>
            <button
              onClick={() => handleCancel(order.id)}
              disabled={loadingCancel === order.id}
              className={`px-4 py-2 rounded font-semibold text-white transition-colors ${
                loadingCancel === order.id
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-red-500 hover:bg-red-600"
              }`}
            >
              {loadingCancel === order.id ? "Cancelling..." : "Cancel Order"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
