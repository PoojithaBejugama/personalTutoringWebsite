import { content } from '../config/content';
import Section from './Section';
import Reveal from './Reveal';

const CALENDAR_URL =
  'https://calendar.google.com/calendar/appointments/schedules/AcZssZ0Qo5otHlUVhYtn_DsQQj6S7LwoJYRM3dN5-29pdio0WwY7PM_PipRHfKvEJWW9qc3DPzyoSL72?gv=true';

export default function BookingEmbed() {
  const b = content.booking;
  return (
    <Section id="booking" label={b.label} title={b.title} subtitle={b.subtitle} tone="mist">
      <Reveal>
        <div className="overflow-hidden rounded-2xl bg-white ring-1 ring-navy/10">
          <iframe
            src={CALENDAR_URL}
            className="h-[560px] w-full border-0 sm:h-[640px]"
            title="Book a free 15-minute trial"
            loading="lazy"
          />
        </div>
      </Reveal>
    </Section>
  );
}
