import React, { useState } from 'react';
import { useTranslation } from '../i18n/useTranslation';

interface ResetPasswordPageProps {
    onReset: () => void;
}

const ResetPasswordPage: React.FC<ResetPasswordPageProps> = ({ onReset }) => {
    const { t } = useTranslation();
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');
    
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (password.length < 8) {
            setError(t('resetPasswordPage.passwordLengthError'));
            return;
        }
        if (password !== confirmPassword) {
            setError(t('signUpPage.passwordMismatch'));
            return;
        }
        setError('');
        onReset();
    }

    return (
        <div className="flex flex-col items-center justify-center py-12 animate-fade-in">
            <div className="w-full max-w-md bg-white p-8 rounded-xl shadow-lg">
                <div className="text-center">
                    <h2 className="text-3xl font-bold text-gray-800">{t('resetPasswordPage.title')}</h2>
                    <p className="mt-2 text-gray-600">{t('resetPasswordPage.subtitle')}</p>
                </div>
                <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
                    <div className="rounded-md shadow-sm -space-y-px">
                         <div>
                            <label htmlFor="password-reset" className="sr-only">{t('resetPasswordPage.newPasswordPlaceholder')}</label>
                            <input
                                id="password-reset"
                                name="password"
                                type="password"
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="appearance-none rounded-none relative block w-full px-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-t-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
                                placeholder={t('resetPasswordPage.newPasswordPlaceholder')}
                            />
                        </div>
                        <div>
                            <label htmlFor="confirm-password-reset" className="sr-only">{t('resetPasswordPage.confirmNewPasswordPlaceholder')}</label>
                            <input
                                id="confirm-password-reset"
                                name="confirmPassword"
                                type="password"
                                required
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                className="appearance-none rounded-none relative block w-full px-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-b-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
                                placeholder={t('resetPasswordPage.confirmNewPasswordPlaceholder')}
                            />
                        </div>
                    </div>

                    {error && <p className="text-sm text-red-600 text-center mt-2">{error}</p>}
                    
                    <div>
                        <button
                            type="submit"
                            className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 mt-4"
                        >
                            {t('resetPasswordPage.setNewPassword')}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default ResetPasswordPage;
