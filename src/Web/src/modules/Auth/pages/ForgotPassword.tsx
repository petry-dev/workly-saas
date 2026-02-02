import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, ArrowLeft, Loader2, CheckCircle2 } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { WorklyHeader } from '../../../shared/components/WorklyHeader';
import { IMAGES } from '../../../shared/constants/assets';

export function ForgotPassword() {
    const { register, handleSubmit } = useForm();
    const [isLoading, setIsLoading] = useState(false);
    const [isSent, setIsSent] = useState(false);

    const onSubmit = async (data: any) => {
        setIsLoading(true);

        // Simulates async password reset request
        setTimeout(() => {
            setIsLoading(false);
            setIsSent(true);
        }, 1500);
    };

    return (
        <div 
            className="min-h-screen flex items-center justify-center p-4 bg-cover bg-center relative"
            style={{ backgroundImage: `url('${IMAGES.AUTH_BG}')` }}
        >
            <div className="relative z-10 w-full max-w-md bg-[#8ca0e0] rounded-2xl shadow-2xl overflow-hidden animate-scale-up p-8">
                
                <WorklyHeader center logoSize={100} showText={false} white className="mb-6" />

                <div className="text-center mb-6">
                    <h2 className="text-xl font-bold text-white">Forgot password?</h2>
                    <p className="text-sm text-blue-100 mt-2">
                        {isSent ? "Check your email." : "We'll send you reset instructions."}
                    </p>
                </div>

                {isSent ? (
                    <div className="text-center space-y-6 animate-fade-in">
                        <div className="p-4 bg-white rounded-xl shadow-sm flex flex-col items-center">
                            <CheckCircle2 size={32} className="mb-2 text-green-600" />
                            <p className="font-bold text-gray-900">Email sent!</p>
                            <p className="text-sm text-gray-500 mt-1">Check your inbox for the link.</p>
                        </div>
                        
                        <Link 
                            to="/" 
                            className="w-full py-2.5 flex items-center justify-center gap-2 text-blue-900 bg-white/90 hover:bg-white rounded-lg font-medium transition-colors shadow-sm"
                        >
                            <ArrowLeft size={18} /> Back to log in
                        </Link>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                        <div className="space-y-1">
                            <label className="block text-xs font-bold text-blue-100 uppercase tracking-wider ml-1">
                                Email
                            </label>

                            <div className="relative">
                                <input 
                                    {...register('email', { required: true })}
                                    type="email"
                                    className="w-full pl-10 pr-4 py-2.5 bg-white border border-transparent rounded-lg focus:ring-2 focus:ring-white/50 outline-none transition-all text-gray-900 placeholder:text-gray-400"
                                    placeholder="Enter your email"
                                    autoFocus
                                />
                                <Mail className="absolute left-3 top-3 text-gray-400" size={18} />
                            </div>
                        </div>

                        <button 
                            type="submit" 
                            disabled={isLoading}
                            className="w-full py-2.5 flex items-center justify-center gap-2 text-white bg-blue-800 hover:bg-blue-900 rounded-lg shadow-lg font-medium transition-all transform active:scale-[0.98]"
                        >
                            {isLoading
                                ? <Loader2 className="animate-spin" size={20} />
                                : "Reset password"}
                        </button>

                        <Link 
                            to="/" 
                            className="flex items-center justify-center gap-2 text-sm font-bold text-white hover:text-blue-50 transition-colors pt-2"
                        >
                            <ArrowLeft size={16} /> Back to log in
                        </Link>
                    </form>
                )}
            </div>
        </div>
    );
}
