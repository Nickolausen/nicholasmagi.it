// import profile_picture from '../assets/media/profile.jpg'
import Button from "../components/Button";
import FullHeightSection from "../components/LayoutComponents/FullHeightSection";
import { twJoin } from "tailwind-merge";

function TextPill(props: React.PropsWithChildren<React.ComponentProps<"span">>) {
  const { className, children, ...otherProps} = props
  return <span className={twJoin(className, "w-max rounded-lg -rotate-6 absolute text-xs bg-[--accent-color] text-white px-2 p-1 -bottom-2")} {...otherProps}>
    {children}
  </span>
}

function HeroSection() {
  const isCVLoaded = true;
  return (
    <>
      <FullHeightSection
        id="home"
        className="py-32 xl:py-0 grid xl:grid-rows-1 grid-cols-1 xl:grid-cols-4 items-center"
      >
        <div className="lg:col-span-3 flex flex-col gap-3 text-primary xl:mt-20">
          <div className="mt-5 sm:mt-0 text-4xl">Hi! I'm</div>
          <h1 className="text-6xl lg:text-8xl text-primary text-nowrap">
            <small className="text-4xl">&lt;&gt;</small><span className="first-letter">N</span>icholas<br/>
            <span className="first-letter">M</span>agi<small className="text-4xl">&lt;/&gt;</small>
          </h1>
          <ul className="text-3xl list-none flex flex-col gap-5 lg:gap-1 mt-2">
            <li className="w-fit"><code>:~#</code> <span className="relative">Computer Science Teacher<TextPill className="-right-10">My lovely job</TextPill></span></li>
            <li className="w-fit"><code>:~#</code> <span className="relative">CS & Software Development<TextPill className="-right-14">My strong passion</TextPill></span></li>
            <li className="w-fit"><code>:~#</code> <span className="relative">S.O.T.A.<TextPill className="-right-32">IDK I needed a third item</TextPill></span> fan</li>
          </ul>
          <div className="text-xl lg:text-2xl text-[--secondary-color] mb-8">
            Computer Science Undergraduate @ University of Bologna, IT
          </div>
          <div className="flex gap-3">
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
            <p className="my-auto">or scroll down to find out more <i className="fa fa-arrow-down animate-bounce ms-2"></i></p>
          </div>
        </div>
        <div className="order-first pb-10 xl:pb-0 xl:order-last xl:pt-0 h-full flex flex-col justify-end xl:justify-center">    
          <figure className="relative">
            <img
              className="mx-auto max-w-64 xl:w-full rounded-lg shadow-2xl "
              src="https://github.com/nickolausen.png"
              alt="Profile Picture"
            />
            <figcaption className="border-l-4 border-l-[--accent-color] absolute w-fit left-1/4 sm:left-1/3 md:left-1/2 xl:left-1/3 -bottom-10 xl:-bottom-20 text-xs lg:text-sm  bg-[--nav-bg] p-4 rounded-lg flex flex-col gap-2">
              <blockquote cite="https://genius.com/Caparezza-curiosity-oltre-il-bagliore-lyrics">“La curiosità non è un istinto, è un dovere morale”
              </blockquote>
              <cite className="w-max">Caparezza - Curiosity (oltre il bagliore)</cite>
            </figcaption>
          </figure>
        </div>
      </FullHeightSection>
    </>
  );
}

export default HeroSection;
