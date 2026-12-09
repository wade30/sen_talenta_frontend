import  { useState } from 'react';
import { HiOutlineLockClosed, HiOutlineShieldCheck } from 'react-icons/hi';

export default function Security() {
    const [passwords, setPasswords] = useState({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
    });

    const handlePasswordChange = (e) => {
        e.preventDefault();
        if (passwords.newPassword !== passwords.confirmPassword) {
            alert('Les nouveaux mots de passe ne correspondent pas.');
            return;
        }
        alert('Mot de passe mis à jour avec succès.');
    };

    return (
        <div className="space-y-8">
            {/* Modification du mot de passe */}
            <form onSubmit={handlePasswordChange} className="space-y-6">
                <div className="border-b border-slate-800 pb-4">
                    <h2 className="text-sm font-black uppercase text-white">Sécurité & Mot de Passe</h2>
                    <p className="text-[11px] text-slate-400 font-medium">Renforcez l'accès à votre compte TALENTA.</p>
                </div>

                <div className="space-y-4 max-w-lg">
                    <div className="space-y-1">
                        <label className="text-[10px] font-black uppercase tracking-wider text-slate-300">Mot de passe actuel</label>
                        <div className="relative">
                            <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                                <HiOutlineLockClosed size={18} />
                            </span>
                            <input
                                type="password"
                                required
                                value={passwords.currentPassword}
                                onChange={(e) => setPasswords({ ...passwords, currentPassword: e.target.value })}
                                className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-3 text-xs text-white outline-none focus:border-amber-500 font-medium transition-all"
                            />
                        </div>
                    </div>

                    <div className="space-y-1">
                        <label className="text-[10px] font-black uppercase tracking-wider text-slate-300">Nouveau mot de passe</label>
                        <div className="relative">
                            <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                                <HiOutlineLockClosed size={18} />
                            </span>
                            <input
                                type="password"
                                required
                                minLength={8}
                                value={passwords.newPassword}
                                onChange={(e) => setPasswords({ ...passwords, newPassword: e.target.value })}
                                className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-3 text-xs text-white outline-none focus:border-amber-500 font-medium transition-all"
                            />
                        </div>
                    </div>

                    <div className="space-y-1">
                        <label className="text-[10px] font-black uppercase tracking-wider text-slate-300">Confirmer le nouveau mot de passe</label>
                        <div className="relative">
                            <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                                <HiOutlineLockClosed size={18} />
                            </span>
                            <input
                                type="password"
                                required
                                value={passwords.confirmPassword}
                                onChange={(e) => setPasswords({ ...passwords, confirmPassword: e.target.value })}
                                className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-3 text-xs text-white outline-none focus:border-amber-500 font-medium transition-all"
                            />
                        </div>
                    </div>
                </div>

                <button
                    type="submit"
                    className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-black text-xs uppercase px-6 py-3 rounded-xl transition-all shadow-md shadow-amber-500/10"
                >
                    Changer le mot de passe
                </button>
            </form>

            {/* Authentification à double facteur (2FA) */}
            <div className="bg-slate-950 border border-slate-800 rounded-2xl p-5 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                    <div className="p-3 bg-amber-500/10 text-amber-500 rounded-xl shrink-0">
                        <HiOutlineShieldCheck size={22} />
                    </div>
                    <div>
                        <h3 className="text-xs font-black uppercase text-white">Authentification à Deux Facteurs (2FA)</h3>
                        <p className="text-[11px] text-slate-500 font-medium mt-0.5">Sécurisez votre compte en exigeant un code de vérification SMS/OTP.</p>
                    </div>
                </div>

                <button
                    type="button"
                    className="bg-slate-900 border border-slate-800 hover:border-slate-700 text-amber-500 px-4 py-2.5 rounded-xl text-xs font-bold uppercase transition-all shrink-0"
                >
                    Activer
                </button>
            </div>
        </div>
    );
}