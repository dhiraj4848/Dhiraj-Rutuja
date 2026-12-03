"use client";

import ScheduleTimeline from "./Schedule";
import CountdownTimer from "./Countdown";

// One page over the joined-hands background: the celebrations timeline at the
// top, the live countdown lower down.
export default function Celebrations() {
  return (
    <section
      className="page-bg cele-bg"
      style={{ backgroundImage: "url('/asset/contdown.png')", aspectRatio: "925 / 1701" }}
    >
      <div className="cele-top">
        <ScheduleTimeline />
      </div>
      <div className="cele-bottom">
        <CountdownTimer />
      </div>
    </section>
  );
}
