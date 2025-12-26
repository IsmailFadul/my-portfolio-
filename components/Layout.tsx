import Footer from "./Footer";
import Header from "./Header";
import { ReactNode } from "react";

type LayoutProps = {
  children: ReactNode;
};
export default function Layout({ children }: LayoutProps) {
  return (
    <>
     <Header />
    <div>
      {children}
    </div>
    <Footer />
    </>
  );
}


