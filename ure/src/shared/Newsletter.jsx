import { useState } from "react";

function Newsletter({ onSubscribe }) {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    if (!onSubscribe) {
      setMessage("Sign-up isn't connected yet.");
      return;
    }
    try {
      await onSubscribe(email);
      setEmail("");
      setMessage("Thank you, you're on the list.");
    } catch {
      setMessage("That didn't go through. Please try again.");
    }
  };

  return (
    <section className="px-6 py-28 text-center text-[#0E0C0A]">
      <div className="mx-auto max-w-md">
        <h2 className="font-['Cormorant_Garamond'] text-3xl">Notes from urè.</h2>
        <p className="mt-3 text-sm leading-relaxed">
          Occasional letters about new pieces, the people who make them and
          what's inspiring us in Abuja.
        </p>

        <form
          onSubmit={submit}
          className="mt-8 flex items-center border-b border-[#0E0C0A] focus-within:border-b-2"
        >
          <label htmlFor="newsletter-email" className="sr-only">
            Email address
          </label>
          <input
            id="newsletter-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Your email address"
            className="min-w-0 flex-1 bg-transparent py-3 text-sm outline-none placeholder:text-[#0E0C0A]/70"
          />
          <button
            type="submit"
            className="px-2 py-3 text-xs uppercase hover:underline"
          >
            Join us
          </button>
        </form>

        <p aria-live="polite" className="mt-3 min-h-5 text-sm">
          {message}
        </p>
      </div>
    </section>
  );
}

export default Newsletter;
