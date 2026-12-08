import ContactMeCard from "../components/ContactMeCard";
import FullHeightSection from "../components/LayoutComponents/FullHeightSection";
import { MediumView } from "../types/MediumView";

const localResourcePath = (path: string) => import.meta.env.BASE_URL.concat(path)
// icons from: https://www.overflow.design/notion-icons/
function ContactMe() {
  const contacts: Array<{
    medium: MediumView,
    link?: string,
    description?: string,
    badgeText?: string,
    articleProps?: React.ComponentProps<"article">
  }> = [
    {
      medium:
      {
        name: "Instagram",
        iconPath: localResourcePath("imgs/instagram.webp")
      },
      link: "https://www.instagram.com/nicholas.magi/",
    },
    {
      medium: {
        name: "Email",
        iconPath: localResourcePath("imgs/email.webp")
      },
      description: "nicholas[dot]magi24[at]gmail[dot]com",
      badgeText: "Best for generic requests"
    },
    {
      medium: {
        name: "Linkedin",
        iconPath: localResourcePath("imgs/linkedin.webp")
      },
      link: "https://www.linkedin.com/in/nicholas-magi/",
      badgeText: "Best for project proposals"
    },
  ]
  return (
    <>
      <FullHeightSection
        id="contact-me"
        className="pt-20 flex flex-wrap flex-col justify-center"
      >
        <h2 className="text-center text-5xl font-bold uppercase ">
          Let's keep in touch!
        </h2>
        <div className="mt-16 flex flex-col content-center lg:flex-row gap-5 lg:justify-between w-full">
          { contacts.map(contact => <ContactMeCard className="bg-[--nav-bg] hover:shadow-2xl hover:scale-[1.02] transition" key={contact.link ?? contact.medium.name} {...contact}/> )}
        </div>
      </FullHeightSection>
    </>
  );
}

export default ContactMe;
