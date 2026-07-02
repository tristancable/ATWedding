"use client";

import Nav from "@/components/Nav";
import Select from "@/components/Select";
import { useState } from "react";

const DINNER_OPTIONS = [
  "Bruschetta Chicken with seasonal veggie and mashed potatoes",
  "Glazed Old Town Ham with seasonal veggie and mashed potatoes",
];

type Guest = {
  firstName: string;
  lastName: string;
  dinnerChoice: string;
};

const emptyGuest: Guest = { firstName: "", lastName: "", dinnerChoice: "" };

export default function RsvpPage() {
  const [guestCount, setGuestCount] = useState(1);
  const [guests, setGuests] = useState<Guest[]>([{ ...emptyGuest }]);
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");

  function handleGuestCountChange(count: number) {
    setGuestCount(count);
    setGuests((prev) => {
      const next = [...prev];
      while (next.length < count) next.push({ ...emptyGuest });
      return next.slice(0, count);
    });
  }

  function updateGuest(index: number, field: keyof Guest, value: string) {
    setGuests((prev) =>
      prev.map((g, i) => (i === index ? { ...g, [field]: value } : g)),
    );
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");

    try {
      const res = await fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ guests }),
      });

      if (!res.ok) throw new Error("Submission failed");
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <main className="min-h-screen">
        <Nav />
        <div className="flex flex-col items-center justify-center min-h-[70vh] px-8 text-center">
          <p className="text-3xl md:text-4xl italic">
            Thank you — we can&apos;t wait to celebrate with you!
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen">
      <Nav />
      <div className="px-8 md:px-16 py-16 max-w-3xl">
        <form onSubmit={handleSubmit} className="flex flex-col gap-12">
          <div>
            <label className="block mb-3 text-lg">
              Number of guests{" "}
              <span className="text-brand-cream/60">(required)</span>
            </label>
            <input
              type="number"
              min={1}
              max={20}
              value={guestCount}
              onChange={(e) => {
                const n = Math.max(
                  1,
                  Math.min(20, Number(e.target.value) || 1),
                );
                handleGuestCountChange(n);
              }}
              className="w-full px-5 py-4 text-lg bg-brand-cream text-brand-bg"
            />
          </div>

          {guests.map((guest, index) => (
            <div key={index} className="border-t border-brand-cream/20 pt-10">
              <h2 className="text-3xl mb-6">
                Guest {index + 1} {index === 0 ? "(You)" : ""}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div>
                  <label className="block mb-3 text-lg">
                    First Name{" "}
                    <span className="text-brand-cream/60">(required)</span>
                  </label>
                  <input
                    required
                    value={guest.firstName}
                    onChange={(e) =>
                      updateGuest(index, "firstName", e.target.value)
                    }
                    className="w-full px-5 py-4 text-lg bg-brand-cream text-brand-bg"
                  />
                </div>
                <div>
                  <label className="block mb-3 text-lg">
                    Last Name{" "}
                    <span className="text-brand-cream/60">(required)</span>
                  </label>
                  <input
                    required
                    value={guest.lastName}
                    onChange={(e) =>
                      updateGuest(index, "lastName", e.target.value)
                    }
                    className="w-full px-5 py-4 text-lg bg-brand-cream text-brand-bg"
                  />
                </div>
              </div>

              <label className="block mb-3 text-lg">
                Dinner Choice{" "}
                <span className="text-brand-cream/60">(required)</span>
              </label>
              <p className="text-base text-brand-cream/70 mb-4">
                All meals come with a salad, roll, dessert and sparkling house
                punch
              </p>
              <Select
                value={guest.dinnerChoice}
                onChange={(value) => updateGuest(index, "dinnerChoice", value)}
                options={DINNER_OPTIONS}
                placeholder="Select a dinner option"
              />
            </div>
          ))}

          <button
            type="submit"
            disabled={status === "loading"}
            className="border border-brand-cream px-10 py-5 text-lg w-fit hover:bg-brand-cream/10 transition disabled:opacity-50"
          >
            {status === "loading" ? "Submitting..." : "Submit"}
          </button>

          {status === "error" && (
            <p className="text-red-400 text-lg">
              Something went wrong — please try again.
            </p>
          )}
        </form>
      </div>
    </main>
  );
}
