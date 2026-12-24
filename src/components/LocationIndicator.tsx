interface LocationIndicatorProps {
  label?: string;
  showOnline?: boolean;
}

export const LocationIndicator = ({ label = 'Bengaluru, India', showOnline = false }: LocationIndicatorProps) => {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
      <span
        aria-hidden="true"
        title={showOnline ? 'Bengaluru Studio & Online Live' : 'Bengaluru Studio'}
        className="tfs-location-dot"
      />
      <span>{label}</span>
    </span>
  );
};

export default LocationIndicator;
