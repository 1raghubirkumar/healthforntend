import './Skeleton.module.css'

const Skeleton = ({
  width = '100%',
  height = '1rem',
  className = '',
  variant = 'text',
}) => {
  const baseClasses = 'animate-pulse bg-gray-200 rounded'

  const variantClasses = {
    text: '',
    circle: 'rounded-full',
    rectangle: '',
  }

  const style = {
    width,
    height,
  }

  return (
    <div
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
      style={style}
    />
  )
}

export default Skeleton