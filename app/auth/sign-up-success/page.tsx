'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { createClient } from '@/lib/supabase/client';
import Link from 'next/link';

export default function Success() {
	const supabase = createClient();

	console.log(supabase);

	return (
		<div className="flex min-h-svh w-full items-center justify-center p-6 md:p-10">
			<div className="w-full max-w-sm">
				<div className="flex flex-col gap-6">
					<Link href="/">
						<Card>
							<CardHeader>
								<CardTitle className="text-2xl">
									Your account was created !
								</CardTitle>
							</CardHeader>
							<CardContent>
								<p className="text-sm text-muted-foreground">
									you can go back to home page
								</p>
							</CardContent>
						</Card>
					</Link>
				</div>
			</div>
		</div>
	);
}
