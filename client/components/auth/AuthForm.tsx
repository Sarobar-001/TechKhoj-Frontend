
"use client";

import Link from "next/link";
import { useState, type FormEvent, type InputHTMLAttributes } from "react";
import AuthLayout from "./AuthLayout";

type Mode = "login" | "register";
type Role = "customer" | "shop";

type FieldProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  name: string;
  wide?: boolean;
};

function Field({ label, name, type = "text", wide, ...props }: FieldProps) {
  const [show, setShow] = useState(false);
  const isPassword = type === "password";

  return (
    <div className={wide ? "sm:col-span-2" : ""}>
      <label
        htmlFor={name}
        className="mb-2 block text-[13px] font-semibold text-slate-700"
      >
        {label} <span className="text-[#dc5555]">*</span>
      </label>

      <div className="relative">
        <input
          id={name}
          name={name}
          type={isPassword && show ? "text" : type}
          required
          className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-slate-800 placeholder:text-slate-400 outline-none transition-all duration-200 hover:border-slate-300 focus:border-[#008577] focus:bg-white focus:ring-4 focus:ring-[#005e54]/10"
          {...props}
        />

        {isPassword && (
          <button
            type="button"
            onClick={() => setShow(!show)}
            aria-label={show ? `Hide ${label}` : `Show ${label}`}
            className="absolute inset-y-0 right-4 text-xs font-semibold text-[#005e54] transition-colors hover:text-[#003f38]"
          >
            {show ? "Hide" : "Show"}
          </button>
        )}
      </div>
    </div>
  );
}

const descriptions = {
  login:
    "Compare live IT hardware prices across local shops, request custom build quotations, and manage store pickup bookings in one place.",
  customer:
    "Create a customer account to compare prices across verified IT shops, request quotations, and book hardware for store pickup.",
  shop:
    "Register your IT retail store to list inventory, respond to customer quotation requests, and manage physical pickup bookings.",
};

const footnotes = {
  login: "Connecting local IT buyers and verified retailers.",
  customer: "20% advance online, 80% paid at physical store collection.",
  shop: "Shop registrations are verified by TechKhoj Admin before going live.",
};

const roles: { id: Role; name: string}[] = [
  { id: "customer", name: "Customer"},
  { id: "shop", name: "Shop Owner"},
];

export default function AuthForm({ mode }: { mode: Mode }) {
  const [role, setRole] = useState<Role>("customer");
  const [error, setError] = useState("");

  const isLogin = mode === "login";
  const isShop = role === "shop";
  const view = isLogin ? "login" : role;

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const data = Object.fromEntries(new FormData(e.currentTarget));

    if (!isLogin && data.password !== data.confirmPassword) {
      setError("Passwords do not match. Please re-enter them.");
      return;
    }

    setError("");

    // TODO: Send this to your API
    console.log({ mode, role, ...data });
  }

  return (
    <AuthLayout description={descriptions[view]} footnote={footnotes[view]}>
      {/* Heading */}
      <div className="mb-6">
        <span className="mb-3 inline-flex items-center gap-2 rounded-full bg-[#e6f4f1] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#005e54]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#008577]" />
          {isLogin ? "Welcome to TechKhoj" : "Join TechKhoj"}
        </span>

        <h2 className="text-2xl font-bold tracking-tight text-[#0b1630] sm:text-[28px]">
          {isLogin
            ? "Welcome Back!"
            : isShop
              ? "Register Your IT Shop"
              : "Create Your Account"}
        </h2>

        <p className="mt-2 text-sm leading-6 text-slate-500">
          {isLogin
            ? "Sign in to continue exploring and comparing IT products."
            : "Choose your account type to get started on TechKhoj."}
        </p>
      </div>

      {/* Role selector */}
      <div className="mb-6 grid grid-cols-2 gap-2 items-center">
        {roles.map((r) => {
          const active = role === r.id;

          return (
            <button
              key={r.id}
              type="button"
              aria-pressed={active}
              onClick={() => {
                setRole(r.id);
                setError("");
              }}
              className={`relative cursor-pointer touch-manipulation select-none rounded-xl border p-3 text-left transition-all duration-200 ${
                active
                  ? "border-[#008577] bg-[#e6f4f1]/70 shadow-sm ring-2 ring-[#005e54]/10"
                  : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50"
              }`}
            >
              <div className="flex items-center justify-between">
                <span
                  className={`text-sm font-bold ${
                    active ? "text-[#005e54]" : "text-slate-700"
                  }`}
                >
                  {r.name}
                </span>

                <span
                  className={`grid h-4 w-4 place-items-center rounded-full border ${
                    active
                      ? "border-[#005e54] bg-[#005e54]"
                      : "border-slate-300 bg-white"
                  }`}
                >
                  {active && (
                    <span className="h-1.5 w-1.5 rounded-full bg-white" />
                  )}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="grid gap-x-4 gap-y-4 sm:grid-cols-2">
        {isLogin ? (
          <>
            <Field
              wide
              label="Email Address"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="Enter your email"
            />

            <Field
              wide
              label="Password"
              name="password"
              type="password"
              autoComplete="current-password"
              placeholder="Enter your password"
            />

            <div className="flex items-center justify-between text-xs sm:col-span-2">
              <label className="flex cursor-pointer items-center gap-2 text-slate-600">
                <input
                  type="checkbox"
                  name="remember"
                  className="h-4 w-4 cursor-pointer  accent-[#005e54]"
                />
                Remember me
              </label>

              <Link
                href="/forgot-password"
                className="font-semibold text-[#005e54] transition-colors hover:text-[#003f38] hover:underline"
              >
                Forgot password?
              </Link>
            </div>
          </>
        ) : (
          <>
            <Field
              key={`fullName-${role}`}
              wide={!isShop}
              label={isShop ? "Owner's Full Name" : "Full Name"}
              name="fullName"
              autoComplete="name"
              placeholder={isShop ? "Enter your name" : "Enter your name"}
            />

            {isShop && (
              <Field
                label="Shop Name"
                name="shopName"
                placeholder="Enter shop name"
              />
            )}

            <Field
              key="email"
              label="Email Address"
              name="email"
              type="email"
              autoComplete="email"
              placeholder={isShop ? "owner@gmail.com" : "don@gmail.com"}
            />

            <Field
              key="phone"
              label="Phone Number"
              name="phone"
              type="tel"
              autoComplete="tel"
              placeholder={isShop ? "+977 9800000000" : "+977 9800000000"}
            />

            {isShop && (
              <Field
                wide
                label="Shop Address"
                name="shopAddress"
                placeholder="Enter your address"
              />
            )}

            <Field
              key="password"
              wide={!isShop}
              label="Password"
              name="password"
              type="password"
              minLength={8}
              autoComplete="new-password"
              placeholder="Minimum 8 characters"
            />

            <Field
              key="confirm"
              wide={!isShop}
              label="Confirm Password"
              name="confirmPassword"
              type="password"
              minLength={8}
              autoComplete="new-password"
              placeholder="Re-enter password"
            />
          </>
        )}

        {/* Error message */}
        {error && (
          <p
            role="alert"
            className="rounded-lg border border-red-100 bg-red-50 px-3 py-2 text-xs font-medium text-red-600 sm:col-span-2"
          >
            {error}
          </p>
        )}

        {/* Submit button */}
        <button
          type="submit"
          className="group cursor-pointer mt-1 flex w-full items-center justify-center gap-2 rounded-xl bg-[#005e54] py-3.5 text-sm font-bold text-white shadow-md shadow-[#005e54]/15 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#00483f] hover:shadow-lg hover:shadow-[#005e54]/20 active:translate-y-0 sm:col-span-2"
        >
          {isLogin ? "Sign In" : "Create Account"}

          <span className="transition-transform duration-200 group-hover:translate-x-1">
            →
          </span>
        </button>
      </form>

      {/* Footer */}
      <div className="mt-6 border-t border-slate-100 pt-5 text-center">
        <p className="text-sm text-slate-500">
          {isLogin
            ? "Don't have an account? "
            : isShop
              ? "Already registered your shop? "
              : "Already have an account? "}

          <Link
            href={isLogin ? "/register" : "/login"}
            className="font-bold text-[#005e54] transition-colors hover:text-[#003f38] hover:underline"
          >
            {isLogin ? "Create one" : "Sign In"}
          </Link>
        </p>

        <p className="mt-4 text-[11px] text-slate-400">
          Secure access to the TechKhoj marketplace.
        </p>
      </div>
    </AuthLayout>
  );
}
