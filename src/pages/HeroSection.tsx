// import profile_picture from '../assets/media/profile.jpg'
import Button from "../components/Button";

function HeroSection() {
  const isCVLoaded = true;
  return (
    <>
      <section
        id="home"
        className="h-[100dvh] grid sm:grid-rows-2 xl:grid-rows-1 grid-cols-1 xl:grid-cols-4 items-center"
      >
        <div className="lg:col-span-3 flex flex-col gap-3 text-primary">
          <div className="mt-5 sm:mt-0 text-4xl">Hi! I'm</div>
          <h1 className="text-6xl lg:text-8xl text-primary text-nowrap">
            &lt;&gt;<span className="first-letter">N</span>icholas<br/>
            <span className="first-letter">M</span>agi&lt;/&gt;
          </h1>
          <p className="text-4xl">
            &gt; Computer Science Teacher <br/>
            &gt; Software Developer <br/>
            &gt; #S.O.T.A. fan 
          </p>
          <div className="text-xl lg:text-2xl text-[--secondary-color] pb-10">
            Computer Science Undergraduate @ University of Bologna, IT
          </div>
          <div
            className="w-fit"
            data-tooltip-target="tooltip-cv"
            data-tooltip-placement="bottom"
          >
            <a
              className="exclude"
              href={import.meta.env.BASE_URL + "CV-Nicholas-Magi.pdf"}
            >
              <Button
                fa_icon_id="fa-file"
                id="tooltip-cv"
                text="Check my resume"
                isDisabled={!isCVLoaded}
              />
            </a>
            {isCVLoaded ? (
              <></>
            ) : (
              <div
                id={"tooltip-cv"}
                role="tooltip"
                className="absolute z-5 invisible inline-block px-3 py-2 text-sm font-medium text-black bg-yellow-400 rounded-lg shadow-lg opacity-0 tooltip dark:bg-gray-700"
              >
                <i className="fa fa-warning bg-transparent"></i> Not available
                at the moment, check my LinkedIn!
                <div className="tooltip-arrow" data-popper-arrow></div>
              </div>
            )}
          </div>
        </div>
        <div className="order-first xl:order-last flex justify-center pt-[7em] xl:pt-0">
          <div className="relative">
            <img
              className="max-w-64 md:max-w-48 xl:max-w-96 rounded-lg shadow-2xl"
              src="https://github.com/nickolausen.png"
              alt="Profile Picture"
            />
            <img className="mt-5" src="https://raw.githubusercontent.com/Nickolausen/Nickolausen/refs/heads/main/dist/contributions-snake/light.svg"/>
          </div>
        </div>
      </section>
    </>
  );
}

export default HeroSection;
