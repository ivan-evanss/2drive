
import { useState, type FormEvent } from 'react'
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  CarFront,
  Fuel,
  Headphones,
  MapPin,
  Menu,
  Search,
  Settings2,
  ShieldCheck,
  Users,
  X,
} from 'lucide-react'


const vehicles = [
  {
    id: 1,
    name: 'Mercedes-Benz C-Class',
    category: 'Luxury',
    image: 'https://media.whatcar.com/sites/default/files/image/mercedes-c-class-front-left-dynamic.jpg',
    price: 12000,
    seats: 5,
    transmission: 'Automatic',
    fuel: 'Petrol',
    tag: 'Popular choice',
  },
  {
    id: 2,
    name: 'Range Rover Sport',
    category: 'SUV',
    image: 'https://upload.wikimedia.org/wikipedia/commons/3/3a/2019_Land_Rover_Range_Rover_Sport_HSE_SDV6_3.0_Front.jpg',
    price: 22000,
    seats: 5,
    transmission: 'Automatic',
    fuel: 'Diesel',
    tag: 'Premium SUV',
  },
  {
    id: 3,
    name: 'BMW 5 Series',
    category: 'Executive',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/BMW_5_Series_G30_black_%281%29.jpg?width=1200',
    price: 14500,
    seats: 5,
    transmission: 'Automatic',
    fuel: 'Petrol',
    tag: 'Executive',
  },
  {
    id: 4,
    name: 'Toyota Land Cruiser Prado',
    category: 'SUV',
    image: 'https://kai-and-karo.ams3.cdn.digitaloceanspaces.com/media/vehicles/images/IMG-20251008-WA0009.jpg',
    price: 18000,
    seats: 7,
    transmission: 'Automatic',
    fuel: 'Diesel',
    tag: 'Adventure ready',
  },
  {
    id: 5,
    name: 'Mazda CX-5',
    category: 'SUV',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/2018_Mazda_CX-5_Sport_Nav_Diesel_Automatic_2.2.jpg/960px-2018_Mazda_CX-5_Sport_Nav_Diesel_Automatic_2.2.jpg',
    price: 8500,
    seats: 5,
    transmission: 'Automatic',
    fuel: 'Petrol',
    tag: 'Comfort choice',
  },
  {
    id: 6,
    name: 'Honda Civic',
    category: 'Economy',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/2019_Honda_Civic_LX_sedan%2C_front_left.jpg?width=1200',
    price: 5500,
    seats: 5,
    transmission: 'Automatic',
    fuel: 'Petrol',
    tag: 'City favourite',
  },
  {
    id: 7,
    name: 'Subaru Forester',
    category: 'SUV',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/%2722_Subaru_Forester.jpg?width=1200',
    price: 8000,
    seats: 5,
    transmission: 'Automatic',
    fuel: 'Petrol',
    tag: 'All terrain',
  },
  {
    id: 8,
    name: 'Nissan X-Trail',
    category: 'SUV',
    image: 'https://acroadtrip.blob.core.windows.net/publicaciones-imagenes/Large/nissan/x-trail/mx/RT_PU_9a146a2cc64b4fe3afad0e69ddb2e887.webp',
    price: 7500,
    seats: 5,
    transmission: 'Automatic',
    fuel: 'Petrol',
    tag: 'Family comfort',
  },
  {
    id: 9,
    name: 'Audi A4',
    category: 'Luxury',
    image: 'https://upload.wikimedia.org/wikipedia/commons/d/dc/Audi_A4_40_TFSI_B9_FL_Ibis_White_%281%29_%28cropped%29.jpg',
    price: 13000,
    seats: 5,
    transmission: 'Automatic',
    fuel: 'Petrol',
    tag: 'Refined driving',
  },
  {
    id: 10,
    name: 'Volkswagen Golf',
    category: 'Economy',
    image: 'https://upload.wikimedia.org/wikipedia/commons/5/55/2017_Volkswagen_Golf_%285G_MY18%29_110TSI_Highline_hatchback_%282018-10-12%29.jpg',
    price: 5000,
    seats: 5,
    transmission: 'Automatic',
    fuel: 'Petrol',
    tag: 'Urban driving',
  },
  {
    id: 11,
    name: 'Porsche Cayenne',
    category: 'Luxury',
    image: 'https://prodapi.ncbagroup.com/carduka-prod-images/e18964d2-a3af-4ddd-9e58-9617c7a8f8c7-Porsche%20Cayenne%20WPI-3948%20%281%29.jpeg',
    price: 22000,
    seats: 5,
    transmission: 'Automatic',
    fuel: 'Petrol',
    tag: 'Luxury performance',
  },
  {
    id: 12,
    name: 'Toyota Axio',
    category: 'Economy',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/42/Toyota_Corolla_Axio_%28E160%29_front.JPG/1280px-Toyota_Corolla_Axio_%28E160%29_front.JPG',
    price: 3500,
    seats: 5,
    transmission: 'Automatic',
    fuel: 'Petrol',
    tag: 'Budget friendly',
  },
  {
    id: 13,
    name: 'Lexus RX 350',
    category: 'Luxury',
    image: 'https://www.dubicars.com/images/274f40/wf_1300x760/emirates-gulf-used-cars-llc/8f90d0c2-301f-4931-af1b-9f59e69f7d89.jpg',
    price: 17000,
    seats: 5,
    transmission: 'Automatic',
    fuel: 'Petrol',
    tag: 'Premium comfort',
  },
  {
    id: 14,
    name: 'Mitsubishi Outlander',
    category: 'SUV',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Mitsubishi_Outlander_%282022%29.jpg?width=1200',
    price: 7500,
    seats: 7,
    transmission: 'Automatic',
    fuel: 'Petrol',
    tag: 'Family SUV',
  },
  {
    id: 15,
    name: 'Hyundai Tucson',
    category: 'SUV',
    image: 'https://acj-car.ru/images/statistic/hyundai/tucson/hyundai_tucson_66i47xlba0k4ju__foto_1.jpg',
    price: 7000,
    seats: 5,
    transmission: 'Automatic',
    fuel: 'Petrol',
    tag: 'Modern comfort',
  },
  {
    id: 16,
    name: 'Toyota Corolla',
    category: 'Economy',
    image: 'https://img.autotrader.co.za/25840',
    price: 4500,
    seats: 5,
    transmission: 'Automatic',
    fuel: 'Petrol',
    tag: 'Reliable choice',
  },
  {
    id: 17,
    name: 'Jaguar XF',
    category: 'Executive',
    image: 'https://imgd.aeplcdn.com/640X480/vimages/202604/4503730_71426_1_1776312867861.jpg?fit=true&qp=80',
    price: 16000,
    seats: 5,
    transmission: 'Automatic',
    fuel: 'Petrol',
    tag: 'Executive luxury',
  },
  {
    id: 18,
    name: 'Toyota Harrier',
    category: 'SUV',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/2014_Toyota_Harrier_%28front%29.jpg?width=1200',
    price: 9000,
    seats: 5,
    transmission: 'Automatic',
    fuel: 'Petrol',
    tag: 'Premium crossover',
  },
  {
    id: 19,
    name: 'Mercedes-Benz E-Class',
    category: 'Executive',
    image: 'https://imgd-ct.aeplcdn.com/640X480/vimages/202511/4267753_4209_1_1764420935717.jpg?q=80',
    price: 18000,
    seats: 5,
    transmission: 'Automatic',
    fuel: 'Petrol',
    tag: 'Business class',
  },
  {
    id: 20,
    name: 'Toyota Vitz',
    category: 'Economy',
    image: 'https://ufsauto-jp-bucket-prod.s3.af-south-1.amazonaws.com/uploads/imports/products/BK0507027/product_image-757668093-1752578209.jpg',
    price: 3500,
    seats: 5,
    transmission: 'Automatic',
    fuel: 'Petrol',
    tag: 'Easy city drive',
  },
]

