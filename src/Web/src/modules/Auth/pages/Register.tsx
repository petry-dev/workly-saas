import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, User, Building, ArrowRight, Loader2 } from 'lucide-react';
import { apiAuth } from '../../../shared/services/api';
import { WorklyHeader } from '../../../shared/components/WorklyHeader';
import { IMAGES } from '../../../shared/constants/assets';

export function Register() {
    const { register, handleSubmit, formState: { errors } } = useForm();
    const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const onSubmit = async (data: any) => {
        setIsLoading(true);
        setError('');

        try {
            await apiAuth.post('/auth/register', data);
            alert("Account created successfully! Please sign in.");
            navigate('/');
        } catch (err) {
            setError('Registration failed. Try again.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div 
            className="min-h-screen flex items-center justify-center p-4 bg-cover bg-center relative"
            style={{ backgroundImage: `url('${IMAGES.AUTH_BG}')` }}
        >
            <div className="relative z-10 w-full max-w-md bg-[#8ca0e0] rounded-2xl shadow-2xl overflow-hidden animate-scale-up p-8">
                
                <WorklyHeader center logoSize={100} showText={false} white className="mb-6" />

                <div className="text-center mb-6">
                    <h2 className="text-xl font-bold text-white">Create Account</h2>
                    <p className="text-sm text-blue-100 mt-1">Start managing with Workly</p>
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    {error && (
                        <div className="p-3 text-sm text-red-600 bg-red-50 border border-red-100 rounded-lg text-center">
                            {error}
                        </div>
                    )}

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1">
                            <label className="block text-xs font-bold text-blue-100 uppercase tracking-wider ml-1">
                                Company
                            </label>
                            <div className="relative">
                                <input 
                                    {...register('tenantName', { required: true })}
                                    className="w-full pl-9 pr-3 py-2.5 bg-white border border-transparent rounded-lg focus:ring-2 focus:ring-white/50 outline-none transition-all text-sm text-gray-900 placeholder:text-gray-400"
                                    placeholder="Acme Inc."
                                />
                                <Building className="absolute left-3 top-3 text-gray-400" size={16} />
                            </div>
                        </div>

                        <div className="space-y-1">
                            <label className="block text-xs font-bold text-blue-100 uppercase tracking-wider ml-1">
                                Name
                            </label>
                            <div className="relative">
                                <input 
                                    {...register('name', { required: true })}
                                    className="w-full pl-9 pr-3 py-2.5 bg-white border border-transparent rounded-lg focus:ring-2 focus:ring-white/50 outline-none transition-all text-sm text-gray-900 placeholder:text-gray-400"
                                    placeholder="John Doe"
                                />
                                <User className="absolute left-3 top-3 text-gray-400" size={16} />
                            </div>
                        </div>
                    </div>

                    <div className="space-y-1">
                        <label className="block text-xs font-bold text-blue-100 uppercase tracking-wider ml-1">
                            Email
                        </label>
                        <div className="relative">
                            <input 
                                {...register('email', { required: true })}
                                type="email"
                                className="w-full pl-10 pr-4 py-2.5 bg-white border border-transparent rounded-lg focus:ring-2 focus:ring-white/50 outline-none transition-all text-gray-900 placeholder:text-gray-400"
                                placeholder="name@company.com"
                            />
                            <Mail className="absolute left-3 top-3 text-gray-400" size={18} />
                        </div>
                    </div>

                    <div className="space-y-1">
                        <label className="block text-xs font-bold text-blue-100 uppercase tracking-wider ml-1">
                            Password
                        </label>
                        <div className="relative">
                            <input 
                                {...register('password', { required: true, minLength: 6 })}
                                type="password"
                                className="w-full pl-10 pr-4 py-2.5 bg-white border border-transparent rounded-lg focus:ring-2 focus:ring-white/50 outline-none transition-all text-gray-900 placeholder:text-gray-400"
                                placeholder="••••••••"
                            />
                            <Lock className="absolute left-3 top-3 text-gray-400" size={18} />
                        </div>
                    </div>

                    <button 
                        type="submit" 
                        disabled={isLoading}
                        className="w-full py-2.5 flex items-center justify-center gap-2 text-white bg-blue-800 hover:bg-blue-900 rounded-lg shadow-lg font-medium transition-all transform active:scale-[0.98] mt-2"
                    >
                        {isLoading
                            ? <Loader2 className="animate-spin" size={20} />
                            : <>Get Started <ArrowRight size={18} /></>}
                    </button>

                    <p className="text-center text-sm text-blue-100 pt-2">
                        Already have an account?{' '}
                        <Link 
                            to="/" 
                            className="font-bold text-white hover:text-blue-50 hover:underline"
                        >
                            Sign in
                        </Link>
                    </p>
                </form>
            </div>
        </div>
    );
}
