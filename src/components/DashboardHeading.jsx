/** @format */

const DashboardHeading = ({ title, description }) => {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-outline-variant/50 bg-surface-container-low p-6 sm:p-8">
      <div className="relative z-10 space-y-1.5">
        <h1 className="font-display text-2xl font-semibold tracking-tight text-on-surface sm:text-3xl">
          {title}
        </h1>
        {description && (
          <p className="max-w-2xl font-sans text-xs font-medium leading-relaxed text-on-surface-variant sm:text-sm">
            {description}
          </p>
        )}
      </div>
    </div>
  );
};

export default DashboardHeading;