const benefits = [
  {
    icon: ShieldCheck,
    title: 'Trusted and verified',
    description:
      'Every vehicle and owner goes through our verification process for greater peace of mind.',
  },
  {
    icon: WalletIcon,
    title: 'Transparent pricing',
    description:
      'Know what you are paying upfront. No unpleasant surprises at checkout.',
  },
  {
    icon: Headphones,
    title: 'Dedicated support',
    description:
      'Our support team is available to help you throughout your rental experience.',
  },
]

const categories = [
  {
    title: 'Luxury',
    subtitle: 'Travel in sophistication',
    image: 'photo-1563720223185-11003d516935',
  },
  {
    title: 'SUVs',
    subtitle: 'Space for every adventure',
    image: 'photo-1519641471654-76ce0107ad1b',
  },
  {
    title: 'Economy',
    subtitle: 'Smart everyday journeys',
    image: 'photo-1549317661-bd32c8ce0db2',
  },
  {
    title: 'Executive',
    subtitle: 'Arrive with distinction',
    image: 'photo-1555215695-3004980ad54e',
  },
]

function WalletIcon({ size = 24 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="5" width="18" height="15" rx="2" />
      <path d="M3 9h18M16 14h.01" />
      <path d="M7 5V3h11" />
    </svg>
  )
}

