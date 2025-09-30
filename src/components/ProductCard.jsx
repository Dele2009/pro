function Productcard({ image, name, description, price }) {
  return (
    <>
      <div className="w-full bg-white border border-gray-200 rounded-xl shadow-lg">
        <img
          src={image}
          alt="Product"
          className="w-full h-48 object-cover object-center"
        />

        <div className="p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-1">{name}</h3>

          <p className="text-sm text-gray-600 mb-4">{description}</p>

          <div className="flex justify-between items-center">
            <span className="text-indigo-600 font-bold text-lg">${price}</span>
            <button onClick={()=> alert(`Clicked ${name}`)} className="px-4 py-2 bg-[#0081A3] text-white text-sm rounded hover:bg-indigo-700 transition">
              Buy Now
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default Productcard;
