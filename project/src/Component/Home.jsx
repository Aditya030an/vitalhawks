


import React from "react";
import { Link } from "react-router-dom";
const logos = [
  "Saas & Software", "Financial Services ", "Enterprise IT ", "BFSI ", "Management Consultion ",
  "Cybersecurity ", "Healthcare IT ", "Manufacturing ", "Pofessional Services ", "Staffing & Recruiting "
];

export default function Hero() {
  return (
    <>
{/*  HERO SECTION  */}



<section className="relative min-h-screen flex items-center justify-center bg-[#050507] text-white px-6 pt-24">
      
      {/* Subtle Glow Background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(120,80,255,0.15),transparent_60%)]"></div>

      <div className="relative z-10 text-center max-w-4xl mx-auto">
        
        {/* Tag */}
        <div className="inline-flex items-center gap-2 px-4 py-1 mb-6 rounded-full bg-white/5 border border-white/10 text-sm text-gray-300 backdrop-blur-md">
          <span className="w-2 h-2 bg-purple-400 rounded-full"></span>
          Precision B2B decision-maker data
        </div>

        {/* Heading */}
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-light leading-tight tracking-tight">
          <span className="block text-gray-200">
            Stop chasing leads.
          </span>
          <span className="block bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">
            Start closing deals.
          </span>
        </h1>

        {/* Subtext */}
        <p className="mt-6 text-gray-400 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto">
          We build verified contact lists of the exact decision-makers you need —
          so your team spends time selling, not searching.
        </p>

        {/* Buttons */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          
          {/* Primary CTA */}

          <Link
  to="/SampleList"
  className="inline-block px-8 py-3 rounded-xl bg-gradient-to-r from-purple-500 to-indigo-500 text-white font-medium shadow-lg hover:scale-105 transition duration-300"
>
  See a sample list
</Link>
          {/* Secondary CTA */}
          <Link
          to="/contact"
          className="px-8 py-3 rounded-xl border border-white/10 text-gray-300 hover:text-white hover:border-white/30 transition duration-300">
            Book a call 
          </Link>
        </div>
      </div>
    </section>






    <section className="bg-[#050507] text-white px-6 py-24">
      <div className="max-w-7xl mx-auto">

        {/* TRUSTED BY */}
        <div className="mb-20">
          <p className="text-xs tracking-[0.3em] text-purple-400 mb-4">
            TRUSTED BY
          </p>

          <h3 className="text-gray-400 text-lg mb-10">
            350+ B2B teams trust VitalHawks to fill their pipeline with the right people.
          </h3>

          {/* Logos Grid */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
            {logos.map((logo, i) => (
              <div
                key={i}
                className="flex items-center justify-center h-16 rounded-xl 
                bg-white/5 border border-white/10 text-gray-500 
                hover:text-white hover:border-white/20 transition duration-300"
              >
                {logo}
              </div>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 mb-20"></div>




        {/* TESTIMONIALS */}
        <section className="relative py-28 bg-[#050507] text-white px-6 overflow-hidden">

{/* Background Glow */}
<div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-purple-600/20 blur-[120px] rounded-full"></div>

<div className="relative z-10 max-w-6xl mx-auto text-center">

  <p className="text-xs tracking-[0.4em] text-purple-400 mb-4">
    TESTIMONIALS
  </p>

  <h2 className="text-4xl md:text-6xl font-light mb-20 leading-tight">
    Trusted by founders <br /> & marketing leaders
  </h2>

  <div className="grid md:grid-cols-2 gap-12">

    {/* Card 1 */}
    <div className="group relative rounded-2xl p-[1px] animated-border hover:scale-[1.03] transition duration-500">

      <div className="relative p-8 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 h-full shadow-[0_0_40px_rgba(120,80,255,0.15)]">

        {/* Quote */}
        <span className="text-purple-400 text-5xl opacity-30 absolute top-6 left-6">“</span>

        <p className="text-gray-300 mt-10 leading-relaxed text-lg">
          As a founder of a mid-sized B2B services company, this solution completely transformed our outbound strategy. We saw consistent growth within weeks.
        </p>

        {/* Result Badge */}
        <div className="mt-8 px-4 py-2 rounded-lg bg-gradient-to-r from-green-500/20 to-green-400/10 text-green-400 text-sm border border-green-500/20 w-fit">
          +52.3% outreach success rate
        </div>

        {/* Profile */}
        <div className="flex items-center gap-4 mt-8">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-indigo-500"></div>
          <div>
            <p className="text-sm font-medium">Rahul Mehta</p>
            <p className="text-xs text-gray-400">Founder, SaaSCo</p>
          </div>
        </div>

      </div>
    </div>

    {/* Card 2 */}
    <div className="group relative rounded-2xl p-[1px] animated-border hover:scale-[1.03] transition duration-500">

      <div className="relative p-8 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 h-full shadow-[0_0_40px_rgba(120,80,255,0.15)]">

        <span className="text-purple-400 text-5xl opacity-30 absolute top-6 left-6">“</span>

        <p className="text-gray-300 mt-10 leading-relaxed text-lg">
          As Head of Marketing, we needed predictable lead generation. This platform delivered measurable ROI and high-quality meetings.
        </p>

        <div className="mt-8 px-4 py-2 rounded-lg bg-gradient-to-r from-green-500/20 to-green-400/10 text-green-400 text-sm border border-green-500/20 w-fit">
          +41.9% meetings booked
        </div>

        <div className="flex items-center gap-4 mt-8">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-indigo-500"></div>
          <div>
            <p className="text-sm font-medium">Sneha Kapoor</p>
            <p className="text-xs text-gray-400">Head of Marketing</p>
          </div>
        </div>

      </div>
    </div>

  </div>
</div>
</section>


        
      </div>



    </section>





    <section className="bg-[#050507] text-white px-6 py-28">
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <p className="text-xs tracking-[0.3em] text-purple-400 mb-4">
          CASE STUDIES
        </p>

        <h2 className="text-4xl md:text-6xl font-light mb-16">
          Real outcomes from our clients
        </h2>

        {/* Cards */}
        <div className="grid md:grid-cols-2 gap-10">

          {/* CARD 1 */}
          <div className="p-10 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md">
            
            <p className="text-xs tracking-[0.2em] text-gray-500 mb-4">
              CASE STUDY 01
            </p>

            <h3 className="text-2xl md:text-3xl font-medium text-gray-200 mb-6">
              How a B2B founder cut through the noise and reached the C-suite in 24 hours
            </h3>

            <p className="text-gray-400 leading-relaxed mb-8">
              A mid-sized B2B services founder was burning time on generic outreach with no access to real decision-makers. VitalHawks built a targeted list of CFOs, CIOs, and HR leads — delivered in 24 hours. The result was immediate and measurable.
            </p>

            {/* Metrics */}
            <div className="flex flex-wrap gap-4">
              {[
                { value: "50%", label: "Response rate lift" },
                { value: "30%", label: "Pipeline growth" },
                { value: "24h", label: "List delivered" }
              ].map((item, i) => (
                <div
                  key={i}
                  className="px-5 py-4 rounded-xl bg-white/5 border border-white/10 min-w-[110px]"
                >
                  <p className="text-xl font-semibold text-white">
                    {item.value}
                  </p>
                  <p className="text-xs text-gray-400 mt-1">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* CARD 2 */}
          <div className="p-10 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md">
            
            <p className="text-xs tracking-[0.2em] text-gray-500 mb-4">
              CASE STUDY 02
            </p>

            <h3 className="text-2xl md:text-3xl font-medium text-gray-200 mb-6">
              The CFO list that paid for itself 8.4 times over
            </h3>

            <p className="text-gray-400 leading-relaxed mb-8">
              The Head of Marketing at a financial services company needed exact CFO and co-founder contacts to fuel a high-stakes outbound campaign. VitalHawks delivered a verified, role-specific list within 48 hours — and the numbers spoke for themselves.
            </p>

            {/* Metrics */}
            <div className="flex flex-wrap gap-4">
              {[
                { value: "8.4x", label: "Revenue increase" },
                { value: "48h", label: "Turnaround time" },
                { value: "100%", label: "Verified contacts" }
              ].map((item, i) => (
                <div
                  key={i}
                  className="px-5 py-4 rounded-xl bg-white/5 border border-white/10 min-w-[110px]"
                >
                  <p className="text-xl font-semibold text-white">
                    {item.value}
                  </p>
                  <p className="text-xs text-gray-400 mt-1">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>






    <section className="bg-[#050507] px-6 py-24">
      <div className="max-w-7xl mx-auto">

        <div className="relative rounded-3xl border border-white/10 bg-gradient-to-br from-[#0b0b12] to-[#0a0a10] p-10 md:p-16 flex flex-col md:flex-row items-start md:items-center justify-between gap-10 overflow-hidden">
          
          {/* Subtle Glow */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_right,rgba(120,80,255,0.15),transparent_60%)]"></div>

          {/* LEFT CONTENT */}
          <div className="relative z-10 max-w-xl">
            <h2 className="text-3xl md:text-5xl font-light text-gray-200 leading-tight">
              Ready to talk to the right people?
            </h2>

            <p className="mt-4 text-gray-400 text-lg leading-relaxed">
              Two questions, one call. We'll have your list ready before you hang up. 
              No contracts, no fluff — just the contacts you need to close.
            </p>
          </div>

          {/* RIGHT BUTTON */}
          <div className="relative z-10">

          <Link
          to="/contact"
          className="px-10 py-4 rounded-xl bg-gradient-to-r from-purple-500 to-indigo-500 text-white text-lg font-medium shadow-lg hover:scale-105 transition duration-300">
            Book a call 
          </Link>


          </div>

        </div>
      </div>
    </section>
    </>
  );
}