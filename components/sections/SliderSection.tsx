"use client";

import React, { useState, useRef, useEffect, ReactNode } from "react";
import { usePlasmicCanvasContext } from "@plasmicapp/host";
import { fmt } from "@/utils/formatText";

export interface SliderSectionProps {
  headingStart?: string;
  headingMiddle?: string;
  headingEnd?: string;
  backgroundImage?: string;
  /** Which stop (1-based) is active when the page loads. */
  defaultStop?: number;
  /** Editor only: which stop (1-based) to show in Plasmic so you can edit it.
      Has no effect on the live site — the slider stays interactive there. */
  editorActiveStop?: number;
  children?: ReactNode;
}

export function SliderSection({
  headingStart,
  headingMiddle,
  headingEnd,
  backgroundImage,
  defaultStop,
  editorActiveStop,
  children,
}: SliderSectionProps) {
  // Convert the 1-based props to a 0-based index (default to the first stop).
  const defaultIndex = Math.max(0, (defaultStop ?? 1) - 1);
  const [currentStep, setCurrentStep] = useState(defaultIndex);
  const [isLg, setIsLg] = useState(false);
  // Truthy only while rendering inside the Plasmic Studio canvas.
  const inEditor = !!usePlasmicCanvasContext();

  // Responsive values: mobile / lg+
  const topPadding = isLg ? 160 : 64;
  const headingGap = isLg ? 40 : 24;
  const headingToSlider = isLg ? 80 : 48;
  const bottomPadding = isLg ? 230 : 64;
  // Slider starts headingToSlider below heading; images start headingGap below heading
  // So the slider is (headingToSlider - headingGap) into the image area
  const sliderIntoImages = headingToSlider - headingGap;

  // Extract stops from children (SliderStop components)
  const stops = React.Children.toArray(children)
    .filter(React.isValidElement)
    .map((child: any) => ({
      label: child.props?.label || "",
      text: child.props?.text || "",
      image: child.props?.image || "",
      content: child.props?.children,
    }));

  // Default stops if none provided
  const stopsData =
    stops.length > 0
      ? stops
      : [
          { label: "Stop 1", text: "Content for stop 1", image: "", content: undefined as ReactNode },
          { label: "Stop 2", text: "Content for stop 2", image: "", content: undefined as ReactNode },
          { label: "Stop 3", text: "Content for stop 3", image: "", content: undefined as ReactNode },
          { label: "Stop 4", text: "Content for stop 4", image: "", content: undefined as ReactNode },
          { label: "Stop 5", text: "Content for stop 5", image: "", content: undefined as ReactNode },
          { label: "Stop 6", text: "Content for stop 6", image: "", content: undefined as ReactNode },
        ];

  // Which stop is actually shown. In the Plasmic editor, the "editorActiveStop"
  // prop (1-based) forces a specific stop so each one can be edited; everywhere
  // else the slider is interactive (currentStep). Clamp to a valid index.
  const clamp = (n: number) => Math.max(0, Math.min(stopsData.length - 1, n));
  const displayStep =
    inEditor && typeof editorActiveStop === "number"
      ? clamp(editorActiveStop - 1)
      : clamp(currentStep);

  // Inset of the slider track from the box edge. Keeps the thumb's centered
  // label from spilling past the box; smaller on mobile so the thumb sits
  // closer to the edges. Must be >= half the label's max width minus the box
  // side padding, or the label overflows at the first/last stops.
  const EDGE_OFFSET = isLg ? 60 : 30;
  // Box side padding (also responsive) — tighter on mobile.
  const boxPadX = isLg ? 50 : 24;
  // Max width of the thumb label (centered under the thumb).
  const labelMaxWidth = isLg ? 200 : 108;

  // Width of the (invisible) native range thumb — must match the
  // ::-webkit-slider-thumb / ::-moz-range-thumb width in the <style> below.
  const NATIVE_THUMB = 64;

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCurrentStep(parseInt(e.target.value));
  };

  // Track lg breakpoint (1024px)
  useEffect(() => {
    const update = () => {
      setIsLg(window.matchMedia("(min-width: 1024px)").matches);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  return (
    <section
      className="bg-dirt-off-white"
      style={{
        gridColumn: "1 / -1",
        paddingTop: `${topPadding}px`,
      }}
    >
      {/* Heading — in its own clean space, no images behind it */}
      <div className="px-5 md:px-8" style={{ paddingBottom: `${headingGap}px` }}>
        <h2
          className="font-display font-bold text-5xl md:text-8xl text-center"
          style={{
            lineHeight: "105%",
            letterSpacing: "-2%",
          }}
        >
          <span className="text-dirt-pop">{fmt(headingStart)}</span>
          <span className="text-dirt-deep">{fmt(headingMiddle)}</span>
          <span className="text-dirt-pop">{fmt(headingEnd)}</span>
        </h2>
      </div>

      {/* Image area — images fill this container, heading is above */}
      <div className="relative overflow-hidden">
        {/* Background image */}
        {backgroundImage && (
          <img
            src={backgroundImage}
            alt=""
            className="absolute inset-0 w-full h-full object-cover"
            style={{ zIndex: 0 }}
          />
        )}
        {/* Step image — pinned to the bottom of the section at full width and
            natural height. It is absolutely positioned, so it never adds to the
            section's height; any overflow above is clipped by overflow-hidden.
            Anchoring to bottom-0 means the dirt always shows (incl. on mobile). */}
        {stopsData[displayStep]?.image && (
          <img
            src={stopsData[displayStep].image}
            alt=""
            className="absolute bottom-0 left-0 w-full h-auto transition-opacity duration-500"
            style={{ zIndex: 0 }}
          />
        )}

        {/* Slider Container — offset into the image area */}
        <div
          className="relative mx-auto px-5 md:px-8"
          style={{
            maxWidth: "1100px",
            paddingTop: `${sliderIntoImages}px`,
            zIndex: 1,
          }}
        >
          <div
            className="bg-dirt-deep border-2 border-dirt-pop"
            style={{
              padding: isLg ? `50px ${boxPadX}px 90px` : `28px ${boxPadX}px 70px`,
            }}
          >
            {/* Slider Wrapper */}
            <div
              className="relative"
              style={{
                paddingLeft: `${EDGE_OFFSET}px`,
                paddingRight: `${EDGE_OFFSET}px`,
              }}
            >
              {/* Fake Track Background */}
              <div
                className="absolute top-1/2 left-0 right-0 bg-dirt-off-white"
                style={{
                  height: "16px",
                  transform: "translateY(-50%)",
                  pointerEvents: "none",
                }}
              />

              {/* Slider Input */}
              <div className="relative">
                <input
                  type="range"
                  min="0"
                  max={stopsData.length - 1}
                  value={displayStep}
                  onChange={handleSliderChange}
                  step="1"
                  className="w-full appearance-none bg-transparent cursor-pointer slider-input"
                  style={{
                    height: "64px",
                  }}
                />

                {/* Custom Thumb with Label */}
                <div
                  className="absolute pointer-events-none transition-all duration-200 ease-out"
                  style={{
                    // Match the native range thumb's travel: its centre moves
                    // from THUMB/2 to (100% - THUMB/2), not 0 to 100%. Using
                    // 0–100% made the drawn octagon drift from the real thumb,
                    // so on narrow screens tapping/dragging to the 5th stop
                    // snapped to the 6th (and the 2nd to the 1st).
                    left: `calc(${NATIVE_THUMB / 2}px + ${
                      displayStep / Math.max(1, stopsData.length - 1)
                    } * (100% - ${NATIVE_THUMB}px))`,
                    top: "50%",
                    transform: "translate(-50%, -50%)",
                  }}
                >
                  {/* Wrapper for thumb and label */}
                  <div className="relative">
                    {/* Octagon Thumb */}
                    <div
                      className="bg-dirt-pop w-11.25 lg:w-16 h-11.25 lg:h-16"
                      style={{
                        clipPath:
                          "polygon(30% 0%, 70% 0%, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0% 70%, 0% 30%)",
                      }}
                    />

                    {/* Label positioned below thumb */}
                    <div
                      className="absolute left-1/2"
                      style={{
                        transform: "translateX(-50%)",
                        top: "calc(100% + 8px)",
                        maxWidth: `${labelMaxWidth}px`,
                        width: "max-content",
                        textAlign: "center",
                      }}
                    >
                      <span
                        className="text-dirt-pop uppercase font-sans font-semibold text-[14px] lg:text-xl"
                        style={{
                          lineHeight: "135%",
                        }}
                      >
                        {stopsData[displayStep]?.label}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Step Content — the active stop's slot content, or its text fallback */}
            <div className="mt-28">
              {React.Children.count(stopsData[displayStep]?.content) > 0 ? (
                stopsData[displayStep]?.content
              ) : (
                <p
                  className="text-dirt-off-white font-sans font-bold text-2xl lg:text-[40px]"
                  style={{
                    lineHeight: "125%",
                    letterSpacing: "-2%",
                  }}
                >
                  {stopsData[displayStep]?.text}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Bottom spacer — images still visible here */}
        <div style={{ height: `${bottomPadding}px` }} />
      </div>

      <style jsx>{`
        /* Hide default thumb completely */
        .slider-input::-webkit-slider-thumb {
          appearance: none;
          width: 64px;
          height: 64px;
          background: transparent;
          cursor: pointer;
          border: none;
        }

        .slider-input::-moz-range-thumb {
          width: 64px;
          height: 64px;
          background: transparent;
          cursor: pointer;
          border: none;
        }

        /* Remove default track styling */
        .slider-input::-webkit-slider-runnable-track {
          background: transparent;
          height: 16px;
        }

        .slider-input::-moz-range-track {
          background: transparent;
          height: 16px;
        }
      `}</style>
    </section>
  );
}
