export const SectionTitle: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <h3 className='text-xs font-semibold tracking-wide text-gray-500 uppercase'>
    {children}
  </h3>
)

export const PriceRow: React.FC<{ label: React.ReactNode; value: React.ReactNode }> = ({
  label,
  value,
}) => (
  <div className='flex items-center justify-between text-sm text-gray-700'>
    <span>{label}</span>
    <span>{value}</span>
  </div>
)