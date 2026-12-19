import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";
import { Projects } from "@/components/sections/Projects";

export default function PersonalProjectsPage() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Projects variant="personal" />
      </main>
      <Footer />
    </>
  );
}
