'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function LessonPage({
    params,
}: {
    params: { hskLevel: string; lessonNumber: string };
}) {
    const router = useRouter();

    // Redirect to text/1 by default
    useEffect(() => {
        router.push(`/lesson/${params.hskLevel}/${params.lessonNumber}/text/1`);
    }, [params.hskLevel, params.lessonNumber, router]);

    return (
        <div className="min-h-screen flex items-center justify-center bg-white">
            <div className="text-center">
                <p className="text-2xl font-bold text-gray-800 mb-2">Loading Lesson {params.lessonNumber}...</p>
                <p className="text-gray-600">Redirecting to text 1</p>
            </div>
        </div>
    );
}
