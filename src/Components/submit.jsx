function Submit({ disabled }) {
  return (
    <button
      type="submit"
      disabled={disabled}
      className="mt-6 h-[45px] w-full cursor-pointer rounded-full bg-[#FB7413] text-sm font-bold tracking-[2px] text-white transition duration-200 outline-none hover:bg-white hover:text-[#FB7413] focus-visible:ring-2 focus-visible:ring-white active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-[#FB7413] disabled:hover:text-white disabled:active:scale-100 sm:mt-8"
    >
      SUBMIT
    </button>
  )
}

export default Submit
