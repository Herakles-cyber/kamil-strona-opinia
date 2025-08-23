import clsx from 'clsx'
import styles from './Button.module.css'

type Props = React.PropsWithChildren<{
  href: string
  target?: '_blank' | '_self'
  rel?: string
  variant?: 'solid' | 'outline'
}>

export default function Button({ href, children, target = '_blank', rel, variant = 'solid' }: Props) {
  const relSafe = target === '_blank' ? 'noopener noreferrer' : undefined
  return (
    <a href={href} target={target} rel={rel ?? relSafe}
       className={clsx(styles.btn, variant === 'outline' && styles.outline)}>
      {children}
    </a>
  )
}
