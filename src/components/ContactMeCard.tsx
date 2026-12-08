import { MediumView } from "../types/MediumView";
import styles from "./ContactMeCard.module.css";

type ContactMeCardProps = {
  medium: MediumView
  link?: string
  description?: string
  badgeText?: string
} & React.ComponentProps<"article">

export default function ContactMeCard(props: ContactMeCardProps) {
  const { medium, link, description, badgeText, className, ...articleProps } = props; 
  return <article {...articleProps} className={className + " rounded-lg p-10 grow relative border-2 border-[--accent-color]"}>
    { badgeText && <span className="text-white absolute -top-2 -left-2 rounded bg-[--accent-color] shadow-[4px_4px_0px_var(--accent-color-darker)] p-1 px-2">{badgeText}</span> }
    <img className={styles.mediumIcon + " mx-auto"} src={medium.iconPath} alt={medium.name + "'s icon"} />
    <h4 className="text-center mt-5 text-2xl">
      {link !== undefined ? <a href={link} target="_blank">{medium.name}</a> : medium.name }
    </h4>
    <p className="text-center pt-2 text-sm">
      { description }
    </p>
  </article>
}