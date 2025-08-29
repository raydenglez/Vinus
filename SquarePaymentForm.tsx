import React, { useEffect, useState, useRef } from 'react';
import { CreditCardIcon } from '../icons/Icons';
import { useTranslation } from '../../i18n/useTranslation';

declare global {
  interface Window {
    Square: any;
  }
}

interface SquarePaymentFormProps {
    onSuccess: (token: any) => void;
    onError: (error: string) => void;
    setStatus: (status: 'idle' | 'processing' | 'success' | 'error') => void;
    price: number;
}

const SquarePaymentForm: React.FC<SquarePaymentFormProps> = ({ onSuccess, onError, setStatus, price }) => {
    const { t } = useTranslation();
    const [card, setCard] = useState<any>(null);
    const formRef = useRef<HTMLFormElement>(null);

    useEffect(() => {
        const SQUARE_APP_ID = 'sandbox-sq0idb-gHLNXakieAOmx_37xY5dtA';
        const SQUARE_LOCATION_ID = 'L9FZ4PXJ0DG12';

        if (!window.Square) {
            console.error('Square SDK not loaded');
            onError('Payment provider failed to load. Please refresh the page.');
            return;
        }

        async function initializeCard(payments: any) {
            const card = await payments.card();
            await card.attach('#card-container');
            return card;
        }

        async function main() {
            const payments = window.Square.payments(SQUARE_APP_ID, SQUARE_LOCATION_ID);
            try {
                const cardInstance = await initializeCard(payments);
                setCard(cardInstance);
            } catch (e: any) {
                console.error('Initializing card failed', e);
                onError('Could not initialize payment form.');
            }
        }
        main();
    }, [onError]);

    const handlePayment = async (event: React.MouseEvent<HTMLButtonElement>) => {
        event.preventDefault();
        if (!card) {
            onError('Payment form is not ready.');
            return;
        }
        
        setStatus('processing');

        try {
            const result = await card.tokenize();
            if (result.status === 'OK') {
                console.log(`Payment token is ${result.token}`);
                onSuccess(result.token);
            } else {
                let errorMessage = `Tokenization failed with status: ${result.status}`;
                if (result.errors) {
                    errorMessage += ` and errors: ${JSON.stringify(result.errors)}`;
                    onError(result.errors.map((e: any) => e.message).join(' '));
                } else {
                    onError('An unexpected error occurred during payment processing.');
                }
                console.error(errorMessage);
            }
        } catch (e: any) {
            console.error(e);
            onError(e.message);
        }
    };

    return (
        <form ref={formRef} className="space-y-4">
            <div id="card-container"></div>
            <button
                type="submit"
                onClick={handlePayment}
                className="w-full flex justify-center items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-blue-300"
            >
                <CreditCardIcon className="h-5 w-5 mr-2" />
                {t('checkout.payButton', { price: price.toFixed(2) })}
            </button>
            <p className="text-xs text-center text-gray-500 mt-2">
                {t('checkout.securePayments')}
            </p>
        </form>
    );
};

export default SquarePaymentForm;
