import { Navbar } from "@/components/sections/Navbar";
import { Hero } from "@/components/sections/Hero";
import { Features } from "@/components/sections/Features";
import { Testimonials } from "@/components/sections/Testimonials";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";
import { WhatsAppFloat } from "@/components/features/WhatsAppFloat";
import { StickyCallBar } from "@/components/features/StickyCallBar";
import { CustomCursor } from "@/components/features/CustomCursor";

function App() {
    return (
        <main className="bg-[#030303] text-white relative noise-bg selection:bg-[#C6A87C] selection:text-black">
            <Navbar />
            <Hero />
            <Features />
            <Testimonials />
            <Contact />
            <Footer />

            {/* Floating Widgets */}
            <WhatsAppFloat />
            <StickyCallBar />
            <CustomCursor />
        </main>
    );
}

export default App;