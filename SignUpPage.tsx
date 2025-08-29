import React, { useState } from 'react';
import { useTranslation } from '../i18n/useTranslation';

interface SignUpPageProps {
    onSignUp: () => void;
    onBackToLogin: () => void;
}

const SignUpPage: React.FC<SignUpPageProps> = ({ onSignUp, onBackToLogin }) => {
    const { t } = useTranslation();
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (password !== confirmPassword) {
            setError(t('signUpPage.passwordMismatch'));
            return;
        }
        setError('');
        onSignUp();
    }

    return (
        <div className="flex flex-col items-center justify-center py-12 animate-fade-in">
            <div className="w-full max-w-md bg-white p-8 rounded-xl shadow-lg">
                <div className="text-center">
                    <h2 className="text-3xl font-bold text-gray-800">{t('signUpPage.title')}</h2>
                    <p className="mt-2 text-gray-600">{t('signUpPage.subtitle')}</p>
                </div>
                <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
                    <div className="rounded-md shadow-sm -space-y-px">
                        <div>
                            <label htmlFor="email-address-signup" className="sr-only">{t('loginPage.emailPlaceholder')}</label>
                            <input
                                id="email-address-signup"
                                name="email"
                                type="email"
                                autoComplete="email"
                                required
                                className="appearance-none rounded-none relative block w-full px-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-t-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
                                placeholder={t('loginPage.emailPlaceholder')}
                            />
                        </div>
                        <div>
                            <label htmlFor="password-signup" className="sr-only">{t('loginPage.passwordPlaceholder')}</label>
                            <input
                                id="password-signup"
                                name="password"
                                type="password"
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="appearance-none rounded-none relative block w-full px-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
                                placeholder={t('loginPage.passwordPlaceholder')}
                            />
                        </div>
                        <div>
                            <label htmlFor="confirm-password-signup" className="sr-only">{t('signUpPage.confirmPasswordPlaceholder')}</label>
                            <input
                                id="confirm-password-signup"
                                name="confirmPassword"
                                type="password"
                                required
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                className="appearance-none rounded-none relative block w-full px-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-b-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
                                placeholder={t('signUpPage.confirmPasswordPlaceholder')}
                            />
                        </div>
                    </div>
                    
                    {error && <p className="text-sm text-red-600 text-center mt-2">{error}</p>}

                    <div>
                        <button
                            type="submit"
                            className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 mt-4"
                        >
                            {t('signUpPage.signUp')}
                        </button>
                    </div>
                </form>
                 <div className="mt-4 text-center text-sm">
                    <button onClick={onBackToLogin} className="font-medium text-blue-600 hover:text-blue-500">
                        {t('signUpPage.haveAccount')}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default SignUpPage;
