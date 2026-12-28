import { openingHours } from '../data/hours'
import { business } from '../config/business'

export function HoursSection() {
  return (
    <section className="section hours-section" id="hours">
      <div className="section-heading">
        <div className="section-intro">
          <p className="eyebrow">Opening hours</p>
          <h2>Plan a visit.</h2>
        </div>
        <a className="text-link" href={business.google.mapsUrl} target="_blank" rel="noreferrer">
          Confirm hours on Google Maps <span aria-hidden="true">↗</span>
        </a>
      </div>
      <dl className="hours-list">
        {openingHours.map(({ day, ranges }) => (
          <div className="hours-row" key={day}>
            <dt>{day}</dt>
            <dd className={ranges[0] === 'Closed' ? 'closed' : ''}>{ranges.join(', ')}</dd>
          </div>
        ))}
      </dl>
      <p className="hours-disclaimer">Hours can change on holidays. Check the listing before travelling.</p>
    </section>
  )
}
