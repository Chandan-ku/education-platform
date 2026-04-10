"use client";

import { useState } from "react";
import Navbar from "@/components/layout/Navbar";
import Sidebar, { SidebarSection } from "@/components/layout/Sidebar";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import FadeIn from "@/components/animations/FadeIn";
import { submitFee } from "@/lib/api";

const sections: SidebarSection[] = [
  {
    title: "Overview",
    links: [
      { label: "Dashboard", href: "/student/dashboard" },
      { label: "Profile", href: "/student/profile" },
    ],
  },
  {
    title: "Academics",
    links: [
      { label: "Academics", href: "/student/academics" },
      { label: "Courses", href: "/student/courses" },
      { label: "Classes", href: "/student/classes" },
    ],
  },
  {
    title: "Finances",
    links: [{ label: "Fees", href: "/student/fees", badge: "Due" }],
  },
];

export default function FeesPage() {
  const [amount, setAmount] = useState(12500);
  const [method, setMethod] = useState("UPI");
  const [status, setStatus] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handlePay = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus("Processing payment...");
    const res = await submitFee({ studentId: 101, amount, method });
    setStatus(res?.status === "queued" ? "Queued for processing" : "Payment successful");
    setLoading(false);
  };

  return (
    <main>
      <Navbar subdued />
      <div className="page-shell container" style={{ padding: "28px 0" }}>
        <Sidebar sections={sections} title="Student" />

        <div style={{ padding: "0 12px", display: "grid", gap: 16 }}>
          <FadeIn>
            <div className="card" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
              <div>
                <p className="label">Fees</p>
                <h2 style={{ margin: "4px 0 6px" }}>Spring 2026 · Tuition</h2>
                <p style={{ margin: 0, color: "var(--muted)" }}>Pending: ₹12,500 · Due Feb 15</p>
              </div>
              <span className="pill warning">Action needed</span>
            </div>
          </FadeIn>

          <div className="grid-2">
            <Card title="Payment" description="Secure payment window">
              <form onSubmit={handlePay} style={{ display: "grid", gap: 12 }}>
                <div>
                  <label className="label">Amount</label>
                  <input
                    className="input"
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(Number(e.target.value))}
                    min={0}
                    required
                  />
                </div>
                <div>
                  <label className="label">Method</label>
                  <select className="select" value={method} onChange={(e) => setMethod(e.target.value)}>
                    <option>UPI</option>
                    <option>Netbanking</option>
                    <option>Credit Card</option>
                    <option>Debit Card</option>
                  </select>
                </div>
                <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                  <Button type="submit" disabled={loading}>
                    {loading ? "Processing..." : "Pay now"}
                  </Button>
                  {status && <span className="pill info">{status}</span>}
                </div>
              </form>
            </Card>

            <Card title="History" description="Recent transactions">
              <div className="table" style={{ marginTop: 10 }}>
                <table className="table">
                  <thead>
                    <tr>
                      <th>Date</th>
                      <th>Amount</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[{ date: "Jan 12", amount: "₹5,000", status: "Success" }, { date: "Nov 08", amount: "₹10,000", status: "Success" }].map((row) => (
                      <tr key={row.date}>
                        <td>{row.date}</td>
                        <td>{row.amount}</td>
                        <td>
                          <span className="pill success">{row.status}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          </div>

          <Card title="Fee breakdown" description="Tuition + services">
            <div className="table" style={{ marginTop: 10 }}>
              <table className="table">
                <thead>
                  <tr>
                    <th>Item</th>
                    <th>Amount</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {[{ item: "Tuition", amount: "₹10,000", status: "Pending" }, { item: "Lab", amount: "₹1,500", status: "Pending" }, { item: "Library", amount: "₹1,000", status: "Paid" }].map((row) => (
                    <tr key={row.item}>
                      <td>{row.item}</td>
                      <td>{row.amount}</td>
                      <td>
                        <span className={`pill ${row.status === "Paid" ? "success" : "warning"}`}>
                          {row.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      </div>
    </main>
  );
}
