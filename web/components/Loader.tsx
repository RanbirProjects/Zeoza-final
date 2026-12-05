// Pure CSS: leaves on its own after about a second, even before JavaScript loads.
export default function Loader() {
  return (
    <div className="loader" aria-hidden="true">
      <div className="loader-mark">
        <span className="loader-glow" />
        <span className="loader-ring" />
        <img src="/logo.png" alt="" width={180} height={73} className="logo-plate w-[180px]" />
      </div>
      <p className="mt-6 px-6 text-center text-sm text-silver">Smarter Recovery. Stronger Relationships. Better Results.</p>
    </div>
  );
}
