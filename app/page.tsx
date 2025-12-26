import Layout from "@/components/Layout";
import Projects from "@/components/Projects";

export default function Home() {
  return (
    <Layout>
      <div className="flex items-center justify-center text-center bg-white">
        <div className="bg-cyan-400 p-20 font-bold w-full">Landing Page</div>
      </div>
      <Projects />
    </Layout>
  );
}
