import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "@/components/Footer";
export default function Home() {
  return (
    <>
      <Navbar />

      <section className="hero">
        <div className="hero-text">
          <h1>
            Your Mental Wellness,
            <br />
            Our Priority
          </h1>

          <p>
            AI-powered mental health journaling and emotional
            support for students & professionals.
          </p>

          {/* ✅ FIXED */}
          <Link href="/login">
            <button className="btn-primary">Start Free</button>
          </Link>
        </div>

        <div className="hero-image">
          <img src="/doctor1.jpg" alt="mental health" />
        </div>
      </section>
    </>
  );
}
