import star from '../images/star.svg'

function Information({ children }) {
  return (
    <div className="w-full max-w-[412px] animate-card-in rounded-[15px] bg-radial-[at_top] from-[#232A34] to-[#181E27] p-6 sm:rounded-[30px] sm:p-8">
      <div className="flex size-10 items-center justify-center rounded-full bg-[#262E38] sm:size-12">
        <img src={star} alt="" className="w-3.5 animate-star-in sm:w-4" />
      </div>
      <h1 className="mt-4 text-2xl font-bold text-white sm:mt-7 sm:text-[28px]">
        How did we do?
      </h1>
      <p className="mt-2.5 text-sm leading-[1.6] text-[#969FAD] sm:text-[15px]">
        Please let us know how we did with your support request. All feedback is
        appreciated to help us improve our offering!
      </p>
      {children}
    </div>
  )
}

export default Information
