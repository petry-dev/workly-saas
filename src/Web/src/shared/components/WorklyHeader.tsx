import { Layout } from 'lucide-react';

interface WorklyHeaderProps {
    className?: string;
    logoSize?: number;
    textSize?: string;
    center?: boolean;
    showText?: boolean;
    white?: boolean;
}

export function WorklyHeader({ 
    className = "", 
    logoSize = 32, 
    textSize = "text-2xl",
    center = false,
    showText = true,
    white = false
}: WorklyHeaderProps) {
    return (
        <div className={`flex items-center gap-3 ${center ? 'justify-center' : ''} ${className}`}>
            <img 
                src="/workly-logo.png" 
                alt="Workly Logo" 
                className="object-contain"
                style={{ height: logoSize, display: 'block' }}
                onError={(e) => {
                    // Falls back to icon when logo image fails to load
                    e.currentTarget.style.display = 'none';
                    e.currentTarget.nextElementSibling?.classList.remove('hidden');
                }}
            />
            
            {/* Fallback icon when image is unavailable */}
            <div className="hidden bg-blue-600 text-white p-2 rounded-xl shadow-sm">
                 <Layout size={logoSize * 0.6} />
            </div>
            
            {/* Renders text label conditionally */}
            {showText && (
                <h1 className={`font-bold tracking-tight leading-none ${textSize} ${white ? 'text-white' : 'text-gray-900'}`}>
                    Workly
                </h1>
            )}
        </div>
    );
}
