const ratings = [1, 2, 3, 4, 5]

function Buttons({ rating, setRating }) {
  return (
    <div className="mt-6 flex justify-between gap-2">
      {ratings.map((number) => {
        const isSelected = rating === number

        return (
          <button
            key={number}
            type="button"
            aria-pressed={isSelected}
            onClick={() => setRating(number)}
            className={`aspect-square w-full max-w-[51px] cursor-pointer rounded-full text-sm font-bold transition duration-200 outline-none focus-visible:ring-2 focus-visible:ring-white active:scale-90 sm:text-base ${
              isSelected
                ? 'animate-pop bg-[#FB7413] text-white'
                : 'bg-[#262E38] text-[#969FAD] hover:-translate-y-1 hover:bg-[#7C8798] hover:text-white'
            }`}
          >
            {number}
          </button>
        )
      })}
    </div>
  )
}

export default Buttons
