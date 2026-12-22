const Footer = () => {
  return (
    <footer className="w-full overflow-hidden bg-[#e2b018] text-neutral-900">
      <div className="px-6 pt-2 md:px-12">

        <div className="mt-10 flex flex-col gap-3 border-t border-neutral-900/25 pt-5 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} The Weekend Project. All rights reserved.</p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="self-start font-semibold underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-neutral-900 sm:self-auto"
          >
            Back to top
          </button>
        </div>
      </div>

      {/* Giant wordmark: SVG stretches it exactly edge to edge on every screen */}
      <svg
        viewBox="0 0 1000 232"
        className="mt-8 block w-full select-none px-2 md:px-4"
        role="img"
        aria-label="Tincher"
      >
        <text
          x="0"
          y="228"
          textLength="1000"
          lengthAdjust="spacingAndGlyphs"
          fill="currentColor"
          fontFamily="'Arial Black', 'Helvetica Neue', Arial, sans-serif"
          fontWeight="900"
          fontSize="300"
        >
          Tincher
        </text>
      </svg>
    </footer>
  );
};

export default Footer;