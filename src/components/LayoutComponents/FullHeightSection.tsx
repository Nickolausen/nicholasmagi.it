export default function FullHeightSection(props: React.PropsWithChildren<React.ComponentProps<"section">>) { 
  const { children, className, ...sectionProps } = props;
  return <section className={className + " fullHeight"} {...sectionProps} >
    { children }
  </section>
}