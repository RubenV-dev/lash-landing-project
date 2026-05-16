const BackgroundBlogCard = ({ imgUrl, title, description }) => {
  return (
    <div className="max-w-7xl rounded-lg border shadow-sm bg-white border-slate-200 shadow-slate-950/5 relative flex h-[30vh] w-full flex-col items-end justify-center overflow-hidden text-center">
      <div className="p-2">
        <div className="absolute inset-0 m-0 h-full w-full rounded-none bg-cover bg-center">
          <img
            className="absolute top-0  left-0 w-full h-full"
            src={imgUrl}
            alt="Background"
          />
          <div className="absolute inset-0 h-full w-full bg-gradient-to-t from-slate-800/80 via-black/50 to-slate-700/10 dark:from-black/90 dark:via-black/60 dark:to-black/20"></div>
        </div>
      </div>
      <div className="w-full rounded relative bottom-0 flex h-full flex-col items-center justify-end px-6 py-14 md:px-12">
        <h4 className="font-sans antialiased font-bold text-xl md:text-2xl lg:text-5xl text-white">
          {title}
        </h4>
        <h6 className="font-sans antialiased font-bold text-base md:text-lg lg:text-xl my-6 text-white/80">
          {description}
        </h6>
      </div>
    </div>
  );
};

export default BackgroundBlogCard;
