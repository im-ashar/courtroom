import { useState, useCallback, useRef } from "react";
import { motion } from "framer-motion";

/**
 * Initially renders in normal document flow (below the Yes/Accept button).
 * On first hover/touch it switches to position:fixed and jumps to a safe
 * zone that never overlaps the avoidRef element (the Yes/Accept button).
 *
 * Props:
 *   label     {string}
 *   className {string}
 *   avoidRef  {React.RefObject} - ref attached to the button to avoid
 */
export default function EscapingButton({ label, className, avoidRef }) {
  const [escaped, setEscaped] = useState(false);
  const [pos, setPos] = useState({ left: 0, top: 0 });
  const [attempts, setAttempts] = useState(0);
  const btnRef = useRef(null);

  const getAvoidRect = () => {
    if (avoidRef && avoidRef.current) {
      return avoidRef.current.getBoundingClientRect();
    }
    // Fallback: treat centre of screen as the avoid zone
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    return { left: vw / 2 - 110, top: vh / 2 - 30, right: vw / 2 + 110, bottom: vh / 2 + 30 };
  };

  const pickSafePos = useCallback(() => {
    const btn = btnRef.current;
    const bw = btn ? btn.offsetWidth : 160;
    const bh = btn ? btn.offsetHeight : 52;
    const pad = 20;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const avoid = getAvoidRect();

    // Build list of candidate zones: above, below, left, right of the avoid rect
    const zones = [];

    // Above the avoid button (full width)
    if (avoid.top - pad - bh > pad) {
      zones.push({
        minX: pad, maxX: vw - bw - pad,
        minY: pad, maxY: avoid.top - pad - bh,
      });
    }
    // Below the avoid button (full width)
    if (avoid.bottom + pad + bh < vh - pad) {
      zones.push({
        minX: pad, maxX: vw - bw - pad,
        minY: avoid.bottom + pad, maxY: vh - bh - pad,
      });
    }
    // Left of the avoid button (full height)
    if (avoid.left - pad - bw > pad) {
      zones.push({
        minX: pad, maxX: avoid.left - pad - bw,
        minY: pad, maxY: vh - bh - pad,
      });
    }
    // Right of the avoid button (full height)
    if (avoid.right + pad + bw < vw - pad) {
      zones.push({
        minX: avoid.right + pad, maxX: vw - bw - pad,
        minY: pad, maxY: vh - bh - pad,
      });
    }

    // Fallback if screen is very small
    if (zones.length === 0) {
      zones.push({ minX: pad, maxX: vw - bw - pad, minY: vh * 0.6, maxY: vh - bh - pad });
    }

    const zone = zones[Math.floor(Math.random() * zones.length)];
    const left = Math.round(zone.minX + Math.random() * Math.max(0, zone.maxX - zone.minX));
    const top = Math.round(zone.minY + Math.random() * Math.max(0, zone.maxY - zone.minY));
    return { left, top };
  }, [avoidRef]);

  const escape = useCallback((e) => {
    if (e.type === "touchstart") e.preventDefault();
    const newPos = pickSafePos();
    setPos(newPos);
    setEscaped(true);
    setAttempts((a) => a + 1);
  }, [pickSafePos]);

  const attemptsMsg =
    attempts === 1 ? "Nice try... 😏"
    : attempts === 2 ? "Still no. 😂"
    : attempts === 3 ? "You cannot escape the truth! 💕"
    : attempts + " attempts... give up yet? 😏";

  return (
    <>
      {/* Placeholder to preserve layout space when button is escaped */}
      {escaped && (
        <div style={{ minWidth: 180, height: 56 }} aria-hidden="true" />
      )}

      <motion.button
        ref={btnRef}
        onHoverStart={escape}
        onTouchStart={escape}
        className={"select-none cursor-not-allowed " + (className || "")}
        style={
          escaped
            ? {
                position: "fixed",
                left: pos.left,
                top: pos.top,
                touchAction: "none",
                zIndex: 9999,
              }
            : {
                touchAction: "none",
              }
        }
        animate={escaped ? { left: pos.left, top: pos.top } : {}}
        transition={{ type: "spring", stiffness: 320, damping: 22 }}
        aria-label={label}
      >
        {label}
      </motion.button>

      {attempts > 0 && (
        <motion.p
          key={attempts}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
            position: "fixed",
            bottom: 14,
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: 9998,
            whiteSpace: "nowrap",
            fontSize: "0.75rem",
            fontFamily: "Nunito, sans-serif",
            fontWeight: 600,
            color: "#4A0020",
            background: "rgba(255,255,255,0.92)",
            padding: "4px 14px",
            borderRadius: "9999px",
            boxShadow: "0 1px 6px rgba(0,0,0,0.12)",
          }}
        >
          {attemptsMsg}
        </motion.p>
      )}
    </>
  );
}