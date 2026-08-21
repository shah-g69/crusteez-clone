import useInView from '../hooks/useInView'

export default function AnimatedSection({
  children,
  animation = 'anim-fade-up',
  className = '',
  stagger = false,
  as: Tag = 'div',
  ...props
}) {
  const [ref, isInView] = useInView()

  return (
    <Tag
      ref={ref}
      className={`anim ${animation} ${isInView ? 'visible' : ''} ${stagger ? 'anim-stagger' : ''} ${className}`}
      {...props}
    >
      {children}
    </Tag>
  )
}
