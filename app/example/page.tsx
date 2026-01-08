"use client"
export const Test = () => {
  return (
    <button
      className="
        inline-flex w-full max-w-xs items-center justify-center rounded-md
        border border-transparent bg-blue-600 px-6 py-3 text-sm font-semibold
        text-white shadow-sm transition-colors duration-200 ease-in-out
        hover:bg-blue-700
        focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:outline-none
        active:scale-95
        disabled:cursor-not-allowed disabled:opacity-50
        sm:w-auto sm:px-8 sm:py-4
        lg:text-base
        xl:px-10 xl:py-5
        dark:bg-blue-500
        dark:hover:bg-blue-600
      "
    >
      Submit
    </button>
  )
}

export default function PrufaPage() {
  return (
    <div>
      Testing a page
      <div
        className="
          flex w-4 flex-col items-center justify-center gap-1 p-4 text-xs/3
          md:h-12 md:w-auto md:flex-row md:gap-4 md:p-0 md:text-sm
          lg:pr-4
        "
      >
        <Test />
      </div>
    </div>
  )
}
