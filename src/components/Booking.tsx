import { useRef, useState, type FormEvent } from "react";
import { SITE } from "../data/site";
import { DateField } from "./DateField";
import { Reveal } from "./Reveal";

function todayIso() {
  return new Date().toISOString().split("T")[0];
}

function formatGermanPhone(value: string) {
  let v = value.replace(/\D/g, "");
  if (v.startsWith("0")) v = "49" + v.slice(1);
  if (!v.startsWith("49") && v.length) v = "49" + v;
  v = v.slice(0, 13);

  let out = "";
  if (v.length > 0) out = "+49";
  if (v.length > 2) out += " " + v.slice(2, 5);
  if (v.length > 5) out += " " + v.slice(5, 8);
  if (v.length > 8) out += " " + v.slice(8, 11);
  if (v.length > 11) out += " " + v.slice(11, 13);
  return out.trim();
}

export function Booking() {
  const { booking, services } = SITE;
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [toastMessage, setToastMessage] = useState("");
  const [errors, setErrors] = useState<Set<string>>(new Set());
  const [dateFieldKey, setDateFieldKey] = useState(0);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    dialogRef.current?.showModal();
    const t = window.setTimeout(() => dialogRef.current?.close(), 5000);
    return () => clearTimeout(t);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const nextErrors = new Set<string>();

    ["name", "phone", "service", "barber", "date", "time"].forEach((field) => {
      if (!String(data.get(field) ?? "").trim()) nextErrors.add(field);
    });

    const phoneDigits = String(data.get("phone") ?? "").replace(/\D/g, "");
    if (phoneDigits.length < 11) nextErrors.add("phone");

    if (nextErrors.size) {
      setErrors(nextErrors);
      showToast(booking.toastError);
      return;
    }

    setErrors(new Set());
    const name = String(data.get("name")).trim();
    showToast(booking.toastSuccess(name));
    form.reset();
    setDateFieldKey((k) => k + 1);
  };

  return (
    <>
      <section className="booking" id="booking">
        <div className="container booking__grid">
          <Reveal className="booking__info">
            <p className="eyebrow">{booking.eyebrow}</p>
            <h2>{booking.title}</h2>
            <p>{booking.sub}</p>

            <p className="booking__demo-note" role="note">
              {SITE.portfolio.bookingNote}
            </p>

            <ul className="booking__perks">
              {booking.perks.map((perk) => (
                <li key={perk}>
                  <span aria-hidden="true">◆</span>
                  {perk}
                </li>
              ))}
            </ul>
            <p className="booking__hours">
              <strong>Öffnungszeiten:</strong> {booking.hours}
            </p>
          </Reveal>

          <Reveal>
            <form className="booking-form" lang="de" onSubmit={handleSubmit} noValidate>
              <div className={`form-row${errors.has("name") ? " form-row--error" : ""}`}>
                <label htmlFor="name">{booking.form.name}</label>
                <input
                  id="name"
                  name="name"
                  placeholder={booking.form.namePlaceholder}
                  required
                  autoComplete="name"
                />
              </div>

              <div className={`form-row${errors.has("phone") ? " form-row--error" : ""}`}>
                <label htmlFor="phone">{booking.form.phone}</label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  placeholder={booking.form.phonePlaceholder}
                  required
                  autoComplete="tel"
                  onChange={(e) => {
                    e.target.value = formatGermanPhone(e.target.value);
                  }}
                />
              </div>

              <div className="form-row form-row--half">
                <div className={errors.has("service") ? "form-row--error" : ""}>
                  <label htmlFor="service">{booking.form.service}</label>
                  <select id="service" name="service" required defaultValue="">
                    <option value="" disabled>
                      {booking.form.servicePlaceholder}
                    </option>
                    {services.items.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name} — {s.price}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="barber">{booking.form.barber}</label>
                  <select id="barber" name="barber" required defaultValue="">
                    <option value="" disabled>
                      {booking.form.barberPlaceholder}
                    </option>
                    {booking.barbers.map((b) => (
                      <option key={b.id} value={b.id}>
                        {b.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-row form-row--half">
                <div className={`form-row${errors.has("date") ? " form-row--error" : ""}`}>
                  <span className="form-row__legend" id="date-label">
                    {booking.form.date}
                  </span>
                  <DateField
                    key={dateFieldKey}
                    name="date"
                    minDateIso={todayIso()}
                    hasError={errors.has("date")}
                    onInteract={() => {
                      setErrors((prev) => {
                        const next = new Set(prev);
                        next.delete("date");
                        return next;
                      });
                    }}
                    labels={{
                      day: booking.form.dateDay,
                      month: booking.form.dateMonth,
                      year: booking.form.dateYear,
                      choose: booking.form.dateChoose,
                    }}
                  />
                </div>
                <div className={errors.has("time") ? "form-row--error" : ""}>
                  <label htmlFor="time">{booking.form.time}</label>
                  <select id="time" name="time" required defaultValue="">
                    <option value="" disabled>
                      {booking.form.timePlaceholder}
                    </option>
                    {booking.slots.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-row">
                <label htmlFor="comment">
                  {booking.form.comment}{" "}
                  <span className="optional">{booking.form.commentOptional}</span>
                </label>
                <textarea
                  id="comment"
                  name="comment"
                  rows={3}
                  placeholder={booking.form.commentPlaceholder}
                />
              </div>

              <button type="submit" className="btn btn--primary btn--full">
                {booking.form.submit}
              </button>
              <p className="form-note">{booking.form.consent}</p>
            </form>
          </Reveal>
        </div>
      </section>

      <dialog ref={dialogRef} className="toast" aria-live="polite">
        <p>{toastMessage}</p>
        <button
          type="button"
          className="toast__close"
          aria-label="Schließen"
          onClick={() => dialogRef.current?.close()}
        >
          ×
        </button>
      </dialog>
    </>
  );
}
