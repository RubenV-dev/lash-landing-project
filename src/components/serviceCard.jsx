const ServiceCard = ({ title, description, type = undefined }) => {
  return (
    <div className=" max-w-7xl mx-auto rounded-lg border overflow-hidden bg-white border-gray-200 shadow-slate-950/5 w-full shadow-sm">
      <div className="rounded-lg border shadow-sm overflow-hidden bg-pink-100 border-gray-200 shadow-slate-950/5 flex h-full w-full flex-row">
        <div className="w-full h-max rounded p-4">
          <small className="font-sans antialiased text-sm mb-4 font-bold uppercase text-slate-600">
            {type && type}
          </small>
          <h5 className="font-sans antialiased font-bold text-lg md:text-xl lg:text-2xl text-current mb-2">
            {title && title}
          </h5>
          <p className="font-sans antialiased text-base mb-8 text-slate-600">
            {description && description}
          </p>
          <p>Price: $XX.XX</p>
          <p>Estimated Time: xx minutes</p>
        </div>
        <img
          className="w-2/5 object-cover"
          src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=80"
          alt="card-image"
        />
      </div>
    </div>
  );
};

export default ServiceCard;
