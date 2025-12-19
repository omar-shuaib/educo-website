"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";


export default function CourseOptionsClient({
  courseName,
  isCombinedScience,
}: {
  courseName: string;
  isCombinedScience: boolean;
}) {
  const frequencies = isCombinedScience
    ? [
        { label: "12 classes / month", value: 12 },
        { label: "24 classes / month", value: 24 },
      ]
    : [
        { label: "8 classes / month", value: 8 },
        { label: "16 classes / month", value: 16 },
        { label: "20 classes / month", value: 20 },
      ];

  const [selectedFrequency, setSelectedFrequency] = useState<number | null>(null);
  const [learningMode, setLearningMode] =
    useState<"batch" | "one-to-one" | null>(null);
      const router = useRouter();

      const basePrices: Record<number, number> = isCombinedScience
    ? {
        12: 4500,
        24: 8000,
      }
    : {
        8: 3000,
        16: 5500,
        20: 6500,
      };

  let finalPrice: number | null = null;

  if (selectedFrequency && learningMode) {
    const base = basePrices[selectedFrequency];
    finalPrice =
      learningMode === "one-to-one" ? base + 2000 : base;
  }


  return (
    <>
      {/* Frequency selection */}
      <div className="mb-12 max-w-md">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">
          Classes per month
        </h2>

        <div className="grid gap-4">
          {frequencies.map((freq) => {
            const isSelected = selectedFrequency === freq.value;

            return (
              <button
                key={freq.value}
                onClick={() => setSelectedFrequency(freq.value)}
                className={`w-full rounded-lg px-6 py-4 text-left transition border
                  ${
                    isSelected
                      ? "bg-blue-600 border-blue-600 text-white"
                      : "bg-white border-gray-300 text-gray-900 hover:border-blue-600 hover:bg-blue-50"
                  }
                `}
              >
                <span className="font-semibold">
                  {freq.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Learning mode selection */}
      <div className="max-w-md">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">
          Learning mode
        </h2>

        <div className="grid gap-4">
          <button
            onClick={() => setLearningMode("batch")}
            className={`w-full rounded-lg px-6 py-4 text-left transition border
              ${
                learningMode === "batch"
                  ? "bg-blue-600 border-blue-600 text-white"
                  : "bg-white border-gray-300 text-gray-900 hover:border-blue-600 hover:bg-blue-50"
              }
            `}
          >
            <span className="font-semibold">
              Group Batch
            </span>
            <p
              className={`text-sm ${
                learningMode === "batch"
                  ? "text-blue-100"
                  : "text-gray-600"
              }`}
            >
              Up to 5 students per batch
            </p>
          </button>

          <button
            onClick={() => setLearningMode("one-to-one")}
            className={`w-full rounded-lg px-6 py-4 text-left transition border
              ${
                learningMode === "one-to-one"
                  ? "bg-blue-600 border-blue-600 text-white"
                  : "bg-white border-gray-300 text-gray-900 hover:border-blue-600 hover:bg-blue-50"
              }
            `}
          >
            <span className="font-semibold">
              1:1 Personal Tuition
            </span>
            <p
              className={`text-sm ${
                learningMode === "one-to-one"
                  ? "text-blue-100"
                  : "text-gray-600"
              }`}
            >
              One-on-one with the teacher
            </p>
          </button>
        </div>
      </div>
            {/* Pricing display */}
      {finalPrice && (
        <div className="mt-12 max-w-md rounded-xl bg-white border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            Monthly Fee
          </h3>

          <p className="text-3xl font-bold text-blue-600 mb-4">
            ₹{finalPrice.toLocaleString()}
          </p>

          <button
            onClick={() => {
                if (!selectedFrequency || !learningMode || !finalPrice) return;

                router.push(
                `/checkout?course=${courseName}&freq=${selectedFrequency}&mode=${learningMode}&price=${finalPrice}`
                );
            }}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition"
            >
            Proceed to Checkout
            </button>

        </div>
      )
    }

    </>
  );
}
