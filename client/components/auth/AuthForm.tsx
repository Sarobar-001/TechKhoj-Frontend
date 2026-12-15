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
      <label htmlFor={name} className="mb-1 block text-xs font-semibold">
        {label} <span className="text-red-600">*</span>
      </label>
      <div className="relative">
        <input
          id={name}
          name={name}
          type={isPassword && show ? "text" : type}
          required
          className={`w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-[#005e54] focus:ring-2 focus:ring-[#005e54]/20 ${isPassword ? "pr-14" : ""}`}
          {...props}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setShow(!show)}
            aria-label={show ? `Hide ${label}` : `Show ${label}`}
            className="absolute inset-y-0 right-3 text-xs font-semibold text-slate-500"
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
    "Create a customer account to compare prices across verified IT shops within 10 km, request quotations, and book hardware for store pickup.",
  shop: "Register your IT retail store to list inventory, respond to 10 km customer quotation requests, and manage physical pickup bookings.",
};

const footnotes = {
  login: "Connecting local IT buyers and verified retailers.",
  customer: "20% advance online, 80% paid at physical store collection.",
  shop: "Shop registrations are verified by TechKhoj Admin before going live.",
};

const roles: { id: Role; name: string; hint: string }[] = [
  { id: "customer", name: "Customer", hint: "Compare & book IT gear" },
  { id: "shop", name: "Shop Owner", hint: "List stock & send quotes" },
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

    // TODO: send this to your API
    console.log({ mode, role, ...data });
  }

  return (
    <AuthLayout description={descriptions[view]} footnote={footnotes[view]}>
      <h2 className="text-2xl font-bold">
        {isLogin ? "Welcome Back!" : isShop ? "Register Your IT Shop" : "Create Your Account"}
      </h2>
      <p className="mt-1 text-sm text-slate-500">
        {isLogin
          ? "Sign in to continue exploring and comparing IT products."
          : "Choose your account type to get started on TechKhoj."}
      </p>

      <div className={`mt-4 grid grid-cols-2 gap-2 ${isLogin ? "rounded-lg bg-slate-100 p-1" : ""}`}>
        {roles.map((r) => {
          const active = role === r.id;
          const style = isLogin
            ? `rounded-md py-2 text-center ${active ? "bg-white shadow-sm" : "text-slate-500"}`
            : `rounded-lg border p-2 text-left ${active ? "border-[#005e54] bg-[#e6f4f1]" : "border-slate-200"}`;

          return (
            <button
              key={r.id}
              type="button"
              aria-pressed={active}
              onClick={() => {
                setRole(r.id);
                setError("");
              }}
              className={`text-xs font-semibold ${style}`}
            >
              {isLogin ? r.name : `Register as ${r.name}`}
              {!isLogin && <span className="block font-normal text-slate-500">{r.hint}</span>}
            </button>
          );
        })}
      </div>

      <form onSubmit={handleSubmit} className="mt-4 grid gap-3 sm:grid-cols-2">
        {isLogin ? (
          <>
            <Field wide label="Email Address" name="email" type="email" autoComplete="email" placeholder="you@techkhoj.local" />
            <Field wide label="Password" name="password" type="password" autoComplete="current-password" placeholder="Enter your password" />
            <div className="flex justify-between text-xs sm:col-span-2">
              <label className="flex items-center gap-2">
                <input type="checkbox" name="remember" className="accent-[#005e54]" />
                Remember me
              </label>
              <Link href="/forgot-password" className="font-semibold text-[#005e54]">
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
              placeholder={isShop ? "e.g., Bikash Thapa" : "e.g., Aarav Shrestha"}
            />
            {isShop && <Field label="Shop Name" name="shopName" placeholder="e.g., Horizon IT Hub" />}
            <Field key="email" label="Email Address" name="email" type="email" autoComplete="email" placeholder={isShop ? "owner@horizonit.local" : "aarav@example.com"} />
            <Field key="phone" label="Phone Number" name="phone" type="tel" autoComplete="tel" placeholder={isShop ? "+977 01-5548290" : "+977 9800000000"} />
            {isShop && <Field wide label="Shop Address" name="shopAddress" placeholder="Putalisadak IT Plaza, Shop 12, Kathmandu" />}
            <Field key="password" wide={!isShop} label="Password" name="password" type="password" minLength={8} autoComplete="new-password" placeholder="Minimum 8 characters" />
            <Field key="confirm" wide={!isShop} label="Confirm Password" name="confirmPassword" type="password" minLength={8} autoComplete="new-password" placeholder="Re-enter password" />
          </>
        )}

        {error && (
          <p role="alert" className="text-sm text-red-600 sm:col-span-2">
            {error}
          </p>
        )}

        <button type="submit" className="rounded-lg bg-[#005e54] py-3 text-sm font-semibold text-white hover:bg-[#00483f] sm:col-span-2">
          {isLogin ? "Sign In" : "Create Account"}
        </button>
      </form>

      <p className="mt-4 border-t border-slate-200 pt-4 text-center text-sm text-slate-500">
        {isLogin ? "Don't have an account? " : isShop ? "Already registered your shop? " : "Already have an account? "}
        <Link href={isLogin ? "/register" : "/login"} className="font-semibold text-[#005e54]">
          {isLogin ? "Create one." : "Sign In"}
        </Link>
      </p>
    </AuthLayout>
  );
}