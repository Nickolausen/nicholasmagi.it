import Footer from "./Footer";
import FullHeightSection from "./FullHeightSection";
import Navbar from "./Navbar";

type Props = {
  children: string | JSX.Element | JSX.Element[];
};

export default function DefaultLayout({ children }: Props) {
  return (
    <>
      <Navbar />
      <main className="px-10 lg:px-[10rem] 2xl:px-[25rem]">
        { children }
      </main>
      <Footer />
    </>
  );
}
