interface ImagePlaceholderProps {
  label: string;
  className?: string;
}

export const ImagePlaceholder = ({
  label,
  className = "",
}: ImagePlaceholderProps) => (
  <div className={`image-placeholder ${className}`.trim()}>
    <span>{label}</span>
  </div>
);
