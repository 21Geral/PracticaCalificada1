export default function Header() {
  return (
    <header className="relative flex-col justify-center ">
      <div className="flex justify-end m-4 md:m-8">
        <svg className="size-16 " xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M21.752 15.002A9.72 9.72 0 0 1 18 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 0 0 3 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 0 0 9.002-5.998Z"
          />
        </svg>
      </div>
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:gap-5 px-6 md:px-16">
        <h1 className="text-4xl font-bold font-serif mx-10">The creative crew</h1>
        <div className="flex flex-col justify-center mx-16 my-6">
          <h2 className="font-bold text-2xl ">Who we are</h2>
          <p className="text-lg ">We are team of creatively diverse. driven. innovative individuals working in various locations from the world</p>
        </div>
      </div>
    </header>
  );
}
