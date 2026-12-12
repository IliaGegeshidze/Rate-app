import illustration from '../images/illustration-thank-you.svg'

function Thankyou({ rating }) {
  return (
    <div
      role="status"
      className="w-full max-w-[412px] animate-card-in rounded-[15px] bg-radial-[at_top] from-[#232A34] to-[#181E27] px-6 py-8 text-center sm:rounded-[30px] sm:p-8"
    >
      <img src={illustration} alt="" className="mx-auto w-36 animate-pop sm:w-40" />
      <p className="mx-auto mt-6 w-fit rounded-full bg-[#262E38] px-4 py-1.5 text-sm text-[#FB7413] sm:mt-8">
        You selected {rating} out of 5
      </p>
      <h2 className="mt-6 text-2xl font-bold text-white sm:mt-8 sm:text-[28px]">
        Thank you!
      </h2>
      <p className="mt-2.5 text-sm leading-[1.6] text-[#969FAD] sm:text-[15px]">
        We appreciate you taking the time to give a rating. If you ever need
        more support, don’t hesitate to get in touch!
      </p>
    </div>
  )
}

export default Thankyou
