import { ContactForm } from "@/components/contact-form"
import { Header } from "@/components/header"
import { MandalaDecoration } from "@/components/mandala-decoration"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <div className="relative overflow-hidden">
        <MandalaDecoration position="top-right" />
        <MandalaDecoration position="bottom-left" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left side: Description */}
            <div className="space-y-6">
              <h1 className="text-4xl md:text-5xl font-serif text-foreground text-balance">Join the Story</h1>
              <p className="text-lg text-muted-foreground">Ready to bring your vision to life? Let's talk.</p>
              <div className="space-y-4 text-foreground leading-relaxed">
                <p>
                  Whether you have an idea, a question, or simply want to explore how we can work together, we're just a
                  message away.
                </p>
                <p>Let's catch up over coffee. Great stories always begin with a good conversation.</p>
              </div>
            </div>

            {/* Right side: Form */}
            <div>
              <ContactForm />
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
