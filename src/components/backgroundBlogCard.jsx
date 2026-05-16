const BackgroundBlogCard = ({ imgUrl, title, description }) => {
  return (
    // 1. Changed fixed h-[30vh] to min-h-[35vh] sm:h-[40vh] so content never clips on small devices
    <div className="max-w-7xl rounded-lg border shadow-sm bg-white border-slate-200 shadow-slate-950/5 relative flex min-h-[35vh] sm:h-[40vh] w-full flex-col overflow-hidden text-center">
      {/* Background Image Wrapper */}
      <div className="absolute inset-0 m-0 h-full w-full bg-cover bg-center">
        <img
          className="absolute top-0 left-0 w-full h-full object-cover"
          src={imgUrl}
          alt="Background"
        />
        <div className="absolute inset-0 h-full w-full bg-gradient-to-t from-slate-900/90 via-slate-950/60 to-transparent"></div>
      </div>

      {/* 2. Text Content Container */}
      {/* Changed py-14 to py-6 (small screens) and md:py-12 (larger screens) to preserve bottom-alignment space */}
      <div className="w-full relative mt-auto flex flex-col items-center justify-end px-4 py-6 md:px-12 md:py-12 z-10">
        {/* 3. Changed h4/h6 to formal h2 semantic element with explicitly heavy font weights */}
        <h2 className="font-sans antialiased font-extrabold text-xl sm:text-2xl md:text-3xl lg:text-5xl text-white tracking-tight leading-snug">
          {title}
        </h2>

        {/* Adjusted spacing to prevent text from exploding past bottom boundary limits */}
        <p className="font-sans antialiased font-medium text-sm sm:text-base md:text-lg text-slate-200 mt-2 max-w-xl">
          {description}
        </p>
      </div>
    </div>
  );
};

export default BackgroundBlogCard;
