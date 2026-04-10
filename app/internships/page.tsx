import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Card from "@/components/ui/Card";
import FadeIn from "@/components/animations/FadeIn";

const internships = [
  { role: "Frontend Engineer Intern", company: "InnovaTech", stipend: "₹35k / mo", mode: "Hybrid", deadline: "Feb 20" },
  { role: "Data Analyst Intern", company: "FinSight", stipend: "₹30k / mo", mode: "Remote", deadline: "Feb 25" },
  { role: "Product Intern", company: "Northstar", stipend: "₹25k / mo", mode: "Onsite", deadline: "Mar 02" },
];

export default function InternshipsPage() {
  return (
    <main>
      <Navbar />
      <section className="container" style={{ padding: "42px 0", display: "grid", gap: 18 }}>
        <div className="section-title" style={{ justifyContent: "space-between" }}>
          <span className="badge-dot" />
          <h1 style={{ margin: 0 }}>Internships</h1>
          <span className="pill info">Curated for you</span>
        </div>

        <div className="card-grid">
          {internships.map((item, idx) => (
            <FadeIn key={item.role} delay={idx * 60}>
              <Card
                title={`${item.role}`}
                description={`${item.company} · ${item.mode}`}
                action={<span className="pill status">Deadline: {item.deadline}</span>}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 12 }}>
                  <span className="pill success">{item.stipend}</span>
                  <a className="btn primary sm" href="#">Apply</a>
                </div>
              </Card>
            </FadeIn>
          ))}
        </div>
      </section>
      <Footer />
    </main>
  );
}
