// ContactInfo.jsx
import { HiOutlineMail, HiOutlinePhone, HiOutlineClock } from 'react-icons/hi';

export function ContactInfo({ info }) {
    return (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6">
            <h3 className="text-xs font-bold text-amber-500 tracking-wide">Coordonnées Directes</h3>

            <div className="space-y-4 text-xs">
                <div className="flex items-start gap-3">
                    <HiOutlineMail className="text-amber-500 shrink-0 mt-0.5" size={18} />
                    <div>
                        <p className="font-bold text-white ">E-mail Principal</p>
                        <p className="text-slate-400 font-medium">{info.email}</p>
                        <p className="text-slate-500 text-[11px]">{info.supportEmail}</p>
                    </div>
                </div>

                <div className="flex items-start gap-3">
                    <HiOutlinePhone className="text-amber-500 shrink-0 mt-0.5" size={18} />
                    <div>
                        <p className="font-bold text-white ">Téléphone</p>
                        <p className="text-slate-400 font-medium">{info.phone}</p>
                    </div>
                </div>

                <div className="flex items-start gap-3">
                    <HiOutlineClock className="text-amber-500 shrink-0 mt-0.5" size={18} />
                    <div>
                        <p className="font-bold text-white ">Horaires d'ouverture</p>
                        <p className="text-slate-400 font-medium">{info.hours}</p>
                    </div>
                </div>
            </div>
        </div>
    );
}



export default ContactInfo;