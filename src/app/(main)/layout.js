import Navbar from "@/components/Navbar";

export default function MainLayout({ children }) {
  return (
    <>
    <div className="bg">
      <Navbar />
      {children}
      </div>
    </>
  );
}