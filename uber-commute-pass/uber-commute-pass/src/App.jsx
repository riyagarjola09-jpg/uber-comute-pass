import React, { useMemo, useState } from 'react'

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']

// Deterministic mock "prediction" so the demo is stable and doesn't need a backend.
function predictFares(seedLabel) {
  const base = { Mon: 240, Tue: 220, Wed: 260, Thu: 230, Fri: 250 }
  return DAYS.map((day) => ({
    day,
    fare: base[day],
    surge: day === 'Wed' ? '1.2x' : null,
    eta: 22 + (day === 'Wed' ? 6 : 0),
  }))
}

function Logo() {
  return (
    <div className="flex items-center gap-1 select-none">
      <span className="text-white font-bold text-[19px] tracking-tight">Uber</span>
      <span className="text-white/60 font-medium text-[19px]">Commute</span>
    </div>
  )
}

function TopBar({ onBack, showBack }) {
  return (
    <div className="bg-black text-white px-4 py-4 flex items-center gap-3">
      {showBack ? (
        <button
          onClick={onBack}
          aria-label="Go back"
          className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-white/10 transition-colors"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path d="M15 18L9 12L15 6" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      ) : null}
      <Logo />
    </div>
  )
}

function RouteStep({ route, setRoute, onContinue }) {
  return (
    <div className="max-w-md mx-auto w-full px-4 pb-10">
      <h1 className="text-[28px] leading-tight font-bold text-black mt-6 mb-1">
        Set up your commute
      </h1>
      <p className="text-uberGray-600 text-[15px] mb-6">
        Tell us the route you take every week and we'll predict your fares.
      </p>

      {/* Route card — mimics Uber's pickup/dropoff stacked input with the dot+line rail */}
      <div className="bg-uberGray-50 rounded-uber border border-uberGray-200 p-1 mb-5">
        <div className="flex">
          <div className="w-10 flex flex-col items-center pt-4">
            <span className="w-2.5 h-2.5 rounded-full bg-black block" />
            <span className="flex-1 w-px bg-uberGray-400 my-1" />
            <span className="w-2.5 h-2.5 bg-black block" />
          </div>
          <div className="flex-1">
            <input
              className="w-full bg-transparent py-3 pr-3 text-[16px] font-medium text-black placeholder-uberGray-400 border-b border-uberGray-200 focus:outline-none"
              placeholder="From — Home"
              value={route.from}
              onChange={(e) => setRoute({ ...route, from: e.target.value })}
            />
            <input
              className="w-full bg-transparent py-3 pr-3 text-[16px] font-medium text-black placeholder-uberGray-400 focus:outline-none"
              placeholder="To — Office"
              value={route.to}
              onChange={(e) => setRoute({ ...route, to: e.target.value })}
            />
          </div>
        </div>
      </div>

      {/* Days */}
      <p className="text-[13px] font-semibold text-uberGray-600 mb-2 uppercase tracking-wide">
        Days
      </p>
      <div className="flex gap-2 mb-5">
        {DAYS.map((d) => (
          <button
            key={d}
            onClick={() =>
              setRoute({
                ...route,
                days: route.days.includes(d)
                  ? route.days.filter((x) => x !== d)
                  : [...route.days, d],
              })
            }
            className={`flex-1 py-2 rounded-full text-[14px] font-medium border transition-colors ${
              route.days.includes(d)
                ? 'bg-black text-white border-black'
                : 'bg-white text-black border-uberGray-200'
            }`}
          >
            {d}
          </button>
        ))}
      </div>

      {/* Times */}
      <p className="text-[13px] font-semibold text-uberGray-600 mb-2 uppercase tracking-wide">
        Departure times
      </p>
      <div className="flex gap-3 mb-8">
        <div className="flex-1 bg-uberGray-50 rounded-uber border border-uberGray-200 px-3 py-3">
          <p className="text-[11px] text-uberGray-600 mb-0.5">Morning</p>
          <input
            type="time"
            value={route.morning}
            onChange={(e) => setRoute({ ...route, morning: e.target.value })}
            className="bg-transparent text-[16px] font-medium text-black w-full focus:outline-none"
          />
        </div>
        <div className="flex-1 bg-uberGray-50 rounded-uber border border-uberGray-200 px-3 py-3">
          <p className="text-[11px] text-uberGray-600 mb-0.5">Evening</p>
          <input
            type="time"
            value={route.evening}
            onChange={(e) => setRoute({ ...route, evening: e.target.value })}
            className="bg-transparent text-[16px] font-medium text-black w-full focus:outline-none"
          />
        </div>
      </div>

      <button
        onClick={onContinue}
        disabled={!route.from || !route.to || route.days.length === 0}
        className="w-full bg-black text-white font-semibold text-[16px] py-4 rounded-uber disabled:opacity-30 disabled:cursor-not-allowed active:scale-[0.99] transition-transform"
      >
        Predict my weekly fares
      </button>
    </div>
  )
}

function PredictionStep({ route, forecast, total, onContinue }) {
  return (
    <div className="max-w-md mx-auto w-full px-4 pb-10">
      <h1 className="text-[28px] leading-tight font-bold text-black mt-6 mb-1">
        Your weekly commute
      </h1>
      <p className="text-uberGray-600 text-[15px] mb-6">
        {route.from || 'Home'} → {route.to || 'Office'} · {route.days.length} trips/day pair
      </p>

      <div className="rounded-uber border border-uberGray-200 overflow-hidden mb-5">
        {forecast.map((f, i) => (
          <div
            key={f.day}
            className={`flex items-center justify-between px-4 py-3.5 ${
              i !== forecast.length - 1 ? 'border-b border-uberGray-100' : ''
            }`}
          >
            <div className="flex items-center gap-3">
              <span className="w-9 h-9 rounded-full bg-uberGray-50 flex items-center justify-center text-[13px] font-semibold text-black">
                {f.day}
              </span>
              <div>
                <p className="text-[15px] font-medium text-black">
                  {route.morning || '8:30 AM'} · {route.evening || '6:00 PM'}
                </p>
                <p className="text-[12px] text-uberGray-600">
                  ~{f.eta} min{f.surge ? ` · Surge ${f.surge}` : ''}
                </p>
              </div>
            </div>
            <p className="text-[16px] font-semibold text-black">₹{f.fare}</p>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between bg-uberGray-50 rounded-uber px-4 py-4 mb-8">
        <span className="text-[15px] font-medium text-uberGray-600">Expected this week</span>
        <span className="text-[20px] font-bold text-black">₹{total}</span>
      </div>

      <button
        onClick={onContinue}
        className="w-full bg-black text-white font-semibold text-[16px] py-4 rounded-uber active:scale-[0.99] transition-transform"
      >
        See your Commute Pass
      </button>
    </div>
  )
}

function OfferStep({ total, onSubscribe, subscribed }) {
  const passPrice = 999
  const savings = Math.max(total - passPrice, 0)

  return (
    <div className="max-w-md mx-auto w-full px-4 pb-10">
      <h1 className="text-[28px] leading-tight font-bold text-black mt-6 mb-1">
        Ride the same route.
        <br />
        Pay less, every week.
      </h1>
      <p className="text-uberGray-600 text-[15px] mb-6">
        Lock in your fare with a weekly Commute Pass.
      </p>

      <div className="bg-black text-white rounded-uber p-5 mb-5 relative overflow-hidden">
        <div className="flex items-center justify-between mb-4">
          <span className="text-[12px] font-semibold tracking-wide uppercase bg-white/15 px-2.5 py-1 rounded-full">
            Commute Pass
          </span>
          {savings > 0 && (
            <span className="text-[12px] font-semibold text-white/70">
              Save ₹{savings}/week
            </span>
          )}
        </div>
        <p className="text-[13px] text-white/60 mb-1">Pay-per-ride estimate</p>
        <p className="text-[18px] font-medium text-white/70 line-through mb-3">₹{total}/week</p>
        <p className="text-[13px] text-white/60 mb-1">With Commute Pass</p>
        <p className="text-[40px] font-bold leading-none mb-4">
          ₹{passPrice}
          <span className="text-[16px] font-medium text-white/60">/week</span>
        </p>
        <button
          onClick={onSubscribe}
          disabled={subscribed}
          className="w-full bg-white text-black font-semibold text-[16px] py-3.5 rounded-uber disabled:opacity-70 active:scale-[0.99] transition-transform"
        >
          {subscribed ? 'Pass active' : 'Get Commute Pass'}
        </button>
      </div>

      <div className="rounded-uber border border-uberGray-200 divide-y divide-uberGray-100 mb-6">
        {[
          ['Fixed weekly price', 'No surge on your regular route, guaranteed.'],
          ['Same driver preference', "We'll prioritize drivers who know your route."],
          ['Cancel anytime', 'Pause or cancel your pass before next week starts.'],
        ].map(([title, desc]) => (
          <div key={title} className="px-4 py-3.5">
            <p className="text-[15px] font-medium text-black">{title}</p>
            <p className="text-[13px] text-uberGray-600">{desc}</p>
          </div>
        ))}
      </div>

      {subscribed && (
        <div className="bg-uberGray-50 rounded-uber px-4 py-4 text-center">
          <p className="text-[15px] font-medium text-black mb-1">You're all set 🎉</p>
          <p className="text-[13px] text-uberGray-600">
            Your Commute Pass renews every Monday. First ride starts tomorrow.
          </p>
        </div>
      )}
    </div>
  )
}

export default function App() {
  const [step, setStep] = useState(0)
  const [subscribed, setSubscribed] = useState(false)
  const [route, setRoute] = useState({
    from: 'Home',
    to: 'Office',
    days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
    morning: '08:30',
    evening: '18:00',
  })

  const forecast = useMemo(() => predictFares(route), [route.from, route.to, route.days.length])
  const total = useMemo(() => forecast.reduce((sum, f) => sum + f.fare, 0), [forecast])

  const steps = [
    <RouteStep route={route} setRoute={setRoute} onContinue={() => setStep(1)} />,
    <PredictionStep route={route} forecast={forecast} total={total} onContinue={() => setStep(2)} />,
    <OfferStep total={total} subscribed={subscribed} onSubscribe={() => setSubscribed(true)} />,
  ]

  return (
    <div className="min-h-full bg-white font-uber">
      <TopBar showBack={step > 0} onBack={() => setStep((s) => Math.max(0, s - 1))} />
      {steps[step]}
    </div>
  )
}