function getLocalDate() {
  const date = new Date()
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')

  return `${year}-${month}-${day}`
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [location, setLocation] = useState('Nairobi, Kenya')
  const [pickupDate, setPickupDate] = useState('')
  const [returnDate, setReturnDate] = useState('')
  const [category, setCategory] = useState('All vehicles')
  const [searchMessage, setSearchMessage] = useState('')
  const [showAllCars, setShowAllCars] = useState(false)

  const today = getLocalDate()

  const filteredVehicles =
    category === 'All vehicles'
      ? vehicles
      : vehicles.filter((vehicle) => vehicle.category === category)

  const displayedVehicles = showAllCars
    ? filteredVehicles
    : filteredVehicles.slice(0, 3)

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!location.trim() || !pickupDate || !returnDate) {
      setSearchMessage(
        'Please enter your pickup location and both rental dates.',
      )
      return
    }

    if (pickupDate < today) {
      setSearchMessage('Your pickup date cannot be in the past.')
      return
    }

    if (returnDate <= pickupDate) {
      setSearchMessage('Your return date must be after your pickup date.')
      return
    }

    setSearchMessage(
      `Search details captured for ${location}. Availability checking will be connected to our booking system.`,
    )

    setShowAllCars(true)

    document.getElementById('fleet')?.scrollIntoView({
      behavior: 'smooth',
    })
  }

  function closeMobileMenu() {
    setMenuOpen(false)
  }

  function selectCategory(value: string) {
    setCategory(value)
    setShowAllCars(true)
  }

  return (
    <main className="min-h-screen bg-white text-[#151515]">
      {/* Navigation */}
      <header className="absolute left-0 top-0 z-50 w-full border-b border-white/15">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-5 lg:px-16">
          <a href="#" className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#D6B46A] text-[#101114]">
              <CarFront size={25} strokeWidth={2.2} />
            </div>

            <span className="text-2xl font-bold tracking-tight text-white">
              We<span className="text-[#D6B46A]">Drive</span>
            </span>
          </a>

          <nav className="hidden items-center gap-9 text-sm font-medium text-white/85 md:flex">
            <a href="#" className="transition hover:text-[#D6B46A]">
              Home
            </a>
            <a href="#fleet" className="transition hover:text-[#D6B46A]">
              Our Fleet
            </a>
            <a href="#about" className="transition hover:text-[#D6B46A]">
              About Us
            </a>
            <a href="#contact" className="transition hover:text-[#D6B46A]">
              Contact
            </a>
          </nav>

          <div className="hidden items-center gap-5 md:flex">
            <a
              href="/login"
              className="text-sm font-medium text-white transition hover:text-[#D6B46A]"
            >
              Sign in
            </a>

            <a
              href="#fleet"
              className="rounded-lg bg-[#D6B46A] px-5 py-3 text-sm font-semibold text-[#101114] transition hover:bg-[#e6c982]"
            >
              Explore cars
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-white md:hidden"
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={27} /> : <Menu size={27} />}
          </button>
        </div>

        {menuOpen && (
          <nav className="flex flex-col gap-5 bg-[#101114] px-6 py-7 text-sm text-white md:hidden">
            <a href="#" onClick={closeMobileMenu}>Home</a>
            <a href="#fleet" onClick={closeMobileMenu}>Our Fleet</a>
            <a href="#about" onClick={closeMobileMenu}>About Us</a>
            <a href="#contact" onClick={closeMobileMenu}>Contact</a>
            <a href="/login" onClick={closeMobileMenu}>Sign in</a>
            <a
              href="#fleet"
              onClick={closeMobileMenu}
              className="font-semibold text-[#D6B46A]"
            >
              Explore cars <ArrowRight className="ml-1 inline" size={16} />
            </a>
          </nav>
        )}
      </header>

      {/* Hero */}
      <section className="relative flex min-h-[760px] items-center bg-[#101114] pb-32 pt-32 md:min-h-[790px]">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=2200&q=90')",
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-black/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/20" />

        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 lg:px-16">
          <div className="max-w-3xl">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#D6B46A]/40 bg-black/30 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#E2C47E]">
              <span className="h-2 w-2 rounded-full bg-[#D6B46A]" />
              Premium car rental experience
            </div>

            <h1 className="max-w-3xl text-5xl font-semibold leading-[1.12] tracking-tight text-white sm:text-6xl lg:text-[76px]">
              Your journey.
              <br />
              <span className="text-[#D6B46A]">Your drive.</span>
              <br />
              Your freedom.
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-white/75 md:text-lg">
              Discover exceptional vehicles, effortless bookings and the
              freedom to travel your way. Your next journey starts with WeDrive.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#fleet"
                className="inline-flex items-center gap-3 rounded-lg bg-[#D6B46A] px-7 py-4 text-sm font-bold text-[#101114] transition hover:bg-[#e7cb8b]"
              >
                Explore our fleet <ArrowUpRight size={19} />
              </a>

              <a
                href="#about"
                className="rounded-lg border border-white/40 px-7 py-4 text-sm font-semibold text-white transition hover:border-[#D6B46A] hover:text-[#D6B46A]"
              >
                Discover WeDrive
              </a>
            </div>
          </div>
        </div>

        <div className="absolute bottom-7 right-8 hidden items-center gap-3 text-xs tracking-widest text-white/65 lg:flex">
          <span className="h-px w-12 bg-[#D6B46A]" />
          DRIVE BEYOND IMAGINATION.
        </div>
      </section>

      {/* Search panel */}
      <section className="relative z-20 mx-auto -mt-20 max-w-[1440px] px-5 lg:px-16">
        <form
          onSubmit={handleSearch}
          className="rounded-2xl border border-gray-100 bg-white p-6 shadow-[0_20px_70px_rgba(0,0,0,0.12)] md:p-8"
        >
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#B28C43]">
                Find your perfect ride, enjoy the comfort and freedom of driving.
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight">
                Where would you like to go?
              </h2>
            </div>

            <div className="hidden items-center gap-2 text-sm text-gray-500 sm:flex">
              <ShieldCheck size={18} className="text-[#B28C43]" />
              Simple. Secure. Convenient.
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <div>
              <label htmlFor="location" className="mb-2 block text-xs font-semibold text-gray-600">
                PICKUP LOCATION
              </label>

              <div className="flex h-14 items-center gap-3 rounded-lg border border-gray-200 px-4 focus-within:border-[#C5A35C]">
                <MapPin size={19} className="shrink-0 text-[#B28C43]" />
                <input
                  id="location"
                  value={location}
                  onChange={(event) => setLocation(event.target.value)}
                  placeholder="Enter your location"
                  className="w-full min-w-0 bg-transparent text-sm outline-none"
                />
              </div>
            </div>

            <div>
              <label htmlFor="pickup" className="mb-2 block text-xs font-semibold text-gray-600">
                PICKUP DATE
              </label>

              <div className="flex h-14 items-center gap-3 rounded-lg border border-gray-200 px-4 focus-within:border-[#C5A35C]">
                <CalendarDays size={19} className="shrink-0 text-[#B28C43]" />
                <input
                  id="pickup"
                  type="date"
                  value={pickupDate}
                  min={today}
                  onChange={(event) => {
                    setPickupDate(event.target.value)
                    setSearchMessage('')
                  }}
                  className="w-full min-w-0 bg-transparent text-sm outline-none"
                />
              </div>
            </div>

            <div>
              <label htmlFor="return" className="mb-2 block text-xs font-semibold text-gray-600">
                RETURN DATE
              </label>

              <div className="flex h-14 items-center gap-3 rounded-lg border border-gray-200 px-4 focus-within:border-[#C5A35C]">
                <CalendarDays size={19} className="shrink-0 text-[#B28C43]" />
                <input
                  id="return"
                  type="date"
                  value={returnDate}
                  min={pickupDate || today}
                  onChange={(event) => {
                    setReturnDate(event.target.value)
                    setSearchMessage('')
                  }}
                  className="w-full min-w-0 bg-transparent text-sm outline-none"
                />
              </div>
            </div>

            <div className="flex items-end">
              <button
                type="submit"
                className="flex h-14 w-full items-center justify-center gap-3 rounded-lg bg-[#101114] px-5 text-sm font-bold text-white transition hover:bg-[#292929]"
              >
                <Search size={19} />
                Search vehicles
              </button>
            </div>
          </div>

          {searchMessage && (
            <p role="status" className="mt-4 text-sm text-[#8A6A2E]">
              {searchMessage}
            </p>
          )}
        </form>
      </section>

      {/* Fleet */}
      <section id="fleet" className="scroll-mt-10 px-6 py-24 lg:px-16">
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#B28C43]">
                Explore our collection
              </p>

              <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">
                Find the car that moves you.
              </h2>

              <p className="mt-3 max-w-xl text-sm leading-7 text-gray-500">
                From everyday comfort to extraordinary luxury, discover a
                vehicle that matches your journey.
              </p>
            </div>

            <a
              href="#categories"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#9A7535] transition hover:gap-3"
            >
              Explore categories <ArrowRight size={17} />
            </a>
          </div>

          <div className="mb-8 flex flex-wrap items-center gap-3">
            <span className="mr-2 flex items-center gap-2 text-sm font-medium text-gray-500">
              <Settings2 size={17} />
              Filter:
            </span>

            {['All vehicles', 'Economy', 'SUV', 'Luxury', 'Executive'].map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => selectCategory(item)}
                className={`rounded-full border px-5 py-2.5 text-sm font-medium transition ${
                  category === item
                    ? 'border-[#101114] bg-[#101114] text-white'
                    : 'border-gray-200 text-gray-600 hover:border-[#B28C43]'
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="mb-5 flex items-center justify-between text-sm text-gray-500">
            <span>
              Showing {displayedVehicles.length} of {filteredVehicles.length} vehicles
            </span>
            <span>Prices per day</span>
          </div>

          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {displayedVehicles.map((vehicle) => (
              <article
                key={vehicle.id}
                className="group overflow-hidden rounded-xl border border-gray-100 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative h-64 overflow-hidden bg-gray-100">
                  <img
                    src={vehicle.image}
                    alt={vehicle.name}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    loading="lazy"
                  />

                  <span className="absolute left-4 top-4 rounded-md bg-white/95 px-3 py-2 text-[11px] font-bold uppercase tracking-wider text-[#9A7535]">
                    {vehicle.tag}
                  </span>
                </div>

                <div className="p-6">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-widest text-gray-400">
                        {vehicle.category}
                      </p>

                      <h3 className="mt-2 text-xl font-semibold">
                        {vehicle.name}
                      </h3>
                    </div>

                    <button
                      type="button"
                      aria-label={`View ${vehicle.name}`}
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gray-200 transition hover:border-[#D6B46A] hover:bg-[#D6B46A]"
                    >
                      <ArrowUpRight size={19} />
                    </button>
                  </div>

                  <div className="my-5 flex flex-wrap gap-x-5 gap-y-3 border-y border-gray-100 py-4 text-xs text-gray-500">
                    <span className="flex items-center gap-2">
                      <Users size={16} />
                      {vehicle.seats} Seats
                    </span>

                    <span className="flex items-center gap-2">
                      <Settings2 size={16} />
                      {vehicle.transmission}
                    </span>

                    <span className="flex items-center gap-2">
                      <Fuel size={16} />
                      {vehicle.fuel}
                    </span>
                  </div>

                  {/* Price and permanently visible rental button */}
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <span className="text-2xl font-bold">
                        KSh {vehicle.price.toLocaleString('en-KE')}
                      </span>
                      <span className="ml-1 text-xs text-gray-500">
                        / day
                      </span>
                    </div>

                    <a
                      href="#contact"
                      className="inline-flex shrink-0 items-center justify-center rounded-lg bg-[#101114] px-5 py-3 text-xs font-bold text-white opacity-100 shadow-sm transition hover:bg-[#B28C43]"
                    >
                      Rent this car
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-12 text-center">
            <button
              type="button"
              onClick={() => setShowAllCars(!showAllCars)}
              className="inline-flex items-center gap-3 rounded-lg border border-[#101114] px-7 py-4 text-sm font-semibold transition hover:bg-[#101114] hover:text-white"
            >
              {showAllCars ? 'Show featured vehicles' : 'View all available cars'}
              <ArrowRight size={17} />
            </button>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section id="categories" className="bg-[#F8F7F4] px-6 py-24 lg:px-16">
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-12 text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#B28C43]">
              Something for every journey
            </p>

            <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">
              Explore by category
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-gray-500">
              Whether you need everyday convenience or a statement arrival,
              we've got a vehicle for you.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((item) => (
              <a
                key={item.title}
                href="#fleet"
                onClick={() => {
                  const categoryName = item.title === 'SUVs' ? 'SUV' : item.title
                  selectCategory(categoryName)
                }}
                className="group relative flex h-72 items-end overflow-hidden rounded-xl bg-[#101114]"
              >
                <img
                  src={`https://images.unsplash.com/${item.image}?auto=format&fit=crop&w=800&q=85`}
                  alt={item.title}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />

                <div className="relative z-10 flex w-full items-end justify-between p-6 text-white">
                  <div>
                    <h3 className="text-2xl font-semibold">{item.title}</h3>
                    <p className="mt-2 text-xs text-white/75">{item.subtitle}</p>
                  </div>

                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/50 transition group-hover:border-[#D6B46A] group-hover:bg-[#D6B46A] group-hover:text-black">
                    <ArrowUpRight size={20} />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* About and benefits */}
      <section id="about" className="px-6 py-24 lg:px-16">
        <div className="mx-auto grid max-w-[1440px] items-center gap-16 lg:grid-cols-2">
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1200&q=85"
              alt="Premium vehicle ready for a journey"
              loading="lazy"
              className="h-[480px] w-full rounded-xl object-cover"
            />

            <div className="absolute -bottom-7 right-5 rounded-xl bg-[#101114] p-6 text-white shadow-xl sm:right-[-20px]">
              <p className="text-3xl font-bold text-[#D6B46A]">WeDrive</p>
              <p className="mt-1 text-xs text-white/65">
                Freedom in every journey.
              </p>
            </div>
          </div>

          <div className="lg:pl-8">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#B28C43]">
              The WeDrive difference
            </p>

            <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight md:text-5xl">
              More than a rental.
              <br />
              It's your freedom to move.
            </h2>

            <p className="mt-6 text-sm leading-8 text-gray-500">
              We believe getting behind the wheel should be simple,
              convenient and enjoyable. WeDrive brings customers and trusted
              vehicle owners together through one seamless rental experience.
            </p>

            <div className="mt-9 space-y-7">
              {benefits.map((benefit) => {
                const Icon = benefit.icon

                return (
                  <div key={benefit.title} className="flex gap-5">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#F8F4E9] text-[#A7823F]">
                      <Icon size={23} />
                    </div>

                    <div>
                      <h3 className="font-semibold">{benefit.title}</h3>
                      <p className="mt-2 text-sm leading-6 text-gray-500">
                        {benefit.description}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Car owner CTA */}
      <section className="px-6 pb-24 lg:px-16">
        <div className="relative mx-auto max-w-[1440px] overflow-hidden rounded-2xl bg-[#101114] px-7 py-16 md:px-16 md:py-20">
          <div className="absolute -right-20 -top-32 h-96 w-96 rounded-full border border-[#D6B46A]/20" />
          <div className="absolute -right-8 -top-20 h-72 w-72 rounded-full border border-[#D6B46A]/20" />

          <div className="relative z-10 max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#D6B46A]">
              Join the WeDrive community
            </p>

            <h2 className="mt-5 text-3xl font-semibold leading-tight text-white md:text-5xl">
              Own a car?
              <br />
              Put it to work.
            </h2>

            <p className="mt-5 max-w-lg text-sm leading-7 text-white/65">
              Turn your vehicle into an opportunity. Join our growing
              marketplace, connect with potential renters and manage your
              listings with ease.
            </p>

            <a
              href="/register"
              className="mt-8 inline-flex items-center gap-3 rounded-lg bg-[#D6B46A] px-7 py-4 text-sm font-bold text-[#101114] transition hover:bg-[#e6c982]"
            >
              Become a car owner partner <ArrowRight size={18} />
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-[#101114] px-6 pb-8 pt-16 text-white lg:px-16">
        <div className="mx-auto max-w-[1440px]">
          <div className="grid gap-12 border-b border-white/10 pb-12 md:grid-cols-2 lg:grid-cols-4">
            <div className="lg:col-span-2">
              <a href="#" className="inline-flex items-center gap-2.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#D6B46A] text-[#101114]">
                  <CarFront size={25} />
                </div>

                <span className="text-2xl font-bold">
                  We<span className="text-[#D6B46A]">Drive</span>
                </span>
              </a>

              <p className="mt-5 max-w-sm text-sm leading-7 text-white/55">
                Your journey. Your drive. Your freedom. Discover a better way
                to rent and share exceptional vehicles.
              </p>
            </div>

            <div>
              <h3 className="mb-5 text-sm font-bold">Quick links</h3>

              <ul className="space-y-4 text-sm text-white/55">
                <li><a href="#fleet" className="hover:text-[#D6B46A]">Our fleet</a></li>
                <li><a href="#categories" className="hover:text-[#D6B46A]">Categories</a></li>
                <li><a href="#about" className="hover:text-[#D6B46A]">About us</a></li>
                <li><a href="#contact" className="hover:text-[#D6B46A]">Contact us</a></li>
              </ul>
            </div>

            <div>
              <h3 className="mb-5 text-sm font-bold">Get in touch</h3>

              <ul className="space-y-4 text-sm text-white/55">
                <li>Customer support</li>
                <li>Become a car owner</li>
                <li>Partnership enquiries</li>
                <li>Help centre</li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-4 pt-7 text-xs text-white/40 sm:flex-row">
            <p>© {new Date().getFullYear()} WeDrive. All rights reserved. contact us at evanswekesaa@gmail.com</p>
            <p>Your journey. Your drive.</p>
          </div>
        </div>
      </footer>
    </main>
  )
}

export default App
