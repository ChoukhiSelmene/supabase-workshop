'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function OneTimeCodePage({
	searchParams,
}: {
	searchParams: Promise<{ email: string }>;
}) {
	const [otp, setOtp] = useState('');
	const [error, setError] = useState('');
	const router = useRouter();

	const handleSubmit = async (event: React.FormEvent) => {
		const { email } = await searchParams;
		event.preventDefault();

		const {
			data: { session },
			error,
		} = await supabase.auth.verifyOtp({
			email: email,
			token: otp,
			type: 'email',
		});

		if (error) {
			setError('Error verifying OTP: ' + error.message);
		} else {
			alert('OTP verified successfully!');
			router.push('/account'); // Redirect to account page or desired route
		}
	};

	return (
		<div>
			<h2>One-Time Password Verification</h2>
			<p>Please enter the 6-digit code sent to your email or phone:</p>
			<form onSubmit={handleSubmit}>
				<label htmlFor="otp">OTP Code:</label>
				<input
					type="text"
					id="otp"
					name="otp"
					value={otp}
					onChange={e => setOtp(e.target.value)}
					maxLength={6}
					required
				/>
				<button type="submit">Verify</button>
			</form>
			{error && <p style={{ color: 'red' }}>{error}</p>}
		</div>
	);
}
