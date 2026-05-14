"use client";

import { useState } from "react";
import { sendDreamCarEmail } from "@/lib/email";

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export default function SuggestCarModal({ isOpen, onClose }: Props) {
  const [form, setForm] = useState({
    brand: "",
    model: "",
    year: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      setLoading(true);

      await sendDreamCarEmail(form);

      setSuccess(true);
      setForm({ brand: "", model: "", year: "", message: "" });

      setTimeout(() => {
        setSuccess(false);
        onClose();
      }, 2000);
    } catch (err) {
      console.error(err);
      alert("Error sending request");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-6"
      onClick={onClose}
    >
      <div className="relative w-full max-w-2xl rounded-[32px] border border-white/10 bg-zinc-950 p-8"
      onClick={(e) => e.stopPropagation()}>
        <button
          onClick={onClose}
          className="absolute right-6 top-6 flex h-10 w-10 items-center justify-center rounded-full bg-white/5 text-white transition hover:bg-white/10"
        >
          ✕
        </button>

        <h2 className="text-3xl font-black text-white">
          Missing your dream car?
        </h2>

        <p className="mt-2 text-zinc-400">
          Suggest a car to be added in DreamGarage
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-4">
          <input
            className="w-full rounded-xl bg-black/40 p-4 text-white"
            placeholder="Brand"
            value={form.brand}
            onChange={(e) => setForm({ ...form, brand: e.target.value })}
          />

          <input
            className="w-full rounded-xl bg-black/40 p-4 text-white"
            placeholder="Model"
            value={form.model}
            onChange={(e) => setForm({ ...form, model: e.target.value })}
          />

          <input
            className="w-full rounded-xl bg-black/40 p-4 text-white"
            placeholder="Year"
            value={form.year}
            onChange={(e) => setForm({ ...form, year: e.target.value })}
          />

          <textarea
            className="w-full rounded-xl bg-black/40 p-4 text-white"
            placeholder="Why this car?"
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
          />

          <button
            disabled={loading}
            type="submit"
            className="w-full rounded-xl bg-red-500 py-3 font-bold text-white hover:bg-red-400 disabled:opacity-50"
          >
            {loading ? "Sending..." : "Send suggestion"}
          </button>

          {success && (
            <p className="text-center text-green-400">Sent successfully 🚀</p>
          )}
        </form>
      </div>
    </div>
  );
}
