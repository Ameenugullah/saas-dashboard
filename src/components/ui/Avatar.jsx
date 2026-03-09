import { cn, getAvatarColor } from '../../utils/helpers'

export default function Avatar({ name = '', size = 'md', className }) {
  const initials = name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
  const color = getAvatarColor(name)

  const sizeMap = {
    xs:  'w-6 h-6 text-[10px]',
    sm:  'w-7 h-7 text-xs',
    md:  'w-8 h-8 text-xs',
    lg:  'w-10 h-10 text-sm',
    xl:  'w-12 h-12 text-base',
  }

  return (
    <div className={cn(
      'rounded-xl flex items-center justify-center font-bold text-white flex-shrink-0',
      sizeMap[size] || sizeMap.md,
      color,
      className
    )}>
      {initials}
    </div>
  )
}
