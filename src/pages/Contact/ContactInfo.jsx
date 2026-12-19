// ContactInfo.jsx
import { HiOutlineClock, HiOutlineMail, HiOutlinePhone } from 'react-icons/hi';

export function ContactInfo({ info }) {
    return (
        <section id="coordonnees-contact" className="talenta-tisse talenta-tisse--foret scroll-mt-24 rounded-[var(--st-radius)] bg-[var(--st-forest)] p-6 text-[var(--st-on-forest)] sm:p-7">
            <h2 className="font-display text-xl font-semibold">Coordonnées de l’équipe</h2>

            <ul className="mt-5 space-y-5">
                <li className="flex items-start gap-3.5">
                    <HiOutlineMail
                        size={17}
                        aria-hidden="true"
                        className="mt-0.5 shrink-0 text-[var(--st-sun)]"
                    />
                    <div className="min-w-0">
                        <p className="text-sm text-[#fbf6e9]/80">
                            E-mail principal
                        </p>
                        <a
                            href={`mailto:${info.email}`}
                            className="mt-1 block break-words font-semibold text-[var(--st-on-forest)] underline underline-offset-4 hover:text-[var(--st-sun)]"
                        >
                            {info.email}
                        </a>
                        <a
                            href={`mailto:${info.supportEmail}`}
                            className="mt-0.5 block break-words text-sm text-[#fbf6e9]/80 underline underline-offset-4 hover:text-[var(--st-sun)]"
                        >
                            {info.supportEmail}
                        </a>
                    </div>
                </li>

                <li className="flex items-start gap-3.5">
                    <HiOutlinePhone
                        size={17}
                        aria-hidden="true"
                        className="mt-0.5 shrink-0 text-[var(--st-sun)]"
                    />
                    <div>
                        <p className="text-sm text-[#fbf6e9]/80">
                            Téléphone
                        </p>
                        <a
                            href={`tel:${info.phone.replace(/\s/g, '')}`}
                            className="mt-1 block text-[13px] font-semibold text-[var(--st-on-forest)] transition-colors hover:text-[var(--st-sun)]"
                        >
                            {info.phone}
                        </a>
                    </div>
                </li>

                <li className="flex items-start gap-3.5">
                    <HiOutlineClock
                        size={17}
                        aria-hidden="true"
                        className="mt-0.5 shrink-0 text-[var(--st-sun)]"
                    />
                    <div>
                        <p className="text-sm text-[#fbf6e9]/80">
                            Horaires d’ouverture
                        </p>
                        <p className="mt-1 text-[13px] font-semibold leading-relaxed text-[var(--st-on-forest)]">
                            {info.hours}
                        </p>
                    </div>
                </li>
            </ul>
        </section>
    );
}

export default ContactInfo;
