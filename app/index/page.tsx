import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Build Real Cloud Engineering Systems | Premium DevOps Training',
  description: 'Master AWS & DevOps through real cloud deployments, Kubernetes clusters, CI/CD pipelines, and production-grade projects. Not tutorials. Real engineering.',
};

export default function IndexPage() {
  return (
    <main className="min-h-screen bg-[#0C0C0C] text-foreground overflow-x-hidden">
      <section className="min-h-screen flex items-center justify-center px-4 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-6xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-[#B600A8] via-[#7621B0] to-[#D7E2EA] bg-clip-text text-transparent">
            Build • Deploy • Scale • Automate
          </h1>
          <p className="text-xl text-foreground/70 mb-8 leading-relaxed">
            Master AWS & DevOps through real cloud deployments, Kubernetes clusters, CI/CD pipelines, infrastructure automation, and production-grade projects.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 rounded-xl font-semibold transition-all text-white bg-[#B600A8] hover:bg-[#7621B0]">
              Start Learning →
            </button>
            <button className="px-8 py-4 rounded-xl font-semibold border border-[#D7E2EA] text-foreground hover:border-[#B600A8] transition-colors">
              Download Roadmap
            </button>
          </div>
        </div>
      </section>

      <section className="py-32 px-4 bg-gradient-to-b from-[#0C0C0C] to-[#1A1A1A]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl font-bold text-center mb-16 text-foreground">
            Trusted by Engineering Teams
          </h2>
          <div className="grid md:grid-cols-5 gap-6">
            {[
              { value: '5000+', label: 'Students' },
              { value: '50+', label: 'Real Projects' },
              { value: '100+', label: 'Labs' },
              { value: '92%', label: 'Job Placement' },
              { value: '24/7', label: 'Support' },
            ].map((stat) => (
              <div key={stat.label} className="rounded-2xl border border-[#2A2A2A] bg-[#1A1A1A]/50 backdrop-blur-xl p-8 text-center">
                <p className="text-4xl font-bold bg-gradient-to-r from-[#B600A8] to-[#7621B0] bg-clip-text text-transparent mb-2">
                  {stat.value}
                </p>
                <p className="text-foreground/70">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-32 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl font-bold mb-8 bg-gradient-to-r from-[#D7E2EA] via-[#B600A8] to-[#7621B0] bg-clip-text text-transparent">
            Your 10-Module Learning Journey
          </h2>
          <p className="text-xl text-foreground/60 mb-12">
            From Cloud Fundamentals to Advanced DevSecOps. Each module includes real projects, hands-on labs, and production-grade infrastructure.
          </p>
          <button className="px-8 py-4 rounded-xl font-semibold bg-[#B600A8] text-white hover:bg-[#7621B0] transition-colors">
            Explore Learning Path →
          </button>
        </div>
      </section>

      <section className="py-32 px-4 bg-gradient-to-b from-[#0C0C0C] to-[#1A1A1A]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl font-bold mb-8 text-foreground">
            Build Real Projects
          </h2>
          <p className="text-xl text-foreground/60 mb-12">
            Not toy examples. Production-grade infrastructure projects: CI/CD pipelines, Kubernetes deployments, Terraform automation, monitoring stacks, and more.
          </p>
          <button className="px-8 py-4 rounded-xl font-semibold border border-[#D7E2EA] text-foreground hover:border-[#B600A8] transition-colors">
            View Projects →
          </button>
        </div>
      </section>

      <section className="py-32 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-6xl md:text-7xl font-bold mb-8">
            <span className="block mb-4">Start Your</span>
            <span className="block bg-gradient-to-r from-[#B600A8] via-[#7621B0] to-[#D7E2EA] bg-clip-text text-transparent">
              Cloud Engineering Journey
            </span>
          </h2>
          <p className="text-xl text-foreground/60 mb-12 max-w-2xl mx-auto">
            Join engineers building real cloud systems. Limited spots available for cohort-based training.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 rounded-xl font-semibold bg-[#B600A8] text-white hover:bg-[#7621B0] transition-colors">
              Enroll Now →
            </button>
            <button className="px-8 py-4 rounded-xl font-semibold border border-[#D7E2EA] text-foreground hover:border-[#B600A8] transition-colors">
              Download Syllabus
            </button>
          </div>
          <p className="text-sm text-foreground/50 mt-8">
            Next cohort starts in 2 weeks • 20 weeks intensive • 100% job-ready
          </p>
        </div>
      </section>
    </main>
  );
}
