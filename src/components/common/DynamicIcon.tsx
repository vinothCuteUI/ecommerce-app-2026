
import * as LucideIcons from "lucide-react";
import type { LucideProps } from "lucide-react";

interface DynamicIconProps extends LucideProps {
  name: string;
}

const DynamicIcon: React.FC<DynamicIconProps> = ({
  name,
  ...props
}) => {
  const icons = LucideIcons as unknown as Record<
    string,
    React.ComponentType<LucideProps>
  >;

  const Icon = icons[
    name.charAt(0).toUpperCase() + name.slice(1)
  ];

  if (!Icon) return null;

  return <Icon {...props} />;
};

export default DynamicIcon;
